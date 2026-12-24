#!/usr/bin/env python3
"""Append the change-log entry for the first-party track-record removal.

Schema facts already established this session and reused here:
  * `evidence` and `reasoning` are STRINGS, not arrays.
  * The Markdown mirror must carry the literal labels **Changed:**, **Why:**
    and **Verified:**.
  * Any `class` already appearing more than once REQUIRES a
    `preventsRecurrence` on the new entry. `content` and `defect` both recur.
  * No bare double-quote characters inside any string value.
"""
from pathlib import Path
import re

ENTRIES = [
    {
        "date": "2026-12-02",
        "title": "Removed an unsourced first-party track record from an indexable article",
        "class": "defect",
        "changed": [
            "client/src/data/blog-articles-batch6.ts — replaced the sentence We have helped countless people navigate the complexities of solar contract cancellation in solar-contract-regret-what-to-do with a statement of what the site actually publishes, and removed the phantom community-of-homeowners clause from the same paragraph",
            "client/src/data/blog-articles-batch6.ts, blog-articles-batch7.ts, blog-articles-batch10.ts — replaced the same class of claim in seven further records that are currently noindex but are one eligibility edit away from being public",
            "server/firstPartyClaims.test.ts — added a ninth pattern covering the unquantified form of the claim, which every one of the eight existing patterns missed because all eight require a digit",
            "scripts/fix-1202-first-party-track-record.py — new, scopes every replacement to exactly one record by walking the slug boundaries of the file, and is idempotent",
            "scripts/calibrate-first-party-pattern.mjs — new, reads the live pattern out of the test file and asserts it against 14 strings that must fire and 19 that must not",
        ],
        "evidence": "Measured 2 Dec 2026: indexing 15 articles turned scripts/audit/verify-1202-batch.mjs check 6 red on exactly one page, blog/solar-contract-regret-what-to-do, which had served the sentence We have helped countless people navigate the complexities of solar contract cancellation since it was written. A sweep of all 61 indexable articles found 1 instance and 7 further instances in noindex records. The strengthened guard was calibrated against 14 must-fire strings and 19 must-not-fire strings and passed 33 of 33. Injection proof recorded the same day: restoring the pre-fix string into the source turned 2 tests red, naming both the source file and the built page, and removing it returned the file to 6 passed.",
        "reasoning": "The page was noindex until today, and that is the entire reason no guard had ever seen it: the batch audit skips noindex pages by design, and the source-level guard requires a digit in every one of its patterns, so the unquantified forms, helped countless and helped thousands, slipped past both. The moment the article became indexable the claim became a live promise with no source anywhere in the repository, on a site whose own how-it-works page states it is not a law firm, which makes a checkable track record the single most damaging thing an attorney or a sharp homeowner can find. The seven noindex siblings were fixed in the same pass rather than left alone, because each one is a single eligibility edit away from publishing the same defect and the cost of fixing them now is a string replacement while the cost of discovering them later is the same failure again. The new pattern is anchored on a first-person subject rather than on a volume word, and that distinction is deliberate: thousands of homeowners across the country are in the same boat is a statement about the market that appears legitimately in dozens of articles, while we have helped thousands of homeowners is a claim about us, so the discriminator has to be who is speaking and not how many are mentioned.",
        "confidence": "measured",
        "verifiedBy": "scripts/audit/verify-1202-batch.mjs back to 22 of 22 checks, npx vitest run returning 99 files and 933 passed, node scripts/calibrate-first-party-pattern.mjs passing 33 of 33, and a recorded injection that failed 2 tests before the string was removed",
        "preventsRecurrence": "server/firstPartyClaims.test.ts now catches the unquantified first-person track record in both the source files and the built output, and scripts/calibrate-first-party-pattern.mjs fails if the pattern ever stops catching the eight exact pre-fix strings or starts firing on a legitimate third-party market statement.",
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


def ts_str(text: str, indent: str = "    ") -> str:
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
anchor = "\n];\n"
idx = ts.rfind(anchor)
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
