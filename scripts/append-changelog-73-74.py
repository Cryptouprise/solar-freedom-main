#!/usr/bin/env python3
"""Append change-log entries 73 and 74.

Entry 73: the blog hub silently dropped 5 articles because its link cap was a
          fixed 60 against a linkable set that had grown to 64.
Entry 74: the new Solar Negotiators / Solar Maintenance Pros Chapter 7 page.

Rules this file enforces, from the header of shared/changeLog.ts:
  - title < 120 characters
  - evidence must contain a number and a date
  - reasoning > 80 characters
  - a repeated class requires preventsRecurrence > 40 chars that does not start
    with a banned phrase
  - NO bare double-quote characters inside string values

The TS array is newest-at-END, anchored with rfind('\\n];\\n').
The Markdown mirror in docs/CHANGE-LOG.md is newest-FIRST and must carry the
four labels server/changeLogSync.test.ts asserts: **Class:**, **Changed:**,
**Why:** and **Verified:**.

WHY THE LABELS ARE NOT NEGOTIABLE
An earlier draft of this script used **Evidence:** / **Reasoning:** /
**Verified by:** in the Markdown mirror, copying the TS field names. The mirror
looked fine to a human and the TS file type-checked, but two tests failed,
because the mirror format promises four specific labels and a reader scanning
for "why" and "verified" finds nothing otherwise. The first run of this script
also shipped entry 74 without a recurrence guard: `content` is a recurring
class, and the rule applies to every entry of a recurring class, not just to
the entry that first established the guard. Both were caught by the test suite,
which is the point of the test suite. The validator below now checks both
conditions before the file is written, so the same two mistakes cannot leave
this script twice.
"""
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

# ── Entry 73 ─────────────────────────────────────────────────────────────────
E73 = """  {
    date: "2026-12-09",
    title: "Recover 5 articles the blog hub was silently dropping from its own index",
    class: "SEO",
    changed: [
      "scripts/prerender.p3.txt — buildInternalLinks sized the /blog hub cap to LINK_INDEX.blogs.length + HUB_LINKS.length instead of the fixed 60 it used before",
      "server/internalLinks.test.ts — added a 5th test that reads the BUILT blog hub and fails if any linkable article is absent from it",
      "docs/article-standard.md — recorded the hub-coverage rule and the related-block slice(0, 3) behaviour that the standard never stated",
    ],
    evidence:
"Measured 9 Dec 2026: the linkable article set was 64 against a hard hub cap of 60, so the /blog hub omitted 5 articles — nevada-net-metering-tier-which-one-am-i, nevada-solar-payment-before-permission-to-operate, nevada-solar-survey-price-increase-new-cancellation-window, selling-las-vegas-home-with-solar-lease-or-loan and the article published today. After the fix the built hub contains 64 unique article links and all 5 are present.",
    reasoning:
"This is the same defect class as the 36-orphan measurement from 2 Dec, one layer up: the content was fine and the cap was the problem. The blog hub exists to be the crawl entry point for the whole library, so a cap smaller than the set silently orphans the tail — and because the dropped items were the newest ones in list order, every future article would have been dropped on publication day without any test going red. The check reads the built HTML rather than the cap expression on purpose, because a source scan of the arithmetic would have passed while the served page stayed short. The failure was reproduced by restoring the old cap, which failed the new test with exactly those 5 slugs, and the test passed again once the fix was restored.",
    confidence: "measured",
    verifiedBy:
"npx vitest run server/internalLinks.test.ts reporting 5 tests passing after the fix and 1 of 5 failing with the pre-fix cap injected; a built-HTML count of 64 unique /blog/ hrefs on dist/public/blog/index.html; npx tsc --noEmit clean; pnpm build reporting 584 pre-rendered pages; trust governance audit passed; 102 test files with 950 tests passing",
    preventsRecurrence:
"The new test asserts coverage of the built hub against the indexable set minus redirected and quarantined paths, so the cap can never again be smaller than the library without failing the suite, and it is injection-proven against the exact pre-fix expression rather than a synthetic stand-in.",
    measureAfter: "2027-01-09",
  },
"""

