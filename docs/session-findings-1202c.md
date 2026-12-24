# Session findings — 2 Dec 2026, third block

Everything after commit `920db81`. Read alongside
`docs/session-findings-1202b.md` and `docs/work-1202-session-state.md`.

## 1. THE STRUCTURAL FINDING: noindex pages hide live defects

This is the most important discovery of the day, and it happened three separate
times. Each one had the same shape:

**A page that is `noindex` is invisible to every guard, so it accumulates
defects that all fire the instant it becomes indexable.**

| page | defect hidden by noindex | who found it |
|---|---|---|
| `solar-contract-regret-what-to-do` | unsourced first-party track record ("We have helped countless people…") | batch audit, after indexing |
| `palmetto-solar-complaints` | metaTitle 76 chars (cap 70) + description ending mid-phrase | metaTitleTruncation + firstPartyClaims, after indexing |
| `pink-energy-bankruptcy-what-customers-can-do` | metaTitle 81 chars (cap 70) | metaTitleTruncation, after indexing |
| `freedom-forever-warranty-problems` | description ending mid-phrase | firstPartyClaims, after indexing |

Two structural causes:
1. `scripts/audit/verify-1202-batch.mjs` and `server/firstPartyClaims.test.ts`
   both **skip noindex pages by design**.
2. `scripts/audit-indexable-trust-claims.py` reads the **sitemap**, so a page is
   invisible to it right up until the moment it goes live.

**Mitigation built:** `scripts/assess-priority-articles.py` assesses named
noindex candidates against their **BUILT HTML** using the rules imported from
the live scanner. Run it before indexing anything.

**Calibration lesson (third time today):** the first version of that script ran
the patterns over the raw TypeScript source and produced **three critical
findings that do not exist in the rendered page**. The scanner operates on
visible text — that is what a reader and a regulator see. Evaluating source is a
different question with a different answer. **Always evaluate the built page.**

## 2. The 70-char fitter does not trim — it drops the brand suffix

`fitMetaTitle` at 76 and 81 chars did not cut mid-clause. It **removed the
trailing `| Solar Freedom`**, producing a shipped `<title>` that matched no
authored metaTitle at all. This is exactly why `metaTitleTruncation.test.ts`
asserts an **exact match** rather than a prefix relationship — a prefix check
would have passed both.

## 3. Paragraph rhythm: 17.6px → 28px (the owner's "crammed" complaint)

Measured with `scripts/shoot-articles.mjs`: **median paragraph gap was 18px**
while line-height *inside* a paragraph was 32px. **The gap between ideas was
smaller than the gap between lines** — that inversion is what makes a long
article read as a wall.

**The real rule is `client/src/index.css:333`, not the Tailwind classes.**
`.article-reading-content p { margin: 1.1rem 0; }` → `1.75rem 0`.

The component comment already said *"Tailwind Typography is not enabled in this
project"* — so every `prose-p:*` class in `ArticlePresentation.tsx` compiles to
**nothing**. The first fix edited those classes and the measurement **did not
move at all** (still exactly 17.6px). Only querying the live computed style and
working backwards from the number found the real rule. That edit was reverted
rather than left as dead code.

New tool: `scripts/diag-para-gap.mjs` — reads live computed margins and the gap
to the previous sibling.

Result: medianGap 18 → **28** on all four long articles.

## 4. Stop-payment scanner fires on warnings, not just violations

`FREE_EQUIPMENT_OR_PAYMENT_CLAIM` (CRITICAL) matches bare `stop payments` with
only two negative lookbehinds (`do not`, `not to`) and one sentence exemption
(`do not stop` / `not stop payments`). So it flagged:

- `"…a legal review can determine your options before you stop payments."`
- `"…and only stop payments if and when you have legal protection to do so."`

**Both sentences already warn against withholding payment.** Neither is wrong.
Fixed by **rewording to "keep paying until a professional tells you otherwise"**
— *not* by widening `should_skip()`, because every added exemption is a new way
for a real violation to pass, and rewording two sentences costs nothing while
leaving the guard at full strength.

## 5. A real bug in my own fix script, caught by running it twice

`scripts/fix-1202-priority-metas.py` v1 read the file **inside** the edit loop,
so with three edits to `batch8.ts` the **last write clobbered the first two**
while reporting "5 field(s) rewritten". Only three survived.

**Caught by the idempotency check** — the second run should have reported five
`ALREADY` lines and instead reported three `FIXED`, which is impossible if the
first run had worked. Fixed by grouping edits per file and reading each file once.

**Rule: always run a fix script twice. The second run is the test.**

## 6. Guard counts after this block

- `npx tsc --noEmit` — clean
- `npx vitest run` — **99 files, 933 passed, 3 skipped**
- `node scripts/trust-governance-audit.mjs` — passed
- `node scripts/audit/verify-1202-batch.mjs` — **22/22**
- `node scripts/calibrate-first-party-pattern.mjs` — **33/33**
- Change log — **66 entries**, 22/22 sync tests

## 7. Indexable set

**67 blogSlugs** (was 46 at the start of the day), sitemap **107 URLs**.
Build: 583 pages, 196 blog posts.

Six added in this block, all covering the owner's named priority companies:
`pink-energy-bankruptcy-what-customers-can-do`,
`pink-energy-bankruptcy-homeowners`, `loanpal-solar-loan-complaints`,
`palmetto-solar-complaints`, `freedom-forever-warranty-problems`,
`solar-credit-score-fears`.

## Still open

1. **73 clean never-assessed articles** not yet indexed.
2. **`bakersfield-solar-not-worth-it` (249w), `cancel-solar-contract-atlanta-ga`
   (226w), `cancel-solar-contract-boston-ma` (208w), `mesa-az-solar-loan-problems`
   (249w), `solar-contract-assignment-without-consent` (165w)** — THIN, need enriching.
3. **43 of 61 indexable articles have zero image/video/stat-block sections.**
4. **8 articles flagged WALL** (paragraph run > 3), worst is
   `what-happens-if-i-stop-paying-solar-loan` at run=9.
5. **Audio narration** for more articles — pipeline proven on one.
6. **Video per article** — `videoUrl` field wired, renders automatically.
7. Las Vegas ramp-up; `/free-cancellation-letter` experiment.
8. **Do NOT claim ranking/traffic/appointment improvement before 5 Dec 2026.**
