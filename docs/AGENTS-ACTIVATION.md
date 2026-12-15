# Agent system — activation guide

Author: **Chief**, 2026-12-15. Branch: `agents/bring-alive-1215`. Commits: `0e9aedb`, `cecb531`.

The background agent system is built and its worker endpoint is already live in production (`GET /api/autonomous/version` returns `{"version":"durable-steps-v1"}`). It wasn't running because of three wiring bugs, plus one owner step that was never done. This branch fixes the bugs. After Chase publishes, one button click turns everything on.

---

## 1. The agents and what they will do once on

Every agent runs through `agentLLM` (`server/agents/agentLLM.ts`):
- The model comes from the `agentModelConfig` row, or from `AGENT_DEFAULT_MODELS` if there is no row.
- Models on the OpenRouter list need `OPENROUTER_API_KEY`. Everything else goes through Manus Forge (`BUILT_IN_FORGE_*`).
- Inside autonomous ticks there is one model attempt per step and no fallback model.

| Agent (slug) | File | Schedule (UTC) | What it does | Writes | Default model |
|---|---|---|---|---|---|
| Manager (`manager`) | agents/managerAgent.ts | 14:00 and 15:00, guarded so it runs only at 8:00 AM Denver | Sets daily goals and checklists and reviews the workers. When the Editor approves a draft, it files a **publish request that needs owner approval**. | contentPipeline, agentActions (`publish_content`, requiresApproval=1), agentDailyChecklists; notifies the owner | qwen/qwen3-32b |
| SEO Intel (`seo_intel`) | agents/seoIntel.ts | 02, 06, 10, 14, 18, 22 | Pulls Google Search Console (GSC) data. Turns weak pages into metadata/FAQ/link actions and content directives. | seoPages, agentActions, contentPipeline, blogDrafts | google/gemini-4-argon (only Argon or DeepSeek V4.1 allowed) |
| Content (`content`) | agents/contentAgent.ts plus autonomousContentDraft.ts | 01, 09, 17 | Writes or revises one pipeline draft, one section per step (6 sections). **Drafts only.** | blogDrafts, contentPipeline, siteConfig | qwen/qwen3.7-flash |
| Editor (`editor`) | agents/editorAgent.ts | 03, 07, 11, 15, 19, 23 | Quality and compliance review. Sends drafts back for revision, at most 3 rounds. Its approval does **not** publish anything. | contentPipeline | google/gemini-4-argon |
| Money Maker (`money_maker`) | agents/moneyMaker.ts | 00, 06, 12, 18 | Scores attorney-partner prospects and researches law firms on public Justia listings. **No outreach.** | attorneyProspects, agentChatThreads | qwen/qwen3.7-plus |
| Revenue Intel (`revenue_intel`) | agents/revenueIntelAgent.ts | 06, 14 | Estimates lead yield per page, predicts revenue and ranks SEO actions (labelled as assumptions). | revenueIntelRuns, revenueIntelPredictions, agentActions | deepseek/deepseek-v4-pro |
| Infra (`infra`) | agents/infraAgent.ts | 05 | Checks agent health, sends the owner a cost alert above $10 a day, and suggests improvements. | agentHealthLog, systemChangeLog; notifies the owner | qwen/qwen3.7-flash |
| Action Executor | agents/executors.ts via scheduled/actionExecutor.ts | 03:30, 09:30, 15:30, 21:30 | Applies queued SEO actions that are **approved**, or that are typed `requiresApproval=0` (meta title/description, internal links, FAQ, schema), to **existing blog pages only**. One per batch, 14-day per-page cooldown, logged and revertible. | blogPosts, seoChangeLog, agentActions | Argon for rewrites |
| Attorney research | scheduled/attorneyResearch.ts | 08:00 and 09:00, guarded so it runs only at 2 AM Denver | Reads one state's Justia consumer-law listing each night. | attorneyProspects | none |
| **Autonomous worker** | autonomousWorker.ts via scheduled/autonomousTick.ts | every 5 minutes | Runs one saved work step of 24 seconds or less, then saves the result. At most 48 steps a day (UTC). Retries back off at 5, 10 and 20 minutes, and it stops after 3 failures. **New:** it queues today's daily cycle itself (SEO Intel, measure, execute, content plan). | autonomousWorkItems, plus whatever the step's agent writes | per role |

The Heartbeat jobs are defined in `server/agents/registerCrons.ts` (`DESIRED_AGENT_JOBS`, 11 jobs) and in `server/autonomousActivation.ts` (`AUTONOMOUS_WORKER_JOB`).

**Other background code that already runs without this activation.** It is started in-process at boot (`server/_core/index.ts`):
- Press releases: weekly, Monday 15:00 UTC, in `cron/pressRelease.ts`.
- Backlink discovery: Wednesdays.
- Medium backlink tracker: daily.

