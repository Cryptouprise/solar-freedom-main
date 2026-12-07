// Batch 21 — Solar Negotiators (Solar Maintenance Pros, Inc.) Chapter 7 bankruptcy
//
// Why this page exists: Solar Negotiators, a Fresno installer, announced its closure on
// 18 Nov 2026 and filed a voluntary Chapter 7 petition on 30 Nov 2026. Homeowners are
// searching for what happens to their loan, lease, PACE assessment, warranty and
// membership. The meeting of creditors is on 28 Dec 2026, so the page is time-sensitive.
//
// Every fact below was checked on 7 Dec 2026 against the source named beside it:
//   Case 26-15144, E.D. Cal., filed 30 Nov 2026, Judge Niemann, trustee Irma Edmonds,
//   debtor counsel Riley C. Walter, 341 meeting 28 Dec 2026 12:00 PM via Zoom, debtor
//   address 4603 W. Jennifer Ave, Fresno 93722 -> Bankruptcy Observer's docket summary
//   (https://www.bankruptcyobserver.com/bankruptcy-case/solar-maintenance-pros-inc-dba-solar-negotiators),
//   which cites PACER. The court's own PACER docket was not read directly.
//   Closure announced 18 Nov 2026, Chapter 7 liquidation, keep your paperwork, separate
//   warranties/financing/service agreements may remain -> SJV Sun and KMPH (both dated
//   18 Nov 2026) quoting the company statement on solarnegotiators.com.
//   CSLB licence 1021919, current and active, expires 31 Dec 2026, classifications
//   C46 C10 C39 B, $25,000 contractor's bond no. 100333798 with American Contractors
//   Indemnity Company effective 1 Jan 2023 -> https://www.cslb.ca.gov/1021919
//   (CSLB data current as of 2 Dec 2026).
//   $25,000 bond amount since 1 Jan 2023 (SB 607) -> CSLB bond requirements page.
//   Bond claim rules, two-year window, 4,000 wage cap, pro-rata split -> Business and
//   Professions Code 7071.5 and 7071.11 and CSLB's Fast Facts guide (Rev 8/2025).
//   Enrolled PACE solicitor (PACE Funding Group, LLC, enrolled 06/02/2025) -> DFPI
//   Enrolled PACE Solicitors Search.
//   70-day default proof-of-claim window -> Federal Rule of Bankruptcy Procedure 3002(c).
//
// Dropped or softened from the brief: the exact name "Pros Membership" (only a
// competitor page uses it; the company's own pages describe lifetime monitoring and a
// lifetime warranty), and the Kern County claim (the company's site lists Fresno, Kings,
// Madera, Merced and Tulare counties and a Bakersfield location).
import type { BlogPost } from './blog';