# ── Entry 74 ─────────────────────────────────────────────────────────────────
E74 = """  {
    date: "2026-12-09",
    title: "Publish the Solar Negotiators Chapter 7 page and give it its first inbound links",
    class: "content",
    changed: [
      "client/src/data/blog-articles-batch21.ts — new article, solar-negotiators-closed-fresno-central-valley-homeowners, 8 FAQ entries and a numbered sources block",
      "client/src/data/blog.ts — registered batch21 in the import list and the blogPosts aggregation",
      "scripts/prerender.p2.txt — added blog-articles-batch21.ts to the pre-render blog file list so the page gets a static shell",
      "shared/index-eligibility.json — added the slug to blogSlugs and moved asOf to 2026-12-09",
      "shared/page-meta-keywords.json — 5 keywords for the new path",
      "scripts/add-solar-negotiators-inbound-links.py — new script that adds one contextual inbound link from solar-installer-out-of-business and one from the Freedom Forever Chapter 7 page",
      "docs/drafts/solar-negotiators-fresno-draft.md — the fact-verification table and the do-not-claim list used while writing",
    ],
    evidence:
"Solar Maintenance Pros, Inc. dba Solar Negotiators announced closure on 18 Nov 2026 and filed Chapter 7 on 30 Nov 2026 as case 1:26-bk-15144 in the U.S. Bankruptcy Court for the Eastern District of California, per the docket read on 9 Dec 2026; CSLB licence 1021919 showed current and active with a $25,000 bond, bond no. 100333798, on the same date. The new page ships as 1 of 108 sitemap URLs and 1 of 197 pre-rendered blog pages, with 0 trust-claim findings against it.",
    reasoning:
"The docket, not news coverage, was used as the source of record because the docket is the only place the case number, judge, trustee, debtor counsel and the 28 December meeting of creditors appear together and can be checked by a reader. The page deliberately does not publish a claims deadline, because no bar date appeared in the docket as of the read date, and it says so explicitly rather than leaving a gap a reader might fill with a guess. Two competitor pages rank for this event with a referral form and no primary sources, so the differentiator is the dated record plus the two California routes that survive a closure — a surety bond claim and a CSLB complaint — and a reader is told to verify each against the live record rather than trusting the snapshot. The first version of the inbound-link script deleted the original paragraph and broke both target modules; it was reverted, rewritten to re-emit the anchor verbatim, and now re-parses the modules before reporting success.",
    confidence: "verified",
    verifiedBy:
"node scripts/verify-parse.mjs reporting parsed OK posts=197; npx tsc --noEmit clean; pnpm build reporting 584 pages and 197 blog posts; node scripts/generate-sitemap.mjs reporting 108 URLs with the new path present; node scripts/audit/verify-1202-batch.mjs reporting 22 of 22 checks over 584 pages; python3 scripts/audit-indexable-trust-claims.py reporting 0 findings on the new path; all 4 conversion paths present on the built page",
    preventsRecurrence:
"The inbound-link script re-emits the original anchor verbatim and re-parses both target modules before reporting success, so a future link insertion cannot delete the paragraph it was supposed to add to, and every figure on the page traces to a dated primary record rather than to news coverage of the closure.",
    measureAfter: "2027-01-09",
  },
"""

