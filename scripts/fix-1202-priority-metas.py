#!/usr/bin/env python3
"""
Fix four meta-field defects on articles that had never been indexable before.

WHY THIS EXISTS
---------------
Indexing six articles on 2 Dec 2026 turned four guards red on pages that had
been noindex their entire life, so no guard had ever evaluated them:

  metaTitleTruncation  palmetto-solar-complaints          authored 76 chars (cap 70)
  metaTitleTruncation  pink-energy-bankruptcy-what-customers-can-do   81 chars (cap 70)
  firstPartyClaims     palmetto-solar-complaints          description ends mid-phrase
  firstPartyClaims     freedom-forever-warranty-problems  description ends mid-phrase

The two over-length titles are the more interesting failure, because the fitter
did NOT simply trim them -- it dropped the trailing brand suffix, which produced
a shipped title that matches no authored metaTitle at all. That is why the
existing metaTitleTruncation test asserts an EXACT match between the shipped
<title> and the authored string rather than a prefix relationship: a prefix check
would have passed both of these while the served title disagreed with the
authored one.

TWO OF THESE DESCRIPTIONS CARRIED A CLAIM DEFECT AS WELL
--------------------------------------------------------
palmetto-solar-complaints and pink-energy-bankruptcy-homeowners both mention the
FTC Holder Rule, and the batch6 one phrased it as "how to stop your solar loan".
The owner's standing instruction is explicit that the site never advises stopping
payments, and the claim scanner reads that phrasing as an instruction to do it.
Reworded to describe what the rule actually does -- preserve a claim against the
lender -- without any suggestion that a payment may be withheld.

Every replacement keeps the 3-to-8 keyword discipline and stays inside the caps.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "client/src/data")

# (file, slug, field, old, new)
EDITS = [
    # ---- metaTitle over the 70-character cap ------------------------------
    (
        "blog-articles-batch8.ts",
        "palmetto-solar-complaints",
        "metaTitle",
        "Palmetto Solar Complaints: How to Cancel Your Contract and Protect Your Home",
        "Palmetto Solar Complaints: Cancel Your Contract and Protect Your Home",
    ),
    (
        "blog-articles-batch11.ts",
        "pink-energy-bankruptcy-what-customers-can-do",
        "metaTitle",
        "Pink Energy Went Bankrupt: Here's What Their Customers Can Do Now | Solar Freedom",
        "Pink Energy Went Bankrupt: What Their Customers Can Do Now",
    ),
    # ---- metaDescription ending mid-phrase --------------------------------
    (
        "blog-articles-batch8.ts",
        "palmetto-solar-complaints",
        "metaDescription",
        "Struggling with Palmetto Solar complaints or a predatory contract? Learn your legal rights for cancellation",
        "Struggling with Palmetto Solar complaints or a predatory contract? Learn your legal rights, your cancellation options, and what to check in your agreement.",
    ),
    (
        "blog-articles-batch8.ts",
        "freedom-forever-warranty-problems",
        "metaDescription",
        "Dealing with Freedom Forever warranty issues? Learn how to navigate their 25-year production guarantee, handle service delays",
        "Dealing with Freedom Forever warranty issues? Learn how to navigate the 25-year production guarantee, escalate service delays, and document a claim.",
    ),
    # ---- FTC Holder Rule phrasing that reads as stop-paying advice --------
    (
        "blog-articles-batch6.ts",
        "pink-energy-bankruptcy-homeowners",
        "metaDescription",
        "Pink Energy (Power Home Solar) went bankrupt, leaving homeowners with debt and broken systems. Learn about the FTC Holder Rule and how to stop your solar loan.",
        "Pink Energy went bankrupt, leaving homeowners with debt and broken systems. Learn how the FTC Holder Rule can preserve a claim against your lender.",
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

    # Group the edits by file and read each file ONCE, so two edits to the same
    # file accumulate instead of the second one discarding the first.
    #
    # This is a real bug that shipped in the first version of this script and
    # was caught by running it twice: batch8.ts holds three of the five edits,
    # and the first run wrote the file after each edit, so the last write
    # clobbered the earlier two. The run reported "5 field(s) rewritten" while
    # only three survived on disk. The idempotency check is what exposed it --
    # the second run should have reported five ALREADY lines and reported three
    # FIXED instead, which is impossible if the first run had actually worked.
    by_file = {}
    for fname, slug, field, old, new in EDITS:
        by_file.setdefault(fname, []).append((slug, field, old, new))

    for fname, edits in by_file.items():
        path = os.path.join(DATA, fname)
        src = open(path, encoding="utf-8").read()
        original = src

        for slug, field, old, new in edits:
            if len(new) > (70 if field == "metaTitle" else 160):
                problems.append(
                    f"{fname} :: {slug} :: replacement {field} is {len(new)} chars, over the cap")
                continue

            spans = record_spans(src)
            span = next((s for s in spans if s[2] == slug), None)
            if span is None:
                problems.append(f"{fname} :: slug not found: {slug}")
                continue

            start, end, _ = span
            body = src[start:end]
            if old in body:
                src = src[:start] + body.replace(old, new, 1) + src[end:]
                changed.append(f"{slug} :: {field}")
            elif new in body:
                already.append(f"{slug} :: {field}")
            else:
                problems.append(f"{fname} :: {slug} :: {field} :: neither old nor new found")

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
    print(f"\n{len(changed)} field(s) rewritten across {len(writes)} file(s).")
    if not writes:
        print("Nothing to write (already clean).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
