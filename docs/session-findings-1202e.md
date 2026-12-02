# Session findings — 2 Dec 2026, fifth block

Everything after commit `c7a3c6d`. Read alongside `session-findings-1202d.md`.

## 1. THE FINDING: dead related links were silently swapping readers' next steps

`getRelatedPosts` in `client/src/data/blog.ts` resolves each `relatedSlug`, drops
any that does not exist, and then pads the shortfall **from the top of the
`blogPosts` array**:

```js
const fallback = blogPosts
  .filter(post => !selectedSlugs.has(post.slug))
  .slice(0, count - related.length);
```

That padding is **positional, not topical**. So a dead `relatedSlug` never shows
up as a broken link — which is exactly why it survived review. What it does
instead is replace the reader's next step with an unrelated article.

**This is the mechanism behind the owner's repeated complaint that the site keeps
showing him the same four or five pages.**

## 2. Measured, 2 Dec 2026

Across the 67 indexable articles, the renderer produced **201 related slots and
13 of them (6.5%) were filled by that fallback**.

| dead slug | declared by | status |
|---|---|---|
| `solar-contract-red-flags-and-scams` | **11 indexable articles** | 301 → unrelated page |
| `solar-lien-removal` | 1 | **404** |
| `selling-house-with-solar` | 1 | **404** |

The eleven included **`loanpal-solar-loan-complaints`, `palmetto-solar-complaints`
and `freedom-forever-warranty-problems`** — three of the brands the owner named as
the top commercial priority.

A guard test then found **7 more in noindex articles**: `goodleap-solar-loan-hidden-dealer-fees-2024`
(×2), `solar-lien-removal`, `selling-house-with-solar`, `solar-loan-help`,
`adt-solar-complaints-cancellation-guide`, `solar-lease-vs-loan-vs-ppa`.

**After both passes: 0 dead relatedSlugs across all 196 posts; 0 filler slots out
of 201.**

## 3. The concentration problem this exposed

Even with every link resolving, the related blocks are badly concentrated:

| slug | related slots occupied |
|---|---|
| `how-to-get-out-of-a-solar-contract` | **36 of 201** |
| `solar-contract-rescission-rights` | 27 |
| `solar-company-went-bankrupt` (not indexable) | 13 |
| `solar-payments-too-high-help` (not indexable) | 12 |

And **42 of the 67 indexable articles appear in no related block at all** — no
internal link equity, no reader path into them. Not fixed yet; recorded as the
next internal-linking job.

## 4. The measurement tool that replaced the buggy ones

Three separate regex parsers produced confidently wrong counts in this session.
All are now superseded by **`scripts/load-articles.mjs`**, which bundles the data
modules with esbuild and imports the **real parsed objects** — the same objects
the app renders. No regex, no quote-style assumptions, no record-boundary slicing.

Every number in this document comes from that loader. **Use it instead of writing
another parser.**

## 5. CORRECTED LIBRARY NUMBERS — the earlier figures were wrong

Restricted to the 67 indexable articles, from parsed objects:

| metric | corrected | earlier claim | why the earlier figure was wrong |
|---|---|---|---|
| zero body visuals | **47** | 58 | DOM-scraped count included the 11 shadowed articles, where the live page rendered the stale DB copy rather than the static one |
| longest paragraph run > 3 | **8** | 55 | the 55 came from the same DOM scrape, reading the stale import |
| body words < 250 | **18** | 5 | the earlier check only looked at a shortlist, not the whole set |
| fewer than 2 h2 | **4** | 2 | same |

**Cross-check: source and live DOM now agree on which articles have body visuals.**
That agreement is itself the proof that the DB-precedence fix from the previous
block worked — before it, the two disagreed on eleven articles.

## 6. The priority-brand articles are the real blocker

The owner's stated #1 commercial priority is *"Freedom Forever and Pink Energy and
all these other big ones, and anybody that still has an active LoanPal loan."*
Those exact articles are **stubs**:

| slug | body words | h2 | visuals |
|---|---|---|---|
| `loanpal-solar-loan-complaints` | **147** | 2 | 0 |
| `freedom-forever-warranty-problems` | **189** | 1 | 0 |
| `palmetto-solar-complaints` | **193** | 1 | 0 |

They also carried the dead related link, and their `faq` arrays are already good.
**These three are the highest-value writing work on the site** and are now the
top of the queue. A 147-word page cannot rank and cannot carry a reader.

## 7. Guard added

`server/relatedSlugsResolve.test.ts` — 3 tests:

1. Every `relatedSlug` resolves through `getBlogPost`.
2. The three known-dead slugs stay dead-free, named individually so a
   reintroduction produces an explanation rather than a count.
3. Every indexable article declares at least 3 related slugs, so a padded slot
   cannot reappear unnoticed.

**Injection proof recorded: 2 of 3 failed against the pre-fix data; 3 of 3 pass
after.** The failure output is the evidence — it listed
`how-to-get-out-of-solar-lease-2026 -> solar-lien-removal` and
`-> selling-house-with-solar` among the seven noindex cases.

## Still open

1. **Three priority-brand stubs** to rewrite (LoanPal, Freedom Forever, Palmetto).
2. **42 indexable articles with no inbound related link**; related-block
   concentration (36 slots on one page).
3. **47 of 67 indexable articles have zero body visuals.**
4. **18 articles under 250 words.**
5. **4 articles with fewer than 2 h2.**
6. Audio on 1 of 67; video field unused everywhere.
7. Las Vegas ramp-up; `/free-cancellation-letter` experiment.
8. **Do NOT claim ranking/traffic/appointment improvement before 5 Dec 2026.**
