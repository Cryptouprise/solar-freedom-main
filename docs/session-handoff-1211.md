# Session handoff — 11 December 2026 (session 2)

Read this first. It supersedes the earlier `session-findings-1211.md` as the
entry point, and points into that file and `session-findings-1209.md` for detail.

Project root `/home/ubuntu/solar-freedom`. Cloud sandbox,
Environment ID `sandbox:root:7dPWUdaCybbyLLRQW76ndK`. Shell sessions:
`migration`, `recon`, `build`.

---

## State at handoff

**Working tree clean.** Branch `main`, pushed to both remotes.

| Commit | What it did |
|---|---|
| `03ceb30` | Blue Raven multi-part answers, the literal-bold defect fix, the generative-AI baseline |
| `8442cff` | **DEFECT: 583 of 584 pages shipped no analytics at all** + the bot-click audit + the query-dimension finding |

Change log at **89 entries**. `npx vitest run` → **104 files, 968 tests passing,
3 skipped**. `npx tsc --noEmit` clean. Build → 584 pages, 27.6 MB.

**Auto-publish fired on both checkpoints.** The analytics fix was verified live
in the deploy pipeline; if production still serves pages without the GA4 loader,
give the deploy another few minutes and re-check with:

```bash
curl -s https://breakyoursolarcontract.com/blog/blue-raven-solar-complaints \
  | grep -c "googletagmanager.com/gtag/js"     # want 1, was 0
```

---

## What shipped today, in order of importance

### 1. 583 of 584 pages shipped no analytics — FIXED

The single biggest finding. Every page except the homepage carried **no GA4, no
Meta Pixel, no Clarity, no Apollo, no IDPixel**. Found by following a number that
did not add up: GSC reported 118 clicks for 1 Nov – 10 Dec 2026 while GA4 reported
**3 organic sessions**.

Cause: `buildShellHtml()` builds the `<head>` from scratch and never included the
measurement tags; only the homepage goes through `injectMeta()` and keeps the
Vite head. Nothing looked broken — pages rendered, HTML validated, tests passed.
Duration unknown; the monthly session trend (6,860 in May 2026 → 370 in June →
under 200 every month since) says it broke in June.

**Fix:** `extractAnalyticsSnippet` + `extractScriptBlocks` scan the Vite-built
`index.html` and carry the tag block into every shell. The prerender now throws on
an empty extraction. After: **584 of 584**.

**Guard:** `server/prerenderAnalytics.test.ts` (7 tests) walks all 584 built pages.
Proven by removing the injection and rebuilding — failed 4 tests, named every page.

**Consequence to carry:** every GA4-derived number from before the fix is void —
on-page behaviour, channel attribution, conversion rate, scroll depth, and every
event (`phone_click`, `cta_click`, `form_submit`, `generate_lead`). **Search
Console is unaffected** and remains the source for clicks, impressions, CTR,
position. Logged as change log entry 89.

### 2. Blue Raven multi-part answer blocks (briefing item 4) — SHIPPED

Page `/blog/blue-raven-solar-complaints`. Baseline 4–10 Dec 2026: **0 clicks /
235 impressions / 0.00% CTR / pos 10.8**. Three headings became compound questions
answered in labelled parts. Dated in-article comment marks the experiment.

**Check date 2026-12-26. KPI: ≥2 clicks or CTR ≥1.0%, position ≤10.5.
No other edits to that page before then.**

The reasoning that chose the instrument: the page already ranks **1.0** for
`blue raven solar out of business` and **3.7** for `is blue raven solar still in
business` and earns zero clicks from either. That is an answer-shape problem, not
a ranking problem.

### 3. Six indexable articles shipped literal asterisks where readers saw bold — FIXED

Found while writing the above. The client passes article text through `marked` so
a JS reader saw real bold, but the static shell had no bold pass and shipped `**`
as literal characters. **6 of 197 blog pages, 92 occurrences.** The worst shipped
`**Identify Your State's Attorney General's Office:**` on a complaint-filing page.
Same class as the raw-link defect fixed 2 Dec.

`linkifyMarkdownLinks` now converts bold **before** links, so a bold link label
keeps its `<strong>` inside the anchor. Deliberately narrow: only `**` is handled —
a sitewide scan found zero `__bold__`, zero `*italic*`, no unbalanced markers.

**Guard:** `server/prerenderMarkup.test.ts` (6 tests), proven by injection.

### 4. Generative-AI baseline (briefing item 5, GSC half) — SHIPPED

`scope=generativeAi` returns data and had never been pulled.
**18 May – 10 Dec 2026: 241 clicks / 8,977 impressions / 2.68% CTR** — roughly 4x
the site's ordinary organic CTR. Blue Raven is the third-largest page in the
channel at 1,588 impressions. Mobile 4.24% vs desktop 1.07%. **The scope returns
no position field**, so nothing in it can be ranked; scripts print `pos=n/a`.

### 5. Bot-click audit (briefing item 6) — HYPOTHESIS DISPROVEN

