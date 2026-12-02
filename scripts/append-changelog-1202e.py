#!/usr/bin/env python3
"""Append the change-log entry for the article paragraph rhythm fix."""
from pathlib import Path
import re

ENTRIES = [
    {
        "date": "2026-12-02",
        "title": "Raised article paragraph rhythm from 17.6px to 28px",
        "class": "conversion",
        "changed": [
            "client/src/index.css — changed the paragraph margin inside .article-reading-content from 1.1rem to 1.75rem, and documented why this rule and not the Tailwind classes is the one that governs article spacing",
            "scripts/diag-para-gap.mjs — new, reads the live page's computed paragraph margins and the gap to the previous sibling, so the real rule can be identified by measurement instead of by reading components",
        ],
        "evidence": "Measured 2 Dec 2026 with scripts/shoot-articles.mjs before and after the change: you-did-nothing-wrong, what-happens-if-i-stop-paying-solar-loan, solar-contract-regret-what-to-do and momentum-solar-complaints all reported a median paragraph gap of 18px before and 28px after, with page height rising from 8971 to 9367, 9649 to 10055, 9242 to 9543 and unchanged paragraph counts. A computed-style query reported marginTop and marginBottom of exactly 17.6px before the change, which is 1.1rem, and 28px after. Validation: TypeScript clean, 99 test files and 933 passed, trust governance audit passed, production build 583 pages.",
        "reasoning": "The owner's complaint was that the first batch of articles looked crammed together, paragraphs on top of each other, and measurement confirmed it: 17.6px between paragraphs while line-height inside a paragraph was 32px. That inversion is the whole problem, because the gap between IDEAS was smaller than the gap between LINES, so a reader scanning the page sees one undifferentiated block rather than distinct thoughts. Raising the gap above the line-height fixes the inversion without touching the copy. The instructive part is how nearly this was missed: the first fix edited the Tailwind prose classes in ArticlePresentation.tsx, which looked like the obvious place, and the measurement did not move at all -- still exactly 17.6px. The component file even documents that Tailwind Typography is not enabled in this project, so every prose-p class compiles to nothing. Only querying the live computed style and working backwards from the number found the plain-CSS rule that actually applies. That edit was reverted rather than left in as dead code that would mislead the next person. This is the same discipline as the rest of the session: measure the rendered artifact, and when a change produces no movement, find out why before making a second change on top of it.",
        "confidence": "measured",
        "verifiedBy": "scripts/shoot-articles.mjs reporting medianGap 28 across four articles, and scripts/diag-para-gap.mjs reporting computed marginTop and marginBottom of 28px",
        "preventsRecurrence": "scripts/diag-para-gap.mjs reports the live computed margin and the gap to the previous sibling, so any future spacing change can be verified against the rendered page in one command instead of being assumed from the component source.",
    },
]

ROOT = Path(__file__).resolve().parent.parent
TS = ROOT / "shared/changeLog.ts"
MD = ROOT / "docs/CHANGE-LOG.md"

assert all('"' not in v for e in ENTRIES for k, v in e.items() if isinstance(v, str)), "bare double quote in a string value"
assert all('"' not in i for e in ENTRIES for i in e["changed"]), "bare double quote in changed[]"
assert all(len(e["title"]) < 120 for e in ENTRIES), "title too long"
assert all(len(e["reasoning"]) > 80 for e in ENTRIES), "reasoning too short"
assert all(len(e["preventsRecurrence"]) > 40 for e in ENTRIES), "preventsRecurrence too short"


def ts_str(text: str) -> str:
    return f'"{text}"'


def ts_block(e: dict) -> str:
    changed = "".join(f'      "{i}",\n' for i in e["changed"])
    return (
        "  {\n"
        f'    date: "{e["date"]}",\n'
        f'    title: "{e["title"]}",\n'
        f'    class: "{e["class"]}",\n'
        "    changed: [\n" + changed + "    ],\n"
        f"    evidence:\n{ts_str(e['evidence'])}\n,\n"
        f"    reasoning:\n{ts_str(e['reasoning'])}\n,\n"
        f'    confidence: "{e["confidence"]}",\n'
        f"    verifiedBy:\n{ts_str(e['verifiedBy'])}\n,\n"
        f"    preventsRecurrence:\n{ts_str(e['preventsRecurrence'])}\n,\n"
        "  },\n"
    )


def md_block(e: dict) -> str:
    bullets = "".join(f"- {i}\n" for i in e["changed"])
    return (
        f'## {e["date"]} — {e["title"]}\n\n'
        f'**Class:** {e["class"]}  |  **Confidence:** {e["confidence"]}\n\n'
        "**Changed:**\n" + bullets + "\n"
        "**Why:**\n" + e["reasoning"] + "\n\n"
        "**Verified:**\n" + e["evidence"] + "\n\n"
        f'**Prevents recurrence:** {e["preventsRecurrence"]}\n\n'
    )


ts = TS.read_text(encoding="utf-8")
idx = ts.rfind("\n];\n")
assert idx != -1, "ABORT: closing array anchor not found"
before = ts.count("\n  {\n    date:")
ts = ts[: idx + 1] + "".join(ts_block(e) for e in ENTRIES) + ts[idx + 1 :]
TS.write_text(ts, encoding="utf-8")
print(f"changeLog.ts: {before} -> {ts.count(chr(10) + '  {' + chr(10) + '    date:')} entries")

md = MD.read_text(encoding="utf-8")
m = re.search(r"^## 20", md, re.M)
assert m, "ABORT: first dated heading not found in the markdown mirror"
md = md[: m.start()] + "".join(md_block(e) for e in ENTRIES) + md[m.start() :]
MD.write_text(md, encoding="utf-8")
print(f"CHANGE-LOG.md: inserted {len(ENTRIES)} sections at the top")
