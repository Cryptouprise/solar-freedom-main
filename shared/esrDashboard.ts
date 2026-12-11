/**
 * ESR AI Agent Dashboard — shared types and constants.
 * Internal ops tool for Elite Solar Recovery at /admin/esr-dashboard.
 */

export const ESR_COLUMNS = [
  { key: "sell_to", label: "Sell To", hint: "Firms and case acquirers that would buy ESR case flow" },
  { key: "case_partners", label: "Case Partners", hint: "Attorneys who might take ESR homeowner cases" },
  { key: "buyers", label: "Buyers", hint: "Potential acquirers of Elite Solar Recovery" },
] as const;
export type EsrColumn = (typeof ESR_COLUMNS)[number]["key"];
export const ESR_COLUMN_KEYS = ESR_COLUMNS.map(c => c.key) as [EsrColumn, ...EsrColumn[]];

export const ESR_CATEGORIES = [
  { key: "nationwide", label: "Nationwide Case Partner" },
  { key: "multi_state", label: "Multi-State" },
  { key: "single_state", label: "Single-State" },
  { key: "single_city", label: "Single-City" },
  { key: "buyer_shortlist", label: "Buyer Shortlist" },
  { key: "internal_counsel", label: "Current Internal Counsel" },
  { key: "naca_expansion", label: "NACA expansion" },
  { key: "manual", label: "Added Manually" },
] as const;
export type EsrCategory = (typeof ESR_CATEGORIES)[number]["key"];
export const ESR_CATEGORY_KEYS = ESR_CATEGORIES.map(c => c.key) as [EsrCategory, ...EsrCategory[]];

export const ESR_TYPES = [
  { key: "attorney", label: "Attorney" },
  { key: "case_partner", label: "Case Partner" },
  { key: "buyer", label: "Buyer" },
  { key: "sell_to", label: "Sell-To Company" },
] as const;
export type EsrContactType = (typeof ESR_TYPES)[number]["key"];
export const ESR_TYPE_KEYS = ESR_TYPES.map(t => t.key) as [EsrContactType, ...EsrContactType[]];

export const ESR_STATUSES = [
  { key: "researched", label: "Researched" },
  { key: "outreach_drafted", label: "Outreach drafted" },
  { key: "contacted", label: "Contacted" },
  { key: "in_conversation", label: "In conversation" },
  { key: "meeting_set", label: "Meeting set" },
  { key: "active_transition", label: "Active transition" },
  { key: "partner", label: "Partner / signed" },
  { key: "not_a_fit", label: "Not a fit" },
  { key: "avoid", label: "Avoid" },
] as const;
export type EsrStatus = (typeof ESR_STATUSES)[number]["key"];
export const ESR_STATUS_KEYS = ESR_STATUSES.map(s => s.key) as [EsrStatus, ...EsrStatus[]];

export const ESR_OUTCOMES = [
  { key: "pending", label: "Pending" },
  { key: "worked", label: "Worked" },
  { key: "didnt_work", label: "Didn't work" },
  { key: "no_response", label: "No response" },
] as const;
export type EsrOutcome = (typeof ESR_OUTCOMES)[number]["key"];
export const ESR_OUTCOME_KEYS = ESR_OUTCOMES.map(o => o.key) as [EsrOutcome, ...EsrOutcome[]];

export type EsrFollowUp = {
  lastTouch: string | null;
  nextAction: string;
  outcome: EsrOutcome;
  notes: string;
};

export const ESR_PRODUCT_LINES = [
  { key: "intake_portal", label: "Intake portal" },
  { key: "d2d_app", label: "D2D app" },
  { key: "ai_agents", label: "AI agents" },
  { key: "crm_builds", label: "CRM builds" },
  { key: "database_reactivation", label: "Database reactivation" },
  { key: "video_software", label: "Video software" },
  { key: "leads_150", label: "Leads at $150/pop" },
] as const;
export type EsrProductLine = (typeof ESR_PRODUCT_LINES)[number]["key"];
export const ESR_PRODUCT_LINE_KEYS = ESR_PRODUCT_LINES.map(p => p.key) as [EsrProductLine, ...EsrProductLine[]];

export const ESR_PRODUCT_FIT = [
  { key: "unknown", label: "Unknown" },
  { key: "interested", label: "Interested" },
  { key: "pitched", label: "Pitched" },
  { key: "sold", label: "Sold" },
  { key: "not_interested", label: "Not interested" },
] as const;
export type EsrProductFit = (typeof ESR_PRODUCT_FIT)[number]["key"];
export const ESR_PRODUCT_FIT_KEYS = ESR_PRODUCT_FIT.map(p => p.key) as [EsrProductFit, ...EsrProductFit[]];

