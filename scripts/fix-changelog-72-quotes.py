#!/usr/bin/env python3
"""Repair bare double quotes inside change-log entry 72 string values.

The change-log schema forbids a bare double quote inside a string value, because
the entries are authored as TypeScript double-quoted strings. The evidence field
was written with a literal HTML anchor in it, which broke the module:

    Expected "}" but found "\">how to cancel a Momentum Solar contract</a>..."

Replace the quoted attribute with single quotes so the sentence still reads
correctly and the module parses.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TS = ROOT / "shared/changeLog.ts"

text = TS.read_text(encoding="utf-8")

BAD = '<a href="/blog/momentum-solar-cancel-contract">how to cancel a Momentum Solar contract</a>'
GOOD = "<a href='/blog/momentum-solar-cancel-contract'>how to cancel a Momentum Solar contract</a>"

if BAD not in text:
    raise SystemExit("nothing to repair (or already repaired)")

count = text.count(BAD)
text = text.replace(BAD, GOOD)
TS.write_text(text, encoding="utf-8")
print(f"repaired {count} occurrence(s) of bare double quotes in entry 72")
