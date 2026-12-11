/**
 * ESR AI Agent Dashboard — internal ops tool for Elite Solar Recovery.
 * Route: /admin/esr-dashboard (admin only, client-rendered, not public).
 *
 * Intel store, per-contact follow-ups and learning metrics, outreach log with
 * thread view, 3-column pipeline board, and agent activity feed.
 * Nothing on this page sends email or touches GoHighLevel.
 */
import { useMemo, useState, type DragEvent, type ReactNode } from "react";
import AdminLayout from "@/components/AdminLayout";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { toast } from "sonner";
import {
  Activity, AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Brain, Building2, Columns3, Database, DollarSign,
  Inbox, Loader2, Lock, Mail, MapPin, Phone, Plus, Search, Send, ShieldAlert,
} from "lucide-react";
import {
  sortNacaExpansion, sortByCaseTaking, countCaseTaking, ESR_CASE_TAKING_FIT, type EsrCaseTakingFit,
  ESR_CATEGORIES, ESR_COLUMNS, ESR_OUTCOMES, ESR_PRODUCT_FIT, ESR_PRODUCT_LINES, ESR_STATUSES, ESR_TYPES,
  hasLowPublishedFee, ESR_ACQUISITION_SOURCES, ESR_LEAD_STAGES, summarizeChannels,
  type EsrAcquisitionSource, type EsrChannelSummary, type EsrLead, type EsrLeadStage,
  type EsrAsset,
  type EsrActivity, type EsrCategory, type EsrColumn, type EsrContact, type EsrDashboardState,
  type EsrFollowUp, type EsrLearning, type EsrOutcome, type EsrOutreachThread, type EsrProductFit, type EsrProductLine, type EsrStatus,
} from "@shared/esrDashboard";

const TZ = "America/Denver";
function fmtTime(iso: string | null | undefined) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-US", { timeZone: TZ, month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " MT";
}
const label = <T extends { key: string; label: string }>(list: readonly T[], key: string) => list.find(x => x.key === key)?.label ?? key;
const selectCls = "h-9 rounded-md bg-[#0D0F14] border border-white/10 text-sm text-gray-200 px-2 focus:outline-none focus:border-amber-500/50";
const fieldCls = "bg-[#0D0F14] border-white/10 text-gray-100 placeholder:text-gray-600";

const COLUMN_STYLE: Record<EsrColumn, string> = {
  sell_to: "border-emerald-500/30",
  case_partners: "border-amber-500/30",
  buyers: "border-sky-500/30",
};
const CATEGORY_STYLE: Record<EsrCategory, string> = {
  nationwide: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  multi_state: "bg-purple-500/10 text-purple-300 border-purple-500/30",
  single_state: "bg-blue-500/10 text-blue-300 border-blue-500/30",
  single_city: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
  buyer_shortlist: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  internal_counsel: "bg-rose-500/10 text-rose-300 border-rose-500/30",
  naca_expansion: "bg-teal-500/10 text-teal-300 border-teal-500/30",
  manual: "bg-slate-500/10 text-slate-300 border-slate-500/30",
};
const CASE_FIT_STYLE: Record<EsrCaseTakingFit, string> = {
  yes: "bg-emerald-500/15 text-emerald-200 border-emerald-500/40",
  maybe: "bg-amber-500/15 text-amber-200 border-amber-500/40",
  no: "bg-rose-500/10 text-rose-300 border-rose-500/30",
};
const OUTCOME_STYLE: Record<EsrOutcome, string> = {
  pending: "text-slate-300 border-slate-500/30",
  worked: "text-emerald-300 border-emerald-500/30",
  didnt_work: "text-rose-300 border-rose-500/30",
  no_response: "text-amber-300 border-amber-500/30",
};
const FIT_STYLE: Record<EsrProductFit, string> = {
  unknown: "text-gray-500",
  interested: "text-amber-300",
  pitched: "text-sky-300",
  sold: "text-emerald-300",
  not_interested: "text-rose-300",
};

