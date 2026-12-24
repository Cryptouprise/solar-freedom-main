#!/usr/bin/env python3
"""Assess the never-indexed articles before any of them is made indexable.

The claim scan answers "is this safe to publish". It does not answer "is this worth
publishing". The owner complained on 2 Dec 2026 about articles that are walls of
text, about pages nobody would read, and separately about duplicate city pages. So
before adding a slug to index-eligibility.json this script measures the things that
complaint was about, per candidate:

  words        total visible words in the article body
  h2           section count; one heading means one wall of text
  types        which of p/h2/h3/list/callout/warning/quote/stat-block/image/video appear
  visuals      image + video + stat-block count, the thing the standard now requires
  faq          FAQ entries
  longest      the longest run of consecutive paragraph sections
  dup_of       the most similar other article by 5-gram Jaccard, with its score

A near-duplicate is the risk the owner has already been burned by, so a candidate
whose best similarity to another article is high is reported rather than quietly
indexed.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "client/src/data"

CANDIDATES = [
    # Las Vegas / Nevada - the owner's active door-knocking market
    "las-vegas-solar-contract-trouble",
    "henderson-nevada-solar-complaints",
    # Freedom Forever / Pink Energy / LoanPal - the owner's stated favourites
    "freedom-forever-warranty-problems",
    "loanpal-solar-loan-complaints",
    "goodleap-cancel-solar-loan-2026",
    # Emotional intent - the owner asked about "I wish I never went solar"
    "solar-savings-were-a-lie",
    "solar-contract-regret-what-to-do",
    "you-did-nothing-wrong",
    "orlando-solar-regret",
    # Installers and lenders with live distressed customers
    "momentum-solar-complaints",
    "momentum-solar-cancel-contract",
    "palmetto-solar-complaints",
    "lumio-chapter-11-homeowner-options",
    "verengo-solar-bankruptcy",
    "dividend-finance-solar-loan-problems",
    "service-finance-solar-loan-problems",
    "solar-credit-score-fears",
    "what-happens-if-i-stop-paying-solar-loan",
    "solar-system-underperforming",
    "miami-solar-problems-help",
]


def strip_comments(source: str) -> str:
    return re.sub(r"/\*[\s\S]*?\*/", "", source).replace(
        re.sub(r"(^|[^:])//[^\n]*", r"\1", "")
    )


def load_records() -> dict[str, dict]:
    """Every blog record, keyed by slug, with its own source chunk."""
    out: dict[str, dict] = {}
    for path in sorted(DATA.glob("blog*.ts")):
        raw = path.read_text(encoding="utf-8")
        hits = list(re.finditer(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]', raw))
        for i, m in enumerate(hits):
            slug = m.group(1)
            end = hits[i + 1].start() if i + 1 < len(hits) else len(raw)
            out.setdefault(slug, {"file": path.name, "chunk": raw[m.start():end]})
    return out


def sections(chunk: str) -> list[tuple[str, str]]:
    """(type, text) for each content section, in order."""
    body = chunk.split("content:", 1)[-1]
    body = body.split("faq:", 1)[0]
    found: list[tuple[str, str]] = []
    for m in re.finditer(
        # The type alternation MUST allow digits: "h2" and "h3" are section types,
        # and a [a-z-]+ class silently skips every heading, which reports a whole
        # library as having zero h2 sections when it has many. Verified against
        # blog-articles-batch6.ts: you-did-nothing-wrong really has 4 h2 and 3 h3.
        r'\{\s*type:\s*["\']([a-z0-9-]+)["\']\s*,\s*content:\s*(["\'`])((?:\\[\s\S]|(?!\2)[\s\S])*?)\2',
        body,
    ):
        found.append((m.group(1), m.group(3)))
    # stat-block / image / video carry no `content`, so count them separately
    for m in re.finditer(r'\{\s*type:\s*["\'](stat-block|image|video)["\']', body):
        found.append((m.group(1), ""))
    return found


def longest_paragraph_run(secs: list[tuple[str, str]]) -> int:
    best = run = 0
    for kind, _ in secs:
        if kind == "p":
            run += 1
            best = max(best, run)
        else:
            run = 0
    return best


def shingles(text: str, n: int = 5) -> set[str]:
    words = re.findall(r"[a-z]+", text.lower())
    return {" ".join(words[i : i + n]) for i in range(max(0, len(words) - n + 1))}


def main() -> int:
    records = load_records()
    missing = [s for s in CANDIDATES if s not in records]
    if missing:
        print(f"NOT FOUND in data files: {missing}\n")

    shingle_index = {
        slug: shingles(re.sub(r"\\[a-z]", " ", rec["chunk"]))
        for slug, rec in records.items()
    }

    rows = []
    for slug in CANDIDATES:
        rec = records.get(slug)
        if not rec:
            continue
        chunk = rec["chunk"]
        secs = sections(chunk)
        words = sum(len(re.findall(r"\w+", t)) for _, t in secs)
        kinds = {k for k, _ in secs}
        visuals = sum(1 for k, _ in secs if k in {"image", "video", "stat-block"})
        faq = len(re.findall(r"\bq:\s*[`\"']", chunk))

        mine = shingle_index[slug]
        best_slug, best_score = "", 0.0
        for other, other_sh in shingle_index.items():
            if other == slug or not mine or not other_sh:
                continue
            inter = len(mine & other_sh)
            if not inter:
                continue
            score = inter / len(mine | other_sh)
            if score > best_score:
                best_slug, best_score = other, score

        rows.append(
            {
                "slug": slug,
                "file": rec["file"],
                "words": words,
                "h2": sum(1 for k, _ in secs if k == "h2"),
                "sections": len(secs),
                "types": "".join(
                    sorted(
                        {
                            "p": "p",
                            "h2": "2",
                            "h3": "3",
                            "list": "L",
                            "callout": "c",
                            "warning": "w",
                            "quote": "q",
                            "stat-block": "s",
                            "image": "I",
                            "video": "V",
                        }.get(k, "?")
                        for k in kinds
                    )
                ),
                "visuals": visuals,
                "faq": faq,
                "longest": longest_paragraph_run(secs),
                "dup_of": best_slug,
                "dup": round(best_score, 3),
            }
        )

    rows.sort(key=lambda r: r["words"], reverse=True)

    print(
        f"{'slug':52s} {'words':>6s} {'h2':>3s} {'vis':>4s} {'faq':>4s} "
        f"{'run':>4s} {'dup':>6s}  dup_of"
    )
    print("-" * 132)
    for r in rows:
        flag = ""
        if r["words"] < 700:
            flag += " THIN"
        if r["dup"] >= 0.25:
            flag += " DUP"
        if r["longest"] > 3:
            flag += " WALL"
        print(
            f"{r['slug']:52s} {r['words']:6d} {r['h2']:3d} {r['visuals']:4d} "
            f"{r['faq']:4d} {r['longest']:4d} {r['dup']:6.3f}  {r['dup_of']}{flag}"
        )

    Path("/tmp/candidate_assessment.json").write_text(
        json.dumps(rows, indent=2) + "\n", encoding="utf-8"
    )
    print(f"\nwrote /tmp/candidate_assessment.json ({len(rows)} rows)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
