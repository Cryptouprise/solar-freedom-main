# Agent system — activation guide

Author: **Chief**, 2026-12-15. Branch: `agents/bring-alive-1215`.
Commits: `0e9aedb`, `cecb531`, `911488c` (engineer pass); `b2772b7`, `24ef2bd` + docs (reviewer pass).

The background agent system is built, and its worker endpoint is already live in production (`GET /api/autonomous/version` → `{"version":"durable-steps-v1"}`). It wasn't running because of three wiring bugs and one owner step that never happened. This branch fixes the bugs. After Chase publishes, the owner clicks one button and everything turns on.

All times below are **America/Denver, Mountain Standard Time (UTC−7)**, which applies today. In summer (MDT, UTC−6) every UTC-scheduled job runs one hour later on the clock. The exceptions are the Manager and the attorney research job, which carry a callback guard that keeps them at 8:00 AM and 2:00 AM Denver all year.

---

## 0. Reviewer findings (2026-12-15)

| # | Severity | Finding | Status |
|---|---|---|---|
| 1 | **High** | `autopilot.activateAll` and `autopilot.health` were described as "owner-only" but were gated by `role === "admin"`, so any admin-role user could activate the system. | **Fixed** (`b2772b7`). Both now require `OWNER_OPEN_ID`. The panel hides itself for anyone else. |
| 2 | **High** | Activation ran `reconcileDailyOperatingCycle`, which **deletes** every Heartbeat job named `agent-*` that it does not recognise. So activation could delete a schedule it does not own. | **Fixed** (`b2772b7`). Activation now runs with `removeObsolete:false`. It only creates, updates or enables the 11 jobs in `DESIRED_AGENT_JOBS` plus the worker, and nothing else is deleted or touched. `assertInternalOnlySchedules` refuses any spec whose callback is not one of four internal paths. |
| 3 | **High** (site guardrail) | No GoodLeap protection existed in the executors that edit live blog pages. | **Fixed** (`b2772b7`). New `server/agents/protectedContent.ts`, checked in three places: before any model call, on the internal-link target list, and on the final patch just before the database write. Until **2026-12-24 00:00 Denver** it blocks any page whose slug or stored text mentions GoodLeap, and any patch that would add GoodLeap text. Executors may write only `content`, `metaTitle`, `metaDescription` and `faqItems`. A patch that adds robots, noindex or canonical markup is rejected. |
| 4 | **Medium — resolved (approval mode by default)** | SEO Intel and Revenue Intel file meta, internal-link and FAQ/schema actions with `requiresApproval=0`. The executor applies those to **live, already-published blog pages with no approval record**: at most one per batch, a 14-day per-page cooldown, banned-copy checks, logged and revertible. This runs from the `agent-action-executor` schedule **and** from the worker's daily `execute` step, so pausing the executor schedule alone does **not** stop it. | **Approval mode is the default.** With `AGENT_SEO_EXECUTOR_MODE` unset (or `approved_only`), unattended batches apply only owner-approved actions; agents still analyse and queue proposed edits for approval in /admin/agents. This protects the pages under SEO measurement (Blue Raven, ADT, Tesla, Fresno/Solar Negotiators, GoodLeap and both Sunrun pages) until their Dec 24-26, 2026 check dates. Chase can opt into unattended edits later with `AGENT_SEO_EXECUTOR_MODE=unattended`. The panel shows the active mode. |
| 5 | **Medium — decision for Chase (pre-existing, not changed)** | The weekly press-release job posts to outside sites with **no approval step** and is **on by default**. Details in section 3. | Documented only. Chief did not change it. |
| 6 | Low (pre-existing) | The legacy **"8 AM MT Schedule"** button (`agents.reconcileDailySchedule`, which calls `reconcileDailyOperatingCycle()`) still deletes unrecognised `agent-*` schedules. Only the worker is protected. | Left as is. Use **Activate agents** instead. |
| 7 | OK | Public `GET /api/autonomous/health` returns only `version`, `workerConfigured`, `lastTickAt`, `workerFresh`, `usedStepsToday`, `dailyStepLimit`, and `recentWorkByStatus` (counts by status). It exposes no secrets, emails, prompts, summaries, errors, roles or IDs. It is rate-limited to 30 requests per minute per IP (`trust proxy` = 1), sends `no-store`, and carries `X-Robots-Tag: noindex`. | Verified, with a test. |
| 8 | OK | Nothing reachable from activation sends email, SMS, calls or social/press posts, or writes GHL contacts or opportunities. Agents only call `notifyOwner` (a Manus notification to Chase). Assistable's send and call functions have **no callers** and need `ASSISTABLE_OUTBOUND_ENABLED=true`. GHL `sendMessage`, `updateContact` and `updateOpportunity` are reachable only from admin tRPC routes (`ghlRouter.ts`). No agent imports `ghlClient`. | Verified, with tests. |
| 9 | OK | The branch does not touch slugs, redirects, robots/noindex, sitemaps, FL/NV noindex or GoodLeap content. | Verified from the diff. |
| 10 | OK (pre-existing, not agent-related) | Every public lead-form submit is posted to `GHL_WEBHOOK_URL` and to active law-firm webhooks (`leadDistribution.ts`). This is how the site delivers leads, not an agent action. | Unchanged. |

