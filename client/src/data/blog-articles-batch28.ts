// Batch 28 — Question articles (People Also Ask / AEO), theme C continued:
// installer gone, roof work, regulators, the BBB and mechanic's liens.
// Plan reference: docs/seo-sprint-1215/40-hour-plan.md §B items 26–30.
// Drafted 15 December 2026 by Chief (Claude Code sprint). Staged draft:
// Manus publishes in weekly batches.
//
// Format (§B): the title is the exact question; a 40–60 word answer opens the
// body; 3–5 question H2s each answered in the first sentence; a "What you can
// do this week" list; a visible FAQ that matches `faq`; a next-question link;
// the booking block renders automatically after the body.
//
// Sources, each checked 15 December 2026:
//   - PG&E, Getting Started with Solar (PTO documents, 5–10 / 30 business days,
//     do not turn on before written PTO)
//     pge.com/en/clean-energy/solar/getting-started-with-solar.html
//   - SCE NBT/NEM Interconnection Handbook (Oct 2025) (not authorised to
//     energise until the PTO letter; signed final inspection required)
//     sce.com/sites/default/files/custom-files/PDF_Files/NBT-NEM-Handbook-Version_10_WCAG_Oct2025_ADA.pdf
//   - CPUC, California Solar Consumer Protection Guide page (Version 4 required
//     in interconnection applications for contracts signed on/after 15 Dec 2026;
//     CSLB oversees contractor issues; DFPI oversees PACE; 10% escalation cap)
//     cpuc.ca.gov/.../customer-generation/california-solar-consumer-protection-guide
//   - CPUC, File a Complaint (utility complaints; informal and formal routes)
//     cpuc.ca.gov/consumer-support/file-a-complaint
//   - FTC, Solar Power for Your Home (Apr 2022) (ask what happens if the roof
//     needs repair after install; who pays maintenance and repairs; lease
//     removal at end of term; report to ReportFraud.ftc.gov and state AG)
//     consumer.ftc.gov/articles/solar-power-your-home
//   - U.S. DOE, Homeowner's Guide to Solar (updated 15 May 2026) (consider roof
//     age and how long until it needs replacement)
//     energy.gov/eere/solar/homeowners-guide-going-solar
//   - BBB, How BBB Complaints Are Handled (2 business days; 10–15 calendar
//     days; generally closed within 30 days; shown for 3 years; cannot act as a
//     collection agency; non-accredited cooperation is voluntary)
//     bbb.org/process-of-complaints-and-reviews/complaints
//   - FTC, ReportFraud.ftc.gov FAQ (the FTC cannot resolve individual reports;
//     reports feed law-enforcement investigations)
//   - CSLB, A Homeowner's Guide to Preventing Mechanics Liens (20-day
//     preliminary notice; 90 days to record; 90 days to sue to foreclose;
//     15 days to record a notice of completion; 60/30 days after it; releases;
//     petition under Civil Code 8480–8488; fees under 8488)
//     cslb.ca.gov/Resources/GuidesAndPublications/HomeownersGuideToPreventingMechanicsLiens.pdf
//
// GOVERNANCE: no outcome claims, no "you can cancel", never "stop payments" or
// "stop paying", no free-letter promise. State-specific rules are stated for
// California only, because that is the only state sourced here. Everything
// else is framed as "check your own state / your own contract".

import type { BlogPost } from './blog';

