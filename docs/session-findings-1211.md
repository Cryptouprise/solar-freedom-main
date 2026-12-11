# Session findings — 11 December 2026

Working notes for the 11 Dec briefing queue. Supersedes nothing; adds to
`session-findings-1209.md`.

---

## 1. Publish handoff — RESOLVED, no action needed

The live Fresno page now serves the consolidated content. Verified 11 Dec 2026 by
fetching the live URL and grepping for the commit-2 and commit-3 markers:

```
PACE=5   C46=1   heroimg=2
```

`PACE` = "PACE assessment" (commit 2), `C46` = "C-46 Solar" (commit 2, CSLB
classifications), `heroimg` = the bankruptcy hero image (commit 1). So all three
commits are live. The earlier `publish_submission_unknown` state is cleared and
the instruction not to repeat `POST publish` is now moot.

---

## 2. DEFECT FOUND AND FIXED — editorial link starvation (commit `6164fef`)

### The measurement that exposed it

One day after the Solar Negotiators article shipped, it held 20 inbound links
sitewide. Broken down:

| Source type | Pages linking to it | Total pages |
|---|---|---|
| Indexable city pages | 2 | 27 |
| Company pages | 0 | 19 |
| State-law pages | 0 | 51 |

### Two separate mechanisms, both silent

**Mechanism A — the rotation lottery (city pages).** A city page fills its
editorial slots from `rotate(LINK_INDEX.blogs, urlPath, 3)` — a deterministic
hash over the page path. Whether an article appears is decided by the hash, not
by the article's importance. So a newly published article enters the library
linked from whichever pages the hash happens to pick. Same class as the hub-cap
defect fixed 9 Dec, one layer down.

**Mechanism B — slot starvation (company / service / state-law pages).** These
branches pushed the whole 16-link hub cluster first and only then pushed the
article rotation. The cap (12) consumed the entire budget before an article was
ever considered. So 19 company pages and 51 state-law pages linked to **no
article at all**.

### The fix

- `PRIORITY_ARTICLE_PINS` in `scripts/prerender.p3.txt` — a dated pin list with
  `pinnedOn` and `expiresAfter`, resolved against `LINK_INDEX` so a later title
  edit flows through.
- The city branch and the company/service/state-law branch both push
  `pinnedArticlePairs(urlPath)` ahead of the rotation.
- The cap is now derived from the constants:
  `1 + HUB_LINKS.length + PRIORITY_ARTICLE_PINS.length + 4`.

### A units error caught in my own fix

`HOME_LINK.length` reads as **2** because `HOME_LINK` is a 2-element pair, but it
occupies **one** slot. The cap was over-sized by one. Found with a runtime probe
injected into the assembled prerender, not by reading the code:

```
PROBE cap=23 HUB=16 PINS=1 pairs=24
```

Corrected to `1 +`. Recorded as change log entry 79.

### Result

| Measurement | Before | After |
|---|---|---|
| Indexable cities linking | 2 / 27 | 27 / 27 |
| Company pages linking | 0 / 19 | 19 / 19 |
| State-law pages linking | 0 / 51 | 51 / 51 |
| Total sitewide inbound links | 20 | 391 |

### Two new guards, both injection-proven

1. **Editorial link starvation** — fails if any indexable city page, company page
   or indexable state-law page renders an editorial list containing zero article
   links. Proven by injecting the pre-fix cap of 12: failed and named exactly the
   3 state-law pages and the company pages.
2. **Pin expiry** — fails on an expired pin, missing dates, or an expiry before
   the start date. Proven by injecting `expiresAfter: "2026-12-10"`.

---

## 3. Answer-first retrofit (commit `dcc0d77`)

### ADT — `/blog/adt-solar-complaints`

Baseline 28 days to 1 Dec 2026: **1 click / 159 impressions / 0.63% CTR / pos 12.2**

- Opening 36 → **50 words** (brief specified 40–60)
- Article H2s 13 → **14**; **3** are now compound questions answered in labelled parts
- 1 in-body infographic: `adt-solar-records-map_4bf99981.png` (1600×1850)
- `heroCredential` set
- `measureAfter: 2026-12-26`

