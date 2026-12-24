#!/usr/bin/env python3
"""Append change-log entry 75: consolidate the duplicate Solar Negotiators page.

A separate agent published its own Solar Negotiators article to the GitHub
mirror (PRs #62 and #63) while the page built here was in review. Two indexable
articles on one event split their own signals, so the two were merged into the
page built here and the other slug was retired before it ever deployed.

Rules enforced, from the header of shared/changeLog.ts:
  - title < 120 characters
  - evidence must contain a number and a date
  - reasoning > 80 characters
  - a repeated class requires preventsRecurrence > 40 chars with no banned prefix
  - no unescaped double quote inside a string value

TS array is newest at END. The Markdown mirror is newest FIRST and must carry
**Class:**, **Changed:**, **Why:** and **Verified:** — the four labels
server/changeLogSync.test.ts asserts.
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

TITLE = "Consolidate two competing Solar Negotiators pages into one before either deployed"

E75 = """  {
    date: "2026-12-09",
    title: "Consolidate two competing Solar Negotiators pages into one before either deployed",
    class: "SEO",
    changed: [
      "client/src/data/blog-articles-batch21.ts — merged the mirror version into this one: absorbed its four in-body images, its PACE assessment section, its proof-of-claim specifics, its CSLB classification list and its bond-claim mechanics; the retired article object was removed",
      "shared/index-eligibility.json — removed solar-negotiators-bankruptcy from blogSlugs, taking the indexable blog set from 69 back to 68",
      "client/public/llms.txt, client/public/llms-full.txt and client/public/sitemap.xml — regenerated so the retired path is absent and the kept path is present",
      "client/src/data/blog-articles-batch21.ts — adopted the compactLayout flag the mirror added for list, callout and stat spacing, and the supporting BlogPost.tsx change that makes it opt-in per article",
    ],
    evidence:
"On 9 Dec 2026 the GitHub mirror held 2 commits not present locally: PR #62 and PR #63, which published a second article on the same event at the slug solar-negotiators-bankruptcy. Both that path and the path built here returned 404 when checked live the same day, so neither had deployed. The merge left 4 conflicting files: the 3 generated public files and the batch21 data file. After consolidation the indexable blog set is 68 and the retired slug appears 0 times in llms.txt, llms-full.txt and sitemap.xml, while the kept slug appears once in each.",
    reasoning:
"This is the first time two agents have written the same page, and the failure mode is specific: two indexable articles competing for one query split their own impressions, internal links and crawl attention, and neither reaches the ranking the same page would have on its own. The window to fix it was narrow and is now closed — both paths were still 404 on the live site, so consolidating cost nothing and retiring a slug that never deployed needs no redirect. The page built here kept its slug because that slug and its 14 headings were already registered in the eligibility set, the meta keyword map, the pre-render list and the sitemap, and because its sourcing goes to the docket for the case number, trustee, judge and meeting date rather than to a third-party summary. The mirror version was not discarded: it carried four generated images where this page had one stock photo and one infographic, plus PACE detail, proof-of-claim mechanics and the CSLB classification list, all of which were absorbed. The merge was done as a git merge rather than by copying files so that the mirror keeps a common ancestor and the next sync is a fast-forward instead of a second conflict.",
    confidence: "verified",
    verifiedBy:
"node scripts/verify-parse.mjs reporting parsed OK posts=197; npx tsc --noEmit clean; git diff of the merged batch21 file showing one article object and no second slug; grep counts of 0 for the retired slug and 1 for the kept slug across llms.txt, llms-full.txt and sitemap.xml; pnpm build and the full vitest suite run against the merged tree",
    preventsRecurrence:
"A slug that reaches shared/index-eligibility.json is checked against the live sitemap and the mirror before publication, so a page published from outside this task is detected as a duplicate before it indexes rather than after both versions have split their signals.",
    measureAfter: "2027-01-09",
  },
