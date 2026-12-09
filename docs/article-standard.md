# Article Standard

Every article we publish has two jobs, and a page that only does the first one is
a failure even if it ranks.

1. **Get found.** Rank in Google and get cited by AI answer engines.
2. **Be usable as a sales asset.** The same article gets pasted into a follow-up
   email, texted as a link, or sent to a homeowner who went quiet. If it cannot be
   used that way, it is not finished.

Owner's words, 2 Dec 2026: *"we need to start making sure that when we write
things, it's so well-written, and I mean everything, the copy, the spacing, the
pictures. It is carefully thought out so that we can use these articles in emails
that we send, in text messages that we send... we're mapping out the journey
specifically and on purpose. I feel like we've always been writing articles just
to write them."*

---

## 1. The journey rule

An article is one step in a sequence, not a standalone essay. Every article must
answer two questions a reader actually has, in this order:

**"What would I do about this myself?"** — Give the DIY path honestly and
completely. The documents to pull, the office to file with, the letter to send,
the deadline that matters. A reader who does it themselves should be able to. This
is what makes the page credible and what makes it quotable by AI engines.

**"What if I want help?"** — Then, and only then, offer the free 15-minute case
review. Never withhold the DIY answer to force a call. Withholding it is what makes
a page read as a lead trap, and a lead trap does not get cited, linked or shared.

### Required ending sequence

Every article ends with these three blocks, in this order:

1. **The DIY recap.** A short list of what the reader can do this week without us.
   Use the `list` section type.
2. **The next step in the journey.** One contextual link to the article that
   answers the reader's *next* question — not a random related post. See section 4.
3. **The booking block.** The free 15-minute case review. It already renders
   automatically at the end of every article (`ArticleBookingBlock`), so the
   author's job is only to make sure the copy above it does not contradict it.

## 2. The sales-asset rule

Before an article is considered done, it must pass this test:

> Could a salesperson text this link to a homeowner who stopped answering, with no
> extra explanation, and would the homeowner feel helped rather than pitched?

Practical consequences:

- **The opening paragraph must stand alone.** It is what shows in a text message
  preview, an email preview, and a Google snippet. It must name the problem and
  the reader's situation in the first sentence.
- **The title and meta description must be forwardable.** No internal shorthand,
  no "Part 3", no "2026 update".
- **No dead ends.** A reader who arrives from a text message has no context. They
  must be able to get the whole picture and one obvious next click from that page.
- **No unverifiable numbers.** A homeowner forwarding this to a spouse, or an
  attorney reading it, must not find a claim we cannot source. This is also the
  rule that keeps the site out of another spam-penalty event.

## 3. Visual variety rule

The owner has said, more than once, that articles read as *"a bunch of paragraphs
shoved together"* and that nobody would read or click them.

Measured 2 Dec 2026 across the article library: **272 paragraph sections against 0
images and 0 videos.** The renderer supports both, and neither is used. That is
the defect.

Measured 9 Dec 2026, after the first fixes: **1 article carried a narration audio
file and 0 carried an in-body `video` field**, so the library is still almost
entirely text. The paragraph-to-visual ratio improved only where infographics were
added by hand. Treat any article with no visual break as unfinished.

### Image sizing rule (measured, not guessed)

Design infographics at **800px wide** and render at `deviceScaleFactor: 2`, which
produces a 1600px PNG. The article body column is 768px at a 1440px viewport, so
an 800px design lands at roughly 0.96 scale and 13–14px body text stays legible.

The first infographic was designed at 1600px and scaled by 0.48, which rendered
19px text at 9px and was unreadable. `scripts/render-infographic.mjs` now prints
the effective on-screen size of the smallest text so this cannot pass unnoticed:

```
node scripts/render-infographic.mjs <input.html> <output.png> 800 2600
```

Never commit the PNG into the repository. Upload it with
`manus-upload-file --webdev <file>` and reference the returned
`https://breakyoursolarcontract.com/manus-storage/public/<name>` URL.

### Related-article rule

`getRelatedPosts` in `client/src/data/blog.ts` **slices `relatedSlugs` to the
first three and then pads any shortfall positionally from the top of `blogPosts`.**
Two consequences that are easy to get wrong:

- Only the **first 3** `relatedSlugs` of any article ever render. Entries 4+ are
  dead weight unless they exist to serve the inline-link graph.
- If an article declares fewer than three, the remaining slots fill with whatever
  happens to sit at the top of the library, which produces unrelated "related"
  links rather than none.

