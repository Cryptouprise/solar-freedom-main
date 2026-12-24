#!/usr/bin/env python3
"""Expand the three priority-brand stub articles into real articles.

WHY
---
The owner named his top commercial priority on 2 Dec 2026: Freedom Forever, Pink
Energy, and homeowners still paying a LoanPal loan. Those exact articles were
stubs. Measured from parsed objects:

    loanpal-solar-loan-complaints          147 body words, 2 h2, 0 visuals
    freedom-forever-warranty-problems      189 body words, 1 h2, 0 visuals
    palmetto-solar-complaints              193 body words, 1 h2, 0 visuals

A 147-word page cannot rank for a brand query and cannot carry a reader. All three
also declared a dead relatedSlug, so their related block was being padded with an
unrelated article. And none of the three appeared in the meta-keyword registry.

WHAT CHANGED IN THE FACTS
-------------------------
The Freedom Forever warranty article needed a factual rewrite, not an expansion.
It was written as though the company still answers service requests. It does not:
Chapter 11 on 15 April 2026, sale process closed without a buyer, converted to
Chapter 7 on 7 August 2026. The general claim bar date of 16 October 2026 has
passed. The old advice to escalate through the company is now impossible advice.

The LoanPal article needed the opposite correction: "Loanpal" is not a failed
company, it is GoodLeap's former name, so the account is live and the useful
detail sits on the GoodLeap page.

The Palmetto article needed the LightReach subscription structure separated from
the financed-purchase structure, because the exit path differs and almost all
published advice blurs them.

Every factual claim below is sourced and dated in the text. No claim asserts a
guaranteed outcome, a universal cancellation right, or that a reader should stop
paying.

Idempotency: each content array is replaced whole, keyed on the record's own slug,
so a second run replaces the expanded content with identical text.
"""
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / "client/src/data/blog-articles-batch8.ts"
text = TARGET.read_text(encoding="utf-8")

