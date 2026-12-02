#!/usr/bin/env python3
"""Find keyword-research scaffolding that leaked into published article copy.

Why this exists: the Las Vegas article ships a visible H2 reading
"Search Intent This Page Captures" followed by five raw keyword phrases, one of
which is "stop paying solar loan Nevada". That is an internal research note
published as reader-facing content. It also contradicts a standing owner rule
("we do not say stop payments").

This scans the BUILT output, because the built output is what a reader and a
crawler actually see. A source-only scan would miss anything the renderer adds
and would flag anything the renderer drops.

Signals, each measured separately so a false positive in one does not hide a
real hit in another:
  A. Heading text that names the SEO mechanism itself ("search intent",
     "keyword", "target keyword", "this page captures", "SERP").
  B. A list where most items are short, unpunctuated, and look like queries
     (contain a city/state name or start with an action verb and have no period).
  C. The excerpt repeated verbatim as the first body paragraph.
"""
import glob
import json
import re
import sys
from pathlib import Path

DIST = Path("dist/public")

SCAFFOLD_HEADING = re.compile(
    r"(search intent|target keyword|long-tail keyword|keywords? (?:this|the) (?:page|article)|this (?:page|article) (?:captures|is built for|targets)|serp\b|keyword research)",
    re.I,
)

# Phrases that must never appear as reader-facing copy.
BANNED_READER_PHRASES = [
    "stop paying",
    "stop payments",
    "stop all payments",
]


def body_text(html: str) -> str:
    b = re.search(r"<body.*?</body>", html, re.S)
    if not b:
        return ""
    b = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", b.group(0), flags=re.S)
    b = re.sub(r"<[^>]+>", "\n", b)
    b = re.sub(r"&quot;", '"', b)
    b = re.sub(r"&amp;", "&", b)
    b = re.sub(r"&#39;", "'", b)
    return re.sub(r"\n\s*\n+", "\n", b)


def is_indexable(html: str) -> bool:
    m = re.search(r'<meta name="robots" content="([^"]*)"', html)
    return bool(m) and "noindex" not in m.group(1)


def main() -> int:
    ledger = json.load(open("shared/index-eligibility.json"))
    indexable_blogs = set(ledger["blogSlugs"])

    findings = []
    scanned = 0

    for f in sorted(glob.glob(str(DIST / "blog" / "*" / "index.html"))):
        slug = Path(f).parent.name
        html = Path(f).read_text(encoding="utf-8")
        idx = is_indexable(html)
        # Scan indexable pages hardest, but report scaffolding anywhere it is
        # publicly served, because a noindex page can be flipped on later.
        scanned += 1
        text = body_text(html)
        if not text:
            continue

        page = {"slug": slug, "indexable": idx, "issues": []}

        # A. scaffolding headings
        for m in SCAFFOLD_HEADING.finditer(text):
            line = text[max(0, m.start() - 40): m.end() + 90].replace("\n", " | ")
            page["issues"].append({"signal": "scaffold_heading", "match": m.group(0), "context": line})

        # B. keyword-list blocks: 3+ consecutive short unpunctuated lines that
        #    look like queries
        lines = [ln.strip() for ln in text.split("\n")]
        run = []
        for i, ln in enumerate(lines):
            looks_like_query = (
                0 < len(ln) <= 60
                and not ln.endswith((".", "!", "?", ":", '"'))
                and not ln.startswith(("http", "©"))
                and len(ln.split()) >= 2
                and not ln.isupper()
            )
            if looks_like_query:
                run.append((i, ln))
            else:
                if len(run) >= 3:
                    page["issues"].append({
                        "signal": "query_like_list",
                        "match": f"{len(run)} consecutive lines",
                        "context": " | ".join(x[1] for x in run[:6]),
                    })
                run = []
        if len(run) >= 3:
            page["issues"].append({
                "signal": "query_like_list",
                "match": f"{len(run)} consecutive lines",
                "context": " | ".join(x[1] for x in run[:6]),
            })

        # C. banned reader-facing phrases
        for phrase in BANNED_READER_PHRASES:
            for m in re.finditer(re.escape(phrase), text, re.I):
                ctx = text[max(0, m.start() - 90): m.end() + 90].replace("\n", " | ")
                page["issues"].append({"signal": "banned_phrase", "match": phrase, "context": ctx})

        if page["issues"]:
            findings.append(page)

    out = Path("reports/operator-review/keyword-scaffolding")
    out.mkdir(parents=True, exist_ok=True)
    (out / "findings.json").write_text(json.dumps(findings, indent=2), encoding="utf-8")

    print(f"scanned {scanned} blog pages")
    print(f"pages with findings: {len(findings)}")
    print()
    for p in findings:
        tags = sorted({i["signal"] for i in p["issues"]})
        flag = "INDEXABLE" if p["indexable"] else "noindex  "
        print(f"  {flag}  {p['slug']}")
        for t in tags:
            n = sum(1 for i in p["issues"] if i["signal"] == t)
            print(f"      {t}: {n}")
    print()
    print(f"full detail -> {out / 'findings.json'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
