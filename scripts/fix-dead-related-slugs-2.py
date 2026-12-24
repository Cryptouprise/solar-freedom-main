#!/usr/bin/env python3
"""Second pass: the dead relatedSlugs inside noindex articles.

The first pass fixed every dead relatedSlug in the indexable set. A guard test
then revealed seven more in noindex articles, which render the same padding
fallback on their own pages. This pass closes those.

Idempotency: whole-line substitutions. A second run finds nothing to replace.
"""
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parent.parent
ELIG = json.loads((ROOT / "shared/index-eligibility.json").read_text(encoding="utf-8"))
INDEXABLE = set(ELIG["blogSlugs"])

EDITS = [
    # mosaic-solar-loan-cancellation-guide-2026 -> the GoodLeap 2026 dealer-fee page.
    # The 2024 slug it pointed at was superseded by the 2026 one; the reader's
    # question (loan built on hidden fees) is answered by the current page.
    (
        "client/src/data/blog-articles-batch13.ts",
        "    relatedSlugs: ['goodleap-solar-loan-hidden-dealer-fees-2024', 'sunlight-financial-solar-loan-complaints', 'how-to-get-out-of-a-solar-contract']",
        "    relatedSlugs: ['goodleap-solar-loan-hidden-dealer-fees-2026', 'sunlight-financial-solar-loan-complaints', 'how-to-get-out-of-a-solar-contract']",
    ),
    (
        "client/src/data/blog-articles-batch13.ts",
        "    relatedSlugs: ['how-to-get-out-of-a-solar-contract', 'mosaic-solar-loan-cancellation-guide-2026', 'goodleap-solar-loan-hidden-dealer-fees-2024']",
        "    relatedSlugs: ['how-to-get-out-of-a-solar-contract', 'mosaic-solar-loan-cancellation-guide-2026', 'goodleap-solar-loan-hidden-dealer-fees-2026']",
    ),
    # Lease-exit article: the lien and "selling house" questions are answered by
    # the transfer/cancel article and the general exit guide.
    (
        "client/src/data/blog-articles-batch12.ts",
        "    relatedSlugs: ['how-to-cancel-sunrun-contract-2026', 'solar-lien-removal', 'selling-house-with-solar'],",
        "    relatedSlugs: ['how-to-cancel-sunrun-contract-2026', 'selling-home-with-solar-ppa-panels-transfer-or-cancel', 'how-to-get-out-of-a-solar-contract'],",
    ),
    # solar-loan-help was never defined; the GoodLeap dealer-fee page covers the
    # same loan-document question for a reader already on the GoodLeap path.
    (
        "client/src/data/blog-articles-batch12.ts",
        "    relatedSlugs: ['goodleap-solar-loan-cancellation-hidden-fees-2026', 'solar-loan-help', 'cancel-solar-panel-contract-complete-guide'],",
        "    relatedSlugs: ['goodleap-solar-loan-cancellation-hidden-fees-2026', 'solar-loan-document-checklist', 'cancel-solar-panel-contract-complete-guide'],",
    ),
    # adt-solar-complaints-cancellation-guide does not exist; the ADT complaints
    # article does, and it is the page the reader was being promised.
    (
        "client/src/data/blog-articles-batch13.ts",
        "    relatedSlugs: ['sunnova-bankruptcy-2026-what-homeowners-need-to-know', 'adt-solar-complaints-cancellation-guide', 'how-to-get-out-of-a-solar-contract']",
        "    relatedSlugs: ['sunnova-bankruptcy-2026-what-homeowners-need-to-know', 'adt-solar-complaints', 'how-to-get-out-of-a-solar-contract']",
    ),
    # solar-lease-vs-loan-vs-ppa does not exist; the PPA transfer article is the
    # real page for a PPA reader.
    (
        "client/src/data/blog-extra.ts",
        "    relatedSlugs: ['solar-lease-vs-loan-vs-ppa', 'cancel-solar-loan-or-lease-early', 'sell-house-with-solar-panels'],",
        "    relatedSlugs: ['selling-home-with-solar-ppa-panels-transfer-or-cancel', 'cancel-solar-loan-or-lease-early', 'sell-house-with-solar-panels'],",
    ),
]

INTRODUCED = {
    "goodleap-solar-loan-hidden-dealer-fees-2026",
    "selling-home-with-solar-ppa-panels-transfer-or-cancel",
    "solar-loan-document-checklist",
    "adt-solar-complaints",
    "how-to-get-out-of-a-solar-contract",
}
ALL_DATA = "\n".join(
    p.read_text(encoding="utf-8")
    for p in sorted((ROOT / "client/src/data").glob("blog*.ts"))
)
for slug in INTRODUCED:
    declared = f'slug: "{slug}"' in ALL_DATA or f"slug: '{slug}'" in ALL_DATA or f"slug: `{slug}`" in ALL_DATA
    if not declared:
        sys.exit(f"ABORT: replacement slug {slug} is not defined as an article")

total = 0
for rel, old, new in EDITS:
    path = ROOT / rel
    text = path.read_text(encoding="utf-8")
    if new in text and old not in text:
        print(f"  {rel}: already applied")
        continue
    n = text.count(old)
    if n == 0:
        print(f"  {rel}: anchor not found (nothing to do)")
        continue
    text = text.replace(old, new)
    path.write_text(text, encoding="utf-8")
    total += n
    print(f"  {rel}: replaced {n} occurrence(s)")

print(f"\nreplaced {total} line(s)")
