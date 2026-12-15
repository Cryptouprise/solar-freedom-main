# Browser queue — bring the agents alive

Prepared by **Chief**, 2026-12-15. Branch: `agents/bring-alive-1215` (commits `0e9aedb`, `cecb531`, `911488c`, `b2772b7`, `24ef2bd`, plus a reviewer docs commit).
Full background is in `docs/AGENTS-ACTIVATION.md`.

These steps need a signed-in browser. Do them in order. Secret **names** appear here, never values.

---

## Step 1 — Ask JARVIS to merge and checkpoint (no publish yet)

- **URL:** https://manus.im/app/7dPWUdaCybbyLLRQW76ndK (team **New Team**, task "JARVIS for Breakyoursolarcontract.com")
- **Action:** if the workspace switcher shows another team, switch to **New Team**. Click the chat box at the bottom, paste the message below, and press **Send**.
- **Success check:**
  - JARVIS replies that it pulled `agents/bring-alive-1215`, that `npx tsc --noEmit` and the tests pass, and that it saved a checkpoint **without publishing**.
  - The checkpoint's diff touches only the files listed in the message.
  - The diff touches no slug, redirect, sitemap, robots or GoodLeap file.

### Message to paste

```
Hi JARVIS — this is Chief, working for Chase on the Solar Freedom site.

Please pull branch agents/bring-alive-1215 from Cryptouprise/solar-freedom-main (based on current main; commits 0e9aedb, cecb531, 911488c, b2772b7, 24ef2bd plus docs and approval-mode commits). Review it, merge it into your current checkpoint, run the checks, and save a checkpoint. Do NOT publish and do NOT activate until Chase confirms the decision at the bottom.

What the branch does (small, additive):
1. server/agents/registerCrons.ts — the reconcile no longer deletes the "agent-autonomous-worker" schedule. Activation now calls it with removeObsolete:false, so it never deletes any schedule. assertInternalOnlySchedules refuses anything except the four internal agent callbacks (agent-run, action-executor, attorney-research, autonomous-tick).
2. server/autonomousWorker.ts — the worker queues today's cycle (SEO Intel, measure, execute, content plan) once per UTC day.
3. server/scheduled/agentRun.ts and actionExecutor.ts — a worker-bootstrap failure no longer returns 500 after the work is saved.
4. server/autonomousActivation.ts and server/autopilotRouter.ts — autopilot.activateAll and autopilot.health, OWNER ONLY (OWNER_OPEN_ID, not just the admin role). The worker repairs itself after 30 minutes of silence.
5. server/_core/index.ts — GET /api/autonomous/health: public, rate limited to 30/min, counts and timestamps only.
6. client/src/components/AgentActivationPanel.tsx at the top of /admin/agents — the "Activate agents" button, the schedule table and the secret-NAMES table. Non-owners do not see it.
7. server/agents/protectedContent.ts plus executors.ts — until 2026-12-24 00:00 Denver no automated edit may touch a page whose slug or content mentions GoodLeap, or add GoodLeap text. Executors may only write content, metaTitle, metaDescription and faqItems: never slug, canonical, published, or robots/noindex.
8. SEO fixer ships in APPROVAL MODE by default. With AGENT_SEO_EXECUTOR_MODE unset (or approved_only), unattended executor batches apply only actions Chase approved in the /admin/agents queue; agents still analyse and queue proposed meta/link/FAQ edits for approval. Unattended live edits happen only if Chase later adds AGENT_SEO_EXECUTOR_MODE=unattended. The panel's "SEO fix executor" line shows the active mode.
9. Tests: server/agentActivation.test.ts, agentSafetyGuards.test.ts, autonomousDailySeed.test.ts, autonomousBootstrap.test.ts, agents/autopilotExecutorSafety.test.ts. Docs: docs/AGENTS-ACTIVATION.md (full inventory) and browser-queue.md.

Validation on my side:
- npx tsc --noEmit is clean.
- npx vitest run with dist built: 1000 tests pass. One unrelated city test timed out under load and passes on its own.
- If pnpm build regenerates client/public/llms-full.txt or the sitemap, restore those files rather than committing them.

After Chase approves, publish and then:
a) Confirm https://breakyoursolarcontract.com/api/autonomous/health returns JSON with "workerConfigured".
b) Chase, signed in as the owner, clicks "Activate agents" on https://breakyoursolarcontract.com/admin/agents. Activation only creates, updates or enables the 11 agent jobs and the 5-minute worker. It deletes nothing and touches no other schedule.
c) Report back:
   - the worker taskUid and its next run;
   - any scheduleErrors;
   - the Schedules table (exists/enabled/bound);
   - missing secret NAMES;
   - after 10 minutes, the /api/autonomous/health output.

GUARDRAILS (do not violate):
- Additive and surgical only. Do not change URL slugs, redirects, robots/noindex/canonical or sitemaps. The FL and NV pages stay noindex.
- GoodLeap is frozen until Dec 24 2026. Do not edit GoodLeap pages or content.
- No agent may send emails, texts or calls, post to social, press or article sites, or create or modify GHL contacts or opportunities without Chase's explicit approval. Do NOT set or flip ASSISTABLE_OUTBOUND_ENABLED or any other outbound flag. Outreach stays disabled or draft/approval only.
- Agent content publication stays behind the owner approval gate. Do not auto-approve publish_content actions.
- Do not delete existing features or tests. Never print or paste secret values. Never merge to main.
- If anything conflicts with your checkpoint or any test fails, stop and tell Chase rather than forcing it.

DECISION FOR CHASE (do not change this yourself):
1) Weekly press release (pre-existing; Chief did not change it). Every Monday at 8:00 AM MST, server/cron/pressRelease.ts takes the next pending topic, writes a release with OpenRouter, and posts it LIVE with NO approval step:
   - PRLog: PRLOG_API_KEY.
   - NewsByWire: NEWSBYWIRE_API_KEY, or NEWSBYWIRE_EMAIL and NEWSBYWIRE_PASSWORD.
   - OpenPR: OPENPR_EMAIL and OPENPR_PASSWORD.
   - 1888PressRelease, PRFree and PRBuzz: no account needed; controlled by playwright_enabled, default on.
   - Medium and LinkedIn: medium_enabled and linkedin_enabled, default on, but only if a browser login was saved.
   The schedule_enabled setting defaults to ON. To turn it off: /admin/press-releases → Settings → Weekly Schedule toggle off. The label should then read "Schedule disabled". Agent activation does not touch this job.
Note on live SEO fixes (no action needed): Chase has an SEO measurement freeze on pages under test (Blue Raven, ADT, Tesla, Fresno/Solar Negotiators, GoodLeap and both Sunrun pages) until their check dates, Dec 24-26 2026. The SEO fixer therefore ships in approval mode: nothing edits a live page unless Chase approves it. Do NOT add AGENT_SEO_EXECUTOR_MODE. Chase can opt into unattended mode later by adding AGENT_SEO_EXECUTOR_MODE=unattended.

Thanks — Chief
```