export const batch28BlogPosts: BlogPost[] = [

  // ── 26 ────────────────────────────────────────────────────────────────────
  {
    slug: 'can-i-get-pto-if-my-solar-installer-disappeared',
    title: 'Can I get permission to operate (PTO) if my installer disappeared?',
    metaTitle: 'Can I get permission to operate (PTO) if my installer disappeared?',
    metaDescription: 'Usually yes, but the paperwork has to be finished first. Who issues PTO, what the utility needs, and how to get it moving without your installer.',
    category: 'Installer Problems',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Permission to operate comes from your utility, not your installer, so a missing installer does not end the process. What stalls it is unfinished paperwork: the final inspection, the interconnection application and the line diagram. Here is how to find out what is missing and who can finish it.',
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-meter-inverter.webp',
    heroAlt: 'A home electricity meter and solar inverter mounted on a stucco wall beneath rooftop solar panels',
    heroCredential: "Checked against PG&E, SCE and CPUC publications, last checked 15 December 2026. General information, not legal advice.",
    ctaText: 'Get Help Working Out What Your PTO Is Missing',
    ctaSubtext: 'A free 15-minute review looks at your permit, your utility status and your financing, and tells you plainly what the next step is.',
    content: [
      {
        type: 'p',
        content: 'Usually, yes. Permission to operate (PTO) is issued by your electric utility, not by your installer, so the installer disappearing does not cancel it. What it does is leave the paperwork unfinished. The utility still needs a passed final inspection and a complete interconnection application, and someone has to finish both before you can switch the system on.',
      },
      {
        type: 'p',
        content: 'This page explains what PTO is, what the utility needs to issue it, how to find out exactly where your job stalled, and what to do this week. The utility examples are from PG&E and Southern California Edison because they publish their requirements clearly; your own utility will have its own version, and it is worth asking them directly.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '3', label: 'Documents PG&E needs for PTO: application, line diagram, final permit' },
          { value: '5–10', label: 'Business days PG&E says PTO typically takes once paperwork is in' },
          { value: '30', label: 'Business days, the maximum PG&E states' },
        ],
      },
      { type: 'h2', content: 'Who actually gives permission to operate?' },
      {
        type: 'p',
        content: 'Your utility gives it, in writing, after it approves the interconnection paperwork. PG&E tells customers not to turn a system on until PG&E gives "official written permission to operate it." Southern California Edison says the same thing more bluntly: the customer is not authorised to energise the system until SCE issues a Permission to Operate letter.',
      },
      {
        type: 'p',
        content: 'That matters when an installer vanishes, because it means the decision you are waiting for sits with a regulated utility that is still answering its phones. The installer was only ever the one filling in the forms.',
      },
      {
        type: 'warning',
        content: 'Do not switch the system on yourself to "test it" while you wait. Both utilities above say the system must not be energised before written PTO, and PG&E explains why: a system feeding into the grid without the utility knowing can create a safety hazard for line workers.',
      },
      { type: 'h2', content: 'What does the utility need before it issues PTO?' },
      {
        type: 'p',
        content: 'It needs a complete interconnection application, a single-line diagram of the system and proof that the system passed its local building inspection. PG&E lists exactly those three documents, and says the final building permit requires the system to pass city or county inspections for safety and code compliance. SCE treats an application as complete once it has the signed interconnection agreement, the application, the single-line diagram and the signed final inspection.',
      },
      {
        type: 'p',
        content: 'So when an installer disappears, the job has almost always stalled at one of two points: the final inspection was never booked or never passed, or the interconnection application was never submitted or never corrected. PG&E notes that an application with a deficiency cannot move forward until the correction is made, and the correction notice goes to the contact listed on the application, which may be the installer who is no longer answering.',
      },
      { type: 'h2', content: 'How do I find out where my job stalled?' },
      {
        type: 'p',
        content: 'Call two offices: your city or county building department, and your utility\'s interconnection team. The building department can tell you whether a permit was pulled for your address and whether the final inspection passed. The utility can tell you whether an interconnection application exists for your account, what status it is in, and what it is waiting for.',
      },
      {
        type: 'p',
        content: 'Ask each of them the same plain question: "What is still missing, and who is allowed to submit it?" Write down the name of the person you spoke to, the date and the answer. Those notes become the record you will need if this turns into a complaint, a warranty claim or a conversation with your lender.',
      },
      { type: 'h2', content: 'Can a different contractor finish the paperwork?' },
      {
        type: 'p',
        content: 'Often, yes, but your utility and your building department set the rules for that, so ask them first. A new licensed contractor may need to take over the permit, re-inspect the work, fix anything that fails, and be added as the contact on the interconnection application. Expect to pay for that work unless your contract, a warranty or a bond covers it.',
      },
      {
        type: 'p',
        content: 'If you lease the system or have a power purchase agreement, you do not own the equipment, and the company that does own it is your first call; finishing the system is normally its problem. If you bought the system with a loan, the lender did not install anything, but it should still be told in writing that the system is not operating. Do not make any decision about your loan payments without first understanding the consequences; [what happens if you fall behind on a solar loan](/blog/what-happens-if-i-stop-paying-solar-loan) explains them plainly.',
      },
      {
        type: 'p',
        content: 'In California, an installer that closed with work unfinished may also leave a route through its licence bond. [How a CSLB bond claim works, and its deadline](/blog/cslb-bond-claim-solar-contractor-california) explains who the claim goes to and why the clock runs from the licence date.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Call your building department and ask whether a permit exists for your address and whether the final inspection passed.',
          'Call your utility\'s interconnection team and ask whether an application exists, what its status is and what it is missing.',
          'Gather your contract, permit number, any inspection card, the system design or line diagram, and every message from the installer.',
          'Look up the installer\'s licence with your state licensing board and note its status and any bond details.',
          'Tell your lender or leasing company, in writing, that the system does not have PTO, and keep a copy.',
          'Get a written quote from a licensed contractor for finishing the permit and interconnection, so you know the real cost.',
        ],
      },
      { type: 'h2', content: 'The next question most people have' },
      {
        type: 'p',
        content: 'When an installer disappears mid-job, the people it owed money to, such as subcontractors and suppliers, do not disappear with it. [Can a solar contractor put a mechanic\'s lien on my house?](/blog/can-a-solar-installer-put-a-mechanics-lien-on-my-house) explains that risk and how to check for it. If you would rather see the whole process laid out first, [how our case review works](/how-it-works) shows what we look at.',
      },
      {
        type: 'callout',
        content: 'If you are stuck between a utility, a building department and a lender who all point at each other, that is the conversation to have. A free 15-minute case review looks at where your system stalled and what your contract and financing say, and tells you plainly what the realistic options are. No obligation.',
      },
    ],
    relatedSlugs: [
      'solar-installer-out-of-business',
      'can-a-solar-installer-put-a-mechanics-lien-on-my-house',
      'cslb-bond-claim-solar-contractor-california',
      'can-i-complain-to-state-utility-commission-about-solar-company',
    ],
    faq: [
      {
        q: 'Who issues permission to operate for solar panels?',
        a: 'Your electric utility issues it, in writing, after approving the interconnection paperwork. The installer usually submits the paperwork, but the permission itself comes from the utility.',
      },
      {
        q: 'Can I get PTO if my solar company went out of business?',
        a: 'Usually, yes, if the remaining steps are finished. The utility still needs a complete interconnection application, a line diagram and a passed final inspection. Ask your utility and your building department what is missing and who is allowed to submit it.',
      },
      {
        q: 'How long does PTO take once the paperwork is complete?',
        a: 'It depends on the utility. PG&E says PTO typically takes 5 to 10 business days once it has the paperwork, up to a maximum of 30 business days.',
      },
      {
        q: 'Can I turn my solar system on before I get PTO?',
        a: 'No. PG&E and SCE both say the system must not be energised until the utility issues written permission to operate, because an unapproved system feeding the grid can create a safety hazard.',
      },
      {
        q: 'Can a new contractor finish my interconnection?',
        a: 'Often, yes, subject to your utility\'s and your building department\'s rules. A new licensed contractor may need to take over the permit, re-inspect the work and be added as the contact on the application. Ask both offices before hiring anyone.',
      },
    ],
  },

  // ── 27 ────────────────────────────────────────────────────────────────────
  {
    slug: 'who-pays-to-remove-and-reinstall-solar-panels-for-new-roof',
    title: 'Who pays to remove and reinstall solar panels for a new roof?',
    metaTitle: 'Who pays to remove and reinstall solar panels for a new roof?',
    metaDescription: 'Usually the homeowner, unless your contract, a warranty or the system owner covers it. Where to look in your paperwork before you book the roofer.',
    category: 'Contract Terms',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'There is no single rule. If you own the system, the cost is usually yours unless a warranty or your contract covers it. If you lease or have a PPA, the company that owns the panels normally has to be involved, and your agreement says who pays. Here is where to look before the roofer arrives.',
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-hero.webp',
    heroAlt: 'A single-storey home with rooftop solar panels at sunset',
    heroCredential: "Checked against FTC and U.S. Department of Energy consumer guidance, last checked 15 December 2026. General information, not legal advice.",
    ctaText: 'Have Your Contract Checked Before You Book the Roofer',
    ctaSubtext: 'A free 15-minute review reads what your agreement says about removal, reinstallation and warranties, and tells you plainly where you stand.',
    content: [
      {
        type: 'p',
        content: 'Usually the homeowner pays, unless something in your paperwork says otherwise. If you own the system, the cost is normally yours unless a roof or workmanship warranty covers the problem. If you lease or have a power purchase agreement, the company that owns the panels must normally be involved, and your agreement sets who pays and who does the work.',
      },
      {
        type: 'p',
        content: 'Federal consumer guidance treats this as a question to settle before you sign. The FTC tells homeowners comparing solar offers to ask "what happens if you need to repair your roof after the system is installed," and to check who pays for maintenance and repairs. If you are reading this after signing, the answer is in documents you already have.',
      },
      {
        type: 'image',
        src: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
        alt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
        caption: 'The answer to "who pays" is almost always written into the contract, the warranty or the lease. Read those before you book the roofer.',
      },
      { type: 'h2', content: 'Does it matter whether I own or lease the panels?' },
      {
        type: 'p',
        content: 'Yes, it matters more than anything else. If you bought the system with cash or a loan, you own the equipment, so arranging and paying for the removal is normally your job. If you lease or have a PPA, a company still owns the panels on your roof, and your agreement will usually say whether you need its permission, whether it must do the work itself, and what it charges.',
      },
      {
        type: 'p',
        content: 'Do not let a roofer or a third-party crew touch leased or PPA equipment until you have read that clause and, where the agreement requires it, told the owner in writing. Moving the equipment without following the agreement can create a dispute over damage and warranties that is far more expensive than the removal itself.',
      },
      { type: 'h2', content: 'Will a warranty cover the cost?' },
      {
        type: 'p',
        content: 'Only if the reason for the roof work is something the warranty covers. A workmanship or roof-penetration warranty from the installer may cover leaks caused by the installation itself. It is unlikely to cover a roof that has simply reached the end of its life, because that is not a defect in the solar work.',
      },
      {
        type: 'p',
        content: 'Read three things in the warranty: what it covers, how long it lasts, and what voids it. Many warranties set conditions on who may remove or reinstall the equipment. If the installer has since gone out of business, its own workmanship warranty may be hard to enforce, while the panel and inverter manufacturers\' warranties are separate and may still apply.',
      },
      { type: 'h2', content: 'What should be in a removal and reinstall quote?' },
      {
        type: 'p',
        content: 'A complete quote covers taking the system down, storing it safely, reinstalling it, and getting it inspected and back online, all in writing. Ask whether a permit is needed in your city or county, because reinstalling electrical equipment can require one, and ask who will deal with the utility if the system has to be reconnected.',
      },
      {
        type: 'list',
        items: [
          'Removal, labelling and safe storage of panels, racking and wiring.',
          'Reinstallation, including new flashing or roof penetrations where needed.',
          'Any permit and inspection your building department requires.',
          'Who is responsible if a panel or inverter is damaged during the work.',
          'A written workmanship warranty on the reinstallation itself.',
        ],
      },
      { type: 'h2', content: 'Can I plan for this before it happens?' },
      {
        type: 'p',
        content: 'Yes, and the Department of Energy\'s homeowner guide says to: it tells homeowners to consider the age of their roof and how long until it will need replacement before going solar. If your roof is already old and you have not signed yet, replacing it first can avoid paying for removal and reinstallation later.',
      },
      {
        type: 'p',
        content: 'If you are selling the house, the same paperwork controls what a buyer will ask about. [Selling a house with solar panels](/blog/sell-house-with-solar-panels) walks through the documents buyers and lenders want to see.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Find out whether you own, lease or have a PPA. Your monthly statement and the first page of your agreement will say.',
          'Read the agreement for clauses on roof work, removal, reinstallation, alterations and notice to the system owner.',
          'Read every warranty you have: installer workmanship, roof penetration, panel and inverter.',
          'If you lease or have a PPA, ask the system owner in writing how removal works and what it charges.',
          'Get at least two written removal-and-reinstall quotes from licensed contractors, with permit and damage terms spelled out.',
          'Photograph the system and the roof before any work starts.',
        ],
      },
      { type: 'h2', content: 'The next question most people have' },
      {
        type: 'p',
        content: 'If the company that installed your panels has closed, the next worry is who stands behind the work at all. [What to do when your solar installer goes out of business](/blog/solar-installer-out-of-business) covers warranties, servicing and your financing in that situation. To see what a review of your own paperwork involves, read [how it works](/how-it-works).',
      },
      {
        type: 'callout',
        content: 'Contracts handle roof work very differently, and the clause that matters is often buried. A free 15-minute case review reads what your agreement and warranties actually say about removal and reinstallation, and tells you plainly where you stand. No obligation.',
      },
    ],
    relatedSlugs: [
      'solar-installer-out-of-business',
      'can-i-get-pto-if-my-solar-installer-disappeared',
      'solar-loan-document-checklist',
      'sell-house-with-solar-panels',
    ],
    faq: [
      {
        q: 'Who pays to remove solar panels for a roof replacement?',
        a: 'Usually the homeowner, unless the contract, a warranty or the system owner covers it. If you own the system the cost is normally yours. If you lease or have a PPA, your agreement sets who pays and who does the work.',
      },
      {
        q: 'Does a solar warranty cover removing panels for a new roof?',
        a: 'Only if the roof work is needed because of something the warranty covers, such as a leak caused by the installation. A roof that has simply worn out is not usually a defect in the solar work. Read what your warranty covers and what voids it.',
      },
      {
        q: 'Can my roofer remove leased solar panels?',
        a: 'Check your lease or PPA first. A company still owns the equipment, and the agreement usually says whether you need its permission and whether it must do the work itself. Tell the system owner in writing before anyone touches the panels.',
      },
      {
        q: 'Do I need a permit to reinstall solar panels?',
        a: 'It depends on your city or county. Reinstalling electrical equipment can require a permit and inspection, so ask your building department before the work starts.',
      },
      {
        q: 'Should I replace my roof before installing solar?',
        a: 'It is worth considering. The U.S. Department of Energy\'s homeowner guide says to consider the age of your roof and how long until it needs replacement before going solar.',
      },
    ],
  },

  // ── 28 ────────────────────────────────────────────────────────────────────
  {
    slug: 'can-i-complain-to-state-utility-commission-about-solar-company',
    title: 'Can I complain to my state utility commission about a solar company?',
    metaTitle: 'Can I complain to my state utility commission about a solar company?',
    metaDescription: 'Sometimes, but utility commissions mainly regulate utilities, not installers. When the commission is the right office, and where else to file.',
    category: 'Complaints & Regulators',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Utility commissions mostly regulate utilities, not solar installers, so a complaint about a salesperson or an installer usually belongs with the contractor licensing board or the attorney general. The commission is the right office when the problem is the utility itself: interconnection, permission to operate or billing.',
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: "Checked against CPUC and CSLB publications, last checked 15 December 2026. General information, not legal advice.",
    ctaText: 'Find Out Which Office Fits Your Problem',
    ctaSubtext: 'A free 15-minute review looks at what went wrong and who regulates each part of it, and tells you plainly where a complaint is worth filing.',
    content: [
      {
        type: 'p',
        content: 'Sometimes, but it is often the wrong office. State utility commissions mainly regulate utilities, not solar installers. If your problem is with the utility, such as interconnection, permission to operate or billing, the commission is the right place. If it is the installer\'s workmanship, sales promises or licence, the contractor licensing board or attorney general usually is.',
      },
      {
        type: 'p',
        content: 'Filing with the wrong office costs weeks, so it is worth sorting the problem first. This page shows how to split a solar problem into its parts, which office handles each part, and how California divides the work, because California publishes the clearest map. Other states differ, so check your own commission\'s complaint page before filing.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: 'CSLB', label: 'California office the CPUC names for contractor issues' },
          { value: 'DFPI', label: 'California office for PACE financing' },
          { value: 'CPUC', label: 'California office for complaints about the utility' },
        ],
      },
      { type: 'h2', content: 'What does a utility commission actually handle?' },
      {
        type: 'p',
        content: 'It handles complaints about the regulated utility. The California Public Utilities Commission says it "can help you file a complaint against a utility," and that if you cannot resolve a problem with the utility\'s customer service you may file an informal complaint. It also runs a formal complaint procedure, through which it says it "can order your utility to take corrective action."',
      },
      {
        type: 'p',
        content: 'For a solar homeowner, that makes the commission the right office for problems that sit with the utility: an interconnection application that has stalled at the utility, a [delayed permission to operate](/blog/can-i-get-pto-if-my-solar-installer-disappeared) once your paperwork is complete, or a bill or credit that does not match your solar tariff.',
      },
      { type: 'h2', content: 'Who handles complaints about the solar company itself?' },
      {
        type: 'p',
        content: 'In California, the Contractors State License Board does, for contractor issues. The CPUC\'s own Solar Consumer Protection Guide page says the CSLB oversees contractor issues, gives its line as 800-321-CSLB (2752), and says to report providers who refuse to cancel a contract or who lack a valid licence. It names the Department of Financial Protection and Innovation for PACE financing.',
      },
      {
        type: 'p',
        content: 'Deceptive sales practices generally belong with your state attorney general and the FTC, and problems with a solar loan servicer belong with the CFPB. [How to file a complaint against a solar company](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) walks through those routes step by step.',
      },
      {
        type: 'callout',
        content: 'A useful California detail: the CPUC says interconnection applications for solar contracts signed on or after 15 December 2026 must include Version 4 of the California Solar Consumer Protection Guide, and recommends that providers hand the guide out at first contact. If you were never shown it, note that in your records.',
      },
      { type: 'h2', content: 'How do I split my problem between offices?' },
      {
        type: 'p',
        content: 'Write one line for each thing that went wrong, then put the office next to it. Most solar disputes turn out to be three or four separate problems, and each has its own regulator.',
      },
      {
        type: 'list',
        items: [
          'The utility will not connect the system, or permission to operate is stuck once the paperwork is complete: the utility commission.',
          'The installation is defective, unfinished or the contractor is unlicensed: the contractor licensing board (CSLB in California).',
          'The salesperson misrepresented savings, terms or who you were signing with: the state attorney general and the FTC.',
          'The loan servicer is mishandling payments, disputes or records: the CFPB.',
          'PACE financing on your property tax bill (California): the DFPI.',
        ],
      },
      { type: 'h2', content: 'Will a utility commission complaint get my money back?' },
      {
        type: 'p',
        content: 'Do not expect it to. The CPUC describes its formal process as a way to order the utility to take corrective action, which is about fixing what the utility is doing, not compensating you for an installer\'s conduct. Money claims against an installer run through other routes, such as a contractor licence bond in California, small claims court, or a private claim.',
      },
      {
        type: 'p',
        content: 'That is why the order matters. File with the commission for the utility part, and with the licensing board and attorney general for the installer part, at the same time. [How a CSLB bond claim works](/blog/cslb-bond-claim-solar-contractor-california) explains the bond route and its deadline.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Write a one-page timeline: contract date, install date, inspection, interconnection, every promise made and every problem since.',
          'Split the problems into utility, installer, sales and financing, using the list above.',
          'Contact the utility\'s customer service first about any utility problem, and note the date and reference number.',
          'If the utility does not resolve it, file an informal complaint with your state utility commission.',
          'File the installer problems with your contractor licensing board and the sales problems with your attorney general.',
          'Keep copies of everything you send and every reply.',
        ],
      },
      { type: 'h2', content: 'The next question most people have' },
      {
        type: 'p',
        content: 'Many homeowners also wonder whether a Better Business Bureau complaint is worth the time. [Does a BBB complaint actually help with a solar company?](/blog/does-a-bbb-complaint-help-with-a-solar-company) explains what the BBB does and does not do. To see how we help people sort these routes, read [how it works](/how-it-works).',
      },
      {
        type: 'callout',
        content: 'If you are not sure which part of your problem belongs where, that is the conversation. A free 15-minute case review sorts what went wrong into the right offices and tells you plainly which complaints are worth filing. No obligation.',
      },
    ],
    relatedSlugs: [
      'how-to-file-a-complaint-against-solar-company-attorney-general',
      'can-i-get-pto-if-my-solar-installer-disappeared',
      'does-a-bbb-complaint-help-with-a-solar-company',
      'cslb-bond-claim-solar-contractor-california',
    ],
    faq: [
      {
        q: 'Does the utility commission regulate solar companies?',
        a: 'Mostly not. State utility commissions mainly regulate utilities. In California, the CPUC\'s solar guide page names the Contractors State License Board for contractor issues and the DFPI for PACE financing. Check your own state\'s commission to see what it covers.',
      },
      {
        q: 'When should I complain to the utility commission about solar?',
        a: 'When the problem is with the utility: a stalled interconnection, a delayed permission to operate once your paperwork is complete, or a bill that does not match your solar tariff. Contact the utility\'s customer service first.',
      },
      {
        q: 'Where do I complain about a solar installer in California?',
        a: 'The Contractors State License Board, at 800-321-CSLB (2752) or cslb.ca.gov. The CPUC\'s solar guide page says to report providers who refuse to cancel a contract or who lack a valid licence to the CSLB.',
      },
      {
        q: 'What is the difference between an informal and a formal CPUC complaint?',
        a: 'An informal complaint is the first step when the utility\'s customer service has not resolved your problem. Through the formal complaint procedure, the CPUC says it can order the utility to take corrective action.',
      },
      {
        q: 'Can the utility commission get my money back from a solar company?',
        a: 'Do not expect it to. Commission complaints are about the utility\'s conduct. Money claims against an installer usually run through other routes, such as a contractor bond in California, small claims court or a private claim.',
      },
    ],
  },

  // ── 29 ────────────────────────────────────────────────────────────────────
  {
    slug: 'does-a-bbb-complaint-help-with-a-solar-company',
    title: 'Does a BBB complaint actually help with a solar company?',
    metaTitle: 'Does a BBB complaint actually help with a solar company?',
    metaDescription: 'It can get a response and a public record, but the BBB is not a regulator and cannot make a company pay. When it helps, and what to file alongside it.',
    category: 'Complaints & Regulators',
    readTime: '7 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'A BBB complaint can get your problem in front of someone at the company and leave a public record other homeowners will see. It cannot force a refund or a repair. Here is what happens after you file, when it is worth doing, and which government complaints to file alongside it.',
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: "Checked against BBB and FTC publications, last checked 15 December 2026. General information, not legal advice.",
    ctaText: 'Find Out Which Complaints Are Worth Your Time',
    ctaSubtext: 'A free 15-minute review looks at your contract and what went wrong, and tells you plainly which routes could actually move things.',
    content: [
      {
        type: 'p',
        content: 'It helps, but only in a limited way. A BBB complaint puts your problem in front of someone at the company and leaves a public record that other homeowners will see. The BBB is a private nonprofit, not a government regulator, and it cannot force a refund or a repair. File it alongside government complaints, not instead of them.',
      },
      {
        type: 'p',
        content: 'That limit is not a reason to skip it. The point is to use it for what it does well, and to know what it will not do.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '2', label: 'Business days for the BBB to forward your complaint' },
          { value: '10–15', label: 'Calendar days the business is asked to respond in' },
          { value: '30', label: 'Days within which complaints are generally closed' },
          { value: '3 years', label: 'How long complaints show on the business profile' },
        ],
      },
      { type: 'h2', content: 'What happens after I file a BBB complaint?' },
      {
        type: 'p',
        content: 'The BBB forwards it to the company and asks for a reply. According to the BBB, everything you submit is forwarded to the business within two business days, and the business is asked to respond within 10 to 15 calendar days of filing. If no response arrives, the BBB sends a follow-up and tells you. Complaints are generally closed within 30 days.',
      },
      {
        type: 'p',
        content: 'Complaints appear on the company\'s BBB business profile for three years from the filing date, and once closed, the complaint text may be posted publicly with personal details removed. That public record is a large part of the value.',
      },
      { type: 'h2', content: 'Can the BBB make a solar company fix the problem?' },
      {
        type: 'p',
        content: 'No. The BBB describes no power to order a company to do anything. Its own complaint page says it cannot act as a collection agency, and that for companies that are not BBB Accredited, cooperation is voluntary because they have not committed to respond. Accredited businesses have made that commitment, which is why the accreditation status is worth checking first.',
      },
      {
        type: 'warning',
        content: 'Do not let a BBB complaint be the only thing you file while a deadline runs. Cancellation windows, warranty notice periods and bond-claim deadlines keep running whether or not the company answers the BBB.',
      },
      { type: 'h2', content: 'When is a BBB complaint worth filing?' },
      {
        type: 'p',
        content: 'It is worth filing when the company is still operating and you need someone to engage. It works best for service problems a company can actually fix, such as a missed repair visit, an unanswered warranty claim or a billing error, and for accredited companies that have committed to respond.',
      },
      {
        type: 'p',
        content: 'It is far less useful when the company has closed or filed for bankruptcy, when the dispute is really with your lender, or when you need money back. In those cases, put your energy into the government routes first. [What to do when your solar installer goes out of business](/blog/solar-installer-out-of-business) covers the closed-company case.',
      },
      { type: 'h2', content: 'What should I file alongside it?' },
      {
        type: 'p',
        content: 'File the government complaints that match your problem, because those are the offices with legal powers. The FTC tells homeowners to report solar problems they cannot resolve with the company to ReportFraud.ftc.gov and to their state attorney general. The FTC says it cannot resolve individual reports, but it uses them in law-enforcement investigations.',
      },
      {
        type: 'list',
        items: [
          'Sales misrepresentation or deceptive practices: your state attorney general and ReportFraud.ftc.gov.',
          'Licensing, workmanship or an unfinished job: your state contractor licensing board.',
          'Loan servicing, payment or credit-reporting problems: the CFPB.',
          'Interconnection or utility billing: your state utility commission. [When the utility commission is the right office](/blog/can-i-complain-to-state-utility-commission-about-solar-company) explains how to tell.',
        ],
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Look up the company\'s BBB profile and note whether it is accredited and how it has answered other complaints.',
          'Write your complaint as a short timeline with dates, amounts and the specific fix you are asking for.',
          'Attach your contract, proposal, payment records and key messages, with account numbers partly blacked out.',
          'File the matching government complaints the same week, using the list above.',
          'Diary the BBB response window and any contract or warranty deadlines so neither slips.',
        ],
      },
      { type: 'h2', content: 'The next question most people have' },
      {
        type: 'p',
        content: 'Once you know the BBB is a supporting move, the next step is the complaint with real powers behind it. [How to file a complaint against a solar company with the attorney general](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) walks through it step by step. To see what a review of your own situation involves, read [how it works](/how-it-works).',
      },
      {
        type: 'callout',
        content: 'Filing in the right places, in the right order, is what moves a solar dispute. A free 15-minute case review looks at your contract and what went wrong, and tells you plainly which routes could actually help. No obligation.',
      },
    ],
    relatedSlugs: [
      'how-to-file-a-complaint-against-solar-company-attorney-general',
      'can-i-complain-to-state-utility-commission-about-solar-company',
      'solar-fraud-report-to-attorney-general',
      'solar-installer-out-of-business',
    ],
    faq: [
      {
        q: 'Does filing a BBB complaint against a solar company do anything?',
        a: 'It gets your complaint forwarded to the company with a request to respond, and it leaves a public record on the company\'s BBB profile for three years. It cannot force a refund, repair or contract change.',
      },
      {
        q: 'How long does a solar company have to respond to a BBB complaint?',
        a: 'The BBB asks the business to respond within 10 to 15 calendar days of filing. Complaints are generally closed within 30 days.',
      },
      {
        q: 'Is the BBB a government agency?',
        a: 'No. The BBB is a private nonprofit organisation. It has no power to order a company to act, and it says it cannot act as a collection agency.',
      },
      {
        q: 'Do companies have to answer BBB complaints?',
        a: 'BBB Accredited Businesses have committed to respond. For non-accredited businesses, the BBB says cooperation is voluntary.',
      },
      {
        q: 'Where else should I complain about a solar company?',
        a: 'Your state attorney general and ReportFraud.ftc.gov for sales practices, your contractor licensing board for workmanship or licensing, the CFPB for loan servicing, and your utility commission for interconnection or utility billing.',
      },
    ],
  },

  // ── 30 ────────────────────────────────────────────────────────────────────
  {
    slug: 'can-a-solar-installer-put-a-mechanics-lien-on-my-house',
    title: "Can a solar contractor put a mechanic's lien on my house?",
    metaTitle: "Can a solar contractor put a mechanic's lien on my house?",
    metaDescription: "Yes, if they are unpaid, and so can unpaid subs and suppliers. How liens work, the California deadlines, and how to protect yourself or clear one.",
    category: 'Legal Rights',
    readTime: '9 min read',
    publishDate: 'December 15, 2026',
    excerpt: "Yes. A contractor, subcontractor, worker or supplier who was not paid for improving your home can record a mechanic's lien on it, even if you paid the main contractor in full. The rules are strict and the deadlines are short, which is also how most homeowners protect themselves or get an invalid lien removed.",
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-court-paperwork.webp',
    heroAlt: 'A stack of court paperwork and a clipboard beside a gavel and scales on a courthouse desk',
    heroCredential: "Checked against CSLB's homeowner guide to mechanics liens and the Civil Code sections it cites, last checked 15 December 2026. General information, not legal advice.",
    ctaText: 'Have a Lien or Preliminary Notice Reviewed',
    ctaSubtext: 'A free 15-minute review looks at the notice, the dates and what you have paid, and tells you plainly what it means for you.',
    content: [
      {
        type: 'p',
        content: "Yes. A solar contractor that was not paid can record a mechanic's lien against your home, and so can its unpaid subcontractors, workers and suppliers, even if you paid the contractor in full. The rules are strict and the deadlines are short, so a lien recorded late or without the required notices may be invalid and removable.",
      },
      {
        type: 'p',
        content: "Mechanic's lien law is set by each state. The rules below are California's, taken from the Contractors State License Board's homeowner guide and the Civil Code it cites, because they are clearly published. If you live elsewhere, the shape is often similar but the deadlines differ, so check your own state's statute before relying on any date.",
      },
      {
        type: 'stat-block',
        stats: [
          { value: '20 days', label: 'For a sub or supplier to serve a preliminary notice' },
          { value: '90 days', label: 'To record a lien after completion (California)' },
          { value: '90 days', label: 'To sue to foreclose after recording' },
          { value: '15 days', label: 'For an owner to record a notice of completion' },
        ],
      },
      { type: 'h2', content: "Who can put a mechanic's lien on my house?" },
      {
        type: 'p',
        content: "Anyone who improved the property and was not paid can, in principle. The CSLB lists contractors, subcontractors, laborers and material suppliers. That is the part that surprises people: the CSLB warns that even if you pay your contractor in full, unpaid subcontractors, suppliers and laborers may record liens and sue to foreclose them, and if a court finds a lien valid you could be forced to pay twice.",
      },
      {
        type: 'p',
        content: "With solar, this risk is sharpest when an installer closes or runs short of cash mid-job, because the companies that supplied the panels, racking or electrical work may still be owed money for your project.",
      },
      {
        type: 'p',
        content: "The same habits apply to later work. A contractor you hire afterwards, such as a crew that removes and reinstalls panels for a roof replacement, can have lien rights too if it goes unpaid, so collect releases from it as well; [who pays to remove and reinstall solar panels for a new roof](/blog/who-pays-to-remove-and-reinstall-solar-panels-for-new-roof) covers what that quote should include.",
      },
      { type: 'h2', content: 'How would I know a lien is coming?' },
      {
        type: 'p',
        content: "Usually through a preliminary notice. In California, a subcontractor or supplier has 20 days after starting work or delivering materials to serve you a preliminary notice, and a late notice cuts off lien rights for anything supplied more than 20 days before it. The notice itself is not a lien; it tells you that the sender may record one if they are not paid.",
      },
      {
        type: 'p',
        content: "The main contractor does not have to send one, because the mechanic's lien warning is required to be part of a California home improvement contract. If you received a preliminary notice for your solar job, keep it: it tells you exactly who else expects to be paid.",
      },
      { type: 'h2', content: 'How do I protect myself while the job is being paid?' },
      {
        type: 'p',
        content: "Collect lien releases with each payment. California uses conditional and unconditional releases for progress and final payments. The CSLB describes the sequence: get a conditional release from each potential claimant before you pay, make the payment, then get an unconditional release once the payment clears. By law, you may withhold the next payment until you have the unconditional releases for the previous one.",
      },
      {
        type: 'list',
        items: [
          'Ask the contractor for a list of every subcontractor and supplier on your job.',
          'Keep every preliminary notice you receive.',
          'Where a notice has been served, consider a joint check payable to both the contractor and that sub or supplier, as the CSLB suggests.',
          'Collect a conditional release before each payment and an unconditional release after it.',
          'When the job is finished, record a notice of completion within 15 days of completion, which shortens the lien window.',
        ],
      },
      {
        type: 'p',
        content: "If your system was paid for through a solar loan, the lender often paid the installer directly, so ask the lender for its disbursement records as well; [the solar loan document checklist](/blog/solar-loan-document-checklist) lists what to request.",
      },
      { type: 'h2', content: 'What if a lien has already been recorded?' },
      {
        type: 'p',
        content: "Check the dates first, because the deadlines are strict. In California, a lien must be recorded within 90 days of completion, of when you began using the improvement, or of when you accepted it. If a notice of completion was recorded, a prime contractor has 60 days and a subcontractor or supplier has 30 days. A lawsuit to foreclose must be filed within 90 days of recording the lien.",
      },
      {
        type: 'p',
        content: "If a claimant misses those deadlines, the CSLB says the lien is not valid. If the claimant will not release it, you may petition the court to release the property under Civil Code sections 8480 to 8488, and section 8488 provides that a homeowner who uses an attorney and prevails is entitled to reasonable attorney's fees. Your county recorder can show you what was recorded and when, and the superior court can tell you whether a foreclosure suit was filed.",
      },
      {
        type: 'warning',
        content: 'A recorded lien attaches to your title. It can hold up a sale or a refinance until it is released, so deal with it as soon as you learn about it, not when a buyer\'s title company finds it.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Gather every preliminary notice, lien release, invoice and payment record for your solar job.',
          'Check your county recorder for any lien recorded against your property and note the recording date.',
          'Work out the completion date and whether a notice of completion was recorded.',
          'Check the superior court for any foreclosure suit filed within 90 days of a recorded lien.',
          'Ask your solar lender for its disbursement records showing who it paid and when.',
          "Look up the contractor's licence and bond; in California, an unpaid-sub problem may also support a bond claim.",
        ],
      },
      { type: 'h2', content: 'The next question most people have' },
      {
        type: 'p',
        content: "If a California installer closed and left subs unpaid, its licence bond may be another route. [How a CSLB bond claim works, and its deadline](/blog/cslb-bond-claim-solar-contractor-california) explains who the claim goes to and why the clock runs from the licence date. To see how a review of your paperwork works, read [how it works](/how-it-works).",
      },
      {
        type: 'callout',
        content: "A lien notice is stressful, and the dates decide almost everything. A free 15-minute case review looks at the notice, the dates and what you have paid, and tells you plainly what it means and what your options are. No obligation.",
      },
    ],
    relatedSlugs: [
      'cslb-bond-claim-solar-contractor-california',
      'solar-installer-out-of-business',
      'who-pays-to-remove-and-reinstall-solar-panels-for-new-roof',
      'selling-house-with-solar-loan',
    ],
    faq: [
      {
        q: "Can a solar company put a lien on my house?",
        a: "Yes, if it was not paid for work on your home. Unpaid subcontractors, workers and suppliers can too, even if you paid the main contractor in full, which is why lien releases matter.",
      },
      {
        q: "How long does a contractor have to file a mechanic's lien in California?",
        a: "Generally 90 days from completion, from when you began using the improvement, or from when you accepted it. If a notice of completion was recorded, a prime contractor has 60 days and a subcontractor or supplier has 30 days.",
      },
      {
        q: 'Is a preliminary notice the same as a lien?',
        a: 'No. A preliminary notice tells you that the sender may record a lien if they are not paid. In California, a subcontractor or supplier has 20 days after starting work or delivering materials to serve it.',
      },
      {
        q: "How do I get an invalid mechanic's lien removed in California?",
        a: "If the claimant missed the deadline to record the lien or to sue to foreclose within 90 days of recording, and will not release it, you may petition the court under Civil Code sections 8480 to 8488. Section 8488 provides for reasonable attorney's fees for a homeowner who uses an attorney and prevails.",
      },
      {
        q: 'Can I end up paying twice for my solar installation?',
        a: 'It is possible. The CSLB warns that if an unpaid sub, supplier or laborer records a valid lien, a court could force you to pay twice. Collecting conditional and unconditional lien releases with each payment is the main protection.',
      },
    ],
  },
];
