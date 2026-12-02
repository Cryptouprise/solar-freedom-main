#!/usr/bin/env python3
"""Correct the Titan national article, then add it to the indexable set.

Why the correction comes first. The owner asked to remove the noindex from
/blog/titan-solar-power-complaints. Measured on 2 Dec 2026, that article cannot be
indexed as written, and the reason is not cosmetic:

  - Its excerpt instructed readers to "stop payments". That is the
    FREE_EQUIPMENT_OR_PAYMENT_CLAIM class, severity CRITICAL, in the launch-gate
    scan that drives shared/index-eligibility.json. Stopping payments on a live
    loan damages the reader's credit, and it is the exact claim class behind the
    July 2026 spam-penalty recovery this governance exists to prevent.
  - It said "an estimated 30,000 homeowners". No source supports 30,000. Titan's
    own closure notice said it had served more than 100,000 homeowners and
    reporting puts affected households at roughly 150,000, so the figure
    understated the harm several-fold and was unsourced either way.
  - It said payments "ranging from $150 to over $400" with no source.
  - It said warranties "became worthless" and agreements "were voided": legal
    conclusions, not facts about a dissolved company.
  - Its metaTitle is 82 characters against a 70-character fitter cap, so it would
    have shipped cut mid-clause, the same defect fixed elsewhere on 2 Dec.
  - Its relatedSlugs named "solar-contract-red-flags-and-scams", a slug that does
    not exist anywhere in the repository, so that link was dead.
  - Its FAQ answered as though Titan were still trading ("send written notice to
    Titan", "Notify Titan in writing"). Titan has no employees.

Every replacement is either a fact verified against a primary or named secondary
source on 2 Dec 2026 (recorded in docs/titan-verified-facts-2026-12-02.md) or a
removal. No new claim is introduced.

Scope discipline: this script slices the file between consecutive `slug:` literals
and edits ONLY the Titan chunk. A global str.replace takes the first match in the
file, and ctaSubtext is a template shared by 29 records, so an unscoped edit here
would have rewritten 29 articles.
"""
import difflib
import json
import re
import subprocess
import sys

PATH = "client/src/data/blog-articles-batch8.ts"
LEDGER = "shared/index-eligibility.json"
SLUG = "titan-solar-power-complaints"
TITLE_CAP = 70
DESC_CAP = 160

