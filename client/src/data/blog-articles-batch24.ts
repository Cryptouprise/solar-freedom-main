// Batch 24 — Question articles, theme B: solar financing, liens, home sale and lenders.
//
// Why this batch exists: the library already covers selling a house with a solar
// loan, lease or PPA, and company-specific bankruptcies. It did not answer the
// narrower questions homeowners type once a lender, a title company or a court is
// involved: can the loan be discharged, will a lender refinance around a UCC
// filing, what a fixture filing actually is, whether leased or financed panels
// count in an appraisal, and what a PACE assessment does to a sale.
//
// Sources, fetched and read 15 December 2026:
//   - UCC 9-334 (fixtures) and 9-513 (termination statements), Cornell LII text
//     law.cornell.edu/ucc/9/9-334  and  law.cornell.edu/ucc/9/9-513
//   - US Courts, "Discharge in Bankruptcy – Bankruptcy Basics" and
//     "Chapter 7 – Bankruptcy Basics", uscourts.gov
//   - Fannie Mae Selling Guide B2-3-04 (Special Property Eligibility
//     Considerations, solar panels) and B5-3.4-01 (PACE loans),
//     selling-guide.fanniemae.com
//
// GOVERNANCE: no outcome claims, no "you can cancel", no "stop paying", no free-
// letter promise, no legal advice. The UCC is a uniform text; each state enacts
// its own version, and the articles say so. Fannie Mae rules describe what that
// investor will buy, not what every lender requires; the articles say so.

import type { BlogPost } from './blog';

const IMG = 'https://breakyoursolarcontract.com/blog-images';
const COURT = `${IMG}/solar-negotiators-bankruptcy-court-paperwork.webp`;
const PAPERS = `${IMG}/solar-negotiators-bankruptcy-review-paperwork.webp`;
const METER = `${IMG}/solar-negotiators-bankruptcy-meter-inverter.webp`;

