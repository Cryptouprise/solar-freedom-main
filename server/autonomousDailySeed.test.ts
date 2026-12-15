import { beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ getDb: vi.fn(), enqueue: vi.fn(), claim: vi.fn(), authenticate: vi.fn(), binding: vi.fn(), queueRole: vi.fn(), ensure: vi.fn() }));
vi.mock("./db", () => ({ getDb: mocks.getDb }));
vi.mock("./autonomousQueue", async importOriginal => ({ ...await importOriginal<typeof import("./autonomousQueue")>(),
  enqueueAutonomousWork: mocks.enqueue, claimAutonomousWork: mocks.claim, readAutonomousScheduleBinding: mocks.binding }));
import { ensureDailyAutonomousCycle, runAutonomousTick } from "./autonomousWorker";

const dbWith = (rows: unknown[]) => ({ select: () => ({ from: () => ({ where: () => ({ limit: () => Promise.resolve(rows) }) }) }) });
beforeEach(() => { vi.resetAllMocks(); mocks.enqueue.mockImplementation(async (input: { workKey: string }) => ({ id: 1, ...input })); });

describe("worker self-seeds the daily cycle", () => {
  const now = new Date("2026-12-15T10:00:00Z");
  it("queues today's cycle once when the daily marker is missing", async () => {
    mocks.getDb.mockResolvedValue(dbWith([]));
    expect(await ensureDailyAutonomousCycle(now)).toEqual({ queued: true });
    const keys = mocks.enqueue.mock.calls.map(c => c[0].workKey);
    expect(keys).toEqual(expect.arrayContaining(["daily:measure:2026-12-15", "daily:execute:2026-12-15", "daily:content:2026-12-15", "role:seo_intel:2026-12-15T10"]));
  });
  it("does nothing once today's marker exists, so idle ticks never re-run SEO analysis", async () => {
    mocks.getDb.mockResolvedValue(dbWith([{ id: 9 }]));
    expect(await ensureDailyAutonomousCycle(now)).toEqual({ queued: false });
    expect(mocks.enqueue).not.toHaveBeenCalled();
  });
  it("an idle tick still calls no model and a seeding failure never breaks the tick", async () => {
    mocks.getDb.mockRejectedValue(new Error("db down"));
    mocks.claim.mockResolvedValue(null);
    expect(await runAutonomousTick()).toMatchObject({ ok: true, status: "idle" });
  });
});
