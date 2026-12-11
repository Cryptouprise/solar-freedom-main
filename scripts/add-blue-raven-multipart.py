#!/usr/bin/env python3
"""Add multi-part answer blocks to the Blue Raven article (11 Dec 2026 experiment).

Idempotent. Each replacement is anchored on the exact existing string, and the
script refuses to run if an anchor is missing rather than writing a partial edit.

The brief for this experiment: multi-part answer blocks on
/blog/blue-raven-solar-complaints, baseline 4-10 Dec 2026 = 0 clicks / 235
impressions / 0.00% CTR / pos 10.8. KPI at the 26 Dec check: at least 2 clicks or
CTR >= 1.0%, and position <= 10.5. No other edits to this page in the window.

Why multi-part blocks and not a rewrite: the page ALREADY ranks #1 for
`blue raven solar out of business` and #3.7 for `is blue raven solar still in
business` and still gets zero clicks from them. That is a snippet and answer-shape
problem, not a ranking problem, so the instrument is a labelled part the retrieval
system can lift rather than more prose.
"""
import sys

PATH = "client/src/data/blog-articles-batch8.ts"

# 1. The still-in-business section: split into labelled parts.
OLD_1 = '''      { type: "h2", content: "Is Blue Raven Solar still in business?" },
      { type: "p", content: "The current [SunPower acquisition FAQ](https://us.sunpower.com/acquisition-announcement) says Complete Solar purchased selected Blue Raven assets and the right to continue operating a solar sales and installation business under the Blue Raven name. This is different from saying that the buyer assumed every historic project, warranty, debt, or customer obligation." },'''

NEW_1 = '''      // 11 Dec 2026 - multi-part answer blocks experiment. Baseline 4-10 Dec
      // 2026: 0 clicks / 235 impressions / 0.00% CTR / pos 10.8. The page already
      // ranks #1 for "blue raven solar out of business" and 3.7 for "is blue
      // raven solar still in business" and still gets zero clicks from them, so
      // the problem is the shape of the answer rather than the position. Each
      // question below is answered in labelled parts. KPI at the 26 Dec check:
      // >= 2 clicks or CTR >= 1.0%, position <= 10.5. No other edits to this page
      // during the window.
      { type: "h2", content: "Is Blue Raven Solar still in business, who owns it now, and does that change your contract?" },
      { type: "p", content: "Three parts, and the third is the one that decides what you can actually do." },
      { type: "list", items: [
        "Still in business: yes, the Blue Raven name is still operating. The current [SunPower acquisition FAQ](https://us.sunpower.com/acquisition-announcement) says Complete Solar purchased selected Blue Raven assets and the right to continue operating a solar sales and installation business under the Blue Raven name.",
        "Who owns it now: Complete Solar, and only for the assets it purchased. This is different from saying the buyer assumed every historic project, warranty, debt, or customer obligation.",
        "Whether your contract changed: no. A change of owner is not a court order cancelling your agreement. What decides your path is the completion date and the legal names on your own documents, which is why the next section works through the records."
      ] },'''

# 2. The start-here section: split into labelled parts.
OLD_2 = '''      { type: "h2", content: "Where should a Blue Raven customer start?" },
      { type: "p", content: "The current SunPower FAQ lists **800-377-4480** for Blue Raven Solar. It directs customers with pre-acquisition cash or loan purchases to their lender, and customers with leases or PPAs to their financier or SunStrong Management. Verify the current routing on the official page and keep the case number and written response." },'''

NEW_2 = '''      { type: "h2", content: "Where should a Blue Raven customer start, who services a pre-2024 system, and what does the September 2024 date change?" },
      { type: "p", content: "Three parts, and the second and third are where most people go to the wrong company." },
      { type: "list", items: [
        "Where to start: the current SunPower FAQ lists **800-377-4480** for Blue Raven Solar. Verify the current routing on the official page before you rely on it, and keep the case number and the written response.",
        "Who services a pre-2024 system: the FAQ directs customers with pre-acquisition cash or loan purchases to their lender, and customers with leases or PPAs to their financier or SunStrong Management. Your system may therefore be serviced by a company whose name never appeared on the sales paperwork.",
        "What 30 September 2024 changes: the FAQ says the asset purchaser did not assume ownership, benefits, or liabilities for Blue Raven or other SunPower projects completed on or before that date. So the completion date splits the customer base into two groups with different responsible parties, and it is the first fact to establish from your own records."
      ] },'''

# 3. The SunPower bankruptcy section: split into labelled parts.
OLD_3 = '''      { type: "h2", content: "Does the SunPower bankruptcy cancel a Blue Raven contract or loan?" },
      { type: "p", content: "Not automatically. An asset sale, company bankruptcy, installation agreement, equipment warranty, and financing obligation are separate issues. Review the contract parties and any bankruptcy or acquisition notice, and obtain qualified advice before treating one event as termination of another party's agreement." },'''

NEW_3 = '''      { type: "h2", content: "Does the SunPower bankruptcy cancel a Blue Raven contract or loan, and who holds the obligation now?" },
      { type: "p", content: "Not automatically. Three parts to that answer, because the events people treat as one are actually four separate things." },
      { type: "list", items: [
        "What a bankruptcy does: it moves the company's assets and claims through a court process. It is not a court order cancelling customer agreements, and it does not by itself release a debt.",
        "What the asset sale did: Complete Solar bought selected assets and the right to the name. It did not, per the FAQ, assume liabilities for projects completed on or before 30 September 2024.",
        "Who holds your obligation now: read the parties named in each document separately. The installation agreement, the equipment warranty, and the financing obligation may now sit with three different companies, and the one collecting your payment may be none of them.",
        "What to do about it: review the contract parties and any bankruptcy or acquisition notice, and obtain qualified advice before treating one event as termination of another party's agreement."
      ] },'''

REPLACEMENTS = [(OLD_1, NEW_1), (OLD_2, NEW_2), (OLD_3, NEW_3)]


def main():
    src = open(PATH, encoding="utf-8").read()

    if "multi-part answer blocks experiment" in src:
        print("already applied")
        return

    for i, (old, new) in enumerate(REPLACEMENTS, 1):
        if old not in src:
            sys.exit(f"anchor {i} not found - refusing to write a partial edit")
        if src.count(old) != 1:
            sys.exit(f"anchor {i} appears {src.count(old)} times - refusing")
        src = src.replace(old, new, 1)
        print(f"applied block {i}")

    open(PATH, "w", encoding="utf-8").write(src)
    print("wrote", PATH)


if __name__ == "__main__":
    main()
