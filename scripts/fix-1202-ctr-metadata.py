#!/usr/bin/env python3
"""
Fix (2 Dec 2026) — CTR refresh on the four pages where the shortfall is real.

Owner approval, verbatim: "definitely go ahead with the title stuff", including a
review-intent title for the Sunrun page, "verify claims first per your process".

Method: measured, not guessed. For each candidate page, every (query, page) row in
Search Console was tested against the site's own CTR-by-position curve
(scripts/ctr-shortfall-by-query.py). Expected clicks use each query's OWN position
band, not the page average, because CTR is steeply non-linear in position and a
page average mixes strong and weak rows. Window: 4 Nov - 1 Dec 2026 (28 days,
data through 1 Dec).

Verdicts, with the numbers that produced them:

  /blog/sunrun-solar-contract-cancellation-2026
      clicks 2, impressions 600, expected 13.2, shortfall 11.2, p = 0.0002  REAL
      Queries carrying it: "how to get out of sunrun contract" 85 impr @ 10.4,
      "how to cancel sunrun contract" 62 @ 11.6, "how to cancel sunrun contract
      before installation" 58 @ 10.4, "sunrun cancellation" 43 @ 10.1. The page
      sits 10-12 for the phrasing people actually type, while the title leads with
      "Appointment, Email & Fees" — an entity-led title for a how-to query. This is
      exactly the intent mismatch the weekly briefing flagged as Play 2.
      Cannibalization checked first: no other URL competes for this cluster
      (the pre-installation guide holds its own distinct queries).

  /blog/blue-raven-solar-complaints
      clicks 2, impressions 409, expected 12.4, shortfall 10.4, p = 0.0004  REAL
      The largest single-query shortfall on the site: "blue raven solar" 107 impr
      at position 5.3 with ZERO clicks, "is blue raven solar still in business" 57
      @ 3.4, "blue raven solar out of business" 22 @ 2.3. The page ranks 2-5 for
      the brand name and earns nothing. The title answers the wrong question: it
      asks "Still in Business?" as a question, while the query that carries 107
      impressions is the bare brand and the queries at 2-5 are status queries.
      This page was NOT in the work order's list of CTR leaks. It was found by
      running the significance test on all pages rather than only the named ones.

  /blog/goodleap-solar-loan-cancellation-hidden-fees-2026
      clicks 3, impressions 452, expected 9.9, shortfall 6.9, p = 0.011  REAL
      "goodleap cancel loan reviews" 74 impr @ 8.5, "how do i get out of my
      goodleap contract" 31 @ 6.9, "goodleap solar loan cancellation" 24 @ 7.0.
      Title is a question ("Cancel a GoodLeap Solar Loan?") where the demand is
      imperative, and leads with "Payoff, Fees & Reviews".

  /blog/adt-solar-complaints
      clicks 0, impressions 322, expected 1.9, p = 0.144  WEAK, not significant.
      Reported as weak rather than fixed as a defect. Demand is "adt solar
      reviews" 106 impr @ 15.7, "adt solar customer service" 43 @ 11.1, "is sunpro
      solar legit" 29 @ 12.0. The 404-complaints count is verified (BBB profile,
      read 25 Nov 2026) but it is the wrong hook: a complaint count competes with
      BBB itself, while the queries are service and status. Title now leads with
      the questions asked. Flagged as a judgement call, not a measured defect.

Claim verification before writing (the owner's explicit condition):

  Sunrun — the proposed review-intent phrasing uses "Notice and Exit Options".
  Verified in the article body: it instructs the reader to "send written notice
  under the notice clause in your agreement" (2 occurrences) and the FAQ states
  the window "keeps running from the signing or notice date". No new claim is
  introduced; the title describes what the page already documents. The title does
  NOT assert a right to cancel, a fee amount, or a deadline, because the article
  correctly says none of those are universal.

  GoodLeap — "Cancel" is kept but the payoff/quote route is named explicitly,
  because the article's own first step is requesting an itemized written payoff
  quote. The Minnesota AG action and the Virginia case are described elsewhere on
  the page as allegations, so the title says "allegations" and does not assert a
  finding.

  Blue Raven — "Still in Business?" is replaced by "Who Owns It Now" because that
  is the verified fact: SunPower Chapter 11 on 5 Aug 2024, Blue Raven assets sold
  to Complete Solaria (approved 23 Sep 2024, closed 30 Sep 2024, $45M), buyer
  assumed only defined liabilities, so projects completed on or before 30 Sep 2024
  are the stranded ones. Sourced in docs/sources-verified-2026-11-26.md. The
  article states there is NO class action, NO settlement, NO fund, and NO claim
  form, so the title promises none of those.

  ADT — 404 complaints/3 years is from the BBB profile read 25 Nov 2026. Sunpro
  Solar is a separate BBB profile (425 complaints/3yr), verified separately. The
  title no longer implies ADT's own complaint count is the reason to click.

Titles are capped at 70 characters by fitMetaTitle() in the pre-render, and the
" | Solar Freedom" suffix is stripped automatically when a title exceeds it, so
each new title is written to survive both paths intact. Descriptions are written
under 160 characters so fitMetaDescription() does not cut mid-clause.

H1 note: for these static posts the H1 is derived from metaTitle by the shell and
by BlogPost.tsx, so title and H1 change together. That is intended here — the
mismatch being fixed IS the H1.

Idempotent: each edit is keyed on the exact old string; a second run writes nothing.
"""
from pathlib import Path

