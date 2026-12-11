#!/usr/bin/env python3
"""Append change log entries 88-89 (11 Dec 2026, session 2, part 3).

Idempotent: re-running is a no-op. Same validators as the earlier appenders.
"""
import re
import sys

TS = "shared/changeLog.ts"
MD = "docs/CHANGE-LOG.md"
MARKER = "583 of 584 pages shipped no analytics at all"

E88 = '''  {
    date: "2026-12-11",
    title: "583 of 584 pages shipped no analytics at all",
    class: "defect",
    changed: [
      "scripts/prerender.p4.txt — extractAnalyticsSnippet and extractScriptBlocks, which scan the Vite-built index.html and carry the measurement tags into every generated shell head",
      "scripts/prerender.p4.txt — buildShellHtml now emits the extracted snippet, and main throws if extraction comes back empty rather than writing unmeasured pages",
      "server/prerenderAnalytics.test.ts — new, 7 tests asserting the GA4 loader, dataLayer and config call are present on a non-homepage page, that the tag sits inside the head before the stylesheet, and that all 584 built pages carry it",
    ],
    evidence:
      "Measured 11 Dec 2026 on the built output: of 584 index.html pages, exactly 1 carried the GA4 tag, the Meta Pixel, Clarity, Apollo and IDPixel, and that one was the homepage. 583 carried none of them. A real Chromium session against the live Blue Raven article reported window.gtag as undefined, zero dataLayer entries and zero network requests to any Google Analytics endpoint. The independent confirmation is the traffic itself: GA4 recorded 3 organic sessions for 1 Nov to 10 Dec 2026 while Search Console recorded 118 clicks for the same window. After the fix all 584 pages carry the loader, dataLayer and the config call, verified page by page.",
    reasoning:
      "This was found by following a number that did not add up rather than by looking for a bug. The bot-click audit compared Search Console clicks against GA4 sessions and got 118 against 215, then broke those sessions down by channel and found only 3 organic against 118 clicks. A 39x gap cannot be attribution loss, because attribution loss runs the other way, so the next question was whether the tag was installed at all. It is present in client/index.html, present in dist/public/index.html, and the measurement ID matches the GA4 property exactly, which is why every source-level check passed. The defect only appears when you look at a page that is not the homepage. buildShellHtml builds a head from scratch and never included the tags, while the homepage alone goes through injectMeta and keeps the Vite head. The blast radius is the whole site and the duration is unknown, because the shell generator is old; every page-level GA4 number, conversion rate and channel report during that period is unusable. This is the most dangerous class of defect in the codebase, because nothing looks broken: the pages render, the HTML validates, and the only symptom is a number that is quietly too low. The fix follows the pattern already used for the chat widget, reading the snippet from the built index.html rather than hardcoding a copy, so the tags cannot drift from the homepage. The first version used a nested-lookahead regex that failed the build with an unterminated group after a backslash-escaping round trip through the assembler, so it was replaced with a forward scan over script boundaries. The extraction throws on an empty result, because a silent miss here is invisible for months. What would have falsified the diagnosis: window.gtag defined on a non-homepage page. It was undefined.",
    confidence: "measured",
    verifiedBy:
      "A Playwright session against the live article reporting window.gtag undefined, 0 dataLayer entries and 0 Google Analytics requests before the fix; grep over dist/public reporting 1 of 584 pages with the GA4 tag before and 584 of 584 after; a page-level structural check confirming the loader, the inline config and dataLayer on a blog page with the tag positioned inside the head before the stylesheet; npx vitest run reporting 104 files and 968 tests passing",
    preventsRecurrence:
      "server/prerenderAnalytics.test.ts walks all 584 built pages and fails the build if any one of them lacks the GA4 loader or dataLayer, so the defect cannot return on a page nobody sampled. It reads the built output rather than the source, because the source was correct and the rendering was where the tags were lost. The prerender now throws instead of writing unmeasured pages, so a future change that breaks extraction stops the build rather than shipping silently.",
  },
'''

E89 = '''  {
    date: "2026-12-11",
    title: "GA4 has been unmeasurable for months, so no prior GA4 number is a baseline",
    class: "accuracy",
    changed: [
      "docs/session-findings-1211.md — records which prior GA4-derived figures are void and what replaces them, so no one reports a number that was produced by a tag that was not loading",
    ],
    evidence:
      "GA4 for 1 Nov to 10 Dec 2026 reports 215 sessions total and 3 sessions from organic search. Search Console reports 118 clicks for the same window. The 3 organic sessions are consistent with the homepage being the only measured page, since the homepage is the one page that kept the tag. Channel totals for the same window: Direct 193, Referral 16, Organic Search 3, Organic Social 1, Organic Video 1, Unassigned 1. Monthly sessions run 1,008 in March 2026, 7,474 in April, 6,860 in May, then 370 in June and between 69 and 193 every month since, a drop that coincides with the shell generator replacing full pages rather than with any change in traffic.",
    reasoning:
      "The defect in the entry above makes every GA4-derived figure unreliable for the affected period, and the honest response is to say which ones rather than to leave them in circulation. Search Console is unaffected and remains the source for clicks, impressions, CTR and position, because it measures at Google rather than in the browser. What is lost is everything only GA4 can answer: on-page behaviour, channel attribution, conversion rate, scroll depth and every event the site fires, including phone_click, cta_click, form_submit and generate_lead. The monthly session trend is the clearest tell, because a collapse from 6,860 sessions in May 2026 to 370 in June and under 200 every month since is not a traffic event, it is a measurement event. Nothing here is a claim about traffic improving or declining; it is a statement that the instrument was broken and the readings from it should not be used. GA4 data becomes usable from the deploy of this fix forward, and any comparison to an earlier period is invalid until a fresh window accumulates.",
    confidence: "measured",
    verifiedBy:
      "GA4 runReport for 1 Nov to 10 Dec 2026 by sessionDefaultChannelGroup returning 3 organic sessions against a Search Console total of 118 clicks; GA4 runReport by yearMonth returning 6,860 sessions for May 2026 against 69 for December 2026; the measurement ID in the installed tag confirmed as G-WVL7BKD68V, matching the GA4 property data stream",
    preventsRecurrence:
      "Every GA4-derived figure from before this fix is now labelled unusable in writing, with the window stated, so a future report cannot resurrect one by quoting a dashboard that still shows the old numbers. Search Console is named as the surviving source for clicks, impressions, CTR and position.",
  },
'''

ENTRIES = [(E88, "88"), (E89, "89")]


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
    if not re.search(r"20\d\d|Dec|Nov|May|Jun", ev):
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

    anchor = "\n];\n"
    idx = ts.rfind(anchor)
    if idx == -1:
        sys.exit("could not find the final '];' anchor in the TS file")
    ts_new = ts[:idx] + "\n" + "".join(b for b, _ in ENTRIES) + ts[idx + 1:]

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
