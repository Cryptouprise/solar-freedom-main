import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  list: vi.fn(), create: vi.fn(), update: vi.fn(), remove: vi.fn(), getDb: vi.fn(),
}));
vi.mock("./_core/heartbeat", () => ({
  listHeartbeatJobs: mocks.list, createHeartbeatJob: mocks.create,
  updateHeartbeatJob: mocks.update, deleteHeartbeatJob: mocks.remove,
}));
vi.mock("./db", () => ({ getDb: mocks.getDb, getAdminBlogPost: vi.fn() }));

import {
  DESIRED_AGENT_JOBS, INTERNAL_AGENT_SCHEDULE_PATHS, assertInternalOnlySchedules, reconcileDailyOperatingCycle,
} from "./agents/registerCrons";
import { AUTONOMOUS_WORKER_JOB, activateAllAgents } from "./autonomousActivation";
import { isProjectOwner } from "./autopilotRouter";
import {
  AUTOMATION_WRITABLE_FIELDS, GOODLEAP_FREEZE_UNTIL, goodLeapFreezeReason, protectedPatchReason, protectedTargetReason,
} from "./agents/protectedContent";
import { allowedInternalTargets } from "./agents/executors";

const job = (name: string, isEnable = true, taskUid = `uid-${name}`, callbackPath = "") => ({
  taskUid, name, userId: "owner", description: "", cronExpression: "", callbackPath, callbackMethod: "POST",
  callbackPayload: "", isEnable, nextExecutionAt: null, lastExecutedAt: null,
});
const OUTWARD = /press|medium|backlink|linkedin|outreach|ghl|assistable|email|sms|submit|automation-run/i;

beforeEach(() => {
  vi.resetAllMocks();
  mocks.create.mockImplementation(async (spec: { name: string }) => ({ taskUid: `new-${spec.name}`, nextExecutionAt: null }));
  mocks.update.mockResolvedValue({});
  mocks.remove.mockResolvedValue({});
});
afterEach(() => { vi.unstubAllGlobals(); });

describe("activation can only touch internal agent schedules", () => {
  it("every schedule activation creates/enables/binds is an internal agent callback", () => {
    for (const spec of [...DESIRED_AGENT_JOBS, AUTONOMOUS_WORKER_JOB]) {
      expect(INTERNAL_AGENT_SCHEDULE_PATHS).toContain(spec.path);
      expect(spec.path).not.toMatch(OUTWARD);
      expect(spec.name).not.toMatch(OUTWARD);
    }
    expect(() => assertInternalOnlySchedules([...DESIRED_AGENT_JOBS, AUTONOMOUS_WORKER_JOB])).not.toThrow();
    expect(DESIRED_AGENT_JOBS).toHaveLength(11);
  });
  it("refuses an outward-facing or unknown schedule spec", () => {
    expect(() => assertInternalOnlySchedules([{ name: "agent-press", path: "/api/scheduled/press-release" }])).toThrow(/not an internal/);
    expect(() => assertInternalOnlySchedules([{ name: "automation-7", path: "/api/scheduled/automation-run" }])).toThrow();
    expect(() => assertInternalOnlySchedules([{ name: "agent-x", path: "/api/scheduled/agent-run", payload: { agentSlug: "outreach" } }])).toThrow(/unknown agent role/);
  });
  it("activation leaves foreign schedules (even agent-* ones) exactly as they are", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ version: "durable-steps-v1" }), { status: 200, headers: { "content-type": "application/json" } })));
    const chain: any = {
      insert: () => ({ values: () => { const r: any = Promise.resolve(); r.onDuplicateKeyUpdate = () => Promise.resolve(); return r; },
        ignore: () => ({ values: () => Promise.resolve() }) }),
      select: () => ({ from: () => ({ where: () => ({ limit: () => Promise.resolve([{ id: 1, workKey: "k", status: "queued" }]) }) }) }),
    };
    mocks.getDb.mockResolvedValue(chain);
    const foreign = [job("agent-press-release", false, "press-uid"), job("automation-3", false, "auto-uid"), job("press-weekly", true, "pw-uid")];
    const all = [...DESIRED_AGENT_JOBS.map(s => job(s.name)), job(AUTONOMOUS_WORKER_JOB.name, true, "worker-uid"), ...foreign];
    mocks.list.mockResolvedValue({ total: all.length, jobs: all });
    await activateAllAgents("session");
    for (const uid of ["press-uid", "auto-uid", "pw-uid"]) {
      expect(mocks.update).not.toHaveBeenCalledWith(uid, expect.anything(), expect.anything());
      expect(mocks.remove).not.toHaveBeenCalledWith(uid, expect.anything());
    }
    expect(mocks.remove).not.toHaveBeenCalled();
    for (const [spec] of mocks.create.mock.calls) expect(INTERNAL_AGENT_SCHEDULE_PATHS).toContain((spec as any).path);
  });
  it("the explicit legacy reconcile still removes obsolete agent-* schedules only when asked", async () => {
    mocks.list.mockResolvedValue({ total: 1, jobs: [job("agent-legacy")] });
    await reconcileDailyOperatingCycle("", { removeObsolete: false });
    expect(mocks.remove).not.toHaveBeenCalled();
  });
});

