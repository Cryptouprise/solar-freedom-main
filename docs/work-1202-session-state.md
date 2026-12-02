# Working state — 2 Dec 2026 work order (Chase-approved)

Save this because context is compacting. Read this before continuing.

## The work order (2 Dec 2026, from Chase via research task fXdJxKBJW45xciXwmuo45y)

Owner approved: "as many positive things today without creating any weird domino effects."
Interpretation: additive and surgical only — no slug changes, no redirects, no indexability
changes without flagging. Priorities:
1. CTR refresh on money pages (approved, incl. Sunrun review-intent title; verify claims first)
2. Cross-linking (article-to-article, articles→/free-cancellation-letter, /how-it-works,
   /calculator, /compare) + site-side video integration
3. Heavy targeting: Titan, Lumio, Pink Energy, SunPower, Freedom Forever, GoodLeap,
   Sunlight, Mosaic, emotional-intent pages
4. /free-cancellation-letter experiment (Play 1 from 30 Nov briefing)

## Owner directives received mid-session (2 Dec, second relay)

1. LETTER PAGE: "we don't give out free cancellation letters." Reframe /free-cancellation-letter.
   Keep URL/slug. Suggested: "Solar Contract Cancellation Letter — templates and options".
   Templates stay free/educational; done-for-you letters are attorney-prepared in paid service.
   Keep/strengthen free case-review CTA. Report before/after copy. → DONE (see below)
2. VIDEOS NOW ALL PUBLIC — 21 flipped from unlisted/private; 29 live videos. Proceed with full set.
3. SOCIAL LINKS — sitewide footer links to Facebook https://www.facebook.com/135182103005083
   and YouTube https://www.youtube.com/@breakyoursolarcontract. Additive only. → DONE
4. PROCESS — every new article gets a companion YouTube video + cross-links. Reply with article
   URL when publishing. Standing rule: deliverables/content-crosspost-playbook.md

## Fresh GSC measurements (pulled 2 Dec 2026, data through 1 Dec, 28 days = 4 Nov–1 Dec)

28-day totals: 69 clicks / 10,528 impressions / 0.7% CTR / avg pos 12.9
Property: https://breakyoursolarcontract.com/ (also sc-domain: and www. variants exist)

### Per-query CTR shortfall test — scripts/ctr-shortfall-by-query.py

