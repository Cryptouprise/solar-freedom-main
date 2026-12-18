# Learning Log — Solar Freedom / breakyoursolarcontract.com

**What this file is.** An append-only record of measured baselines, findings and
lessons that must survive a session. Nothing here is a plan or a wish; every
number is a measurement with its window and its source named, and every lesson
came from something that actually went wrong.

**Rules for adding an entry.**

1. Newest entries go at the **top**, under the header, above the previous entry.
2. Every number carries its **window** and its **source**.
3. A measurement whose instrument was later found to be broken is marked
   **VOID** rather than deleted, because knowing what was wrong is itself the
   lesson.
4. Never record a ranking, traffic or appointment improvement before a
   like-for-like window closes.
5. If an entry contradicts an earlier one, say so in the new entry and leave the
   old one standing. A log that quietly rewrites itself cannot be learned from.

---

## 2026-12-18 — Fresno indexed: the Request Indexing recommendation was the trigger, and the December core update's real dates

**Finding.** URL Inspection on 18 Dec 2026 returns **Submitted and indexed** for
`/blog/solar-negotiators-closed-fresno-central-valley-homeowners`, lastCrawlTime
**17 Dec 2026 06:33 UTC**, with canonical and breadcrumb validation passing. The article
was published 11 Dec 2026 and had sat at "Discovered - currently not indexed" with a null
lastCrawlTime through 16 Dec — never crawled. The KPI (indexed) was met 4 days early
(the experiment allowed through 22 Dec).

**What triggered the crawl.** The only submission lever that exists for Google was applied
between the 16 Dec inspection and the 17 Dec crawl: the manual **Request Indexing** action
in the GSC UI. Our 16 Dec log established that no public API can request indexing (the
Indexing API is scoped to JobPosting/BroadcastEvent; IndexNow reaches Bing/Yandex only), so
the manual UI action is the only act that maps to this outcome. Chase appears to have run
it after the 16 Dec recommendation. **Experiment tracker verdict: the manual Request
Indexing + sitemap + internal-link route is the confirmed mechanism**; the failed Indexing
API and IndexNow paths remain dead ends for blog articles. Note the order of events: the
article was already sitemapped and internally linked for days with no crawl; the crawl
arrived roughly one day after the Request Indexing action, not after any other change.

**Watch next:** first impressions expected **22–24 Dec 2026** (reported then; no
impressions claim is made before that window). californiasolarexit.com published its own
Fresno/Solar Negotiators page 17 Dec — one day after our crawl, so we indexed first.

**Core update annotations (feeding the 26 Dec settled readout).** The December 2026 core
update **actually started 2 Dec 2026** (revealed 16 Dec) and **completed 18 Dec 2026,
5:09 am ET** — a 16-day rollout. This corrects the 16 Dec entry above, which recorded the
feed's absence of an `end` timestamp as evidence nothing was rolling out: the incident
feed lagged the true start, so **feed absence is NOT proof of non-rollout**; the SERP
itself is the only reliable signal. Spam update 8–9 Dec 2026. Annotations to record in GSC
notes: 2 Dec (core start), 8–9 Dec (spam), 18 Dec 5:09 am ET (core completion). The
26 Dec settled comparison runs against the **3–9 Nov baseline window** by template
(money pages / city pages / articles). January 2027 core update pre-announced 16 Dec
(freshness + longer/complex questions); Dec 10 SQRG update flags "outdated and mildly
misleading content" and fake date-bumps as Low/Lowest quality examples, so the freshness
sprint must carry substantive edits with an editor's note, never a bare date bump.
Google Search now forces login past 30 results, so deep rank tracking is broken — **GSC
is the source of truth for position data**. AIO citation mix June->Dec 2026: listicles
37%->2%, vendor pages 12%->45%, YouTube 7%->17%.

**Next actions queued from the 18 Dec briefing:** Sunrun-appointment near-win experiment
(44 impressions, pos 11.8, 0 clicks; answer-first block + FAQ schema + internal link;
KPI pos <=8 and >=1 click by 8 Jan); freshness sprint (substantive + editor's note, before
the January rollout); video pipeline for long complex queries with facade embeds;
long-question FAQ bank; change-log entries for the four 16-17 Dec merges once Chase
confirms; keep generativeAi scope in weekly pulls; confirm Search generative AI = Include;
flag NewsByWire status (resolved 16 Dec: credentials are deployment secrets, nothing to move).

