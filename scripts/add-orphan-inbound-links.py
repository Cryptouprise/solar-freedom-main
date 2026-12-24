#!/usr/bin/env python3
"""Give the orphan articles their first inbound internal link.

WHY
---
Measured 2 Dec 2026 across the 67 indexable articles:

    orphans with no inbound related link AND no inbound inline link: 36
    articles with only one inbound link of any kind:                 13
    median inbound links per article:                                 0
    articles with no inline outbound link at all:                    60

Eight articles hold almost every internal link. how-to-get-out-of-a-solar-contract
holds 41 inbound links and solar-contract-rescission-rights holds 32, while 36
articles hold none. That is the mechanism behind the owner's repeated complaint
that the site keeps surfacing the same four or five pages: internally, it does.
An orphan gets no internal link equity, no reader path in, and much less
recrawling, so it stays invisible no matter how good the copy is.

WHY INLINE LINKS AND NOT relatedSlugs
-------------------------------------
getRelatedPosts is called with count = 3 and does `.slice(0, count)` on the
resolved array, so only the first three relatedSlugs of any article are ever
rendered. A fourth entry changes nothing on screen. Inline links in body copy have
no such cap, they are the stronger relevance signal, and they are the link an
answer engine follows. So the fix is a contextual sentence, not an array entry.

FINDING THE INSERTION POINT — verified against every target, not assumed
------------------------------------------------------------------------
Two earlier attempts corrupted files, so the rule below was established by
printing the real structure of all eleven target records rather than by reasoning
about them:

    indent-4 `],` closes for adt-solar-complaints: [12385, 13998]
      at 12385 followed by 'faq: ['
      at 13998 followed by 'relatedSlugs: ['

The content array's close is therefore:

  * if a top-level key follows `content: [`, the LAST indent-4 `],` between
    `content: [` and that key;
  * if `content` is the record's last key, the LAST indent-4 `],` in the record.

Both layouts occur. Bracket counting is not usable here: string literals in this
data contain unbalanced brackets — a citation like [3], a markdown link, a note
such as [Your state] — which is what corrupted six files on the first attempt.
The script aborts rather than guessing when the rule does not resolve to exactly
one position.

The block is inserted BEFORE the `],` so the new paragraph becomes the last item
of the content array. docs/article-standard.md requires every article to end with
a next-step link, and the booking block renders immediately after the content, so
this lands directly above the CTA.

Idempotency: a pair is skipped when the target slug already appears in the source
record.

THE MISSING COMMA — the third failure, and the one that actually mattered
------------------------------------------------------------------------
Inserting before the `],` is only half the job. Several records end their content
array with a bare heading that carries no trailing comma, e.g.

      { type: 'h3', content: `References` }
    ],

so inserting before the `],` produced `}` immediately followed by `{` and the
module stopped parsing:

      { type: 'h3', content: `References` }
      { type: "p", content: "..." },
    ],

The script now normalizes that first: if the character before the close is not a
comma, one is inserted. It also inserts the paragraph ABOVE a trailing h2/h3
heading rather than underneath it, because a heading as the final element leaves
the new paragraph orphaned under it with nothing between the heading and the
booking CTA.

Any rewrite of client/src/data/*.ts must end by proving the modules still import.
The script runs scripts/verify-parse.mjs and rolls the whole run back if it fails.
"""
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "client/src/data"

