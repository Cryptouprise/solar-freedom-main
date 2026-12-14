#!/usr/bin/env python3
"""
Append change-log entry 92 (14 Dec 2026).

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
    "title": "The ADT page credited Tesla's sources, and a comment silently dropped the field",
    "class": "defect",
    "changed": [
        "client/src/data/blog-articles-batch6.ts — the ADT heroCredential no longer names Tesla's published pages as a source",
        "scripts/prerender.p1.txt — readStringAfterColon now skips line and block comments before reading a value",
        "server/articleCredential.test.ts — new, 4 tests",
    ],
    "evidence": (
        "The built ADT page carried a credential reading Source-checked against ADT's own announcements, the Better Business Bureau profiles for ADT Solar and Sunpro Solar, "
        "and Tesla's published billing, transfer, warranty and contact pages. A scan of all 198 built blog pages for a credential naming a company the page is not about returned exactly one page, adt-solar-complaints, "
        "and its own source string confirmed the Tesla clause was present in client/src/data/blog-articles-batch6.ts. The Tesla article's credential was correct. "
        "Separately, adding a comment above the corrected string made the credential disappear from the built page entirely: the rebuilt ADT page had zero occurrences of data-article-credential while the source still declared the field and the build reported success."
    ),
    "reasoning": (
        "Both defects come from the same habit, which is writing one article by adapting another. The credential is a trust statement: it tells the reader which sources were checked. "
        "A credential that names a different company's documentation than the article is about is worse than having no credential, because it makes a specific claim that is false and it is the kind of claim a careful reader or an evaluator will check. "
        "The second defect is more dangerous than the first. readStringAfterColon skipped whitespace but not comments, so a comment between a field name and its value made the parser return null and the caller treated the field as absent. "
        "Nothing failed. The typecheck passed, the build printed success, and the field simply was not there. Any field read through this path could vanish the same way, including ones nobody is watching, so the parser was fixed rather than the comment removed. "
        "The lesson worth keeping is that a silent drop is worse than a crash: a crash names the problem, and a missing field looks exactly like a field that was never set."
    ),
    "confidence": "measured",
    "verifiedBy": (
        "A scan of all 198 built pages returning one offender before the fix and zero after; the rebuilt ADT page carrying the corrected credential with zero occurrences of Tesla; the rebuilt Tesla page unchanged; "
        "the guard failing when the Tesla clause is put back and naming adt-solar-complaints, failing when the comment skipping is removed, and failing when the credential is stripped from the built page; 106 test files and 979 tests passing"
    ),
    "preventsRecurrence": (
        "server/articleCredential.test.ts checks the built output, not the source, for two separate failures: a credential that names a company the page is not about, and a declared heroCredential that does not reach the built page. "
        "It also asserts the comment handling still exists in the part file AND in the assembled prerender, because the assembler only regenerates when a part is newer than the assembled copy and a stale assembled file would undo the fix quietly."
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
dupes = [h for h in set(re.findall(r"^## .*", md2, re.M)) if md2.count(h) > 1]
if dupes:
    print(f"  FAIL: duplicate MD headings: {dupes}")
    ok = False

print(f"\nTS entries: {ts2.count(chr(10) + '  {')}  MD headings: {md2.count(chr(10) + '## ')}")
print("VALIDATORS:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
