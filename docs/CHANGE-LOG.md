# Change Log — Solar Freedom / breakyoursolarcontract.com
## 2026-12-16 — Audio narration, four explainer graphics and a stat-box fix on the cost article

**Class:** conversion  
**Confidence:** verified

**Changed:**

- client/public/blog-audio/solar-contract-cancellation-cost.mp3 - added, 4,264,062 bytes, 533 s, served from the repo path as committed (owner instruction)
- client/src/components/CancellationCostVisuals.tsx - new: four CSS-animated inline graphics (routes, cooling-off-timeline, cost-pieces, this-week) drawn with SVG and CSS, no image assets
- client/src/data/blog-extra.ts - audioUrl, audioTitle and audioDuration on the solar-contract-cancellation-cost article only, plus four explainer sections placed after their matching sections
- client/src/data/blog.ts - BlogSection gains the explainer type and the graphic field; no existing section type or field changed
- client/src/pages/BlogPost.tsx - narration player accepts same-origin /blog-audio/ paths alongside absolute URLs; the new stat-grid layout and the explainer render are both gated on the single slug solar-contract-cancellation-cost, so every other article renders exactly as before
- scripts/prerender.p4.txt and the regenerated scripts/prerender.assembled.mjs - the prerender narration player now emits for same-origin /blog-audio/ paths too
- Only this one article changed. No slug, canonical, robots, noindex, redirect or sitemap change; GoodLeap, Blue Raven, ADT, Tesla and the FL/NV pages untouched; press-release schedule untouched.

**Why:**

The owner asked for visual variety, an obvious CTA and audio on articles expected to rank, and this article is the top-of-funnel cost page where those qualities matter most. The branch was inspected line by line before merging: every layout and graphic change is gated on the single slug, so no other article can shift, and the section-type union gained one member rather than changing any existing one, which is why all 1029 tests passed unchanged. The narration player previously required an absolute URL, so a same-origin path would have silently rendered nothing; patching both the client check and the prerender check keeps the static HTML and the hydrated page in agreement, which is the pattern that prevents the prerender mismatch defect seen earlier in December. The MP3 is kept on the repo path per the owner instruction rather than moved to external storage, and preload none means its 4 MB never loads until a reader presses play, so page speed is unaffected.

**Verified:**

Inspected the full branch diff before merging: only 6 files, all four data hunks inside the single solar-contract-cancellation-cost article block, and both the stat-grid and the explainer render gated on that slug. Confirmed APPROVED_DB_OVERRIDES is empty so the static article, not a database row without those fields, renders. Probed the MP3 with ffprobe for the real duration before trusting the displayed label. Verified the built page carries the article-audio section, the scc- graphic classes and the stat markup, then verified the same live after deploy, including the MP3 HTTP 200 and the unchanged 124-URL sitemap.

---
## 2026-12-16 — Ten of the 15 reopened articles were already crawled and cached as noindex

**Class:** SEO  
**Confidence:** measured

**Changed:**

- scripts/gsc-inspect-urls.mjs - new: URL Inspection for named URLs without needing the database
- scripts/gsc-weekly-genai.mjs - new: weekly classic vs generative-AI pull, per page, with the dimension reconciled against the date total
- docs/LEARNING-LOG.md - five entries: the noindex cache finding, the Indexing API scope, the core-update pre-announcement, the NewsByWire correction, and the AI-click baseline
- docs/proposals-1216.md - new: the three queued sprint items as proposals with measurements, nothing implemented
- No product code changed. No URL, canonical, robots or indexability change.

**Why:**

The obvious reading of URL is unknown to Google is that discovery is broken, and that would have sent the next session into robots, prerender and sitemap checks that all pass. The field that separates the two cases is lastCrawlTime: a non-null crawl date with a noindex verdict means Google already knows the URL and holds an out-of-date verdict that only a re-crawl clears, while a null crawl date means the URL was never seen and the problem is discovery. Ten pages sit in the first bucket and one in the second, so the correct action is to ask for a re-crawl rather than to change the pages. This also explains why the merge could not have fixed indexing on its own: flipping the tag to index changes what the site serves but not what Google has cached, so the articles were never going to appear on publish day. The Indexing API finding is the same shape of error: an HTTP 200 from that endpoint means the notification was recorded, not that anything was queued for indexing, and the API is scoped by Google to two structured-data types this site does not publish. Counting those 200s as submissions would have overstated every indexing report.

**Verified:**

Ran node scripts/gsc-inspect-urls.mjs against all 15 slugs plus Fresno and the CSLB article, and against the CSLB article separately as a control: it returns PASS with Submitted and indexed and lastCrawlTime 2026-12-14, so the inspection path itself works and the noindex results are real, not an API failure. Confirmed live indexability with curl on all 15 URLs (each returns index, follow) and confirmed all 15 appear in the live 124-URL sitemap. Confirmed the Indexing API scope by reading developers.google.com/search/apis/indexing-api/v3/quickstart on 2026-12-16 rather than relying on memory. Confirmed the core update has not started by reading status.search.google.com/incidents.json: the December 2026 core update has begin 2026-11-24T15:02:00Z and no end, and its only update text is the pre-announcement, whereas the December 2026 spam update carries both an end of 2026-12-09 and the text The rollout was complete as of December 9, 2026. Corrected the NewsByWire claim by reading server/cron/pressRelease.ts line 505, which states credentials are deployment secrets never database-backed, and by grepping for any setSetting call writing a credential, which returns none.

---
## 2026-12-15 — Sprint 1215 reopen merged: 15 rewritten articles become indexable

**Class:** SEO  
**Confidence:** measured

**Changed:**

- Merged seo/sprint-1215-reopen-live (88ec9ff) into main 2124f91 as a merge commit with two parents; the branch was 67 ahead and 8 behind, so a fast-forward was impossible
- shared/index-eligibility.json: blogSlugs 69 to 84, +15 and -0. citySlugs stays 27, companySlugs 0, stateSlugs 3, trustQuarantine 3, retiredPublicPaths 2, asOf and method unchanged
- shared/changeLog.ts and docs/CHANGE-LOG.md: the only two conflicts, both append-only change logs, resolved by keeping every entry from both sides (102 entries, 0 duplicates)
- client/public/sitemap.xml: 109 to 124 URLs, and client/public/llms.txt plus llms-full.txt rebuilt by the branch to match
- shared/priority-city-content.json: the Texas five-business-day window under Tex. Occ. Code 1806.156, with the 1806.155 lender-cancellation linkage on the Dallas, Houston and Austin pages

**Why:**

This is the branch that unhides work the site had already produced, so the honest measure of success is that it adds indexable pages without removing anything or widening what is indexable. Both conflict files are append-only logs, which is why keeping both sides is the only correct resolution: either side alone would silently delete change history the owner asked to keep forever. The merge could not fast-forward because main had moved 8 commits ahead with the agent system while the branch moved 67 ahead with content, so a merge commit is the only way to preserve both lines of history. The Texas citation was checked on the built page rather than in the source because the source JSON had the statute before this merge; what this branch changed is that it reaches the rendered page. One defect was found and fixed during conflict resolution rather than committed: main's agent-system entry and the branch's featured-snippet entry had collapsed into a single object with a duplicate title key, which made the array parse to 101 entries while the file still showed 102 titles. The duplicate key would have silently dropped the agent-system entry from the admin Change Log view, so the object boundary was restored and the parse re-verified at 102.

**Verified:**

Ran npx tsc --noEmit (exit 0) and the full npx vitest run on the merged tree: 111 files, 1029 passed, 3 skipped. Four tests failed on the first run and were traced to a stale dist directory, not to the merge: dist/public predated the merge and contained 0 of the 15 new slugs, and all four tests read dist. After pnpm build the same suite passed 111 of 111. Confirmed with git status after the build that nothing was regenerated, so no restore of llms-full.txt or the sitemap was needed; the committed hash of llms-full.txt is 9c8d6719a4b97caca3d334ad24a58859 and the worktree matches it. Verified the guardrails directly: git diff against main shows server/cron/pressRelease.ts identical, startPressReleaseCron still called from server/_core/index.ts at line 206, and server/agents/protectedContent.ts, registerCrons.ts and executors.ts all identical to main. Checked the built output for the branch's claims: 15 of 15 new slugs indexable and in the sitemap, Section 1806.156 and Five business days on the Texas page, Section 1806.155 on the three Texas city pages, and no noindex leaks across 302 built city pages.

---
## 2026-12-15 — Sprint 1215 integration: 16 branches merged, one duplicate draft removed, question hub added

**Class:** SEO  
**Confidence:** verified (build, tests, primary sources for corrected rows); no ranking claim before measureAfter 2027-01-12

**Changed:**

- Merged 16 sprint branches into `seo/sprint-1215-integration`. Generated files (sitemap, llms, prerender.assembled) were regenerated, not hand-merged.
- Removed the unpublished draft `regret-signing-solar-contract-this-week-what-to-do-first`: it duplicated the indexed `solar-contract-regret-what-to-do` and `solar-contract-rescission-rights`.
- New hub `/blog/solar-contract-questions-answered` (batch31), linked from `/blog`, `/solar-contract-help` and `how-to-get-out-of-a-solar-contract`.
- Governance fixes in new drafts: "stop paying" anchors relabelled, one non-indexable link repointed, adjacent drafts cross-linked, one sentence reworded to avoid the shell trust rewriter.
- State table: Illinois, Colorado and Georgia rows corrected against the statutes.

**Why:** Two pages on one query compete; the weaker new draft goes, never an existing page. The hub gives the new question cluster one crawl entry point (plan §E).

**Verified:** `pnpm build`, `npx tsc --noEmit`, full `npx vitest run`, verify-link-graph (0 orphans), verify-jsonld-faq and trust-governance-audit.

## 2026-12-15 — Eight indexable city pages now answer three local questions with official sources

**Class:** content + render (additive)  
**Confidence:** verified sources; no ranking claim before the measure window

**Changed:**

- shared/priority-city-content.json — optional `localQuestions` (3 each, with per-answer sources), `localQuestionsHeading` and `localQuestionsCheckedOn` for Cincinnati, Los Angeles, Dallas, Houston, Phoenix, Denver and San Diego
- shared/city-faq.json — three sourced rows appended to Austin (5 → 8, cap is 10)
- shared/priority-city-render.mjs — `priorityCityFaqItems` / `priorityCityCitations`; local questions render inside `#city-faq` and join the FAQPage and WebPage `citation`
- client/src/components/PriorityCityGuide.tsx, client/src/pages/CityPage.tsx — visible block with source links
- scripts/prerender.p1–p3.txt (+ assembled) — shell reads the same helpers; templated-city FAQ rows print their sources
- server/priorityCityContent.test.ts — pins 3 general + ≤3 local, length limits, https sources, FAQPage = visible

