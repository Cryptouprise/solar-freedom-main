#!/usr/bin/env python3
"""Append change log entries 86-87 (11 Dec 2026, session 2, part 2).

Idempotent: re-running is a no-op. Same validators as the 83-85 appender.

Entry 86 - the bot-click audit disproved its own hypothesis and found what the
            Dec 8-9 spike actually was.
Entry 87 - the measurement finding: query-level Search Console data drops 67% of
            impressions, which invalidated a CTR table computed earlier in the
            same session.
"""
import re
import sys

TS = "shared/changeLog.ts"
MD = "docs/CHANGE-LOG.md"
MARKER = "The Dec 8-9 impression spike was new query discovery, not bot clicks"

E86 = '''  {
    date: "2026-12-11",
    title: "The Dec 8-9 impression spike was new query discovery, not bot clicks",
    class: "SEO",
    changed: [
      "scripts/audit-bot-clicks.mjs — new, compares Search Console clicks against GA4 sessions day by day for 1 Nov to 10 Dec 2026 and recomputes the money-page baselines from the page dimension",
      "scripts/probe-honest-baseline.mjs — new, prints the reconciling CTR baselines and the share of impressions sitting beyond position 20",
    ],
    evidence:
      "GSC clicks against GA4 sessions for 1 Nov to 10 Dec 2026: 118 against 215, so sessions exceeded clicks by 97 across the window, which is the normal direction because GA4 counts every channel. On the two days the briefing flagged, Dec 8 produced 570 impressions and 1 click with 9 GA4 sessions, and Dec 9 produced 566 impressions and 5 clicks with 6 sessions. Sessions exceeded clicks on both. Comparing 8-9 Dec against 6-7 Dec, the query count rose from 114 to 154, with 74 queries appearing that were absent the week before; those new queries carry 139 of 654 impressions, 21.3%, at a weighted position of 29.85 against 21.26 for the queries already present. 36 of the new queries landed at position 20 or better within three days. A Googlebot user-agent request to the homepage, the Blue Raven article and the Fresno page all returned HTTP 200.",
    reasoning:
      "The briefing asked for this audit because 570 and 566 impressions on 8-9 Dec came with worse average positions than the days around them, and worse positions on higher impressions is the signature of either a bot or a ranking shift. The test that separates them is whether clicks ever become sessions: a bot produces clicks that never become real visits, so GSC clicks would EXCEED GA4 sessions. They never did, and on both flagged days sessions exceeded clicks, so the hypothesis is disproven rather than merely unsupported. The decomposition then found the actual cause. The average position fell because Google began showing the site for 74 queries it had never shown it for, and it showed those deep, at a weighted 29.85. That is discovery at the start of a ranking curve, and it is consistent with the pre-core-update volatility the briefing described. It is also the more useful reading, because it identifies 36 new queries already on page 1 or 2 within three days, which is inventory rather than a problem. What would have falsified the diagnosis: GSC clicks exceeding GA4 sessions on the spike days. They did not, on either day.",
    confidence: "measured",
    verifiedBy:
      "node scripts/audit-bot-clicks.mjs over 2026-11-01 to 2026-12-10 reporting 118 GSC clicks against 215 GA4 sessions and listing the days where clicks exceeded sessions; a query-delta probe comparing 6-7 Dec against 8-9 Dec reporting 114 queries to 154 and 74 new queries; curl with the Googlebot user agent returning HTTP 200 on three URLs",
    preventsRecurrence:
      "scripts/audit-bot-clicks.mjs is committed, so the clicks-against-sessions test can be re-run in one command rather than reconstructed, and the direction of the test is recorded here so a future audit does not invert it. The Googlebot user-agent check is now a documented one-liner.",
  },
'''

E87 = '''  {
    date: "2026-12-11",
    title: "Search Console query data drops 67% of impressions and cannot set a CTR baseline",
    class: "infrastructure",
    changed: [
      "scripts/probe-honest-baseline.mjs — documents the reconciliation rule in its header and prints the reconciling baselines, so the next person to compute a CTR starts from a dimension that adds up",
      "docs/session-findings-1211.md — records the invalidated table and the corrected one side by side, so the mistake is readable rather than only corrected",
    ],
    evidence:
      "For 1 Nov to 10 Dec 2026 the date dimension reports 18,301 impressions and 118 clicks at 0.64%. The page dimension reports 18,833 and 119 at 0.63%, which reconciles. The query dimension reports 6,149 impressions and 14 clicks at 0.23%, and query plus page reports 7,115 and 15 at 0.21%. So the query view captures 33.6% of the impressions the date total reports and drops 12,684 of 18,301. An earlier band-CTR table computed in this same session on the query-plus-page rows reported 1.08% at positions 1 to 3 and 0.27% at 8 to 12; both figures came from the attributed third of the data only.",
    reasoning:
      "The band table was computed before anyone checked whether the dimension reconciled to the total, and it was wrong for a reason that is easy to repeat: a dimension returning fewer impressions than the date total looks like a smaller sample of the same thing, when it is actually a biased sample of a different thing. Google withholds query attribution at low volume, and the queries it does attribute skew toward the ones where the site ranks well, so the surviving rows overstate CTR at good positions and understate the volume at bad ones. The corrected baselines are 0.64% for 1 Nov to 10 Dec, 0.61% for the briefing window, 0.60% for 28 days to 10 Dec and 0.70% for 1 to 10 Dec. This is recorded rather than quietly fixed because the owner asked to see how conclusions were reached and to never repeat the same mistake, and a corrected number with no record of the wrong one teaches nothing. What would have falsified the finding: the query dimension summing to the date total. It summed to a third of it.",
    confidence: "measured",
    verifiedBy:
      "A four-way reconciliation probe querying the same window by date, by page, by query and by query plus page, reporting 18,301 impressions on date against 6,149 on query and 18,833 on page; node scripts/probe-honest-baseline.mjs re-run to confirm the corrected figures",
    preventsRecurrence:
      "The reconciliation rule is now the first thing the baseline script prints, and its header states that a dimension which does not reconcile to the date total is not a baseline. Any future CTR number computed from query rows will visibly disagree with the printed totals rather than quietly replacing them.",
  },
'''

ENTRIES = [(E86, "86"), (E87, "87")]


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
    if not re.search(r"20\d\d|Dec|Nov", ev):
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
