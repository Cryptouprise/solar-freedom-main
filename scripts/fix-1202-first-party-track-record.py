#!/usr/bin/env python3
"""
Remove unsourced first-party track-record claims from article body copy.

WHY THIS EXISTS
---------------
`scripts/audit/verify-1202-batch.mjs` check 6 ("no first-party result promise on
any indexable page") went RED on 2 Dec 2026 after 15 articles were indexed:

    FAIL  no first-party result promise on any indexable page
          1 page(s): /blog/solar-contract-regret-what-to-do/index.html

The page had carried the sentence "We have helped countless people navigate the
complexities of solar contract cancellation" since it was written. No guard had
ever seen it because the page was noindex until today: the batch audit skips
noindex pages, and the source-level guard in server/firstPartyClaims.test.ts
requires a DIGIT in its patterns (`we(?:'ve| have) helped \d+`), so the
unquantified forms -- "helped countless", "helped thousands of" -- slipped past
both. Indexing the article is what surfaced it. This is the same failure shape
as the city-page resolution-time strings: a noindex page hiding a defect that
goes live the moment someone flips it to index.

The site is not a law firm (its own /how-it-works page says so), so any
checkable first-party track record is the single most damaging thing an
attorney or a sharp homeowner can find.

SCOPE
-----
8 records carry the phrasing. 1 is indexable and must be fixed now. The other 7
are noindex, but they are one eligibility edit away from being public, so they
are fixed in the same pass rather than left as a landmine for the next person.

Every replacement states what the site actually does (publishes free,
state-specific guides) and asserts nothing about outcomes, volume, or history.

SAFETY
------
* Each replacement is scoped to exactly ONE record, located by walking the
  `slug:` boundaries of the file, so a string that also appears in a sibling
  record can never be edited by mistake. This is the anchoring rule that three
  earlier fixes this session needed after fragment-level anchors proved
  ambiguous.
* Idempotent: if the old string is absent and the new string is present, the
  record is reported as already-done and nothing is written for it.
* Writes only if at least one record actually changed.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "client/src/data")
ELIGIBILITY = os.path.join(ROOT, "shared/index-eligibility.json")

# (file, slug, old_substring, new_substring)
# Minimal-diff: only the false claim sentence/clause is replaced. Surrounding
# copy is untouched.
EDITS = [
    # ---- INDEXABLE: the one the batch audit flagged ------------------------
    (
        "blog-articles-batch6.ts",
        "solar-contract-regret-what-to-do",
        "We have helped countless people navigate the complexities of solar "
        "contract cancellation and find the legal path to freedom.",
        "Our free guides walk you through the complexities of solar contract "
        "cancellation, state by state, so the legal path is clear before you "
        "commit to anything.",
    ),
    # ---- noindex siblings: same class, fixed so they cannot go live with it --
    (
        "blog-articles-batch10.ts",
        "vivint-solar-complaints-2026-cancellation-guide",
        "We have helped thousands of Vivint homeowners cancel their contracts.",
        "Our free guides cover what Vivint contract holders are facing and what "
        "options exist.",
    ),
    (
        "blog-articles-batch6.ts",
        "sunnova-bankruptcy-what-homeowners-can-do",
        "We have helped thousands of people just like you break free from "
        "predatory contracts and find the peace they deserve.",
        "Our free guides cover the same predatory contract terms, and the legal "
        "paths people have used to get out of them.",
    ),
    (
        "blog-articles-batch6.ts",
        "solar-door-to-door-sales-tactics",
        "We've helped countless people just like you understand their rights "
        "and take the first steps toward freedom.",
        "Our free guides break down the rights you have and the first steps "
        "that actually change your position.",
    ),
    (
        "blog-articles-batch6.ts",
        "solar-ppa-cancellation",
        "We have helped thousands of homeowners understand their rights and "
        "find the legal path to exit unfair agreements.",
        "Our free guides explain the rights homeowners have and the legal paths "
        "that exist to exit an unfair agreement.",
    ),
    (
        "blog-articles-batch6.ts",
        "solar-contract-spanish-speaking-homeowners",
        "We have helped countless homeowners navigate the complex process",
        "Our free guides walk through the complex process",
    ),
    (
        "blog-articles-batch6.ts",
        "how-long-does-solar-cancellation-take",
        "We have helped countless homeowners navigate this exact timeline",
        "Our free guides walk through this exact timeline",
    ),
    (
        "blog-articles-batch7.ts",
        "lumio-solar-bankruptcy-contract-help",
        "We have helped homeowners across the country deal with the fallout",
        "Our free guides cover the fallout",
    ),
]

# A "community" that does not exist, in the same paragraph as the indexable fix.
COMMUNITY_OLD = (
    " Visit breakyoursolarcontract.com today to access our resources, find "
    "state-specific legal help, and join a community of homeowners who are "
    "taking their power back."
)
COMMUNITY_NEW = (
    " Visit breakyoursolarcontract.com today to access our resources and find "
    "state-specific legal help."
)


def record_spans(src: str):
    """(start, end, slug) for every record, using slug: as the boundary."""
    hits = [(m.start(), m.group(1))
            for m in re.finditer(r"\bslug:\s*[\"'`]([a-z0-9-]+)[\"'`]", src)]
    spans = []
    for i, (off, slug) in enumerate(hits):
        end = hits[i + 1][0] if i + 1 < len(hits) else len(src)
        spans.append((off, end, slug))
    return spans


def main() -> int:
    slugs = set(json.load(open(ELIGIBILITY))["blogSlugs"])
    by_file = {}
    for f, slug, old, new in EDITS:
        by_file.setdefault(f, []).append((slug, old, new))

    changed_records, already, problems = [], [], []
    writes = {}

    for fname, edits in by_file.items():
        path = os.path.join(DATA, fname)
        src = open(path, encoding="utf-8").read()
        original = src
        spans = record_spans(src)

        for slug, old, new in edits:
            span = next((s for s in spans if s[2] == slug), None)
            if span is None:
                problems.append(f"{fname} :: slug not found: {slug}")
                continue
            start, end, _ = span
            body = src[start:end]

            if old in body:
                src = src[:start] + body.replace(old, new, 1) + src[end:]
                # span offsets shift only for later records in the same file;
                # re-derive so the next edit in this file is not mis-scoped.
                spans = record_spans(src)
                changed_records.append(f"{slug} ({fname})")
            elif new in body:
                already.append(f"{slug} ({fname})")
            else:
                problems.append(f"{fname} :: {slug} :: neither old nor new found")

        # the phantom-community clause lives in the indexable record
        spans = record_spans(src)
        span = next(
            (s for s in spans if s[2] == "solar-contract-regret-what-to-do"), None)
        if span:
            start, end, _ = span
            body = src[start:end]
            if COMMUNITY_OLD in body:
                src = src[:start] + body.replace(COMMUNITY_OLD, COMMUNITY_NEW, 1) + src[end:]
                changed_records.append(
                    "solar-contract-regret-what-to-do (phantom-community clause)")
            elif COMMUNITY_NEW in body:
                already.append("solar-contract-regret-what-to-do (phantom-community clause)")

        if src != original:
            writes[path] = src

    for line in changed_records:
        tag = "INDEXABLE" if line.split(" ")[0] in slugs else "noindex"
        print(f"  FIXED   [{tag}] {line}")
    for line in already:
        print(f"  ALREADY {line}")
    for line in problems:
        print(f"  PROBLEM {line}")

    if problems:
        print("\nAborting: unresolved problems, nothing written.")
        return 1

    for path, content in writes.items():
        open(path, "w", encoding="utf-8").write(content)
    print(f"\n{len(changed_records)} record(s) rewritten across {len(writes)} file(s).")
    if not writes:
        print("Nothing to write (already clean).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