LINKS = [
    (
        "freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026",
        "freedom-forever-warranty-problems",
        "The warranty side of this is a separate question from the bankruptcy itself, and it is worth understanding before you pay anyone to chase a guarantee that no longer has an operating company behind it: [what still works on a Freedom Forever warranty](/blog/freedom-forever-warranty-problems) sets out which obligations survived the Chapter 7 conversion and which did not.",
    ),
    (
        "solar-installer-out-of-business",
        "blue-raven-solar-complaints",
        "If your installer was Blue Raven rather than one of the companies above, the pattern is close enough to be worth reading in its own right: [Blue Raven Solar complaints](/blog/blue-raven-solar-complaints) covers what homeowners report and what the finance agreement still requires of them.",
    ),
    (
        "solar-installer-out-of-business",
        "verengo-solar-bankruptcy",
        "Verengo is the earlier version of the same story, and the lessons transferred cleanly to every installer that failed after it: [the Verengo solar bankruptcy](/blog/verengo-solar-bankruptcy) is worth reading if you want to see how these wind-downs actually go for homeowners.",
    ),
    (
        "titan-solar-nevada-out-of-business-contract-help",
        "titan-solar-power-complaints",
        "For the national picture rather than the Nevada one, [Titan Solar Power complaints](/blog/titan-solar-power-complaints) collects the recurring patterns across the states Titan operated in, which is useful when your contract predates the Nevada closure.",
    ),
    (
        "sunrun-solar-contract-cancellation-2026",
        "how-to-cancel-sunnova-solar-contract-2026",
        "Sunnova agreements follow a similar structure with different notice requirements, and homeowners often hold one of each: [how to cancel a Sunnova solar contract](/blog/how-to-cancel-sunnova-solar-contract-2026) walks through the same document-first approach for that agreement.",
    ),
    (
        "solar-misleading-savings-claims",
        "solar-savings-were-a-lie",
        "If the gap between the promised figure and your actual bill is the part that stings most, that specific experience is covered here: [when the savings you were sold never appeared](/blog/solar-savings-were-a-lie) is written for the homeowner who was told one number and is paying another.",
    ),
    (
        "solar-system-underperforming",
        "undersized-solar-system-legal-options",
        "Underperformance has more than one cause, and an undersized system behaves differently from a broken one: [undersized solar system legal options](/blog/undersized-solar-system-legal-options) covers the case where the design itself was too small for the usage it was sold against.",
    ),
    (
        "solar-contract-escalator-clause-explained-how-to-fight-it",
        "solar-escalator-clause-what-it-is-how-to-fight",
        "If you want the shorter version first, the [plain explanation of an escalator clause](/blog/solar-escalator-clause-what-it-is-how-to-fight) covers what the clause is and how homeowners have pushed back on it, before you work through the detailed approach above.",
    ),
    (
        "momentum-solar-complaints",
        "momentum-solar-cancel-contract",
        "Complaints and cancellation are two different jobs, and the second one has its own steps: [how to cancel a Momentum Solar contract](/blog/momentum-solar-cancel-contract) sets out the notice requirements and what to keep as proof.",
    ),
    (
        "adt-solar-complaints",
        "complete-solaria-complaints",
        "Solaria is a different part of the same supply chain, and homeowners dealing with a failed inverter often find their warranty runs through the manufacturer rather than the installer: [Solaria complaints and what they mean for your warranty](/blog/complete-solaria-complaints) covers that path.",
    ),
    (
        "how-to-get-out-of-a-solar-contract",
        "palmetto-solar-complaints",
        "One structural detail changes the exit path for a large number of homeowners, and it is worth checking before you follow any of the steps above: [Palmetto Solar complaints](/blog/palmetto-solar-complaints) explains how a LightReach subscription differs from a financed purchase and why the two are not interchangeable.",
    ),
    (
        "solar-fraud-warning-signs",
        "tesla-solar-solarcity-complaints-cancel-2026",
        "The same warning signs show up under different brand names, and the Tesla and SolarCity agreements have their own history: [Tesla Solar and SolarCity complaints](/blog/tesla-solar-solarcity-complaints-cancel-2026) covers what changed for those customers when the service model did.",
    ),
]

SLUG_RE = re.compile(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]')
KEY_RE = re.compile(r"\n    ([a-zA-Z]+):")
CLOSE_RE = re.compile(r"\n    \],\n")


def find_record(text, slug):
    marks = [(m.group(1), m.start()) for m in SLUG_RE.finditer(text)]
    for i, (s, at) in enumerate(marks):
        if s != slug:
            continue
        end = marks[i + 1][1] if i + 1 < len(marks) else len(text)
        return at, end
    return None


def content_close_offset(record, source):
    """Offset of the '\\n' before the indent-4 `],` that closes the content array."""
    cstart = record.index("content: [")
    after = [m.start() for m in KEY_RE.finditer(record) if m.start() > cstart]
    limit = after[0] if after else len(record)
    candidates = [m.start() for m in CLOSE_RE.finditer(record) if cstart < m.start() < limit]
    if not candidates:
        sys.exit(f"ABORT: no indent-4 array close found for the content of {source}")
    return candidates[-1]


