# Group 2 home-solicitation cooling-off periods (HI, ID, IL, IN, IA, KS, KY, LA, ME, MD)

Researched 2026-12-15. Quotes are verbatim from the text read. Section-level notes say whether a "business day" definition was actually seen. Where I did not see one, I did not assume one.

Fetch notes (read before relying on these):
- Hawaii, Idaho, Iowa, Kansas and Louisiana came through WebFetch. Kentucky, Maryland, Maine (32 M.R.S. 4661 and 4664) and Illinois were also read as primary text, but by `curl` after WebFetch failed.
- Maryland came as PDFs that WebFetch could not decode. I read them from mgaleg.maryland.gov with `curl` and `pdftotext`.
- Kentucky came from apps.legislature.ky.gov, also via `curl`.
- ilga.gov failed TLS certificate verification in WebFetch. I read the ILGA FTP copies of the statutes with `curl -k` (certificate checking off), so those Illinois texts were not TLS-verified.
- Indiana was read only through FindLaw (a secondary copy). Justia and the official Indiana site were not reachable in the attempts I made.
- A WebFetch summarizer sometimes paraphrased page text. Every quote below that matters appears in text I read directly, or in a WebFetch result that stated it as a quote.

## Hawaii
- **Status:** VERIFIED (official HRS text)
- **Cite:** HRS Chapter 481C (Door-to-Door Sales), section 481C-2 (cancellation), section 481C-1 (definitions)
- **URLs read:** https://data.capitol.hawaii.gov/hrscurrent/Vol11_Ch0476-0490/HRS0481C/HRS_0481C-0002.htm and https://data.capitol.hawaii.gov/hrscurrent/Vol11_Ch0476-0490/HRS0481C/HRS_0481C-0001.htm
- **Period:** 3 business days. The cancel-by deadline is midnight of the third business day after the date of the transaction.
- **Counting:** 481C-1 defines "business day" as "any calendar day, except Saturday, Sunday, or any state or federal holiday." Saturday does NOT count. The clock runs from the transaction date.
- **Longer or special periods:**
  - None found for seniors, disaster areas or solar.
  - The seller must refund within 10 business days of receiving the notice.
  - The seller must pick up goods within 20 days of the notice.
  - The seller may not transfer the buyer's debt before midnight of the fifth business day after signing (clause 8).
- **Threshold:** The "sale" definition in 481C-1 reads "any sale with a purchase price of $5 or more, or $25 if the merchandise is capable of being delivered at one time." A solar install is well above either figure.
- **Scope gap:** I read only one prong of the "door-to-door sale" definition ("A sale of goods or services solicited in person or by mail or telephone"). I did not read the full definition or the exclusions. A search summary said it excludes sales to a business establishment. That is not confirmed from the statute text I read.
- **Quote:** "MIDNIGHT OF THE THIRD BUSINESS DAY AFTER THE DATE OF THIS TRANSACTION"

## Idaho
- **Status:** VERIFIED for the period. The scope is a major caveat: the statute appears to cover CREDIT sales only.
- **Cite:** Idaho Code 28-43-402 (right to cancel) and 28-43-401 (definitions). This is Part 4 of the Idaho Credit Code (Title 28, Ch. 43).
- **URLs read:** https://legislature.idaho.gov/statutesrules/idstat/Title28/T28CH43/SECT28-43-402/ and https://legislature.idaho.gov/statutesrules/idstat/Title28/T28CH43/SECT28-43-401/
- **Period:** 3 business days. The buyer may cancel until midnight of the third business day after the day the buyer signs a compliant agreement.
- **Counting:** It runs from the day of signing. "Business day" is not defined in the sections I read.
- **Scope:** 28-43-401 defines a home solicitation sale as "a regulated consumer credit sale of goods or services," where the seller personally solicits the sale and the buyer's agreement is made at the buyer's home. A pure cash sale, or a lease or PPA, may fall outside it. I did not verify what "regulated" means in the Idaho Credit Code.
- **Exclusions seen:** preexisting open-end credit accounts, prior negotiations at a fixed business location, sales entirely by mail or telephone, and sales covered by the federal Consumer Credit Protection Act.
- **Longer or special periods:** None seen.
- **Threshold:** None stated in 28-43-401.
- **No general cash statute:** I did not find an Idaho general cash-sale door-to-door statute, but I found no authoritative source stating that none exists. That absence is NOT VERIFIED. The federal FTC rule (16 CFR 429) would be the default for cash sales.
- **Telephone rule (not applicable here):** Idaho Code Title 48, Ch. 10 (Telephone Solicitation Act) has its own 3-business-day provision, but it covers telephone sales. I did not read it.
- **Quote:** "the buyer may cancel a home solicitation sale until midnight of the third business day"

