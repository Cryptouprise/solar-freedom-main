#!/usr/bin/env python3
"""Append the change-log entry for the database article precedence fix."""
from pathlib import Path
import re

ENTRIES = [
    {
        "date": "2026-12-02",
        "title": "Stopped stale database rows from hiding current articles",
        "class": "defect",
        "changed": [
            "shared/articlePrecedence.ts — new, defines the single precedence rule: a blogPosts row replaces the static article only when the slug is in APPROVED_DB_OVERRIDES, which is empty today because every shadowing row is a pre-rebuild import",
            "client/src/pages/BlogPost.tsx — the article page now asks that rule before using a database post, so the page agrees with the blog list, which already preferred the static article",
            "server/articlePrecedence.test.ts — new, six tests that assert the rule in both directions and check it against the measured overlap rather than a hand-written list",
        ],
        "evidence": "Measured 2 Dec 2026 by rendering each page and comparing it with its prerendered HTML. Eleven indexable articles existed in both the blogPosts table and the static data files, and the database row won. The rows were 29 to 68 percent of the static article length: adt-solar-complaints 4169 of 14215 characters, tesla-solar-solarcity-complaints-cancel-2026 4041 of 11598, sunrun-solar-contract-cancellation-2026 5926 of 14398. On blue-raven-solar-complaints the live page rendered 0 of the 8 headings that its built page contained, and 57 paragraphs with no heading at all. After the change all five pages tested render every heading: blue-raven 0 to 8 of 8, adt-solar-complaints 7 to 12 of 12, sunrun-solar-contract-cancellation-2026 7 to 9 of 9. Injection proof: restoring the pre-fix condition failed 1 test, removing it returned 6 passed.",
        "reasoning": "This is the single largest defect found in the session, and it explains a complaint the owner has made repeatedly about articles reading as an undifferentiated wall. The page was not rendering the article at all in those cases. It was rendering a shorter import from July and August that had never been rebuilt, so every improvement made to those eleven articles since then was invisible to readers while the prerendered HTML that Google indexes held the current text. That also explains why the customer and the crawler disagreed. The first fix attempt compared dates, on the theory that a database row should win only when it is newer, and the measurement killed it: all eleven shadowing rows carry the identical updatedAt of 2026-11-26 05:22:51, which is one bulk write rather than eleven editorial decisions, and it is later than every static publishDate. A timestamp cannot tell a real edit from a stale re-import, so that rule would have preserved the bug while looking principled. An explicit approval list is the honest version, because a database override is an editorial act and should be recorded as one. The default is static-wins because the static files are the primary authoring surface and the blog list already worked that way.",
        "confidence": "measured",
        "verifiedBy": "scripts/diag-prerender-vs-live.mjs reporting every static heading present in the live DOM after the change, scripts/diag-db-shadowing.mjs reporting the overlap and the size ratios, and server/articlePrecedence.test.ts passing 6 of 6 with a recorded injection failure",
        "preventsRecurrence": "server/articlePrecedence.test.ts fails if an unapproved database row would shadow a static article, and scripts/diag-prerender-vs-live.mjs compares the live page against its prerendered HTML so any future divergence between what a crawler indexes and what a customer sees is visible in one command.",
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
