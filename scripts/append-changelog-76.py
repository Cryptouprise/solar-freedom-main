#!/usr/bin/env python3
"""Append change-log entry 76: the FAQ cap and the duplicate-event guard."""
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

TITLE = "Raise the FAQ cap to 10 and add a guard against two articles on one event"

E76 = """  {
    date: "2026-12-09",
    title: "Raise the FAQ cap to 10 and add a guard against two articles on one event",
    class: "SEO",
    changed: [
      "shared/faq-policy.json — maxRenderedItems raised from 8 to 10, with the measurement and the reason recorded in _history",
      "server/internalLinks.test.ts — added a 6th test that fails when two indexable articles share an event-specific slug token, plus a 7th that fails when a recorded overlap stops colliding so the allowance list cannot go stale",
      "server/internalLinks.test.ts — KNOWN_TOKEN_OVERLAPS records 5 pre-existing token collisions found by the new check, 3 of them one real escalator-clause pair that is queued for consolidation",
    ],
    evidence:
"Measured 9 Dec 2026 across all 192 articles: FAQ counts were 10 items x1, 8 x5, 7 x6, 6 x12, 5 x14, 4 x27, 3 x90, 2 x14, 1 x23, so exactly 1 article exceeded the old cap of 8 and the change alters rendering on 1 page only. The first run of the new slug-token check found 5 collisions among the 68 indexable articles, of which 3 tokens describe one genuine pair: solar-contract-escalator-clause-explained-how-to-fight-it, which holds 8 inbound links, and solar-escalator-clause-what-it-is-how-to-fight, which holds 0.",
    reasoning:
"The FAQ failure was real and would have shipped: the merged Solar Negotiators page carries 10 questions, and with the cap at 8 the pre-render shell would have emitted FAQPage markup for 10 while the rendered page showed 8, which is the exact structured-data violation PR #58 caused on 23 pages and that faqParity.test.ts exists to catch. Raising the cap was chosen over cutting 2 questions because the measurement shows the change is bounded to 1 page, because the owner has asked repeatedly for swarming FAQs on every article, and because the FAQ section renders as collapsed accordions so the wall-of-text concern that first set the cap does not apply. The duplicate guard is the more important half: the Solar Negotiators collision happened because two agents wrote the same page with entirely different slugs, so any check based on slugs would have caught nothing, while the shared subject token is what actually identifies the overlap. The guard is a ratchet rather than a hard block because 5 collisions already existed before it, and silently failing the suite on pre-existing conditions would have made the whole check easy to delete rather than act on.",
    confidence: "measured",
    verifiedBy:
"npx vitest run server/faqParity.test.ts reporting 8 tests passing after the cap change; the same suite failing with the exact message about the 10-item array before it; npx vitest run server/internalLinks.test.ts reporting 7 tests passing; injection proof by adding solar-negotiators-bankruptcy back to blogSlugs, which failed both the hub-coverage test and the new token test naming the negotiators token, then passed again once removed; the distribution scan over 192 articles",
    preventsRecurrence:
"faqParity.test.ts already holds both the client and the pre-render shell to one number in shared/faq-policy.json, so the cap cannot be raised on one side only, and the new token test fails on any future pair of indexable articles that share an event-specific slug token unless the overlap is recorded with a reason.",
    measureAfter: "2027-01-09",
  },
"""