## Illinois
- **Status:** VERIFIED. The text was read from ilga.gov FTP copies using `curl -k`, so TLS was not verified.
- **Cite (general):** 815 ILCS 505/2B (Consumer Fraud and Deceptive Business Practices Act, Section 2B)
- **URL read:** https://ilga.gov/ftp/ILCS/Ch%200815/Act%200505/081505050K2B.html
- **Cite (home repair and remodeling):** 815 ILCS 513/20 and 513/22 (Home Repair and Remodeling Act)
- **URLs read:** https://ilga.gov/ftp/ILCS/Ch%200815/Act%200513/081505130K20.html and the public-act text https://ilga.gov/ftp/Public%20Acts/101/101-0264.htm (P.A. 101-0264, which adds Section 22)
- **Period (2B):** 3 full business days following the day the contract was signed or the sale was made. The consumer must notify the seller and return the merchandise in its original condition.
- **Counting:** The 2B text says "The 3 day period provided for in this Section does not commence until the consumer is furnished a 'Notice of Cancellation'" and the seller's address. So the clock is tolled until proper notice is given. A "business day" definition was not seen in the text I read.
- **Threshold:** $25 or more, under a single contract or multiple contracts.
- **Scope:** The seller must be "physically present at the consumer's residence." Exclusions in 2B include sales by mail or telephone without other contact, and emergency sales with a handwritten waiver. I read only part of the exclusion list.
- **Longer period for seniors:** 815 ILCS 513/22 reads: "A person age 65 or older who purchases home repair or remodeling services from an uninvited solicitor may cancel any contract with a person engaged in home repair or remodeling by notifying that person within 15 full business days following the day on which the contract was signed if the agreement for the home repair or remodeling was made at the home of the purchaser."
- **Open question for solar:** I did not confirm that a residential solar installation counts as "home repair or remodeling" under 513, so whether the 15-day senior period reaches solar is NOT VERIFIED.
- **Solar-specific provision:** I did not find or search deeply for an Illinois solar-specific cancellation statute. NOT CHECKED beyond one search that surfaced none.
- **Quote:** "may avoid the contract or transaction by notifying the seller within 3 full business days following that day on which the contract was signed"

## Indiana
- **Status:** VERIFIED for the period, from a secondary copy (FindLaw). The "home consumer transaction" definition and the "business day" definition were NOT read.
- **Cite:** Ind. Code 24-5-10 (Home Solicitation Sales), specifically 24-5-10-8 (cancellation right and $25 threshold) and 24-5-10-9 (notice)
- **URLs read:** https://codes.findlaw.com/in/title-24-trade-regulation/in-code-sect-24-5-10-9/ and https://codes.findlaw.com/in/title-24-trade-regulation/in-code-sect-24-5-10-8/
- **Period:** 3 business days. The notice may be given "before midnight of the third business day after the consumer and the supplier finally agree."
- **Counting:** The clock starts when the consumer and supplier "finally agree," not strictly on signing. Per the FindLaw text of 24-5-10-9 as read, the cancellation notice must also state the deadline date. An earlier fetch phrased the trigger as "the later of" the section 9 notice date or the final-agreement date. Treat the "later of" wording as unconfirmed.
- **Threshold:** The cash sales price must be "at least twenty-five dollars ($25)."
- **Longer or special periods:** None seen, and 24-5-10-8 and 24-5-10-9 were the only operative sections read. 24-5-10-12 (refund within 10 business days) and 24-5-10-16 (cancellation is in addition to other remedies) were seen only in search summaries.
- **Not read:** The definition of "home consumer transaction." That is the scope trigger, so scope is NOT VERIFIED. FindLaw pages for 24-5-10-2, -3 and -5 did not contain it.
- **Quote:** "before midnight of the third business day after the consumer and the supplier finally agree"

