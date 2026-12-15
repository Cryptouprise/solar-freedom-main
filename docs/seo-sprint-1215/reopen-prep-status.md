# Reopen prep: status of the top 10 "reopen after rewrite" articles

Chief (Claude Code sprint), 15 Dec 2026. Branch `seo/sprint-1215-reopen-prep`.
Source: decision card `docs/seo-sprint-1215/reopen-decision-card.md` (branch `seo/sprint-1215-reopen-card`), §4 rows #1–#10.

**Nothing here changes indexability.** All 10 pages are still `noindex, follow` in the build and absent from the sitemap and `llms` files (verified on the built `dist/public` output). `shared/index-eligibility.json`, robots, redirects, canonicals and slugs are untouched. Chase has not decided. When he says YES, each flip is one JSON line (below).

## Gate results (all 10 PASS)

Gate: `python3 scripts/reopen-prep/scan-reopen-candidates.py <slug>`.
- **Claim rules:** imports the 14 launch-gate rules straight from `scripts/audit-indexable-trust-claims.py` (critical and high).
- **Owner rules:** stop-paying wording (negated forms too), "free … letter", contingency, no-upfront, "in our experience" and other first-party claims, and fixed ranges like "30–90 days".
- **Runtime check:** the page must not trip the `suppressUnverifiedFirstPartyClaims` runtime suppressor.
- **Article standard:** checks from `docs/article-standard.md`:
  - 40–60-word answer first
  - at least 2 H2s, at least half of them questions
  - a visual in the first half
  - no more than 3 `p` sections in a row
  - a DIY recap list at the end
  - at least 4 FAQs
  - at least 3 linked external citations
  - a conversion-page link
  - internal links and `relatedSlugs` only to indexable, non-redirected articles
  - metaTitle ≤ 70 characters, metaDescription ≤ 160

Run on 15 Dec 2026 after the final commits: exit 0 for all 10.

| # | Slug | Commit | Gate | Answer words | Body words | H2 (question) | Linked sources | Merged in (read-only, stays noindex) |
|---|---|---|---|---|---|---|---|---|
| 1 | `solar-contract-cancellation-cost` | 44f14f8 | PASS (0 findings) | 53 | 1,418 | 8 (8) | 6 | none |
| 2 | `cancel-freedom-forever-contract` | 8568b15, 14c22e3 | PASS (0) | 60 | 1,541 | 6 (6) | 4 | `freedom-forever-solar-contract-problems` |
| 3 | `how-to-get-out-of-solar-lease-2026-complete-guide` | b7c0f6d | PASS (0) | 52 | 1,459 | 8 (8) | 8 | `how-to-get-out-of-solar-lease-2026`, `solar-lease-cancellation` |
| 4 | `freedom-forever-complaints-nevada` | 392959a, 14c22e3 | PASS (0) | 60 | 1,266 | 5 (5) | 6 | none |
| 5 | `solar-loan-balloon-payment-trap-2026` | 9e8bf32 | PASS (0) | 54 | 1,191 | 6 (6) | 6 | `solar-loan-balloon-payment-trap` |
| 6 | `mosaic-solar-loan-problems-bankruptcy-guide` | 31c3550 | PASS (0) | 58 | 1,471 | 8 (8) | 6 | `mosaic-solar-loan-cancellation-guide-2026` |
| 7 | `sunpower-bankruptcy-solar-contract` | 84cdb5b | PASS (0) | 56 | 1,209 | 8 (8) | 5 | `cancel-sunpower-contract`, `sunpower-system-not-working-legal-options` |
| 8 | `solar-contract-and-divorce` | 70e4162 | PASS (0) | 53 | 1,410 | 6 (6) | 5 | none |
| 9 | `solar-panels-damaged-my-roof` | c5896cf | PASS (0) | 53 | 1,292 | 9 (9) | 3 | none |
| 10 | `solar-panel-removal-who-pays-when-you-cancel` | badb3b9 | PASS (0) | 57 | 1,308 | 7 (7) | 5 | none |

Meta keywords for all 10 were added to `shared/page-meta-keywords.json` (447209a). That's metadata only.

### What was removed across the set
- **Payment, fee and result claims:** every "stop paying" or "stop making payments" line (FAQ headings now read "What happens if you fall behind…?"), every contingency, no-upfront and "pay nothing" line, and every "in our experience", "we can often cancel" and $0-cancellation promise.
- **Timelines:** fixed ranges such as "30–90 days" and "3–12 months".
- **Unsourced numbers:**
  - #1: the four buyout and payoff ranges and the stat-block
  - lease guide: the success-rates section
  - Mosaic: the BBB count and "thousands of CFPB complaints"
  - SunPower: the 600k-customer and $2B figures
- **Legal errors:**
  - #3 said TILA applies to a lease. It now cites the Consumer Leasing Act and Reg M, with the 2026 threshold and stated conditionally.
  - Universal "you can cancel for any reason" lines are now conditional, citing 16 CFR 429.1 or NRS 598.98216 / 598.982149.

### Sources: how they were checked
Each writer fetched every cited page and confirmed it says what the article says. On 15 Dec, `curl` returned 200 for 39 of the 45 cited URLs. The other six return bot-blocks to `curl` but were read by the writers' fetch tool: SEC EDGAR, PacerMonitor, NAAG, SunStrong `/sunpowersupport/`, Solar Power World (all 403/429).