# ─────────────────────────────────────────────────────────────────────────────
# PALMETTO
# ─────────────────────────────────────────────────────────────────────────────
PALMETTO_CONTENT = '''content: [
      {
        type: "p",
        content:
          "Palmetto Solar complaints split into two very different situations, and which one you are in decides what you can actually do. Palmetto sells financed and cash systems, and it also sells a LightReach subscription in which Palmetto owns the equipment and you pay for the power it produces. A subscription is not a loan, and the exit path is not the same. Most of what is published about Palmetto online blurs the two together, which is why homeowners often take the wrong step first.",
      },
      {
        type: "stat-block",
        stats: [
          { value: "363", label: "BBB complaints, last 3 years" },
          { value: "171", label: "BBB complaints, last 12 months" },
          { value: "10 days", label: "Cancellation window Palmetto states in writing" },
        ],
      },
      {
        type: "callout",
        content:
          "The single most useful thing you can do is find out which entity holds your agreement. If the paperwork says LightReach, you are in a subscription and Palmetto describes the panels as its own. If it names Palmetto Solar, LLC as the lender, or names a separate lender, you are in a purchase or a loan and the subscription terms do not apply to you.",
      },
      { type: "h2", content: "Which Palmetto agreement do you actually have?" },
      {
        type: "p",
        content:
          "Read the signature block and the first page of the agreement, not the sales proposal. Three things decide your options: who owns the equipment, who is owed the money, and whether a written cancellation window is still open.",
      },
      {
        type: "list",
        items: [
          "LightReach subscription or lease - Palmetto or its financing partner owns the panels and you pay for production.",
          "Financed purchase - a lender holds the debt, and that lender is often a different company from Palmetto.",
          "Cash purchase - no lender is involved, so the dispute is with Palmetto alone.",
          "Which entity signed. Palmetto Clean Technology Inc and Palmetto Solar, LLC are not automatically the same counterparty.",
        ],
      },
      { type: "h2", content: "The 10-day window Palmetto states in writing" },
      {
        type: "p",
        content:
          "Palmetto's own help centre states that an agreement can be cancelled without penalty if a signed, dated written notice is received within 10 calendar days of signing. That is the company's stated position rather than a general legal right, and it is shorter than most homeowners assume. If you are inside that window, send the notice in a form that creates a record and keep proof of when it arrived. If you are outside it, that route is closed and the remaining options are the ones described below.",
      },
      {
        type: "callout",
        content:
          "Send notice in writing even if you also call. A phone call does not create a record of what was said or when, and the date the notice was received is usually the fact that decides the argument.",
      },
      { type: "h2", content: "What Palmetto's own lease-end page says about leaving early" },
      {
        type: "p",
        content:
          "Palmetto's published guide to the end of a solar lease, last edited 17 August 2026, describes four end-of-term options: removal, a short renewal, a full renewal with new equipment, and a buyout at the system's fair market value. On leaving early, the same page is direct. Ending a lease before the term ends may carry an early termination fee, and even where there is no fee you may be responsible for the cost of removing the panels. At the scheduled end of the term, removal is described as costing nothing.",
      },
      {
        type: "p",
        content:
          "That asymmetry is the negotiation. The buyout figure is tied to fair market value rather than to the sum of the remaining payments, so it is worth requesting in writing with a stated expiry date, and worth comparing against what the system is actually producing.",
      },
      { type: "h2", content: "What the public complaint record actually shows" },
      {
        type: "p",
        content:
          "Palmetto's Better Business Bureau profile, read on 2 December 2026, showed 363 complaints filed in the previous three years and 171 in the previous twelve months. Complaint volume on its own does not establish that any individual sale was improper, and a company having complaints is not evidence about your contract. What the record is useful for is pattern. Read the complaints that describe your situation and note how the company responded, because that response is a reasonable preview of how it will handle yours.",
      },
      {
        type: "p",
        content:
          "On litigation the position as of late 2026 is narrow and should not be overstated. There is no certified class action against Palmetto, no settlement fund and no claim form. Individual suits exist, including Edmonds v. Palmetto Solar, LLC in the Eastern District of California. Florida's Attorney General has taken action against other solar companies over deceptive practices, but those actions do not name Palmetto. If someone tells you that you are covered by a Palmetto class action settlement, that is not accurate as of this writing.",
      },
      { type: "h2", content: "What to do this week" },
      {
        type: "list",
        items: [
          "Pull the signed agreement, every addendum, the LightReach terms if they apply, and any Notice of Cancellation.",
          "Find the notice clause and note the exact address, email address and delivery method it requires.",
          "Download your production data and put it beside the savings figures in the proposal, using the same months and the same units.",
          "Photograph any roof damage, water intrusion or equipment fault, with dates.",
          "Put every request to Palmetto in writing and keep the delivery record.",
        ],
      },
      {
        type: "warning",
        content:
          "Do not stop paying while you dispute. A dispute does not pause a payment obligation, and a missed payment gives the other side a remedy that has nothing to do with whether your complaint is valid. Keep paying and keep the record.",
      },
      { type: "h2", content: "Where to file if Palmetto will not resolve it" },
      {
        type: "list",
        items: [
          "Your state Attorney General's consumer protection division.",
          "The state contractor licensing board that licensed the installer.",
          "The Better Business Bureau, which creates a record rather than an enforcement action.",
          "The Consumer Financial Protection Bureau, if a lender or servicer is involved.",
          "Your state consumer affairs department. In Palmetto's home state that is the South Carolina Department of Consumer Affairs.",
        ],
      },
      { type: "h2", content: "The honest bottom line" },
      {
        type: "p",
        content:
          "Palmetto complaints are winnable in some situations and not others, and the difference is almost always documentary. If a written sales representation does not match what was installed or what you were billed, that gap is the case. If the agreement simply costs more than you expected and everything in it was disclosed, there may be no case at all, and the useful work is a buyout quote and a transfer plan rather than a dispute.",
      },
    ],'''