## Iowa
- **Status:** VERIFIED (official Iowa Code text)
- **Cite:** Iowa Code 555A.1 (definitions), 555A.2 (contract notice), 555A.3 (cancellation notice)
- **URLs read:** https://www.legis.iowa.gov/docs/ico/chapter/555A.html and https://www.legis.iowa.gov/docs/code/2025/555A.3.html
- **Period:** 3 business days. The notice form states: "You may cancel this transaction, without any penalty or obligation, within three business days from the above date."
- **Counting:** 555A.1(1) defines "Business day" as "any calendar day except Saturday, Sunday, or public holiday." Saturday does NOT count. The clock runs from the date of the transaction.
- **Threshold:** 555A.1(3)(a): "a sale, lease, or rental of consumer goods or services with a purchase price of twenty-five dollars or more."
- **Longer or special periods:** None seen in the sections read. I did not read the full chapter line by line.
- **Solar-specific provision:** Not checked.
- **Quote:** "You, the buyer, may cancel this transaction at any time prior to midnight of the third business day"

## Kansas
- **Status:** VERIFIED (official Kansas Revisor text, read in full)
- **Cite:** K.S.A. 50-640 (Kansas Consumer Protection Act, door-to-door sales)
- **URL read:** https://ksrevisor.gov/statutes/chapters/ch50/050_006_0040.html
- **Period:** 3 business days. The consumer may cancel "until midnight of the third business day after the day on which the consumer signs an agreement or offer to purchase which includes the disclosures required by this section."
- **Counting:** 50-640(c)(4): "Business day" means any calendar day except Sunday, or any legal holiday as defined by K.S.A. 60-206. Saturday DOES count. The clock runs from the day after signing a contract that includes the required disclosures.
- **Threshold:** 50-640(c)(1): a purchase price of "$25 or more," under single or multiple transactions.
- **Exclusions seen:** prior negotiations at a fixed retail location; rescission under the federal consumer credit protection act; a consumer-initiated emergency with a handwritten waiver; mail or telephone only; a consumer-initiated visit for repair or maintenance (add-on sales are not excluded); real property, insurance and securities; and the Kansas State Fair.
- **Longer or special periods:** None in the statute.
- **Seller duties:** The supplier may not take the consumer's note to a finance company before the fifth business day, must tell the consumer orally of the right to cancel, and must refund within 10 business days.
- **Quote:** "a consumer has the right to cancel a door-to-door sale made within this state until midnight of the third business day"

## Kentucky
- **Status:** VERIFIED (official Kentucky LRC text, read in full for 367.410, .420, .430 and .450)
- **Cite:** KRS 367.410 (definition), 367.420 (right to cancel), 367.430 (notice), 367.450(4)(b) (exemptions)
- **URLs read:** https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=34958 (367.410), https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=34959 (367.420), https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=34960 (367.430) and https://apps.legislature.ky.gov/LAW/STATUTES/statute.aspx?id=54830 (367.450)
- **Period:** 3 business days. The buyer may cancel "until midnight of the third business day after the day on which the buyer signs an agreement or offer to purchase which complies with this part."
- **Counting:** It runs from signing. If the seller has not given the 367.430 notice, the buyer may cancel "in any manner and by any means" (367.430(3)). A "business day" definition was not in the sections read, so whether Saturday counts is NOT VERIFIED.
- **Longer or special periods:** 367.420(6) gives 10 business days only for home-solicitation LOANS secured by a security interest in the buyer's principal dwelling. A solar loan secured by the dwelling could in theory fall under it. I did not analyze that.
- **Threshold:** 367.450(4)(b) (effective July 15, 2024) says KRS 367.410 to 367.450 do not apply to "Any sale under twenty-five dollars ($25)," or to insurance sales and certain service contracts.
- **Scope:** 367.410 covers "a sale of goods or services, including consumer loans" solicited in person at the buyer's residence. It excludes sales after prior negotiations, buyer-initiated telephone sales, and sales at a fixed business location.
- **Emergency exception:** 367.420(5) bars cancellation after a requested emergency service once the seller has substantially begun performance and, for goods, the goods cannot be returned in substantially as good condition.
- **Solar-specific provision:** Not checked.
- **Quote:** "the buyer has the right to cancel a home solicitation sale until midnight of the third business day"

