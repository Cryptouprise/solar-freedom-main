#!/usr/bin/env python3
"""Append change-log entry 77: the GoodLeap 14-day experiment.

This entry is deliberately written as a PENDING measurement. The change log has a
rule that no result may be recorded before its window closes, and
server/changeLog.test.ts enforces it: the outcome fields stay empty and
measureAfter carries the check date.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TS = ROOT / "shared" / "changeLog.ts"
MD = ROOT / "docs" / "CHANGE-LOG.md"

BANNED_GUARD_PREFIXES = (
    "be careful",
    "remember",
    "double-check",
    "review",
    "pay attention",
)

TITLE = "Start the GoodLeap 14-day experiment: answer-first opening, question headings, one image"

E77 = """  {
    date: "2026-12-09",
    title: "Start the GoodLeap 14-day experiment: answer-first opening, question headings, one image",
    class: "SEO",
    changed: [
      "client/src/data/blog-articles-batch9.ts — one answer-first paragraph of 40 words placed above the existing Sound familiar heading, so the page answers before it asks the reader to recognise themselves",
      "client/src/data/blog-articles-batch9.ts — three question-shaped H2s using the exact long multi-part phrasings from the brief, each with an answer, placed directly after The short answer section",
      "client/src/data/blog-articles-batch9.ts — one infographic beside the text, the four document checks, rendered at 800 CSS px and uploaded as goodleap-loan-review-checks_f9466983.png",
      "client/src/data/blog-articles-batch9.ts — a dated comment marks the changed region and states the baseline, the freeze and the KPI, so a later editor can see the experiment without reading this log",
    ],
    evidence:
"Baseline measured over 10 Nov to 8 Dec 2026 from Search Console: 21 clicks, 2,217 impressions, 0.95% CTR, average position 8.0. The page now carries 12 H2s and 1 in-body image where it carried 9 H2s and 0, and the 3 added H2s are the exact question phrasings supplied in the brief. Check date is 24 Dec 2026, which is 14 days after the change.",
    reasoning:
"The brief asked for a controlled test rather than a broad rewrite, so the three edits are the only ones made and the page is frozen for 14 days. The reason for each: an answer-first opening matters because a page that opens with a symptom list makes a reader and an answer engine both work to find the answer, and the December core update is expected to reward pages that answer longer and more complex questions directly; question-shaped H2s matter because the queries this page receives are long and multi-part, and a heading that matches the query phrasing gives both a reader and a retrieval system an unambiguous match to lift; and an image beside the text is what the current AI-search guidance asks for and what the owner has asked for repeatedly. The freeze is the part that makes the test worth running at all. Stacking a second change on top before the window closes would make the result unattributable, which is the mistake this log exists to prevent. No ranking, traffic or appointment improvement is claimed here: the baseline is recorded, the change is recorded, and the outcome is left empty until the check date.",
    confidence: "reasoned",
    verifiedBy:
"node scripts/verify-parse.mjs reporting parsed OK posts=197 after the edit; npx tsc --noEmit clean; a section-order check confirming the answer-first paragraph precedes the Sound familiar heading and the 3 question H2s follow The short answer; node scripts/render-infographic.mjs reporting the image at 1600x1544px with the smallest text at 10.1px in the real 623px container",
    preventsRecurrence:
"A dated comment inside the article marks the changed region with the baseline, the freeze end date and the KPI, so a future editor sees that this page is mid-experiment before touching it, and the change-log entry carries measureAfter so the admin view reports it as pending rather than as a result.",
    measureAfter: "2026-12-24",
  },