/** What we are learning from each firm: compliance, fees, and what they would buy. */
export type EsrLearning = {
  compliance: string;
  feeNegotiation: string;
  productFit: Record<EsrProductLine, EsrProductFit>;
  notes: string;
};

export function emptyLearning(): EsrLearning {
  return {
    compliance: "",
    feeNegotiation: "",
    productFit: Object.fromEntries(ESR_PRODUCT_LINE_KEYS.map(k => [k, "unknown"])) as Record<EsrProductLine, EsrProductFit>,
    notes: "",
  };
}

export type EsrContact = {
  id: string;
  origin: "ranked_firms" | "buyer_shortlist" | "internal" | "naca_expansion" | "manual";
  rank: number | null;
  name: string;
  firm: string;
  type: EsrContactType;
  category: EsrCategory;
  column: EsrColumn;
  hq: string;
  statesCovered: string;
  publishedFees: string;
  feeAmount: number | null;
  capacitySignals: string;
  email: string;
  altEmails: string[];
  phone: string;
  contactUrl: string;
  website: string;
  source: string;
  sources: string;
  status: EsrStatus;
  viability: string;
  intel: string;
  risks: string;
  tenure: string;
  linkedTo: string[];
  followUp: EsrFollowUp;
  learning: EsrLearning;
  updatedAt?: string | null;
  /** NACA expansion only: consumeradvocates.org profile proving NACA membership. */
  nacaProofUrl?: string;
  /** NACA expansion only: the verified NACA member attorney at the firm. */
  primaryAttorney?: string;
  practiceFocus?: string;
  sizeSignal?: string;
  /** NACA expansion only: 1..10 for the NACA Case-Taking Top 10, null otherwise. */
  priorityRank?: number | null;
  /** Case Partners only: can this firm plausibly take ESR solar-exit / consumer cases (flat-fee or per-case)? */
  caseTakingFit?: EsrCaseTakingFit;
  /** Case Partners only: 1..68, strictly Yes (1..17), Maybe (18..60), No (61..68). */
  caseTakingRank?: number | null;
  /** Case Partners only: one-line case-taking rationale. */
  caseTakingNote?: string;
};

export type EsrCaseTakingFit = "yes" | "maybe" | "no";

export const ESR_CASE_TAKING_FIT = [
  { key: "yes", label: "Yes" },
  { key: "maybe", label: "Maybe" },
  { key: "no", label: "No" },
] as const;

/**
 * Case-taking fit: whether a Case Partner firm can plausibly accept solar-exit or
 * consumer-protection cases from Elite Solar Recovery on a flat-fee or per-case basis.
 */
export function sortByCaseTaking<T extends Pick<EsrContact, "caseTakingRank">>(rows: T[]): T[] {
  return rows
    .map((c, i) => ({ c, i }))
    .sort((a, b) => (a.c.caseTakingRank ?? 1e9) - (b.c.caseTakingRank ?? 1e9) || a.i - b.i)
    .map(x => x.c);
}

export function countCaseTaking(rows: Pick<EsrContact, "caseTakingFit">[]) {
  const yes = rows.filter(c => c.caseTakingFit === "yes").length;
  const maybe = rows.filter(c => c.caseTakingFit === "maybe").length;
  const no = rows.filter(c => c.caseTakingFit === "no").length;
  return { yes, maybe, no, plausible: yes + maybe };
}

/** NACA expansion contacts, NACA Case-Taking Top 10 first (by priorityRank), then the rest by case-taking rank. */
export function sortNacaExpansion<T extends Pick<EsrContact, "priorityRank" | "caseTakingRank">>(rows: T[]): T[] {
  return rows
    .map((c, i) => ({ c, i }))
    .sort((a, b) => (a.c.priorityRank ?? 1e9) - (b.c.priorityRank ?? 1e9) || (a.c.caseTakingRank ?? 1e9) - (b.c.caseTakingRank ?? 1e9) || a.i - b.i)
    .map(x => x.c);
}

/** Fields an operator can edit on a contact. */
export const ESR_EDITABLE_FIELDS = [
  "name", "firm", "type", "category", "column", "hq", "statesCovered", "publishedFees", "feeAmount",
  "capacitySignals", "email", "phone", "contactUrl", "website", "source", "status", "intel", "risks",
] as const;
export type EsrEditableField = (typeof ESR_EDITABLE_FIELDS)[number];

export const ESR_FEE_FLAG_THRESHOLD = 2000;
export function hasLowPublishedFee(c: Pick<EsrContact, "feeAmount">): boolean {
  return typeof c.feeAmount === "number" && c.feeAmount > 0 && c.feeAmount < ESR_FEE_FLAG_THRESHOLD;
}

