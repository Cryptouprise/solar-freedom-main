#!/usr/bin/env python3
"""
Make two warning sentences unambiguous so they stop tripping the claim scanner.

WHY
---
Both sentences warn a reader AGAINST withholding payment. Both nevertheless
matched FREE_EQUIPMENT_OR_PAYMENT_CLAIM, which is a CRITICAL rule that blocks
indexability, because the rule matches the bare phrase "stop payments" with only
two negative lookbehinds ("do not", "not to") and one sentence-level exemption
("do not stop" / "not stop payments"). Neither sentence happens to use one of
those exact shapes:

  batch6  "...a legal review can determine your options before you stop payments."
  batch4  "...pursue those options through proper channels, and only stop
           payments if and when you have legal protection to do so."

Neither sentence is wrong. Both are on the correct side of the owner's rule. But
"before you stop payments" and "only stop payments if..." read, in isolation, as
instructions about how to stop paying, and the rule exists because that reading
is the one that matters. The fix is to say the same thing in words that cannot be
misread: keep paying, and let a professional tell you if and when that changes.

The alternative was to widen should_skip() with more exemptions. That was
rejected deliberately: every added exemption is a new way for a real violation to
slip through, and the rule's strictness is what makes it worth having. Rewording
two sentences costs nothing and leaves the guard at full strength.

SAFETY
------
Each replacement is scoped to exactly one record by walking the slug boundaries
of the file, and each anchors on the full unique line. Idempotent.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "client/src/data")

EDITS = [
    (
        "blog-articles-batch6.ts",
        "pink-energy-bankruptcy-homeowners",
        "You may have grounds for relief in certain circumstances, and a legal "
        "review can determine your options before you stop payments.",
        "You may have grounds for relief in certain circumstances, and a legal "
        "review can tell you what those are. Keep making your payments while "
        "you find out, because withholding one is what creates the default.",
    ),
    (
        "blog-articles-batch4.ts",
        "solar-credit-score-fears",
        "The right sequence is: get a contract review, understand your legal "
        "options, pursue those options through proper channels, and only stop "
        "payments if and when you have legal protection to do so.",
        "The right sequence is: get a contract review, understand your legal "
        "options, and pursue those options through the proper channels while "
        "staying current on the payments. If a professional later tells you "
        "that a payment can safely be withheld, that instruction will come from "
        "them in writing, not from a general article.",
    ),
]


def record_spans(src: str):
    hits = [(m.start(), m.group(1))
            for m in re.finditer(r"\bslug:\s*[\"'`]([a-z0-9-]+)[\"'`]", src)]
    spans = []
    for i, (off, slug) in enumerate(hits):
        end = hits[i + 1][0] if i + 1 < len(hits) else len(src)
        spans.append((off, end, slug))
    return spans


def main() -> int:
    changed, already, problems = [], [], []
    writes = {}

    for fname, slug, old, new in EDITS:
        path = os.path.join(DATA, fname)
        src = open(path, encoding="utf-8").read()
        original = src

        spans = record_spans(src)
        span = next((s for s in spans if s[2] == slug), None)
        if span is None:
            problems.append(f"{fname} :: slug not found: {slug}")
            continue

        start, end, _ = span
        body = src[start:end]
        if old in body:
            src = src[:start] + body.replace(old, new, 1) + src[end:]
            changed.append(f"{slug} ({fname})")
        elif new in body:
            already.append(f"{slug} ({fname})")
        else:
            problems.append(f"{fname} :: {slug} :: neither old nor new found")

        if src != original:
            writes[path] = src

    for line in changed:
        print(f"  FIXED   {line}")
    for line in already:
        print(f"  ALREADY {line}")
    for line in problems:
        print(f"  PROBLEM {line}")

    if problems:
        print("\nAborting: unresolved problems, nothing written.")
        return 1

    for path, content in writes.items():
        open(path, "w", encoding="utf-8").write(content)
    print(f"\n{len(changed)} record(s) rewritten across {len(writes)} file(s).")
    if not writes:
        print("Nothing to write (already clean).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