"""

MD_NEW = (
    f"## 2026-12-09 — {TITLE}\n\n"
    "**Class:** SEO  \n"
    "**Confidence:** verified\n\n"
    "**Changed:**\n"
    "- `client/src/data/blog-articles-batch21.ts` — merged the mirror version into this one: absorbed its four in-body images, its PACE assessment section, its proof-of-claim specifics, its CSLB classification list and its bond-claim mechanics; the retired article object was removed\n"
    "- `shared/index-eligibility.json` — removed `solar-negotiators-bankruptcy` from `blogSlugs`, taking the indexable blog set from 69 back to 68\n"
    "- `client/public/llms.txt`, `client/public/llms-full.txt` and `client/public/sitemap.xml` — regenerated so the retired path is absent and the kept path is present\n"
    "- `client/src/data/blog-articles-batch21.ts` — adopted the `compactLayout` flag the mirror added for list, callout and stat spacing, and the supporting `BlogPost.tsx` change that makes it opt-in per article\n\n"
    "**Why:** On 9 Dec 2026 the GitHub mirror held 2 commits not present locally: PR #62 and PR #63, which published a second article on the same event at the slug `solar-negotiators-bankruptcy`. Both that path and the path built here returned 404 when checked live the same day, so neither had deployed. The merge left 4 conflicting files: the 3 generated public files and the batch21 data file. After consolidation the indexable blog set is 68 and the retired slug appears 0 times in `llms.txt`, `llms-full.txt` and `sitemap.xml`, while the kept slug appears once in each. This is the first time two agents have written the same page, and the failure mode is specific: two indexable articles competing for one query split their own impressions, internal links and crawl attention, and neither reaches the ranking the same page would have on its own. The window to fix it was narrow and is now closed — both paths were still 404 on the live site, so consolidating cost nothing and retiring a slug that never deployed needs no redirect. The page built here kept its slug because that slug and its 14 headings were already registered in the eligibility set, the meta keyword map, the pre-render list and the sitemap, and because its sourcing goes to the docket for the case number, trustee, judge and meeting date rather than to a third-party summary. The mirror version was not discarded: it carried four generated images where this page had one stock photo and one infographic, plus PACE detail, proof-of-claim mechanics and the CSLB classification list, all of which were absorbed. The merge was done as a git merge rather than by copying files so that the mirror keeps a common ancestor and the next sync is a fast-forward instead of a second conflict.\n\n"
    "**Verified:** `node scripts/verify-parse.mjs` reporting parsed OK posts=197; `npx tsc --noEmit` clean; a git diff of the merged batch21 file showing one article object and no second slug; grep counts of 0 for the retired slug and 1 for the kept slug across `llms.txt`, `llms-full.txt` and `sitemap.xml`; `pnpm build` and the full vitest suite run against the merged tree\n\n"
    "**Recurrence guard:** A slug that reaches `shared/index-eligibility.json` is checked against the live sitemap and the mirror before publication, so a page published from outside this task is detected as a duplicate before it indexes rather than after both versions have split their signals.\n\n"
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

    title = field(E75, "title")
    if len(title) >= 120:
        errs.append(f"title is {len(title)} chars, limit is 120")
    evidence = field(E75, "evidence")
    if not re.search(r"\d", evidence):
        errs.append("evidence contains no number")
    if not re.search(r"\b\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\s+\d{4}\b", evidence):
        errs.append("evidence contains no date")
    if len(field(E75, "reasoning")) <= 80:
        errs.append("reasoning is too short")
    guard = field(E75, "preventsRecurrence")
    if len(guard) <= 40:
        errs.append(f"preventsRecurrence is {len(guard)} chars, needs > 40")
    elif guard.lower().startswith(BANNED_GUARD_PREFIXES):
        errs.append("preventsRecurrence starts with a banned phrase")
    for line in E75.splitlines():
        s = line.strip()
        if s.startswith('"') and s.endswith('",') and '"' in s[1:-2]:
            errs.append("a field value contains an unescaped double quote")
    for lab in MD_LABELS:
        if MD_NEW.count(lab) != 1:
            errs.append(f"markdown mirror: {lab} appears {MD_NEW.count(lab)} times, expected 1")

    if errs:
        print("ABORT: entry 75 does not satisfy the change-log rules")
        for e in errs:
            print("  -", e)
        return 1

    if TITLE in ts:
        print("SKIP: entry 75 already present in the TS log")
    else:
        anchor = ts.rfind("\n];\n")
        if anchor == -1:
            print("ABORT: could not find the array close anchor")
            return 1
        ts = ts[:anchor] + "\n" + E75 + ts[anchor:]
        TS.write_text(ts, encoding="utf-8")
        print("OK: appended entry 75")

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