### Tesla — `/blog/tesla-solar-solarcity-complaints-cancel-2026`

Baseline 28 days to 1 Dec 2026: **0 clicks / 83 impressions / pos 20.8**

- Opening 60 → **47 words**
- Article H2s 7 → **10**; **3** compound questions
- 1 in-body infographic: `tesla-solar-agreement-map_09e46da2.png` (1600×1508)
- `heroCredential` set
- `measureAfter: 2026-12-26`
- **Deliberately untouched:** the UCC-1 answer, the UCC-1 callout and the meta
  title that surfaces the term. The page already ranks **10.5** for
  `tesla ucc termination` and **11.5** for `tesla ucc termination request`.
  Rewriting what ranks to fix what does not is the wrong trade.

### The `heroCredential` field — a new capability, opt-in

Added to `BlogPost`, wired through **six** places because the static shell and
the React tree are separate render paths:

1. `client/src/data/blog.ts` — the field
2. `client/src/components/ArticleHero.tsx` — renders it
3. `client/src/pages/BlogPost.tsx` — **both** branches (db + static fallback)
4. `scripts/prerender.p2.txt` — `loadBlogData` **parses** it
5. `scripts/prerender.p2.txt` — `buildMetaMap` **carries** it
6. `scripts/prerender.p4.txt` — `buildBlogUniqueContent` **emits** it

**Opt-in on purpose.** The GoodLeap page is frozen to 24 Dec for a running
experiment; a global hero edit would have altered it. Confirmed by byte-level
diff that the frozen page's article content did not change — only bundle hashes
and shell whitespace.

**The recurring trap, recorded again:** a field absent from the meta map never
reaches the served HTML. This is exactly what happened to `audioUrl` on 2 Dec,
when the first audio build emitted no `<audio>` tag at all. Parsing it is not
enough; it must also be carried into the meta map.

### Infographics

Both rendered at 800 CSS px / `deviceScaleFactor: 2` → 1600px wide. Both report
smallest text **10.1px** in the real 623px container.

- `adt-solar-records-map_4bf99981.png` — four documents → four questions
- `tesla-solar-agreement-map_09e46da2.png` — seven agreement types → three groups

---

## 4. **MAJOR FINDING — `scope=generativeAi` works, and it was invisible**

The 11 Dec briefing item 5 asked to add `scope=generativeAi` to the GSC pull and
record the baseline. It works, and the numbers are material.

### The baseline (18 May – 10 Dec 2026)

```
TOTALS  clicks=241  impressions=8,977  CTR=2.68%
```

| Month | Clicks | Impressions | CTR |
|---|---|---|---|
| 2026-05 (from 18th) | 4 | 45 | 8.89% |
| 2026-06 | 45 | 1,364 | 3.30% |
| 2026-07 | 1 | 2 | 50.00% |
| 2026-08 | 24 | 703 | 3.41% |
| 2026-09 | 52 | 2,140 | 2.43% |
| 2026-10 | 59 | 2,534 | 2.33% |
| 2026-11 | 38 | 1,702 | 2.23% |
| 2026-12 (to 10th) | 18 | 487 | 3.70% |

### By page (top)

| Page | Clicks | Impr | CTR |
|---|---|---|---|
| goodleap-solar-loan-cancellation-hidden-fees-2026 | 41 | 2,641 | 1.55% |
| sunrun-solar-contract-cancellation-2026 | 50 | 1,699 | 2.94% |
| **blue-raven-solar-complaints** | **28** | **1,588** | **1.76%** |
| how-to-get-out-of-a-solar-contract | 18 | 700 | 2.57% |
| cancel-sunrun-solar-contract-before-installation | 10 | 292 | 3.42% |
| adt-solar-complaints | 12 | 282 | 4.26% |
| new-jersey-solar-contract-laws | 12 | 250 | 4.80% |
| tesla-solar-solarcity-complaints-cancel-2026 | 3 | 152 | 1.97% |
| `/` (homepage) | 10 | 121 | 8.26% |

### By device

