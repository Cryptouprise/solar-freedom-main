#!/usr/bin/env python3
"""Keep FAQPage answer text clean of Markdown link syntax.

The visible FAQ answer is now a real anchor. The JSON-LD Answer.text is a plain
string and cannot contain an anchor, so the markdown link survived there as
literal characters: `[canceling a solar loan or lease early](/blog/...)`. An
answer engine reading that structured data gets the label and the URL run
together as prose instead of the sentence the author wrote.

Keep the label, drop the URL, so the sentence still reads correctly. The URL is
not lost: the visible answer on the same page carries it as an anchor.
"""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
PART = ROOT / "scripts/prerender.p3.txt"

text = PART.read_text(encoding="utf-8")

if "function plainTextAnswer" in text:
    raise SystemExit("helper already present, nothing to do")

old = "          text: item.a,"
new = "          text: plainTextAnswer(item.a),"
if old not in text:
    sys.exit("ABORT: JSON-LD answer site not found in prerender.p3.txt")
text = text.replace(old, new, 1)

HELPER = '''
/**
 * Strip Markdown link syntax from a string destined for structured data.
 *
 * JSON-LD Answer.text is plain text and cannot carry an anchor, so a markdown
 * link left in place reads as `[label](/blog/slug)` — the URL run into the
 * sentence. The visible answer on the same page keeps the real anchor, so only
 * the label belongs here. Measured 2 Dec 2026: this was the last place in the
 * built output still shipping raw markdown link syntax.
 */
function plainTextAnswer(value) {
  return String(value ?? "").replace(/\\[([^\\]]+)\\]\\(([^)\\s]+)\\)/g, "$1");
}
'''

# escapeHtml lives in an earlier part, so anchor the helper on the JSON-LD
# builder that is actually in this part.
anchor = "function buildSchemaBlocks"
if anchor not in text:
    sys.exit("ABORT: could not find buildSchemaBlocks to anchor the helper")
at = text.index(anchor)
text = text[:at] + HELPER.strip() + "\n\n" + text[at:]

PART.write_text(text, encoding="utf-8")
print("prerender.p3.txt updated: plainTextAnswer helper added and applied to FAQ JSON-LD")
