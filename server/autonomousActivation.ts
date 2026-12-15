import { eq } from "drizzle-orm";
import { autonomousWorkItems } from "../drizzle/schema";
import { getDb } from "./db";
import { createHeartbeatJob, listHeartbeatJobs, updateHeartbeatJob } from "./_core/heartbeat";
import { DESIRED_AGENT_JOBS, assertInternalOnlySchedules, reconcileDailyOperatingCycle } from "./agents/registerCrons";
import { queueDailyAutonomousCycle } from "./autonomousWorker";

export const AUTONOMOUS_WORKER_JOB = { name: "agent-autonomous-worker", cron: "0 */5 * * * *", path: "/api/scheduled/autonomous-tick", method: "POST" as const,
  description: "Solar Freedom daily execution loop: one resumable <=24-second step every five minutes; max48 steps/day; no unapproved publication or outreach." };
export async function bindAutonomousSchedule(taskUid: string, spec: { name: string; path: string; payload?: unknown }) {
  const db = await getDb(); if (!db) throw new Error("Binding database unavailable");
  const payload = spec.payload as Record<string, unknown> | undefined;
  const kind = spec.path === AUTONOMOUS_WORKER_JOB.path ? "worker" : spec.path === "/api/scheduled/action-executor" ? "execute" : spec.path === "/api/scheduled/agent-run" ? "agent" : null;
  if (!kind) return;
  const stateJson = JSON.stringify({ kind, name: spec.name, scheduleMode: payload?.scheduleMode, enabled: true });
  const values = { kind: "binding", scheduleCronTaskUid: taskUid, status: "completed" as const,
    agentSlug: typeof payload?.agentSlug === "string" ? payload.agentSlug : null, stateJson,
    resultSummary: "Schedule identity registered; this is not an executed worker delivery.", updatedAt: new Date() };
  await db.insert(autonomousWorkItems).values({ workKey: `schedule:${taskUid}`, ...values }).onDuplicateKeyUpdate({ set: values });
}
export const AUTONOMOUS_DEPLOY_MARKER_URL = "https://breakyoursolarcontract.com/api/autonomous/version";
export const AUTONOMOUS_DEPLOY_VERSION = "durable-steps-v1";
/** Read-only check that production serves the worker endpoints. */
export async function readDeployedWorkerVersion(): Promise<string | null> {
  try {
    const deployed = await fetch(AUTONOMOUS_DEPLOY_MARKER_URL, { redirect: "manual", signal: AbortSignal.timeout(4_000), cache: "no-store" });
    const marker = deployed.ok && deployed.headers.get("content-type")?.includes("application/json") ? await deployed.json() : null;
    return typeof marker?.version === "string" ? marker.version : null;
  } catch { return null; }
}
async function assertWorkerDeployed() {
  if (await readDeployedWorkerVersion() !== AUTONOMOUS_DEPLOY_VERSION) throw new Error("Publish this release first. The production worker endpoint is not deployed; no schedules were changed.");
}
/** Call after deploying these endpoints. Does not modify unrelated or existing cron timing. */
export async function activateAutonomousSchedules(sessionToken: string) {
  assertInternalOnlySchedules([...DESIRED_AGENT_JOBS, AUTONOMOUS_WORKER_JOB]);
  await assertWorkerDeployed();
  const response = await listHeartbeatJobs(sessionToken, { page: 1, pageSize: 100 });
  if (response.total > response.jobs.length) throw new Error("Schedule inventory is paged; activation stopped rather than guessing missing schedules.");
  for (const spec of DESIRED_AGENT_JOBS) {
    const job = response.jobs.find(j => j.name === spec.name);
    if (job && job.isEnable) await bindAutonomousSchedule(job.taskUid, spec);
  }
  let worker = response.jobs.find(j => j.name === AUTONOMOUS_WORKER_JOB.name);
  if (worker && !worker.isEnable) throw new Error("Autonomous worker is paused; resume that exact schedule explicitly before activation.");
  const created = worker ? { taskUid: worker.taskUid, nextExecutionAt: worker.nextExecutionAt } : await createHeartbeatJob(AUTONOMOUS_WORKER_JOB, sessionToken);
  await bindAutonomousSchedule(created.taskUid, AUTONOMOUS_WORKER_JOB);
  const work = await queueDailyAutonomousCycle();
  return { activated: true, taskUid: created.taskUid, nextExecutionAt: created.nextExecutionAt, jobIds: work.map(j => j.id), stepLimit: 48 };
}

