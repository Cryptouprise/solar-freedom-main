import { beforeEach, describe, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ authenticate: vi.fn(), binding: vi.fn(), queue: vi.fn(), ensure: vi.fn() }));
vi.mock("./_core/sdk", () => ({ sdk: { authenticateRequest: mocks.authenticate } }));
vi.mock("./autonomousQueue", async importOriginal => ({ ...await importOriginal<typeof import("./autonomousQueue")>(), readAutonomousScheduleBinding: mocks.binding }));
vi.mock("./autonomousWorker", () => ({ queueAutonomousRole: mocks.queue, runAutonomousTick: vi.fn() }));
vi.mock("./autonomousActivation", () => ({ ensureAutonomousWorkerStarted: mocks.ensure }));
import { agentRunHandler } from "./scheduled/agentRun";
const response = () => { const res: any = { status: vi.fn(), json: vi.fn() }; res.status.mockReturnValue(res); res.json.mockReturnValue(res); return res; };

describe("bound agent callbacks", () => {
  beforeEach(() => { vi.resetAllMocks(); mocks.authenticate.mockResolvedValue({ isCron: true, taskUid: "t" }); });
  it("acknowledge saved work even when worker bootstrap/repair fails", async () => {
    mocks.binding.mockResolvedValue({ agentSlug: "revenue_intel", binding: { kind: "agent" } });
    mocks.queue.mockResolvedValue({ id: 7, status: "queued" });
    mocks.ensure.mockRejectedValue(new Error("Heartbeat 503"));
    const res = response();
    await agentRunHandler({ body: {} } as any, res);
    expect(res.status).toHaveBeenCalledWith(202);
    expect(mocks.queue).toHaveBeenCalledWith("revenue_intel", "heartbeat:t");
  });
});
