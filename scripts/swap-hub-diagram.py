#!/usr/bin/env python3
"""Replace the Mermaid flowchart in the hub article with the readable infographic.

The Mermaid version was 3120px wide and displayed at 768px, a 0.246 scale, which
rendered its 46px node labels at 11px on screen. Measured, not guessed: the
first in-article screenshot showed unreadable text. The replacement is designed
at the display width so its smallest text lands at 13px.

A script rather than a hand edit because the src string appears in a data file
that is easy to corrupt, and because the swap must be provably exact.
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
PATH = ROOT / "client/src/data/blog.ts"
OLD = "https://breakyoursolarcontract.com/manus-storage/public/exit-path-compact_a2491439.png"
NEW = "https://breakyoursolarcontract.com/manus-storage/public/exit-path-v2_ee1b8801.png"
OLD_ALT = "Decision diagram showing how the available exit path changes with the contract type and whether a written cancellation window is still open"
NEW_ALT = "Infographic summarising how the available exit path changes with the contract type and whether a written cancellation window is still open"
OLD_CAP = "The path depends on two things: whether a written window is still open, and which agreement you hold. Work left to right."
NEW_CAP = "The path depends on two things: whether a written window is still open, and which agreement you hold. Work top to bottom."

raw = PATH.read_text(encoding="utf-8")

if NEW in raw:
    print("ALREADY swapped")
    raise SystemExit(0)

for old, new, label in ((OLD, NEW, "src"), (OLD_ALT, NEW_ALT, "alt"), (OLD_CAP, NEW_CAP, "caption")):
    n = raw.count(old)
    if n != 1:
        raise SystemExit(f"ABORT: expected exactly 1 {label}, found {n}")
    raw = raw.replace(old, new, 1)

PATH.write_text(raw, encoding="utf-8")
print("swapped src, alt and caption")
