#!/usr/bin/env python3
"""
Append change-log entry 96 (15 Dec 2026).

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
    "date": "2026-12-15",
    "title": "Sprint 1215 reopen merged: 15 rewritten articles become indexable",
    "class": "SEO",
    "changed": [
        "Merged seo/sprint-1215-reopen-live (88ec9ff) into main 2124f91 as a merge commit with two parents; the branch was 67 ahead and 8 behind, so a fast-forward was impossible",
        "shared/index-eligibility.json: blogSlugs 69 to 84, +15 and -0. citySlugs stays 27, companySlugs 0, stateSlugs 3, trustQuarantine 3, retiredPublicPaths 2, asOf and method unchanged",
        "shared/changeLog.ts and docs/CHANGE-LOG.md: the only two conflicts, both append-only change logs, resolved by keeping every entry from both sides (102 entries, 0 duplicates)",
        "client/public/sitemap.xml: 109 to 124 URLs, and client/public/llms.txt plus llms-full.txt rebuilt by the branch to match",
        "shared/priority-city-content.json: the Texas five-business-day window under Tex. Occ. Code 1806.156, with the 1806.155 lender-cancellation linkage on the Dallas, Houston and Austin pages",
    ],
    "evidence": (
        "Merged 2026-12-15. Verified before committing: merge-base was 1cac7ce, the branch tip was 88ec9ff, and the only two conflicted files were shared/changeLog.ts and docs/CHANGE-LOG.md, both append-only logs. "
        "The resolved TS file parses to 102 entries with 102 unique titles and 0 entries missing a required field. "
        "index-eligibility diffed against the merge base is purely additive: 15 slugs added, 0 removed, every other key byte-identical. "
        "npx tsc --noEmit clean and the full suite at 111 test files, 1029 passed and 3 skipped, up from 110 files and 1007 passed before the merge. "
        "pnpm build pre-rendered 620 pages, up from 585, with 233 blog posts, and the sitemap rose from 109 to 124 URLs. "
        "In the built output all 15 new slugs ship index, follow and all 15 are in the sitemap; /solar-contract-laws/texas contains Section 1806.156 and the words Five business days; the Florida and Nevada state-law pages still ship noindex, follow; and of the 302 built city pages exactly the approved 27 are indexable with 0 violations. "
        "The four frozen money articles were compared slice by slice against main: GoodLeap, Blue Raven, ADT and Tesla are byte-identical, 9 instances checked and 0 changed. "
        "The stated target of 74 was an intermediate value inside the branch's own history at commit 85d0c11, not the endpoint; the endpoint of 84 matches both the stated expectation and the +15 delta."
    ),
    "reasoning": (
        "This is the branch that unhides work the site had already produced, so the honest measure of success is that it adds indexable pages without removing anything or widening what is indexable. "
        "Both conflict files are append-only logs, which is why keeping both sides is the only correct resolution: either side alone would silently delete change history the owner asked to keep forever. "
        "The merge could not fast-forward because main had moved 8 commits ahead with the agent system while the branch moved 67 ahead with content, so a merge commit is the only way to preserve both lines of history. "
        "The Texas citation was checked on the built page rather than in the source because the source JSON had the statute before this merge; what this branch changed is that it reaches the rendered page. "
        "One defect was found and fixed during conflict resolution rather than committed: main's agent-system entry and the branch's featured-snippet entry had collapsed into a single object with a duplicate title key, which made the array parse to 101 entries while the file still showed 102 titles. "
        "The duplicate key would have silently dropped the agent-system entry from the admin Change Log view, so the object boundary was restored and the parse re-verified at 102."
    ),
    "confidence": "measured",
    "verifiedBy": (
        "Ran npx tsc --noEmit (exit 0) and the full npx vitest run on the merged tree: 111 files, 1029 passed, 3 skipped. "
        "Four tests failed on the first run and were traced to a stale dist directory, not to the merge: dist/public predated the merge and contained 0 of the 15 new slugs, and all four tests read dist. "
        "After pnpm build the same suite passed 111 of 111. "
        "Confirmed with git status after the build that nothing was regenerated, so no restore of llms-full.txt or the sitemap was needed; the committed hash of llms-full.txt is 9c8d6719a4b97caca3d334ad24a58859 and the worktree matches it. "
        "Verified the guardrails directly: git diff against main shows server/cron/pressRelease.ts identical, startPressReleaseCron still called from server/_core/index.ts at line 206, and server/agents/protectedContent.ts, registerCrons.ts and executors.ts all identical to main. "
        "Checked the built output for the branch's claims: 15 of 15 new slugs indexable and in the sitemap, Section 1806.156 and Five business days on the Texas page, Section 1806.155 on the three Texas city pages, and no noindex leaks across 302 built city pages."
    ),
    "preventsRecurrence": (
        "The stale-dist trap is now documented rather than left as folklore: four tests read dist/public, so a suite run before a build reports merge failures that are actually pre-merge artifacts. "
        "The check that separates the two is to count how many of the new slugs exist under dist; 0 of 15 means stale, 15 of 15 means current. "
        "For the change-log pair, the guard is that the TS file must parse to the same number of entries as it has title lines, which is exactly the check that caught the collapsed object here."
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
for key in ("title", "evidence", "reasoning", "verifiedBy", "preventsRecurrence"):
    if '"' in e[key]:
        print(f"  FAIL: unescaped double quote in {key}")
        ok = False
dupes = [h for h in set(re.findall(r"^## .*", md2, re.M)) if md2.count(h) > 1]
if dupes:
    print(f"  FAIL: duplicate MD headings: {dupes}")
    ok = False

print(f"\nTS entries: {ts2.count(chr(10) + '  {')}  MD headings: {md2.count(chr(10) + '## ')}")
print("VALIDATORS:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
