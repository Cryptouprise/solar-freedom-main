# 40 hours to move breakyoursolarcontract.com: the ranked plan

Written by Chief on 15 Dec 2026 for Chase, Manus (JARVIS) and the Claude Code sprint. This is a plan only. Nothing in it has been published.

## Where we start (page dimension, honest numbers)
- Site, 1 Nov to 10 Dec 2026: **118 clicks, 18,301 impressions, 0.64% CTR**. That is about 3 clicks a day, at an average position of about 13 (`docs/LEARNING-LOG.md`, "Standing baselines").
- 28 pages rank on page 1 or 2 and hold **15,490 impressions for 104 clicks**. Moving them up one CTR band is the largest lever we have. Using the site's own CTR bands, it is worth roughly **+740 to +1,386 clicks a month**. That is a ceiling, not a forecast.
- The AI-answer surface is a different set of pages. `how-to-get-out-of-a-solar-contract` sits at position **28.4** in classic search but is the **#4** page in generative-AI clicks. Question-shaped, answer-first pages win there, which is why Chase made PAA/AEO the priority.
- Inventory: **196 blog slugs** in `client/src/data/blog*.ts`, but only **69 are indexable** (`shared/index-eligibility.json`), so 127 sit noindex under trustQuarantine. The sitemap has **65 /blog/ URLs**, 27 city slugs and 3 state-law pages (TX/CA/AZ).
- Schema already ships: Article (Organization author, citations, datePublished/dateModified), FAQPage built from `meta.faq` and capped by MAX_FAQ_ITEMS, BreadcrumbList, Organization/WebSite, and City WebPage/Place/FAQPage. **No HowTo anywhere. No Person author or reviewer.**

## Guardrails that apply to every item (Dec 2 owner work order)
1. Changes are additive and surgical. **No slug changes, no redirects, no indexability, noindex, robots or sitemap-eligibility changes.** Each of those needs a separate decision card for Chase.
2. **Do not touch:** the GoodLeap page (frozen until **24 Dec**), or the Blue Raven, ADT and Tesla pages (measured until **26 Dec**). That includes adding links *on* those pages. Links *to* them from other pages are fine.
3. FL/NV pages stay noindex. Don't restore the ~276 retired city pages.
4. Copy rules: never write "stop payments" or "stop paying" (the legacy slug `what-happens-if-i-stop-paying-solar-loan` is never used as visible anchor text). Cancellation letters are "templates and options", never free. No outcome guarantees. Every fact carries a primary-source citation (statute, CFR, regulator page, court docket). No copied content.
5. The December core update **had not started as of 14 Dec**. No mass publishing. Ship new articles in batches of no more than 5 per week, and don't rewrite measured pages mid-update.
6. Nobody claims a ranking or traffic gain before its like-for-like window closes. Every change gets a `measureAfter` date and a line in `docs/CHANGE-LOG.md`.
7. The quality bar is the article standard (`docs/article-standard.md`): answer-first 40–60 word opening, DIY path before the offer, a visual break, a DIY recap, one "next question" link, and the booking block. If a salesperson couldn't text the link to a quiet homeowner, the article isn't done.

## The ranked work (40 h total)