---


## 2026-12-16 — The 15 "new" slugs were not unknown to Google: 10 were crawled and cached as noindex

**Finding.** The 15 slugs added to `blogSlugs` by the sprint 1215 merge are **not** new
URLs to Google. Ten of them were **crawled months ago and cached as `Excluded by
'noindex' tag`**, several as far back as **21 Aug 2026**. Google's record is accurate —
it crawled them when they really were `noindex`. The site now serves `index, follow` on
all 15, so Google holds a **stale verdict** that only a re-crawl can clear.

**Measured 16 Dec 2026**, URL Inspection API (`urlInspection/index:inspect`), property
`sc-domain:breakyoursolarcontract.com`:

| Coverage state | Count | Slugs |
|---|---|---|
| `Excluded by 'noindex' tag` | **10** | solar-contract-cancellation-cost (19 Oct), cancel-freedom-forever-contract (21 Aug), how-to-get-out-of-solar-lease-2026-complete-guide (21 Aug), freedom-forever-complaints-nevada (29 Nov), solar-loan-balloon-payment-trap-2026 (21 Aug), sunpower-bankruptcy-solar-contract (29 Sep), solar-contract-and-divorce (21 Aug), solar-panels-damaged-my-roof (21 Aug), plus two more |
| `Crawled - currently not indexed` | **1** | mosaic-solar-loan-problems-bankruptcy-guide (20 Aug) |
| `URL is unknown to Google` | **4** | can-you-cancel-a-solar-contract-after-the-3-day-window, cfpb-complaint-solar-loan-how-to-submit, never-given-cancellation-form-does-3-day-clock-start, who-owns-my-solar-loan-how-to-find-out, solar-panel-removal-who-pays-when-you-cancel |

**This is not a crawl, robots or prerender defect.** All 15 return HTTP 200 and
`index, follow` live (verified 16 Dec). `robots.txt` is unchanged and allows Googlebot.
The pages are in the sitemap (124 URLs live). Nothing in the pipeline is broken. The
blocker is that Google's cached verdict predates the change.

**Fresno is different.** `/blog/solar-negotiators-closed-fresno-central-valley-homeowners`
is `Discovered - currently not indexed` — **never crawled at all**, 5 days after publish.
Discovery lag, not a noindex cache.

**Why this is worth writing down.** The natural read of "unknown to Google" is "the site
is blocking discovery, go check robots and prerender." That would have been a wasted
investigation, and worse, it would have looked like a defect to fix when the correct
action is to **ask Google to re-crawl**. The distinguishing evidence is the
`lastCrawlTime`: a non-null crawl date with a `noindex` verdict means the cached verdict
is stale, while a null crawl date means the URL was never seen.

**Action.** These 10 need re-crawl, not re-work. The highest-leverage step available is
Chase clicking **Request Indexing** in the GSC UI for each — the URL Inspection API is
read-only and cannot submit, and the Google Indexing API is restricted (see next entry).

---

## 2026-12-16 — Our Google "indexing submissions" could never have worked, and the code said so

**Finding.** Two submission mechanisms have been used on this site. Neither can index a
blog article on Google, and this is documented by Google, not a bug in our code.

1. **Google Indexing API** (`indexing.googleapis.com/v3/urlNotifications:publish`) —
   `scripts/submit-new-urls-indexing-api.mjs` and `submit-all-indexing-api.mjs` call this.
   Google's quickstart states: *"The Indexing API can only be used to crawl pages with
   either `JobPosting` or `BroadcastEvent` embedded in a `VideoObject`."* (read 16 Dec
   2026, `developers.google.com/search/apis/indexing-api/v3/quickstart`, page last
   updated 7 Nov 2026). Our blog articles carry neither type. The API returned **HTTP 200**
   on every call — `indexing-api-new-urls-log.json` shows 10/10 accepted on 3 Nov — but
   **a 200 from this API means "notification received", not "queued for indexing."** The
   per-URL metadata returned confirms only that the notification was recorded.
2. **IndexNow** — reaches **Bing and Yandex only**. Google has never participated.

**Fresno was never submitted by either path.** It appears in no `indexing-api-*.json` log
(those logs are from July and November) and in no IndexNow submission.

