#!/usr/bin/env python3
"""
Append change-log entry 93 (14 Dec 2026).

Idempotent: the marker is the EXACT entry title string. Backs up both files to
/tmp first, then validates that each title appears exactly once in each file.
"""
import re
import shutil
import sys
from datetime import datetime

TS = "shared/changeLog.ts"
MD = "docs/CHANGE-LOG.md"
STAMP = datetime.now().strftime("%H%M%S")
shutil.copy(TS, f"/tmp/changeLog.ts.{STAMP}.bak")
shutil.copy(MD, f"/tmp/CHANGE-LOG.md.{STAMP}.bak")
print(f"backed up with stamp {STAMP}")

e = {
    "date": "2026-12-14",
    "title": "The ADT page now names the state routes and what each one actually costs",
    "class": "content",
    "changed": [
        "client/src/data/blog-articles-batch6.ts — new section on the ADT article: Where the ADT Solar files are concentrated, and what each route actually costs",
        "dist/public/blog/adt-solar-complaints/index.html — rebuilt with the new H2, a 4-item route list, and the $25,000 California bond figure stated with its source",
    ],
    "evidence": (
        "Measured 2026-12-14 on the built page: the ADT article carried 16 mentions of service and 17 of BBB with a lawsuit reference, and the word Florida once with no city names at all, while pay appeared 10 times and owe 3 times with no dollar figure anywhere in the article. "
        "After the insert the rebuilt page carries the new H2, 3 occurrences of solar contract law pointing at the state guides, the $25,000 California licence bond figure, 2 occurrences of small claims, and zero occurrences of Tesla in the credential. "
        "The build reports 585 pages and verify-parse reports 198 posts, both unchanged by an edit that only adds body sections."
    ),
    "reasoning": (
        "The retrofit checklist Chief set for this page is Service, City, Price and Proof. Service and Proof were already covered. City and Price were not, and those are the two the reader needs in order to decide whether their own file is worth pursuing. "
        "A complaints page that never says where the disputes are concentrated reads as a national story about a brand, when what a homeowner actually faces is a state regulator, a state licence bond and a state cancellation window. "
        "Price was handled by refusing to quote a number and instead describing the shape of the cost per route, because any specific figure for someone else's file would be invented. The one number stated is the $25,000 California licence bond, which is a published statutory figure with a source, not an estimate. "
        "The list deliberately ends on the loan payoff, because the most common misunderstanding on this page is that a loan payoff is a recovery. It is not, and saying so plainly is more useful than another paragraph about the shutdown."
    ),
    "confidence": "measured",
    "verifiedBy": (
        "The rebuilt dist page was opened and read, not assumed: the new H2 is present in the heading list, the four route items render, and the credential contains zero occurrences of Tesla. "
        "verify-parse reports 198 posts and the build reports 585 pages, so no article was lost or duplicated by the insert. "
        "The edit was scoped to the ADT article's own slice because the anchor string Bottom line appears twice in blog-articles-batch6.ts; the script asserts the anchor occurs exactly once inside the slice and would have failed rather than edited the wrong article."
    ),
    "preventsRecurrence": (
        "The insert script locates the article by its slug, cuts the slice to the next article boundary, and asserts the anchor occurs exactly once within that slice before replacing anything. "
        "A file-wide string replace would have hit the wrong article in the same file, and the previous attempt on this section failed silently for exactly that reason, so the assertion is what turns a wrong-article edit into a failed run."
    ),
}

# ------------------------------------------------------------------ TS append
ts = open(TS).read()
anchor = "\n];\n"
idx = ts.rfind(anchor)
assert idx != -1, "TS array terminator not found"

if f'title: "{e["title"]}"' in ts:
    print("  SKIP TS: already present")
else:
    lines = ["  {", f'    date: "{e["date"]}",', f'    title: "{e["title"]}",', f'    class: "{e["class"]}",', "    changed: ["]
    for c in e["changed"]:
        lines.append(f'      "{c}",')
    lines.append("    ],")
    lines.append(f'    evidence:\n      "{e["evidence"]}",')
    lines.append(f'    reasoning:\n      "{e["reasoning"]}",')
    lines.append(f'    confidence: "{e["confidence"]}",')
    lines.append(f'    verifiedBy:\n      "{e["verifiedBy"]}",')
    lines.append(f'    preventsRecurrence:\n      "{e["preventsRecurrence"]}",')
    lines.append("  },")
    ts = ts[:idx] + "\n" + "\n".join(lines) + ts[idx:]
    open(TS, "w").write(ts)
    print("  ADDED to TS")

# ------------------------------------------------------------------ MD prepend
md = open(MD).read()
header = "# Change Log — Solar Freedom / breakyoursolarcontract.com\n"
assert md.startswith(header), "unexpected MD header"
heading = f'## {e["date"]} — {e["title"]}'
if heading in md:
    print("  SKIP MD: already present")
else:
    block = [heading, "", f'**Class:** {e["class"]}  ', f'**Confidence:** {e["confidence"]}', "", "**Changed:**", ""]
    for c in e["changed"]:
        block.append(f'- {c}')
    block += ["", "**Why:**", "", e["reasoning"], "", "**Verified:**", "", e["verifiedBy"], "", "---", ""]
    md = header + "\n".join(block) + md[len(header):]
    open(MD, "w").write(md)
    print("  ADDED to MD")

# --------------------------------------------------------------- validators
ts2, md2 = open(TS).read(), open(MD).read()
ok = True
n_ts = ts2.count(f'title: "{e["title"]}"')
n_md = md2.count(heading)
if n_ts != 1 or n_md != 1:
    print(f"  FAIL: appears TS={n_ts} MD={n_md}")
    ok = False
if len(e["title"]) >= 120:
    print(f'  FAIL: title {len(e["title"])} chars')
    ok = False
if len(e["reasoning"]) <= 80:
    print("  FAIL: reasoning too short")
    ok = False
if len(e["preventsRecurrence"]) <= 40:
    print("  FAIL: preventsRecurrence too short")
    ok = False
if re.match(r"^(be careful|remember|double.?check|review|pay attention)", e["preventsRecurrence"], re.I):
    print("  FAIL: preventsRecurrence is vague")
    ok = False
if not re.search(r"\d", e["evidence"]) or not re.search(
    r"\b(20\d{2}-\d{2}-\d{2}|on \d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4}|\d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) 20\d{2})\b",
    e["evidence"],
):
    print("  FAIL: evidence needs a number and a formatted date")
    ok = False
if '"' in e["title"] or '"' in e["evidence"] or '"' in e["reasoning"] or '"' in e["verifiedBy"] or '"' in e["preventsRecurrence"]:
    print("  FAIL: unescaped double quote in a string value")
    ok = False
dupes = [h for h in set(re.findall(r"^## .*", md2, re.M)) if md2.count(h) > 1]
if dupes:
    print(f"  FAIL: duplicate MD headings: {dupes}")
    ok = False

print(f"\nTS entries: {ts2.count(chr(10) + '  {')}  MD headings: {md2.count(chr(10) + '## ')}")
print("VALIDATORS:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
