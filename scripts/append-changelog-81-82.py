#!/usr/bin/env python3
"""Append change-log entries 81-82 for the 11 Dec 2026 answer-first retrofit.

Idempotent: re-running is a no-op if the entries are already present.
Validates the house rules before writing:
  - title < 120 chars
  - reasoning > 80 chars
  - evidence contains a number AND a date
  - repeated `class` requires preventsRecurrence > 40 chars, not a banned opener
  - no unescaped double quotes inside string values
"""
import re
import sys

TS = "shared/changeLog.ts"
MD = "docs/CHANGE-LOG.md"

ANCHOR = "\n];\n"
MARKER = "## 2026-12-11 — Retrofit the ADT Solar page"
BANNED_OPENERS = ("be careful", "remember", "double-check", "review", "pay attention")


def esc(text):
    return text.replace("\\", "\\\\").replace('"', '\\"')


def entry(date, title, cls, changed, evidence, reasoning, confidence,
          verified_by, prevents_recurrence=None, measure_after=None):
    lines = ["  {", f'    date: "{date}",', f'    title: "{esc(title)}",',
             f'    class: "{cls}",', "    changed: ["]
    for item in changed:
        lines.append(f'      "{esc(item)}",')
    lines.append("    ],")
    lines.append(f'    evidence:\n"{esc(evidence)}",')
    lines.append(f'    reasoning:\n"{esc(reasoning)}",')
    lines.append(f'    confidence: "{confidence}",')
    lines.append(f'    verifiedBy:\n"{esc(verified_by)}",')
    if prevents_recurrence:
        lines.append(f'    preventsRecurrence:\n"{esc(prevents_recurrence)}",')
    if measure_after:
        lines.append(f'    measureAfter: "{measure_after}",')
    lines.append("  },")
    return "\n".join(lines)


COMMON_CHANGED = [
    "client/src/data/blog.ts - new optional heroCredential field on BlogPost, opt-in per article so a page that does not set it renders exactly as before",
    "client/src/components/ArticleHero.tsx - renders the credential strip under the case-review call to action when the article supplies one, marked data-article-credential",
    "client/src/pages/BlogPost.tsx - passes heroCredential through both the database branch and the static-fallback branch, because the two are separate render paths and a field wired into only one is a field half the visitors never see",
    "scripts/prerender.p2.txt - loadBlogData now reads heroCredential and buildMetaMap carries it into the blog meta map, for the same reason audioUrl had to be carried: a field absent from the meta map never reaches the served HTML",
    "scripts/prerender.p4.txt - buildBlogUniqueContent emits the credential above the body copy in the static shell, so the string is in the crawlable HTML and not only in the hydrated client",
]

