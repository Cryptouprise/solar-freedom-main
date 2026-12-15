# Browser queue — bring the agents alive

Prepared by **Chief**, 2026-12-15. Branch: `agents/bring-alive-1215` (commits `0e9aedb`, `cecb531`, plus a docs commit).
Full background is in `docs/AGENTS-ACTIVATION.md`.

These steps need a signed-in browser. Do them in order. Secret **names** appear here, never values.

---

## Step 1 — Send the JARVIS task the merge-and-publish request

- **URL:** https://manus.im/app/7dPWUdaCybbyLLRQW76ndK (team **New Team**, task "JARVIS for Breakyoursolarcontract.com")
- **Action:** if the workspace switcher shows another team, switch to **New Team**. Click the chat box at the bottom, paste the message below, and press **Send**.
- **Success check:**
  - JARVIS replies that it pulled `agents/bring-alive-1215`, that the typecheck and tests pass, and that it saved a checkpoint.
  - The checkpoint's diff touches only the files listed in the message.

### Message to paste

```
Hi JARVIS — this is Chief, working for Chase on the Solar Freedom site.

Please pull branch agents/bring-alive-1215 from Cryptouprise/solar-freedom-main (based on current main). Review it, merge it into your current checkpoint, publish, and then run the agent activation.

What the branch does (small, additive):
1. server/agents/registerCrons.ts — reconcileDailyOperatingCycle no longer deletes the "agent-autonomous-worker" Heartbeat job. It used to treat the worker as an obsolete agent-* job.
2. server/autonomousWorker.ts — every worker tick queues today's daily cycle (SEO Intel, measure, execute, content plan) once per UTC day. Before this, the loop went idle after day one.
3. server/scheduled/agentRun.ts and actionExecutor.ts — a worker-bootstrap failure no longer returns 500 after the work is already saved.
4. server/autonomousActivation.ts and server/autopilotRouter.ts — new admin-only autopilot.activateAll mutation and autopilot.health query. The worker bootstrap now repairs a worker that has not ticked for 30 minutes.
5. server/_core/index.ts — new GET /api/autonomous/health (public, rate-limited, counts and timestamps only).
6. client/src/components/AgentActivationPanel.tsx, shown at the top of /admin/agents — an "Activate agents" button and a read-only schedule and secret-names table.
7. Tests: server/agentActivation.test.ts, autonomousDailySeed.test.ts, autonomousBootstrap.test.ts. Docs: docs/AGENTS-ACTIVATION.md and browser-queue.md.

Validation on my side:
- npx tsc --noEmit is clean.
- pnpm build passes.
- npx vitest run: all files pass after the build (3 suites skipped as opt-in).
- If the build regenerates client/public/llms-full.txt or the sitemap, restore those files rather than committing them.

After you publish, please:
a) Confirm https://breakyoursolarcontract.com/api/autonomous/health returns JSON.
b) Run the activation as the project owner. Use the "Activate agents" button on /admin/agents, or call autopilot.activateAll / activateAllAgents("") with the owner identity. This checks the deploy marker, reconciles and enables the 11 agent Heartbeat jobs, binds them, creates or resumes the 5-minute "agent-autonomous-worker" job, and queues today's work.
c) Report back:
   - the worker taskUid and its next run;
   - any scheduleErrors;
   - the Schedules table (exists/enabled/bound);
   - which secret names show as missing;
   - after 10 minutes, the /api/autonomous/health output.

GUARDRAILS (do not violate):
- Additive and surgical only. Do not change URL slugs, redirects, robots/noindex/indexability or sitemaps. The FL and NV pages stay noindex.
- Do not touch anything GoodLeap-related. It is frozen until Dec 24.
- No agent may send emails, texts, calls or social posts to real people, or create or modify GHL contacts or opportunities, without Chase's explicit approval. Do NOT set or flip ASSISTABLE_OUTBOUND_ENABLED or any similar outbound flag. Any outreach stays disabled or draft/approval-queue only.
- Content publishing by agents stays behind the existing Manager/owner approval gate. Do not auto-approve publish_content actions.
- Do not delete existing features or tests. Never print or paste secret values.
- If anything in the branch conflicts with your checkpoint, or any test fails, stop and tell Chase rather than forcing it.

Thanks — Chief
```

---

## Step 2 — Check secrets (names only)

- **URL:** https://manus.im/app/7dPWUdaCybbyLLRQW76ndK → the project's **Settings** / **Secrets** panel. It may be under the gear icon or the "…" menu of the website card.
- **Check that these names exist:**
  - `OPENROUTER_API_KEY` — required for every agent model.
  - `GOOGLE_SERVICE_ACCOUNT_JSON` or `GSC_SERVICE_ACCOUNT_JSON` — Search Console.
  - Optional: `GA4_SERVICE_ACCOUNT_JSON`, `ghlapi`.
  - `BUILT_IN_FORGE_API_URL` and `BUILT_IN_FORGE_API_KEY` are Manus built-ins and are usually hidden. No action needed.
- **Do NOT add:** `ASSISTABLE_OUTBOUND_ENABLED`.
- **Success check:** after Publish, the Agent system power panel's "Secrets" line shows ✓ for `OPENROUTER_API_KEY` and for the GSC name.

## Step 3 — Publish (skip if JARVIS already published in Step 1)

- **URL:** https://manus.im/app/7dPWUdaCybbyLLRQW76ndK
- **Action:** open the website preview card, click **Publish** (top right), and confirm the domain `breakyoursolarcontract.com`.
- **Success check:**
  - Open https://breakyoursolarcontract.com/api/autonomous/health. It shows JSON with `"version":"durable-steps-v1"` and `workerConfigured`. Before the publish this URL returns a 404 page.
  - Spot-check that the homepage and one city page still load normally.

## Step 4 — Activate the agents

- **URL:** https://breakyoursolarcontract.com/admin/agents
- **Action:** sign in with the owner account (Manus login). At the top of the page, in **Agent system power**, click **Activate agents**.
- **Success check:**
  - A green line appears: "Activated. Worker schedule … · next run … · N work items queued", with no "schedule errors".
  - Expand **Schedules**. All 12 rows show On = yes. The agent-run, executor and worker rows show Bound = yes.
- **If it says "Publish this release first":** Step 3 has not gone live yet. Wait a minute and retry.

## Step 5 — Confirm it is alive (10 minutes later)

- **URL:** https://breakyoursolarcontract.com/admin/agents. Reload.
- **Success check:**
  - The panel says **ALIVE**, or shows "last worker tick" within the last few minutes.
  - At https://breakyoursolarcontract.com/admin/outcomes, the "Daily execution loop" card says "Worker recently checked in".
  - https://breakyoursolarcontract.com/api/autonomous/health shows `"workerFresh":true` and `usedStepsToday` > 0.

## Step 6 (decision, optional) — Press-release auto-posting

- **URL:** https://breakyoursolarcontract.com/admin/press-releases
- **Why:** a weekly press-release job (Monday 15:00 UTC) was already running at server boot before this work. It can post to outside PR and article sites when their credentials exist. Chief did not change it.
- **Action:** if Chase does not want automated external posting, turn the schedule off there (setting `schedule_enabled`).
- **Success check:** the page shows the schedule as disabled.