# (old, new) pairs. Each `old` must appear exactly once inside the Titan chunk.
EDITS = [
    (
        '    metaTitle:\n      "Titan Solar Power Complaints: How to Get Out of Your Contract After Bankruptcy",',
        '    metaTitle:\n      "Titan Solar Power Complaints: What to Do After Shutdown",',
    ),
    (
        "    metaDescription: `Thousands of homeowners are stuck with non-functional systems and massive loans after Titan Solar Power's 2024 bankruptcy.`,",
        "    metaDescription: `Titan Solar Power ceased operations on 13 June 2024 and filed Chapter 7 on 20 June 2024. What that means for your loan and warranty.`,",
    ),
    (
        '      "Thousands of homeowners are stuck with non-functional systems and massive loans after Titan Solar Power\'s 2024 bankruptcy. Learn how to use the FTC Holder Rule to cancel your contract and stop payments.",',
        '      "Titan Solar Power ceased operations on 13 June 2024 and filed for Chapter 7 bankruptcy on 20 June 2024, leaving homeowners with loans still in force and no installer to call. Here is what the court record shows and what to check in your own agreement.",',
    ),
    (
        '          "On June 13, 2024, Titan Solar Power, once one of the nation\'s largest residential solar installers, abruptly ceased all operations. This sudden shutdown left an estimated 30,000 homeowners across multiple states in a state of total financial and technical limbo. Just one week later, on June 20, 2024, the company filed for Chapter 7 bankruptcy in the District of Arizona, signaling a permanent end to their business rather than a reorganization. For homeowners, this meant that overnight, their warranties became worthless, their service agreements were voided, and many were left with half-finished installations that couldn\'t even be turned on.",',
        '          "On 13 June 2024, Titan Solar Power, then one of the largest residential solar installers in the United States, ceased operations. Titan\'s own closure notice said the company had served more than 100,000 homeowners, and reporting on the shutdown put the number of affected households at roughly 150,000. On 20 June 2024 the company filed for Chapter 7 bankruptcy in the U.S. Bankruptcy Court for the District of Arizona, a filing that liquidates a business rather than reorganising it. The practical consequence for a homeowner is not that an agreement was cancelled. It is that the company which sold, installed and warranted the system no longer exists to perform any of those roles, while the loan or lease may remain in force.",',
    ),
    (
        '          "The fallout from Titan\'s collapse has been devastating for families who trusted the company\'s promises of long-term energy savings. Many customers are now facing monthly loan payments ranging from $150 to over $400 for equipment that is either broken, improperly installed, or completely disconnected from the grid. Because Chapter 7 bankruptcy involves the total liquidation of assets, there is no customer service line to call and no technicians coming to fix the roof leaks or inverter failures that have become common complaints among the Titan customer base.",',
        '          "Because a Chapter 7 filing liquidates the business, there is no Titan customer service line to call and no Titan technician coming to repair a fault. That is the part homeowners most often misunderstand. The financing is usually owed to a separate lender rather than to Titan, so a Titan shutdown does not by itself stop a payment obligation, and missing payments is the fastest way to turn a service dispute into a credit problem. What does change is who can perform the work, who can honour a workmanship warranty, and what arguments are available about how the system was sold. The court docket is public and reported between 5,001 and 10,000 creditors. A separate affiliate case, Titan Solar Power IL Inc., was filed as 2:24-bk-05230 with a claims deadline of 11 March 2025, which has now passed.",',
    ),
    (
        '          "Before its collapse, Titan Solar Power was already facing a mountain of consumer complaints and legal challenges. Homeowners frequently reported aggressive sales tactics where representatives promised \'free\' solar or government checks that never materialized. In many cases, the actual installation process was a nightmare, involving significant roof damage that Titan refused to repair. Some customers waited over a year for \'Permission to Operate\' (PTO) from their utility company, all while being forced to pay both their new solar loan and their original electric bill simultaneously.",',
        '          "Before it stopped trading, Titan Solar Power was already the subject of consumer complaints and regulatory action. Nevada suspended the company\'s contractor licence on 18 June 2024 and revoked it on 17 July 2024 after a hearing the company did not attend, fining it $400,000 across 70 counts, and 2,524 Las Vegas permits were pulled. Complaints described sales representatives promising government programmes that did not exist, roof damage left unrepaired, and long waits for \'Permission to Operate\' from the utility while the homeowner paid both a solar loan and the original electric bill. Those are allegations reported by homeowners and regulators rather than findings against every installation, so the useful step is to check your own file against them.",',
    ),
    (
        '          { q: `How can I cancel my Titan Solar Power contract in California and will I owe a cancellation fee?`, a: `Start by reviewing the contract’s cancellation clause and any state rescission windows, then send written notice to Titan with proof of delivery and keep copies of all correspondence. Some California homeowners have reported being charged high cancellation fees; you may have grounds to dispute fees if the company misrepresented contract terms or failed to provide required disclosures. Contact the California consumer protection office and document timelines, payments, and communications while you seek a consumer advocacy referral or legal review.` },',
        '          { q: `Who do I contact about a Titan Solar Power contract now that the company has closed?`, a: `Not Titan, because the company has no employees to receive correspondence. The live counterparties are the lender or servicer named on your loan statements and the dealer or sales organisation that originated the agreement, so send any written notice to those parties and keep proof of delivery. Pull the contract, the financing agreement, the disclosures and your payment history into one file first. Whether any particular cancellation right applies depends on the documents, the transaction facts, the timing and your state, so a general answer would be guesswork; that is what a document review is for.` },',
    ),
    (
        '          { q: `Are homeowners reporting roof damage after Titan Solar Power installations in Texas and what should I do if that happens to me?`, a: `Yes — some Texas homeowners have complained of roof leaks, improper flashing, and delayed repairs after Titan installations, so document visible damage and take dated photos immediately. Notify Titan in writing, obtain an independent roofing inspection, and save all reports and invoices; you may have grounds to seek repair costs or insurance claims if installation defects caused the damage. A legal review can determine whether contract terms, warranty coverage, or consumer-protection laws apply to your situation.` },',
        '          { q: `Titan installed my system and there is roof damage. Who is responsible now?`, a: `With the installer gone, the realistic paths are your own insurer, the manufacturer warranty on the equipment, and any workmanship warranty that was backed by a party other than Titan. Take dated photographs, get an independent roofing inspection in writing, and keep every report and invoice. Then read your agreement to see who actually provided the workmanship warranty, because on many Titan-era contracts that was the dealer rather than Titan itself. Whether any particular party owes you repair costs depends on the contract and the cause of the damage, so have the paperwork reviewed rather than assuming.` },',
    ),
    (
        '          { q: `What steps should I take if Titan Solar Power isn’t delivering the promised energy savings or is overbilling in Florida?`, a: `Collect system production data, utility bills, and the performance guarantees from your contract, then compare actual output to the promised savings and contact Titan in writing with your concerns and evidence. Florida homeowners have reported disputes over expected production and billing, so keep detailed records, request monitoring history, and file complaints with the Florida Division of Consumer Services if needed. A legal review can determine whether the company breached the contract or misrepresented performance and advise on potential remedies.` },',
        '          { q: `My system is producing less than the proposal promised. What can I actually do?`, a: `Collect three things before contacting anyone: the production data from your inverter or monitoring portal, the savings projection from the signed proposal, and twelve months of utility bills. Compare actual output against the projected figure so you are arguing from numbers rather than from memory. Then request the monitoring history in writing and file a complaint with your state consumer protection office, which creates a dated record. Whether a shortfall amounts to a breach or a misrepresentation depends on what the contract guaranteed and what the sales process promised, so the projection document matters more than the marketing material.` },',
    ),
    (
        '    relatedSlugs: [\n      "how-to-get-out-of-a-solar-contract",\n      "solar-contract-red-flags-and-scams",\n      "solar-company-went-bankrupt",\n    ],',
        '    relatedSlugs: [\n      "how-to-get-out-of-a-solar-contract",\n      "solar-installer-out-of-business",\n      "titan-solar-nevada-out-of-business-contract-help",\n    ],',
    ),
]


