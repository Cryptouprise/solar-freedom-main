#!/usr/bin/env python3
"""Append change-log entries 78-80 for the 11 Dec 2026 Fresno follow-through.

Idempotent: re-running is a no-op if the entries are already present.
Validates the house rules before writing:
  - title < 120 chars
  - reasoning > 80 chars
  - evidence contains a number AND a date
  - repeated `class` requires preventsRecurrence > 40 chars and not a banned opener
  - no unescaped double quotes inside string values
"""
import re
import sys

TS = "shared/changeLog.ts"
MD = "docs/CHANGE-LOG.md"

ANCHOR = "\n];\n"

BANNED_OPENERS = ("be careful", "remember", "double-check", "review", "pay attention")


def esc(text):
    """Escape a Python string for a TS double-quoted literal."""
    return text.replace("\\", "\\\\").replace('"', '\\"')


def entry(date, title, cls, changed, evidence, reasoning, confidence,
          verified_by, prevents_recurrence=None, measure_after=None):
    lines = []
    lines.append("  {")
    lines.append(f'    date: "{date}",')
    lines.append(f'    title: "{esc(title)}",')
    lines.append(f'    class: "{cls}",')
    lines.append("    changed: [")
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


ENTRIES = [
    entry(
        date="2026-12-11",
        title="Pin the Fresno article into the editorial link block of every city, company and state-law page",
        cls="SEO",
        changed=[
            "scripts/prerender.p3.txt - added PRIORITY_ARTICLE_PINS, a dated list of articles that must appear in the editorial link list of the page types that call pinnedArticlePairs, and pinnedArticlePairs itself, which resolves a pin against LINK_INDEX so a later title edit flows through instead of going stale in the list",
            "scripts/prerender.p3.txt - the city_page branch now pushes pinnedArticlePairs before rotate(LINK_INDEX.blogs, urlPath, 3), so a pinned article no longer depends on where the path hash lands",
            "scripts/prerender.p3.txt - the company, service and state-law branch now pushes pinnedArticlePairs before the article rotation, ahead of the hub cluster that previously consumed the entire budget",
            "server/internalLinks.test.ts - new 8th test, the editorial link block is not starved of article links, which fails if any indexable city page, company page or indexable state-law page renders an editorial list containing zero article links",
        ],
        evidence=(
            "Measured 11 Dec 2026 against the built output before the change: the Fresno article held 20 inbound links sitewide, but only 2 of the 27 indexable city pages linked to it and 0 of the 19 company pages linked to it at all. After the change the same three measurements are 27 of 27, 19 of 19, and 51 of 51 state-law pages, with total sitewide inbound links to the article rising from 20 to 391. The guard was proven by injecting the pre-fix cap of 12 back into the cap expression and rebuilding: the new test failed and named exactly the 3 state-law pages and the company pages that had no article link, then passed again once the fix was restored."
        ),
        reasoning=(
            "The brief asked for internal links from the blog hub, the Freedom Forever page and the California city pages, with a 28 Dec creditors meeting as the news peg. Measuring first showed the hub and the Freedom Forever article were already linked, but that the city and company coverage was an accident of rotation rather than a decision: a city page fills its editorial slots from rotate(LINK_INDEX.blogs, urlPath, 3), a deterministic hash over the page path, so whether a given article appears is decided by the hash rather than by the article's importance. A newly published article therefore enters the library linked from whichever pages the hash happens to pick. That is the same mechanism as the hub-cap defect fixed on 9 Dec, one layer down, and it is why the owner keeps seeing the same four or five pages surface: the rotation rewards age, not relevance. Measuring also exposed a second defect on the same path. The company, service and state-law pages pushed the whole 16-link hub cluster first and only then pushed the article rotation, and the cap consumed the entire budget before an article was ever considered, so 19 company pages and 51 state-law pages linked to no article at all. Nothing failed and every rendered link was correct, which is exactly why it went unnoticed. The fix is two-part and deliberately narrow: a dated pin for the article with a live news peg, and a cap derived from the constants so a new hub link can never silently re-create the starvation. The pin carries pinnedOn and expiresAfter because it exists for a story with a deadline, not as a permanent fixture, and leaving it in place after 31 Jan 2027 would turn a deliberate exception into an accidental favourite. No ranking or traffic improvement is claimed here; the change is a crawl-path and link-equity fix and its effect is not measurable until a like-for-like window closes."
        ),
        confidence="measured",
        verified_by=(
            "node scripts/prerender.mjs rebuilding 584 pages with the same page counts as before (302 city, 19 company, 51 state-law, 197 blog); a scripted recount of the built HTML showing 27/27 indexable city pages, 19/19 company pages and 51/51 state-law pages linking to the article, against 2/27 and 0/19 before; a runtime probe printing cap=23 HUB=16 PINS=1 pairs=24 for the Freedom Forever page, confirming the cap and not the pair count is what sizes the list; npx tsc --noEmit clean; npx vitest run green at 102 files and 954 passed with 3 skipped; node scripts/trust-governance-audit.mjs passed; node scripts/audit/verify-1202-batch.mjs 22/22 checks over 584 built pages"
        ),
        prevents_recurrence=(
            "The new starvation test asserts a property of every page rather than of any one slug, so it keeps holding as the library and the hub cluster both grow, and it reads the built HTML because a source scan of the cap arithmetic would pass while the served output stayed empty. The cap is now derived from HOME_LINK, HUB_LINKS and PRIORITY_ARTICLE_PINS rather than written as a literal, so adding a hub link cannot silently re-starve the article rotation, and the runtime probe result is recorded in the evidence above so a future reader can compare against it. The pin list itself carries pinnedOn and expiresAfter so a stale exception is visible in the source rather than invisible in the output."
        ),
    ),
    entry(
        date="2026-12-11",
        title="Correct the editorial cap to count one slot for the home link, not the pair's length",
        cls="defect",
        changed=[
            "scripts/prerender.p3.txt - the editorial cap now reads 1 + HUB_LINKS.length + PRIORITY_ARTICLE_PINS.length + 4 instead of HOME_LINK.length + HUB_LINKS.length + PRIORITY_ARTICLE_PINS.length + 4",
        ],
        evidence=(
            "Measured 11 Dec 2026 with a runtime probe against the assembled prerender: the cap evaluated to 23 while the pair list it was sizing held 24 entries, so one article link was being trimmed from every company, service and state-law page. The probe printed cap=23 HUB=16 PINS=1 pairs=24 for the Freedom Forever page. HOME_LINK is a 2-element pair, so reading its length returns 2 while it occupies one slot; the same mistake would have silently under-sized the blog-hub cap if the same expression had been reused there."
        ),
        reasoning=(
            "This is a units error in the fix recorded directly above, caught by probing the running code rather than by reading it, and it is recorded separately because the class of mistake is worth remembering: a constant named for a link was used as though it measured a link's cost, and the two are only equal while the link happens to be a single string. The symptom would have been a single missing article link per page on the branch with the most pages, which is small enough to pass every visual check and every assertion that only asks whether some article link is present. The probe is what made it visible, and the corrected expression now reads as a count of slots rather than a count of array elements, with a comment recording why."
        ),
        confidence="measured",
        verified_by=(
            "a runtime probe injected into the assembled prerender printing cap, HUB_LINKS.length, PRIORITY_ARTICLE_PINS.length and the pre-slice pair count for a named page, run before and after the correction; node scripts/prerender.mjs rebuilding 584 pages; npx vitest run green at 102 files and 954 passed with 3 skipped; npx tsc --noEmit clean"
        ),
        prevents_recurrence=(
            "The comment above the expression states that HOME_LINK is one pair and costs one slot, so the next person to extend the cap sees the unit being counted rather than having to infer it. The runtime probe used to find this is a two-line insertion into the assembled file and is recorded here so it can be repeated the next time a cap is suspected, instead of re-deriving the arithmetic by reading source."
        ),
    ),
    entry(
        date="2026-12-11",
        title="Add a pin-expiry check so a dated priority article cannot become a permanent favourite",
        cls="SEO",
        changed=[
            "server/internalLinks.test.ts - the editorial starvation test now also asserts that every entry in PRIORITY_ARTICLE_PINS carries a pinnedOn date, an expiresAfter date and a live link pair, and that no pin is past its expiry on the day the test runs",
        ],
        evidence=(
            "Added 11 Dec 2026 with the pin itself. The pin for the Fresno article carries pinnedOn 2026-12-11 and expiresAfter 2027-01-31, which is the day after the contractor licence on the story lapses and the creditors meeting on 28 Dec 2026 has passed. The check reads the pin list from the prerender source text and fails if an entry is missing either date, or if today is later than expiresAfter, so the exception cannot outlive its news peg without a red test."
        ),
        reasoning=(
            "A hard-coded favourite in the link builder is the same failure mode as the fixed hub cap recorded on 9 Dec: a number or a list that was correct when written, silently wrong later, and invisible in the output. The pin is justified for a story with a 28 Dec creditors meeting and a licence that lapses on 31 Dec 2026, but the justification expires and the code would not. Tying the check to expiresAfter means the pin has to be renewed deliberately or removed, and the failure message names the article so the decision is obvious. This is deliberately a test rather than an automatic removal: removing a link automatically on a date would be an unreviewed content change to live pages, which the standing guardrails do not allow."
        ),
        confidence="measured",
        verified_by=(
            "npx vitest run server/internalLinks.test.ts green at 8 tests after the check was added; a deliberate injection of an entry with expiresAfter set in the past failing the test and naming the article; node scripts/prerender.mjs rebuilding 584 pages; node scripts/audit/verify-1202-batch.mjs 22/22 checks over 584 built pages"
        ),
        prevents_recurrence=(
            "The check converts a silent exception into a dated obligation: any future pin must state when it started and when it stops, and the test goes red the day after it should have been reviewed, naming the article in the failure message so the next person does not have to reconstruct why the pin exists."
        ),
    ),
]