**Tests:** `npx tsc --noEmit` is clean. Full `npx vitest run` with `dist/` present: 108 files and 1,000 tests pass, 1 file is skipped (opt-in live tests), and 1 test failed. That test, `cityMarketAccuracy` (19 s), timed out under full-suite load; it is unrelated and passes when run alone (8/8). New tests: `server/agentSafetyGuards.test.ts` (9), and 4 new cases in `server/agents/autopilotExecutorSafety.test.ts`, alongside the engineer pass's 12.

---

## 1. Complete inventory of background jobs

**Default state after activation:**
- "**On**" means the "Activate agents" button creates or enables it.
- "**Unchanged**" means activation never touches it.

LLM routing:
- All agent LLM calls go through `server/agents/agentLLM.ts`.
- The model comes from the `agentModelConfig` DB row, falling back to `AGENT_DEFAULT_MODELS`.
- The models listed below are OpenRouter models and need `OPENROUTER_API_KEY`.
- Inside autonomous ticks there is one model attempt and no fallback model.

### 1a. Heartbeat schedules created or enabled by activation (12)

| Agent / job (Heartbeat name) | File | Schedule (UTC cron → Denver MST) | What it does once on | LLM / model | Secrets needed (names) | Writes to | Outward-facing? | After activation |
|---|---|---|---|---|---|---|---|---|
| Manager (`agent-manager-mountain-8-dst`, `agent-manager-mountain-8-standard`) | `agents/managerAgent.ts` via `scheduled/agentRun.ts` | `0 0 14 * * *` and `0 0 15 * * *`, guarded → **8:00 AM daily** | Daily goals and checklists, reviews the workers. When the Editor approves a draft it files a `publish_content` request with `requiresApproval=1` (never auto-executed). | `qwen/qwen3-32b` | OPENROUTER_API_KEY, BUILT_IN_FORGE_* (Heartbeat, notify) | agentDailyChecklists, agentActions, contentPipeline; `notifyOwner` | No (notifies Chase only) | On, bound |
| SEO Intel (`agent-seo_intel`) | `agents/seoIntel.ts` | `0 0 2,6,10,14,18,22 * * *` → 7 PM, 11 PM, 3 AM, 7 AM, 11 AM, 3 PM | Pulls GSC data. Files metadata, internal-link and FAQ actions (`requiresApproval=0`), plus content directives and technical-fix advisories. | `google/gemini-4-argon` (policy: Argon or DeepSeek V4.1 Flash only) | OPENROUTER_API_KEY, GOOGLE_SERVICE_ACCOUNT_JSON or GSC_SERVICE_ACCOUNT_JSON | seoPages, agentActions, contentPipeline, blogDrafts | No | On, bound |
| Content (`agent-content`) | `agents/contentAgent.ts`, `autonomousContentDraft.ts` | `0 0 1,9,17 * * *` → 6 PM, 2 AM, 10 AM | Writes or revises one pipeline **draft**, one section per step. Never publishes. | `qwen/qwen3.7-flash` | OPENROUTER_API_KEY | blogDrafts, contentPipeline, siteConfig (`autonomous_content_draft_v1_*`) | No | On, bound |
| Editor (`agent-editor`) | `agents/editorAgent.ts` | `0 0 3,7,11,15,19,23 * * *` → 8 PM, 12 AM, 4 AM, 8 AM, 12 PM, 4 PM | Quality and compliance review. Sends drafts back for revision, at most 3 rounds. Approval does not publish. | `google/gemini-4-argon` (review override), default `qwen/qwen3.7-flash` | OPENROUTER_API_KEY | contentPipeline, agentActions | No | On, bound |
| Money Maker (`agent-money_maker`) | `agents/moneyMaker.ts` | `0 0 0,6,12,18 * * *` → 5 PM, 11 PM, 5 AM, 11 AM | Scores attorney-partner prospects. Writes **review-only** LinkedIn intro drafts to the DB. Nothing is sent. | `qwen/qwen3.7-plus` | OPENROUTER_API_KEY | attorneyProspects (incl. `linkedInDraft`), agentChatThreads, agentActions | No | On, bound |
| Revenue Intel (`agent-revenue_intel`) | `agents/revenueIntelAgent.ts` | `0 0 6,14 * * *` → 11 PM, 7 AM | Estimates lead yield per page and ranks SEO actions. Files `[AUTO-EXECUTE]` actions with `requiresApproval=0`; see finding 4. | `deepseek/deepseek-v4-pro` | OPENROUTER_API_KEY, GSC secret | revenueIntelRuns, revenueIntelPredictions, agentActions | No | On, bound |
| Infra (`agent-infra`) | `agents/infraAgent.ts` | `0 0 5 * * *` → 10 PM | Agent health checks. Sends Chase a cost alert above $10 a day and suggests improvements. | `qwen/qwen3.7-flash` | OPENROUTER_API_KEY | agentHealthLog, systemChangeLog; `notifyOwner` | No (Chase only) | On, bound |
| Action Executor (`agent-action-executor`) | `agents/executors.ts` via `scheduled/actionExecutor.ts` | `0 30 3,9,15,21 * * *` → 8:30 PM, 2:30 AM, 8:30 AM, 2:30 PM | Saves an "execute" work item. The worker then applies **one** ready action (approval mode by default: only owner-approved actions; `AGENT_SEO_EXECUTOR_MODE=unattended` also applies agent-filed ones): meta title/description, internal links, FAQ/schema, or attorney research. Only on already-published, index-eligible blog pages. 14-day cooldown, logged and revertible. GoodLeap and indexability guards apply. | Argon (rewrites) | OPENROUTER_API_KEY; optional AGENT_SEO_EXECUTOR_MODE | blogPosts (content/meta/FAQ only), seoChangeLog, agentActions | **Edits our own live site** only after owner approval by default (no third parties) | On, bound |
| Attorney research (`agent-attorney-research-mountain-2-dst`, `…-standard`) | `scheduled/attorneyResearch.ts` | `0 0 8 * * *` and `0 0 9 * * *`, guarded → **2:00 AM daily** | Reads (GET) one state's public Justia consumer-law listing. | none | — | attorneyProspects | No (read-only fetch) | On (cron-only auth, not bound) |
| **Autonomous worker** (`agent-autonomous-worker`) | `autonomousWorker.ts` via `scheduled/autonomousTick.ts` | `0 */5 * * * *` → every 5 min | Runs one saved step of at most 24 seconds, up to 48 steps a day (UTC). Each UTC day it queues SEO Intel, measure, execute and content plan. Verifies applied changes with a GET of our own page. | per role | as above | autonomousWorkItems, plus whatever the step writes | No (own-site edits via executor only) | Created or resumed, bound |

