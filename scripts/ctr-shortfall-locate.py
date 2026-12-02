#!/usr/bin/env python3
"""Locate which queries carry a page's CTR shortfall.

Why this exists: the page-level test says a page is short on clicks, but not
WHICH queries are short. Rewriting a title to fix a page-level number is guesswork
unless you know which queries are under-performing, because a title can only
change the snippet a searcher sees for the queries the page already ranks for.

Method: per query, expected clicks = that query's own position band x its own
impressions. Report the shortfall per query, sorted by absolute shortfall, with a
one-tailed Poisson p per query. Queries whose shortfall is inside noise are shown
but marked, so a single high-volume query with 0 clicks is not mistaken for a
trend when the expectation there was under one click.

Usage: python3 scripts/ctr-shortfall-locate.py <gsc_page_query_json> <page_substring>
Reads a JSON list of {keys:[query,page], clicks, impressions, ctr, position}.
Writes nothing.
"""
import json
import math
import sys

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
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    rows = json.load(open(sys.argv[1]))
    needle = sys.argv[2]
    sel = [r for r in rows if len(r["keys"]) >= 2 and needle in r["keys"][1]]
    if not sel:
        print("no rows matched", needle)
        return 1
    page = sel[0]["keys"][1]
    impr = sum(r["impressions"] for r in sel)
    clicks = sum(r["clicks"] for r in sel)
    expected = sum(expected_ctr(r["position"]) * r["impressions"] for r in sel)
    print(f"PAGE {page}")
    print(f"  queries {len(sel)} | impr {impr} | clicks {clicks} | expected {expected:.1f} "
          f"| shortfall {expected - clicks:.1f} | p {poisson_cdf(clicks, expected):.4f}")
    print()
    out = []
    for r in sel:
        e = expected_ctr(r["position"]) * r["impressions"]
        out.append((e - r["clicks"], r, e, poisson_cdf(r["clicks"], e)))
    out.sort(key=lambda x: -x[0])
    print(f'{"short":>6} {"exp":>6} {"clk":>4} {"impr":>6} {"pos":>5} {"p":>6}  query')
    print("-" * 118)
    for short, r, e, p in out[:20]:
        flag = "" if p < 0.15 else "  (within noise)"
        print(f'{short:>6.1f} {e:>6.2f} {r["clicks"]:>4} {r["impressions"]:>6} '
              f'{r["position"]:>5.1f} {p:>6.3f}  "{r["keys"][0]}"{flag}')
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