export const batch24BlogPosts: BlogPost[] = [

  // ---------------------------------------------------------------- 1
  {
    slug: 'can-solar-loan-be-discharged-in-bankruptcy',
    title: 'Can a Solar Loan Be Discharged in Bankruptcy?',
    metaTitle: 'Can a Solar Loan Be Discharged in Bankruptcy?',
    metaDescription: 'A bankruptcy discharge can end personal liability for a debt but does not remove a valid lien. What that means for a solar loan, and the questions to ask.',
    category: 'Financing',
    readTime: '7 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'A bankruptcy discharge can release you from personal liability for many debts, but the US Courts are explicit that it does not remove a valid lien. Whether your solar loan carries one is the question that decides everything.',
    heroImage: COURT,
    heroAlt: 'Court paperwork and a clipboard beside a gavel and scales on a desk, illustrating a bankruptcy filing',
    heroCredential: 'Reviewed against US Courts bankruptcy publications, last checked 15 December 2026',
    ctaText: 'Get a Plain-English Read of Your Solar Loan',
    ctaSubtext: 'A free 15-minute case review looks at whether your financing is secured, who holds it and what your documents say. No obligation, and no legal advice.',
    content: [
      { type: 'p', content: 'Sometimes. A bankruptcy discharge can release you from personal liability for a solar loan, but it does not automatically remove a lien. If the lender holds a valid security interest in your panels or home, it can still enforce it after the case. So the answer depends on whether your loan is secured, which your own documents show.' },
      { type: 'callout', content: 'Two separate things get mixed up here: owing the debt personally, and the lender having a claim on property. A discharge addresses the first. It does not, by itself, erase the second.' },
      { type: 'h2', content: 'What does a bankruptcy discharge actually do?' },
      { type: 'p', content: 'The US Courts describe a discharge as releasing the debtor from personal liability for certain specified types of debts, and as a permanent order prohibiting those creditors from taking any form of collection action against the debtor personally.' },
      { type: 'p', content: 'Some debts are not discharged at all. The US Courts list alimony and child support and certain taxes among them. Solar financing is not on that short list by name, but the list is not the whole story for a secured loan, which is where the next section matters.' },
      { type: 'image', src: PAPERS, alt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table', caption: 'Start with the paperwork: the loan agreement, any security agreement and any recorded filing. Illustration created for this article; not a real customer.' },
      { type: 'h2', content: 'Does a discharge remove the lien on my solar system or home?' },
      { type: 'p', content: 'No. The US Courts state that a discharge does not extinguish a lien on property, and that a valid lien which was not avoided in the case remains after it. They also say secured creditors may retain some rights to seize the property securing a debt even after a discharge is granted.' },
      { type: 'p', content: 'For solar, the practical question is whether your lender took a security interest. Some solar loans are unsecured. Others are secured by the panels, and the lender may have recorded a UCC filing that points to them. Our guide to [how a UCC fixture filing works and is ended](/blog/what-is-ucc-1-fixture-filing-solar-panels-terminate) explains how to find out.' },
      { type: 'h2', content: 'Is Chapter 7 or Chapter 13 different for a solar loan?' },
      { type: 'p', content: 'The structure differs. In Chapter 7 a discharge typically comes about four months after filing, and the US Courts note a debtor has no absolute right to it. In Chapter 13 a discharge generally follows completion of the plan payments, often over three to five years. The US Courts also say a slightly broader range of debts can be discharged in Chapter 13.' },
      { type: 'p', content: 'Which chapter applies, and how a particular secured debt is treated inside it, is a question for a bankruptcy attorney who can read your actual loan. We are not attorneys and this page is not legal advice.' },
      { type: 'h2', content: 'What is reaffirmation, and why does it come up?' },
      { type: 'p', content: 'A debtor who wants to keep secured property may "reaffirm" the debt. The US Courts describe this as an agreement that the debtor remains liable, made in writing and filed with the court before the discharge, and the court may decline to approve it if it would cause undue hardship. Reaffirming a solar loan would mean staying personally on the hook for it, so it is worth understanding before anyone signs.' },
      { type: 'h2', content: 'What to check before you decide anything' },
      { type: 'list', items: [
        'Find the loan agreement and look for the words "secured", "security interest" or "collateral".',
        'Search your state\'s UCC records (usually the Secretary of State) for the lender or installer under your name and address.',
        'Check your county land records or a title report for a fixture filing against your home.',
        'Note whether the financing was a loan, a lease or a PPA; the bankruptcy treatment of each can differ.',
        'Talk to a bankruptcy attorney, or your local court\'s self-help resources, before filing anything.',
      ] },
      { type: 'warning', content: 'A bankruptcy case has lasting credit and financial consequences, and the right choice depends on your whole financial picture, not on one solar loan. Nobody should file because of an article.' },
      { type: 'p', content: 'If your concern is a payment you cannot afford rather than a full bankruptcy, read [what really happens to your credit with a solar loan](/blog/solar-credit-score-fears) and the guide to [what happens if you fall behind on a solar loan](/blog/what-happens-if-i-stop-paying-solar-loan) first. Our [how it works](/how-it-works) page explains what a case review covers.' },
      { type: 'list', items: [
        'This week: pull your loan agreement and statements and mark who the lender is.',
        'This week: run a UCC search and a title or land-records check for filings tied to your solar system.',
        'Before any filing: get a bankruptcy attorney\'s read on whether the loan is secured.',
      ] },
      { type: 'p', content: 'Next question most people have: [what a solar lien means if you sell the house](/blog/selling-house-with-solar-loan).' },
    ],
    relatedSlugs: ['solar-credit-score-fears', 'what-happens-if-i-stop-paying-solar-loan', 'selling-house-with-solar-loan'],
    faq: [
      { q: 'Can a solar loan be discharged in bankruptcy?', a: 'A discharge can release you from personal liability for many debts, but the US Courts state it does not remove a valid lien. Whether a solar loan is secured depends on your documents, and a bankruptcy attorney can read them.' },
      { q: 'Does bankruptcy remove a UCC filing on my solar panels?', a: 'Not automatically. The US Courts say a discharge does not extinguish a lien on property and that a valid, unavoided lien remains after the case.' },
      { q: 'What is the difference between Chapter 7 and Chapter 13 for this?', a: 'A Chapter 7 discharge typically comes about four months after filing, while Chapter 13 generally follows completion of plan payments over several years. How a secured solar loan is treated depends on the loan and the case.' },
      { q: 'What is reaffirmation?', a: 'An agreement, made in writing and filed with the court before discharge, that the debtor remains liable for a secured debt in order to keep the property. The court may decline to approve it for undue hardship.' },
      { q: 'Is a solar lease or PPA treated the same as a loan?', a: 'Not necessarily. They are different contracts with different ownership of the panels, so each needs its own review by a bankruptcy attorney.' },
    ],
  },

  // ---------------------------------------------------------------- 2
  {
    slug: 'refinance-mortgage-with-solar-ucc-filing-or-lease',
    title: 'Can I Refinance My Mortgage If I Have Solar Panels With a UCC Filing or Lease?',
    metaTitle: 'Refinance a Mortgage With a Solar UCC Filing or Lease',
    metaDescription: 'Fannie Mae will buy mortgages on homes with solar, but a UCC fixture filing senior to the mortgage must be subordinated. What lenders check and how to prepare.',
    category: 'Financing',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Solar does not block a refinance by itself. What lenders look for is whether a solar company\'s filing sits ahead of the mortgage, and what the lease or loan documents say. Here is what Fannie Mae\'s guide actually requires.',
    heroImage: PAPERS,
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: 'Reviewed against the Fannie Mae Selling Guide (B2-3-04), last checked 15 December 2026',
    ctaText: 'Get Your Solar Paperwork Read Before You Apply',
    ctaSubtext: 'A free 15-minute case review looks at your lease or loan and any recorded filing, so the underwriter\'s questions are not a surprise. No obligation.',
    content: [
      { type: 'p', content: 'Usually yes, but the paperwork matters. Fannie Mae states it will purchase or securitize a mortgage on a property with solar panels. The sticking points are structural: a UCC fixture filing recorded ahead of the mortgage must be subordinated, and a lease or PPA must be reviewed. Individual lenders can add their own rules.' },
      { type: 'callout', content: 'Fannie Mae\'s guide describes what that investor will buy. Your lender may be stricter. Ask the loan officer early which solar documents they will want.' },
      { type: 'h2', content: 'What does the Fannie Mae guide say about solar panels?' },
      { type: 'p', content: 'Section B2-3-04 of the Selling Guide says the ownership and debt financing structure is key to deciding whether panels are third-party owned, the homeowner\'s personal property or a fixture to the real estate. The common structures it names are borrower-owned panels, leasing agreements, separately financed panels and power purchase agreements.' },
      { type: 'image', src: PAPERS, alt: 'Contract papers and a laptop on a kitchen table, representing the documents a lender asks for', caption: 'Lenders usually ask for the lease, PPA or loan agreement and a title report. Illustration created for this article; not a real customer.' },
      { type: 'h2', content: 'What if my panels were financed with a loan?' },
      { type: 'p', content: 'For separately financed panels that are collateralized and a fixture, the guide has the lender review the title report to see whether the related debt appears in the land records. If a UCC fixture filing is in the land records at a priority senior to the mortgage, the guide says it must be subordinated. Subordination is a document in which the solar lender agrees to rank behind the new mortgage.' },
      { type: 'p', content: 'Where ownership is unclear and documents are thin, the guide says no value may be attributed to the panels unless the lender gets a UCC "personal property" search. That search is something you can run yourself first; see [what a UCC-1 fixture filing is and how it is ended](/blog/what-is-ucc-1-fixture-filing-solar-panels-terminate).' },
      { type: 'h2', content: 'What if I have a solar lease or PPA?' },
      { type: 'p', content: 'For leased or PPA panels, the guide says the lender must obtain and review the lease or PPA, the value of the panels cannot be included in the appraised value, and the property must keep access to an alternate source of electric power that meets community standards.' },
      { type: 'p', content: 'Two practical effects follow. First, the underwriter will read your contract, including any transfer or lien language. Second, the monthly lease or PPA payment can matter to your overall finances even though it is not a mortgage. How a payment is counted is the lender\'s call, so ask.' },
      { type: 'h2', content: 'What about a PACE solar loan?' },
      { type: 'p', content: 'PACE is treated differently because it is tied to the property tax bill. Fannie Mae will not purchase mortgages on properties with an outstanding PACE loan that has priority over the first mortgage, and its refinance rules address paying PACE off. We cover it in [our PACE explainer](/blog/solar-pace-assessment-home-sale-lender-rules).' },
      { type: 'h2', content: 'How to get ready before you apply' },
      { type: 'list', items: [
        'Pull your solar agreement and note whether it is a loan, lease, PPA or PACE.',
        'Order or request a title report and look for any filing tied to the panels.',
        'Run a UCC search on your name and address at your state\'s filing office.',
        'Ask the loan officer which solar documents they will require and whether subordination is likely.',
        'If a subordination is needed, ask your solar lender early; it can take time.',
      ] },
      { type: 'warning', content: 'Do not assume a filing will be cleared in time for your rate lock. Start the solar paperwork before you apply, not at underwriting.' },
      { type: 'p', content: 'If you are weighing a sale instead, [selling a house with a solar loan](/blog/selling-house-with-solar-loan) covers that route, and [our how-it-works page](/how-it-works) shows what a case review looks at.' },
      { type: 'list', items: [
        'This week: collect the solar contract, latest statement and any lien notices.',
        'This week: run the UCC search and ask for a title report.',
        'Before applying: ask your lender what it needs for solar.',
      ] },
    ],
    relatedSlugs: ['selling-house-with-solar-loan', 'solar-loan-document-checklist', 'sell-house-with-solar-panels'],
    faq: [
      { q: 'Can I refinance my mortgage if I have solar panels?', a: 'Generally yes. Fannie Mae states it will purchase or securitize a mortgage loan on a property with solar panels, subject to its requirements, and individual lenders may add their own.' },
      { q: 'Does a UCC filing on my solar panels block a refinance?', a: 'Not necessarily. The Fannie Mae guide says a UCC fixture filing in the land records at a priority senior to the mortgage must be subordinated, so the issue is ranking, not the mere existence of a filing.' },
      { q: 'Does a solar lease count in my home appraisal?', a: 'Under the Fannie Mae guide, the value of leased or PPA panels cannot be included in the appraised value.' },
      { q: 'What documents will a lender ask for?', a: 'For a lease or PPA, the guide says the lender must obtain and review it. For financed panels, the lender reviews the title report and may require a UCC search.' },
      { q: 'Is every lender bound by Fannie Mae\'s rules?', a: 'No. The guide governs loans sold to Fannie Mae. Lenders may apply stricter requirements.' },
    ],
  },

  // ---------------------------------------------------------------- 3
  {
    slug: 'what-is-ucc-1-fixture-filing-solar-panels-terminate',
    title: 'What Is a UCC-1 Fixture Filing on Solar Panels, and How Is It Ended?',
    metaTitle: 'UCC-1 Fixture Filing on Solar Panels: What It Is',
    metaDescription: 'A UCC-1 on solar panels is a public notice of a lender\'s claim. What UCC 9-334 means, how to search for one, and the 9-513 termination timelines.',
    category: 'Legal Rights',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'A UCC-1 is a public notice that a lender claims an interest in specific property. On solar it can show up in the land records and surface at a sale or refinance. UCC 9-513 sets timelines for having it terminated once the debt is gone.',
    heroImage: PAPERS,
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: 'Reviewed against UCC 9-334 and 9-513 (Cornell LII), last checked 15 December 2026',
    ctaText: 'Find Out What Is Filed Against Your Home',
    ctaSubtext: 'A free 15-minute case review helps you read the filing, match it to your contract and decide what to ask for. No obligation.',
    content: [
      { type: 'p', content: 'A UCC-1 is a financing statement: a public notice that a creditor claims an interest in specific property. On solar it can be a "fixture filing," recorded where it is tied to your home. It does not prove you owe money today, but it can surface at a sale or refinance, and the law gives you a way to demand its termination once the debt is satisfied.' },
      { type: 'callout', content: 'A UCC filing is a notice, not a judgment. What it says, whom it names and whether the debt behind it is still open are three separate questions.' },
      { type: 'h2', content: 'What does UCC 9-334 say about fixtures?' },
      { type: 'p', content: 'Article 9 of the Uniform Commercial Code lets a security interest be created in fixtures, which are goods that become part of real estate. Section 9-334 sets the priority rules. The general rule is that a fixture security interest ranks behind a conflicting interest of an encumbrancer or owner of the real property, such as a mortgage lender.' },
      { type: 'p', content: 'There are exceptions. One favors a creditor whose interest is perfected by a fixture filing before the other party\'s interest is of record. A related rule lets a purchase-money security interest filed before the goods become fixtures, or within 20 days after, keep priority. That ranking is why a recorded filing can matter to a mortgage lender.' },
      { type: 'image', src: PAPERS, alt: 'Loan and filing paperwork spread on a kitchen table beside a laptop', caption: 'Match the filing to your contract: the name, address and collateral description should line up. Illustration created for this article.' },
      { type: 'h2', content: 'How do I find out whether one has been filed?' },
      { type: 'list', items: [
        'Search your state\'s UCC records, usually run by the Secretary of State, for your name, the installer and the financing company.',
        'Check the county land records, or order a title report, for a fixture filing tied to your property address.',
        'Read the collateral description: does it name only the panels, or also the real estate?',
        'Note the file number and filing date, which you will need for any request.',
      ] },
      { type: 'p', content: 'The exact office and process vary by state because each state enacts its own version of the UCC. Treat the statute below as the model, and confirm your state\'s text.' },
      { type: 'p', content: 'Selling soon? [Are solar panels a fixture or personal property when you sell?](/blog/are-solar-panels-fixture-or-personal-property) explains how the panels themselves are usually treated in a sale.' },
      { type: 'h2', content: 'How is a UCC-1 terminated?' },
      { type: 'p', content: 'Section 9-513 puts the duty on the secured party. Where the collateral is consumer goods, it must cause a termination statement to be filed within one month after there is no obligation secured by the collateral and no commitment to give further value, or within 20 days after it receives an authenticated demand from the debtor, if earlier. In other cases, the 20-day demand duty applies on listed grounds, such as when the filing no longer serves a purpose or was never authorized.' },
      { type: 'p', content: 'A demand is a written request that identifies the filing and asks for a termination statement. A template is a starting point, not a legal opinion, and whether your filing falls in the consumer-goods rule or another category is worth confirming.' },
      { type: 'h2', content: 'What if the debt is not paid off yet?' },
      { type: 'p', content: 'Then the filing normally remains while the obligation does. At a sale, the usual route is a payoff at closing, and the title company handles the release. See [selling a house with a solar loan](/blog/selling-house-with-solar-loan). For a refinance, the lender may ask for subordination instead; see [refinancing with a solar filing or lease](/blog/refinance-mortgage-with-solar-ucc-filing-or-lease).' },
      { type: 'warning', content: 'Do not assume a filing is wrong because you do not recognize it. Confirm what it secures before sending any demand.' },
      { type: 'p', content: 'Seeing a lien where you did not expect one? If it came from a contractor rather than a lender, [whether a solar installer can put a mechanic\'s lien on your house](/blog/can-a-solar-installer-put-a-mechanics-lien-on-my-house) explains that different kind of lien, and [how it works](/how-it-works) shows what a case review looks at.' },
      { type: 'list', items: [
        'This week: run the state UCC search and a land-records check.',
        'Save a copy of every filing with its number and date.',
        'If the debt is satisfied, ask the secured party in writing for a termination statement and keep proof of delivery.',
      ] },
    ],
    relatedSlugs: ['selling-house-with-solar-loan', 'solar-loan-document-checklist', 'solar-contract-rescission-rights'],
    faq: [
      { q: 'What is a UCC-1 on solar panels?', a: 'A financing statement: a public notice that a creditor claims an interest in specific collateral. On solar it can be filed as a fixture filing connected to the property.' },
      { q: 'Does a UCC-1 mean I owe money?', a: 'Not by itself. It is a notice of a claim. Whether the debt behind it is still open depends on your agreement and payment history.' },
      { q: 'How long does a lender have to terminate a UCC-1?', a: 'Under UCC 9-513, for consumer goods, within one month after the obligation ends or within 20 days after an authenticated demand from the debtor, whichever is earlier. Other collateral follows a demand-based rule. Confirm your state\'s enacted text.' },
      { q: 'Does a fixture filing rank ahead of my mortgage?', a: 'Generally a fixture security interest is subordinate to a mortgage, except where a listed exception applies, such as a timely fixture filing. UCC 9-334 sets the rules.' },
      { q: 'Where do I search for a UCC filing?', a: 'Usually your state\'s Secretary of State UCC records, plus county land records or a title report for a fixture filing.' },
    ],
  },

  // ---------------------------------------------------------------- 4
  {
    slug: 'do-leased-or-financed-solar-panels-count-in-home-appraisal',
    title: 'Do Leased or Financed Solar Panels Count in My Home Appraisal?',
    metaTitle: 'Do Leased or Financed Solar Panels Add Appraisal Value?',
    metaDescription: 'Under the Fannie Mae guide, leased and PPA panels cannot be counted in the appraised value, and financed panels count only in limited cases. What that means.',
    category: 'Financing',
    readTime: '6 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Whether panels add value in an appraisal depends on who owns them. Fannie Mae\'s guide says leased and PPA panels cannot be included, and separately financed panels must not contribute unless the documents show they cannot be repossessed.',
    heroImage: METER,
    heroAlt: 'A home electricity meter and solar inverter mounted on a stucco wall beneath rooftop panels',
    heroCredential: 'Reviewed against the Fannie Mae Selling Guide (B2-3-04), last checked 15 December 2026',
    ctaText: 'See Where Your Solar Contract Stands',
    ctaSubtext: 'A free 15-minute case review reads your lease or loan and tells you plainly what it does to a sale or refinance. No obligation.',
    content: [
      { type: 'p', content: 'It depends on who owns them. Under Fannie Mae\'s Selling Guide, the value of leased or power-purchase-agreement panels cannot be included in the appraised value, and separately financed panels must not contribute value unless the documents show they cannot be repossessed on default. Panels you own outright follow standard requirements. Other lenders and appraisers may differ.' },
      { type: 'callout', content: 'Many homeowners were told panels "add value." In an appraisal that only holds when the homeowner actually owns them free of a repossession right. Check which structure you have.' },
      { type: 'image', src: METER, alt: 'A home electricity meter and solar inverter on a stucco wall beneath rooftop panels', caption: 'Ownership, not the hardware, decides appraisal treatment. Illustration created for this article.' },
      { type: 'h2', content: 'How are panels treated by ownership structure?' },
      { type: 'stat-block', stats: [
        { value: 'Owned', label: 'Standard appraisal, insurance and title rules' },
        { value: 'Financed', label: 'No value unless it cannot be repossessed' },
        { value: 'Leased / PPA', label: 'Value cannot be included' },
      ] },
      { type: 'p', content: 'The guide says the ownership and financing structure determines whether panels are third-party owned, the homeowner\'s personal property or a fixture. For borrower-owned panels, standard requirements apply, including appraisal, insurance and title.' },
      { type: 'h2', content: 'Why does repossession matter?' },
      { type: 'p', content: 'If the solar lender can take the panels back on default, the panels are not clean value for the next owner. That is the logic behind the financed-panels rule, which hinges on whether the documents say the panels cannot be repossessed. The wording of your own agreement and any recorded filing decide it; see [the UCC-1 fixture filing explainer](/blog/what-is-ucc-1-fixture-filing-solar-panels-terminate).' },
      { type: 'h2', content: 'What does this mean for a sale or refinance?' },
      { type: 'p', content: 'Expect the appraisal to treat leased panels as neutral, not as a premium. A seller who priced the house assuming the system adds value may meet a gap, and a buyer may need to take over a payment. [Selling a house with solar panels](/blog/sell-house-with-solar-panels) covers how to prepare, and [refinancing with solar](/blog/refinance-mortgage-with-solar-ucc-filing-or-lease) covers the lender side.' },
      { type: 'list', items: [
        'Find your agreement and write down: owned, financed, leased or PPA.',
        'Ask your agent or appraiser how they treat your structure before listing or applying.',
        'Do not price the house on a solar premium unless you own the system free of a repossession right.',
      ] },
      { type: 'p', content: 'A [free case review](/how-it-works) can read the contract with you.' },
    ],
    relatedSlugs: ['sell-house-with-solar-panels', 'selling-house-with-solar-loan', 'solar-loan-document-checklist'],
    faq: [
      { q: 'Do leased solar panels add value to my home appraisal?', a: 'Under the Fannie Mae Selling Guide, the value of leased or PPA panels cannot be included in the appraised value.' },
      { q: 'Do financed solar panels count in an appraisal?', a: 'The guide says separately financed panels must not contribute to value unless the related documents indicate the panels cannot be repossessed on default.' },
      { q: 'What about panels I own outright?', a: 'The guide says standard requirements, such as appraisal, insurance and title, apply to borrower-owned panels.' },
      { q: 'Does every appraiser follow this?', a: 'The guide covers loans sold to Fannie Mae. Other lenders and appraisers may apply different rules, so ask before listing or applying.' },
    ],
  },

  // ---------------------------------------------------------------- 5
  {
    slug: 'solar-pace-assessment-home-sale-lender-rules',
    title: 'What Happens to a Solar PACE Loan When I Sell or Refinance My Home?',
    metaTitle: 'Solar PACE Loan When You Sell or Refinance a Home',
    metaDescription: 'PACE assessments typically take first-lien priority. What Fannie Mae\'s guide says about PACE when you refinance, and how to plan for a sale.',
    category: 'Financing',
    readTime: '7 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'A PACE solar assessment is repaid through your property tax bill and typically sits ahead of your mortgage. That ranking is why it can complicate a refinance, and why it deserves attention before you list.',
    heroImage: PAPERS,
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: 'Reviewed against the Fannie Mae Selling Guide (B5-3.4-01), last checked 15 December 2026',
    ctaText: 'Get Your PACE Paperwork Read',
    ctaSubtext: 'A free 15-minute case review looks at your assessment contract and tax bill so you know what a sale or refinance will involve. No obligation.',
    content: [
      { type: 'p', content: 'A PACE loan is repaid as an assessment on your property tax bill, and the Fannie Mae guide notes such loans typically have automatic first-lien priority over previously recorded mortgages. That ranking is why PACE can block a mortgage purchase by Fannie Mae and is often paid off at a sale or refinance. Your contract and tax bill show the exact terms.' },
      { type: 'callout', content: 'PACE is tied to the property, not just to you. That is why it can follow the house into a sale and why lenders look at it first.' },
      { type: 'h2', content: 'Why does PACE complicate a refinance?' },
      { type: 'p', content: 'The Selling Guide says Fannie Mae will not purchase mortgage loans secured by properties with an outstanding PACE loan if the program gives it priority over first mortgage liens. It adds that uniform security instruments prohibit loans with senior lien status to the mortgage. A PACE loan structured as subordinate or unsecured does not block a purchase.' },
      { type: 'image', src: PAPERS, alt: 'A homeowner reviewing tax and contract papers at a kitchen table', caption: 'The assessment shows up on the property tax bill and in the county records. Illustration created for this article.' },
      { type: 'h2', content: 'What does the guide say about paying it off?' },
      { type: 'p', content: 'For refinances of loans with a PACE loan made before 6 July 2010, the guide says borrowers with sufficient equity pay off the PACE obligation as a condition of a new mortgage, and lenders first try a cash-out or limited cash-out refinance that pays it off. If the borrower cannot qualify for enough proceeds, a limited cash-out refinance with PACE in place may be underwritten, with the PACE payment counted in the debt-to-income ratio. The guide sets no separate payoff rule for purchases beyond the general eligibility rule.' },
      { type: 'p', content: 'Rules vary by lender, loan type and state program, and the guide says lenders must monitor state and local law.' },
      { type: 'h2', content: 'What about selling?' },
      { type: 'p', content: 'A buyer\'s lender will look for the assessment in the title work, so plan on it surfacing. Ask your title company for a payoff figure early and see [selling a house with a solar loan](/blog/selling-house-with-solar-loan) for how a payoff at closing normally works.' },
      { type: 'list', items: [
        'Find your PACE contract and the assessment line on your property tax bill.',
        'Request a payoff or balance statement from the program administrator.',
        'Tell your lender or title company about PACE before you apply or list.',
        'Compare the payoff with your equity so you know whether a refinance can cover it.',
      ] },
      { type: 'p', content: 'For the wider lender picture, read [refinancing with a solar filing or lease](/blog/refinance-mortgage-with-solar-ucc-filing-or-lease). Our [how it works](/how-it-works) page explains what a case review covers.' },
    ],
    relatedSlugs: ['selling-house-with-solar-loan', 'sell-house-with-solar-panels', 'solar-loan-document-checklist'],
    faq: [
      { q: 'What is a PACE solar loan?', a: 'A loan repaid as an assessment on your property tax bill. The Fannie Mae guide notes PACE loans typically have automatic first-lien priority over previously recorded mortgages.' },
      { q: 'Can I refinance with a PACE loan?', a: 'It depends. Fannie Mae will not purchase mortgages on properties with an outstanding PACE loan that has priority over the first mortgage, and its guide addresses paying PACE off as part of a refinance.' },
      { q: 'Do I have to pay off PACE when I sell?', a: 'The Fannie Mae guide sets no separate purchase-payoff rule, but a buyer\'s lender will see the assessment in title work, so ask your title company for a payoff figure early.' },
      { q: 'Where do I find my PACE balance?', a: 'On your property tax bill and through the PACE program administrator named in your contract.' },
    ],
  },
];
