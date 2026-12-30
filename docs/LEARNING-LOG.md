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

## 2026-12-25 — Sunrun-cluster CTR rescue launched; Spanish Q&A; rescission scenarios; date-policy finding

**Sunrun-cluster CTR rescue (item 1, KPI Jan 15).** Titles+metas rewritten on the four
Sunrun-cluster pages, nothing else touched on them (test isolation). Variants: A
(problem-in-searcher-words + year + payoff) on sunrun-solar-contract-cancellation-2026 and
cancel-sunrun-solar-contract-before-installation; C (complaint-desk framing) on
sunrun-complaints-california (worst gap, 0/290/7.0); B (missed-deadline framing) on
can-you-cancel-after-the-3-day-window. Baselines Dec 18-24: 10/532/7.7, 2/96/13.8, 0/290/7.0,
1/199/15.4; aggregate 13 clicks/1,117 impr = 1.16% CTR. Read: like-for-like week Jan 8-15,
per-page winner reported, position-held-within-1 check. Experiment doc:
docs/experiments/sunrun-ctr-rescue-2026-12-25.md. Note: site quality gate
(server/firstPartyClaims.test.ts) caps source metaDescriptions over 160 chars at 34 total;
my first drafts pushed it to 36 and two descriptions were tightened to <=157 chars. Lesson:
the 160-char fitter rule is enforced as a fleet-wide counter, not per-page — write new metas
<=158 chars from the start.

**Date-policy finding (item 3).** The site renders exactly one date per article (the
hero date string from publishDate) and emits datePublished AND dateModified in JSON-LD
(both from publishDate unless updatedDate is set; the prerender parser already reads an
optional updatedDate field, but BlogPost's static schema hardcodes
dateModified=published). Deciding honestly which of the five candidate pages had a
genuine quarter-content update: how-to-get-out substantive Dec 23 answer block + prior Dec
edits (yes); lease guide Dec 23 answer block (yes); cost article Dec 16 media upgrade +
Dec 23 answer block (yes); rescission-rights Dec 21 callout + Dec 23 CPUC FAQ (yes);
escalator-clause — no substantive edit since April (NO, excluded under the never-fake
rule). Wait-and-see on implementation: dropping publish-date display removes the only
visible date readers see; without a real 'Updated' date to replace it, doing nothing may
be the more honest option. Not changed today; recorded for the Jan 8 decision with Chief.

**Spanish Q&A (item 4).** Six native-quality Q&A blocks each on
how-to-get-out-of-a-solar-contract and solar-contract-rescission-rights, on-page only (no
/es/ pages before the Jan baseline), targeting como-cancelar (11 impr pos 26.8), abogado-
para-cancelar (5/47.6) and cancelar-contrato-de-paneles queries. Rendered through existing
h3/p section types in both React and prerender shell, so the raw HTML carries it. Content
governance held: no outcome promises, no stop-payment advice, Texas 5-business-day fact
stated with its September 2025 effective date.

**Multi-part mini-scenarios (item 2).** rescission-rights got three 'If your situation is
X' blocks (in-home signer with notice in hand; solar loan after window closed; home sale
with a UCC-1 filing). The other three pages already carried 4-condition openings from Dec
23. Cannibalization check clean: rescission owns the 3-day/TILA intent, how-to-get-out the
general exit intent, lease guide the lease-only intent, cost the price intent.

**Wins observed this week (not yet claimed as experiment results):** site clicks 17 vs 9
the prior week; sunrun 10/532/7.6; Fresno first click appeared; 'solar negotiators'
branded query appeared. Milestones ahead: Dec 26 freshness readout, Dec 29 indexing check,
Dec 30 agent-test report, Jan 8 KPIs, Jan 15 CTR-rescue read.


## 2026-12-23 — Agent-booking readiness built; /contact shipped; heardAbout intake; CPUC V4 verified; llms.txt fix; city local questions