## Open items to check before (or at) the flip
1. **Freedom Forever (#2, #4):** the case facts come from a PacerMonitor listing plus the already-indexed `freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026` page. That page gives: Ch. 11 filed 15 Apr 2026, Del. No. 26-10522, converted to Ch. 7 on 7 Aug 2026, claim bar date 16 Oct 2026. The rewrites were aligned to it (14c22e3). Ideally swap the PacerMonitor link for the claims-agent or court docket link.
2. **Mosaic (#6) and SunPower (#7):** the Kroll/Epiq claims-agent sites and PACER blocked automated fetches. Company-status facts are therefore cited to secondary sources: an SEC 8-K, Davis Polk deal summaries, and a Solar Power World report. SunPower's exact petition date is written as "early August 2024" because it couldn't be verified. Someone with a browser should add the docket links. Also confirm whether SunStrong services *purchased* (loan or cash) SunPower systems. The article says to confirm from your own billing and doesn't assert it.
3. **Nevada (#4):** NRS 598.98216 and 598.982149 carry 2023/2025 amendment notes. The article tells readers to check the version in force on their signing date, but someone should confirm the effective dates. **Chase decides** whether the FL/NV noindex rule covers NV *blog* articles (8 are already indexable). Until he does, #4 should not be flipped.
4. **Balloon (#5):** 26 U.S.C. 25D now ends the credit for expenditures after 31 Dec 2025 (P.L. 119-21), checked against Cornell and the IRS FAQ. The IRS credit page says "placed in service"; the article follows the statute and FAQ wording ("expenditures").
5. **Visuals:** each article has a sourced stat-block in the first half and keeps its existing hero image. No new infographic, audio or video was made. The card's "one visual" bar is met, but these pages would benefit from a NotebookLM video before batch 1 if time allows.
6. **Commit trailers:** some writer commits carry a "Claude Sonnet 5.5" co-author line instead of "Opus 5.5". They are cosmetic and were not rewritten, so the branch history stays intact.

## The flip, when Chase says YES

### Step 1: `shared/index-eligibility.json` → `blogSlugs`
The list is not alphabetical, so append before the closing `]`. Add a comma after the current last entry. The exact lines for all 10:

```json
    "solar-contract-cancellation-cost",
    "cancel-freedom-forever-contract",
    "how-to-get-out-of-solar-lease-2026-complete-guide",
    "freedom-forever-complaints-nevada",
    "solar-loan-balloon-payment-trap-2026",
    "mosaic-solar-loan-problems-bankruptcy-guide",
    "sunpower-bankruptcy-solar-contract",
    "solar-contract-and-divorce",
    "solar-panels-damaged-my-roof",
    "solar-panel-removal-who-pays-when-you-cancel"
```

Card batching (≤ 5 per week, no earlier than **29 Dec**, after the Dec 24 GoodLeap and Dec 26 Blue Raven/ADT/Tesla checks):
- **Batch 1** (card's suggestion): #1 `solar-contract-cancellation-cost`, #2 `cancel-freedom-forever-contract`, #3 `how-to-get-out-of-solar-lease-2026-complete-guide`, #4 `freedom-forever-complaints-nevada` (only if Chase clears NV blogs; otherwise swap in #5), #8 `solar-contract-and-divorce`.
- **Batch 2:** #5, #6, #7, #9, #10.

None of the 10 is in `trustQuarantine`, so no quarantine entry needs removing. That step only applies to card picks #16–#18.

### Step 2: same commit as the flip
- **#3 only:** `server/statePageVocabulary.test.ts:103-116` asserts that `how-to-get-out-of-solar-lease-2026-complete-guide` is still noindex (`expect(isIndexable(slug)).toBe(false)`). It will fail on the flip. Drop that slug from that test's list. The test also forbids linking it from the California state page, so keep that assertion or move it deliberately.
- Rebuild (`pnpm build`), which regenerates the sitemap and `llms`. Confirm `index, follow` on the flipped pages.
- Re-run `python3 scripts/reopen-prep/scan-reopen-candidates.py <slugs>` and `python3 scripts/audit-indexable-trust-claims.py`. With the pages now in the sitemap, the launch-gate audit covers them too.
- Add a CHANGE-LOG line with `measureAfter` = flip date + 28 days. Before the flip, Manus runs `node scripts/gsc-page-trend.mjs` plus a query check, per the 26 Nov rule.

### Step 3: after the flip
Card #3 says to link the lease guide from the generic `how-to-get-out-of-a-solar-contract` page once it's indexable. That page isn't frozen. The link wasn't added now because linking to a noindex page wastes crawl equity, the rule `statePageVocabulary.test.ts` enforces.

## Validation on this branch (15 Dec 2026)
- `npx tsc --noEmit`: clean.
- `pnpm build`: exit 0. Only a date stamp changed in `llms-full.txt`, and it was reverted.
- `npx vitest run` (full suite): 105 files passed, 1 skipped; 978 tests passed, 4 skipped.
- Keyword and SEO tests re-run after the keyword commit: 48/48 passed.
