#!/usr/bin/env python3
"""
Append change-log entry 97 (16 Dec 2026).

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
    "title": "Ten of the 15 reopened articles were already crawled and cached as noindex",
    "class": "SEO",
    "changed": [
        "scripts/gsc-inspect-urls.mjs - new: URL Inspection for named URLs without needing the database",
        "scripts/gsc-weekly-genai.mjs - new: weekly classic vs generative-AI pull, per page, with the dimension reconciled against the date total",
        "docs/LEARNING-LOG.md - five entries: the noindex cache finding, the Indexing API scope, the core-update pre-announcement, the NewsByWire correction, and the AI-click baseline",
        "docs/proposals-1216.md - new: the three queued sprint items as proposals with measurements, nothing implemented",
        "No product code changed. No URL, canonical, robots or indexability change.",
    ],
    "evidence": (
        "URL Inspection API on 2026-12-16, property sc-domain:breakyoursolarcontract.com, all 15 slugs added to blogSlugs by the sprint 1215 merge. "
        "Result: 10 return Excluded by noindex tag, 1 returns Crawled - currently not indexed, and 4 return URL is unknown to Google. "
        "Eight of the ten carry a lastCrawlTime in August 2026, the earliest 2026-08-20 and the latest 2026-11-29, so Google crawled them while they genuinely were noindex and is holding a stale verdict. "
        "All 15 return HTTP 200 and index, follow live, and all 15 are in the 124-URL live sitemap, so no crawl, robots or prerender defect exists. "
        "Fresno is the different case: Discovered - currently not indexed with a null lastCrawlTime, meaning never crawled at all five days after publish. "
        "Separately confirmed against Google's own quickstart read on 2026-12-16 (page last updated 2026-11-07) that the Indexing API may only be used for pages carrying JobPosting or BroadcastEvent, which no blog article here does."
    ),
    "reasoning": (
        "The obvious reading of URL is unknown to Google is that discovery is broken, and that would have sent the next session into robots, prerender and sitemap checks that all pass. "
        "The field that separates the two cases is lastCrawlTime: a non-null crawl date with a noindex verdict means Google already knows the URL and holds an out-of-date verdict that only a re-crawl clears, while a null crawl date means the URL was never seen and the problem is discovery. "
        "Ten pages sit in the first bucket and one in the second, so the correct action is to ask for a re-crawl rather than to change the pages. "
        "This also explains why the merge could not have fixed indexing on its own: flipping the tag to index changes what the site serves but not what Google has cached, so the articles were never going to appear on publish day. "
        "The Indexing API finding is the same shape of error: an HTTP 200 from that endpoint means the notification was recorded, not that anything was queued for indexing, and the API is scoped by Google to two structured-data types this site does not publish. Counting those 200s as submissions would have overstated every indexing report."
    ),
    "confidence": "measured",
    "verifiedBy": (
        "Ran node scripts/gsc-inspect-urls.mjs against all 15 slugs plus Fresno and the CSLB article, and against the CSLB article separately as a control: it returns PASS with Submitted and indexed and lastCrawlTime 2026-12-14, so the inspection path itself works and the noindex results are real, not an API failure. "
        "Confirmed live indexability with curl on all 15 URLs (each returns index, follow) and confirmed all 15 appear in the live 124-URL sitemap. "
        "Confirmed the Indexing API scope by reading developers.google.com/search/apis/indexing-api/v3/quickstart on 2026-12-16 rather than relying on memory. "
        "Confirmed the core update has not started by reading status.search.google.com/incidents.json: the December 2026 core update has begin 2026-11-24T15:02:00Z and no end, and its only update text is the pre-announcement, whereas the December 2026 spam update carries both an end of 2026-12-09 and the text The rollout was complete as of December 9, 2026. "
        "Corrected the NewsByWire claim by reading server/cron/pressRelease.ts line 505, which states credentials are deployment secrets never database-backed, and by grepping for any setSetting call writing a credential, which returns none."
    ),
    "preventsRecurrence": (
        "scripts/gsc-inspect-urls.mjs is now the first call before any indexing investigation, because lastCrawlTime distinguishes a stale cached verdict from a never-discovered URL and those need opposite responses. "
        "scripts/gsc-weekly-genai.mjs reconciles the page dimension against the date total before computing any share, which is the check that caught the earlier query-dimension error, and it reports AI clicks as a share of classic rather than a sum because they are already inside the organic total."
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
