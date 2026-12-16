# Sprint proposals — queued 16 Dec 2026 (proposals first, nothing shipped)

Three items were queued for the next sprint with the instruction **"additive only,
proposals first."** Nothing in this document has been implemented. Each item carries the
measurement that justifies it, so the decision is based on a number rather than a hunch.

---

## Proposal 1 — City-page de-templating, sample of 10 (CA/TX first)

**The problem, measured.** Chase reported that clicking several city pages shows "the same
picture with a green header, same title." The build confirms the structural cause: **302
city pages are generated from one template**, and only **27 are indexable**. The other 275
ship `noindex, follow` precisely because they do not carry enough distinct value to be
worth indexing.

**What already exists (do not duplicate it).** Sprint 1215 added `localQuestions` — three
sourced local questions with official citations — to **8 indexable city pages**: Phoenix,
Denver, Houston, Los Angeles, Dallas, Cincinnati, San Diego (via
`shared/priority-city-content.json`) and **Austin** (via `shared/city-faq.json`). All 8
render a `FAQPage` schema block, verified in the built output on 16 Dec 2026. **This is
already the pattern the proposal asks for**, which is why the sample should extend it
rather than invent a second mechanism.

**Proposal.** Extend the existing `localQuestions` mechanism to **10 more city pages**, in
this order:

- **Texas first (4):** San Antonio, plus three city pages whose state law page is already
  strong (the Texas state page carries §1806.156 and the 1806.155 lender linkage).
- **California second (6):** San Francisco, San Jose, Santa Ana, Bakersfield, Fresno,
  Sacramento — chosen because California has the deepest source material on the site
  (CSLB bond claims, CSLB licensing, CCPA) and a dedicated CSLB article already live.

**Per page, the additive change is:** 2–3 verified local facts (each with its own official
source URL, read and dated) plus one long local question answered in explicit parts.

**Why this order.** Texas and California city pages already sit inside the approved
indexable set, so this is **additive to pages that are allowed to rank** — it does not
change any indexability decision and does not touch the 275 noindex pages. That keeps it
inside the standing guardrail.

**Cost/risk.** Low. One data file plus the renderer that already exists. No URL, canonical
or robots change. Each fact must be read from a primary source on the day, which is the
real cost — roughly 2–3 hours of source work for 10 pages.

**Not proposed:** de-templating the hero image per city. Chase raised the duplicated-image
complaint, but a per-city hero is a larger asset and layout change; the local-facts block
addresses the substance (the page actually answers something local) rather than the
appearance. Recommend doing facts first, then re-reading whether the images still matter.

---

## Proposal 2 — E-E-A-T author layer for money pages

**The problem.** The December 2026 core update explicitly rewards demonstrated experience
and trust. The money pages currently carry a **source-check credential strip** but no
persistent author or reviewer identity.

**What already exists (do not duplicate it).** `BlogPost` already has a **`heroCredential`**
field (`client/src/data/blog.ts`), documented as: *"an article answering a legal or
contract question benefits from saying who checked it and what it is not."* It renders in
the article hero, above the fold, beside the case-review CTA. It is **opt-in per article on
purpose**, so adding it never alters a page mid-experiment.

**Proposal.** Do **not** add a new author system. Instead:

1. **Define one named editorial identity** — the entity that checks claims. This is a
   business decision for Chase, not a technical one: it needs a real name or a real role
   ("the Solar Freedom contract-review team"), because a fake byline is a Quality Rater
   liability and contradicts the site's own honesty rules.
2. **Add an `author` / `reviewedBy` structured-data layer** to the money pages only,
   pointing at that identity, with `sameAs` links to the real Facebook and YouTube
   profiles already used sitewide.
3. **Extend `heroCredential`** to every money page with a consistent, factual sentence —
   the existing wording on the Sunrun and other pages is the model.

**Why not more.** An author *page* with a biography is the usual next step, but it needs
real credentials to be honest. Proposing it now would push toward inventing authority,
which the owner's rules forbid. Start with the identity plus structured data, measure, then
decide whether a bio page earns its place.

**Cost/risk.** Low technical cost, **requires one decision from Chase** (the named
identity). No URL or indexability change.

---

## Proposal 3 — Speed on top pages

**Measured 16 Dec 2026**, headless Chromium, `/blog/goodleap-solar-loan-cancellation-hidden-fees-2026`:

| Metric | Desktop | Mobile |
|---|---|---|
| TTFB (server) | 0.56 s | 0.53 s |
| First Contentful Paint | **1.45 s** | **1.08 s** |
| DOMContentLoaded | 3.45 s | 3.21 s |
| Load event | **3.45 s** | **3.21 s** |
| Transfer | 253 KB | 262 KB |

**Reading.** The server and the first paint are fast — **FCP is inside target on both
devices**, because the article text is pre-rendered into the HTML (15,765 characters of
real content sit inside `#root` before any script runs). What misses the target is the
**load event at ~3.2–3.4 s**, and the cause is a single render-blocking bundle:

- `/assets/index-*.js` — **816 KB**
- `/assets/index-*.css` — **213 KB**
- **No `modulepreload` / `preload` hints** in the document head

**Proposal (in order of leverage per unit of risk):**

1. **Add preload hints** for the main JS and CSS. Lowest risk, no code change to the app,
   and it starts the download earlier in the pre-render shell.
2. **Code-split the blog bundle.** The build already warns that chunks exceed 500 KB
   (`blog-dEoJhFVS.js` is 2.1 MB, `CityPage-RM8wVx7d.js` is 1.2 MB). Blog articles do not
   need the city-page or Mermaid weight. Route-level splitting is the standard fix and is
   already flagged by the bundler.
3. **Check whether Mermaid must ship on article pages.** The earlier `costUsd.toFixed`
   crash traced to `mermaid-*.js`, so that bundle is loading on pages Chase browses.
   Mermaid is a diagram renderer — if no article on a given route draws a diagram, that
   weight is pure cost.

**Why this is worth doing even though FCP passes.** The owner's standing rule is that
people must not bounce. A 3.4 s load on a 816 KB bundle is the kind of thing that hurts
mobile users on real networks more than it hurts this sandbox measurement. It is also
**cheap and additive** — no content, URL or indexability change.

**Not proposed:** removing the client-side app in favour of a pure static site. That is a
large architectural change and the pre-render shell already delivers the SEO-critical
content.

---

## Sequencing recommendation

If all three proceed: **3 → 1 → 2**. Speed first because it is the cheapest and affects
every page; de-templating second because it is the largest content lift and the mechanism
already exists; the author layer last because it is blocked on one decision from Chase.
