#!/usr/bin/env python3
"""Append the second 2 Dec 2026 change log batch to both the TS array and the MD doc.

Rules enforced (from server/changeLog.test.ts):
  - evidence must contain a number and a date
  - title must be under 120 characters
  - content values must contain no bare double-quote characters
  - TS appends newest at the END; the array closes with "\\n];\\n" so anchor on rfind
  - docs/CHANGE-LOG.md is newest FIRST; insert before the first "^## 20"
"""
import re
import sys

TS = "shared/changeLog.ts"
MD = "docs/CHANGE-LOG.md"

ENTRIES = [
    {
        "date": "2026-12-02",
        "title": "Four article titles were being cut mid-clause by the 70-character fitter",
        "class": "SEO",
        "changed": [
            "`client/src/data/blog-articles-batch8.ts` — metaTitle for `complete-solaria-complaints` shortened to `Complete Solaria Complaints: What to Know Before Signing`; metaTitle for `solar-installer-out-of-business` shortened to `Solar Installer Went Out of Business? Here is What to Do Next`",
            "`client/src/data/blog-articles-batch10.ts` — metaTitle for `solar-escalator-clause-what-it-is-how-to-fight` shortened to `Solar Escalator Clause: How to Fight Annual Payment Increases`",
            "`client/src/data/blog-articles-batch4.ts` — metaTitle for `solar-payment-shock-help` shortened to `Solar Payment Shock: Why Your Solar Bill Is Higher Than Expected`",
            "`server/metaTitleTruncation.test.ts` — new guard, 4 tests, reading source and comparing the shipped title to the authored one",
            "`scripts/fix-1202-title-truncation.py` — the fix script, scoped to the metaTitle property so the visible H1 was left untouched",
        ],
        "evidence": "Measured on the built site on 2 Dec 2026, four of the 45 indexable articles shipped a title tag that disagreed with the page's own H1 because the authored metaTitle exceeded the 70-character cap and the fitter cut it: /blog/complete-solaria-complaints shipped `…Need to Know Before` against an H1 ending `Before Signing`, /blog/solar-installer-out-of-business shipped `Solar Installer Went Out of Business?` against a 78-character H1, /blog/solar-escalator-clause-what-it-is-how-to-fight shipped `…How to Fight Annual Payment`, and /blog/solar-payment-shock-help dropped its `(2026)`. All four authored strings measured 71 to 78 characters against a cap of 70.",
        "reasoning": "The existing metaSnippet guard asserts that the built title is at most 70 characters and does not end in an ellipsis. A title the fitter chopped mid-clause is shorter than 70 and free of ellipses, so all four passed it, which is why this shipped. The durable fix is not to improve the cut, it is to stop needing a cut at all: every authored metaTitle now fits the cap, so the fitter has nothing to trim. The replacement titles keep each page's own search intent and read as complete phrases. The visible H1 was deliberately left exactly as authored, because the heading is editorial content and only the search snippet was defective.",
        "confidence": "measured",
        "verifiedBy": "server/metaTitleTruncation.test.ts proven by injection — baseline 4 passed, injecting the exact pre-fix Complete Solaria title turned 2 tests red naming complete-solaria-complaints at 72 characters and showing authored versus shipped, restoring returned 4 passed; the shipped-title test compares all 45 built pages against their authored metaTitle and reports 0 mismatches; TSC clean; 98 test files, 930 tests passed, 3 skipped; build 583 pages",
        "preventsRecurrence": "The new guard reads SOURCE and asserts the real invariant, that no authored metaTitle exceeds the cap, so it fails at authoring time instead of after a build, and it separately compares the shipped title to the authored one so a future fitter change that starts trimming again is caught immediately. Its first version used a list of words that cannot end a title and immediately produced a false positive on `Nevada: How Much You Can Be Charged Before Solar Is Turned On`, where the final On is a phrasal verb and perfectly correct, so the heuristic was replaced with the exact comparison. A word list cannot tell a chopped clause from a legitimate ending, which is the same reason the metaSnippet guard cannot see this class of defect.",
        "measureAfter": "2026-12-05",
    },
    {
        "date": "2026-12-02",
        "title": "One blog slug was defined twice, and the losing record carried a blanket legal claim",
        "class": "accuracy",
        "changed": [
            "`server/blogSlugUniqueness.test.ts` — new guard, 4 tests, pinning which record wins the duplicate slug and asserting the shipped page uses the winner's title",
        ],
        "evidence": "Scanned all 21 blog data files on 2 Dec 2026: 194 distinct slugs and exactly one defined twice, `solar-contract-rescission-rights` in blog-articles-batch6.ts line 1336 and blog-extra.ts line 56. dedupeBlogPosts in client/src/data/blog.ts keeps the FIRST record, and blog.ts spreads extraBlogPosts before batch6Articles, so the blog-extra record ships. The blog-extra record was deliberately rewritten to avoid a blanket claim and its snippet reads `Cancel, rescind or terminate a solar contract in three days? Check if TILA or the FTC Cooling-Off Rule applies`; the shadowed batch6 record's snippet reads `You have 3 days to cancel any solar contract`. Live exposure is therefore zero. A repository-wide search for the blanket pattern `you have <n> days to cancel any` found 1 occurrence, in the shadowed record, and 0 in any indexable record.",
        "reasoning": "This is a latent hazard rather than a live defect, and the distinction was measured rather than assumed before deciding what to do. The site is currently correct only because of the order two spreads happen to appear in one file. Reordering them, or adding a new file that defines the slug, would silently swap which record ships, and nothing in the repository would fail. The blanket statement is exactly the class of claim the trust-governance work exists to prevent, because a three-day right to cancel is conditional on the transaction being covered and the notice being proper, and the live record already says so correctly. The older record was left in place because removing content is a separate editorial decision, and the guard instead makes the current outcome explicit and fails if it changes.",
        "confidence": "measured",
        "verifiedBy": "server/blogSlugUniqueness.test.ts — 4 tests passing, asserting the duplicate set is exactly the one documented slug, that the winning file is spread before the losing file, that the blanket claim is absent from the shipped record and still present in the shadowed one, and that the built page's title equals the winner's metaTitle; repository-wide pattern scan returned 1 occurrence, all in the shadowed record; 98 test files, 930 tests passed",
        "preventsRecurrence": "The guard asserts the spread order directly rather than trusting the current outcome, so a reorder fails the test with the reason attached. It also asserts that the shadowed record still contains the blanket claim, which means if someone later cleans that record up the test reports a mismatch instead of quietly continuing to describe a situation that no longer exists. That second assertion is deliberate: a test that documents a hazard must fail when the hazard is removed, otherwise it becomes stale documentation that reads as protection.",
        "measureAfter": "2026-12-05",
    },
    {
        "date": "2026-12-02",
        "title": "The blog had zero meta keyword coverage across 45 indexable articles",
        "class": "SEO",
        "changed": [
            "`shared/page-meta-keywords.json` — 15 blog entries added, taking the registry from 30 to 45 entries; every keyword drawn from a query the page already appears for in Search Console",
            "`scripts/add-blog-meta-keywords.py` — the generator, validating every entry against the same 3-to-8 distinct-nonempty-no-comma rules the TypeScript module enforces at import",
            "`server/priorityCityContent.test.ts` — the keyword set test now covers blog paths as a third surface, and the per-path assertion now enforces the owner's stated 3-to-8 range instead of a hard-coded 5",
        ],
        "evidence": "On 2 Dec 2026 the registry held 30 entries and all 30 were city or state paths, so the blog had zero coverage while 17 of its 45 indexable articles were already earning Search Console impressions in the 4 Nov to 1 Dec 2026 window: the /blog hub 928 impressions across 99 queries, sunrun-solar-contract-cancellation-2026 600, how-to-get-out-of-a-solar-contract 594, goodleap-solar-loan-cancellation-hidden-fees-2026 452, blue-raven-solar-complaints 409 and adt-solar-complaints 322. After the change, 15 of 15 blog entries emit a keyword tag with the correct keyword count in the built output.",
        "reasoning": "The owner has asked for a 3-to-8 keyword tag four separate times, and the blog was the only surface with none. Every keyword added is a query the page already ranks for, taken from the same Search Console export the CTR work used, so none is invented and none is a term the page has no relationship with. Pages with no measured demand were deliberately left out rather than filled with guesses, which is why the count is 15 and not 45. The registry feeds all three render paths from one file, so the pre-rendered shell, the runtime hook and the server overlay all pick the entries up from a single source.",
        "confidence": "measured",
        "verifiedBy": "Built-output check confirms 15 of 15 blog entries emit a keywords tag with the expected count; the generator re-validates all 45 entries against the TypeScript module's own rules; the updated test asserts set equality per surface so a blog path must correspond to an indexable article and a city or state path must match index-eligibility exactly; TSC clean; 98 test files, 930 tests passed, 3 skipped; build 583 pages",
        "preventsRecurrence": "The set-equality test was extended rather than weakened: city and state paths must still match index-eligibility exactly, blog paths must correspond to indexable articles, and the three buckets plus the blog hub must account for every entry, so an entry for a page that is not indexable fails immediately. The per-path assertion was relaxed from exactly 5 to the owner's stated 3-to-8 range because the tighter rule was stricter than the requirement and would have rejected a legitimate 4-keyword page, while the uniqueness assertion that actually prevents a malformed tag was kept.",
        "measureAfter": "2026-12-05",
    },
]

