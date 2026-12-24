#!/usr/bin/env python3
"""
Add (2 Dec 2026) — sitewide social profile links.

Owner directive, verbatim: "Owner wants links everywhere."
Two owned profiles: YouTube @breakyoursolarcontract and the Facebook page
135182103005083 ("Elite Recovery").

Why insertion rather than one shared footer: this site has fourteen separate
footer implementations in three designs (grid footers on Home/CityPage/
CompanyPage, a justify-between row on Blog/BlogPost, a centred row on
SolarLoanHelp). Replacing them all with one footer would be a large layout change
across every page in one commit, and the owner asked for additive and surgical.
So each footer keeps its design and gains the same two links, rendered by one
shared component (client/src/components/SocialLinks.tsx) so the URLs cannot drift.

Uniform strategy: insert immediately before the closing </footer> of each
footer-bearing file. That is valid in all three designs — the component becomes a
direct child of <footer> — and needs no per-file anchor guessing. BlogPost.tsx
has two footers (one per render path) and correctly gets both.

The pre-rendered shell gets the same two links from SOCIAL_LINKS_BLOCK in
scripts/prerender.assembled.mjs, because the shell emits no footer at all and is
the only surface a crawler reads. Without that the links would live in the React
tree and be invisible in the served HTML — the same two-surface split that
produced the six-city FAQ defect.

Idempotent: skips any file that already contains the SOCIAL marker.
"""
import re
from pathlib import Path

ROOT = Path("/home/ubuntu/solar-freedom")
PAGES = ROOT / "client/src/pages"
COMPONENTS = ROOT / "client/src/components"

IMPORT_LINE = 'import SocialLinks from "@/components/SocialLinks";'

# Indentation-agnostic block; reindented per site by matching the </footer> indent.
MARKER = "{/* SOCIAL */}"


def social_block(indent: str) -> str:
    return (
        f"{indent}{MARKER}\n"
        f'{indent}<div className="mt-8 pt-6 border-t border-white/10 flex justify-center">\n'
        f"{indent}  <SocialLinks />\n"
        f"{indent}</div>\n"
    )


def insert_import(text: str) -> str:
    """Add the SocialLinks import once, after the last existing import line."""
    if "components/SocialLinks" in text:
        return text
    lines = text.split("\n")
    last = max((i for i, l in enumerate(lines) if l.startswith("import ")), default=-1)
    if last < 0:
        return text
    lines.insert(last + 1, IMPORT_LINE)
    return "\n".join(lines)


def process(path: Path) -> int:
    text = path.read_text(encoding="utf-8")
    if MARKER in text:
        print(f"  already present: {path.name}")
        return 0

    # Every closing footer tag, last to first, so offsets stay valid.
    matches = list(re.finditer(r"^([ \t]*)</footer>", text, re.M))
    if not matches:
        return 0

    for m in reversed(matches):
        indent = m.group(1)
        block = social_block(indent)
        text = text[: m.start()] + block + text[m.start():]

    text = insert_import(text)
    path.write_text(text, encoding="utf-8")
    print(f"  inserted into {path.name}: {len(matches)} footer(s)")
    return len(matches)


def main() -> int:
    targets = sorted(PAGES.glob("*.tsx")) + sorted(COMPONENTS.glob("*.tsx"))
    total = 0
    touched = 0
    for path in targets:
        body = path.read_text(encoding="utf-8")
        if "</footer>" not in body:
            continue
        if "ComponentShowcase" in path.name:  # internal demo page, not user-facing
            print(f"  skipped (internal): {path.name}")
            continue
        n = process(path)
        if n:
            total += n
            touched += 1
    print(f"\nfooters updated: {total} across {touched} files")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
