#!/usr/bin/env python3
"""Append the change-log entry for the readable in-article infographics."""
from pathlib import Path
import re

ENTRIES = [
    {
        "date": "2026-12-02",
        "title": "Built in-article infographics at display width so the text is actually readable",
        "class": "content",
        "changed": [
            "scripts/render-infographic.mjs — new, renders an HTML infographic to PNG at a 2x device scale and sizes the viewport to the measured document height so no dead band appears at the bottom",
            "client/src/data/blog.ts — the exit-path infographic replaced the placeholder in how-to-get-out-of-a-solar-contract, the highest-impression article with zero body visuals",
            "client/src/data/blog-articles-batch9.ts — a diagram added to cancel-sunrun-solar-contract-before-installation, the second-highest-impression article with zero body visuals",
            "scripts/insert-diagrams-1202.py and scripts/swap-hub-diagram.py — idempotent inserters, each run twice to confirm a second run makes no change",
        ],
        "evidence": "Measured 2 Dec 2026 by screenshotting the live article at a 1440px viewport and reading the rendered image. The article body column is 768px wide. A 3120px Mermaid export scales by 0.246, so its 46px node labels rendered at 11px on screen and were unreadable. An HTML infographic authored at 1600px scaled by 0.48 and its 19px body text rendered at 9px. The same design authored at 800px displays at 768px, a scale of 0.96, so its 13 to 14px text renders at 13px and is legible. The first version was rejected by looking at the screenshot, not by reading the design file. Live visual inventory afterwards: 2 of the 67 indexable articles now carry a body infographic, both at 2x device scale, and 0 broken images across the 67.",
        "reasoning": "Every image in the library was an Unsplash photo, which is the same photo any competitor can license, so nothing in the articles was visually owned by this site. A decision infographic built from the article's own reasoning is unique, it is the element a reader screenshots, and it is the element an answer engine quotes when it cites the page. The trap was scale, and it was invisible in the source: designing on a large canvas produces a crisp file that becomes unreadable once the 768px column downscales it. Designing at roughly the display width removes the downscale entirely. Mermaid was abandoned for this job after measuring it, because its exports are always wide, its background theme variable is ignored by the renderer, and label sizing is not controllable enough to survive downscaling. HTML rendered to PNG gives full control of type size and matches the site's dark palette.",
        "confidence": "measured",
        "verifiedBy": "screenshots of the live article at a 1440px viewport showing legible labels, and scripts/inventory-live-visuals.mjs confirming the image renders in the live DOM rather than only in source",
        "preventsRecurrence": "scripts/render-infographic.mjs always renders at a 2x device scale and sizes the viewport to content, and the working rule recorded here is to author at about 800px so the article column never downscales the type below legibility.",
    },
]

ROOT = Path(__file__).resolve().parent.parent
TS = ROOT / "shared/changeLog.ts"
MD = ROOT / "docs/CHANGE-LOG.md"

assert all('"' not in v for e in ENTRIES for k, v in e.items() if isinstance(v, str)), "bare double quote in a string value"
assert all('"' not in i for e in ENTRIES for i in e["changed"]), "bare double quote in changed[]"
assert all(len(e["title"]) < 120 for e in ENTRIES), "title too long"
assert all(len(e["reasoning"]) > 80 for e in ENTRIES), "reasoning too short"
assert all(len(e["preventsRecurrence"]) > 40 for e in ENTRIES), "preventsRecurrence too short"


def ts_str(text: str) -> str:
    return f'"{text}"'


def ts_block(e: dict) -> str:
    changed = "".join(f'      "{i}",\n' for i in e["changed"])
    return (
        "  {\n"
        f'    date: "{e["date"]}",\n'
        f'    title: "{e["title"]}",\n'
        f'    class: "{e["class"]}",\n'
        "    changed: [\n" + changed + "    ],\n"
        f"    evidence:\n{ts_str(e['evidence'])}\n,\n"
        f"    reasoning:\n{ts_str(e['reasoning'])}\n,\n"
        f'    confidence: "{e["confidence"]}",\n'
        f"    verifiedBy:\n{ts_str(e['verifiedBy'])}\n,\n"
        f"    preventsRecurrence:\n{ts_str(e['preventsRecurrence'])}\n,\n"
        "  },\n"
    )


def md_block(e: dict) -> str:
    bullets = "".join(f"- {i}\n" for i in e["changed"])
    return (
        f'## {e["date"]} — {e["title"]}\n\n'
        f'**Class:** {e["class"]}  |  **Confidence:** {e["confidence"]}\n\n'
        "**Changed:**\n" + bullets + "\n"
        "**Why:**\n" + e["reasoning"] + "\n\n"
        "**Verified:**\n" + e["evidence"] + "\n\n"
        f'**Prevents recurrence:** {e["preventsRecurrence"]}\n\n'
    )


ts = TS.read_text(encoding="utf-8")
idx = ts.rfind("\n];\n")
assert idx != -1, "ABORT: closing array anchor not found"
before = ts.count("\n  {\n    date:")
ts = ts[: idx + 1] + "".join(ts_block(e) for e in ENTRIES) + ts[idx + 1 :]
TS.write_text(ts, encoding="utf-8")
print(f"changeLog.ts: {before} -> {ts.count(chr(10) + '  {' + chr(10) + '    date:')} entries")

md = MD.read_text(encoding="utf-8")
m = re.search(r"^## 20", md, re.M)
assert m, "ABORT: first dated heading not found in the markdown mirror"
md = md[: m.start()] + "".join(md_block(e) for e in ENTRIES) + md[m.start() :]
MD.write_text(md, encoding="utf-8")
print(f"CHANGE-LOG.md: inserted {len(ENTRIES)} sections at the top")