# ---- validate against the same rules the test enforces -----------------------
for e in ENTRIES:
    assert len(e["title"]) < 120, f"title too long: {len(e['title'])}"
    assert re.search(r"\d", e["evidence"]), "evidence needs a number"
    assert re.search(r"\d{4}-\d{2}-\d{2}|\d{1,2} \w+ \d{4}", e["evidence"]), "evidence needs a date"
    for field in ("title", "reasoning", "preventsRecurrence", "verifiedBy"):
        assert '"' not in e[field], f"bare double quote in {field}"
    for item in e["changed"]:
        assert '"' not in item, f"bare double quote in changed: {item}"
    assert e["confidence"] in {"measured", "verified", "reasoned", "unverified"}

# ---- append to the TS array (newest at END) ---------------------------------
ts = open(TS, encoding="utf-8").read()
close = ts.rfind("\n];\n")
if close == -1:
    sys.exit("ABORT: could not find the array close in changeLog.ts")

def ts_entry(e):
    lines = []
    lines.append("  {")
    lines.append(f'    date: "{e["date"]}",')
    lines.append(f'    title: "{e["title"]}",')
    lines.append(f'    class: "{e["class"]}",')
    lines.append("    changed: [")
    for item in e["changed"]:
        lines.append(f'      "{item}",')
    lines.append("    ],")
    lines.append(f'    evidence: "{e["evidence"]}",')
    lines.append(f'    reasoning: "{e["reasoning"]}",')
    lines.append(f'    confidence: "{e["confidence"]}",')
    lines.append(f'    verifiedBy: "{e["verifiedBy"]}",')
    lines.append(f'    preventsRecurrence: "{e["preventsRecurrence"]}",')
    lines.append(f'    measureAfter: "{e["measureAfter"]}",')
    lines.append("  },")
    return "\n".join(lines)

