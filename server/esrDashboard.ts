/**
 * ESR AI Agent Dashboard store (/admin/esr-dashboard).
 *
 * Seed contacts come from shared/esrDashboardSeed.json (generated from the
 * Dec 11, 2026 research CSVs). Operator changes are stored as small JSON rows
 * in the existing siteConfig key/value table under "esr:" keys, so no schema
 * migration is needed. Without DATABASE_URL it falls back to process memory.
 *
 * This module never sends email and never touches GoHighLevel.
 */
import { like, eq } from "drizzle-orm";
import { siteConfig } from "../drizzle/schema";
import { getDb } from "./db";
import seed from "../shared/esrDashboardSeed.json";
import {
  ESR_EDITABLE_FIELDS,
  ESR_OUTREACH_BODY,
  ESR_OUTREACH_FROM,
  ESR_OUTREACH_SUBJECT,
  ESR_COLUMNS,
  hasLowPublishedFee,
  ESR_ACQUISITION_SOURCES,
  ESR_ACQUISITION_WORKFLOW,
  ESR_LEAD_STAGES,
  furthestStage,
  type EsrAcquisitionSource,
  type EsrLead,
  type EsrLeadStage,
  ESR_SEED_ASSETS,
  ESR_ASSET_EDITABLE_FIELDS,
  type EsrAsset,
  emptyLearning,
  ESR_PRODUCT_LINES,
  type EsrLearning,
  type EsrActivity,
  type EsrColumn,
  type EsrContact,
  type EsrDashboardState,
  type EsrFollowUp,
  type EsrOutreachThread,
  type EsrThreadMessage,
} from "../shared/esrDashboard";

const PREFIX = "esr:";
const CONTACT_KEY = (id: string) => PREFIX + "contact:" + id;
const THREAD_KEY = (id: string) => PREFIX + "thread:" + id;
const ACTIVITY_KEY = PREFIX + "activity";
const LEAD_PREFIX = PREFIX + "lead:";
const ASSET_PREFIX = PREFIX + "asset:";
const MAX_ACTIVITY = 250;
const MAX_VALUE_BYTES = 60_000;

export const ESR_SEED_CONTACTS: EsrContact[] = (seed.contacts as unknown as EsrContact[]).map(c => ({ ...c, learning: { ...emptyLearning(), ...(c.learning ?? {}) }, updatedAt: null }));
export const ESR_RESEARCH_DATE = seed.researchDate;

const OUTREACH_TARGETS = ["firm-01", "firm-03", "firm-08", "firm-05"] as const;
const DRAFTED_AT = "2026-12-11T17:40:00.000Z";

export function seedThreads(contacts: EsrContact[] = ESR_SEED_CONTACTS): EsrOutreachThread[] {
  return OUTREACH_TARGETS.map(id => {
    const c = contacts.find(x => x.id === id);
    if (!c || !c.email) throw new Error("Outreach target missing email: " + id);
    return {
      id: "thread-" + id,
      contactId: id,
      firm: c.name,
      from: ESR_OUTREACH_FROM,
      to: c.email,
      altTo: c.altEmails ?? [],
      subject: ESR_OUTREACH_SUBJECT,
      status: "drafted_not_sent",
      draftedAt: DRAFTED_AT,
      messages: [{
        id: "draft-" + id,
        direction: "outbound",
        from: ESR_OUTREACH_FROM,
        to: c.email,
        at: DRAFTED_AT,
        body: ESR_OUTREACH_BODY,
        status: "drafted",
      }],
    };
  });
}

