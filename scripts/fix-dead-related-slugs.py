#!/usr/bin/env python3
"""Replace dead relatedSlugs entries with real indexable articles.

WHY
---
`getRelatedPosts` drops any relatedSlug that does not resolve and then pads the
gap from the TOP of the blogPosts array:

    const fallback = blogPosts.filter(p => !selectedSlugs.has(p.slug))
                              .slice(0, count - related.length);

That padding is positional, not topical. Thirteen indexable articles linked to
slugs that do not exist, so thirteen readers got an unrelated article as their
next step instead of the one that answers their next question.

Measured 2 Dec 2026 across the 67 indexable articles: 201 related slots rendered,
13 of them (6.5%) filled by that positional fallback. `solar-contract-red-flags-
and-scams` alone was linked from 11 articles, including three of the brands the
owner named as the top priority (LoanPal, Palmetto, Freedom Forever).

Each replacement is chosen to answer the reader's actual next question, which is
the rule in docs/article-standard.md section 4. Every replacement slug is
verified against shared/index-eligibility.json before any file is written.

Idempotency: each replacement is a whole-line substitution. A second run finds
nothing to replace and reports zero changes.
"""
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parent.parent
ELIG = json.loads((ROOT / "shared/index-eligibility.json").read_text(encoding="utf-8"))
INDEXABLE = set(ELIG["blogSlugs"])

# (file, exact existing line, replacement line, why)
EDITS = [
    # ── solar-contract-red-flags-and-scams -> the state-law reference page ──
    # The reader of a company-complaint page is asking "what are my rights here",
    # and get-out-of-solar-contract-by-state is not indexable, so the rescission
    # rights article is the closest genuine next step for every one of these.
    (
        "client/src/data/blog-articles-batch8.ts",
        '      "solar-contract-red-flags-and-scams",',
        '      "solar-contract-rescission-rights",',
    ),
    # ── Las Vegas home sale: lien removal and "selling house with solar" ──
    # Nevada UCC filing is covered by the Las Vegas contract-trouble article, and
    # the transfer question is covered by the PPA transfer article. Both are real
    # indexable pages, unlike the two slugs they replace.
    (
        "client/src/data/blog-articles-batch19.ts",
        "    relatedSlugs: ['nevada-solar-survey-price-increase-new-cancellation-window', 'solar-lien-removal', 'cancel-solar-contract-las-vegas-nv', 'selling-house-with-solar'],",
        "    relatedSlugs: ['nevada-solar-survey-price-increase-new-cancellation-window', 'las-vegas-solar-contract-trouble', 'cancel-solar-contract-las-vegas-nv', 'selling-home-with-solar-ppa-panels-transfer-or-cancel'],",
    ),
]

# Guard: every slug we are introducing must be real and indexable.
INTRODUCED = {
    "solar-contract-rescission-rights",
    "las-vegas-solar-contract-trouble",
    "selling-home-with-solar-ppa-panels-transfer-or-cancel",
}
missing = INTRODUCED - INDEXABLE
if missing:
    sys.exit(f"ABORT: replacement slug(s) not in the indexable set: {sorted(missing)}")

# Guard: the slug we are removing must genuinely be absent from the article data.
ALL_DATA = "\n".join(
    p.read_text(encoding="utf-8")
    for p in sorted((ROOT / "client/src/data").glob("blog*.ts"))
)
for dead in ("solar-contract-red-flags-and-scams", "solar-lien-removal", "selling-house-with-solar"):
    # It may appear only inside relatedSlugs arrays, never as a slug declaration.
    declared = f'slug: "{dead}"' in ALL_DATA or f"slug: '{dead}'" in ALL_DATA or f"slug: `{dead}`" in ALL_DATA
    if declared:
        sys.exit(f"ABORT: {dead} is actually defined as an article — do not remove the link")

total = 0
per_file = {}
for rel, old, new in EDITS:
    path = ROOT / rel
    text = path.read_text(encoding="utf-8")
    if new in text and old not in text:
        print(f"  {rel}: already applied")
        continue
    n = text.count(old)
    if n == 0:
        print(f"  {rel}: anchor not found (nothing to do): {old.strip()[:60]}")
        continue
    # The batch8 anchor repeats once per affected record, which is the intent:
    # all eleven records carry the same dead slug on the same line shape.
    text = text.replace(old, new)
    per_file[rel] = per_file.get(rel, 0) + n
    path.write_text(text, encoding="utf-8")
    total += n
    print(f"  {rel}: replaced {n} occurrence(s)")

print(f"\nreplaced {total} dead relatedSlugs line(s) across {len(per_file)} file(s)")
for rel, n in per_file.items():
    print(f"  {rel}: {n}")
