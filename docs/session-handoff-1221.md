# Session handoff — 21 Dec 2026 — weekly briefing work

**Repo state at handoff:** HEAD `66481ca` (= origin/main), working tree clean, all 16-21 Dec
merges published. This file records the 21 Dec briefing work state.

## 21 Dec briefing items — status

### DONE: GSC reads (all measured 21 Dec 2026, property sc-domain:breakyoursolarcontract.com)

**Item 1 — Fresno VERIFIED.** GSC daily rows for the Fresno page, Dec 15–20:
2 impressions, 0 clicks, weighted avg position **5.5** (Dec 17: 1 imp pos 4.0; Dec 18: 1 imp
pos 7.0; Dec 19–20: 0). Matches Chief's numbers exactly. Tracker updated in the learning log.
Internal links (warranty + who-services) stay as-is. Fresno video + Facebook post: pending Chase.

**Item 2 — January baseline snapshot SAVED** to `docs/gsc-baseline-snapshot-2026-12-21.json`.
Three windows: Nov 3–9, Dec 1–14, Dec 15–20. Site totals 27cl/3970imp, 38cl/6322imp,
7cl/2108imp. Per-template rows (money pages, articles, city pages) captured per page.
NOTE: template totals use per-page equality filters (a single multi-filter group returned
zero rows — GSC API quirk). Positions in the snapshot are page-level weighted averages.

**Item 4 — page-4 query mapping (Nov 20–Dec 20 window):**
- "cancelling a solar panel contract" → best page `/blog/solar-contract-rescission-rights` pos 29.4 (10 imp)
- "can you get out of a solar lease" → best page `/blog/how-to-get-out-of-a-solar-contract` pos 35.9 (8 imp)
- "cancel solar contract" → best pages `/blog/solar-contract-rescission-rights` pos 28.4 (12 imp),
  `/blog/how-to-get-out-of-a-solar-contract` pos 48.1 (37 imp)
Chief's quoted positions (37.8/39.7/36.6) are query-level averages; the two target pages for
edits are `solar-contract-rescission-rights` and `how-to-get-out-of-a-solar-contract`.

**Item 5 — Sunrun appointment cluster (Dec 15–21):** "cancel sunrun appointment" 11 imp
pos 9.6 (improved from 11.8); "how to cancel sunrun appointment online" 5 imp pos 7.8;
new query "cancellations@sunrun.com" reported by Chief. The live answer block does NOT yet
list an email channel (mySunrun app + 855-478-6786 + hours only).

### DONE: cancellations@sunrun.com sourcing (item 5)

Verified BEFORE writing: Sunrun's own Terms of Service page
(https://my.sunrun.com/terms-of-service, fetched 21 Dec 2026) states:
"You may cancel a recurring payment by emailing Sunrun at customercare@sunrun.com.
To terminate your online account, please email Sunrun at..."
**customercare@sunrun.com is verified as a real published Sunrun address for recurring-payment
cancellation and online-account termination.** "cancellations@sunrun.com" itself is NOT a
published address — the searchers typing that query are guessing. The correct move: answer
the query honestly — there is no published "cancellations@" address; the published channels
are customercare@sunrun.com (payments/online account), mySunrun, and the phone line.

### QUEUED (next actions in this session, not yet done)

1. Edit `client/src/data/blog-articles-batch9.ts` Sunrun article: extend the appointment
   section + FAQ with the email-channel answer (customercare@sunrun.com, dated source,
   honest note that "cancellations@sunrun.com" is not a published address).
2. Page-4 push (item 4): add to `solar-contract-rescission-rights` and
   `how-to-get-out-of-a-solar-contract` a plain answer near the top + one proprietary detail
   + one internal link from a traffic page. Both files: rescission is in batch22 (cslb file
   area — VERIFY the file), how-to-get-out is in batch8 (verify). Measure Jan 8.
3. Freshness pilot (item 3): refresh trio adt-solar-complaints (batch8),
   cslb-bond-claim-solar-contractor-california (batch22), how-to-cancel-sunnova-solar-contract-2026
   (batch9) with substantive updates + dated editor's note. Controls untouched:
   new-jersey-solar-contract-rights, tesla-solar-solarcity-complaints-cancel-2026,
   cancel-solar-contract-boston-ma. KPI by Jan 8: +10% relative impressions or avg pos
   >=1.0 better vs controls. Interim indexing check Dec 29.
4. Learning-log entry for 21 Dec (Fresno verification, baseline snapshot, protocol updates:
   multi-week averages, exclude Christmas week Dec 19-25 and Black Friday week, no YoY,
   3-stories rule, dashboard '23 days' display is a bug).
5. Build, tsc, vitest, commit, push, publish, verify live.
6. NOT actionable without Chase: change-log entries for the 4 merges (need his confirmation),
   GSC Search generative AI = Include (UI), Fresno video/Facebook post, Advantage File case
   data (what's publishable), YouTube property verification in GSC UI.
7. DO NOT add llms.txt/markdown mirrors (Chief's instruction; Google ignores them).

### Protocol constants for the 26 Dec readout
- Multi-week averages, never single days
- Exclude Dec 19–25 (Christmas week) and Black Friday week from comparisons
- No year-over-year (last year's window sat inside the 2025 core update)
- 3-stories rule: impressions steady + clicks fell = SERP look; impressions + position fell
  together = relevance re-judged; moved-and-came-back = rollout noise
- The "23 days" duration on the dashboard is a bug (counts from the Nov 24 preannouncement)
