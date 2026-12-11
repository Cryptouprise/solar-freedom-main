import { describe, expect, it } from "vitest";
import { ESR_SEED_CONTACTS, getEsrDashboardState, moveEsrContact, seedThreads, updateEsrFollowUp, updateEsrLearning, appendEsrActivity } from "./esrDashboard";
import { ESR_OUTREACH_FROM, ESR_OUTREACH_SUBJECT, hasLowPublishedFee } from "../shared/esrDashboard";

describe("ESR AI Agent Dashboard seed", () => {
  it("covers 36 ranked firms, 17 buyers and the internal counsel record with unique ids", () => {
    const ids = new Set(ESR_SEED_CONTACTS.map(c => c.id));
    expect(ids.size).toBe(ESR_SEED_CONTACTS.length);
    expect(ESR_SEED_CONTACTS.filter(c => c.origin === "ranked_firms")).toHaveLength(36);
    expect(ESR_SEED_CONTACTS.filter(c => c.origin === "buyer_shortlist")).toHaveLength(17);
    expect(ESR_SEED_CONTACTS.filter(c => c.origin === "internal")).toHaveLength(1);
    const count = (cat: string) => ESR_SEED_CONTACTS.filter(c => c.category === cat).length;
    expect([count("nationwide"), count("multi_state"), count("single_state"), count("single_city")]).toEqual([5, 8, 21, 2]);
  });

  it("flags only Counxel as a published fee under $2,000", () => {
    expect(ESR_SEED_CONTACTS.filter(hasLowPublishedFee).map(c => c.rank)).toEqual([13]);
  });

  it("keeps Rob's contact details blank and in Case Partners", () => {
    const rob = ESR_SEED_CONTACTS.find(c => c.id === "internal-rob")!;
    expect(rob.column).toBe("case_partners");
    expect(rob.email).toBe("");
    expect(rob.phone).toBe("");
    expect(rob.statesCovered).toBe("Utah, Texas, and a few more liberal states");
  });

  it("seeds 4 drafted, unsent outreach threads from support@helpcancelsolar.com", () => {
    const threads = seedThreads();
    expect(threads.map(t => t.to)).toEqual(["case@prevostlawfirm.com", "CaseManager@CovarLaw.com", "intake@energyconsumerlawgroup.org", "info@bennettlegal.com"]);
    for (const t of threads) {
      expect(t.from).toBe(ESR_OUTREACH_FROM);
      expect(t.subject).toBe(ESR_OUTREACH_SUBJECT);
      expect(t.status).toBe("drafted_not_sent");
    }
  });
});

describe("ESR AI Agent Dashboard store (memory fallback)", () => {
  it("moves cards, records follow-ups and learning, and logs activity", async () => {
    const prev = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    try {
      await moveEsrContact("firm-13", "sell_to");
      await updateEsrFollowUp("firm-13", { outcome: "worked", notes: "Open to a call" });
      await updateEsrLearning("firm-13", { productFit: { intake_portal: "interested" } as never });
      await appendEsrActivity({ actor: "agent", kind: "intel", message: "Found two more attorneys willing to take a meeting" });
      const state = await getEsrDashboardState();
      const counxel = state.contacts.find(c => c.id === "firm-13")!;
      expect(counxel.column).toBe("sell_to");
      expect(counxel.followUp.outcome).toBe("worked");
      expect(counxel.learning.productFit.intake_portal).toBe("interested");
      expect(counxel.learning.productFit.d2d_app).toBe("unknown");
      expect(state.persistence).toBe("memory");
      expect(state.sendingEnabled).toBe(false);
      expect(state.activity.some(a => a.message.includes("Moved Counxel"))).toBe(true);
      expect(state.activity.some(a => a.message.includes("Rob"))).toBe(true);
    } finally {
      if (prev !== undefined) process.env.DATABASE_URL = prev;
    }
  });
});
