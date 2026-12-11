import { describe, expect, it } from "vitest";
import { updateEsrAsset, addEsrLead, updateEsrLead, ESR_SEED_CONTACTS, getEsrDashboardState, moveEsrContact, seedThreads, updateEsrFollowUp, updateEsrLearning, appendEsrActivity } from "./esrDashboard";
import { readFileSync } from "node:fs";
import { summarizeChannels, ESR_OUTREACH_FROM, ESR_OUTREACH_SUBJECT, hasLowPublishedFee, sortNacaExpansion, sortByCaseTaking, countCaseTaking } from "../shared/esrDashboard";
import seed from "../shared/esrDashboardSeed.json";

const seedCounts = seed.counts;

describe("ESR AI Agent Dashboard seed", () => {
  it("covers 36 ranked firms, 17 buyers and the internal counsel record with unique ids", () => {
    const ids = new Set(ESR_SEED_CONTACTS.map(c => c.id));
    expect(ids.size).toBe(ESR_SEED_CONTACTS.length);
    expect(ESR_SEED_CONTACTS.filter(c => c.origin === "ranked_firms")).toHaveLength(36);
    expect(ESR_SEED_CONTACTS.filter(c => c.origin === "buyer_shortlist")).toHaveLength(17);
    expect(ESR_SEED_CONTACTS.filter(c => c.origin === "internal")).toHaveLength(1);
    const count = (cat: string) => ESR_SEED_CONTACTS.filter(c => c.category === cat).length;
    expect([count("nationwide"), count("multi_state"), count("single_state"), count("single_city")]).toEqual([5, 8, 21, 2]);
    expect(count("naca_expansion")).toBe(31);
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

describe("ESR acquisition channel tracking", () => {
  it("starts every channel at zero and attributes real logged leads per source", async () => {
    const prev = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    try {
      const empty = summarizeChannels([]);
      expect(empty.map(s => [s.source, s.leads, s.signed, s.revenue])).toEqual([["d2d", 0, 0, 0], ["infinite_leads", 0, 0, 0]]);
      const before = await getEsrDashboardState();
      expect(before.acquisitionSources.find(s => s.key === "infinite_leads")?.vendor).toBe("Infinite Leads");
      expect(before.activity.some(a => a.kind === "acquisition" && a.message.includes("red-dot map") && a.message.includes("Infinite Leads"))).toBe(true);

      const lead = await addEsrLead({ reference: "test-d2d-1", acquisitionSource: "d2d" });
      await updateEsrLead(lead.id, { stage: "signed_contract", revenue: 2000 });
      await updateEsrLead(lead.id, { stage: "lost" });
      await addEsrLead({ reference: "test-il-1", acquisitionSource: "infinite_leads", stage: "appointment_set" });
      const state = await getEsrDashboardState();
      const [d2d, il] = summarizeChannels(state.leads);
      expect([d2d.leads, d2d.signed, d2d.lost, d2d.revenue]).toEqual([1, 1, 1, 2000]);
      expect([il.leads, il.appointments, il.signed]).toEqual([1, 1, 0]);
    } finally {
      if (prev !== undefined) process.env.DATABASE_URL = prev;
    }
  });
});

describe("ESR sellable asset sheet", () => {
  it("seeds Jamie plus the 8 companion assets, and a feed entry for the sheet", async () => {
    const prev = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    try {
      const state = await getEsrDashboardState();
      expect(state.assets).toHaveLength(9);
      const jamie = state.assets.find(a => a.id === "asset-jamie")!;
      expect(jamie.flagship).toBe(true);
      expect(jamie.capacity).toContain("30,000");
      expect(jamie.provenResults).toContain("80-99");
      expect(jamie.pricingModels.map(p => p.label)).toEqual(["Standalone purchase", "Revenue-share licensing"]);
      expect(state.assets.filter(a => !a.flagship).map(a => a.name)).toEqual([
        "CRM with pipelines and sequences", "Intake portal", "Training portal", "My-Clients portal",
        "Contract portal", "D2D app with red-dot bankruptcy overlay", "Database reactivation", "Video software",
      ]);
      expect(state.activity.some(a => a.kind === "asset" && a.message.includes("Sellable Asset Sheet"))).toBe(true);

      await updateEsrAsset("asset-crm", { notes: "Pipelines documented" });
      const after = await getEsrDashboardState();
      expect(after.assets.find(a => a.id === "asset-crm")!.notes).toBe("Pipelines documented");
    } finally {
      if (prev !== undefined) process.env.DATABASE_URL = prev;
    }
  });
});

describe("NACA expansion category", () => {
  const naca = ESR_SEED_CONTACTS.filter(c => c.category === "naca_expansion");
  const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, "").toLowerCase(); } catch { return ""; } };

  it("seeds 31 researched case-partner prospects, each with a NACA proof URL", () => {
    expect(naca).toHaveLength(31);
    for (const c of naca) {
      expect(c.origin).toBe("naca_expansion");
      expect(c.type).toBe("case_partner");
      expect(c.column).toBe("case_partners");
      expect(c.status).toBe("researched");
      expect(c.nacaProofUrl).toMatch(/^https:\/\/www\.consumeradvocates\.org\/attorney\//);
      expect(c.website).toMatch(/^https?:\/\//);
    }
  });

  it("does not overlap the 36 ranked firms or other seeded contacts", () => {
    const others = ESR_SEED_CONTACTS.filter(c => c.category !== "naca_expansion");
    const otherHosts = new Set(others.map(c => host(c.website)).filter(Boolean));
    const otherNames = new Set(others.map(c => c.name.toLowerCase()));
    for (const c of naca) {
      expect(otherHosts.has(host(c.website))).toBe(false);
      expect(otherNames.has(c.name.toLowerCase())).toBe(false);
    }
  });

  it("ranks a NACA Case-Taking Top 10, sorted first", () => {
    const top = naca.filter(c => c.priorityRank);
    expect(top.map(c => c.priorityRank).sort((a, b) => a! - b!)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect([...top].sort((a, b) => a.priorityRank! - b.priorityRank!).map(c => c.name)).toEqual([
      "Law Office of Joseph A. George", "Kazerouni Law Group, APC", "Kimmel & Silverman, P.C.", "Auto Fraud Legal Center LLP", "Klein & Sheridan, LC",
      "Golden & Cardona-Loya, LLP", "Frederick & Berler, LLC", "Bond Botes Sykstus & Tanner, P.C. (Bond & Botes Law Offices)", "Consumer Litigation Associates, PC", "Crosner Legal, P.C.",
    ]);
    const sorted = sortNacaExpansion([...naca].reverse());
    expect(sorted.slice(0, 10).map(c => c.priorityRank)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });
});

describe("Case Partners case-taking fit", () => {
  const partners = ESR_SEED_CONTACTS.filter(c => c.column === "case_partners");
  const byRank = [...partners].sort((a, b) => (a.caseTakingRank ?? 0) - (b.caseTakingRank ?? 0));

  it("rates all 68 Case Partners with a fit, a rank 1..68 and a note", () => {
    expect(ESR_SEED_CONTACTS).toHaveLength(85);
    expect(partners).toHaveLength(68);
    for (const c of partners) {
      expect(["yes", "maybe", "no"]).toContain(c.caseTakingFit);
      expect(c.caseTakingNote && c.caseTakingNote.length).toBeGreaterThan(10);
    }
    expect(byRank.map(c => c.caseTakingRank)).toEqual(Array.from({ length: 68 }, (_, i) => i + 1));
    expect(byRank.slice(0, 17).every(c => c.caseTakingFit === "yes")).toBe(true);
    expect(byRank.slice(17, 60).every(c => c.caseTakingFit === "maybe")).toBe(true);
    expect(byRank.slice(60).every(c => c.caseTakingFit === "no")).toBe(true);
    expect(ESR_SEED_CONTACTS.filter(c => c.column !== "case_partners").every(c => c.caseTakingFit == null)).toBe(true);
  });

  it("counts 17 Yes, 43 Maybe, 8 No and 60 plausible case-takers", () => {
    expect(countCaseTaking(partners)).toEqual({ yes: 17, maybe: 43, no: 8, plausible: 60 });
    expect((seedCounts as { caseTakingCounts: unknown }).caseTakingCounts).toEqual({ yes: 17, maybe: 43, no: 8, plausible: 60 });
    expect(byRank.slice(60).map(c => c.name)).toEqual([
      "Consumer Advocacy Law Group", "Stonegate Law, LLC (Dennis Donovan) - legal arm of The Stonegate Firm", "Dignity Law Group, APC", "Jacqueline A. Salcines, P.A.",
      "Vargas Gonzalez Delombard, LLP", "Jacobson Phillips PLLC", "Normand PLLC", "Terrell Marshall Law Group PLLC",
    ]);
  });

  it("puts Prevost, Kneupper & Covey, Covar, Bennett Legal and Energy Consumer Law Group in the top 5", () => {
    expect(sortByCaseTaking([...partners].reverse()).slice(0, 5).map(c => c.name)).toEqual([
      "Prevost Law Firm", "Kneupper & Covey PC", "Covar Law Group, P.A.", "Bennett Legal", "Energy Consumer Law Group",
    ]);
    expect(byRank[16].id).toBe("internal-rob");
    expect(byRank[17].name).toBe("Law Office of Joseph A. George");
  });

  it("keeps acquisition-willingness framing out of Case Partners and NACA data", async () => {
    const prev = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    try {
      const state = await getEsrDashboardState();
      for (const c of state.contacts.filter(c => c.column === "case_partners")) {
        expect("acquisitionWillingness" in c).toBe(false);
        expect(JSON.stringify(c)).not.toMatch(/Acquire:|acquisition willingness|acquisition-willingness/i);
        expect(c.caseTakingNote ?? "").not.toMatch(/acquir|buyout|buy out/i);
      }
      expect(JSON.stringify(state.activity)).not.toMatch(/acquisition willingness/i);
      expect(state.activity.some(a => a.message.includes("case-taking fit: of the 68 Case Partners, 17 Yes, 43 Maybe, 8 No"))).toBe(true);
    } finally {
      if (prev !== undefined) process.env.DATABASE_URL = prev;
    }
  });

  it("renders Case-Taking Fit badges instead of Acquire badges in the dashboard UI", () => {
    const ui = readFileSync(new URL("../client/src/pages/admin/EsrDashboard.tsx", import.meta.url), "utf8");
    expect(ui).not.toMatch(/Acquire:|acquisitionWillingness|Acquisition willingness/);
    expect(ui).toContain("Cases: ");
    expect(ui).toContain("NACA Case Top 10 · #");
    expect(ui).toContain("Case-taking fit:");
  });
});