On both flagged days GA4 sessions **exceeded** GSC clicks (Dec 8: 1 click / 570
impressions / 9 sessions). A bot would show clicks that never become sessions;
this is the opposite.

The Dec 8–9 spike was **74 new queries appearing at deep positions** (weighted
29.85 against 21.26 for pre-existing queries), carrying 21.3% of the window.
**36 new queries landed at position 20 or better within three days** — including
`sunrun vs adt solar` (10.6), `how to cancel sunrun appointment` (8.8),
`freedom forever bankruptcies update` (17.8), `cancel a contract` (4.0).
That is discovery at the start of a ranking curve, and it matches the documented
pre-core volatility.

### 6. Googlebot is not getting 403s (briefing item 2, part)

HTTP 200 with the real Googlebot UA on the homepage, the Blue Raven article and
the Fresno page. Plain requests also 200.

### 7. Fresno page submitted for indexing (briefing item 1, part)

All four registration points verified correct first (built page, sitemap, `index,
follow`, self-canonical, in `index-eligibility.json`, in `page-meta-keywords.json`),
live HTTP 200 serving the consolidated content.

**Google Indexing API: submitted successfully.** IndexNow returned HTTP 403
`UserForbiddedToAccessSite` — diagnosed as IndexNow's own key-verification lag,
not a defect: the key file is live, correct, and its filename matches the key.
Retry on a later run.

**The Fresno page URL, for the other task to queue the companion video + Facebook
post:**
`https://breakyoursolarcontract.com/blog/solar-negotiators-closed-fresno-central-valley-homeowners`

---

## MEASUREMENT FINDING — read before computing any CTR

**The Search Console query dimension returns only 33.6% of the impressions the
date total reports.** For 1 Nov – 10 Dec 2026: `date` = 18,301 impressions,
`query` = 6,149, `query`+`page` = 7,115, `page` = 18,833 (reconciles).

Google withholds query attribution at low volume, and the queries it *does*
attribute skew toward ones where the site ranks well. **So a CTR computed from
query rows is biased and cannot be a baseline.** This invalidated a band-CTR table
computed earlier in this same session; the mistake is recorded in
`docs/session-findings-1211.md` §11 alongside the correction, because the owner
asked to see how conclusions were reached and never repeat a mistake.

**Honest baselines (page dimension only):**

| Window | Clicks | Impressions | CTR |
|---|---|---|---|
| 1 Nov – 10 Dec | 118 | 18,301 | **0.64%** |
| 10 Nov – 8 Dec (briefing window) | 75 | 12,201 | 0.61% |
| 13 Nov – 10 Dec (28 days) | 70 | 11,716 | 0.60% |
| 1 – 10 Dec | 33 | 4,685 | 0.70% |

**Money pages, 1 Nov – 10 Dec:**

| Page | Clicks | Impressions | CTR | Pos |
|---|---|---|---|---|
| GoodLeap cancellation (**FROZEN to 24 Dec**) | 31 | 3,404 | 0.91% | 8.3 |
| Sunrun cancellation | 24 | 3,700 | 0.65% | 8.5 |
| Blue Raven (**experiment**) | 7 | 1,435 | 0.49% | 9.5 |
| How to get out of a solar contract | 3 | 1,300 | 0.23% | 28.4 |
| ADT (**retrofit**) | 3 | 907 | 0.33% | 12.8 |
| Tesla (**retrofit**) | 2 | 414 | 0.48% | 15.3 |

**13.1% of the site's impressions (2,472 of 18,833) come from pages averaging
beyond position 20**, and those produced 6 clicks.

**Rule going forward:** reconcile a dimension total against the date total
*before* computing anything from it. A dimension returning fewer impressions than
the total is not a smaller sample of the same thing, it is a biased sample of a
different thing.

---

## Still open

### Briefing items not finished

- **Item 1, remainder:** the companion video + Facebook post belong to the other
  task — the URL is above. Internal links were done in `6164fef`.
- **Item 2, remainder:** GSC annotations must be done **manually** (no API exists).
  If the core update starts, freeze non-urgent edits and judge only after
  completion + one week.
- **Item 5, remainder:** the **GA4 generative-AI metrics report** — GA4 has no
  generative-AI dimension in its metadata for this property, so this may not be
  answerable; confirm rather than assume. **YouTube channel as a platform
  property** — needs write access the service account does not have (it is
  `analytics.readonly`), so this needs Chase or a broader scope.
- **Item 7:** ChatGPT Business Hub profile claim — no credential exists for it;
  needs Chase to either claim it himself or supply access.
- **Item 8 (slow burn):** Fresno Dec 28 reminder content; CSLB bond-claim and
  licence-expiry explainer (licence lapses 31 Dec, qualifier note to 31 Jan 2027);
  refresh the orphaned-systems tracker with Solar Negotiators plus the
  "100+ failures since 2023" and "~35,000 Oregon installs" stats; dataset pitch.