The prerender's own related-article selection is separate: it ranks curated slugs
first and then scores remaining candidates by shared slug tokens
(`relatedArticles` in `scripts/prerender.p3.txt`), taking five.

### Blog hub coverage

`/blog` is the crawl entry point for the library, so the hub must link to
**every** linkable article. The cap in `buildInternalLinks`
(`scripts/prerender.p3.txt`) is sized to `LINK_INDEX.blogs.length` rather than a
fixed number. Measured 9 Dec 2026: a hard cap of 60 against 64 linkable articles
silently dropped five articles from the hub, including three Nevada pages and the
newest article. `server/internalLinks.test.ts` now asserts hub coverage against
the built HTML and is injection-proven against the pre-fix cap.

### What the renderer supports

| Type | Renders as | Required fields |
|---|---|---|
| `image` | Full-width image with caption | `src`, `alt`, optional `caption` |
| `video` | Inline player | `src`, optional `poster`, `caption` |
| `stat-block` | 2–4 column stat cards | `stats: [{value, label}]` |
| `h2` / `h3` | Section headings | `content` |
| `callout` | Amber box, for the key takeaway | `content` |
| `warning` | Red box, for a real risk | `content` |
| `list` | Arrowed list, for steps | `items[]` |
| `quote` | Pull quote | `content`, `author`, `verification` — **suppressed entirely unless verification evidence exists** |

### Minimums per article

- **At least 2 `h2` sections.** A single wall of text is not acceptable.
- **At least 1 visual break** (`image`, `video`, or `stat-block`) in the first half
  of the article, before the reader has to scroll a full screen of prose.
- **No more than 3 consecutive `p` sections** without a heading, list, callout,
  image, video or stat-block between them.
- **At least 1 `list`** giving the reader concrete steps. Steps are what people
  screenshot and what AI engines quote.

## 4. Internal linking rule

Links are chosen for the reader's journey, not for SEO plumbing.

- The **next-step link** answers the reader's next question. If the article is
  "my installer went bankrupt", the next question is "so who do I pay, and what
  happens if I stop?" — not "solar tax credit basics".
- Every article must link to at least one **conversion page**
  (`/free-cancellation-letter`, `/how-it-works`, `/calculator`, `/compare`).
  This is enforced by `server/conversionLinks.test.ts` at 45 of 45.
- `relatedSlugs` must resolve. A slug that does not exist is a dead link. The
  Titan article shipped with `solar-contract-red-flags-and-scams`, which is not
  defined anywhere in the repository.

## 5. Follow-up cadence (sales use)

The reason the article standard matters commercially. When a homeowner says "call
me back tomorrow at 3" and then does not answer:

**Do not simply call again and do nothing.**

| Step | Timing | Action |
|---|---|---|
| 1 | 15 min before the promised call | Text: *"You asked me to follow back up — I'll give you a call in 15 minutes."* |
| 2 | At the promised time | Call. |
| 3 | No answer | Email, not another call. Short, with one obvious button. |
| 4 | In that email | One-sentence description of what we do, a booking button, and one article link that answers their specific situation. |
| 5 | From the article | The reader continues the journey on their own terms — DIY path first, help offered second. |

The article is the payload that makes step 3 and 4 useful instead of nagging. That
is why "usable in an email" is a publishing requirement and not a nice-to-have.

### Email template shape

```
Subject: the reader's own situation, in their words

One sentence: what happened to them and that it is not their fault.
One sentence: what we actually do — validate whether there is a case, and
              present real options, including keeping the system.

[Book a 15-minute call]      <- single button, the only ask

If you want to understand the details first:
<article link> — <one line on what it answers>

If you would rather handle it yourself, that article also lists the exact
steps and the office to file with.
```

## 6. Pre-publish checklist

- [ ] Opening paragraph stands alone and names the reader's situation
- [ ] DIY answer given fully, before any offer of help
- [ ] At least 2 `h2` sections
- [ ] At least 1 visual break in the first half
- [ ] No 3 consecutive paragraphs without a break
- [ ] At least 1 `list` of concrete steps
- [ ] Next-step link answers the reader's next question
- [ ] At least 1 conversion-page link
- [ ] Every `relatedSlugs` entry resolves to a real article
- [ ] Every number is sourced, and the source is recorded
- [ ] No claim from the critical class: payment stops, guaranteed outcomes,
      universal cancellation rights, first-party results, attorney authorship
- [ ] `metaTitle` ≤ 70 characters and survives `fitMetaTitle` unchanged
- [ ] `metaDescription` ≤ 160 characters
- [ ] 3–8 meta keywords, drawn from a query the page can actually rank for
- [ ] Passes the full validation gate
