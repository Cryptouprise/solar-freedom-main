# Session findings — 9 December 2026

Working notes for this block. Kept in the repo so the next session does not have
to re-derive verified facts or re-discover the defects found here.

---

## 1. Migration to the new Webdev management system

- Project directory `/home/ubuntu/solar-freedom`, project
  `manus-resource://manus-webdev/project/wdp_94d8f295fd3ce64756da1c91`.
- The legacy dev server was stopped by the migration. Two stale `tsx watch`
  processes were still alive but nothing was listening on 3000.
- **The declared dev command must be `pnpm exec tsx watch server/_core/index.ts`,
  not `NODE_ENV=development tsx watch server/_core/index.ts`.** The bare `tsx`
  form fails with `tsx: command not found` and exit code 127 because the
  platform runs the command without the project's `node_modules/.bin` on PATH.
  `pnpm exec` resolves it.
- Declared via `webdev.config` `PUT runtime/dev-commands` with
  `{"name":"web","command":"pnpm exec tsx watch server/_core/index.ts","port":3000}`.
  `GET runtime/dev-commands` for logs; `POST runtime/dev-commands` to
  start/stop/restart.
- There is **no `.env`** — secrets are platform-injected. `.env.example` lists
  the expected server-only keys.
- Legacy GitHub mirror is **connected**: `MANUS_GITHUB_MIRROR_REPO=Cryptouprise/solar-freedom-main`,
  branch `main`. After each checkpoint push, run
  `git push "$MANUS_GITHUB_MIRROR_URL" HEAD:"$MANUS_GITHUB_MIRROR_BRANCH"` from
  the project directory. Never print the URL or its token, never store it in Git
  config or remotes, and **do not use the stale `user_github` remote** left by the
  previous tools.