## Louisiana
- **Status:** VERIFIED (official Louisiana legislature text), with scope and counting gaps noted
- **Cite:** La. R.S. 9:2711.1 (scope and threshold) and La. R.S. 9:3538 (consumer's right to cancel), 9:3539 (form of agreement and notice)
- **URLs read:** https://legis.la.gov/Legis/Law.aspx?d=107152 (9:2711.1), https://legis.la.gov/Legis/Law.aspx?d=107627 (9:3538) and https://legis.la.gov/Legis/Law.aspx?d=107628 (9:3539)
- **Period:** 3 business days. The consumer may cancel "until midnight of the third business day after the day on which the consumer signs an agreement or offer to purchase."
- **Counting:** It runs from signing. A "business day" definition was not in the sections I read, so whether Saturday counts is NOT VERIFIED. Until the seller complies with 9:3539, the consumer may cancel by notifying the seller in any manner.
- **Threshold:** 9:2711.1(A)(1): a noncredit home solicitation sale involves "a consumer sale involving a cash price of twenty-five dollars or more for goods or services or both."
- **Scope:** 9:2711.1 covers noncredit sales. Credit sales fall under the 9:3538 series through the 9:3516(20) definition, which I did not read. Exclusions in 9:2711.1 include consumer-initiated sales, prior negotiated sales at a fixed business location, catalogue sales, motor vehicles, immovable property, and farm equipment and services. Whether a solar installation counts as an "immovable property" sale is NOT VERIFIED. Check this before listing Louisiana as covered.
- **Longer or special periods:** None seen.
- **Solar-specific provision:** Not checked.
- **Quote:** "until midnight of the third business day after the day on which the consumer signs an agreement or offer to purchase"

## Maine
- **Status:** VERIFIED (official Maine Revisor text). Maine has two separate statutes with the same 3-day period.
- **Cite (1), cash and credit, consumer-did-not-solicit:** 32 M.R.S. 4661 to 4664 (Consumer Solicitation Sales), in particular 4661(2) (solar), 4662(1) (scope) and 4664 (notice and period)
- **URLs read:** https://www.legislature.maine.gov/legis/statutes/32/title32sec4661.html, https://www.legislature.maine.gov/legis/statutes/32/title32sec4664.html and https://legislature.maine.gov/statutes/32/title32sec4662.html
- **Cite (2), consumer credit sales:** 9-A M.R.S. 3-501 (definition), 3-502 (right to cancel), Maine Consumer Credit Code
- **URLs read:** https://legislature.maine.gov/statutes/9-A/title9-Asec3-502.html and https://legislature.maine.gov/statutes/9-A/title9-Asec3-501.html
- **Period (Title 32):** 4664: "within 3 full business days following the day on which the contract or sale was made." Notice is by ordinary mail and is effective on deposit in the mail.
- **Period (Title 9-A):** 3-502(1): "until midnight of the third business day" after the buyer signs a compliant agreement. This applies only to consumer CREDIT sales; 3-501 defines "home solicitation sale" as "a consumer credit sale of goods, other than farm equipment, or services."
- **Counting:** Title 32 counts from the day after the sale. "Business day" is not defined in the sections I read, so whether Saturday counts is NOT VERIFIED.
- **Scope (Title 32):** 4662(1) applies where merchandise is sold "as a result of or in connection with a seller's direct contact" by "a personal visit or a telephone call upon the consumer, other than at the seller's place of business, without the consumer soliciting the initial contact." The consumer must not have initiated contact. 4661(2-A) says a "permanent place of business" can include a home residence.
- **Threshold:** None stated in 4662 or 4661.
- **Solar-specific:** YES. 32 M.R.S. 4661(2) now reads that "Merchandise" "also includes a contract for a shared financial interest in a distributed generation resource" under 35-A 3209-A or 3209-B "and solar energy equipment as defined in Title 35-A, section 3218, subsection 1." The section history shows PL 2025, c. 575, 2 (AMD). So solar equipment and community-solar contracts are expressly covered.
- **Longer or special periods:**
  - First-time buyers of a home food service plan get until midnight of the 10th day (not relevant to solar).
  - 35-A 3218 requires solar sale and lease disclosures to cover contract termination. The text I read does not itself create a cancellation right.
  - The Maine AG guide cites separate transient-seller home-repair rules (32 M.R.S. 14501 to 14513, 3 business days, per a search summary). I did not read those.
- **Quote:** "within 3 full business days following the day on which the contract or sale was made"

## Maryland
- **Status:** VERIFIED (official mgaleg.maryland.gov 2026 Regular Session statute PDFs, read as text)
- **Cite:** Md. Code, Com. Law 14-301 (definitions), 14-301.1 (exclusions), 14-302 (required notice, 3 business days), 14-302.1 (home improvement contracts)
- **URLs read:** https://mgaleg.maryland.gov/2026RS/Statute_Web/gcl/14-301.pdf, https://mgaleg.maryland.gov/2026RS/Statute_Web/gcl/14-301.1.pdf, https://mgaleg.maryland.gov/2026RS/Statute_Web/gcl/14-302.pdf and https://mgaleg.maryland.gov/2026RS/Statute_Web/gcl/14-302.1.pdf
- **Period, general door-to-door sale:** 3 business days. The notice reads "within three business days from the above date."
- **Period, home improvement contract (14-302.1):** 5 business days, or 7 business days if the buyer is at least 65 years old. The cancel-by date on the form may not be earlier than the fifth business day (seventh if 65+).
- **Counting:** 14-301(b): "Business day" means any calendar day except Sunday or the listed holidays (New Year's Day, Washington's Birthday, Memorial Day, Independence Day, Labor Day, Columbus Day, Veterans' Day, Thanksgiving Day, Christmas Day). Saturday DOES count. The period runs from "the date of the transaction."
- **Threshold:** 14-301(d): a purchase price of "$25 or more" (single or multiple contracts), where the seller personally solicits the sale, "including a solicitation in response to or following an invitation by the buyer," and the buyer's agreement is made away from the seller's place of business. Buyer-initiated contact does not remove the transaction from the Act.
- **Exclusions (14-301.1):** prior negotiations at a fixed retail location; transactions rescindable under the federal Consumer Credit Protection Act; and a buyer-initiated emergency with a handwritten waiver (which waives 3, 5 or 7 business days depending on the contract type). I read part of 14-301.1, not all of it.
- **Solar:** Whether a residential solar installation is a "home improvement contract" depends on Business Regulation 8-101, which I did NOT read. The 5/7 business day periods for solar are therefore NOT VERIFIED. The general 3-business-day period applies at minimum. A Maryland Home Improvement Commission page (https://labor.maryland.gov/license/mhic/mhicdoortodoor.shtml) was seen only in search results, not read.
- **Solar-specific provision:** Not checked.
- **Quote:** "You may cancel this transaction, without any penalty or obligation, within three business days from the above date."

## Summary table

| State | Period (general) | Longer period | Threshold | Saturday counts? | Status |
|---|---|---|---|---|---|
| Hawaii | 3 business days | none seen | $5 / $25 (see section) | No | VERIFIED |
| Idaho | 3 business days (credit sales only) | none seen | none stated | not defined in text read | VERIFIED, scope caveat |
| Illinois | 3 full business days | 15 full business days, age 65+, home repair/remodeling, uninvited solicitor | $25 | not defined in text read | VERIFIED (via `curl -k`) |
| Indiana | 3 business days | none seen | $25 | not defined in text read | VERIFIED via FindLaw, scope not read |
| Iowa | 3 business days | none seen | $25 | No | VERIFIED |
| Kansas | 3 business days | none | $25 | Yes | VERIFIED |
| Kentucky | 3 business days | 10 business days for loans secured by dwelling | $25 | not defined in text read | VERIFIED |
| Louisiana | 3 business days | none seen | $25 (noncredit) | not defined in text read | VERIFIED, solar scope caveat |
| Maine | 3 full business days | 10 days for food plans only | none stated | not defined in text read | VERIFIED, solar expressly covered |
| Maryland | 3 business days | 5 / 7 business days for home improvement contracts | $25 | Yes | VERIFIED, solar/home-improvement status not read |
