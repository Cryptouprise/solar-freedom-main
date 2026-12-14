# Session handoff — 14 December 2026

Entry point for the next session. Read `docs/session-handoff-1211.md` and
`docs/session-findings-1211.md` for the prior context this builds on.

Project root `/home/ubuntu/solar-freedom`. Cloud sandbox,
Environment ID `sandbox:root:7dPWUdaCybbyLLRQW76ndK`. Shell sessions:
`migration`, `recon`, `build`, `build-1`.

---

## Why this session exists

The 11 Dec session died at ~15:05 UTC with `flex_credential_unavailable`
(internal error 10091) and stalled until 14 Dec. Chase had to re-select the
credential to resume. The task resumed 14 Dec ~14:13 UTC.

**Chief's 14 Dec briefing (relayed by the research task, treated as the owner's
instruction) — 7 items:**

1. Deploy the finished CSLB bond explainer; verify it appears in the sitemap.
2. Fresno page: Google has NOT crawled it. URL Inspection returns **"URL is
   unknown to Google"** — robots, canonical, meta, sitemap and internal links
   are all fine; pure discovery lag. **Chase will Request Indexing in GSC.**
   This task adds 1–2 more internal links (blog hub / a CA city page) and wires
   the Fresno companion video + Facebook post with the page link in the
   description and pinned comment.
3. Multi-part checklist retrofit on ADT and Tesla: answer-first opening; each
   compound question answered in explicit parts; **Service + City + Price +
   Proof**; case-review CTA above the fold; no URL changes.
4. GSC AI script: add `scope=generativeAi` pull (clicks/impressions/CTR by
   page+date; history to 18 May 2026). **AI clicks are NOT additive** — they are
   already inside organic totals. Categorise, never double-count. Save the
   pre-core-update baseline in the learning log.
5. Blue Raven experiment: first click landed (1 click / 210 impr / 0.48% /
   pos 10.2). Keep the page untouched until the 26 Dec check (KPI: 2+ clicks or
   1.0%+ CTR).
6. Bot-click audit: check whether a GA4 property exists for
   breakyoursolarcontract.com; if not, flag to Chase — the GSC-vs-GA4
   comparison is blocked without one.
7. ChatGPT Business Hub claim for Elite Solar Recovery (still open).

**Guardrails unchanged:** additive/surgical only; no slug/redirect/indexability
changes without Chase; GoodLeap frozen to 24 Dec; no mid-core-update rewrites.
**The December 2026 core update is STILL NOT STARTED as of 14 Dec** — pre-flight
window open, practitioner read ~16–17 Dec. Honest dates only; no mass publishing.

---

## Commits landed 14 Dec 2026

| Commit | What |
|---|---|
| `e50c84a` | **Deploy the CSLB bond-claim explainer** |
| `06182ed` | **The ADT page credited Tesla's sources, and a comment silently dropped the field** |
| `969abcc` | **ADT City + Price section** (briefing item 3, ADT half) |
| `d06564a` | **Tesla City + Price section** (briefing item 3, Tesla half) |
| `e3c7822` | **The learning log**, with the generative-AI pre-core-update baseline |
| `5b1bbdc` | **Learning log: the Meta Pixel and Clarity finding** |

All pushed to `origin` and the GitHub mirror. All checkpoints auto-published.

**Change log is now 94 entries. 106 test files, 979 passing + 3 skipped. `tsc` clean.**

---

## 1. The CSLB bond-claim explainer — SHIPPED AND LIVE

**Page: `/blog/cslb-bond-claim-solar-contractor-california`**
**Live at HTTP 200, confirmed 14 Dec 14:22 UTC, GA4 loader present.**

The article was written on 11 Dec but the task died mid-registration. The file
`client/src/data/blog-articles-batch22.ts` existed and **nothing referenced it**:
not `blog.ts`, not the prerender `blogFiles` list, not `index-eligibility.json`,
not `page-meta-keywords.json`. All four are now wired. **An unregistered file is
invisible, and a file registered everywhere except `index-eligibility.json`
ships `noindex`.**

Built-output verification: `index, follow`; self-canonical; GA4 loader; 5 meta
keywords; in the sitemap; FAQPage schema; zero literal markdown; 27 pages link
to it. Build went 584 → **585 pages**, blog posts 197 → **198**, sitemap
108 → **109 URLs**.

### The facts, and their sources (all CSLB, checked 11 Dec 2026)