export type EsrThreadMessage = {
  id: string;
  direction: "outbound" | "inbound" | "note";
  from: string;
  to: string;
  at: string;
  body: string;
  status?: "drafted" | "sent" | "received" | "logged";
};

export type EsrOutreachThread = {
  id: string;
  contactId: string;
  firm: string;
  from: string;
  to: string;
  altTo: string[];
  subject: string;
  status: "drafted_not_sent" | "sent" | "replied";
  draftedAt: string;
  messages: EsrThreadMessage[];
};

export type EsrActivity = {
  id: string;
  at: string;
  actor: "agent" | "operator" | "system";
  kind: "intel" | "move" | "status" | "follow_up" | "note" | "outreach" | "contact" | "learning" | "acquisition" | "asset";
  message: string;
  contactId?: string | null;
};

// ─── Acquisition sources & channel attribution ────────────────────────────────
/** Workflow: Door Knock / Lead Intake -> Signed Contract -> Paralegal Handoff. */
export const ESR_ACQUISITION_SOURCES = [
  {
    key: "d2d",
    label: "D2D",
    kind: "internal_team",
    vendor: null,
    description: "Door-to-door team using the D2D app with the permit-scan / bankruptcy-overlay red-dot map.",
  },
  {
    key: "infinite_leads",
    label: "Infinite Leads",
    kind: "outside_vendor",
    vendor: "Infinite Leads",
    description: "Named outside vendor supplying leads into the same workflow.",
  },
] as const;
export type EsrAcquisitionSource = (typeof ESR_ACQUISITION_SOURCES)[number]["key"];
export const ESR_ACQUISITION_SOURCE_KEYS = ESR_ACQUISITION_SOURCES.map(s => s.key) as [EsrAcquisitionSource, ...EsrAcquisitionSource[]];
export const ESR_ACQUISITION_WORKFLOW = "Door Knock / Lead Intake -> Signed Contract -> Paralegal Handoff";

export const ESR_LEAD_STAGES = [
  { key: "lead_intake", label: "Lead intake" },
  { key: "appointment_set", label: "Appointment set" },
  { key: "signed_contract", label: "Signed contract" },
  { key: "paralegal_handoff", label: "Paralegal handoff" },
  { key: "lost", label: "Lost / not a fit" },
] as const;
export type EsrLeadStage = (typeof ESR_LEAD_STAGES)[number]["key"];
export const ESR_LEAD_STAGE_KEYS = ESR_LEAD_STAGES.map(s => s.key) as [EsrLeadStage, ...EsrLeadStage[]];
const STAGE_ORDER: Record<EsrLeadStage, number> = { lead_intake: 0, appointment_set: 1, signed_contract: 2, paralegal_handoff: 3, lost: -1 };