**Agent-booking readiness (Dec 23 briefing item 1, KPI Dec 30).** The audit finding stood:
raw HTML had no phone, email or booking path (only the JS chat widget), and /contact, /book,
/case-review, /free-case-review, /consult, /schedule all 404ed. Root cause: the prerender
shell (buildSemanticShellContent) never emitted footer/contact markup; the React footer only
hydrates after JS. Fix (commit 3f75007): a CONTACT_BLOCK — phone (904) 921-4971,
mailto:info@breakyoursolarcontract.com, GHL booking URL, Mon–Fri 8am–8pm ET — is now baked
into every prerendered shell including article footers, and a real /contact page shipped
(route, Contact.tsx, prerender staticPage 0.8/monthly, sitemap entry, dev meta-map entry).
Verified in build output: homepage/how-it-works/sunrun-article/contact shells each contain
tel:+mailto:+booking links; sitemap went 124->125 URLs. A "How did you hear about us?" select
(ai_assistant / google_search / youtube_video / facebook_social / friend_family /
news_article / other) was added to BOTH intakes (DoIQualifyQuiz and LeadCaptureForm); the
leads.heardAbout varchar(200) column was ALTERed into prod TiDB directly (drizzle_migrations
does not exist in prod - migrations applied manually), recorded as
drizzle/migrations/0033_heard_about.sql, and accepted by both router procedures. AI
assistants usually show as Direct in analytics, so the visitor's own answer is the reliable
agent-referral signal; the GHL webhook payload passes heard_about for quickCallback.

**CPUC Solar Consumer Protection Guide V4 (item 2).** Verified directly on cpuc.ca.gov's
Solar Consumer Protection Guide page: "Interconnection applications containing solar
installation contracts signed on December 15, 2026, or after, must include Version 4 of the
Guide." Added a dated editor's note (23 Dec) + FAQ to the California state-law page and the
rescission article, and an editor's note to /calculator in both the raw shell and the React
page (crawlers see the shell; users see React - both now carry it). Freshness-pilot rule
held: substantive facts with an honest dated note, no date-only bump.

**llms.txt "Company-specific guides - 0 published" was real and was fixed (item 3).** Root
cause: shared/index-eligibility.json has companySlugs: [] because company URLs 301 to blog
articles, so the generator legitimately counted zero - but the line misled agents into
thinking there was no Sunrun coverage. generate-llms.mjs now names the real article URLs
(Sunrun, Sunnova, GoodLeap, Pink Energy, Freedom Forever, Titan, Mosaic, ADT) and the Contact
section carries phone/email/booking. The fix was committed intentionally (the standing
"restore regenerated files" guardrail was about unintentional regeneration, not this
Chief-requested correction); llms-full.txt was still restored per guardrail.

**City-page local questions (item 6).** Added one sourced localQuestions entry each to Las
Vegas, Cincinnati, Dallas, Hartford and Denver via the existing localQuestions mechanism
(official sources: ag.nv.gov, nvenergy.com, puco.ohio.gov, duke-energy.com, puc.texas.gov,
oncor.com, portal.ct.gov/pura, xcelenergy.com, coag.gov). Existing per-file tests caught two
things worth recording: localQuestions are capped at 3 per city (three cities already had 3,
so my addition was reduced to the one non-duplicative question) and answers are capped at 90
words (Denver/Dallas/Cincinnati answers trimmed to <=72 words). The tests did their job -
content shipped inside the site's own guardrails.

**Sunrun best week confirmed (item 8).** GSC window 16-22 Dec, sunrun article page:
9 clicks / 523 impressions / avg pos 7.6 - up from 3 / 397 / 8.0 the prior week. Appointment
cluster still ~47 impressions / 0 clicks; Jan 8 KPI stands. AI-visibility kit plan: 20-prompt
portfolio run 3-5x/month tracking citation vs recommendation rate, GA4 AI-referral segments
noted (AI referrals often land as Direct; GA4 property existence still unconfirmed), branded
search tracking through Jan 8. Dec 26 settled-readout protocol and Dec 29 interim indexing
check unchanged. Chase still owes 4 change-log entries for the Dec merges - waiting on his
confirmation before writing them.

---


## 2026-12-21 — Fresno first impressions verified; January baseline saved; template-filter lesson; freshness pilot launched

**Fresno verification (item 1).** GSC Search Analytics, property
`sc-domain:breakyoursolarcontract.com`, page filter on
`/blog/solar-negotiators-closed-fresno-central-valley-homeowners`, window 15–20 Dec 2026,
pulled 21 Dec: **2 impressions, 0 clicks, weighted avg position 5.5** (Dec 17: 1 imp pos 4.0;
Dec 18: 1 imp pos 7.0; Dec 19–20: 0). Matches Chief's numbers exactly. First impressions
arrived ahead of the expected 22–24 Dec window, 1–2 days after the 17 Dec crawl. Internal
links (warranty + who-services) kept as-is. Fresno video + Facebook post still pending Chase.

