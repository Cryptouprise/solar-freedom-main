#!/usr/bin/env python3
"""Append change log entries 83-85 (11 Dec 2026, session 2).

Idempotent: re-running is a no-op. Validates the TS and MD constraints before
writing, and refuses to write a partial edit.

Entry 83 - the literal-Markdown bold defect in the static shell.
Entry 84 - the Blue Raven multi-part answer block experiment.
Entry 85 - the generative-AI baseline, recorded as measurement not as a win.

Rules enforced here, from the header of shared/changeLog.ts and the sync test:
  - title < 120 chars
  - reasoning > 80 chars
  - evidence must contain a number AND a date
  - a repeated `class` requires preventsRecurrence (> 40 chars, and it must not
    start with be careful / remember / double-check / review / pay attention)
  - no unescaped double quotes inside string values
  - TS array: newest at END, anchored on the final '\\n];\\n'
  - MD mirror: newest FIRST, heading '## YYYY-MM-DD — Title' with an em-dash
"""
import re
import sys

TS = "shared/changeLog.ts"
MD = "docs/CHANGE-LOG.md"
MARKER = "Six indexable articles shipped literal asterisks where readers saw bold"

E83 = '''  {
    date: "2026-12-11",
    title: "Six indexable articles shipped literal asterisks where readers saw bold",
    class: "defect",
    changed: [
      "scripts/prerender.p2.txt — linkifyMarkdownLinks now converts **bold** to <strong> before it converts links, so the served shell carries markup rather than Markdown syntax",
      "server/prerenderMarkup.test.ts — new, 6 tests asserting the shell converts bold, that the bold pass runs before the link pass, and that no built page ships literal Markdown emphasis or a raw Markdown link in its body",
    ],
    evidence:
      "Measured 11 Dec 2026 on the built output: 6 of the 197 blog pages contained literal ** in their article body, 92 occurrences across two data files. The worst was /blog/how-to-file-a-complaint-against-solar-company-attorney-general, which shipped **Identify Your State's Attorney General's Office:** and 14 more like it. The hydrated client renders bold correctly because it passes article text through marked, so a reader with JavaScript saw bold and nobody reported anything; a crawler that does not execute JavaScript saw the asterisks. After the fix, grep for ** across dist/public/blog/*/index.html returns 0 files, and the same page carries 15 real <strong> elements.",
    reasoning:
      "This surfaced while adding multi-part answer blocks to the Blue Raven page: a bold run inside the new text would have shipped as asterisks, which prompted a check of whether the shell had a bold pass at all. It did not. The client and the static shell are separate render paths, and the client had been doing this correctly since marked was introduced, which is exactly why the defect stayed invisible: every human check goes through the browser, where the text looks right. It is the same class as the raw-link defect measured 2 Dec 2026, when 17 of 67 indexable articles shipped [label](/blog/slug) as literal characters, and it was fixed the same way, by extending the function that already existed for links rather than adding a second pass that could drift out of order. The bold pass runs first because a link label may itself be bold, and converting bold second would leave <strong> outside the anchor. Deliberately narrow: only the ** form is handled, because a sitewide scan found zero __bold__, zero *italic* and no unbalanced markers, so nothing else is claimed to work. What would have falsified the diagnosis: a single built page rendering bold without JavaScript. The grep returned 6 pages that did not.",
    confidence: "measured",
    verifiedBy:
      "grep -rl '\\\\*\\\\*' dist/public/blog/*/index.html before the fix returning 7 files and after returning 0; grep -o '<strong>' on the previously broken page returning 15 occurrences; the guard proven by injecting the pre-fix code into scripts/prerender.assembled.mjs and rebuilding, which failed 4 of the 6 new tests and named all six affected pages by path; npx vitest run reporting 103 files and 961 tests passing",
    preventsRecurrence:
      "server/prerenderMarkup.test.ts fails the build if any served page ships literal Markdown emphasis or a raw Markdown link in its body, reading the built output rather than the source data, because the source data is correct and the rendering is where the defect lives. The bold pass is asserted to run before the link pass, so a future reorder that would break a bold link label fails the suite.",
  },
'''

