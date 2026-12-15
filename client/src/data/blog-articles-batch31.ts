// Batch 31: the question hub, "Solar Contract Questions, Answered" (40-hour plan §E).
// Chief (Claude Code sprint), 15 Dec 2026, integration branch.
//
// One additive, indexable URL that lists every question article drafted in the
// 15 Dec sprint (batches 23-30) plus the strongest existing question-style
// articles, grouped by theme, each with a one-line answer and a link.
//
// Every one-line answer below restates the linked article's own answer-first
// paragraph. No new legal claims are introduced here, so the sources are the
// sources cited inside each linked article.
//
// GOVERNANCE: no outcome claims; never "stop paying"/"stop payments"; no
// free-letter promise (letters are templates/options); every link points to an
// indexable article; no links to the GoodLeap, Blue Raven, ADT or Tesla pages
// (frozen or under measurement) and none to FL/NV pages.

import type { BlogPost } from './blog';

const IMG_PAPERWORK = 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp';

export const batch31BlogPosts: BlogPost[] = [
  {
    slug: 'solar-contract-questions-answered',
    title: 'Solar Contract Questions, Answered: Cancelling, Loans, Liens and Complaints',
    metaTitle: 'Solar Contract Questions, Answered: 40+ Plain-English Answers',
    metaDescription: 'Short answers to the questions homeowners ask about solar contracts: cancelling, loans, liens, selling and complaints, each linked to the full guide.',
    category: 'Legal Rights',
    readTime: '9 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Find your question below, read the one-line answer, then open the full guide. Each guide gives the rule, the source it comes from, and the steps you can take yourself this week. They are grouped into five themes: cancelling, what your contract says, loans and credit, liens and selling, and closed installers and complaints.',
    heroImage: IMG_PAPERWORK,
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: 'Every linked guide cites its primary sources (federal regulations, state statutes, or agency pages), checked in December 2026. General information, not legal advice.',
    ctaText: 'Your Question Not Here? Ask It on a Free Call',
    ctaSubtext: 'A free 15-minute case review reads your paperwork with you and tells you plainly which of these questions applies to you. No obligation.',
    compactLayout: true,
    content: [
      {
        type: 'p',
        content: 'These are the questions homeowners most often ask after signing a solar contract, from whether they can still cancel to who owns their loan now. If you are not sure what to ask, start with the theme closest to your situation. Each answer is the short version; the linked guide has the detail and the sources.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '5', label: 'Themes: cancelling, contract terms, loans, liens and selling, closed installers' },
          { value: '3 days', label: 'Federal Cooling-Off floor for covered sales made at home (16 CFR 429)' },
          { value: '50', label: 'States in our cancellation-period table, each with its statute linked' },
          { value: '15 min', label: 'A free case review if you would rather talk it through' },
        ],
      },
      {
        type: 'callout',
        content: 'Not sure where to start? Most people need two answers first: [whether you have a loan, a lease or a PPA](/blog/how-to-tell-if-you-have-a-solar-loan-lease-or-ppa), and [whether your contract is with the installer or the finance company](/blog/is-solar-contract-with-installer-or-finance-company). Almost every other answer depends on those two.',
      },

      { type: 'h2', content: 'Cancelling and the 3-day window' },
      {
        type: 'list',
        items: [
          '**[How long do I have to cancel in my state?](/blog/solar-contract-cancellation-period-by-state)** Most states match the federal 3 business days for sales made at home; a few, including Texas, give longer. The table links each statute.',
          '**[Can you cancel a solar contract in 3 days?](/blog/solar-contract-rescission-rights)** Often, if the FTC Cooling-Off Rule covers the sale, but it does not cover every contract, and a loan can have a separate rescission rule.',
          '**[Can you cancel after the 3-day window has passed?](/blog/can-you-cancel-a-solar-contract-after-the-3-day-window)** The 3-day right ends at midnight of the third business day, but the contract terms, the loan and the way the sale was made can each matter after that.',
          '**[Can you cancel before installation starts?](/blog/can-you-cancel-a-solar-contract-before-work-starts)** It is often the most flexible moment, but it depends on your signing date, the contract terms and any separate financing.',
          '**[Does the 3-day clock start if you were never given a cancellation form?](/blog/never-given-cancellation-form-does-3-day-clock-start)** A missing form means the seller did not follow the federal rule, and in California the statute says the buyer may cancel until the seller complies.',
          '**[What must a solar salesperson tell you about your right to cancel?](/blog/what-must-a-solar-salesperson-tell-you-about-the-right-to-cancel)** Where the Cooling-Off Rule applies, the seller has specific duties at signing, including a completed cancellation form. The guide is a checklist for your paperwork.',
          '**[How do you get out of a solar contract after that?](/blog/how-to-get-out-of-a-solar-contract)** Our main guide walks through the realistic options, from the contract itself to complaints and negotiation.',
        ],
      },

      { type: 'h2', content: 'What your contract actually says' },
      {
        type: 'list',
        items: [
          '**[Is a contract signed on a tablet legally binding?](/blog/is-a-solar-contract-signed-on-a-tablet-legally-binding)** Usually yes: federal law says a signature cannot be denied effect just because it is electronic. What matters is the terms and whether you got the required copies and notices.',
          '**[Can a solar company change the price after you sign?](/blog/can-solar-company-change-price-after-signing)** Generally not on its own. A change normally needs your written agreement, and in California a signed change order that states the cost.',
          '**[Is a verbal promise from the salesperson part of your contract?](/blog/is-verbal-promise-from-solar-salesperson-part-of-contract)** Usually not if the contract says it is the complete agreement, but a false promise can still matter because the rule has a fraud exception.',
          '**[What does an arbitration clause mean, and can you still go to court?](/blog/solar-contract-arbitration-clause-can-i-still-go-to-court)** Disputes usually go to a private arbitrator, but you may still challenge the clause in court, and some arbitration rules allow small claims court.',
          '**[How do you get a complete copy of your contract and loan documents?](/blog/how-to-get-copy-of-solar-contract-and-loan-documents)** Ask each company in writing: the installer for the contract, the servicer for the loan agreement and disclosures.',
          '**[Do you have a solar loan, a lease or a PPA?](/blog/how-to-tell-if-you-have-a-solar-loan-lease-or-ppa)** Check who owns the panels and what your bill charges for. An APR and a finance charge mean a loan.',
          '**[Is your contract with the installer or the finance company?](/blog/is-solar-contract-with-installer-or-finance-company)** Often both: an installation contract with the installer and a separate loan, lease or PPA with a finance company.',
          '**[What is a production guarantee, and how do you claim it?](/blog/solar-production-guarantee-how-to-make-a-claim)** It is a contract promise of a minimum output. Find the clause, compare your actual kilowatt-hours to it, and claim in writing.',
          '**[What does an escalator clause do to your payments?](/blog/solar-contract-escalator-clause-explained-how-to-fight-it)** It raises the payment by a set percentage each year. The guide shows how to find it and check the math.',
          '**[What if your contract was assigned without your consent?](/blog/solar-contract-assignment-without-consent)** The guide covers what to check in your contract and the steps to take next.',
        ],
      },

      { type: 'h2', content: 'Loans, credit and lenders' },
      {
        type: 'list',
        items: [
          '**[Who owns your solar loan now?](/blog/who-owns-my-solar-loan-how-to-find-out)** The company you pay is often not the owner. Start with your statement and ask the servicer in writing; for home-secured loans a new owner must notify you within 30 days.',
          '**[Can you raise installer problems against your lender?](/blog/can-you-raise-installer-problems-with-your-solar-lender-holder-rule)** If your loan contains the FTC Holder Rule notice, claims against the installer may be raised against the loan holder, up to the amount you paid.',
          '**[How do you dispute a solar loan on your credit report?](/blog/how-to-dispute-solar-loan-on-credit-report)** Dispute in writing with each bureau and with the lender. The Fair Credit Reporting Act generally gives the bureau 30 days to investigate.',
          '**[How do you get a payoff letter, and what should it show?](/blog/solar-loan-payoff-letter-what-it-should-show)** Ask the servicer in writing. A useful letter shows the amount, the good-through date, daily interest, fees, and how any lien or UCC filing will be released.',
          '**[What are your rights if a debt collector calls about a solar loan?](/blog/debt-collector-solar-loan-your-rights)** A third-party collector must send a validation notice, and a written dispute within 30 days pauses collection of the disputed amount until it is verified.',
          '**[Can a solar loan be discharged in bankruptcy?](/blog/can-solar-loan-be-discharged-in-bankruptcy)** A discharge can end personal liability, but it does not remove a valid lien. Whether your loan is secured decides the rest.',
          '**[How do you file a CFPB complaint about a solar loan?](/blog/cfpb-complaint-solar-loan-how-to-submit)** Online or by phone. The bureau forwards it to the lender, and most companies respond within 15 days.',
          '**[What documents should you collect before you act?](/blog/solar-loan-document-checklist)** Our checklist lists every paper worth having in hand before you call anyone.',
        ],
      },

      { type: 'h2', content: 'Liens, selling and refinancing' },
      {
        type: 'list',
        items: [
          '**[What is a UCC-1 fixture filing, and how is it ended?](/blog/what-is-ucc-1-fixture-filing-solar-panels-terminate)** It is a public notice of a lender\'s interest that can surface at a sale or refinance. UCC 9-513 sets timelines for terminating it once the debt is gone.',
          '**[Are solar panels a fixture or personal property when you sell?](/blog/are-solar-panels-fixture-or-personal-property)** It depends on ownership. Owned panels usually go with the home; leased or PPA panels belong to the solar company.',
          '**[Can you refinance with a UCC filing or a lease?](/blog/refinance-mortgage-with-solar-ucc-filing-or-lease)** Solar does not block a refinance by itself. Lenders look at whether a solar filing sits ahead of the mortgage and what the documents say.',
          '**[Do leased or financed panels count in an appraisal?](/blog/do-leased-or-financed-solar-panels-count-in-home-appraisal)** Under Fannie Mae\'s guide, leased and PPA panels cannot be included, and separately financed panels usually cannot add value either.',
          '**[What happens to a PACE solar loan when you sell or refinance?](/blog/solar-pace-assessment-home-sale-lender-rules)** PACE is repaid through the property tax bill and typically sits ahead of the mortgage, which is why it needs attention before you list.',
          '**[Can a solar contractor put a mechanic\'s lien on your house?](/blog/can-a-solar-installer-put-a-mechanics-lien-on-my-house)** An unpaid contractor, subcontractor or supplier can record one, even if you paid the main contractor, but the deadlines are strict.',
          '**[How do you sell a house with a solar loan?](/blog/selling-house-with-solar-loan)** The guide covers payoff, transfer and what buyers and lenders will ask for.',
          '**[What should you know before listing a house with solar panels?](/blog/sell-house-with-solar-panels)** Leases, PPAs and filings each change the steps. The guide shows how to sort them out before listing.',
        ],
      },

      { type: 'h2', content: 'Closed installers, service and complaints' },
      {
        type: 'list',
        items: [
          '**[What happens to your warranty if the installer goes out of business?](/blog/solar-warranty-if-installer-goes-out-of-business)** Manufacturer warranties are separate promises from the installer\'s workmanship promise, so a closure affects them differently.',
          '**[Who services your panels if the installer closed?](/blog/who-services-solar-panels-if-installer-closed)** If you own the system, servicing is your responsibility; if you lease, the leasing company will probably be responsible.',
          '**[Can you get permission to operate if your installer disappeared?](/blog/can-i-get-pto-if-my-solar-installer-disappeared)** PTO comes from your utility, not your installer. What stalls it is unfinished paperwork, and the guide shows how to find out which.',
          '**[Who pays to remove and reinstall panels for a new roof?](/blog/who-pays-to-remove-and-reinstall-solar-panels-for-new-roof)** There is no single rule. Ownership, warranties and your agreement decide it.',
          '**[What should you do if your installer went out of business?](/blog/solar-installer-out-of-business)** Our step-by-step recovery guide covers the loan, the warranty and the paperwork.',
          '**[Can you make a CSLB bond claim against a California solar contractor?](/blog/cslb-bond-claim-solar-contractor-california)** California contractors carry a bond, and the guide explains the claim route and its deadline.',
          '**[How do you check if a solar contractor is licensed?](/blog/how-to-check-if-solar-contractor-is-licensed)** Use your state contractor board\'s lookup. A licence number on a card proves nothing until you check it.',
          '**[Can you report a solar salesman for lying?](/blog/can-i-report-a-solar-salesman-for-lying)** You can report to the FTC, your state attorney general and, in some states, a licensing board. The evidence you gather first matters.',
          '**[How do you file a complaint with the attorney general?](/blog/how-to-file-a-complaint-against-solar-company-attorney-general)** The guide walks through the AG, licensing board and CFPB routes step by step.',
          '**[Can you complain to your state utility commission?](/blog/can-i-complain-to-state-utility-commission-about-solar-company)** Usually only when the problem is the utility side, such as interconnection or billing. Installer complaints go elsewhere.',
          '**[Does a BBB complaint help?](/blog/does-a-bbb-complaint-help-with-a-solar-company)** It can get your problem in front of the company and leave a public record, but it cannot force a refund or a repair.',
        ],
      },

      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Find the date you signed and every document you were given, including any Notice of Cancellation.',
          'Work out whether you have a loan, a lease or a PPA, and which company holds it.',
          'Write down the exact question you need answered, then open the matching guide above.',
          'Put any request to the installer or lender in writing and keep a copy.',
          'If you want a starting point for a written request, see our [cancellation letter templates](/free-cancellation-letter) and adapt one to your facts.',
        ],
      },
      {
        type: 'p',
        content: 'Your next question: if you have only just signed, start with [how long you have to cancel in your state](/blog/solar-contract-cancellation-period-by-state). If the window has passed, read [how to get out of a solar contract](/blog/how-to-get-out-of-a-solar-contract) next.',
      },
      {
        type: 'callout',
        content: 'Would rather talk it through? A free 15-minute case review looks at your paperwork with you and points you to the questions that actually apply. See [how it works](/how-it-works). No obligation, and nothing changes until you decide.',
      },
    ],
    relatedSlugs: [
      'how-to-get-out-of-a-solar-contract',
      'solar-contract-cancellation-period-by-state',
      'solar-installer-out-of-business',
    ],
    faq: [
      {
        q: 'Where do I start if I have a question about my solar contract?',
        a: 'Start by working out whether you have a loan, a lease or a PPA, and whether your contract is with the installer or a finance company. Most other answers depend on those two facts.',
      },
      {
        q: 'How long do I have to cancel a solar contract?',
        a: 'For a covered sale made at your home, the federal FTC Cooling-Off Rule gives 3 business days, and some states give longer. Our 50-state table links each state statute.',
      },
      {
        q: 'Are these answers legal advice?',
        a: 'No. They are general information with the primary sources linked in each guide. For advice about your own contract, speak with a licensed attorney in your state.',
      },
      {
        q: 'What if my question is not listed?',
        a: 'Book a free 15-minute case review. We will look at your paperwork with you and tell you which questions apply.',
      },
    ],
  },
];