describe("owner-only activation", () => {
  it("accepts only the project owner, not every admin", () => {
    expect(isProjectOwner({ role: "admin", openId: "owner-1" }, "owner-1")).toBe(true);
    expect(isProjectOwner({ role: "admin", openId: "someone-else" }, "owner-1")).toBe(false);
    expect(isProjectOwner({ role: "user", openId: "owner-1" }, "owner-1")).toBe(false);
    expect(isProjectOwner({ role: "admin", openId: "" }, "")).toBe(false);
    expect(isProjectOwner(null, "owner-1")).toBe(false);
  });
});

describe("site guardrails for automated page edits", () => {
  const before = Date.parse("2026-12-15T19:00:00Z");
  const after = GOODLEAP_FREEZE_UNTIL.getTime();
  it("blocks GoodLeap pages by slug or content until 2026-12-24 Denver, then releases", () => {
    expect(protectedTargetReason("goodleap-solar-loan-cancellation", { content: "<p>x</p>" }, before)).toMatch(/GoodLeap/);
    expect(protectedTargetReason("solar-loan-help", { content: "<p>Lenders like Good Leap</p>" }, before)).toMatch(/GoodLeap/);
    expect(protectedTargetReason("solar-loan-help", { faqItems: "[{\"q\":\"GoodLeap?\"}]" }, before)).toMatch(/GoodLeap/);
    expect(protectedTargetReason("solar-loan-help", { content: "<p>Sunrun</p>" }, before)).toBeNull();
    expect(protectedTargetReason("goodleap-solar-loan-cancellation", { content: "" }, after)).toBeNull();
    expect(GOODLEAP_FREEZE_UNTIL.toISOString()).toBe("2026-12-24T07:00:00.000Z");
  });
  it("blocks patches that add GoodLeap text to any page during the freeze", () => {
    const target = { slug: "solar-loan-help", post: { content: "<p>Sunrun</p>" } };
    expect(protectedPatchReason(target, { metaTitle: "GoodLeap loan help" }, before)).toMatch(/GoodLeap/);
    expect(protectedPatchReason(target, { metaTitle: "Solar loan help" }, before)).toBeNull();
  });
  it("never lets automation change slugs, canonicals, publication or robots/noindex", () => {
    const target = { slug: "solar-loan-help", post: { content: "<p>Sunrun</p>" } };
    for (const field of ["slug", "canonicalUrl", "published", "noindex", "robots"])
      expect(protectedPatchReason(target, { [field]: "x" }, before)).toMatch(/may not change/);
    expect(protectedPatchReason(target, { content: '<meta name="robots" content="noindex"><p>x</p>' }, before)).toMatch(/robots/);
    expect(protectedPatchReason(target, { content: '<link rel="canonical" href="https://x.test/"><p>x</p>' }, before)).toMatch(/canonical/);
    expect(AUTOMATION_WRITABLE_FIELDS).toEqual(["content", "metaTitle", "metaDescription", "faqItems"]);
  });
  it("never offers a GoodLeap page as an internal-link target during the freeze", () => {
    if (Date.now() < GOODLEAP_FREEZE_UNTIL.getTime())
      expect(allowedInternalTargets().filter(path => /good-?leap/i.test(path))).toEqual([]);
    expect(goodLeapFreezeReason(["/blog/goodleap-x"], before)).not.toBeNull();
  });
});
