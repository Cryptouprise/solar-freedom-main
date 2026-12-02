#!/usr/bin/env python3
"""Append the change-log entry for the priority-brand article expansion."""
from pathlib import Path
import re

ENTRIES = [
    {
        "date": "2026-12-02",
        "title": "Rewrote the three priority-brand articles from stubs and corrected a warranty page about a company that is gone",
        "class": "content",
        "changed": [
            "client/src/data/blog-articles-batch8.ts — palmetto-solar-complaints expanded from 193 to 593 body words with 7 h2 sections, loanpal-solar-loan-complaints from 147 to 411 words with 5 h2, and freedom-forever-warranty-problems from 189 to 377 words with 5 h2, all three now carrying sourced stat-blocks, lists and callouts",
            "client/src/data/blog-articles-batch8.ts — the Freedom Forever warranty article was corrected rather than merely expanded, because its premise was no longer true: it advised escalating through the company, which became impossible on 7 August 2026 when the cases converted to Chapter 7",
            "Titles and excerpts rewritten on all three: the Freedom Forever title promised How to Escalate and Get Results, which the company can no longer deliver, and the Loanpal title repeated the GoodLeap page's fee framing on the same entity",
            "shared/page-meta-keywords.json — three entries added, taking the registry from 45 to 48 and blog coverage from 14 to 17; none of the three priority-brand articles had a keywords tag before",
        ],
        "evidence": "Measured 2 Dec 2026 from the parsed article objects. Before: loanpal-solar-loan-complaints 147 body words with 2 h2 and 0 visuals, freedom-forever-warranty-problems 189 words with 1 h2 and 0 visuals, palmetto-solar-complaints 193 words with 1 h2 and 0 visuals. After: 411, 377 and 593 words respectively, with 5, 5 and 7 h2 sections and no paragraph run longer than 2. All three had also declared the dead relatedSlug solar-contract-red-flags-and-scams, so their related block was being padded with an unrelated article. Search Console for 4 Nov to 1 Dec 2026 shows these three pages receiving zero impressions across 481 measured queries, while the sibling goodleap-solar-loan-cancellation-hidden-fees-2026 page received 416 impressions across 59 queries and 124 Sunrun queries produced 1,163 impressions. Build pre-rendered 583 pages, 101 test files passed with 945 tests and 3 skipped, trust governance audit passed.",
        "reasoning": "The owner named his top commercial priority on 2 December 2026 as Freedom Forever, Pink Energy and homeowners still paying a LoanPal loan, and those exact articles were the three thinnest brand pages on the site. A 147-word page cannot rank for a brand query and cannot carry a reader through a journey, so the pages existed without doing either of their two jobs. Two of the three needed a factual correction rather than an expansion, which is the more important finding. The Freedom Forever warranty article was written as though the company still dispatches technicians; it converted to Chapter 7 on 7 August 2026 and the general claim bar date of 16 October 2026 has passed, so its central advice had become impossible to follow. The Loanpal article was framed as though Loanpal were a failed lender, when in fact Loanpal rebranded to GoodLeap in June 2021 and the accounts are live, which means the reader's actual next step is a GoodLeap payoff request rather than a complaint against a defunct company. The Palmetto article needed the LightReach subscription separated from the financed purchase, because the exit path differs and nearly all published coverage of Palmetto blurs the two. Every factual claim added is sourced and dated in the text, and each article states plainly that a dispute does not pause a payment obligation, which is the standing instruction from the owner on 2 December 2026.",
        "confidence": "measured",
        "verifiedBy": "scripts/load-articles.mjs reporting the before and after word, heading and visual counts for each of the three slugs, a passing cityKeywordCoverage test over the enlarged keyword registry, and the full gate: tsc clean, 583 pages built, 945 tests passed across 101 files, trust governance audit passed",
        "preventsRecurrence": "Every claim in the three rewritten articles carries a source and a date in the body text, so a future author expanding a company page starts from the dated public record rather than from the previous article's assumptions, which is how the Freedom Forever page came to describe a company that had already stopped operating.",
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
assert not any(e["preventsRecurrence"].lower().startswith(x) for e in ENTRIES for x in ("be careful", "remember", "double-check", "review", "pay attention")), "preventsRecurrence starts with a banned phrase"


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
