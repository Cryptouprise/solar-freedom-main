#!/usr/bin/env python3
"""
Append change-log entry 94 (14 Dec 2026).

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
    "title": "The Tesla page now says where the recorded document lives and what each route costs",
    "class": "content",
    "changed": [
        "client/src/data/blog-articles-batch10.ts — new section on the Tesla article: Where does your recorded document actually live, and what does each route cost?",
        "dist/public/blog/tesla-solar-solarcity-complaints-cancel-2026/index.html — rebuilt with the new H2, a 5-item route list, and links to the state law index and the California bond claim explainer",
    ],
    "evidence": (
        "Measured 2026-12-14 on the built page before the edit: the Tesla article carried 38 service mentions and 8 proof mentions but zero state names and zero dollar figures, so City and Price were both absent. "
        "After the insert the rebuilt page carries 2 occurrences of county recorder, 1 of state law, 6 of cost, and the new H2 renders. "
        "The build reports 585 pages and verify-parse reports 198 posts, both unchanged by an edit that only adds body sections."
    ),
    "reasoning": (
        "The retrofit checklist Chief set for this page is Service, City, Price and Proof. Service and Proof were already well covered. City and Price were not covered at all, and for this particular article the geographic answer is unusual: the document that follows the property is a UCC-1 fixture filing indexed at the county recorder where the home sits, not with Tesla and not with a state agency. "
        "That is a genuinely local answer, and a reader who does not know it will call Tesla to ask about a document Tesla does not hold. "
        "Price was handled the same way as on the ADT page, by describing what each route costs and naming the one thing that is free, rather than inventing a figure. No dollar amount is stated for this page because none of the routes here has a published statutory figure the way the California bond does."
    ),
    "confidence": "measured",
    "verifiedBy": (
        "The rebuilt dist page was opened and read: the new H2 is present in the heading list, the five route items render, the state-law and bond-claim links resolve to real pages, and the credential still names Tesla rather than another company. "
        "verify-parse reports 198 posts and the build reports 585 pages. The insert script asserted the anchor occurs exactly once inside the Tesla article slice before replacing anything, so a wrong-article edit would have failed the run instead of landing."
    ),
    "preventsRecurrence": (
        "Both retrofits on this page and the ADT page now use the same scoping pattern: locate the article by slug, cut the slice to the next article boundary, assert the anchor occurs exactly once within that slice, then replace. "
        "The anchor collision that stalled the ADT insert is what makes the assertion necessary, and it is now the default shape of any edit to an article inside a multi-article batch file."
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