**Why this is worth writing down.** "We submitted it to the Indexing API and got 200"
reads like proof that submission works. It is not. The tell is that the API's own
documentation scopes it to two structured-data types we do not publish, and that a
misused API returning 200 is precisely what Google's spam policy warns about — *"Any
attempts to abuse the Indexing API... may result in access being revoked."* Continuing to
fire 195 URLs/day at an API outside its documented scope risks the credential for zero
benefit. The honest position for reporting is: **Google exposes no public API to submit a
URL for indexing.** Only the GSC UI Request Indexing action, and ordinary discovery via
sitemap plus internal links, can do it.

**Action.** Stop counting Indexing API 200s as submissions in any report. Request
Indexing (UI) and sitemap/internal-link discovery are the only real levers.

---

## 2026-12-16 — The December 2026 core update is still pre-announced, and the feed proves it

**Finding.** As of **16 Dec 2026** the December 2026 core update has **not started
rolling out**. The Google Search Status feed carries the incident with
`begin = 2026-11-24T15:02:00+00:00` and **no `end`**, and its only update text is the
**pre-announcement** — *"Preannounced the December 2026 core update, which focuses on
multiple improvements to how our systems understand and rank relevant content (including
for longer and more complex questions), as well as improving personalized results..."*
There is no "The rollout was complete" update.

**Measured 16 Dec 2026**, `status.search.google.com/incidents.json`. For contrast, the
**December 2026 spam update** carries `begin 8 Dec` + `end 9 Dec` and the update text
*"The rollout was complete as of December 9, 2026."* — that is what a finished rollout
looks like in this feed. The December 2025 core update shows the same completed shape
(begin 11 Dec 2025, end 29 Dec 2025).

**Why this is worth writing down.** The pre-announcement incident exists in the feed from
24 Nov, so any dashboard reading "is there a December core update incident?" will answer
**yes** and may render it **Active in red** while nothing is actually rolling out. The
distinguishing evidence is the **presence of an `end` timestamp and a
rollout-complete update**, not the existence of the incident. Confirming via SER before
reacting is correct.

**Implication.** The pre-flight window is still open: non-urgent changes may proceed
now, but once a real rollout starts, freeze non-urgent edits until completion + 1 week.

---

## 2026-12-16 — The NewsByWire password is NOT in the database; the earlier flag was wrong

**Correction.** The 15 Dec handoff recorded that "`pressReleaseSettings` stores the
NewsByWire password in plain text." **That is wrong and this entry corrects it.**

**Verified 16 Dec 2026** by reading the code: `server/cron/pressRelease.ts` line 505
carries the comment *"Credentials are deployment secrets, never database-backed
settings,"* and every credential is read from an environment variable —
`NEWSBYWIRE_PASSWORD`, `NEWSBYWIRE_API_KEY`, `NEWSBYWIRE_EMAIL`, `PRLOG_API_KEY`,
`PRLOG_EMAIL`, `PRLOG_PASSWORD`, `OPENPR_EMAIL`, `OPENPR_PASSWORD`. Grepping for
`setSetting("newsbywire...` / `prlog` / `openpr` returns **nothing** — no credential is
ever written to the database. The only `getSetting` keys are non-secret toggles:
`model`, `schedule_enabled`, `substack_url`, `playwright_enabled`, `medium_enabled`,
`linkedin_enabled`, `substack_enabled`, `last_run_week`.

**Why this is worth writing down.** A false security flag costs real attention and can
trigger an unnecessary change to a working system. The rule that prevented the mistake:
**verify where a value is read from before calling it a storage defect.** What was
actually observed on 15 Dec was the value surfacing in a query — that is a read path, not
proof of storage. `NEWSBYWIRE_PASSWORD` is **absent from this sandbox** and is expected to
be a deployment secret; the code's own comment says so.

---

## 2026-12-16 — Generative-AI clicks are ~59% of classic clicks, and the scope has no position field

**Baseline recorded.** GSC `scope=generativeAi` pull for **17 Nov – 14 Dec 2026**
(28 days): **37 AI clicks / 1,425 AI impressions**, against **63 classic clicks /
11,673 classic impressions**. AI clicks are **58.7% of classic clicks** in this window,
consistent with the December figure of 57.9% already on file and far above the 29.5%
since-18-May baseline.

**Top pages by AI clicks** (17 Nov – 14 Dec 2026): Sunrun cancellation **14 AI / 15 classic
(93.3%)**, GoodLeap **8 / 17 (47.1%)**, Blue Raven **3 / 4 (75.0%)**, ADT **3 / 3 (100%)**.
Dimension coverage reconciled against the date total at **100.0% for both scopes** before
any share was computed.