Allowed callback paths are enforced in code (`INTERNAL_AGENT_SCHEDULE_PATHS`): `/api/scheduled/agent-run`, `/api/scheduled/action-executor`, `/api/scheduled/attorney-research`, `/api/scheduled/autonomous-tick`. None of them posts externally or contacts anyone.

### 1b. Jobs activation never touches

| Job | File | Schedule (Denver MST) | What it does | LLM | Secrets / settings | Writes | Outward-facing? | State |
|---|---|---|---|---|---|---|---|---|
| **Weekly press release** | `cron/pressRelease.ts` (in-process `setInterval`, started at boot in `_core/index.ts`) | Checked every 5 min. Runs **Monday 15:00 UTC → Mon 8:00 AM MST** (9:00 AM MDT), once a week (`last_run_week`) | See section 3 | OpenRouter, setting `model` (default `openrouter/owl-alpha`) | OPENROUTER_API_KEY; PRLOG_API_KEY; NEWSBYWIRE_API_KEY or NEWSBYWIRE_EMAIL + NEWSBYWIRE_PASSWORD; OPENPR_EMAIL + OPENPR_PASSWORD; DB settings `schedule_enabled`, `playwright_enabled`, `medium_enabled`, `linkedin_enabled` (all default "true"), `substack_enabled` (default "false") | pressReleaseTopics, pressReleaseLogs; `notifyOwner` | **YES**, no approval | Unchanged (already running if enabled) |
| Backlink discovery | `cron/backlinkDiscovery.ts` (in-process) | Wed 15:00 UTC → **Wed 8:00 AM MST** | Asks the LLM for link opportunities and saves them for admin review | `qwen/qwen3-8b:free` | OPENROUTER_API_KEY (no other switch) | backlinkOpportunities | No | Unchanged |
| Medium backlink tracker | `cron/mediumBacklinkTracker.ts` (in-process) | 30 s after each boot, then every 24 h | GETs a fixed list of Medium articles and records links back to us | none | — | discoveredBacklinks | No (read-only) | Unchanged |
| User automations (`automation-*`) | `scheduled/automationRun.ts` | per automation | Always records "blocked"; prompts are never executed | — | — | automation logs | No | Unchanged |
| seo-scorecard, manager-qa-report, attorney-discovery, attorney-source-refresh callbacks | `scheduled/*.ts` | No schedule is registered in code | Scorecard and QA notify Chase; the other two read public pages | — | — | various | No | Unchanged |
| Admin-only manual tools | `cron/prSubmitter.ts`, `prWireSubmitters.ts`, `highDaSubmitters.ts`, `browserLoginSession.ts`, `ghlRouter.ts` (send, update contact, update opportunity) | Manual (admin button) only | External submissions / GHL writes, only when an admin clicks | — | as above, `ghlapi` | — | **Yes, manual** | Unchanged |