# ── Markdown mirror, newest FIRST ────────────────────────────────────────────
MD_NEW = (
    "## 2026-12-09 — Recover 5 articles the blog hub was silently dropping from its own index\n\n"
    "**Class:** SEO  \n"
    "**Confidence:** measured\n\n"
    "**Changed:**\n"
    "- `scripts/prerender.p3.txt` — `buildInternalLinks` sized the `/blog` hub cap to `LINK_INDEX.blogs.length + HUB_LINKS.length` instead of the fixed 60 it used before\n"
    "- `server/internalLinks.test.ts` — added a 5th test that reads the BUILT blog hub and fails if any linkable article is absent from it\n"
    "- `docs/article-standard.md` — recorded the hub-coverage rule and the related-block `slice(0, 3)` behaviour that the standard never stated\n\n"
    "**Why:** Measured 9 Dec 2026: the linkable article set was 64 against a hard hub cap of 60, so the `/blog` hub omitted 5 articles — `nevada-net-metering-tier-which-one-am-i`, `nevada-solar-payment-before-permission-to-operate`, `nevada-solar-survey-price-increase-new-cancellation-window`, `selling-las-vegas-home-with-solar-lease-or-loan` and the article published today. After the fix the built hub contains 64 unique article links and all 5 are present. This is the same defect class as the 36-orphan measurement from 2 Dec, one layer up: the content was fine and the cap was the problem. The blog hub exists to be the crawl entry point for the whole library, so a cap smaller than the set silently orphans the tail — and because the dropped items were the newest ones in list order, every future article would have been dropped on publication day without any test going red. The check reads the built HTML rather than the cap expression on purpose, because a source scan of the arithmetic would have passed while the served page stayed short. The failure was reproduced by restoring the old cap, which failed the new test with exactly those 5 slugs, and the test passed again once the fix was restored.\n\n"
    "**Verified:** `npx vitest run server/internalLinks.test.ts` reporting 5 tests passing after the fix and 1 of 5 failing with the pre-fix cap injected; a built-HTML count of 64 unique `/blog/` hrefs on `dist/public/blog/index.html`; `npx tsc --noEmit` clean; `pnpm build` reporting 584 pre-rendered pages; trust governance audit passed; 102 test files with 950 tests passing\n\n"
    "**Recurrence guard:** The new test asserts coverage of the built hub against the indexable set minus redirected and quarantined paths, so the cap can never again be smaller than the library without failing the suite, and it is injection-proven against the exact pre-fix expression rather than a synthetic stand-in.\n\n"
    "**Measure after:** 2027-01-09\n\n"
    "---\n\n"
    "## 2026-12-09 — Publish the Solar Negotiators Chapter 7 page and give it its first inbound links\n\n"
    "**Class:** content  \n"
    "**Confidence:** verified\n\n"
    "**Changed:**\n"
    "- `client/src/data/blog-articles-batch21.ts` — new article, `solar-negotiators-closed-fresno-central-valley-homeowners`, 8 FAQ entries and a numbered sources block\n"
    "- `client/src/data/blog.ts` — registered batch21 in the import list and the `blogPosts` aggregation\n"
    "- `scripts/prerender.p2.txt` — added `blog-articles-batch21.ts` to the pre-render blog file list so the page gets a static shell\n"
    "- `shared/index-eligibility.json` — added the slug to `blogSlugs` and moved `asOf` to 2026-12-09\n"
    "- `shared/page-meta-keywords.json` — 5 keywords for the new path\n"
    "- `scripts/add-solar-negotiators-inbound-links.py` — new script that adds one contextual inbound link from `solar-installer-out-of-business` and one from the Freedom Forever Chapter 7 page\n"
    "- `docs/drafts/solar-negotiators-fresno-draft.md` — the fact-verification table and the do-not-claim list used while writing\n\n"
    "**Why:** Solar Maintenance Pros, Inc. dba Solar Negotiators announced closure on 18 Nov 2026 and filed Chapter 7 on 30 Nov 2026 as case `1:26-bk-15144` in the U.S. Bankruptcy Court for the Eastern District of California, per the docket read on 9 Dec 2026; CSLB licence 1021919 showed current and active with a $25,000 bond, bond no. 100333798, on the same date. The new page ships as 1 of 108 sitemap URLs and 1 of 197 pre-rendered blog pages, with 0 trust-claim findings against it. The docket, not news coverage, was used as the source of record because the docket is the only place the case number, judge, trustee, debtor counsel and the 28 December meeting of creditors appear together and can be checked by a reader. The page deliberately does not publish a claims deadline, because no bar date appeared in the docket as of the read date, and it says so explicitly rather than leaving a gap a reader might fill with a guess. Two competitor pages rank for this event with a referral form and no primary sources, so the differentiator is the dated record plus the two California routes that survive a closure — a surety bond claim and a CSLB complaint — and a reader is told to verify each against the live record rather than trusting the snapshot. The first version of the inbound-link script deleted the original paragraph and broke both target modules; it was reverted, rewritten to re-emit the anchor verbatim, and now re-parses the modules before reporting success.\n\n"
    "**Verified:** `node scripts/verify-parse.mjs` reporting parsed OK posts=197; `npx tsc --noEmit` clean; `pnpm build` reporting 584 pages and 197 blog posts; `node scripts/generate-sitemap.mjs` reporting 108 URLs with the new path present; `node scripts/audit/verify-1202-batch.mjs` reporting 22 of 22 checks over 584 pages; `python3 scripts/audit-indexable-trust-claims.py` reporting 0 findings on the new path; all 4 conversion paths present on the built page\n\n"
    "**Recurrence guard:** The inbound-link script re-emits the original anchor verbatim and re-parses both target modules before reporting success, so a future link insertion cannot delete the paragraph it was supposed to add to, and every figure on the page traces to a dated primary record rather than to news coverage of the closure.\n\n"
    "**Measure after:** 2027-01-09\n\n"
    "---\n\n"
)