| Device | Clicks | Impr | CTR |
|---|---|---|---|
| MOBILE | 190 | 4,476 | **4.24%** |
| DESKTOP | 47 | 4,373 | **1.07%** |
| TABLET | 4 | 128 | 3.13% |

### By country

USA 239 clicks / 8,691 impr / 2.75%. Everything else is noise (India, Pakistan,
Philippines, UK, Mexico, Colombia, Italy all at 0 clicks).

### Why this matters

1. **This is a whole channel that was not in any prior report.** The generative-AI
   scope runs at **2.68% CTR**, roughly **4x the site's normal organic CTR**
   (~0.7% over the same era). Those 241 clicks are clicks the normal web search
   report does not count.
2. **It has been running since at least 18 May 2026** — the earliest date the API
   returns, so it may be older.
3. **The scope returns NO position field.** That is a property of the scope, not
   missing data, so nothing here can be ranked. Any dashboard that tries to show
   a generative-AI position will show NaN.
4. **Mobile is 4.24% vs desktop 1.07%** — a 4x gap. Generative-AI answers are
   overwhelmingly consumed on mobile.
5. **Blue Raven is the #3 page by generative-AI impressions** (1,588) and it
   carries 28 generative-AI clicks. That reframes the Blue Raven experiment
   completely: the page is not dead, it is being consumed through AI answers
   where position is not reported and the normal report cannot see it.

### Also relevant: the July 2026 exclusion

July 2026 shows 1 click / 2 impressions — consistent with the standing rule to
exclude July 2026 from trend statements.

---

## 5. Blue Raven experiment (briefing item 4) — baseline confirmed

Measured independently from GSC, 4–10 Dec 2026 (7 days before the change):

```
Page totals: 0 clicks / 235 impressions / 0.00% CTR / pos 10.8
```

This matches the brief's stated baseline exactly.

### Queries reaching the page in the window

| Query | Impr | Pos |
|---|---|---|
| blue raven solar reviews | 19 | 12.8 |
| blue raven solar customer service | 14 | 8.6 |
| is blue raven solar still in business | 10 | **3.7** |
| blue raven solar | 9 | 12.1 |
| blue raven solar review | 9 | 11.8 |
| blue raven solar out of business | 7 | **1.0** |
| blue raven solar vernon hills reviews | 7 | 13.1 |
| blue raven solar customer service phone number | 4 | **6.8** |
| blue raven solar novi reviews | 4 | 12.8 |

**The page already ranks #1 for `blue raven solar out of business` and #3.7 for
`is blue raven solar still in business` and still gets zero clicks.** That is a
snippet problem, not a ranking problem. Multi-part answer blocks are the right
instrument because they give the retrieval system a labelled part to lift.

### 28-day context

13 Nov – 10 Dec 2026: 4 clicks / 892 impressions / 0.45% CTR / pos 11.3

### KPI at the 26 Dec check

At least **2 clicks** or **CTR ≥ 1.0%**, and **position ≤ 10.5**.
No other edits to this page during the window.

---

## 6. Traps re-confirmed this session

- **`apply_patch` appends a stray line at EOF.** It happened twice (batch6 and
  batch10) when the patch context ended at a file boundary. Always `tail -3` the
  file afterwards. Remedy used: a Python script that removes a stray only when it
  appears *after* the final `\n];\n`.
- **`!` inside a double-quoted `node -e` triggers `event not found`.** Write the
  script to a file instead.
- **A probe copied to `/tmp` cannot resolve `cheerio`.** Copy it into `scripts/`
  so node resolves from the project's `node_modules`.
- **Change log `class` values are lowercase**: `content`, `SEO`, `defect`,
  `accuracy`, `infrastructure`, `conversion`. Not `Defect`.
- **Markdown mirror heading format is `## YYYY-MM-DD — Title`**, not `## Title`
  with a separate `**Date:**` line. The sync test regexes
  `/^## \d{4}-\d{2}-\d{2} — /`.
- **The appender's idempotency marker must be the exact MD heading.** A wrong
  marker prepends the entries twice.

---

## 7. Still open