---

## 2. Safety gates

| Gate | Where | What it does |
|---|---|---|
| Owner-only activation | `autopilotRouter.ts` (`isProjectOwner`) | `activateAll` and `health` require `OWNER_OPEN_ID` |
| Internal-only schedules | `registerCrons.ts` (`assertInternalOnlySchedules`) | Activation refuses any non-agent callback path or unknown role. It never deletes schedules. |
| GoodLeap and indexability guard | `agents/protectedContent.ts` | Section 0, finding 3 |
| Executor readiness | `executors.ts` | `publish_content`, `content_gap`, `technical_fix`, `backlink_needed` and `recommend_outreach` never execute. Executors never create or publish pages. |
| SEO fixer approval mode (default) | `AGENT_SEO_EXECUTOR_MODE` unset or `approved_only` | Batches apply only owner-approved actions; opt into unattended edits with `unattended` |
| Autonomous budget | `autonomousBudget.ts`, `autonomousQueue.ts` | 24 s per step, 48 steps a day, one model call per step |
| Schedule binding | `scheduled/*` | Agent, executor and worker callbacks run only for a bound Heartbeat task ID |
| Outbound | `assistableClient.ts` | Off unless `ASSISTABLE_OUTBOUND_ENABLED === "true"` (weekdays 8–5 Denver). There are no callers. **Not set; do not set.** |
| LinkedIn outreach | `agentRouter.ts`, `moneyMaker.ts` | Drafts only. "Approve" sets a status; nothing is sent. |
| CRM | `ghlRouter.ts` | Only admin routes write to GHL. No agent imports `ghlClient`. |

---

## 3. The weekly press-release job (decision for Chase)