export const batch21BlogPosts: BlogPost[] = [
  {
    slug: 'solar-negotiators-bankruptcy',
    title: 'Solar Negotiators Bankruptcy: What Fresno-Area Homeowners Should Do Before December 28',
    metaTitle: 'Solar Negotiators Bankruptcy: What to Do Before Dec 28',
    metaDescription: 'Solar Negotiators filed Chapter 7 on Nov 30, 2026. Find out who holds your solar loan, lease or PACE, what the $25,000 bond covers, and how to file a claim.',
    category: 'Installer Bankruptcy',
    readTime: '9 min read',
    publishDate: 'December 7, 2026',
    excerpt: 'Solar Negotiators, the Fresno installer run by Solar Maintenance Pros, Inc., filed Chapter 7 on November 30, 2026. Your loan, lease or PACE assessment is probably still owed to someone else. Here is how to find out who, what to gather, and what the creditors meeting on December 28 means for you.',
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-hero.webp',
    heroAlt: 'Illustration of a single-story California home with rooftop solar panels at sunset',
    compactLayout: true,
    ctaText: 'Not Sure Who Holds Your Solar Financing?',
    ctaSubtext: 'Request a free, no-obligation contract review. We will help you read your paperwork and see which options may apply to your loan, lease, PACE assessment or PPA.',
    relatedSlugs: ['solar-installer-out-of-business', 'what-happens-if-i-stop-paying-solar-loan', 'solar-loan-document-checklist', 'verengo-solar-bankruptcy'],
    faq: [
      { q: 'Do I still have to pay my solar loan if Solar Negotiators went bankrupt?', a: 'In most cases, yes. A solar loan is usually owed to a separate lender, not to the installer, so the installer filing Chapter 7 does not cancel it. The company itself said that third-party financing arrangements may remain in effect. Keep making payments while you work out who holds the loan, and raise any problem with the lender in writing.' },
      { q: 'Is my PACE assessment affected?', a: 'Not directly. A PACE assessment is collected through your property tax bill and is not a debt to the installer. California\'s financial regulator lists Solar Maintenance Pros, Inc. dba Solar Negotiators as an enrolled solicitor for PACE Funding Group, LLC, so some customers may have PACE financing, but that does not mean yours is PACE. Check your tax bill for a special assessment line and your contract for the financing terms.' },
      { q: 'Is my panel and inverter warranty gone?', a: 'Usually not. Panel, inverter and battery warranties normally come from the manufacturers and keep running. What is likely gone is anything Solar Negotiators promised itself, such as its own workmanship warranty, lifetime monitoring or maintenance. Keep your equipment paperwork and find a licensed solar contractor for any repair.' },
      { q: 'Can I get my money back from the $25,000 contractor bond?', a: 'Maybe, but it is not automatic and it is not a guarantee. California contractors must post a $25,000 bond, and homeowners can file a claim if the contractor violated state contractor-license law and damaged them. The $25,000 is shared by every claimant for the life of the bond, so it may be split if claims add up to more. There are also time limits, so do not wait.' },
      { q: 'Do I have to attend the December 28 creditors meeting?', a: 'No. The meeting of creditors is held by the bankruptcy trustee, who asks the company questions under oath. Creditors may attend, but most homeowners who only owe money on a loan have nothing they must do there. If the company owes you money, such as a prepaid membership or a deposit, you may want to file a proof of claim instead.' },
    ],
    content: [
      { type: 'p', content: 'If your solar system was sold or installed by Solar Negotiators in the Fresno area, the news in the last three weeks has probably been hard to follow. The company announced on November 18, 2026 that it was shutting down. On November 30 it filed for Chapter 7 bankruptcy. A creditors meeting is set for December 28.' },
      { type: 'p', content: 'This page explains, in plain English, what we can confirm, what the bankruptcy does and does not change for your financing, and what to do before December 28. It was last checked on December 7, 2026.' },
      { type: 'callout', content: 'The short version: the installer going out of business usually does not end your loan, lease, PACE assessment or PPA. Those are normally separate contracts with separate companies. Find out who holds yours, keep paying while you do, and gather your paperwork now.' },
      { type: 'stat-block', stats: [
        { value: 'Nov 30', label: 'Chapter 7 petition filed (case 26-15144)' },
        { value: 'Dec 28', label: 'Meeting of creditors, 12:00 PM by Zoom' },
        { value: '$25,000', label: 'California contractor license bond on file with CSLB' },
        { value: 'Active', label: 'CSLB license status as of December 2, 2026' },
      ] },
      { type: 'h2', content: 'What we can confirm about the Solar Negotiators bankruptcy' },
      { type: 'p', content: 'Here is what we checked, and where each fact comes from.' },
      { type: 'list', items: [
        '**Who filed:** Solar Maintenance Pros, Inc., doing business as Solar Negotiators, at 4603 W. Jennifer Ave., Fresno, CA 93722. Source: [Bankruptcy Observer case summary](https://www.bankruptcyobserver.com/bankruptcy-case/solar-maintenance-pros-inc-dba-solar-negotiators) and the [CSLB license record](https://www.cslb.ca.gov/1021919).',
        '**What was filed:** a voluntary Chapter 7 petition on November 30, 2026, case number 26-15144, in the U.S. Bankruptcy Court for the Eastern District of California. Judge Jennifer E. Niemann is assigned. Source: Bankruptcy Observer, which says it relays the court docket from PACER.',
        '**Who is involved:** the trustee is Irma Edmonds. The company\'s lawyer is Riley C. Walter. Source: Bankruptcy Observer.',
        '**The creditors meeting:** December 28, 2026 at 12:00 PM by Zoom, according to the docket entry dated December 1. The court is in California, so that is Pacific time. We are not reposting the Zoom login. It is on the official court notice.',
        '**The closure announcement:** on November 18, 2026 the company said it was ceasing operations and pursuing Chapter 7 liquidation. Source: [SJV Sun](https://sjvsun.com/business/solar-negotiators-to-shut-down-liquidate-company-through-bankruptcy/) and [KMPH FOX26](https://kmph.com/news/local/fresno-solar-company-solar-negotiators-shutting-down-after-15-years-pursuing-bankruptcy), both quoting the company\'s statement.',
        '**Where it worked:** the company\'s website listed Fresno, Kings, Madera, Merced and Tulare counties, with a Bakersfield location as well.',
      ] },
      { type: 'p', content: 'What we could not confirm: how many customers are affected, how much the company owes, or what its assets are. The petition lists those as unknown. We also have not read the court docket directly, so check the official notice for anything that changes.' },
      { type: 'image', src: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-court-paperwork.webp', alt: 'Illustration of bankruptcy paperwork, a clipboard and a gavel on a courthouse desk', caption: 'A Chapter 7 case is run by a court-appointed trustee. Illustration generated for this article, not a photo from the case.' },
      { type: 'h2', content: 'Does the bankruptcy cancel my solar loan, lease, PACE or PPA?' },
      { type: 'p', content: 'Usually not. Chapter 7 is a liquidation of the company. A trustee takes control of what the company owns, sells it, and pays creditors in the order the law sets. It stops the company\'s own promises. It does not erase a contract you signed with a separate lender or owner.' },
      { type: 'p', content: 'The company said the same thing in its own statement: manufacturer warranties, third-party financing arrangements and independent service agreements may remain in effect through those separate providers.' },
      { type: 'warning', content: 'Do not stop making your loan, lease or PACE payments because the installer closed. Missed payments can hurt your credit, add fees, or put a tax lien or collection problem on top of the one you already have. Sort out who holds the contract first.' },
      { type: 'h2', content: 'Step 1: Find out who actually holds your financing' },
      { type: 'p', content: 'Most Solar Negotiators customers financed through someone other than the installer. Which one you have decides what your options are.' },
      { type: 'list', items: [
        '**Solar loan:** look at your monthly statement, your payment app or your autopay emails. The company name there is your lender or servicer. Your original contract package also lists the financing. If you cannot find it, the [solar loan document checklist](/blog/solar-loan-document-checklist) walks through where to look.',
        '**Lease or PPA:** the company that sends the bill, not the installer, is usually your counterparty. Check who owns the system on your contract and on the utility interconnection paperwork.',
        '**PACE assessment:** look at your county property tax bill for a special assessment line. A PACE program is repaid through that bill, not through a payment to the installer. The administrator named in your paperwork can tell you the balance. The [California solar contract law page](/solar-contract-laws/california) explains the state rules.',
        '**Paid in cash:** there is no financing to worry about, but your own claim against the company, and any warranty or membership you paid for, becomes a bankruptcy claim.',
        '**A lien on the house:** some solar financing is secured by a filing against the property. Our [solar lien removal guide](/solar-lien-removal) explains how to check and what comes off when a loan is paid.',
      ] },
      { type: 'image', src: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp', alt: 'Illustration of a homeowner, seen from behind, reviewing contract papers and a laptop at a kitchen table', caption: 'Start with the paperwork. Your contract and monthly statement usually say who holds your financing. Illustration, not a real customer.' },
      { type: 'h2', content: 'Step 2: Gather your paperwork now' },
      { type: 'p', content: 'The company asked customers to keep their contracts, warranty documents and system records, and that is good advice whatever happens next. Put these in one folder, on paper or on your phone:' },
      { type: 'list', items: [
        'Your signed contract, proposal and any change orders.',
        'Your financing paperwork and your latest statement.',
        'Any maintenance, monitoring or warranty agreement you paid for, plus receipts.',
        'Photos of the system, the meter and any unfinished work, and screenshots of your monitoring app.',
        'Emails and texts with the company, especially any promises about savings, service or warranties.',
      ] },
      { type: 'p', content: 'If you want a second set of eyes on any of it, the [free cancellation letter](/free-cancellation-letter), the [cancellation calculator](/calculator) and the [company comparison](/compare) can help you see where you stand. [How it works](/how-it-works) explains what a review looks like.' },
      { type: 'h2', content: 'What the December 28 creditors meeting is, and whether you need to go' },
      { type: 'p', content: 'In Chapter 7 the trustee holds a meeting of creditors a few weeks after the petition. The trustee questions a company representative under oath about the company\'s assets and debts. Creditors can attend and ask questions, but they do not have to.' },
      { type: 'p', content: 'If you only owe money on a loan, lease or PACE assessment, you probably have nothing to do at that meeting. If the company owes you money, for example a prepaid membership, a deposit on work that was never done, or a refund, you may want to attend or file a claim. The Zoom details are on the official court notice, which is mailed to creditors the company listed and appears on the case docket.' },
      { type: 'h2', content: 'How to file a proof of claim or reach the trustee' },
      { type: 'p', content: 'A proof of claim is how you tell the bankruptcy court that the company owes you money. You only file one for what the company owes you. You do not file one for payments you owe a lender.' },
      { type: 'list', items: [
        '**Wait for the court\'s notice first.** In many Chapter 7 cases the court tells creditors not to file yet if there may be no money to distribute. If the trustee later finds assets, the court sends a new notice with a deadline.',
        '**The general rule:** in a voluntary Chapter 7 the default deadline is 70 days after filing, which would be Monday, February 8, 2027. Do not rely on that date. The court\'s own notice controls, so use whatever deadline it gives you.',
        '**How to file:** use Official Form 410, the proof of claim. You can file by mail or in person at the Fresno clerk\'s office, Robert E. Coyle Federal Courthouse, 2500 Tulare Street, Suite 2501, Fresno, CA 93721, (559) 499-5800. The court\'s website explains any other ways to file.',
        '**The trustee:** the case lists Irma Edmonds. Use the contact information on the court\'s notice or docket rather than a number from a third-party site. Say you are a customer and give the case number, 26-15144.',
        '**Set your expectations:** people with unsecured claims often recover little or nothing in a Chapter 7. Filing is free to try, but it is not a plan to get your money back.',
      ] },
      { type: 'h2', content: 'The California contractor license bond: what $25,000 can and cannot do' },
      { type: 'p', content: 'Every licensed California contractor has to post a bond with the state contractor board, the CSLB. Since January 1, 2023 that bond has been $25,000. Here is what the CSLB shows for this company as of its data dated December 2, 2026:' },
      { type: 'list', items: [
        'License number 1021919, in the name of Solar Maintenance Pros Inc dba Solar Negotiators, issued December 20, 2016.',
        'Status: current and active. Expiration date: December 31, 2026.',
        'Classifications: C-46 Solar, C-10 Electrical, C-39 Roofing and B General Building.',
        'Contractor\'s bond: $25,000 with American Contractors Indemnity Company, bond number 100333798, effective January 1, 2023.',
        'CSLB also lists two separate $25,000 bonds for individuals who qualify the license. We have not counted those, because it is not clear a homeowner can claim against them.',
      ] },
      { type: 'p', content: 'That bond is a promise by an insurance-style company, called a surety, and it is separate from the company\'s own money. It is meant to protect consumers who were damaged when a contractor broke the state\'s contractor-license law, and employees who were not paid wages. Source: [CSLB bond requirements](https://cslb.ca.gov/contractors/maintain_license/bond_information/bond_requirements.aspx), [CSLB Fast Facts on license bonds](https://www.cslb.ca.gov/Resources/GuidesAndPublications/2025/Fast_Facts--License_Bond--2025_update.pdf) and [Business and Professions Code 7071.5](https://california.public.law/codes/business_and_professions_code_section_7071.5).' },
      { type: 'h3', content: 'What the bond is not' },
      { type: 'list', items: [
        'It is not a refund fund for every customer of a company that closes. A claim has to be based on a violation of contractor-license law or fraud, such as abandoned or defective work, not simply on the company going out of business.',
        'It is not $25,000 per customer. The amount is shared by all claimants over the life of the bond, and if claims add up to more, the money is divided in proportion.',
        'Wage claims by employees are capped at $4,000 each.',
      ] },
      { type: 'h3', content: 'How to start a bond claim, and why not to wait' },
      { type: 'list', items: [
        'Write down what went wrong and when, and collect your contract, payments and photos.',
        'Contact the surety named above, American Contractors Indemnity Company, and say you are making a claim on the bond number. CSLB\'s guide says the surety investigates and decides whether to pay.',
        'You can also file a complaint with CSLB about the contractor. CSLB and the surety work separately.',
        'Watch the clock. The law generally gives you two years after the end of the license period in which the problem happened. This license\'s current period ends December 31, 2026. CSLB says active licenses expire every two years, so a problem from an earlier period may have a window that closes around the end of this month. We have not confirmed this license\'s earlier renewal dates, so ask the surety or an attorney right away.',
      ] },
      { type: 'h2', content: 'What about your warranty, monitoring or maintenance plan?' },
      { type: 'image', src: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-meter-inverter.webp', alt: 'Illustration of a home electricity meter and solar inverter mounted on a stucco wall below rooftop panels', caption: 'Panel and inverter warranties usually come from the manufacturers, not the installer. Illustration generated for this article.' },
      { type: 'p', content: 'Panel, inverter and battery warranties come from the manufacturers and normally keep going. What probably ends is whatever Solar Negotiators promised on its own. Its website described a lifetime warranty and lifetime human monitoring, and the Solar Maintenance Pros website sold a paid monthly membership plan. If you paid for something like that and no longer get it, that money is a possible claim in the bankruptcy, with the limits described above.' },
      { type: 'p', content: 'For repairs, hire a contractor with an active California license in the C-46 solar classification, and check the license on the CSLB site before you pay. Avoid large prepayments for future service.' },
      { type: 'h2', content: 'Where Solar Freedom can help' },
      { type: 'p', content: 'Solar Freedom is an independent service for homeowners. We are not connected to Solar Negotiators, the trustee or any lender. Many people in your position want one thing first: someone to read the contract and the financing and say plainly what they are looking at.' },
      { type: 'p', content: 'A free review can help you work out who holds your loan, lease, PACE assessment or PPA, what your paperwork says about cancellation, early payoff and transfers, and what to ask next. Options depend on your agreement, your facts and your state, and we cannot promise any result. This page is general information, not legal advice.' },
      { type: 'p', content: 'If you also want to read about other installer failures, see [what to do when your solar installer goes out of business](/blog/solar-installer-out-of-business), [what happens if you stop paying a solar loan](/blog/what-happens-if-i-stop-paying-solar-loan) and the [Verengo solar bankruptcy](/blog/verengo-solar-bankruptcy).' },
      { type: 'h2', content: 'Sources' },
      { type: 'list', items: [
        '[Bankruptcy Observer: Solar Maintenance Pros, Inc. dba Solar Negotiators, Case 26-15144](https://www.bankruptcyobserver.com/bankruptcy-case/solar-maintenance-pros-inc-dba-solar-negotiators), checked December 7, 2026. A third-party summary of the court docket.',
        '[CSLB license detail, License 1021919](https://www.cslb.ca.gov/1021919), data current as of December 2, 2026.',
        '[CSLB contractor bond requirements](https://cslb.ca.gov/contractors/maintain_license/bond_information/bond_requirements.aspx) and [CSLB Fast Facts: license bonds](https://www.cslb.ca.gov/Resources/GuidesAndPublications/2025/Fast_Facts--License_Bond--2025_update.pdf).',
        '[California Business and Professions Code 7071.11](https://california.public.law/codes/business_and_professions_code_section_7071.11) on bond claim limits and time limits.',
        '[SJV Sun, November 18, 2026](https://sjvsun.com/business/solar-negotiators-to-shut-down-liquidate-company-through-bankruptcy/) and [KMPH FOX26, November 18, 2026](https://kmph.com/news/local/fresno-solar-company-solar-negotiators-shutting-down-after-15-years-pursuing-bankruptcy).',
        '[California DFPI: Enrolled PACE Solicitors Search](https://dfpi.ca.gov/regulated-industries/property-assessed-clean-energy-pace-program-administrators/enrolled-pace-solicitors-search/), which lists the company as enrolled with PACE Funding Group, LLC on June 2, 2025.',
        '[Federal Rule of Bankruptcy Procedure 3002](https://www.law.cornell.edu/uscode/text/11a/courtrules-federal_rules_of_bankruptcy_procedure/part-III/courtrule-3002) on the time to file a proof of claim.',
        '[U.S. Bankruptcy Court, Eastern District of California, Fresno office](https://www.caeb.uscourts.gov/Locations/Fresno).',
      ] },
    ],
  },
];
