#!/usr/bin/env python3
"""
Fix (2 Dec 2026) — the letter page read as if Solar Freedom sends free letters.

Owner directive, verbatim: "we don't give out free cancellation letters."
The page must not read as though Solar Freedom sends letters for free. The URL,
the templates, the download, and the free case-review CTA all stay. What changes
is the claim about what the reader is getting and what the paid service is.

Measured before the change, on the built output:
  <title>  Free Solar Contract Cancellation Letter | Solar Freedom
  <h1>     Free Solar Contract Cancellation Letter
  badge    "Free Download — No Spam"
  body     "3 attorney-drafted letter templates for every situation ... Fill in
            the blanks and send."
  card     "Attorney-Drafted / Legal language"
  form     "Used by 2,400+ homeowners"

Three separate problems in that copy, not one:

1. FRAMING (owner directive). "Free Solar Contract Cancellation Letter" as the
   H1 and title tells the reader Solar Freedom provides a cancellation letter.
   The templates are free educational starting points; the done-for-you letters
   are attorney-prepared inside the paid service. The page now says exactly that.

2. UNSUPPORTED FIRST-PARTY CLAIM — "Used by 2,400+ homeowners". No count exists
   anywhere in the repository, and the site's own trust-governance filter exists
   to stop precisely this. It was invisible to that filter for the same reason
   the six-city FAQ defect was invisible: LeadMagnet.tsx is a React page whose
   copy never passes through suppressUnverifiedFirstPartyClaims, and the
   pre-rendered shell for this path carries its own hand-written block instead
   of the page's copy. So the claim shipped in the live React page only.
   Replaced with a statement that is true by construction.

3. UNVERIFIED PROFESSIONAL CLAIM — "3 attorney-drafted" and the
   "Attorney-Drafted / Legal language" card. The repository names no reviewing
   attorney, no bar number, and no review date for this PDF, and the site's
   editorial-method text states it does not claim attorney review unless a named
   reviewer and review date are displayed. The templates are described by what
   they contain instead of by who supposedly wrote them. This is the same class
   as the "Our firm" line removed from the Boston page on 26 Nov.

Also removed: the five-star row that sat directly above the 2,400+ claim. Stars
next to an unverifiable usage number read as a rating the site cannot support.

What this does NOT change: the PDF and its path, the form fields, the GHL
webhook, the download mechanics, the free case-review CTA and its new working
destination, the page URL, and the robots/canonical state.

Idempotent: re-running writes nothing.
"""
from pathlib import Path

ROOT = Path("/home/ubuntu/solar-freedom")
PAGE = ROOT / "client/src/pages/LeadMagnet.tsx"

# (old, new, label) — each keyed on an exact string, never a line shape.
EDITS = [
    # 1. Badge: "Free Download" implies the service is free. It is a free template.
    (
        "              Free Download — No Spam\n",
        "              Free Template Download\n",
        "badge",
    ),
    # 2. H1: stop describing the page as a cancellation letter service.
    (
        "              SOLAR CONTRACT<br />\n"
        "              <span className=\"text-amber-400\">CANCELLATION</span><br />\n"
        "              LETTER TEMPLATE\n",
        "              SOLAR CONTRACT<br />\n"
        "              <span className=\"text-amber-400\">CANCELLATION</span><br />\n"
        "              LETTER TEMPLATES &amp; OPTIONS\n",
        "h1",
    ),
    # 3. Lead paragraph: reframe from "attorney-drafted ... send" to what it is.
    (
        "              3 attorney-drafted letter templates for every situation — FTC cooling-off cancellation, pre-installation cancellation, and post-installation rescission demand. Fill in the blanks and send.\n",
        "              Three free templates for the three situations homeowners ask about most — FTC cooling-off, pre-installation cancellation, and a post-installation dispute letter. These are educational starting points you fill in yourself. If you want a letter prepared for your file, that is done by attorneys as part of the paid service, not from this download.\n",
        "lead",
    ),
    # 4. Trust card: "Attorney-Drafted" is not evidenced anywhere in the repo.
    (
        "                <div className=\"text-white font-bold text-sm\">Attorney-Drafted</div>\n"
        "                <div className=\"text-gray-500 text-xs\">Legal language</div>\n",
        "                <div className=\"text-white font-bold text-sm\">Fill-In Format</div>\n"
        "                <div className=\"text-gray-500 text-xs\">Plain-language</div>\n",
        "trust-card",
    ),
    # 5. Remove the unsourced usage count and the star row that props it up.
    (
        "                <div className=\"flex items-center gap-2 mb-2\">\n"
        "                  {[1, 2, 3, 4, 5].map((s) => (\n"
        "                    <Star key={s} className=\"w-4 h-4 fill-amber-400 text-amber-400\" />\n"
        "                  ))}\n"
        "                  <span className=\"text-gray-400 text-sm ml-1\">Used by 2,400+ homeowners</span>\n"
        "                </div>\n",
        "",
        "usage-count",
    ),
    # 6. Add the scope line the owner directive asks for, next to the CTA.
    (
        "                    Need more than a template?\n",
        "                    Need a letter prepared for your file? Done-for-you letters are attorney-prepared as part of the paid service. Start with a free case review.\n",
        "bonus-cta-copy",
    ),
]


def main() -> int:
    text = PAGE.read_text(encoding="utf-8")
    original = text
    for old, new, label in EDITS:
        if old not in text:
            if new and new in text:
                print(f"  already applied: {label}")
                continue
            print(f"  !! NOT FOUND: {label}")
            continue
        text = text.replace(old, new, 1)
        print(f"  applied: {label}")
    if text != original:
        PAGE.write_text(text, encoding="utf-8")
        print("\nwrote LeadMagnet.tsx")
    else:
        print("\nno change")

    # Verify the removed strings are gone from the page source.
    bad = ["2,400+", "attorney-drafted", "Attorney-Drafted", "Free Download — No Spam"]
    left = [b for b in bad if b in text]
    print(f"removed-claim strings remaining: {left if left else 'none'}")
    # 'Star' import becomes unused if the star row was removed.
    if "<Star" not in text and "Star," in text:
        print("  NOTE: 'Star' is now an unused import and must be dropped for tsc.")
    return 0 if not left else 1


if __name__ == "__main__":
    raise SystemExit(main())
