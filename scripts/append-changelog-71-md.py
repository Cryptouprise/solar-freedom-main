#!/usr/bin/env python3
"""Prepend the Markdown mirror for change-log entry 71. Newest first. Idempotent."""
from pathlib import Path

P = Path(__file__).resolve().parent.parent / "docs/CHANGE-LOG.md"
text = P.read_text(encoding="utf-8")

TITLE = "Linked 12 orphaned articles into the internal graph, taking orphans from 36 to 24 of 67"
if TITLE in text:
    raise SystemExit("mirror entry already present, nothing to do")

SECTION = """## 2026-12-02 — {title}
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

""".format(title=TITLE)

heading = "# Change Log — Solar Freedom / breakyoursolarcontract.com\n"
if not text.startswith(heading):
    raise SystemExit("ABORT: unexpected CHANGE-LOG.md header")

text = heading + SECTION + text[len(heading):]
P.write_text(text, encoding="utf-8")
print("mirror entry prepended")
