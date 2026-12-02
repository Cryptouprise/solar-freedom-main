#!/usr/bin/env python3
"""Index the finished, claim-clean articles that were simply switched off.

Measured 2 Dec 2026: of the 196 built blog pages, 45 were indexable, 10 were
quarantined deliberately, and 141 had never been assessed at all because they never
entered blogSlugs. Of those 141, 88 pass the claim scan with zero critical findings.

This batch takes the subset that is both claim-clean and substantive, chosen to match
what the owner asked for by name on 2 Dec 2026:

  - Las Vegas and Nevada, his active door-knocking market
  - Freedom Forever, Pink Energy and LoanPal, which he named as preferred over Sunrun
  - emotional-intent pages ("solar was a mistake", "I wish I never went solar")

Deliberately EXCLUDED, and why:
  - solar-credit-score-fears has one critical finding and needs a repair first.
  - palmetto-solar-complaints (207 words), freedom-forever-warranty-problems (201)
    and loanpal-solar-loan-complaints (172) are clean but thin. They are held back
    for enrichment rather than indexed thin, because thin pages are what produced
    the July 2026 spam-penalty recovery. The 46 articles already indexed have a
    25th percentile of 368 words and a median of 848, so 172 to 207 words is below
    the working floor of the library.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LEDGER = ROOT / "shared/index-eligibility.json"

BATCH = [
    # Las Vegas / Nevada
    "las-vegas-solar-contract-trouble",
    "henderson-nevada-solar-complaints",
    # Emotional intent
    "you-did-nothing-wrong",
    "solar-contract-regret-what-to-do",
    "solar-savings-were-a-lie",
    "orlando-solar-regret",
    "miami-solar-problems-help",
    # Installers and lenders with live distressed customers
    "momentum-solar-complaints",
    "momentum-solar-cancel-contract",
    "lumio-chapter-11-homeowner-options",
    "verengo-solar-bankruptcy",
    "service-finance-solar-loan-problems",
    "dividend-finance-solar-loan-problems",
    "what-happens-if-i-stop-paying-solar-loan",
    "solar-system-underperforming",
]

# goodleap-cancel-solar-loan-2026 is deliberately NOT in this batch. It is a redirect
# source pointing at /blog/goodleap-solar-loan-cancellation-hidden-fees-2026, which is
# already indexable, and seven separate GoodLeap aliases all consolidate there. A page
# cannot be both a redirect and an indexable page, and GoodLeap coverage already exists,
# so adding it would have created the exact contradiction fixed on 26 Nov 2026. The
# script's redirect check caught this before anything was written.

HELD_FOR_ENRICHMENT = {
    "palmetto-solar-complaints": 207,
    "freedom-forever-warranty-problems": 201,
    "loanpal-solar-loan-complaints": 172,
}
BLOCKED = {"solar-credit-score-fears": "1 critical claim finding"}


def article_words(chunk: str) -> int:
    body = chunk.split("content:", 1)[-1].split("faq:", 1)[0]
    pat = re.compile(
        r'\{\s*type:\s*["\']([a-z0-9-]+)["\']\s*,\s*content:\s*(["\'`])((?:\\[\s\S]|(?!\2)[\s\S])*?)\2'
    )
    return sum(len(re.findall(r"\w+", m.group(3))) for m in pat.finditer(body))


def load_records() -> dict[str, str]:
    out: dict[str, str] = {}
    for path in sorted((ROOT / "client/src/data").glob("blog*.ts")):
        raw = path.read_text(encoding="utf-8")
        hits = list(re.finditer(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]', raw))
        for i, m in enumerate(hits):
            end = hits[i + 1].start() if i + 1 < len(hits) else len(raw)
            out.setdefault(m.group(1), raw[m.start():end])
    return out


def main() -> int:
    records = load_records()
    ledger = json.loads(LEDGER.read_text(encoding="utf-8"))
    current = set(ledger["blogSlugs"])

    missing = [s for s in BATCH if s not in records]
    if missing:
        sys.exit(f"ABORT: slugs not found in data files: {missing}")

    already = [s for s in BATCH if s in current]
    to_add = [s for s in BATCH if s not in current]

    print(f"ledger blogSlugs before : {len(current)}")
    print(f"batch size              : {len(BATCH)}")
    print(f"already indexable       : {len(already)}")
    print(f"to add                  : {len(to_add)}")
    if already:
        print(f"   {already}")
    print()

    # A redirect source must never also be indexable. This is the contradiction the
    # 26 Nov 2026 work fixed, so re-check it here rather than discover it in the build.
    redirects = json.loads((ROOT / "shared/seo-redirects.json").read_text(encoding="utf-8"))
    redirect_slugs = {
        k.replace("/blog/", "") for k in list(redirects["blog"]) + list(redirects["public"])
    }
    clash = sorted(set(to_add) & redirect_slugs)
    if clash:
        sys.exit(f"ABORT: these are redirect sources and cannot be indexable: {clash}")

    for slug in to_add:
        words = article_words(records[slug])
        if words < 250:
            sys.exit(f"ABORT: {slug} is only {words} words, below the 250 floor")
        print(f"  + {slug:52s} {words:5d} words")

    if not to_add:
        print("nothing to do")
        return 0

    ledger["blogSlugs"] = sorted(current | set(to_add))
    ledger["asOf"] = "2026-12-02"
    LEDGER.write_text(json.dumps(ledger, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\nledger blogSlugs after  : {len(ledger['blogSlugs'])}")

    print("\n=== held back ===")
    for slug, words in HELD_FOR_ENRICHMENT.items():
        print(f"  ENRICH  {slug:50s} {words:5d} words")
    for slug, why in BLOCKED.items():
        print(f"  BLOCKED {slug:50s} {why}")

    print("\n=== ledger diff ===")
    before = subprocess.run(
        ["git", "show", "HEAD:shared/index-eligibility.json"],
        capture_output=True, text=True, check=True, cwd=ROOT,
    ).stdout.splitlines()
    after = LEDGER.read_text(encoding="utf-8").splitlines()
    import difflib
    body = [
        d for d in difflib.unified_diff(before, after, lineterm="", n=0)
        if d.startswith(("+", "-")) and not d.startswith(("+++", "---"))
    ]
    print(f"{len(body)} changed lines")
    for d in body[:30]:
        print(f"   {d}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