> ⚠️ **Decision for Chase:** the press-release cron posts to external press-release and article sites (PRLog, NewsByWire, and Medium/LinkedIn through Playwright) when their credentials exist. It is controlled by the `schedule_enabled` setting, which defaults to `"true"`, in **/admin/press-releases**. Chief did **not** change it because it was there before this work. If you don't want any automated external posting, switch it off there.

### Safety gates, unchanged by this work

| Gate | Where | What it does |
|---|---|---|
| Admin automation policy | `automationPolicy.ts` | `/api/admin/automation/apply` only produces plans (`executionEnabled:false`). Prompt-only schedules always write a "blocked" receipt. |
| Autonomous budget | `autonomousBudget.ts`, `autonomousQueue.ts` | 24 s per step, 48 steps a day, one model call per step, no fallback. |
| Schedule binding | scheduled handlers | Callbacks only run if they come from a Heartbeat task ID that is bound in the database. The role named in the request body is ignored. |
| Executor readiness | `executors.ts` | Advisory types never auto-execute: `publish_content`, `technical_fix`, `content_gap`. |
| Manager publish gate | `managerAgent.ts` | Only *requests* owner publication (requiresApproval=1). City pages are owner-only (`cityRecoveryRouter`). |
| Outbound | `assistableClient.ts` | Stays off unless `ASSISTABLE_OUTBOUND_ENABLED === "true"`. **Not set, not changed.** Even when on, it only works 8–5 weekdays, Denver time. |
| LinkedIn outreach | `agentRouter.ts` | Draft and approve only. "Approve" just sets a status; nothing is sent. |
| CRM | — | No agent imports `ghlClient`. GoHighLevel (GHL) is written only by admin routes. |

---

## 2. Why it was dead

1. **Nothing was turned on after the November 2 release.**
   - The release moved every agent and executor callback behind a "schedule binding" check. Bindings are created only by `activateAutonomousSchedules`, and that function only binds jobs that are **enabled**.
   - Per `docs/SOLAR_FREEDOM_THREAD_STATUS_2026-08-20.md`, the worker agent Heartbeat jobs had been **disabled** since August. Disabled jobs were never bound.
   - Any job that is unbound or disabled gets `403 Unbound agent schedule` or never fires at all.
   - The five-minute worker could only be created by an owner opening `/admin/outcomes` in production, or by an already-bound callback firing.
2. **Bug: clicking the "8 AM MT Schedule" button deleted the worker.**
   - `reconcileDailyOperatingCycle` deletes every `agent-*` Heartbeat job that is not in `DESIRED_AGENT_JOBS`. The worker is named `agent-autonomous-worker` and was not in that list.
   - Its database binding survived, so the dashboard still said "configured", but nothing ticked.
   - Fixed by `PROTECTED_AGENT_JOB_NAMES`.
3. **Bug: the loop only had fuel for one day.**
   - The daily cycle was queued only once, at activation, and by the `seo-scorecard` callback. No code anywhere registers a schedule for that callback.
   - So after day one the worker went idle forever. The worker now seeds each UTC day's cycle itself, exactly once.
4. **Bug: a worker bootstrap failure returned 500 even though the work was already saved.** Bootstrap also trusted a stale binding forever. It now repairs a worker that has been quiet for more than 30 minutes, and failures are logged instead of returned as 500.
5. **No clear "on" switch.** The existing buttons each did half the job. "8 AM MT Schedule" created jobs but did not bind them. "Start daily loop" bound jobs but skipped any that were paused. **New: one "Activate agents" button** on `/admin/agents` does all of it.

Probe results, 2026-12-15 (GET only):
- `/api/autonomous/version` → 200 `durable-steps-v1`
- `/api/scheduled/agent-run` and `/api/scheduled/autonomous-tick` → 403 `permission error for cron cookie` (deployed and guarded)
- `/admin` and `/admin/outcomes` → 200
- `/api/trpc/autopilot.status` → 401 without login

Tests:
- `npx tsc --noEmit` is clean.
- `npx vitest run`: 106 files pass after `pnpm build`, 3 skipped. Without a build, 4 SEO tests fail only because `dist/public` is missing. They are not agent-related.
- 12 new tests are in `server/agentActivation.test.ts`, `server/autonomousDailySeed.test.ts` and `server/autonomousBootstrap.test.ts`.

## 3. What was fixed

| Commit | Change |
|---|---|
| `0e9aedb` | The worker schedule is protected from reconcile deletion. The worker queues its own daily cycle. A failed bootstrap no longer returns 500 on saved work. |
| `cecb531` | New `autopilot.activateAll` (admin mutation) and `autopilot.health` (admin read-only). The worker repairs itself after 30 minutes of silence. New public `GET /api/autonomous/health` (counts and timestamps only). New **Agent system power** panel at the top of `/admin/agents`. |