function CategoryBadge({ c }: { c: EsrContact }) {
  return <Badge className={"text-[10px] border " + CATEGORY_STYLE[c.category]}>{label(ESR_CATEGORIES, c.category)}</Badge>;
}
function PriorityBadge({ c }: { c: EsrContact }) {
  if (!c.priorityRank) return null;
  return <Badge className="text-[10px] border bg-teal-500/15 text-teal-200 border-teal-500/40">NACA Case Top 10 · #{c.priorityRank}</Badge>;
}
function CaseFitBadge({ c }: { c: EsrContact }) {
  if (!c.caseTakingFit) return null;
  return <Badge title={c.caseTakingNote} className={"text-[10px] border " + CASE_FIT_STYLE[c.caseTakingFit]}>Cases: {label(ESR_CASE_TAKING_FIT, c.caseTakingFit)}</Badge>;
}
type CaseFitFilter = "all" | EsrCaseTakingFit;
function CaseFitFilterButtons({ value, onChange, contacts }: { value: CaseFitFilter; onChange: (v: CaseFitFilter) => void; contacts: EsrContact[] }) {
  const n = countCaseTaking(contacts);
  const opts: { key: CaseFitFilter; text: string }[] = [
    { key: "all", text: "All" },
    { key: "yes", text: "Yes (" + n.yes + ")" },
    { key: "maybe", text: "Maybe (" + n.maybe + ")" },
    { key: "no", text: "No (" + n.no + ")" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Case-taking fit filter">
      <span className="text-[11px] text-gray-500 mr-1">Case-taking fit:</span>
      {opts.map(o => (
        <Button key={o.key} size="sm" variant="outline" onClick={() => onChange(o.key)}
          className={"h-7 px-2 text-[11px] border-white/10 " + (value === o.key ? "bg-white/10 text-white" : "text-gray-400")}>{o.text}</Button>
      ))}
    </div>
  );
}
function FeeFlag({ c }: { c: EsrContact }) {
  if (!hasLowPublishedFee(c)) return null;
  return <Badge className="text-[10px] border bg-rose-500/15 text-rose-200 border-rose-500/40"><DollarSign className="w-3 h-3 mr-0.5" />Fee &lt; $2k</Badge>;
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function EsrDashboard() {
  const utils = trpc.useUtils();
  const stateQuery = trpc.esrDashboard.state.useQuery(undefined, { staleTime: 15_000 });
  const data = stateQuery.data as EsrDashboardState | undefined;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [threadId, setThreadId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [tab, setTab] = useState("pipeline");

  const refresh = () => utils.esrDashboard.state.invalidate();
  const onErr = (e: { message: string }) => toast.error(e.message);

  const move = trpc.esrDashboard.moveContact.useMutation({
    onMutate: async ({ id, column }) => {
      await utils.esrDashboard.state.cancel();
      const prev = utils.esrDashboard.state.getData();
      utils.esrDashboard.state.setData(undefined, old => old ? { ...old, contacts: old.contacts.map(c => c.id === id ? { ...c, column } : c) } : old);
      return { prev };
    },
    onError: (e, _v, ctx) => { if (ctx?.prev) utils.esrDashboard.state.setData(undefined, ctx.prev); onErr(e); },
    onSettled: refresh,
  });
  const postActivity = trpc.esrDashboard.postActivity.useMutation({ onSuccess: () => { toast.success("Posted to the agent feed"); refresh(); }, onError: onErr });

  const contacts = data?.contacts ?? [];
  const selected = contacts.find(c => c.id === selectedId) ?? null;
  const thread = data?.threads.find(t => t.id === threadId) ?? null;
  const counts = useMemo(() => Object.fromEntries(ESR_COLUMNS.map(col => [col.key, contacts.filter(c => c.column === col.key).length])) as Record<EsrColumn, number>, [contacts]);
  const moveTo = (id: string, column: EsrColumn) => move.mutate({ id, column });

  return (
    <AdminLayout title="ESR AI Agent Dashboard" subtitle="Elite Solar Recovery internal ops: intel, follow-ups, outreach, pipeline, agent feed">
      <div className="space-y-5">
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-100/90 flex flex-wrap gap-x-5 gap-y-1 items-center">
          <span className="flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" />Internal only. Live email sending is disabled: every outreach needs Chase's explicit approval.</span>
          <span className="flex items-center gap-1.5"><ShieldAlert className="w-3.5 h-3.5" />No GoHighLevel writes from this tool.</span>
          {data && <span className="flex items-center gap-1.5 text-gray-400"><Database className="w-3.5 h-3.5" />Storage: {data.persistence === "database" ? "database (siteConfig)" : "server memory (no DATABASE_URL)"} · Research date {data.researchDate}</span>}
        </div>

        {stateQuery.isLoading ? (
          <div className="flex items-center gap-2 text-gray-400 text-sm"><Loader2 className="w-4 h-4 animate-spin" />Loading ESR intel…</div>
        ) : stateQuery.error ? (
          <div className="text-rose-300 text-sm">Could not load dashboard: {stateQuery.error.message}</div>
        ) : data ? (
          <>
            <StatStrip data={data} counts={counts} />
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList className="bg-[#111318] border border-white/5 flex-wrap h-auto">
                <TabsTrigger value="pipeline"><Columns3 className="w-4 h-4 mr-1" />Pipeline</TabsTrigger>
                <TabsTrigger value="intel"><Database className="w-4 h-4 mr-1" />Intel Store</TabsTrigger>
                <TabsTrigger value="outreach"><Inbox className="w-4 h-4 mr-1" />Outreach Log</TabsTrigger>
                <TabsTrigger value="acquisition"><Send className="w-4 h-4 mr-1" />Acquisition</TabsTrigger>
                <TabsTrigger value="assets"><Building2 className="w-4 h-4 mr-1" />Asset Sheet</TabsTrigger>
                <TabsTrigger value="learning"><BookOpen className="w-4 h-4 mr-1" />Learning Metrics</TabsTrigger>
                <TabsTrigger value="activity"><Activity className="w-4 h-4 mr-1" />Agent Feed</TabsTrigger>
              </TabsList>
              <TabsContent value="pipeline" className="mt-4">
                <PipelineBoard contacts={contacts} counts={counts} onOpen={setSelectedId} onMove={moveTo} />
              </TabsContent>
              <TabsContent value="intel" className="mt-4">
                <IntelStore contacts={contacts} onOpen={setSelectedId} onAdd={() => setAdding(true)} />
              </TabsContent>
              <TabsContent value="outreach" className="mt-4">
                <OutreachLog threads={data.threads} onOpen={setThreadId} />
              </TabsContent>
              <TabsContent value="acquisition" className="mt-4">
                <AcquisitionPanel data={data} />
              </TabsContent>
              <TabsContent value="assets" className="mt-4">
                <AssetSheet assets={data.assets} />
              </TabsContent>
              <TabsContent value="learning" className="mt-4">
                <LearningMetrics contacts={contacts} onOpen={setSelectedId} />
              </TabsContent>
              <TabsContent value="activity" className="mt-4">
                <ActivityFeed activity={data.activity} contacts={contacts} onOpen={setSelectedId} onPost={msg => postActivity.mutate({ message: msg, actor: "agent", kind: "intel" })} posting={postActivity.isPending} />
              </TabsContent>
            </Tabs>
          </>
        ) : null}
      </div>

      <ContactSheet contact={selected} contacts={contacts} threads={data?.threads ?? []} onClose={() => setSelectedId(null)} onMove={moveTo} onOpenThread={id => { setSelectedId(null); setThreadId(id); }} onOpenContact={setSelectedId} />
      <ThreadSheet thread={thread} onClose={() => setThreadId(null)} />
      <AddContactSheet open={adding} onClose={() => setAdding(false)} />
    </AdminLayout>
  );
}

function StatStrip({ data, counts }: { data: EsrDashboardState; counts: Record<EsrColumn, number> }) {
  const c = data.contacts;
  const fit = countCaseTaking(c);
  const stats = [
    { label: "Tracked contacts", value: c.length },
    { label: "Nationwide partners", value: c.filter(x => x.category === "nationwide").length },
    { label: "Geo-bundled firms", value: c.filter(x => ["multi_state", "single_state", "single_city"].includes(x.category)).length },
    { label: "Buyer shortlist", value: c.filter(x => x.category === "buyer_shortlist").length },
    { label: "NACA expansion", value: c.filter(x => x.category === "naca_expansion").length },
    { label: "Plausible case-takers (" + fit.yes + " Yes · " + fit.maybe + " Maybe)", value: fit.plausible },
    { label: "Outreach drafted", value: data.threads.filter(t => t.status === "drafted_not_sent").length },
    { label: "Fee < $2k", value: c.filter(hasLowPublishedFee).length },
    { label: "Follow-ups that worked", value: c.filter(x => x.followUp.outcome === "worked").length },
  ];
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-9 gap-2">
      {stats.map(s => (
        <div key={s.label} className="rounded-lg bg-[#111318] border border-white/5 p-3">
          <div className="text-xl font-semibold text-white">{s.value}</div>
          <div className="text-[11px] text-gray-500">{s.label}</div>
        </div>
      ))}
      <span className="sr-only">Columns: {ESR_COLUMNS.map(col => col.label + " " + counts[col.key]).join(", ")}</span>
    </div>
  );
}

// ─── Pipeline board ──────────────────────────────────────────────────────────
function PipelineBoard({ contacts, counts, onOpen, onMove }: { contacts: EsrContact[]; counts: Record<EsrColumn, number>; onOpen: (id: string) => void; onMove: (id: string, col: EsrColumn) => void }) {
  const [over, setOver] = useState<EsrColumn | null>(null);
  const [q, setQ] = useState("");
  const [fitFilter, setFitFilter] = useState<CaseFitFilter>("all");
  const filtered = contacts.filter(c => !q || (c.name + " " + c.firm + " " + c.statesCovered).toLowerCase().includes(q.toLowerCase()));
  // Case Partners: strictly by case-taking fit (Yes 1..17, Maybe 18..60, No 61..68).
  const columnCards = (col: EsrColumn) => {
    const list = filtered.filter(c => c.column === col);
    if (col !== "case_partners") return list;
    return sortByCaseTaking(list.filter(c => fitFilter === "all" || c.caseTakingFit === fitFilter));
  };
  const onDrop = (e: DragEvent, col: EsrColumn) => {
    e.preventDefault(); setOver(null);
    const id = e.dataTransfer.getData("text/esr-contact");
    const c = contacts.find(x => x.id === id);
    if (c && c.column !== col) onMove(id, col);
  };
  return (
    <div className="space-y-3">
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-gray-500 absolute left-2.5 top-2.5" />
        <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Filter cards…" className={fieldCls + " pl-8"} />
      </div>
      <CaseFitFilterButtons value={fitFilter} onChange={setFitFilter} contacts={contacts} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {ESR_COLUMNS.map((col, idx) => (
          <section
            key={col.key}
            onDragOver={e => { e.preventDefault(); setOver(col.key); }}
            onDragLeave={() => setOver(o => (o === col.key ? null : o))}
            onDrop={e => onDrop(e, col.key)}
            className={"rounded-xl border bg-[#111318] p-3 min-h-[300px] transition-colors " + COLUMN_STYLE[col.key] + (over === col.key ? " bg-white/[0.04]" : "")}
          >
            <header className="flex items-center justify-between mb-1">
              <h2 className="text-white font-semibold text-sm">{col.label}</h2>
              <Badge className="bg-white/10 text-white border-white/10">{counts[col.key]}</Badge>
            </header>
            <p className="text-[11px] text-gray-500 mb-3">{col.key === "case_partners" ? "Attorneys rated by case-taking fit (Yes / Maybe / No): can they take ESR solar-exit or consumer cases on a flat-fee or per-case basis? Sorted Yes → Maybe → No." : col.hint}</p>
            <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
              {columnCards(col.key).map(c => (
                <article
                  key={c.id}
                  draggable
                  onDragStart={e => { e.dataTransfer.setData("text/esr-contact", c.id); e.dataTransfer.effectAllowed = "move"; }}
                  className="rounded-lg bg-[#171a21] border border-white/8 p-2.5 cursor-grab active:cursor-grabbing hover:border-white/20"
                >
                  <button type="button" onClick={() => onOpen(c.id)} className="text-left w-full">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm text-white font-medium leading-tight">{c.column === "case_partners" && c.caseTakingRank ? "#" + c.caseTakingRank + " " : c.rank ? "#" + c.rank + " " : ""}{c.name}</span>
                      <span className={"text-[10px] px-1.5 py-0.5 rounded border shrink-0 " + OUTCOME_STYLE[c.followUp.outcome]}>{label(ESR_OUTCOMES, c.followUp.outcome)}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      <CategoryBadge c={c} />
                      <PriorityBadge c={c} />
                      <CaseFitBadge c={c} />
                      <FeeFlag c={c} />
                      {c.status === "avoid" && <Badge className="text-[10px] border bg-rose-500/10 text-rose-300 border-rose-500/30">Avoid</Badge>}
                      {c.status === "outreach_drafted" && <Badge className="text-[10px] border bg-sky-500/10 text-sky-300 border-sky-500/30">Drafted, not sent</Badge>}
                    </div>
                    {c.column === "case_partners" && c.caseTakingNote && <p className="text-[11px] text-gray-400 mt-1.5 line-clamp-2">{c.caseTakingNote}</p>}
                    {c.followUp.nextAction && <p className="text-[11px] text-gray-500 mt-1.5 line-clamp-2">Next: {c.followUp.nextAction}</p>}
                  </button>
                  <div className="flex gap-1 mt-2">
                    {idx > 0 && <Button size="sm" variant="ghost" className="h-6 px-1.5 text-[11px] text-gray-400" onClick={() => onMove(c.id, ESR_COLUMNS[idx - 1].key)}><ArrowLeft className="w-3 h-3 mr-0.5" />{ESR_COLUMNS[idx - 1].label}</Button>}
                    {idx < ESR_COLUMNS.length - 1 && <Button size="sm" variant="ghost" className="h-6 px-1.5 text-[11px] text-gray-400 ml-auto" onClick={() => onMove(c.id, ESR_COLUMNS[idx + 1].key)}>{ESR_COLUMNS[idx + 1].label}<ArrowRight className="w-3 h-3 ml-0.5" /></Button>}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

// ─── Intel store ─────────────────────────────────────────────────────────────
function IntelStore({ contacts, onOpen, onAdd }: { contacts: EsrContact[]; onOpen: (id: string) => void; onAdd: () => void }) {
  const [q, setQ] = useState("");
  const [col, setCol] = useState<"all" | EsrColumn>("all");
  const [cat, setCat] = useState<"all" | EsrCategory>("all");
  const [feeOnly, setFeeOnly] = useState(false);
  const [fitFilter, setFitFilter] = useState<CaseFitFilter>("all");
  const matched = contacts.filter(c =>
    (col === "all" || c.column === col) &&
    (cat === "all" || c.category === cat) &&
    (fitFilter === "all" || c.caseTakingFit === fitFilter) &&
    (!feeOnly || hasLowPublishedFee(c)) &&
    (!q || [c.name, c.firm, c.statesCovered, c.hq, c.email, c.capacitySignals, c.intel, c.publishedFees].join(" ").toLowerCase().includes(q.toLowerCase())),
  );
  // Case Partners / NACA views: strictly by case-taking rank. Otherwise NACA expansion sits after the rest, Case-Taking Top 10 first.
  const caseView = col === "case_partners" || cat === "naca_expansion" || fitFilter !== "all";
  const rows = caseView
    ? sortByCaseTaking(matched)
    : [...matched.filter(c => c.category !== "naca_expansion"), ...sortNacaExpansion(matched.filter(c => c.category === "naca_expansion"))];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 items-center">
        <div className="relative w-64">
          <Search className="w-4 h-4 text-gray-500 absolute left-2.5 top-2.5" />
          <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, state, intel…" className={fieldCls + " pl-8"} />
        </div>
        <select className={selectCls} value={col} onChange={e => setCol(e.target.value as typeof col)}>
          <option value="all">All columns</option>
          {ESR_COLUMNS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
        </select>
        <select className={selectCls} value={cat} onChange={e => setCat(e.target.value as typeof cat)}>
          <option value="all">All categories</option>
          {ESR_CATEGORIES.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
        </select>
        <Button size="sm" variant="outline" className={"h-9 border-teal-500/40 text-xs " + (cat === "naca_expansion" ? "bg-teal-500/20 text-teal-100" : "text-teal-300")} onClick={() => setCat(cat === "naca_expansion" ? "all" : "naca_expansion")}>NACA expansion</Button>
        <CaseFitFilterButtons value={fitFilter} onChange={setFitFilter} contacts={contacts} />
        <label className="flex items-center gap-1.5 text-xs text-gray-300">
          <input type="checkbox" checked={feeOnly} onChange={e => setFeeOnly(e.target.checked)} /> Published fee &lt; $2,000
        </label>
        <span className="text-xs text-gray-500">{rows.length} of {contacts.length}</span>
        <Button size="sm" className="ml-auto bg-amber-500 hover:bg-amber-400 text-black" onClick={onAdd}><Plus className="w-4 h-4 mr-1" />Add contact</Button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-white/5">
        <table className="w-full text-sm">
          <thead className="bg-[#111318] text-gray-400 text-xs">
            <tr>{["#", "Name / firm", "Category", "Column", "States covered", "Published fees", "Contact", "Status", "Outcome"].map(h => <th key={h} className="text-left font-medium px-3 py-2 whitespace-nowrap">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map(c => (
              <tr key={c.id} onClick={() => onOpen(c.id)} className="border-t border-white/5 hover:bg-white/[0.03] cursor-pointer align-top">
                <td className="px-3 py-2 text-gray-500">{caseView && c.caseTakingRank ? c.caseTakingRank : c.rank ?? (c.priorityRank ? "#" + c.priorityRank : "—")}</td>
                <td className="px-3 py-2"><div className="text-white">{c.name}</div><div className="text-[11px] text-gray-500">{c.primaryAttorney ? c.primaryAttorney + " · " : ""}{label(ESR_TYPES, c.type)}</div></td>
                <td className="px-3 py-2"><div className="flex flex-wrap gap-1"><CategoryBadge c={c} /><PriorityBadge c={c} /><CaseFitBadge c={c} /></div></td>
                <td className="px-3 py-2 text-gray-300 whitespace-nowrap">{label(ESR_COLUMNS, c.column)}</td>
                <td className="px-3 py-2 text-gray-400 text-xs max-w-[260px]"><span className="line-clamp-2">{c.statesCovered || "—"}</span></td>
                <td className="px-3 py-2 text-xs max-w-[200px]"><div className="flex flex-col gap-1"><span className="text-gray-300 line-clamp-2">{c.publishedFees || "Not published"}</span><FeeFlag c={c} /></div></td>
                <td className="px-3 py-2 text-xs text-gray-300 whitespace-nowrap">{c.email || (c.contactUrl ? "Contact page" : "")}{c.email || c.contactUrl ? <br /> : null}{c.phone || (!c.email && !c.contactUrl ? "Not published" : "")}</td>
                <td className="px-3 py-2 text-xs text-gray-300 whitespace-nowrap">{label(ESR_STATUSES, c.status)}</td>
                <td className="px-3 py-2"><span className={"text-[10px] px-1.5 py-0.5 rounded border " + OUTCOME_STYLE[c.followUp.outcome]}>{label(ESR_OUTCOMES, c.followUp.outcome)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Outreach log + thread view ──────────────────────────────────────────────
function OutreachLog({ threads, onOpen }: { threads: EsrOutreachThread[]; onOpen: (id: string) => void }) {
  return (
    <div className="space-y-3">
      <div className="text-xs text-gray-400 flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" />Sends from support@helpcancelsolar.com are gated: these are drafts until Chase explicitly approves. This dashboard has no send button.</div>
      <div className="grid gap-2">
        {threads.map(t => {
          const replies = t.messages.filter(m => m.direction === "inbound").length;
          return (
            <button key={t.id} type="button" onClick={() => onOpen(t.id)} className="text-left rounded-xl bg-[#111318] border border-white/5 hover:border-white/15 p-3 flex flex-wrap gap-3 items-center">
              <Mail className="w-4 h-4 text-amber-400" />
              <div className="min-w-0 flex-1">
                <div className="text-white text-sm font-medium">{t.firm}</div>
                <div className="text-xs text-gray-500">{t.from} → {t.to}{t.altTo.length ? " (alt: " + t.altTo.join(", ") + ")" : ""}</div>
                <div className="text-xs text-gray-400 mt-0.5">{t.subject}</div>
              </div>
              <Badge className={"border text-[10px] " + (t.status === "replied" ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30" : t.status === "sent" ? "bg-sky-500/10 text-sky-300 border-sky-500/30" : "bg-amber-500/10 text-amber-300 border-amber-500/30")}>
                {t.status === "drafted_not_sent" ? "Drafted (Not Sent)" : t.status === "replied" ? "Replied" : "Sent"}
              </Badge>
              <span className="text-xs text-gray-500">{replies ? replies + " repl" + (replies === 1 ? "y" : "ies") : "No replies yet — awaiting send"}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ThreadSheet({ thread, onClose }: { thread: EsrOutreachThread | null; onClose: () => void }) {
  const utils = trpc.useUtils();
  const [body, setBody] = useState("");
  const [from, setFrom] = useState("");
  const [direction, setDirection] = useState<"inbound" | "note">("inbound");
  const log = trpc.esrDashboard.logThreadMessage.useMutation({
    onSuccess: () => { setBody(""); setFrom(""); toast.success("Logged"); utils.esrDashboard.state.invalidate(); },
    onError: e => toast.error(e.message),
  });
  return (
    <Sheet open={!!thread} onOpenChange={o => { if (!o) onClose(); }}>
      <SheetContent side="right" className="bg-[#111318] border-white/10 text-gray-200 w-full sm:max-w-xl overflow-y-auto">
        {thread && (
          <>
            <SheetHeader>
              <SheetTitle className="text-white">{thread.subject}</SheetTitle>
              <SheetDescription className="text-gray-400">{thread.firm} · {thread.from} → {thread.to}</SheetDescription>
            </SheetHeader>
            <div className="px-4 pb-6 space-y-3">
              <div className="rounded-lg border border-amber-500/25 bg-amber-500/5 p-2 text-xs text-amber-100 flex gap-1.5"><Lock className="w-3.5 h-3.5 mt-0.5 shrink-0" />Drafted (Not Sent). Live sending is disabled here and requires Chase's explicit approval.</div>
              {thread.messages.map(m => (
                <div key={m.id} className={"rounded-lg border p-3 text-sm " + (m.direction === "outbound" ? "border-white/10 bg-[#171a21]" : m.direction === "inbound" ? "border-emerald-500/25 bg-emerald-500/5" : "border-slate-500/25 bg-slate-500/5")}>
                  <div className="text-[11px] text-gray-500 mb-2 flex flex-wrap gap-x-3">
                    <span>{m.direction === "outbound" ? "Outbound draft" : m.direction === "inbound" ? "Reply" : "Note"}</span>
                    <span>From: {m.from}</span>{m.to && <span>To: {m.to}</span>}<span>{fmtTime(m.at)}</span>
                    {m.status === "drafted" && <span className="text-amber-300">Not sent</span>}
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-gray-200 text-sm">{m.body}</pre>
                </div>
              ))}
              {!thread.messages.some(m => m.direction === "inbound") && <p className="text-xs text-gray-500">No replies yet — awaiting send.</p>}
              <div className="border-t border-white/10 pt-3 space-y-2">
                <div className="text-xs text-gray-400">Log a reply or note manually (future inbox sync can post here too)</div>
                <div className="flex gap-2">
                  <select className={selectCls} value={direction} onChange={e => setDirection(e.target.value as "inbound" | "note")}>
                    <option value="inbound">Incoming reply</option>
                    <option value="note">Internal note</option>
                  </select>
                  {direction === "inbound" && <Input value={from} onChange={e => setFrom(e.target.value)} placeholder={thread.to} className={fieldCls} />}
                </div>
                <Textarea value={body} onChange={e => setBody(e.target.value)} rows={4} placeholder="Paste the reply or write a note…" className={fieldCls} />
                <Button size="sm" disabled={!body.trim() || log.isPending} onClick={() => log.mutate({ threadId: thread.id, direction, body, from: from || undefined })}>
                  {log.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Log to thread"}
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

// ─── Learning metrics ────────────────────────────────────────────────────────
function LearningMetrics({ contacts, onOpen }: { contacts: EsrContact[]; onOpen: (id: string) => void }) {
  const withCompliance = contacts.filter(c => c.learning.compliance.trim()).length;
  const withFees = contacts.filter(c => c.learning.feeNegotiation.trim()).length;
  const learned = contacts.filter(c => c.learning.compliance.trim() || c.learning.feeNegotiation.trim() || c.learning.notes.trim() || Object.values(c.learning.productFit).some(v => v !== "unknown"));
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div className="rounded-lg bg-[#111318] border border-white/5 p-3"><div className="text-xl text-white font-semibold">{withCompliance}</div><div className="text-[11px] text-gray-500">Firms with a known compliance structure</div></div>
        <div className="rounded-lg bg-[#111318] border border-white/5 p-3"><div className="text-xl text-white font-semibold">{withFees}</div><div className="text-[11px] text-gray-500">Firms with fee-negotiation notes</div></div>
        <div className="rounded-lg bg-[#111318] border border-white/5 p-3"><div className="text-xl text-white font-semibold">{learned.length} / {contacts.length}</div><div className="text-[11px] text-gray-500">Tracked firms with any learning logged</div></div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-white/5">
        <table className="w-full text-xs">
          <thead className="bg-[#111318] text-gray-400"><tr><th className="text-left px-3 py-2 font-medium">Product line</th>{ESR_PRODUCT_FIT.map(f => <th key={f.key} className="text-left px-3 py-2 font-medium">{f.label}</th>)}</tr></thead>
          <tbody>
            {ESR_PRODUCT_LINES.map(p => (
              <tr key={p.key} className="border-t border-white/5">
                <td className="px-3 py-2 text-white">{p.label}</td>
                {ESR_PRODUCT_FIT.map(f => {
                  const n = contacts.filter(c => c.learning.productFit[p.key] === f.key).length;
                  return <td key={f.key} className={"px-3 py-2 " + (n ? FIT_STYLE[f.key] : "text-gray-700")}>{n}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-2">
        <h3 className="text-sm text-white font-medium">Firms with learning logged</h3>
        {learned.length === 0 && <p className="text-xs text-gray-500">Nothing logged yet. Open any contact → Learning tab.</p>}
        {learned.map(c => (
          <button key={c.id} type="button" onClick={() => onOpen(c.id)} className="w-full text-left rounded-lg bg-[#111318] border border-white/5 hover:border-white/15 p-3 text-xs space-y-1">
            <div className="flex gap-2 items-center"><span className="text-white text-sm">{c.name}</span><CategoryBadge c={c} /></div>
            {c.learning.compliance && <div><span className="text-gray-500">Compliance: </span><span className="text-gray-300">{c.learning.compliance}</span></div>}
            {c.learning.feeNegotiation && <div><span className="text-gray-500">Fees: </span><span className="text-gray-300">{c.learning.feeNegotiation}</span></div>}
            <div className="flex flex-wrap gap-2">{ESR_PRODUCT_LINES.filter(p => c.learning.productFit[p.key] !== "unknown").map(p => <span key={p.key} className={FIT_STYLE[c.learning.productFit[p.key]]}>{p.label}: {label(ESR_PRODUCT_FIT, c.learning.productFit[p.key])}</span>)}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Activity feed ───────────────────────────────────────────────────────────
function ActivityFeed({ activity, contacts, onOpen, onPost, posting }: { activity: EsrActivity[]; contacts: EsrContact[]; onOpen: (id: string) => void; onPost: (m: string) => void; posting: boolean }) {
  const [msg, setMsg] = useState("");
  return (
    <div className="space-y-3 max-w-3xl">
      <div className="flex gap-2">
        <Input value={msg} onChange={e => setMsg(e.target.value)} placeholder="Post an agent intel line, e.g. Found two more attorneys willing to take a meeting" className={fieldCls} />
        <Button disabled={msg.trim().length < 3 || posting} onClick={() => { onPost(msg.trim()); setMsg(""); }}><Send className="w-4 h-4" /></Button>
      </div>
      <p className="text-[11px] text-gray-500">Agents can also post via POST /api/admin/esr-dashboard/activity (API key with esr:write) or tRPC esrDashboard.postActivity.</p>
      <ol className="space-y-2">
        {activity.map(a => {
          const c = a.contactId ? contacts.find(x => x.id === a.contactId) : null;
          return (
            <li key={a.id} className="rounded-lg bg-[#111318] border border-white/5 p-3 flex gap-3">
              <div className="mt-0.5">{a.actor === "agent" ? <Brain className="w-4 h-4 text-amber-400" /> : <Building2 className="w-4 h-4 text-gray-400" />}</div>
              <div className="min-w-0">
                <p className="text-sm text-gray-200">{a.message}</p>
                <div className="text-[11px] text-gray-500 mt-1 flex gap-2 flex-wrap">
                  <span>{fmtTime(a.at)}</span><span>· {a.actor}</span><span>· {a.kind.replace(/_/g, " ")}</span>
                  {c && <button type="button" className="text-amber-300 hover:underline" onClick={() => onOpen(c.id)}>· {c.name}</button>}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// ─── Contact sheet (details, follow-up, learning) ────────────────────────────
function Row({ k, children }: { k: string; children: ReactNode }) {
  return <div className="grid grid-cols-[120px_1fr] gap-2 text-xs"><span className="text-gray-500">{k}</span><span className="text-gray-200 break-words">{children}</span></div>;
}

function ContactSheet({ contact, contacts, threads, onClose, onMove, onOpenThread, onOpenContact }: {
  contact: EsrContact | null; contacts: EsrContact[]; threads: EsrOutreachThread[]; onClose: () => void;
  onMove: (id: string, col: EsrColumn) => void; onOpenThread: (id: string) => void; onOpenContact: (id: string) => void;
}) {
  return (
    <Sheet open={!!contact} onOpenChange={o => { if (!o) onClose(); }}>
      <SheetContent side="right" className="bg-[#111318] border-white/10 text-gray-200 w-full sm:max-w-xl overflow-y-auto">
        {contact && <ContactBody key={contact.id + (contact.updatedAt ?? "")} contact={contact} contacts={contacts} threads={threads} onMove={onMove} onOpenThread={onOpenThread} onOpenContact={onOpenContact} />}
      </SheetContent>
    </Sheet>
  );
}

function ContactBody({ contact: c, contacts, threads, onMove, onOpenThread, onOpenContact }: {
  contact: EsrContact; contacts: EsrContact[]; threads: EsrOutreachThread[];
  onMove: (id: string, col: EsrColumn) => void; onOpenThread: (id: string) => void; onOpenContact: (id: string) => void;
}) {
  const utils = trpc.useUtils();
  const done = (m: string) => { toast.success(m); utils.esrDashboard.state.invalidate(); };
  const onErr = (e: { message: string }) => toast.error(e.message);
  const saveFollow = trpc.esrDashboard.updateFollowUp.useMutation({ onSuccess: () => done("Follow-up saved"), onError: onErr });
  const saveContact = trpc.esrDashboard.updateContact.useMutation({ onSuccess: () => done("Contact saved"), onError: onErr });
  const saveLearning = trpc.esrDashboard.updateLearning.useMutation({ onSuccess: () => done("Learning saved"), onError: onErr });
  const [fu, setFu] = useState<EsrFollowUp>(c.followUp);
  const [ln, setLn] = useState<EsrLearning>(c.learning);
  const [edit, setEdit] = useState({ email: c.email, phone: c.phone, statesCovered: c.statesCovered, publishedFees: c.publishedFees, feeAmount: c.feeAmount == null ? "" : String(c.feeAmount), capacitySignals: c.capacitySignals, status: c.status as EsrStatus, category: c.category as EsrCategory });
  const thread = threads.find(t => t.contactId === c.id);
  const linked = c.linkedTo.map(id => contacts.find(x => x.id === id)).filter((x): x is EsrContact => !!x);

  return (
    <>
      <SheetHeader>
        <SheetTitle className="text-white">{c.column === "case_partners" && c.caseTakingRank ? "#" + c.caseTakingRank + " " : c.rank ? "#" + c.rank + " " : ""}{c.name}</SheetTitle>
        <SheetDescription className="text-gray-400">{c.firm}</SheetDescription>
      </SheetHeader>
      <div className="px-4 pb-6 space-y-3">
        <div className="flex flex-wrap gap-1.5 items-center">
          <CategoryBadge c={c} /><PriorityBadge c={c} /><CaseFitBadge c={c} /><FeeFlag c={c} />
          <Badge className="text-[10px] border border-white/10 bg-white/5 text-gray-300">{label(ESR_STATUSES, c.status)}</Badge>
          <select className={selectCls + " ml-auto h-8"} value={c.column} onChange={e => onMove(c.id, e.target.value as EsrColumn)}>
            {ESR_COLUMNS.map(col => <option key={col.key} value={col.key}>Column: {col.label}</option>)}
          </select>
        </div>
        {thread && <Button size="sm" variant="outline" className="border-white/10" onClick={() => onOpenThread(thread.id)}><Mail className="w-4 h-4 mr-1" />Outreach thread (drafted, not sent)</Button>}
        <Tabs defaultValue="follow">
          <TabsList className="bg-[#0D0F14] border border-white/5">
            <TabsTrigger value="follow">Follow-up</TabsTrigger>
            <TabsTrigger value="learning">Learning</TabsTrigger>
            <TabsTrigger value="intel">Intel</TabsTrigger>
            <TabsTrigger value="edit">Edit</TabsTrigger>
          </TabsList>

          <TabsContent value="follow" className="space-y-2 mt-3">
            <label className="text-xs text-gray-400 block">Last touch
              <Input type="date" value={fu.lastTouch?.slice(0, 10) ?? ""} onChange={e => setFu({ ...fu, lastTouch: e.target.value || null })} className={fieldCls + " mt-1"} />
            </label>
            <label className="text-xs text-gray-400 block">Next action
              <Input value={fu.nextAction} onChange={e => setFu({ ...fu, nextAction: e.target.value })} className={fieldCls + " mt-1"} />
            </label>
            <div className="text-xs text-gray-400">Outcome</div>
            <div className="flex flex-wrap gap-1.5">
              {ESR_OUTCOMES.map(o => (
                <button key={o.key} type="button" onClick={() => setFu({ ...fu, outcome: o.key })} className={"text-xs px-2 py-1 rounded border " + (fu.outcome === o.key ? OUTCOME_STYLE[o.key] + " bg-white/10" : "border-white/10 text-gray-500")}>{o.label}</button>
              ))}
            </div>
            <label className="text-xs text-gray-400 block">Notes
              <Textarea rows={4} value={fu.notes} onChange={e => setFu({ ...fu, notes: e.target.value })} className={fieldCls + " mt-1"} />
            </label>
            <Button size="sm" disabled={saveFollow.isPending} onClick={() => saveFollow.mutate({ id: c.id, followUp: fu })}>Save follow-up</Button>
          </TabsContent>

          <TabsContent value="learning" className="space-y-2 mt-3">
            <label className="text-xs text-gray-400 block">Compliance structure
              <Textarea rows={3} value={ln.compliance} onChange={e => setLn({ ...ln, compliance: e.target.value })} placeholder="e.g. flat referral fee not allowed; ABS in AZ; co-counsel only…" className={fieldCls + " mt-1"} />
            </label>
            <label className="text-xs text-gray-400 block">Fee negotiation
              <Textarea rows={3} value={ln.feeNegotiation} onChange={e => setLn({ ...ln, feeNegotiation: e.target.value })} placeholder="What they offered, what we asked, where it landed" className={fieldCls + " mt-1"} />
            </label>
            <div className="text-xs text-gray-400">Product-line sellability</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {ESR_PRODUCT_LINES.map(p => (
                <label key={p.key} className="flex items-center justify-between gap-2 text-xs rounded border border-white/5 px-2 py-1">
                  <span className="text-gray-300">{p.label}</span>
                  <select className={selectCls + " h-7 text-xs"} value={ln.productFit[p.key]} onChange={e => setLn({ ...ln, productFit: { ...ln.productFit, [p.key as EsrProductLine]: e.target.value as EsrProductFit } })}>
                    {ESR_PRODUCT_FIT.map(f => <option key={f.key} value={f.key}>{f.label}</option>)}
                  </select>
                </label>
              ))}
            </div>
            <label className="text-xs text-gray-400 block">Learning notes
              <Textarea rows={2} value={ln.notes} onChange={e => setLn({ ...ln, notes: e.target.value })} className={fieldCls + " mt-1"} />
            </label>
            <Button size="sm" disabled={saveLearning.isPending} onClick={() => saveLearning.mutate({ id: c.id, learning: ln })}>Save learning</Button>
          </TabsContent>

          <TabsContent value="intel" className="space-y-2 mt-3">
            <Row k="Type">{label(ESR_TYPES, c.type)}</Row>
            {c.hq && <Row k="HQ"><MapPin className="w-3 h-3 inline mr-1" />{c.hq}</Row>}
            <Row k="States covered">{c.statesCovered || "—"}</Row>
            <Row k="Published fees">{c.publishedFees || "Not published"}</Row>
            <Row k="Capacity signals">{c.capacitySignals || "—"}</Row>
            <Row k="Email">{c.email ? <a className="text-amber-300" href={"mailto:" + c.email} onClick={e => e.preventDefault()}>{c.email}</a> : "Not published"}{c.altEmails.length ? " (also " + c.altEmails.join(", ") + ")" : ""}</Row>
            <Row k="Phone">{c.phone ? <><Phone className="w-3 h-3 inline mr-1" />{c.phone}</> : "Not published"}</Row>
            {c.website && <Row k="Website"><a className="text-amber-300" href={c.website} target="_blank" rel="noreferrer">{c.website}</a></Row>}
            {c.contactUrl && <Row k="Contact page"><a className="text-amber-300" href={c.contactUrl} target="_blank" rel="noreferrer">{c.contactUrl}</a></Row>}
            {c.primaryAttorney && <Row k="NACA member">{c.primaryAttorney}</Row>}
            {c.nacaProofUrl && <Row k="NACA proof"><a className="text-amber-300" href={c.nacaProofUrl} target="_blank" rel="noreferrer">{c.nacaProofUrl}</a></Row>}
            {c.practiceFocus && <Row k="Practice focus">{c.practiceFocus}</Row>}
            {c.caseTakingFit && <Row k="Case-taking fit"><span className="text-white">{label(ESR_CASE_TAKING_FIT, c.caseTakingFit)}</span>{c.caseTakingRank ? " (case-taking rank #" + c.caseTakingRank + " of 68)" : ""}{c.caseTakingNote ? ": " + c.caseTakingNote : ""}</Row>}
            {c.sizeSignal && <Row k="Size signal">{c.sizeSignal}</Row>}
            {c.viability && <Row k="Viability">{c.viability}</Row>}
            {c.intel && <Row k="Intel">{c.intel}</Row>}
            {c.risks && <Row k="Risks"><AlertTriangle className="w-3 h-3 inline mr-1 text-amber-400" />{c.risks}</Row>}
            {c.tenure && <Row k="Tenure">{c.tenure}</Row>}
            <Row k="Source">{c.source}</Row>
            {c.sources && <Row k="Evidence"><span className="text-gray-400">{c.sources}</span></Row>}
            {linked.length > 0 && <Row k="Also tracked as">{linked.map(l => <button key={l.id} type="button" className="text-amber-300 hover:underline mr-2" onClick={() => onOpenContact(l.id)}>{l.name} ({label(ESR_COLUMNS, l.column)})</button>)}</Row>}
          </TabsContent>

          <TabsContent value="edit" className="space-y-2 mt-3">
            {([["email", "Email"], ["phone", "Phone"], ["statesCovered", "States covered"], ["publishedFees", "Published fees (text)"], ["feeAmount", "Lowest published fee, $ (drives the < $2k flag)"], ["capacitySignals", "Capacity signals"]] as const).map(([k, l]) => (
              <label key={k} className="text-xs text-gray-400 block">{l}
                <Input value={edit[k]} onChange={e => setEdit({ ...edit, [k]: e.target.value })} className={fieldCls + " mt-1"} />
              </label>
            ))}
            <div className="flex gap-2">
              <select className={selectCls} value={edit.status} onChange={e => setEdit({ ...edit, status: e.target.value as EsrStatus })}>{ESR_STATUSES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}</select>
              <select className={selectCls} value={edit.category} onChange={e => setEdit({ ...edit, category: e.target.value as EsrCategory })}>{ESR_CATEGORIES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}</select>
            </div>
            <Button size="sm" disabled={saveContact.isPending} onClick={() => {
              const fee = edit.feeAmount.trim() === "" ? null : Number(edit.feeAmount.replace(/[$,]/g, ""));
              if (fee !== null && Number.isNaN(fee)) { toast.error("Fee amount must be a number"); return; }
              saveContact.mutate({ id: c.id, patch: { email: edit.email.trim(), phone: edit.phone.trim(), statesCovered: edit.statesCovered, publishedFees: edit.publishedFees, feeAmount: fee, capacitySignals: edit.capacitySignals, status: edit.status, category: edit.category } });
            }}>Save contact</Button>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}

function AddContactSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const utils = trpc.useUtils();
  const blank = { name: "", firm: "", column: "case_partners" as EsrColumn, category: "manual" as EsrCategory, statesCovered: "", publishedFees: "", email: "", phone: "", source: "", capacitySignals: "", nextAction: "" };
  const [f, setF] = useState(blank);
  const add = trpc.esrDashboard.addContact.useMutation({
    onSuccess: () => { toast.success("Contact added"); setF(blank); utils.esrDashboard.state.invalidate(); onClose(); },
    onError: e => toast.error(e.message),
  });
  return (
    <Sheet open={open} onOpenChange={o => { if (!o) onClose(); }}>
      <SheetContent side="right" className="bg-[#111318] border-white/10 text-gray-200 w-full sm:max-w-md overflow-y-auto">
        <SheetHeader><SheetTitle className="text-white">Add contact</SheetTitle><SheetDescription className="text-gray-400">Only add details you have a source for.</SheetDescription></SheetHeader>
        <div className="px-4 pb-6 space-y-2">
          {([["name", "Name *"], ["firm", "Firm / company"], ["statesCovered", "States covered"], ["publishedFees", "Published fees"], ["capacitySignals", "Capacity signals"], ["email", "Email"], ["phone", "Phone"], ["source", "Source"], ["nextAction", "Next action"]] as const).map(([k, l]) => (
            <label key={k} className="text-xs text-gray-400 block">{l}<Input value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} className={fieldCls + " mt-1"} /></label>
          ))}
          <div className="flex gap-2">
            <select className={selectCls} value={f.column} onChange={e => setF({ ...f, column: e.target.value as EsrColumn })}>{ESR_COLUMNS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}</select>
            <select className={selectCls} value={f.category} onChange={e => setF({ ...f, category: e.target.value as EsrCategory })}>{ESR_CATEGORIES.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}</select>
          </div>
          <Button size="sm" disabled={!f.name.trim() || add.isPending} onClick={() => add.mutate({ ...f, name: f.name.trim(), email: f.email.trim() })}>Add</Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// ─── Acquisition sources & channel attribution ───────────────────────────────
const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const pct = (n: number | null) => (n == null ? "—" : Math.round(n * 100) + "%");

function AcquisitionPanel({ data }: { data: EsrDashboardState }) {
  const utils = trpc.useUtils();
  const onErr = (e: { message: string }) => toast.error(e.message);
  const blank = { reference: "", acquisitionSource: "d2d" as EsrAcquisitionSource, stage: "lead_intake" as EsrLeadStage, appointmentAt: "", revenue: "", notes: "" };
  const [f, setF] = useState(blank);
  const [srcFilter, setSrcFilter] = useState<"all" | EsrAcquisitionSource>("all");
  const add = trpc.esrDashboard.addLead.useMutation({ onSuccess: () => { toast.success("Lead logged"); setF(blank); utils.esrDashboard.state.invalidate(); }, onError: onErr });
  const update = trpc.esrDashboard.updateLead.useMutation({ onSuccess: () => utils.esrDashboard.state.invalidate(), onError: onErr });
  const summary = summarizeChannels(data.leads);
  const rows = data.leads.filter(l => srcFilter === "all" || l.acquisitionSource === srcFilter);
  const metrics: { label: string; get: (s: EsrChannelSummary) => string }[] = [
    { label: "Leads / door knocks logged", get: s => String(s.leads) },
    { label: "Appointments", get: s => String(s.appointments) },
    { label: "Signed contracts", get: s => String(s.signed) },
    { label: "Paralegal handoffs", get: s => String(s.handoffs) },
    { label: "Lost / not a fit", get: s => String(s.lost) },
    { label: "Lead → signed", get: s => pct(s.signRate) },
    { label: "Signed → handoff", get: s => pct(s.handoffRate) },
    { label: "Revenue", get: s => money(s.revenue) },
    { label: "Revenue per lead", get: s => (s.revenuePerLead == null ? "—" : money(s.revenuePerLead)) },
  ];
  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-[#111318] border border-white/5 p-3 text-xs text-gray-300">
        <div className="text-white text-sm font-medium mb-1">Workflow: {data.acquisitionWorkflow}</div>
        <div className="grid sm:grid-cols-2 gap-2 mt-2">
          {data.acquisitionSources.map(s => (
            <div key={s.key} className="rounded-lg border border-white/5 p-2">
              <div className="text-white">{s.label} <span className="text-gray-500">· {s.kind === "outside_vendor" ? "outside vendor" + (s.vendor ? ": " + s.vendor : "") : "internal team"}</span></div>
              <div className="text-gray-400 mt-0.5">{s.description}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/5">
        <table className="w-full text-sm">
          <thead className="bg-[#111318] text-gray-400 text-xs"><tr><th className="text-left px-3 py-2 font-medium">Channel attribution</th>{summary.map(s => <th key={s.source} className="text-left px-3 py-2 font-medium">{label(ESR_ACQUISITION_SOURCES, s.source)}</th>)}</tr></thead>
          <tbody>
            {metrics.map(m => (
              <tr key={m.label} className="border-t border-white/5"><td className="px-3 py-2 text-gray-400 text-xs">{m.label}</td>{summary.map(s => <td key={s.source} className="px-3 py-2 text-white">{m.get(s)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.leads.length === 0 && <p className="text-xs text-gray-500">Awaiting live data: no leads logged yet, so every counter starts at 0. Nothing here is estimated.</p>}

      <div className="rounded-xl bg-[#111318] border border-white/5 p-3 space-y-2">
        <div className="text-sm text-white font-medium">Add lead / appointment</div>
        <div className="grid sm:grid-cols-3 gap-2">
          <Input value={f.reference} onChange={e => setF({ ...f, reference: e.target.value })} placeholder="Reference (e.g. GHL id or initials + city)" className={fieldCls} />
          <select className={selectCls} value={f.acquisitionSource} onChange={e => setF({ ...f, acquisitionSource: e.target.value as EsrAcquisitionSource })}>{ESR_ACQUISITION_SOURCES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}</select>
          <select className={selectCls} value={f.stage} onChange={e => setF({ ...f, stage: e.target.value as EsrLeadStage })}>{ESR_LEAD_STAGES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}</select>
          <Input type="datetime-local" value={f.appointmentAt} onChange={e => setF({ ...f, appointmentAt: e.target.value })} className={fieldCls} />
          <Input value={f.revenue} onChange={e => setF({ ...f, revenue: e.target.value })} placeholder="Revenue $ (only when collected)" className={fieldCls} />
          <Input value={f.notes} onChange={e => setF({ ...f, notes: e.target.value })} placeholder="Notes" className={fieldCls} />
        </div>
        <Button size="sm" disabled={!f.reference.trim() || add.isPending} onClick={() => {
          const revenue = f.revenue.trim() ? Number(f.revenue.replace(/[$,]/g, "")) : 0;
          if (Number.isNaN(revenue)) { toast.error("Revenue must be a number"); return; }
          add.mutate({ reference: f.reference.trim(), acquisitionSource: f.acquisitionSource, stage: f.stage, appointmentAt: f.appointmentAt || null, revenue, notes: f.notes });
        }}><Plus className="w-4 h-4 mr-1" />Log lead</Button>
        <p className="text-[11px] text-gray-500">Use a short reference, not full homeowner details. Logging here does not create or change anything in GoHighLevel.</p>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm text-white font-medium">Logged leads ({rows.length})</h3>
          <select className={selectCls + " h-8 ml-auto"} value={srcFilter} onChange={e => setSrcFilter(e.target.value as typeof srcFilter)}>
            <option value="all">All sources</option>
            {ESR_ACQUISITION_SOURCES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
        </div>
        {rows.map(l => <LeadRow key={l.id + l.updatedAt} lead={l} onSave={patch => update.mutate({ id: l.id, patch })} />)}
      </div>
    </div>
  );
}

function LeadRow({ lead, onSave }: { lead: EsrLead; onSave: (patch: { stage?: EsrLeadStage; revenue?: number; notes?: string }) => void }) {
  const [revenue, setRevenue] = useState(String(lead.revenue || ""));
  const [notes, setNotes] = useState(lead.notes);
  return (
    <div className="rounded-lg bg-[#111318] border border-white/5 p-2.5 flex flex-wrap gap-2 items-center text-xs">
      <span className="text-white text-sm min-w-[140px]">{lead.reference}</span>
      <Badge className="text-[10px] border border-white/10 bg-white/5 text-gray-300">{label(ESR_ACQUISITION_SOURCES, lead.acquisitionSource)}</Badge>
      <select className={selectCls + " h-8 text-xs"} value={lead.stage} onChange={e => onSave({ stage: e.target.value as EsrLeadStage })}>{ESR_LEAD_STAGES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}</select>
      {lead.appointmentAt && <span className="text-gray-500">Appt {lead.appointmentAt.replace("T", " ")}</span>}
      <Input value={revenue} onChange={e => setRevenue(e.target.value)} placeholder="Revenue $" className={fieldCls + " h-8 w-28 text-xs"} />
      <Input value={notes} onChange={e => setNotes(e.target.value)} placeholder="Notes" className={fieldCls + " h-8 flex-1 min-w-[160px] text-xs"} />
      <Button size="sm" variant="outline" className="h-8 border-white/10" onClick={() => {
        const r = revenue.trim() ? Number(revenue.replace(/[$,]/g, "")) : 0;
        if (Number.isNaN(r)) { toast.error("Revenue must be a number"); return; }
        onSave({ revenue: r, notes });
      }}>Save</Button>
      <span className="text-gray-600">Logged {fmtTime(lead.createdAt)}</span>
    </div>
  );
}

// ─── Sellable Products / Asset Sheet ─────────────────────────────────────────
function AssetSheet({ assets }: { assets: EsrAsset[] }) {
  const flagship = assets.find(a => a.flagship);
  const others = assets.filter(a => !a.flagship);
  return (
    <div className="space-y-4">
      <p className="text-xs text-gray-500">{assets.length} ESR sellable assets. Details come from Chase's Dec 11 intel and are editable; figures are as reported, not independently verified.</p>
      {flagship && <AssetCard asset={flagship} />}
      <h3 className="text-sm text-white font-medium">Companion assets ({others.length})</h3>
      <div className="grid md:grid-cols-2 gap-3">{others.map(a => <AssetCard key={a.id} asset={a} />)}</div>
    </div>
  );
}

function AssetCard({ asset: a }: { asset: EsrAsset }) {
  const utils = trpc.useUtils();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ summary: a.summary, capacity: a.capacity, role: a.role, provenResults: a.provenResults, notes: a.notes });
  const [pricing, setPricing] = useState(a.pricingModels.map(p => p.label + (p.detail ? " | " + p.detail : "")).join("\n"));
  const save = trpc.esrDashboard.updateAsset.useMutation({
    onSuccess: () => { toast.success("Asset saved"); setOpen(false); utils.esrDashboard.state.invalidate(); },
    onError: e => toast.error(e.message),
  });
  return (
    <article className={"rounded-xl border p-3 space-y-2 " + (a.flagship ? "bg-amber-500/5 border-amber-500/25" : "bg-[#111318] border-white/5")}>
      <div className="flex items-center gap-2 flex-wrap">
        <h3 className="text-white font-semibold">{a.name}</h3>
        {a.flagship && <Badge className="text-[10px] border bg-amber-500/15 text-amber-200 border-amber-500/40">Flagship</Badge>}
        <Button size="sm" variant="ghost" className="ml-auto h-7 text-xs text-gray-400" onClick={() => setOpen(o => !o)}>{open ? "Cancel" : "Edit"}</Button>
      </div>
      {!open ? (
        <div className="space-y-1 text-xs">
          {a.summary && <p className="text-gray-300">{a.summary}</p>}
          {a.capacity && <Row k="Capacity">{a.capacity}</Row>}
          {a.role && <Row k="Role">{a.role}</Row>}
          {a.provenResults && <Row k="Proven results">{a.provenResults}</Row>}
          {a.pricingModels.length > 0 && (
            <Row k="Pricing models">
              <ul className="space-y-0.5">{a.pricingModels.map(p => <li key={p.label}><span className="text-white">{p.label}</span>{p.detail ? ": " + p.detail : ""}</li>)}</ul>
            </Row>
          )}
          {a.notes && <Row k="Notes">{a.notes}</Row>}
          {!a.capacity && !a.role && !a.provenResults && !a.summary && a.pricingModels.length === 0 && <p className="text-gray-500">No details recorded yet. Use Edit to add capacity, results and pricing.</p>}
        </div>
      ) : (
        <div className="space-y-2">
          {([["summary", "Summary"], ["capacity", "Capacity"], ["role", "Role"], ["provenResults", "Proven results"], ["notes", "Notes"]] as const).map(([k, l]) => (
            <label key={k} className="text-xs text-gray-400 block">{l}<Textarea rows={2} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} className={fieldCls + " mt-1"} /></label>
          ))}
          <label className="text-xs text-gray-400 block">Pricing models (one per line: label | detail)
            <Textarea rows={3} value={pricing} onChange={e => setPricing(e.target.value)} className={fieldCls + " mt-1"} />
          </label>
          <Button size="sm" disabled={save.isPending} onClick={() => {
            const pricingModels = pricing.split("\n").map(line => line.trim()).filter(Boolean).map(line => {
              const [label, ...rest] = line.split("|");
              return { label: label.trim(), detail: rest.join("|").trim() };
            }).filter(p => p.label);
            save.mutate({ id: a.id, patch: { ...f, pricingModels } });
          }}>Save asset</Button>
        </div>
      )}
    </article>
  );
}
