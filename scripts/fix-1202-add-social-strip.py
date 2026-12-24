#!/usr/bin/env python3
"""
Add (2 Dec 2026) — social links on the user-facing pages that have no footer.

Owner directive: "Owner wants links everywhere."

Twelve files already got the shared SocialLinks component inside their existing
<footer>. These nine user-facing pages have no <footer> element at all, so the
component had nowhere to attach:

  /free-cancellation-letter (LeadMagnet)   /how-it-works
  /solar-contract-help                     /solar-exit-options
  /calculator (CancellationCalculator)     /compare (CompanyComparison)
  /solar-contract-laws/* (StateLawPage)    /solar-contract-laws (StateLawsIndex)
  /sitemap (SitemapPage)

These are not incidental pages: /free-cancellation-letter is the site's
best-converting page (6.5% CTR at average position 4.5 for the 28 days ending
1 Dec 2026), and /how-it-works and /solar-exit-options are the two pages the
money articles route their highest-intent readers into. Leaving them without the
links would make "everywhere" mean "almost everywhere".

What this adds: one bordered strip at the bottom of the page wrapper, centred,
containing the same shared component. It is deliberately not a full footer — no
new nav columns, no new copy — so no page's existing layout is restructured.

What this does NOT change: page content, CTAs, routing, metadata, or the
pre-rendered shell (which already carries SOCIAL_LINKS_BLOCK on all 583 pages).

Idempotent: skips any file that already contains the SOCIAL marker.
"""
from pathlib import Path

ROOT = Path("/home/ubuntu/solar-freedom")
PAGES = ROOT / "client/src/pages"

TARGETS = [
    "LeadMagnet.tsx",
    "HowItWorks.tsx",
    "SolarContractHelp.tsx",
    "SolarExitOptions.tsx",
    "CancellationCalculator.tsx",
    "CompanyComparison.tsx",
    "StateLawPage.tsx",
    "StateLawsIndex.tsx",
    "SitemapPage.tsx",
]

IMPORT_LINE = 'import SocialLinks from "@/components/SocialLinks";'
MARKER = "{/* SOCIAL */}"

STRIP = f"""      {MARKER}
      <div className="border-t border-white/10 py-8 flex justify-center">
        <SocialLinks />
      </div>
"""

# The final page-wrapper close. Anchored on the exact tail every one of these
# files shares, so the strip lands as the last child of the page wrapper.
TAIL = "\n    </div>\n  );\n}"


def insert_import(text: str) -> str:
    if "components/SocialLinks" in text:
        return text
    lines = text.split("\n")
    last = max((i for i, l in enumerate(lines) if l.startswith("import ")), default=-1)
    if last < 0:
        return text
    lines.insert(last + 1, IMPORT_LINE)
    return "\n".join(lines)


def main() -> int:
    done = 0
    for name in TARGETS:
        path = PAGES / name
        if not path.exists():
            print(f"  MISSING {name}")
            continue
        text = path.read_text(encoding="utf-8")
        if MARKER in text:
            print(f"  already present: {name}")
            continue
        idx = text.rfind(TAIL)
        if idx < 0:
            print(f"  !! tail not found: {name}")
            continue
        text = text[:idx] + "\n" + STRIP + text[idx + 1:]
        text = insert_import(text)
        path.write_text(text, encoding="utf-8")
        print(f"  added strip: {name}")
        done += 1
    print(f"\npages updated: {done}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