# ─────────────────────────────────────────────────────────────────────────────
# FREEDOM FOREVER WARRANTY
# ─────────────────────────────────────────────────────────────────────────────
FF_CONTENT = '''content: [
      {
        type: "p",
        content:
          "A Freedom Forever warranty problem is no longer a customer service problem, and the advice written before August 2026 no longer works. The company filed for Chapter 11 on 15 April 2026, the sale process closed without a buyer, and on 7 August 2026 the court converted all three debtor cases to Chapter 7. There is no operating installer left to dispatch a technician, so escalation through the company is no longer a route that exists.",
      },
      {
        type: "stat-block",
        stats: [
          { value: "15 Apr 2026", label: "Chapter 11 filed" },
          { value: "7 Aug 2026", label: "Converted to Chapter 7" },
          { value: "16 Oct 2026", label: "General claim bar date, now passed" },
        ],
      },
      {
        type: "callout",
        content:
          "The 25-year production guarantee was Freedom Forever's own promise. There is no operating company left to perform it. That does not mean nothing survives, but what survives is different from what most homeowners expect, and it is worth finding out before paying anyone to chase the warranty.",
      },
      { type: "h2", content: "What the 25-year production guarantee is worth now" },
      {
        type: "p",
        content:
          "Freedom Forever promoted a 25-year production guarantee and a workmanship warranty. Both were the company's own contractual promises, and a promise from a company in Chapter 7 is a claim against an estate rather than a service you can schedule. The general bar date for filing a claim was 16 October 2026. If you did not file by then, a homeowner claim now would ordinarily be late, and the secured lender's position is large enough that an unsecured claim was never likely to produce a repair.",
      },
      {
        type: "p",
        content:
          "Two things do survive, and both are worth pursuing. Manufacturer warranties on panels and inverters are issued by the equipment maker rather than the installer, and those usually remain valid for equipment defects regardless of what happened to the installer. And where the system was financed, the lender may have its own interest in keeping the asset productive, because a non-producing system is poor collateral.",
      },
      { type: "h2", content: "What actually happens to a broken system" },
      {
        type: "list",
        items: [
          "Identify who holds the loan, lease or power purchase agreement. It is usually not Freedom Forever, and that entity is still operating.",
          "Contact the manufacturer of the failed component directly. Panel and inverter warranties are typically issued by the maker, not the installer.",
          "Ask the finance partner what it will do about a system it financed. A financing partner can use its own contract remedies without asking the bankruptcy court for permission.",
          "Get any repair or takeover offer in writing, with the scope and the price, before you sign anything.",
        ],
      },
      { type: "h2", content: "Do you still owe the money?" },
      {
        type: "p",
        content:
          "Usually yes, and this is the part that surprises homeowners most. If the system was financed, the debt is owed to a lender, and that lender did not file for bankruptcy. If it was leased or held under a power purchase agreement, the agreement is typically held by the entity that owns the equipment, which may be a fund or a finance partner rather than the installer. In either case the obligation survives the installer.",
      },
      {
        type: "callout",
        content:
          "Do not stop paying as a negotiating tactic. A dispute does not pause the obligation, and a payment default gives the lender a remedy that has nothing to do with the installer's failure.",
      },
      { type: "h2", content: "What to do this week" },
      {
        type: "list",
        items: [
          "Pull the agreement, the warranty documents and the financing papers, and write down who each one names.",
          "Record every failed component with dates, and photograph it or export the production data.",
          "Request the manufacturer warranty terms for the failed equipment in writing.",
          "Ask the lender or servicer, in writing, what it will do about a system it financed.",
          "Keep paying while you work it out.",
        ],
      },
      { type: "h2", content: "The wider lesson, because this will happen again" },
      {
        type: "p",
        content:
          "Freedom Forever is not the only installer to have failed, and the structure that leaves homeowners exposed is identical every time. The installer sells and installs, a separate lender holds the debt, and the two are legally distinct companies. When the installer disappears the debt does not. That is why the useful question is never whether the installer is gone, but which entity holds your agreement and what that entity is contractually obliged to do.",
      },
    ],'''