| # | Work item | Hours | Owner | Expected impact | Guardrail notes |
|---|---|---|---|---|---|
| 1 | Review and publish today's six sprint branches (§A) | 3 | Manus review + publish, Chief verifies live | Unblocks everything else. Publishing has been the bottleneck since Dec 9 | Publish one checkpoint at a time. The site 404s for about 7 minutes per deploy (LEARNING-LOG, 14 Dec), so check `infra/overview` before panicking |
| 2 | GSC Request Indexing for every new URL plus Fresno and CSLB (§H) | 0.5 | **Chase** (GSC UI) | Cuts discovery lag (Fresno was still "unknown to Google" on 14 Dec) | Requests only. No sitemap-eligibility edits |
| 3 | Question-article program: 15 drafted today, then about 19 more over 4 weeks (§B) | 10 | Claude Code drafts, Manus publishes, Chief reviews live | The main AEO/PAA lever. Each answer-first page is a candidate for PAA, AI Overview and Perplexity citations. Read results at 28 days | Max 5 a week while the core update runs. Grep existing slugs first. Cite primary sources. Register each article in `blog.ts`, the prerender list, `index-eligibility.json` and `page-meta-keywords.json`, or it ships invisible or noindex (handoff 1214) |
| 4 | Featured-snippet rewrites on non-frozen pages at positions 5–15 (§C) | 6 | Claude Code, Manus publishes | Moves page-1-lower pages into the snippet or top 3. At the 8–12 band to 3–5 band, CTR goes from 1.0% to 7.0% | One page per commit, each with its own measureAfter. Answer block and H2s only. Titles change only under item 7 |
| 5 | Internal-link hubs: a "Questions homeowners ask" hub plus three cluster hubs (§E) | 4 | Claude Code | Crawl path and topical authority for the new questions. Fixes the orphans (24 found Dec 9) | A new hub URL is additive, which is allowed. No links added on the four frozen or measured pages |
| 6 | Local pages, indexable states only (§F) | 4 | Claude Code drafts, Chase approves any new city | Cincinnati drew 5 AI clicks on 18 impressions. Local question blocks lift CA/TX/AZ/CO/OH pages | Never FL/NV. No restoring retired cities. No identical templates (Chase: "don't make them look identical") |
| 7 | CTR title/meta tests, 3 at a time (§D) | 2 | Claude Code writes, Chief schedules | +0.3 to 1 percentage point CTR on tested pages. Measured, not claimed | One variable per page. Record the before snippet and measureAfter (+28 days). `metaSnippet.test.ts` forbids trailing ellipses |
| 8 | Schema gaps (§G) | 3 | Claude Code | Cleaner entity and Q/A parsing for AI engines. Rich-result eligibility is limited (see §G) | Mark up only text that's visible on the page (`shared/faq-policy.json`). Validate with `scripts/verify-jsonld-faq.mjs` |
| 9 | Digital PR and backlinks (§J) | 3 | Chase (outreach approval), Manus/Claude Code (assets) | The domain's real ceiling. Position 13 to 5 on competitive pages usually needs referring domains | No paid links, no link exchanges at scale. Nothing goes to attorney prospects without Chase |
| 10 | Sister-site interlinking, for the 2–3 sister sites found today (§I) | 2 | Claude Code drafts the link map, Chase approves | Modest referral and relevance boost when the links are contextual | Contextual, editorial links only. No sitewide footers, no reciprocal grids (Google spam policy: link schemes) |
| 11 | Daily scorecard: GSC page dimension plus `scope=generativeAi` | 1.5 | Manus automation, Chief reads | Lets us prove or kill each item. Without it, everything above is a guess | Reconcile dimension totals to the date total first. Categorize AI clicks, never add them |
| 12 | Decision card: reopen the 127 noindexed articles that are worth it | 1 | Chief writes, **Chase decides** | Potentially the cheapest new-impression pool: existing URLs, already written | **An indexability change. Chase approval required.** Rewrite to pass the claim scan first |
| | **Total** | **40** | | | |

## §A. Branches arriving today (all from `main` at 1cac7ce)
- `seo/sprint-1215-plan`: this plan and the Manus message. Docs only.
- `seo/sprint-1215-questions-a`, `-questions-b`, `-questions-c`: five new question articles each (themes A, B, C below).
- `seo/sprint-1215-links-schema`: link-graph fixes for retired or noindex URLs, snippet and schema improvements on existing non-frozen pages, and an `llms-full.txt` refresh.
- `seo/sprint-1215-cslb-image`: replaces the Fresno infographic that the CSLB bond page reuses by mistake with a real CSLB bond-claim graphic.
- Merge order: cslb-image, then links-schema, then questions-a, -b and -c, rebuilding between each. The question branches all edit `blog.ts`, `index-eligibility.json`, `page-meta-keywords.json` and the prerender list, so expect trivial conflicts there. Keep both sides.

## §B. Question-article targets (exact titles)
Every title below was checked against the 196 existing slugs and isn't a duplicate. **Today** marks the drafter's candidate list. Each drafter picks its final 5 and records them in `reports/questions-{a,b,c}.md`, so treat those reports as the source of truth.

**Theme A: cancel, rescission and contract terms**
1. Can I cancel a solar contract after 3 days? (**Today, A**)
2. What is the FTC Cooling-Off Rule, and does it cover solar? (16 CFR Part 429) (**Today, A**)
3. Can you cancel a solar contract before installation? This is the general, all-installer version. The Sunrun page stays separate. (**Today, A**)
4. What happens if the solar company never pulled permits? (**Today, A**)
5. Is a solar contract signed on a tablet legally binding? (E-SIGN Act, 15 U.S.C. 7001) (**Today, A**)
6. Does the 3-day clock start if I was never given a cancellation form?
7. Can a solar company change the price after I sign?
8. Is a verbal promise from a solar salesperson part of my contract?
9. What does an arbitration clause in a solar contract mean, and can I still go to court?
10. How do I get a complete copy of my solar contract and loan documents?