**What it does** (`runPressReleaseCycle`, `server/cron/pressRelease.ts`), every Monday at 8:00 AM MST:
1. Exits unless `OPENROUTER_API_KEY` is set and the DB setting `schedule_enabled` is `"true"`. **If the setting is missing it counts as "true".**
2. Takes the first `pending` topic in `pressReleaseTopics`. With no pending topic it does nothing.
3. Writes the release with one OpenRouter call (headline, body, boilerplate).
4. **Submits it live with no approval step** to each site in turn:

| Site | Method | Turned on by |
|---|---|---|
| PRLog | API | secret `PRLOG_API_KEY` |
| NewsByWire | API, or Playwright login | secret `NEWSBYWIRE_API_KEY`, or `NEWSBYWIRE_EMAIL` + `NEWSBYWIRE_PASSWORD` |
| OpenPR | Playwright | setting `playwright_enabled` + secrets `OPENPR_EMAIL` + `OPENPR_PASSWORD` |
| 1888PressRelease, PRFree, PRBuzz | Playwright, no account | setting `playwright_enabled` alone (default "true") |
| Medium | Playwright with a saved login | setting `medium_enabled` (default "true") + someone having used the admin "Authenticate" button |
| LinkedIn article | Playwright with a saved login | setting `linkedin_enabled` (default "true") + saved login |
| Substack | Playwright | setting `substack_enabled` (default "false") + `substack_url` |

5. Logs each attempt to `pressReleaseLogs`, marks the topic `published` (or `failed`), and notifies Chase.

**How to turn it off:**
- Go to `https://breakyoursolarcontract.com/admin/press-releases` → **Settings** tab → switch off the toggle in the **Weekly Schedule** card. The label should change to "Schedule disabled", which means `schedule_enabled=false`.
- Alternatives: leave no topic in `pending` status, or switch off `playwright_enabled`, `medium_enabled` and `linkedin_enabled` there.

Chief did not change this. Agent activation does not touch it.

---

## 4. Why it was dead (engineer pass, unchanged)

1. Since the November 2 release, every agent and executor callback needs a schedule binding. Bindings are created only by `activateAutonomousSchedules`, and only for **enabled** jobs. The worker jobs had been disabled since August, so they were never bound and the callbacks returned 403 or never fired.
2. The "8 AM MT Schedule" reconcile deleted `agent-autonomous-worker` as obsolete. Fixed with `PROTECTED_AGENT_JOB_NAMES`.
3. The daily cycle was queued only once, so the worker idled after day one. The worker now seeds each UTC day itself.
4. A bootstrap failure returned 500 after the work was saved, and a stale binding was trusted forever. Now: repair after 30 minutes of silence, with failures logged.
5. There was no single "on" switch. Now: **Activate agents** on `/admin/agents`.

---

## 5. Every environment variable the agent system reads (names only)

