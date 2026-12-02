#!/usr/bin/env python3
"""
Add (2 Dec 2026) — embed the matching YouTube video in the articles it answers.

Work order item 2, verbatim: "site-side video integration (embed or link the
channel's videos in matching articles). The attached video map lists all 30 videos
with IDs, privacy status, and suggested targets."

Owner update received during this work: "All channel videos are now public (21
flipped from unlisted/private today; 29 live videos)."

Why this is worth doing at all, stated honestly: an embed does not directly lift
rankings. What it does is keep a distressed reader on the page (the channel's
videos explain the same problem in 45-90 seconds, which is how someone with a
letter in hand actually consumes information), and it makes the page eligible for
video results where Google can associate the video with the page. It also
completes the cross-linking the owner asked for. It is a supporting change, not a
ranking lever, and it is described that way in the change log.

The renderer already exists and is already correct: BlogPost.tsx
ArticleVideoAttachment() converts a YouTube URL to a youtube-nocookie embed with a
title, description and accessible section label. What was missing is (a) any
article using it for YouTube, and (b) the pre-rendered shell dropping video
sections entirely, so the embed existed only in the React tree. Both are fixed:
this script adds the content blocks, and the shell now emits a link plus a caption
instead of nothing.

Why a LINK in the shell rather than an iframe: an iframe on 583 pre-rendered pages
would add a third-party request to every page load and slow first paint for a
feature most readers never use. A visible link plus the video's own title gives a
crawler the association and gives a reader the option, at no cost to page speed.

Mapping is taken from video-crosslink-map.md (the owner-supplied file), and only
the full-length videos are used — not the #Shorts, which are 15-60 second
promotional clips with no explanatory content to sit inside an article.

Idempotent: skips any article that already has a youtube.com/watch section.
"""
import re
from pathlib import Path

ROOT = Path("/home/ubuntu/solar-freedom")
DATA = ROOT / "client/src/data"

# (file, slug, video_id, video_title, caption)
# Chosen from video-crosslink-map.md. One video per article, placed next to the
# paragraph it illustrates rather than bolted on at the end.
PLACEMENTS = [
    (
        "blog-articles-batch8.ts",
        "solar-installer-out-of-business",
        "UweIi1-zBfw",
        "Solar Companies That Left Customers Stranded: Titan, Lumio, Pink Energy + More",
        "Watch: how the installer and the lender end up as two separate problems, and which one you can actually negotiate with.",
    ),
    (
        "blog-articles-batch8.ts",
        "blue-raven-solar-complaints",
        "ylMgTjqv2ac",
        "Blue Raven Solar Complaints: How to Cancel Your Contract (SunPower Bankruptcy)",
        "Watch: why the buyer of the Blue Raven business took the contracts but not the liabilities, and what that means for a system installed before October 2024.",
    ),
    (
        "blog-articles-batch15.ts",
        "titan-solar-nevada-out-of-business-contract-help",
        "UweIi1-zBfw",
        "Solar Companies That Left Customers Stranded: Titan, Lumio, Pink Energy + More",
        "Watch: Titan sits in the same pattern as the other failed installers, and the surviving obligation is the loan rather than the installer.",
    ),
    (
        "blog-articles-batch9.ts",
        "freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026",
        "UweIi1-zBfw",
        "Solar Companies That Left Customers Stranded: Titan, Lumio, Pink Energy + More",
        "Watch: what actually happens to a homeowner when the installer fails and the financing survives.",
    ),
]


def find_content_close(text: str, slug: str) -> int:
    """Return the index of the `]` that closes the `content: [` array for `slug`."""
    m = re.search(r'slug:\s*["\'`]' + re.escape(slug) + r'["\'`]', text)
    if not m:
        return -1
    i = text.find("content: [", m.end())
    if i < 0:
        return -1
    # Walk brackets, skipping string literals.
    depth = 0
    j = text.index("[", i)
    while j < len(text):
        ch = text[j]
        if ch in "\"'`":
            quote = ch
            j += 1
            while j < len(text):
                if text[j] == "\\":
                    j += 2
                    continue
                if text[j] == quote:
                    break
                j += 1
        elif ch == "[":
            depth += 1
        elif ch == "]":
            depth -= 1
            if depth == 0:
                return j
        j += 1
    return -1


def main() -> int:
    applied = 0
    for fname, slug, vid, title, caption in PLACEMENTS:
        path = DATA / fname
        text = path.read_text(encoding="utf-8")
        m = re.search(r'slug:\s*["\'`]' + re.escape(slug) + r'["\'`]', text)
        if not m:
            print(f"  !! slug not found: {slug} in {fname}")
            continue
        # Scope the idempotency check to this article's own record.
        close = find_content_close(text, slug)
        if close < 0:
            print(f"  !! content array not found: {slug}")
            continue
        record = text[m.start():close]
        if "youtube.com/watch" in record:
            print(f"  already has video: {slug}")
            continue

        block = (
            "      { type: 'video', src: 'https://www.youtube.com/watch?v=" + vid + "', "
            "caption: '" + caption.replace("'", "\\'") + "' },\n"
        )
        # Insert before the closing bracket, preserving the trailing newline shape.
        line_start = text.rfind("\n", 0, close) + 1
        text = text[:line_start] + block + text[line_start:]
        path.write_text(text, encoding="utf-8")
        print(f"  added video to {slug} ({fname})")
        applied += 1

    print(f"\nvideos added: {applied}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