**Theme B: financing, liens, home sale and lenders**
11. What is a UCC-1 fixture filing on solar panels, and how is it removed? (**Today, B**)
12. Does a solar lease transfer when you sell your house? (**Today, B**)
13. Can a solar loan be discharged in bankruptcy? (**Today, B**)
14. Can I refinance my mortgage with a solar lien on the house? (**Today, B**)
15. What is solar loan re-amortization, and when does my payment go up? (**Today, B**, alternate)
16. Who owns my solar loan now, and how do I find out? (TILA notice of transfer, 15 U.S.C. 1641(g))
17. How do I dispute a solar loan on my credit report? (FCRA, 15 U.S.C. 1681i)
18. How do I get a solar loan payoff letter, and what should it show?
19. Are solar panels a fixture or personal property when I sell?
20. How do I file a CFPB complaint about a solar lender?

**Theme C: installer closed, complaints and regulators**
21. What happens to my solar warranty if the installer goes out of business? (**Today, C**)
22. Who do I complain to about a solar company? (**Today, C**)
23. Who services my solar panels if the company closed? (**Today, C**)
24. How do I check if a solar contractor is licensed? (**Today, C**)
25. Can I report a solar salesman for lying? (**Today, C**)
26. Can I get permission to operate (PTO) if my installer disappeared?
27. Who pays to remove and reinstall solar panels for a new roof?
28. Can I complain to my state utility commission about a solar company?
29. Does a BBB complaint actually help with a solar company?
30. Can a solar contractor put a mechanic's lien on my house?

**Cross-cutting, for the AI-answer surface**
31. How do I know if I have a solar loan, a lease or a PPA?
32. What is a solar production guarantee, and how do I make a claim?
33. Is my solar contract with the installer or with the finance company?
34. What should I do first if I regret signing a solar contract this week?

Format for each one: the H1 is the exact question. A 40–60 word answer goes directly under it. Three to five question-style H2s, each answered in its first sentence. A "What you can do this week" list. One visual. A visible FAQ that matches `meta.faq`. A "next question" link. The booking block. State-specific facts are cited per state, and nothing is claimed for states we haven't sourced.

## §C. Featured-snippet rewrites (non-frozen pages at positions 5–15)
Re-pull per-query position in GSC before each edit. Positions below are the latest in the docs.
| Page | Last known position | Snippet target | Action |
|---|---|---|---|
| `/blog/sunrun-complaints-california` | page 1–2, 5 AI clicks | "Sunrun complaints California" / "where to complain about Sunrun" | Answer-first block naming the CSLB, CPUC and AG routes, with sources |
| `/blog/new-jersey-solar-contract-rights` | 12 AI clicks, 250 impressions | "NJ solar contract cancellation rights" | 40-word answer citing the NJ statute. A table of notice periods |
| `/blog/how-to-file-a-complaint-against-solar-company-attorney-general` | 7.5 (May) | "how to file a complaint against a solar company" | Numbered-steps snippet (list format). Add the CFPB and CSLB routes |
| `/blog/cancel-sunrun-solar-contract-before-installation` | 9.9 | "cancel Sunrun before installation" | **Wait for Chase's Sunrun decision** (`seo-manager/next-steps.md` §A). Additive answer block only |
| `/blog/sunrun-solar-contract-cancellation-2026` | 8.5 | "how to get out of a Sunrun contract" | Keep the title and description (Nov 26 test). Add a 40-word answer under the H1 after the Sunrun decision |
| `/blog/how-to-get-out-of-a-solar-contract` | 28.4 classic, #4 AI | "how to get out of a solar contract" | Paragraph snippet plus a "loan vs lease vs PPA" table. It's already the AI winner, so lift it in classic search too |
| `/blog/sunlight-financial-solar-loan-complaints` | 12–16 | "Sunlight Financial bankruptcy who services my loan" | A direct answer naming the servicer, with the court/docket source |
| `/blog/solar-installer-out-of-business` | not pulled yet | "solar company went out of business what to do" | Steps list. Links to the new C questions |
| `/blog/cancel-solar-contract-boston-ma` | 5.7 (May) | "cancel solar contract Massachusetts" | Answer citing the MA statute, plus item 7's title test |
| Homepage `/` | 14.2 | brand + "break solar contract" | Answer-first hero line. Its CTR already beats its position, so change little |

## §D. CTR title/meta tests (3 live at once, 28-day reads)
1. `how-to-file-a-complaint-against-solar-company-attorney-general`: title "How to File a Solar Company Complaint (AG, CSLB, CFPB): Step by Step".
2. `sunlight-financial-solar-loan-complaints`: title "Sunlight Financial Went Bankrupt: Who Services Your Solar Loan Now?".
3. `new-jersey-solar-contract-rights`: title "Can You Cancel a Solar Contract in New Jersey? Your Rights (2026)".
Rule: the before and after snippet both go into CHANGE-LOG with a measureAfter date. No other edit touches a page while it's under test. Every factual phrase must already be stated on the page.