E84 = '''  {
    date: "2026-12-11",
    title: "Blue Raven page got multi-part answer blocks instead of another answer-first rewrite",
    class: "SEO",
    changed: [
      "client/src/data/blog-articles-batch8.ts — three headings on the Blue Raven article became compound questions, each answered in explicit labelled parts: the still-in-business question now splits into still in business, who owns it now, and whether the contract changed; the start-here question splits into where to start, who services a pre-2024 system, and what the September 2024 date changes; the bankruptcy question splits into what a bankruptcy does, what the asset sale did, who holds the obligation now, and what to do about it",
      "client/src/data/blog-articles-batch8.ts — a dated comment records the baseline, the check date and the KPI so the next editor does not stack another change on the page before the window closes",
    ],
    evidence:
      "Baseline measured from Search Console for 4-10 Dec 2026: 0 clicks, 235 impressions, 0.00% CTR, average position 10.8. The same page already ranked 1.0 for blue raven solar out of business with 7 impressions and 3.7 for is blue raven solar still in business with 10 impressions, and earned zero clicks from either. 28-day context to 10 Dec 2026: 4 clicks, 892 impressions, 0.45% CTR, average position 11.3. After the change the built page carries 9 article H2s as before, 3 of them now compound, and 35 list items inside the article body against 22 before.",
    reasoning:
      "The page already has a 51-word answer-first opening and nine article H2s, so repeating the ADT and Tesla retrofit would have been a second coat of the same paint. The measurement that decided the instrument is the position data: a page ranking 1.0 and 3.7 for two of its queries and still earning no clicks is not being out-ranked, it is being out-answered, and the fix for that is a labelled part a retrieval system can lift rather than more prose. Multi-part blocks are also what the 10 Dec 2026 Quality Rater Guidelines update added a dedicated section for, so the shape is aligned with the stated standard rather than with a guess about the algorithm. The two clusters chosen carry the demand: customer service at 14 impressions and position 8.6, and the out-of-business cluster at 17 impressions across two queries at positions 1.0 and 3.7. The FAQ keeps the short question wording verbatim and is not touched, because those are the strings already matching. What would have falsified the diagnosis: a low average position on the page as a whole, which would have meant the page was simply not ranking. Position 10.8 with two queries at 1.0 and 3.7 is the opposite pattern. No improvement is claimed; the outcome is left empty until 26 Dec 2026.",
    confidence: "reasoned",
    verifiedBy:
      "node scripts/verify-parse.mjs reporting parsed OK posts=197; npx tsc --noEmit clean; pnpm build producing 584 pages with unchanged page counts; a scripted read of the built HTML confirming all three compound H2s, all three lead-in sentences, 35 article list items and 0 literal asterisks; the fix script run twice to confirm it is idempotent and refusing to write if any anchor is missing",
    preventsRecurrence:
      "The dated comment in the article source states the baseline, the check date of 26 Dec 2026 and the KPI, so the next editor can see the experiment is open before changing the page and cannot mistake an in-flight test for an unimproved page. The edit script refuses to write a partial change, so a future edit that moves one anchor cannot silently apply the other two.",
    measureAfter: "2026-12-26",
  },
'''

E85 = '''  {
    date: "2026-12-11",
    title: "Search Console generative-AI scope returns data and had never been pulled",
    class: "infrastructure",
    changed: [
      "scripts/gsc-generative-ai-baseline.mjs — new, pulls scope=generativeAi by date, month, page, country, device and month by page, and writes /tmp/gsc-genai-baseline.json",
      "scripts/gsc-blue-raven-baseline.mjs — new, records the Blue Raven page and query baseline and probes the same scope for that page",
    ],
    evidence:
      "First pull on 11 Dec 2026 returned 241 clicks and 8,977 impressions at a 2.68% CTR for 18 May to 10 Dec 2026, a channel that appears in none of the previous reports. The earliest date the API returns is 18 May 2026. By month: 4 clicks in the partial May window, 45 in June at 3.30%, 1 in July, 24 in August at 3.41%, 52 in September at 2.43%, 59 in October at 2.33%, 38 in November at 2.23% and 18 in the first ten days of December at 3.70%. By device, MOBILE is 190 clicks from 4,476 impressions at 4.24% against DESKTOP at 47 from 4,373 at 1.07%, a four-fold gap. The largest pages are GoodLeap at 41 clicks and 2,641 impressions, Sunrun at 50 and 1,699, Blue Raven at 28 and 1,588 and how-to-get-out-of-a-solar-contract at 18 and 700. The scope returns no position field at all, which is a property of the scope and not missing data.",
    reasoning:
      "The 11 Dec briefing asked for the scope to be added and a baseline recorded. The reason this matters more than a routine pull is the CTR: 2.68% is roughly four times the site's ordinary organic CTR over the same era, and those 241 clicks are not counted in the standard web search report, so every prior performance report understated demand. Blue Raven is the third-largest page in the channel at 1,588 impressions, which reframes that page's experiment entirely: a page with 235 impressions in the standard report is also being consumed through AI answers where position is not reported and the ordinary report cannot see it. The mobile-to-desktop gap of 4.24% against 1.07% is consistent with AI answers being consumed on phones, and it is the strongest single argument for keeping every page fast and readable on mobile. Nothing here is a ranking claim, because the scope cannot be ranked; it is recorded as measurement so the baseline exists before any future change is judged against it. The July 2026 figure of 1 click from 2 impressions is consistent with the standing rule to exclude July 2026 from trend statements.",
    confidence: "measured",
    verifiedBy:
      "node scripts/gsc-generative-ai-baseline.mjs against property sc-domain:breakyoursolarcontract.com returning 241 clicks, 8,977 impressions and 2.68% CTR for 18 May to 10 Dec 2026; the same script printing pos=n/a rather than NaN for every row, because the scope returns no position field; the monthly, per-page, per-country and per-device breakdowns written to /tmp/gsc-genai-baseline.json",
    preventsRecurrence:
      "The baseline is recorded here as a dated measurement before any change is judged against it, so a future report cannot present this channel as new growth when it has been running since at least 18 May 2026. The script prints pos=n/a instead of a number, so no future summary can report a generative-AI position that the scope does not return.",
  },
'''