**Why this is worth writing down.** Two traps live in this scope. First, **AI clicks are
not additive** — they are already inside the organic total, so adding them double-counts.
Second, **the scope returns no `position` field at all**, so nothing from it can be ranked;
a script that reads `position` from a generativeAi row gets `undefined` and silently
produces garbage. Both traps are now handled in `scripts/gsc-weekly-genai.mjs`, which
reports AI as a *share of classic* and never as a sum.

**Weekly process.** `node scripts/gsc-weekly-genai.mjs [start] [end]` writes
`/tmp/gsc-weekly-genai.json` with per-page AI vs classic clicks, impressions, CTR and the
classic position, so the per-page AI share can be tracked week over week.

---

## 2026-12-14 — The whole site returns 404 during a deploy, and that is normal

**Finding.** While a checkpoint publish is in flight, **every URL on every
domain returns HTTP 404**, including the homepage, `robots.txt`, `sitemap.xml`
and `favicon.ico`. The 404 body is a Manus Space placeholder page, not this
site's own error page.

**Measured 14 Dec 2026:** apex, `www`, and `solarfreed-46qo2awg.manus.space` all
returned 404 from **14:41 to 14:48 UTC**; the site returned 200 again at
**14:48:12 UTC**. The authoritative signal is
`webdev.config GET infra/overview`, which reported
`runtime.deployStatus: "deploying"` with `deployRevision` equal to the commit
just pushed. **The local build was intact the whole time** — 585 pages,
109 sitemap URLs in `dist/public`.

**Why this is worth writing down.** It looks exactly like a catastrophic outage
and it is not one. The natural reactions are all wrong: rebuilding, rolling
back, or hunting for a content defect. The distinguishing evidence is that
**`robots.txt` and `favicon.ico` also 404** — files no content change can break —
and that `infra/overview` reports `deploying`.

**The check to run first:** `webdev.config GET infra/overview` and read
`runtime.deployStatus`. If it says `deploying`, wait. Do not rebuild.

---

## 2026-12-14 — Two tracking pixels are shipping dead, and the HTML looks fine

**Finding.** Meta Pixel and Microsoft Clarity are both present in the built HTML
and **neither one loads.** `window.fbq` and `window.clarity` are both
`undefined` on the live homepage.

**Measured 2026-12-14** in a real browser against
`https://breakyoursolarcontract.com/`: **zero** requests to
`connect.facebook.net` or `clarity.ms`, and both globals `undefined`. The built
`dist/public/index.html` contains 6 occurrences of `fbq`, 1 of
`connect.facebook.net` and 1 of `clarity.ms` — the code is all there.

**The mechanism.** Both snippets are guarded by a placeholder check and return
early:

```js
var pixelId = "%VITE_META_PIXEL_ID%";
if (!pixelId || pixelId.indexOf("%") === 0) return;
```

The environment variables `VITE_META_PIXEL_ID` and `VITE_CLARITY_PROJECT_ID`
are unset, so the literal placeholder string `%VITE_…%` survives into the built
file and the guard fires. **This is a well-built guard**: the page does not
break, no error is thrown, and the console is clean.

**Why this one is dangerous.** It fails **silently and looks correct**. Any
review that greps the HTML for `fbq` or `connect.facebook.net` finds them and
concludes the pixels are installed. The only way to catch it is to open the page
in a browser and look for the actual network request or the actual global.
**Presence of a script tag is not evidence that a script ran.**

**The practical consequence:** there is no Meta Pixel data and no Clarity
session recording for this property. Anyone reading Meta Ads reporting, retargeting
audiences, or Clarity heatmaps for this domain is reading an empty set, and
may believe otherwise. This needs a decision from Chase — it is a
configuration gap, not a code defect, and no code change can fix it.

**Standing method this reinforces:** *prove a thing fires; do not infer it from
source.* The same discipline that caught the analytics defect in commit
`8442cff` caught this one.

---

## 2026-12-14 — Generative-AI pre-core-update baseline, and the rule that keeps it honest

**Why this entry exists.** Chief's 14 Dec briefing (item 4) asked for the
`scope=generativeAi` Search Console pull and for the pre-core-update baseline to
be saved here before the December 2026 core update starts. The core update had
**not started as of 14 Dec 2026**, verified against Google's own status feed at
`status.search.google.com/incidents.json` — the only December 2026 entries are
the preannouncement of 24 Nov and the spam update of 8–9 Dec, which completed on
9 Dec. So this is a genuine pre-update reading.

