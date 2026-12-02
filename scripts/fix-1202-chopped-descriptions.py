#!/usr/bin/env python3
"""Fix five meta descriptions that ship cut mid-word or mid-clause.

server/firstPartyClaims.test.ts asserts that no indexable description ends
mid-phrase. It caught these five the moment they became indexable, which is the guard
working as designed. Three are hard-cut at exactly 160 characters, mid-word:

  solar-savings-were-a-lie          "...for solar contract cancella"   <- cut mid-word
  momentum-solar-complaints         "...escape predatory agreements"  <- no period
  solar-contract-regret-what-to-do  "...predatory solar contract today" <- no period
  momentum-solar-cancel-contract    "...understand your legal rights"  <- no period
  dividend-finance-solar-loan-problems  "...legal challenges"           <- no period

The first three are the worst kind: the shipped snippet ends in a fragment, so a
reader searching for these pages sees a sentence that stops mid-word. That is a CTR
cost on top of the trust cost, and it is exactly the defect class the owner has
complained about repeatedly.

Each replacement is rewritten to fit inside the 160-character fitter cap with a
complete final sentence, keeps the primary keyword, and keeps the reader benefit.
The H1 and slug are untouched.
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CAP = 160

FIXES = {
    "solar-savings-were-a-lie": (
        "Promised solar savings that never arrived? Learn why your bill is higher than before, how to spot solar fraud, and your legal rights for solar contract cancella",
        "Promised solar savings that never arrived? Learn why your bill is higher than before, how to spot solar fraud, and what your legal rights actually are.",
    ),
    "momentum-solar-complaints": (
        "Struggling with Momentum Solar complaints? Discover how consumer protection laws and solar contract cancellation rights can help you escape predatory agreements",
        "Struggling with Momentum Solar complaints? See how consumer protection law and contract cancellation rights apply, and what to check in your own agreement.",
    ),
    "solar-contract-regret-what-to-do": (
        "Feeling trapped by solar contract regret? Learn about your legal rights, the right of rescission, and practical steps to cancel a predatory solar contract today",
        "Feeling trapped by solar contract regret? Understand your rights, how rescission windows work, and the practical steps to take before you do anything else.",
    ),
    "momentum-solar-cancel-contract": (
        "Dealing with Momentum Solar complaints or a predatory contract? Learn how to navigate the cancellation process, understand your legal rights",
        "Dealing with Momentum Solar complaints or a predatory contract? Learn how the cancellation process works and which documents decide your options.",
    ),
    "dividend-finance-solar-loan-problems": (
        "Struggling with a Dividend Finance solar loan? Learn about the common complaints, legal challenges",
        "Struggling with a Dividend Finance solar loan? Learn the common complaints, the legal issues, and what to check before you sign anything else.",
    ),
}

SLUG = re.compile(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]')

ALREADY_CHANGED_THIS_SESSION = {
    "solar-panels-not-working-legal-options",
    "what-happens-if-i-stop-paying-solar-loan",
    "solar-company-went-out-of-business",
    # batch8 records changed earlier in this session by the metaTitle shortenings
    "service-finance-solar-loan-problems",
    "verengo-solar-bankruptcy",
    "dividend-finance-solar-loan-problems",
    "momentum-solar-cancel-contract",
}


def spans(source: str):
    hits = list(SLUG.finditer(source))
    return [
        (m.group(1), m.start(), (hits[i + 1].start() if i + 1 < len(hits) else len(source)))
        for i, m in enumerate(hits)
    ]


def main() -> int:
    for slug, (old, new) in FIXES.items():
        if len(new) > CAP:
            sys.exit(f"ABORT: replacement for {slug} is {len(new)} chars, over {CAP}")
        if not new.rstrip().endswith((".", "!", "?")):
            sys.exit(f"ABORT: replacement for {slug} does not end in sentence punctuation")

    files: dict[str, str] = {}
    head: dict[str, str] = {}
    touched: set[str] = set()

    for slug, (old, new) in FIXES.items():
        for path in sorted((ROOT / "client/src/data").glob("blog*.ts")):
            raw = path.read_text(encoding="utf-8")
            span = {s: (a, b) for s, a, b in spans(raw)}.get(slug)
            if span is None:
                continue
            name = path.name
            if name not in files:
                files[name] = raw
                head[name] = subprocess.run(
                    ["git", "show", f"HEAD:client/src/data/{name}"],
                    capture_output=True, text=True, check=True, cwd=ROOT,
                ).stdout
            start, end = span
            chunk = files[name][start:end]
            # The same string often also appears inside `excerpt`, where it is a
            # PREFIX of a longer sentence rather than the whole field. A bare string
            # replace would either hit the wrong one or corrupt the excerpt, so the
            # match is anchored on the metaDescription field itself.
            pattern = re.compile(
                r'(\bmetaDescription:\s*)([`"\'])' + re.escape(old) + r'\2'
            )
            hits = pattern.findall(chunk)
            if len(hits) != 1:
                sys.exit(
                    f"ABORT: {slug} has {len(hits)} metaDescription fields matching "
                    f"(bare-string copies in the record: {chunk.count(old)})"
                )
            new_chunk = pattern.sub(
                lambda m: f"{m.group(1)}{m.group(2)}{new}{m.group(2)}", chunk, count=1
            )
            files[name] = files[name][:start] + new_chunk + files[name][end:]
            touched.add(slug)
            print(f"ok  {slug:46s} {len(old):3d} -> {len(new):3d} chars")
            break
        else:
            sys.exit(f"ABORT: {slug} not found in any data file")

    for name, source in files.items():
        A, B = spans(head[name]), spans(source)
        if [s for s, _, _ in A] != [s for s, _, _ in B]:
            sys.exit(f"ABORT: {name} slug sequence changed")
        changed = {
            sa for (sa, aa, ea), (sb, ab, eb) in zip(A, B) if head[name][aa:ea] != source[ab:eb]
        }
        unexpected = changed - touched - ALREADY_CHANGED_THIS_SESSION
        if unexpected:
            sys.exit(f"ABORT: {name} unexpectedly changed {unexpected}")
        for (sa, aa, ea), (sb, ab, eb) in zip(A, B):
            if (
                sa not in touched
                and sa not in ALREADY_CHANGED_THIS_SESSION
                and head[name][aa:ea] != source[ab:eb]
            ):
                sys.exit(f"ABORT: non-target {sa} in {name} changed")
        (ROOT / "client/src/data" / name).write_text(source, encoding="utf-8")
        print(
            f"\n{name}: {len(changed)} record(s) differ from HEAD -> {sorted(changed)}"
        )
        print(f"{name}: every other record byte-identical")

    print(f"\n{len(FIXES)} descriptions rewritten, all <= {CAP} chars ending in punctuation")
    return 0


if __name__ == "__main__":
    sys.exit(main())

# Records already modified earlier in this same session, so they legitimately differ
# from HEAD. Comparing against HEAD alone would report them as unexpected changes and
# abort a correct edit, which is what happened on the first run of this script. The
# real invariant being protected is "no record changed EXCEPT the intended ones", so
# the already-touched set is declared rather than inferred.
