#!/usr/bin/env python3
"""Append this batch's change-log entries.

Schema facts that the first attempt got wrong and that cost a full retry:
  * `evidence` and `reasoning` are STRINGS, not arrays. `reasoning.length > 80`
    is a character count, not a bullet count.
  * The Markdown mirror must carry the literal labels **Changed:**, **Why:**
    and **Verified:**.
  * Any `class` that already appears more than once in the log REQUIRES a
    `preventsRecurrence` on the new entry. `content` and `conversion` are both
    already recurring, so both new entries need one.
  * No bare double-quote characters inside any string value.
"""
from pathlib import Path
import re

ENTRIES = [
    {
        "date": "2026-12-02",
        "title": "Removed published SEO scaffolding from five indexable articles",
        "class": "content",
        "changed": [
            "client/src/data/blog-articles-batch2.ts — deleted the H2 reading Search Intent This Page Captures and the five quoted keyword strings beneath it from las-vegas-solar-contract-trouble; deleted the H2 reading Keywords This Page Targets and its five quoted keyword strings from tampa-solar-scam-questions; deleted the H2 reading Long-Tail Keywords This Article Is Built For and its five quoted keyword strings from orlando-solar-regret",
            "client/src/data/blog-articles-batch3.ts — renamed the H2 The Real Miami Search Intent to Why Miami Solar Problems Are So Common in miami-solar-problems-help, and the H2 Search Intent Gold to What Homeowners Searching This Are Really Facing in bakersfield-solar-not-worth-it, keeping both paragraphs underneath word for word",
            "server/noPublishedScaffolding.test.ts — new, 3 tests asserting no indexable article heading names the SEO mechanism, no indexable article publishes a run of adjacent quoted search phrases, and none of the five exact pre-fix strings survives in the built HTML",
            "scripts/audit/keyword-scaffolding-audit.py — new audit over all 196 built blog pages, with each signal measured separately so a noisy one cannot hide a real hit in another",
        ],
        "evidence": "Measured 2 Dec 2026 against the built output: 4 indexable articles published a heading naming the SEO mechanism itself, and 3 of them published a raw keyword list as reader-facing body copy. The las-vegas-solar-contract-trouble page also carried a published keyword string reading stop paying solar loan Nevada, which contradicted a standing owner rule. A new guard found a fifth instance, orlando-solar-regret, that a hand sweep had missed because that heading read Long-Tail Keywords rather than the literal keyword-this-page phrase the sweep searched for. After the fix the guard passes 3 of 3 tests and the built Las Vegas page contains 0 occurrences of the pre-fix strings.",
        "reasoning": "A reader landing on the Las Vegas page saw a heading telling them which search terms the page was built to capture, followed by the raw query list. That is the opposite of the credibility the page exists to create, and it is the specific detail that makes an otherwise careful article read as machine-generated to a sceptical reader. No existing guard covered this class: the claim scanners look for factual and legal assertions, the duplication audit looks for similarity between articles, and the snippet guards read only meta fields, so scaffolding fell between all three. Nothing factual was deleted, because the two keyword lists carried no information a reader needed and the two prose sections were preserved word for word under a heading that describes what they actually say. The fifth instance is the part worth keeping: the guard found it on its first run, which is the evidence that the guard tests something real rather than restating what was already known.",
        "confidence": "measured",
        "verifiedBy": "scripts/audit/keyword-scaffolding-audit.py, then npx vitest run server/noPublishedScaffolding.test.ts (3 passed), then a grep of the built HTML for each pre-fix string",
        "preventsRecurrence": "server/noPublishedScaffolding.test.ts fails the build if any indexable article publishes a heading naming the SEO mechanism, a run of three or more adjacent quoted search phrases, or any of the five exact pre-fix strings.",
    },
    {
        "date": "2026-12-02",
        "title": "Added a listen-to-this-article audio player and narrated the first article",
        "class": "conversion",
        "changed": [
            "client/src/pages/BlogPost.tsx — added ArticleAudioPlayer and rendered it in both the database branch and the static-fallback branch, and replaced the inline CTA footnote that printed the same sentence as the subtext directly above it",
            "client/src/data/blog.ts — added optional audioUrl, audioTitle, audioDuration, videoUrl, videoTitle, videoDescription and videoThumbnail fields to the BlogPost interface",
            "client/src/data/blog-articles-batch2.ts — added audioUrl, audioTitle and audioDuration to las-vegas-solar-contract-trouble",
            "scripts/prerender.assembled.mjs — reads audioUrl and audioTitle from article source, carries them through buildMetaMap, and emits an audio element in the served HTML; scripts/prerender.p2.txt and p4.txt reconstructed so the parts stay the source of truth",
            "audio-samples/las-vegas-solar-contract-trouble.mp3 — 103 second narration, published to the manus-storage public path",
        ],
        "evidence": "Measured 2 Dec 2026: the built page for las-vegas-solar-contract-trouble contains exactly 1 audio element and the built page for momentum-solar-complaints contains 0, so the player is inert on every article without audio. A live DOM query against the dev server returned data-article-audio present with the mp3 source, and a screenshot shows the player rendering as LISTEN TO THIS ARTICLE with a duration of 1:43. The published file is 1239021 bytes at 96 kbps mono, down from 4839000 bytes as WAV, and the CDN path returns HTTP 206 with content type audio/mpeg.",
        "reasoning": "The owner asked for a page a visitor would call badass and a competitor would call amazing, and named audio at the top of the article specifically, because listening is a second reason to stay on a page whose only job is to hold attention long enough to earn a call. A native audio element was chosen over a custom player deliberately: it is keyboard accessible, works in every mobile browser, and adds no JavaScript that can fail, and the failure mode of a broken custom player on a page whose whole purpose is building trust is worse than a plain control that always works. preload is set to none so the audio is not fetched until the reader presses play, which keeps a long narration off the critical path and off the reader's data plan. Both render paths needed the player: it was first added only to the database branch, which meant the one article that had narration was the one article that could not show it. A second defect surfaced from looking at the rendered page rather than the source, because the CTA box printed the identical sentence twice, once above the buttons and once below, and both copies were legitimate in isolation.",
        "confidence": "verified",
        "verifiedBy": "a Playwright DOM query for [data-article-audio] and the audio src, a screenshot of the rendered player, and a byte count on the published file",
        "preventsRecurrence": "ArticleAudioPlayer returns null unless audioUrl is an http(s) URL, so an article without audio cannot render an empty or broken player, and the prerenderer emits nothing unless the same condition holds.",
    },
    {
        "date": "2026-12-02",
        "title": "Fixed one indexable meta description that ended without punctuation",
        "class": "defect",
        "changed": [
            "client/src/data/blog-articles-batch8.ts — added the missing terminal period to the metaDescription of momentum-solar-cancel-contract",
            "scripts/fix-1202-momentum-description-period.py — new, anchors on the full unique source line rather than the shared sentence fragment",
        ],
        "evidence": "Measured 2 Dec 2026: server/firstPartyClaims.test.ts reported the built page for momentum-solar-cancel-contract ending on understand your legal rights with no terminal punctuation, and the authored string was 140 characters, so it was never truncated by the 160 character fitter. After the fix the guard passes 933 of 936 tests across 99 files, and a sweep of all 61 indexable blog descriptions found 0 without terminal punctuation and 0 over 160 characters.",
        "reasoning": "A description that stops without punctuation reads as cut off even when it was never cut, which costs the click the description exists to earn. The first repair attempt failed and that failure is the useful part: the same sentence fragment also appears in the Tesla Solar record in the same file, so a record-scoped slice picked the wrong one and reported 0 matches. The retry anchored on the full unique line. This is the same discipline that caught the 29 near-miss replacements on the Titan article earlier the same day, and it is the second time this session that a fragment-level anchor was ambiguous while a line-level anchor was not.",
        "confidence": "measured",
        "verifiedBy": "npx vitest run server/firstPartyClaims.test.ts server/metaTitleTruncation.test.ts, plus an independent sweep of all 61 indexable blog descriptions",
        "preventsRecurrence": "server/firstPartyClaims.test.ts already asserts that no indexable description ends mid-phrase, and it is the guard that caught this instance; the metaTitleTruncation test covers the equivalent title case.",
    },
]

