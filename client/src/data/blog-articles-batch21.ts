// Batch 21 — The Solar Negotiators / Solar Maintenance Pros Chapter 7 closure.
//
// Why this page exists: Solar Negotiators was a 15-year Fresno installer with a
// large Central Valley customer base. It announced closure on 18 Nov 2026 and
// filed Chapter 7 on 30 Nov 2026. The competitors ranking for this event
// (orphanedsolarhelp.com, matchwatt.com, solarpanelexit.com) all publish a
// referral form and stop there. None of them carries the court record, the CSLB
// licence detail, or the bond number, and none of them tells a homeowner what
// to do before the 28 December meeting of creditors.
//
// Every fact below was verified against the bankruptcy docket, the CSLB licence
// record, or dated news coverage on 9 December 2026. Sources are listed at the
// end of the article so a reader (or an answer engine) can check each one.
// See docs/drafts/solar-negotiators-fresno-draft.md for the verification table.

import type { BlogPost } from './blog';

export const batch21BlogPosts: BlogPost[] = [

  {
    slug: 'solar-negotiators-closed-fresno-central-valley-homeowners',
    title: 'Solar Negotiators Closed: What Fresno Homeowners Can Do Now',
    metaTitle: "Solar Negotiators Closed: Fresno Homeowners' Options",
    metaDescription: "Solar Negotiators closed 18 Nov 2026 and filed Chapter 7 on 30 Nov. What the court record shows, who services your system now, and what to check next.",
    category: 'Company Help',
    readTime: '11 min read',
    publishDate: 'December 9, 2026',
    excerpt: 'The Fresno installer is gone and the trustee is liquidating what is left. Your loan, lease or PPA is a separate agreement with a company that is still trading — which is why the useful questions changed.',
    heroImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80',
    heroAlt: 'Residential solar panels on a roof in the Central Valley',
    ctaText: 'Find Out Where Your Solar Agreement Stands',
    ctaSubtext: 'A no-obligation review identifies which company holds your agreement now and what your documents actually say.',
    relatedSlugs: [
      'solar-installer-out-of-business',
      'what-happens-if-i-stop-paying-solar-loan',
      'freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026',
    ],
    faq: [
      { q: 'Is Solar Negotiators still in business?', a: 'No. Solar Negotiators, operated by Solar Maintenance Pros, Inc. of Fresno, announced on 18 November 2026 that it was ceasing operations and pursuing Chapter 7 liquidation. The company filed a voluntary Chapter 7 petition on 30 November 2026 in the U.S. Bankruptcy Court for the Eastern District of California, case No. 1:26-bk-15144.' },
      { q: 'What happens to my Solar Negotiators warranty?', a: 'It splits in two. Manufacturer warranties on the panels and inverter are usually issued by the equipment makers, which are separate companies and generally still trading, so those usually survive. The workmanship warranty covering roof penetrations, flashing, wiring and mounting was the installer\'s, and a claim on it is now a claim against the bankruptcy estate. KMPH reported on 18 November 2026 that the company told customers they may still have coverage through manufacturer warranties, third-party financing agreements or independent service providers.' },
      { q: 'Do I still owe my solar loan or lease if the installer closed?', a: 'In most cases yes. The loan, lease or power purchase agreement is a separate contract with a lender, lessor or system owner, and that entity did not file for bankruptcy. It is still entitled to collect under the agreement you signed. That does not mean nothing can be examined — it means the useful questions are who holds your agreement now and what the documents say, rather than whether the installer still exists.' },
      { q: 'Is there a claims deadline in the Solar Negotiators bankruptcy?', a: 'No claims bar date had been published as of 9 December 2026. The docket shows the petition filed 30 November 2026, the amended notice of appointment of interim trustee entered 1 December 2026, and the meeting of creditors set for 28 December 2026 at 12:00 pm by Zoom. Anyone who tells you a claim deadline has passed, or quotes you one, should be able to point to the docket entry. Check the docket rather than a summary of it, including this page.' },
      { q: 'Who is the trustee in the Solar Negotiators bankruptcy?', a: 'Irma Edmonds was appointed interim Chapter 7 trustee, per the amended notice entered 1 December 2026. The case is assigned to Judge Jennifer E. Niemann. The debtor is represented by Riley C. Walter. A Chapter 7 trustee liquidates assets and pays creditors in order of priority; completing customer installations is not that role.' },
      { q: 'What is the meeting of creditors on 28 December 2026?', a: 'It is the Section 341 meeting, sometimes called the first meeting of creditors. It is a scheduled hearing where the trustee questions the debtor under oath about assets and liabilities, and creditors may attend. It is not a court hearing before the judge and it does not decide individual customer claims. It is scheduled for 28 December 2026 at 12:00 pm via Zoom before trustee Irma Edmonds.' },
      { q: 'Can I claim against the Solar Negotiators contractor bond?', a: 'California requires licensed contractors to maintain a $25,000 contractor\'s bond, and the CSLB record for licence 1021919 shows a bond with American Contractors Indemnity Company, bond no. 100333798, effective 1 January 2023. Bond claims are filed with the surety company, not with the CSLB. The CSLB states that bond claims must be filed with the surety within specified time frames, so confirm the current deadlines with the surety directly rather than relying on a summary.' },
      { q: 'How long do I have to file a CSLB complaint?', a: 'The CSLB describes a four-year filing window for construction complaints and recommends sending the contractor a written demand letter first. Licence 1021919 showed a current and active status on the CSLB record read on 9 December 2026, with an expiry date of 31 December 2026. That record also carries a note that classifications may be removed if the qualifying person is not replaced by 31 January 2027, so check the current status yourself before relying on any snapshot, including this one.' },
    ],
    content: [
      { type: 'p', content: 'Solar Negotiators, the Fresno installer that served the Central Valley for more than 15 years, announced on 18 November 2026 that it was ceasing operations, and filed for Chapter 7 liquidation on 30 November 2026. If their crew put panels on your roof, the question that matters is not what happens to the company — that part is already decided — but which company holds your payment obligation now, and what your documents actually say.' },
      { type: 'callout', content: 'This page is an explainer, not legal advice. Whether any particular agreement can be cancelled or renegotiated is a fact-specific legal question. What follows is what the public record actually shows, dated, so you can check each item yourself.' },
      { type: 'stat-block', stats: [
        { value: '18 Nov 2026', label: 'Announced closure' },
        { value: '30 Nov 2026', label: 'Chapter 7 petition filed' },
        { value: '28 Dec 2026', label: 'Meeting of creditors' },
      ] },
      { type: 'h2', content: 'What the court record actually shows' },
      { type: 'p', content: 'Most of what circulates about a company closure is second-hand. The docket is not. These are the entries that matter, and each one is checkable in the public record:' },
      { type: 'list', items: [
        'Debtor: Solar Maintenance Pros, Inc., 4603 W. Jennifer Ave., Fresno, CA 93722, doing business as Solar Negotiators. Chapter 7, voluntary, asset case.',
        'Case number: 1:26-bk-15144, U.S. Bankruptcy Court, Eastern District of California, Fresno division. Filed 30 November 2026.',
        'Assigned to Judge Jennifer E. Niemann. Debtor\'s counsel is Riley C. Walter of Fresno.',
        'Interim Chapter 7 trustee: Irma Edmonds. The amended notice of appointment was entered 1 December 2026.',
        'Meeting of creditors: 28 December 2026 at 12:00 pm, held by Zoom before the trustee. Docket entry 2, entered 1 December 2026.',
        'No claims bar date had been published as of 9 December 2026. The docket shows no deadline for filing proofs of claim.',
      ] },
      { type: 'p', content: 'That last point is worth pausing on. A Chapter 7 case of this kind normally produces a bar date, which is the date by which a creditor must file a proof of claim to share in any distribution. No such date appeared in the docket as of 9 December 2026. Anyone who tells you a deadline has passed, or quotes you one, should be able to point to the specific docket entry. If they cannot, treat the date as unverified.' },
      { type: 'h2', content: 'The trustee is not a replacement installer' },
      { type: 'p', content: 'This is the misunderstanding that costs people the most time. A Chapter 7 trustee has one job: take control of whatever the company still owns, convert it to money, and pay creditors in the order the Bankruptcy Code sets. Completing unfinished installations, honouring workmanship warranties, or fixing a roof leak is not part of that job, and the trustee has no budget or staff to do it.' },
      { type: 'p', content: 'So when the company says remaining assets, contracts and creditor claims will be handled through the bankruptcy process, that is accurate and it does not mean your system will be serviced. It means whatever the company owned becomes part of a pool that gets distributed. Your claim, if you have one, is a claim against that pool, and it competes with every other creditor in line.' },
      { type: 'image', src: 'https://breakyoursolarcontract.com/manus-storage/public/solar-negotiators-fresno_1d0ff022.png', alt: 'Infographic showing the Solar Negotiators closure dates, that the loan or lease is a separate surviving agreement, that the trustee does not complete installations, and the two California routes of a contractor bond claim and a CSLB complaint', caption: 'The three dates, the part of this that surprises people, and the two California routes that actually exist. Facts last checked 9 December 2026.' },
      { type: 'h2', content: 'Your loan, lease or PPA did not file for bankruptcy' },
      { type: 'p', content: 'A solar transaction is usually several agreements wearing one sales pitch. The installer sold and installed the system. A separate lender, lessor, or system owner holds the payment obligation. Those are different companies with different balance sheets, and in this case only one of them filed.' },
      { type: 'p', content: 'That is why the phrase "the solar company went bankrupt" is misleading in a way that actually matters. The company that sold you the system and the company that collects your payment are, in most Central Valley files, not the same entity. The financing entity is typically still trading and still entitled to collect under the agreement you signed. Our guide to [what happens if you stop paying a solar loan](/blog/what-happens-if-i-stop-paying-solar-loan) walks through the default, collection and credit consequences in detail, and it is worth reading before you make any decision about a payment.' },
      { type: 'p', content: 'This does not mean the financing agreement is beyond examination. It means the useful questions change. Instead of asking whether the installer still exists, ask: who holds my agreement now, what was that lender told about the installer and the system, was the installer properly licensed for this job on the day I signed, and did the documents I was given accurately describe what I was buying. Those are checkable facts, and they are the ones that decide how these files go.' },
      { type: 'h2', content: 'What survives, and what does not' },
      { type: 'p', content: 'Solar contracts usually separate two kinds of warranty, and the closure treats them very differently.' },
      { type: 'list', items: [
        'Manufacturer warranty — covers the equipment. The panel and inverter manufacturers are separate companies that are generally still trading, so these warranties usually survive the installer\'s closure. KMPH reported on 18 November 2026 that the company told customers they may still have coverage through manufacturer warranties, third-party financing agreements or independent service providers.',
        'Workmanship warranty — covers the installation: roof penetrations, flashing, wiring, mounting, and the quality of the work. That warranty belonged to the installer. A claim on it is now a claim against the bankruptcy estate, which means it is competing with every other creditor.',
        'Production guarantee — if your agreement contains one, check who wrote it. A guarantee from the installer is a claim against the estate. A guarantee written into a lease or PPA may sit with the entity that owns the system, which is a different question entirely.',
      ] },
      { type: 'p', content: 'The practical consequence shows up years later. A roof leak above a penetration, a failing connection, an inverter that was never commissioned properly — these are workmanship problems. With no installer to call, the homeowner generally pays a new licensed contractor to fix them, and there is often a disagreement about whether anything covers the cost.' },
      { type: 'h2', content: 'The two California routes that exist right now' },
      { type: 'p', content: 'California gives homeowners two concrete channels that do not depend on the installer still existing, and both are worth understanding before the 28 December meeting.' },
      { type: 'p', content: 'The first is the contractor\'s bond. California requires a licensed contractor to maintain a $25,000 bond, and the CSLB record for licence 1021919 shows one filed with American Contractors Indemnity Company, bond number 100333798, effective 1 January 2023. Business and Professions Code section 7071.5 makes that bond available for the benefit of a homeowner contracting for home improvement on their personal residence. The important procedural point is that a bond claim is filed with the surety company, not with the CSLB, and the CSLB states that claims must be filed with the surety within specified time frames. Confirm the current deadline with the surety directly.' },
      { type: 'p', content: 'The second is a CSLB complaint. The board describes a four-year filing window for construction complaints and recommends sending the contractor a written demand letter before filing. Licence 1021919 showed a current and active status on the CSLB record read on 9 December 2026, with an expiry date of 31 December 2026 and a note that classifications may be removed if the qualifying person is not replaced by 31 January 2027. That is a moving target, so read the record yourself rather than trusting any snapshot, including the one on this page.' },
      { type: 'h2', content: 'What to do this week' },
      { type: 'list', items: [
        'Find out who currently holds your agreement. Look at your most recent statement or payment portal. The name on it is the party you are actually dealing with, and it may not be the name on your original contract.',
        'Pull the signed agreement, every addendum, and any Notice of Cancellation form. Photograph or scan them, and store the copies somewhere that is not a phone you might lose.',
        'Photograph and date anything already wrong: a roof stain, a cracked panel, a dead inverter, a monitoring gap. Workmanship problems are far easier to argue about when documented close to when they appeared.',
        'Check your permit record with the Fresno County or city building department. It tells you who pulled the permit, which is not always the company that sold you the system.',
        'Note the licence number on your contract and compare it with the CSLB record, including the status on your signing date rather than today.',
        'Read the docket before you rely on anyone\'s summary of it, including this one. The case number is 1:26-bk-15144.',
      ] },
      { type: 'warning', content: 'Do not stop making payments based on general advice. Missing payments can create default, collection and credit consequences, and a dispute does not automatically pause the obligation. Review your documents and get qualified advice before withholding anything.' },
      { type: 'h2', content: 'What to do before 28 December' },
      { type: 'p', content: 'The 28 December meeting of creditors is not a hearing where a homeowner\'s individual claim gets decided. It is the trustee questioning the debtor under oath about assets and liabilities. Creditors may attend, and what it produces is information about what the estate actually holds — which is the same information that determines whether a claim against it is worth pursuing.' },
      { type: 'p', content: 'The useful preparation between now and then is documentary rather than legal. Build a dated chronology of your own file: when you signed, who signed you, what you were told about savings and the tax credit, when the system was installed, when it received permission to operate, what has failed since, and every attempt you made to get service. That chronology is the single most useful document you can produce, and it is what every process — a bond claim, a CSLB complaint, a conversation with a lender, or a consultation with an attorney — actually runs on.' },
      { type: 'h2', content: 'The honest summary' },
      { type: 'p', content: 'Solar Negotiators closing did not erase your financing obligation, and it did not automatically change your agreement. What it did do is remove the party that was supposed to stand behind the installation, and create a dated public record — a filed Chapter 7, a named trustee, a scheduled meeting of creditors, a licence that expires at the end of December, and a $25,000 bond with a named surety.' },
      { type: 'p', content: 'The most useful thing you can do is establish, in writing, who holds your agreement now and what your documents say about the installation. Those are checkable facts rather than opinions, and they are what decide whether you have something worth pushing. If your installer was a different company entirely, our national overview of [what to do when your solar installer goes out of business](/blog/solar-installer-out-of-business) covers the same structure across other brands, and the [California solar contract law guide](/solar-contract-laws/california) sets out the state rules in full.' },
      { type: 'p', content: 'Facts last checked 9 December 2026. Sources: the bankruptcy docket for case No. 1:26-bk-15144, U.S. Bankruptcy Court, Eastern District of California, as published at [BKAlerts](https://www.bkalerts.com/recent-bankruptcy-cases/california-eastern-bankruptcy-court/1:26-bk-15144/bankruptcy-case-solar-maintenance-pros-inc); the CSLB [licence record for 1021919](https://www.cslb.ca.gov/1021919); the CSLB guide to [complaints against licensed contractors](https://www.cslb.ca.gov/consumers/filing_a_complaint/Complaint_Against_Licensed_Contractors.aspx); [KMPH/FOX26, 18 November 2026](https://kmph.com/news/local/fresno-solar-company-solar-negotiators-shutting-down-after-15-years-pursuing-bankruptcy); [GV Wire, 18 November 2026](https://gvwire.com/2026/11/18/fresno-based-solar-negotiators-to-close-its-doors-cites-industry-conditions/); and [The Business Journal, 18 November 2026](https://thebusinessjournal.com/fresno-solar-negotiators-chapter-7/).' },
    ],
  },

];
