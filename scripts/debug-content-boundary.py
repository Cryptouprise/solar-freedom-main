#!/usr/bin/env python3
"""Show the exact source shape around the content array's close for each target."""
import re
from pathlib import Path

DATA = Path('client/src/data')
SLUG_RE = re.compile(r'\bslug:\s*["\'`]([a-z0-9-]+)["\'`]')

SOURCES = [
    "freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026",
    "solar-installer-out-of-business",
    "titan-solar-nevada-out-of-business-contract-help",
    "sunrun-solar-contract-cancellation-2026",
    "solar-misleading-savings-claims",
    "solar-system-underperforming",
    "solar-contract-escalator-clause-explained-how-to-fight-it",
    "momentum-solar-complaints",
    "adt-solar-complaints",
    "how-to-get-out-of-a-solar-contract",
    "solar-fraud-warning-signs",
]

for target in SOURCES:
    found = False
    for path in sorted(DATA.glob('blog*.ts')):
        t = path.read_text(encoding='utf-8')
        marks = [(m.group(1), m.start()) for m in SLUG_RE.finditer(t)]
        for i, (s, at) in enumerate(marks):
            if s != target:
                continue
            end = marks[i + 1][1] if i + 1 < len(marks) else len(t)
            rec = t[at:end]
            # every top-level key
            keys = [(m.group(1), m.start()) for m in re.finditer(r'\n    ([a-zA-Z]+):', rec)]
            print(f"\n=== {target}   [{path.name}]")
            print("    keys: " + ", ".join(f"{k}@{o}" for k, o in keys))
            # every indent-4 array close
            closes = [m.start() for m in re.finditer(r'\n    \],\n', rec)]
            print(f"    indent-4 '],' closes at: {closes}")
            for c in closes:
                after = rec[c + len('\n    ],'):c + len('\n    ],') + 30]
                print(f"      at {c}: followed by {after!r}")
            found = True
            break
        if found:
            break
    if not found:
        print(f"\n=== {target}: NOT FOUND")