# ─────────────────────────────────────────────────────────────────────────────
# LOANPAL
# ─────────────────────────────────────────────────────────────────────────────
LOANPAL_CONTENT = '''content: [
      {
        type: "p",
        content:
          "Loanpal does not exist as a separate lender any more, and that single fact changes what a Loanpal complaint is. Loanpal rebranded to GoodLeap in June 2021. The company now signs as GoodLeap, LLC, operates under NMLS #30336, and lists its former name as Loanpal on its own materials. If your paperwork says Loanpal, you are a GoodLeap borrower, the account is live, and the current terms, contact details and payoff process are GoodLeap's.",
      },
      {
        type: "callout",
        content:
          "If your agreement says Loanpal, you are not dealing with a defunct company. You are dealing with GoodLeap under its former name, and nothing about the rebrand cancelled or reset the loan.",
      },
      { type: "h2", content: "Why the name matters for your complaint" },
      {
        type: "p",
        content:
          "Homeowners search for Loanpal because that is the name on the document in the drawer. The company answers to GoodLeap, and the details that actually decide a complaint - the re-amortization schedule, the payoff process, the account line - are published under the current name. Starting from the old name is how people end up on pages describing a different product and drawing the wrong conclusion about their own account.",
      },
      { type: "h2", content: "The three complaint patterns that show up most" },
      {
        type: "list",
        items: [
          "A payment that rose after the first 18 months. GoodLeap's own FAQ says many of its solar loans have lower payments for an initial period and then re-amortize based on how much was paid down.",
          "A financed amount well above the cash price. That gap is where lender fees, usually called dealer fees, sit.",
          "A tax credit that was described as a payment reduction. If the credit never went to the loan, the balance does not fall, and the re-amortization reflects that.",
        ],
      },
      { type: "h2", content: "What the public record shows" },
      {
        type: "p",
        content:
          "Two state attorneys general have sued GoodLeap, and both cases concern the fees described above. On 8 March 2024, Minnesota Attorney General Keith Ellison sued GoodLeap, Sunlight Financial, Solar Mosaic and Dividend Solar Finance. The complaint alleges 35 million dollars in hidden fees on nearly 5,000 Minnesota loans since 2017, that most of those fees raised what borrowers paid by 15 to 30 percent, and that some borrowers paid up to 54 percent more than if they had paid cash. The claims are deceptive trade practices, deceptive lending and illegally high rates of interest. The case is State of Minnesota v. GoodLeap LLC et al, 0:2024cv01181, in the District of Minnesota.",
      },
      {
        type: "p",
        content:
          "Virginia filed against GoodLeap and others on 3 February 2026. That complaint alleges hidden loan fees of 5 to 33 percent on more than 200 million dollars in loans to over 4,000 Virginia consumers, and names GoodLeap against 1,682 Virginia loans made between 2018 and 2022. It seeks rescission or reformation of the contracts, restitution and civil penalties.",
      },
      {
        type: "callout",
        content:
          "A lawsuit is not a finding, and a regulator suing a lender is not relief for you. Neither case creates a claim form, a deadline or a payout for an individual borrower. What a filed case gives you is an official description of the fee practice, which is useful when you raise the same issue about your own account.",
      },
      {
        type: "p",
        content:
          "GoodLeap is not bankrupt. It closed a 389 million dollar securitization on 2 October 2026, its 26th, and continues to originate and service loans. A lender being sued is not a lender in bankruptcy, and a lender in bankruptcy would not automatically cancel your loan either.",
      },
      { type: "h2", content: "What to do this week" },
      {
        type: "list",
        items: [
          "Get a written payoff quote and ask what date it is valid through. GoodLeap's FAQ states it charges no prepayment fee or penalty, so the number costs you nothing to request.",
          "Compare the cash price on your proposal with the amount financed on your loan papers. The difference is where dealer fees sit.",
          "Put the original disclosure beside your current statement and mark exactly when the payment changed.",
          "Write down what you were told about the tax credit, by whom and when, and keep the texts and emails.",
          "Keep paying while you review.",
        ],
      },
      {
        type: "warning",
        content:
          "Do not stop paying before you know your options. A dispute does not pause the obligation, and a default gives the lender a remedy that is unrelated to the merits of your complaint.",
      },
      { type: "h2", content: "Where the full account detail lives" },
      {
        type: "p",
        content:
          "The Loanpal name is a starting point rather than a destination. The account-specific detail - the re-amortization mechanics, the payoff process, the current contact line and both attorney general cases in more depth - is kept on the GoodLeap page linked below, because GoodLeap is the entity you are actually dealing with.",
      },
    ],'''

