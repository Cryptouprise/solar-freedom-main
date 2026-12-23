# Dec 23 briefing build notes (working state)

## Verified facts + sources (for city local questions, 23 Dec 2026)
- **Las Vegas**: NV Energy is the utility; Nevada net metering/tier structure governs export credits; NV Attorney General Bureau of Consumer Protection handles solar complaints (already a page source). NV PUC: puc.nv.gov.
- **Cincinnati**: Duke Energy Ohio is the utility; interconnection/net metering via Duke (duke-energy.com "Generate Your Own"); Public Utilities Commission of Ohio (PUCO) takes consumer complaints (puco.ohio.gov).
- **Dallas**: Oncor is the transmission/distribution utility (does not sell retail power); no utility net metering — export value depends on the retail electric provider (REP); PUCT takes electric complaints (puc.texas.gov, 1-888-782-8477).
- **Hartford**: Eversource or United Illuminating (UI) are the utilities; Connecticut replaced classic net metering with the Residential Renewable Energy Solutions program (from Jan 1 2022, PURA); CT Department of Consumer Protection (DCP) + PURA relevant.
- **Denver**: Xcel Energy is the largest utility; Solar*Rewards is production-based; interconnection agreement transfers matter when selling; Colorado AG consumer complaints. Also: solar contractor licensing in Denver (city-level permit/inspection records).

## Implementation notes
- City local detail goes in `shared/priority-city-content.json` as `localQuestions` (array of {q, a, sources:[{label,url}]}) — rendered into raw HTML via `<details open>` in #city-faq (shared/priority-city-render.mjs) and merged into FAQPage JSON-LD by prerender.
- Denver already has localQuestions with heading "Denver: the federal cooling-off rule, permits and Xcel's PTO" — add the new utility/servicer-transfer question, don't duplicate.
- Contact block in prerender added (CONTACT_BLOCK function) — bakes tel:+19049214971, mailto:info@breakyoursolarcontract.com, booking URL https://link.myinfinite.ai/widget/booking/Glvb9OZtDFHDMiwvHpli into every raw page.
- /contact page added: App.tsx route, pages/Contact.tsx, prerender staticPages, sitemap generator.
- Quiz intake: heardAbout state + select field + payload field (DoIQualifyQuiz.tsx); router zod `heardAbout: z.string().max(200).optional()` (server/routers.ts leads.submit); schema column added (drizzle/schema.ts); **production TiDB ALTER applied & verified** (leads.heardAbout varchar(200) NULL); migration file at drizzle/migrations/0033_heard_about.sql.
- llms generator: company-guides line now explains redirect reality with real article URLs; Contact section now has phone/email/booking; Main Content includes /contact link. Generated output verified.
- CPUC V4 (verified on cpuc.ca.gov Solar Consumer Protection Guide Overview & FAQ, 23 Dec 2026): "Interconnection applications containing solar installation contracts signed on **December 15, 2026, or after**, must include Version 4 of the Guide." Added to: /solar-contract-laws/california (callout + FAQ), rescission-rights (FAQ), calculator shell (editor's note).
- Answer blocks added: how-to-get-out (blog.ts line ~164), lease guide (batch14 line ~276), cost article (blog-extra ~line 191).
- tsc clean after content edits. NOT yet done: build, vitest, commit, push, live verify, agent test run, change-log entries.

## Remaining Dec 23 items
1. Item 1 agent test: run 7-step test from 3 entry points after publish; GA4 AI-referral note (needs GA4 property — flag).
2. Item 3 hidden-content: city FAQ already uses <details open>; calculator/compare/free-cancellation-letter raw HTML has real h2 content — audit passed partially; llms.txt count fixed.
3. Item 5: Dec 26 readout protocol already recorded; pilot continues.
4. Item 7: PR angles — report only, needs Chase sign-off (no bought mentions).
5. Item 8: AI visibility kit — document 20-prompt portfolio plan; note Sunrun best week (9cl/523imp/7.6).
6. Change-log entries for the 4 Dec merges STILL await Chase confirmation.
