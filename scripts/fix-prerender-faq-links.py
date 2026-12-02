#!/usr/bin/env python3
"""Linkify FAQ answer text in the pre-rendered shell.

Same defect as the article body, one layer down: FAQ answers are authored in
Markdown and rendered on the client by marked, but the shell emitted them with
escapeHtml only, so a markdown link inside an answer reached a non-JS crawler as
literal text. Measured 2 Dec 2026 after the body fix: 1 article still shipped 4
raw markdown links, all of them inside FAQ answers.

There are four FAQ emit sites, all with the same shape:
    `<h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(suppressUnverifiedFirstPartyClaims(item.a))}</p>`
Two of them wrap the answer in suppressUnverifiedFirstPartyClaims, one does not.
The rewrite below matches each shape independently and asserts a count, so a
future edit that adds a fifth site fails loudly here rather than shipping raw
markdown again.

Questions are left alone: no question in the library contains a markdown link,
and a link inside an <h3> would be a heading a crawler reads as anchor text.
"""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
PART_P3 = ROOT / "scripts/prerender.p3.txt"
PART_P4 = ROOT / "scripts/prerender.p4.txt"

SUPPRESSED = """`<h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(suppressUnverifiedFirstPartyClaims(item.a))}</p>`"""
SUPPRESSED_NEW = """`<h3>${escapeHtml(item.q)}</h3><p>${linkifyMarkdownLinks(escapeHtml(suppressUnverifiedFirstPartyClaims(item.a)))}</p>`"""
PLAIN = """`<h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p>`"""
PLAIN_NEW = """`<h3>${escapeHtml(item.q)}</h3><p>${linkifyMarkdownLinks(escapeHtml(item.a))}</p>`"""

# (file, old, new, expected count) — the four emit sites are split across two parts.
REPLACEMENTS = [
    (PART_P3, SUPPRESSED, SUPPRESSED_NEW, 1),
    (PART_P4, SUPPRESSED, SUPPRESSED_NEW, 2),
    (PART_P4, PLAIN, PLAIN_NEW, 1),
]

if "linkifyMarkdownLinks(escapeHtml(item.a))" in PART_P3.read_text(encoding="utf-8") + PART_P4.read_text(encoding="utf-8"):
    raise SystemExit("FAQ answers already linkified, nothing to do")

total = 0
for part, old, new, expected in REPLACEMENTS:
    text = part.read_text(encoding="utf-8")
    found = text.count(old)
    if found != expected:
        sys.exit(f"ABORT: expected {expected} occurrences in {part.name}, found {found} of:\n  {old[:90]}")
    text = text.replace(old, new)
    part.write_text(text, encoding="utf-8")
    total += found

print(f"prerender.p3.txt and prerender.p4.txt updated: {total} FAQ emit site(s) now linkify answers")
