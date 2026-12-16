# Session handoff — 16 Dec 2026 — weekly briefing

**Status:** COMPLETE and PUBLISHED. Checkpoint `f50ab26`. Tests 111 files / 1029 passed / 3 skipped.
tsc clean. Nothing implemented from the proposals — they are proposals only, as instructed.

---

## The headline finding

**Ten of the 15 slugs reopened by the sprint 1215 merge were already crawled by Google and
cached as `Excluded by 'noindex' tag`** — the earliest **20 Aug 2026**. Google's record is
accurate: it crawled them while they really were noindex. The site now serves
`index, follow` on all 15, so **Google holds a stale verdict that only a re-crawl clears.**

This was NOT a crawl, robots or prerender defect. All 15 return HTTP 200 + `index, follow`
live and all 15 are in the 124-URL live sitemap.

URL Inspection API, 16 Dec 2026, `sc-domain:breakyoursolarcontract.com`, all 15:

| Coverage state | Count |
|---|---|
| `Excluded by 'noindex' tag` | 10 |
| `Crawled - currently not indexed` | 1 |
| `URL is unknown to Google` | 4 |

Crawl dates on the noindex ten: 20 Aug, 21 Aug (×5), 29 Sep, 19 Oct, 29 Nov.

**Fresno is the one genuinely different case:** `Discovered - currently not indexed`, null
`lastCrawlTime` — never crawled at all, 5 days after publish. Pure discovery lag.

**The diagnostic that separates them:** `lastCrawlTime`. Non-null crawl date + noindex
verdict = stale cached verdict, needs re-crawl. Null crawl date = never seen, needs discovery.

## Indexing submissions could never have worked (Chief item 1a)

- **Google Indexing API** (`scripts/submit-new-urls-indexing-api.mjs`, `submit-all-indexing-api.mjs`)
  — Google's quickstart (read 16 Dec 2026, page last updated 7 Nov 2026) states it *"can only
  be used to crawl pages with either JobPosting or BroadcastEvent embedded in a VideoObject."*
  No blog article here carries either. **The API returned HTTP 200 on every call**
  (`indexing-api-new-urls-log.json`: 10/10 accepted 3 Nov) — but a 200 means *notification
  recorded*, not *queued for indexing*.
- **IndexNow** — reaches **Bing and Yandex only**. Google never participated.
- **Fresno was never submitted by either path** — absent from all `indexing-api-*.json` logs
  (those are July and November) and from all IndexNow submissions.
- **Google exposes no public API to submit a URL for indexing.** Only the GSC UI Request
  Indexing action, plus sitemap and internal-link discovery, can do it.

## December core update: still pre-announced, feed proves it (Chief item 2)

`status.search.google.com/incidents.json`, read 16 Dec 2026: the **December 2026 core update**
carries `begin 2026-11-24T15:02:00Z` and **no `end`**, and its only update text is the
**pre-announcement**. The **December 2026 spam update** by contrast carries `end 2026-12-09`
and *"The rollout was complete as of December 9, 2026."*

**The distinguishing evidence is the presence of an `end` timestamp and a rollout-complete
update, not the existence of the incident.** A dashboard keyed on "is there a December core
update incident?" answers yes and may show **Active in red** while nothing rolls out.

## Correction: the NewsByWire password flag was wrong (Chief item 6c)

The 15 Dec handoff claimed `pressReleaseSettings` stores the password in plain text.
**That is wrong.** `server/cron/pressRelease.ts` line 505 states *"Credentials are deployment
secrets, never database-backed settings,"* and every credential is an env var
(`NEWSBYWIRE_PASSWORD`, `NEWSBYWIRE_API_KEY`, `NEWSBYWIRE_EMAIL`, `PRLOG_*`, `OPENPR_*`).
Grepping for any `setSetting` writing a credential returns **none**. The only `getSetting`
keys are non-secret toggles: `model`, `schedule_enabled`, `substack_url`,
`playwright_enabled`, `medium_enabled`, `linkedin_enabled`, `substack_enabled`,
`last_run_week`. **Nothing to move to a secret.**

## Status answers (Chief item 6)

- **GA4 property: YES, it exists and it works.** Property **530239045** ("solar freedom"),
  measurement ID **G-WVL7BKD68V**, credential
  `analytics-reader@solar-freedom-analytics.iam.gserviceaccount.com`, project
  `solar-freedom-analytics`. Verified live 16 Dec: `runReport` 200, **102 sessions / 100
  users** in the trailing 7 days, **latest data date 10 Dec 2026**. The earlier bot audit
  is unblocked. Note the latest date is 10 Dec, so GA4 reporting has a lag of several days.