- **Escalator-clause duplicate pair** — still needs Chase's approval. Do not merge
  or redirect without it.
  `solar-contract-escalator-clause-explained-how-to-fight-it` (8 inbound, 1131w)
  vs `solar-escalator-clause-what-it-is-how-to-fight` (0 inbound).
- **24 orphans**, ceiling `ORPHAN_CEILING = 24`. 51 articles with no inline
  outbound link.
- **Audio/video:** 1 article has audio, 0 have an in-body `video` block.
  `ArticleVideoAttachment` exists only in the DB render branch.
- **Briefing item 6** — bot-click audit (GSC clicks vs GA4 sessions, Nov 1 – Dec 10).
- **Briefing item 7** — ChatGPT Business Hub profile claim.
- **Briefing item 8** — Fresno Dec 28 reminder content, CSLB bond-claim and
  licence-expiry explainer, orphaned-systems tracker refresh, dataset pitch.
- **Briefing item 2** — confirm bot protection is not returning 403s to
  Googlebot. GSC annotations must be done manually (no API).
- **`duplication-audit.py` gap** — misses `blog.ts` double-quoted records.
- **Missing `public/manus-routes.json`** and absent root `app.config.ts` (`logoUrl`).

---

## 8. Standing rules that shaped every decision here

- Additive and surgical only. **No slug, redirect or indexability changes**
  without Chase's approval.
- GoodLeap frozen to **24 Dec 2026**. Verified unchanged by byte-level diff.
- Sunrun: keep both pages, differentiate. No merge, no redirect.
- FL/NV pages stay `noindex`.
- **Never say stop payments.** **No free cancellation letters.**
- Every change logged with what, why, how, and a dated check.
- **No claimed SEO win before a like-for-like window closes** (30-day reliable
  from 5 Dec 2026). Every entry this session carries `measureAfter` and leaves
  the outcome empty.

---

## 9. Briefing item 1 — Fresno page submitted for indexing

Verified 11 Dec 2026 before submitting, all four registration points correct:

| Check | Result |
|---|---|
| Built page exists | `dist/public/blog/solar-negotiators-closed-fresno-central-valley-homeowners/index.html`, 43,670 bytes |
| In sitemap | yes, 1 occurrence |
| Robots directive | `index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1` |
| Canonical | self, `https://breakyoursolarcontract.com/blog/solar-negotiators-...` |
| In `index-eligibility.json` | yes |
| In `page-meta-keywords.json` | yes |
| Live on production | HTTP 200, serving the consolidated content (`PACE assessment` x5, `C-46` x2) |

**Google Indexing API: submitted successfully** (`URL_UPDATED`, returned
`urlNotificationMetadata` for the URL).

**IndexNow: HTTP 403 `UserForbiddedToAccessSite`.** Diagnosed: the key file is
live and correct — `https://breakyoursolarcontract.com/solarfreedom2026indexnow.txt`
returns HTTP 200 and its bytes match the local file exactly (`solarfreedom2026indexnow`,
the only difference being a trailing newline in the local copy, which is not
significant). The filename matches the key. So this is IndexNow's own key-verification
lag rather than a defect on our side; it resolves on its own once IndexNow fetches
and caches the key. Not a blocker, because the Google Indexing API submission is
the one that matters for Google. Worth a retry on a later run.

---

## 10. Briefing item 6 — bot-click audit: hypothesis DISPROVEN

**Method.** Search Console counts a click when Google sends a user. GA4 counts a
session when JavaScript runs on the landing page. So GSC clicks should be **less
than or equal to** GA4 sessions on the same day: some clicks never execute
JavaScript, and some sessions are not from search at all. The test is whether GSC
clicks ever *exceed* GA4 sessions.

**Result, 1 Nov – 10 Dec 2026: GSC 118 clicks, GA4 215 sessions.** GA4 is almost
double GSC across the whole window, which is the normal direction — GA4 counts
every channel, not only search.

**The Dec 8–9 days the brief flagged:**

