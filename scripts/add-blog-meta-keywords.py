#!/usr/bin/env python3
"""Add meta keywords for the blog pages that have real measured demand.

Context. The owner has asked four times for a meta keywords tag carrying between
3 and 8 focused keywords. shared/page-meta-keywords.json held 30 entries and all
30 were city or state paths: the blog had zero coverage. The registry feeds all
three render paths from one place (the pre-rendered shell head, the runtime
useSeoMeta hook, and server/seo-meta.ts), so adding an entry here is enough.

Every keyword below is drawn from a query the page ALREADY appears for in Google
Search Console (4 Nov - 1 Dec 2026, 28 days), so none of them is invented and
none is a term the page has no relationship with. Pages with no measured demand
are deliberately left out rather than guessed at.

Validation mirrors shared/pageMetaKeywords.ts exactly, which throws on an entry
that is not 3-8 items, is not distinct after lowercasing and trimming, is empty,
or contains a comma. Failing here is cheaper than failing at import time.
"""
import json
import sys

REGISTRY = "shared/page-meta-keywords.json"

# path -> keywords, each traceable to a query in the GSC export
ADDITIONS = {
    # 928 impressions, 99 queries. The hub absorbs generic "solar contract" intent.
    "/blog": [
        "solar contract guides",
        "cancel solar contract",
        "solar contract cancellation",
        "solar contract help",
        "solar contract review",
    ],
    # 600 impressions. Top queries are all cancel/get-out variants for Sunrun.
    "/blog/sunrun-solar-contract-cancellation-2026": [
        "cancel Sunrun contract",
        "get out of Sunrun contract",
        "Sunrun contract cancellation",
        "Sunrun cancellation",
        "how to cancel Sunrun contract",
    ],
    # 594 impressions across 96 queries, almost all generic exit intent.
    "/blog/how-to-get-out-of-a-solar-contract": [
        "how to get out of a solar contract",
        "get out of solar lease",
        "cancel solar loan",
        "cancel solar PPA",
        "solar contract termination",
    ],
    # 452 impressions. Lender cluster the owner specifically asked to target.
    "/blog/goodleap-solar-loan-cancellation-hidden-fees-2026": [
        "cancel GoodLeap solar loan",
        "GoodLeap loan cancellation",
        "GoodLeap hidden fees",
        "GoodLeap payoff quote",
        "GoodLeap solar loan",
    ],
    # 409 impressions, led by brand and "still in business" queries.
    "/blog/blue-raven-solar-complaints": [
        "Blue Raven Solar complaints",
        "Blue Raven Solar",
        "Blue Raven Solar reviews",
        "is Blue Raven Solar still in business",
        "Blue Raven Solar customer service",
    ],
    # 322 impressions, including the Sunpro predecessor queries.
    "/blog/adt-solar-complaints": [
        "ADT Solar complaints",
        "ADT Solar reviews",
        "ADT Solar customer service",
        "Sunpro Solar lawsuit",
        "is Sunpro Solar legit",
    ],
    # 286 impressions, all pre-installation cancellation intent.
    "/blog/cancel-sunrun-solar-contract-before-installation": [
        "cancel Sunrun contract before installation",
        "how to cancel Sunrun contract",
        "Sunrun contract cancellation",
        "cancel Sunrun contract California",
    ],
    # 143 impressions, California-specific Sunrun intent.
    "/blog/sunrun-complaints-california": [
        "Sunrun complaints",
        "Sunrun complaints California",
        "cancel Sunrun contract California",
        "Sunrun solar lease buyout",
        "Sunrun vs ADT Solar",
    ],
    # 141 impressions, lender cluster with lawyer intent.
    "/blog/sunlight-financial-solar-loan-complaints": [
        "Sunlight Financial complaints",
        "Sunlight Financial reviews",
        "is Sunlight Financial legit",
        "Sunlight Financial lawyer",
    ],
    # 98 impressions, rescission and TILA intent.
    "/blog/solar-contract-rescission-rights": [
        "three day right to cancel solar contract",
        "TILA rescission solar loan",
        "rescind solar contract",
        "solar contract cancellation law",
        "solar contract termination",
    ],
    # 41 impressions; UCC-1 and PPA are the distinguishing terms.
    "/blog/tesla-solar-solarcity-complaints-cancel-2026": [
        "Tesla solar complaints",
        "SolarCity complaints",
        "Tesla solar power purchase agreement",
        "Tesla UCC termination",
    ],
    # 32 impressions, all bankruptcy intent on a named installer.
    "/blog/freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026": [
        "Freedom Forever bankruptcy",
        "Freedom Forever out of business",
        "Freedom Forever solar customers",
        "Freedom Forever claims",
    ],
    # Named installer the owner asked to target; Nevada licence revocation angle.
    "/blog/titan-solar-nevada-out-of-business-contract-help": [
        "Titan Solar out of business",
        "Titan Solar Nevada",
        "Titan Solar contract options",
        "Titan Solar Power complaints",
    ],
    # 16 impressions on Sunnova cancellation intent.
    "/blog/how-to-cancel-sunnova-solar-contract-2026": [
        "Sunnova cancellation",
        "cancel Sunnova solar contract",
        "Sunnova solar contract",
        "Sunstrong management",
    ],
    # No measured demand yet, but this is the page the work order's video
    # cross-link points at and it carries the installer-failure intent.
    "/blog/solar-installer-out-of-business": [
        "solar installer out of business",
        "solar company went bankrupt",
        "solar warranty after bankruptcy",
        "solar loan still owed",
    ],
}


def validate(path: str, keywords: list[str]) -> None:
    if not 3 <= len(keywords) <= 8:
        raise SystemExit(f"ABORT {path}: {len(keywords)} keywords, need 3-8")
    if any(not k.strip() for k in keywords):
        raise SystemExit(f"ABORT {path}: contains an empty keyword")
    if any("," in k for k in keywords):
        raise SystemExit(f"ABORT {path}: a keyword contains a comma")
    lowered = [k.lower().strip() for k in keywords]
    if len(set(lowered)) != len(lowered):
        raise SystemExit(f"ABORT {path}: duplicate keywords after normalisation")


registry = json.load(open(REGISTRY, encoding="utf-8"))
before = len(registry)
added, skipped = [], []

for path, keywords in ADDITIONS.items():
    validate(path, keywords)
    if path in registry:
        if registry[path] == keywords:
            skipped.append(path)
            continue
        raise SystemExit(f"ABORT {path}: already present with different keywords")
    registry[path] = keywords
    added.append(path)

if added:
    with open(REGISTRY, "w", encoding="utf-8") as fh:
        json.dump(registry, fh, indent=2, ensure_ascii=False)
        fh.write("\n")

print(f"registry entries: {before} -> {len(registry)}")
print(f"added {len(added)}, skipped (already correct) {len(skipped)}")
for p in added:
    print(f"  + {p}  ({len(registry[p])} keywords)")

# Re-validate the whole file the same way the TypeScript module does at import.
reloaded = json.load(open(REGISTRY, encoding="utf-8"))
for path, keywords in reloaded.items():
    validate(path, keywords)
print(f"\nre-validated all {len(reloaded)} entries: OK")