- **ChatGPT Business Hub / Elite Solar Recovery:** still open. No credential exists for it.
  Documented as item 7 in `docs/session-handoff-1214.md`.
- **NewsByWire password:** not a storage issue — see the correction above.

## Item 4 — GSC Settings → Search generative AI

**Cannot be read or set via API.** The evidence that it is effectively on: the
`scope=generativeAi` pull returns real rows (37 clicks / 1,425 impressions, 17 Nov – 14 Dec).
**Making it formal requires Chase to open GSC → Settings → Search generative AI → Include.**
Logged here as the audit trail.

## Item 3 — generative-AI scope now in the weekly pull (DONE)

`scripts/gsc-weekly-genai.mjs` — per-page AI vs classic, reconciles the page dimension
against the date total before computing any share, and reports AI as a **share of classic,
never a sum** (AI clicks are already inside organic). Baseline recorded 17 Nov – 14 Dec:
**37 AI clicks / 63 classic = 58.7%**, consistent with December's 57.9%.

Top pages by AI clicks: Sunrun **14/15 (93.3%)**, GoodLeap **8/17 (47.1%)**, Blue Raven
**3/4 (75.0%)**, ADT **3/3 (100%)**.

## Item 1(b) — DUE 18 DEC, NOT DONE

Re-inspect Fresno and log the result. Command:
`node scripts/gsc-inspect-urls.mjs "https://breakyoursolarcontract.com/blog/solar-negotiators-closed-fresno-central-valley-homeowners"`

## Item 2 — experiments verified live

- **ADT** `/blog/adt-solar-complaints` — 200, multi-part question H2s render
  ("Did ADT Solar shut down or file for bankruptcy, and does that void your contract?").
- **Tesla** `/blog/tesla-solar-solarcity-complaints-cancel-2026` — 200, retrofit H2s render
  ("Which agreement do you hold, and which company is actually party to it?").
- **Do not stack edits.** Blue Raven continues to its 26 Dec check, baseline 4–10 Dec.
- **Freeze rule:** when the core update actually starts, freeze non-urgent changes until
  completion + 1 week.

**Flagged for Chase:** the case-review CTA on both retrofitted pages is **inline body text
and a single text link** ("How the review process works"), not a prominent button. The
static shell has no CTA block. Given his repeated complaint about hidden CTAs, this is worth
a look — but it is a conversion change, not a defect, so nothing was altered.

## Item 5 — proposals written, nothing implemented

`docs/proposals-1216.md`:

1. **City de-templating, 10 pages.** The `localQuestions` mechanism **already exists** and
   is live on **8 city pages** (Phoenix, Denver, Houston, LA, Dallas, Cincinnati, San Diego
   via `priority-city-content.json`; Austin via `city-faq.json`), all rendering `FAQPage`.
   Proposal extends it to 4 Texas + 6 California pages. Do not build a second mechanism.
2. **E-E-A-T author layer.** `BlogPost.heroCredential` **already exists** and renders above
   the fold. Proposal: one named editorial identity + author/reviewer structured data on
   money pages. **Blocked on one decision from Chase** (the real name/role).
3. **Speed.** Measured 16 Dec, headless Chromium on the GoodLeap page:
   **FCP 1.45s desktop / 1.08s mobile** (inside target — content is pre-rendered, 15,765
   chars in `#root` before JS). **Load event 3.45s / 3.21s — misses the <2s target.** Cause:
   `/assets/index-*.js` **816 KB** + `/assets/index-*.css` **213 KB**, with **no preload
   hints**. Proposal: preload hints → code-split the blog bundle (bundler already warns:
   `blog-dEoJhFVS.js` 2.1 MB, `CityPage-RM8wVx7d.js` 1.2 MB) → check whether Mermaid must
   ship on article pages.

**Recommended sequence if all proceed: 3 → 1 → 2.**

## Carried forward

- GoodLeap frozen to **24 Dec**. Blue Raven / ADT / Tesla frozen to **26 Dec**.
- Do not claim ranking, traffic or appointment improvements before the like-for-like window
  closes. Every GA4 figure from before commit `8442cff` is **VOID**.
- `pressReleaseSettings` / press-release schedule: untouched, still enabled.
- Live: sitemap **124 URLs**, homepage and Texas page 200 throughout.
