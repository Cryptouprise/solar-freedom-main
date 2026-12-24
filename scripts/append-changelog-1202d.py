#!/usr/bin/env python3
"""Append the change-log entry for the six priority-company articles."""
from pathlib import Path
import re

ENTRIES = [
    {
        "date": "2026-12-02",
        "title": "Indexed six articles covering the owner's priority companies",
        "class": "SEO",
        "changed": [
            "shared/index-eligibility.json — added pink-energy-bankruptcy-what-customers-can-do, pink-energy-bankruptcy-homeowners, loanpal-solar-loan-complaints, palmetto-solar-complaints, freedom-forever-warranty-problems and solar-credit-score-fears, taking blogSlugs from 61 to 67 and the sitemap from 101 to 107 URLs",
            "client/src/data/blog-articles-batch6.ts and blog-articles-batch4.ts — reworded two sentences that warned against withholding payment but still tripped the stop-payment rule, so the warning now says keep paying until a professional says otherwise",
            "client/src/data/blog-articles-batch8.ts and blog-articles-batch11.ts — shortened two metaTitles that were over the 70-character cap, repaired two metaDescriptions that ended mid-phrase, removed stop-paying phrasing from a third description, and repaired a sentence break followed by a lowercase word in the Palmetto excerpt",
            "scripts/assess-priority-articles.py — new, assesses named noindex candidates against their BUILT HTML using the live scanner rules, closing the gap where a page is invisible to the claim scanner until the moment it becomes indexable",
            "scripts/fix-1202-stop-payment-wording.py and scripts/fix-1202-priority-metas.py — new, both slug-scoped and idempotent",
        ],
        "evidence": "Measured 2 Dec 2026: indexing the six articles took blogSlugs from 61 to 67 and the sitemap from 101 to 107 URLs, and all six now ship robots=index in the built output. Running the live claim scanner against their rendered HTML returns 0 critical and 0 high findings on all six. The newly in-scope pages turned four guards red before the fixes: two metaTitles over the 70-character cap at 76 and 81 characters, and two metaDescriptions ending mid-phrase. Validation after the fixes: TypeScript clean, 99 test files and 933 passed, trust governance audit passed, batch audit 22 of 22 checks.",
        "reasoning": "The owner named Freedom Forever, Pink Energy and LoanPal as the clients he actually wants, and said he wants to get beyond the same four or five pages the site always talks about. Pink Energy and LoanPal had zero indexable articles despite the material already existing at 2,300 to 2,500 words for the two Pink Energy pieces, so the highest-value move available was to get that existing work in front of readers rather than write anything new. Indexing them immediately surfaced four defects that no guard had ever evaluated, because a noindex page is skipped by the batch audit and the claim scanner only reads the sitemap -- the same blind spot that hid the unsourced track record earlier today, now confirmed as a general property rather than a one-off. Two of the fixes are worth naming: the 70-character fitter did not simply trim the two long titles, it dropped the trailing brand suffix and produced a shipped title matching no authored metaTitle at all, which is exactly why the existing guard asserts an exact match rather than a prefix; and two descriptions mentioning the FTC Holder Rule read as instructions to stop paying, so they were reworded to describe what the rule actually does. Widening the scanner exemption list was considered and rejected, because every added exemption is a new way for a real violation to pass, and rewording two sentences costs nothing while leaving the guard at full strength.",
        "confidence": "measured",
        "verifiedBy": "node scripts/audit/verify-1202-batch.mjs returning 22 of 22, npx vitest run returning 99 files and 933 passed, and scripts/assess-priority-articles.py reporting 0 critical and 0 high findings across all six rendered pages",
        "preventsRecurrence": "scripts/assess-priority-articles.py runs the live scanner rules against named candidates before they are indexed, so a page can no longer hide a critical finding behind its noindex status, and both fix scripts refuse to write when an anchor is ambiguous.",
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
