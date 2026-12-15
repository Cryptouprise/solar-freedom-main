# Decision card: reopen the noindexed blog articles that are worth it (plan item 12)

**Written by:** Chief (Claude Code sprint), 15 Dec 2026. **Decides:** Chase. **Status:** docs only. Nothing in this branch changes indexability, slugs, redirects, robots or the sitemap.

## The answer in 60 words
Of the 129 blog articles hidden from Google, **25 are worth bringing back** after a rewrite. 13 more should be folded into those 25, and 91 should stay hidden. That's 32 redirects, 7 posts that canonicalize to retired city pages, and 52 duplicates, thin pages or pages blocked by a freeze. None of the 25 is safe to reopen as written. Every one needs claim fixes and linked primary sources first. That's about 57 hours of work in total, shipped 5 per week.

## 1. Why these pages are noindex (the actual mechanism)
The plan's "127 under trustQuarantine" is close, but the mechanism is different. It matters because it changes what a reopen involves:

- **Allowlist, not blocklist.** `shared/index-eligibility.json` → `blogSlugs` is an allowlist. `client/src/data/indexEligibility.ts` (`isBlogIndexed`) and the prerender, sitemap and `llms` generators treat **every blog slug not on the list as noindex, out of the sitemap and out of the AI inventories**. The ledger's `method` says an article is listed only with "verified 90-day Search Console demand or a unique core-site function". Everything else is held "until original, source-backed value is added".
- **Count today:** `blogPosts` has **198** articles. 69 are on the allowlist, so **129 are not**. (The plan says 196/127 because it predates the CSLB and Solar Negotiators pages.)
- **Only 10 of the 129 sit in `trustQuarantine` proper.** These were set on 20 Aug 2026 by `scripts/quarantine-trust-risk-indexables.py` after the launch-gate claim scan (`scripts/audit-indexable-trust-claims.py`) flagged them. Their issue codes are in the appendix. The other 10 quarantine entries are state-law pages, which are out of scope here.
- **32 of the 129 are 301 redirect sources** in `shared/seo-redirects.json`. They aren't "hidden pages", they're consolidated aliases. Reopening one means a redirect change, so they all stay closed.
- **7 more set a `canonicalUrl`** to a city page that is itself retired or noindex: Fort Worth, Jacksonville, Tampa, Orlando, Charlotte, Seattle and Portland. They stay closed under the retired-city and FL rules. An eighth, `cancel-vivint-solar-contract`, canonicalizes to a URL that 301s (see §5).
- **The remaining ~80 were simply never assessed.** The 2 Dec `scripts/index-clean-candidates.py` run noted the same thing ("141 had never been assessed at all").

**How I scanned them:** I ran the repo's own 14 claim rules (copied verbatim from `scripts/audit-indexable-trust-claims.py`) over the rendered text of all 129 articles, plus a "stop paying / stop payments" check. I also measured 5-gram overlap against every indexable article and checked titles against indexable pages and core pages (`/solar-lien-removal`, `/solar-panel-scam`, `/solar-loan-help`, `/selling-house-with-solar`, `/free-cancellation-letter`, `/how-it-works`). **Results:** 0 of 129 articles carry a single *linked* citation. The site's Sources block and Article `citation` schema come only from markdown links (`extractCitationsFromSections` in `BlogPost.tsx`), so none of them would show a Sources section today. 11 of the 97 live pages contain "stop paying"/"stop making payments" wording, and several carry "Solar Freedom works on contingency" lines. The runtime suppressor would swap those for a "withheld pending review" notice, which looks broken on a live page.

## 2. What we know about demand (and what we don't)
- **Measured, historical:** the Nov 26 change log records GSC (1 Sep–22 Nov) for noindexed URLs. `solar-contract-cancellation-cost` was at **position 7.7 on 94 impressions** and `solar-lien-on-house-removal-guide` at **9.0 on 54**, and both fell to zero after suppression took hold. Lease-exit queries ("how to get out of solar lease" 40 impr, "get out of solar lease" 35, "how do i get out of my solar lease" 26) land on the generic article at positions 47–59, because "the two pages that do target lease phrasing are both noindex". `cancel-vivint-solar-contract` had 72 impressions at position 14.2 in May.
- **Owner priority:** Freedom Forever, Pink Energy, LoanPal and Las Vegas (SHARED-RULES).
- **Plan question list (§B):** several hidden articles already answer questions the sprint is about to write. Reopening them is cheaper than writing new ones and avoids a duplicate later.
- **Not measured:** current query demand for any hidden URL. Noindexed pages get no impressions, so GSC can't show it, and this sandbox has no GSC credentials. **Before each flip, Manus runs `node scripts/gsc-page-trend.mjs` and a query check on the target phrasing**, as the 26 Nov change-log rule requires. Nobody claims a gain before its measure window closes.

## 3. The fix every reopened page needs (base ≈ 1 h per page)
1. Remove every claim-scan finding listed for the page below. Re-run the scan until it's clean, with zero critical *and* zero high findings.
2. Delete "stop paying / stop payments" wording entirely, even when it's negated ("do not simply stop paying"). Use "keep the account current while you dispute it" instead. Retitle FAQ questions like "Can I stop paying…?" as "What happens if I fall behind…?".
3. Delete first-party lines ("Solar Freedom works on contingency", "success rates", "no upfront cost"). Delete fixed timelines ("30–90 days", "3–12 months").
4. Give every statute, number and company-status fact a **markdown link to a primary source** (statute text, eCFR, a regulator page, a court docket) so it renders in the Sources block and the Article schema. If a number can't be sourced, cut it.
5. Bring the page up to the article standard (`docs/article-standard.md`): a 40–60 word answer under the H1, question-style H2s, the DIY path before the offer, one visual, a DIY recap, one "next question" link, and the booking block. Cancellation letters are "templates and options", never "free". metaTitle ≤ 70 characters, no trailing ellipsis, and `relatedSlugs` pointing only at indexable pages.
6. **Merge, don't fork.** Copy the useful sections from the "merge into" pages (appendix) into the survivor. The merged-away page stays noindex; it is *not* deleted or redirected without a separate card.
7. **The flip itself needs Chase's approval and is the only indexability change.** Add the slug to `blogSlugs`. For the 3 quarantined picks (#16, #17, #18), also remove their `trustQuarantine` entry. Rebuild the sitemap and `llms` files, then add a CHANGE-LOG line with `measureAfter` = flip date + 28 days.

