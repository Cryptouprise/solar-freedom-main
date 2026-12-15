#!/usr/bin/env python3
"""
Append change-log entry 95 (15 Dec 2026).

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
    "title": "The agent system is switched on, and the switch is owner-only",
    "class": "infrastructure",
    "changed": [
        "Merged agents/bring-alive-1215 (7 commits, 19 files) as a clean fast-forward from 1cac7ce to 6fbda5f",
        "server/agents/protectedContent.ts - new: the GoodLeap freeze and the indexability freeze enforced at both the target and the patch",
        "server/agents/registerCrons.ts - activation may only create, update or bind internal agent callbacks; foreign schedules are left alone",
        "server/autonomousActivation.ts - owner-only activateAll, worker repair when the tick goes stale, and a read-only health summary",
        "server/autonomousStatus.ts + server/_core/index.ts - public GET /api/autonomous/health returning booleans, timestamps and counts only",
        "client/src/components/AgentActivationPanel.tsx - owner-only power switch on /admin/agents, hidden from non-owner admins",
    ],
    "evidence": (
        "Merged 2026-12-15 as a clean fast-forward: git merge-base --is-ancestor confirmed 1cac7ce was an ancestor, so 7 commits landed with no conflict and no rewrite. "
        "npx tsc --noEmit clean and the full suite at 110 test files, 1007 passed and 3 skipped, up from 106 files and 979 passed before the merge. "
        "A build after the merge regenerated client/public/llms-full.txt, which was restored to its committed hash f577fa80521c6f63e6e296e2af308dfd rather than committed, and the sitemap stayed at 109 URLs. "
        "The merged diff touches no blog data, index-eligibility, redirect, sitemap, robots or prerender file, verified by diffing the 19 changed paths against those patterns. "
        "Live after publish: GET /api/autonomous/version returns durable-steps-v1 and GET /api/autonomous/health returns workerConfigured true with workerFresh true and lastTickAt 2026-12-15T23:05:40Z."
    ),
    "reasoning": (
        "The owner approved turning the agent system on, and the honest reason this merge was safe is that the branch does not grant the agents new powers - it constrains them. "
        "The three defects it fixes all made the loop look alive while doing nothing: a reconcile could delete the five-minute worker schedule while its database binding survived, a replaced worker schedule could shadow the live one, and a bootstrap failure returned a 500 on work that had already been saved. "
        "Those are the reasons the dashboard said configured while nothing ran. Fixing them is what makes activation meaningful. "
        "The guardrails are enforced in code rather than promised in a document: every page-editing executor passes through protectedContent, which blocks GoodLeap content until the 24 Dec freeze lifts and permits automated writes to only four columns, so a slug, canonical or robots change is structurally impossible rather than merely discouraged. "
        "The SEO fixer defaults to approval mode because the mode function returns approved_only for an unset, empty or unrecognised value, so the safe state is the default and unattended editing requires a deliberate secret. "
        "That secret was deliberately not added, as instructed, and neither was the outbound flag."
    ),
    "confidence": "measured",
    "verifiedBy": (
        "Reviewed all 19 changed files before merging rather than trusting the commit messages, including the protected-content guard, the internal-only schedule assertion, the executor mode default and the owner-only router middleware. "
        "Confirmed the press-release schedule is outside the agent job list entirely, so activation cannot disable it, and that server/cron/pressRelease.ts is untouched by the diff. "
        "Read the production database directly: schedule_enabled has no override row, so it falls back to the default true, and last_run_week is 2026-W51, the current week, meaning the weekly cycle already ran this week. "
        "Confirmed the GSC credential fallback works in practice by querying Search Console with the configured GA4 service account and receiving real rows, so the missing dedicated GSC secret name does not break the search-console path. "
        "Verified after publish that the homepage, blog, state-law index and admin agent page all return HTTP 200 and the sitemap is unchanged at 109 URLs."
    ),
    "preventsRecurrence": (
        "server/agentSafetyGuards.test.ts asserts that every schedule activation can create or bind is an internal callback, that an outward-facing spec is refused, and that foreign schedules including the press-release job are never updated or removed. "
        "server/agentActivation.test.ts covers the owner-only gate, and server/agents/autopilotExecutorSafety.test.ts covers the freeze and the writable-field allowlist. "
        "The tests fail on the pre-fix behaviour, so a future change that widens what an agent may touch has to break a test rather than slip through."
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