## §E. Internal-link hubs
- **New hub "Solar contract questions, answered"**: a single additive URL that lists all 34 questions grouped A/B/C, each with a one-line answer and a link. Link to it from `/blog`, `/solar-contract-help` and the footer "Resources". It must be in `index-eligibility.json`, or it ships noindex.
- **Cluster hubs** in `topicClusters.ts`: Cancel & rescission, with `how-to-get-out-of-a-solar-contract` as the pillar. Loans & liens, with `/solar-loan-help` and `/solar-lien-removal` as pillars. Installer closed & complaints, with `solar-installer-out-of-business` and `cslb-bond-claim...` as pillars.
- Each new question article links up to its pillar, sideways to two sibling questions, and down to one company page. Only the first 3 `relatedSlugs` render (article-standard), so the most important link goes first.
- Run `pnpm seo:linkgraph` after every batch. Zero links to retired or noindex URLs.

## §F. Local pages (indexable, non-FL/NV only)
- Indexable city pages: Dallas, Houston, Austin and San Antonio (TX); Los Angeles, San Diego, San Francisco, San Jose and Santa Ana (CA); Phoenix (AZ); Denver (CO); Cincinnati and Youngstown (OH); Nashville and Murfreesboro (TN); Hartford and New Haven (CT); Savannah (GA); Little Rock (AR); Greenville (SC); Shreveport (LA); West Valley City (UT). State-law pages: TX, CA, AZ.
- The work: add 3 local questions per city (state cooling-off period, licence board, utility interconnection), each cited to the state source. Start with the cities that already have impressions (Cincinnati, Los Angeles, Dallas, Houston). Each city's block must differ. Keep NV/FL city URLs out of scope entirely, even though they appear in `citySlugs`.
- New state-law pages (for example OH, CO, CT) are new URLs and therefore additive, but **Chase approves the list** before any are built.

## §G. Schema gaps
- **FAQPage**: present wherever `meta.faq` is set. The gap is new question articles and hubs that have no visible FAQ. Google limits FAQ rich results to well-known government and health sites (Aug 2023), so the value here is AI and answer-engine parsing, not stars.
- **HowTo**: Google retired HowTo rich results (Sep 2023). Add it only to step pages (complaint filing, CSLB bond claim, payoff letter) for AI parsers. Low priority.
- **Article**: the author is the Organization only. Add `reviewedBy` with a real, named Person **only if Chase names an actual reviewer and their credentials**. Never invent one. Add `about`/`mentions` entities (the company, regulator or statute) to company and question pages.
- **City pages**: add `areaServed`/`Service` only where the service is truthful.
- Check every change with `verify-jsonld-faq.mjs` and `trust-governance-audit.mjs`.

## §H. GSC indexing requests (Chase, about 30 minutes, once Manus has published)
New question URLs (15 today), the new hub, `/blog/cslb-bond-claim-solar-contractor-california` and `/blog/solar-negotiators-closed-fresno-central-valley-homeowners`. Use URL Inspection, then Request Indexing, then resubmit `sitemap.xml`. Don't request indexing for frozen pages or for anything noindex.

## §I. Sister-site interlinking
Once today's search names the 2–3 sister solar-exit sites:
1. Confirm the ownership and disclosure relationship with Chase.
2. Map each sister page to the single most relevant page here.
3. Use 1–2 contextual links per article in each direction, with natural anchors.
4. No sitewide footer or blogroll links, and no identical content across sites (canonical problems, and a "doorway" risk).
5. Log every link in CHANGE-LOG so we can roll it back if the spam update reacts.

## §J. Digital PR and backlinks
- Linkable assets we already own or are building: the CSLB bond-claim explainer (statutory 2-year window from licence expiry), a 50-state cooling-off and rescission table (new, fully cited), and the "installer closed" data page (installer-bankruptcy dockets with sources).
- Targets: consumer-advocacy nonprofits, local TV consumer desks in TX/CA/AZ, personal-finance journalists through expert-source platforms, and solar Reddit/FB communities (helpful answers, not link drops). The existing Medium and parasite articles should link to the hub and the question pages.
- Track referring domains weekly. Outreach copy goes to Chase before sending.

## Owner checklist (fast clicks)
- **Chase**: request indexing (§H); decide on Sunrun (consolidate or differentiate); approve the sister-site list (§I) and PR targets (§J); name a real reviewer for `reviewedBy` or say none; decide on reopening noindexed articles (item 12).
- **Manus**: review and publish the branches in the §A order; verify each page live (HTTP 200, `index, follow`, in the sitemap, FAQPage present); run the daily scorecard (item 11).
- **Claude Code**: items 3–8 and 10, in rank order. Next batch: questions 6–10, 16–20 and 26–30 after the core-update read (about 17 Dec).

Signed: Chief (Claude Code sprint)
