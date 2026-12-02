#!/usr/bin/env python3
"""Fix the one indexable metaDescription that ships without terminal punctuation.

Found by server/firstPartyClaims.test.ts > "no indexable description ends mid-phrase".
The rule is simply: an indexable description must end with . ! or ?

The trap this script avoids: the sentence fragment
"Learn how to navigate the cancellation process, understand your legal rights"
appears in TWO records in this file. The Tesla Solar record uses it mid-sentence
and is already correct; the Momentum record ends on it. A record-scoped slice
picked the wrong one. So this anchors on the FULL line, which is unique.
"""
import re
import subprocess
from pathlib import Path

PATH = Path("client/src/data/blog-articles-batch8.ts")
LINE_START = "    metaDescription: `Dealing with Momentum Solar complaints"

src = PATH.read_text(encoding="utf-8")
head = subprocess.run(
    ["git", "show", f"HEAD:{PATH}"], capture_output=True, text=True, check=True
).stdout

lines = src.split("\n")
hits = [i for i, ln in enumerate(lines) if ln.startswith(LINE_START)]
print(f"lines matching the unique anchor: {len(hits)}")
assert len(hits) == 1, f"expected exactly 1 anchor line, got {len(hits)}"

i = hits[0]
before = lines[i]
print(f"line {i + 1} before: ...{before[-58:]!r}")

# Insert the period just before the closing backtick.
assert before.endswith("`,"), f"unexpected line ending: {before[-8:]!r}"
assert not before.endswith(".`,"), "already ends with a period"
lines[i] = before[:-2] + ".`,"

src2 = "\n".join(lines)
PATH.write_text(src2, encoding="utf-8")
print(f"line {i + 1} after:  ...{lines[i][-58:]!r}")

# ── Confinement check: only the 4 records already changed this session may differ.
SLUG = re.compile(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]')

def spans(text):
    h = list(SLUG.finditer(text))
    return {
        m.group(1): (m.start(), h[j + 1].start() if j + 1 < len(h) else len(text))
        for j, m in enumerate(h)
    }

sa, sb = spans(head), spans(src2)
ALLOWED = {
    "dividend-finance-solar-loan-problems",
    "momentum-solar-cancel-contract",
    "service-finance-solar-loan-problems",
    "verengo-solar-bankruptcy",
}
changed = {k for k in sb if head[sa[k][0]:sa[k][1]] != src2[sb[k][0]:sb[k][1]]}
print("batch8 records differing from HEAD:", sorted(changed))
assert changed <= ALLOWED, f"unexpected change: {changed - ALLOWED}"
print("confinement OK - all other records byte-identical")