MD_NEW = (
    f"## 2026-12-09 — {TITLE}\n\n"
    "**Class:** SEO  \n"
    "**Confidence:** measured\n\n"
    "**Changed:**\n"
    "- `shared/faq-policy.json` — `maxRenderedItems` raised from 8 to 10, with the measurement and the reason recorded in `_history`\n"
    "- `server/internalLinks.test.ts` — added a 6th test that fails when two indexable articles share an event-specific slug token, plus a 7th that fails when a recorded overlap stops colliding so the allowance list cannot go stale\n"
    "- `server/internalLinks.test.ts` — `KNOWN_TOKEN_OVERLAPS` records 5 pre-existing token collisions found by the new check, 3 of them one real escalator-clause pair that is queued for consolidation\n\n"
    "**Why:** Measured 9 Dec 2026 across all 192 articles: FAQ counts were 10 items x1, 8 x5, 7 x6, 6 x12, 5 x14, 4 x27, 3 x90, 2 x14, 1 x23, so exactly 1 article exceeded the old cap of 8 and the change alters rendering on 1 page only. The first run of the new slug-token check found 5 collisions among the 68 indexable articles, of which 3 tokens describe one genuine pair: `solar-contract-escalator-clause-explained-how-to-fight-it`, which holds 8 inbound links, and `solar-escalator-clause-what-it-is-how-to-fight`, which holds 0. The FAQ failure was real and would have shipped: the merged Solar Negotiators page carries 10 questions, and with the cap at 8 the pre-render shell would have emitted FAQPage markup for 10 while the rendered page showed 8, which is the exact structured-data violation PR #58 caused on 23 pages and that `faqParity.test.ts` exists to catch. Raising the cap was chosen over cutting 2 questions because the measurement shows the change is bounded to 1 page, because the owner has asked repeatedly for swarming FAQs on every article, and because the FAQ section renders as collapsed accordions so the wall-of-text concern that first set the cap does not apply. The duplicate guard is the more important half: the Solar Negotiators collision happened because two agents wrote the same page with entirely different slugs, so any check based on slugs would have caught nothing, while the shared subject token is what actually identifies the overlap. The guard is a ratchet rather than a hard block because 5 collisions already existed before it, and silently failing the suite on pre-existing conditions would have made the whole check easy to delete rather than act on.\n\n"
    "**Verified:** `npx vitest run server/faqParity.test.ts` reporting 8 tests passing after the cap change; the same suite failing with the exact message about the 10-item array before it; `npx vitest run server/internalLinks.test.ts` reporting 7 tests passing; injection proof by adding `solar-negotiators-bankruptcy` back to `blogSlugs`, which failed both the hub-coverage test and the new token test naming the negotiators token, then passed again once removed; the distribution scan over 192 articles\n\n"
    "**Recurrence guard:** `faqParity.test.ts` already holds both the client and the pre-render shell to one number in `shared/faq-policy.json`, so the cap cannot be raised on one side only, and the new token test fails on any future pair of indexable articles that share an event-specific slug token unless the overlap is recorded with a reason.\n\n"
    "**Measure after:** 2027-01-09\n\n"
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
    if len(field(E76, "title")) >= 120:
        errs.append("title too long")
    ev = field(E76, "evidence")
    if not re.search(r"\d", ev):
        errs.append("evidence contains no number")
    if not re.search(r"\b\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s+\d{4}\b", ev):
        errs.append("evidence contains no date")
    if len(field(E76, "reasoning")) <= 80:
        errs.append("reasoning too short")
    guard = field(E76, "preventsRecurrence")
    if len(guard) <= 40:
        errs.append(f"preventsRecurrence is {len(guard)} chars, needs > 40")
    elif guard.lower().startswith(BANNED_GUARD_PREFIXES):
        errs.append("preventsRecurrence starts with a banned phrase")
    for line in E76.splitlines():
        s = line.strip()
        if s.startswith('"') and s.endswith('",') and '"' in s[1:-2]:
            errs.append("a field value contains an unescaped double quote")
    for lab in MD_LABELS:
        if MD_NEW.count(lab) != 1:
            errs.append(f"markdown mirror: {lab} appears {MD_NEW.count(lab)} times, expected 1")

    if errs:
        print("ABORT: entry 76 does not satisfy the change-log rules")
        for e in errs:
            print("  -", e)
        return 1

    if TITLE in ts:
        print("SKIP: entry 76 already present in the TS log")
    else:
        anchor = ts.rfind("\n];\n")
        if anchor == -1:
            print("ABORT: could not find the array close anchor")
            return 1
        ts = ts[:anchor] + "\n" + E76 + ts[anchor:]
        TS.write_text(ts, encoding="utf-8")
        print("OK: appended entry 76")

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
