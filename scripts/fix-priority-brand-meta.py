#!/usr/bin/env python3
"""Correct the titles and excerpts on the three expanded priority-brand articles.

The Freedom Forever title promised "How to Escalate and Get Results". Escalating
through the company is no longer possible: Chapter 7 conversion on 7 August 2026.
A title that promises an outcome the company cannot deliver is a defect, and the
article-standard rule is that a title must be forwardable and must not overclaim.

The other two titles were left describing a narrower article than the one that now
exists, and the Loanpal title repeated "Hidden Fees, Dealer Markups" which is the
GoodLeap page's subject - a cannibalization signal on the same entity.

Idempotency: exact whole-line substitutions.
"""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / "client/src/data/blog-articles-batch8.ts"
text = TARGET.read_text(encoding="utf-8")

EDITS = [
    # Freedom Forever: stop promising an escalation that cannot happen.
    (
        '    title: "Freedom Forever Warranty Problems: How to Escalate and Get Results",',
        '    title: "Freedom Forever Warranty Problems After Chapter 7: What Still Works",',
    ),
    (
        '      "Freedom Forever Warranty Problems: How to Escalate and Get Results",',
        '      "Freedom Forever Warranty After Chapter 7: What Still Works",',
    ),
    # Loanpal: lead with the rebrand, which is the fact that changes the reader's
    # next step, and stop duplicating the GoodLeap page's fee framing.
    (
        '      "Loanpal Solar Loan Complaints: Hidden Fees, Dealer Markups, and Cancellation Rights",',
        '      "Loanpal Solar Loan Complaints: Now GoodLeap, and What That Changes",',
    ),
    (
        '      "Loanpal Solar Loan Complaints: Hidden Fees and Cancellation Rights",',
        '      "Loanpal Solar Loan Complaints: Now GoodLeap, What Changes",',
    ),
    # Palmetto: name the two-structure distinction the article actually makes.
    (
        '      "Palmetto Solar Complaints: Cancel Your Contract and Protect Your Home",',
        '      "Palmetto Solar Complaints: LightReach vs Financed Systems",',
    ),
    (
        '      "Palmetto Solar Complaints: Cancel Your Contract and Protect Your Home",',
        '      "Palmetto Solar Complaints: LightReach vs Financed Exit Paths",',
    ),
]

applied = 0
for old, new in EDITS:
    if new in text and old not in text:
        print(f"  already applied: {new.strip()[:60]}")
        continue
    n = text.count(old)
    if n == 0:
        print(f"  anchor not found (skipped): {old.strip()[:70]}")
        continue
    text = text.replace(old, new)
    applied += n
    print(f"  replaced {n}: {new.strip()[:70]}")

# The excerpt for Freedom Forever still ends with a duplicated clause from the
# original generation. Verify it is gone.
if "and escalate your claim to get your solar system back online" in text:
    sys.exit("ABORT: the duplicated excerpt clause is still present")

TARGET.write_text(text, encoding="utf-8")
print(f"\napplied {applied} substitution(s)")