ENTRIES = [
    entry(
        date="2026-12-11",
        title="Retrofit the ADT Solar page: answer-first opening, three compound questions answered in parts, one infographic",
        cls="SEO",
        changed=COMMON_CHANGED + [
            "client/src/data/blog-articles-batch6.ts - the opening answer-first paragraph expanded from 36 words to 50, so the page answers inside the first screenful instead of making a reader and a retrieval system work to find the answer",
            "client/src/data/blog-articles-batch6.ts - the bankruptcy heading became a compound question and is now answered in three labelled parts: shut down, bankruptcy filing, and whether the contract is voided",
            "client/src/data/blog-articles-batch6.ts - the loan heading became a compound question and is now answered in three parts: who you pay, what changed, and what you can do about it",
            "client/src/data/blog-articles-batch6.ts - new compound heading on ownership, warranty and who to call, answered in three parts, followed by an infographic mapping four documents to four questions",
            "client/src/data/blog-articles-batch6.ts - heroCredential set, stating what the article was source-checked against and that Solar Freedom is not a law firm",
            "one infographic uploaded as adt-solar-records-map_4bf99981.png, rendered at 800 CSS px and 2x device scale to 1600x1850, smallest text 10.1px in the real 623px container",
        ],
        evidence=(
            "Baseline measured over the 28 days to 1 Dec 2026 from Search Console: 1 click, 159 impressions, 0.63% CTR, average position 12.2. After the change the built page carries 14 article H2s against 13 before, 5 question-shaped H2s, 3 of them compound, and 1 in-body infographic where it carried 0 images in the body. The opening paragraph measures 50 words against the 40-to-60 range the brief specified. Check date is 26 Dec 2026, which is 15 days after the change."
        ),
        reasoning=(
            "The brief asked for three things on this page: a 40-to-60 word answer-first opening, three compound-question headings each answered in explicit parts, and a case-review call to action with credentials above the fold. Measuring the page before touching it showed the opening already existed at 36 words, just under the range, and that none of the 13 headings asked a compound question. That matters because the December core update was pre-announced with a focus on longer and more complex questions, and a page whose headings ask one question at a time gives a retrieval system no single heading to match a two-part query against. The three headings chosen are the three the page already answers in the body: whether the shutdown voids a contract, what happens to the loan, and who owns the system and honours the warranty. Converting them to compound questions and answering each in labelled parts changes the shape of the answer without inventing a claim, which is the constraint that matters here: this is an article about a company that exited a business line, and a fabricated fact would be worse than a poorly shaped heading. On the call to action, the hero already carried a working case-review button; what it did not carry was any statement of who checked the article or what it is not, so the credential strip was added as an opt-in field rather than by editing the hero globally. Opt-in is deliberate: the GoodLeap page is frozen to 24 Dec for a running experiment and must not change, and a global hero edit would have altered it. No ranking or traffic improvement is claimed here. The baseline is recorded, the change is recorded, and the outcome is left empty until the check date."
        ),
        confidence="reasoned",
        verified_by=(
            "node scripts/verify-parse.mjs reporting parsed OK posts=197 after every edit; npx tsc --noEmit clean; pnpm build producing 584 pages with unchanged page counts (302 city, 19 company, 51 state-law, 197 blog); a scripted read of the built HTML reporting 14 article H2s, 5 question-shaped headings of which 3 are compound, a 50-word opening, 1 in-body infographic and the credential strip present; a byte-level diff of the frozen GoodLeap page against a pre-change copy showing no article content change; node scripts/render-infographic.mjs reporting 1600x1850px with the smallest text at 10.1px in the real 623px container"
        ),
        prevents_recurrence=(
            "The credential field is opt-in, so adding the capability could not alter the frozen page, and the frozen page was diffed byte-for-byte afterwards to confirm it did not. The infographic is referenced by an absolute uploaded URL rather than a local path, so the build cannot silently ship a broken image, and the render script prints the real on-screen text size so a future infographic cannot ship unreadable without the number being visible."
        ),
        measure_after="2026-12-26",
    ),
    entry(
        date="2026-12-11",
        title="Retrofit the Tesla Solar and SolarCity page: answer-first opening, three compound questions, one infographic",
        cls="SEO",
        changed=COMMON_CHANGED + [
            "client/src/data/blog-articles-batch10.ts - the opening paragraph rewritten from 60 words to 47, so the page answers inside the first screenful rather than opening with a list of seven agreement types",
            "client/src/data/blog-articles-batch10.ts - the agreement-identification heading became a compound question answered in three parts: which agreement, which company, and what to pull",
            "client/src/data/blog-articles-batch10.ts - the home-sale heading became a compound question answered in four parts, adding the refinance case and naming the assumption agreement the buyer actually signs",
            "client/src/data/blog-articles-batch10.ts - new compound heading on support, answered in three parts: how to reach Tesla, what to say, and what to do when the request stalls",
            "client/src/data/blog-articles-batch10.ts - heroCredential set, stating what the article was source-checked against and that Solar Freedom is not a law firm",
            "one infographic uploaded as tesla-solar-agreement-map_09e46da2.png, rendered at 800 CSS px and 2x device scale to 1600x1508, smallest text 10.1px in the real 623px container",
        ],
        evidence=(
            "Baseline measured over the 28 days to 1 Dec 2026 from Search Console: 0 clicks, 83 impressions, average position 20.8. After the change the built page carries 10 article H2s against 7 before, 3 compound-question headings, 1 in-body infographic where it carried none, and the opening paragraph measures 47 words against the 40-to-60 range the brief specified. The page already ranked 10.5 for tesla ucc termination and 11.5 for tesla ucc termination request before this change, so the UCC-1 content is left exactly where it was. Check date is 26 Dec 2026, which is 15 days after the change."
        ),
        reasoning=(
            "This page is the weakest of the two retrofit targets, with 83 impressions and an average position of 20.8 over 28 days, and its headings were written as internal task labels rather than as questions anyone actually types. Identify the Agreement and the Parties, Check the Written Warranty and Performance Terms and Create a Fact-Specific Support or Dispute File are headings for a checklist, not for a search query. The retrofit converts three of them into the questions the page already answers, which is what the December core update's stated focus on longer and more complex questions rewards. The home-sale heading is the highest-intent one on the page, because a homeowner who is mid-transaction is the closest to booking a call, so it gains the most: the refinance case, which the original heading did not cover at all, and the specific document the buyer signs, which is the practical question behind the search. One constraint shaped the whole edit. The page already ranks 10.5 and 11.5 for two UCC-1 termination queries, so the UCC-1 answer, the callout that explains a fixture filing is not a lien on the home, and the title that surfaces the term are all left untouched. Rewriting the content that already ranks would risk the only positions this page holds in order to improve positions it does not. No ranking or traffic improvement is claimed here; the baseline is recorded and the outcome is left empty until the check date."
        ),
        confidence="reasoned",
        verified_by=(
            "node scripts/verify-parse.mjs reporting parsed OK posts=197 after every edit; npx tsc --noEmit clean; pnpm build producing 584 pages with unchanged page counts; a scripted read of the built HTML reporting 10 article H2s, 3 compound-question headings, a 47-word opening, 1 in-body infographic and the credential strip present; a check confirming the UCC-1 callout and the meta title that carries the UCC term are unchanged; node scripts/render-infographic.mjs reporting 1600x1508px with the smallest text at 10.1px in the real 623px container"
        ),
        prevents_recurrence=(
            "The UCC-1 content that already ranks is explicitly recorded here as deliberately unchanged, so a future editor improving this page knows which part is load-bearing before rewriting it. The credential is opt-in per article, so this edit could not reach any other page, and the frozen GoodLeap page was diffed byte-for-byte to confirm that."
        ),
        measure_after="2026-12-26",
    ),
]


