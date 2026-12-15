import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  list: vi.fn(), create: vi.fn(), update: vi.fn(), remove: vi.fn(),
  queueCycle: vi.fn(), getDb: vi.fn(), enqueue: vi.fn(),
}));
vi.mock("./_core/heartbeat", () => ({
  listHeartbeatJobs: mocks.list, createHeartbeatJob: mocks.create,
  updateHeartbeatJob: mocks.update, deleteHeartbeatJob: mocks.remove,
}));
vi.mock("./db", () => ({ getDb: mocks.getDb }));

import { DESIRED_AGENT_JOBS, PROTECTED_AGENT_JOB_NAMES, reconcileDailyOperatingCycle } from "./agents/registerCrons";
import {
  AUTONOMOUS_WORKER_JOB, activateAllAgents, latestWorkerBinding, readAgentEnvReadiness,
  workerNeedsRepair, WORKER_STALE_MS,
} from "./autonomousActivation";
import { summarizePublicAutonomousHealth } from "./autonomousStatus";

const job = (name: string, isEnable = true, taskUid = `uid-${name}`) => ({
  taskUid, name, userId: "owner", description: "", cronExpression: "", callbackPath: "", callbackMethod: "POST",
  callbackPayload: "", isEnable, nextExecutionAt: null, lastExecutedAt: null,
});
const fakeDb = () => {
  const inserts: unknown[] = [];
  const chain: any = {
    insert: () => ({ values: (v: unknown) => { inserts.push(v); const r: any = Promise.resolve(); r.onDuplicateKeyUpdate = () => Promise.resolve(); r.ignore = r; return r; },
      ignore: () => ({ values: (v: unknown) => { inserts.push(v); return Promise.resolve(); } }) }),
    select: () => ({ from: () => ({ where: () => ({ limit: () => Promise.resolve([{ id: 1, workKey: "k", status: "queued" }]) }) }) }),
  };
  return { db: chain, inserts };
};
const deployedFetch = (version: string | null) => vi.fn(async () => new Response(JSON.stringify(version ? { version } : {}), {
  status: 200, headers: { "content-type": "application/json" } }));

beforeEach(() => {
  vi.resetAllMocks();
  mocks.create.mockImplementation(async (spec: { name: string }) => ({ taskUid: `new-${spec.name}`, nextExecutionAt: "2026-12-16T00:00:00Z" }));
  mocks.update.mockResolvedValue({});
  mocks.remove.mockResolvedValue({});
});
afterEach(() => { vi.unstubAllGlobals(); });

describe("schedule reconcile protects the autonomous worker", () => {
  it("lists the worker name as protected", () => {
    expect(PROTECTED_AGENT_JOB_NAMES).toContain(AUTONOMOUS_WORKER_JOB.name);
    expect(AUTONOMOUS_WORKER_JOB.name.startsWith("agent-")).toBe(true);
  });
  it("never deletes the worker but still removes genuinely obsolete agent schedules", async () => {
    mocks.list.mockResolvedValue({ total: 2, jobs: [job(AUTONOMOUS_WORKER_JOB.name), job("agent-legacy-thing")] });
    const result = await reconcileDailyOperatingCycle("");
    expect(mocks.remove).toHaveBeenCalledTimes(1);
    expect(mocks.remove).toHaveBeenCalledWith("uid-agent-legacy-thing", "");
    expect(mocks.update).not.toHaveBeenCalledWith("uid-agent-autonomous-worker", expect.anything(), expect.anything());
    expect(mocks.create).toHaveBeenCalledTimes(DESIRED_AGENT_JOBS.length);
    expect(result.errors).toEqual([]);
  });
});

describe("worker binding selection and repair", () => {
  const binding = (kind: string, updatedAt: string) => ({ stateJson: JSON.stringify({ kind }), updatedAt });
  it("picks the newest worker binding so a replaced schedule cannot shadow the live one", () => {
    const rows = [binding("worker", "2026-12-01T00:00:00Z"), binding("agent", "2026-12-15T00:00:00Z"), binding("worker", "2026-12-14T00:00:00Z")];
    expect(latestWorkerBinding(rows)?.updatedAt).toBe("2026-12-14T00:00:00Z");
    expect(latestWorkerBinding([binding("agent", "2026-12-15T00:00:00Z")])).toBeUndefined();
  });
  it("repairs only when the worker is missing or has gone quiet", () => {
    const now = Date.parse("2026-12-15T12:00:00Z");
    expect(workerNeedsRepair(undefined, now)).toBe(true);
    expect(workerNeedsRepair({ updatedAt: new Date(now - 60_000) }, now)).toBe(false);
    expect(workerNeedsRepair({ updatedAt: new Date(now - WORKER_STALE_MS) }, now)).toBe(true);
  });
});

