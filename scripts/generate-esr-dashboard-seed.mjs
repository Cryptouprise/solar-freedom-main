#!/usr/bin/env node
/**
 * Regenerates shared/esrDashboardSeed.json for the ESR AI Agent Dashboard
 * (/admin/esr-dashboard) from the Dec 11, 2026 research files on the
 * research/solar-exit-intelligence branch:
 *   docs/solar-exit-intelligence/ranked-firms.csv   (36 ranked firms)
 *   docs/solar-exit-intelligence/buyer-shortlist.csv (17 buyers)
 *
 * Usage: git fetch origin research/solar-exit-intelligence && node scripts/generate-esr-dashboard-seed.mjs
 *
 * Nothing here is invented: every field comes from the CSVs, except the
 * contact emails/phones for the 5 nationwide case partners, which come from
 * the same day's verified contact research (listed in NATIONWIDE_CONTACTS).
 * Unknown contact details are left blank.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const REF = process.env.ESR_SEED_REF || "origin/research/solar-exit-intelligence";
const DIR = "docs/solar-exit-intelligence";

function gitShow(file) {
  return execFileSync("git", ["show", REF + ":" + DIR + "/" + file], { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
}

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some(v => v.trim() !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); if (row.some(v => v.trim() !== "")) rows.push(row); }
  const [header, ...body] = rows;
  return body.map(r => Object.fromEntries(header.map((h, i) => [h.trim(), (r[i] ?? "").trim()])));
}

const ranked = parseCsv(gitShow("ranked-firms.csv"));
const buyers = parseCsv(gitShow("buyer-shortlist.csv"));
if (ranked.length !== 36) throw new Error("Expected 36 ranked firms, got " + ranked.length);
if (buyers.length !== 17) throw new Error("Expected 17 buyers, got " + buyers.length);

const NATIONWIDE = [1, 2, 3, 8, 5];
const MULTI_STATE = [4, 13, 18, 19, 21, 23, 28, 30];
const SINGLE_STATE = [6, 7, 9, 10, 11, 12, 14, 15, 16, 17, 20, 22, 24, 25, 26, 29, 32, 33, 34, 35, 36];
const SINGLE_CITY = [27, 31];
const AVOID = { 19: "Avoid for now: active lender suits", 30: "Avoid for now: active developer suits" };

const NATIONWIDE_CONTACTS = {
  1: { email: "case@prevostlawfirm.com", phone: "(855) 584-3576", contactUrl: "" },
  2: { email: "", phone: "(657) 845-3100", contactUrl: "https://kneuppercovey.com/contact/" },
  3: { email: "CaseManager@CovarLaw.com", phone: "", contactUrl: "" },
  8: { email: "intake@energyconsumerlawgroup.org", altEmails: ["attorneys@energyconsumerlawgroup.org", "solar@joshuahortonlaw.com"], phone: "", contactUrl: "" },
  5: { email: "info@bennettlegal.com", phone: "", contactUrl: "" },
};
const OUTREACH_DRAFTED = new Set([1, 3, 8, 5]);

// Published fee text, quoted from the CSV row it came from (checked below).
const PUBLISHED_FEES = {
  3: { text: "$10k-$15k retainer + $3,500-$6,000/month on uncertain cases, or flat fee", amount: 10000 },
  13: { text: '$1,000 "initial lawsuit filing package"', amount: 1000, label: '$1,000 initial lawsuit filing package promo (Nov 25, 2026)' },
};

// Buyer-shortlist entries that are law firms / case acquirers that would buy
// ESR case flow (Sell To). Everyone else is a potential acquirer (Buyers).
const SELL_TO_BUYER_RANKS = new Set([1, 3, 7, 13, 16, 17]);

const all = [...MULTI_STATE, ...SINGLE_STATE, ...SINGLE_CITY, ...NATIONWIDE].sort((a, b) => a - b);
if (all.length !== 36 || all.some((v, i) => v !== i + 1)) throw new Error("Bundle mapping must cover ranks 1-36 exactly once");

const phoneRe = /\(?\b\d{3}\)?[ .-]\d{3}-\d{4}\b/;
const firstUrl = s => (s.match(/https?:\/\/[^\s;,)]+/) || [""])[0];
const shortName = s => s.replace(/\s*\(.*\)\s*$/, "").trim();
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

function categoryFor(rank) {
  if (NATIONWIDE.includes(rank)) return "nationwide";
  if (MULTI_STATE.includes(rank)) return "multi_state";
  if (SINGLE_STATE.includes(rank)) return "single_state";
  return "single_city";
}

const contacts = [];
for (const r of ranked) {
  const rank = Number(r.rank);
  const category = categoryFor(rank);
  const nationwide = NATIONWIDE_CONTACTS[rank];
  const fee = PUBLISHED_FEES[rank];
  if (fee) {
    const hay = [r.caveats, r.viability_reason, r.reputation, r.size].join(" ");
    if (!hay.includes(fee.text)) throw new Error("Fee text for rank " + rank + " not found in CSV row");
  }
  const hqPhone = (r.hq.match(phoneRe) || [""])[0];
  contacts.push({
    id: "firm-" + String(rank).padStart(2, "0"),
    origin: "ranked_firms",
    rank,
    name: shortName(r.firm),
    firm: r.firm,
    type: category === "nationwide" ? "case_partner" : "attorney",
    category,
    column: "case_partners",
    hq: r.hq,
    statesCovered: r.states,
    publishedFees: fee ? (fee.label || fee.text) : "",
    feeAmount: fee ? fee.amount : null,
    capacitySignals: [r.size, r.reputation].filter(Boolean).join(" | "),
    email: nationwide ? nationwide.email : "",
    altEmails: nationwide && nationwide.altEmails ? nationwide.altEmails : [],
    phone: nationwide && nationwide.phone ? nationwide.phone : hqPhone,
    contactUrl: nationwide ? nationwide.contactUrl : "",
    website: firstUrl(r.sources),
    source: "ranked-firms.csv #" + rank + " (research/solar-exit-intelligence, Dec 11 2026)",
    sources: r.sources,
    status: AVOID[rank] ? "avoid" : OUTREACH_DRAFTED.has(rank) ? "outreach_drafted" : "researched",
    viability: r.partner_viability,
    intel: r.viability_reason,
    risks: [AVOID[rank], r.caveats].filter(Boolean).join(" "),
    tenure: r.tenure,
    linkedTo: [],
    followUp: {
      lastTouch: null,
      nextAction: OUTREACH_DRAFTED.has(rank)
        ? "Drafted outreach from support@helpcancelsolar.com is waiting on Chase's approval to send"
        : rank === 2
          ? "No public email: use the contact page or phone after Chase approves outreach"
          : AVOID[rank]
            ? "Hold: " + AVOID[rank].replace("Avoid for now: ", "")
            : "Review fit before any outreach",
      outcome: "pending",
      notes: "",
    },
  });
}

for (const b of buyers) {
  const rank = Number(b.rank);
  const sellTo = SELL_TO_BUYER_RANKS.has(rank);
  const linked = [];
  const m = b.overlap.match(/ranked-firms #(\d+)|#(\d+) on ranked-firms/);
  if (m) linked.push("firm-" + String(Number(m[1] || m[2])).padStart(2, "0"));
  const phone = ((b.hq + " " + b.signals).match(phoneRe) || [""])[0];
  contacts.push({
    id: "buyer-" + String(rank).padStart(2, "0"),
    origin: "buyer_shortlist",
    rank,
    name: shortName(b.name),
    firm: b.name,
    type: sellTo ? "sell_to" : "buyer",
    category: "buyer_shortlist",
    column: sellTo ? "sell_to" : "buyers",
    hq: b.hq,
    statesCovered: b.hq,
    publishedFees: "",
    feeAmount: null,
    capacitySignals: b.signals,
    email: "",
    altEmails: [],
    phone,
    contactUrl: "",
    website: firstUrl(b.sources),
    source: "buyer-shortlist.csv #" + rank + " (research/solar-exit-intelligence, Dec 11 2026)",
    sources: b.sources,
    status: "researched",
    viability: "Confidence: " + b.confidence,
    intel: [b.what, b.why, "Would buy: " + b.buying, "Judgment: " + b.judgment].filter(Boolean).join(" "),
    risks: b.risks,
    tenure: "",
    linkedTo: linked,
    followUp: {
      lastTouch: null,
      nextAction: sellTo ? "Scope a case-flow contract conversation (no outreach until Chase approves)" : "Hold as potential acquirer; clean up ESR claims before any approach",
      outcome: "pending",
      notes: "",
    },
  });
}

// Internal intel from Chase (Dec 11, 2026), not from the CSVs. Contact details
// were not provided, so they stay blank.
contacts.push({
  id: "internal-rob",
  origin: "internal",
  rank: null,
  name: "Rob (last name not yet provided)",
  firm: "Elite Solar Recovery: current internal attorney",
  type: "case_partner",
  category: "internal_counsel",
  column: "case_partners",
  hq: "",
  statesCovered: "Utah, Texas, and a few more liberal states",
  publishedFees: "",
  feeAmount: null,
  capacitySignals: "Deal-flow target: maintain 30-50 deals/month minimum, driven by Jackson and his team.",
  email: "",
  altEmails: [],
  phone: "",
  contactUrl: "",
  website: "",
  source: "Chase Fowler, internal intel (Dec 11 2026)",
  sources: "",
  status: "active_transition",
  viability: "Current Internal Counsel / Active Transition",
  intel: "Currently does NOT represent the homeowner client; represents Elite only. Files arrive branded as Elite Solar Recovery rather than from an attorney, which is causing case rejections. Now signaling willingness to put his name on files because Elite is telling him they will switch attorneys. If he takes a case he would represent both Elite and the client. Jeff (helpcancelsolar.com team) is getting nervous about this transition.",
  risks: "Ethics/conflict review needed: dual representation of Elite and the homeowner client if Rob puts his name on files.",
  tenure: "",
  linkedTo: [],
  followUp: {
    lastTouch: null,
    nextAction: "Decide on Rob's transition (name on files vs switch attorneys) after ethics/conflict review; keep 30-50 deals/month flowing via Jackson's team",
    outcome: "pending",
    notes: "Jeff is nervous about the transition.",
  },
});

const PRODUCT_LINES = ["intake_portal", "d2d_app", "ai_agents", "crm_builds", "database_reactivation", "video_software", "leads_150"];
for (const c of contacts) {
  c.learning = {
    compliance: c.id === "internal-rob" ? "Represents Elite only today; would represent both Elite and client if he signs files. Needs ethics/conflict review." : "",
    feeNegotiation: "",
    productFit: Object.fromEntries(PRODUCT_LINES.map(p => [p, "unknown"])),
    notes: "",
  };
}

// back-links from firms to buyer entries
for (const c of contacts) for (const id of c.linkedTo) {
  const t = contacts.find(x => x.id === id);
  if (t && !t.linkedTo.includes(c.id)) t.linkedTo.push(c.id);
}

const ids = new Set(contacts.map(c => c.id));
if (ids.size !== contacts.length) throw new Error("Duplicate contact ids");

const out = {
  generatedFrom: REF + ":" + DIR,
  researchDate: "2026-12-11",
  counts: {
    rankedFirms: ranked.length,
    nationwide: NATIONWIDE.length,
    multiState: MULTI_STATE.length,
    singleState: SINGLE_STATE.length,
    singleCity: SINGLE_CITY.length,
    buyers: buyers.length,
    internal: 1,
  },
  contacts,
};
const file = path.resolve("shared/esrDashboardSeed.json");
fs.writeFileSync(file, JSON.stringify(out, null, 2) + "\n");
console.log("Wrote " + contacts.length + " contacts to " + path.relative(process.cwd(), file), out.counts);