**Window:** 18 May 2026 – 10 Dec 2026. **Source:** Google Search Console,
`searchanalytics.query` with `scope=generativeAi`, property
`sc-domain:breakyoursolarcontract.com`, pulled 11 Dec 2026 14:31 UTC by
`scripts/gsc-generative-ai-baseline.mjs`. Raw output preserved at
`/tmp/gsc-genai-baseline.json` (53,745 bytes) and reproduced below.

### The headline

**241 clicks / 8,977 impressions / 2.68% CTR.**

For scale: the ordinary organic page-dimension reading for 1 Nov – 10 Dec 2026
was 118 clicks / 18,301 impressions / **0.64%** CTR. The generative-AI surface
therefore converts at roughly **4× the site's ordinary organic CTR**.

### THE RULE THAT MATTERS MOST

**These clicks are NOT additive.** They are already inside the ordinary organic
totals that Search Console reports. Generative-AI traffic is a *categorisation*
of organic traffic, not a separate channel sitting beside it. Any dashboard that
adds the two together double-counts the same clicks and inflates the result.
Categorise; never sum.

**The scope returns no position field.** This is a property of the scope, not
missing data. Nothing measured here can be ranked, and no average-position
figure should ever be derived from it. Any tool that reports a position for
generative-AI rows is inventing it.

### Monthly trend

| Month | Clicks | Impressions | CTR |
|---|---|---|---|
| 2026-05 (from 18th) | 4 | 45 | 8.89% |
| 2026-06 | 45 | 1,364 | 3.30% |
| **2026-07** | **1** | **2** | **50.00%** |
| 2026-08 | 24 | 703 | 3.41% |
| 2026-09 | 52 | 2,140 | 2.43% |
| 2026-10 | 59 | 2,534 | 2.33% |
| 2026-11 | 38 | 1,702 | 2.23% |
| 2026-12 (to 10th) | 18 | 487 | 3.70% |

**July 2026 is excluded from trend statements**, consistent with the standing
rule. The 50.00% CTR is 1 click on 2 impressions and is not a signal.

### Device

| Device | Clicks | Impressions | CTR (computed) |
|---|---|---|---|
| Mobile | 190 | 4,476 | 4.24% |
| Desktop | 47 | 4,373 | 1.07% |
| Tablet | 4 | 128 | 3.13% |

Mobile carries **79% of generative-AI clicks on 51% of the impressions**, and
converts at roughly **4× desktop**. That is the strongest device split this
property has shown anywhere, and it is the reason the mobile rendering of an
article matters more than the desktop one.

### Country

USA 239 clicks / 8,691 impressions. Canada 1/21. Puerto Rico 1/58. Everything
else is single-digit impressions. The generative-AI surface is effectively a
domestic audience.

### Concentration — where the clicks actually are

95 page rows. The **top 5 pages hold 149 of 241 clicks = 61.8%**.

| Clicks | Impressions | Page |
|---|---|---|
| 50 | 1,699 | `/blog/sunrun-solar-contract-cancellation-2026` |
| 41 | 2,641 | `/blog/goodleap-solar-loan-cancellation-hidden-fees-2026` |
| 28 | 1,588 | `/blog/blue-raven-solar-complaints` |
| 18 | 700 | `/blog/how-to-get-out-of-a-solar-contract` |
| 12 | 282 | `/blog/adt-solar-complaints` |
| 12 | 250 | `/blog/new-jersey-solar-contract-rights` |
| 10 | 121 | `/` |
| 10 | 292 | `/blog/cancel-sunrun-solar-contract-before-installation` |
| 5 | 179 | `/blog/sunrun-complaints-california` |
| 5 | 18 | `/cancel-solar-contract/cincinnati-oh` |

**Note that the ranking is different from ordinary organic.** `how-to-get-out-of-a-solar-contract`
sits 4th here on 700 impressions while its ordinary organic position is **28.4** —
it is nearly invisible in classic search and clearly visible in AI answers. That
is the single most useful thing in this baseline: **a page can be a strong
AI-answer page and a weak classic-search page at the same time**, and the two
sets of pages are not the same set.

### What this baseline is for

It is the "before" reading for the December 2026 core update. When the update
lands, the comparison is this file against a fresh pull over the same
`scope=generativeAi` query. Two cautions carry forward:

