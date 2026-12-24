#!/usr/bin/env python3
"""Fix the four indexable metaTitles that exceeded the 70-char fitter limit.

Why: fitMetaTitle() has a hard 70-char cap. When an authored metaTitle is longer
than that, the fitter cuts it, and the built <title> ends up a grammatically
truncated prefix of the page's own H1. Measured on the built site 2 Dec 2026:

  /blog/complete-solaria-complaints     "…Need to Know Before"   (H1 ends "Before Signing")
  /blog/solar-installer-out-of-business "Solar Installer Went Out of Business?"
  /blog/solar-escalator-clause-what-it-is-how-to-fight
                                        "…How to Fight Annual Payment"
  /blog/solar-payment-shock-help        drops "(2026)"

The existing metaSnippet guard asserts only that the built title is <= 70 chars and
does not end in an ellipsis. A 64-char title that stops mid-clause passes it, which
is why this shipped. The durable fix is to stop needing truncation at all: keep
every authored metaTitle inside the cap so the fitter never has to cut.

Each replacement keeps the page's own search intent and reads as a complete phrase.
Only the metaTitle property changes. The visible H1 source (title:) is left exactly
as authored, and no slug, content, or description is touched.

The two batch8 records author title: and metaTitle: with the same string, so a
plain string replace would hit both and rewrite the H1 too. Every edit therefore
matches the two-line "metaTitle:\n<value>" property shape.
"""
import difflib
import re
import subprocess
import sys

EDITS = [
    # (path, old, new)  -- old spans the metaTitle property label and its value line
    (
        "client/src/data/blog-articles-batch8.ts",
        '    metaTitle:\n      "Complete Solaria Complaints: What Homeowners Need to Know Before Signing",',
        '    metaTitle:\n      "Complete Solaria Complaints: What to Know Before Signing",',
    ),
    (
        "client/src/data/blog-articles-batch8.ts",
        '    metaTitle:\n      "Solar Installer Went Out of Business? Here is Your Step-by-Step Recovery Guide",',
        '    metaTitle:\n      "Solar Installer Went Out of Business? Here is What to Do Next",',
    ),
    (
        "client/src/data/blog-articles-batch10.ts",
        "    metaTitle: 'Solar Escalator Clause Explained \u2014 How to Fight Annual Payment Increases',",
        "    metaTitle: 'Solar Escalator Clause: How to Fight Annual Payment Increases',",
    ),
    (
        "client/src/data/blog-articles-batch4.ts",
        "    metaTitle: 'Solar Payment Shock: Why Your Solar Bill Is Higher Than Expected (2026)',",
        "    metaTitle: 'Solar Payment Shock: Why Your Solar Bill Is Higher Than Expected',",
    ),
]

CAP = 70
changed_files = set()

for path, old, new in EDITS:
    src = open(path, encoding="utf-8").read()
    count = src.count(old)
    if count == 0 and new in src:
        print(f"skip {path} :: already applied")
        continue
    if count != 1:
        print(f"ABORT: {path} :: expected exactly 1 occurrence, found {count}")
        print(f"        {old[:100]!r}")
        sys.exit(1)
    # The value that will reach the fitter is the last line of the replacement,
    # with any leading property label and surrounding quotes/punctuation removed.
    value = new.strip().splitlines()[-1].strip()
    value = re.sub(r'^metaTitle:\s*', '', value).strip().rstrip(",").strip('"\'')
    if len(value) > CAP:
        print(f"ABORT: replacement still exceeds {CAP} chars ({len(value)}): {value}")
        sys.exit(1)
    open(path, "w", encoding="utf-8").write(src.replace(old, new, 1))
    changed_files.add(path)
    print(f"ok  {path}\n    value [{len(value)}] {value}")

print("\n=== diffs against HEAD (confined check) ===")
for path in sorted(changed_files):
    before = subprocess.run(
        ["git", "show", f"HEAD:{path}"], capture_output=True, text=True, check=True
    ).stdout.splitlines(keepends=True)
    after = open(path, encoding="utf-8").read().splitlines(keepends=True)
    diff = list(difflib.unified_diff(before, after, f"HEAD:{path}", path, n=2))
    print("".join(diff) if diff else f"(no change) {path}")
