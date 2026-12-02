#!/usr/bin/env python3
"""Duplication and quality audit across the whole article library.

The owner's requirement, 2 Dec 2026: "make sure none of them are copies of anything
else, so we don't get in trouble for what we got in trouble for back in the day."
That is the July 2026 spam-penalty recovery, which removed ~276 near-duplicate thin
city pages. So this audit answers two questions per article:

  1. IS IT A COPY? Two independent measures, because either alone can mislead:
     - body 5-gram Jaccard against every other article, on article text only
     - opening-paragraph similarity, because near-duplicates usually share a hook
     A high body score means the articles genuinely overlap. A high opening score
     with a low body score means two articles open with the same template sentence,
     which is the signature of bulk generation and is what a reviewer notices.

  2. IS IT WORTH PUBLISHING? Words, headings, visual breaks, FAQ count, and the
     longest unbroken run of paragraphs - the wall-of-text problem the owner raised.

Thresholds are deliberately conservative and are reported, not silently applied.
A pair above the body threshold is a blocker. A pair above the opening threshold is
    a rewrite-the-intro lead.

KNOWN FALSE POSITIVE, verified by reading rather than assumed: the WALL flag counts
the longest run of consecutive `p` sections, so a numbered References list - one
source per paragraph - reports as a 9-paragraph run. That is the opposite of a wall
of text; it is the sourced formatting the owner asked for. The flag is left in place
because it is a prompt to look, not an assertion, and the article that triggered it
(what-happens-if-i-stop-paying-solar-loan) was opened and read before this note was
written.
"""
from __future__ import annotations

import json
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "client/src/data"
OUT = ROOT / "reports/operator-review/duplication"

SECTION = re.compile(
    r'\{\s*type:\s*["\']([a-z0-9-]+)["\']\s*,\s*content:\s*(["\'`])((?:\\[\s\S]|(?!\2)[\s\S])*?)\2'
)
SLUG = re.compile(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]')

BODY_DUP_BLOCKER = 0.30
OPENING_DUP_LEAD = 0.35


def words_of(text: str) -> list[str]:
    return re.findall(r"[a-z0-9']+", text.lower())


def shingles(tokens: list[str], n: int = 5) -> set[str]:
    return {" ".join(tokens[i : i + n]) for i in range(max(0, len(tokens) - n + 1))}


def jaccard(a: set[str], b: set[str]) -> float:
    if not a or not b:
        return 0.0
    inter = len(a & b)
    return inter / (len(a) + len(b) - inter) if inter else 0.0