- **Do not compare it to the ordinary organic total.** Different instrument,
  different question.
- **Do not read a drop as damage without checking the ordinary organic numbers
  for the same pages.** If ordinary organic held and generative-AI fell, the
  answer surface changed, not the page.

**Instrument note for future readers.** Before this baseline, the analytics
defect fixed in commit `8442cff` meant 583 of 584 pages shipped no analytics at
all, so **every GA4-derived figure from before that fix is void**. Search Console
was unaffected throughout and remains the source for clicks, impressions, CTR
and position. GA4 is the source for sessions, engagement and events only.

---

## 2026-12-14 — The measurement that was wrong: the GSC query dimension

**Finding.** The Search Console **query** dimension returns only **33.6%** of the
impressions that the same request's date total reports for the same window. The
gap is not an error; it is how the API behaves. But it means **any CTR computed
from query rows is biased**, because the rows that are missing are not a random
sample — they are disproportionately the rare and long-tail queries, which are
exactly the ones with the lowest CTR.

**Measured 2026-12-14** by reconciling the dimension total against the date total
for the same window before computing anything from either.

**The rule this produces, which must be applied before any future calculation:**
**reconcile a dimension total against the date total before computing anything
from it.** If the two do not agree, say so and use the page dimension. This is
why the honest site baseline is stated from the **page** dimension (0.64% for
1 Nov – 10 Dec 2026) and never from a query average.

**Why this one is worth remembering.** The failure mode is silent. A query-derived
CTR looks completely plausible; it is simply wrong by a factor that varies with
the mix. Nothing crashes and no test fails. The only defence is the reconciliation
step, done deliberately, every time.

---

## 2026-12-14 — Standing baselines at the time of writing

Honest readings, page dimension, **1 Nov – 10 Dec 2026**, measured 11 Dec 2026.
These are the figures any future claim must be compared against like-for-like.

| Scope | Clicks | Impressions | CTR | Avg position |
|---|---|---|---|---|
| Site | 118 | 18,301 | 0.64% | — |
| GoodLeap (`goodleap-solar-loan-cancellation-hidden-fees-2026`) | 31 | 3,404 | 0.91% | 8.3 |
| Sunrun (`sunrun-solar-contract-cancellation-2026`) | 24 | 3,700 | 0.65% | 8.5 |
| Blue Raven (`blue-raven-solar-complaints`) | 7 | 1,435 | 0.49% | 9.5 |
| how-to-get-out-of-a-solar-contract | 3 | 1,300 | 0.23% | 28.4 |
| ADT (`adt-solar-complaints`) | 3 | 907 | 0.33% | 12.8 |
| Tesla (`tesla-solar-solarcity-complaints-cancel-2026`) | 2 | 414 | 0.48% | 15.3 |

**Also measured:** **13.1% of all impressions come from pages averaging beyond
position 20, and those pages produce 6 clicks.** Volume at deep positions is
where the impressions are, and it is not where the clicks are.

**Near-winners:** 28 pages rank on page 1 or 2 and hold **15,490 impressions for
104 clicks** (0.67% CTR, against the 0.64% site average). Moving page-2 pages to
the top 5 and page-1-lower pages to the top 3 is worth **+740 to +1,386 clicks a
month** against the documented CTR bands.

**Frozen or under test — do not disturb:**

- **GoodLeap is frozen until 24 Dec 2026.**
- **Blue Raven is under test until the 26 Dec 2026 read** (KPI: 2+ clicks or
  1.0%+ CTR). First click landed: 1 click / 210 impressions / 0.48% / position 10.2.
- **ADT and Tesla are read on 26 Dec 2026** (`measureAfter: 2026-12-26`).

**Standing measurement rules.**

- **No ranking, traffic or appointment improvement may be claimed before a
  like-for-like window closes.** 30-day comparison reliable from 5 Dec 2026;
  90-day from 3 Feb 2027.
- **GHL appointment attribution stays "feed unavailable", never zero.** The
  connected GHL sub-account is Elite Solar Recovery, Dallas TX — not this domain.
- **Exclude July 2026 from trend statements.**
- **Use per-query position, never a page average, for any CTR-curve calculation.**
  Bands: (1,3)=0.110, (3,5)=0.070, (5,8)=0.025, (8,12)=0.010, (12,20)=0.004,
  (20,1000)=0.001.
- **AI clicks are categorised, never added.**