addition = "\n" + "\n".join(ts_entry(e) for e in ENTRIES)
ts_new = ts[:close] + addition + ts[close:]
open(TS, "w", encoding="utf-8").write(ts_new)

# ---- prepend to the MD (newest FIRST) ---------------------------------------
md = open(MD, encoding="utf-8").read()
anchor = re.search(r"^## 20", md, re.M)
if not anchor:
    sys.exit("ABORT: could not find the first dated section in CHANGE-LOG.md")

def md_entry(e):
    out = [f'## {e["date"]} — {e["title"]}', f'**Class:** {e["class"]}', "**Changed:**"]
    out += [f"- {item}" for item in e["changed"]]
    out += ["**Evidence:**", e["evidence"]]
    out += ["**Reasoning:**", e["reasoning"]]
    out += ["**Confidence:**", e["confidence"]]
    out += ["**Verified by:**", e["verifiedBy"]]
    out += ["**Prevents recurrence:**", e["preventsRecurrence"]]
    out += ["**Measure after:**", e["measureAfter"], "", ""]
    return "\n".join(out)

md_new = md[:anchor.start()] + "\n".join(md_entry(e) for e in ENTRIES) + md[anchor.start():]
open(MD, "w", encoding="utf-8").write(md_new)

# ---- report ------------------------------------------------------------------
count = ts_new.count("\n    date: \"")
print(f"changeLog.ts entries now: {count}")
print(f"CHANGE-LOG.md sections now: {md_new.count(chr(10) + '## 20')}")
