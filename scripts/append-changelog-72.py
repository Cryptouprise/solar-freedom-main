#!/usr/bin/env python3
"""Append change-log entry 72 (markdown shipped as literal text). Idempotent."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TS = ROOT / "shared/changeLog.ts"
MD = ROOT / "docs/CHANGE-LOG.md"

TITLE = "Stopped shipping raw Markdown to crawlers, which hid 47 internal links from anything that does not run JavaScript"

TS_ENTRY = '''  {
    date: "2026-12-02",
    title: "''' + TITLE + '''",
    class: "defect",
    changed: [
      "scripts/prerender.p2.txt, p3.txt and p4.txt — added linkifyMarkdownLinks and plainTextAnswer helpers and applied them to the three places the shell emits authored copy: article paragraphs and callouts, list items, and FAQ answers; the assembled file was regenerated from the parts with node scripts/prerender.mjs, not edited directly",
      "scripts/fix-prerender-markdown-links.py and scripts/fix-prerender-faq-links.py and scripts/fix-prerender-faq-jsonld.py — the three idempotent scripts that apply the change, each asserting an exact occurrence count so a future fifth emit site fails loudly instead of silently shipping raw markdown",
      "scripts/audit/audit-raw-markdown-links.mjs — new, measures raw markdown surviving into built HTML against the count authored in source",
      "scripts/verify-jsonld-faq.mjs and scripts/verify-parse.mjs — new, confirm FAQPage JSON-LD still parses and its answers carry no markdown syntax, and that the article data modules still import",
    ],
    evidence:
"Measured 2 Dec 2026 against the built HTML in dist/public. Before: 17 of the 67 indexable articles shipped raw markdown in the body, 52 occurrences against 47 authored in source, and real anchors inside article bodies totalled 242. After: 0 articles ship raw markdown, 0 occurrences remain in visible HTML or in JSON-LD, and anchors inside article bodies rose from 242 to 292. The single worst page, how-to-file-a-complaint-against-solar-company-attorney-general, went from 13 raw occurrences to 0 and from 5 anchors to 16. Verified on the rendered page: the literal string [how to cancel a Momentum Solar contract](/blog/momentum-solar-cancel-contract) is now <a href=\"/blog/momentum-solar-cancel-contract\">how to cancel a Momentum Solar contract</a>. Full gate: tsc clean, 583 pages pre-rendered, 102 test files with 949 tests passed and 3 skipped, trust governance audit passed.",
    reasoning:
"This is the same class of defect as the dead relatedSlug fix, one layer deeper, and it is the one that most directly undermines the AEO and GEO goal the owner set. Article copy is authored in Markdown and converted on the client by normalizeArticleMarkup, which runs marked.parse. The pre-rendered shell emitted section.content straight into a paragraph tag with escapeHtml and no conversion, so the served HTML contained the source characters instead of an anchor. A reader who runs JavaScript saw a working link and never noticed; a crawler that does not run JavaScript saw square brackets and a URL in parentheses. That matters because the major answer engines largely do not execute JavaScript, so 47 internal links the library was carefully written to carry were invisible to exactly the audience this content is built to win. It also means the whole internal-link campaign measured earlier today would have produced no crawlable benefit for non-JS engines. The fix is applied after escapeHtml and after the governance filter on purpose, so the filter still sees the original Markdown and a claim cannot be hidden inside link text, and the URL is escaped separately so it cannot inject attributes. Only paragraphs, list items and FAQ answers carry markdown links in this library, measured before the change, so the surface is narrow and each site is counted rather than assumed.",
    confidence: "measured",
    verifiedBy:
"scripts/audit/audit-raw-markdown-links.mjs reporting 17 articles and 52 raw occurrences before and 0 after, with body anchors 242 before and 292 after; scripts/verify-jsonld-faq.mjs reporting FAQPage JSON-LD parses with 0 answers containing markdown; scripts/verify-parse.mjs reporting parsed OK posts=196; npx tsc --noEmit clean; 102 test files and 949 tests passing; trust governance audit passed",
    preventsRecurrence:
"The audit script compares raw markdown surviving into built HTML against the count authored in source, so any new emit path that forgets to convert shows up as a nonzero gap rather than as square brackets on a live page, and each fix script asserts an exact occurrence count so an added fifth site aborts the script instead of passing quietly.",
    measureAfter: "2027-01-02",
  },
'''

MD_ENTRY = '''## 2026-12-02 — {title}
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

'''.format(title=TITLE)

text = TS.read_text(encoding="utf-8")
if TITLE not in text:
    at = text.rfind("\n];\n")
    if at == -1:
        raise SystemExit("ABORT: could not find the CHANGE_LOG closing anchor")
    TS.write_text(text[:at] + "\n" + TS_ENTRY + text[at + 1:], encoding="utf-8")
    print("changeLog.ts: entry appended")
else:
    print("changeLog.ts: entry already present")

md = MD.read_text(encoding="utf-8")
heading = "# Change Log — Solar Freedom / breakyoursolarcontract.com\n"
if TITLE not in md:
    if not md.startswith(heading):
        raise SystemExit("ABORT: unexpected CHANGE-LOG.md header")
    MD.write_text(heading + MD_ENTRY + md[len(heading):], encoding="utf-8")
    print("CHANGE-LOG.md: mirror prepended")
else:
    print("CHANGE-LOG.md: mirror already present")