No changes were made to routes, slugs, redirects, robots, sitemaps, noindex (FL and NV stay noindex), GoodLeap content, outbound flags or publication gates.

## 4. Activation checklist, in order

1. **Review and merge** branch `agents/bring-alive-1215` into the Manus checkpoint. Do not push to `main` from here.
2. **Check secrets** in the Manus project's Secrets panel (see the table below). The most important one is `OPENROUTER_API_KEY`: every default agent model (including Argon) is an OpenRouter model, so without it every agent step fails.
3. **Publish** in Manus.
4. Confirm the release is live: `curl https://breakyoursolarcontract.com/api/autonomous/health` should return JSON with `workerConfigured`. It returns 404 or HTML until the new release is live.
5. Sign in at **https://breakyoursolarcontract.com/admin/agents** with the owner account.
6. In the **Agent system power** panel, click **Activate agents**. You should see "Activated. Worker schedule … · N work items queued" and no schedule errors.
7. Expand **Schedules**. All 12 rows should show On = yes. The agent-run, executor and worker rows should show Bound = yes.
8. Wait 5–10 minutes, then reload. The panel should say **ALIVE**, or at least show a recent "last worker tick".
9. Optional: in /admin/press-releases, decide on the press-release `schedule_enabled` setting (see the warning in section 1).

### Secrets (names only)

| Name | Needed for | Likely status |
|---|---|---|
| `DATABASE_URL`, `JWT_SECRET`, `VITE_APP_ID`, `OAUTH_SERVER_URL`, `OWNER_OPEN_ID` | the site itself | **Present** (Manus injects them; the site works) |
| `BUILT_IN_FORGE_API_URL`, `BUILT_IN_FORGE_API_KEY` | Heartbeat, the Forge LLM, owner notifications | **Present** (Manus built-ins) |
| `OPENROUTER_API_KEY` | every agent's default model (Manager, Content, Editor, SEO Intel, Money Maker, Revenue Intel, Infra) | **Likely present**: historical runs used Qwen/DeepSeek. Verify in the panel. |
| `GOOGLE_SERVICE_ACCOUNT_JSON` or `GSC_SERVICE_ACCOUNT_JSON` | SEO Intel GSC refresh, outcome measurement | Likely present (scorecards exist). Verify. |
| `GA4_SERVICE_ACCOUNT_JSON` (`GA4_PROPERTY_ID` has a code default) | analytics reads | Optional |
| `ghlapi` (`GHL_LOCATION_ID` has a code default) | admin GHL dashboard reads | Optional for agents |
| `ASSISTABLE_API_KEY`, `ASSISTABLE_SUBACCOUNT_ID` | Assistable dry-run only | Not needed. **Do NOT set `ASSISTABLE_OUTBOUND_ENABLED`.** |
| `PRLOG_*`, `NEWSBYWIRE_*`, `OPENPR_*` | press-release cron | Not needed for agents |

The panel shows ✓ or ✗ for each of these names on the live server.

## 5. Success checks

- **Endpoint:** `GET /api/autonomous/health` returns `workerConfigured: true`, `workerFresh: true` (a tick within 15 minutes), `usedStepsToday` > 0, and `recentWorkByStatus` mostly `completed` or `queued`.
- **Admin `/admin/agents`:** the panel shows "ALIVE" and 12 of 12 schedules on, with recent "Last run" times.
- **Admin `/admin/outcomes`:** the "Daily execution loop" card says "Worker recently checked in" and lists completed steps.
- **Database:**
  - `autonomous_work_items` has `kind='binding'` rows for 10 schedule UIDs (6 agents plus the Manager pair, the executor and the worker).
  - It has a `budget:YYYY-MM-DD` row with attempts > 0.
  - It has `daily:measure:YYYY-MM-DD` and `daily:content:…` rows.
  - New `agentRunLog` rows appear with `startedAt` today.
- **Next 24 hours:** expect Manager checklists in `agentDailyChecklists`, draft sections saved in `siteConfig autonomous_content_draft_v1_*`, and Editor verdicts. **No** new public articles, emails, texts, calls or GHL contacts.
- **Failure signal:** jobs with `failures=3`, or status `failed` in the Outcomes card. The `error` text there names the missing secret or provider problem.

## 6. Rollback

- **Pause:** pause the `agent-autonomous-worker` job in the Manus schedules view; nothing executes without it. Agent callbacks only save work. To remove everything, call the existing admin tRPC mutation `agents.deregisterCrons`. It has no UI button, and it deletes every `agent-*` schedule, including the worker.
- **Code:** revert `cecb531` and `0e9aedb`.