describe("owner one-click activation", () => {
  it("refuses before touching any schedule when production lacks the worker endpoint", async () => {
    vi.stubGlobal("fetch", deployedFetch(null));
    await expect(activateAllAgents("session")).rejects.toThrow(/Publish this release first/);
    expect(mocks.list).not.toHaveBeenCalled();
    expect(mocks.create).not.toHaveBeenCalled();
    expect(mocks.update).not.toHaveBeenCalled();
  });
  it("creates missing schedules, resumes a paused worker, binds everything and queues today", async () => {
    vi.stubGlobal("fetch", deployedFetch("durable-steps-v1"));
    const { db, inserts } = fakeDb(); mocks.getDb.mockResolvedValue(db);
    const paused = job(AUTONOMOUS_WORKER_JOB.name, false, "worker-uid");
    const afterReconcile = [...DESIRED_AGENT_JOBS.map(spec => job(spec.name, true)), paused];
    mocks.list
      .mockResolvedValueOnce({ total: 1, jobs: [paused] })                                       // reconcile inventory
      .mockResolvedValueOnce({ total: afterReconcile.length, jobs: afterReconcile })             // worker pause check
      .mockResolvedValueOnce({ total: afterReconcile.length, jobs: afterReconcile.map(j => ({ ...j, isEnable: true })) }); // activation
    const result = await activateAllAgents("session");
    expect(mocks.update).toHaveBeenCalledWith("worker-uid", { enable: true }, "session");
    expect(mocks.remove).not.toHaveBeenCalled();
    expect(result.workerResumed).toBe(true);
    expect(result.taskUid).toBe("worker-uid");
    expect(result.outbound).toMatch(/require owner approval/);
    const bindingKinds = inserts.map((v: any) => v.kind).filter(Boolean);
    // agent-run + executor + worker bindings; attorney research has its own guard and is not bound.
    expect(bindingKinds.filter(k => k === "binding").length).toBe(DESIRED_AGENT_JOBS.filter(s => s.path !== "/api/scheduled/attorney-research").length + 1);
  });
});

describe("read-only health surfaces", () => {
  it("reports secret names and presence only, never values", () => {
    const prior = process.env.OPENROUTER_API_KEY;
    process.env.OPENROUTER_API_KEY = "sk-should-never-appear";
    try {
      const report = readAgentEnvReadiness();
      expect(JSON.stringify(report)).not.toContain("sk-should-never-appear");
      expect(report.vars.find(v => v.name === "OPENROUTER_API_KEY")?.present).toBe(true);
    } finally { if (prior === undefined) delete process.env.OPENROUTER_API_KEY; else process.env.OPENROUTER_API_KEY = prior; }
  });
  it("reports SEO executor approval mode by default and unattended only when opted in", () => {
    const prior = process.env.AGENT_SEO_EXECUTOR_MODE;
    try {
      delete process.env.AGENT_SEO_EXECUTOR_MODE;
      expect(readAgentEnvReadiness().seoExecutorMode).toBe("approved_only");
      process.env.AGENT_SEO_EXECUTOR_MODE = "approved_only";
      expect(readAgentEnvReadiness().seoExecutorMode).toBe("approved_only");
      process.env.AGENT_SEO_EXECUTOR_MODE = "unattended";
      expect(readAgentEnvReadiness().seoExecutorMode).toBe("unattended");
    } finally { if (prior === undefined) delete process.env.AGENT_SEO_EXECUTOR_MODE; else process.env.AGENT_SEO_EXECUTOR_MODE = prior; }
  });
  it("public health exposes counts and timestamps but no summaries, errors or roles", () => {
    const now = Date.parse("2026-12-15T12:00:00Z");
    const summary = summarizePublicAutonomousHealth({
      configured: true, lastTickAt: new Date(now - 60_000) as any, workerReceipt: "Tick completed: secret summary", roleBindings: 9,
      dailyStepLimit: 48, usedStepsToday: 3, budgetTimeZone: "UTC", acceptance: "",
      jobs: [{ id: 1, kind: "agent", role: "manager", pipelineId: null, status: "failed", steps: 1, failures: 3, nextRunAt: null, summary: "private", error: "private error", updatedAt: null } as any,
        { id: 2, kind: "measure", role: null, pipelineId: null, status: "completed", steps: 1, failures: 0, nextRunAt: null, summary: "x", error: null, updatedAt: null } as any],
    }, now);
    expect(summary.workerFresh).toBe(true);
    expect(summary.recentWorkByStatus).toEqual({ failed: 1, completed: 1 });
    expect(JSON.stringify(summary)).not.toMatch(/private|secret summary|manager/);
  });
});
