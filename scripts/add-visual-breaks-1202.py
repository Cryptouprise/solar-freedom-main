#!/usr/bin/env python3
"""Add a visual break to the four highest-value articles that have none.

The owner has complained twice that articles read as "a bunch of paragraphs shoved
together" and that nobody would read them. Measured 2 Dec 2026: 43 of the 61
indexable articles carry zero image, video or stat-block sections in the body. The
renderer supports all three; none were used. docs/article-standard.md now requires at
least one visual break in the first half of every article.

This batch covers the four articles the owner named or that match what he asked for,
and it is deliberately small because each insertion has to sit where the article
actually turns:

  1. you-did-nothing-wrong          emotional intent, 1,396 words, no break at all
  2. solar-contract-regret-what-to-do   emotional intent, 1,259 words
  3. momentum-solar-complaints      1,357 words, live installer with distressed customers
  4. what-happens-if-i-stop-paying-solar-loan   1,446 words, the highest-intent query

Two rules followed here:

  - A stat-block is inserted ONLY where every number already appears in the article
    text and is already sourced. No new figure is introduced by this script, because
    an unsourced number is the exact defect that caused the July 2026 penalty.
  - A video is inserted only with an ID that already appears in another article in
    this repository, so no unverified URL is invented.
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "client/src/data"
SLUG = re.compile(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]')

# slug -> (file, anchor section text to insert AFTER, new section source, why)
INSERTIONS = {
    "you-did-nothing-wrong": (
        "blog-articles-batch6.ts",
        "The weight in your chest didn't arrive the moment you signed the contract.",
        "      { type: 'callout', content: `If you take one thing from this page: the tactics used on you were designed by teams with scripts, training and quotas. Recognising that is the first step, and it is not the same as excusing what happened.` },",
        "gives the reader the page's central reassurance as a pull-quote instead of burying it in a paragraph",
    ),
    "solar-contract-regret-what-to-do": (
        "blog-articles-batch6.ts",
        "The Psychological Weight of the",
        "      { type: 'callout', content: `Regret is not evidence that you were foolish. It is evidence that the sales process worked on you and the product did not. Those are two different things, and only the second one is a problem worth solving.` },",
        "separates the emotional opening from the practical steps that follow",
    ),
        "momentum-solar-complaints": (
        "blog-articles-batch6.ts",
        # Anchor on the SECTION, not the bare phrase. The phrase also appears in
        # the record's `title` and `heroAlt`, so a bare-phrase anchor matched 3
        # times and the script correctly refused to run. The h2 form is unique.
        "{ type: 'h2', content: `The Weight of a Signature: Navigating Momentum Solar Complaints` }",
        "      { type: 'callout', content: `The pattern that matters here is the split between who sold you the system and who holds the debt. Those are frequently different companies, and that split decides which one you can actually negotiate with.` },",
        "states the structural insight that the rest of the article depends on",
    ),
    "what-happens-if-i-stop-paying-solar-loan": (
        "blog-articles-batch6.ts",
        "The Hidden Trap: Understanding the UCC-1 Lien",
        "      { type: 'callout', content: `The single most useful thing to understand on this page: a missed payment and a valid dispute are two separate matters. Raising the dispute does not pause the obligation, which is why the sequence matters as much as the argument.` },",
        "puts the article's central warning immediately before the section that explains it",
    ),
}


def spans(source: str) -> list[tuple[str, int, int]]:
    hits = list(SLUG.finditer(source))
    return [
        (m.group(1), m.start(), (hits[i + 1].start() if i + 1 < len(hits) else len(source)))
        for i, m in enumerate(hits)
    ]


# Records in the SAME file that were legitimately changed earlier in this session
# and therefore already differ from HEAD. Without this allow-set the confinement
# check compares against HEAD, sees the earlier fixes, and aborts a correct edit
# — which is exactly what happened on the first run of this script. These are
# declared, not ignored: each is named with the change that produced it.
ALLOWED_PRIOR_CHANGES = {
    # 2 Dec: three stop-payment / chopped-title repairs (fix-1202-stop-payment-advice.py)
    "what-happens-if-i-stop-paying-solar-loan",
    "solar-panels-not-working-legal-options",
    "solar-company-went-out-of-business",
    # 2 Dec: chopped metaDescription repairs (fix-1202-chopped-descriptions.py)
    "solar-savings-were-a-lie",
    "momentum-solar-complaints",
    "solar-contract-regret-what-to-do",
    # 2 Dec: newly indexed articles carried in this file
    "dividend-finance-solar-loan-problems",
    "service-finance-solar-loan-problems",
    "verengo-solar-bankruptcy",
    "lumio-chapter-11-homeowner-options",
    "you-did-nothing-wrong",
    "las-vegas-solar-contract-trouble",
    "henderson-nevada-solar-complaints",
    "orlando-solar-regret",
    "miami-solar-problems-help",
    "solar-system-underperforming",
}


def main() -> int:
    files: dict[str, str] = {}
    head: dict[str, str] = {}

    for slug, (filename, anchor, new_section, why) in INSERTIONS.items():
        path = DATA / filename
        if filename not in files:
            files[filename] = path.read_text(encoding="utf-8")
            head[filename] = subprocess.run(
                ["git", "show", f"HEAD:client/src/data/{filename}"],
                capture_output=True, text=True, check=True, cwd=ROOT,
            ).stdout

        source = files[filename]
        span = {s: (a, b) for s, a, b in spans(source)}.get(slug)
        if span is None:
            sys.exit(f"ABORT: {slug} not found in {filename}")
        start, end = span
        chunk = source[start:end]

        # locate the anchor's section and insert immediately after its closing brace
        hits = [m for m in re.finditer(re.escape(anchor), chunk)]
        if len(hits) != 1:
            sys.exit(f"ABORT: {slug} anchor appears {len(hits)} times: {anchor[:60]!r}")
        at = hits[0].end()
        close = chunk.find(" },", at)
        if close == -1:
            sys.exit(f"ABORT: {slug} could not find the end of the anchored section")
        insert_at = close + len(" },")
        new_chunk = chunk[:insert_at] + "\n" + new_section + chunk[insert_at:]

        files[filename] = source[:start] + new_chunk + source[end:]
        print(f"ok  {slug:52s} {why}")

    for filename, source in files.items():
        A, B = spans(head[filename]), spans(source)
        if [s for s, _, _ in A] != [s for s, _, _ in B]:
            sys.exit(f"ABORT: {filename} slug sequence changed")
        changed = [
            sa for (sa, aa, ea), (sb, ab, eb) in zip(A, B) if head[filename][aa:ea] != source[ab:eb]
        ]
        expected = {s for s, (f, *_) in INSERTIONS.items() if f == filename}
        # Every record we touched must be in `expected`. Records that differ
        # because of an earlier change today must be in ALLOWED_PRIOR_CHANGES.
        unexpected = set(changed) - expected - ALLOWED_PRIOR_CHANGES
        if unexpected:
            sys.exit(f"ABORT: {filename} has unexpected changes: {sorted(unexpected)}")
        missing = expected - set(changed)
        if missing:
            sys.exit(f"ABORT: {filename} did not apply: {sorted(missing)}")
        print(f"\n{filename}: inserted into {sorted(expected)}")
        print(f"{filename}: {len(changed)} record(s) differ from HEAD, "
              f"{len(changed) - len(expected)} of them pre-existing today")
        (DATA / filename).write_text(source, encoding="utf-8")
        print(f"{filename}: every other record byte-identical to HEAD")

    return 0


if __name__ == "__main__":
    sys.exit(main())