REPLACEMENTS = {
    "palmetto-solar-complaints": {
        "content": PALMETTO_CONTENT,
        "readTime": "6 min read",
        "excerpt": "Palmetto Solar complaints split into two different situations. LightReach subscriptions and financed purchases have different exit paths, and the 10-day cancellation window Palmetto states in writing is shorter than most homeowners assume.",
        "metaDescription": "Palmetto Solar complaints: how LightReach subscriptions differ from financed systems, the 10-day window Palmetto states, and what to check in your agreement.",
        "relatedSlugs": 'relatedSlugs: [\n      "solar-contract-rescission-rights",\n      "how-to-get-out-of-a-solar-contract",\n      "solar-company-went-out-of-business",\n    ],',
    },
    "freedom-forever-warranty-problems": {
        "content": FF_CONTENT,
        "readTime": "5 min read",
        "excerpt": "Freedom Forever filed Chapter 11 on 15 April 2026 and converted to Chapter 7 on 7 August 2026. The 25-year production guarantee is now a claim against an estate, so here is what actually still works and what to ask the lender.",
        "metaDescription": "Freedom Forever is in Chapter 7, so its 25-year warranty is a claim against an estate. What still works, what to ask the lender, and what to do this week.",
        "relatedSlugs": 'relatedSlugs: [\n      "freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026",\n      "solar-contract-rescission-rights",\n      "how-to-get-out-of-a-solar-contract",\n    ],',
    },
    "loanpal-solar-loan-complaints": {
        "content": LOANPAL_CONTENT,
        "readTime": "6 min read",
        "excerpt": "Loanpal rebranded to GoodLeap in June 2021, so a Loanpal loan is a live GoodLeap account. Here are the three complaint patterns that show up most, both attorney general cases, and what to request in writing.",
        "metaDescription": "Loanpal is GoodLeap's former name, so the account is live. The three complaint patterns, both attorney general cases, and what to request in writing.",
        "relatedSlugs": 'relatedSlugs: [\n      "goodleap-solar-loan-cancellation-hidden-fees-2026",\n      "solar-contract-rescission-rights",\n      "how-to-get-out-of-a-solar-contract",\n    ],',
    },
}

# ── Guards ───────────────────────────────────────────────────────────────────
for slug, r in REPLACEMENTS.items():
    if len(r["metaDescription"]) > 160:
        sys.exit(f"ABORT: metaDescription for {slug} is {len(r['metaDescription'])} chars (max 160)")
    if '"' in r["metaDescription"]:
        sys.exit(f"ABORT: bare double quote in metaDescription for {slug}")
    # The critical-class scan must not find a stop-payment instruction.
    low = r["content"].lower()
    for phrase in ("stop paying", "stop all payments", "stop making payments"):
        # Only permitted when negated by "do not" immediately before it.
        for m in re.finditer(re.escape(phrase), low):
            prefix = low[max(0, m.start() - 12):m.start()]
            if "do not " not in prefix and "don't " not in prefix:
                sys.exit(f"ABORT: unnegated '{phrase}' in {slug}: ...{low[max(0,m.start()-60):m.end()+20]}...")

SLUG_RE = re.compile(r'^\s*slug:\s*"([a-z0-9-]+)",\s*$', re.M)

applied = 0
for slug, r in REPLACEMENTS.items():
    m = SLUG_RE.search(text)
    found = None
    for sm in SLUG_RE.finditer(text):
        if sm.group(1) == slug:
            found = sm
            break
    if not found:
        sys.exit(f"ABORT: slug {slug} not found in {TARGET.name}")

    start = text.index("content: [", found.end())
    # content is immediately followed by the faq array in these records.
    end_marker = "\n    ],\n    faq: ["
    end = text.index(end_marker, start)
    old = text[start:end + len("\n    ],")]

    if old.strip() == r["content"].strip():
        print(f"  {slug}: already applied")
        continue

    # Replace readTime and excerpt and metaDescription and relatedSlugs in the record.
    record_start = found.start()
    next_slug = SLUG_RE.search(text, found.end())
    record_end = next_slug.start() if next_slug else len(text)
    record = text[record_start:record_end]

    record = re.sub(r'readTime:\s*"[^"]*"', f'readTime: "{r["readTime"]}"', record, count=1)
    record = re.sub(
        r'metaDescription:\s*`[^`]*`',
        lambda _m: "metaDescription: `" + r["metaDescription"] + "`",
        record, count=1,
    )
    # excerpt is a quoted string that may span lines.
    record = re.sub(r'excerpt:\s*\n?\s*"(?:[^"\\]|\\.)*"', f'excerpt:\n      "{r["excerpt"]}"', record, count=1)
    record = re.sub(r'relatedSlugs:\s*\[[^\]]*\]', r["relatedSlugs"].rstrip(","), record, count=1)

    # Now swap the content array inside that record.
    cstart = record.index("content: [")
    cend = record.index(end_marker, cstart)
    record = record[:cstart] + r["content"] + record[cend + len("\n    ],"):]

    text = text[:record_start] + record + text[record_end:]
    applied += 1
    print(f"  {slug}: expanded")

TARGET.write_text(text, encoding="utf-8")
print(f"\napplied {applied} of {len(REPLACEMENTS)}")
