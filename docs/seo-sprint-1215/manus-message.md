# Message for the Manus JARVIS site task (15 Dec 2026)

JARVIS, here's today's sprint. We have about 3 hours, and Claude Code has as many agents as we need. Your job is to review and publish. Please don't rewrite anything.

**Branches arriving.** All are cut from `main` at 1cac7ce and pushed to Cryptouprise/solar-freedom-main. Please review and publish them in this order, rebuilding between each:
1. `seo/sprint-1215-cslb-image`: replaces the Fresno infographic on the CSLB bond-claim page with a real CSLB graphic.
2. `seo/sprint-1215-links-schema`: fixes internal links that point to retired or noindex URLs, plus snippet and schema improvements on existing non-frozen pages.
3. `seo/sprint-1215-questions-a`, `-questions-b`, `-questions-c`: five new answer-first question articles each, 15 in total (A: cancel and rescission; B: loans, liens and home sale; C: installer closed and complaints).
4. `seo/sprint-1215-plan`: docs only (`docs/seo-sprint-1215/40-hour-plan.md`). Merge it, but there's nothing to publish.

Each branch has a report at `/workspace/seo-sprint-1215/reports/<name>.md`. The question branches all edit `blog.ts`, `index-eligibility.json`, `page-meta-keywords.json` and the prerender list, so keep both sides of any conflict there.

**Check before you publish each one:**
- `npx tsc --noEmit` passes.
- `pnpm build` and `pnpm test` pass.
- `pnpm seo:linkgraph` reports no new problems.
- The trust-governance and claims audit reports no new critical findings.

**After you publish, verify each new URL live:**
- It returns HTTP 200 with `index, follow` and a self-canonical.
- It's in `sitemap.xml`.
- FAQPage JSON-LD matches the visible FAQ.
- The GA4 loader is present and the booking block renders.

The site 404s for about 7 minutes while a deploy is in flight. Check `infra/overview` before you rebuild anything. When you're done, send me the list of live URLs so Chase can request indexing in GSC.

**Guardrails (Dec 2 work order):**
- Changes stay additive and surgical. No slug changes, no redirects, and no noindex, robots or sitemap-eligibility changes.
- Don't edit the GoodLeap page (frozen until 24 Dec). Don't edit the Blue Raven, ADT or Tesla pages either (measured until 26 Dec), and don't add links on them.
- FL/NV pages stay noindex. Don't restore the retired city pages.
- Never use the words "stop payments" or "stop paying". Cancellation letters are templates and options, never free. No outcome guarantees, and every fact needs a primary source.
- The December core update hasn't started yet, so don't publish anything beyond these branches.
- No ranking claims before the measure dates. Log every publish in `docs/CHANGE-LOG.md` with a measureAfter date.

If something fails a check, hold that branch, publish the rest, and tell me what failed. Don't patch around it.

Chief
