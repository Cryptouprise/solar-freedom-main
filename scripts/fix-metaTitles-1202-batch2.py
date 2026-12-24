#!/usr/bin/env python3
"""Shorten four metaTitles that exceed the 70-character fitter cap.

These four articles were never indexable, so server/metaTitleTruncation.test.ts never
examined them. The moment they entered blogSlugs the guard caught all four, which is
the guard working exactly as intended: it fails at authoring and indexing time rather
than after a build ships a title cut mid-clause.

Measured before: dividend-finance-solar-loan-problems 74 chars, momentum-solar-cancel-
contract 76, service-finance-solar-loan-problems 71, verengo-solar-bankruptcy 82. Each
shipped a truncated <title> that disagreed with the page's own H1.

Two traps this script had to clear, both found by the script refusing to run:

  1. The same string appears TWICE in a record, once as `title` (which feeds the H1)
     and once as `metaTitle` (which is capped). Only metaTitle may change, so the
     replacement is anchored on the `metaTitle:` field rather than the bare string.
  2. All four records live in the SAME file. Verifying each edit against HEAD
     immediately after writing it compares against a file that already holds the
     previous three edits, which is a false alarm. The file is therefore read once,
     all replacements are applied in memory, and a single verification runs against
     the final text.
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "client/src/data/blog-articles-batch8.ts"
CAP = 70

FIXES = {
    "dividend-finance-solar-loan-problems": (
        "Dividend Finance Solar Loan Problems: What Homeowners Can Do to Break Free",
        "Dividend Finance Solar Loan Problems: How Homeowners Can Break Free",
    ),
    "momentum-solar-cancel-contract": (
        "Momentum Solar Complaints: How to Cancel Your Contract and Protect Your Home",
        "Momentum Solar Complaints: How to Cancel Your Contract",
    ),
    "service-finance-solar-loan-problems": (
        "Service Finance Solar Loan Problems: A Homeowner's Guide to Getting Out",
        "Service Finance Solar Loan Problems: A Homeowner's Guide",
    ),
    "verengo-solar-bankruptcy": (
        "Verengo Solar Bankruptcy: What Homeowners Need to Know to Protect Their Investment",
        "Verengo Solar Bankruptcy: What Homeowners Need to Know",
    ),
}


def fit_meta_title(text: str, cap: int = CAP) -> str:
    """Mirror of fitMetaTitle so a replacement can be proven not to be cut."""
    if len(text) <= cap:
        return text
    cut = text[:cap]
    for sep in (". ", "! ", "? ", "; ", ": ", " \u2014 ", " \u2013 ", ", "):
        i = cut.rfind(sep)
        if i > cap * 0.6:
            return cut[:i].rstrip()
    i = cut.rfind(" ")
    return cut[:i].rstrip() if i > 0 else cut


def record_span(source: str, slug: str) -> tuple[int, int] | None:
    hits = list(re.finditer(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]', source))
    for i, m in enumerate(hits):
        if m.group(1) == slug:
            return m.start(), (hits[i + 1].start() if i + 1 < len(hits) else len(source))
    return None


def main() -> int:
    # pre-flight: every replacement must fit and survive the fitter untouched
    for slug, (old, new) in FIXES.items():
        if len(new) > CAP:
            sys.exit(f"ABORT: replacement for {slug} is {len(new)} chars, over {CAP}")
        if fit_meta_title(new) != new:
            sys.exit(f"ABORT: fitter would still cut {slug} -> {fit_meta_title(new)!r}")

    source = TARGET.read_text(encoding="utf-8")
    original = source

    # apply every replacement in memory, one record at a time
    for slug, (old, new) in FIXES.items():
        span = record_span(source, slug)
        if span is None:
            sys.exit(f"ABORT: {slug} not found in {TARGET.name}")
        start, end = span
        chunk = source[start:end]

        pattern = re.compile(r'(\bmetaTitle:\s*\n\s*)(["\'`])' + re.escape(old) + r'\2')
        hits = pattern.findall(chunk)
        if len(hits) != 1:
            sys.exit(
                f"ABORT: {slug} has {len(hits)} metaTitle fields holding the authored "
                f"title (bare-string copies in the record: {chunk.count(old)})"
            )
        new_chunk = pattern.sub(
            lambda mm: f"{mm.group(1)}{mm.group(2)}{new}{mm.group(2)}", chunk, count=1
        )
        source = source[:start] + new_chunk + source[end:]
        print(f"ok  {slug:46s} {len(old):3d} -> {len(new):3d} chars")

    # --- verify against HEAD now that the file is final ----------------------
    head = subprocess.run(
        ["git", "show", f"HEAD:{TARGET.relative_to(ROOT).as_posix()}"],
        capture_output=True, text=True, check=True, cwd=ROOT,
    ).stdout

    # every record except the four targets must be byte-identical, in order
    def spans(source: str) -> list[tuple[str, int, int]]:
        hits = list(re.finditer(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]', source))
        out = []
        for i, m in enumerate(hits):
            end = hits[i + 1].start() if i + 1 < len(hits) else len(source)
            out.append((m.group(1), m.start(), end))
        return out

    a, b = spans(head), spans(source)
    if [s for s, _, _ in a] != [s for s, _, _ in b]:
        sys.exit("ABORT: the slug sequence changed, which means a record was lost or added")

    changed = []
    for (slug_a, s_a, e_a), (slug_b, s_b, e_b) in zip(a, b):
        if head[s_a:e_a] != source[s_b:e_b]:
            changed.append(slug_a)
    print(f"\nrecords changed: {len(changed)} -> {changed}")

    if set(changed) != set(FIXES):
        sys.exit(f"ABORT: changed set {set(changed)} does not equal the intended {set(FIXES)}")

    # every non-target record byte-identical, verified by reconstruction
    for (slug_a, s_a, e_a), (slug_b, s_b, e_b) in zip(a, b):
        if slug_a in FIXES:
            continue
        if head[s_a:e_a] != source[s_b:e_b]:
            sys.exit(f"ABORT: non-target record {slug_a} changed")

    print("non-target records byte-identical: verified")
    TARGET.write_text(source, encoding="utf-8")
    print(f"\n{TARGET.name} written; {len(FIXES)} metaTitles now inside the {CAP}-char cap")
    return 0


if __name__ == "__main__":
    sys.exit(main())
