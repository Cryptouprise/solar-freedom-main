#!/usr/bin/env python3
"""
Fix (2 Dec 2026) — 13 conversion CTAs pointed at anchors that do not exist.

Evidence, measured on the built output and the source:
  The homepage defines exactly three section ids: faq, form, how-it-works.
  Source links pointing at "/#contact" : 11
  Source links pointing at "/#qualify" : 2
  Neither "contact" nor "qualify" exists as an id anywhere on the homepage,
  and the app registers no hashchange listener and no getElementById fallback
  for either name. So every one of those 13 clicks navigated the visitor to the
  top of the homepage instead of the intake form.

Why this is the highest-value fix available today rather than a tidy-up:
  /free-cancellation-letter is the site's best-converting page (6.5% CTR at
  average position 4.5 over the 28 days ending 1 Dec 2026) and it carried two of
  the dead links, including the one labelled "Get a Free Attorney Case Review"
  that sits directly under the download button — the exact moment a reader has
  the template in hand and is deciding whether to ask for help. The two other
  highest-intent pages, /how-it-works and /solar-exit-options, carried five more.

Second defect fixed here, same button: the label said "Free Attorney Case Review"
on a site whose own /how-it-works page states in its first sentence that Solar
Freedom is not a law firm. A visitor comparing the two pages sees the site
contradict itself at the point of highest trust. The label now matches the
intake the button actually opens.

What this does NOT change: button styling, position, wording other than the one
misleading phrase, surrounding copy, or the PDF download path. The destination
changes only from a name that resolves to nothing to the name the rest of the
site already uses.

Idempotent: re-running writes nothing.
"""
import re
import sys
from pathlib import Path

ROOT = Path("/home/ubuntu/solar-freedom")
CLIENT = ROOT / "client/src"

# Dead anchor -> the anchor the rest of the site already links to and that the
# homepage actually defines. "/#form" is used by 7 existing links.
ANCHOR_FIXES = [
    ('href="/#contact"', 'href="/#form"'),
    ('href="/#qualify"', 'href="/#form"'),
]

# The one misleading phrase, on the page where the reader is most attentive.
CLAIM_FIXES = [
    ("Get a Free Attorney Case Review", "Get a Free Case Review"),
]

TARGETS = [
    "pages/HowItWorks.tsx",
    "pages/LeadMagnet.tsx",
    "pages/SolarContractHelp.tsx",
    "pages/SolarExitOptions.tsx",
    "pages/StateLawPage.tsx",
    "pages/StateLawsIndex.tsx",
]


def main() -> int:
    changed = 0
    for rel in TARGETS:
        path = CLIENT / rel
        if not path.exists():
            print(f"  MISSING {rel}")
            continue
        original = path.read_text(encoding="utf-8")
        text = original
        for old, new in ANCHOR_FIXES + CLAIM_FIXES:
            text = text.replace(old, new)
        if text != original:
            path.write_text(text, encoding="utf-8")
            n_anchor = sum(original.count(o) for o, _ in ANCHOR_FIXES)
            n_claim = sum(original.count(o) for o, _ in CLAIM_FIXES)
            changed += 1
            print(f"  fixed {rel}: {n_anchor} anchor(s), {n_claim} label(s)")
        else:
            print(f"  unchanged {rel}")

    # Verify: no dead anchors remain anywhere in the client source.
    dead = 0
    for path in CLIENT.rglob("*.tsx"):
        body = path.read_text(encoding="utf-8")
        for old, _ in ANCHOR_FIXES:
            c = body.count(old)
            if c:
                dead += c
                print(f"  STILL PRESENT {path.relative_to(CLIENT)}: {c}x {old}")
    print(f"\nfiles changed: {changed}")
    print(f"dead anchors remaining in source: {dead}")
    return 0 if dead == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
