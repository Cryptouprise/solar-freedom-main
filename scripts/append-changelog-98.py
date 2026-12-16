#!/usr/bin/env python3
"""
Append change-log entry 98 (16 Dec 2026) - the solar-contract-cancellation-cost
media merge from seo/cancellation-cost-media (982f07b).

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
    "date": "2026-12-16",
    "title": "Audio narration, four explainer graphics and a stat-box fix on the cost article",
    "class": "conversion",
    "changed": [
        "client/public/blog-audio/solar-contract-cancellation-cost.mp3 - added, 4,264,062 bytes, 533 s, served from the repo path as committed (owner instruction)",
        "client/src/components/CancellationCostVisuals.tsx - new: four CSS-animated inline graphics (routes, cooling-off-timeline, cost-pieces, this-week) drawn with SVG and CSS, no image assets",
        "client/src/data/blog-extra.ts - audioUrl, audioTitle and audioDuration on the solar-contract-cancellation-cost article only, plus four explainer sections placed after their matching sections",
        "client/src/data/blog.ts - BlogSection gains the explainer type and the graphic field; no existing section type or field changed",
        "client/src/pages/BlogPost.tsx - narration player accepts same-origin /blog-audio/ paths alongside absolute URLs; the new stat-grid layout and the explainer render are both gated on the single slug solar-contract-cancellation-cost, so every other article renders exactly as before",
        "scripts/prerender.p4.txt and the regenerated scripts/prerender.assembled.mjs - the prerender narration player now emits for same-origin /blog-audio/ paths too",
        "Only this one article changed. No slug, canonical, robots, noindex, redirect or sitemap change; GoodLeap, Blue Raven, ADT, Tesla and the FL/NV pages untouched; press-release schedule untouched.",
    ],
    "evidence": (
        "Merged branch seo/cancellation-cost-media head 982f07b, based on fbbabce, on 2026-12-16 as a clean fast-forward with zero conflicts; the merge changed exactly 6 files. "
        "ffprobe measures the committed MP3 at 532.98 s, matching the 533 s duration metadata the player displays. "
        "tsc --noEmit returned exit 0, the build pre-rendered 620 pages, and the full vitest suite passed 111 files with 1029 passed and 3 skipped, identical to the pre-merge baseline. "
        "After deploy the live page returned HTTP 200 with exactly one article-audio section whose audio tag points at /blog-audio/solar-contract-cancellation-cost.mp3, the MP3 itself returned HTTP 200, and the sitemap still carries 124 URLs."
    ),
    "reasoning": (
        "The owner asked for visual variety, an obvious CTA and audio on articles expected to rank, and this article is the top-of-funnel cost page where those qualities matter most. "
        "The branch was inspected line by line before merging: every layout and graphic change is gated on the single slug, so no other article can shift, and the section-type union gained one member rather than changing any existing one, which is why all 1029 tests passed unchanged. "
        "The narration player previously required an absolute URL, so a same-origin path would have silently rendered nothing; patching both the client check and the prerender check keeps the static HTML and the hydrated page in agreement, which is the pattern that prevents the prerender mismatch defect seen earlier in December. "
        "The MP3 is kept on the repo path per the owner instruction rather than moved to external storage, and preload none means its 4 MB never loads until a reader presses play, so page speed is unaffected."
    ),
    "confidence": "verified",
    "verifiedBy": (
        "Inspected the full branch diff before merging: only 6 files, all four data hunks inside the single solar-contract-cancellation-cost article block, and both the stat-grid and the explainer render gated on that slug. "
        "Confirmed APPROVED_DB_OVERRIDES is empty so the static article, not a database row without those fields, renders. "
        "Probed the MP3 with ffprobe for the real duration before trusting the displayed label. "
        "Verified the built page carries the article-audio section, the scc- graphic classes and the stat markup, then verified the same live after deploy, including the MP3 HTTP 200 and the unchanged 124-URL sitemap."
    ),
    "preventsRecurrence": (
        "Both audio-path checks, client and prerender, were patched together so the static HTML and the hydrated page can never disagree about whether narration exists. "
        "The slug-gated layout pattern keeps preview work reversible per page instead of letting a shared component change every article at once, and the rendered duration label is checked against ffprobe rather than taken on trust."
    ),
    "measureAfter": "2026-12-23",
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
    lines.append(f'    measureAfter: "{e["measureAfter"]}",')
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