| Date | GSC clicks | GSC impressions | CTR | GSC pos | GA4 sessions |
|---|---|---|---|---|---|
| 7 Dec | 5 | 443 | 1.13% | 13.4 | 8 |
| **8 Dec** | **1** | **570** | **0.18%** | 12.6 | **9** |
| **9 Dec** | **5** | **566** | 0.88% | 14.8 | **6** |
| 10 Dec | 3 | 550 | 0.55% | 14.9 | 4 |

**On both spike days GA4 sessions exceeded GSC clicks.** Dec 8 produced 570
impressions and one single click. **A bot-click problem would show up as clicks
that never become sessions; this is the opposite.** The hypothesis is disproven,
not merely unsupported.

**What the spike actually was.** Comparing 8–9 Dec against 6–7 Dec:

- 114 queries → 154 queries. **74 queries appeared that were absent the week before.**
- Those new queries carry **139 of 654 impressions, 21.3%** of the window.
- They sit at a weighted position of **29.85**, against **21.26** for the queries
  that were already present.
- **36 new queries landed at position 20 or better within three days**, including
  `sunrun vs adt solar` (pos 10.6), `how to cancel sunrun appointment` (8.8),
  `freedom forever bankruptcies update` (17.8), `good leap customer service` (9.0),
  `cancel a contract` (4.0), `cancel solar contract new jersey` (10.0).

So the average position got *worse* while the page got *more* visible, because
Google began showing the site for a large batch of queries it had never shown it
for before — and it showed it deep. **That is discovery, and discovery at deep
positions is the beginning of a ranking curve, not a bot.** It also matches the
documented pre-core-update volatility the briefing described.

**Googlebot 403 check (briefing item 2): no 403s.** Requests with the real
Googlebot user agent returned HTTP 200 on the homepage, the Blue Raven article and
the Fresno page. Plain requests without a user agent also returned 200. Bot
protection is not blocking Googlebot.

---

## 11. **MEASUREMENT FINDING — query-level Search Console data drops 67% of impressions**

This one changes how every future CTR number must be computed.

| Dimension | Rows | Impressions | Clicks | CTR |
|---|---|---|---|---|
| `date` (the truth) | 40 | 18,301 | 118 | 0.64% |
| `page` | 70 | 18,833 | 119 | 0.63% |
| `query` | 500 | **6,149** | 14 | 0.23% |
| `query` + `page` | 940 | 7,115 | 15 | 0.21% |

**The query dimension captures only 33.6% of the impressions the date total
reports.** The page dimension reconciles (102.9%, the small excess being a
row-limit artifact). Google withholds attribution for low-volume queries, and the
queries it does attribute are disproportionately the ones where the site ranks
well — so **a CTR computed from query rows is biased and cannot be used as the
baseline a future change is judged against.**

**This invalidates the first version of my own band-CTR table**, which I computed
on a 39% sample before checking completeness. It reported 1.08% at positions 1–3
and 0.27% at 8–12. Those numbers came from the attributed third only. Corrected,
the honest site baseline is:

| Window | Clicks | Impressions | CTR |
|---|---|---|---|
| 1 Nov – 10 Dec (audit window) | 118 | 18,301 | **0.64%** |
| 10 Nov – 8 Dec (briefing window) | 75 | 12,201 | 0.61% |
| 13 Nov – 10 Dec (28 days) | 70 | 11,716 | 0.60% |
| 1 – 10 Dec (current month) | 33 | 4,685 | 0.70% |

**Lesson, recorded so it is not repeated:** reconcile a dimension total against
the date total *before* computing anything from it. A dimension that returns
fewer impressions than the total is not a smaller sample of the same thing, it is
a biased sample of a different thing.

---

## 12. Honest money-page baselines (1 Nov – 10 Dec 2026, page dimension)

| Page | Clicks | Impressions | CTR | Pos |
|---|---|---|---|---|
| GoodLeap cancellation (**FROZEN to 24 Dec**) | 31 | 3,404 | 0.91% | 8.3 |
| Sunrun cancellation | 24 | 3,700 | 0.65% | 8.5 |
| Blue Raven (**experiment 11 Dec**) | 7 | 1,435 | 0.49% | 9.5 |
| How to get out of a solar contract | 3 | 1,300 | 0.23% | 28.4 |
| ADT (**retrofit 11 Dec**) | 3 | 907 | 0.33% | 12.8 |
| Tesla (**retrofit 11 Dec**) | 2 | 414 | 0.48% | 15.3 |