ROOT = Path(__file__).resolve().parent.parent
TS = ROOT / "shared/changeLog.ts"
MD = ROOT / "docs/CHANGE-LOG.md"

assert all('"' not in v for e in ENTRIES for k, v in e.items() if isinstance(v, str)), "bare double quote in a string value"
assert all('"' not in i for e in ENTRIES for i in e["changed"]), "bare double quote in changed[]"
assert all(len(e["title"]) < 120 for e in ENTRIES), "title too long"


def ts_str(text: str, indent: str = "    ") -> str:
    return f'"{text}"'


def ts_block(e: dict) -> str:
    changed = "".join(f'      "{i}",\n' for i in e["changed"])
    out = (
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
    return out


def md_block(e: dict) -> str:
    def bullets(items):
        return "".join(f"- {i}\n" for i in items)

    return (
        f'## {e["date"]} — {e["title"]}\n\n'
        f'**Class:** {e["class"]}  |  **Confidence:** {e["confidence"]}\n\n'
        "**Changed:**\n" + bullets(e["changed"]) + "\n"
        "**Why:**\n" + e["reasoning"] + "\n\n"
        "**Verified:**\n" + e["evidence"] + "\n\n"
        f'**Prevents recurrence:** {e["preventsRecurrence"]}\n\n'
    )


ts = TS.read_text(encoding="utf-8")
anchor = "\n];\n"
idx = ts.rfind(anchor)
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