| Fact | Source |
|---|---|
| Standard licence bond is **$25,000** for bonds initiated or renewed on or after 1 Jan 2023 | CSLB Fast Facts: A Guide to Contractor License Bonds (Rev. 8/2025) |
| Claims are filed with the **surety company**; **CSLB does not process claims against surety companies** | CSLB Complaint Process Against Licensed Contractors |
| **Two-year window from the original licence expiration date**, not from the date of the problem — Business and Professions Code **Section 7071.11** | CSLB Fast Facts |
| Bond cancelled **30 days** after CSLB receives notice; licence suspended if no reinstatement/replacement in that period | CSLB Complaint Process |
| CSLB may point to small claims below **$12,500** estimated injury; small claims ceiling **$10,000** | CSLB Complaint Process |
| Arbitration: mandatory ≤ **$25,000**, voluntary **$25,000–$50,000** | CSLB Complaint Process |
| Active licences expire every **2 years**, inactive every **4** | CSLB General Renewal Information |
| Cashier's check route requires a **lawsuit against the licensee AND the CSLB Registrar of Contractors**, then serve CSLB | CSLB Fast Facts |

**The hook:** the deadline runs from the **licence expiry date**, not the
problem date. For Solar Negotiators (licence 1021919, expires **31 Dec 2026**)
that puts a pre-closure claim near **31 Dec 2028**.

**Governance held:** no outcome claims, no "you can cancel", no "stop paying",
no free-letter promise. The two-year window is stated as a statute with its
source, never as advice about anyone's case.

---

## 2. Two defects found and fixed — the ADT page and a silent parser drop

### Defect A: the ADT page credited **Tesla's** sources

The ADT article's `heroCredential` read *"Source-checked against ADT's own
announcements, the Better Business Bureau profiles for ADT Solar and Sunpro
Solar, **and Tesla's published billing, transfer, warranty and contact
pages**"*. It was written by adapting the Tesla article's credential during the
11 Dec retrofit and the source list travelled with the copy. **The page made a
specific false trust claim about which documentation had been checked.**

A scan of **all 198 built blog pages** for a credential naming a company the
page is not about returned **exactly one page: `adt-solar-complaints`**. The
Tesla article's own credential was correct.

### Defect B: a comment silently dropped the field

`readStringAfterColon` in `scripts/prerender.p1.txt` skipped **whitespace but
not comments**. Adding an explanatory `//` comment above the corrected
credential made the field return null, so **the credential vanished from the
built page entirely**. The source still declared the field, the typecheck
passed, and the build printed success. **A silent field drop is worse than a
parse failure** — a crash names the problem; a missing field looks exactly like
a field that was never set. The parser was fixed rather than the comment
removed, because **any** field read through that path could disappear the same
way, including ones nobody is watching.

### Guard: `server/articleCredential.test.ts` (4 tests)

Reads the **built output**, not the source. Fails on either failure. Proven
three ways:

1. Injecting the Tesla clause back → **fails and names `adt-solar-complaints`**.
2. Removing the comment skipping → **fails**.
3. Stripping the credential from a built page → **fails and names the page**.

It also asserts the comment handling survives in **both** the part file and
`scripts/prerender.assembled.mjs`, because a stale assembled copy would undo the
fix quietly.

**Change log entry 92. 106 test files, 979 tests passing.**

---

## 3. ADT and Tesla City + Price — DONE

**Briefing item 3.** Both pages needed the same thing and got it, in two commits.

### ADT (`adt-solar-complaints`, commit `969abcc`)

The gap analysis found Service (16 mentions) and Proof (17 BBB, 2 lawsuit) well
covered, and **City/Geo and Price absent**: the article named Florida **once**,
had **no city names**, and carried **no dollar figure anywhere** while saying
"pay" 10 times and "owe" 3 times.

New section: *"Where the ADT Solar files are concentrated, and what each route
actually costs"* — a four-item list covering the state-first framing, the
$25,000 California licence bond as a **ceiling on one route rather than a
valuation of a case**, the small-claims ceiling, and the point that **a loan
payoff is not a dispute resolution**. Plus a paragraph on why no generic cost
number exists.

**The only figure stated is the $25,000 California bond**, because it is a
published statutory amount with a source. No cost estimate is invented for
anyone's file.

### Tesla (`tesla-solar-solarcity-complaints-cancel-2026`, commit `d06564a`)

Same gap analysis: Service (38) and Proof (8) covered; **City/Geo zero state
names, Price zero dollar figures**.

The geographic answer for this page is genuinely different and worth having:
**the UCC-1 fixture filing is indexed at the county recorder where the home
sits**, not with Tesla and not with a state agency. A reader who does not know
that calls Tesla to ask about a document Tesla does not hold.

New section: *"Where does your recorded document actually live, and what does
each route cost?"* — five items covering the county recorder, the termination
statement (filed by the secured party, not the homeowner), the fact that support
is free, the payoff being a written figure rather than a negotiation, and what
is priced by whoever you engage. Links to `/solar-contract-laws` and the CSLB
bond explainer.