function seededActivity(): EsrActivity[] {
  const counts = seed.counts;
  const low = ESR_SEED_CONTACTS.filter(hasLowPublishedFee).map(c => c.name + " (" + c.publishedFees + ")");
  const sellTo = ESR_SEED_CONTACTS.filter(c => c.origin === "buyer_shortlist" && c.column === "sell_to").length;
  const avoid = ESR_SEED_CONTACTS.filter(c => c.status === "avoid").map(c => c.name);
  const at = (hhmm: string) => "2026-12-11T" + hhmm + ":00.000Z";
  const items: Omit<EsrActivity, "id">[] = [
    { at: at("17:00"), actor: "agent", kind: "intel", message: "Seeded " + counts.rankedFirms + " ranked solar-exit firms from ranked-firms.csv (Dec 11 research)." },
    { at: at("17:05"), actor: "agent", kind: "intel", message: "Tagged " + counts.nationwide + " nationwide-claiming case partners: Prevost, Kneupper & Covey, Covar, Energy Consumer Law Group, Bennett Legal." },
    { at: at("17:10"), actor: "agent", kind: "intel", message: "Bundled the other " + (counts.multiState + counts.singleState + counts.singleCity) + " firms by reach: " + counts.multiState + " multi-state, " + counts.singleState + " single-state, " + counts.singleCity + " single-city." },
    { at: at("17:15"), actor: "agent", kind: "intel", message: "Seeded the " + counts.buyers + "-buyer shortlist: " + sellTo + " case-flow buyers in Sell To, " + (counts.buyers - sellTo) + " potential acquirers in Buyers." },
    { at: at("17:20"), actor: "agent", kind: "intel", message: "Fee flag: " + (low.length ? low.join("; ") + " is the only published fee under $2,000." : "no published fee under $2,000.") },
    { at: at("17:25"), actor: "agent", kind: "status", message: "Marked avoid for now (active suits): " + avoid.join(", ") + "." },
    { at: at("18:05"), actor: "agent", kind: "intel", contactId: "internal-rob", message: "Internal counsel intel from Chase: Rob (Elite's current attorney; UT, TX + a few more liberal states) represents Elite only, so files branded Elite Solar Recovery are getting rejected. He now signals he'll put his name on files since Elite says it will switch attorneys; that means representing both Elite and the client (flagged for ethics/conflict review). Jeff is nervous about the transition. Target stays 30-50 deals/month minimum via Jackson and his team." },
    { at: at("18:06"), actor: "agent", kind: "learning", message: "Started Learning Metrics on every tracked firm: compliance structures, fee negotiations, and product-line sellability (intake portal, D2D app, AI agents, CRM builds, database reactivation, video software, leads at $150/pop)." },
    { at: at("18:12"), actor: "agent", kind: "acquisition", message: "Channel tracking on: the " + ESR_ACQUISITION_WORKFLOW + " workflow is fed by two acquisition sources. D2D = door-to-door team on the D2D app with the permit-scan / bankruptcy-overlay red-dot map. Infinite Leads = named outside vendor. Counters start at 0 until real leads are logged." },
    { at: at("18:16"), actor: "agent", kind: "asset", message: "Opened the Sellable Asset Sheet: Jamie (voice AI agent; 30,000 calls/day capacity, 80-99 appointments in two weeks, roughly $60k-$70k revenue as reported; standalone purchase or 30% revenue-share licensing) plus 8 companion assets: CRM with pipelines and sequences, intake portal, training portal, My-Clients portal, contract portal, D2D app with red-dot bankruptcy overlay, database reactivation, video software." },
    { at: at("18:20"), actor: "agent", kind: "intel", message: "Added " + counts.nacaExpansion + " NACA expansion firms (consumer-fraud, lemon-law, auto-finance and class-action members verified on consumeradvocates.org; none overlap the 36 ranked firms). NACA Case-Taking Top 10 ranked by case-taking priority. Nobody was contacted." },
    { at: at("18:30"), actor: "agent", kind: "intel", message: "Reframed the Case Partners view and the NACA Top 10 to case-taking fit: of the 68 Case Partners, 17 Yes, 43 Maybe, 8 No, so 60 firms can plausibly take ESR solar-exit or consumer cases on a flat-fee or per-case basis. Sorted Yes, then Maybe, then No." },
    { at: at("17:40"), actor: "agent", kind: "outreach", message: "Drafted 4 outreach emails from " + ESR_OUTREACH_FROM + " to Prevost, Covar, Energy Consumer Law Group and Bennett Legal. Not sent: waiting on Chase's approval." },
  ];
  return items.map((a, i) => ({ ...a, id: "seed-" + i }));
}

// ─── Storage ─────────────────────────────────────────────────────────────────
const memory = new Map<string, string>();

