#!/usr/bin/env python3
"""Append the change-log entry for the dead related-slug fix."""
from pathlib import Path
import re

ENTRIES = [
    {
        "date": "2026-12-02",
        "title": "Replaced every dead related-article link, which had been silently swapping readers next steps",
        "class": "defect",
        "changed": [
            "client/src/data/blog-articles-batch8.ts and blog-articles-batch19.ts — 29 lines replaced so the eleven indexable articles that pointed at solar-contract-red-flags-and-scams, solar-lien-removal and selling-house-with-solar now point at real indexable pages",
            "client/src/data/blog-articles-batch12.ts, batch13.ts and blog-extra.ts — six further replacements closing the same defect in noindex articles",
            "client/src/data/blog-articles-batch9.ts — the GoodLeap cancellation article declared only two related slugs, which guaranteed one padded slot; a genuine third was added",
            "server/relatedSlugsResolve.test.ts — new, three tests that fail if any relatedSlug stops resolving, if any of the three known-dead slugs is reintroduced, or if an indexable article declares fewer than three",
            "scripts/audit-all-dead-related.mjs and scripts/audit-related-filler.mjs — new, report dead links and measure how much of each related block is positional filler",
        ],
        "evidence": "Measured 2 Dec 2026 by loading the parsed article objects rather than scanning source text. Across the 67 indexable articles the renderer produced 201 related slots and 13 of them (6.5%) were filled by positional fallback rather than a chosen link. solar-contract-red-flags-and-scams was declared by 11 indexable articles including loanpal-solar-loan-complaints, palmetto-solar-complaints and freedom-forever-warranty-problems; solar-lien-removal and selling-house-with-solar were each declared once, by selling-las-vegas-home-with-solar-lease-or-loan. None of the three is defined anywhere in the repository, and /blog/solar-lien-removal and /blog/selling-house-with-solar both returned HTTP 404 while solar-contract-red-flags-and-scams returned a 301 to an unrelated page. A guard test then revealed seven more in noindex articles. After both passes: 0 dead relatedSlugs across all 196 posts, and 0 filler slots out of 201. The guard test failed 2 of 3 before the fix and passes 3 of 3 after, which is the injection proof.",
        "reasoning": "This was invisible because getRelatedPosts filters unresolved slugs out, so nothing ever rendered a broken link. What it did instead was pad the shortfall from the top of the blogPosts array, which is positional rather than topical. A dead relatedSlug therefore did not look like a defect; it looked like an unrelated article appearing as the readers next step on a page about their specific situation. That is the worst possible failure for an article whose whole purpose is to carry a reader one step along a journey, and it is a direct cause of the owners complaint that the site keeps showing him the same few pages. The padding is not random: how-to-get-out-of-a-solar-contract occupies 36 of the 201 slots, and 42 of the 67 indexable articles appear in no related block at all. Fixing the links moves those slots onto pages that answer the readers next question and gives the neglected articles their first internal link equity.",
        "confidence": "measured",
        "verifiedBy": "scripts/audit-all-dead-related.mjs reporting 0 dead relatedSlugs across the whole library, scripts/audit-related-filler.mjs reporting 0 of 201 slots filled by fallback, and server/relatedSlugsResolve.test.ts passing 3 of 3 after failing 2 of 3 against the pre-fix data",
        "preventsRecurrence": "server/relatedSlugsResolve.test.ts fails the build if any relatedSlug stops resolving, names the three slugs that shipped dead so a reintroduction is explained rather than merely counted, and requires every indexable article to declare at least the three related slugs the renderer asks for so a padded slot cannot reappear unnoticed.",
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