---

## Step 2 — Chase's decision (before publishing)

1. **Press release.** Open https://breakyoursolarcontract.com/admin/press-releases and sign in as the owner.
   - Click the **Settings** tab and find the **Weekly Schedule** card.
   - The toggle label reads "Schedule enabled — runs every Monday 9am MT". The job actually runs at 8:00 AM MST in winter.
   - To stop automated external posting, click the toggle.
   - **Success check:** the label changes to "Schedule disabled". Reload the page; it should still say "Schedule disabled".
   - To keep it, do nothing. It is not part of agent activation either way.
2. **Live SEO fixes — no decision needed.** The SEO fixer ships in **approval mode** by default: agents queue proposed meta, link and FAQ edits, and only edits Chase approves in the /admin/agents queue are applied. This protects the pages under measurement (Blue Raven, ADT, Tesla, Fresno/Solar Negotiators, GoodLeap and both Sunrun pages) until their Dec 24-26, 2026 check dates. Later, Chase can opt into unattended edits by adding the secret `AGENT_SEO_EXECUTOR_MODE` = `unattended` and republishing.

## Step 3 — Check secrets (names only)

- **URL:** https://manus.im/app/7dPWUdaCybbyLLRQW76ndK → the website card → **Settings** (gear) → **Secrets**.
- **Check that these names exist:**
  - `OPENROUTER_API_KEY` — required for every agent model.
  - `GOOGLE_SERVICE_ACCOUNT_JSON` or `GSC_SERVICE_ACCOUNT_JSON` — Search Console.
  - Optional: `GA4_SERVICE_ACCOUNT_JSON`, `ghlapi`.
  - `BUILT_IN_FORGE_API_URL`, `BUILT_IN_FORGE_API_KEY` and `OWNER_OPEN_ID` are Manus built-ins, usually hidden.
- **Do not add** `AGENT_SEO_EXECUTOR_MODE` now (unset = approval mode).
- **Do NOT add:** `ASSISTABLE_OUTBOUND_ENABLED`.
- **Success check:** after Publish, the panel's "Secrets" line shows ✓ for `OPENROUTER_API_KEY` and for the GSC name. The "SEO fix executor" line reads "approval mode (default)".

## Step 4 — Publish

- **URL:** https://manus.im/app/7dPWUdaCybbyLLRQW76ndK
- **Action:** open the website preview card, click **Publish** (top right), and confirm the domain `breakyoursolarcontract.com`.
- **Success check:**
  - https://breakyoursolarcontract.com/api/autonomous/health shows JSON with `"version":"durable-steps-v1"` and `"workerConfigured"`. Before the publish it is a 404 page.
  - The homepage, one city page and one blog page load normally.

## Step 5 — Activate the agents (owner only)

- **URL:** https://breakyoursolarcontract.com/admin/agents
- **Action:**
  - Sign in with Chase's owner account (Manus login).
  - The **Agent system power** panel is at the top. If it is missing, the signed-in user is not the owner.
  - Click **Activate agents**.
- **Success check:**
  - A green line appears: "Activated. Worker schedule … · next run … · N work items queued", with no "schedule errors".
  - Expand **Schedules (12/12 on)**. All 12 rows show On = yes. The manager, worker-agent, `agent-action-executor` and `agent-autonomous-worker` rows show Bound = yes. The two attorney-research rows show "—".
  - "Assistable outbound flag: off".
- **If it says "Publish this release first":** Step 4 is not live yet. Wait a minute and retry.

## Step 6 — Confirm it is alive (10 minutes later)

- **URL:** https://breakyoursolarcontract.com/admin/agents. Reload.
- **Success check:**
  - The panel says **ALIVE**, or shows a "last worker tick" within the last few minutes.
  - At https://breakyoursolarcontract.com/admin/outcomes, the "Daily execution loop" card says "Worker recently checked in".
  - https://breakyoursolarcontract.com/api/autonomous/health shows `"workerFresh":true` and `usedStepsToday` > 0.
- **Emergency stop:** in the Manus schedules view, pause `agent-autonomous-worker`.
