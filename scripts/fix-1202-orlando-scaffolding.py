#!/usr/bin/env python3
"""Remove SEO scaffolding from orlando-solar-regret.

Found by server/noPublishedScaffolding.test.ts, NOT by the first manual sweep.
That matters: the audit script's heading pattern required the word "keyword"
adjacent to "this page", but this heading reads "Long-Tail Keywords This
Article Is Built For", so the hand pass walked straight past it while the
proximity-based guard caught it. A guard earning its place on its first run.

Published before the fix:
  H2 "Long-Tail Keywords This Article Is Built For"
  followed by five quoted search phrases as body copy.
"""
import re
import subprocess
from pathlib import Path

PATH = Path("client/src/data/blog-articles-batch2.ts")
SLUG_NAME = "orlando-solar-regret"

OLD = (
    "      { type: 'h2', content: 'Long-Tail Keywords This Article Is Built For' },\n"
    "      { type: 'list', items: ['\"Orlando solar regret\"', '\"get out of solar contract Orlando\"', '\"Florida solar financing problems\"', '\"Orlando solar payments too high\"', '\"bad solar deal in Orlando\"'] },\n"
)

SLUG = re.compile(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]')

src = PATH.read_text(encoding="utf-8")
head = subprocess.run(
    ["git", "show", f"HEAD:{PATH}"], capture_output=True, text=True, check=True
).stdout


def spans(text):
    h = list(SLUG.finditer(text))
    return {
        m.group(1): (m.start(), h[i + 1].start() if i + 1 < len(h) else len(text))
        for i, m in enumerate(h)
    }


a, b = spans(src)[SLUG_NAME]
chunk = src[a:b]
n = chunk.count(OLD)
print(f"{SLUG_NAME}: occurrences inside record = {n}")
if n != 1:
    raise SystemExit(f"ABORT: expected exactly 1, found {n}")

src = src[:a] + chunk.replace(OLD, "", 1) + src[b:]
PATH.write_text(src, encoding="utf-8")

sa, sb = spans(head), spans(src)
# Records already changed earlier today in this same file.
ALLOWED = {
    "las-vegas-solar-contract-trouble",
    "tampa-solar-scam-questions",
    "orlando-solar-regret",
}
changed = {k for k in sb if head[sa[k][0]:sa[k][1]] != src[sb[k][0]:sb[k][1]]}
print(f"records differing from HEAD: {sorted(changed)}")
assert changed <= ALLOWED, f"unexpected: {changed - ALLOWED}"
print("confinement OK - all other records byte-identical")
