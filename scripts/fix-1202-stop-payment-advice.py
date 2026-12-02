#!/usr/bin/env python3
"""Remove three instances of stop-payment advice found by reading, not by scanning.

The owner said on 2 Dec 2026: "We do not say stop payments." A repository-wide
sweep found 48 instances that correctly warn against stopping payments and 8 that
were flagged by a naive heuristic but are also warnings on reading. Three were real
defects, and all three had been invisible because the naive scanner could not tell
advice from a warning about advice.

  1. what-happens-if-i-stop-paying-solar-loan
     metaTitle: `What Happens If I Stop Paying My Solar Loan? | Risks & Solut`
     The string was hard-cut at 66 characters mid-word ("Solut"), so the shipped
     title ended "| Risks & Solut". The 70-character guard passed it because 66 is
     under the cap, and metaSnippet.test.ts passed it because there was no ellipsis.
     It is the same chop defect fixed four other times on 2 Dec 2026, surviving only
     because this article was not indexable until today.

  2. solar-panels-not-working-legal-options
     "federal laws like the FTC Holder Rule, which allows you to stop paying a
     predatory lender if the seller failed to provide the service they promised."
     This states as settled law that the Holder Rule permits withholding payment.
     The Holder Rule preserves a buyer's claims against a holder; it is not a
     permission slip to stop paying, and a reader acting on it risks default.

  3. solar-company-went-out-of-business
     "they may be required to stop payments or help you transition to a new
     installer" - asserts the lender must stop payments. Unsupported.

Each replacement keeps the article's meaning, keeps the H1 as authored, and states
the risk rather than removing the topic, because the topic is what people search for.
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CAP = 70

# slug -> (file, [(old, new), ...])
EDITS = {
    "what-happens-if-i-stop-paying-solar-loan": (
        "blog-articles-batch6.ts",
        [
            (
                "    metaTitle: `What Happens If I Stop Paying My Solar Loan? | Risks & Solut`,",
                "    metaTitle: `What Happens If I Stop Paying My Solar Loan?`,",
            )
        ],
    ),
    "solar-panels-not-working-legal-options": (
        "blog-articles-batch6.ts",
        [
            (
                "But remember: you are the one with the power. You are a consumer protected by federal laws like the FTC Holder Rule, which allows you to stop paying a predatory lender if the seller (the solar company) failed to provide the service they promised.",
                "But remember: you are the one with the power. Federal law, including the FTC Holder Rule, can preserve your claims against the lender that financed the system when the seller failed to deliver what was promised. That is a claim to raise through the proper channel, not a licence to withhold payment: missing payments creates default, collection and credit consequences, and a dispute does not pause the obligation. The sequence that protects you is to keep paying while you build the record and pursue the claim.",
            )
        ],
    ),
    "solar-company-went-out-of-business": (
        "blog-articles-batch6.ts",
        [
            (
                "In many cases, the lender is just as much a victim of the installer's failure as you are, and they may be required to stop payments or help you transition to a new installer.",
                "In many cases, the lender is just as much a victim of the installer's failure as you are, and some lenders will discuss a pause, a modification or a transition to a new installer. That is a negotiated outcome you have to ask for in writing, not something you can assume, and it is not a reason to withhold a payment on your own.",
            )
        ],
    ),
}


def fit_meta_title(text: str, cap: int = CAP) -> str:
    if len(text) <= cap:
        return text
    cut = text[:cap]
    for sep in (". ", "! ", "? ", "; ", ": ", " \u2014 ", " \u2013 ", ", "):
        i = cut.rfind(sep)
        if i > cap * 0.6:
            return cut[:i].rstrip()
    i = cut.rfind(" ")
    return cut[:i].rstrip() if i > 0 else cut


def spans(source: str) -> list[tuple[str, int, int]]:
    hits = list(re.finditer(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]', source))
    return [
        (m.group(1), m.start(), (hits[i + 1].start() if i + 1 < len(hits) else len(source)))
        for i, m in enumerate(hits)
    ]


def main() -> int:
    files: dict[str, str] = {}
    head: dict[str, str] = {}
    changed_records: set[str] = set()

    for slug, (filename, edits) in EDITS.items():
        path = ROOT / "client/src/data" / filename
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

        for old, new in edits:
            n = chunk.count(old)
            if n != 1:
                sys.exit(f"ABORT: {slug} has {n} copies of:\n        {old[:110]!r}")
            chunk = chunk.replace(old, new, 1)

            if old.strip().startswith("metaTitle:"):
                m = re.search(r"\bmetaTitle:\s*[`\"']([^`\"']+)[`\"']", chunk)
                title = m.group(1)
                if len(title) > CAP:
                    sys.exit(f"ABORT: {slug} metaTitle is {len(title)} chars, over {CAP}")
                if fit_meta_title(title) != title:
                    sys.exit(f"ABORT: fitter would still cut {slug} -> {fit_meta_title(title)!r}")
                print(f"ok  {slug:52s} metaTitle now {len(title)} chars")

        files[filename] = source[:start] + chunk + source[end:]
        changed_records.add(slug)
        print(f"ok  {slug:52s} {len(edits)} edit(s)")

    # verify confinement: only the intended records changed
    for filename, source in files.items():
        A, B = spans(head[filename]), spans(source)
        if [s for s, _, _ in A] != [s for s, _, _ in B]:
            sys.exit(f"ABORT: {filename} slug sequence changed")
        changed = [
            sa for (sa, aa, ea), (sb, ab, eb) in zip(A, B) if head[filename][aa:ea] != source[ab:eb]
        ]
        unexpected = set(changed) - changed_records
        if unexpected:
            sys.exit(f"ABORT: {filename} unexpectedly changed: {unexpected}")
        for (sa, aa, ea), (sb, ab, eb) in zip(A, B):
            if sa not in changed_records:
                if head[filename][aa:ea] != source[ab:eb]:
                    sys.exit(f"ABORT: non-target record {sa} in {filename} changed")
        (ROOT / "client/src/data" / filename).write_text(source, encoding="utf-8")
        print(f"\n{filename}: {len(changed)} record(s) changed -> {changed}")
        print(f"{filename}: every other record byte-identical to HEAD")

    return 0


if __name__ == "__main__":
    sys.exit(main())