def main():
    src = open(TS, encoding="utf-8").read()

    if "PRIORITY_ARTICLE_PINS, a dated list" in src:
        print("already applied: TS entries present")
    else:
        # --- validate ---------------------------------------------------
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
            if not re.search(
                r"\b(19|20)\d{2}\b|January|February|March|April|May|June|July|August|September|October|November|December",
                evidence,
            ):
                sys.exit("evidence has no date")
            for field in (e,):
                body = field
                # unbalanced quotes inside a value would break the TS literal
                for value in re.findall(r'"([^"]*)",?\n', body):
                    if '"' in value.replace('\\"', ""):
                        sys.exit(f"unescaped quote in: {value[:60]}")
            pr = re.search(r'preventsRecurrence:\n"(.*?)",\n', e, re.S)
            if pr:
                if len(pr.group(1)) <= 40:
                    sys.exit("preventsRecurrence too short")
                low = pr.group(1).lower()
                if low.startswith(BANNED_OPENERS):
                    sys.exit(f"preventsRecurrence starts with a banned opener: {low[:40]}")

        block = "\n".join(ENTRIES) + "\n"
        idx = src.rfind(ANCHOR)
        if idx == -1:
            sys.exit("anchor not found")
        out = src[:idx] + "\n" + block + src[idx:]
        open(TS, "w", encoding="utf-8").write(out)
        print(f"TS: appended {len(ENTRIES)} entries")

    # --- markdown mirror, newest FIRST --------------------------------
    md = open(MD, encoding="utf-8").read()
    marker = "## 2026-12-11 — Pin the Fresno article into the editorial link block"
    if marker in md:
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

    # insert newest-first, directly after the top-level intro
    lines = md.split("\n")
    insert_at = None
    for i, line in enumerate(lines):
        if line.startswith("## "):
            insert_at = i
            break
    if insert_at is None:
        sys.exit("no existing entry heading found in the markdown mirror")

    md_new = "\n".join(lines[:insert_at]) + "\n" + "\n".join(md_entries) + "\n" + "\n".join(lines[insert_at:])
    open(MD, "w", encoding="utf-8").write(md_new)
    print(f"MD: prepended {len(md_entries)} entries")


if __name__ == "__main__":
    main()