async function loadRows(): Promise<{ rows: Map<string, string>; persistence: "database" | "memory" }> {
  const db = await getDb();
  if (!db) return { rows: new Map(memory), persistence: "memory" };
  try {
    const result = await db.select({ key: siteConfig.key, value: siteConfig.value }).from(siteConfig).where(like(siteConfig.key, PREFIX + "%"));
    return { rows: new Map(result.map(r => [r.key, r.value])), persistence: "database" };
  } catch (error) {
    console.warn("[ESR Dashboard] DB read failed, using memory:", error);
    return { rows: new Map(memory), persistence: "memory" };
  }
}

async function readKey(key: string): Promise<string | null> {
  const db = await getDb();
  if (!db) return memory.get(key) ?? null;
  try {
    const [row] = await db.select({ value: siteConfig.value }).from(siteConfig).where(eq(siteConfig.key, key)).limit(1);
    return row?.value ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

async function writeKey(key: string, value: unknown) {
  const json = JSON.stringify(value);
  if (Buffer.byteLength(json, "utf8") > MAX_VALUE_BYTES) throw new Error("ESR dashboard record too large");
  memory.set(key, json);
  const db = await getDb();
  if (!db) return;
  await db
    .insert(siteConfig)
    .values({ key, value: json, description: "ESR AI Agent Dashboard state (/admin/esr-dashboard)" })
    .onDuplicateKeyUpdate({ set: { value: json } });
}

function parse<T>(value: string | null | undefined): T | null {
  if (!value) return null;
  try { return JSON.parse(value) as T; } catch { return null; }
}

function mergeLearning(base: EsrLearning, o?: Partial<EsrLearning> | null): EsrLearning {
  if (!o) return base;
  return { ...base, ...o, productFit: { ...base.productFit, ...(o.productFit ?? {}) } };
}

// ─── State ───────────────────────────────────────────────────────────────────
type ContactOverride = Partial<EsrContact> & { custom?: boolean };
type ThreadOverride = { status?: EsrOutreachThread["status"]; messages?: EsrThreadMessage[] };

export async function getEsrDashboardState(): Promise<EsrDashboardState> {
  const { rows, persistence } = await loadRows();
  const contacts: EsrContact[] = ESR_SEED_CONTACTS.map(c => {
    const o = parse<ContactOverride>(rows.get(CONTACT_KEY(c.id)));
    return o ? { ...c, ...o, followUp: { ...c.followUp, ...(o.followUp ?? {}) }, learning: mergeLearning(c.learning, o.learning), id: c.id } : c;
  });
  rows.forEach((value, key) => {
    if (!key.startsWith(PREFIX + "contact:manual-")) return;
    const o = parse<EsrContact>(value);
    if (o) contacts.push({ ...o, learning: mergeLearning(emptyLearning(), o.learning) });
  });

  const threads = seedThreads(ESR_SEED_CONTACTS).map(t => {
    const o = parse<ThreadOverride>(rows.get(THREAD_KEY(t.id)));
    if (!o) return t;
    return { ...t, status: o.status ?? t.status, messages: [...t.messages, ...(o.messages ?? [])] };
  });

  const stored = parse<EsrActivity[]>(rows.get(ACTIVITY_KEY)) ?? [];
  const activity = [...seededActivity(), ...stored].sort((a, b) => b.at.localeCompare(a.at));

  const leads: EsrLead[] = [];
  rows.forEach((value, key) => {
    if (!key.startsWith(LEAD_PREFIX)) return;
    const l = parse<EsrLead>(value);
    if (l) leads.push(l);
  });
  leads.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return {
    persistence, sendingEnabled: false, researchDate: ESR_RESEARCH_DATE, contacts, threads, activity,
    acquisitionSources: ESR_ACQUISITION_SOURCES, acquisitionWorkflow: ESR_ACQUISITION_WORKFLOW, leads,
    assets: ESR_SEED_ASSETS.map(a => {
      const o = parse<Partial<EsrAsset>>(rows.get(ASSET_PREFIX + a.id));
      return o ? { ...a, ...o, id: a.id } : a;
    }),
  };
}

export async function appendEsrActivity(entry: Omit<EsrActivity, "id" | "at"> & { at?: string }): Promise<EsrActivity> {
  const item: EsrActivity = {
    id: "act-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),
    at: entry.at ?? new Date().toISOString(),
    actor: entry.actor,
    kind: entry.kind,
    message: entry.message.slice(0, 600),
    contactId: entry.contactId ?? null,
  };
  const current = parse<EsrActivity[]>(await readKey(ACTIVITY_KEY)) ?? [];
  await writeKey(ACTIVITY_KEY, [item, ...current].slice(0, MAX_ACTIVITY));
  return item;
}

async function currentContact(id: string): Promise<{ contact: EsrContact; override: ContactOverride }> {
  const override = parse<ContactOverride>(await readKey(CONTACT_KEY(id))) ?? {};
  const base = ESR_SEED_CONTACTS.find(c => c.id === id);
  if (base) return { contact: { ...base, ...override, followUp: { ...base.followUp, ...(override.followUp ?? {}) }, learning: mergeLearning(base.learning, override.learning), id }, override };
  if (override.custom) return { contact: { ...(override as EsrContact), learning: mergeLearning(emptyLearning(), override.learning) }, override };
  throw new Error("Unknown ESR contact: " + id);
}

const columnLabel = (k: EsrColumn) => ESR_COLUMNS.find(c => c.key === k)?.label ?? k;

export async function moveEsrContact(id: string, column: EsrColumn, actor: EsrActivity["actor"] = "operator") {
  const { contact, override } = await currentContact(id);
  if (contact.column === column) return contact;
  const next = { ...override, column, updatedAt: new Date().toISOString() };
  await writeKey(CONTACT_KEY(id), next);
  await appendEsrActivity({ actor, kind: "move", contactId: id, message: "Moved " + contact.name + " from " + columnLabel(contact.column) + " to " + columnLabel(column) + "." });
  return { ...contact, column };
}

export async function updateEsrContact(id: string, patch: Partial<Pick<EsrContact, (typeof ESR_EDITABLE_FIELDS)[number]>>, actor: EsrActivity["actor"] = "operator") {
  const { contact, override } = await currentContact(id);
  const clean: Record<string, unknown> = {};
  for (const k of ESR_EDITABLE_FIELDS) if (k in patch) clean[k] = (patch as Record<string, unknown>)[k];
  const next = { ...override, ...clean, updatedAt: new Date().toISOString() };
  await writeKey(CONTACT_KEY(id), next);
  const changed = Object.keys(clean).filter(k => JSON.stringify((contact as Record<string, unknown>)[k]) !== JSON.stringify(clean[k]));
  if (changed.length) {
    const statusChange = changed.includes("status") ? " Status is now " + String(clean.status).replace(/_/g, " ") + "." : "";
    await appendEsrActivity({ actor, kind: changed.includes("status") ? "status" : "contact", contactId: id, message: "Updated " + contact.name + ": " + changed.join(", ") + "." + statusChange });
  }
  return { ...contact, ...clean } as EsrContact;
}

export async function updateEsrFollowUp(id: string, followUp: Partial<EsrFollowUp>, actor: EsrActivity["actor"] = "operator") {
  const { contact, override } = await currentContact(id);
  const merged: EsrFollowUp = { ...contact.followUp, ...followUp };
  await writeKey(CONTACT_KEY(id), { ...override, followUp: merged, updatedAt: new Date().toISOString() });
  const parts: string[] = [];
  if (followUp.outcome && followUp.outcome !== contact.followUp.outcome) parts.push("outcome → " + followUp.outcome.replace(/_/g, " "));
  if (followUp.nextAction !== undefined && followUp.nextAction !== contact.followUp.nextAction) parts.push("next action: " + followUp.nextAction);
  if (followUp.lastTouch !== undefined && followUp.lastTouch !== contact.followUp.lastTouch) parts.push("last touch " + (followUp.lastTouch ?? "cleared"));
  if (followUp.notes !== undefined && followUp.notes !== contact.followUp.notes) parts.push("notes updated");
  if (parts.length) await appendEsrActivity({ actor, kind: followUp.notes !== undefined && parts.length === 1 && parts[0] === "notes updated" ? "note" : "follow_up", contactId: id, message: "Follow-up for " + contact.name + ": " + parts.join("; ") + "." });
  return { ...contact, followUp: merged };
}

export async function addEsrContact(input: Partial<EsrContact> & { name: string; column: EsrColumn }, actor: EsrActivity["actor"] = "operator") {
  const id = "manual-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const contact: EsrContact & { custom: true } = {
    id, origin: "manual", rank: null,
    name: input.name, firm: input.firm || input.name,
    type: input.type ?? (input.column === "buyers" ? "buyer" : input.column === "sell_to" ? "sell_to" : "attorney"),
    category: input.category ?? "manual", column: input.column,
    hq: input.hq ?? "", statesCovered: input.statesCovered ?? "", publishedFees: input.publishedFees ?? "",
    feeAmount: input.feeAmount ?? null, capacitySignals: input.capacitySignals ?? "",
    email: input.email ?? "", altEmails: [], phone: input.phone ?? "", contactUrl: input.contactUrl ?? "", website: input.website ?? "",
    source: input.source || "Added manually", sources: "", status: input.status ?? "researched", viability: "",
    intel: input.intel ?? "", risks: input.risks ?? "", tenure: "", linkedTo: [],
    followUp: { lastTouch: null, nextAction: input.followUp?.nextAction ?? "", outcome: "pending", notes: "" },
    learning: emptyLearning(),
    updatedAt: new Date().toISOString(), custom: true,
  };
  await writeKey(CONTACT_KEY(id), contact);
  await appendEsrActivity({ actor, kind: "contact", contactId: id, message: "Added " + contact.name + " to " + columnLabel(contact.column) + "." });
  return contact;
}

export async function logEsrThreadMessage(threadId: string, msg: { direction: "inbound" | "note"; from?: string; body: string; at?: string }, actor: EsrActivity["actor"] = "operator") {
  const thread = seedThreads().find(t => t.id === threadId);
  if (!thread) throw new Error("Unknown outreach thread: " + threadId);
  const override = parse<ThreadOverride>(await readKey(THREAD_KEY(threadId))) ?? {};
  const entry: EsrThreadMessage = {
    id: "msg-" + Date.now().toString(36),
    direction: msg.direction,
    from: msg.from || (msg.direction === "inbound" ? thread.to : "ESR operator"),
    to: msg.direction === "inbound" ? ESR_OUTREACH_FROM : "",
    at: msg.at ?? new Date().toISOString(),
    body: msg.body.slice(0, 8000),
    status: msg.direction === "inbound" ? "received" : "logged",
  };
  const messages = [...(override.messages ?? []), entry];
  // Logging a reply marks the thread replied. Nothing here sends mail.
  const status = msg.direction === "inbound" ? "replied" : override.status;
  await writeKey(THREAD_KEY(threadId), { status, messages });
  await appendEsrActivity({ actor, kind: "outreach", contactId: thread.contactId, message: msg.direction === "inbound" ? "Logged a reply from " + thread.firm + " on \"" + thread.subject + "\"." : "Added a note to the " + thread.firm + " outreach thread." });
  return entry;
}

export async function updateEsrLearning(id: string, learning: Partial<EsrLearning>, actor: EsrActivity["actor"] = "operator") {
  const { contact, override } = await currentContact(id);
  const merged = mergeLearning(contact.learning, learning);
  await writeKey(CONTACT_KEY(id), { ...override, learning: merged, updatedAt: new Date().toISOString() });
  const parts: string[] = [];
  if (learning.compliance !== undefined && learning.compliance !== contact.learning.compliance) parts.push("compliance structure");
  if (learning.feeNegotiation !== undefined && learning.feeNegotiation !== contact.learning.feeNegotiation) parts.push("fee negotiation");
  if (learning.notes !== undefined && learning.notes !== contact.learning.notes) parts.push("learning notes");
  for (const p of ESR_PRODUCT_LINES) {
    const v = learning.productFit?.[p.key];
    if (v && v !== contact.learning.productFit[p.key]) parts.push(p.label + " → " + v.replace(/_/g, " "));
  }
  if (parts.length) await appendEsrActivity({ actor, kind: "learning", contactId: id, message: "Learning on " + contact.name + ": " + parts.join("; ") + "." });
  return { ...contact, learning: merged };
}

// ─── Acquisition leads ───────────────────────────────────────────────────────
const sourceLabel = (k: EsrAcquisitionSource) => ESR_ACQUISITION_SOURCES.find(s => s.key === k)?.label ?? k;
const stageLabel = (k: EsrLeadStage) => ESR_LEAD_STAGES.find(s => s.key === k)?.label ?? k;

export async function addEsrLead(input: { reference: string; acquisitionSource: EsrAcquisitionSource; stage?: EsrLeadStage; appointmentAt?: string | null; revenue?: number; notes?: string }, actor: EsrActivity["actor"] = "operator") {
  const now = new Date().toISOString();
  const stage = input.stage ?? "lead_intake";
  const lead: EsrLead = {
    id: "lead-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    reference: input.reference.slice(0, 120),
    acquisitionSource: input.acquisitionSource,
    stage,
    maxStage: furthestStage("lead_intake", stage),
    appointmentAt: input.appointmentAt ?? null,
    revenue: input.revenue ?? 0,
    notes: (input.notes ?? "").slice(0, 2000),
    createdAt: now,
    updatedAt: now,
  };
  await writeKey(LEAD_PREFIX + lead.id, lead);
  await appendEsrActivity({ actor, kind: "acquisition", message: "Logged a new " + sourceLabel(lead.acquisitionSource) + " lead (" + lead.reference + ") at " + stageLabel(stage) + "." });
  return lead;
}

export async function updateEsrLead(id: string, patch: { stage?: EsrLeadStage; appointmentAt?: string | null; revenue?: number; notes?: string; acquisitionSource?: EsrAcquisitionSource }, actor: EsrActivity["actor"] = "operator") {
  const lead = parse<EsrLead>(await readKey(LEAD_PREFIX + id));
  if (!lead) throw new Error("Unknown ESR lead: " + id);
  const next: EsrLead = {
    ...lead,
    ...patch,
    notes: patch.notes !== undefined ? patch.notes.slice(0, 2000) : lead.notes,
    maxStage: patch.stage ? furthestStage(lead.maxStage, patch.stage) : lead.maxStage,
    updatedAt: new Date().toISOString(),
  };
  await writeKey(LEAD_PREFIX + id, next);
  const parts: string[] = [];
  if (patch.stage && patch.stage !== lead.stage) parts.push(stageLabel(lead.stage) + " → " + stageLabel(patch.stage));
  if (patch.revenue !== undefined && patch.revenue !== lead.revenue) parts.push("revenue $" + patch.revenue.toLocaleString("en-US"));
  if (patch.acquisitionSource && patch.acquisitionSource !== lead.acquisitionSource) parts.push("source → " + sourceLabel(patch.acquisitionSource));
  if (patch.appointmentAt !== undefined && patch.appointmentAt !== lead.appointmentAt) parts.push("appointment " + (patch.appointmentAt ?? "cleared"));
  if (parts.length) await appendEsrActivity({ actor, kind: "acquisition", message: sourceLabel(next.acquisitionSource) + " lead " + next.reference + ": " + parts.join("; ") + "." });
  return next;
}

// ─── Sellable asset sheet ────────────────────────────────────────────────────
export async function updateEsrAsset(id: string, patch: Partial<Pick<EsrAsset, (typeof ESR_ASSET_EDITABLE_FIELDS)[number] | "pricingModels">>, actor: EsrActivity["actor"] = "operator") {
  const base = ESR_SEED_ASSETS.find(a => a.id === id);
  if (!base) throw new Error("Unknown ESR asset: " + id);
  const override = parse<Partial<EsrAsset>>(await readKey(ASSET_PREFIX + id)) ?? {};
  const current: EsrAsset = { ...base, ...override, id };
  const clean: Record<string, unknown> = {};
  for (const k of [...ESR_ASSET_EDITABLE_FIELDS, "pricingModels"] as const) if (k in patch) clean[k] = (patch as Record<string, unknown>)[k];
  const next = { ...override, ...clean, updatedAt: new Date().toISOString() };
  await writeKey(ASSET_PREFIX + id, next);
  const changed = Object.keys(clean).filter(k => JSON.stringify((current as Record<string, unknown>)[k]) !== JSON.stringify(clean[k]));
  if (changed.length) await appendEsrActivity({ actor, kind: "asset", message: "Updated asset " + base.name + ": " + changed.join(", ") + "." });
  return { ...current, ...clean } as EsrAsset;
}