MD_LABELS = ("**Class:**", "**Changed:**", "**Why:**", "**Verified:**")


def existing_classes(src: str) -> list[str]:
    """Every class already used in the TS array, in order."""
    return re.findall(r'\n\s*class:\s*"([^"]+)"', src)


def field(block: str, name: str) -> str:
    """Pull one scalar field out of an entry block."""
    m = re.search(rf'\n\s*{name}:\s*\n?"(.*?)",\n', block, re.S)
    return m.group(1).strip() if m else ""


def validate(block: str, label: str, classes_so_far: list[str]) -> list[str]:
    """Apply the changeLog.ts header rules to one entry block."""
    errs: list[str] = []

    title = field(block, "title")
    if not title:
        errs.append(f"{label}: no title found")
    elif len(title) >= 120:
        errs.append(f"{label}: title is {len(title)} chars, limit is 120")

    evidence = field(block, "evidence")
    if not re.search(r"\d", evidence):
        errs.append(f"{label}: evidence contains no number")
    if not re.search(
        r"\b\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s+\d{4}\b"
        r"|\b\d{4}-\d{2}-\d{2}\b",
        evidence,
    ):
        errs.append(f"{label}: evidence contains no date")

    reasoning = field(block, "reasoning")
    if len(reasoning) <= 80:
        errs.append(f"{label}: reasoning is {len(reasoning)} chars, needs > 80")

    cls = field(block, "class")
    if cls and classes_so_far.count(cls) >= 1:
        guard = field(block, "preventsRecurrence")
        if not guard:
            errs.append(
                f"{label}: class {cls!r} recurs but the entry has no preventsRecurrence"
            )
        elif len(guard) <= 40:
            errs.append(f"{label}: preventsRecurrence is {len(guard)} chars, needs > 40")
        elif guard.lower().startswith(BANNED_GUARD_PREFIXES):
            errs.append(f"{label}: preventsRecurrence starts with a banned phrase")

    for line in block.splitlines():
        stripped = line.strip()
        if not stripped.startswith('"') or not stripped.endswith('",'):
            continue
        if '"' in stripped[1:-2]:
            errs.append(f"{label}: a field value contains an unescaped double quote")

    return errs


def main() -> int:
    ts = TS.read_text(encoding="utf-8")

    # ── Validate both entries against the live file before touching anything ──
    classes = existing_classes(ts)
    errs = validate(E73, "E73", classes)
    errs += validate(E74, "E74", classes + ["SEO"])

    # The mirror must carry the four labels the sync test asserts, once per entry.
    for lab in MD_LABELS:
        n = MD_NEW.count(lab)
        if n != 2:
            errs.append(f"markdown mirror: {lab} appears {n} times, expected 2")

    if errs:
        print("ABORT: the entries do not satisfy the change-log rules")
        for e in errs:
            print("  -", e)
        return 1

    # ── Append to the TS array, newest at the END ────────────────────────────
    for label, title_marker, block in (
        ("73", "Recover 5 articles the blog hub was silently dropping", E73),
        ("74", "Publish the Solar Negotiators Chapter 7 page", E74),
    ):
        if title_marker in ts:
            print(f"SKIP: entry {label} already present")
            continue
        anchor = ts.rfind("\n];\n")
        if anchor == -1:
            print("ABORT: could not find the array close anchor")
            return 1
        ts = ts[:anchor] + "\n" + block + ts[anchor:]
        print(f"OK: appended entry {label}")

    TS.write_text(ts, encoding="utf-8")

    # ── Markdown mirror, newest FIRST ────────────────────────────────────────
    md = MD.read_text(encoding="utf-8")
    if "Recover 5 articles the blog hub was silently dropping" in md:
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
