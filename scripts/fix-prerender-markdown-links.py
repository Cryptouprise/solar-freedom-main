#!/usr/bin/env python3
"""Emit real anchors for body markdown links in the pre-rendered HTML.

THE DEFECT
----------
Article copy is authored in Markdown and converted on the client by
normalizeArticleMarkup (shared/articlePresentation.ts), which runs marked.parse.
scripts/prerender.assembled.mjs emitted section.content straight into <p> with no
conversion, so the shell served to a client that does not execute JavaScript
contained the raw source instead of an anchor.

Measured 2 Dec 2026 across the 67 indexable articles: 17 articles shipped raw
markdown in the body, 52 occurrences, 47 authored in source. The visible symptom
is a reader seeing [how to cancel a Momentum Solar contract](/blog/momentum-solar-cancel-contract)
as literal text. The invisible symptom is larger: an internal link that exists
only after hydration is not a link to a crawler that does not run JavaScript, and
that includes the answer engines this library is written for.

This runs AFTER escapeHtml and AFTER suppressUnverifiedFirstPartyClaims, so:
  * the governance filter still sees the original Markdown and cannot be bypassed
    by hiding a claim inside link text;
  * the URL is escaped separately and cannot inject attributes;
  * nothing is re-escaped, so no double-escaping.

Only p and list carry markdown links in this library (79 and 4 respectively as
measured on 2 Dec 2026), and no markdown link anywhere has an HTML anchor as its
label, so there is no nested-anchor risk. The converter still checks for one and
leaves the text alone rather than producing invalid markup.
"""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
PART_HELPER = ROOT / "scripts/prerender.p2.txt"
PART_RENDER = ROOT / "scripts/prerender.p4.txt"

HELPER = '''function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * Turn body-copy Markdown links into real anchors for the served shell.
 *
 * Called on text that has already been escaped and governance-filtered, so it
 * returns markup rather than plain text. Without this the shell contains
 * [label](/blog/slug) as literal characters and a crawler that does not execute
 * JavaScript sees no internal link at all. Measured 2 Dec 2026: 17 of the 67
 * indexable articles shipped raw markdown, 52 occurrences.
 *
 * A label that already contains an anchor is left untouched rather than nested,
 * because an anchor inside an anchor is invalid and browsers silently break it.
 */
function linkifyMarkdownLinks(escaped) {
  return String(escaped ?? "").replace(
    /\\[([^\\]]+)\\]\\(([^)\\s]+)\\)/g,
    (match, label, href) => {
      if (/&lt;a\\b/i.test(label)) return match;
      if (!/^(\\/|https?:\\/\\/)/i.test(href)) return match;
      const safeHref = escapeHtml(href);
      const external = /^https?:\\/\\//i.test(href);
      const rel = external ? ' rel="noopener noreferrer"' : "";
      return `<a href="${safeHref}"${rel}>${label}</a>`;
    }
  );
}
'''

if "function linkifyMarkdownLinks" in PART_HELPER.read_text(encoding="utf-8"):
    raise SystemExit("helper already present, nothing to do")

text = PART_HELPER.read_text(encoding="utf-8")
old = '''function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
'''
if old not in text:
    sys.exit("ABORT: escapeHtml block not found in prerender.p2.txt")

text = text.replace(old, HELPER, 1)
PART_HELPER.write_text(text, encoding="utf-8")

# The render branches live in a later part than the helper.
text = PART_RENDER.read_text(encoding="utf-8")

# Apply to the paragraph/callout/warning branch.
old_p = '''      if (["p", "callout", "warning"].includes(section.type) && content) {
        return `<p${section.type !== "p" ? ` data-content-type="${section.type}"` : ""}>${content}</p>`;
      }'''
new_p = '''      if (["p", "callout", "warning"].includes(section.type) && content) {
        return `<p${section.type !== "p" ? ` data-content-type="${section.type}"` : ""}>${linkifyMarkdownLinks(content)}</p>`;
      }'''
if old_p not in text:
    sys.exit("ABORT: paragraph branch not found in prerender.p2.txt")
text = text.replace(old_p, new_p, 1)

# Apply to list items.
old_l = '''        return `<ul>${section.items.map(item => `<li>${escapeHtml(suppressUnverifiedFirstPartyClaims(item))}</li>`).join("")}</ul>`;'''
new_l = '''        return `<ul>${section.items.map(item => `<li>${linkifyMarkdownLinks(escapeHtml(suppressUnverifiedFirstPartyClaims(item)))}</li>`).join("")}</ul>`;'''
if old_l not in text:
    sys.exit("ABORT: list branch not found in prerender.p2.txt")
text = text.replace(old_l, new_l, 1)

PART_RENDER.write_text(text, encoding="utf-8")
print("prerender.p2.txt updated: helper added")
print("prerender.p4.txt updated: p and list branches now linkify")
