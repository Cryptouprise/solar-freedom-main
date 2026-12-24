#!/usr/bin/env python3
"""Add the first inbound internal links to the new Solar Negotiators article.

WHY
---
A brand-new article with no inbound links is an orphan, and an orphan gets no
internal link equity, no reader path in, and far less recrawling. The previous
block measured this exact defect across the library (36 of 67 articles with zero
inbound links, median 0) and fixed 12 of them. This script does the same job for
the one article added today, from the two pages that already hold the link
equity: solar-installer-out-of-business and the Freedom Forever Chapter 7 page.

METHOD
------
Both targets are edited at the END of the `content` array, immediately before
the closing `],`, so the new paragraph becomes the last body block. The article
standard's required ending sequence is a DIY recap, then a next-step link, then
the booking block (which renders automatically), so a contextual next-step link
at the very end is the correct position rather than an intrusion.

A NOTE ON THE FIRST ATTEMPT
---------------------------
The first version of this script anchored on the existing paragraph and replaced
it with only the new paragraph, which deleted the original paragraph's opening
and left `content:\n` followed by a bare `{`. The modules stopped parsing.
The fix is that the anchor is kept whole in the replacement: the original block
is re-emitted verbatim and the new block is appended after it. The script now
also re-parses the modules before it returns success.
"""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

NEW_SLUG = "solar-negotiators-closed-fresno-central-valley-homeowners"

# (file, original block that ends the content array, new paragraph inserted after it)
EDITS: list[tuple[str, str, str]] = [
    (
        "client/src/data/blog-articles-batch8.ts",
        '      {\n'
        '        type: "p",\n'
        '        content:\n'
        '          "Verengo is the earlier version of the same story, and the lessons transferred cleanly to every installer that failed after it: [the Verengo solar bankruptcy](/blog/verengo-solar-bankruptcy) is worth reading if you want to see how these wind-downs actually go for homeowners.",\n'
        '      },\n'
        '    ],',
        '      {\n'
        '        type: "p",\n'
        '        content:\n'
        f'          "The most recent closure on this list is a 15-year Fresno installer: [Solar Negotiators closed on 18 November 2026](/blog/{NEW_SLUG}) and filed Chapter 7 on 30 November, and that page carries the case number, the trustee, and the two California routes that survive the closure.",\n'
        '      },\n'
        '    ],',
    ),
    (
        "client/src/data/blog-articles-batch9.ts",
        '      {\n'
        '        type: "p",\n'
        '        content:\n'
        '          "The warranty side of this is a separate question from the bankruptcy itself, and it is worth understanding before you pay anyone to chase a guarantee that no longer has an operating company behind it: [what still works on a Freedom Forever warranty](/blog/freedom-forever-warranty-problems) sets out which obligations survived the Chapter 7 conversion and which did not.",\n'
        '      },\n'
        '    ],',
        '      {\n'
        '        type: "p",\n'
        '        content:\n'
        f'          "A smaller installer went through the same sequence at the end of 2026, and it is the cleaner example because the whole case is short: [Solar Negotiators closed and filed Chapter 7](/blog/{NEW_SLUG}) in Fresno, and the trustee is not a replacement installer.",\n'
        '      },\n'
        '    ],',
    ),
]


def main() -> int:
    total = 0
    for relative, anchor, replacement in EDITS:
        path = ROOT / relative
        source = path.read_text(encoding="utf-8")

        # Idempotency: if the link is already there, do nothing.
        if f"/blog/{NEW_SLUG}" in source:
            print(f"SKIP {relative}: already links to the new article")
            continue

        count = source.count(anchor)
        if count != 1:
            print(f"ABORT {relative}: anchor matched {count} times, expected exactly 1")
            return 1

        # Re-emit the original block verbatim, then the new block.
        new_text = source.replace(anchor, anchor[: -len("    ],")] + replacement)
        path.write_text(new_text, encoding="utf-8")
        print(f"OK   {relative}: inserted 1 inbound link")
        total += 1

    if total:
        result = subprocess.run(
            ["node", "scripts/verify-parse.mjs"],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        print(result.stdout.strip() or result.stderr.strip())
        if result.returncode != 0:
            print("PARSE CHECK FAILED — restore from backup and investigate")
            return 1

    print(f"inserted {total} link(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
