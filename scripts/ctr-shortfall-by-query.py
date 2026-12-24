#!/usr/bin/env python3
"""Per-query CTR shortfall test.

Why this exists: the first version of this test used each page's AVERAGE position
to compute expected clicks. That is wrong for any page whose impressions are
spread across positions, because CTR is steeply non-linear in position. A page
with 107 impressions at position 5.3 and 42 at position 16.4 does not have an
expected CTR equal to the position-7.9 band; it has the sum of each query's own
expected clicks. Using the average understates the shortfall for pages that are
strong on high-volume queries and weak on the long tail, and overstates it for
the reverse.

Method: for each (query, page) row, take that row's own position, look up the
site's own measured CTR band for that position, multiply by that row's
impressions, and sum. Compare with actual clicks using a one-tailed Poisson
shortfall. Only pages whose shortfall cannot plausibly be explained by volume
are reported as defects.

CTR bands are the site's own 90-day measured curve, not an industry curve, so
the comparison is like-for-like. Bands are deliberately coarse: the site has
few clicks, and a fine curve would fit noise.

Usage: python3 scripts/ctr-shortfall-by-query.py <gsc_page_query_json> [min_impr]
Reads a JSON list of {keys:[query,page], clicks, impressions, ctr, position}.
Writes nothing.
"""
import json
import math
import sys
from collections import defaultdict

# Site's own measured CTR by position band (90-day Search Console window).
# Kept identical to scripts/ctr-significance.py so both tools agree.
CTR_BY_POSITION = [
    (1, 3, 0.110),
    (3, 5, 0.070),
    (5, 8, 0.025),
    (8, 12, 0.010),
    (12, 20, 0.004),
    (20, 1000, 0.001),
]


def expected_ctr(position: float) -> float:
    for lo, hi, ctr in CTR_BY_POSITION:
        if lo <= position < hi:
            return ctr
    return 0.001


def poisson_cdf(k: int, lam: float) -> float:
    """P(X <= k) for X ~ Poisson(lam). Exact, no scipy dependency."""
    if lam <= 0:
        return 1.0
    total = 0.0
    term = math.exp(-lam)
    for i in range(k + 1):
        total += term
        if term < 1e-18:
            break
        term *= lam / (i + 1)
    return min(total, 1.0)


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    src = sys.argv[1]
    min_impr = int(sys.argv[2]) if len(sys.argv) > 2 else 100
    rows = json.load(open(src))

    by_page = defaultdict(list)
    for r in rows:
        keys = r["keys"]
        if len(keys) < 2:
            continue
        query, page = keys[0], keys[1]
        by_page[page].append(r)

    results = []
    for page, prows in by_page.items():
        impr = sum(r["impressions"] for r in prows)
        if impr < min_impr:
            continue
        clicks = sum(r["clicks"] for r in prows)
        # Per-query expected clicks: each row uses its OWN position band.
        expected = sum(expected_ctr(r["position"]) * r["impressions"] for r in prows)
        if expected <= 0:
            continue
        p = poisson_cdf(clicks, expected)
        results.append({
            "page": page,
            "clicks": clicks,
            "impr": impr,
            "expected": expected,
            "shortfall": expected - clicks,
            "p": p,
            "avg_pos": sum(r["position"] * r["impressions"] for r in prows) / impr,
            "queries": len(prows),
        })

    results.sort(key=lambda x: x["p"])
    print(f"{'page':66s} {'clk':>4} {'impr':>6} {'pos':>5} {'expClk':>7} {'short':>6} {'p':>7}  verdict")
    print("-" * 128)
    for r in results:
        verdict = "REAL DEFECT" if r["p"] < 0.05 else ("weak" if r["p"] < 0.15 else "noise")
        short = r["page"].replace("https://breakyoursolarcontract.com", "")
        print(f'{short:66s} {r["clicks"]:>4} {r["impr"]:>6} {r["avg_pos"]:>5.1f} '
              f'{r["expected"]:>7.1f} {r["shortfall"]:>6.1f} {r["p"]:>7.3f}  {verdict}')
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