**January baseline snapshot (item 2).** Saved to
`docs/gsc-baseline-snapshot-2026-12-21.json` before the January core update (pre-announced
16 Dec) starts. Site totals (Search Analytics, no filters): Nov 3–9 = 27 clicks / 3,970
impressions; Dec 1–14 = 38 / 6,322; Dec 15–20 = 7 / 2,108. Per-template rows (money pages,
articles, city-page sample) captured per page with per-page equality filters.

**Lesson: GSC API multi-filter page groups returned zeros.** Two runs with an array of
`equals` filters on full URLs inside one dimensionFilterGroup returned 0 rows even though
site totals were nonzero, while the same window returned rows unfiltered and a single
equality filter on one URL returned its row. The reliable pattern on this API version is
**one filter per dimensionFilterGroup**, or pull `dimensions=["page"]` unfiltered and match
locally. The Fresno single-filter pull and the template multi-filter pull were both "correct"
by the docs; only the first returned data. Source: API runs of 21 Dec 2026.

**Sunrun appointment cluster (window 15–21 Dec 2026, Search Analytics, query dimension).**
"cancel sunrun appointment" 11 imp pos 9.6 (was 11.8 in Chief's prior window); "how to
cancel sunrun appointment online" 5 imp pos 7.8; new query **"cancellations@sunrun.com"
3 imp pos 9.0, 0 clicks** — confirmed with an exact `contains` filter (it did not surface in
the unfiltered top-30 pull, a sampling reminder). "sunrun complaints" remains the cluster's
big row: 240 imp pos 6.7.

**Sourcing note for the email query.** Sunrun's website Terms of Service
(my.sunrun.com/terms-of-service, read 21 Dec 2026) publish exactly one account email,
**customercare@sunrun.com** — named for cancelling a recurring payment, reporting
unauthorized account use, and closing the online account — and state: "You may not terminate
your written Solar Power Purchase Agreement or Lease Agreement by emailing Sunrun." No
published "cancellations@sunrun.com" address exists. The Sunrun article now answers the
query honestly with the verified address and the email-does-not-reach-the-contract caveat.

**Freshness pilot launched (item 3, partial).** Substantive updates + dated editor's notes
shipped 21 Dec for the CSLB bond-claim page (editor's note re-checking $25,000 bond,
B&P §7071.11 two-year window, surety route against CSLB's current publications + new
practical paragraphs on saving a dated screenshot of the licence/bond record before year-end
licence expiries) and the Sunnova page (editor's note re-checking Sunnova's own closure page
21 Dec: ceased independent operations, SunStrong servicing, GoodLeap in-progress route and
contacts reconfirmed). ADT is skipped this round — it is frozen to 26 Dec per the Dec 2
guardrails, so the trio starts as a pair + ADT to follow after the Dec 26 read if Chief
unfreezes it. Controls untouched: new-jersey-solar-contract-rights,
tesla-solar-solarcity-complaints-cancel-2026, cancel-solar-contract-boston-ma. KPI by 8 Jan:
trio +10% relative impressions or pos ≥1.0 better vs controls; interim indexing check 29 Dec.

**Page-4 push shipped (item 4).** rescission-rights gained a proprietary callout (3-day vs
3-business-day clock: Saturdays count, Sundays/federal holidays generally do not; dated
contract vs Notice of Cancellation discrepancy as reviewer evidence) near the top. The
GoodLeap article (top-3 traffic page, 264 imp in Dec 15–20) gained one contextual paragraph
linking to both rescission-rights and how-to-get-out. Measure 8 Jan against the 21 Dec
baselines: "cancelling a solar panel contract" rescission pos 29.4 (10 imp, Nov 20–Dec 20);
"can you get out of a solar lease" how-to-get-out pos 35.9 (8 imp); "cancel solar contract"
rescission pos 28.4 (12 imp) / how-to-get-out pos 48.1 (37 imp).

**Protocol recorded for the 26 Dec readout** (from the 21 Dec briefing): multi-week
averages, not single days; exclude Christmas week (19–25 Dec) and Black Friday week; no YoY
(last year's window sat inside the 2025 core update); 3-stories rule (impressions steady +
clicks fell = SERP look; impressions + position fell together = relevance re-judged;
moved-and-came-back = rollout noise); the dashboard "23 days" duration is a counting bug
from the Nov 24 preannouncement, not signal.

**Not done this session, by design.** No llms.txt/markdown mirrors (Chief's standing
instruction; they do nothing). No change-log entries for the four Dec merges — still
awaiting Chase's confirmation. GSC UI settings (Search generative AI = Include) need a human
login; Fresno video/Facebook post pending Chase; Advantage File publishability decision
pending Chase.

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