def load() -> dict[str, dict]:
    out: dict[str, dict] = {}
    for path in sorted(DATA.glob("blog*.ts")):
        raw = path.read_text(encoding="utf-8")
        hits = list(SLUG.finditer(raw))
        for i, m in enumerate(hits):
            slug = m.group(1)
            end = hits[i + 1].start() if i + 1 < len(hits) else len(raw)
            chunk = raw[m.start():end]
            body = chunk.split("content:", 1)[-1].split("faq:", 1)[0]
            secs = [(s.group(1), s.group(3)) for s in SECTION.finditer(body)]
            visuals = len(re.findall(r'\{\s*type:\s*["\'](?:stat-block|image|video)["\']', body))
            faq = len(re.findall(r"\bq:\s*[`\"']", chunk))
            paras = [t for k, t in secs if k == "p"]
            run = best = 0
            for k, _ in secs:
                run = run + 1 if k == "p" else 0
                best = max(best, run)
            out.setdefault(
                slug,
                {
                    "file": path.name,
                    "sections": len(secs),
                    "h2": sum(1 for k, _ in secs if k == "h2"),
                    "h3": sum(1 for k, _ in secs if k == "h3"),
                    "lists": sum(1 for k, _ in secs if k == "list"),
                    "callouts": sum(1 for k, _ in secs if k in {"callout", "warning"}),
                    "visuals": visuals,
                    "faq": faq,
                    "longest_run": best,
                    "words": sum(len(words_of(t)) for _, t in secs),
                    "tokens": words_of(" ".join(t for _, t in secs)),
                    "opening": " ".join(words_of(paras[0]))[:400] if paras else "",
                },
            )
    return out


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    recs = load()
    eligibility = json.loads((ROOT / "shared/index-eligibility.json").read_text(encoding="utf-8"))
    indexed = set(eligibility["blogSlugs"])

    for r in recs.values():
        r["sh"] = shingles(r["tokens"])
        r["op_sh"] = shingles(words_of(r["opening"]))

    slugs = sorted(recs)
    pairs = []
    for i, a in enumerate(slugs):
        for b in slugs[i + 1 :]:
            body = jaccard(recs[a]["sh"], recs[b]["sh"])
            opening = jaccard(recs[a]["op_sh"], recs[b]["op_sh"]) if recs[a]["op_sh"] and recs[b]["op_sh"] else 0.0
            if body >= 0.12 or opening >= 0.25:
                pairs.append((a, b, body, opening))

    pairs.sort(key=lambda p: max(p[2], p[3]), reverse=True)

    blockers = [p for p in pairs if p[2] >= BODY_DUP_BLOCKER]
    leads = [p for p in pairs if p[2] < BODY_DUP_BLOCKER and p[3] >= OPENING_DUP_LEAD]

    print(f"articles analysed        : {len(recs)}")
    print(f"indexable                : {len(indexed & set(recs))}")
    print(f"pairs needing review     : {len(pairs)}")
    print(f"  body-copy blockers     : {len(blockers)}  (body >= {BODY_DUP_BLOCKER})")
    print(f"  shared-opening leads   : {len(leads)}  (opening >= {OPENING_DUP_LEAD})")
    print()

    if pairs:
        print(f"{'article A':44s} {'article B':44s} {'body':>6s} {'open':>6s}")
        print("-" * 104)
        for a, b, body, opening in pairs[:25]:
            flag = "BLOCKER" if body >= BODY_DUP_BLOCKER else ("OPENING" if opening >= OPENING_DUP_LEAD else "")
            print(f"{a:44s} {b:44s} {body:6.3f} {opening:6.3f}  {flag}")

    print()
    print("=== quality of the newly indexed batch ===")
    new = sorted(indexed & set(recs))
    print(f"{'slug':52s} {'words':>6s} {'h2':>3s} {'h3':>3s} {'L':>3s} {'C':>3s} {'vis':>4s} {'faq':>4s} {'run':>4s}")
    print("-" * 100)
    problems = []
    for slug in new:
        r = recs[slug]
        notes = []
        if r["words"] < 250:
            notes.append("THIN")
        if r["h2"] < 2:
            notes.append("FEW-H2")
        if r["longest_run"] > 3:
            notes.append("WALL")
        if r["faq"] < 3:
            notes.append("FEW-FAQ")
        print(
            f"{slug:52s} {r['words']:6d} {r['h2']:3d} {r['h3']:3d} {r['lists']:3d} "
            f"{r['callouts']:3d} {r['visuals']:4d} {r['faq']:4d} {r['longest_run']:4d}  {' '.join(notes)}"
        )
        if notes:
            problems.append((slug, notes))

    print()
    print("=== articles with no visual break in the body ===")
    novis = [s for s in new if recs[s]["visuals"] == 0]
    print(f"{len(novis)} of {len(new)} indexable articles have zero image/video/stat-block sections")
    print("Every article still has a hero image, which renders separately from body sections.")

    (OUT / "duplication-pairs.json").write_text(
        json.dumps(
            [
                {"a": a, "b": b, "body": round(body, 4), "opening": round(opening, 4)}
                for a, b, body, opening in pairs
            ],
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    (OUT / "quality-indexable.json").write_text(
        json.dumps(
            [
                {
                    "slug": s,
                    "words": recs[s]["words"],
                    "h2": recs[s]["h2"],
                    "h3": recs[s]["h3"],
                    "lists": recs[s]["lists"],
                    "callouts": recs[s]["callouts"],
                    "visuals": recs[s]["visuals"],
                    "faq": recs[s]["faq"],
                    "longest_paragraph_run": recs[s]["longest_run"],
                }
                for s in new
            ],
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"\nreports: {OUT.relative_to(ROOT)}/")
    print(f"  body-copy blockers: {len(blockers)}")
    print(f"  problems flagged  : {len(problems)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