/** Rows are newest-first so a replaced worker schedule never shadows the live one. */
export function latestWorkerBinding<T extends { stateJson: string | null; updatedAt: Date | string | null }>(rows: T[]): T | undefined {
  return rows.filter(row => { try { return JSON.parse(row.stateJson || "{}").kind === "worker"; } catch { return false; } })
    .sort((a, b) => new Date(b.updatedAt ?? 0).getTime() - new Date(a.updatedAt ?? 0).getTime())[0];
}
/** A worker that has not written a tick receipt for this long is presumed missing and repaired. */
export const WORKER_STALE_MS = 30 * 60_000;
export function workerNeedsRepair(worker: { updatedAt: Date | string | null } | undefined, now = Date.now()): boolean {
  if (!worker) return true;
  return !worker.updatedAt || now - new Date(worker.updatedAt).getTime() >= WORKER_STALE_MS;
}
/**
 * An already-bound application schedule may bootstrap — or repair — the worker
 * after publication. Repair matters because an earlier reconcile could delete
 * the worker schedule while its DB binding survived, leaving a "configured"
 * loop that never ticked. Re-activation is idempotent: it reuses an existing
 * worker schedule by name and only creates one when it is genuinely missing.
 */
export async function ensureAutonomousWorkerStarted() {
  const db = await getDb(); if (!db) throw new Error("Worker activation database unavailable");
  const rows = await db.select().from(autonomousWorkItems).where(eq(autonomousWorkItems.kind, "binding")).limit(40);
  if (!workerNeedsRepair(latestWorkerBinding(rows))) return;
  // Empty session uses the SDK's documented project-owner identity, not a fabricated user cookie.
  await activateAutonomousSchedules("");
}

/**
 * Owner-only one-click activation. Order matters:
 *  1. refuse unless production serves the worker endpoints;
 *  2. reconcile every desired agent schedule (create missing, update and
 *     enable existing — the worker schedule is protected from removal);
 *  3. resume the worker schedule if it was paused by hand;
 *  4. bind every enabled schedule, create the worker if missing, queue today.
 * It schedules analysis, drafting and bounded SEO executors only. It does not
 * change outbound flags: email/SMS/calls/social and GHL contact writes stay
 * disabled, and new articles still need owner publication.
 */
export async function activateAllAgents(sessionToken: string) {
  assertInternalOnlySchedules([...DESIRED_AGENT_JOBS, AUTONOMOUS_WORKER_JOB]);
  await assertWorkerDeployed();
  // Only the agent schedules listed in DESIRED_AGENT_JOBS are created/updated/enabled.
  // Nothing is deleted, and no other schedule (press, automations, outreach) is touched.
  const reconcile = await reconcileDailyOperatingCycle(sessionToken, { removeObsolete: false });
  const inventory = await listHeartbeatJobs(sessionToken, { page: 1, pageSize: 100 });
  const worker = inventory.jobs.find(j => j.name === AUTONOMOUS_WORKER_JOB.name);
  let workerResumed = false;
  if (worker && !worker.isEnable) { await updateHeartbeatJob(worker.taskUid, { enable: true }, sessionToken); workerResumed = true; }
  const activation = await activateAutonomousSchedules(sessionToken);
  return { ...activation, schedules: reconcile.updated, scheduleErrors: reconcile.errors, workerResumed,
    outbound: "unchanged — outreach, GHL writes and article publication still require owner approval" };
}