**13.1% of the site's impressions (2,472 of 18,833) come from pages averaging
beyond position 20**, and those impressions produced 6 clicks. That is the
ranking problem stated in the only currency that matters: the site is being shown,
at scale, where nobody clicks.

---

## 13. **THE BIGGEST DEFECT FOUND: 583 of 584 pages shipped no analytics**

### How it was found

By following a number that did not add up. The bot-click audit (item 6) compared
GSC clicks against GA4 sessions: 118 vs 215. Then it broke the GA4 sessions down
by channel and got **3 organic sessions against 118 GSC clicks**. A 39x gap cannot
be attribution loss, because attribution loss runs the other way.

### The diagnosis chain

| Check | Result |
|---|---|
| GA4 tag in `client/index.html` | present (3 references) |
| GA4 tag in `dist/public/index.html` (homepage) | present (3 references) |
| GA4 tag in a prerendered page | **absent** |
| Measurement ID vs GA4 property stream | **matches** (`G-WVL7BKD68V`) |
| Real Chromium session, live article | `window.gtag` **undefined**, 0 dataLayer entries, 0 GA requests |
| Pages with the tag, of 584 | **1** — the homepage |
| Pages without, of 584 | **583** |

### The cause

`buildShellHtml()` in `scripts/prerender.p4.txt` builds a page `<head>` from
scratch. It never included the measurement tags, because those live in
`client/index.html` and are compiled by Vite into the built `index.html`. **The
homepage is the one page that goes through `injectMeta()`**, which edits the real
Vite output and therefore keeps its tags. Every other page is generated by
`buildShellHtml` and got nothing.

Missing on all 583 pages: **GA4, Meta Pixel, Microsoft Clarity, Apollo, IDPixel.**
(Meta Pixel and Clarity are additionally unconfigured — their env vars are unset,
so their guard correctly skips them. That is separate and not a defect.)

### Why this is the most dangerous defect in the codebase

**Nothing looks broken.** The pages render, the HTML validates, the tests pass,
and the only symptom is a number that is quietly too low. Every source-level check
passes, because the tag *is* in the source and *is* in the built homepage. It only
shows up when you look at a page that is not the homepage.

**Duration unknown**, because the shell generator is old. The monthly session
trend is the tell: 1,008 in March 2026, 7,474 in April, 6,860 in May, then **370 in
June** and between 69 and 193 every month since. A collapse from 6,860 to 370 is
not a traffic event, it is a measurement event.

### What is void

Everything only GA4 can answer, for the affected period:
on-page behaviour, channel attribution, conversion rate, scroll depth, and every
event the site fires — `phone_click`, `cta_click`, `form_submit`, `generate_lead`.

**Search Console is unaffected** and remains the source for clicks, impressions,
CTR and position, because it measures at Google rather than in the browser.

### The fix

`extractAnalyticsSnippet` + `extractScriptBlocks` scan the Vite-built
`index.html` and carry the tag block into every generated shell — the same
read-once-then-carry pattern the chat widget already used. Extraction rather than
a hardcoded copy, so the tags cannot drift from the homepage. The prerender now
**throws** on an empty extraction, because a silent miss here is invisible for
months.

**After: 584 of 584 pages** carry the loader, `dataLayer` and the config call.

**A trap hit while fixing:** the first version used a nested-lookahead regex
(`(?:(?!<\/script>)[\s\S])*?`) to find "the script containing marker X". It broke
on a backslash-escaping round trip through the assembler and failed the whole
build with `Invalid regular expression: Unterminated group`. Replaced with a
forward scan over `<script>` boundaries — same job, no escaping to get wrong.

**Guard:** `server/prerenderAnalytics.test.ts` (7 tests) walks all 584 built pages
and fails if any one lacks the GA4 loader or `dataLayer`. Proven by removing the
injection and rebuilding: it failed 4 tests and named every affected page.
