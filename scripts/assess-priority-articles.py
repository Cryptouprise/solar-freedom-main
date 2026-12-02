#!/usr/bin/env python3
"""
Assess specific noindex articles against their REAL rendered HTML.

`scripts/audit-indexable-trust-claims.py` reads the sitemap, so it can only ever
see pages that are already indexable. That is correct for its job, but it means
a candidate article is invisible to it right up until the moment it goes live --
exactly the gap that let the unsourced track record on
solar-contract-regret-what-to-do sit unnoticed until indexing turned it red.

This script closes that gap for a named list of candidates. It imports RULES,
sentences() and should_skip() from the real scanner rather than re-declaring
them, and it evaluates the BUILT page rather than the source file.

Why the built page and not the source: the scanner operates on visible text,
which is what a reader and a regulator actually see. A first version of this
script ran the patterns over the raw TypeScript record, and it produced three
critical findings that do not exist in the rendered page -- because the source
carries field names, escapes and structural syntax that the rendered page does
not, and because the sentence splitter behaves differently on it. Evaluating the
source is a different question with a different answer, and only one of them is
the one that matters.
"""
import importlib.util
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "dist/public")

spec = importlib.util.spec_from_file_location(
    "trust_scanner", os.path.join(ROOT, "scripts/audit-indexable-trust-claims.py")
)
sc = importlib.util.module_from_spec(spec)
sys.modules["trust_scanner"] = sc
try:
    spec.loader.exec_module(sc)
except SystemExit:
    pass
RULES = sc.RULES
sentences = sc.sentences
should_skip = sc.should_skip

TARGETS = [
    "pink-energy-bankruptcy-what-customers-can-do",
    "pink-energy-bankruptcy-homeowners",
    "loanpal-solar-loan-complaints",
    "palmetto-solar-complaints",
    "freedom-forever-warranty-problems",
    "solar-credit-score-fears",
]


def visible_text(path: str) -> str:
    try:
        from bs4 import BeautifulSoup
    except ImportError:
        sys.exit("beautifulsoup4 is required: pip install beautifulsoup4")
    soup = BeautifulSoup(open(path, encoding="utf-8").read(), "html.parser")
    for node in soup(["script", "style", "noscript"]):
        node.decompose()
    return soup.get_text(" ", strip=True)


def main() -> int:
    elig = json.load(open(os.path.join(ROOT, "shared/index-eligibility.json")))
    indexed = set(elig["blogSlugs"])
    quarantine = set(elig.get("trustQuarantine", []))

    total_crit = 0
    for slug in TARGETS:
        path = os.path.join(DIST, "blog", slug, "index.html")
        if not os.path.exists(path):
            print(f"\n{slug}\n  NOT BUILT -- cannot assess")
            continue
        html = open(path, encoding="utf-8").read()
        robots = ""
        m = __import__("re").search(r'<meta name="robots" content="([^"]*)"', html)
        if m:
            robots = m.group(1)

        text = visible_text(path)
        seen = set()
        findings = []
        for sentence in sentences(text):
            for rule in RULES:
                if not rule.pattern.search(sentence) or should_skip(rule, sentence):
                    continue
                key = (rule.code, sentence)
                if key in seen:
                    continue
                seen.add(key)
                findings.append((rule.severity, rule.code, sentence))

        crit = [f for f in findings if f[0] == "critical"]
        high = [f for f in findings if f[0] == "high"]
        total_crit += len(crit)

        print(f"\n{'=' * 74}")
        print(f"{slug}")
        print(f"  robots={robots!r}  indexable={slug in indexed}  quarantine={slug in quarantine}")
        print(f"  visible words={len(text.split())}  findings: {len(crit)} critical, {len(high)} high")
        for sev, code, sentence in crit:
            print(f"    CRITICAL {code}:")
            print(f"       {sentence[:280]}")
        for sev, code, sentence in high:
            print(f"    high     {code}:")
            print(f"       {sentence[:200]}")
        if not findings:
            print("    clean -- no rule fired")

    print(f"\n{'=' * 74}")
    print(f"TOTAL critical findings across the candidates: {total_crit}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