const ENV_READINESS: { name: string; group: string; present: () => boolean }[] = [
  { name: "DATABASE_URL", group: "core", present: () => !!process.env.DATABASE_URL },
  { name: "BUILT_IN_FORGE_API_URL", group: "heartbeat+llm", present: () => !!process.env.BUILT_IN_FORGE_API_URL },
  { name: "BUILT_IN_FORGE_API_KEY", group: "heartbeat+llm", present: () => !!process.env.BUILT_IN_FORGE_API_KEY },
  { name: "OPENROUTER_API_KEY", group: "agent models", present: () => !!process.env.OPENROUTER_API_KEY },
  { name: "GOOGLE_SERVICE_ACCOUNT_JSON | GSC_SERVICE_ACCOUNT_JSON", group: "search console", present: () => !!(process.env.GOOGLE_SERVICE_ACCOUNT_JSON || process.env.GSC_SERVICE_ACCOUNT_JSON) },
  { name: "GA4_SERVICE_ACCOUNT_JSON", group: "analytics", present: () => !!process.env.GA4_SERVICE_ACCOUNT_JSON },
  { name: "GA4_PROPERTY_ID", group: "analytics", present: () => !!process.env.GA4_PROPERTY_ID },
  { name: "ghlapi", group: "crm read (revenue)", present: () => !!process.env.ghlapi },
];
/** Names and booleans only. Never values. */
export function readAgentEnvReadiness() {
  return { vars: ENV_READINESS.map(v => ({ name: v.name, group: v.group, present: v.present() })),
    assistableOutboundEnabled: process.env.ASSISTABLE_OUTBOUND_ENABLED === "true",
    seoExecutorMode: (process.env.AGENT_SEO_EXECUTOR_MODE ?? "").trim().toLowerCase() === "approved_only" ? "approved_only" as const : "auto" as const };
}

/** Read-only. Lists every desired schedule with its Heartbeat and binding state. */
export async function readAgentSystemHealth(sessionToken: string) {
  const [deployedVersion, db] = await Promise.all([readDeployedWorkerVersion(), getDb()]);
  const bindings = db ? await db.select().from(autonomousWorkItems).where(eq(autonomousWorkItems.kind, "binding")).limit(60) : [];
  let jobs: Awaited<ReturnType<typeof listHeartbeatJobs>>["jobs"] = []; let heartbeatError: string | null = null;
  try { jobs = (await listHeartbeatJobs(sessionToken, { page: 1, pageSize: 100 })).jobs; }
  catch (error) { heartbeatError = String(error instanceof Error ? error.message : error).slice(0, 300); }
  const boundUids = new Set(bindings.map(b => b.scheduleCronTaskUid).filter(Boolean));
  const schedules = [...DESIRED_AGENT_JOBS, AUTONOMOUS_WORKER_JOB].map(spec => {
    const job = jobs.find(j => j.name === spec.name);
    return { name: spec.name, path: spec.path, cron: spec.cron, exists: !!job, enabled: !!job?.isEnable,
      bound: !!job && boundUids.has(job.taskUid), nextExecutionAt: job?.nextExecutionAt ?? null, lastExecutedAt: job?.lastExecutedAt ?? null };
  });
  const worker = latestWorkerBinding(bindings);
  const lastTickAt = worker?.resultSummary?.startsWith("Tick ") ? worker.updatedAt : null;
  const alive = !heartbeatError && deployedVersion === AUTONOMOUS_DEPLOY_VERSION && schedules.every(s => s.exists && s.enabled && (s.bound || !/agent-run|action-executor|autonomous-tick/.test(s.path)))
    && !!lastTickAt && Date.now() - new Date(lastTickAt).getTime() < 15 * 60_000;
  return { capturedAt: new Date().toISOString(), deployedVersion, deployed: deployedVersion === AUTONOMOUS_DEPLOY_VERSION, heartbeatError,
    schedules, lastTickAt, alive, env: readAgentEnvReadiness(), databaseAvailable: !!db };
}
