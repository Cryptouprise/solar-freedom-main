# Session findings — 2 Dec 2026, second half

Everything found and fixed after commit `e184ec3`. Read alongside
`docs/work-1202-session-state.md`.

## 1. Published SEO scaffolding — a NEW defect class

Found by writing a scanner against the **built** output, then reading the served HTML.

Five indexable articles were publishing the SEO mechanism itself to readers:

| article | what was published | fix |
|---|---|---|
| `las-vegas-solar-contract-trouble` | H2 "Search Intent This Page Captures" + 5 quoted keyword strings, one of which was **"stop paying solar loan Nevada"** | both deleted |
| `tampa-solar-scam-questions` | H2 "Keywords This Page Targets" + 5 quoted keyword strings | both deleted |
| `orlando-solar-regret` | H2 "Long-Tail Keywords This Article Is Built For" + 5 quoted keyword strings | both deleted |
| `miami-solar-problems-help` | H2 "The Real Miami Search Intent" | heading renamed, paragraph kept verbatim |
| `bakersfield-solar-not-worth-it` | H2 "Search Intent Gold" | heading renamed, paragraph kept verbatim |

**Why no existing guard caught it:** the claim scanners look for factual/legal
assertions; the duplication audit looks for similarity *between* articles;
the snippet guards read only meta fields. Scaffolding is none of those.

**The guard found a fifth instance the hand sweep missed.** The audit's heading
pattern required the word "keyword" adjacent to "this page", so
"Long-Tail Keywords This Article Is Built For" slipped past the manual pass.
The proximity-based guard caught it on its first run.

**Calibration note (important):** the guard's first version fired on 20+ clean
pages because real articles legitimately quote short phrases ("Free Solar",
"unfair or deceptive acts", "loss aversion"). Quoting a phrase is not the
defect — publishing an adjacent *list* of search phrases is. The signal is now
proximity (≤120 chars apart) plus a run of ≥3.

**Trap avoided:** the first `add-visual-breaks-1202.py` run aborted at its
confinement check because 3 records in the same file had *legitimately* been
edited earlier the same day. The fix is an explicit `ALLOWED_PRIOR_CHANGES`
set that names each prior change. **The abort was correct behaviour** — it
prevented a partial write, since the file write happens after the check.

## 2. Audio narration — new capability, first article shipped

- `ArticleAudioPlayer` added to **both** render paths in `BlogPost.tsx`
  (database branch and static-fallback branch). The first attempt added it to
  only the database branch, so the one article with audio was the one article
  that could not show it.
- New optional `BlogPost` fields: `audioUrl`, `audioTitle`, `audioDuration`,
  `videoUrl`, `videoTitle`, `videoDescription`, `videoThumbnail`.
- Prerender reads `audioUrl`/`audioTitle` from source and **carries them through
  `buildMetaMap`** — omitting that step was why the first audio build emitted
  no `<audio>` at all despite the data being present.
- `preload="none"` so audio is not fetched until play.
- Native `<audio controls>` chosen over a custom player: accessible, no JS to fail.
- First narration: `las-vegas-solar-contract-trouble`, 103s.
  WAV 4,839,000 B → MP3 1,239,021 B @ 96 kbps mono.
- Published URL (verified HTTP 206, `audio/mpeg`):
  `https://breakyoursolarcontract.com/manus-storage/public/las-vegas-solar-contract-trouble_142689de.mp3`
- **Upload path convention:** `manus-upload-file --webdev <file>` →
  `manus-storage/public/<name>_<hash>.<ext>`. The URL must include `/public/`;
  without it CloudFront returns 403.

**Voice note:** `generate_speech` rejected the name "Sarah". Use a catalog voice
or omit; `language_code: "en-US"` works.

## 3. Measured spacing — the owner's "crammed together" complaint, quantified

`scripts/shoot-articles.mjs` now measures the real container (`.article-content`).
The first version's selector matched nothing and reported `words:0` for every
article — which reads as "the pages are empty" when it actually meant "the
selector was wrong". Same failure mode as the `[a-z-]+` regex that hid every h2.

| article | words | paras | h2 | medianGap | CTA blocks |
|---|---|---|---|---|---|
| you-did-nothing-wrong | 1407 | 36 | 4 | 18px | 2 |
| solar-contract-regret-what-to-do | 1312 | 29 | 6 | 18px | 2 |
| momentum-solar-complaints | 1373 | 31 | 5 | 18px | 2 |
| what-happens-if-i-stop-paying-solar-loan | 1504 | 38 | 6 | 18px | 2 |
| titan-solar-power-complaints | 393 | 10 | 2 | 18px | 1 |
| las-vegas-solar-contract-trouble | 347 | 9 | 3 | 75px | 1 |

The long articles have a **median paragraph gap of 18px**. Las Vegas reads 75px
because it has stat-blocks between its paragraphs. So the longest articles are
the tightest — worth raising the paragraph spacing on long-form pages.

## 4. CTA box printed the same sentence twice

The inline article CTA rendered `{subtext}` above the buttons **and** a hardcoded
footnote reading "Request a review. Options depend on your dependence..." — the
identical sentence, because every caller passes that string.

Fixed to: "No cost, no obligation. We will tell you if we cannot help."

**Found by screenshotting, not by reading source.** Both copies are legitimate
in isolation and only collide at render time.

## 5. Meta description ended mid-sentence

`momentum-solar-cancel-contract` shipped a description ending on
"understand your legal rights" with no period. 140 chars, so never truncated —
the sentence was authored without punctuation.

**Two failed attempts before it worked:** the same sentence fragment also
appears in the **Tesla Solar** record in the same file, so a record-scoped slice
picked the wrong one and reported 0 matches. Fixed by anchoring on the full
unique line. This is the third time this session that a fragment-level anchor
was ambiguous while a line-level anchor was not.

## 6. Change log schema facts (cost a full retry)

- `evidence` and `reasoning` are **strings**, not arrays. `reasoning.length > 80`
  is a **character** count.
- The Markdown mirror must contain the literal labels **`**Changed:**`**,
  **`**Why:**`** and **`**Verified:**`**.
- Any `class` appearing more than once in the log **requires**
  `preventsRecurrence` on the new entry. `content` and `conversion` are both
  already recurring.
- No bare `"` inside any string value.
- Title < 120 chars. Evidence needs a number AND a date.

Now **63 entries**, 22/22 sync tests pass.

## 7. Validation state

- `npx tsc --noEmit` — clean
- `npx vitest run` — **99 files, 933 passed, 3 skipped, 0 failed**
- New guard `server/noPublishedScaffolding.test.ts` — 3/3 pass
- Build pre-renders 583 pages, `dist/public` 26.8 MB

## Still open

1. **73 clean never-assessed articles** not yet indexed.
2. **3 thin articles held back:** `palmetto-solar-complaints` (207w),
   `freedom-forever-warranty-problems` (201w), `loanpal-solar-loan-complaints` (172w).
3. `solar-credit-score-fears` — 1 critical finding, then indexable.
4. **Audio for more articles** — pipeline proven; owner can supply NotebookLM
   audio or we generate it. 60 remaining indexable articles have no narration.
5. **Video per article** — `videoUrl` field now exists and
   `ArticleVideoAttachment` already renders YouTube/Vimeo/file URLs. Owner asked
   about making special videos per article.
6. **Long-form paragraph spacing** — median gap 18px on the longest articles.
7. Las Vegas ramp-up (10–20 bankrupt installers with Vegas customers).
8. `/free-cancellation-letter` experiment (KPI is form submissions; no scheduler exists).
9. **Do NOT claim ranking/traffic/appointment improvement before 5 Dec 2026.**