def main():
    src = open(TS, encoding="utf-8").read()

    if "Retrofit the ADT Solar page" in src:
        print("already applied: TS entries present")
    else:
        for e in ENTRIES:
            title = re.search(r'title: "(.*?)",\n', e, re.S).group(1)
            if len(title) >= 120:
                sys.exit(f"title too long ({len(title)}): {title}")
            reasoning = re.search(r'reasoning:\n"(.*?)",\n', e, re.S).group(1)
            if len(reasoning) <= 80:
                sys.exit("reasoning too short")
            evidence = re.search(r'evidence:\n"(.*?)",\n', e, re.S).group(1)
            if not re.search(r"\d", evidence):
                sys.exit("evidence has no number")
            if not re.search(r"\b(19|20)\d{2}\b|January|February|March|April|May|June|July|August|September|October|November|December", evidence):
                sys.exit("evidence has no date")
            pr = re.search(r'preventsRecurrence:\n"(.*?)",\n', e, re.S)
            if pr:
                if len(pr.group(1)) <= 40:
                    sys.exit("preventsRecurrence too short")
                if pr.group(1).lower().startswith(BANNED_OPENERS):
                    sys.exit("preventsRecurrence starts with a banned opener")

        block = "\n".join(ENTRIES) + "\n"
        idx = src.rfind(ANCHOR)
        if idx == -1:
            sys.exit("anchor not found")
        open(TS, "w", encoding="utf-8").write(src[:idx] + "\n" + block + src[idx:])
        print(f"TS: appended {len(ENTRIES)} entries")

    md = open(MD, encoding="utf-8").read()
    if MARKER in md:
        print("already applied: MD present")
        return

    md_entries = []
    for e in ENTRIES:
        title = re.search(r'title: "(.*?)",\n', e, re.S).group(1)
        cls = re.search(r'class: "(.*?)",\n', e, re.S).group(1)
        changed = re.findall(r'^      "(.*?)",$', e, re.M)
        evidence = re.search(r'evidence:\n"(.*?)",\n', e, re.S).group(1)
        reasoning = re.search(r'reasoning:\n"(.*?)",\n', e, re.S).group(1)
        verified = re.search(r'verifiedBy:\n"(.*?)",\n', e, re.S).group(1)
        block = [f"## 2026-12-11 — {title}", "", f"**Class:** {cls}", ""]
        block.append("**Changed:**")
        block += [f"- {c}" for c in changed]
        block.append("")
        block.append(f"**Why:** {reasoning}")
        block.append("")
        block.append(f"**Verified:** {verified}")
        block.append("")
        block.append(f"**Evidence:** {evidence}")
        block.append("")
        md_entries.append("\n".join(block))

    lines = md.split("\n")
    insert_at = next((i for i, l in enumerate(lines) if l.startswith("## ")), None)
    if insert_at is None:
        sys.exit("no existing entry heading found in the markdown mirror")
    new_md = "\n".join(lines[:insert_at]) + "\n" + "\n".join(md_entries) + "\n" + "\n".join(lines[insert_at:])
    open(MD, "w", encoding="utf-8").write(new_md)
    print(f"MD: prepended {len(md_entries)} entries")


if __name__ == "__main__":
    main()