/** A real lead or appointment logged by the team or an agent, tagged to its channel. */
export type EsrLead = {
  id: string;
  reference: string;
  acquisitionSource: EsrAcquisitionSource;
  stage: EsrLeadStage;
  /** Furthest stage reached, so a lead lost after signing still counts as signed. */
  maxStage: Exclude<EsrLeadStage, "lost">;
  appointmentAt: string | null;
  revenue: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export function furthestStage(prev: EsrLead["maxStage"], next: EsrLeadStage): EsrLead["maxStage"] {
  if (next === "lost") return prev;
  return STAGE_ORDER[next] > STAGE_ORDER[prev] ? next : prev;
}

export type EsrChannelSummary = {
  source: EsrAcquisitionSource;
  leads: number;
  appointments: number;
  signed: number;
  handoffs: number;
  lost: number;
  revenue: number;
  signRate: number | null;
  handoffRate: number | null;
  revenuePerLead: number | null;
};

export function summarizeChannels(leads: EsrLead[]): EsrChannelSummary[] {
  return ESR_ACQUISITION_SOURCE_KEYS.map(source => {
    const l = leads.filter(x => x.acquisitionSource === source);
    const reached = (s: EsrLead["maxStage"]) => l.filter(x => STAGE_ORDER[x.maxStage] >= STAGE_ORDER[s]).length;
    const signed = reached("signed_contract");
    const revenue = l.reduce((sum, x) => sum + (Number.isFinite(x.revenue) ? x.revenue : 0), 0);
    return {
      source,
      leads: l.length,
      appointments: reached("appointment_set"),
      signed,
      handoffs: reached("paralegal_handoff"),
      lost: l.filter(x => x.stage === "lost").length,
      revenue,
      signRate: l.length ? signed / l.length : null,
      handoffRate: signed ? reached("paralegal_handoff") / signed : null,
      revenuePerLead: l.length ? revenue / l.length : null,
    };
  });
}

// ─── Sellable Products / Asset Sheet ─────────────────────────────────────────
export type EsrAssetPricingModel = { label: string; detail: string };

/** An ESR product or asset that could be sold or licensed to buyers. */
export type EsrAsset = {
  id: string;
  name: string;
  flagship: boolean;
  summary: string;
  capacity: string;
  role: string;
  provenResults: string;
  pricingModels: EsrAssetPricingModel[];
  notes: string;
  source: string;
  updatedAt?: string | null;
};

const ASSET_SOURCE = "Chase Fowler, internal intel (Dec 11 2026)";

/** Seeded from Chase's Dec 11, 2026 intel. Figures are reported, not independently verified here. */
export const ESR_SEED_ASSETS: EsrAsset[] = [
  {
    id: "asset-jamie",
    name: "Jamie (Voice AI Agent)",
    flagship: true,
    summary: "Voice AI agent that sets appointments with specific leads.",
    capacity: "Capable of calling 30,000 people per day",
    role: "Sets appointments with specific leads (permit-scan and bankruptcy-overlay sourced), working alongside the door-to-door team",
    provenResults: "Set 80-99 appointments in two weeks, generating roughly $60k-$70k in revenue",
    pricingModels: [
      { label: "Standalone purchase", detail: "Buyer buys Jamie outright (price not set yet)" },
      { label: "Revenue-share licensing", detail: "Example: buyer gets $300 per closed appointment, ESR takes 30% = $100 per deal" },
    ],
    notes: "Results are as reported by Chase; not verified in this dashboard.",
    source: ASSET_SOURCE,
  },
  { id: "asset-crm", name: "CRM with pipelines and sequences", flagship: false, summary: "", capacity: "", role: "", provenResults: "", pricingModels: [], notes: "", source: ASSET_SOURCE },
  { id: "asset-intake-portal", name: "Intake portal", flagship: false, summary: "", capacity: "", role: "", provenResults: "", pricingModels: [], notes: "", source: ASSET_SOURCE },
  { id: "asset-training-portal", name: "Training portal", flagship: false, summary: "", capacity: "", role: "", provenResults: "", pricingModels: [], notes: "", source: ASSET_SOURCE },
  { id: "asset-my-clients-portal", name: "My-Clients portal", flagship: false, summary: "", capacity: "", role: "", provenResults: "", pricingModels: [], notes: "", source: ASSET_SOURCE },
  { id: "asset-contract-portal", name: "Contract portal", flagship: false, summary: "", capacity: "", role: "", provenResults: "", pricingModels: [], notes: "", source: ASSET_SOURCE },
  { id: "asset-d2d-app", name: "D2D app with red-dot bankruptcy overlay", flagship: false, summary: "", capacity: "", role: "", provenResults: "", pricingModels: [], notes: "", source: ASSET_SOURCE },
  { id: "asset-db-reactivation", name: "Database reactivation", flagship: false, summary: "", capacity: "", role: "", provenResults: "", pricingModels: [], notes: "", source: ASSET_SOURCE },
  { id: "asset-video-software", name: "Video software", flagship: false, summary: "", capacity: "", role: "", provenResults: "", pricingModels: [], notes: "", source: ASSET_SOURCE },
];

export const ESR_ASSET_EDITABLE_FIELDS = ["summary", "capacity", "role", "provenResults", "notes"] as const;

export type EsrDashboardState = {
  persistence: "database" | "memory";
  sendingEnabled: false;
  researchDate: string;
  contacts: EsrContact[];
  threads: EsrOutreachThread[];
  activity: EsrActivity[];
  acquisitionSources: typeof ESR_ACQUISITION_SOURCES;
  acquisitionWorkflow: string;
  leads: EsrLead[];
  assets: EsrAsset[];
};

export const ESR_OUTREACH_FROM = "support@helpcancelsolar.com";
export const ESR_OUTREACH_SUBJECT = "Solar dispute case flow — quick question";
export const ESR_OUTREACH_BODY = [
  "Hi [Attorney Name],",
  "",
  "I'm Chase Fowler with Solar Freedom and Elite Solar Recovery. We work directly with homeowners trying to get out of residential solar contracts and close our own deals.",
  "",
  "As our volume grows, we're looking for a few strong consumer law firms that can take on organized homeowner dispute files when a case needs an attorney. We're open to whatever compliant structure works best for your firm.",
  "",
  "Could you let me know:",
  "- What types of solar cases you handle (loans, leases, PPAs) and which states you cover",
  "- Whether you're open to taking on steady case volume",
  "- How you prefer the handoff to work and a rough fee range",
  "",
  "Happy to jump on a quick 10-minute call if it's a fit.",
  "",
  "Best,",
  "Chase Fowler",
  "Solar Freedom / Elite Solar Recovery",
].join("\n");