**No dollar figure is stated on this page** — unlike the California bond, none
of these routes has a published statutory amount, so cost is described by route
instead.

### The anchor collision, and the fix that generalises

The first ADT attempt failed: the anchor
`{ type: "h2", content: "Bottom line" }` appears **twice** in
`blog-articles-batch6.ts` (two different articles). The insert script now
**locates the article by slug, cuts the slice to the next article boundary, and
asserts the anchor occurs exactly once within that slice** before replacing
anything. A wrong-article edit now fails the run instead of landing. Both
inserts used the same shape.

### Answer-first and above-the-fold CTA — checked, not assumed

- **Answer-first opening:** both pages already open this way. ADT opens
  *"Did ADT Solar shut down or file for bankruptcy, and does that void your
  contract?"* → *"Two questions, two answers."* Tesla opens *"Which agreement do
  you hold, and which company is actually party to it?"* → *"Two questions, two
  answers, and both come off the paperwork rather than off the brand."*
- **Above-the-fold CTA:** verified in a **real browser** on the live site, not
  inferred. Both pages carry **4 `#case-review` links with one above the fold at
  y=20px**, and the `#case-review` target section exists.

### The static shell has no CTA — deliberate finding, not a defect

The **static shell** (the prerendered HTML that non-JS crawlers read) has **no
CTA at all** on article pages. It ends on a "Next Steps" link list.

**A shell CTA was evaluated and rejected, and the reason is now measured:**
`<div id="root">` is **fully replaced by React on hydration**. Proven 14 Dec by
testing a shell-only element (`<h2>Editorial method</h2>`) after hydration: it
is **gone**, while the React-rendered "Editorial method" text and the
`[data-article-credential]` node are both present. **So a CTA added to the shell
would be visible only to crawlers and never to a human** — it would not move a
single conversion, and building it would risk the 585-page prerender for no
return.

The shell CTA is a genuine AI/GEO optimisation (a crawler-visible conversion
path), but it is **not** what Chief's "CTA above the fold" item asks for. That
item is **already met** in the hydrated page. Recorded here so nobody rebuilds
it by accident.

## 3b. The insert that failed on 11 Dec, and why it is worth reading

The ADT insert was attempted on 11 Dec and **failed without writing anything**,
because the anchor string appeared twice in the same file. The backup taken
before the attempt (`/tmp/b6.ins.bak`) and the untouched file were both correct,
so nothing was lost.

**The lesson generalises past this one edit.** In a repo where one `.ts` file
holds several whole articles, **any literal string is a candidate to appear in
more than one of them**. A file-wide replace does not fail loudly; it edits
whichever match it finds. The guard that prevents this — locate the article by
slug, cut to the next article boundary, assert the anchor occurs exactly once in
that slice — is now the standard shape for every article-body edit, and it is
what both of today's inserts used.

## Other findings this session

### GA4 property exists — briefing item 6 is ANSWERED

`node scripts/probe-ga4-props.mjs` returns account **Sun Nerds**, property
**solar freedom (530239045)**. `probe-ga4-streams.mjs` returns a
`WEB_DATA_STREAM` named **Solar Freedom**, `measurementId=G-WVL7BKD68V`,
`url=https://www.breakyoursolarcontract.com`. **The property exists, so the
GSC-vs-GA4 comparison is NOT blocked.** The comparison was already run on 11 Dec
(see below).

### GA4 generative-AI metrics report — the GA4 half of item 5

A metadata scan of the property found **no generative-AI dimension or metric**.
This is itself the finding: GA4 has no such report for this property, so the
generative-AI picture can only come from GSC's `scope=generativeAi`. **The GA4
service account is `analytics.readonly`**, so it cannot add a platform property
or link YouTube via the Admin API — that needs a broader scope or Chase.

### Bot-click audit (item 6, already done 11 Dec)

**Hypothesis DISPROVEN.** GSC 118 clicks vs GA4 215 sessions for 1 Nov–10 Dec.
On both flagged days **GA4 sessions exceeded GSC clicks** (Dec 8: 1 click / 570
impr / 9 sessions; Dec 9: 5 clicks / 566 impr / 6 sessions). A bot makes clicks
exceed sessions; this is the opposite. The spike was **74 new queries entering
at deep positions** (weighted 29.85 vs 21.26), carrying 21.3% of the window.
**36 new queries landed at position 20 or better within three days**, including
`sunrun vs adt solar` (10.6), `how to cancel sunrun appointment` (8.8),
`freedom forever bankruptcies update` (17.8), `good leap customer service` (9.0),
`cancel a contract` (4.0). That is discovery at the start of a ranking curve.

### Fresno internal links — already complete, nothing to add