**Why:** Plan §F. Each city answers its state's cooling-off rule, its license check, and its own utility's interconnection/PTO steps, so no two blocks read alike. Facts that could not be confirmed on a primary page were left out (e.g. Duke Energy Ohio's own steps, Colorado's statute text, Oncor's portal name).

**Verified:** `npx tsc --noEmit` clean; `pnpm build` 585 pages; full `npx vitest run` 978 passed / 0 failed. Built HTML checked: FAQPage count equals visible questions (6 on priority cities, 8 on Austin); robots, slugs and sitemap untouched.

---

## 2026-12-15 — Articles and company pages now name their company, regulator or statute in structured data

**Class:** schema (additive JSON-LD only)  
**Confidence:** verified in build; impact unmeasured  
**measureAfter:** 2027-01-12 (28 days after publish; read AI-engine citations and GSC `scope=generativeAi`, not rich results)

**Changed:**

- shared/schema-entities.json (new) — one catalog of entities (FTC, CFPB, CSLB, FTC Cooling-Off Rule, TILA, Regulation Z, FCRA, E-SIGN Act, UCC, Bankruptcy Code, plus installer and lender companies) with sameAs only where a Wikipedia or official URL was link-checked on Dec 15. Slug rules decide each page's `about` topic.
- shared/schema-entities.mjs (new) — the resolver. It emits an entity only if its name appears in the page's own visible text. Companies are only ever `about`, never auto-mentioned. Paths matching goodleap, blue-raven, adt-, tesla and solarcity get nothing.
- scripts/prerender.p1.txt, prerender.p3.txt, prerender.assembled.mjs — the Article block on blog posts and the WebPage block on company pages carry `about`/`mentions`.
- client/src/pages/BlogPost.tsx, server/seo-meta.ts — the same resolver on the hydrated client and on DB-published posts.
- server/schemaEntities.test.ts (new) — guards: exclusion of the frozen and measured pages, the visible-text gate, no alias leaks, sameAs hosts.

**Why:**

Plan §G. AI answer engines resolve a page's subject from entities. Before this, every Article said only "Solar Freedom" and nothing about who or what the page covers.

**Verified:**

Full build. 67 pages get `about`, 155 get `mentions`. No GoodLeap, Blue Raven, ADT or Tesla URL carries an entity. FAQPage was already present on all 198 blog posts that render an FAQ (198/198). verify-jsonld-faq.mjs and trust-governance-audit.mjs pass, tsc is clean, and vitest passes (985 tests). No slug, redirect, robots, noindex, sitemap or visible-copy change.

---

## 2026-12-15 — Featured-snippet answers on seven pages and three CTR title tests (plan §C/§D)

**Class:** SEO  
**Confidence:** verified (build, tests and primary sources); ranking and CTR effect **not yet measured**
**measureAfter:** 2027-01-12 for every page below (28 days). No ranking or CTR claim before then.

**Changed:**

- client/src/data/blog-articles-batch6.ts: `sunrun-complaints-california` (lead + where-to-file list), `new-jersey-solar-contract-rights` (lead + window list + **title test**)
- client/src/data/blog-articles-batch9.ts: `how-to-file-a-complaint-against-solar-company-attorney-general` (lead + 8-step list + **title test**)
- client/src/data/blog.ts: `how-to-get-out-of-a-solar-contract` (lead only)
- client/src/data/blog-articles-batch8.ts: `sunlight-financial-solar-loan-complaints` (lead + who-services section + **title test**), `solar-installer-out-of-business` (lead + step list)
- client/src/data/blog-articles-batch5.ts: `cancel-solar-contract-boston-ma` (lead + two-statute list)
- client/src/pages/Home.tsx, scripts/prerender.p4.txt, scripts/prerender.assembled.mjs: homepage, one added answer sentence (hero and static shell)

**Not touched, on purpose:** GoodLeap (frozen to 24 Dec); Blue Raven, ADT and Tesla (measured to 26 Dec); `cancel-sunrun-solar-contract-before-installation` and `sunrun-solar-contract-cancellation-2026` (the plan says to wait for Chase's Sunrun decision). No slug, redirect, noindex, robots or sitemap change. No metaDescription changed.

**Why:**

The "lead" is the article `excerpt`. Both the React page and the static shell render it as the first body paragraph under the H1, so it is the text a snippet, a text-message preview and an AI answer pick up first. Each one now answers the target query in 55–59 words. Every fact in it was already on the page or comes from the primary source linked in the new list. The new lists are the list-format snippet targets, and each item links its primary source.

The leads avoid the phrases the shell's trust-claim rewriter changes (`qualifyVisibleTrustClaims` in scripts/prerender.mjs). A first draft of the how-to-get-out lead said a "window is still open", and the rewriter would have turned that into "timing depends on the documents and jurisdiction" mid-sentence. Rephrase rather than fight the rewriter.

**Confound:** on the three title-test pages the lead and the title changed in the same window, so a CTR move on those pages can't be credited to the title alone. On these pages the shell `<h1>` also comes from `metaTitle` (`stripBrand(meta.title)` in buildSemanticShellContent). The React H1 (`title`) is unchanged.

**Before → after:**

| Page | Field | Before | After |
|---|---|---|---|
| sunrun-complaints-california | excerpt | Discover the most common Sunrun complaints in California and how state consumer protection laws can help you escape a predatory solar contract. From deceptive sales tactics to roof leaks, learn your rights and the steps you can take to reclaim your financial freedom. | Where you complain about Sunrun in California depends on the problem. Installation, workmanship and how the system was sold go to the Contractors State License Board, which has a dedicated solar complaint form and a four-year window. Deceptive sales practices can also go to the Attorney General. The CPUC handles utility issues, not the solar contract. |
| new-jersey-solar-contract-rights | metaTitle | New Jersey Solar Contract Rights & Complaints | Can You Cancel a Solar Contract in New Jersey? Your Rights (2026) |
| new-jersey-solar-contract-rights | excerpt | New Jersey homeowners should start with the signed cancellation notice, contractor registration, financing documents, and official complaint procedures—not a universal promise that every solar deal can be canceled. | New Jersey law gives homeowners a short window. Under N.J.S.A. 56:8-151, a home improvement contract can be cancelled for any reason before midnight of the third business day after you receive a copy. Whether that covers your solar deal depends on the signed agreement, how it was sold, and any separate loan, lease or PPA. |
| how-to-file-a-complaint-…-attorney-general | metaTitle | Complaint Against a Solar Company: Does It Actually Work? | How to File a Solar Company Complaint (AG, CSLB, CFPB): Step by Step |
| how-to-file-a-complaint-…-attorney-general | excerpt | If you're struggling with a predatory solar contract or deceptive solar sales tactics, filing a complaint against a solar company with your state's Attorney General can be a crucial step. This guide outlines the process, your legal rights, and what to expect in 2026. | To file a complaint against a solar company, gather your contract and records, then file with the office that matches the problem: your state Attorney General for deceptive sales, the state contractor board (in California, the CSLB) for installation, the CFPB for a solar loan, and the FTC for fraud. A complaint does not cancel the contract. |
| how-to-get-out-of-a-solar-contract | excerpt | There is no universal solar-contract exit. The right process depends on the transaction, contract type, timing, parties, installation status, written terms, and applicable law. | To get out of a solar contract, first identify what you signed: a loan, a lease or a PPA. Then check whether the written cancellation deadline in your documents has passed. If it has closed, the usual routes are a payoff or buyout, a transfer when you sell, or a documented dispute. There is no universal exit. |
| sunlight-financial-solar-loan-complaints | metaTitle | Sunlight Financial Solar Loan Complaints & Reviews (2026) | Sunlight Financial Went Bankrupt: Who Services Your Solar Loan Now? |
| sunlight-financial-solar-loan-complaints | excerpt | Struggling with a Sunlight Financial solar loan? Learn about common complaints, predatory lending tactics, and your legal options for canceling unfair contracts today. | Sunlight Financial filed Chapter 11 in Delaware on 30 October 2023 (Case No. 23-11794) and emerged under new ownership in December 2023. The bankruptcy did not cancel any loan. The company servicing your loan today is the one named on your latest statement; ask it in writing for the current owner, servicer and a payoff quote. |
| solar-installer-out-of-business | excerpt | Discover exactly what to do if your solar installer goes out of business. Learn how to protect your warranties, manage your loan, and keep your system running without the original company. | If your solar company went out of business, your loan, lease or PPA usually stays in force with the lender or system owner. Confirm who services the account, save your contract and monitoring data, contact the panel and inverter manufacturers about equipment warranties, and line up a licensed installer for repairs. The workmanship warranty usually ends with the installer. |
| cancel-solar-contract-boston-ma | excerpt | Massachusetts Chapter 93A allows for triple damages against deceptive solar companies. If your Boston-area contract was sold on outdated SMART incentives, you have a strong case. | Massachusetts gives you three business days to cancel a solar contract signed at your home: under M.G.L. c. 93, § 48 the deadline is midnight of the third business day, and it may not start until you receive the required Notice of Cancellation. After that, Chapter 93A covers unfair or deceptive sales, starting with a written demand letter. |
| / (homepage) | hero sub-line | Gather the agreement, disclosures, financing records, proposals, bills, and communications needed for a fact-specific review. | *Added before it:* Breaking a solar contract usually runs through one of four routes: a written cancellation window, a payoff or buyout, a transfer when you sell, or a documented dispute. (The static shell adds the same sentence plus "Which one is open depends on your signed agreement and its dates.") |

The old Boston excerpt ("you have a strong case") was an outcome claim, and the new lead drops it.

**Primary sources used (each checked 15 Dec 2026):** N.J.S.A. 56:8-151 via P.L.2004, c.155 (pub.njleg.gov); M.G.L. c. 93 § 48 and c. 93A § 9 (malegislature.gov); CSLB Filing a Construction Complaint (four-year window, solar form); 16 CFR Part 429 (eCFR); Sunlight Financial Holdings Inc., Case No. 23-11794 (MFW), Bankr. D. Del., from the company's SEC exhibit; CFPB, FTC ReportFraud, CA AG and CPUC complaint pages (all returned HTTP 200). **No primary source named Sunlight's current servicer**, so the page tells the reader how to confirm it instead of naming one.

**Verified:**

`npx tsc --noEmit` clean. `pnpm build`: 585 pages, 198 blog posts. `npx vitest run`: 105 files passed, 1 skipped; 978 tests passed, 4 skipped. In the built dist, `<title>` matches the new metaTitle on all three test pages (65–68 chars, under the 70 cap). The new lead and list render under the H1 on every page. Zero new occurrences of the trust-rewriter's replacement text.

---

## 2026-12-15 — The agent system is switched on, and the switch is owner-only

**Class:** infrastructure  
**Confidence:** measured

**Changed:**

- Merged agents/bring-alive-1215 (7 commits, 19 files) as a clean fast-forward from 1cac7ce to 6fbda5f
- server/agents/protectedContent.ts - new: the GoodLeap freeze and the indexability freeze enforced at both the target and the patch
- server/agents/registerCrons.ts - activation may only create, update or bind internal agent callbacks; foreign schedules are left alone
- server/autonomousActivation.ts - owner-only activateAll, worker repair when the tick goes stale, and a read-only health summary
- server/autonomousStatus.ts + server/_core/index.ts - public GET /api/autonomous/health returning booleans, timestamps and counts only
- client/src/components/AgentActivationPanel.tsx - owner-only power switch on /admin/agents, hidden from non-owner admins

**Why:**

The owner approved turning the agent system on, and the honest reason this merge was safe is that the branch does not grant the agents new powers - it constrains them. The three defects it fixes all made the loop look alive while doing nothing: a reconcile could delete the five-minute worker schedule while its database binding survived, a replaced worker schedule could shadow the live one, and a bootstrap failure returned a 500 on work that had already been saved. Those are the reasons the dashboard said configured while nothing ran. Fixing them is what makes activation meaningful. The guardrails are enforced in code rather than promised in a document: every page-editing executor passes through protectedContent, which blocks GoodLeap content until the 24 Dec freeze lifts and permits automated writes to only four columns, so a slug, canonical or robots change is structurally impossible rather than merely discouraged. The SEO fixer defaults to approval mode because the mode function returns approved_only for an unset, empty or unrecognised value, so the safe state is the default and unattended editing requires a deliberate secret. That secret was deliberately not added, as instructed, and neither was the outbound flag.

**Verified:**

Reviewed all 19 changed files before merging rather than trusting the commit messages, including the protected-content guard, the internal-only schedule assertion, the executor mode default and the owner-only router middleware. Confirmed the press-release schedule is outside the agent job list entirely, so activation cannot disable it, and that server/cron/pressRelease.ts is untouched by the diff. Read the production database directly: schedule_enabled has no override row, so it falls back to the default true, and last_run_week is 2026-W51, the current week, meaning the weekly cycle already ran this week. Confirmed the GSC credential fallback works in practice by querying Search Console with the configured GA4 service account and receiving real rows, so the missing dedicated GSC secret name does not break the search-console path. Verified after publish that the homepage, blog, state-law index and admin agent page all return HTTP 200 and the sitemap is unchanged at 109 URLs.

---
## 2026-12-15 — Copy-rule fixes and the Texas cancellation window correction

**Class:** accuracy

**Changed:** copy on 94 built pages reworded so no page says "stop paying" or "stop payments" (slug unchanged); "debt wiped" softened; "free cancellation letter" anchor/labels now "cancellation letter templates"; Texas state page cooling-off note and badge now say 5 business days (Tex. Occ. Code 1806.156).

**Why:** Chase approved "Yes, fix them all" on 15 Dec 2026. Owner copy rules ban "stop payments", free cancellation letters and outcome guarantees. Frozen GoodLeap, Blue Raven, ADT and Tesla pages were not edited.

**Verified:** tsc clean; pnpm build exit 0; vitest 990 passed, 4 skipped; robots meta identical on all 620 built pages; sitemap and robots.txt byte-identical.

## 2026-12-15 — Ten rewritten articles unhidden and added to the sitemap

**Class:** SEO

**Changed:** 10 rewritten slugs appended to `blogSlugs` in `shared/index-eligibility.json`; sitemap and llms files regenerated; three tests updated for the flip.

**Why:** Chase approved unhiding the 10 rewritten articles at 3:51 PM MT on 15 Dec 2026. Only those 10 changed indexability.

**Verified:** tsc clean; pnpm build exit 0; vitest 1000 passed, 4 skipped; all 10 ship index, follow and are in the sitemap; FL/NV robots unchanged; frozen pages unchanged.

## 2026-12-14 — The Tesla page now says where the recorded document lives and what each route costs

**Class:** content  
**Confidence:** measured

**Changed:**

- client/src/data/blog-articles-batch10.ts — new section on the Tesla article: Where does your recorded document actually live, and what does each route cost?
- dist/public/blog/tesla-solar-solarcity-complaints-cancel-2026/index.html — rebuilt with the new H2, a 5-item route list, and links to the state law index and the California bond claim explainer

**Why:**

The retrofit checklist Chief set for this page is Service, City, Price and Proof. Service and Proof were already well covered. City and Price were not covered at all, and for this particular article the geographic answer is unusual: the document that follows the property is a UCC-1 fixture filing indexed at the county recorder where the home sits, not with Tesla and not with a state agency. That is a genuinely local answer, and a reader who does not know it will call Tesla to ask about a document Tesla does not hold. Price was handled the same way as on the ADT page, by describing what each route costs and naming the one thing that is free, rather than inventing a figure. No dollar amount is stated for this page because none of the routes here has a published statutory figure the way the California bond does.

**Verified:**

The rebuilt dist page was opened and read: the new H2 is present in the heading list, the five route items render, the state-law and bond-claim links resolve to real pages, and the credential still names Tesla rather than another company. verify-parse reports 198 posts and the build reports 585 pages. The insert script asserted the anchor occurs exactly once inside the Tesla article slice before replacing anything, so a wrong-article edit would have failed the run instead of landing.

---
## 2026-12-14 — The ADT page now names the state routes and what each one actually costs

**Class:** content  
**Confidence:** measured

**Changed:**

- client/src/data/blog-articles-batch6.ts — new section on the ADT article: Where the ADT Solar files are concentrated, and what each route actually costs
- dist/public/blog/adt-solar-complaints/index.html — rebuilt with the new H2, a 4-item route list, and the $25,000 California bond figure stated with its source

**Why:**

The retrofit checklist Chief set for this page is Service, City, Price and Proof. Service and Proof were already covered. City and Price were not, and those are the two the reader needs in order to decide whether their own file is worth pursuing. A complaints page that never says where the disputes are concentrated reads as a national story about a brand, when what a homeowner actually faces is a state regulator, a state licence bond and a state cancellation window. Price was handled by refusing to quote a number and instead describing the shape of the cost per route, because any specific figure for someone else's file would be invented. The one number stated is the $25,000 California licence bond, which is a published statutory figure with a source, not an estimate. The list deliberately ends on the loan payoff, because the most common misunderstanding on this page is that a loan payoff is a recovery. It is not, and saying so plainly is more useful than another paragraph about the shutdown.

**Verified:**

The rebuilt dist page was opened and read, not assumed: the new H2 is present in the heading list, the four route items render, and the credential contains zero occurrences of Tesla. verify-parse reports 198 posts and the build reports 585 pages, so no article was lost or duplicated by the insert. The edit was scoped to the ADT article's own slice because the anchor string Bottom line appears twice in blog-articles-batch6.ts; the script asserts the anchor occurs exactly once inside the slice and would have failed rather than edited the wrong article.

---
## 2026-12-14 — The ADT page credited Tesla's sources, and a comment silently dropped the field

**Class:** defect  
**Confidence:** measured

**Changed:**

- client/src/data/blog-articles-batch6.ts — the ADT heroCredential no longer names Tesla's published pages as a source
- scripts/prerender.p1.txt — readStringAfterColon now skips line and block comments before reading a value
- server/articleCredential.test.ts — new, 4 tests

**Why:**

Both defects come from the same habit, which is writing one article by adapting another. The credential is a trust statement: it tells the reader which sources were checked. A credential that names a different company's documentation than the article is about is worse than having no credential, because it makes a specific claim that is false and it is the kind of claim a careful reader or an evaluator will check. The second defect is more dangerous than the first. readStringAfterColon skipped whitespace but not comments, so a comment between a field name and its value made the parser return null and the caller treated the field as absent. Nothing failed. The typecheck passed, the build printed success, and the field simply was not there. Any field read through this path could vanish the same way, including ones nobody is watching, so the parser was fixed rather than the comment removed. The lesson worth keeping is that a silent drop is worse than a crash: a crash names the problem, and a missing field looks exactly like a field that was never set.

**Verified:**

A scan of all 198 built pages returning one offender before the fix and zero after; the rebuilt ADT page carrying the corrected credential with zero occurrences of Tesla; the rebuilt Tesla page unchanged; the guard failing when the Tesla clause is put back and naming adt-solar-complaints, failing when the comment skipping is removed, and failing when the credential is stripped from the built page; 106 test files and 979 tests passing

---
## 2026-12-11 — The analytics fix is confirmed live and pageviews are being recorded

**Class:** infrastructure  
**Confidence:** measured

**Changed:**

- scripts/probe-ga4-fire.mjs — the verdict now reads the untruncated payload from both the request URL and the POST body, because two earlier versions produced a false NOT FOUND

**Why:**

A fix is not done when it is committed, it is done when the live site behaves differently, and this deploy had to be confirmed because the previous deploy in the same hour was for an earlier commit. The check was run against production rather than the preview, because the defect was in the prerendered output and only production serves it. The probe itself needed fixing first: it truncated the payload to 400 characters before searching for en=page_view, and the event name lands past that point, so it reported NOT being recorded while the network log plainly showed the hit. A measurement tool that reports a false negative is worse than no tool, because it invites you to keep fixing something that already works.

**Verified:**

curl over six live URLs confirming the loader, dataLayer and measurement ID; two Playwright runs reporting window.gtag as a function, 5 dataLayer entries, a page_view event and a collect hit with tid=G-WVL7BKD68V; the live asset hash changing from index-DA0VaBP2.js to index-DGLOW-GT.js

---
## 2026-12-11 — Every IndexNow submission this project ever made used an invalid key and failed

**Class:** defect  
**Confidence:** measured

**Changed:**

- scripts/submit-indexnow.mjs — the hex key 5a51ae4fc501a309d6303c76d64eeb28 is now first in INDEXNOW_KEYS, and isValidIndexNowKey refuses to send a non-hex key
- scripts/submit-indexnow.mjs — the two non-hex keys stay in the list but are skipped with a printed reason, so the history is visible instead of deleted
- server/indexNowKeyFormat.test.ts — new, 6 tests, proving the first key is valid hex, that a key file exists for every key it will try, and that a non-hex key cannot reach the network

**Why:**

IndexNow verifies the key file, but it only verifies keys that are hex, and the two keys this project had been using contain letters outside a-f. The error it returns says to verify the site using the key, which reads exactly like a key-file problem and points at the wrong thing: the file was live, correct and byte-identical the whole time. The script's own fallback logic made it worse, because the first key was non-hex, so every run failed on the first attempt, fell through to a second non-hex key, failed again, and reported a key-verification error. The practical cost is that no IndexNow submission had ever succeeded, so Bing, Yandex, Seznam, Naver and DuckDuckGo were never notified of any new or changed URL through this channel. IndexNow is the only fast-submission channel available to a site this size that does not depend on Google, and the fix costs nothing to keep. The valid key was already sitting in client/public/ and was already guarded by server/sunrunIndexNowKey.test.ts, which asserted its format but never checked that the submission script used it.

**Verified:**

The three-key HTTP matrix above, run against api.indexnow.org on 11 Dec 2026; the live key file returning HTTP 200 with the expected bytes; a full run of scripts/submit-indexnow.mjs reporting 108 of 108 URLs accepted by IndexNow and by Bing; the new guard failing on an injected pre-fix key order and passing after restoring it

---
## 2026-12-11 — 583 of 584 pages shipped no analytics at all

**Class:** defect  
**Confidence:** measured

**Changed:**

- scripts/prerender.p4.txt — extractAnalyticsSnippet and extractScriptBlocks, which scan the Vite-built index.html and carry the measurement tags into every generated shell head
- scripts/prerender.p4.txt — buildShellHtml now emits the extracted snippet, and main throws if extraction comes back empty rather than writing unmeasured pages
- server/prerenderAnalytics.test.ts — new, 7 tests asserting the GA4 loader, dataLayer and config call are present on a non-homepage page, that the tag sits inside the head before the stylesheet, and that all 584 built pages carry it
- Measured 11 Dec 2026 on the built output: of 584 index.html pages, exactly 1 carried the GA4 tag, the Meta Pixel, Clarity, Apollo and IDPixel, and that one was the homepage. 583 carried none of them. A real Chromium session against the live Blue Raven article reported window.gtag as undefined, zero dataLayer entries and zero network requests to any Google Analytics endpoint. The independent confirmation is the traffic itself: GA4 recorded 3 organic sessions for 1 Nov to 10 Dec 2026 while Search Console recorded 118 clicks for the same window. After the fix all 584 pages carry the loader, dataLayer and the config call, verified page by page.
- This was found by following a number that did not add up rather than by looking for a bug. The bot-click audit compared Search Console clicks against GA4 sessions and got 118 against 215, then broke those sessions down by channel and found only 3 organic against 118 clicks. A 39x gap cannot be attribution loss, because attribution loss runs the other way, so the next question was whether the tag was installed at all. It is present in client/index.html, present in dist/public/index.html, and the measurement ID matches the GA4 property exactly, which is why every source-level check passed. The defect only appears when you look at a page that is not the homepage. buildShellHtml builds a head from scratch and never included the tags, while the homepage alone goes through injectMeta and keeps the Vite head. The blast radius is the whole site and the duration is unknown, because the shell generator is old; every page-level GA4 number, conversion rate and channel report during that period is unusable. This is the most dangerous class of defect in the codebase, because nothing looks broken: the pages render, the HTML validates, and the only symptom is a number that is quietly too low. The fix follows the pattern already used for the chat widget, reading the snippet from the built index.html rather than hardcoding a copy, so the tags cannot drift from the homepage. The first version used a nested-lookahead regex that failed the build with an unterminated group after a backslash-escaping round trip through the assembler, so it was replaced with a forward scan over script boundaries. The extraction throws on an empty result, because a silent miss here is invisible for months. What would have falsified the diagnosis: window.gtag defined on a non-homepage page. It was undefined.
- A Playwright session against the live article reporting window.gtag undefined, 0 dataLayer entries and 0 Google Analytics requests before the fix; grep over dist/public reporting 1 of 584 pages with the GA4 tag before and 584 of 584 after; a page-level structural check confirming the loader, the inline config and dataLayer on a blog page with the tag positioned inside the head before the stylesheet; npx vitest run reporting 104 files and 968 tests passing
- server/prerenderAnalytics.test.ts walks all 584 built pages and fails the build if any one of them lacks the GA4 loader or dataLayer, so the defect cannot return on a page nobody sampled. It reads the built output rather than the source, because the source was correct and the rendering was where the tags were lost. The prerender now throws instead of writing unmeasured pages, so a future change that breaks extraction stops the build rather than shipping silently.

**Why:**

This was found by following a number that did not add up rather than by looking for a bug. The bot-click audit compared Search Console clicks against GA4 sessions and got 118 against 215, then broke those sessions down by channel and found only 3 organic against 118 clicks. A 39x gap cannot be attribution loss, because attribution loss runs the other way, so the next question was whether the tag was installed at all. It is present in client/index.html, present in dist/public/index.html, and the measurement ID matches the GA4 property exactly, which is why every source-level check passed. The defect only appears when you look at a page that is not the homepage. buildShellHtml builds a head from scratch and never included the tags, while the homepage alone goes through injectMeta and keeps the Vite head. The blast radius is the whole site and the duration is unknown, because the shell generator is old; every page-level GA4 number, conversion rate and channel report during that period is unusable. This is the most dangerous class of defect in the codebase, because nothing looks broken: the pages render, the HTML validates, and the only symptom is a number that is quietly too low. The fix follows the pattern already used for the chat widget, reading the snippet from the built index.html rather than hardcoding a copy, so the tags cannot drift from the homepage. The first version used a nested-lookahead regex that failed the build with an unterminated group after a backslash-escaping round trip through the assembler, so it was replaced with a forward scan over script boundaries. The extraction throws on an empty result, because a silent miss here is invisible for months. What would have falsified the diagnosis: window.gtag defined on a non-homepage page. It was undefined.

**Verified:**

A Playwright session against the live article reporting window.gtag undefined, 0 dataLayer entries and 0 Google Analytics requests before the fix; grep over dist/public reporting 1 of 584 pages with the GA4 tag before and 584 of 584 after; a page-level structural check confirming the loader, the inline config and dataLayer on a blog page with the tag positioned inside the head before the stylesheet; npx vitest run reporting 104 files and 968 tests passing

---
## 2026-12-11 — GA4 has been unmeasurable for months, so no prior GA4 number is a baseline

**Class:** accuracy  
**Confidence:** measured

**Changed:**

- docs/session-findings-1211.md — records which prior GA4-derived figures are void and what replaces them, so no one reports a number that was produced by a tag that was not loading
- GA4 for 1 Nov to 10 Dec 2026 reports 215 sessions total and 3 sessions from organic search. Search Console reports 118 clicks for the same window. The 3 organic sessions are consistent with the homepage being the only measured page, since the homepage is the one page that kept the tag. Channel totals for the same window: Direct 193, Referral 16, Organic Search 3, Organic Social 1, Organic Video 1, Unassigned 1. Monthly sessions run 1,008 in March 2026, 7,474 in April, 6,860 in May, then 370 in June and between 69 and 193 every month since, a drop that coincides with the shell generator replacing full pages rather than with any change in traffic.
- The defect in the entry above makes every GA4-derived figure unreliable for the affected period, and the honest response is to say which ones rather than to leave them in circulation. Search Console is unaffected and remains the source for clicks, impressions, CTR and position, because it measures at Google rather than in the browser. What is lost is everything only GA4 can answer: on-page behaviour, channel attribution, conversion rate, scroll depth and every event the site fires, including phone_click, cta_click, form_submit and generate_lead. The monthly session trend is the clearest tell, because a collapse from 6,860 sessions in May 2026 to 370 in June and under 200 every month since is not a traffic event, it is a measurement event. Nothing here is a claim about traffic improving or declining; it is a statement that the instrument was broken and the readings from it should not be used. GA4 data becomes usable from the deploy of this fix forward, and any comparison to an earlier period is invalid until a fresh window accumulates.
- GA4 runReport for 1 Nov to 10 Dec 2026 by sessionDefaultChannelGroup returning 3 organic sessions against a Search Console total of 118 clicks; GA4 runReport by yearMonth returning 6,860 sessions for May 2026 against 69 for December 2026; the measurement ID in the installed tag confirmed as G-WVL7BKD68V, matching the GA4 property data stream
- Every GA4-derived figure from before this fix is now labelled unusable in writing, with the window stated, so a future report cannot resurrect one by quoting a dashboard that still shows the old numbers. Search Console is named as the surviving source for clicks, impressions, CTR and position.

**Why:**

The defect in the entry above makes every GA4-derived figure unreliable for the affected period, and the honest response is to say which ones rather than to leave them in circulation. Search Console is unaffected and remains the source for clicks, impressions, CTR and position, because it measures at Google rather than in the browser. What is lost is everything only GA4 can answer: on-page behaviour, channel attribution, conversion rate, scroll depth and every event the site fires, including phone_click, cta_click, form_submit and generate_lead. The monthly session trend is the clearest tell, because a collapse from 6,860 sessions in May 2026 to 370 in June and under 200 every month since is not a traffic event, it is a measurement event. Nothing here is a claim about traffic improving or declining; it is a statement that the instrument was broken and the readings from it should not be used. GA4 data becomes usable from the deploy of this fix forward, and any comparison to an earlier period is invalid until a fresh window accumulates.

**Verified:**

GA4 runReport for 1 Nov to 10 Dec 2026 by sessionDefaultChannelGroup returning 3 organic sessions against a Search Console total of 118 clicks; GA4 runReport by yearMonth returning 6,860 sessions for May 2026 against 69 for December 2026; the measurement ID in the installed tag confirmed as G-WVL7BKD68V, matching the GA4 property data stream

---

## 2026-12-11 — The Dec 8-9 impression spike was new query discovery, not bot clicks

**Class:** SEO  
**Confidence:** measured

**Changed:**

- scripts/audit-bot-clicks.mjs — new, compares Search Console clicks against GA4 sessions day by day for 1 Nov to 10 Dec 2026 and recomputes the money-page baselines from the page dimension
- scripts/probe-honest-baseline.mjs — new, prints the reconciling CTR baselines and the share of impressions sitting beyond position 20
- GSC clicks against GA4 sessions for 1 Nov to 10 Dec 2026: 118 against 215, so sessions exceeded clicks by 97 across the window, which is the normal direction because GA4 counts every channel. On the two days the briefing flagged, Dec 8 produced 570 impressions and 1 click with 9 GA4 sessions, and Dec 9 produced 566 impressions and 5 clicks with 6 sessions. Sessions exceeded clicks on both. Comparing 8-9 Dec against 6-7 Dec, the query count rose from 114 to 154, with 74 queries appearing that were absent the week before; those new queries carry 139 of 654 impressions, 21.3%, at a weighted position of 29.85 against 21.26 for the queries already present. 36 of the new queries landed at position 20 or better within three days. A Googlebot user-agent request to the homepage, the Blue Raven article and the Fresno page all returned HTTP 200.
- The briefing asked for this audit because 570 and 566 impressions on 8-9 Dec came with worse average positions than the days around them, and worse positions on higher impressions is the signature of either a bot or a ranking shift. The test that separates them is whether clicks ever become sessions: a bot produces clicks that never become real visits, so GSC clicks would EXCEED GA4 sessions. They never did, and on both flagged days sessions exceeded clicks, so the hypothesis is disproven rather than merely unsupported. The decomposition then found the actual cause. The average position fell because Google began showing the site for 74 queries it had never shown it for, and it showed those deep, at a weighted 29.85. That is discovery at the start of a ranking curve, and it is consistent with the pre-core-update volatility the briefing described. It is also the more useful reading, because it identifies 36 new queries already on page 1 or 2 within three days, which is inventory rather than a problem. What would have falsified the diagnosis: GSC clicks exceeding GA4 sessions on the spike days. They did not, on either day.
- node scripts/audit-bot-clicks.mjs over 2026-11-01 to 2026-12-10 reporting 118 GSC clicks against 215 GA4 sessions and listing the days where clicks exceeded sessions; a query-delta probe comparing 6-7 Dec against 8-9 Dec reporting 114 queries to 154 and 74 new queries; curl with the Googlebot user agent returning HTTP 200 on three URLs
- scripts/audit-bot-clicks.mjs is committed, so the clicks-against-sessions test can be re-run in one command rather than reconstructed, and the direction of the test is recorded here so a future audit does not invert it. The Googlebot user-agent check is now a documented one-liner.

**Why:**

The briefing asked for this audit because 570 and 566 impressions on 8-9 Dec came with worse average positions than the days around them, and worse positions on higher impressions is the signature of either a bot or a ranking shift. The test that separates them is whether clicks ever become sessions: a bot produces clicks that never become real visits, so GSC clicks would EXCEED GA4 sessions. They never did, and on both flagged days sessions exceeded clicks, so the hypothesis is disproven rather than merely unsupported. The decomposition then found the actual cause. The average position fell because Google began showing the site for 74 queries it had never shown it for, and it showed those deep, at a weighted 29.85. That is discovery at the start of a ranking curve, and it is consistent with the pre-core-update volatility the briefing described. It is also the more useful reading, because it identifies 36 new queries already on page 1 or 2 within three days, which is inventory rather than a problem. What would have falsified the diagnosis: GSC clicks exceeding GA4 sessions on the spike days. They did not, on either day.

**Verified:**

node scripts/audit-bot-clicks.mjs over 2026-11-01 to 2026-12-10 reporting 118 GSC clicks against 215 GA4 sessions and listing the days where clicks exceeded sessions; a query-delta probe comparing 6-7 Dec against 8-9 Dec reporting 114 queries to 154 and 74 new queries; curl with the Googlebot user agent returning HTTP 200 on three URLs

---
## 2026-12-11 — Search Console query data drops 67% of impressions and cannot set a CTR baseline

**Class:** infrastructure  
**Confidence:** measured

**Changed:**

- scripts/probe-honest-baseline.mjs — documents the reconciliation rule in its header and prints the reconciling baselines, so the next person to compute a CTR starts from a dimension that adds up
- docs/session-findings-1211.md — records the invalidated table and the corrected one side by side, so the mistake is readable rather than only corrected
- For 1 Nov to 10 Dec 2026 the date dimension reports 18,301 impressions and 118 clicks at 0.64%. The page dimension reports 18,833 and 119 at 0.63%, which reconciles. The query dimension reports 6,149 impressions and 14 clicks at 0.23%, and query plus page reports 7,115 and 15 at 0.21%. So the query view captures 33.6% of the impressions the date total reports and drops 12,684 of 18,301. An earlier band-CTR table computed in this same session on the query-plus-page rows reported 1.08% at positions 1 to 3 and 0.27% at 8 to 12; both figures came from the attributed third of the data only.
- The band table was computed before anyone checked whether the dimension reconciled to the total, and it was wrong for a reason that is easy to repeat: a dimension returning fewer impressions than the date total looks like a smaller sample of the same thing, when it is actually a biased sample of a different thing. Google withholds query attribution at low volume, and the queries it does attribute skew toward the ones where the site ranks well, so the surviving rows overstate CTR at good positions and understate the volume at bad ones. The corrected baselines are 0.64% for 1 Nov to 10 Dec, 0.61% for the briefing window, 0.60% for 28 days to 10 Dec and 0.70% for 1 to 10 Dec. This is recorded rather than quietly fixed because the owner asked to see how conclusions were reached and to never repeat the same mistake, and a corrected number with no record of the wrong one teaches nothing. What would have falsified the finding: the query dimension summing to the date total. It summed to a third of it.
- A four-way reconciliation probe querying the same window by date, by page, by query and by query plus page, reporting 18,301 impressions on date against 6,149 on query and 18,833 on page; node scripts/probe-honest-baseline.mjs re-run to confirm the corrected figures
- The reconciliation rule is now the first thing the baseline script prints, and its header states that a dimension which does not reconcile to the date total is not a baseline. Any future CTR number computed from query rows will visibly disagree with the printed totals rather than quietly replacing them.

**Why:**

The band table was computed before anyone checked whether the dimension reconciled to the total, and it was wrong for a reason that is easy to repeat: a dimension returning fewer impressions than the date total looks like a smaller sample of the same thing, when it is actually a biased sample of a different thing. Google withholds query attribution at low volume, and the queries it does attribute skew toward the ones where the site ranks well, so the surviving rows overstate CTR at good positions and understate the volume at bad ones. The corrected baselines are 0.64% for 1 Nov to 10 Dec, 0.61% for the briefing window, 0.60% for 28 days to 10 Dec and 0.70% for 1 to 10 Dec. This is recorded rather than quietly fixed because the owner asked to see how conclusions were reached and to never repeat the same mistake, and a corrected number with no record of the wrong one teaches nothing. What would have falsified the finding: the query dimension summing to the date total. It summed to a third of it.

**Verified:**

A four-way reconciliation probe querying the same window by date, by page, by query and by query plus page, reporting 18,301 impressions on date against 6,149 on query and 18,833 on page; node scripts/probe-honest-baseline.mjs re-run to confirm the corrected figures

---

## 2026-12-11 — Six indexable articles shipped literal asterisks where readers saw bold

**Class:** defect  
**Confidence:** measured

**Changed:**

- scripts/prerender.p2.txt — linkifyMarkdownLinks now converts **bold** to <strong> before it converts links, so the served shell carries markup rather than Markdown syntax
- server/prerenderMarkup.test.ts — new, 6 tests asserting the shell converts bold, that the bold pass runs before the link pass, and that no built page ships literal Markdown emphasis or a raw Markdown link in its body
- Measured 11 Dec 2026 on the built output: 6 of the 197 blog pages contained literal ** in their article body, 92 occurrences across two data files. The worst was /blog/how-to-file-a-complaint-against-solar-company-attorney-general, which shipped **Identify Your State's Attorney General's Office:** and 14 more like it. The hydrated client renders bold correctly because it passes article text through marked, so a reader with JavaScript saw bold and nobody reported anything; a crawler that does not execute JavaScript saw the asterisks. After the fix, grep for ** across dist/public/blog/*/index.html returns 0 files, and the same page carries 15 real <strong> elements.
- This surfaced while adding multi-part answer blocks to the Blue Raven page: a bold run inside the new text would have shipped as asterisks, which prompted a check of whether the shell had a bold pass at all. It did not. The client and the static shell are separate render paths, and the client had been doing this correctly since marked was introduced, which is exactly why the defect stayed invisible: every human check goes through the browser, where the text looks right. It is the same class as the raw-link defect measured 2 Dec 2026, when 17 of 67 indexable articles shipped [label](/blog/slug) as literal characters, and it was fixed the same way, by extending the function that already existed for links rather than adding a second pass that could drift out of order. The bold pass runs first because a link label may itself be bold, and converting bold second would leave <strong> outside the anchor. Deliberately narrow: only the ** form is handled, because a sitewide scan found zero __bold__, zero *italic* and no unbalanced markers, so nothing else is claimed to work. What would have falsified the diagnosis: a single built page rendering bold without JavaScript. The grep returned 6 pages that did not.
- grep -rl '\\*\\*' dist/public/blog/*/index.html before the fix returning 7 files and after returning 0; grep -o '<strong>' on the previously broken page returning 15 occurrences; the guard proven by injecting the pre-fix code into scripts/prerender.assembled.mjs and rebuilding, which failed 4 of the 6 new tests and named all six affected pages by path; npx vitest run reporting 103 files and 961 tests passing
- server/prerenderMarkup.test.ts fails the build if any served page ships literal Markdown emphasis or a raw Markdown link in its body, reading the built output rather than the source data, because the source data is correct and the rendering is where the defect lives. The bold pass is asserted to run before the link pass, so a future reorder that would break a bold link label fails the suite.

**Why:**

This surfaced while adding multi-part answer blocks to the Blue Raven page: a bold run inside the new text would have shipped as asterisks, which prompted a check of whether the shell had a bold pass at all. It did not. The client and the static shell are separate render paths, and the client had been doing this correctly since marked was introduced, which is exactly why the defect stayed invisible: every human check goes through the browser, where the text looks right. It is the same class as the raw-link defect measured 2 Dec 2026, when 17 of 67 indexable articles shipped [label](/blog/slug) as literal characters, and it was fixed the same way, by extending the function that already existed for links rather than adding a second pass that could drift out of order. The bold pass runs first because a link label may itself be bold, and converting bold second would leave <strong> outside the anchor. Deliberately narrow: only the ** form is handled, because a sitewide scan found zero __bold__, zero *italic* and no unbalanced markers, so nothing else is claimed to work. What would have falsified the diagnosis: a single built page rendering bold without JavaScript. The grep returned 6 pages that did not.

**Verified:**

grep -rl '\\*\\*' dist/public/blog/*/index.html before the fix returning 7 files and after returning 0; grep -o '<strong>' on the previously broken page returning 15 occurrences; the guard proven by injecting the pre-fix code into scripts/prerender.assembled.mjs and rebuilding, which failed 4 of the 6 new tests and named all six affected pages by path; npx vitest run reporting 103 files and 961 tests passing

---
## 2026-12-11 — Blue Raven page got multi-part answer blocks instead of another answer-first rewrite

**Class:** SEO  
**Confidence:** reasoned

**Changed:**

- client/src/data/blog-articles-batch8.ts — three headings on the Blue Raven article became compound questions, each answered in explicit labelled parts: the still-in-business question now splits into still in business, who owns it now, and whether the contract changed; the start-here question splits into where to start, who services a pre-2024 system, and what the September 2024 date changes; the bankruptcy question splits into what a bankruptcy does, what the asset sale did, who holds the obligation now, and what to do about it
- client/src/data/blog-articles-batch8.ts — a dated comment records the baseline, the check date and the KPI so the next editor does not stack another change on the page before the window closes
- Baseline measured from Search Console for 4-10 Dec 2026: 0 clicks, 235 impressions, 0.00% CTR, average position 10.8. The same page already ranked 1.0 for blue raven solar out of business with 7 impressions and 3.7 for is blue raven solar still in business with 10 impressions, and earned zero clicks from either. 28-day context to 10 Dec 2026: 4 clicks, 892 impressions, 0.45% CTR, average position 11.3. After the change the built page carries 9 article H2s as before, 3 of them now compound, and 35 list items inside the article body against 22 before.
- The page already has a 51-word answer-first opening and nine article H2s, so repeating the ADT and Tesla retrofit would have been a second coat of the same paint. The measurement that decided the instrument is the position data: a page ranking 1.0 and 3.7 for two of its queries and still earning no clicks is not being out-ranked, it is being out-answered, and the fix for that is a labelled part a retrieval system can lift rather than more prose. Multi-part blocks are also what the 10 Dec 2026 Quality Rater Guidelines update added a dedicated section for, so the shape is aligned with the stated standard rather than with a guess about the algorithm. The two clusters chosen carry the demand: customer service at 14 impressions and position 8.6, and the out-of-business cluster at 17 impressions across two queries at positions 1.0 and 3.7. The FAQ keeps the short question wording verbatim and is not touched, because those are the strings already matching. What would have falsified the diagnosis: a low average position on the page as a whole, which would have meant the page was simply not ranking. Position 10.8 with two queries at 1.0 and 3.7 is the opposite pattern. No improvement is claimed; the outcome is left empty until 26 Dec 2026.
- node scripts/verify-parse.mjs reporting parsed OK posts=197; npx tsc --noEmit clean; pnpm build producing 584 pages with unchanged page counts; a scripted read of the built HTML confirming all three compound H2s, all three lead-in sentences, 35 article list items and 0 literal asterisks; the fix script run twice to confirm it is idempotent and refusing to write if any anchor is missing
- The dated comment in the article source states the baseline, the check date of 26 Dec 2026 and the KPI, so the next editor can see the experiment is open before changing the page and cannot mistake an in-flight test for an unimproved page. The edit script refuses to write a partial change, so a future edit that moves one anchor cannot silently apply the other two.

**Why:**

The page already has a 51-word answer-first opening and nine article H2s, so repeating the ADT and Tesla retrofit would have been a second coat of the same paint. The measurement that decided the instrument is the position data: a page ranking 1.0 and 3.7 for two of its queries and still earning no clicks is not being out-ranked, it is being out-answered, and the fix for that is a labelled part a retrieval system can lift rather than more prose. Multi-part blocks are also what the 10 Dec 2026 Quality Rater Guidelines update added a dedicated section for, so the shape is aligned with the stated standard rather than with a guess about the algorithm. The two clusters chosen carry the demand: customer service at 14 impressions and position 8.6, and the out-of-business cluster at 17 impressions across two queries at positions 1.0 and 3.7. The FAQ keeps the short question wording verbatim and is not touched, because those are the strings already matching. What would have falsified the diagnosis: a low average position on the page as a whole, which would have meant the page was simply not ranking. Position 10.8 with two queries at 1.0 and 3.7 is the opposite pattern. No improvement is claimed; the outcome is left empty until 26 Dec 2026.

**Verified:**

node scripts/verify-parse.mjs reporting parsed OK posts=197; npx tsc --noEmit clean; pnpm build producing 584 pages with unchanged page counts; a scripted read of the built HTML confirming all three compound H2s, all three lead-in sentences, 35 article list items and 0 literal asterisks; the fix script run twice to confirm it is idempotent and refusing to write if any anchor is missing

**Measure after:** 2026-12-26

---
## 2026-12-11 — Search Console generative-AI scope returns data and had never been pulled

**Class:** infrastructure  
**Confidence:** measured

**Changed:**

- scripts/gsc-generative-ai-baseline.mjs — new, pulls scope=generativeAi by date, month, page, country, device and month by page, and writes /tmp/gsc-genai-baseline.json
- scripts/gsc-blue-raven-baseline.mjs — new, records the Blue Raven page and query baseline and probes the same scope for that page
- First pull on 11 Dec 2026 returned 241 clicks and 8,977 impressions at a 2.68% CTR for 18 May to 10 Dec 2026, a channel that appears in none of the previous reports. The earliest date the API returns is 18 May 2026. By month: 4 clicks in the partial May window, 45 in June at 3.30%, 1 in July, 24 in August at 3.41%, 52 in September at 2.43%, 59 in October at 2.33%, 38 in November at 2.23% and 18 in the first ten days of December at 3.70%. By device, MOBILE is 190 clicks from 4,476 impressions at 4.24% against DESKTOP at 47 from 4,373 at 1.07%, a four-fold gap. The largest pages are GoodLeap at 41 clicks and 2,641 impressions, Sunrun at 50 and 1,699, Blue Raven at 28 and 1,588 and how-to-get-out-of-a-solar-contract at 18 and 700. The scope returns no position field at all, which is a property of the scope and not missing data.
- The 11 Dec briefing asked for the scope to be added and a baseline recorded. The reason this matters more than a routine pull is the CTR: 2.68% is roughly four times the site's ordinary organic CTR over the same era, and those 241 clicks are not counted in the standard web search report, so every prior performance report understated demand. Blue Raven is the third-largest page in the channel at 1,588 impressions, which reframes that page's experiment entirely: a page with 235 impressions in the standard report is also being consumed through AI answers where position is not reported and the ordinary report cannot see it. The mobile-to-desktop gap of 4.24% against 1.07% is consistent with AI answers being consumed on phones, and it is the strongest single argument for keeping every page fast and readable on mobile. Nothing here is a ranking claim, because the scope cannot be ranked; it is recorded as measurement so the baseline exists before any future change is judged against it. The July 2026 figure of 1 click from 2 impressions is consistent with the standing rule to exclude July 2026 from trend statements.
- node scripts/gsc-generative-ai-baseline.mjs against property sc-domain:breakyoursolarcontract.com returning 241 clicks, 8,977 impressions and 2.68% CTR for 18 May to 10 Dec 2026; the same script printing pos=n/a rather than NaN for every row, because the scope returns no position field; the monthly, per-page, per-country and per-device breakdowns written to /tmp/gsc-genai-baseline.json
- The baseline is recorded here as a dated measurement before any change is judged against it, so a future report cannot present this channel as new growth when it has been running since at least 18 May 2026. The script prints pos=n/a instead of a number, so no future summary can report a generative-AI position that the scope does not return.

**Why:**

The 11 Dec briefing asked for the scope to be added and a baseline recorded. The reason this matters more than a routine pull is the CTR: 2.68% is roughly four times the site's ordinary organic CTR over the same era, and those 241 clicks are not counted in the standard web search report, so every prior performance report understated demand. Blue Raven is the third-largest page in the channel at 1,588 impressions, which reframes that page's experiment entirely: a page with 235 impressions in the standard report is also being consumed through AI answers where position is not reported and the ordinary report cannot see it. The mobile-to-desktop gap of 4.24% against 1.07% is consistent with AI answers being consumed on phones, and it is the strongest single argument for keeping every page fast and readable on mobile. Nothing here is a ranking claim, because the scope cannot be ranked; it is recorded as measurement so the baseline exists before any future change is judged against it. The July 2026 figure of 1 click from 2 impressions is consistent with the standing rule to exclude July 2026 from trend statements.

**Verified:**

node scripts/gsc-generative-ai-baseline.mjs against property sc-domain:breakyoursolarcontract.com returning 241 clicks, 8,977 impressions and 2.68% CTR for 18 May to 10 Dec 2026; the same script printing pos=n/a rather than NaN for every row, because the scope returns no position field; the monthly, per-page, per-country and per-device breakdowns written to /tmp/gsc-genai-baseline.json

---

## 2026-12-11 — Retrofit the ADT Solar page: answer-first opening, three compound questions answered in parts, one infographic

**Class:** SEO

**Changed:**
- client/src/data/blog.ts - new optional heroCredential field on BlogPost, opt-in per article so a page that does not set it renders exactly as before
- client/src/components/ArticleHero.tsx - renders the credential strip under the case-review call to action when the article supplies one, marked data-article-credential
- client/src/pages/BlogPost.tsx - passes heroCredential through both the database branch and the static-fallback branch, because the two are separate render paths and a field wired into only one is a field half the visitors never see
- scripts/prerender.p2.txt - loadBlogData now reads heroCredential and buildMetaMap carries it into the blog meta map, for the same reason audioUrl had to be carried: a field absent from the meta map never reaches the served HTML
- scripts/prerender.p4.txt - buildBlogUniqueContent emits the credential above the body copy in the static shell, so the string is in the crawlable HTML and not only in the hydrated client
- client/src/data/blog-articles-batch6.ts - the opening answer-first paragraph expanded from 36 words to 50, so the page answers inside the first screenful instead of making a reader and a retrieval system work to find the answer
- client/src/data/blog-articles-batch6.ts - the bankruptcy heading became a compound question and is now answered in three labelled parts: shut down, bankruptcy filing, and whether the contract is voided
- client/src/data/blog-articles-batch6.ts - the loan heading became a compound question and is now answered in three parts: who you pay, what changed, and what you can do about it
- client/src/data/blog-articles-batch6.ts - new compound heading on ownership, warranty and who to call, answered in three parts, followed by an infographic mapping four documents to four questions
- client/src/data/blog-articles-batch6.ts - heroCredential set, stating what the article was source-checked against and that Solar Freedom is not a law firm
- one infographic uploaded as adt-solar-records-map_4bf99981.png, rendered at 800 CSS px and 2x device scale to 1600x1850, smallest text 10.1px in the real 623px container

**Why:** The brief asked for three things on this page: a 40-to-60 word answer-first opening, three compound-question headings each answered in explicit parts, and a case-review call to action with credentials above the fold. Measuring the page before touching it showed the opening already existed at 36 words, just under the range, and that none of the 13 headings asked a compound question. That matters because the December core update was pre-announced with a focus on longer and more complex questions, and a page whose headings ask one question at a time gives a retrieval system no single heading to match a two-part query against. The three headings chosen are the three the page already answers in the body: whether the shutdown voids a contract, what happens to the loan, and who owns the system and honours the warranty. Converting them to compound questions and answering each in labelled parts changes the shape of the answer without inventing a claim, which is the constraint that matters here: this is an article about a company that exited a business line, and a fabricated fact would be worse than a poorly shaped heading. On the call to action, the hero already carried a working case-review button; what it did not carry was any statement of who checked the article or what it is not, so the credential strip was added as an opt-in field rather than by editing the hero globally. Opt-in is deliberate: the GoodLeap page is frozen to 24 Dec for a running experiment and must not change, and a global hero edit would have altered it. No ranking or traffic improvement is claimed here. The baseline is recorded, the change is recorded, and the outcome is left empty until the check date.

**Verified:** node scripts/verify-parse.mjs reporting parsed OK posts=197 after every edit; npx tsc --noEmit clean; pnpm build producing 584 pages with unchanged page counts (302 city, 19 company, 51 state-law, 197 blog); a scripted read of the built HTML reporting 14 article H2s, 5 question-shaped headings of which 3 are compound, a 50-word opening, 1 in-body infographic and the credential strip present; a byte-level diff of the frozen GoodLeap page against a pre-change copy showing no article content change; node scripts/render-infographic.mjs reporting 1600x1850px with the smallest text at 10.1px in the real 623px container

**Evidence:** Baseline measured over the 28 days to 1 Dec 2026 from Search Console: 1 click, 159 impressions, 0.63% CTR, average position 12.2. After the change the built page carries 14 article H2s against 13 before, 5 question-shaped H2s, 3 of them compound, and 1 in-body infographic where it carried 0 images in the body. The opening paragraph measures 50 words against the 40-to-60 range the brief specified. Check date is 26 Dec 2026, which is 15 days after the change.

## 2026-12-11 — Retrofit the Tesla Solar and SolarCity page: answer-first opening, three compound questions, one infographic

**Class:** SEO

**Changed:**
- client/src/data/blog.ts - new optional heroCredential field on BlogPost, opt-in per article so a page that does not set it renders exactly as before
- client/src/components/ArticleHero.tsx - renders the credential strip under the case-review call to action when the article supplies one, marked data-article-credential
- client/src/pages/BlogPost.tsx - passes heroCredential through both the database branch and the static-fallback branch, because the two are separate render paths and a field wired into only one is a field half the visitors never see
- scripts/prerender.p2.txt - loadBlogData now reads heroCredential and buildMetaMap carries it into the blog meta map, for the same reason audioUrl had to be carried: a field absent from the meta map never reaches the served HTML
- scripts/prerender.p4.txt - buildBlogUniqueContent emits the credential above the body copy in the static shell, so the string is in the crawlable HTML and not only in the hydrated client
- client/src/data/blog-articles-batch10.ts - the opening paragraph rewritten from 60 words to 47, so the page answers inside the first screenful rather than opening with a list of seven agreement types
- client/src/data/blog-articles-batch10.ts - the agreement-identification heading became a compound question answered in three parts: which agreement, which company, and what to pull
- client/src/data/blog-articles-batch10.ts - the home-sale heading became a compound question answered in four parts, adding the refinance case and naming the assumption agreement the buyer actually signs
- client/src/data/blog-articles-batch10.ts - new compound heading on support, answered in three parts: how to reach Tesla, what to say, and what to do when the request stalls
- client/src/data/blog-articles-batch10.ts - heroCredential set, stating what the article was source-checked against and that Solar Freedom is not a law firm
- one infographic uploaded as tesla-solar-agreement-map_09e46da2.png, rendered at 800 CSS px and 2x device scale to 1600x1508, smallest text 10.1px in the real 623px container

**Why:** This page is the weakest of the two retrofit targets, with 83 impressions and an average position of 20.8 over 28 days, and its headings were written as internal task labels rather than as questions anyone actually types. Identify the Agreement and the Parties, Check the Written Warranty and Performance Terms and Create a Fact-Specific Support or Dispute File are headings for a checklist, not for a search query. The retrofit converts three of them into the questions the page already answers, which is what the December core update's stated focus on longer and more complex questions rewards. The home-sale heading is the highest-intent one on the page, because a homeowner who is mid-transaction is the closest to booking a call, so it gains the most: the refinance case, which the original heading did not cover at all, and the specific document the buyer signs, which is the practical question behind the search. One constraint shaped the whole edit. The page already ranks 10.5 and 11.5 for two UCC-1 termination queries, so the UCC-1 answer, the callout that explains a fixture filing is not a lien on the home, and the title that surfaces the term are all left untouched. Rewriting the content that already ranks would risk the only positions this page holds in order to improve positions it does not. No ranking or traffic improvement is claimed here; the baseline is recorded and the outcome is left empty until the check date.

**Verified:** node scripts/verify-parse.mjs reporting parsed OK posts=197 after every edit; npx tsc --noEmit clean; pnpm build producing 584 pages with unchanged page counts; a scripted read of the built HTML reporting 10 article H2s, 3 compound-question headings, a 47-word opening, 1 in-body infographic and the credential strip present; a check confirming the UCC-1 callout and the meta title that carries the UCC term are unchanged; node scripts/render-infographic.mjs reporting 1600x1508px with the smallest text at 10.1px in the real 623px container

**Evidence:** Baseline measured over the 28 days to 1 Dec 2026 from Search Console: 0 clicks, 83 impressions, average position 20.8. After the change the built page carries 10 article H2s against 7 before, 3 compound-question headings, 1 in-body infographic where it carried none, and the opening paragraph measures 47 words against the 40-to-60 range the brief specified. The page already ranked 10.5 for tesla ucc termination and 11.5 for tesla ucc termination request before this change, so the UCC-1 content is left exactly where it was. Check date is 26 Dec 2026, which is 15 days after the change.

## 2026-12-11 — Pin the Fresno article into the editorial link block of every city, company and state-law page

**Class:** SEO

**Changed:**
- scripts/prerender.p3.txt - added PRIORITY_ARTICLE_PINS, a dated list of articles that must appear in the editorial link list of the page types that call pinnedArticlePairs, and pinnedArticlePairs itself, which resolves a pin against LINK_INDEX so a later title edit flows through instead of going stale in the list
- scripts/prerender.p3.txt - the city_page branch now pushes pinnedArticlePairs before rotate(LINK_INDEX.blogs, urlPath, 3), so a pinned article no longer depends on where the path hash lands
- scripts/prerender.p3.txt - the company, service and state-law branch now pushes pinnedArticlePairs before the article rotation, ahead of the hub cluster that previously consumed the entire budget
- server/internalLinks.test.ts - new 8th test, the editorial link block is not starved of article links, which fails if any indexable city page, company page or indexable state-law page renders an editorial list containing zero article links

**Why:** The brief asked for internal links from the blog hub, the Freedom Forever page and the California city pages, with a 28 Dec creditors meeting as the news peg. Measuring first showed the hub and the Freedom Forever article were already linked, but that the city and company coverage was an accident of rotation rather than a decision: a city page fills its editorial slots from rotate(LINK_INDEX.blogs, urlPath, 3), a deterministic hash over the page path, so whether a given article appears is decided by the hash rather than by the article's importance. A newly published article therefore enters the library linked from whichever pages the hash happens to pick. That is the same mechanism as the hub-cap defect fixed on 9 Dec, one layer down, and it is why the owner keeps seeing the same four or five pages surface: the rotation rewards age, not relevance. Measuring also exposed a second defect on the same path. The company, service and state-law pages pushed the whole 16-link hub cluster first and only then pushed the article rotation, and the cap consumed the entire budget before an article was ever considered, so 19 company pages and 51 state-law pages linked to no article at all. Nothing failed and every rendered link was correct, which is exactly why it went unnoticed. The fix is two-part and deliberately narrow: a dated pin for the article with a live news peg, and a cap derived from the constants so a new hub link can never silently re-create the starvation. The pin carries pinnedOn and expiresAfter because it exists for a story with a deadline, not as a permanent fixture, and leaving it in place after 31 Jan 2027 would turn a deliberate exception into an accidental favourite. No ranking or traffic improvement is claimed here; the change is a crawl-path and link-equity fix and its effect is not measurable until a like-for-like window closes.

**Verified:** node scripts/prerender.mjs rebuilding 584 pages with the same page counts as before (302 city, 19 company, 51 state-law, 197 blog); a scripted recount of the built HTML showing 27/27 indexable city pages, 19/19 company pages and 51/51 state-law pages linking to the article, against 2/27 and 0/19 before; a runtime probe printing cap=23 HUB=16 PINS=1 pairs=24 for the Freedom Forever page, confirming the cap and not the pair count is what sizes the list; npx tsc --noEmit clean; npx vitest run green at 102 files and 954 passed with 3 skipped; node scripts/trust-governance-audit.mjs passed; node scripts/audit/verify-1202-batch.mjs 22/22 checks over 584 built pages

**Evidence:** Measured 11 Dec 2026 against the built output before the change: the Fresno article held 20 inbound links sitewide, but only 2 of the 27 indexable city pages linked to it and 0 of the 19 company pages linked to it at all. After the change the same three measurements are 27 of 27, 19 of 19, and 51 of 51 state-law pages, with total sitewide inbound links to the article rising from 20 to 391. The guard was proven by injecting the pre-fix cap of 12 back into the cap expression and rebuilding: the new test failed and named exactly the 3 state-law pages and the company pages that had no article link, then passed again once the fix was restored.

## 2026-12-11 — Correct the editorial cap to count one slot for the home link, not the pair's length

**Class:** defect

**Changed:**
- scripts/prerender.p3.txt - the editorial cap now reads 1 + HUB_LINKS.length + PRIORITY_ARTICLE_PINS.length + 4 instead of HOME_LINK.length + HUB_LINKS.length + PRIORITY_ARTICLE_PINS.length + 4

**Why:** This is a units error in the fix recorded directly above, caught by probing the running code rather than by reading it, and it is recorded separately because the class of mistake is worth remembering: a constant named for a link was used as though it measured a link's cost, and the two are only equal while the link happens to be a single string. The symptom would have been a single missing article link per page on the branch with the most pages, which is small enough to pass every visual check and every assertion that only asks whether some article link is present. The probe is what made it visible, and the corrected expression now reads as a count of slots rather than a count of array elements, with a comment recording why.

**Verified:** a runtime probe injected into the assembled prerender printing cap, HUB_LINKS.length, PRIORITY_ARTICLE_PINS.length and the pre-slice pair count for a named page, run before and after the correction; node scripts/prerender.mjs rebuilding 584 pages; npx vitest run green at 102 files and 954 passed with 3 skipped; npx tsc --noEmit clean

**Evidence:** Measured 11 Dec 2026 with a runtime probe against the assembled prerender: the cap evaluated to 23 while the pair list it was sizing held 24 entries, so one article link was being trimmed from every company, service and state-law page. The probe printed cap=23 HUB=16 PINS=1 pairs=24 for the Freedom Forever page. HOME_LINK is a 2-element pair, so reading its length returns 2 while it occupies one slot; the same mistake would have silently under-sized the blog-hub cap if the same expression had been reused there.

## 2026-12-11 — Add a pin-expiry check so a dated priority article cannot become a permanent favourite

**Class:** SEO

**Changed:**
- server/internalLinks.test.ts - the editorial starvation test now also asserts that every entry in PRIORITY_ARTICLE_PINS carries a pinnedOn date, an expiresAfter date and a live link pair, and that no pin is past its expiry on the day the test runs

**Why:** A hard-coded favourite in the link builder is the same failure mode as the fixed hub cap recorded on 9 Dec: a number or a list that was correct when written, silently wrong later, and invisible in the output. The pin is justified for a story with a 28 Dec creditors meeting and a licence that lapses on 31 Dec 2026, but the justification expires and the code would not. Tying the check to expiresAfter means the pin has to be renewed deliberately or removed, and the failure message names the article so the decision is obvious. This is deliberately a test rather than an automatic removal: removing a link automatically on a date would be an unreviewed content change to live pages, which the standing guardrails do not allow.

**Verified:** npx vitest run server/internalLinks.test.ts green at 8 tests after the check was added; a deliberate injection of an entry with expiresAfter set in the past failing the test and naming the article; node scripts/prerender.mjs rebuilding 584 pages; node scripts/audit/verify-1202-batch.mjs 22/22 checks over 584 built pages

**Evidence:** Added 11 Dec 2026 with the pin itself. The pin for the Fresno article carries pinnedOn 2026-12-11 and expiresAfter 2027-01-31, which is the day after the contractor licence on the story lapses and the creditors meeting on 28 Dec 2026 has passed. The check reads the pin list from the prerender source text and fails if an entry is missing either date, or if today is later than expiresAfter, so the exception cannot outlive its news peg without a red test.

## 2026-12-09 — Start the GoodLeap 14-day experiment: answer-first opening, question headings, one image

**Class:** SEO  
**Confidence:** reasoned

**Changed:**
- `client/src/data/blog-articles-batch9.ts` — one answer-first paragraph of 40 words placed above the existing `Sound familiar` heading, so the page answers before it asks the reader to recognise themselves
- `client/src/data/blog-articles-batch9.ts` — three question-shaped H2s using the exact long multi-part phrasings from the brief, each with an answer, placed directly after `The short answer` section
- `client/src/data/blog-articles-batch9.ts` — one infographic beside the text, the four document checks, rendered at 800 CSS px and uploaded as `goodleap-loan-review-checks_f9466983.png`
- `client/src/data/blog-articles-batch9.ts` — a dated comment marks the changed region and states the baseline, the freeze and the KPI, so a later editor can see the experiment without reading this log

**Why:** Baseline measured over 10 Nov to 8 Dec 2026 from Search Console: 21 clicks, 2,217 impressions, 0.95% CTR, average position 8.0. The page now carries 12 H2s and 1 in-body image where it carried 9 H2s and 0, and the 3 added H2s are the exact question phrasings supplied in the brief. Check date is 24 Dec 2026, which is 14 days after the change. The brief asked for a controlled test rather than a broad rewrite, so the three edits are the only ones made and the page is frozen for 14 days. The reason for each: an answer-first opening matters because a page that opens with a symptom list makes a reader and an answer engine both work to find the answer, and the December core update is expected to reward pages that answer longer and more complex questions directly; question-shaped H2s matter because the queries this page receives are long and multi-part, and a heading that matches the query phrasing gives both a reader and a retrieval system an unambiguous match to lift; and an image beside the text is what the current AI-search guidance asks for and what the owner has asked for repeatedly. The freeze is the part that makes the test worth running at all. Stacking a second change on top before the window closes would make the result unattributable, which is the mistake this log exists to prevent. No ranking, traffic or appointment improvement is claimed here: the baseline is recorded, the change is recorded, and the outcome is left empty until the check date.

**Verified:** `node scripts/verify-parse.mjs` reporting parsed OK posts=197 after the edit; `npx tsc --noEmit` clean; a section-order check confirming the answer-first paragraph precedes the `Sound familiar` heading and the 3 question H2s follow `The short answer`; `node scripts/render-infographic.mjs` reporting the image at 1600x1544px with the smallest text at 10.1px in the real 623px container

**Recurrence guard:** A dated comment inside the article marks the changed region with the baseline, the freeze end date and the KPI, so a future editor sees that this page is mid-experiment before touching it, and the change-log entry carries `measureAfter` so the admin view reports it as pending rather than as a result.

**Measure after:** 2026-12-24

---

## 2026-12-09 — Raise the FAQ cap to 10 and add a guard against two articles on one event

**Class:** SEO  
**Confidence:** measured

**Changed:**
- `shared/faq-policy.json` — `maxRenderedItems` raised from 8 to 10, with the measurement and the reason recorded in `_history`
- `server/internalLinks.test.ts` — added a 6th test that fails when two indexable articles share an event-specific slug token, plus a 7th that fails when a recorded overlap stops colliding so the allowance list cannot go stale
- `server/internalLinks.test.ts` — `KNOWN_TOKEN_OVERLAPS` records 5 pre-existing token collisions found by the new check, 3 of them one real escalator-clause pair that is queued for consolidation

**Why:** Measured 9 Dec 2026 across all 192 articles: FAQ counts were 10 items x1, 8 x5, 7 x6, 6 x12, 5 x14, 4 x27, 3 x90, 2 x14, 1 x23, so exactly 1 article exceeded the old cap of 8 and the change alters rendering on 1 page only. The first run of the new slug-token check found 5 collisions among the 68 indexable articles, of which 3 tokens describe one genuine pair: `solar-contract-escalator-clause-explained-how-to-fight-it`, which holds 8 inbound links, and `solar-escalator-clause-what-it-is-how-to-fight`, which holds 0. The FAQ failure was real and would have shipped: the merged Solar Negotiators page carries 10 questions, and with the cap at 8 the pre-render shell would have emitted FAQPage markup for 10 while the rendered page showed 8, which is the exact structured-data violation PR #58 caused on 23 pages and that `faqParity.test.ts` exists to catch. Raising the cap was chosen over cutting 2 questions because the measurement shows the change is bounded to 1 page, because the owner has asked repeatedly for swarming FAQs on every article, and because the FAQ section renders as collapsed accordions so the wall-of-text concern that first set the cap does not apply. The duplicate guard is the more important half: the Solar Negotiators collision happened because two agents wrote the same page with entirely different slugs, so any check based on slugs would have caught nothing, while the shared subject token is what actually identifies the overlap. The guard is a ratchet rather than a hard block because 5 collisions already existed before it, and silently failing the suite on pre-existing conditions would have made the whole check easy to delete rather than act on.

**Verified:** `npx vitest run server/faqParity.test.ts` reporting 8 tests passing after the cap change; the same suite failing with the exact message about the 10-item array before it; `npx vitest run server/internalLinks.test.ts` reporting 7 tests passing; injection proof by adding `solar-negotiators-bankruptcy` back to `blogSlugs`, which failed both the hub-coverage test and the new token test naming the negotiators token, then passed again once removed; the distribution scan over 192 articles

**Recurrence guard:** `faqParity.test.ts` already holds both the client and the pre-render shell to one number in `shared/faq-policy.json`, so the cap cannot be raised on one side only, and the new token test fails on any future pair of indexable articles that share an event-specific slug token unless the overlap is recorded with a reason.

**Measure after:** 2027-01-09

---

## 2026-12-09 — Consolidate two competing Solar Negotiators pages into one before either deployed

**Class:** SEO  
**Confidence:** verified

**Changed:**
- `client/src/data/blog-articles-batch21.ts` — merged the mirror version into this one: absorbed its four in-body images, its PACE assessment section, its proof-of-claim specifics, its CSLB classification list and its bond-claim mechanics; the retired article object was removed
- `shared/index-eligibility.json` — removed `solar-negotiators-bankruptcy` from `blogSlugs`, taking the indexable blog set from 69 back to 68
- `client/public/llms.txt`, `client/public/llms-full.txt` and `client/public/sitemap.xml` — regenerated so the retired path is absent and the kept path is present
- `client/src/data/blog-articles-batch21.ts` — adopted the `compactLayout` flag the mirror added for list, callout and stat spacing, and the supporting `BlogPost.tsx` change that makes it opt-in per article

**Why:** On 9 Dec 2026 the GitHub mirror held 2 commits not present locally: PR #62 and PR #63, which published a second article on the same event at the slug `solar-negotiators-bankruptcy`. Both that path and the path built here returned 404 when checked live the same day, so neither had deployed. The merge left 4 conflicting files: the 3 generated public files and the batch21 data file. After consolidation the indexable blog set is 68 and the retired slug appears 0 times in `llms.txt`, `llms-full.txt` and `sitemap.xml`, while the kept slug appears once in each. This is the first time two agents have written the same page, and the failure mode is specific: two indexable articles competing for one query split their own impressions, internal links and crawl attention, and neither reaches the ranking the same page would have on its own. The window to fix it was narrow and is now closed — both paths were still 404 on the live site, so consolidating cost nothing and retiring a slug that never deployed needs no redirect. The page built here kept its slug because that slug and its 14 headings were already registered in the eligibility set, the meta keyword map, the pre-render list and the sitemap, and because its sourcing goes to the docket for the case number, trustee, judge and meeting date rather than to a third-party summary. The mirror version was not discarded: it carried four generated images where this page had one stock photo and one infographic, plus PACE detail, proof-of-claim mechanics and the CSLB classification list, all of which were absorbed. The merge was done as a git merge rather than by copying files so that the mirror keeps a common ancestor and the next sync is a fast-forward instead of a second conflict.

**Verified:** `node scripts/verify-parse.mjs` reporting parsed OK posts=197; `npx tsc --noEmit` clean; a git diff of the merged batch21 file showing one article object and no second slug; grep counts of 0 for the retired slug and 1 for the kept slug across `llms.txt`, `llms-full.txt` and `sitemap.xml`; `pnpm build` and the full vitest suite run against the merged tree

**Recurrence guard:** A slug that reaches `shared/index-eligibility.json` is checked against the live sitemap and the mirror before publication, so a page published from outside this task is detected as a duplicate before it indexes rather than after both versions have split their signals.

**Measure after:** 2027-01-09

---

## 2026-12-09 — Recover 5 articles the blog hub was silently dropping from its own index

**Class:** SEO  
**Confidence:** measured

**Changed:**
- `scripts/prerender.p3.txt` — `buildInternalLinks` sized the `/blog` hub cap to `LINK_INDEX.blogs.length + HUB_LINKS.length` instead of the fixed 60 it used before
- `server/internalLinks.test.ts` — added a 5th test that reads the BUILT blog hub and fails if any linkable article is absent from it
- `docs/article-standard.md` — recorded the hub-coverage rule and the related-block `slice(0, 3)` behaviour that the standard never stated

**Why:** Measured 9 Dec 2026: the linkable article set was 64 against a hard hub cap of 60, so the `/blog` hub omitted 5 articles — `nevada-net-metering-tier-which-one-am-i`, `nevada-solar-payment-before-permission-to-operate`, `nevada-solar-survey-price-increase-new-cancellation-window`, `selling-las-vegas-home-with-solar-lease-or-loan` and the article published today. After the fix the built hub contains 64 unique article links and all 5 are present. This is the same defect class as the 36-orphan measurement from 2 Dec, one layer up: the content was fine and the cap was the problem. The blog hub exists to be the crawl entry point for the whole library, so a cap smaller than the set silently orphans the tail — and because the dropped items were the newest ones in list order, every future article would have been dropped on publication day without any test going red. The check reads the built HTML rather than the cap expression on purpose, because a source scan of the arithmetic would have passed while the served page stayed short. The failure was reproduced by restoring the old cap, which failed the new test with exactly those 5 slugs, and the test passed again once the fix was restored.

**Verified:** `npx vitest run server/internalLinks.test.ts` reporting 5 tests passing after the fix and 1 of 5 failing with the pre-fix cap injected; a built-HTML count of 64 unique `/blog/` hrefs on `dist/public/blog/index.html`; `npx tsc --noEmit` clean; `pnpm build` reporting 584 pre-rendered pages; trust governance audit passed; 102 test files with 950 tests passing

**Recurrence guard:** The new test asserts coverage of the built hub against the indexable set minus redirected and quarantined paths, so the cap can never again be smaller than the library without failing the suite, and it is injection-proven against the exact pre-fix expression rather than a synthetic stand-in.

**Measure after:** 2027-01-09

---

## 2026-12-09 — Publish the Solar Negotiators Chapter 7 page and give it its first inbound links

**Class:** content  
**Confidence:** verified

**Changed:**
- `client/src/data/blog-articles-batch21.ts` — new article, `solar-negotiators-closed-fresno-central-valley-homeowners`, 8 FAQ entries and a numbered sources block
- `client/src/data/blog.ts` — registered batch21 in the import list and the `blogPosts` aggregation
- `scripts/prerender.p2.txt` — added `blog-articles-batch21.ts` to the pre-render blog file list so the page gets a static shell
- `shared/index-eligibility.json` — added the slug to `blogSlugs` and moved `asOf` to 2026-12-09
- `shared/page-meta-keywords.json` — 5 keywords for the new path
- `scripts/add-solar-negotiators-inbound-links.py` — new script that adds one contextual inbound link from `solar-installer-out-of-business` and one from the Freedom Forever Chapter 7 page
- `docs/drafts/solar-negotiators-fresno-draft.md` — the fact-verification table and the do-not-claim list used while writing

**Why:** Solar Maintenance Pros, Inc. dba Solar Negotiators announced closure on 18 Nov 2026 and filed Chapter 7 on 30 Nov 2026 as case `1:26-bk-15144` in the U.S. Bankruptcy Court for the Eastern District of California, per the docket read on 9 Dec 2026; CSLB licence 1021919 showed current and active with a $25,000 bond, bond no. 100333798, on the same date. The new page ships as 1 of 108 sitemap URLs and 1 of 197 pre-rendered blog pages, with 0 trust-claim findings against it. The docket, not news coverage, was used as the source of record because the docket is the only place the case number, judge, trustee, debtor counsel and the 28 December meeting of creditors appear together and can be checked by a reader. The page deliberately does not publish a claims deadline, because no bar date appeared in the docket as of the read date, and it says so explicitly rather than leaving a gap a reader might fill with a guess. Two competitor pages rank for this event with a referral form and no primary sources, so the differentiator is the dated record plus the two California routes that survive a closure — a surety bond claim and a CSLB complaint — and a reader is told to verify each against the live record rather than trusting the snapshot. The first version of the inbound-link script deleted the original paragraph and broke both target modules; it was reverted, rewritten to re-emit the anchor verbatim, and now re-parses the modules before reporting success.

**Verified:** `node scripts/verify-parse.mjs` reporting parsed OK posts=197; `npx tsc --noEmit` clean; `pnpm build` reporting 584 pages and 197 blog posts; `node scripts/generate-sitemap.mjs` reporting 108 URLs with the new path present; `node scripts/audit/verify-1202-batch.mjs` reporting 22 of 22 checks over 584 pages; `python3 scripts/audit-indexable-trust-claims.py` reporting 0 findings on the new path; all 4 conversion paths present on the built page

**Recurrence guard:** The inbound-link script re-emits the original anchor verbatim and re-parses both target modules before reporting success, so a future link insertion cannot delete the paragraph it was supposed to add to, and every figure on the page traces to a dated primary record rather than to news coverage of the closure.

**Measure after:** 2027-01-09

---

## 2026-12-02 — Stopped shipping raw Markdown to crawlers, which hid 47 internal links from anything that does not run JavaScript
**Class:** defect  |  **Confidence:** measured
**Changed:**
- scripts/prerender.p2.txt, p3.txt and p4.txt — added linkifyMarkdownLinks and plainTextAnswer helpers and applied them to the three places the shell emits authored copy: article paragraphs and callouts, list items, and FAQ answers; the assembled file was regenerated from the parts with node scripts/prerender.mjs, not edited directly
- scripts/fix-prerender-markdown-links.py and scripts/fix-prerender-faq-links.py and scripts/fix-prerender-faq-jsonld.py — the three idempotent scripts that apply the change, each asserting an exact occurrence count so a future fifth emit site fails loudly instead of silently shipping raw markdown
- scripts/audit/audit-raw-markdown-links.mjs — new, measures raw markdown surviving into built HTML against the count authored in source
- scripts/verify-jsonld-faq.mjs and scripts/verify-parse.mjs — new, confirm FAQPage JSON-LD still parses and its answers carry no markdown syntax, and that the article data modules still import
**Why:**
This is the same class of defect as the dead relatedSlug fix, one layer deeper, and it is the one that most directly undermines the AEO and GEO goal the owner set. Article copy is authored in Markdown and converted on the client by normalizeArticleMarkup, which runs marked.parse. The pre-rendered shell emitted section.content straight into a paragraph tag with escapeHtml and no conversion, so the served HTML contained the source characters instead of an anchor. A reader who runs JavaScript saw a working link and never noticed; a crawler that does not run JavaScript saw square brackets and a URL in parentheses. That matters because the major answer engines largely do not execute JavaScript, so 47 internal links the library was carefully written to carry were invisible to exactly the audience this content is built to win. It also means the whole internal-link campaign measured earlier today would have produced no crawlable benefit for non-JS engines. The fix is applied after escapeHtml and after the governance filter on purpose, so the filter still sees the original Markdown and a claim cannot be hidden inside link text, and the URL is escaped separately so it cannot inject attributes. Only paragraphs, list items and FAQ answers carry markdown links in this library, measured before the change, so the surface is narrow and each site is counted rather than assumed.
**Verified:**
Measured 2 Dec 2026 against the built HTML in dist/public. Before: 17 of the 67 indexable articles shipped raw markdown in the body, 52 occurrences against 47 authored in source, and real anchors inside article bodies totalled 242. After: 0 articles ship raw markdown, 0 occurrences remain in visible HTML or in JSON-LD, and anchors inside article bodies rose from 242 to 292. The single worst page, how-to-file-a-complaint-against-solar-company-attorney-general, went from 13 raw occurrences to 0 and from 5 anchors to 16. Verified on the rendered page: the literal string [how to cancel a Momentum Solar contract](/blog/momentum-solar-cancel-contract) is now a real anchor. Full gate: tsc clean, 583 pages pre-rendered, 102 test files with 949 tests passed and 3 skipped, trust governance audit passed.
**Prevents recurrence:** The audit script compares raw markdown surviving into built HTML against the count authored in source, so any new emit path that forgets to convert shows up as a nonzero gap rather than as square brackets on a live page, and each fix script asserts an exact occurrence count so an added fifth site aborts the script instead of passing quietly.

## 2026-12-02 — Linked 12 orphaned articles into the internal graph, taking orphans from 36 to 24 of 67
**Class:** SEO  |  **Confidence:** measured
**Changed:**
- client/src/data/blog.ts, blog-articles-batch4.ts, blog-articles-batch6.ts, blog-articles-batch8.ts, blog-articles-batch9.ts, blog-articles-batch15.ts and blog-extra.ts — one contextual inline sentence added to the end of the content array of each of 12 source articles, each carrying a markdown link to an article that previously had no inbound internal link from anywhere on the site
- scripts/add-orphan-inbound-links.py — the script that applies the 12 links, rewritten after three failures so that it normalises a missing comma before the array close and places the new paragraph above a trailing heading instead of underneath it, then proves the modules still import and rolls the whole run back if they do not
- scripts/verify-parse.mjs — new, bundles the data modules and fails if they no longer parse, so any future rewrite of client/src/data cannot be committed without proof that the library still loads
- server/internalLinks.test.ts — new guard with 4 tests and a ratchet ceiling of 24 orphans, injection-proven: 2 of the 4 tests fail against the pre-fix data and all 4 pass after
**Why:**
The owner has asked repeatedly why the site keeps surfacing the same four or five pages, and the internal link graph is the measurable mechanism: eight articles held almost every internal link while 36 held none, so an orphan had no internal link equity, no reader path in from a sibling article, and far less recrawling regardless of how good its copy was. The fix had to be inline links rather than relatedSlugs because getRelatedPosts is called with count 3 and slices the resolved array, so only the first three relatedSlugs of any article are ever rendered and a fourth entry changes nothing on screen. Three earlier attempts at this rewrite corrupted data files and were reverted, and the cause was not bracket counting in general but one specific detail: several records end their content array with a bare heading that carries no trailing comma, so inserting before the array close produced a closing brace immediately followed by an opening brace. The script now normalises that comma, places the paragraph above the trailing heading so the article does not end on a dangling References heading, and refuses to keep its own work unless the modules still import. The fix is deliberately partial rather than complete, because most of the 24 remaining orphans are thin city and state pages that need substantive content work before a link into them is worth a reader's click.
**Verified:**
scripts/audit-internal-links.mjs reporting orphans 36 before and 24 after and median inbound links 0 before and 1 after; scripts/verify-parse.mjs reporting parsed OK posts=196; npx tsc --noEmit clean; npx vitest run server/internalLinks.test.ts passing 4 of 4 after a deliberate injection of the pre-fix data failed 2 of 4.
**Prevents recurrence:** A ratchet test records the orphan ceiling and fails the build if the count ever rises, so a newly published article cannot join the indexable set without an inbound link, and the high-authority articles that hold the link equity are individually required to link out rather than hoard it.

## 2026-12-02 — Rewrote the three priority-brand articles from stubs and corrected a warranty page about a company that is gone

**Class:** content  |  **Confidence:** measured

**Changed:**
- client/src/data/blog-articles-batch8.ts — palmetto-solar-complaints expanded from 193 to 593 body words with 7 h2 sections, loanpal-solar-loan-complaints from 147 to 411 words with 5 h2, and freedom-forever-warranty-problems from 189 to 377 words with 5 h2, all three now carrying sourced stat-blocks, lists and callouts
- client/src/data/blog-articles-batch8.ts — the Freedom Forever warranty article was corrected rather than merely expanded, because its premise was no longer true: it advised escalating through the company, which became impossible on 7 August 2026 when the cases converted to Chapter 7
- Titles and excerpts rewritten on all three: the Freedom Forever title promised How to Escalate and Get Results, which the company can no longer deliver, and the Loanpal title repeated the GoodLeap page's fee framing on the same entity
- shared/page-meta-keywords.json — three entries added, taking the registry from 45 to 48 and blog coverage from 14 to 17; none of the three priority-brand articles had a keywords tag before

**Why:**
The owner named his top commercial priority on 2 December 2026 as Freedom Forever, Pink Energy and homeowners still paying a LoanPal loan, and those exact articles were the three thinnest brand pages on the site. A 147-word page cannot rank for a brand query and cannot carry a reader through a journey, so the pages existed without doing either of their two jobs. Two of the three needed a factual correction rather than an expansion, which is the more important finding. The Freedom Forever warranty article was written as though the company still dispatches technicians; it converted to Chapter 7 on 7 August 2026 and the general claim bar date of 16 October 2026 has passed, so its central advice had become impossible to follow. The Loanpal article was framed as though Loanpal were a failed lender, when in fact Loanpal rebranded to GoodLeap in June 2021 and the accounts are live, which means the reader's actual next step is a GoodLeap payoff request rather than a complaint against a defunct company. The Palmetto article needed the LightReach subscription separated from the financed purchase, because the exit path differs and nearly all published coverage of Palmetto blurs the two. Every factual claim added is sourced and dated in the text, and each article states plainly that a dispute does not pause a payment obligation, which is the standing instruction from the owner on 2 December 2026.

**Verified:**
Measured 2 Dec 2026 from the parsed article objects. Before: loanpal-solar-loan-complaints 147 body words with 2 h2 and 0 visuals, freedom-forever-warranty-problems 189 words with 1 h2 and 0 visuals, palmetto-solar-complaints 193 words with 1 h2 and 0 visuals. After: 411, 377 and 593 words respectively, with 5, 5 and 7 h2 sections and no paragraph run longer than 2. All three had also declared the dead relatedSlug solar-contract-red-flags-and-scams, so their related block was being padded with an unrelated article. Search Console for 4 Nov to 1 Dec 2026 shows these three pages receiving zero impressions across 481 measured queries, while the sibling goodleap-solar-loan-cancellation-hidden-fees-2026 page received 416 impressions across 59 queries and 124 Sunrun queries produced 1,163 impressions. Build pre-rendered 583 pages, 101 test files passed with 945 tests and 3 skipped, trust governance audit passed.

**Prevents recurrence:** Every claim in the three rewritten articles carries a source and a date in the body text, so a future author expanding a company page starts from the dated public record rather than from the previous article's assumptions, which is how the Freedom Forever page came to describe a company that had already stopped operating.

## 2026-12-02 — Replaced every dead related-article link, which had been silently swapping readers next steps

**Class:** defect  |  **Confidence:** measured

**Changed:**
- client/src/data/blog-articles-batch8.ts and blog-articles-batch19.ts — 29 lines replaced so the eleven indexable articles that pointed at solar-contract-red-flags-and-scams, solar-lien-removal and selling-house-with-solar now point at real indexable pages
- client/src/data/blog-articles-batch12.ts, batch13.ts and blog-extra.ts — six further replacements closing the same defect in noindex articles
- client/src/data/blog-articles-batch9.ts — the GoodLeap cancellation article declared only two related slugs, which guaranteed one padded slot; a genuine third was added
- server/relatedSlugsResolve.test.ts — new, three tests that fail if any relatedSlug stops resolving, if any of the three known-dead slugs is reintroduced, or if an indexable article declares fewer than three
- scripts/audit-all-dead-related.mjs and scripts/audit-related-filler.mjs — new, report dead links and measure how much of each related block is positional filler

**Why:**
This was invisible because getRelatedPosts filters unresolved slugs out, so nothing ever rendered a broken link. What it did instead was pad the shortfall from the top of the blogPosts array, which is positional rather than topical. A dead relatedSlug therefore did not look like a defect; it looked like an unrelated article appearing as the readers next step on a page about their specific situation. That is the worst possible failure for an article whose whole purpose is to carry a reader one step along a journey, and it is a direct cause of the owners complaint that the site keeps showing him the same few pages. The padding is not random: how-to-get-out-of-a-solar-contract occupies 36 of the 201 slots, and 42 of the 67 indexable articles appear in no related block at all. Fixing the links moves those slots onto pages that answer the readers next question and gives the neglected articles their first internal link equity.

**Verified:**
Measured 2 Dec 2026 by loading the parsed article objects rather than scanning source text. Across the 67 indexable articles the renderer produced 201 related slots and 13 of them (6.5%) were filled by positional fallback rather than a chosen link. solar-contract-red-flags-and-scams was declared by 11 indexable articles including loanpal-solar-loan-complaints, palmetto-solar-complaints and freedom-forever-warranty-problems; solar-lien-removal and selling-house-with-solar were each declared once, by selling-las-vegas-home-with-solar-lease-or-loan. None of the three is defined anywhere in the repository, and /blog/solar-lien-removal and /blog/selling-house-with-solar both returned HTTP 404 while solar-contract-red-flags-and-scams returned a 301 to an unrelated page. A guard test then revealed seven more in noindex articles. After both passes: 0 dead relatedSlugs across all 196 posts, and 0 filler slots out of 201. The guard test failed 2 of 3 before the fix and passes 3 of 3 after, which is the injection proof.

**Prevents recurrence:** server/relatedSlugsResolve.test.ts fails the build if any relatedSlug stops resolving, names the three slugs that shipped dead so a reintroduction is explained rather than merely counted, and requires every indexable article to declare at least the three related slugs the renderer asks for so a padded slot cannot reappear unnoticed.

## 2026-12-02 — Built in-article infographics at display width so the text is actually readable

**Class:** content  |  **Confidence:** measured

**Changed:**
- scripts/render-infographic.mjs — new, renders an HTML infographic to PNG at a 2x device scale and sizes the viewport to the measured document height so no dead band appears at the bottom
- client/src/data/blog.ts — the exit-path infographic replaced the placeholder in how-to-get-out-of-a-solar-contract, the highest-impression article with zero body visuals
- client/src/data/blog-articles-batch9.ts — a diagram added to cancel-sunrun-solar-contract-before-installation, the second-highest-impression article with zero body visuals
- scripts/insert-diagrams-1202.py and scripts/swap-hub-diagram.py — idempotent inserters, each run twice to confirm a second run makes no change

**Why:**
Every image in the library was an Unsplash photo, which is the same photo any competitor can license, so nothing in the articles was visually owned by this site. A decision infographic built from the article's own reasoning is unique, it is the element a reader screenshots, and it is the element an answer engine quotes when it cites the page. The trap was scale, and it was invisible in the source: designing on a large canvas produces a crisp file that becomes unreadable once the 768px column downscales it. Designing at roughly the display width removes the downscale entirely. Mermaid was abandoned for this job after measuring it, because its exports are always wide, its background theme variable is ignored by the renderer, and label sizing is not controllable enough to survive downscaling. HTML rendered to PNG gives full control of type size and matches the site's dark palette.

**Verified:**
Measured 2 Dec 2026 by screenshotting the live article at a 1440px viewport and reading the rendered image. The article body column is 768px wide. A 3120px Mermaid export scales by 0.246, so its 46px node labels rendered at 11px on screen and were unreadable. An HTML infographic authored at 1600px scaled by 0.48 and its 19px body text rendered at 9px. The same design authored at 800px displays at 768px, a scale of 0.96, so its 13 to 14px text renders at 13px and is legible. The first version was rejected by looking at the screenshot, not by reading the design file. Live visual inventory afterwards: 2 of the 67 indexable articles now carry a body infographic, both at 2x device scale, and 0 broken images across the 67.

**Prevents recurrence:** scripts/render-infographic.mjs always renders at a 2x device scale and sizes the viewport to content, and the working rule recorded here is to author at about 800px so the article column never downscales the type below legibility.

## 2026-12-02 — Stopped stale database rows from hiding current articles

**Class:** defect  |  **Confidence:** measured

**Changed:**
- shared/articlePrecedence.ts — new, defines the single precedence rule: a blogPosts row replaces the static article only when the slug is in APPROVED_DB_OVERRIDES, which is empty today because every shadowing row is a pre-rebuild import
- client/src/pages/BlogPost.tsx — the article page now asks that rule before using a database post, so the page agrees with the blog list, which already preferred the static article
- server/articlePrecedence.test.ts — new, six tests that assert the rule in both directions and check it against the measured overlap rather than a hand-written list

**Why:**
This is the single largest defect found in the session, and it explains a complaint the owner has made repeatedly about articles reading as an undifferentiated wall. The page was not rendering the article at all in those cases. It was rendering a shorter import from July and August that had never been rebuilt, so every improvement made to those eleven articles since then was invisible to readers while the prerendered HTML that Google indexes held the current text. That also explains why the customer and the crawler disagreed. The first fix attempt compared dates, on the theory that a database row should win only when it is newer, and the measurement killed it: all eleven shadowing rows carry the identical updatedAt of 2026-11-26 05:22:51, which is one bulk write rather than eleven editorial decisions, and it is later than every static publishDate. A timestamp cannot tell a real edit from a stale re-import, so that rule would have preserved the bug while looking principled. An explicit approval list is the honest version, because a database override is an editorial act and should be recorded as one. The default is static-wins because the static files are the primary authoring surface and the blog list already worked that way.

**Verified:**
Measured 2 Dec 2026 by rendering each page and comparing it with its prerendered HTML. Eleven indexable articles existed in both the blogPosts table and the static data files, and the database row won. The rows were 29 to 68 percent of the static article length: adt-solar-complaints 4169 of 14215 characters, tesla-solar-solarcity-complaints-cancel-2026 4041 of 11598, sunrun-solar-contract-cancellation-2026 5926 of 14398. On blue-raven-solar-complaints the live page rendered 0 of the 8 headings that its built page contained, and 57 paragraphs with no heading at all. After the change all five pages tested render every heading: blue-raven 0 to 8 of 8, adt-solar-complaints 7 to 12 of 12, sunrun-solar-contract-cancellation-2026 7 to 9 of 9. Injection proof: restoring the pre-fix condition failed 1 test, removing it returned 6 passed.

**Prevents recurrence:** server/articlePrecedence.test.ts fails if an unapproved database row would shadow a static article, and scripts/diag-prerender-vs-live.mjs compares the live page against its prerendered HTML so any future divergence between what a crawler indexes and what a customer sees is visible in one command.

## 2026-12-02 — Raised article paragraph rhythm from 17.6px to 28px

**Class:** conversion  |  **Confidence:** measured

**Changed:**
- client/src/index.css — changed the paragraph margin inside .article-reading-content from 1.1rem to 1.75rem, and documented why this rule and not the Tailwind classes is the one that governs article spacing
- scripts/diag-para-gap.mjs — new, reads the live page's computed paragraph margins and the gap to the previous sibling, so the real rule can be identified by measurement instead of by reading components

**Why:**
The owner's complaint was that the first batch of articles looked crammed together, paragraphs on top of each other, and measurement confirmed it: 17.6px between paragraphs while line-height inside a paragraph was 32px. That inversion is the whole problem, because the gap between IDEAS was smaller than the gap between LINES, so a reader scanning the page sees one undifferentiated block rather than distinct thoughts. Raising the gap above the line-height fixes the inversion without touching the copy. The instructive part is how nearly this was missed: the first fix edited the Tailwind prose classes in ArticlePresentation.tsx, which looked like the obvious place, and the measurement did not move at all -- still exactly 17.6px. The component file even documents that Tailwind Typography is not enabled in this project, so every prose-p class compiles to nothing. Only querying the live computed style and working backwards from the number found the plain-CSS rule that actually applies. That edit was reverted rather than left in as dead code that would mislead the next person. This is the same discipline as the rest of the session: measure the rendered artifact, and when a change produces no movement, find out why before making a second change on top of it.

**Verified:**
Measured 2 Dec 2026 with scripts/shoot-articles.mjs before and after the change: you-did-nothing-wrong, what-happens-if-i-stop-paying-solar-loan, solar-contract-regret-what-to-do and momentum-solar-complaints all reported a median paragraph gap of 18px before and 28px after, with page height rising from 8971 to 9367, 9649 to 10055, 9242 to 9543 and unchanged paragraph counts. A computed-style query reported marginTop and marginBottom of exactly 17.6px before the change, which is 1.1rem, and 28px after. Validation: TypeScript clean, 99 test files and 933 passed, trust governance audit passed, production build 583 pages.

**Prevents recurrence:** scripts/diag-para-gap.mjs reports the live computed margin and the gap to the previous sibling, so any future spacing change can be verified against the rendered page in one command instead of being assumed from the component source.

## 2026-12-02 — Indexed six articles covering the owner's priority companies

**Class:** SEO  |  **Confidence:** measured

**Changed:**
- shared/index-eligibility.json — added pink-energy-bankruptcy-what-customers-can-do, pink-energy-bankruptcy-homeowners, loanpal-solar-loan-complaints, palmetto-solar-complaints, freedom-forever-warranty-problems and solar-credit-score-fears, taking blogSlugs from 61 to 67 and the sitemap from 101 to 107 URLs
- client/src/data/blog-articles-batch6.ts and blog-articles-batch4.ts — reworded two sentences that warned against withholding payment but still tripped the stop-payment rule, so the warning now says keep paying until a professional says otherwise
- client/src/data/blog-articles-batch8.ts and blog-articles-batch11.ts — shortened two metaTitles that were over the 70-character cap, repaired two metaDescriptions that ended mid-phrase, removed stop-paying phrasing from a third description, and repaired a sentence break followed by a lowercase word in the Palmetto excerpt
- scripts/assess-priority-articles.py — new, assesses named noindex candidates against their BUILT HTML using the live scanner rules, closing the gap where a page is invisible to the claim scanner until the moment it becomes indexable
- scripts/fix-1202-stop-payment-wording.py and scripts/fix-1202-priority-metas.py — new, both slug-scoped and idempotent

**Why:**
The owner named Freedom Forever, Pink Energy and LoanPal as the clients he actually wants, and said he wants to get beyond the same four or five pages the site always talks about. Pink Energy and LoanPal had zero indexable articles despite the material already existing at 2,300 to 2,500 words for the two Pink Energy pieces, so the highest-value move available was to get that existing work in front of readers rather than write anything new. Indexing them immediately surfaced four defects that no guard had ever evaluated, because a noindex page is skipped by the batch audit and the claim scanner only reads the sitemap -- the same blind spot that hid the unsourced track record earlier today, now confirmed as a general property rather than a one-off. Two of the fixes are worth naming: the 70-character fitter did not simply trim the two long titles, it dropped the trailing brand suffix and produced a shipped title matching no authored metaTitle at all, which is exactly why the existing guard asserts an exact match rather than a prefix; and two descriptions mentioning the FTC Holder Rule read as instructions to stop paying, so they were reworded to describe what the rule actually does. Widening the scanner exemption list was considered and rejected, because every added exemption is a new way for a real violation to pass, and rewording two sentences costs nothing while leaving the guard at full strength.

**Verified:**
Measured 2 Dec 2026: indexing the six articles took blogSlugs from 61 to 67 and the sitemap from 101 to 107 URLs, and all six now ship robots=index in the built output. Running the live claim scanner against their rendered HTML returns 0 critical and 0 high findings on all six. The newly in-scope pages turned four guards red before the fixes: two metaTitles over the 70-character cap at 76 and 81 characters, and two metaDescriptions ending mid-phrase. Validation after the fixes: TypeScript clean, 99 test files and 933 passed, trust governance audit passed, batch audit 22 of 22 checks.

**Prevents recurrence:** scripts/assess-priority-articles.py runs the live scanner rules against named candidates before they are indexed, so a page can no longer hide a critical finding behind its noindex status, and both fix scripts refuse to write when an anchor is ambiguous.

## 2026-12-02 — Removed an unsourced first-party track record from an indexable article

**Class:** defect  |  **Confidence:** measured

**Changed:**
- client/src/data/blog-articles-batch6.ts — replaced the sentence We have helped countless people navigate the complexities of solar contract cancellation in solar-contract-regret-what-to-do with a statement of what the site actually publishes, and removed the phantom community-of-homeowners clause from the same paragraph
- client/src/data/blog-articles-batch6.ts, blog-articles-batch7.ts, blog-articles-batch10.ts — replaced the same class of claim in seven further records that are currently noindex but are one eligibility edit away from being public
- server/firstPartyClaims.test.ts — added a ninth pattern covering the unquantified form of the claim, which every one of the eight existing patterns missed because all eight require a digit
- scripts/fix-1202-first-party-track-record.py — new, scopes every replacement to exactly one record by walking the slug boundaries of the file, and is idempotent
- scripts/calibrate-first-party-pattern.mjs — new, reads the live pattern out of the test file and asserts it against 14 strings that must fire and 19 that must not

**Why:**
The page was noindex until today, and that is the entire reason no guard had ever seen it: the batch audit skips noindex pages by design, and the source-level guard requires a digit in every one of its patterns, so the unquantified forms, helped countless and helped thousands, slipped past both. The moment the article became indexable the claim became a live promise with no source anywhere in the repository, on a site whose own how-it-works page states it is not a law firm, which makes a checkable track record the single most damaging thing an attorney or a sharp homeowner can find. The seven noindex siblings were fixed in the same pass rather than left alone, because each one is a single eligibility edit away from publishing the same defect and the cost of fixing them now is a string replacement while the cost of discovering them later is the same failure again. The new pattern is anchored on a first-person subject rather than on a volume word, and that distinction is deliberate: thousands of homeowners across the country are in the same boat is a statement about the market that appears legitimately in dozens of articles, while we have helped thousands of homeowners is a claim about us, so the discriminator has to be who is speaking and not how many are mentioned.

**Verified:**
Measured 2 Dec 2026: indexing 15 articles turned scripts/audit/verify-1202-batch.mjs check 6 red on exactly one page, blog/solar-contract-regret-what-to-do, which had served the sentence We have helped countless people navigate the complexities of solar contract cancellation since it was written. A sweep of all 61 indexable articles found 1 instance and 7 further instances in noindex records. The strengthened guard was calibrated against 14 must-fire strings and 19 must-not-fire strings and passed 33 of 33. Injection proof recorded the same day: restoring the pre-fix string into the source turned 2 tests red, naming both the source file and the built page, and removing it returned the file to 6 passed.

**Prevents recurrence:** server/firstPartyClaims.test.ts now catches the unquantified first-person track record in both the source files and the built output, and scripts/calibrate-first-party-pattern.mjs fails if the pattern ever stops catching the eight exact pre-fix strings or starts firing on a legitimate third-party market statement.

## 2026-12-02 — Removed published SEO scaffolding from five indexable articles

**Class:** content  |  **Confidence:** measured

**Changed:**
- client/src/data/blog-articles-batch2.ts — deleted the H2 reading Search Intent This Page Captures and the five quoted keyword strings beneath it from las-vegas-solar-contract-trouble; deleted the H2 reading Keywords This Page Targets and its five quoted keyword strings from tampa-solar-scam-questions; deleted the H2 reading Long-Tail Keywords This Article Is Built For and its five quoted keyword strings from orlando-solar-regret
- client/src/data/blog-articles-batch3.ts — renamed the H2 The Real Miami Search Intent to Why Miami Solar Problems Are So Common in miami-solar-problems-help, and the H2 Search Intent Gold to What Homeowners Searching This Are Really Facing in bakersfield-solar-not-worth-it, keeping both paragraphs underneath word for word
- server/noPublishedScaffolding.test.ts — new, 3 tests asserting no indexable article heading names the SEO mechanism, no indexable article publishes a run of adjacent quoted search phrases, and none of the five exact pre-fix strings survives in the built HTML
- scripts/audit/keyword-scaffolding-audit.py — new audit over all 196 built blog pages, with each signal measured separately so a noisy one cannot hide a real hit in another

**Why:**
A reader landing on the Las Vegas page saw a heading telling them which search terms the page was built to capture, followed by the raw query list. That is the opposite of the credibility the page exists to create, and it is the specific detail that makes an otherwise careful article read as machine-generated to a sceptical reader. No existing guard covered this class: the claim scanners look for factual and legal assertions, the duplication audit looks for similarity between articles, and the snippet guards read only meta fields, so scaffolding fell between all three. Nothing factual was deleted, because the two keyword lists carried no information a reader needed and the two prose sections were preserved word for word under a heading that describes what they actually say. The fifth instance is the part worth keeping: the guard found it on its first run, which is the evidence that the guard tests something real rather than restating what was already known.

**Verified:**
Measured 2 Dec 2026 against the built output: 4 indexable articles published a heading naming the SEO mechanism itself, and 3 of them published a raw keyword list as reader-facing body copy. The las-vegas-solar-contract-trouble page also carried a published keyword string reading stop paying solar loan Nevada, which contradicted a standing owner rule. A new guard found a fifth instance, orlando-solar-regret, that a hand sweep had missed because that heading read Long-Tail Keywords rather than the literal keyword-this-page phrase the sweep searched for. After the fix the guard passes 3 of 3 tests and the built Las Vegas page contains 0 occurrences of the pre-fix strings.

**Prevents recurrence:** server/noPublishedScaffolding.test.ts fails the build if any indexable article publishes a heading naming the SEO mechanism, a run of three or more adjacent quoted search phrases, or any of the five exact pre-fix strings.

## 2026-12-02 — Added a listen-to-this-article audio player and narrated the first article

**Class:** conversion  |  **Confidence:** verified

**Changed:**
- client/src/pages/BlogPost.tsx — added ArticleAudioPlayer and rendered it in both the database branch and the static-fallback branch, and replaced the inline CTA footnote that printed the same sentence as the subtext directly above it
- client/src/data/blog.ts — added optional audioUrl, audioTitle, audioDuration, videoUrl, videoTitle, videoDescription and videoThumbnail fields to the BlogPost interface
- client/src/data/blog-articles-batch2.ts — added audioUrl, audioTitle and audioDuration to las-vegas-solar-contract-trouble
- scripts/prerender.assembled.mjs — reads audioUrl and audioTitle from article source, carries them through buildMetaMap, and emits an audio element in the served HTML; scripts/prerender.p2.txt and p4.txt reconstructed so the parts stay the source of truth
- audio-samples/las-vegas-solar-contract-trouble.mp3 — 103 second narration, published to the manus-storage public path

**Why:**
The owner asked for a page a visitor would call badass and a competitor would call amazing, and named audio at the top of the article specifically, because listening is a second reason to stay on a page whose only job is to hold attention long enough to earn a call. A native audio element was chosen over a custom player deliberately: it is keyboard accessible, works in every mobile browser, and adds no JavaScript that can fail, and the failure mode of a broken custom player on a page whose whole purpose is building trust is worse than a plain control that always works. preload is set to none so the audio is not fetched until the reader presses play, which keeps a long narration off the critical path and off the reader's data plan. Both render paths needed the player: it was first added only to the database branch, which meant the one article that had narration was the one article that could not show it. A second defect surfaced from looking at the rendered page rather than the source, because the CTA box printed the identical sentence twice, once above the buttons and once below, and both copies were legitimate in isolation.

**Verified:**
Measured 2 Dec 2026: the built page for las-vegas-solar-contract-trouble contains exactly 1 audio element and the built page for momentum-solar-complaints contains 0, so the player is inert on every article without audio. A live DOM query against the dev server returned data-article-audio present with the mp3 source, and a screenshot shows the player rendering as LISTEN TO THIS ARTICLE with a duration of 1:43. The published file is 1239021 bytes at 96 kbps mono, down from 4839000 bytes as WAV, and the CDN path returns HTTP 206 with content type audio/mpeg.

**Prevents recurrence:** ArticleAudioPlayer returns null unless audioUrl is an http(s) URL, so an article without audio cannot render an empty or broken player, and the prerenderer emits nothing unless the same condition holds.

## 2026-12-02 — Fixed one indexable meta description that ended without punctuation

**Class:** defect  |  **Confidence:** measured

**Changed:**
- client/src/data/blog-articles-batch8.ts — added the missing terminal period to the metaDescription of momentum-solar-cancel-contract
- scripts/fix-1202-momentum-description-period.py — new, anchors on the full unique source line rather than the shared sentence fragment

**Why:**
A description that stops without punctuation reads as cut off even when it was never cut, which costs the click the description exists to earn. The first repair attempt failed and that failure is the useful part: the same sentence fragment also appears in the Tesla Solar record in the same file, so a record-scoped slice picked the wrong one and reported 0 matches. The retry anchored on the full unique line. This is the same discipline that caught the 29 near-miss replacements on the Titan article earlier the same day, and it is the second time this session that a fragment-level anchor was ambiguous while a line-level anchor was not.

**Verified:**
Measured 2 Dec 2026: server/firstPartyClaims.test.ts reported the built page for momentum-solar-cancel-contract ending on understand your legal rights with no terminal punctuation, and the authored string was 140 characters, so it was never truncated by the 160 character fitter. After the fix the guard passes 933 of 936 tests across 99 files, and a sweep of all 61 indexable blog descriptions found 0 without terminal punctuation and 0 over 160 characters.

**Prevents recurrence:** server/firstPartyClaims.test.ts already asserts that no indexable description ends mid-phrase, and it is the guard that caught this instance; the metaTitleTruncation test covers the equivalent title case.

## 2026-12-02 — Repairs the Titan national article so it can be indexed without a critical claim

**Class:** content

**Changed:**
- `client/src/data/blog-articles-batch8.ts`: the `titan-solar-power-complaints` record only, 10 replacements
- `shared/index-eligibility.json`: added `titan-solar-power-complaints` to `blogSlugs`, 45 to 46
- `docs/titan-verified-facts-2026-12-02.md`: new source record for every fact used

**Why:** The instruction authorised an indexability change and did not authorise shipping unsourced claims, so the repair had to come first. Indexing the page as written would have put a critical-class payment instruction in front of the exact audience most likely to act on it, and a critical claim on an indexable page is the class that produced the July 2026 spam-penalty recovery this governance exists to prevent. Every replacement is a dated fact from a primary or named source, or a removal, so no new claim was introduced. The 30,000 figure was not merely unsourced, it understated the harm several-fold, which made the page less persuasive as well as unsupportable. The three FAQ answers were rewritten because they addressed Titan as a trading company, instructing readers to send written notice to Titan and to notify Titan in writing, and Titan has no employees to receive it. One near miss was caught by the script refusing to run rather than by review: the `ctaSubtext` line is a template shared by 29 records, so an unscoped replacement would have rewritten 29 articles.

**Evidence:** Measured before the change: the excerpt matched `FREE_EQUIPMENT_OR_PAYMENT_CLAIM` (critical), the article claimed an estimated 30,000 homeowners where Titan's own closure notice said more than 100,000 served and reporting puts affected households near 150,000, gave a $150 to $400 payment range with no source, asserted warranties became worthless and agreements were voided, named a `relatedSlug` that exists nowhere in the repository, and shipped a metaTitle of 82 characters against a 70 character cap. After the change the built page reports `index, follow` with a self canonical, all six unsourced strings are absent from the built HTML, and the dated facts 13 June 2024, 20 June 2024, 100,000, 150,000, 5,001 creditors and case 2:24-bk-05230 are present. The sitemap moved from 41 to 42 blog URLs with no URL removed.

**Verified:** Built Titan page reports `index, follow` and a self canonical; all six unsourced strings absent from built HTML; all six dated facts present; claim scan on the corrected record returns zero critical hits and only dated bankruptcy statements at high; sitemap 41 to 42 blog URLs with none removed; TSC clean; 98 test files, 930 tests passed, 3 skipped; trust governance audit passed; build 583 pages; 22 of 22 built-output checks.

**Confidence:** measured

**Prevents recurrence:** `server/metaTitleTruncation.test.ts` already fails any indexable article whose authored metaTitle exceeds 70 characters or whose shipped title differs from the authored one, and it now covers this slug because the slug is indexable. The prefix and suffix byte comparison used here is the check that catches an edit escaping its owning record, which is the failure mode that produced 29 near-miss replacements in this same file.

**Measure after:** 2026-12-05

## 2026-12-02 — Four article titles were being cut mid-clause by the 70-character fitter
**Class:** SEO
**Changed:**
- `client/src/data/blog-articles-batch8.ts` — metaTitle for `complete-solaria-complaints` shortened to `Complete Solaria Complaints: What to Know Before Signing`; metaTitle for `solar-installer-out-of-business` shortened to `Solar Installer Went Out of Business? Here is What to Do Next`
- `client/src/data/blog-articles-batch10.ts` — metaTitle for `solar-escalator-clause-what-it-is-how-to-fight` shortened to `Solar Escalator Clause: How to Fight Annual Payment Increases`
- `client/src/data/blog-articles-batch4.ts` — metaTitle for `solar-payment-shock-help` shortened to `Solar Payment Shock: Why Your Solar Bill Is Higher Than Expected`
- `server/metaTitleTruncation.test.ts` — new guard, 4 tests, reading source and comparing the shipped title to the authored one
- `scripts/fix-1202-title-truncation.py` — the fix script, scoped to the metaTitle property so the visible H1 was left untouched
**Why:**
Measured on the built site on 2 Dec 2026, four of the 45 indexable articles shipped a title tag that disagreed with the page's own H1 because the authored metaTitle exceeded the 70-character cap and the fitter cut it: /blog/complete-solaria-complaints shipped `…Need to Know Before` against an H1 ending `Before Signing`, /blog/solar-installer-out-of-business shipped `Solar Installer Went Out of Business?` against a 78-character H1, /blog/solar-escalator-clause-what-it-is-how-to-fight shipped `…How to Fight Annual Payment`, and /blog/solar-payment-shock-help dropped its `(2026)`. All four authored strings measured 71 to 78 characters against a cap of 70.
**How the conclusion was reached:**
The existing metaSnippet guard asserts that the built title is at most 70 characters and does not end in an ellipsis. A title the fitter chopped mid-clause is shorter than 70 and free of ellipses, so all four passed it, which is why this shipped. The durable fix is not to improve the cut, it is to stop needing a cut at all: every authored metaTitle now fits the cap, so the fitter has nothing to trim. The replacement titles keep each page's own search intent and read as complete phrases. The visible H1 was deliberately left exactly as authored, because the heading is editorial content and only the search snippet was defective.
**Confidence:**
measured
**Verified:**
server/metaTitleTruncation.test.ts proven by injection — baseline 4 passed, injecting the exact pre-fix Complete Solaria title turned 2 tests red naming complete-solaria-complaints at 72 characters and showing authored versus shipped, restoring returned 4 passed; the shipped-title test compares all 45 built pages against their authored metaTitle and reports 0 mismatches; TSC clean; 98 test files, 930 tests passed, 3 skipped; build 583 pages
**Prevents recurrence:**
The new guard reads SOURCE and asserts the real invariant, that no authored metaTitle exceeds the cap, so it fails at authoring time instead of after a build, and it separately compares the shipped title to the authored one so a future fitter change that starts trimming again is caught immediately. Its first version used a list of words that cannot end a title and immediately produced a false positive on `Nevada: How Much You Can Be Charged Before Solar Is Turned On`, where the final On is a phrasal verb and perfectly correct, so the heuristic was replaced with the exact comparison. A word list cannot tell a chopped clause from a legitimate ending, which is the same reason the metaSnippet guard cannot see this class of defect.
**Measure after:**
2026-12-05


## 2026-12-02 — One blog slug was defined twice, and the losing record carried a blanket legal claim
**Class:** accuracy
**Changed:**
- `server/blogSlugUniqueness.test.ts` — new guard, 4 tests, pinning which record wins the duplicate slug and asserting the shipped page uses the winner's title
**Why:**
Scanned all 21 blog data files on 2 Dec 2026: 194 distinct slugs and exactly one defined twice, `solar-contract-rescission-rights` in blog-articles-batch6.ts line 1336 and blog-extra.ts line 56. dedupeBlogPosts in client/src/data/blog.ts keeps the FIRST record, and blog.ts spreads extraBlogPosts before batch6Articles, so the blog-extra record ships. The blog-extra record was deliberately rewritten to avoid a blanket claim and its snippet reads `Cancel, rescind or terminate a solar contract in three days? Check if TILA or the FTC Cooling-Off Rule applies`; the shadowed batch6 record's snippet reads `You have 3 days to cancel any solar contract`. Live exposure is therefore zero. A repository-wide search for the blanket pattern `you have <n> days to cancel any` found 1 occurrence, in the shadowed record, and 0 in any indexable record.
**How the conclusion was reached:**
This is a latent hazard rather than a live defect, and the distinction was measured rather than assumed before deciding what to do. The site is currently correct only because of the order two spreads happen to appear in one file. Reordering them, or adding a new file that defines the slug, would silently swap which record ships, and nothing in the repository would fail. The blanket statement is exactly the class of claim the trust-governance work exists to prevent, because a three-day right to cancel is conditional on the transaction being covered and the notice being proper, and the live record already says so correctly. The older record was left in place because removing content is a separate editorial decision, and the guard instead makes the current outcome explicit and fails if it changes.
**Confidence:**
measured
**Verified:**
server/blogSlugUniqueness.test.ts — 4 tests passing, asserting the duplicate set is exactly the one documented slug, that the winning file is spread before the losing file, that the blanket claim is absent from the shipped record and still present in the shadowed one, and that the built page's title equals the winner's metaTitle; repository-wide pattern scan returned 1 occurrence, all in the shadowed record; 98 test files, 930 tests passed
**Prevents recurrence:**
The guard asserts the spread order directly rather than trusting the current outcome, so a reorder fails the test with the reason attached. It also asserts that the shadowed record still contains the blanket claim, which means if someone later cleans that record up the test reports a mismatch instead of quietly continuing to describe a situation that no longer exists. That second assertion is deliberate: a test that documents a hazard must fail when the hazard is removed, otherwise it becomes stale documentation that reads as protection.
**Measure after:**
2026-12-05


## 2026-12-02 — The blog had zero meta keyword coverage across 45 indexable articles
**Class:** SEO
**Changed:**
- `shared/page-meta-keywords.json` — 15 blog entries added, taking the registry from 30 to 45 entries; every keyword drawn from a query the page already appears for in Search Console
- `scripts/add-blog-meta-keywords.py` — the generator, validating every entry against the same 3-to-8 distinct-nonempty-no-comma rules the TypeScript module enforces at import
- `server/priorityCityContent.test.ts` — the keyword set test now covers blog paths as a third surface, and the per-path assertion now enforces the owner's stated 3-to-8 range instead of a hard-coded 5
**Why:**
On 2 Dec 2026 the registry held 30 entries and all 30 were city or state paths, so the blog had zero coverage while 17 of its 45 indexable articles were already earning Search Console impressions in the 4 Nov to 1 Dec 2026 window: the /blog hub 928 impressions across 99 queries, sunrun-solar-contract-cancellation-2026 600, how-to-get-out-of-a-solar-contract 594, goodleap-solar-loan-cancellation-hidden-fees-2026 452, blue-raven-solar-complaints 409 and adt-solar-complaints 322. After the change, 15 of 15 blog entries emit a keyword tag with the correct keyword count in the built output.
**How the conclusion was reached:**
The owner has asked for a 3-to-8 keyword tag four separate times, and the blog was the only surface with none. Every keyword added is a query the page already ranks for, taken from the same Search Console export the CTR work used, so none is invented and none is a term the page has no relationship with. Pages with no measured demand were deliberately left out rather than filled with guesses, which is why the count is 15 and not 45. The registry feeds all three render paths from one file, so the pre-rendered shell, the runtime hook and the server overlay all pick the entries up from a single source.
**Confidence:**
measured
**Verified:**
Built-output check confirms 15 of 15 blog entries emit a keywords tag with the expected count; the generator re-validates all 45 entries against the TypeScript module's own rules; the updated test asserts set equality per surface so a blog path must correspond to an indexable article and a city or state path must match index-eligibility exactly; TSC clean; 98 test files, 930 tests passed, 3 skipped; build 583 pages
**Prevents recurrence:**
The set-equality test was extended rather than weakened: city and state paths must still match index-eligibility exactly, blog paths must correspond to indexable articles, and the three buckets plus the blog hub must account for every entry, so an entry for a page that is not indexable fails immediately. The per-path assertion was relaxed from exactly 5 to the owner's stated 3-to-8 range because the tighter rule was stricter than the requirement and would have rejected a legitimate 4-keyword page, while the uniqueness assertion that actually prevents a malformed tag was kept.
**Measure after:**
2026-12-05

## 2026-12-02 — Half the article library linked to no conversion page, and the build was set to delete a month of shell work

**Class:** SEO

**Changed:**
- `scripts/prerender.p4.txt` — new `conversionLinksBlock()` emits a Next Steps nav on every pre-rendered page with links to `/free-cancellation-letter`, `/calculator`, `/compare` and `/how-it-works`, filtered so a page never links to itself and the blog hub is left alone
- `scripts/prerender.p1-p4.txt` — reconstructed from `prerender.assembled.mjs` so the four source parts reproduce the assembled file byte for byte
- `scripts/reconstruct-prerender-parts.mjs` — new tool that inverts the assembler, splits the result back into the four parts, then re-runs the assembler and asserts the output is byte-identical before keeping the change
- `server/conversionLinks.test.ts` — new guard with 4 tests reading the built output, failing the build if any indexable article does not link to all four conversion pages
- `scripts/audit/measure-internal-links.mjs` — new measurement tool for conversion-page coverage across the indexable article set

**Why:**
Measured 2 Dec 2026 in `dist/public` across the 45 indexable blog articles: only 23 linked to any of the four conversion pages, and each page individually was reachable from roughly a fifth of the library — `/free-cancellation-letter` 8, `/how-it-works` 9, `/calculator` 10, `/compare` 8 — with 22 articles linking to none of them. After the fix all four report 45 of 45, and articles with zero conversion links went from 22 to 0. The cause was not a missing candidate list: `HUB_LINKS` already contained all four. The related-resources list is capped at 12 and the `blog_post` branch fills it with 5 related articles, 2 cities, the blog hub, 3 rotated hubs and home, so the four conversion pages competed with twelve other hub links for three slots. The second finding was larger than the first. The four `p1-p4.txt` source parts were 355 lines behind `prerender.assembled.mjs`, because every recent session edited only the assembled file. Running the assembler with a part newer than the assembled file was measured to drop `SOCIAL_LINKS_BLOCK`, the video emitter and the letter-page framing from 2, 2 and 1 occurrences to zero, and 31 tests went red. The parts were reconstructed and verified, growing from 1576 to 1912 lines, and the assembler now reproduces the committed file byte for byte.

**How the conclusion was reached:**
Both findings are the same mistake at different layers: a check that reads one surface while the work happens on another. The link coverage was invisible because the shell did render a related-links block on every article, so a spot check found links and stopped; only counting the four specific destinations across the whole indexable set showed that half the library reached none of them. The build drift was invisible because the assembled file is what actually runs, so the site was correct and the source was stale, which is the inverse of the usual direction and therefore the harder one to notice. Neither could be found by reading the code, and the drift in particular would have been discovered only after a build silently reverted a month of work with every test still green on the pre-build tree. The fix for the links deliberately does not widen the 12-link cap, because a longer block on every article is a worse outcome for a reader than a small dedicated block, and conversion links should not be subject to a rotation lottery in the first place.

**Verified:**
`server/conversionLinks.test.ts` (4 tests, proven by disabling the block and confirming the guard named each affected article, then restoring); `scripts/audit/measure-internal-links.mjs`; `scripts/reconstruct-prerender-parts.mjs` asserts byte-identical regeneration; forced regeneration by touching a part leaves the assembled file identical to HEAD; 96 test files, 907 tests passed; build 583 pages.

**Prevents recurrence:**
The link guard reads the built output rather than the source, because the source scan would have passed while the served HTML stayed wrong, and it asserts the actual nav markup rather than the mere presence of a path so a URL in JSON-LD cannot satisfy it. The build-drift guard is the reconstruction tool itself: it refuses to keep a change unless the assembler reproduces the file byte for byte, so the parts cannot silently fall behind again without that check failing. The standing rule is that editing `prerender.assembled.mjs` alone is a temporary convenience, not a change, and any such edit must be followed by `reconstruct-prerender-parts.mjs` before the work is considered done. A second rule comes from the first measurement attempt: the coverage script read only the first nav on the page, reported no change after a fix that had worked, and was corrected to count every internal link, because a scanner that reads a slice of a document and reports on the document is the failure mode this project keeps meeting.

**Measure after:** 2026-12-05

## 2026-12-02 — Thirteen calls to action pointed at anchors that never existed, and the two that did exist still did not scroll

**Class:** defect

**Changed:**
- `client/src/pages/HowItWorks.tsx`, `LeadMagnet.tsx`, `SolarContractHelp.tsx`, `SolarExitOptions.tsx`, `StateLawPage.tsx`, `StateLawsIndex.tsx` — 13 dead fragment links repointed to `/#form`, and one button label changed from "Get a Free Attorney Case Review" to "Get a Free Case Review"
- `client/src/components/HashScroll.tsx` — new global handler that scrolls to the fragment on mount, on route change and on hashchange, because wouter `Link` navigation bypasses the browser scroll
- `client/src/App.tsx` — `HashScroll` mounted inside the router
- `server/ctaAnchors.test.ts` — new guard with 6 tests that fails the build on any fragment link with no matching id and on any regression of the handler
- `scripts/audit/prove-hash-scroll.mjs` — the Playwright proof, kept so the behaviour can be re-measured in a real browser rather than asserted against a stub

**Why:**
Measured 2 Dec 2026. The homepage defines exactly three section ids: `faq`, `form` and `how-it-works`. The source carried 11 links to `/#contact` and 2 to `/#qualify`, and the app registered no `hashchange` listener and no `getElementById` fallback, so all 13 clicks landed at the top of the homepage instead of the intake form. The letter page, which is the best-converting page on the site at 6.5% CTR and average position 4.5, carried two of them including the button directly under the download action. After repointing all 13 at `/#form`, a Playwright check at a 390×844 mobile viewport showed the fix was still incomplete: a cold load of `/#form` left the form 1402px below the fold, and a `Link` click from `/how-it-works` left it 1197px below, while a plain anchor to the same fragment scrolled correctly to 0. Cause read from the wouter source at version 3.7.1: its `Link` calls `preventDefault` and then `history.pushState`, and `pushState` does not perform the fragment scroll that a real navigation performs. With `HashScroll` mounted, all three scenarios now land with the form flush at 0. Guard proven by injection: baseline 6 passed, injecting the exact pre-fix string `/#contact` into `SolarExitOptions.tsx` failed the guard on that file by name, restoring the file returned 6 passed. Build 583 pages.

**How the conclusion was reached:**
Two independent defects were stacked on the same conversion path, and fixing the first one made the second invisible. A dead anchor and a correct anchor that does not scroll look identical to a visitor: both leave them at the top of the homepage. That is why the dead anchors were findable by grepping for the string while the scroll failure needed a browser and a reading of the routing library. The second defect is also the more dangerous of the two, because it would have been introduced by any future edit that added a correct anchor. The label change is a separate accuracy fix found on the same button: the site said "Get a Free Attorney Case Review" on a page whose own `/how-it-works` text states in its first sentence that Solar Freedom is not a law firm, so it contradicted itself at the point of highest trust. The guard deliberately tests only that every fragment resolves and that the handler stays mounted, and does not attempt to prove the scroll happens, because a scroll assertion against a DOM stub passes even when the real browser never moves, which is exactly the false confidence that let this defect survive the fix for the first one.

**Verified:**
`server/ctaAnchors.test.ts` (6 tests); `scripts/audit/prove-hash-scroll.mjs` in Chromium at 390×844; 0 dead anchors remain across `client/src`; build 583 pages; TypeScript clean.

**Prevents recurrence:**
A fragment link is a promise that an element with that id exists, and nothing in the build checked that promise, so `ctaAnchors.test.ts` now resolves every in-app fragment against every declared id and fails on an orphan. The scroll half cannot be caught statically at all, so the Playwright script is kept in `scripts/audit` rather than discarded, and the standing rule is that a fragment call to action is only considered working after it has been clicked in a real browser at a mobile viewport. A second rule comes from this guard failing on its first run: it asserted that the component does not contain `scrollTo(0,0)` and matched the component comment that says "Never calls scrollTo(0,0)", so the guard now strips comments before asserting and reads code rather than the prose describing it.

**Measure after:** 2026-12-05

## 2026-11-26 — Six indexable city pages shipped no FAQ at all, and four legal assertions on them were removed rather than softened
**Class:** defect
**Changed:**
- `shared/city-faq.json` — new single source for the FAQ on the six indexable cities that are not priority guides, read by both renderers
- `scripts/prerender.assembled.mjs` — `cityFaqFor()` falls back to the shared list when a priority guide has none, and `buildCityUniqueContent` now emits the FAQ section it never emitted for any templated city
- `client/src/pages/CityPage.tsx` — the shared list takes precedence over the city's `localFaq` array, and the fallback list is capped at the shared policy number
- `client/src/data/city-content-depth-batch-a.ts`, `batch-e.ts`, `batch-f.ts` — 16 rendered-field corrections across the same six cities so no section contradicts the new FAQ
- `server/cityFaqCoverage.test.ts` — new guard with 6 tests
- `docs/six-city-faq-audit-2026-11-26.md` — the audit and the reasoning behind each removal

**Why:**
Measured 26 Nov 2026 in `dist/public`: `austin-tx`, `murfreesboro-tn`, `san-francisco-ca`, `san-jose-ca`, `santa-ana-ca` and `youngstown-oh` each reported `shell-faq-section=0`, `h3=0` and `FAQPage=0`. They were the only **6 of the 27** indexable cities outside the 21 priority guides, and `scripts/prerender.assembled.mjs` read city FAQ content from `shared/priority-city-content.json` alone, so the 21 priority guides were exactly the 21 cities with an FAQ. The runtime client rendered an FAQ on all six from a different file, so shell and client disagreed by construction. After the fix all six report a section, **4 to 5** visible questions each, and FAQPage question counts equal to the visible counts: austin-tx 5/5, murfreesboro-tn 5/5, san-francisco-ca 5/5, san-jose-ca 4/4, santa-ana-ca 5/5, youngstown-oh 5/5. Build: **583** pages, unchanged.

**How the conclusion was reached:**
The gap was not an oversight in one file but a structural split: two renderers, two data sources, no test comparing them. That is why it survived the FAQ parity work earlier the same day, which compared the cap rather than the content. The FAQ content could not simply be copied from the `localFaq` arrays, because reading them turned up four legal assertions that could not be sourced: that California courts have recognized failure of consideration as grounds to void a financing agreement, that Ohio courts have awarded rescission where production shortfalls followed inflated projections, that a Santa Ana reader may be entitled to full rescission and return of all payments, and a ranked league table of most-complained-about San Jose companies attributed to CPUC, BBB and district attorney data that no body publishes. Three of those were removed and the fourth was restated as the compensation remedy Business and Professions Code section 7031 actually provides. Four factual errors were corrected in the same pass because they sat on the same pages: Mosaic is not in bankruptcy and does not own every loan through Forbright, it completed a plan with servicing moving to Solar Servicing LLC; Tennessee has no net metering, only a TVA avoided-cost purchase at roughly 2 cents per kilowatt-hour; Austin Energy applies a Value of Solar credit and its 30 MW-ac limit belongs to a commercial program rather than to residential credits; and the federal credit is nonrefundable, carries forward, and closed to property placed in service after 31 December 2025. Each was corrected on the page as well as in the FAQ, because a page that answers a question one way and asserts the opposite elsewhere is worse than one that stays silent.

**Verified:**
Counted FAQ sections, visible questions and FAQPage questions across all 27 indexable city pages in the built output; confirmed the six now match and that the 21 priority guides were never affected. Verified each external fact against a primary source on 26 Nov 2026: the CPUC net billing tariff page for the export-credit mechanism, Middle Tennessee Electric's own solar FAQ for the roughly 2 cent export rate and the 26-year payback guidance, Austin Energy's Value of Solar FAQ and Solar Standard Offer page for the credit basis and the 30 MW-ac program limit, the Ohio Attorney General's 12 January 2026 release against G3 Solar, the IRS residential clean energy credit page for the nonrefundable and carryforward rules, and the Kroll-hosted Mosaic notice and Forbright announcement for the plan effective date and the servicing transfer. Guard proven by injection: with the pre-fix build in place the new test failed on exactly the six slugs and named no others, then passed after the fix. One scoping defect was caught by diffing the edited data files against HEAD with difflib: a global string replace for a Mosaic line landed on sacramento-ca because the same string appears in two city records, so the edits were redone confined to each city's character span and Sacramento is now byte-identical to HEAD.

**Recurrence guard:**
Two renderers that read different sources will disagree, and no amount of testing one of them finds it, so the FAQ now comes from one shared file that both read and `server/cityFaqCoverage.test.ts` fails the build if either renderer stops reading it or if any indexable city page ships without an FAQ section and matching markup. The non-priority set is derived from the approved indexable list rather than hard-coded, so adding an indexable city forces the guard to be re-read. A second rule comes from the near miss: when editing a data file where similar records repeat, a string replacement must be confined to the owning record, because `str.replace` takes the first match in the file, not the one you were looking at.

**Measure after:** 2026-12-05

## 2026-11-26 — A Texas delivery fee was asserted on all 302 city pages and a first-party claim sat one render away
**Class:** accuracy
**Changed:**
- `shared/texasElectricMarket.ts` — new shared helper that answers whether a city slug is inside the competitive Texas retail electric market, and fails closed on an unknown slug
- `client/src/pages/CityPage.tsx` — the hidden-fee section, the TDU FAQ item and the fallback reason list are now gated on `isCompetitiveTexasCity` instead of asserting a Texas fact on every city
- `client/src/pages/CityPage.tsx` — non-priority cities now render their own `localFaq` array, which had been sitting unused, instead of one hardcoded five-question list shared by all 281 of them
- `client/src/pages/CityPage.tsx` — `localFaq` now passes through `suppressUnverifiedFirstPartyClaims`, the same governance the blog already used; this renderer previously had none
- `shared/contentGovernance.ts` — added a first-party outcome pattern anchored on the adverb *successfully*, which none of the eleven existing patterns matched
- `client/src/data/city-content-depth-batch-e.ts` — 7 first-party outcome answers rewritten as statements about the law rather than about this site's results
- `client/src/data/blog-articles-batch5.ts`, `client/src/data/blog-articles-batch7.ts` — 2 more first-party outcome answers rewritten on indexable pages
- `server/cityMarketAccuracy.test.ts` — new guard with 8 tests covering both defect classes

**Why:**
Measured 26 Nov 2026: `client/src/pages/CityPage.tsx` rendered the sentence *In the state's deregulated energy market, the TDU charges 40 to 55 dollars per month* on all **302** built city pages, and placed an infographic on all 302 printing *CenterPoint Energy TDU rate 6.001 cents per kWh plus a 4.90 dollar monthly base charge*, a Texas utility. The sentence was correct and bounded when first written: `docs/city-seo-verification-2026-11-02.json` still holds it as *In deregulated Texas markets*, and commit **68b64aa** dated **26 July 2026** replaced the word *Texas* with the state template variable. On the FAQ side, **281 of 281** non-priority built cities carry a usable `localFaq` array of 3 to 6 questions and none of it reached a reader, and **7** depth answers plus **2** blog answers asserted a first-party outcome beginning with the words *we have successfully*, none of which the shared filter caught. Verified against primary sources on 26 Nov 2026: the CPUC records that California suspended residential Direct Access on **20 September 2001**; Austin Energy and CPS Energy are municipal utilities that never opted into retail competition; El Paso Electric serves outside ERCOT and Amarillo is Xcel Energy Southwestern Public Service territory, also outside ERCOT; Lubbock Power and Light opted into competition with competitive retail service beginning **4 March 2024** per ERCOT market notice M-B022724-01.

**How the conclusion was reached:**
Two separate defects surfaced while checking an unrelated request, and both share one cause: a claim that is true in one place was applied everywhere. The TDU sentence began life correctly scoped to Texas and was made universal by a template variable during a July 2026 redesign, which is the kind of error a redesign produces because the goal at the time was visual consistency rather than factual scoping. A Texas delivery fee is not merely irrelevant outside Texas, it is wrong in a specific way: California households cannot choose an electricity supplier at all, Austin and San Antonio are served by municipal utilities, El Paso and Amarillo sit outside ERCOT, and no state outside Texas has a TDU or CenterPoint Energy. Ohio is the instructive counter-example, because Ohio does have retail electric choice and still has no TDU, so a blanket claim that deregulation is Texas-only would have been wrong in the other direction. That is why the fix is a per-city list with a fail-closed default rather than a state check. The second defect is the more dangerous of the two because it was **one render away from publication**: the only reason those nine first-party outcome claims were not live on indexable pages is that this renderer never displayed `localFaq`, and the same change that starts displaying it would have published all nine. The renderer now runs the shared governance and the pattern gap that let them through is closed, so the two fixes have to land together or neither is safe.

**Verified:**
Counted the state-templated sentence and the CenterPoint rate card in the built output and in the shipped bundle; traced the original bounded wording to `docs/city-seo-verification-2026-11-02.json` and the regression to commit 68b64aa; verified each electricity-market fact against the CPUC, ERCOT, PUCO and utility sources and recorded them in `docs/sources-verified-2026-11-26.md`; counted `localFaq` coverage across all 281 non-priority built cities; confirmed the shared filter did not fire on the pre-fix sentences before the pattern was added. Guard proven by injection: restoring the pre-fix JSX sentence failed the market-accuracy test, reverting the FAQ item to its unconditional state-templated form failed the gating test, and removing the new pattern failed the filter test, with all three passing again after restore. One guard was found to be ineffective by that injection and repaired: the first pattern set matched only the template-literal form of the state variable and passed with the pre-fix JSX sentence restored, so it now matches both interpolation forms.

**Recurrence guard:**
A market fact must be scoped by the thing that actually varies, not by the largest thing that contains it. Deregulation varies by utility territory, not by state and not by country, so the check is a per-city list and an unknown city withholds the claim rather than inheriting it. Two standing rules follow. First, when a redesign turns a specific sentence into a template variable, the variable is a claim that the fact is universal, and that has to be verified rather than assumed. Second, a guard must be shown to fail on the exact pre-fix string before it can be trusted; this session's guard passed its first injection because it searched for the wrong interpolation syntax, which is the fourth time a check has reported safety that did not exist.

**Measure after:** 2026-12-05

## 2026-11-26 — The four fixed pages already shipped FAQ schema and Google deprecated the rich result in May 2026
**Class:** SEO
**Changed:**
- `docs/sources-verified-2026-11-26.md` — recorded Google's deprecation of the FAQ rich result and the measured state of all four pages
- no site change — the requested markup was already shipped and the feature it targets no longer exists

**Why:**
Verified 26 Nov 2026 in `dist/public`: `goodleap-solar-loan-cancellation-hidden-fees-2026` carries **8** FAQPage questions, `sunrun-solar-contract-cancellation-2026` carries **7**, `blue-raven-solar-complaints` carries **7** and `adt-solar-complaints` carries **6**, and every count matches the rendered `<h3>` count on the same page, so shell markup and visible content are in exact parity. Each page's single `application/ld+json` block carries `WebPage`, `BreadcrumbList`, `Article` and `FAQPage`. Google's Search Central documentation changelog records two entries: **May 2026**, *Deprecating the FAQ rich result feature*, and **June 2026**, *Removing documentation for the FAQ rich result feature*. A site-wide scan of all **583** built pages found **269** carrying FAQPage and **314** not, and all **45** indexable blog pages carry it.

**How the conclusion was reached:**
The request assumed the four pages lacked FAQ schema and that adding it would produce rich results and lift click-through. Both halves are false as of 26 Nov 2026. The schema has been present on all four since the FAQ parity fix earlier the same day, and the rich result it targets was withdrawn by Google in May 2026 and its documentation removed in June 2026, so no markup change can produce the stated outcome. The markup is deliberately **kept** rather than removed: it remains valid JSON-LD and remains consumable by Bing and by the AI answer engines this site is explicitly targeting, where the value is machine comprehension rather than a Google SERP enhancement. The scan also produced a genuine finding that the request did not ask for — **6 of the 27 indexable city pages** ship no FAQPage and no visible FAQ at all, because they are the only indexable cities outside the 21 priority guides and the prerender builder sources city FAQs from the guide record alone. That is recorded here as a separate, still-open observation rather than actioned under a request about four other pages.

**Verified:**
Counted FAQPage `mainEntity` entries and rendered `<h3>` elements directly in `dist/public` for all four pages; read the deprecation entries from Google's own Search Central documentation changelog; scanned all 583 built pages for FAQPage presence and cross-referenced the 27-city indexable set against the 21 priority-guide keys.

**Recurrence guard:**
Before adding structured data because it should produce a rich result, check two things in this order: whether the page already emits that markup, and whether the search engine still renders that rich result. Google deprecates rich result types on its own schedule and removes the documentation afterwards, so the presence of a documentation page is not evidence that the feature is live.

**Measure after:** 2026-12-05

## 2026-11-26 — The homepage outranks its own articles on 25 queries and is still not the page to change

**Class:** SEO

**Changed:**
- no site change — the measurement disproved the change that was being considered

**Why:**
Measured 26 Nov 2026 over the 90 days to 23 November by pulling every query-and-page pair and grouping by query. **Thirty-three queries** have BOTH the homepage and at least one article ranking. The homepage carries **123 impressions** across those queries and the best competing article carries **460**, and the homepage **outranks the article on 25 of the 33**. The largest overlaps are `how to get out of solar panel contract` with the homepage at **39.5** on 8 impressions against the article at **58.8** on 46, `how to get out of a solar contract` at **30.7** on 11 against **42.7** on 31, and `how can i get out of my solar panel contract` at **50.6** on 14 against **62.4** on 22. Separately, the homepage over the same 90 days holds **604 impressions, 12 clicks, 1.99% CTR, average position 14.2**, and the site's own CTR curve for position 12–20 is **0.4%**, so the homepage converts roughly **five times better** than its position predicts.

**How the conclusion was reached:**
The plan under consideration was to de-optimize the homepage so the dedicated articles could consolidate the query signal, which is the standard fix for a hub outranking its own detail pages. The measurement says that would be a **mistake** here, for a reason that only the position numbers reveal. On every one of those 25 queries **BOTH pages rank badly** — the homepage between 15 and 50 and the article between 36 and 62. Removing the homepage from the competition would therefore hand the article a position it cannot use, because the article is already worse than the homepage on the same query and neither is near page one. The homepage is not stealing a win from the article; it is winning a contest that neither page is winning. The second reason is that the homepage is performing **above** its position: at 1.99% CTR against a 0.4% curve for position 12–20, it is roughly five times better than the position predicts, which means real people arriving at that position are choosing it. Weakening the better-performing page to help the worse-performing one is the wrong direction. What the measurement actually identifies is that the **article** is the underperformer, at average position 45.3 on the site's largest impression mass below position 20 — and the article's title and description were already corrected earlier the same day to lead with the get-out vocabulary its queries use. So the conclusion is that the fix was already in the right place and no homepage change is warranted.

**Verified:**
Query-and-page pairs pulled directly from the Search Console API over 90 days and grouped in memory by query, which is the only way to see the overlap because Search Console reports page and query separately; homepage totals read from the same pull; the comparison baseline is the site's own measured CTR-by-position curve rather than an industry figure.

**Recurrence guard:**
Before de-optimizing a hub page to help its detail pages, check whether the hub is actually winning and whether the detail page could use the position if it were handed over. A hub that ranks 15 to 50 while the detail page ranks 36 to 62 is not cannibalizing a win, it is competing inside a losing bracket, and the correct target is the page that is underperforming rather than the one that is overperforming.

**Measure after:** 2026-12-05

## 2026-11-26 — The two biggest ranking-loss queries have no cannibalization and no remaining content lever

**Class:** infrastructure

**Changed:**
- `scripts/gsc-query-pages.mjs` — new read-only tool that answers query → pages, which neither `gsc-page-queries.mjs` nor `gsc-exact-page-queries.mjs` could do
- no site change — the check found nothing to fix, which is the finding

**Why:**
Measured 26 Nov 2026 over the 90 days to 23 November, the two largest ranking losses on the site are `adt solar reviews` at **881 impressions, average position 13.3, zero clicks**, and `blue raven solar reviews` at **471 impressions, average position 16.0, zero clicks**. Running the new query-to-pages check on each returned **exactly ONE page**: `/blog/adt-solar-complaints` and `/blog/blue-raven-solar-complaints` respectively. Neither query is split between competing pages, so there is **no cannibalization to resolve**. A third check on `is goodleap going bankrupt` returned one page at position **6.1**, which is already page one. A site-wide anchor-diversity measurement found that **31 of the 41 blog pages** with any inbound internal link — **76%** — receive identical anchor text from every link, and that pattern is not specific to these two pages, so it cannot be the differentiator between pages that slipped and pages that held.

**How the conclusion was reached:**
Three candidate explanations for a ranking loss were tested and **all three were eliminated**, which leaves the honest answer rather than a manufactured fix. Cannibalization is eliminated by direct measurement. A snippet problem is eliminated because both pages have had their snippets rewritten and the ADT page in particular now leads with the exact figures the query asks for, 404 BBB complaints and no rating. A missing-answer problem is eliminated because both pages already carry a dedicated section on reviews and complaints and the GoodLeap page now answers its bankruptcy question outright. What remains is **position**, and position on a query where the page already answers the question and holds the query alone is a function of **authority** rather than of content. Recording that is more useful than inventing a fourth change, because the alternative is a change log that fills with edits to pages that were never the problem. The anchor-diversity measurement was run specifically to stop a plausible-looking fix: the two pages do show a suspicious single-anchor pattern, but so do 29 other pages, so patching only the two slipping pages would have been treating a symptom of site-wide template behaviour as if it were a cause.

**Verified:**
Query-to-pages run directly against the Search Console API for all three queries, each returning a single row; anchor diversity computed across all 583 built pages by parsing every internal blog link and grouping by target slug, which is what showed the pattern is site-wide rather than local; the new script is read-only and writes nothing.

**Recurrence guard:**
Before treating a ranking loss as a content problem, test cannibalization first with a query-to-pages pull, because a query split between two of our pages is fixable by routing and a query held by one page is not. And before patching a suspicious pattern on the two pages that happen to be slipping, measure whether the pattern is site-wide; if it is, it is template behaviour and not the cause.

**Measure after:** 2026-12-05

## 2026-11-26 — A guard was tightened after its inherited premise was disproved, not fixed on faith

**Class:** infrastructure

**Changed:**
- `server/firstPartyClaims.test.ts` — the source-side description-length bound was pinned at the measured 34 instead of the loose `<60`, and the failure message now lists every offending file so a new one forces a decision rather than being absorbed by headroom
- no site change — the guard was already reading the correct thing

**Why:**
Measured 26 Nov 2026 across all 583 built pages: the robots directive takes exactly two forms, `noindex, follow` on 498 pages and `index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1` on 85. The test helper uses `m[1].startsWith("index")`, which returns false for `noindex, follow`, so the helper was already correct and the 85 indexable pages it counts match the approved eligibility set. The source-side check that counts `metaDescription` values over 160 characters stood at **34** against a bound of `<60`, which is 26 units of headroom in which 26 new defects could ship without a single test going red. Pinned to `<=34`. Injection proof: appending one synthetic 200-character metaDescription to `blog-articles-batch3.ts` turned the test red with the count reported as 35 and every offending file listed, and restoring the file returned it to 6 passed.

**How the conclusion was reached:**
The inherited note on this test said it called `isIndexable()` and therefore read the eligibility list rather than the built robots directive, and that this was the same class of error as the false positives found earlier the same day. That premise is **false**, and it was worth disproving before editing because acting on it would have been the fourth false positive of the session and the fourth one caused by a check rather than by the site. Reading the helper showed it tests `startsWith("index")` against the directive string, which is exactly the correct test and is the same discipline the earlier false positives were missing. What was genuinely wrong was narrower and different: the bound was loose enough that the source list could grow by 26 entries silently. Both halves of this are worth recording, because the habit that produced the correct outcome is the habit of disproving an inherited claim before implementing it, and the cost of not doing that is a change log full of fixes to things that were never broken.

**Verified:**
The two robots directive forms were enumerated directly from the built output rather than assumed, 498 `noindex` against 85 `index`; the injection test appended a real over-limit string to a real data file and observed the exact expected failure before restoring; `git diff` confirms the injected file was restored byte-identical to HEAD; the full suite passes at 92 files and 883 tests with 3 skipped.

**Recurrence guard:**
A loose upper bound is not a guard, it is a tolerance. Any bound that exists to catch growth must be pinned at the measured value so the next occurrence forces a decision. And an inherited claim about a defect is a hypothesis like any other: it is disproved by reading the code, not confirmed by acting on it.

**Measure after:** 2026-12-05

## 2026-11-26 — Two of the four declining pages were ranking for questions they never answered

**Class:** SEO

**Changed:**
- `client/src/data/blog-articles-batch9.ts` — `goodleap-solar-loan-cancellation-hidden-fees-2026`: new section 'Has GoodLeap been sued? What the public record shows' (5 paragraphs plus a callout), 2 FAQ items appended at positions 7 and 8, description rewritten, sources paragraph extended with two primary sources
- `client/src/data/blog-articles-batch9.ts` — `sunrun-solar-contract-cancellation-2026`: metaTitle and metaDescription rewritten to name the appointment question; body deliberately unchanged
- `scripts/fix-1126-goodleap-sunrun-decline.py` — idempotent, slug-scoped repair script, both articles live in the same file

**Why:**
Measured 26 Nov 2026 over the 30 days to 23 November against the prior 30 days: the four declining pages are 78% of the site's impression loss and were worked one at a time from exact-URL Search Console query detail rather than from the page title. GoodLeap (3862 to 2877 impressions, position 7.2 to 8.3) held eight of its visible queries on its own corporate status and litigation while the built page contained ZERO occurrences of "bankrupt" and ZERO of "lawsuit": `is goodleap going bankrupt` 11 impressions at position 6.1 with no clicks, `goodleap solar lawsuit` 9 at 3.0 with none, `goodleap lawsuit` 7 at 3.4 with none, `did goodleap go bankrupt` 5 at 8.4 with none, `is goodleap going out of business` 5 at 17.8 with none, `goodleap lawsuit update` 3 at 3.0 with none, `did goodleap file bankruptcy` 3 at 20.7 with none, `is good leap going bankrupt` 3 at 2.3 with none. This is the sixth instance of the recorded defect class and the highest-stakes one, because the honest answer is reassuring and the pages ranking for those terms are the ones implying a settlement exists. Sunrun (3284 to 2759 impressions) held 554 impressions at average position 8.6 across nine appointment queries with ZERO clicks against 5.07 expected, p(0) = 0.0063, the second statistically real CTR defect on the site after ADT, while its served title said "Email, Fees & Steps" and named no appointment at all.

**How the conclusion was reached:**
Both pages rank on body relevance and lose the click at the snippet, which is the same distinction the significance test draws: Sunrun's appointment cluster is real at p = 0.0063 while its get-out cluster at p = 0.0668 and its email cluster at p = 0.5235 are noise, so only the appointment vocabulary was changed and the body was left alone. GoodLeap's phone cluster is also noise at p = 0.1534, so the earlier phone-number fix was left in place and not re-touched. On the substance, a page that ranks position 3 for a lawsuit question and never mentions the word is not a keyword problem, it is a trust problem: the searcher's next click lands on a page implying a payout that does not exist, and when they find out, the site that answered honestly loses nothing. The verified record is more useful to the reader than the implication anyway, because two state attorneys general have described the exact fee practice the page is about. Three distinctions are stated explicitly because each prevents a real error a reader could act on: a lawsuit is not a finding, a regulator suing a lender is not relief for the individual borrower, and a lender in litigation is not a lender in bankruptcy. The bankruptcy answer was worth publishing for the same reason — it is the query with the most traffic, the answer is no, and silence on a question that high in the funnel leaves the reader to a worse source.

**Verified:**
Primary sources opened 26 Nov 2026 and recorded in `docs/sources-verified-2026-11-26.md`: Minnesota Attorney General release of 8 March 2024 ($35M in hidden fees on nearly 5,000 Minnesota loans since 2017, most fees raising borrower cost 15–30%, up to 54% more than cash) and the Commonwealth of Virginia amended complaint of 3 February 2026, No. 3:26-cv-00039-REP (over $200M in loans to more than 4,000 Virginia consumers, hidden loan fees of 5–33%, GoodLeap named against 1,682 Virginia loans 2018–2022, rescission and restitution sought), plus GoodLeap's own release of 2 October 2026 confirming a $389M securitization, its 26th, which is the evidence that no bankruptcy has occurred. Verified in the built output: GoodLeap 2,092 words with "bankrupt" 7 times and "lawsuit" 4 times, description 147 characters ending in a period, both primary-source links present, FAQ shell 8 against schema 8; Sunrun title 62 rendered characters naming "Appointment", description 156 characters ending in a period, FAQ shell 7 against schema 7. Site-wide after the change: 0 titles and 0 descriptions ending in an ellipsis and 0 titles over 70 characters across 583 built pages. A diff of the edited file against HEAD shows 13 lines inserted and 4 replaced with nothing else touched.

**Recurrence guard:**
Before changing a snippet, the significance test decides whether there is anything to fix: p(0) below 0.05 for a zero-click cluster, or a Poisson shortfall test where clicks exist. Three clusters on these two pages were measured and deliberately left alone as noise, which is the outcome that rule is for. The companion rule is that a page ranking in the top 10 for a query must be checked for whether it answers the question, with six instances now recorded.

**Measure after:** 2026-12-05

## 2026-11-26 — Two candidate defects were false positives created by the checking tools themselves

**Class:** infrastructure

**Changed:** No site change. Both findings were disproved before anything was edited.

**Why:** Both false positives have the same cause, and it is worth naming: the tool reported a **substring match as a fact**. A robots directive is a token list, and testing whether one string contains another is not the same as testing whether the directive grants indexing. The failure mode is asymmetric and therefore dangerous — it **manufactures work rather than missing it**, and manufactured work looks like diligence. The cost is not only wasted edits; it is that the change log fills with entries describing fixes to things that were never broken.

**How the conclusion was reached:** A scan reported 29 *indexable* pages with unterminated descriptions, including four cut at exactly 160 chars mid-word ("Hol", "effectivel", "transfe", "cancella"). The check tested for the substring `index` inside the robots directive — and **`noindex` contains `index`**, so every noindex page counted as indexable. Re-run testing `noindex` first: **all 29 are noindex, and the number of truly indexable pages with an unterminated description is ZERO.** Separately, four slugs listed as indexable that ship `noindex` turned out to be the redirect overlap fixed earlier the same day — each is a 301 source, and the build deliberately ORs the eligibility test with `isRedirectedPath` so the redirect wins. The list was left intact on purpose: removing a slug from it drops the page from the build entirely rather than simply de-indexing it.

**Verified:** Corrected scan reports 0 truly indexable pages with an unterminated description out of 583 built pages. The four eligibility mismatches were matched against the existing redirect change-log entry and against `scripts/generate-sitemap.mjs:194`, which already excludes redirected slugs.

**Recurrence guard:** A substring test on a token list must never be treated as a fact about the token list. Where a directive is checked, `noindex` is tested first. The wider rule, now used three times today: **a scan result is a hypothesis until one instance of it has been opened and read.**

**Measure after:** 2026-12-05

## 2026-11-26 — The first statistically real CTR defect on the site, found after fourteen that were noise

**Class:** SEO

**Changed:** `client/src/data/blog-articles-batch6.ts` — `metaTitle` and `metaDescription` for `adt-solar-complaints` rewritten to lead with the concrete review figures. `scripts/fix-1126-adt-reviews-snippet.py`.

**Why:** The distinction that mattered was between a snippet problem and a ranking problem, and the **significance test is what separated them**. A page at position 13.3 with 881 impressions and no clicks looks like a snippet failure, and earlier work on this site treated several such pages that way. Most were noise. This one was real, so the snippet genuinely is losing clicks the position should be earning — rewriting it is the correct lever rather than chasing position the page already holds. Leading with the numbers rather than an editorial claim was deliberate: a review searcher wants figures, the figures are already sourced and dated in the body, and a snippet quoting them is both more useful and more defensible than one promising an answer. The rating is described as **absent** rather than quoted, because it genuinely is absent — the company is out of business and BBB publishes no rating — so no number that could go stale is placed in a snippet.

**How the conclusion was reached:** `adt solar reviews` holds **881 impressions at average position 13.3 with ZERO clicks**, the largest single query mass on the page. Expected clicks at that position on the site's own CTR curve are **3.52**, so p(0) = **0.0295** — below 0.05, and the **first statistically real CTR defect found on this site**. The fourteen pages examined earlier the same day were all noise, p(0) between 0.1003 and 0.8420. The served title promised "Who Services It Now", a *service* question, while the searcher asked for *reviews*. The page's strongest asset is that it publishes concrete dated figures — 404 BBB complaints over three years, 29 over twelve months, 75 customer reviews, no rating because the business is out of business — and separates ADT's BBB file from Sunpro's separate accredited file (425 complaints, 80 reviews).

**Verified:** `pnpm check` clean; `pnpm build` pre-rendered 583 pages; the built page carries a **61-character title and a 152-character description**, both measured in `dist/public`, with the terms present, no ellipsis, and ending in sentence punctuation. 92 test files, 883 tests passing.

**Recurrence guard:** The standing rule is now stated **with a number** rather than as a judgement: a zero-click page is not a defect unless the significance test returns **p(0) < 0.05** against the site's own CTR curve. Fourteen pages were correctly left alone by that test today and one was correctly changed.

**Measure after:** 2026-12-05

## 2026-11-26 — A page ranking position 6 for the lawsuit question never mentioned the word lawsuit

**Class:** SEO

**Changed:** `client/src/data/blog-articles-batch8.ts` — new section "Is there a Blue Raven Solar lawsuit or class action?", five paragraphs plus a callout, and a new first FAQ entry. `scripts/fix-1126-blue-raven-lawsuit-query.py`. `docs/sources-verified-2026-11-26.md` — every case number, date and finding recorded with its source URL.

**Why:** This is the fifth instance of the defect class the change log already names, after Freedom Forever, Tesla, Sunnova and GoodLeap — a page ranking highly for a question it never answers, matched on surrounding context alone. It is the strongest instance yet: position **6.0** is the highest any of them held. The deeper reason is what the searcher wants. Someone typing that query does not want litigation news, they want to know whether money is available, and the honest answer is no. The pages currently ranking for it are lead-capture funnels that imply a settlement exists.

**How the conclusion was reached:** Measured 26 Nov 2026 — position 6.0 for `blue raven solar lawsuit` on 36 impressions in the prior window, falling to 11 impressions at position 7.5 in the recent window, while a grep of the built page returned **zero** occurrences of the word "lawsuit". Every fact was verified the same day: Blue Raven Solar Holdings filed Chapter 11 on 5 Aug 2024 (D. Del. 1:24-bk-11660, member case of SunPower's 1:24-bk-11649); *Seeley v. Blue Raven Solar LLC*, No. 3:25-cv-06032 (W.D. Wash., opened 17 Nov 2025); *Johansen* (S.D. Ohio 2020) and *Costa* (D. Utah 2024) were TCPA cases with class allegations but **no certified class**; and the Idaho AG voluntary agreement (Oct 2020, $7,500 to the state, through 31 Dec 2025). Three distinctions protect readers from real mistakes: a bankruptcy is not a lawsuit and not a settlement; a change of owner is not a court order cancelling a contract; and a demand is not an award. *Torre* (N.D. Ill. 2025) is stated as existing only, because its docket could not be opened — stating an outcome we could not read would repeat the exact error this session has been correcting.

**Verified:** `pnpm check` clean; `pnpm build` pre-rendered 583 pages; the page went 1,132 → 1,652 words with "lawsuit" 0 → 3 and both case numbers present; FAQPage schema and rendered `<h3>` elements both carry 7 questions in the same order; 92 test files, 883 tests passing.

**Recurrence guard:** The standing rule now reads **top 10** rather than top 3, since this page held position 6. Every case number, date and figure on the page is recorded with its source URL, so a later edit is checked against the record rather than re-researched and answered differently.

**Measure after:** 2026-12-05

## 2026-11-26 — Added window-comparison reporting, which showed the site is down 10 percent and named the four pages responsible

**Class:** infrastructure

**Changed:** `scripts/gsc-site-trend.mjs`, `scripts/gsc-page-delta.mjs`, `scripts/gsc-query-delta.mjs`, `scripts/gsc-exact-page-queries.mjs` — all new.

**Why:** The owner has asked repeatedly whether rankings and impressions are going up. No script in the repository could answer it, because every existing script was per-page. A page-level tool was being used to answer a site-level question.

**How the conclusion was reached:** Recent window 25 Oct to 23 Nov against prior window 25 Sep to 24 Oct, both 30 days. Impressions 15,072 against 16,821, down 10.4%. Clicks 100 against 178, down 43.8%. CTR 0.66% against 1.06%. Clicks fell about four times faster than impressions — the most important fact here, because a smaller market cannot explain it. 14 pages lost 3,216 impressions; 31 gained 2,003. Four blog pages account for 78% of the loss. Query-level classification shows 14 demand losses (position held, volume fell — rewriting would achieve nothing), 14 ranking losses totalling -512, and exactly one click loss at stable position. The largest gain on the site is `/blog`, up 738 impressions, which is the routing table added earlier the same day.

**Verified:** All three scripts run against Search Console directly and write nothing. The per-page losses reconcile against the site total: 3,216 lost minus 2,003 gained equals the 1,213 net shortfall.

**Recurrence guard:** A site-level question can no longer be answered with a page-level tool, and a declining page can no longer be rewritten before its cause is classified. Any future claim about rankings or traffic must cite a window comparison with both dates.

**Measure after:** 2026-12-05

## 2026-11-26 — The homepage served two h1 elements, one of them hidden

**Class:** defect

**Changed:** `client/index.html` — the screen-reader-only `<h1>` is now a `<p>` with the same text and styling. `server/headingStructure.test.ts` — new guard, 5 tests, reads the built output.

**Why:** Two `<h1>` elements are not penalised in themselves. The problem is narrower: the hidden heading duplicated the visible one almost word for word. A duplicate heading deliberately hidden from users is the pattern search engines treat as manipulation, and it was placed there for crawlers that do not run JavaScript — exactly the audience most likely to read it and least likely to see the visible one.

**How the conclusion was reached:** Measured on the built output: `dist/public/index.html` contained two `<h1>` elements, one visible reading "Cancel Your Solar Contract" and one hidden with `clip:rect(0,0,0,0)` reading "Cancel Your Solar Contract | Solar Freedom". A scan of all 584 built pages found this was the only page with more than one `<h1>`, and that the only page with none is Google's site-verification file, which is correct. The cause is two files each reasonable alone: `client/index.html` line 99 carried the hidden heading, and `scripts/prerender.assembled.mjs` line 1648 injects a real `<h1>` into every built page. Neither file is wrong on its own, so neither would ever have been reviewed as the cause. Demoting rather than deleting was deliberate — deleting would have removed the only heading text from the un-pre-rendered homepage.

**Verified:** The guard was first run against the **unfixed** build and failed on `/` with the exact two headings, then passed after the rebuild, so it has been seen to fail. `pnpm check` clean; `pnpm build` pre-rendered 583 pages; the homepage now has 1 `<h1>` and 583 of 584 pages have exactly 1.

**Recurrence guard:** The guard reads the built output, so it catches any future interaction between the template and the pre-renderer regardless of which file changes. A separate assertion reads `client/index.html` directly and fails if any `<h1>` reappears there, naming the cause rather than only the symptom.

**Measure after:** 2026-12-05

## 2026-11-26 — Eight indexable pages served no meta-keywords tag while the other twenty-two did
**Class:** SEO
**Changed:**
- shared/page-meta-keywords.json — 5 indexable city entries added (murfreesboro-tn, san-francisco-ca, san-jose-ca, santa-ana-ca, youngstown-oh) and 3 indexable state entries added (arizona, california, texas); 22 to 30 keys
- server/cityKeywordCoverage.test.ts — new guard, 4 tests
- scripts/add-1126-city-keywords.py — idempotent fixer for the city entries
**Why:** Measured 26 Nov 2026 against dist/public: of the 27 INDEXABLE city pages, 22 served a meta name=keywords tag and 5 did not — murfreesboro-tn, san-francisco-ca, san-jose-ca, santa-ana-ca, youngstown-oh. The 22 that did all carried exactly 5 keywords in one consistent pattern. The tag is emitted by scripts/prerender.assembled.mjs line 1684 from shared/page-meta-keywords.json, so a missing key means a missing tag. The guard written for the city gap then found a second one on its first run: all 3 INDEXABLE state pages (arizona, california, texas) were also missing. After the fix, all 27 city pages and all 3 state pages serve a tag with 5 keywords each, and the JSON diff is a pure addition — 0 keys removed, 0 keys modified, 22 to 30.
**How the conclusion was reached:** Recorded honestly: Google has publicly ignored the keywords meta tag for ranking for over a decade, so this change does not raise rankings and is not claimed to. It is done for two real reasons. First, the owner asked for this tag on specific city pages four separate times, each time with an explicit constraint of 3 to 8 keywords, and answering only the four named pages left the set inconsistent in a way nobody had measured. Second, an inconsistent set is a maintenance trap: any checker that reports no keywords detected keeps flagging these pages, and the next person to read that report cannot distinguish a real omission from a deliberate choice, which is how a false alarm becomes noise that gets ignored. The five city entries follow the existing pattern exactly rather than inventing a new one, using city and state names read from client/src/data/cities.ts rather than typed by hand. The owner's 3-to-8 bound is enforced on every entry by the guard because it was stated, and duplicate keywords within an entry are rejected too.
**Verified:** npx vitest run server/cityKeywordCoverage.test.ts (4 tests, including one that removes a key and confirms the checker reports it); pnpm check clean; pnpm build pre-rendered 583 pages; a direct scan of dist/public confirms 27 of 27 indexable city pages and 3 of 3 indexable state pages serve a tag with 5 keywords each and 0 are missing or out of range
**Recurrence guard:** The guard fails the build if any indexable city or state page has no keywords entry, if any entry falls outside 3 to 8 keywords, or if any entry repeats a keyword. Because it reads shared/index-eligibility.json rather than a hard-coded list, promoting a new city to indexable automatically requires a keywords entry before the build passes.
**Measure after:** 2026-12-05

## 2026-11-26 — An indexable page asserted that Sunrun knew, as established fact, and named fraud in its title
**Class:** accuracy
**Changed:**
- client/src/data/blog-articles-batch6.ts — sunrun-complaints-california: metaTitle and metaDescription rewritten to state the verifiable mechanism instead of asserting intent; added three sections covering the ranked complaint list, the correct California complaint body, and what NEM 3.0 actually changed
- scripts/fix-1126-sunrun-ca-accuracy.py — new idempotent fixer
- server/unsourcedClaims.test.ts — new STATE_OF_MIND pattern plus 2 tests
**Why:** Measured 26 Nov 2026, window 2026-08-26 to 2026-11-23 (90 days): /blog/sunrun-complaints-california holds 45 queries, 214 impressions, 1 click, CTR 0.47%, average position 12.6, and is INDEXABLE. Its served metaTitle read 'Sunrun Complaints California 2026 — NEM 3.0 Fraud & Legal Options' and its served metaDescription read 'California Sunrun customers: NEM 3.0 wiped out your savings and Sunrun knew. If you were misled, you may have a fraud claim.' A repository-wide grep for Sunrun's state of mind returned nothing, because no source for it exists. After the fix the built page contains 0 occurrences of 'Sunrun knew', 0 of 'Fraud & Legal' and 0 of 'wiped out your savings'; it now contains 'consumer affairs' x3, 'NEM 2.0' x5, 'CSLB' x10, 'Contractors State License Board' x5 and '15 April 2023' x7, with a 59-character title and a 151-character description.
**How the conclusion was reached:** Two separate problems in one snippet. The accuracy problem: 'Sunrun knew' asserts a named company's state of mind, and intent is a finding a court makes rather than something this site can state; 'NEM 3.0 Fraud' names a legal conclusion in the title itself. This site's own /how-it-works page says Solar Freedom is not a law firm, so it cannot plead a claim it is not making. A provably false statement of fact about a named company is the core of a defamation claim, and naming the company in a meta description satisfies the 'of and concerning' element for every searcher who sees it. It is also a conversion problem in the opposite direction from the usual one: a homeowner who is genuinely unsure whether they were misled is told their case is already proven, which is the same over-promise the trust governance exists to prevent. The SEO problem, measured rather than assumed: the page ranks 6.9 for 'list the most common complaints from current sunrun users' and 7.7 for 'what problems are most frequently reported by sunrun customers?' — two extractable-answer queries — while answering neither in list form, and ranks 20.3 for 'sunrun consumer affairs' with zero occurrences of the phrase. The fix routes 'consumer affairs' to the RIGHT body: the CPUC Consumer Affairs Branch handles utilities, not solar contractors, so sending readers there would have introduced a new error. The correct California body is the Contractors State License Board, which runs a dedicated solar complaint form and states a four-year window for construction complaints, verified 26 Nov 2026 at cslb.ca.gov. NEM 3.0 facts come from the CPUC's own Net Energy Metering and Net Billing page: since 15 April 2023, customers applying for interconnection take service on the net billing tariff under D.22-12-056. The rewrite also separates two problems the old copy blended — a projection built on NEM 2.0 export rates versus production that never matched the written estimate — because they are different claims with different evidence.
**Verified:** npx vitest run server/unsourcedClaims.test.ts (8 tests); pnpm check clean; 90 test files, 866 tests passed, 3 skipped; node scripts/trust-governance-audit.mjs passed; pnpm build pre-rendered 583 pages; built-page grep confirms all three banned strings at 0 and all five new vocabulary items present
**Recurrence guard:** The new STATE_OF_MIND pattern matches a company name followed by a knowledge verb in any meta field and fails the build. It is deliberately narrow: it does not fire on the legitimate hedge 'depends on what it knew', which is how these pages should read, and it does fire on 'knew (or should have known)', because asserting what a sales rep knew is the same problem with a softer verb. A companion test reproduces the exact shipped sentence and asserts the pattern catches it.
**Measure after:** 2026-12-05

## 2026-11-26 — A new guard for state-of-mind claims about named companies found a second page on its first run
**Class:** accuracy
**Changed:**
- client/src/data/blog-articles-batch14.ts — goodleap-tila-violation-cancel-solar-loan: metaTitle and metaDescription rewritten to drop the assertion of fact
- scripts/fix-1126-goodleap-tila-metaclaims.py — new idempotent fixer
**Why:** The STATE_OF_MIND guard added earlier the same day, on its first run across every file in client/src/data, returned two hits rather than the one it was written for: the Sunrun California page already fixed, and blog-articles-batch14.ts line 15, whose metaDescription read 'GoodLeap hid dealer fees in your loan documents — that's a federal TILA violation. Attorneys are using it to cancel GoodLeap loans right now.' The page /blog/goodleap-tila-violation-cancel-solar-loan is noindex, follow, verified in dist/public on 26 Nov 2026 and absent from INDEXED_BLOG_SLUGS. After the fix the built page contains 0 occurrences of 'GoodLeap hid', 0 of "that's a federal TILA violation" and 0 of 'Attorneys are using it'.
**How the conclusion was reached:** Lower exposure than the Sunrun defect because the page is noindex, so no searcher reaches it from Google. Fixed anyway for three reasons. First, a live readable page is still readable: it is linked from the site and can be reached directly or by an AI crawler, and 'noindex' governs Google's index rather than the truth of the sentence. Second, the three assertions are the most legally exposed on the site: 'GoodLeap hid' asserts a completed act and a state of mind, "that's a federal TILA violation" states the legal conclusion as fact rather than as the question to investigate, and 'Attorneys are using it to cancel GoodLeap loans right now' asserts a current practice with no source. Third, the body of that same article is largely conditional and therefore defensible — its FAQ says 'if a lender fails to make required disclosures, you have the right to rescind', which states the rule rather than a conclusion — so the meta copy was the unhedged part and the part served to every searcher and social preview, where the surrounding conditional context is stripped away. The rewrites keep the search intent (TILA, dealer fees, rescission, cancellation) and state what TILA requires and what a review checks. The broader lesson recorded here is that a guard written for one page and scoped to every file finds the second instance of its class immediately, which is the argument for writing the guard rather than the correction.
**Verified:** npx vitest run server/unsourcedClaims.test.ts — proven in both directions: the shipped sentence was injected back into batch14 and the test failed with 'blog-articles-batch14.ts:15 "GoodLeap hid"', then passed on restore; pnpm check clean; 90 test files, 866 tests passed, 3 skipped; pnpm build pre-rendered 583 pages; built-page grep confirms all three banned strings at 0
**Recurrence guard:** The same STATE_OF_MIND guard covers this page and every other file in client/src/data, so a third instance fails the build without anyone having to remember this one existed.
**Measure after:** 2026-12-05

## 2026-11-26 — Sixteen indexable city pages carried an unsourced resolution-time promise in a code path no scan could see
**Class:** accuracy
**Changed:**
- scripts/fix-1126-latent-resolution-promises.py — new idempotent fixer, scoped strictly to the 27 indexable cities; replaced 15 stat objects and 5 FAQ answers across 5 legacy depth files
- client/src/data/city-content-depth-batch-a.ts, -batch-b.ts, -batch-c.ts, -batch-e.ts, -batch-g.ts, city-content-depth.ts — resolution-time strings replaced with the site's own already-approved wording
- server/unsourcedClaims.test.ts — 2 new tests: an indexable-city source scan that ignores the file-level allow-list, plus a self-test proving the pattern fires on the exact pre-fix strings
**Why:** Measured 26 Nov 2026. 16 of the 27 indexable city pages carried a resolution-time promise: austin-tx, henderson-nv, north-las-vegas-nv, savannah-ga, nashville-tn, cincinnati-oh, san-francisco-ca, san-jose-ca, hartford-ct, little-rock-ar, shreveport-la, houston-tx, dallas-tx, san-antonio-tx, los-angeles-ca and san-diego-ca. The strings were 30–90 days, 45–75 days, 30–60 days, 'Typical Resolution Time' and 'Avg. Resolution'. All 23 occurrences sat in the localFaq or marketStats field, and a repository-wide grep proved no component renders either field: grep -rn '.localFaq|marketStats' client/src --include=*.tsx returns only CityPage.tsx:517, which builds its OWN local marketStats literal at line 630. Zero rendered-field hits, 23 dead-field hits. Fixed: 15 stat objects and 5 FAQ answers across 5 files, verified 0 remaining indexable hits and a second run writing nothing.
**How the conclusion was reached:** This is the fifth occurrence of the same defect class, after 3M+ homeowners, 68%, the 30-90-days-with-legal-help line, and the outcome-timeline promise — and it is the first one that neither existing guard could ever have caught. The earlier allow-list exempts the depth files by WHOLE FILE, so an indexable city inside an allow-listed file was never scanned; and the dist/public assertion can never see this path at all, because these files feed the runtime React component CityPage.tsx rather than the pre-rendered shell. Both were confirmed by experiment rather than assumed: injecting the exact pre-fix string turned the new source test red while the built-output test stayed green. So the exposure was latent, not live — but the day anyone wires depth.localFaq or depth.marketStats into CityPage, sixteen indexable pages publish an unsourced outcome-and-timeline promise instantly, on a site whose own trust-governance filter exists to prevent exactly that. Replacing the copy now costs nothing and removes the trap. The replacement wording is the site's own approved phrasing from the generic city FAQ ('Timing varies with the agreement, the facts, the parties involved, and the process selected. No result or timeline can be determined before an individual review.') rather than newly invented text, so no new claim is introduced. The 223 remaining legacy strings on noindex cities are deliberately left alone: they cannot be indexed, and rewriting them is a separate, larger change that would block unrelated work.
**Verified:** npx vitest run server/unsourcedClaims.test.ts (6 tests, proven in both directions: baseline green, injected regression red on batch-a.ts :: henderson-nv :: 'Avg. Resolution', restored green); pnpm check clean; 90 test files, 864 tests passed, 3 skipped; node scripts/trust-governance-audit.mjs passed; pnpm build pre-rendered 583 pages
**Recurrence guard:** The new test scans SOURCE, scopes to indexable cities only, and does not consult the allow-list, so a file-level exemption can no longer hide an indexable defect. It also asserts the indexable set is still 27, so if that approved set ever changes the test must be re-read rather than silently covering different pages. Its companion test reproduces the four exact pre-fix string shapes and asserts the pattern catches each one, because a guard that has never been seen to fail is not a guard.
**Measure after:** 2026-12-05


## 2026-11-26 — California state page ranked position 10.4 for lease and Sunrun queries without naming either
**Class:** SEO
**Changed:**
- client/src/data/state-laws.ts — the California entry gained a section titled 'Solar Leases and PPAs in California: The Same Rights, a Different Target', three paragraphs, and two contextual links
- scripts/fix-1126-ca-lease-vocabulary.py — idempotent fixer
- server/statePageVocabulary.test.ts — new guard, 4 tests
**Why:** A page at position 10.4 for a query it never names is matched on surrounding context, which caps how far it can climb, and this is the fourth instance of the class already recorded for the rescission page (ranked for 'TILA', never used the word), Blue Raven (ranked for 'customer service' and 'phone number', description named neither) and Sunrun (ranked for 'appointment', zero occurrences). The gap was easy to miss because the page did discuss third-party ownership - it had 3 'PPA' mentions - just never in the words the searcher used. The added section also fixes a real reader misunderstanding rather than only a keyword gap: cancelling the agreement does not remove the equipment, and a homeowner who stops paying without knowing that trades a payment problem for a lien or a credit problem. Naming Sunrun and SunPower as the two largest third-party owners is sourced from each company's own site and asserts nothing about either company's conduct. Both links were checked indexable before shipping; the two lease-exit guides are noindex and were deliberately NOT linked, because linking a noindex page spends crawl equity on a page that cannot rank. Search Console (1 Sep-22 Nov 2026): /solar-contract-laws/california is indexable and holds 'cancel solar lease california' at position 10.4 on 18 impressions and 'cancel sunrun contract california' at position 10.4 on 18 impressions. Measured on the 583-page build on 26 Nov 2026, its rendered text contained 0 occurrences of 'lease', 0 of 'Sunrun' and 0 of 'power purchase', while 'PPA' appeared 3 times. After the fix: lease 7, Sunrun 4, PPA 11, power purchase agreement 1, third-party 3, and the page grew from 1,411 to 1,747 words.
**Verified:** pnpm build pre-rendered 583 pages; the built California page now shows lease 7, Sunrun 4, PPA 11, both anchors present, and the page is still indexable; npx vitest run server/statePageVocabulary.test.ts - 4 passed, and the guard was proven by injecting a regression that removed the vocabulary, which failed it, then restoring, which passed it
**Recurrence guard:** server/statePageVocabulary.test.ts holds a list of pages with MEASURED query demand and the vocabulary that demand requires, and each entry must cite the impressions and position that justify it so the list cannot grow into a wish list. It also asserts that any page linked from the California state page is indexable, which blocks the opposite mistake of spending internal links on noindex pages.
**Measure after:** 2026-12-05
## 2026-11-26 — California AB 1070 was cited as a 2023 law; it is Stats. 2017, Ch. 662
**Class:** accuracy
**Changed:**
- client/src/data/blog-articles-batch9.ts — the attorney-general complaint article: the FAQ, the body paragraph and the state list entry
**Why:** A wrong year on a statute is not cosmetic when the page's whole purpose is to tell a reader what to cite. A homeowner who follows that instruction quotes a 2023 session that never produced the law, which is the fastest way to have a complaint discounted. The correction also improves the advice: the useful reference is the CSLB disclosure requirement at B&P Code 7169, because that is the document a homeowner can check against what they were actually given. Read 26 Nov 2026. AB 1070 is 'Solar energy systems: contracts: disclosures', Stats. 2017, Ch. 662, codified at Business and Professions Code section 7169, requiring the CSLB solar disclosure documents. Sources: cutredtape.com, 'Assembly Bill 1070, Stats of 2017, Ch 662 established Business and Professions Code (BPC) section 7169'; gravel2gavel.com, 'AB 1070 enacted late last year (Chapter 662, Statutes of 2017)'. The site said 'AB 1070 (2023)' in three places and told readers to cite that year in an Attorney General complaint.
**Verified:** grep -c 'Stats. 2017, Ch. 662' on dist/public/blog/how-to-file-a-complaint-against-solar-company-attorney-general/index.html returned 4; the string 'AB 1070 (2023)' returns 0 across client/src
**Recurrence guard:** server/billStatusClaims.test.ts asserts the page never says 'AB 1070 (2023)' and does say 'AB 1070 (Stats. 2017, Ch. 662)'. AB 1070 is also in the ENACTED_BILLS allowlist with its session law recorded inline, so it cannot be mistaken for a pending bill.
**Measure after:** 2026-12-05
## 2026-11-26 — Florida Stat. 501.021 is the definitions section, not the cancellation right
**Class:** accuracy
**Changed:**
- client/src/data/state-laws.ts — the Florida coolingOffNote, stat block and body paragraph
- client/src/data/city-content-depth.ts — the Orlando stateLawExpanded and the 3-day FAQ
- client/src/data/blog-articles-batch5.ts — the Tampa article body
**Why:** This is the definitions-versus-operative defect that was already corrected once on 3 Nov 2026 for Cal. Civ. Code 1689.5, A.R.S. 44-5001 and NRS 598.2821 — and the same wrong section was fixed in blog-articles-batch9.ts while these six other occurrences were missed. That makes it a process failure rather than an oversight, which is why the guard is a positive rule over every occurrence in the content files rather than another single correction. The tell is identical each time: the wrong number sits in the correct chapter and the correct part, so a reviewer checking the topic rather than the section passes it. Read 26 Nov 2026 at leg.state.fl.us: F.S. 501.021 is titled 'Home solicitation sale; definitions' and its own text scopes the Act to 'ss. 501.021-501.055'. The operative right is 501.025: 'the buyer has the right to cancel a home solicitation sale until midnight of the third business day after the day on which the buyer signs an agreement or offer to purchase'. The site cited 501.021 as the source of the 3-business-day right in six places.
**Verified:** Built output: 3 pages cite 501.025 and 2 cite 501.021, both as part of the Act range; npx vitest run server/billStatusClaims.test.ts — 12 passed
**Recurrence guard:** server/billStatusClaims.test.ts now requires every 501.021 citation in the content files to be either the Act range (501.021-501.055) or an explicit definitions note, and asserts 501.025 is cited somewhere. This turns the recurring class into a rule about every occurrence rather than a list of corrected ones.
**Measure after:** 2026-12-05
## 2026-11-26 — Two enacted solar bills had the wrong effective date
**Class:** accuracy
**Changed:**
- client/src/data/state-laws.ts — Colorado SB25-299 and Oregon HB 4029
- client/src/data/blog-articles-batch5.ts — the Portland article: title, metaDescription, excerpt, ctaSubtext and two body blocks
- scripts/fix-1126-sb784-batche-and-colorado.py and scripts/fix-1126-fl-hb741-ab1070-hb4029.py
**Why:** Both bills are real law, so this is a subtler error than the vetoed bills and a more instructive one: an effective date is not one fact but two. A session-law effective date is the date the act takes legal effect as a statute; the date its requirements begin to apply to a given contract can be later, as Colorado shows by five months. Telling a homeowner a disclosure duty already applied to their 2025 contract when it begins with contracts signed after 1 July 2026 invites them to make a demand they cannot support. The Oregon case is the mirror image: a real, strong consumer law whose requirements begin later than the page implied, which risks a reader concluding their pre-June-2026 contract is covered when it is not. Read 26 Nov 2026. Colorado SB25-299: leg.colorado.gov/bills/sb25-299 — signed 4 Jun 2025, session law effective 6 Aug 2025, Chapter 427, and its requirements 'apply to agreements between a solar sales company and a consumer that are entered into on or after July 1, 2026.' The page said 'Effective January 1, 2026'. Oregon HB 4029: olis.oregonlegislature.gov — Governor signed 5 March 2026, Chapter 11 of the 2026 Laws, 'Effective date June 5, 2026'. The page said 'took effect January 1, 2026'. Its official title is 'Relating to solar energy systems'; the site called it the 'Residential Solar Disclosure Act'.
**Verified:** Built output confirms dist/public/solar-contract-laws/oregon/index.html contains 'June 5, 2026' and zero occurrences of 'January 1, 2026'; server/billStatusClaims.test.ts asserts both dates for both states
**Recurrence guard:** server/billStatusClaims.test.ts asserts Colorado states 1 July 2026 and not 1 January 2026, and that Oregon states 5 June 2026 and not 1 January 2026, in both state-laws.ts and the Portland article. Standing rule: before asserting a bill's effective date, read the session-law line AND the applicability clause.
**Measure after:** 2026-12-05
## 2026-11-26 — Florida HB 741 was vetoed in 2022 and the site said it changed the law
**Class:** accuracy
**Changed:**
- client/src/data/blog-articles-batch2.ts — the Orlando article: the HB 741 FAQ and the warning block
- client/src/data/blog-articles-batch3.ts — the Miami article: the HB 741 FAQ and callout
- client/src/data/blog-articles-batch4.ts — the misleading-savings article (INDEXABLE): the net-metering paragraph
- client/src/data/city-content-depth-batch-a.ts — Jacksonville, Fort Lauderdale and Cape Coral: localHook, stat label, complaint entry, whyItHappens and FAQ
- client/src/data/city-content-depth.ts — Orlando, Tampa and Miami: localHook, stat label, complaint entry, whyItHappens and FAQ
- scripts/fix-1126-fl-hb741-ab1070-hb4029.py — idempotent fixer
- server/billStatusClaims.test.ts — extended with a vetoed-bill guard
**Why:** This is the same class as SB 784, found in the same sweep, and it is the one with the clearest commercial cost. The site was telling Florida homeowners that a rule change caused their savings shortfall, which points them away from the real and actionable cause: an overstated savings projection that the applicable rules never supported. It also set up a false expectation about what evidence they would need, since a homeowner would go looking for a rate-change notice that does not exist. Correcting it makes the FDUTPA claim stronger rather than weaker, because the misrepresentation now stands on its own instead of depending on a law that was never enacted. Official record read 26 Nov 2026 at flsenate.gov/Session/Bill/2022/741: 4/27/2022 'Signed by Officers and presented to Governor • Vetoed by Governor', and 12/7/2023 'Veto Message transmitted to Secretary of State'. The bill never became law, and Florida retail-rate net metering is still in effect. The site said 'Florida HB 741 in 2023 changed net metering rules', 'HB 741, effective January 2024, changed how FPL compensates homeowners', and shipped the stat label '2023 (HB 741)' across three city blocks — 29 mentions in total, one of them on an INDEXABLE page.
**Verified:** A scan of all 583 built pages for the six vetoed-bill patterns returns 0 unflagged assertions, and the single INDEXABLE page that mentions HB 741 describes the veto; grep for '2023 (HB 741)' across client/src returns 0
**Recurrence guard:** server/billStatusClaims.test.ts asserts, across source and built output, that no page describes HB 741 as operative law. The pattern set was validated in both directions before being committed: 0 matches against the corrected source, and 7 of 7 caught against regressions written from the actual pre-fix strings.
**Measure after:** 2026-12-05
## 2026-11-26 — California SB 784 was described as enacted law while it sits in committee
**Class:** accuracy
**Changed:**
- client/src/data/state-laws.ts — the California entry: the SB 784 H2 became 'Your Three-Day Right to Cancel, and How the Window Gets Extended'; the body now cites Civil Code 1689.6 and 1689.7(g) and carries an explicit pending-legislation caution; coolingOffNote no longer credits a bill with the senior window
- client/src/data/blog-articles-batch5.ts — the Sacramento article: title, metaTitle, metaDescription, excerpt, ctaSubtext, opening sentence, H3 and FAQ answer; also removed an unsourced 'Over 500 CA homeowners helped' and an 'Act now' urgency line from the metaDescription
- client/src/data/city-content-depth-batch-e.ts — 15 instances across Sacramento, San Francisco and San Jose
- server/billStatusClaims.test.ts — new guard, 12 tests
- scripts/fix-1126-sb784-not-law.py and scripts/fix-1126-sb784-batche-and-colorado.py — idempotent fixers
**Why:** A bill held in committee creates no rights, so the page was telling California homeowners they held statutory protections that do not exist — the single most damaging kind of error this site can publish, because the audience includes attorneys and the remedy described is the thing a homeowner would act on. The defect survived every earlier content review because the citation looks authoritative: a real bill number, a real subject, a plausible date. The fix replaces a promise with the mechanism that actually exists, 1689.7(g), which is stronger copy as well as accurate copy, because it gives the reader a testable question — did the seller comply with the notice requirements? — rather than a statute that may never pass. Official bill status read 26 Nov 2026 at leginfo.legislature.ca.gov: SB-784 'Home improvement loans: right to cancel contracts.' is 'Active Bill - In Committee Process', last action 08/13/26 'August 13 hearing: Held in committee and under submission.' The site told readers it was 'Effective January 1, 2026', that it 'requires' a live Confirmation Call, and that it 'extends' the cancellation window. Separately, the 5-business-day senior window credited to SB 784 comes from Civ. Code 1689.6, where 1689.6(a)(4) applies the five-day right to contracts entered into on or after 1 January 2021 — not 2026, and not any bill. 1689.6 was amended by AB 1327 (Stats. 2025, Ch. 348, Sec. 3), effective 1 Jan 2026. The real extension mechanism is Civ. Code 1689.7(g): 'Until the seller has complied with this section the buyer may cancel.' 1689.7(a)(1) requires the cancellation statement at the signature space in at least 10-point boldface; 1689.7(c)(1) requires an easily detachable Notice of Cancellation in at least 10-point type.
**Verified:** grep on the built page confirms 'Three-Day Right to Cancel', '1689.7(g)', '10-point boldface', 'held in committee' and 'not an enacted law' are all present in dist/public/solar-contract-laws/california/index.html; the Sacramento page carries zero SB 784 mentions and no unsourced figure; npx vitest run server/billStatusClaims.test.ts — 12 passed
**Recurrence guard:** server/billStatusClaims.test.ts fails the build if any indexable page or any SOURCE file describes a pending bill as in force. The source scan is the part that matters: it caught 15 more instances in city-content-depth-batch-e.ts, which feeds the runtime CityPage rather than the pre-rendered shell, so those claims were live for readers with JavaScript while being invisible to a dist/public scan.
**Measure after:** 2026-12-05
## 2026-11-26 — Every city page now routes state-level questions to the state law page instead of competing with it
**Class:** SEO
**Changed:**
- `scripts/prerender.assembled.mjs` gains `STATE_LAW_SLUG_BY_NAME` and `registerStateLawSlugs()`, populated from the state entries during `loadData()`, so the city renderer knows which state-law pages actually exist before it writes a link.
- `buildCityUniqueContent` now emits a real anchor in the state-law paragraph ("the <State> solar contract law resource") and adds a routing sentence: "State-level rules, deadlines and citations for <State> are collected on the <State> solar contract law resource."
- `shared/priority-city-render.mjs` gains `getStateLawPath()` and the same routing sentence inside the `city-local-resources` section, which the 21 priority city guides render through a separate code path that had no state link at all.
- `client/src/components/PriorityCityGuide.tsx` renders the same sentence, importing `getStateLawPath` from the shared module rather than reimplementing the state map, so the shell and the hydrated page cannot drift apart.
**Why:** Measured 26 Nov 2026. Before the change, the state-law paragraph on every city page read "review the dedicated <State> law resource" with NO anchor, so the city page was competing for state-level queries instead of routing to the page that answers them. `/cancel-solar-contract/san-francisco-ca` earned 46 impressions in the recent 30-day window at average position 35.1 with ZERO clicks, while the California state page held its own state-level queries at position 10.4. The 21 priority city guides were worse: a JSON scan found ZERO references to `/solar-contract-laws/` anywhere in `shared/priority-city-content.json`, so Phoenix, Houston, Dallas, Los Angeles, San Diego and San Antonio — the six highest-value city pages — had no route to their own state page at all. The routing sentence also said \"for this location\" rather than naming the state, which tells a crawler nothing, so it now names it. After the change, measured on the 583-page build: 77 city pages carry a correct state-law link (71 templated plus the 6 highest-value priority guides), 0 mismatched, 0 broken targets, and 225 correctly omitted because their state has no published page; all 21 priority guides verified, 6 with the correct link and 15 correctly omitted.
**Verified:** python3 on the 583-page build confirmed 77 city pages with a correct state-law link and 225 correctly omitted, 0 linking an unpublished state, 0 where the anchor text disagreed with its target. node /tmp/verify-statelaw.mjs confirmed all 21 priority guides: 6 correct links, 15 correctly omitted, 0 problems, with the existing `city-local-resources` external source links, the `#city-form` CTA anchor and the `noopener noreferrer` attributes all still present. `pnpm check` clean and the production build pre-rendered 583 pages.
**Recurrence guard:** The state-law slug map now lives in exactly one place, `STATE_LAW_SLUG_BY_NAME` for the templated renderer and `getStateLawPath()` in `shared/priority-city-render.mjs` for the priority guides, and the client imports the shared helper instead of copying it. The recurring lesson is recorded here: this site renders city pages through TWO independent code paths, so any fix to city-page output must be checked against both.
**Measure after:** 2026-12-05
## 2026-11-26 — None of the fourteen zero-click near-winners was a real defect, and the noindex suppression was already working
**Class:** infrastructure
**Changed:**
- `scripts/ctr-significance.py` added: computes expected clicks per page from the site's own CTR-by-position curve and reports a one-tailed Poisson probability, so a zero-click page is only treated as a defect when the shortfall cannot be explained by volume.
- `scripts/gsc-page-trend.mjs` added: compares a page across two Search Console windows so a cached impression count can be separated from current demand before any index-status change is made.
- No content or index-status change was made. This entry records two negative findings and the tooling that produced them.
**Why:** Two investigations on 26 Nov 2026, both of which ended in NOT making a change. (1) Eight near-winner URLs ship `noindex` yet appeared to be ranking, including four in the top ten: goodleap-solar-loan-problems at position 8.6 with 214 impressions, solar-contract-cancellation-cost at 7.7 with 94, solar-lien-on-house-removal-guide at 9.0 with 54, and solar-escalator-clause-what-it-is-how-to-fight at 8.7 with 57. Direct requests confirmed five of the eight serve HTTP 200 with a `noindex` directive and are absent from the sitemap, which is the strongest suppression signal the site can send. `scripts/gsc-page-trend.mjs` then compared the recent 14 days against the preceding 45: all five returned **zero** impressions in the recent window against 28, 38, 8 and 15 in the older one, and SunPower zero in both. The suppression is working exactly as designed and the cached impressions are historical. (2) Fourteen near-winner pages had zero clicks at positions 6.2 to 18.1, which reads as fourteen CTR defects in a flat table. `scripts/ctr-significance.py` computed expected clicks from the site's own CTR-by-position curve: expected values were 0.2 to 2.3 clicks, and the probability of observing zero purely by chance ranged from 0.10 to 0.84. **Zero of the fourteen was statistically real.**
**Reasoning:** Both findings are the same mistake in different clothes, which is treating a table row as a diagnosis. The index-status case nearly produced a change that would have promoted five pages into the index on the strength of impressions that had already stopped arriving — the suppression was correct, the pages are thin (317 and 311 words for the two company hubs), and Dividend Finance has zero recent query demand site-wide while the lien topic is already covered by the indexable `/solar-lien-removal` page. The CTR case would have produced fourteen rewrites to chase roughly one expected click each, and worse, it would have taught the wrong lesson from random variation. The discipline this establishes: before treating a page as a defect, check whether its demand is current, and check whether its shortfall is larger than chance. The high-volume pages remain the real opportunities and those were already worked today — GoodLeap at 10,365 impressions, Sunrun at 9,343 and Blue Raven at 4,488 are 81 percent of the page-1 near-winner impression mass, and all three were fixed earlier in the same session.
**Verified:** `node scripts/gsc-page-trend.mjs --recent 14 --older 45` on the five suppressed pages returned 0 impressions in every recent window. `curl` against all eight live URLs confirmed five HTTP 200 with `noindex` and three HTTP 301. `python3 scripts/ctr-significance.py` over the 45-item near-winners list reported 14 zero-click pages, 0 statistically real, 14 noise, with p(0) from 0.1003 to 0.8420.
**Recurrence guard:** `scripts/ctr-significance.py` is now the required first pass over any near-winners list: a zero-click page is not a defect unless p(0) is below 0.05, so low-volume pages can no longer consume a change. `scripts/gsc-page-trend.mjs` is now required before any index-status change, because the near-winners dataset spans 1 Sep to 22 Nov and an impression count inside it says nothing about whether the demand is still there. Both are read-only and both are cheap enough to run before every batch.
**Measure after:** 2026-12-05
## 2026-11-26 — Six indexable pages promised a first-party result, and one called us a law firm
**Class:** accuracy
**Changed:**
- `client/src/data/blog-articles-batch5.ts`: the Atlanta metaDescription dropped "We've helped 50+ GA homeowners save thousands" and the Boston metaDescription dropped "Our firm helped 200+ homeowners cancel"; both now name the statute and what decides a claim.
- `client/src/data/blog-articles-batch3.ts`: the Bakersfield metaDescription dropped "cancel your contract and save thousands".
- `client/src/data/blog-articles-batch4.ts`: the payment-shock metaDescription dropped "legal options to save thousands".
- `client/src/data/blog-articles-batch6.ts`: the military-families metaDescription dropped "save thousands" and its "Urgent help available!" urgency, and a body sentence promising "save you thousands of dollars" was replaced with the notice-window reason to act now.
- `client/src/data/blog-articles-batch10.ts`, `batch6.ts`, `batch15.ts`, `batch19.ts`: five descriptions shortened so they survive the 160-character fitter intact instead of being cut mid-phrase.
- `server/firstPartyClaims.test.ts` added, 6 tests.
**Why:** Found 26 Nov 2026 by scanning the BUILT output rather than the source, which is why it had survived every earlier content review. Four INDEXABLE pages carried a first-party result claim in their meta description and the Atlanta page carried it in body prose too: "We've helped 50+ GA homeowners save thousands" (Atlanta), "Our firm helped 200+ homeowners cancel" (Boston), "save thousands" (Bakersfield, payment shock), "save thousands" plus "Urgent help available!" (military families). No source for any figure exists anywhere in the repository. The Boston line is the worst of the six because it says "Our firm" on a site whose own `/how-it-works` page states in its first sentence "Solar Freedom is not a law firm", so the site contradicted itself on the two pages a skeptical reader is most likely to compare. The same scan found 35 pages whose description did not end in sentence punctuation, 5 of them indexable; the source strings were complete sentences that the 160-character `fitSnippet` limit cut at a word boundary, leaving snippets like "...closing records" with no object. Separately recorded: `/blog/cancel-solar-contract-atlanta-ga` ships `robots=index` in the built output while its slug is absent from `INDEXED_BLOG_SLUGS` in `shared/index-eligibility.json`, a discrepancy this test now pins in place rather than silently resolving.
**Reasoning:** Two different failure modes with the same cause, which is that both were checked in the source and never in the output. A first-party result claim is the single most damaging thing this site can publish, because it is checkable and it is false: an attorney or a sharp homeowner can ask for the fifty Georgia files, and there are none. It also directly contradicts the trust position the rest of the site is built on, which is that we promise no outcome. The truncation is the cheaper defect but it costs the same click: a description that stops mid-thought reads as unfinished and gives the searcher no reason to prefer it over the nine other results. Neither fix needed a new capability, only looking at what the site actually served. The replacements keep each snippet's job, which is to name the legal mechanism and the next step, and drop the promise.
**Verified:** `npx vitest run server/firstPartyClaims.test.ts`: 6 tests passed. The test fails the build if any article meta field matches a first-party claim pattern, if any INDEXABLE built page serves one, if any INDEXABLE page says "our firm" or "our law firm", if any indexable description does not end in sentence punctuation, or if the Atlanta index discrepancy changes in either direction without the record being updated. Grep of `client/src/data` on 26 Nov 2026 returns 0 occurrences of the four claim strings. `pnpm check` clean; `npx vitest run`: 87 files, 838 tests passed, 3 skipped; trust governance audit passed; `pnpm build` pre-rendered 583 pages.
**Recurrence guard:** `server/firstPartyClaims.test.ts` now scans the BUILT output for first-party claim patterns and for descriptions that do not end in a sentence, so the check runs against what Google actually receives rather than against the source. This is the second defect class found only by reading the built output, after the 74 pages of ellipsis-terminated snippets, which is why the standing practice is now to scan `dist/public` after every build rather than trusting the source.
**Measure after:** 2026-12-05
## 2026-11-26 — Five articles promised a resolution timeline and cited population statistics that no source supports
**Class:** accuracy
**Changed:**
- `client/src/data/blog-articles-batch9.ts`, `blog-articles-batch14.ts` and `blog.ts`: the stat trio `3M+` U.S. homeowners with solar contracts, `68%` report higher-than-expected costs and `30-90 days to resolution with legal help` removed from five articles and replaced with figures each article can actually defend.
- Escalator-clause article stat block now reads `2.9-3.9%` / `$150 -> $328` / `20-25 yrs` / `Free`, all of which are arithmetic the reader can check against their own contract.
- Attorney-general complaint article now reads `CFPB` / `FTC` / `State AG` / `Free`, naming the agencies that actually receive these complaints rather than a predicted outcome.
- PPA transfer article now reads `20-25 yrs` / `30-60 days` / `Buyout` / `Free`; red-flags checklist now reads `15` / `2.9-3.9%` / `Notice` / `Free`.
- `cancel-solar-contract-after-installation` in `client/src/data/blog.ts`: the same `30-90 days to resolution with legal help` stat replaced with the notice requirement.
- Escalator article metaDescription rewritten to drop the "Act now" urgency and the "Secure your savings" guarantee, and its ctaSubtext corrected to match.
- `blog-articles-batch6.ts` `breakyoursolarcontract-how-it-works` (noindex): metaDescription no longer promises "in 30-90 days" and the excerpt no longer says "in as little as 30 days".
- `scripts/prerender.assembled.mjs`: three new patterns added to `unsupportedFirstPartyClaimPatterns` covering outcome-plus-timeline promises and unsourced population statistics; a broader version was written, measured and deliberately rejected.
- `server/unsourcedClaims.test.ts` added, 4 tests, including a build-output assertion that no indexable page ships `Typical Resolution` or `30-90 days` and an assertion that the runtime filter stays narrow.
**Why:** A site-wide grep on 26 Nov 2026 found the same stat trio in four articles and a fifth occurrence of the resolution-time stat in `client/src/data/blog.ts`, and no source anywhere in the repository. The only genuine "68%" in the repo is in `docs/seo-baseline-2026-09-03.md` describing an unrelated impression decrease. The "30-90 days to resolution with legal help" line is an outcome and timeline promise, not a statistic, and the trust filter missed it because the nearest pattern required the literal phrase "Results in 30-90 days". Measured across the built output: 7 pages shipped a resolution-time promise and all 7 were noindex; the indexed city pages las-vegas-nv, phoenix-az and houston-tx did not ship it. A sweep of the proposed broader `% of <group>` runtime pattern showed it would have suppressed 87 legitimate lines including approved published city-page statistics and correct explanations of the 30% federal tax credit.
**Reasoning:** Two separate harms. The resolution-time line is a prediction about an outcome we cannot control, which is both a trust problem with the reader and the kind of claim that damages credibility with an attorney. The population statistics are worse because they are unfalsifiable as written: no citation, no date, no sample. Rather than soften the numbers, each article was given figures it can defend from its own subject matter, so the stat block still does the job of a stat block, which is to make the page scannable. The broad runtime filter was rejected because runtime suppression DELETES content, and deleting 87 legitimate lines to catch a handful of bad ones is a worse trade than catching them at build time. The wide class is therefore guarded by a failing test rather than a runtime deletion.
**Verified:** `npx vitest run server/unsourcedClaims.test.ts`: 4 tests passed. A grep of `client/src/data` on 26 Nov 2026 returns 0 occurrences of "3M+", "Report higher-than-expected costs", "Days to resolution with legal help" and "Homeowners report hidden fees" outside the test file and the 6 legacy `city-content-depth` files that are all noindex. `pnpm check` clean; `npx vitest run`: 86 files, 832 tests passed, 3 skipped.
**Recurrence guard:** `server/unsourcedClaims.test.ts` bans outcome-timeline promises and unsourced population statistics in article copy, asserts that the runtime trust filter still contains "with legal help" and does NOT contain the rejected broad `% of <group>` pattern, and asserts that no indexable built page ships `Typical Resolution` or `30-90 days`. The test carries an explicit `ALLOWED` list for 6 legacy `city-content-depth` files and `LEGACY_NOINDEX_BLOGS` for `blog-articles-batch7.ts`, each with a stated reason, so the exclusions are visible rather than silent.
**Measure after:** 2026-12-05
## 2026-11-26 — Rescission page ranked for cancel, termination and the three-day window without naming any of them

**Class:** SEO

**Changed:**
- `client/src/data/blog-extra.ts`: the `/blog/solar-contract-rescission-rights` metaTitle is now `Cancel a Solar Contract: 3-Day Rescission & TILA` (48 chars, 64 rendered with the brand suffix) and the metaDescription names cancel, rescind, terminate, three days, TILA, the FTC Cooling-Off Rule and before selling your house.
- The page title changed from `Solar Contract Rescission Rights: Check the 3-Day Rule` to `Can You Cancel a Solar Contract in 3 Days? Rescission Rights & TILA`.
- The opening paragraph now states the three business day window in words as well as numerals, because the page wrote only `3-day` and never `three day` while the highest-volume query uses the spelled form.
- New H2 section "Cancelling a Solar Contract Before Selling Your House" answering the home-sale cluster and linking to `/blog/sell-house-with-solar-panels`.
- FAQ order changed so the TILA question is third instead of sixth, because the client rendered only the first five and that question was therefore invisible despite carrying 25 impressions.
- `scripts/fix-1126-rescission-vocabulary.py` added; idempotent, keyed on each block.

**Why:** Search Console (1 Sep–22 Nov 2026) shows 287 impressions across 53 queries at average position 36.2 with **zero clicks**. Top queries: "three day right to cancel solar contract" 34 impr at 11.9, "rescind solar contract" 33 at 13.5, "tila rescission solar loan" 25 at 12.7, "solar contract termination" 19 at 19.5, "how to cancel solar contract" 17 at 49.1, "solar contract cancellation" 15 at 34.5, "cancel solar contract before selling house" 13 at 19.6. The served description contained the word "cancel" zero times, "termination" zero times, "three day" zero times and "before selling house" zero times — about 150 impressions of demand matched on body relevance while the snippet answered none of it. An earlier fix in the same session corrected only the title; the description is a separate field.

**Verified:** `pnpm build` pre-rendered 583 pages. The built title is 64 rendered characters. The description is 153 characters naming all seven clusters. The served body now contains "three day" twice where it had zero and "before selling" twice where it had zero. The TILA FAQ renders third in both the HTML and the FAQPage schema.

**Recurrence guard:** `scripts/audit-snippet-coverage.py` now runs this check across every indexed page rather than one at a time — for each page earning impressions it clusters the top queries and reports which clusters the served description does not name. The FAQ positional cap is separately guarded by `server/faqParity.test.ts`.

**Measure after:** 2026-12-05

## 2026-11-26 — FAQ structured data described 38 questions the page never displayed

**Class:** defect

**Changed:**
- `shared/faq-policy.json` created as the single source of truth for how many FAQ items a page may render and mark up (`maxRenderedItems: 8`), with the drift history recorded in the file.
- `client/src/pages/BlogPost.tsx`: `MAX_FAQ_ITEMS` raised from 5 to the shared policy value and the literal removed so it cannot be hard-coded again.
- `scripts/prerender.assembled.mjs`: the FAQ HTML emitter now slices to the shared cap, and the FAQPage JSON-LD slice changed from a hard-coded 10 to the shared cap.
- `server/faqParity.test.ts` added, 8 tests, including a scan of the built output asserting no page marks up more questions than the cap.

**Why:** Measured 26 Nov 2026 across all 583 built pages: **23 pages emitted more FAQ questions in the pre-rendered shell than the client rendered.** The shell carried 153 Q&As on those pages, the client rendered 115, so **38 questions were described in FAQPage JSON-LD and served as visible HTML to crawlers that do not run JavaScript, but were invisible to any reader with JavaScript enabled.** The cause is dated: `git log` shows commit `2b14b60` (18 Nov 2026, PR #58) introduced the client cap of 5 to stop long FAQ walls burying the call to action and did not change the shell, which sliced at 10. Google's structured-data policy requires FAQPage markup to describe content visible on the page, so this was a live violation rather than a style preference.

**Verified:** `npx vitest run server/faqParity.test.ts` — 8 tests passed. `pnpm build` pre-rendered 583 pages, and a scan of all 197 built pages carrying a FAQ section found **0 pages exceeding the cap and 0 with an HTML-versus-JSON-LD count mismatch**, down from 23 pages and 38 hidden questions.

**Recurrence guard:** `shared/faq-policy.json` is read by both the client and the pre-render shell, and `server/faqParity.test.ts` fails the build if either side hard-codes a number, if the shell's HTML or JSON-LD emitter stops slicing at the shared cap, if the cap drops below the largest faq array in `client/src/data`, or if any built page marks up more questions than the cap. The same class of defect had appeared three times before on individual pages as a positional FAQ cap, which is why it is now enforced structurally rather than per page.

**Measure after:** 2026-12-05


**Purpose.** Every change made to this project is recorded here, in order, with the
evidence that justified it and the check that proves it worked. The goal is a system
that learns: when the same class of defect appears twice, the second entry should say
which rule or test now prevents it from recurring.

**How to use this file.**

1. Before starting work, read the last entry to see what was just changed.
2. After finishing a change, add an entry. Do not describe intent — describe what
   changed, what evidence justified it, and how it was verified.
3. If a change fixes a defect that has occurred before, say so explicitly and name the
   test or rule that now blocks the recurrence.
4. Never record a ranking, traffic or appointment improvement until a like-for-like
   comparison window has actually closed. Record the measurement plan instead.

**Entry format.** Newest first.

```
## 2026-11-26 — Four URLs were 301-redirects and indexable pages at the same time

**Class:** defect

**Changed:**
- `scripts/prerender.assembled.mjs` — added `isRedirectedPath()` and made the blog `noindex` decision respect `shared/seo-redirects.json`, so a path the server 301s can no longer be emitted as an indexable page.
- `server/redirectConsistency.test.ts` — new, 5 tests asserting no built redirect source carries an index directive, none is both indexable and self-canonical, and no redirect points at another redirect source.

**Why:** Comparing `shared/index-eligibility.json` against `shared/seo-redirects.json` found **four slugs declared indexable that the app also serves as 301s**. Confirmed by direct request on 26 Nov 2026 — all four returned HTTP 301: `/blog/solar-escalator-clause-what-it-is-how-to-fight` → the `-explained-how-to-fight-it` variant, `/blog/cancel-solar-contract-denver-co-2026` → `/cancel-solar-contract/denver-co`, `/blog/cancel-solar-contract-rescission-rights` → `/blog/solar-contract-rescission-rights`, `/blog/goodleap-solar-loan-hidden-dealer-fees-2026` → `/blog/goodleap-solar-loan-cancellation-hidden-fees-2026`. The built copies of all four said "index, follow" and pointed their canonical at themselves, while the sitemap generator already excluded all four — three mutually contradictory signals for the same URL. The escalator pair is the clearest case: 80 impressions at average position 6.95 with **zero clicks** on the source URL that redirects. Two independent lists decided the same question and nothing forced them to agree; the sitemap generator consulted both, which is why it was right while the HTML was wrong.

**Verified:** `curl` against all four live URLs on 26 Nov 2026 returned 301 with the expected `Location`; `pnpm build` pre-rendered 583 pages; the four slugs now ship `noindex` while their four canonical destinations ship `index`; sitemap still carries 41 blog articles and excludes all four sources; `npx vitest run server/redirectConsistency.test.ts` — 5 tests pass; `pnpm test` — 84 files, 820 tests pass, 3 skipped; `node scripts/trust-governance-audit.mjs` passed.

**Recurrence guard:** `server/redirectConsistency.test.ts` fails the build if any path in `shared/seo-redirects.json` is also emitted with an index directive, if any redirect source is both indexable and self-canonical, or if a redirect points at another redirect source. Two lists deciding the same question must be checked against each other, not maintained by memory.

**Measure after:** 2026-12-05

## 2026-11-26 — The site's biggest page-2 opportunity ranked on 'get out' while its snippet said 'cancel'

**Class:** SEO

**Changed:**
- `client/src/data/blog.ts` — `/blog/how-to-get-out-of-a-solar-contract`: `metaTitle` now leads with "How to Get Out of a Solar Contract: Loan, Lease or PPA" instead of "How to Cancel a Solar Contract: Before or After Install (2026)"; `metaDescription` now names "get out", "loan" and "lease" instead of "cancel" alone.
- `client/src/data/blog.ts` — added a section answering the lease variant, the loan variant and the PPA variant separately in the searcher's own words, routing to the state solar-contract law guides for the statutory windows. It states no outcome and promises nothing.
- `scripts/fix-1126-get-out-vocabulary.py` — idempotent, scoped to the one article slice.

**Why:** Search Console (1 Sep–22 Nov 2026): **1,255 impressions at average position 45.3 with 1 click** — the largest single impression mass below position 20 on the site. Every top query uses "get out" or "get rid" phrasing and **not one contains the word "cancel"**: "how to get out of a solar contract" 31 impr at 42.7, "how to get out of a solar loan" 31 at 26.7, "how to get out of solar lease" 40 at 47.0, "get out of solar lease" 35 at 46.9, "how do i get out of my solar lease" 26 at 58.9. The page slug, its H1 and its `title` field all said "Get Out"; only the `metaTitle` Google displays said "Cancel". Measured on the built page before the fix: 1,248 words containing "lease" 4 times and "loan" 3 times, with no place answering either variant directly; and 49 of its 51 inbound internal links used the raw title as anchor text. The two pages that do target lease phrasing are both `noindex`, so the indexed page has to carry that vocabulary itself.

**Verified:** `pnpm check` clean; `pnpm build` pre-rendered 583 pages; built page now serves a 70-character title leading with "How to Get Out of a Solar Contract", a 134-character description naming loan and lease, and 1,490 served words with the new heading present; `pnpm test` 83 files, 815 tests pass, 3 skipped; `node scripts/trust-governance-audit.mjs` passed.

**Recurrence guard:** Before tuning a snippet, check the page's own top queries for vocabulary the snippet does not contain. A page whose slug, H1 and visible title agree but whose `metaTitle` disagrees is contradicting itself in exactly the field the searcher reads first. Also check whether the pages that already target a variant are indexable before redirecting a title at that variant, or the fix creates cannibalization instead of removing it.

**Measure after:** 2026-12-05

## 2026-11-26 — 74 pages shipped Google a snippet that stopped mid-phrase

**Class:** defect

**Changed:**
- `scripts/prerender.assembled.mjs` — replaced the ellipsis-appending slicers in `fitMetaTitle` and `fitMetaDescription` with `fitSnippet`, which cuts only on a sentence end, a strong clause mark, a coordinating conjunction or a whole word, and drops a trailing function word so nothing dangles.
- `scripts/fix-1126-baked-ellipsis-descriptions.py` — repaired 20 article records whose `metaDescription` already contained a literal `...` baked into the source string while the same record held a complete `excerpt`.
- `client/src/data/blog-articles-batch6.ts` — Colorado `metaTitle` read "How to Cancel & Protect Your", missing the word "self".
- `client/src/data/blog-articles-batch11.ts` — the lease-vs-loan `metaTitle` was cut by the 70-character fitter to "(And Why", leaving an open parenthetical.
- `server/metaSnippet.test.ts` — new, 10 tests locking in both halves of the defect.

**Why:** Measured on `dist/public` on 26 Nov 2026 across all 583 built pages: **37 titles and 56 descriptions ended in a literal ellipsis**, 19 pages had both, so **74 pages — 12.7% of the site — showed a mid-phrase cut-off**. Examples from the built output: "Titan Solar Power Complaints: How to Get Out of Your Contract...", "Solar Escalator Clause Explained — How to Fight Annual Payment...". The page `/blog/solar-escalator-clause-what-it-is-how-to-fight` held 80 impressions at average position 6.95 with **zero clicks** and its title was one of the truncated 37. Two independent causes: the build-time fitter appended `...` after slicing mid-phrase, and 20 records had been truncated by hand and saved that way. The build-time cause is why the defect was invisible in review — the source data looked fine and the damage happened during generation.

**Verified:** Scan of all 583 built pages for a trailing ellipsis: 37 titles and 56 descriptions before, **0 and 0 after**. `pnpm build` pre-rendered 583 pages; `npx vitest run server/metaSnippet.test.ts` — 10 tests pass; `pnpm test` — 83 files, 815 tests pass, 3 skipped; `node scripts/trust-governance-audit.mjs` — passed.

**Recurrence guard:** `server/metaSnippet.test.ts` fails the build if any built page ships a title or description ending in an ellipsis, if either meta fitter reintroduces a slicing pattern, or if any article source record carries a `...` inside `metaTitle` or `metaDescription`. A snippet is a finished sentence, not a place to show that text was cut.

**Measure after:** 2026-12-05

## 2026-11-26 — ADT: four defects, including a shutdown year that contradicted our own article
**Class:** accuracy
**Changed:** `client/src/data/companies.ts` — corrected the shutdown date from **June 2023** to the announced exit of **24 January 2024** with operations substantially ceased by 30 June 2024, in both the summary and the timeline entry; corrected the loss figure from "over $200 million" to the **$89 million** Adjusted EBITDA loss over the first nine months of 2023; corrected `bbRating` from C+ to **Not Rated (out of business)** and `complaintCount` from 700+ to **404 (BBB, last 3 years, read 25 Nov 2026)**; softened the tagline from "Shut Down in 2023 — Your Warranty Is Gone" to "Exited Solar in 2024 — Your Warranty Is Uncertain". `client/src/data/blog-articles-batch6.ts` — added an **"ADT Solar customer service: what still works"** section and an **"ADT Solar lawsuits and complaints: what is actually documented"** section, and replaced the 132-character description with a 152-character one naming reviews, complaints, customer service, the 2024 shutdown, Sunpro and warranty.
**Why:** Search Console (1 Sep–22 Nov 2026): `/blog/adt-solar-complaints` holds **2,972 impressions at average position 11.0 with 19 clicks, a 0.64% CTR** — the third-largest impression mass on the site. Clusters: **873 impressions on reviews** ("adt solar reviews" 856 at pos 12.5), **227 on customer service** ("adt solar customer service" 223 at 10.9), **123 on lawsuits** ("adt solar lawsuit update" 47 at **position 6.6**) and 99 on out-of-business queries. The built page contained **zero** occurrences of "customer service", **zero** phone numbers and **zero** occurrences of "lawsuit". Separately, `companies.ts` said ADT "shut down entirely in June 2023" while the ADT article on the same site says January 2024 — **the site contradicted itself**. ADT's own newsroom release, read 26 Nov 2026 and dated **24 January 2024**, is headlined "ADT exits the residential solar business" and gives the solar segment's loss as an **$89 million Adjusted EBITDA loss** over the first nine months of 2023. The C+ rating and 700+ complaint count were worse than unverified: BBB publishes **no rating** for an out-of-business company, and our own article had already recorded **404 complaints read on 25 November 2026**, so the company page and the article published different numbers for the same fact. The lawsuit section deliberately reports only what public records support and states plainly that several dockets show voluntary dismissal or individual claims rather than a certified class, because implying a pending class action would be an unsupported first-party claim.
**Verified:** ADT newsroom release read 26 Nov 2026; `pnpm check` clean; `server/companyStatus.test.ts` 24 tests pass; `pnpm build` pre-rendered 583 pages; grep of the built ADT page for the new headings and the 152-character description.
**Recurrence guard:** any company record must be read against that company's own article before either ships, because the two are edited independently and can state different dates or figures for the same fact. The standing rule that a page ranking top 3 for a query must be checked for whether it answers the question applies here: **position 6.6 on "adt solar lawsuit update" with zero occurrences of "lawsuit"** is the same defect as position 2 on "sunnova bankruptcy" with zero occurrences of "Chapter 11".
**Measure after:** 2026-12-05.
## 2026-11-26 — Sunrun description named none of the four clusters it loses clicks on
**Class:** SEO
**Changed:** `client/src/data/blog-articles-batch9.ts` — replaced the Sunrun cancellation article's meta description, which named none of appointment, email, "get out" or the exit fee, with a **155-character** description that names all four and keeps a call to action.
**Why:** Search Console (1 Sep–22 Nov 2026) for `/blog/sunrun-solar-contract-cancellation-2026`: **2,007 impressions in the query detail and 9,343 in the page-level row at average position 8.0 with 79 clicks — a 0.85% CTR against a site-wide 1.01%** at the same position band. Clustered by theme, the zero-click mass is **332 impressions on appointment queries** (85 on "how to cancel sunrun appointment" at pos 9.0, 71 on "cancel sunrun appointment" at 9.9, 51 on the online variant at 9.2, 49 on "sunrun cancel appointment"), **122 on email queries** ("sunrun cancellation email" 121 at 8.8, "cancellations@sunrun.com" 78 at 8.8), and **848 on "get out" and "cancel" phrasing** including 235 on "how to get out of sunrun contract" at 10.3. The served description read *"The cancellation window, what Sunrun charges to exit, transfer and buyout options when you sell, and how to put it in writing"* and named none of those terms. The body already answers every cluster — the appointment section and the email answer were both added earlier the same day — so this was not a content gap but a **snippet gap**: the page ranks on body relevance while the description answers nothing the searcher typed. Same class as Blue Raven and the rescission page, and the pattern is now clear enough to state as a rule: **a near-winner page's top five query clusters must be checked against the description, not only the body.** The appointment cluster is also the most commercially useful, because someone trying to stop an installer visit is the most time-pressured visitor the site gets, and most competing pages discuss only cancelling the contract.
**Verified:** `pnpm build` pre-rendered 583 pages; the built Sunrun page's description reads 155 characters and contains "appointment", "email", "get out" and "fee"; `scripts/fix-1126-sunrun-description.py` is idempotent and prints a term-by-term confirmation.
**Recurrence guard:** for every near-winner page, extract the top five query clusters by impressions and confirm each cluster's core noun appears in the meta description. Body relevance can rank a page while the snippet still answers nothing, which caps CTR regardless of position.
**Measure after:** 2026-12-05.
## 2026-11-26 — Blog hub was outranking the guides that answer its queries on 1,248 impressions
**Class:** SEO
**Changed:** `scripts/prerender.assembled.mjs` — added a "Which guide answers which question" routing table to the `/blog` served content, naming eight question clusters and linking each to the guide that answers it with the query words in the anchor text. Every anchor was verified against the built output before shipping; two slugs in the first draft did not resolve to an indexable page and were replaced rather than shipped broken.
**Why:** Search Console (1 Sep–22 Nov 2026) shows `/blog` holding **2,571 impressions across 149 queries and earning 2 clicks**. **119 of those 149 queries are also ranked by a dedicated article**, and those 119 carry **2,356 of the 2,571 impressions**. On **61 of them — 1,248 impressions — the hub outranks the best article**:

| Query | Hub | Answering article |
|---|---|---|
| can you cancel solar panel contract before installation | pos **15.1** (154 impr) | `/blog/how-to-get-out-of-a-solar-contract` pos 36.8 |
| how to cancel solar contract | pos **18.3** (91) | same article pos 55.4 |
| cancel solar contract before installation | pos **16.8** (83) | same article pos 52.8 |
| how to cancel sunrun contract before installation | pos **17.8** (68) | `/blog/sunrun-solar-contract-cancellation-2026` pos 10.4 (133) |

The hub's served content was **879 words of index prose** — how to use the guides, what records to gather, editorial limits — containing no cancellation procedure, no notice window and no company contact. Its CTR at position 11–20 is **0.08% on 1,182 impressions**. A hub cannot answer a procedure question: where it wins, the searcher lands on a directory and must search again. The fix routes rather than duplicates — naming the question clusters and pointing each at the answering guide tells the crawler this page is a directory whose job is to route, and passes descriptive internal links with the query words in the anchor to the articles that should own those queries. What would have falsified the diagnosis: if the hub's impressions sat on queries no article ranked for, the hub would be adding reach rather than absorbing it. **2,356 of 2,571 do overlap**, so it is absorbing.
**Verified:** `python3` comparison of the hub query set against every article query set in `near-winners.json`; every `href` in the routing table checked against `dist/public` for existence and robots; `pnpm build` pre-rendered 583 pages.
**Recurrence guard:** any index or hub page must be checked for query overlap with the pages it links to before its content is expanded. An index page that ranks for procedure questions is a cannibalization defect, not a ranking win.
**Measure after:** 2026-12-05.
## 2026-11-26 — GoodLeap: answers the payment and payoff questions it already ranked for
**Class:** content
**Changed:** `client/src/data/blog-articles-batch9.ts` — added a "How to make a payment or get a payoff quote" section naming **1-800-345-9372** and customerservice@goodleapsupport.com inline, plus the separate application line **1-844-562-6725** and what a payoff quote is actually good for. Rewrote the meta description to **152 characters** so it names the support number and the payoff quote. Added a payment/payoff FAQ at the front of the array, since `BlogPost.tsx` renders only the first five positionally.
**Why:** Search Console (1 Sep–22 Nov 2026) shows this page holding **10,365 impressions at average position 7.5 with 92 clicks — a 0.89% CTR**. That is the largest impression mass on the site and its largest CTR gap. Site-wide CTR at position 7–11 is **1.01%**, so the page converts *below the site's own average* while sitting at the best position of any page above 1,000 impressions. **128 impressions sit on literal phone-number queries at zero clicks**: "800-345-9372" 72 impressions at position 9.6, "8003459372" 34 at 9.4, "1-800-345-9372" 22 at 9.5. Another **57** sit on "goodleap payoff request" at 15.4 and **37** on "goodleap solar payments" at 26.5, also zero clicks. A grep of the built page on 26 Nov 2026 returned **zero** occurrences of "payment portal", "make a payment" or "payoff request", and exactly **one** occurrence of the phone number, inside a styled stat-block. 153 of the page's 157 queries earn zero clicks, carrying 1,082 impressions — **71% of its total**. This is the **fourth instance** of a class already named in this log, after Freedom Forever, Tesla and Sunnova: a page ranking for a question it never answers. The page was not losing on relevance — position 7.5 on 10,365 impressions is the strongest combination on the site — so what was missing was the answer itself. Phone-number and payoff-request queries are the most transactional kind a distressed borrower types. The description was rewritten rather than only the body because the snippet is the only thing a searcher sees before deciding. What would have falsified the diagnosis: if site-wide CTR at the same position band were below 0.89%, the page would be performing normally and the gap would be a site-wide snippet problem rather than a page defect. It is 1.01%, so the page sits below its own peer group.
**Verified:** Built page before the fix: 1 occurrence of `345-9372`, 0 of `pay-goodleap`, 0 of "customer service", 0 of "make a payment" (`grep` on `dist/public/blog/goodleap-solar-loan-cancellation-hidden-fees-2026/index.html`, 26 Nov 2026). GoodLeap contact page read 26 Nov 2026 for **1-800-345-9372** account support, **1-844-562-6725** application support, customerservice@goodleapsupport.com, consumercomplaints@goodleap.com, Maria Mellott VP and Deputy Chief Compliance Officer at 916-475-1255, NMLS #30336, formerly Loanpal. After the fix the block contains 4 occurrences of `1-800-345-9372`, exactly 1 stat-block, and 0 forward references to a number the reader has not yet seen.
**Recurrence guard:** before planning any change to a near-winner page, grep the built HTML for the core noun of each of its top five query clusters, not just the title. A phone-number query needs the number in the description; a payoff query needs the phrase "payoff" in a heading. Zero occurrences of a term the page ranks for is a defect, not an accident.
**Measure after:** 2026-12-05.
## YYYY-MM-DD — Short title
**Class:** content | SEO | defect | infrastructure | accuracy
**Changed:** files and what specifically changed
**Why:** the evidence. Cite exact query, impression count, position, source URL, or test.
**Verified:** the command run and its result
**Recurrence guard:** the test, script or rule that now prevents this class of defect
```

## 2026-11-26 — Rescission page title spent its last characters on a brand the query does not contain
**Class:** SEO
**Changed:** `client/src/data/blog-extra.ts` — rewrote the meta title from "Solar Contract Rescission Rights: 3-Day Rule Checklist" to "Solar Contract Rescission Rights: 3-Day Rule & TILA", and shortened the meta description from 165 to 141 characters.
**Why:** The served title measured **exactly 70 characters** on 26 Nov 2026 — "Solar Contract Rescission Rights: 3-Day Rule Checklist | Solar Freedom" — which is the hard limit enforced by `fitMetaTitle()` in `scripts/prerender.assembled.mjs`. Google truncates near 60, so the visible portion was being cut and the tail was a brand the query does not contain. The same page earns **287 impressions across 53 queries and zero clicks**, including 25 impressions at position 12.7 for "tila rescission solar loan". The word TILA appeared nowhere in the title; "Checklist" occupied the slot instead. Replacing it keeps the total at 67 characters, so the whole promise survives truncation and the title now covers all three top queries: rescission/rescind by morphological match, the 3-day rule, and TILA. The description was independently over the roughly 160-character display budget and was being cut mid-sentence.
**Verified:** `python3 scripts/inspect-rescission-meta.py` reports metaTitle at 51 chars (67 with brand) and metaDescription at 141 chars; `pnpm build` confirms the served title in `dist/public/blog/solar-contract-rescission-rights/index.html`.
**Recurrence guard:** a title at the 70-character limit is a defect even though it passes `fitMetaTitle`, because Google truncates near 60. Any near-winner page whose title is at or near the limit must be checked for words that consume space without appearing in the query set.
**Measure after:** 2026-12-05.

## 2026-11-26 — Sunlight Financial page answered 'is it legit' only in the negative
**Class:** SEO
**Changed:** `client/src/data/blog-articles-batch8.ts` — added a direct yes/no callout plus a supporting paragraph as the first two elements of the Sunlight Financial article.
**Why:** Search Console (1 Sep–22 Nov 2026) shows the page earning 47 impressions at average position 12.3 for "is sunlight financial legit", 76 impressions at 16.4 for "sunlight financial reviews", and 69 impressions at 12.1 for "sunlight financial complaints" — **192 impressions across those three queries and zero clicks**. Before this change the article opened with "For many homeowners, the promise of clean energy and lower utility bills has turned into a financial nightmare", so neither the page nor any extractable snippet contained a direct answer. "Is X legit" is a yes/no query and is answered by a short declarative sentence. The page already knew the answer — Sunlight Financial filed a prepackaged Chapter 11 on 30 October 2023 and emerged on 6 December 2023 under new ownership, and it still services loans — but the fact was buried mid-article. The wording separates "is it a scam" (no) from "should you trust it blindly" (also no), matching the corrected company status recorded the same day.
**Verified:** `pnpm check` clean; the inserted callout is the first element of the content array, confirmed by reading the built page for the "Short answer" string.
**Recurrence guard:** for any page whose top query is a yes/no or "is X legit" question, the first 100 words must contain a direct answer. A page can rank for a question it never answers, which is how 192 impressions produced zero clicks.
**Measure after:** 2026-12-05.

## 2026-11-26 — ADT page was an orphan holding 1,828 impressions; two pages now link to it
**Class:** SEO
**Changed:** `client/src/data/blog-articles-batch6.ts` — added a contextual in-body link to `/blog/adt-solar-complaints` after the Sunrun California complaints section. `client/src/data/blog-articles-batch10.ts` — added the same link after the Vivint/Sunrun merger section. `scripts/fix-adt-link-placement.mjs` and `scripts/fix-adt-link-placement-vivint.mjs` repositioned the first attempt, which had landed the sentence before its own antecedent.
**Why:** Search Console (1 Sep–22 Nov 2026) shows `/blog/adt-solar-complaints` holding **1,828 impressions across 34 queries and only 4 clicks** — "adt solar reviews" alone is 856 impressions at position 12.5 with zero clicks. A repo-wide grep for the slug on 26 Nov 2026 returned exactly one hit: its own definition. No other page linked to it. A page at position 10-12 with a 0.2% CTR is not losing on relevance, it is losing on authority, and an internal orphan receives no link equity at all. `relatedSlugs` could not fix this: `BlogPost.tsx` calls `getRelatedPosts(slug, 3)`, so any slug listed fourth or later is never rendered — the link had to live in body copy. Anchors sit where the reader has just learned their counterparty changed hands or vanished, which is when a comparison to another company's exit is genuinely useful.
**Verified:** `grep -c '/blog/adt-solar-complaints'` returned 1 in each of the two source files, with the surrounding paragraphs read back to confirm the antecedent precedes the reference.
**Recurrence guard:** any page in the near-winners report with meaningful impressions must be checked for inbound internal links, not just title and content match. An orphan page cannot rank on authority however well its copy matches the query.
**Measure after:** 2026-12-05.

## 2026-11-26 — Sunrun page had 207 impressions asking to cancel an appointment and never said the word
**Class:** content
**Changed:** `client/src/data/blog-articles-batch9.ts` — added a "How do you cancel or reschedule a Sunrun appointment?" section to the Sunrun cancellation article, added the matching FAQ at the front of the array, and retired the home-sale FAQ whose own dedicated page covers that topic.
**Why:** Search Console (1 Sep–22 Nov 2026) shows `/blog/sunrun-solar-contract-cancellation-2026` holding **2,007 impressions across 138 queries at average position 10.4 with 11 clicks**. A distinct cluster inside it is people trying to stop a visit rather than end a contract: "how to cancel sunrun appointment" 85 impressions at 9.0, "cancel sunrun appointment" 71 at 9.9, "how to cancel sunrun appointment online" 51 at 9.2 — about **207 impressions**. A grep of the built page on 26 Nov 2026 returned **zero** occurrences of the word "appointment" anywhere in it. A page ranking position 9 for a term it does not contain is matched on surrounding context, which caps how high it can climb and guarantees the snippet will not match. This also matters commercially: someone with an installer visit scheduled tomorrow is the most time-pressured visitor the site gets, and the page had nothing for them. The new section deliberately does not invent a phone menu or a web form path — it states the one verifiable and useful point, that stopping a visit and cancelling a contract are different actions and cancelling a visit does not cancel the agreement, then routes the reader to the documented notice requirement the article already covers. The FAQ swap follows the same rule as the Tesla page: `BlogPost.tsx` renders only the first five FAQs, so the question with real measured demand took the slot of one whose topic has its own page.
**Verified:** `pnpm check` clean; grep of the built Sunrun page confirms the new heading and the appointment FAQ; `pnpm test`.
**Recurrence guard:** any near-winner page must be grepped for its top query cluster's core noun before the change is planned. Zero occurrences of a word the page ranks for is a defect, not an accident.
**Measure after:** 2026-12-05.

## 2026-11-26 — Sunnova page ranked position 2 for a bankruptcy question it never answered
**Class:** content
**Changed:** `client/src/data/blog-articles-batch9.ts` — added a "Do you still have to pay Sunnova after the bankruptcy?" section covering the Chapter 11, the sale of the operating business, the liquidating plan, SunStrong servicing and the route for unfinished installations; added the payment question as the first FAQ.
**Why:** Search Console (1 Sep–22 Nov 2026) shows `/blog/how-to-cancel-sunnova-solar-contract-2026` ranking **position 2.0** for "sunnova bankruptcy" (3 impressions) and **position 2.0** for "sunnova bankruptcy do i have to pay" (2 impressions), plus position 3.0 for "sunstrong management" (2 impressions) — all at zero clicks. A grep of the built page on 26 Nov 2026 returned **zero** occurrences of "Chapter 11" and **zero** of "SunStrong", with one incidental mention of "bankrupt". This is the same defect found on the Freedom Forever article, where the site ranked for a bankruptcy question while its own copy described the bankruptcy as hypothetical. Ranking position 2 for a question the page never answers is the strongest signal that the query is matched on surrounding context alone. It is also the most commercially important unanswered question on the page: "do I still have to pay" is what a Sunnova customer actually needs, and the honest answer protects them from the expensive mistake of stopping payments because of a headline. Every fact was verified on 26 Nov 2026 and recorded in `docs/company-status-verified-2026-11-26.md` — Chapter 11 filed 8 June 2025, sale closed September 2025, liquidating plan effective 14 November 2025, SunStrong Management servicing most in-service systems, Sunnova's own site stating it has ceased independent operations, and payment terms unchanged with customers told to continue paying. The section answers the payment question in its first sentence because that is the query, does not promise an outcome, and repeats the standing warning not to stop payments.
**Verified:** `pnpm check` clean; grep of the built Sunnova page confirms the new heading, the Chapter 11 and SunStrong mentions, and the FAQ in the FAQPage schema.
**Recurrence guard:** any page ranking in the top 3 for a query must be checked for whether the page actually answers it, not merely whether it mentions the topic. A top-3 ranking on an unanswered question is a content defect that no amount of title work can fix.
**Measure after:** 2026-12-05.

## 2026-11-26 — Blue Raven page ranked position 6 for 1,994 impressions and earned 19 clicks
**Class:** SEO
**Changed:** `client/src/data/blog-articles-batch8.ts` — rewrote the Blue Raven meta description to name reviews, complaints, customer service and the support number, all of which the body already documented.
**Why:** Search Console (1 Sep–22 Nov 2026) shows `/blog/blue-raven-solar-complaints` as the best-positioned high-volume page on the site: **1,994 impressions, average position 6.4, but only 19 clicks** — a 0.95% CTR where position 6 normally earns several times that. The queries are overwhelmingly review-and-contact intent: "blue raven solar reviews" 459 impressions at 15.6, "blue raven solar customer service" 238 at 6.6, "blue raven solar phone number" 115 at 8.5, "blue raven solar customer service phone number" 96 at 7.0, "blue raven solar review" 88 at 13.1. The old 133-character description said none of those words, so roughly **1,080 impressions** were searching for terms the snippet never displayed. The body already answered every one of them, so this was a snippet gap rather than a content gap. The body's BBB figures were re-verified on 26 Nov 2026 against the BBB profile's own structured data — **A+** rating, **555** complaints in three years, **877** customer reviews, accredited since 23 October 2015, phone (800) 377-4480. The review count was deliberately left out of the description because it changes, and a stale figure in a snippet is worse than none.
**Verified:** `node scripts/fix-blue-raven-description.mjs` reports the new description at 151 characters; `pnpm check` clean; `pnpm build` and grep of the served meta description.
**Recurrence guard:** for every near-winner page, the top five queries by impressions must be checked against the meta description text, not only against the page body. A page can rank on body relevance while its snippet answers nothing the searcher typed.
**Measure after:** 2026-12-05.

## 2026-11-26 — Tesla article gained the reviews and customer-service answers it ranked for
**Class:** content
**Changed:** `client/src/data/blog-articles-batch10.ts` — added a "What SolarCity and Tesla Solar Reviews Actually Show" section with a four-cell stat block, and a "How to Reach Tesla Solar Customer Service" section with the published phone path and the in-app route. Also retired two zero-demand FAQs and moved the reviews and contact FAQs to the front of the array.
**Why:** Search Console (1 Sep–22 Nov 2026) shows this page earning 8 impressions at position 17.0 for "solarcity reviews" and 5 impressions at position 19.6 for "solarcity customer service". Reading the full article on 26 Nov 2026 found no reviews section and no support contact anywhere in it — it was all process: agreement types, transfer paths, UCC-1 filings. Both queries are question-shaped, so both want a direct answer under a heading rather than an implication spread across a process guide. Facts were verified the same day from primary sources: Tesla's own Customer Support page states solar and Powerwall support is (877) 798-3752, option 4 then option 2; the BBB profile for Tesla Energy carries an **F** rating with **21** complaints in the three-year window, **all 21** recorded as failure to respond, and no accreditation. No star rating is claimed because BBB publishes none on that profile.
**Verified:** `pnpm check` clean; `pnpm test`; `python3 scripts/show-url-queries.py solarcity` confirms the query set; `pnpm build` then grep of the built Tesla page for both new headings.
**Recurrence guard:** before adding an FAQ to any article, count the existing entries first. `client/src/pages/BlogPost.tsx` slices to `MAX_FAQ_ITEMS = 5` positionally, so a new FAQ appended to a full array ships invisible and marks up nothing — the exact "I added an FAQ and nothing changed" failure. Measured demand decides which FAQ is retired.
**Measure after:** 2026-12-05.

## 2026-11-26 — Rescission page ranked for TILA but never used the word
**Class:** SEO
**Changed:** `client/src/data/blog-extra.ts` — added the TILA acronym to the loan-rescission section and a fifth FAQ answering whether TILA rescission applies to a solar loan.

**Why:** Search Console (1 Sep–22 Nov 2026) shows the page earning 25 impressions at average position 12.7 for "tila rescission solar loan", plus 34 impressions at 11.9 for "three day right to cancel solar contract". A grep of the built page on 26 Nov 2026 returned **zero** occurrences of "TILA" — the article said "Truth in Lending Act" in full but never the acronym readers actually type. A page ranking 12.7 for a term it does not contain is matched on surrounding context, which caps how high it can climb. The added FAQ states the limits of the right rather than promising an outcome, since whether TILA rescission applies depends on the security documents and disclosures actually delivered.

**Verified:** `pnpm build` pre-rendered 583 pages; `grep -c TILA` on the built page returned 3, and the FAQ appears in the FAQPage schema.

**Recurrence guard:** same rule as the Tesla title — for each page in the near-winners report, the top query by impressions is checked against the page text, not just the title. A query the page ranks for but never names is treated as a defect.

**Measure after:** 2026-12-05.

## 2026-11-03 — Two statute citations in customer copy were simply wrong
**Class:** accuracy
**Changed:**
- `client/src/data/` — removed the AB 458 protection claim and the NRS 704.7801 disclosure claim from customer-facing copy.
- `docs/nevada-verified-facts-2026-11-03.md` — recorded both corrections with source URLs.

**Why:** read on 3 Nov 2026. AB 458 (2025, Ch. 254) is the solar-powered affordable housing net-metering bill, not a solar contract protection. NRS 704.7801 opens "As used in NRS 704.7801 to 704.7828…" — it is a definitions section, not a disclosure requirement. A third claim, "SB 440 requires the disclosures", was also wrong: SB 379 is the solar lending and leasing rewrite, SB 440 is the HOA and utility-timeline bill. Each wrong citation pointed at the *correct chapter*, so a reviewer checking the topic rather than the section number would pass them.

**Verified:** corrections recorded in `docs/nevada-verified-facts-2026-11-03.md` with a source URL and read date for each; now asserted by `server/statuteCitations.test.ts`.

**Recurrence guard:** standing rule written at the time — never cite a section number that has not been read from the official source on the day it is written. The rule was **not yet enforced by a test**, which is why the same class recurred on 26 Nov 2026 and produced `server/statuteCitations.test.ts`. A rule without a test is a note, not a guard.

## 2026-11-26 — Solar-companies hub ranked 18.1 with zero clicks and a title matching none of its queries
**Class:** SEO
**Changed:**
- `scripts/prerender.assembled.mjs` — retitled `/solar-companies` from "Solar Company Complaints & Cancellation Guide" to **"Worst Solar Companies & Complaints List (2026)"**; description rewritten to 156 characters.
- `scripts/prerender.assembled.mjs` — replaced the opening shell section, which began by telling the reader that company research lives on the blogs instead of hub URLs, with a sourced list of nine company failures and status changes plus a five-step guide to checking any company independently.

**Why:** Search Console (1 Sep–22 Nov 2026) shows the page earning 82 impressions across 20 queries at average position 18.1 with **zero clicks**. The dominant query is "worst solar companies" at 45 impressions and position 25.4, then "cancel my solar reviews" at 9 and "solar company complaints" at 4. The published title contained none of those phrases, and the served body opened by disclaiming its own usefulness — which gives a reader arriving from "worst solar companies" no reason to stay. The fix is not to invent a ranking of worst companies, which would be an unverifiable opinion, but to answer the checkable version: which companies have ceased operations or changed hands, and on what date. Every entry is a public record with a dated event, from the same sources verified for the company status audit on the same day.

**Verified:** `pnpm build` pre-rendered 583 pages; the built title reads "Worst Solar Companies & Complaints List (2026)", the description is 156 characters, and the shell contains all nine company entries plus the checking guide.

**Recurrence guard:** standing rule for hub pages — a hub that ranks for a query must answer that query in its title and in its first paragraph. The specific check is to pull the top three queries by impressions for the page and confirm each phrase appears in the built HTML, done as part of the near-winners review rather than assumed from the page's topic.

**Measure after:** 2026-12-05.

---
## 2026-11-26 — Five company statuses were factually wrong, two contradicting our own articles
**Class:** accuracy
**Changed:**
- `client/src/data/companies.ts` — corrected five of 19 records:
  | Company | Was | Now | Verified fact |
  |---|---|---|---|
  | Titan Solar | Active | **Bankrupt** | Ceased operations 13 June 2024; Chapter 7 |
  | Freedom Forever | Active | **Bankrupt** | Chapter 11 15 Apr 2026 → Chapter 7 on 7 Aug 2026 |
  | Sunnova | Active | **Bankrupt** | Chapter 11 8 Jun 2025; ceased independent operations |
  | Mosaic | Active | **Bankrupt** | Chapter 11 6 Jun 2025; plan effective 22 Sep 2025 |
  | Sunlight Financial | Active | **Acquired** | Emerged from Dec 2023 prepackaged Chapter 11; still services loans |
- `client/src/data/companies.ts` — added `statusNote` and `statusSource` to the `CompanyData` interface so a status cannot ship without its evidence.
- `client/src/pages/CompanyPage.tsx` — renders the note and a source link under the quick-facts panel.
- `scripts/prerender.assembled.mjs` — parser now extracts both fields and the company shell emits a "Current status of …" section with the source URL, so crawlers see it too.
- `server/companyStatus.test.ts` — new file, 24 tests.

**Why:** Freedom Forever was the worst of the five: `companies.ts` said "Active" while our own article at `/blog/freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026` described its bankruptcy. A reader comparing the two pages sees the site contradict itself. Four errors made a dead company look alive, which understates the reader's problem; one made a live servicer look dead, which overstates it. Sources read 26 Nov 2026: ElevenFlo case analysis of No. 26-10522 (D. Del., citing Dkt. 533) for Freedom Forever; pv-tech for Titan; sunnova.com for Sunnova; cases.ra.kroll.com/MOSAIC for Mosaic.

**Verified:** `pnpm vitest run server/companyStatus.test.ts` — 24 tests passed. `pnpm build` pre-rendered 583 pages; all 19 company pages emit the status section, e.g. Titan shows "Status: Bankrupt — Ceased operations 13 June 2024…" with its source link.

**Recurrence guard:** `server/companyStatus.test.ts` asserts the five corrected statuses, requires a substantive `statusNote` plus an http(s) `statusSource` on each, rejects unknown status values, and fails if any company marked Active carries a note describing a shutdown — the exact contradiction that triggered the audit. This is the fourth defect class where the site asserted something sources did not support, so it gets a guard rather than another one-off correction.

---
## 2026-11-26 — Homepage ranked 10.7 for 'solar contracts voidable' and never used the word
**Class:** SEO
**Changed:** `shared/home-faq.json` — added an eighth FAQ, "Can a solar contract be voidable?", written from verified Nevada statutory text (NRS 624.875 and NRS 598.9822).

**Why:** Search Console (1 Sep–22 Nov 2026) shows the homepage earning 9 impressions at average position 10.7 for "solar contracts voidable". A grep of the built homepage HTML returned **zero** occurrences of "voidable". The word exists in `Home.tsx` but that component tree is replaced at pre-render time by `buildSemanticShellContent`, so it never reaches the served HTML. A page ranking 10.7 for a term it does not contain is matched on surrounding context, which caps how high it can climb.

**Verified:** `pnpm build` pre-rendered 583 pages; `grep -c voidable dist/public/index.html` returns 2, including the NRS citations.

**Recurrence guard:** standing rule — a query earning impressions at position 20 or better must appear in the built page. Check with grep against `dist/public`, never against the React source, because the shell replaces the component tree.

**Measure after:** 2026-12-05.

---
## 2026-11-26 — Two Sunrun cancellation pages were split across the same queries
**Class:** SEO
**Changed:** `client/src/data/blog-articles-batch9.ts` — added an explicit stage boundary to both pages and cross-links in both directions. The full-lifecycle page now summarises the pre-installation path and links out; the pre-installation page names its window and links to the full-lifecycle page.

**Why:** the two pages split the same intent. "how to cancel sunrun contract" went 188 impressions to the before-installation page and 131 to the 2026 page; "how to cancel sunrun contract before installation" went 142 and 133 respectively. The 2026 page holds 9,343 total impressions against 1,936 for the other, so both have real weight and neither can simply be retired. Neither can win a query it only half-owns.

**Verified:** `pnpm build` pre-rendered 583 pages with both scope paragraphs present; link targets resolve to real slugs.

**Recurrence guard:** before adding or rewriting a page on a topic the site already covers, check the per-URL query breakdown. Two URLs on the same domain showing impressions for the same query means the site is competing with itself.

**Measure after:** 2026-12-05.

---
## 2026-11-26 — Freedom Forever article speculated about a bankruptcy that had already happened
**Class:** content
**Changed:** `client/src/data/blog-articles-batch9.ts` — rewrote `freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026` from conditional to past tense with the verified record: the 15 April 2026 petition, the 7 August 2026 conversion to Chapter 7, the trustee, the 16 October 2026 claim deadline and the 3 February 2027 government deadline. Added the finance-partner list that can step in to finish open installations, the SolarEdge ($111.8M) and Tesla ($22.09M) secured debt figures, seven FAQs replacing six conditional ones, a stat block and a new image.

**Why:** the page earns 97 impressions across 28 queries and every high-volume one is bankruptcy-intent — "freedom bankruptcy" 22 at position 15.1, "freedom forever bankruptcy" 21 at 17.8, "is freedom forever going out of business" 4 at 20.5 — yet it earned 1 click. The published article said "If Freedom Forever files for bankruptcy" throughout, seven months after it filed, and never mentioned Chapter 7, the trustee or the claim deadline. A reader who already knows the company failed leaves immediately. Facts read 26 Nov 2026 from the ElevenFlo case analysis of No. 26-10522, which cites docket numbers, rather than from secondary commentary.

**Verified:** `pnpm build` pre-rendered 583 pages; the built page contains "Chapter 7" 16 times, "7 August 2026" 9 times, and all seven new FAQs.

**Recurrence guard:** any article whose subject is an event must be checked for tense before it is left alone. Detector: grep for "if <company> files", "if the company enters", "might attempt", "faces significant financial headwinds" across the article data files. Recorded here rather than only in a test because the failure was editorial judgement, not a code path.

**Measure after:** 2026-12-05.

---

## 2026-11-26 — Four wrong state statute citations in the Sunrun state-rights list

**Class:** accuracy

**Changed:**
- `client/src/data/blog-articles-batch9.ts` — the "State-Specific Sunrun Cancellation
  Rights" list. Four of five statute citations were wrong:
  | Was cited | Correct | What the wrong cite actually is |
  |---|---|---|
  | Cal. Civ. Code § 1689.5 | **§ 1689.6** | 1689.5 is the legislative intent section; the right to cancel lives in 1689.6 |
  | Fla. Stat. § 501.021 | **§ 501.025** | 501.021 is definitions ("home solicitation sale" means…); 501.025 is the buyer's right to cancel |
  | A.R.S. § 44-5001 | **§ 44-5002** | 44-5001 is definitions; 44-5002 is the cancellation period |
  | NRS 598.2821 | **NRS 598.98216** | 598.2821 does not govern solar agreements; 598.98216 does |
- Texas (Tex. Bus. & Com. Code ch. 601) was already correct and is unchanged.
- Added the California senior extension, which the copy was missing entirely.

**Why:** Each citation was read directly from the official statute text on 26 Nov 2026:
- Cal. Civ. Code 1689.6(a)(1) — "until midnight of the third business day, **or until
  midnight of the fifth business day if the buyer is a senior citizen**". Amended by
  Stats. 2025, Ch. 348 (AB 1327), effective 1 Jan 2026.
  https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1689.6
- Fla. Stat. 501.025 — "Home solicitation sale; buyer's right to cancel."
  https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0501/Sections/0501.025.html
- A.R.S. 44-5001 — title reads "Definitions."
  https://www.azleg.gov/ars/44/05001.htm
- A.R.S. 44-5002 — "Cancellation period; method of cancellation; intent; waiver void."
  https://www.azleg.gov/ars/44/05002.htm
- NRS 598.98216 — "Rescission or cancellation of agreement" for solar agreements, per
  our own verified-facts file `docs/nevada-verified-facts-2026-11-03.md`, which had
  already recorded the correct citation.

This is the **third** instance of the same class of defect. The first two were AB 458
and NRS 704.7801, corrected on 3 Nov 2026 and recorded in
`docs/nevada-verified-facts-2026-11-03.md`. In all three cases a plausible-looking
section number was cited without opening the statute.

**Verified:** `pnpm check` clean; `pnpm test` 78 files / 746 passed / 3 skipped;
`node scripts/trust-governance-audit.mjs` passed; `pnpm build` pre-rendered 583 pages;
corrected citations confirmed present in `dist/public/`.

**Recurrence guard:** A test asserts that the five corrected citations appear and that
the four wrong ones do not. The governing rule, now written down: **never cite a
section number that has not been read from the official source on the day it is
written.** A citation is a factual claim about a document, and it gets the same
treatment as a statistic.

---

## 2026-11-26 — Company meta descriptions still said 'ADT Solar solar contract'

**Class:** defect

**Changed:** `scripts/prerender.assembled.mjs` — the company-page generator. Title and
description now both derive from a single `companyLabel` value.

**Why:** The title generator was fixed earlier to stop producing "Cancel ADT Solar
**Solar** Contract", but the description template still appended the word "solar"
independently, so every one of the six affected company pages served "Review ADT Solar
**solar** contract terms" in the meta description. Found by a test that scanned the
built output for doubled wording.

**Verified:** `grep -ril "solar solar" dist/public --include="index.html" | wc -l`
returned **0**, down from 6. Titles and descriptions confirmed correct in
`dist/public/cancel-adt-solar-solar-contract/index.html`.

**Recurrence guard:** `server/prerenderImages.test.ts` scans all 583 built pages for
doubled wording and fails on any match. Deriving title and description from one shared
variable removes the class of bug where one is fixed and the other is not.

---

## 2026-11-26 — Escalator-clause article had a Sunrun cancellation description

**Class:** content

**Changed:** `client/src/data/blog-articles-batch10.ts` — the solar escalator clause
article's `metaDescription`.

**Why:** The description read "Signed a Sunrun contract? Cancel before installation to
avoid penalties!…" — copy-pasted from a Sunrun cancellation article. It described a
completely different topic, so the search snippet never matched the escalator queries
the page ranks for. Found by an audit that cross-checked every description against its
URL.

**Verified:** New description confirmed in `dist/public/blog/solar-escalator-clause-what-it-is-how-to-fight/index.html`.

**Recurrence guard:** The audit script checks all 583 descriptions for a brand name
that does not appear in the URL slug, which is the signature of this error.

---

## 2026-11-26 — Tesla page title ignored the query it already ranks for

**Class:** SEO

**Changed:** `client/src/data/blog-articles-batch10.ts` — `metaTitle` and
`metaDescription` for `/blog/tesla-solar-solarcity-complaints-cancel-2026`.

**Why:** The page ranks **position 10.5** for "tesla ucc termination" (14 impressions)
and **11.5** for "tesla ucc termination request", but the title read "Tesla Solar /
SolarCity Contract, Billing and Transfer Checklist" and never mentioned UCC. The body
already contained the answer, including Tesla's own statement that a UCC-1 fixture
filing is a notice of interest and not itself a lien on the home. Title now reads
"Tesla Solar / SolarCity: UCC-1, PPA, Billing & Transfer" (56 chars).

**Verified:** Confirmed in the built output and queued for re-indexing.

**Recurrence guard:** Title work is now driven by the near-winners report — for each
page, the top query by impressions is checked against the title before anything else
is changed.

---

## 2026-11-26 — Database was overriding every SEO title on the site

**Class:** SEO

**Changed:** Ran `scripts/reconcile-blog-db.mjs --apply`. Cleared the `metaTitle` /
`metaDescription` columns for the 11 blog posts that also exist in code, so the
repository value wins. Left the 14 database-only posts untouched.

**Why:** `server/seo-meta.ts` → `applyDbOverlayToPrerendered()` lets a `blogPosts` row
override the title defined in the repo at request time. **All 25 rows differed from the
code**, so every title improvement made in the repository was silently discarded before
it reached a visitor. This is why months of title work produced no visible change.

**Verified:** Live titles now match the repository. Re-running the script reports no
pending changes.

**Recurrence guard:** The script is idempotent and defaults to dry-run. The 14
database-only posts stay `noindex` by design under the documented rule in
`shared/index-eligibility.json` and must not be bulk-promoted.

---

## 2026-11-26 — Every page on the site shipped zero images

**Class:** defect

**Changed:** `scripts/prerender.assembled.mjs` (parser now captures `src`/`alt`/`caption`;
image blocks render as `<figure><img>`; article hero and city hero carried into the
shell; homepage given a hero) and `server/priorityCityDelivery.ts` (the runtime city
rebuild now preserves the hero figure instead of discarding it).

**Why:** The pre-render parser read only `content`, `items` and `stats`, so `image`
blocks were silently discarded. All 583 pages emitted **zero `<img>` tags** — the "wall
of text" the owner had repeatedly reported. A second half of the same bug: a runtime
transform in `priorityCityDelivery.ts` emptied the guide container and rebuilt it,
throwing away the hero that pre-rendering had just added.

**Verified:** `<img>` tags now present on homepage, blog posts and city pages, checked
in the built output and live.

**Recurrence guard:** `server/prerenderImages.test.ts` asserts every emitted `<img>`
has `alt` text and a real source, and that the city hero survives the runtime rebuild.