def last_array_item_start(record, close):
    """Offset where the final `{ ... }` element of the content array begins.

    Scans back from the close counting braces, skipping over string literals so
    that an unbalanced bracket inside a citation, a markdown link or a note like
    [Your state] cannot be mistaken for structure. Brackets in this data are not
    trustworthy; string context is.
    """
    depth = 0
    i = close - 1
    while i >= 0:
        ch = record[i]
        if ch in "\"'`":
            quote = ch
            i -= 1
            while i >= 0:
                if record[i] == "\\":
                    i -= 2
                    continue
                if record[i] == quote:
                    break
                i -= 1
        elif ch == "}":
            depth += 1
        elif ch == "{":
            depth -= 1
            if depth == 0:
                return i
        i -= 1
    sys.exit("ABORT: could not locate the final array element before the content close")


TRAILING_HEADING_RE = re.compile(
    r"\{[ \t]*type:[ \t]*['\"`](?:h2|h3)['\"`][ \t]*,[ \t]*content:[ \t]*['\"`][^'\"`]*['\"`][ \t]*\}[ \t]*,?[ \t]*$"
)


def insertion_point(record, close, source):
    """Where to insert, and whether a comma has to be added before the close.

    Returns (offset, needs_comma). The paragraph goes above a trailing heading
    when the array ends with one, so the article does not finish on a dangling
    'References' heading with the next-step sentence buried underneath it.
    """
    item = last_array_item_start(record, close)
    tail = record[item:close]

    if TRAILING_HEADING_RE.match(tail):
        return item, False

    if not tail.rstrip().endswith(","):
        return close, True

    return close, False


file_for = {}
for path in sorted(DATA.glob("blog*.ts")):
    t = path.read_text(encoding="utf-8")
    for m in SLUG_RE.finditer(t):
        file_for.setdefault(m.group(1), path)

by_file = {}
for source, target, sentence in LINKS:
    if source not in file_for:
        sys.exit(f"ABORT: source slug {source} not found in any data file")
    if target not in file_for:
        sys.exit(f"ABORT: target slug {target} not found in any data file")
    by_file.setdefault(file_for[source], []).append((source, target, sentence))

total = 0
for path, pairs in by_file.items():
    text = path.read_text(encoding="utf-8")
    added_here = 0
    for source, target, sentence in pairs:
        span = find_record(text, source)
        if span is None:
            sys.exit(f"ABORT: record boundary for {source} not found")
        start, end = span
        record = text[start:end]

        if f"/blog/{target}" in record:
            print(f"  {source} -> {target}: already linked")
            continue

        pos = content_close_offset(record, source)
        block = (
            "\n      {\n"
            '        type: "p",\n'
            "        content:\n"
            f'          "{sentence}",\n'
            "      },"
        )
        at, needs_comma = insertion_point(record, pos, source)
        # Insert BEFORE the close so the paragraph is the array's last item, and
        # add the comma the last element is missing when it has none.
        if at == pos:
            prefix = record[:at]
            if needs_comma:
                prefix += ","
            record = prefix + block + record[at:]
        else:
            # Landing above a trailing heading: keep the heading on its own line
            # instead of gluing `},{` together, and drop the indent-only line the
            # original heading left behind.
            body = (
                "\n      {\n"
                '        type: "p",\n'
                "        content:\n"
                f'          "{sentence}",\n'
                "      },"
            )
            record = record[:at].rstrip(" \t") + body + "\n      " + record[at:]
        text = text[:start] + record + text[end:]
        added_here += 1
        total += 1
        print(f"  {source} -> {target}: link added")

    if added_here:
        path.write_text(text, encoding="utf-8")
        print(f"  wrote {path.name} ({added_here} addition(s))")

print(f"\nadded {total} inbound link(s) across {len(by_file)} file(s)")

if total:
    check = subprocess.run(
        ["node", "scripts/verify-parse.mjs"], cwd=ROOT, capture_output=True, text=True
    )
    print(check.stdout.strip() or check.stderr.strip())
    if check.returncode != 0:
        print("\nPARSE BROKEN — rolling the data files back")
        subprocess.run(["git", "checkout", "--", "client/src/data/"], cwd=ROOT, check=True)
        sys.exit("ABORT: rewrite reverted, client/src/data/ is unchanged")