Method: each (query,page) row uses its OWN position band × its own impressions, summed.
NOT the page average — CTR is non-linear in position. One-tailed Poisson shortfall.
CTR bands (site's own 90-day curve, same as scripts/ctr-significance.py):
(1,3)=0.110, (3,5)=0.070, (5,8)=0.025, (8,12)=0.010, (12,20)=0.004, (20,1000)=0.001

Results (28-day window, min 100 impressions):
| page | clicks | impr | expClk | shortfall | p | verdict |
|---|---|---|---|---|---|---|
| /blog/sunrun-solar-contract-cancellation-2026 | 2 | 600 | 13.2 | 11.2 | 0.000 | REAL |
| /blog/blue-raven-solar-complaints | 2 | 409 | 12.4 | 10.4 | 0.000 | REAL |
| /blog/goodleap-solar-loan-cancellation-hidden-fees-2026 | 3 | 452 | 9.9 | 6.9 | 0.011 | REAL |
| /blog | 0 | 928 | 2.8 | 2.8 | 0.061 | weak |
| /blog/adt-solar-complaints | 0 | 322 | 1.9 | 1.9 | 0.144 | weak |

NOTE: the work order named the blog hub (997/0), adt-solar (512/0) and
how-to-get-out-of-a-solar-contract (925/2 @ p27.3). The significance test shows the hub and
ADT are weak, not significant, and how-to-get-out is noise (p 0.53). The REAL defects are
Sunrun, Blue Raven and GoodLeap. Blue Raven was NOT in the work order's list — found by
running the test on all pages rather than the named ones.

### The queries carrying each shortfall (scripts/ctr-shortfall-locate.py)

SUNRUN: "how to get out of sunrun contract" 85 impr @10.4; "how to cancel sunrun contract"
62 @11.6; "how to cancel sunrun contract before installation" 58 @10.4; "sunrun cancellation"
43 @10.1. Page sits 10-12 for the phrasing people type; title led with "Appointment, Email & Fees".
Cannibalization checked: no other URL competes for this cluster.

BLUE RAVEN: "blue raven solar" 107 impr @5.3 ZERO clicks; "is blue raven solar still in
business" 57 @3.4; "blue raven solar out of business" 22 @2.3. Ranks 2-5 for brand name, earns 0.

GOODLEAP: "goodleap cancel loan reviews" 74 @8.5; "how do i get out of my goodleap contract"
31 @6.9; "goodleap solar loan cancellation" 24 @7.0.

ADT: "adt solar reviews" 106 @15.7; "adt solar customer service" 43 @11.1; "is sunpro solar
legit" 29 @12.0.

## Changes made this session (all committed to working tree, not yet committed to git)

### 1. scripts/fix-1202-broken-cta-anchors.py → RAN
13 CTAs pointed at anchors that do not exist. Homepage defines only: faq, form, how-it-works.
- 11× href="/#contact" → href="/#form"
- 2× href="/#qualify" → href="/#form"
- 1× "Get a Free Attorney Case Review" → "Get a Free Case Review" (site says it is not a law firm)
Files: HowItWorks, LeadMagnet, SolarContractHelp, SolarExitOptions, StateLawPage, StateLawsIndex.
No hashchange handler and no getElementById fallback existed for either dead anchor.
/free-cancellation-letter is the best-converting page (6.5% CTR @ pos 4.5) and carried 2 of them.

### 2. scripts/fix-1202-letter-page-framing.py → RAN
Owner directive 1. Before → after:
- badge "Free Download — No Spam" → "Free Template Download"
- H1 "SOLAR CONTRACT CANCELLATION LETTER TEMPLATE" → "...LETTER TEMPLATES & OPTIONS"
- lead "3 attorney-drafted letter templates ... Fill in the blanks and send." → "Three free
  templates ... These are educational starting points you fill in yourself. If you want a letter
  prepared for your file, that is done by attorneys as part of the paid service, not from this download."
- card "Attorney-Drafted / Legal language" → "Fill-In Format / Plain-language"
- REMOVED "Used by 2,400+ homeowners" (unsourced; no count exists anywhere in the repo)
- REMOVED the 5-star row that propped it up
- CTA copy now: "Need a letter prepared for your file? Done-for-you letters are attorney-prepared
  as part of the paid service. Start with a free case review."
- dropped now-unused Star import
Shell also updated: title → "Solar Cancellation Letter Templates & Options | Solar Freedom",
desc updated, and a new body section "What is free here, and what is not".

### 3. scripts/fix-1202-add-social-links.py → RAN (13 footers in 12 files)
### 4. scripts/fix-1202-add-social-strip.py → RAN (9 footerless user-facing pages)
### 5. client/src/components/SocialLinks.tsx → NEW (shared component, rel="me")
Shell SOCIAL_LINKS_BLOCK in prerender.assembled.mjs covers all 583 pages.
Facebook: https://www.facebook.com/135182103005083
YouTube: https://www.youtube.com/@breakyoursolarcontract

### 6. scripts/fix-1202-ctr-metadata.py → RAN (4 titles/descriptions)
| page | new title (chars) |
|---|---|
| sunrun | "How to Get Out of a Sunrun Contract: Notice & Exit Options" (58) |
| blue-raven | "Blue Raven Solar: Who Owns It Now & What to Do (2026)" (53) |
| goodleap | "Cancel a GoodLeap Solar Loan: Payoff Quote & Fee Disputes" (57) |
| adt | "ADT Solar: Out of Business, Who Services It Now (2026)" (54) |
All ≤70 so fitMetaTitle keeps them intact; descriptions <160 so fitMetaDescription does not cut.

### 7. scripts/fix-1202-video-crosslinks.py → RAN (4 articles)
YouTube video sections added to: solar-installer-out-of-before(8), blue-raven-solar-complaints(8),
titan-solar-nevada-out-of-business-contract-help(15), freedom-forever...(9).
Video UweIi1-zBfw used 3×; ylMgTjqv2ac for Blue Raven.
Shell now emits <figure><a href="video">label</a><figcaption> instead of dropping video.

## Verification status at time of saving
- TSC: clean (exit 0) after fixing 2 misplaced imports (StateLawPage.tsx, StateLawsIndex.tsx)
- difflib check vs `git show HEAD:<path>`: all 4 data-file edits correctly scoped, no collateral
- NOT YET RUN: npx vitest run, trust-governance-audit, pnpm build, dist verification, commit, push

## Remaining work in this order
1. Run npx vitest run — expect some tests may reference the OLD titles/descriptions
2. Run node scripts/trust-governance-audit.mjs
3. Run pnpm build (583 pages expected)
4. Verify dist/public: new titles, no dead anchors, video links present, social links present
5. Add a guard test for the new invariants (dead-anchor ban, social links present, letter framing)
6. Update shared/changeLog.ts (55 entries, newest at END, closes \n];\n, evidence needs a number
   AND a date, content values must contain no bare double-quotes) + docs/CHANGE-LOG.md (newest FIRST,
   insert before first ^## 20, exact title match) + drift check /tmp/drift.ts
7. Commit + push user_github/main, then webdev_save_checkpoint

## Still queued / NOT done (report honestly)
- Item 3 heavy targeting: Titan national article (titan-solar-power-complaints) is NOINDEX.
  Titan has only 1 impression in 90 days. Emotional-intent ("wish I never went solar",
  "solar was a mistake", "regret going solar") has ZERO GSC impressions in 90 days.
  Do NOT create pages for zero measured demand — flag to Chase instead.
- Item 4 letter-page experiment (Play 1 scope block): the variant copy from the 30 Nov briefing
  is APPROVED to add, but the briefing says verify the scheduler first. FINDING: no scheduler
  exists — /free-cancellation-letter links to /#contact which was BROKEN (now /#form).
  No Calendly/booking URL anywhere in the built output. Only widgets.leadconnectorhq.com chat.
  So the experiment's KPI ("CRM-qualified, calendar-confirmed appointments") cannot be measured
  until a real scheduler exists. FLAG to Chase.
- Article-to-article cross-linking pass: only partially done (videos + the state-law link pass
  from 26 Nov). A systematic pass over the money pages is still open.
- Facebook/YouTube posting: owned by the research task per playbook, not this task.
- Emotional hook in titles: owner asked for it; demand data does not support it yet. Flag.

## Key repo facts to remember
- Remotes: origin = s3:// (git fetch fails). USE user_github = https://github.com/Cryptouprise/solar-freedom-main.git
- Build: pnpm build = generate-sitemap && generate-llms && vite build && esbuild && prerender
- Prerender source of truth: scripts/prerender.assembled.mjs, assembled by scripts/prerender.mjs
  from scripts/prerender.p1-p4.txt + injected helpers. Editing assembled directly works if mtime
  is newer; mirror into .txt parts to be safe.
- Validation order: pnpm check → npx vitest run → node scripts/trust-governance-audit.mjs →
  pnpm build → verify dist/public → commit/push user_github/main → webdev_save_checkpoint
- Indexable: 27 citySlugs, 3 stateSlugs, 45 blogSlugs, 20 trustQuarantine, 85 indexable / 498 noindex / 583 built
- GSC key: /home/ubuntu/skills/gsc-ga4/references/gsc-key.json
  venv at /home/ubuntu/gscvenv (pip install google-auth google-api-python-client requests)
- Bands for CTR: (1,3)=0.110 (3,5)=0.070 (5,8)=0.025 (8,12)=0.010 (12,20)=0.004 (20,1000)=0.001
- Blue Raven verified facts (docs/sources-verified-2026-11-26.md): SunPower acquired Oct 2021
  ($165M); SunPower Ch.11 5 Aug 2024 (D.Del 1:24-bk-11660); Blue Raven assets → Complete Solaria
  approved 23 Sep 2024, closed 30 Sep 2024, $45M; buyer assumed only defined liabilities so
  systems on/before 30 Sep 2024 are the stranded ones. NO class action, NO settlement, NO fund,
  NO claim form. Phone (800) 377-4480. BBB file 0593-90340295, 555 complaints/3yr, now under SunPower.
- ADT verified (docs/company-status-verified-2026-11-26.md): ADT board voted 19 Jan 2024 to exit
  residential solar; operations ceased by 30 Jun 2024; 404 BBB complaints/3yrs, 29/12mo, no rating.
  Sunpro Solar = separate BBB profile 0734-1000027796 (St Louis MO), 425 complaints/3yr, accredited
  since 1 Jul 2021. ADT acquired Sunpro 2021 for ~$825M incl debt (WSJ 9 Nov 2021).
- GoodLeap: 1-800-345-9372, customerservice@goodleapsupport.com, NMLS #30336, formerly Loanpal.
  Minnesota AG sued 8 Mar 2024; Virginia case 3:26-cv-00039-REP at allegation stage. NOT bankrupt.
- Mosaic: Ch.11 plan effective 22 Sep 2025; servicing → Solar Servicing LLC (Forbright subsidiary).
- Never claim ranking/traffic/appointment improvement before 5 Dec 2026. GHL attribution = "feed unavailable".
- Google deprecated FAQ rich results May 2026; FAQPage JSON-LD still valid and useful for Bing/AI engines.

## UPDATE — HEAD is now `e223291` (was 270dc4a at the top of this file)
Commits this session: `ee509e3` (CTAs + letter reframe + social + CTR + video) and
`e223291` (internal links + build drift). Two more defects found and fixed:

### Defect 3 — half the article library linked to no conversion page
Measured across the 45 indexable blog articles: only 23 linked to ANY of
/free-cancellation-letter, /how-it-works, /calculator, /compare. Individually:
letter 8, how-it-works 9, calculator 10, compare 8. **22 articles linked to none.**

Root cause was NOT a missing candidate list — HUB_LINKS already had all four. The
related-resources list is capped at 12 and the blog_post branch fills it with
5 related + 2 cities + blog hub + 3 rotated hubs + home, so the four conversion
pages competed with 12 other hub links for 3 slots and usually lost.

Fix: new `conversionLinksBlock()` in p4 emits a dedicated "Next Steps" nav.
Result: **45/45 on all four, zero articles with no conversion link.**
Deliberately did NOT widen the 12-link cap — a longer block on every article is
worse for a reader, and conversion links should not be a rotation lottery.
Guard: `server/conversionLinks.test.ts` (4 tests, reads BUILT output, asserts the
actual nav markup so a URL in JSON-LD cannot satisfy it). Proven by disabling the
block: guard named every affected article; restore passed.

### Defect 4 — THE BUILD WAS SET TO DELETE A MONTH OF SHELL WORK (biggest find)
The four `scripts/prerender.p1-p4.txt` source parts were **355 lines behind**
`prerender.assembled.mjs`, because recent sessions edited only the assembled file.
`prerender.mjs` regenerates the assembled file from the parts whenever a part is
newer, so the next build would have **silently deleted**: the city hero registry,
the redirect-source guard, the FAQ parity reader, the image + video emitters, and
the company status parser.

**Measured, not assumed:** running the assembler with a part newer than the
assembled file dropped SOCIAL_LINKS_BLOCK (2→0), the video emitter (2→0) and the
letter-page framing (1→0), and **31 tests went red.** All recovered from git.

Fixed: `scripts/reconstruct-prerender-parts.mjs` inverts the assembler, splits the
result back into four parts, then re-runs the assembler and asserts the output is
**byte-identical** before keeping anything. Parts grew 1576 → 1912 lines. Forced
regeneration by touching a part now leaves the assembled file identical to HEAD.

**STANDING RULE (supersedes the note in "Key repo facts" below):** editing
`prerender.assembled.mjs` alone is a temporary convenience, not a change. Any such
edit MUST be followed by `node scripts/reconstruct-prerender-parts.mjs`.

### Also fixed a false positive in my own measurement script
`scripts/audit/measure-internal-links.mjs` v1 read only the FIRST nav on the page
and reported "no change" after a fix that had worked. Corrected to count every
internal link. Same failure mode as the ctaAnchors guard that matched its own
comment: **a scanner that reads a slice of a document and reports on the document.**

### UPDATE 2 — HEAD is now `4db5119` (three commits this session)
Third batch added after re-reading the built output rather than the source:

**Defect 5 — four article titles cut mid-clause by the 70-char fitter.**
Built-site measurement: 4 of 45 indexable articles shipped a `<title>` that
disagreed with the page's own H1, because the authored metaTitle exceeded the cap
and `fitMetaTitle` chopped it. The existing `metaSnippet.test.ts` guard asserts
only length <= 70 and no trailing ellipsis, and a chopped title satisfies both.
Worst case: `/blog/solar-installer-out-of-business` shipped just
"Solar Installer Went Out of Business?" against a 78-char H1.
Fixed by shortening all four authored metaTitles so no cut is ever needed
(56, 61, 61, 64 chars). The visible H1 was left exactly as authored.
New guard `server/metaTitleTruncation.test.ts` (4 tests) proven by injection.

**Defect 6 — a blog slug defined twice, the shadowed copy carrying a blanket claim.**
`solar-contract-rescission-rights` exists in `blog-articles-batch6.ts:1336` and
`blog-extra.ts:56`. `dedupeBlogPosts` keeps the FIRST, and `blog.ts` spreads
`extraBlogPosts` before `batch6Articles`, so the blog-extra record ships.
That record was deliberately rewritten to avoid a blanket statement; the shadowed
one says "You have 3 days to cancel any solar contract". **Live exposure is zero**,
but only because of spread order. Guard `server/blogSlugUniqueness.test.ts`
(4 tests) pins the winner and asserts the shipped page uses its title.

**Item: blog meta keywords.** Registry had 30 entries, all city/state, zero blog.
Added 15, every keyword taken from a query the page already appears for in GSC.
Registry now 45. `server/priorityCityContent.test.ts` extended to cover blog paths
and to enforce the owner's stated 3-to-8 range instead of a hard-coded 5.

**Validation at `4db5119`:** TSC clean; **98 test files, 930 passed, 3 skipped**;
trust governance passed; build 583 pages; **22/22** built-output checks via
`scripts/audit/verify-1202-batch.mjs` (checks 7 and 8 are new); change log
**60 entries** in lockstep.

**Lesson worth keeping (three heuristic failures in a row on the same check):**
the first version of the title check required the title to be a prefix of the H1
and missed the defect entirely when the H1 was the shorter string; the second used
a "ends on a function word" list and flagged the perfectly correct "Nevada: How
Much You Can Be Charged Before Solar Is Turned On". The third compares the shipped
title to the authored metaTitle exactly. **A word list cannot tell a chopped
clause from a phrasal verb. When an exact comparison is available, use it.**

### Validation at HEAD e223291
TSC clean; **96 test files, 907 passed, 3 skipped**; trust governance passed;
build 583 pages; 20/20 built-output checks; change log **57 entries** in lockstep.
Live site confirmed serving the ee509e3 batch (letter title, social links, no
2,400 claim, "What is free here" section). e223291 deploys on the next publish.

---

## UPDATE 3 — 2 Dec 2026, second half of session

### Commits
- `cde8033` — session-state doc
- `e184ec3` — Titan repair + indexability + `docs/article-standard.md` + `docs/titan-verified-facts-2026-12-02.md`

### The Titan instruction, resolved
Owner: "Remove the noindex from the Titan national article." Measured first: it could not
be indexed safely.

- Excerpt read "use the FTC Holder Rule to cancel your contract and **stop payments**" →
  `FREE_EQUIPMENT_OR_PAYMENT_CLAIM`, severity **critical**. Owner confirmed: *"We do not
  say stop payments. That's retarded. If that's in there, get that shit out of there."*
- "an estimated **30,000 homeowners**" — no source. Titan's own closure notice said
  "more than 100,000"; reporting says ~150,000 affected households.
- "$150 to over $400" payment range — no source.
- "warranties became worthless, service agreements were voided" — legal conclusions.
- `metaTitle` 82 chars vs a 70-char cap.
- `relatedSlugs` named `solar-contract-red-flags-and-scams` — **does not exist anywhere**.
- 3 FAQ answers addressed Titan as a trading company ("send written notice to Titan").

Fixed with 10 record-scoped replacements, then added the slug to `blogSlugs` (45 → 46).
Built page verified `index, follow`, self canonical, 6 unsourced strings gone, 6 dated
facts present. Sitemap 41 → 42 blog URLs, none removed.

**CRITICAL PROCESS FINDING:** the `ctaSubtext` line is a template **shared by 29 records**.
An unscoped replace would have rewritten 29 articles. The script refused to run (found 29
occurrences) rather than corrupting them. **Always slice the file between consecutive
`slug:` literals and edit only the owning chunk**, then assert the prefix and suffix around
the record are byte-identical to HEAD.

### The big one: 141 finished articles nobody could find
- 196 built blog pages: **45 indexable, 10 quarantined on purpose, 141 never assessed**.
- Of the 141, **88 pass the claim scan with zero critical findings**.
- **Indexed 15** (ledger 46 → 61; sitemap 86 → 101 URLs; blog 42 → 57):
  `las-vegas-solar-contract-trouble`, `henderson-nevada-solar-complaints`,
  `you-did-nothing-wrong`, `solar-contract-regret-what-to-do`, `solar-savings-were-a-lie`,
  `orlando-solar-regret`, `miami-solar-problems-help`, `momentum-solar-complaints`,
  `momentum-solar-cancel-contract`, `lumio-chapter-11-homeowner-options`,
  `verengo-solar-bankruptcy`, `service-finance-solar-loan-problems`,
  `dividend-finance-solar-loan-problems`, `what-happens-if-i-stop-paying-solar-loan`,
  `solar-system-underperforming`.
- **Held back (clean but thin):** `palmetto-solar-complaints` (207w),
  `freedom-forever-warranty-problems` (201w), `loanpal-solar-loan-complaints` (172w).
  Indexed articles have p25 = 368w, median = 848w.
- **Blocked:** `solar-credit-score-fears` (1 critical finding).
- **Excluded:** `goodleap-cancel-solar-loan-2026` is a **redirect source** pointing at
  `goodleap-solar-loan-cancellation-hidden-fees-2026` (already indexable); 7 GoodLeap
  aliases consolidate there. A page cannot be both a redirect and indexable.

### Defects the guards caught the moment these pages became indexable
1. **4 chopped metaTitles** (`dividend-finance` 74, `momentum-solar-cancel-contract` 76,
   `service-finance` 71, `verengo` 82) — caught by `metaTitleTruncation.test.ts`.
2. **5 chopped metaDescriptions** — caught by `firstPartyClaims.test.ts`. Three were
   hard-cut at exactly 160 chars **mid-word**: `solar-savings-were-a-lie` shipped
   "...solar contract cancella"; `momentum-solar-complaints` and
   `solar-contract-regret-what-to-do` ended with no period.
3. **A chopped title both guards had passed:**
   `what-happens-if-i-stop-paying-solar-loan` shipped
   "What Happens If I Stop Paying My Solar Loan? | Risks & Solut" — cut at 66 chars
   mid-word. Under 70, no ellipsis, so both guards passed it.
4. **2 real instances of stop-payment advice**, found by READING not scanning:
   - `solar-panels-not-working-legal-options`: "the FTC Holder Rule, which allows you to
     stop paying a predatory lender" → rewritten to say the Rule preserves claims, not a
     licence to withhold payment.
   - `solar-company-went-out-of-business`: "they may be required to stop payments" →
     rewritten as a negotiated outcome you must ask for.

### Duplication audit — the July-penalty question, answered
`scripts/audit/duplication-audit.py` over **194 articles**:
**0 body-copy blockers** (5-gram Jaccard ≥ 0.30), **0 shared-opening leads** (≥ 0.35),
**zero pairs needing review at all.** There are no copies of anything.

### Article standard
`docs/article-standard.md` — journey rule (DIY answer FIRST, then offer help), sales-asset
rule (opening paragraph must stand alone: it is the text-message preview), visual variety
rule, internal-linking rule, and the follow-up cadence the owner described (text 15 min
before the promised call → call → no answer → email with one booking button and one
article link).

**Measured defect it records: 272 paragraph sections against 0 images and 0 videos**, though
the renderer supports `image`, `video` and `stat-block`. 43 of 61 indexable articles have
zero body visual breaks.

### The recurring failure mode of this session
**Six parser/scanner bugs, every one producing a confident false result.** Worst:
`[a-z-]+` cannot match `h2` because of the digit, so the first assessment reported **all 20
candidates as having zero h2 sections** — a whole library read as one wall of text. Others:
regex group 2 (quote char) instead of group 3 (content) for word counts; `[^"']` breaking on
the apostrophe in "Homeowner's"; a confinement check comparing against HEAD when three
records had already changed earlier in the same session; a constant placed after `main()`.

**Rule: when a scan reports something surprising about the whole library, suspect the scan
before believing the finding. Open one instance and read it.**

### Still open
- Rebuild + full test suite after the 5 description fixes.
- Change log entry for the indexing batch + the description/title fixes (61 entries now).
- Screenshots of the new articles (`scripts/shoot-articles.mjs` → `/home/ubuntu/shots`).
- Visual breaks added to only 1 of 43 articles (`scripts/add-visual-breaks-1202.py`;
  the other 3 anchors were corrected to `blog-articles-batch6.ts` and still need running).
- 73 remaining clean never-assessed pages.