"""

MD_NEW = (
    f"## 2026-12-09 — {TITLE}\n\n"
    "**Class:** SEO  \n"
    "**Confidence:** pending\n\n"
    "**Changed:**\n"
    "- `client/src/data/blog-articles-batch9.ts` — one answer-first paragraph of 40 words placed above the existing `Sound familiar` heading, so the page answers before it asks the reader to recognise themselves\n"
    "- `client/src/data/blog-articles-batch9.ts` — three question-shaped H2s using the exact long multi-part phrasings from the brief, each with an answer, placed directly after `The short answer` section\n"
    "- `client/src/data/blog-articles-batch9.ts` — one infographic beside the text, the four document checks, rendered at 800 CSS px and uploaded as `goodleap-loan-review-checks_f9466983.png`\n"
    "- `client/src/data/blog-articles-batch9.ts` — a dated comment marks the changed region and states the baseline, the freeze and the KPI, so a later editor can see the experiment without reading this log\n\n"
    "**Why:** Baseline measured over 10 Nov to 8 Dec 2026 from Search Console: 21 clicks, 2,217 impressions, 0.95% CTR, average position 8.0. The page now carries 12 H2s and 1 in-body image where it carried 9 H2s and 0, and the 3 added H2s are the exact question phrasings supplied in the brief. Check date is 24 Dec 2026, which is 14 days after the change. The brief asked for a controlled test rather than a broad rewrite, so the three edits are the only ones made and the page is frozen for 14 days. The reason for each: an answer-first opening matters because a page that opens with a symptom list makes a reader and an answer engine both work to find the answer, and the December core update is expected to reward pages that answer longer and more complex questions directly; question-shaped H2s matter because the queries this page receives are long and multi-part, and a heading that matches the query phrasing gives both a reader and a retrieval system an unambiguous match to lift; and an image beside the text is what the current AI-search guidance asks for and what the owner has asked for repeatedly. The freeze is the part that makes the test worth running at all. Stacking a second change on top before the window closes would make the result unattributable, which is the mistake this log exists to prevent. No ranking, traffic or appointment improvement is claimed here: the baseline is recorded, the change is recorded, and the outcome is left empty until the check date.\n\n"
    "**Verified:** `node scripts/verify-parse.mjs` reporting parsed OK posts=197 after the edit; `npx tsc --noEmit` clean; a section-order check confirming the answer-first paragraph precedes the `Sound familiar` heading and the 3 question H2s follow `The short answer`; `node scripts/render-infographic.mjs` reporting the image at 1600x1544px with the smallest text at 10.1px in the real 623px container\n\n"
    "**Recurrence guard:** A dated comment inside the article marks the changed region with the baseline, the freeze end date and the KPI, so a future editor sees that this page is mid-experiment before touching it, and the change-log entry carries `measureAfter` so the admin view reports it as pending rather than as a result.\n\n"
    "**Measure after:** 2026-12-24\n\n"
    "---\n\n"
)

MD_LABELS = ("**Class:**", "**Changed:**", "**Why:**", "**Verified:**")


def field(block: str, name: str) -> str:
    m = re.search(rf'\n\s*{name}:\s*\n?"(.*?)",\n', block, re.S)
    return m.group(1).strip() if m else ""


def main() -> int:
    ts = TS.read_text(encoding="utf-8")
    md = MD.read_text(encoding="utf-8")

    errs: list[str] = []
    if len(field(E77, "title")) >= 120:
        errs.append("title too long")
    ev = field(E77, "evidence")
    if not re.search(r"\d", ev):
        errs.append("evidence contains no number")
    if not re.search(r"\b\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s+\d{4}\b", ev):
        errs.append("evidence contains no date")
    if len(field(E77, "reasoning")) <= 80:
        errs.append("reasoning too short")
    guard = field(E77, "preventsRecurrence")
    if len(guard) <= 40:
        errs.append(f"preventsRecurrence is {len(guard)} chars, needs > 40")
    elif guard.lower().startswith(BANNED_GUARD_PREFIXES):
        errs.append("preventsRecurrence starts with a banned phrase")
    for line in E77.splitlines():
        s = line.strip()
        if s.startswith('"') and s.endswith('",') and '"' in s[1:-2]:
            errs.append("a field value contains an unescaped double quote")
    for lab in MD_LABELS:
        if MD_NEW.count(lab) != 1:
            errs.append(f"markdown mirror: {lab} appears {MD_NEW.count(lab)} times, expected 1")

    if errs:
        print("ABORT: entry 77 does not satisfy the change-log rules")
        for e in errs:
            print("  -", e)
        return 1

    if TITLE in ts:
        print("SKIP: entry 77 already present in the TS log")
    else:
        anchor = ts.rfind("\n];\n")
        if anchor == -1:
            print("ABORT: could not find the array close anchor")
            return 1
        ts = ts[:anchor] + "\n" + E77 + ts[anchor:]
        TS.write_text(ts, encoding="utf-8")
        print("OK: appended entry 77")

    if TITLE in md:
        print("SKIP: markdown mirror already updated")
        return 0

    marker = md.find("\n## ")
    if marker == -1:
        print("ABORT: could not find the first markdown section heading")
        return 1
    md = md[: marker + 1] + MD_NEW + md[marker + 1 :]
    MD.write_text(md, encoding="utf-8")
    print("OK: markdown mirror updated (newest first)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
