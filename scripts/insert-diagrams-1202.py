#!/usr/bin/env python3
"""Insert three decision diagrams into the articles they actually belong in.

Why these diagrams and not stock photos: every image in the library today is an
Unsplash photo, which is the same photo any competitor can use. A decision
diagram built from the article's own logic is unique to this site, it is the
part a reader screenshots, and it is the part an AI answer engine can quote.

Placement is chosen by reading each article: a visual goes where it replaces a
wall of prose with something a reader can follow, and never in the first screen.
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent

CDN = "https://breakyoursolarcontract.com/manus-storage/public"

# slug -> (anchor line that must appear exactly once, section literal to insert AFTER it)
EDITS = [
    (
        "client/src/data/blog.ts",
        "how-to-get-out-of-a-solar-contract",
        '{ type: "p", content: "State law sets different windows and remedies. Start with your own state: see our state solar-contract law guides for the statutory notice periods and the regulator that takes complaints." },',
        '      { type: "image", src: "' + CDN + '/exit-path-compact_a2491439.png", alt: "Decision diagram showing how the available exit path changes with the contract type and whether a written cancellation window is still open", caption: "The path depends on two things: whether a written window is still open, and which agreement you hold. Work left to right." },',
    ),
    (
        "client/src/data/blog-articles-batch9.ts",
        "cancel-sunrun-solar-contract-before-installation",
        "{ type: 'h2', content: 'Steps to Cancel Your Sunrun Contract Before Installation' },",
        '      { type: "image", src: "' + CDN + '/before-installation-steps_957acdb0.png", alt: "Step diagram for cancelling a solar contract before installation, from confirming the project stage through written confirmation", caption: "Before installation the sequence matters more than the argument: confirm the stage, find the notice, send it provably, and get the cancellation confirmed in writing." },',
    ),
]


def find_record(raw: str, slug: str) -> tuple[int, int]:
    """Return (start, end) of the record for slug, regardless of quote style."""
    hits = list(re.finditer(r'\bslug:\s*["\'`]' + re.escape(slug) + r'["\'`]', raw))
    if len(hits) != 1:
        raise SystemExit(f"ABORT: expected exactly 1 record for {slug}, found {len(hits)}")
    start = hits[0].start()
    nxt = re.search(r'\bslug:\s*["\'`][a-z0-9-]+["\'`]', raw[start + 10:])
    end = start + 10 + nxt.start() if nxt else len(raw)
    return start, end


applied = 0
for path, slug, anchor, section in EDITS:
    p = ROOT / path
    raw = p.read_text(encoding="utf-8")
    if section.strip() in raw:
        print(f"ALREADY  {slug}")
        continue

    start, end = find_record(raw, slug)
    chunk = raw[start:end]

    # Choose the anchor: explicit, or the LAST h2 in the record so the visual
    # lands deep in the article rather than near the top.
    if anchor is None:
        h2s = list(re.finditer(r'\{\s*type:\s*["\']h2["\']\s*,\s*content:\s*["\'`][^"\'`]+["\'`]\s*\},', chunk))
        if not h2s:
            raise SystemExit(f"ABORT: no h2 found in {slug}")
        anchor = h2s[len(h2s) // 2].group(0)

    count = chunk.count(anchor)
    if count != 1:
        raise SystemExit(f"ABORT: anchor appears {count} times in {slug}")

    new_chunk = chunk.replace(anchor, anchor + "\n" + section, 1)
    raw = raw[:start] + new_chunk + raw[end:]
    p.write_text(raw, encoding="utf-8")
    applied += 1
    print(f"INSERTED {slug}")

print(f"\n{applied} insertion(s) applied")