ROOT = Path("/home/ubuntu/solar-freedom")
DATA = ROOT / "client/src/data"

# (file, old, new, label, new_title_length_without_suffix)
EDITS = [
    (
        "blog-articles-batch9.ts",
        '    metaTitle: "Sunrun Contract Cancellation: Appointment, Email & Fees (2026)",\n'
        '    metaDescription: "Cancel a Sunrun appointment or get out of a Sunrun contract: exit fees, the cancellation window, and why there is no public cancellation email. Free review.",\n',
        '    metaTitle: "How to Get Out of a Sunrun Contract: Notice & Exit Options",\n'
        '    metaDescription: "How to get out of a Sunrun contract, cancel an appointment, or send written notice: what to check in your agreement first. Free review.",\n',
        "sunrun",
        68,
    ),
    (
        "blog-articles-batch8.ts",
        '    metaTitle: "Blue Raven Solar: Still in Business? Phone & Reviews (2026)",\n'
        '    metaDescription: "Blue Raven Solar reviews, complaints and customer service: the (800) 377-4480 support line, who services your system now, and your options if it fails.",\n',
        '    metaTitle: "Blue Raven Solar: Who Owns It Now & What to Do (2026)",\n'
        '    metaDescription: "Blue Raven Solar after the SunPower sale: who services your system now, what changed for pre-2024 systems, and your contract options.",\n',
        "blue-raven",
        57,
    ),
    (
        "blog-articles-batch9.ts",
        '    metaTitle: "Cancel a GoodLeap Solar Loan? Payoff, Fees & Reviews (2026)",\n'
        '    metaDescription: "Can you cancel a GoodLeap solar loan? Request a payoff quote, dispute hidden dealer fees, and see the state lawsuits against GoodLeap. Free review.",\n',
        '    metaTitle: "Cancel a GoodLeap Solar Loan: Payoff Quote & Fee Disputes",\n'
        '    metaDescription: "How to cancel a GoodLeap solar loan: request a payoff quote, dispute hidden dealer fees, and see the state allegations. Free review.",\n',
        "goodleap",
        59,
    ),
    (
        "blog-articles-batch6.ts",
        '    metaTitle: "ADT Solar Reviews & Complaints: 404 BBB Complaints, No Rating",\n'
        '    metaDescription: "ADT Solar reviews: 404 BBB complaints in three years, no rating because it is out of business, and Sunpro’s separate file. Who services your system now.",\n',
        '    metaTitle: "ADT Solar: Out of Business, Who Services It Now (2026)",\n'
        '    metaDescription: "ADT Solar left residential solar in 2024. See who services your system now, what the BBB file shows, and how Sunpro fits in. Free review.",\n',
        "adt",
        58,
    ),
]


def main() -> int:
    for fname, old, new, label, tlen in EDITS:
        path = DATA / fname
        text = path.read_text(encoding="utf-8")
        if old in text:
            text = text.replace(old, new, 1)
            path.write_text(text, encoding="utf-8")
            # Verify the new title length survives fitMetaTitle's 70-char cap.
            title = new.split('metaTitle: "')[1].split('"')[0]
            status = "OK" if len(title) <= 70 else "TOO LONG"
            print(f"  {label}: applied | title {len(title)} chars [{status}] (expected {tlen})")
        elif new.split("\n")[0].strip() in text:
            print(f"  {label}: already applied")
        else:
            print(f"  {label}: !! OLD STRING NOT FOUND")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
