import { trpc } from "@/lib/trpc";

const when = (value: Date | string | null | undefined) => value ? new Date(value).toLocaleString() : "—";

/**
 * Owner-only "Activate agents" control and read-only system health.
 * Activation reconciles + enables every agent schedule, binds them and starts the
 * five-minute worker. It never changes outbound flags: outreach, GHL writes and
 * article publication still need owner approval.
 */
export default function AgentActivationPanel() {
  const health = trpc.autopilot.health.useQuery(undefined, { staleTime: 30_000, refetchInterval: 60_000, retry: false });
  const activate = trpc.autopilot.activateAll.useMutation({ onSuccess: () => health.refetch() });
  const data = health.data;
  // Owner-only: admins who are not the project owner never see the power switch.
  if (health.error?.data?.code === "FORBIDDEN") return null;
  const missing = data?.env.vars.filter(v => !v.present) ?? [];
  const ready = data?.schedules.filter(s => s.exists && s.enabled).length ?? 0;
  const total = data?.schedules.length ?? 0;
  return <div className="rounded-xl border border-emerald-300/30 bg-emerald-300/[0.04] p-4" data-agent-activation-panel>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="font-semibold text-white">Agent system power</h3>
        {health.isLoading && <p className="mt-1 text-sm text-gray-400">Checking schedules…</p>}
        {health.error && <p className="mt-1 text-sm text-red-200">{health.error.message}</p>}
        {data && <p className={`mt-1 text-sm ${data.alive ? "text-emerald-200" : "text-amber-200"}`}>
          {data.alive ? "ALIVE — every schedule is on and the worker ticked in the last 15 minutes"
            : !data.deployed ? "Not deployed — Publish the latest checkpoint first"
            : `${ready}/${total} schedules on · last worker tick ${when(data.lastTickAt)}`}
        </p>}
        <p className="mt-2 text-xs text-gray-400">Turns on analysis, drafting and bounded SEO fixes (meta, internal links, FAQ) applied live to existing blog pages, one at a time, logged and revertible. GoodLeap pages, slugs, canonicals and robots/noindex are never touched. Emails, texts, calls, social posts, GHL contact changes and new-article publication stay off until you approve them.</p>
      </div>
      <button onClick={() => activate.mutate()} disabled={activate.isPending || (data ? !data.deployed : true)}
        className="rounded-lg border border-emerald-200/50 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-100 disabled:opacity-50">
        {activate.isPending ? "Activating…" : data?.alive ? "Re-check / repair" : "Activate agents"}
      </button>
    </div>
    {activate.error && <p className="mt-3 text-xs text-red-200">{activate.error.message}</p>}
    {activate.data && <p className="mt-3 text-xs text-emerald-200">Activated. Worker schedule {activate.data.taskUid} · next run {when(activate.data.nextExecutionAt)} · {activate.data.jobIds.length} work items queued{activate.data.scheduleErrors.length ? ` · ${activate.data.scheduleErrors.length} schedule errors: ${activate.data.scheduleErrors.join("; ")}` : ""}</p>}
    {data?.heartbeatError && <p className="mt-3 text-xs text-red-200">Heartbeat: {data.heartbeatError}</p>}
    {data && <details className="mt-3"><summary className="cursor-pointer text-xs text-gray-200">Schedules ({ready}/{total} on){missing.length ? ` · ${missing.length} secrets missing` : ""}</summary>
      <table className="mt-2 w-full text-left text-xs text-gray-300"><thead><tr className="text-gray-500"><th>Schedule</th><th>On</th><th>Bound</th><th>Last run</th><th>Next run</th></tr></thead>
        <tbody>{data.schedules.map(s => <tr key={s.name} className="border-t border-white/5">
          <td className="py-1 pr-2">{s.name}</td><td>{s.exists ? (s.enabled ? "yes" : "paused") : "missing"}</td><td>{s.bound ? "yes" : "—"}</td>
          <td>{when(s.lastExecutedAt)}</td><td>{when(s.nextExecutionAt)}</td></tr>)}</tbody></table>
      <p className="mt-3 text-xs text-gray-400">Secrets (names only): {data.env.vars.map(v => `${v.name} ${v.present ? "✓" : "✗ missing"}`).join(" · ")}</p>
      <p className="mt-1 text-xs text-gray-400">Assistable outbound flag: {data.env.assistableOutboundEnabled ? "ON (set by owner)" : "off"}</p>
      <p className="mt-1 text-xs text-gray-400">SEO fix executor: {data.env.seoExecutorMode === "unattended" ? "UNATTENDED (opt-in) — applies agent-filed meta/link/FAQ fixes (requiresApproval=0) to live pages without per-change approval; remove AGENT_SEO_EXECUTOR_MODE to return to approval mode" : "approval mode (default) — agents queue proposed meta/link/FAQ edits; only actions you approve in the queue are applied. Set AGENT_SEO_EXECUTOR_MODE=unattended to opt in to unattended edits"}</p>
    </details>}
  </div>;
}
