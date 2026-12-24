#!/usr/bin/env python3
"""Remove SEO-research scaffolding from four INDEXABLE articles.

Defect: four articles published an H2 that names the SEO mechanism itself, and
two of them published a raw keyword list as reader-facing body copy. Found by
scripts/audit/keyword-scaffolding-audit.py against the built output, then
confirmed by reading the served HTML.

  blog-articles-batch2.ts:243  las-vegas-solar-contract-trouble
      H2 "Search Intent This Page Captures" + 5 quoted keyword strings, one of
      which is "stop paying solar loan Nevada". Two separate owner rules broken
      at once: no reader-facing SEO scaffolding, and no stop-payment advice.

  blog-articles-batch2.ts:309  tampa-solar-scam-questions
      H2 "Keywords This Page Targets" + 5 quoted keyword strings.

  blog-articles-batch3.ts:60   miami-solar-problems-help
      H2 "The Real Miami Search Intent" -- names the mechanism, but the body
      underneath is real, useful market content, so only the heading changes.

  blog-articles-batch3.ts:188  bakersfield-solar-not-worth-it
      H2 "Search Intent Gold" -- same, heading only.

Nothing factual is deleted: the two keyword lists carried no information a
reader needed, and the two prose sections are preserved word for word with a
heading that describes what they actually say.
"""
import re
import subprocess
from pathlib import Path

EDITS = [
    # ── Las Vegas: drop the scaffolding heading AND the keyword list. ─────────
    (
        Path("client/src/data/blog-articles-batch2.ts"),
        "las-vegas-solar-contract-trouble",
        "      { type: 'h2', content: 'Search Intent This Page Captures' },\n"
        "      { type: 'list', items: ['\"Las Vegas solar contract trouble\"', '\"cancel solar contract Las Vegas\"', '\"Nevada solar complaints\"', '\"solar loan problems Las Vegas\"', '\"stop paying solar loan Nevada\"'] },\n",
        "",
    ),
    # ── Tampa: drop the scaffolding heading AND the keyword list. ────────────
    (
        Path("client/src/data/blog-articles-batch2.ts"),
        "tampa-solar-scam-questions",
        "      { type: 'h2', content: 'Keywords This Page Targets' },\n"
        "      { type: 'list', items: ['\"Tampa solar scam\"', '\"solar company lied to me Tampa\"', '\"Tampa solar complaints\"', '\"cancel solar contract Florida\"', '\"Tampa solar financing scam\"'] },\n",
        "",
    ),
    # ── Miami: rename the heading; the paragraph below it is good content. ───
    (
        Path("client/src/data/blog-articles-batch3.ts"),
        "miami-solar-problems-help",
        "      { type: 'h2', content: 'The Real Miami Search Intent' },",
        "      { type: 'h2', content: 'Why Miami Solar Problems Are So Common' },",
    ),
    # ── Bakersfield: rename the heading; keep the paragraph. ────────────────
    (
        Path("client/src/data/blog-articles-batch3.ts"),
        "bakersfield-solar-not-worth-it",
        "      { type: 'h2', content: 'Search Intent Gold' },",
        "      { type: 'h2', content: 'What Homeowners Searching This Are Really Facing' },",
    ),
]

# Group by file so we read and write each file once.
by_file: dict[Path, list] = {}
for path, slug, old, new in EDITS:
    by_file.setdefault(path, []).append((slug, old, new))

SLUG = re.compile(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]')


def record_span(text: str, slug: str) -> tuple[int, int]:
    hits = list(SLUG.finditer(text))
    for i, m in enumerate(hits):
        if m.group(1) == slug:
            return m.start(), (hits[i + 1].start() if i + 1 < len(hits) else len(text))
    raise SystemExit(f"ABORT: slug {slug} not found")


for path, edits in by_file.items():
    src = path.read_text(encoding="utf-8")
    head = subprocess.run(
        ["git", "show", f"HEAD:{path}"], capture_output=True, text=True, check=True
    ).stdout
    original = src

    for slug, old, new in edits:
        a, b = record_span(src, slug)
        chunk = src[a:b]
        n = chunk.count(old)
        print(f"{path.name} :: {slug}")
        print(f"    occurrences of target inside record: {n}")
        if n != 1:
            raise SystemExit(f"ABORT: expected exactly 1 occurrence, found {n}")
        src = src[:a] + chunk.replace(old, new, 1) + src[b:]

    if src == original:
        raise SystemExit(f"ABORT: {path} unchanged")

    path.write_text(src, encoding="utf-8")

    # Confinement: only the intended records may differ from HEAD.
    def spans(text):
        h = list(SLUG.finditer(text))
        return {
            m.group(1): (m.start(), h[j + 1].start() if j + 1 < len(h) else len(text))
            for j, m in enumerate(h)
        }

    sa, sb = spans(head), spans(src)
    allowed = {slug for slug, _, _ in edits}
    changed = {k for k in sb if head[sa[k][0]:sa[k][1]] != src[sb[k][0]:sb[k][1]]}
    print(f"    records differing from HEAD: {sorted(changed)}")
    assert changed <= allowed, f"unexpected change in {path}: {changed - allowed}"
    print(f"    confinement OK - all other records byte-identical\n")

print("done")