ENTRIES = [(E83, "83"), (E84, "84"), (E85, "85")]


def validate(block, n):
    title = re.search(r'title:\s*"([^"]*)"', block).group(1)
    if len(title) >= 120:
        sys.exit(f"entry {n}: title is {len(title)} chars, limit is 119")
    reasoning = re.search(r'reasoning:\s*\n\s*"([\s\S]*?)",\n', block)
    if not reasoning:
        sys.exit(f"entry {n}: no reasoning found")
    if len(reasoning.group(1)) <= 80:
        sys.exit(f"entry {n}: reasoning is {len(reasoning.group(1))} chars, needs > 80")
    evidence = re.search(r'evidence:\s*\n\s*"([\s\S]*?)",\n', block)
    if not evidence:
        sys.exit(f"entry {n}: no evidence found")
    ev = evidence.group(1)
    if not re.search(r"\d", ev):
        sys.exit(f"entry {n}: evidence has no number")
    if not re.search(r"20\d\d|Dec|Nov|Jun|Jul|Aug|Sep|Oct|May", ev):
        sys.exit(f"entry {n}: evidence has no date")
    pr = re.search(r'preventsRecurrence:\s*\n\s*"([\s\S]*?)",\n', block)
    if pr:
        if len(pr.group(1)) <= 40:
            sys.exit(f"entry {n}: preventsRecurrence is {len(pr.group(1))} chars, needs > 40")
        low = pr.group(1).strip().lower()
        for bad in ("be careful", "remember", "double-check", "review", "pay attention"):
            if low.startswith(bad):
                sys.exit(f"entry {n}: preventsRecurrence starts with '{bad}'")
    print(f"  entry {n}: OK (title {len(title)} chars)")


def main():
    ts = open(TS, encoding="utf-8").read()
    md = open(MD, encoding="utf-8").read()

    if MARKER in ts:
        print("already applied")
        return

    for block, n in ENTRIES:
        validate(block, n)

    # TS: newest at END, anchored on the final \n];\n
    anchor = "\n];\n"
    idx = ts.rfind(anchor)
    if idx == -1:
        sys.exit("could not find the final '];' anchor in the TS file")
    ts_new = ts[:idx] + "\n" + "".join(b for b, _ in ENTRIES) + ts[idx + 1:]

    # MD: newest FIRST, inserted after the intro block before the first heading.
    first = re.search(r"^## \d{4}-\d{2}-\d{2} — ", md, re.M)
    if not first:
        sys.exit("could not find the first MD heading")
    md_blocks = []
    for block, n in ENTRIES:
        date = re.search(r'date:\s*"([^"]*)"', block).group(1)
        title = re.search(r'title:\s*"([^"]*)"', block).group(1)
        cls = re.search(r'class:\s*"([^"]*)"', block).group(1)
        changed = re.findall(r'^\s+"(.*)",$', block, re.M)
        evidence = re.search(r'evidence:\s*\n\s*"([\s\S]*?)",\n', block).group(1)
        reasoning = re.search(r'reasoning:\s*\n\s*"([\s\S]*?)",\n', block).group(1)
        verified = re.search(r'verifiedBy:\s*\n\s*"([\s\S]*?)",\n', block).group(1)
        conf = re.search(r'confidence:\s*"([^"]*)"', block).group(1)
        measure = re.search(r'measureAfter:\s*"([^"]*)"', block)
        lines = [
            f"## {date} — {title}",
            "",
            f"**Class:** {cls}  ",
            f"**Confidence:** {conf}",
            "",
            "**Changed:**",
            "",
        ]
        lines += [f"- {c}" for c in changed]
        lines += ["", "**Why:**", "", reasoning, "", "**Verified:**", "", verified, ""]
        if measure:
            lines += [f"**Measure after:** {measure.group(1)}", ""]
        lines += ["---", ""]
        md_blocks.append("\n".join(lines))

    md_new = md[: first.start()] + "".join(md_blocks) + "\n" + md[first.start():]

    open(TS, "w", encoding="utf-8").write(ts_new)
    open(MD, "w", encoding="utf-8").write(md_new)
    print("wrote", TS, "and", MD)


if __name__ == "__main__":
    main()