### Waiting on Chase

- **Escalator-clause duplicate pair.** `solar-contract-escalator-clause-explained-how-to-fight-it`
  (8 inbound, 1,131 words) vs `solar-escalator-clause-what-it-is-how-to-fight`
  (0 inbound). Both indexable. **Do not merge or redirect without approval.**
- **Standing SEO question:** which pages are one step from page 1, and the
  specific changes to push each up.

### Technical debt carried forward

- 24 orphans (ceiling `ORPHAN_CEILING = 24` — lower it, never raise). 51 articles
  with no inline outbound link.
- Audio/video: 1 article has audio, 0 have an in-body `video` block.
  `ArticleVideoAttachment` exists only in the DB render branch, not the shell.
- `/free-cancellation-letter` experiment.
- `duplication-audit.py` misses `blog.ts` double-quoted records.
- Missing `public/manus-routes.json`; absent root `app.config.ts` (`logoUrl`).
- Meta Pixel and Clarity are **unconfigured** (`VITE_META_PIXEL_ID` and
  `VITE_CLARITY_PROJECT_ID` unset). Their guards correctly skip them. Worth telling
  Chase, since he may believe they are running.

---

## Traps re-confirmed this session (all cost real time)

1. **The changelog appender's idempotency marker must be the exact entry title.**
   I used body text twice and both times the MD mirror got the entries prepended
   twice and the sync test failed. Restore from `/tmp` backup, fix the marker, re-run.
2. **A validator regex for a multi-line TS string must allow indentation before
   the opening quote** (`field:\s*\n\s*"`), not `field:\s*\n"`.
3. **The assembler regenerates `prerender.assembled.mjs` only when a part file is
   newer than it.** After editing an assembled file directly (e.g. to prove a guard
   fires), you must `touch scripts/prerender.p4.txt` or your part-file edits are
   silently ignored. This cost one full rebuild cycle.
4. **Nested-lookahead regexes break in transit through the assembler.** Use a
   forward scan over `<script>` boundaries instead.
5. **`!` inside a double-quoted `bash -c` triggers `event not found`.** Write the
   script to a file and `bash` it.
6. **A probe copied to `/tmp` cannot resolve project modules.** Copy it into
   `scripts/`.
7. **`apply_patch` can append a stray line at EOF.** Always `tail` the file after.
8. **Change log `class` values are lowercase.** MD heading format is
   `## YYYY-MM-DD — Title` with an em-dash.

---

## New and changed files worth knowing

**New scripts (all reusable):**

- `scripts/audit-bot-clicks.mjs` — GSC clicks vs GA4 sessions, day by day, plus
  money-page baselines. The test direction matters: a bot makes clicks exceed
  sessions. Usage: `node scripts/audit-bot-clicks.mjs [start] [end]`.
- `scripts/probe-honest-baseline.mjs` — reconciling CTR baselines. Its header
  states the reconciliation rule. Run it before computing any CTR.
- `scripts/probe-ga4-fire.mjs` — opens a real Chromium session and reports whether
  GA4 actually fires. This is what settled the analytics defect. **Run it against
  production after any change to the shell head.**
- `scripts/probe-ga4-props.mjs`, `probe-ga4-streams.mjs`, `probe-ga4-daily.mjs`,
  `probe-ga4-genai.mjs` — GA4 admin/report probes.
- `scripts/gsc-generative-ai-baseline.mjs`, `scripts/gsc-blue-raven-baseline.mjs`.
- `scripts/add-blue-raven-multipart.py` — idempotent, refuses a partial edit.
- `scripts/append-changelog-83-85.py`, `-86-87.py`, `-88-89.py` — idempotent
  appenders with built-in validators.

**New guards:**

- `server/prerenderMarkup.test.ts` (6 tests) — no literal Markdown emphasis or raw
  Markdown link in any served page body.
- `server/prerenderAnalytics.test.ts` (7 tests) — every one of the 584 built pages
  carries the GA4 loader and `dataLayer`.

**Key source of truth unchanged:** `scripts/prerender.p1-p4.txt` assembled by
`scripts/prerender.mjs` into `scripts/prerender.assembled.mjs`. **Never edit the
assembled file directly** — and if you do, `touch` a part file afterwards.

---

## Rules that shaped every decision

- Additive and surgical only. **No slug, redirect or indexability changes** without
  Chase's approval.
- **GoodLeap frozen to 24 Dec 2026.** Verified unchanged by byte-level diff.
- **Sunrun:** keep both pages, differentiate. No merge, no redirect.
- FL/NV pages stay `noindex`.
- **Never say stop payments.** **No free cancellation letters.**
- No claimed SEO win before a like-for-like window closes (30-day reliable from
  5 Dec 2026). Every entry carries `measureAfter` and leaves the outcome empty.
- GHL appointment attribution stays "feed unavailable", never zero.
- Exclude July 2026 from trend statements.
- Report results honestly with numbers. No invented or unverified data.
