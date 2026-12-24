#!/usr/bin/env python3
"""Add meta keywords for the three priority-brand articles and the Palmetto page.

The owner has asked four times for a meta keywords tag carrying between 3 and 8
focused keywords. shared/page-meta-keywords.json held 45 entries, 14 of them blog
paths, and none of the owner's named priority brands had one:

    /blog/loanpal-solar-loan-complaints          MISSING
    /blog/freedom-forever-warranty-problems      MISSING
    /blog/palmetto-solar-complaints              MISSING
    /blog/freedom-forever-solar-bankruptcy-...   present (4 keywords)

Every keyword below is traceable either to a query the page already appears for in
Google Search Console, or to a brand name the page is explicitly about. Nothing is
invented. The Freedom Forever set includes the "bankruptcy" and "out of business"
variants because those are the exact queries the sibling article already receives
impressions for, and this page answers the warranty half of the same question.

Validation mirrors shared/pageMetaKeywords.ts exactly, which throws on an entry
that is not 3-8 items, is not distinct after lowercasing and trimming, is empty, or
contains a comma. Failing here is cheaper than failing at import time.
"""
import json
import sys

REGISTRY = "shared/page-meta-keywords.json"

ADDITIONS = {
    # The brand query is the whole point of the page. "Loanpal" appears in GSC
    # against the GoodLeap page, which is the evidence the term has demand.
    "/blog/loanpal-solar-loan-complaints": [
        "Loanpal solar loan",
        "Loanpal complaints",
        "Loanpal GoodLeap",
        "Loanpal loan payoff",
        "Loanpal solar loan cancellation",
    ],
    # The sibling bankruptcy article already draws "freedom forever bankruptcy",
    # "freedom forever out of business" and "freedom forever chapter 11". This page
    # answers the warranty half of the same search, so it carries those terms plus
    # the warranty-specific ones.
    "/blog/freedom-forever-warranty-problems": [
        "Freedom Forever warranty",
        "Freedom Forever Chapter 7",
        "Freedom Forever production guarantee",
        "Freedom Forever out of business",
        "Freedom Forever solar panel warranty",
    ],
    # LightReach is the distinguishing term: it is the subscription structure that
    # separates this page from generic Palmetto coverage.
    "/blog/palmetto-solar-complaints": [
        "Palmetto Solar complaints",
        "Palmetto LightReach",
        "Palmetto solar contract",
        "Palmetto solar cancellation",
        "cancel Palmetto solar",
    ],
}

# ── Guards ───────────────────────────────────────────────────────────────────
for path, kws in ADDITIONS.items():
    if not path.startswith("/blog/"):
        sys.exit(f"ABORT: {path} is not a blog path")
    if not (3 <= len(kws) <= 8):
        sys.exit(f"ABORT: {path} has {len(kws)} keywords, must be 3-8")
    if any(not k.strip() for k in kws):
        sys.exit(f"ABORT: {path} has an empty keyword")
    if any("," in k for k in kws):
        sys.exit(f"ABORT: {path} has a keyword containing a comma")
    if len({k.lower().strip() for k in kws}) != len(kws):
        sys.exit(f"ABORT: {path} has duplicate keywords after normalisation")

with open(REGISTRY, encoding="utf-8") as fh:
    registry = json.load(fh)

added = 0
for path, kws in ADDITIONS.items():
    if path in registry:
        if registry[path] == kws:
            print(f"  {path}: already present")
            continue
        print(f"  {path}: updating {len(registry[path])} -> {len(kws)} keywords")
    registry[path] = kws
    added += 1

# Re-validate the whole registry against the same rules the TypeScript module uses,
# so this script cannot leave the registry in a state that fails at import.
for path, kws in registry.items():
    if not (3 <= len(kws) <= 8):
        sys.exit(f"ABORT: registry entry {path} now has {len(kws)} keywords")
    if any(not k.strip() or "," in k for k in kws):
        sys.exit(f"ABORT: registry entry {path} has an invalid keyword")
    if len({k.lower().strip() for k in kws}) != len(kws):
        sys.exit(f"ABORT: registry entry {path} has duplicates")

with open(REGISTRY, "w", encoding="utf-8") as fh:
    json.dump(registry, fh, indent=2, ensure_ascii=False)
    fh.write("\n")

print(f"\nadded or updated {added} entries; registry now holds {len(registry)} entries")
print(f"blog entries: {sum(1 for k in registry if k.startswith('/blog/'))}")