- `publishing.auto_publish` is `true` (the owner's continuing authorization).
- `logoUrl` is still missing from a root `app.config.ts` — the file does not
  exist. Add it before the next checkpoint if a durable logo URL is available.

---

## 2. Defect found and fixed this block — the blog hub dropped 5 articles

**Measured 9 Dec 2026.** `buildInternalLinks` in `scripts/prerender.p3.txt` capped
the `/blog` hub at a hard **60** links while the linkable article set had grown to
**64**. The hub silently omitted the last five in list order:

1. `nevada-net-metering-tier-which-one-am-i`
2. `nevada-solar-payment-before-permission-to-operate`
3. `nevada-solar-survey-price-increase-new-cancellation-window`
4. `selling-las-vegas-home-with-solar-lease-or-loan`
5. `solar-negotiators-closed-fresno-central-valley-homeowners` (published today)

Nothing failed. No test went red. The dropped items were the **newest** in list
order, so every future article would have been dropped on publication day.

**Why it matters:** `/blog` is the crawl entry point for the library. A cap
smaller than the set orphans the tail — the same class of defect as the 36-orphan
measurement from 2 Dec, one layer up (the content was fine, the cap was wrong).

**Fix:** cap is now `LINK_INDEX.blogs.length + HUB_LINKS.length`. Built hub now
carries **64 unique article links**; all five recovered.

**Guard:** `server/internalLinks.test.ts` gained a 5th test that reads the
**built** hub and fails if any linkable article is absent. Injection-proven: with
the pre-fix cap restored it failed listing exactly those five slugs; after restore
all 5 tests pass.

**Measurement script:** `scripts/debug-hub-cap.mjs` prints the linkable count
against the cap and the dropped tail.

---

## 3. New page published — Solar Negotiators

Slug: `solar-negotiators-closed-fresno-central-valley-homeowners`
URL: `https://breakyoursolarcontract.com/blog/solar-negotiators-closed-fresno-central-valley-homeowners`

### Verified facts (all read 9 Dec 2026)

| Fact | Value |
|---|---|
| Announced closure | 18 Nov 2026 |
| Chapter 7 petition filed | 30 Nov 2026 |
| Case number | 1:26-bk-15144 |
| Court | U.S. Bankruptcy Court, E.D. Cal., Fresno division |
| Judge | Jennifer E. Niemann |
| Debtor | Solar Maintenance Pros, Inc., 4603 W. Jennifer Ave., Fresno, CA 93722, dba Solar Negotiators |
| Debtor's counsel | Riley C. Walter, Fresno |
| Interim Ch. 7 trustee | Irma Edmonds (amended notice entered 1 Dec 2026) |
| Meeting of creditors | 28 Dec 2026, 12:00 pm, by Zoom |
| Claims bar date | **None published as of 9 Dec 2026** — say so, do not guess |
| CSLB licence | 1021919, issued 20 Dec 2016, expires 31 Dec 2026, status current and active |
| Bond | $25,000, American Contractors Indemnity Company, bond no. 100333798, effective 1 Jan 2023 |
| Qualifying-individual bonds | two, cancellation date 2 Jan 2027 |
| Workers' comp | Redwood Fire and Casualty, policy SOWC773161, 19 Jun 2026 – 19 Jun 2027 |
| Affected homeowners | "thousands" per KMPH/FOX26, 18 Nov 2026 — no precise number exists |

### Sources used (all linked in the article)

- Bankruptcy docket: https://www.bkalerts.com/recent-bankruptcy-cases/california-eastern-bankruptcy-court/1:26-bk-15144/bankruptcy-case-solar-maintenance-pros-inc
- CSLB licence record: https://www.cslb.ca.gov/1021919
- CSLB complaint guide: https://www.cslb.ca.gov/consumers/filing_a_complaint/Complaint_Against_Licensed_Contractors.aspx
- KMPH/FOX26, 18 Nov 2026: https://kmph.com/news/local/fresno-solar-company-solar-negotiators-shutting-down-after-15-years-pursuing-bankruptcy
- GV Wire, 18 Nov 2026: https://gvwire.com/2026/11/18/fresno-based-solar-negotiators-to-close-its-doors-cites-industry-conditions/
- The Business Journal, 18 Nov 2026: https://thebusinessjournal.com/fresno-solar-negotiators-chapter-7/

### Deliberately NOT claimed

- Any specific number of affected homeowners beyond the reported "thousands".
- Any claims deadline (none is published).
- That the bond will pay out, or how much.
- That the licence status is settled — it expires 31 Dec 2026 and carries a
  qualifying-person note (classifications may be removed if the qualifying person
  is not replaced by 31 Jan 2027).
- That anyone's contract is cancellable.
- Any first-party outcome.

### Competitors on this event

`orphanedsolarhelp.com/installers/solar-negotiators` and
`matchwatt.com/owners/orphaned-systems/` rank with a referral form and no primary
sources. `solarpanelexit.com/solar-negotiators-bankruptcy/` and
`californiasolarexit.com/solar-negotiators-fresno-bankruptcy-california` also
cover it. Our differentiator: the dated docket record, the licence and bond
numbers, and the two California routes that survive a closure.

---

## 4. Infographic asset

- Source: `/home/ubuntu/webdev-static-assets/diagrams/solar-negotiators-fresno.html`
- Rendered PNG: same directory, `.png` — **1600×2120px** (800 CSS px at
  `deviceScaleFactor: 2`), 409 KB. Matches the approved `exit-path-v2.png`
  convention exactly (1600 wide).
- Uploaded URL: `https://breakyoursolarcontract.com/manus-storage/public/solar-negotiators-fresno_1d0ff022.png`
- **Never commit the PNG into the repo.** It lives in
  `/home/ubuntu/webdev-static-assets/`.
- Render command: `node scripts/render-infographic.mjs <in.html> <out.png> 800 2600`

---

## 5. Traps hit this block (do not repeat)

1. **The `!` shell trap again.** `node -e "…!x.has()…"` inside a double-quoted
   `bash -c` produces `bash: !redirected.has: event not found`. Write the script
   to a file instead. A diagnostic script (`scripts/debug-hub-cap.mjs`) now
   exists for the hub-cap question, so it does not need re-deriving.
2. **A replace-the-anchor inbound-link script deletes the original paragraph.**
   The first version of `scripts/add-solar-negotiators-inbound-links.py` replaced
   the anchor block with only the new block, leaving `content:` followed by a bare
   `{`. Both modules stopped parsing. The fix is to **re-emit the anchor verbatim
   and append the new block after it**. The script now calls
   `scripts/verify-parse.mjs` before reporting success.
3. **`apply_patch` needs the file read first.** Editing `scripts/prerender.p2.txt`
   failed with "Please read the file content … before making any edits" until the
   file had been read in this session.
4. **`llms-full.txt` is generated.** Adding a blog slug to `index-eligibility.json`
   is not enough on its own — `server/seo-delivery.test.ts` fails until
   `node scripts/generate-llms.mjs` runs. It is part of `pnpm build`, so run the
   full build, not just `node scripts/prerender.mjs`.
5. **The trust-claim scanner reports 40 pre-existing findings across 19 pages.**
   These are NOT new. The new page has 0 findings. A finding is a remediation
   lead, not a legal conclusion, and several are known false positives from the
   scanner's sentence splitting (for example a sentence containing "do not stop
   payments" still matching because the guard phrases are
   `do not stop` / `not stop payments`).

---

## 6. Still open

- `logoUrl` in a root `app.config.ts`.
- Sunrun cannibalization (`cancel-sunrun-solar-contract-before-installation` at
  pos 9.9 vs `sunrun-solar-contract-cancellation-2026` at pos 10.4 for the same
  query).
- The 15 thin articles (<250 words) and the remaining 24 orphans.
- Audio/video inside articles: **1 article has audio, 0 have an in-body `video`
  field.** `ArticleVideoAttachment` exists only in the DB render branch.
- Las Vegas ramp-up beyond Titan.
- The GoodLeap 14-day experiment from the 9 Dec research brief has not been
  started. Baseline Nov 10–Dec 8: 21 clicks / 2,217 impressions / 0.95% CTR /
  position 8.0. KPI at 14 days (check 24 Dec): CTR ≥ 1.2%, clicks ≥ 26,
  position ≤ 9.
- `docs/article-standard.md` has been updated with the 800px rule, the
  `slice(0, 3)` related-block behaviour and the hub-coverage rule.