Effort below **includes** that base hour. S ≈ 1.5 h, M ≈ 2–2.5 h, L ≈ 3–3.5 h.

## 4. Top 25 worth reopening (ranked)
Ranked on demand evidence, then uniqueness (no indexable page already owns the intent), then how much safe value is already written, then fix effort. Wherever a cell says "verify", the source must be fetched and read before the copy is written. This card proposes sources; it doesn't assert them. Demand key: **G** = measured GSC, **O** = owner priority, **Q** = plan §B question, **T** = topic value only (unmeasured).

| # | Article (slug) | Words | Demand | Duplicate check | Exact fixes (beyond §3) | Effort |
|---|---|---|---|---|---|---|
| 1 | `solar-contract-cancellation-cost` | 456 | **G** (pos 7.7, 94 impr while it was live-but-noindex) | None. Pairs with `/calculator` | 0 findings, but the title promises "The Real Numbers" and the page names 0 sources. Source or cut every dollar figure. Expand to ~900 words with a cost table by route: rescission refund (16 CFR 429.1), lease buyout (the contract's own schedule), loan payoff statement (12 CFR 1026.36(c)(3), only where the loan is secured by the dwelling) | M 2 h |
| 2 | `cancel-freedom-forever-contract` (+ merge `freedom-forever-solar-contract-problems`) | 1,961 | **O** | Indexable FF pages cover warranty and bankruptcy. "Cancel" is a separate intent | Remove the contingency sentence. Reword the H3 "What happens to my credit if I stop paying the solar loan?". From the merged page, the "Mosaic filed for bankruptcy in June 2025" line needs the docket link or must go. Add the CSLB licence lookup and a 16 CFR 429 link | M 2.5 h |
| 3 | `how-to-get-out-of-solar-lease-2026-complete-guide` (+ merge `how-to-get-out-of-solar-lease-2026`, `solar-lease-cancellation`) | 725 | **G** (lease queries 26–40 impr each, landing at pos 47–59 on the wrong page) | Generic `how-to-get-out-of-a-solar-contract` picked up lease wording on 26 Nov. Make this the lease page and link to it from the generic page (allowed; that page isn't frozen) | Delete the "State-by-State Solar Lease Cancellation Success Rates" section. Delete "30–90 days" (×2) and "No upfront cost". The "TILA violations may provide grounds" line is wrong for a lease (TILA covers credit). Replace it with the Consumer Leasing Act / Reg M (15 U.S.C. 1667, 12 CFR 1013) and check its applicability. "You can cancel for any reason" (merged) → 16 CFR 429.1 | L 3 h |
| 4 | `freedom-forever-complaints-nevada` | 1,367 | **O** (FF + Las Vegas) | No overlap with the 8 indexable NV articles or the FF pages | "You can cancel for any reason" → cite NRS 598.98216 (3 business days) and NRS 598.982149 (10 business days, 60+), as the indexed NV seniors page does. The closure finding is a scanner false positive ("window has closed"). Link NRS 598.0903/598.0915. Drop "and Win" from the title. **Chase to confirm:** the FL/NV rule covers city and state pages, and 8 NV blog articles are already indexable | M 2 h |
| 5 | `solar-loan-balloon-payment-trap-2026` (+ merge `solar-loan-balloon-payment-trap`) | 555 | **Q** (#15 re-amortization, which questions-b didn't take) | None indexable | 0 findings. "Year 18 / skyrocket" needs a sourced mechanism: the ITC re-amortization assumption (26 U.S.C. 25D; **verify 25D's status after the 2025 law change before writing anything about it**) and the loan's TILA payment schedule (12 CFR 1026.18(g)). The merged page is a 1,142-word single-H2 wall, so restructure it | M 2.5 h |
| 6 | `mosaic-solar-loan-problems-bankruptcy-guide` (+ merge `mosaic-solar-loan-cancellation-guide-2026`) | 1,387 | **T** (major lender, no indexable page) | None. Sunlight, GoodLeap, Dividend, Service Finance and LoanPal have pages; Mosaic doesn't | Most findings of the 25. Delete "Solar Freedom works on contingency — you pay nothing unless we win". Delete "3–12 months". Retitle the H2 "Can You Stop Paying Your Mosaic Loan?". Make "rights that may allow you to cancel the loan entirely" conditional (12 CFR 1026.23 only for loans secured by a principal dwelling). Cite or cut "800 BBB complaints / thousands of CFPB complaints". Cite the dockets for Mosaic, Pink Energy, Titan and Vision, or link the site's indexable Pink/Titan pages | L 3.5 h |
| 7 | `sunpower-bankruptcy-solar-contract` (+ merge `cancel-sunpower-contract`, `sunpower-system-not-working-legal-options`) | 1,347 | **T** (large orphaned customer base; zero impressions while hidden) | None. Link the indexable `complete-solaria-complaints` | Delete the contingency line and "3–12 months". The August 2024 Chapter 11 and asset-sale statements need the docket link (Bankr. D. Del.). The page currently names 0 sources | L 3 h |
| 8 | `solar-contract-and-divorce` | 1,345 | **T** (questions-b skipped divorce "as existing coverage", and this hidden page is that coverage) | None | 0 findings. Replace the poetic H1 ("The Invisible Weight") with the question. Add sources: the transfer/assumption clause, the UCC fixture-filing basics (link the indexable `/solar-lien-removal`). No state-by-state claims unless each one is cited | M 2 h |
| 9 | `solar-panels-damaged-my-roof` | 1,423 | **T**, **Q** (adjacent to #27) | None | Only 1 H2 today (a wall of text), so split it into 4–5 question H2s. "Cancel for any reason (3–10 days)" → state-dependent, cite 16 CFR 429.1. Add contractor-board complaint routes (CSLB, NSCB recovery fund as already sourced on the site) | M 2.5 h |
| 10 | `solar-panel-removal-who-pays-when-you-cancel` | 1,799 | **Q** (adjacent to #27) | None | Its one finding is a scanner false positive ("when a contract is canceled"), but reword it to "ends". Names only 1 source; add the contract removal-clause and fixture-filing links | M 1.5 h |
| 11 | `solar-tax-credit-lie-what-to-do` | 1,519 | **T** | None | 0 findings, but "do not simply stop paying" must go. Cite 26 U.S.C. 25D and IRS Form 5695, and **verify 25D's post-2025 status**. Route complaints to the AG and FTC with links | M 2 h |
| 12 | `solar-net-metering-changes-ruined-savings` | 1,321 | **T** | NV is covered by `nevada-net-metering-tier-which-one-am-i`. This page covers the other states | Two universal-cancel lines → conditional + cited. Cite CPUC decision D.22-12-056 for California NEM 3.0. Tone down "Stole Your ROI" | M 2 h |
| 13 | `green-sky-solar-financing-complaints` | 359 | **T** (major lender) | None | Thin, so expand to ~900 words. "Over 6,000 complaints… 2014–2019" must be quoted from the CFPB's 2023 GreenSky enforcement action page or cut. Link that order | L 3 h |
| 14 | `solar-loan-prepayment-penalty` | 651 | **Q** (adjacent to #18 payoff letter) | None | "Lender might add a 30% dealer fee" → cite a CFPB solar-financing publication or drop the percentage. Cite the Reg Z prepayment disclosure, 12 CFR 1026.18(k) | M 2 h |
| 15 | `solar-ppa-cancellation` (+ merge `solar-ppa-problems`) | 1,809 | **T** | The indexable PPA page is about selling a home, which is a different intent | 0 findings. Drop "& How to Win" from the title. In the merged text, "cancel without a buyout fee" → "check whether the agreement lets you…" | M 2 h |
| 16 | `solar-contract-spanish-speaking-homeowners` *(quarantined)* | 1,222 | **T** (underserved audience) | None | "Get your contract canceled under consumer protection laws" (first-party result) → "Ask whether…". Strong primary sources are available: 16 CFR 429.1(a) (the contract and notice in the language of the sales presentation) and Cal. Civ. Code §1632 | M 2 h |
| 17 | `solar-contract-military-families` *(quarantined)* | 1,222 | **T** | None | Universal-cancel line and the "legal kill switch" line → conditional. Cite SCRA, 50 U.S.C. 3937 (6% cap on pre-service debt) and 3955 (lease termination). **Check whether 3955 covers a solar equipment lease before saying it does** | M 2.5 h |
| 18 | `senior-homeowners-solar-scams` *(quarantined)* | 1,237 | **T** | NV seniors page is state-specific; this one is national | "Usually three to five days… any reason" → 16 CFR 429 three business days, with NV 60+ as a cited example. Add the elder-fraud reporting route with its official link | M 2 h |
| 19 | `solar-company-wont-respond` (+ merge `solar-company-wont-help`) | 1,500 | **T** | `how-to-file-a-complaint…` covers the complaint step only | Delete "might be able to stop making payments or even seek a refund". Make "cooling-off… cancel for any reason" conditional + cited. Add the written-notice and paper-trail steps | M 2 h |
| 20 | `colorado-solar-contract-rights` | 1,405 | **T** (CO is an indexable-state market; Denver city page is live) | Low overlap with the Denver city page | 0 findings, but only 1 named source. Cite Colorado's home-solicitation rules (C.R.S. 5-3-401 et seq.) and the CCPA (C.R.S. 6-1-105), verifying each section number | M 2 h |
| 21 | `solar-contract-statute-of-limitations-how-long-to-sue` | 953 | **T** | None | "The clock started when they ceased operations" is legally wrong as a general rule; rewrite it (accrual/discovery depends on the state) and cite it. Every state figure needs its statute or must be cut | L 3 h |
| 22 | `solar-door-to-door-sales-tactics` (+ merge `…-pressure`, `…-rescission`) | 1,535 | **Q** (#34) | Keep it about tactics and link `solar-contract-rescission-rights` for the rights | 0 findings. Cite the FTC Cooling-Off Rule (16 CFR 429). The merged pressure page has a universal-cancel line | M 2 h |
| 23 | `solar-loan-vs-solar-lease-which-is-harder-to-cancel` (+ merge 2 siblings) | 2,054 | **Q** (#31) | Some overlap with `/solar-loan-help`. Ranked low for that reason | "TILA violations can provide grounds for cancellation" → conditional + cited. Lead with the loan/lease/PPA identification answer | M 2 h |
| 24 | `solar-panel-fraud-arizona` | 1,560 | **T** (AZ is an indexable state) | AZ state page and Phoenix/Mesa pages exist. The fraud angle differs, but check before flipping | "You have the right to cancel… (Section 44-5002)" → conditional, linked to the A.R.S. home-solicitation article, with the section number verified | M 2 h |
| 25 | `solar-cancellation-lawyer-do-you-need-one` | 454 | **T** (high commercial intent) | None | 7 fee findings (contingency / no upfront cost), all of which must go. **Attorney-related copy needs Chase's sign-off.** Expand to ~900 words | M 2 h |

**Total ≈ 57 hours.** At the plan's 5 per week, that's 5 weekly batches.

**Suggested batch 1:** #1, #2, #3, #4 and #8. Two have measured GSC demand, two are owner-priority Freedom Forever pages, and one is a 0-finding page. Rewrite now, then flip no earlier than **29 Dec**, after the Dec 24 GoodLeap and Dec 26 Blue Raven/ADT/Tesla checks, so no measured test is confounded.

**Alternates, in order:** `how-long-does-solar-cancellation-take`, `solar-contract-second-opinion`, `solar-contract-low-income-homeowners`, `solar-contract-mental-health`, `ion-solar-complaints-cancel-contract`. **Re-assess after 26 Dec:** `tesla-solar-roof-cancellation-guide-2026` (2,078 words, but it would compete with the measured Tesla page).

## 5. Stay closed or merge (summary; full list in the appendix)
- **32 redirect sources:** reopening one is a redirect change.
- **7 canonicalized to retired city pages:** FL and retired-city rules.
- **13 "merge into" pages:** their best content moves into a top-25 survivor, then they stay noindex.
- **52 that stay closed on their own merits:**
  - duplicates of indexable pages (generic "get out", red flags, selling a home, lien, underperforming, payment shock, Lumio, Sunnova, Houston, Texas rights)
  - pages under a freeze (GoodLeap ×2, ADT, Tesla)
  - FL/NV state-rights pages
  - 8 thin city blogs (300–440 words), since thin city templates caused the July penalty
  - the Vivint cluster, consolidated by 301 into `how-to-get-out-of-a-solar-contract`. Its May demand (72 impr) is better served by adding a Vivint H2 to that page. Also, the "NRG" framing is doubtful because Sunrun acquired Vivint Solar
  - the named-company "worst companies" listicle (defamation risk)

Nothing here is deleted. "Closed" means it stays as it is today.

## 6. Side findings for Manus (no action taken)
- Two allowlisted `blogSlugs` are also 301 sources: `cancel-solar-contract-denver-co-2026` and `cancel-solar-contract-rescission-rights`. The effective indexable blog count is therefore 67, not 69. That's a ledger contradiction of the kind fixed on 26 Nov. Leave it alone until Chase decides (it's an indexability edit).
- `scripts/audit-indexable-trust-claims.py` only scans URLs already in the sitemap. Before a flip, run its rules against the candidate's built page, as this card did, or the first scan only happens after the page is live.

## 7. The ask
**Chase: approve rewriting the top 25 (merging the 13 siblings in), then reopening them in batches of ≤5 per week from 29 Dec, each only after it passes the claim scan? YES / NO**

---

## Appendix: all 129 noindexed blog slugs and their disposition
Findings are counts from the repo's 14 launch-gate rules applied to rendered text on 15 Dec 2026. "In trustQuarantine" shows the issue codes recorded in the ledger on 20 Aug 2026.

| # | Slug | Body words | Claim-scan findings (repo rules) | In trustQuarantine | Disposition |
|---|---|---|---|---|---|
| 1 | `solar-contract-cancellation-cost` | 456 | none |  | **REOPEN #1** |
| 2 | `cancel-freedom-forever-contract` | 1961 | UNVERIFIED_FEE_ARRANGEMENT ×1 |  | **REOPEN #2** |
| 3 | `how-to-get-out-of-solar-lease-2026-complete-guide` | 725 | UNIVERSAL_CANCELLATION_RIGHT ×2, UNVERIFIED_FIRST_PARTY_RESULT ×1, FIXED_TIMELINE ×2 |  | **REOPEN #3** |
| 4 | `freedom-forever-complaints-nevada` | 1367 | UNIVERSAL_CANCELLATION_RIGHT ×1, BANKRUPTCY_OR_CLOSURE_ASSERTION ×1 |  | **REOPEN #4** |
| 5 | `solar-loan-balloon-payment-trap-2026` | 555 | none |  | **REOPEN #5** |
| 6 | `mosaic-solar-loan-problems-bankruptcy-guide` | 1387 | BANKRUPTCY_OR_CLOSURE_ASSERTION ×3, UNIVERSAL_CANCELLATION_RIGHT ×1, FIXED_TIMELINE ×1, FREE_EQUIPMENT_OR_PAYMENT_CLAIM ×1, UNVERIFIED_FEE_ARRANGEMENT ×1 |  | **REOPEN #6** |
| 7 | `sunpower-bankruptcy-solar-contract` | 1347 | FIXED_TIMELINE ×1, FREE_EQUIPMENT_OR_PAYMENT_CLAIM ×1, UNVERIFIED_FEE_ARRANGEMENT ×1 |  | **REOPEN #7** |
| 8 | `solar-contract-and-divorce` | 1345 | none |  | **REOPEN #8** |
| 9 | `solar-panels-damaged-my-roof` | 1423 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | **REOPEN #9** |
| 10 | `solar-panel-removal-who-pays-when-you-cancel` | 1799 | GUARANTEED_OR_CERTAIN_RESULT ×1 |  | **REOPEN #10** |
| 11 | `solar-tax-credit-lie-what-to-do` | 1519 | none |  | **REOPEN #11** |
| 12 | `solar-net-metering-changes-ruined-savings` | 1321 | UNIVERSAL_CANCELLATION_RIGHT ×2, BANKRUPTCY_OR_CLOSURE_ASSERTION ×1 |  | **REOPEN #12** |
| 13 | `green-sky-solar-financing-complaints` | 359 | UNVERIFIED_COMPLAINT_OR_RATING_COUNT ×1 |  | **REOPEN #13** |
| 14 | `solar-loan-prepayment-penalty` | 651 | UNVERIFIED_DEALER_FEE ×1 |  | **REOPEN #14** |
| 15 | `solar-ppa-cancellation` | 1809 | none |  | **REOPEN #15** |
| 16 | `solar-contract-spanish-speaking-homeowners` | 1222 | UNVERIFIED_FIRST_PARTY_RESULT ×1 | UNVERIFIED_FIRST_PARTY_RESULT | **REOPEN #16** |
| 17 | `solar-contract-military-families` | 1222 | UNIVERSAL_CANCELLATION_RIGHT ×1, BANKRUPTCY_OR_CLOSURE_ASSERTION ×1 | BANKRUPTCY_OR_CLOSURE_ASSERTION, UNIVERSAL_CANCELLATION_RIGHT | **REOPEN #17** |
| 18 | `senior-homeowners-solar-scams` | 1237 | UNIVERSAL_CANCELLATION_RIGHT ×1 | UNIVERSAL_CANCELLATION_RIGHT | **REOPEN #18** |
| 19 | `solar-company-wont-respond` | 1500 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | **REOPEN #19** |
| 20 | `colorado-solar-contract-rights` | 1405 | none |  | **REOPEN #20** |
| 21 | `solar-contract-statute-of-limitations-how-long-to-sue` | 953 | BANKRUPTCY_OR_CLOSURE_ASSERTION ×1 |  | **REOPEN #21** |
| 22 | `solar-door-to-door-sales-tactics` | 1535 | none |  | **REOPEN #22** |
| 23 | `solar-loan-vs-solar-lease-which-is-harder-to-cancel` | 2054 | UNIVERSAL_CANCELLATION_RIGHT ×3 |  | **REOPEN #23** |
| 24 | `solar-panel-fraud-arizona` | 1560 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | **REOPEN #24** |
| 25 | `solar-cancellation-lawyer-do-you-need-one` | 454 | UNVERIFIED_FEE_ARRANGEMENT ×7 |  | **REOPEN #25** |
| 26 | `cancel-sunpower-contract` | 1483 | BANKRUPTCY_OR_CLOSURE_ASSERTION ×2 |  | Merge into `sunpower-bankruptcy-solar-contract`, then stays closed |
| 27 | `freedom-forever-solar-contract-problems` | 2217 | BANKRUPTCY_OR_CLOSURE_ASSERTION ×1 |  | Merge into `cancel-freedom-forever-contract`, then stays closed |
| 28 | `how-to-get-out-of-solar-lease-2026` | 753 | UNVERIFIED_FEE_ARRANGEMENT ×1, FIXED_TIMELINE ×1 |  | Merge into `how-to-get-out-of-solar-lease-2026-complete-guide`, then stays closed |
| 29 | `mosaic-solar-loan-cancellation-guide-2026` | 841 | UNIVERSAL_CANCELLATION_RIGHT ×2, UNVERIFIED_COMPLAINT_OR_RATING_COUNT ×1 |  | Merge into `mosaic-solar-loan-problems-bankruptcy-guide`, then stays closed |
| 30 | `solar-company-wont-help` | 332 | none |  | Merge into `solar-company-wont-respond`, then stays closed |
| 31 | `solar-door-to-door-sales-pressure` | 390 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Merge into `solar-door-to-door-sales-tactics`, then stays closed |
| 32 | `solar-door-to-door-sales-rescission` | 462 | none |  | Merge into `solar-door-to-door-sales-tactics`, then stays closed |
| 33 | `solar-lease-cancellation` | 1338 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Merge into `how-to-get-out-of-solar-lease-2026-complete-guide`, then stays closed |
| 34 | `solar-lease-vs-loan-which-is-easier-to-cancel` | 974 | none |  | Merge into `solar-loan-vs-solar-lease-which-is-harder-to-cancel`, then stays closed |
| 35 | `solar-loan-balloon-payment-trap` | 1142 | none |  | Merge into `solar-loan-balloon-payment-trap-2026`, then stays closed |
| 36 | `solar-loan-vs-lease-problems` | 378 | none |  | Merge into `solar-loan-vs-solar-lease-which-is-harder-to-cancel`, then stays closed |
| 37 | `solar-ppa-problems` | 546 | UNVERIFIED_FEE_ARRANGEMENT ×2, UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Merge into `solar-ppa-cancellation`, then stays closed |
| 38 | `sunpower-system-not-working-legal-options` | 351 | BANKRUPTCY_OR_CLOSURE_ASSERTION ×1 |  | Merge into `sunpower-bankruptcy-solar-contract`, then stays closed |
| 39 | `adt-solar-cancellation-guide` | 482 | UNVERIFIED_COMPLAINT_OR_RATING_COUNT ×1 | UNVERIFIED_COMPLAINT_OR_RATING_COUNT | Stays closed: ADT page is under measurement until Dec 26 and this page overlaps it (indexable `adt-solar-complaints`). Also quarantined for an unsourced complaint count |
| 40 | `austin-solar-loan-too-high` | 396 | none |  | Stays closed: Thin city blog (396 words) overlapping the indexable Austin city page. Thin city templates caused the July penalty |
| 41 | `breakyoursolarcontract-how-it-works` | 1459 | GUARANTEED_OR_CERTAIN_RESULT ×1, BANKRUPTCY_OR_CLOSURE_ASSERTION ×1 | GUARANTEED_OR_CERTAIN_RESULT | Stays closed: Duplicates the indexable `/how-it-works` page. Quarantined for a guaranteed-result claim |
| 42 | `cancel-solar-contract-after-installation` | 615 | UNIVERSAL_CANCELLATION_RIGHT ×2, EXTENDED_RESCISSION_CLAIM ×1, UNVERIFIED_ATTORNEY_AUTHORSHIP ×1 |  | Stays closed: Overlaps `how-to-get-out-of-a-solar-contract`, `solar-contract-rescission-rights` and today's question-A article on cancelling after the 3-day window |
| 43 | `cancel-solar-contract-charlotte-nc` | 392 | FIXED_SAVINGS_OR_BUYOUT ×1 |  | Stays closed: canonical points to `/cancel-solar-contract/charlotte-nc`, a retired noindex city page (FL/retired-city rule) |
| 44 | `cancel-solar-contract-houston-tx` | 600 | UNIVERSAL_CANCELLATION_RIGHT ×1, EXTENDED_RESCISSION_CLAIM ×1 | EXTENDED_RESCISSION_CLAIM, UNIVERSAL_CANCELLATION_RIGHT | Stays closed: Duplicates the indexable `/cancel-solar-contract/houston-tx` city page. Quarantined for an extended-rescission claim |
| 45 | `cancel-solar-contract-jacksonville-fl` | 304 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Stays closed: canonical points to `/cancel-solar-contract/jacksonville-fl`, a retired noindex city page (FL/retired-city rule) |
| 46 | `cancel-solar-contract-orlando-fl` | 415 | none |  | Stays closed: canonical points to `/cancel-solar-contract/orlando-fl`, a retired noindex city page (FL/retired-city rule) |
| 47 | `cancel-solar-contract-portland-or` | 568 | none |  | Stays closed: canonical points to `/cancel-solar-contract/portland-or`, a retired noindex city page (FL/retired-city rule) |
| 48 | `cancel-solar-contract-seattle-wa` | 503 | FIXED_SAVINGS_OR_BUYOUT ×1 |  | Stays closed: canonical points to `/cancel-solar-contract/seattle-wa`, a retired noindex city page (FL/retired-city rule) |
| 49 | `cancel-solar-contract-tampa-fl` | 423 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Stays closed: canonical points to `/cancel-solar-contract/tampa-fl`, a retired noindex city page (FL/retired-city rule) |
| 50 | `cancel-solar-lease-san-antonio` | 437 | none |  | Stays closed: Thin city blog (437 words) overlapping the indexable San Antonio city page |
| 51 | `cancel-solar-loan-or-lease-early` | 461 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Stays closed: Thin (461 words). Overlaps the lease and loan pages above |
| 52 | `cancel-solar-panel-contract-complete-guide` | 464 | UNIVERSAL_CANCELLATION_RIGHT ×4, UNVERIFIED_FEE_ARRANGEMENT ×2 |  | Stays closed: Duplicates `how-to-get-out-of-a-solar-contract`. 4 universal-cancellation and 2 fee findings |
| 53 | `cancel-vivint-solar-contract` | 1386 | UNIVERSAL_CANCELLATION_RIGHT ×1 | UNIVERSAL_CANCELLATION_RIGHT | Stays closed: Vivint intent was deliberately consolidated: its canonical `/cancel-vivint-solar-solar-contract` and `vivint-solar-complaints-2026-cancellation-guide` both 301 to `how-to-get-out-of-a-solar-contract`. Reopening it would undo that. It had real demand in May (72 impr, pos 14.2), so add a Vivint H2 to the winner page instead. Quarantined |
| 54 | `colorado-springs-solar-complaints` | 306 | none |  | Stays closed: Thin city blog (306 words) |
| 55 | `el-paso-solar-contract-problems` | 330 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Stays closed: Thin city blog (330 words) |
| 56 | `florida-solar-contract-rights` | 1359 | UNIVERSAL_CANCELLATION_RIGHT ×1, FIXED_SAVINGS_OR_BUYOUT ×1 |  | Stays closed: Florida content stays noindex (FL rule). `/solar-contract-laws/florida` is quarantined |
| 57 | `get-out-of-solar-contract-by-state` | 571 | UNIVERSAL_CANCELLATION_RIGHT ×1, EXTENDED_RESCISSION_CLAIM ×1 |  | Stays closed: Duplicates the `/solar-contract-laws` hub. Extended-rescission finding |
| 58 | `get-out-of-solar-contract-fort-worth-tx` | 323 | none |  | Stays closed: canonical points to `/cancel-solar-contract/fort-worth-tx`, a retired noindex city page (FL/retired-city rule) |
| 59 | `goodleap-solar-loan-problems-contract-cancellation` | 1687 | UNVERIFIED_FIRST_PARTY_RESULT ×1, BANKRUPTCY_OR_CLOSURE_ASSERTION ×1, UNVERIFIED_FEE_ARRANGEMENT ×2, FIXED_TIMELINE ×1, FREE_EQUIPMENT_OR_PAYMENT_CLAIM ×1 |  | Stays closed: GoodLeap is frozen until Dec 24 and the topic is held by the two indexable GoodLeap pages. 6 findings, including a contingency line |
| 60 | `goodleap-vs-mosaic-solar-loan-comparison` | 194 | none |  | Stays closed: Thin (194 words). Touches GoodLeap (frozen) |
| 61 | `how-long-does-solar-cancellation-take` | 1308 | none |  | Stays closed: Clean (1,308 words) but its whole topic is a timeline, which the FIXED_TIMELINE guard exists to stop. Alternate #1 if a timeline can be framed from statutes only |
| 62 | `how-to-get-out-of-a-solar-contract-2026` | 713 | none |  | Stays closed: Year-stamped duplicate of the indexable `how-to-get-out-of-a-solar-contract` (the site's AI-search winner) |
| 63 | `i-was-lied-to-about-solar-savings` | 1230 | UNIVERSAL_CANCELLATION_RIGHT ×1 | UNIVERSAL_CANCELLATION_RIGHT | Stays closed: Duplicates the indexable `solar-savings-were-a-lie` and `solar-misleading-savings-claims`. Quarantined |
| 64 | `ion-solar-complaints-cancel-contract` | 450 | none |  | Stays closed: Thin (450 words). No primary sources. Alternate #6 if Utah demand shows up |
| 65 | `lumio-solar-bankruptcy-contract-help` | 1169 | FREE_EQUIPMENT_OR_PAYMENT_CLAIM ×3, UNVERIFIED_FEE_ARRANGEMENT ×2, FIXED_TIMELINE ×1 |  | Stays closed: Duplicates the indexable `lumio-chapter-11-homeowner-options`. Free-equipment and fee findings |
| 66 | `nevada-solar-contract-rights` | 1375 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Stays closed: Duplicates `/solar-contract-laws/nevada`, which stays quarantined (NV rule) |
| 67 | `phoenix-solar-scam-complaints` | 315 | none |  | Stays closed: Thin city blog (315 words) overlapping the indexable Phoenix city page |
| 68 | `riverside-solar-complaints` | 319 | none |  | Stays closed: Thin city blog (319 words) |
| 69 | `san-diego-solar-contract-exit-options` | 385 | none |  | Stays closed: Thin city blog (385 words) overlapping the indexable San Diego city page |
| 70 | `selling-house-with-solar-contract` | 2000 | none |  | Stays closed: Duplicates `/selling-house-with-solar` and three indexable selling-home articles |
| 71 | `selling-house-with-solar-lease` | 1450 | FIXED_TIMELINE ×1, FREE_EQUIPMENT_OR_PAYMENT_CLAIM ×1, UNVERIFIED_FEE_ARRANGEMENT ×1 |  | Stays closed: Duplicates `/selling-house-with-solar` and `selling-las-vegas-home-with-solar-lease-or-loan` |
| 72 | `solar-contract-cancellation-letter-template` | 1133 | none |  | Stays closed: Would compete with the `/free-cancellation-letter` tool page, and the topic invites the banned 'free letter' framing. Contains 'stop paying' phrasing |
| 73 | `solar-contract-help-i-dont-know-what-to-do` | 1181 | UNIVERSAL_CANCELLATION_RIGHT ×1 | UNIVERSAL_CANCELLATION_RIGHT | Stays closed: Overlaps `solar-contract-regret-what-to-do` and `you-did-nothing-wrong`. Quarantined |
| 74 | `solar-contract-low-income-homeowners` | 1169 | UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Stays closed: Persona page with overlap to `you-did-nothing-wrong`. Alternate #4 |
| 75 | `solar-contract-mental-health` | 1241 | BANKRUPTCY_OR_CLOSURE_ASSERTION ×1 |  | Stays closed: Persona page. Sensitive topic, so it would need careful sourcing (988 line, etc.) before it is worth it. Alternate #5 |
| 76 | `solar-contract-red-flags` | 383 | UNVERIFIED_DEALER_FEE ×1 |  | Stays closed: Thin (383 words). Duplicates `/solar-panel-scam` and `solar-fraud-warning-signs` |
| 77 | `solar-contract-red-flags-checklist` | 1305 | none |  | Stays closed: Duplicates `/solar-panel-scam` and `solar-fraud-warning-signs` |
| 78 | `solar-contract-red-flags-checklist-2026` | 1148 | none |  | Stays closed: Duplicates `/solar-panel-scam` and `solar-fraud-warning-signs` |
| 79 | `solar-contract-second-opinion` | 1395 | BANKRUPTCY_OR_CLOSURE_ASSERTION ×1, UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Stays closed: Overlaps `solar-contract-regret-what-to-do` and the booking CTA itself. Alternate #3 |
| 80 | `solar-fraud-warning-signs-you-missed` | 1781 | none |  | Stays closed: Duplicates the indexable `solar-fraud-warning-signs`. Single-H2 wall of text |
| 81 | `solar-lien-on-house-removal-guide` | 1028 | BANKRUPTCY_OR_CLOSURE_ASSERTION ×3, FIXED_TIMELINE ×1, FREE_EQUIPMENT_OR_PAYMENT_CLAIM ×1, UNVERIFIED_FEE_ARRANGEMENT ×1 |  | Stays closed: Historical GSC demand (pos 9.0, 54 impr, Sep to Nov) but the topic is held by the indexable `/solar-lien-removal`. The Nov 26 change log already decided not to promote it. Merge its best section into `/solar-lien-removal` instead |
| 82 | `solar-panel-scam-signs-and-solutions` | 522 | none |  | Stays closed: Duplicates `/solar-panel-scam`, which also receives the 301 from `solar-panel-scam-signs-what-to-do` |
| 83 | `solar-panels-not-working-legal-options` | 1305 | none |  | Stays closed: Duplicates `solar-system-underperforming` and `undersized-solar-system-legal-options` |
| 84 | `solar-panels-not-working-what-to-do` | 586 | none |  | Stays closed: Duplicates `solar-system-underperforming` |
| 85 | `solar-payments-too-high-help` | 430 | none |  | Stays closed: Duplicates the indexable `solar-payment-shock-help` |
| 86 | `solar-regret-what-to-do` | 418 | UNIVERSAL_CANCELLATION_RIGHT ×1, EXTENDED_RESCISSION_CLAIM ×1 |  | Stays closed: Duplicates the indexable `solar-contract-regret-what-to-do` |
| 87 | `solar-salesperson-lied-to-me` | 1351 | UNIVERSAL_CANCELLATION_RIGHT ×1, BANKRUPTCY_OR_CLOSURE_ASSERTION ×1 |  | Stays closed: Overlaps today's question-C article `can-i-report-a-solar-salesman-for-lying` and `solar-misleading-savings-claims` |
| 88 | `solar-system-underperforming-legal-options` | 471 | FIXED_SAVINGS_OR_BUYOUT ×1 |  | Stays closed: Duplicates the indexable `solar-system-underperforming` |
| 89 | `sunnova-contract-transfer-selling-home-2026` | 1161 | UNVERIFIED_COMPLAINT_OR_RATING_COUNT ×1, GUARANTEED_OR_CERTAIN_RESULT ×1, BANKRUPTCY_OR_CLOSURE_ASSERTION ×1 | BANKRUPTCY_OR_CLOSURE_ASSERTION, GUARANTEED_OR_CERTAIN_RESULT, UNVERIFIED_COMPLAINT_OR_RATING_COUNT | Stays closed: Overlaps the indexable Sunnova and selling-home pages. Quarantined with 3 issue codes |
| 90 | `tesla-solar-roof-cancellation-guide-2026` | 2078 | UNIVERSAL_CANCELLATION_RIGHT ×4 |  | Stays closed: Substantive (2,078 words), but the Tesla page is under measurement until Dec 26. Reopening it now would add a competing Tesla URL mid-test. Re-assess after Dec 26 |
| 91 | `texas-solar-contract-rights` | 1344 | none |  | Stays closed: Duplicates the indexable `/solar-contract-laws/texas` state page |
| 92 | `trinity-solar-complaints-cancel-contract` | 300 | none |  | Stays closed: Thin (300 words, 1 H2) |
| 93 | `tucson-solar-complaints-help` | 377 | none |  | Stays closed: Thin city blog (377 words) |
| 94 | `vivint-solar-complaints-texas` | 147 | none |  | Stays closed: Thin (147 words). Vivint consolidated |
| 95 | `vivint-solar-nrg-transition-contract-problems-2026` | 644 | UNVERIFIED_COMPLAINT_OR_RATING_COUNT ×2, UNIVERSAL_CANCELLATION_RIGHT ×1 |  | Stays closed: Same as `vivint-solar-nrg-transition-issues`. Also 2 complaint-count findings |
| 96 | `vivint-solar-nrg-transition-issues` | 1133 | none |  | Stays closed: Vivint consolidated (see `cancel-vivint-solar-contract`). The 'NRG' framing needs a primary-source check: Sunrun, not NRG, acquired Vivint Solar in 2020 (SEC filings) |
| 97 | `worst-solar-companies-2026-complaints-ratings` | 453 | UNVERIFIED_COMPLAINT_OR_RATING_COUNT ×2 |  | Stays closed: A ranked list of named companies built on complaint counts (2 findings). High defamation and trust risk for little gain |
| 98 | `adt-solar-complaints-2026` |  | n/a (301) |  | Stays closed: 301 source → `/blog/adt-solar-complaints` (reopening it means a redirect change) |
| 99 | `cancel-solar-contract-las-vegas-nv` |  | n/a (301) |  | Stays closed: 301 source → `/cancel-solar-contract/las-vegas-nv` (reopening it means a redirect change) |
| 100 | `cancel-solar-contract-miami-fl` |  | n/a (301) |  | Stays closed: 301 source → `/cancel-solar-contract/miami-fl` (reopening it means a redirect change) |
| 101 | `cancel-solar-contract-phoenix-az` |  | n/a (301) |  | Stays closed: 301 source → `/cancel-solar-contract/phoenix-az` (reopening it means a redirect change) |
| 102 | `cancel-solar-contract-san-diego-ca` |  | n/a (301) |  | Stays closed: 301 source → `/cancel-solar-contract/san-diego-ca` (reopening it means a redirect change) |
| 103 | `cancel-sunrun-contract` |  | n/a (301) |  | Stays closed: 301 source → `/blog/sunrun-solar-contract-cancellation-2026` (reopening it means a redirect change) |
| 104 | `cancel-sunrun-contract-after-installation-guide` |  | n/a (301) |  | Stays closed: 301 source → `/blog/sunrun-solar-contract-cancellation-2026` (reopening it means a redirect change) |
| 105 | `get-out-of-solar-contract-dallas-tx` |  | n/a (301) |  | Stays closed: 301 source → `/cancel-solar-contract/dallas-tx` (reopening it means a redirect change) |
| 106 | `get-out-of-solar-contract-denver` |  | n/a (301) |  | Stays closed: 301 source → `/cancel-solar-contract/denver-co` (reopening it means a redirect change) |
| 107 | `get-out-of-solar-contract-phoenix-az` |  | n/a (301) |  | Stays closed: 301 source → `/cancel-solar-contract/phoenix-az` (reopening it means a redirect change) |
| 108 | `goodleap-cancel-solar-loan-2026` |  | n/a (301) |  | Stays closed: 301 source → `/blog/goodleap-solar-loan-cancellation-hidden-fees-2026` (reopening it means a redirect change) |
| 109 | `goodleap-solar-loan-problems` |  | n/a (301) |  | Stays closed: 301 source → `/blog/goodleap-solar-loan-cancellation-hidden-fees-2026` (reopening it means a redirect change) |
| 110 | `goodleap-tila-violation-cancel-solar-loan` |  | n/a (301) |  | Stays closed: 301 source → `/blog/goodleap-solar-loan-cancellation-hidden-fees-2026` (reopening it means a redirect change) |
| 111 | `houston-solar-contract-problems` |  | n/a (301) |  | Stays closed: 301 source → `/blog/how-to-get-out-of-a-solar-contract` (reopening it means a redirect change) |
| 112 | `how-to-cancel-sunrun-contract-2026` |  | n/a (301) |  | Stays closed: 301 source → `/blog/sunrun-solar-contract-cancellation-2026` (reopening it means a redirect change) |
| 113 | `is-sunrun-going-out-of-business-2026` |  | n/a (301) |  | Stays closed: 301 source → `/blog/sunrun-solar-contract-cancellation-2026` (reopening it means a redirect change) |
| 114 | `solar-company-went-bankrupt` |  | n/a (301) |  | Stays closed: 301 source → `/blog/solar-installer-out-of-business` (reopening it means a redirect change) |
| 115 | `solar-company-went-out-of-business` |  | n/a (301) |  | Stays closed: 301 source → `/blog/solar-installer-out-of-business` (reopening it means a redirect change) |
| 116 | `solar-company-went-out-of-business-complete-guide-2026` |  | n/a (301) |  | Stays closed: 301 source → `/blog/solar-installer-out-of-business` (reopening it means a redirect change) |
| 117 | `solar-company-went-out-of-business-guide` |  | n/a (301) |  | Stays closed: 301 source → `/blog/solar-installer-out-of-business` (reopening it means a redirect change) |
| 118 | `solar-company-went-out-of-business-what-to-do` |  | n/a (301) |  | Stays closed: 301 source → `/blog/solar-installer-out-of-business` (reopening it means a redirect change) |
| 119 | `solar-panel-scam-signs-what-to-do` |  | n/a (301) |  | Stays closed: 301 source → `/solar-panel-scam` (reopening it means a redirect change) |
| 120 | `solarcity-contract-problems-tesla` |  | n/a (301) |  | Stays closed: 301 source → `/blog/tesla-solar-solarcity-complaints-cancel-2026` (reopening it means a redirect change) |
| 121 | `sunnova-bankruptcy-2026-what-homeowners-need-to-know` |  | n/a (301) |  | Stays closed: 301 source → `/blog/how-to-cancel-sunnova-solar-contract-2026` (reopening it means a redirect change) |
| 122 | `sunnova-bankruptcy-solar-contract` |  | n/a (301) |  | Stays closed: 301 source → `/blog/how-to-cancel-sunnova-solar-contract-2026` (reopening it means a redirect change) |
| 123 | `sunnova-bankruptcy-what-homeowners-can-do` |  | n/a (301) |  | Stays closed: 301 source → `/blog/how-to-cancel-sunnova-solar-contract-2026` (reopening it means a redirect change) |
| 124 | `sunnova-solar-contract-cancellation-after-bankruptcy` |  | n/a (301) |  | Stays closed: 301 source → `/blog/how-to-cancel-sunnova-solar-contract-2026` (reopening it means a redirect change) |
| 125 | `sunnova-solar-contract-transfer-problems` |  | n/a (301) |  | Stays closed: 301 source → `/blog/how-to-cancel-sunnova-solar-contract-2026` (reopening it means a redirect change) |
| 126 | `sunrun-solar-loan-vs-lease-cancellation` |  | n/a (301) |  | Stays closed: 301 source → `/blog/sunrun-solar-contract-cancellation-2026` (reopening it means a redirect change) |
| 127 | `sunrun-stock-homeowner-contract-rights` |  | n/a (301) |  | Stays closed: 301 source → `/blog/sunrun-solar-contract-cancellation-2026` (reopening it means a redirect change) |
| 128 | `tesla-solar-complaints-cancel-contract` |  | n/a (301) |  | Stays closed: 301 source → `/blog/tesla-solar-solarcity-complaints-cancel-2026` (reopening it means a redirect change) |
| 129 | `vivint-solar-complaints-2026-cancellation-guide` |  | n/a (301) |  | Stays closed: 301 source → `/blog/how-to-get-out-of-a-solar-contract` (reopening it means a redirect change) |