| Name | Used for | If unset (fallback?) |
|---|---|---|
| `DATABASE_URL` | All state | No fallback. Agents, worker and health fail. |
| `JWT_SECRET`, `VITE_APP_ID`, `OAUTH_SERVER_URL` | Login/session (admin panel) | Empty string. Login breaks. |
| `OWNER_OPEN_ID` | Owner identity: admin role, **Activate agents**, city recovery | Empty. **No one can activate.** |
| `BUILT_IN_FORGE_API_URL`, `BUILT_IN_FORGE_API_KEY` | Heartbeat scheduler, Forge LLM, `notifyOwner` | No fallback. Schedules can't be created; notifications fail. |
| `OPENROUTER_API_KEY` | Every default agent model, backlink discovery, press release | **No fallback.** Every agent step fails. |
| `GOOGLE_SERVICE_ACCOUNT_JSON` / `GSC_SERVICE_ACCOUNT_JSON` | GSC refresh and outcome measurement | Tried in order; otherwise reported "unavailable" (no fake data) |
| `GA4_SERVICE_ACCOUNT_JSON` | GA4 reads | Reported unavailable |
| `GA4_PROPERTY_ID` | GA4 property | **Code default** |
| `ghlapi` | GHL API (admin dashboard and revenue reads) | Throws. Agents don't need it. |
| `GHL_LOCATION_ID` | GHL location | **Code default** |
| `GHL_WEBHOOK_URL` | Public lead form → GHL inbound webhook (not agents) | Skipped |
| `GHL_EVENT_WEBHOOK_SECRET` | Incoming GHL lifecycle webhook | Requests rejected |
| `ASSISTABLE_API_KEY`, `ASSISTABLE_SUBACCOUNT_ID`, `ASSISTABLE_RESEARCH_ASSISTANT_ID` | Assistable dry run and connection test | Empty; calls throw |
| `ASSISTABLE_OUTBOUND_ENABLED` | Master outbound switch | **Off** unless exactly "true". Do not set. |
| `AGENT_SEO_EXECUTOR_MODE` | `unattended` = executor batches also apply agent-filed `requiresApproval=0` edits to live pages; `approved_only` = approved actions only | **Default: approval mode** (unset, `approved_only` or any other value) |
| `PRLOG_API_KEY`, `NEWSBYWIRE_API_KEY`, `NEWSBYWIRE_EMAIL`, `NEWSBYWIRE_PASSWORD`, `OPENPR_EMAIL`, `OPENPR_PASSWORD` (`PRLOG_EMAIL` and `PRLOG_PASSWORD` are read but unused) | Press-release submitters only | That site is skipped |
| `NODE_ENV`, `PORT`, `DISPLAY` | Runtime | production / 3000 / `:99` |

The panel's "Secrets" line shows ✓ or ✗ for the agent-relevant names. It shows presence only, never values.

---

## 6. Activation checklist, in order

1. **Review and merge** `agents/bring-alive-1215` into the Manus checkpoint. Do not push to `main` from here.
2. **Check secrets** in the Manus project's Secrets panel: `OPENROUTER_API_KEY` (required), and `GOOGLE_SERVICE_ACCOUNT_JSON` or `GSC_SERVICE_ACCOUNT_JSON`. Leave `AGENT_SEO_EXECUTOR_MODE` unset (approval mode, finding 4). **Do not** add `ASSISTABLE_OUTBOUND_ENABLED`.
3. **Publish** in Manus.
4. `https://breakyoursolarcontract.com/api/autonomous/health` returns JSON containing `"workerConfigured"`. Until the release is live it returns a 404 page.
5. Sign in at `https://breakyoursolarcontract.com/admin/agents` as the **owner**. The **Agent system power** panel is at the top. If it is missing, you are not signed in as `OWNER_OPEN_ID`.
6. Click **Activate agents**. Expect "Activated. Worker schedule … · next run … · N work items queued" with no "schedule errors".
7. Expand **Schedules**. All 12 rows should show On = yes. The 6 agent rows, the 2 Manager rows, the executor and the worker should show Bound = yes; the 2 attorney rows show "—".
8. After 10 minutes, reload. The panel should say **ALIVE**, or show a recent "last worker tick".
9. Decide on the press-release schedule (section 3).

## 7. Success checks

- `GET /api/autonomous/health`: `workerConfigured: true`, `workerFresh: true`, `usedStepsToday` > 0.
- `/admin/agents`: **ALIVE**, 12 of 12 schedules on. `/admin/outcomes`: "Worker recently checked in".
- Next 24 hours: Manager checklists, draft sections and Editor verdicts. **No** new public articles, emails, texts, calls or GHL contacts. **No** live meta, link or FAQ edits unless Chase approves them in the queue (approval mode). Proposed edits appear as queued actions.
- Failure signal: work items with `failures=3` or status `failed`. The error names the missing secret.

## 8. Rollback

- **Stop everything:** pause `agent-autonomous-worker` in the Manus schedules view. Nothing executes without it, because agent and executor callbacks only save work. To remove every `agent-*` schedule, use the admin tRPC `agents.deregisterCrons`.
- **Stop live SEO edits only:** approval mode is the default. If `AGENT_SEO_EXECUTOR_MODE=unattended` was added later, remove it (or set `approved_only`) and republish. Pausing `agent-action-executor` alone is not enough.
- **Undo one edit:** use the revert action on the executed action. The rollback payload is stored.
- **Code:** revert the branch commits.