**399 pages link to the Fresno article.** **56 of 56 California city pages**
link to it, including `fresno-ca`. The blog hub links to it. **There is no
internal-link gap left to close**; Chief's item 2 asks for 1–2 more, but the
work is already done and should be reported as such rather than padded.

### IndexNow — a real defect found and fixed 11 Dec

**Every IndexNow submission this project had ever made used an invalid key.**
IndexNow only verifies **hex** keys; the script tried two non-hex keys **first**
and only fell through on failure, so it never reached the valid hex key already
sitting in `client/public/`. Measured 11 Dec 2026, same URL and host:
`bysolarcontract2026` (19 chars, non-hex) → **403**;
`solarfreedom2026indexnow` (24 chars, non-hex) → **403**;
`5a51ae4fc501a309d6303c76d64eeb28` (32 chars, hex) → **200**.
After the fix, **all 108 sitemap URLs were accepted by IndexNow and by Bing**.
Guard: `server/indexNowKeyFormat.test.ts` (6 tests), proven by putting the
pre-fix key back in first position.

### Analytics fix confirmed LIVE

Commit `8442cff` (583 of 584 pages shipped no analytics) was confirmed live on
11 Dec: asset hash `index-DGLOW-GT.js`, and a Playwright session reports
`window.gtag` as a function, 5 dataLayer entries including an explicit
`page_view`, and a collect hit carrying `tid=G-WVL7BKD68V`. **Every GA4-derived
figure from before that fix is void.** Search Console is unaffected and remains
the source for clicks, impressions, CTR and position.

---

## Still open

- **Item 3:** finish the ADT City+Price section (anchor collision above), then
  the same checklist on the Tesla page.
- **Item 4:** the GSC `scope=generativeAi` pull already exists
  (`scripts/gsc-generative-ai-baseline.mjs`, baseline 18 May–10 Dec 2026:
  **241 clicks / 8,977 impressions / 2.68% CTR**, roughly 4× the site's ordinary
  organic CTR; **the scope returns NO position field**, so nothing from it can be
  ranked). What remains is saving it to the learning log with the explicit
  **not-additive / never-double-count** note.
- **Item 7:** ChatGPT Business Hub claim for Elite Solar Recovery — still open.
  Needs Chase; no credential exists for it.
- **Item 2 remainder:** the Fresno companion video + Facebook post belong to the
  other task. The URL for them is
  `https://breakyoursolarcontract.com/blog/solar-negotiators-closed-fresno-central-valley-homeowners`.
- **Item 8 remainder:** Fresno Dec 28 creditors-meeting reminder content;
  refresh the orphaned-systems tracker with Solar Negotiators plus the
  "100+ failures since 2023" and "~35,000 Oregon installs" stats; dataset pitch.
- **Waiting on Chase:** the escalator-clause duplicate pair (do not merge or
  redirect without approval); the standing near-winners question — **now
  answered** in
  `/home/ubuntu/solar-freedom-deliverables/seo-2026-12-11/near-winners-deliverable.md`.

## Near-winners deliverable (11 Dec, still current)

**28 pages rank on page 1 or 2 holding 15,490 impressions for 104 clicks**
(0.67% CTR, against a 0.64% site average). Moving page-2 pages to the top 5 and
page-1-lower pages to the top 3 is worth **+740 to +1,386 clicks a month**,
measured against the documented CTR bands. Per-page prescriptions for the top
14, and three pages named as leave-alone (GoodLeap frozen to 24 Dec, Blue Raven
read on 26 Dec, ADT and Tesla read on 26 Dec).

**Measurement rule that must be carried forward:** the GSC **query** dimension
returns only **33.6%** of the impressions the date total reports, so any CTR
computed from query rows is biased. Reconcile a dimension total against the date
total **before** computing anything from it. Honest page-dimension baselines:
0.64% for 1 Nov–10 Dec; 0.60% for 28 days to 10 Dec.

## Traps re-confirmed (each cost real time)

1. **`readStringAfterColon` now skips comments** — do not remove that handling.
2. **The changelog appender's idempotency marker must be the exact entry title.**
3. **The changelog `evidence` field must contain a number AND a date** in one of
   these forms: `YYYY-MM-DD`, `on 14 Dec 2026`, or `14 Dec 2026`.
4. **The assembler regenerates `prerender.assembled.mjs` only when a part file is
   newer than it** — `touch` the part after editing.
5. **Anchor strings can appear in more than one article in the same file.** Scope
   an edit to the target article's own slice before replacing.
6. **`apply_patch` needs the file read first**; and `edit` rejects an ambiguous
   hunk where the locator line is also being replaced.
7. **`!` inside a double-quoted `bash -c` triggers `event not found`** — write to
   a file and `bash` it.
8. **A probe copied to `/tmp` cannot resolve project modules** — copy it into
   `scripts/`.