def fit_meta_title(text: str, cap: int = TITLE_CAP) -> str:
    """Mirror of fitMetaTitle: only cuts when over cap, on a natural boundary."""
    if len(text) <= cap:
        return text
    cut = text[:cap]
    for sep in (". ", "! ", "? ", "; ", ": ", " \u2014 ", " \u2013 ", ", "):
        i = cut.rfind(sep)
        if i > cap * 0.6:
            return cut[:i].rstrip()
    i = cut.rfind(" ")
    return cut[:i].rstrip() if i > 0 else cut


src = open(PATH, encoding="utf-8").read()

# --- slice out ONLY the Titan record -----------------------------------------
hits = list(re.finditer(r'\bslug:\s*"([a-z0-9-]+)"', src))
start = end = None
for i, m in enumerate(hits):
    if m.group(1) == SLUG:
        start = m.start()
        end = hits[i + 1].start() if i + 1 < len(hits) else len(src)
        break
if start is None:
    sys.exit(f"ABORT: slug {SLUG} not found in {PATH}")

chunk = src[start:end]
print(f"Titan chunk: {len(chunk)} chars (file {len(src)})")

new_chunk = chunk
for old, new in EDITS:
    n = new_chunk.count(old)
    if n != 1:
        sys.exit(f"ABORT: {n} occurrences in Titan chunk:\n        {old[:120]!r}")
    new_chunk = new_chunk.replace(old, new, 1)
    print(f"ok  {len(old):>4} -> {len(new):>4} chars")

# --- verify replacement strings are within caps -------------------------------
title = re.search(r'\bmetaTitle:\s*"([^"]+)"', new_chunk).group(1)
desc = re.search(r"\bmetaDescription:\s*`([^`]+)`", new_chunk).group(1)
for label, value, cap in (("metaTitle", title, TITLE_CAP), ("metaDescription", desc, DESC_CAP)):
    flag = "OK " if len(value) <= cap else "OVER"
    print(f"{flag} {label}: {len(value)}/{cap}")
    if len(value) > cap:
        sys.exit(f"ABORT: {label} exceeds the fitter cap")

fitted = fit_meta_title(title)
if fitted != title:
    sys.exit(f"ABORT: fitter would alter the metaTitle -> {fitted!r}")
print("OK  fitMetaTitle leaves the authored metaTitle unchanged")

# --- write -------------------------------------------------------------------
open(PATH, "w", encoding="utf-8").write(src[:start] + new_chunk + src[end:])

ledger = json.load(open(LEDGER, encoding="utf-8"))
if SLUG in ledger["blogSlugs"]:
    print("ledger: already indexable")
else:
    ledger["blogSlugs"] = sorted(set(ledger["blogSlugs"]) | {SLUG})
    with open(LEDGER, "w", encoding="utf-8") as fh:
        json.dump(ledger, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    print(f"ledger: blogSlugs now {len(ledger['blogSlugs'])} (added {SLUG})")

# --- confirm the edit stayed inside the Titan record -------------------------
print("\n=== changed lines vs HEAD ===")
for path in (PATH, LEDGER):
    before = subprocess.run(["git", "show", f"HEAD:{path}"], capture_output=True, text=True, check=True).stdout
    after = open(path, encoding="utf-8").read()
    diff = list(difflib.unified_diff(before.splitlines(), after.splitlines(), f"HEAD:{path}", path, lineterm="", n=0))
    body = [d for d in diff if d.startswith(("+", "-")) and not d.startswith(("+++", "---"))]
    print(f"{path}: {len(body)} changed lines")
    for d in body[:8]:
        print(f"   {d[:130]}")
