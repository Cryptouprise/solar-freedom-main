# Session findings — 2 Dec 2026, fourth block

Everything after commit `ef2a381`. Read alongside `session-findings-1202c.md`.

## 1. THE BIGGEST DEFECT FOUND ALL DAY: stale DB rows shadowed live articles

**Eleven indexable articles existed in BOTH the `blogPosts` table and the static
data files, and the database row won at render time.**

The code even documented it as intentional: *"A published database post
deliberately overrides its static predecessor."* The intent was to let an
approved Blog Studio edit take over an article. The effect was different.

Those rows are a **pre-rebuild import**. Measured 2 Dec 2026:

| slug | DB chars | static chars | ratio |
|---|---|---|---|
| `adt-solar-complaints` | 4,169 | 14,215 | 0.29 |
| `tesla-solar-solarcity-complaints-cancel-2026` | 4,041 | 11,598 | 0.35 |
| `sunrun-solar-contract-cancellation-2026` | 5,926 | 14,398 | 0.41 |
| `goodleap-solar-loan-cancellation-hidden-fees-2026` | 6,179 | 14,418 | 0.43 |
| `how-to-cancel-sunnova-solar-contract-2026` | 5,847 | 12,708 | 0.46 |
| `freedom-forever-solar-bankruptcy-…-2026` | 6,939 | 13,754 | 0.50 |
| `sunrun-complaints-california` | 8,572 | 16,384 | 0.52 |
| `how-to-get-out-of-a-solar-contract` | 6,310 | 11,735 | 0.54 |
| `new-jersey-solar-contract-rights` | 4,431 | 8,008 | 0.55 |
| `cancel-sunrun-solar-contract-before-installation` | 6,410 | 11,181 | 0.57 |
| `blue-raven-solar-complaints` | 8,317 | 12,259 | 0.68 |

**Consequences.** The customer saw the short, older copy. The prerendered HTML
that Google indexes held the current one. On `blue-raven-solar-complaints` the
live page rendered **0 of 8 headings** and 57 paragraphs with no heading at all.

**This explains a complaint the owner made repeatedly** — that articles read as
an undifferentiated wall. The page was not rendering the article. It was
rendering a July/August import. **Every improvement made to those eleven
articles since the rebuild was invisible to readers.**

## 2. The first fix was wrong, and measurement killed it

The obvious rule is "the DB row wins when it is newer." Implemented it, and it
**kept the stale copy.** Reason:

> All eleven shadowing rows carry the **identical** `updatedAt` of
> `2026-11-26 05:22:51`.

That is **one bulk write, not eleven editorial decisions**, and it is later than
every static `publishDate`. **A timestamp cannot distinguish a real edit from a
stale re-import.**

Replaced with an explicit `APPROVED_DB_OVERRIDES` list (empty today). A database
override is an editorial act and should be recorded as one.

**Result:**

| slug | before | after |
|---|---|---|
| `blue-raven-solar-complaints` | 0 of 8 headings | **8 of 8** |
| `adt-solar-complaints` | 7 of 12 | **12 of 12** |
| `sunrun-solar-contract-cancellation-2026` | 7 of 9 | **9 of 9** |

Files: `shared/articlePrecedence.ts`, `client/src/pages/BlogPost.tsx`,
`server/articlePrecedence.test.ts` (6 tests; injection proof recorded — pre-fix
condition fails 1, restored passes 6).

## 3. The blog LIST page already preferred the static article

`client/src/pages/Blog.tsx` filters `!staticSlugs.has(p.slug)`. So the card
showed the current article and the page showed the stale one. **The two
disagreed, and nobody could see it without opening both.**

## 4. Prerender vs live: the measurement tool that found it

`scripts/diag-prerender-vs-live.mjs` takes headings that exist only in the static
file and checks for them in (a) the built HTML and (b) the live DOM. When those
two disagree, the indexed text and the visible text disagree.

**This is the tool that should have existed from the start.** It is the only
check in the suite that compares what a crawler sees against what a customer
sees.

## 5. Visual asset technique — measured, not guessed

**The lesson: design at the DISPLAY width, not at a large canvas.**

Article body images display at **768px** on a 1440px viewport. Measured:

- A 3,120px Mermaid export scales by **0.246**. Its 46px node labels rendered at
  **11px** on screen — unreadable. Caught by screenshotting the live page, not by
  reading the design.
- An HTML infographic built at 1,600px scaled by 0.48 and its 19px body text
  rendered at **9px**.
- The same infographic built at **800px** displays at 768px (scale 0.96), so
  13-14px text renders at **13px**. Readable.

**Mermaid cannot do this job for in-article images.** Its exports are always
wide, its `themeVariables.background` is ignored by the renderer, and label
sizing is not controllable enough. **HTML rendered to PNG is the right tool** —
full control of type size, and the palette matches the site's dark theme.

Tooling: `scripts/render-infographic.mjs`. It measures the document and sizes the
viewport to fit, so there is never a dead band at the bottom of the image.

**Why these assets matter beyond looks:** every image in the library was an
Unsplash photo, which is the same photo any competitor can use. A decision
infographic built from the article's own logic is **unique to this site**, it is
the part a reader screenshots, and it is the part an AI answer engine quotes.

Assets live in `/home/ubuntu/webdev-static-assets/diagrams/` (outside the repo).
Upload with `manus-upload-file --webdev`, serve from
`https://breakyoursolarcontract.com/manus-storage/public/<name>`.

## 6. Corrected measurement of the visual gap

Earlier counts were produced by buggy parsers and were wrong twice:

- First attempt sliced from one `slug: "` to the next `slug: "` — but the next
  record used single quotes, so the slice ran through several articles and
  credited the hub article with 4 images and 2 stat-blocks **it does not have**.
- Second attempt cut each record at `faq:` — but most records declare `faq:`
  **before** `content:`, which wiped the body entirely.

**Truth, agreed by two independent parsers and the live DOM: 58 of 67 indexable
articles have zero body visuals.** Not 43, not 60.

Also corrected: **55 of 67 have a paragraph run longer than 3** (live DOM), which
is worse than the earlier 8 WALL-flagged articles suggested. Worst offenders:
`blue-raven-solar-complaints` (run 28 before the precedence fix),
`sunlight-financial-solar-loan-complaints` (10),
`how-to-file-a-complaint-against-solar-company-attorney-general` (10),
`what-happens-if-i-stop-paying-solar-loan` (9),
`service-finance-solar-loan-problems` (9).

## 7. Ranking vs CTR — do not confuse the two

`how-to-get-out-of-a-solar-contract` has the most impressions of any zero-visual
article: **594 impressions, 1 click, 96 queries.** It looks like a CTR failure.
It is not.

**583 of its 594 impressions are at position >10.** At those positions the
expected clicks are **1.6**; it earned 1. That is a **ranking** problem, and no
amount of imagery or title rewriting fixes it. `cancel-sunrun-solar-contract-before-installation`
is the same shape: 286 impressions, 72 at position ≤10, 214 beyond.

Contrast `sunrun-complaints-california`: 143 impressions, 50 at position ≤10,
expected 1.1 clicks, earned 1. **Nothing wrong with that page's CTR.**

**Rule: always split impressions by position band before concluding anything
about CTR.** Tool: `scripts/inspect-page-queries.mjs`.

## 8. Group-level comparison (small but honest)

Across 67 indexable articles: **3,189 impressions total**. Articles with visuals
hold 58.3% of impressions at 3.77 clicks per 1,000; zero-visual articles hold
41.7% at 2.25 clicks per 1,000. Directionally consistent with visuals helping,
**but the sample is far too small to claim a cause.** Recorded as an observation,
not a result.

## Still open

1. **58 of 67 indexable articles have zero body visuals.** Two done
   (`how-to-get-out-of-a-solar-contract`, `cancel-sunrun-solar-contract-before-installation`).
2. **55 articles have a paragraph run longer than 3.**
3. **73 clean never-assessed articles** not yet indexed.
4. **5 THIN articles** (<250w) and **2 FEW-H2** articles.
5. **Audio narration** for more articles — pipeline proven on one.
6. **Video per article** — `videoUrl` field wired, renders automatically.
7. Las Vegas ramp-up; `/free-cancellation-letter` experiment.
8. **Do NOT claim ranking/traffic/appointment improvement before 5 Dec 2026.**
