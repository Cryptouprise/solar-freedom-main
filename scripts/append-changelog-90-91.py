#!/usr/bin/env python3
"""
Append change-log entries 90 and 91 (11 Dec 2026).

Idempotent: the marker for each entry is the EXACT entry title string, because
the values are indented multi-line TS strings and a body-text marker duplicates
the MD mirror. Run it twice; the second run must change nothing.

Backs up both files to /tmp before writing.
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
print(f"backed up to /tmp with stamp {STAMP}")

entries = [
    {
        "date": "2026-12-11",
        "title": "Every IndexNow submission this project ever made used an invalid key and failed",
        "class": "defect",
        "changed": [
            "scripts/submit-indexnow.mjs — the hex key 5a51ae4fc501a309d6303c76d64eeb28 is now first in INDEXNOW_KEYS, and isValidIndexNowKey refuses to send a non-hex key",
            "scripts/submit-indexnow.mjs — the two non-hex keys stay in the list but are skipped with a printed reason, so the history is visible instead of deleted",
            "server/indexNowKeyFormat.test.ts — new, 6 tests, proving the first key is valid hex, that a key file exists for every key it will try, and that a non-hex key cannot reach the network",
        ],
        "evidence": (
            "Three keys submitted to api.indexnow.org on 11 Dec 2026 with the same URL, the same host and the same keyLocation pattern: "
            "bysolarcontract2026 (19 chars, non-hex) returned HTTP 403 UserForbiddedToAccessSite; "
            "solarfreedom2026indexnow (24 chars, non-hex) returned HTTP 403; "
            "5a51ae4fc501a309d6303c76d64eeb28 (32 chars, hex) returned HTTP 200. "
            "The key file for the hex key is live at HTTP 200 with the correct 33 bytes and a filename matching the key. "
            "The script had the two non-hex keys FIRST and only fell through on failure, so it never reached the working key. "
            "After the fix, node scripts/submit-indexnow.mjs submitted all 108 sitemap URLs to IndexNow at HTTP 200 and to Bing at HTTP 200."
        ),
        "reasoning": (
            "IndexNow verifies the key file, but it only verifies keys that are hex, and the two keys this project had been using contain letters outside a-f. "
            "The error it returns says to verify the site using the key, which reads exactly like a key-file problem and points at the wrong thing: the file was live, correct and byte-identical the whole time. "
            "The script's own fallback logic made it worse, because the first key was non-hex, so every run failed on the first attempt, fell through to a second non-hex key, failed again, and reported a key-verification error. "
            "The practical cost is that no IndexNow submission had ever succeeded, so Bing, Yandex, Seznam, Naver and DuckDuckGo were never notified of any new or changed URL through this channel. "
            "IndexNow is the only fast-submission channel available to a site this size that does not depend on Google, and the fix costs nothing to keep. "
            "The valid key was already sitting in client/public/ and was already guarded by server/sunrunIndexNowKey.test.ts, which asserted its format but never checked that the submission script used it."
        ),
        "confidence": "measured",
        "verifiedBy": (
            "The three-key HTTP matrix above, run against api.indexnow.org on 11 Dec 2026; the live key file returning HTTP 200 with the expected bytes; "
            "a full run of scripts/submit-indexnow.mjs reporting 108 of 108 URLs accepted by IndexNow and by Bing; "
            "the new guard failing on an injected pre-fix key order and passing after restoring it"
        ),
        "preventsRecurrence": (
            "server/indexNowKeyFormat.test.ts asserts that the FIRST key in the list is valid hex and that a key file exists for every key the script will try, "
            "and it asserts the loop iterates the filtered list rather than the raw one. It was proven by putting the pre-fix non-hex key back in first position: the guard failed and named the key."
        ),
    },
    {
        "date": "2026-12-11",
        "title": "The analytics fix is confirmed live and pageviews are being recorded",
        "class": "infrastructure",
        "changed": [
            "scripts/probe-ga4-fire.mjs — the verdict now reads the untruncated payload from both the request URL and the POST body, because two earlier versions produced a false NOT FOUND",
        ],
        "evidence": (
            "The fix commit was pushed at 14:47 UTC on 11 Dec 2026 and the deploy finished at about 14:55 UTC, changing the live asset hash from index-DA0VaBP2.js to index-DGLOW-GT.js. "
            "After that, the GA4 loader is present on the homepage, two blog articles, a city page, a state-law page and the Fresno article, with the measurement ID G-WVL7BKD68V. "
            "A Playwright session against the live site reports window.gtag as a function, 5 dataLayer entries including an explicit page_view event, "
            "and 1 network hit to google-analytics.com/g/collect carrying tid=G-WVL7BKD68V. Repeated on a second page type with the same result."
        ),
        "reasoning": (
            "A fix is not done when it is committed, it is done when the live site behaves differently, and this deploy had to be confirmed because the previous deploy in the same hour was for an earlier commit. "
            "The check was run against production rather than the preview, because the defect was in the prerendered output and only production serves it. "
            "The probe itself needed fixing first: it truncated the payload to 400 characters before searching for en=page_view, and the event name lands past that point, "
            "so it reported NOT being recorded while the network log plainly showed the hit. A measurement tool that reports a false negative is worse than no tool, "
            "because it invites you to keep fixing something that already works."
        ),
        "confidence": "measured",
        "verifiedBy": (
            "curl over six live URLs confirming the loader, dataLayer and measurement ID; two Playwright runs reporting window.gtag as a function, 5 dataLayer entries, a page_view event and a collect hit with tid=G-WVL7BKD68V; the live asset hash changing from index-DA0VaBP2.js to index-DGLOW-GT.js"
        ),
        "preventsRecurrence": (
            "scripts/probe-ga4-fire.mjs keeps the full URL and the full POST body for its verdict and truncates only for display, and it searches both fields for the event name, "
            "because GA4 puts the measurement ID in the URL and the event name in either place depending on payload size. It now prints the measurement ID it saw, so a wrong property is visible."
        ),
    },
]

# ---------------------------------------------------------------- TS append
ts = open(TS).read()
anchor = "\n];\n"
idx = ts.rfind(anchor)
assert idx != -1, "could not find the TS array terminator"
for e in entries:
    if f'title: "{e["title"]}"' in ts:
        print(f'  SKIP (already present): {e["title"][:60]}')
        continue
    lines = ["  {", f'    date: "{e["date"]}",', f'    title: "{e["title"]}",', f'    class: "{e["class"]}",']
    lines.append("    changed: [")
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
    idx = ts.rfind(anchor)
    print(f'  ADDED to TS: {e["title"][:60]}')

# ------------------------------------------------------------------ MD prepend
md = open(MD).read()
header = "# Change Log — Solar Freedom / breakyoursolarcontract.com\n"
assert md.startswith(header), "unexpected MD header"
for e in entries:
    if f'## {e["date"]} — {e["title"]}' in md:
        print(f'  SKIP (already present in MD): {e["title"][:60]}')
        continue
    block = [
        f'## {e["date"]} — {e["title"]}',
        "",
        f'**Class:** {e["class"]}  ',
        f'**Confidence:** {e["confidence"]}',
        "",
        "**Changed:**",
        "",
    ]
    for c in e["changed"]:
        block.append(f'- {c}')
    block += ["", "**Why:**", "", e["reasoning"], "", "**Verified:**", "", e["verifiedBy"], "", "---", ""]
    md = header + "\n".join(block) + md[len(header):]
    print(f'  ADDED to MD: {e["title"][:60]}')

open(TS, "w").write(ts)
open(MD, "w").write(md)

# --------------------------------------------------------------- validators
ts2 = open(TS).read()
md2 = open(MD).read()
ok = True
for e in entries:
    n_ts = ts2.count(f'title: "{e["title"]}"')
    n_md = md2.count(f'## {e["date"]} — {e["title"]}')
    if n_ts != 1 or n_md != 1:
        print(f'  FAIL: "{e["title"][:50]}" appears TS={n_ts} MD={n_md} (want 1 and 1)')
        ok = False
    if len(e["title"]) >= 120:
        print(f'  FAIL: title too long ({len(e["title"])})')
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

n_entries = ts2.count("\n  {\n")
print(f"\nTS entries: {n_entries} (was 89)")
print(f"MD headings: {md2.count(chr(10) + '## ')}")
print("VALIDATORS:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
