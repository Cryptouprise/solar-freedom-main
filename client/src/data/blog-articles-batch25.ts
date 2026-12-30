// Batch 25 — Question articles, theme C: the installer closed, or someone lied, and
// the homeowner needs to know who to call.
//
// Five questions not already answered by an existing slug (checked 15 Dec 2026
// against every slug and title in client/src/data/blog*.ts):
//   1. What happens to my solar warranty if the installer goes out of business?
//   2. Who services my solar panels if the installer closed?
//   3. How do I check if a solar contractor is licensed?
//   4. Can I report a solar salesman for lying?
//   5. How do I file a CFPB complaint about a solar loan?
//
// Sources, each fetched and read on 15 December 2026:
//   - FTC, "Solar Power for Your Home" — consumer.ftc.gov/articles/solar-power-your-home
//     (manufacturer warranty wording, written-bid contents, maintenance duty,
//      where to report: ReportFraud.ftc.gov or the state attorney general,
//      contract terms must match what salespeople said)
//   - CSLB, "How do I find the right licensed contractor?" —
//     cslb.ca.gov/consumers/hire_a_contractor/finding_the_right_contractor.aspx
//     (licence check online or (800) 321-2752, Home Improvement Salesperson
//      registration, pocket licence + photo ID, 10% / $1,000 down-payment cap)
//   - CFPB, "Submit a complaint" — consumerfinance.gov/complaint/
//     (15-day typical response, up to 60 days, 50 pages of attachments,
//      one complaint per problem, (855) 411-2372)
//   - CFPB, Consumer Response Annual Report 2025 (March 2026), personal loan
//     section: consumers reported solar companies that did not finish an
//     installation or went out of business while the loan was still demanded.
//   - CFPB, Issue Spotlight: Solar Financing (7 Aug 2024): dealer fees can raise
//     the loan principal by 30 percent or more above the cash price.
//
// GOVERNANCE: no outcome claims, no "stop paying", no free-letter promise, no
// guarantee any complaint produces a remedy. Where a fact could not be verified
// from a primary source it is not stated; the reader is sent to the document
// or office that decides it.

import type { BlogPost } from './blog';

export const batch25BlogPosts: BlogPost[] = [

  // ---------------------------------------------------------------- 1
  {
    slug: 'solar-warranty-if-installer-goes-out-of-business',
    title: 'What Happens to My Solar Warranty If the Installer Goes Out of Business?',
    metaTitle: 'Solar Warranty After the Installer Closes: What Survives',
    metaDescription: 'A closed installer does not cancel the manufacturer warranty on your panels, but their workmanship promise may be hard to collect. How to tell which you have.',
    category: 'Legal Rights',
    readTime: '7 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Your solar warranty is usually two or three separate promises from different companies. When the installer closes, the ones made by the manufacturer are a different matter from the ones made by the installer.',
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    heroAlt: 'Residential solar panels on a home roof',
    heroCredential: 'Source-checked against the FTC\'s consumer solar guide and the CFPB\'s 2025 complaint report, 15 December 2026. General information, not legal advice.',
    ctaText: 'Get a Free 15-Minute Review of Your Paperwork',
    ctaSubtext: 'We read the contract, the warranty pages and the loan together and tell you plainly which promises still have someone behind them.',
    content: [
      {
        type: 'p',
        content: 'The manufacturer\'s warranty on your panels and inverter is a promise from the manufacturer, not the installer, so an installer closing does not by itself end it. What is at risk is the installer\'s own workmanship promise, because the company that made it may no longer exist to honor it. Which promises you actually hold depends on your documents.',
      },
      {
        type: 'p',
        content: 'That is the short answer, and it is the useful one: a solar warranty is not one promise. It is usually several, made by different companies, and the closure affects each differently. Sorting them out takes about an hour with your paperwork.',
      },
      { type: 'h2', content: 'Which solar warranty survives a closure?' },
      {
        type: 'p',
        content: 'The FTC\'s consumer guide says a bid should state "what warranties apply to the equipment," and that your equipment "may be covered by a manufacturer\'s warranty for the initial period you have it." That wording matters: the equipment warranty is attached to the equipment and the maker behind it. The installer\'s workmanship warranty, which covers how the system was installed, is a separate line in a proper bid.',
      },
      {
        type: 'list',
        items: [
          'Equipment (panels, inverter, batteries): promised by the manufacturer. Check the warranty document for who you claim from and what the claim steps are.',
          'Workmanship (wiring, mounting, roof penetrations): promised by the installer. If that company has closed, ask whether another company took over its customers, and whether any insurer or bond sits behind the promise.',
          'Loan or lease: a separate agreement with a lender or leasing company. It is not a warranty and is generally not ended by the installer\'s closure.',
        ],
      },
      {
        type: 'callout',
        content: 'Do not assume the warranty is gone, and do not assume it is intact. The deciding facts are in your own paperwork: who made each promise, and what each requires you to do to claim.',
      },
      { type: 'h2', content: 'What to do this week to protect your warranty' },
      {
        type: 'list',
        items: [
          'Find your contract and the equipment list. Write down the manufacturer and model of the panels, inverter and any battery.',
          'Search each manufacturer\'s website for its warranty document for that model, and save a copy. Note whether it asks for registration or for a certified installer to do repairs.',
          'Photograph the labels on the panels, inverter and meter, and save your monitoring-app screenshots. Dated evidence of how the system performed is worth having.',
          'Write to each manufacturer, with your address and serial numbers, and ask who services your system now. Keep the reply.',
          'Keep your lender or leasing company informed in writing that the installer has closed. Do not change how you handle payments until you have read your loan agreement or taken advice.',
        ],
      },
      { type: 'h2', content: 'What if the loan is still due?' },
      {
        type: 'p',
        content: 'This is the part that surprises people. In its 2025 Consumer Response Annual Report, published March 2026, the CFPB records that some consumers reported "that merchants did not complete the installation of their solar panels, that they were not operating as expected, or that the solar company went out of business, but they were still expected to pay the loan." It adds that in some cases the lender reversed the transaction and refunded past payments, and in others the lender found the consumer was still responsible. Both outcomes are in the report; neither is promised.',
      },
      {
        type: 'p',
        content: 'Our guide to [what happens if you fall behind on a solar loan](/blog/what-happens-if-i-stop-paying-solar-loan) covers the credit and default consequences, and it is worth reading before you decide anything about a payment.',
      },
      {
        type: 'warning',
        content: 'Do not make a payment decision based on a warranty question alone. A solar loan is its own contract, and the consequences of missing payments are real. Read the loan agreement first.',
      },
      { type: 'h2', content: 'If you are in California' },
      {
        type: 'p',
        content: 'California licenses installers, and every licensed contractor carries a bond that can be claimed against if the contractor broke licence law. The deadline runs from the licence expiry date, not the day the problem happened. [The CSLB bond-claim guide](/blog/cslb-bond-claim-solar-contractor-california) explains who the claim goes to and what the clock is.',
      },
      {
        type: 'p',
        content: 'For the broader picture of closures, [what to do if your solar installer goes out of business](/blog/solar-installer-out-of-business) walks through the first steps, and [our contract options overview](/how-it-works) shows how we review a situation like yours.',
      },
      {
        type: 'p',
        content: 'A closure is not hypothetical in California right now: [Solar Negotiators of Fresno closed and filed Chapter 7 in late 2026](/blog/solar-negotiators-closed-fresno-central-valley-homeowners), and that guide walks through a live case — the court record, the trustee, and what each route means for the loan and the warranty.',
      },
      { type: 'h2', content: 'The recap: what you can do without us' },
      {
        type: 'list',
        items: [
          'Sort your paperwork into three piles: equipment warranty, workmanship warranty, loan or lease.',
          'Download each manufacturer\'s warranty for your exact model and note the claim steps.',
          'Photograph and save the labels, serial numbers and monitoring history.',
          'Ask each manufacturer, in writing, who services your system now.',
          'Tell your lender in writing that the installer closed, and read the loan agreement before touching a payment.',
        ],
      },
      {
        type: 'p',
        content: 'Next question for most readers: [who services your panels now that the installer is gone](/blog/who-services-solar-panels-if-installer-closed)? That article covers what a service call actually involves.',
      },
    ],
    relatedSlugs: [
      'who-services-solar-panels-if-installer-closed',
      'solar-installer-out-of-business',
      'cslb-bond-claim-solar-contractor-california',
    ],
    faq: [
      {
        q: 'Does a solar manufacturer warranty end when the installer closes?',
        a: 'Not because of the closure alone. The manufacturer\'s warranty is the manufacturer\'s promise, and the FTC notes equipment may be covered by one for the initial period. Read the specific warranty for any condition about who may do repairs or whether registration was required.',
      },
      {
        q: 'Who honors the workmanship warranty if the installer is gone?',
        a: 'Often nobody, unless another company took over the installer\'s customers or an insurer or bond stands behind it. In California, a licence bond may offer a claim route; see our CSLB bond-claim guide for the deadline.',
      },
      {
        q: 'Do I still owe my solar loan if the installer went out of business?',
        a: 'The loan is a separate contract and is generally not ended by the installer\'s closure. The CFPB\'s 2025 annual report records consumers still being expected to pay in this situation, with some lenders reversing the transaction and others not. Read your loan agreement before making any payment decision.',
      },
      {
        q: 'How do I find out who now services my solar system?',
        a: 'Ask the manufacturers of the panels and inverter, in writing, with your address and serial numbers. Also ask your lender or leasing company, and check your monitoring app for a service contact.',
      },
    ],
  },

  // ---------------------------------------------------------------- 2
  {
    slug: 'who-services-solar-panels-if-installer-closed',
    title: 'Who Services My Solar Panels If the Installer Closed?',
    metaTitle: 'Who Services Solar Panels After the Installer Closes?',
    metaDescription: 'Who you call depends on whether you own the system or lease it. A homeowner\'s checklist for finding service when the original installer is gone.',
    category: 'Legal Rights',
    readTime: '6 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'If you own the system, servicing it is your responsibility, and the original installer is only one way to get it done. If you lease it, the leasing company will probably be responsible. The first step is knowing which you have.',
    heroImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    heroAlt: 'Residential solar panels on a home roof',
    heroCredential: 'Source-checked against the FTC\'s consumer solar guide and CSLB consumer publications, 15 December 2026. General information, not legal advice.',
    ctaText: 'Talk Through Your Situation in 15 Minutes',
    ctaSubtext: 'No cost and no pressure. We look at the contract and tell you who is actually responsible for your system.',
    content: [
      {
        type: 'p',
        content: 'Who services your solar panels after the installer closes depends on one fact: whether you own the system or lease it. If you own it, the FTC says you are responsible for "maintaining — or paying someone to maintain — the panels and equipment." If you lease it, the leasing company "will probably be responsible for system maintenance." Your contract settles which you have.',
      },
      {
        type: 'p',
        content: 'The closure of the company that put the panels on your roof is stressful, but a system that is not working is a service problem, and service problems have several routes that do not run through the installer at all.',
      },
      { type: 'h2', content: 'Do you own the system or lease it?' },
      {
        type: 'list',
        items: [
          'Bought with cash or a solar loan: you own the system. Servicing is your responsibility, and the loan is a separate matter.',
          'Lease or power purchase agreement (PPA): the company that owns the equipment usually carries maintenance. Contact the leasing company, not the installer.',
          'Unsure: the contract states it. Look for the words "lease," "PPA," "loan" or "purchase," and who is named as owner of the equipment.',
        ],
      },
      {
        type: 'callout',
        content: 'If you lease, your first call is to the company named on your lease or PPA as the owner of the system. The installer who closed may be a different company altogether.',
      },
      { type: 'h2', content: 'Who can service a system if you own it?' },
      {
        type: 'p',
        content: 'Three routes cover most situations. None is guaranteed to be quick, and none is a substitute for reading your own warranty documents.',
      },
      {
        type: 'list',
        items: [
          'The manufacturer. Contact the panel and inverter makers with your address and serial numbers, and ask for the service route for your model. Some warranties direct claims through specific channels; the document will say.',
          'A licensed local contractor. Check the licence before booking. Our guide to [how to check if a solar contractor is licensed](/blog/how-to-check-if-solar-contractor-is-licensed) is a short online lookup.',
          'A company that took over the closed installer\'s customers. Ask your lender, your monitoring app\'s support line and the manufacturers whether that happened.',
        ],
      },
      {
        type: 'stat-block',
        stats: [
          { value: '(800) 321-2752', label: 'CSLB licence-check line for California contractors' },
          { value: '10% or $1,000', label: 'California cap on a home-improvement down payment, whichever is less' },
        ],
      },
      { type: 'h2', content: 'What to have ready before the first call' },
      {
        type: 'list',
        items: [
          'The make, model and serial number of the inverter and panels (photograph the labels).',
          'Your monitoring-app screenshots showing when production dropped, with dates.',
          'Your contract, equipment list and any warranty paperwork.',
          'Your utility account number and the date the system was switched on.',
          'Written quotes from at least two contractors. The FTC advises comparing detailed bids from several companies and getting specifics in writing.',
        ],
      },
      {
        type: 'warning',
        content: 'Be careful with anyone who appears unprompted claiming to be the "new owner" of your closed installer, or who asks for a large payment before looking at the system. California\'s down-payment cap is 10% of the contract price or $1,000, whichever is less. Check the licence first.',
      },
      { type: 'h2', content: 'If the system never worked properly' },
      {
        type: 'p',
        content: 'A service call is one thing. A system that was never finished, or never produced what you were promised, is a different problem, and it may involve your contract and your loan. [What happens to your warranty if the installer closes](/blog/solar-warranty-if-installer-goes-out-of-business) explains what each document does, and [the bond-claim guide](/blog/cslb-bond-claim-solar-contractor-california) covers a California route with a real deadline.',
      },
      { type: 'h2', content: 'The recap: what you can do this week' },
      {
        type: 'list',
        items: [
          'Confirm from the contract whether you own or lease the system.',
          'If you lease: contact the leasing company in writing.',
          'If you own: contact the manufacturers and get two written quotes from licensed contractors.',
          'Photograph the equipment labels and save the monitoring history.',
          'Keep every email and reply in one folder.',
        ],
      },
      {
        type: 'p',
        content: 'If your next question is about the money still owed, [our how-it-works page](/how-it-works) explains how we review a contract and what the options usually look like.',
      },
      {
        type: 'p',
        content: 'If your installer closed recently and you are in the Central Valley, [the Solar Negotiators closure guide](/blog/solar-negotiators-closed-fresno-central-valley-homeowners) covers a live Fresno case — who holds the loan now, what the trustee can and cannot do, and the deadlines that still apply.',
      },
    ],
    relatedSlugs: [
      'solar-warranty-if-installer-goes-out-of-business',
      'how-to-check-if-solar-contractor-is-licensed',
      'solar-installer-out-of-business',
    ],
    faq: [
      {
        q: 'Who is responsible for maintaining my solar panels?',
        a: 'If you own the system, the FTC says you are responsible for maintaining the panels and equipment or paying someone to. If you lease it, the leasing company will probably be responsible for maintenance. Your contract states which applies.',
      },
      {
        q: 'Can another company service panels the original installer put in?',
        a: 'Often yes. A licensed contractor can usually inspect and service a system, but whether it affects a manufacturer warranty depends on the warranty terms, so read them or ask the manufacturer first.',
      },
      {
        q: 'How do I find the service contact for my inverter?',
        a: 'Look for the manufacturer name and model on the inverter label and your monitoring app, then contact the manufacturer with your address and serial number.',
      },
      {
        q: 'What if I lease my system and the installer closed?',
        a: 'Contact the company named on your lease or PPA as the owner of the equipment. That company is generally the one responsible for maintenance, and it may be different from the installer.',
      },
    ],
  },

  // ---------------------------------------------------------------- 3
  {
    slug: 'how-to-check-if-solar-contractor-is-licensed',
    title: 'How Do I Check If a Solar Contractor Is Licensed?',
    metaTitle: 'How to Check If a Solar Contractor Is Licensed',
    metaDescription: 'Look up the licence on your state contractor board, not on the contractor\'s own materials. What to check in the record, with California\'s CSLB as the worked example.',
    category: 'Legal Rights',
    readTime: '6 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Licensing is run by each state, so the lookup lives on your state contractor board\'s website. A licence number on a business card proves nothing until you check it. Here is what to look for, using California as the worked example.',
    heroImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&q=80',
    heroAlt: 'Legal documents and a gavel on a desk',
    heroCredential: 'Source-checked against the CSLB\'s consumer guidance, 15 December 2026. Rules differ by state. General information, not legal advice.',
    ctaText: 'Have Us Look at Your Contract',
    ctaSubtext: 'A free 15-minute case review. We read the contract, point out what to verify, and tell you plainly where you stand.',
    content: [
      {
        type: 'p',
        content: 'To check whether a solar contractor is licensed, look the company up on your state\'s contractor licensing board website, using the licence number from the contract or the business name, and read the status, address and insurance information on the record. A licence number alone is not proof: the California board says a number "doesn\'t necessarily mean the license is valid."',
      },
      {
        type: 'p',
        content: 'Licensing is set by each state, and some states do not issue one general contractor licence the way California does. For your state, search for its contractor licensing board by name and use the lookup on its official website, which should be a .gov address. California\'s Contractors State License Board (CSLB) is the worked example below, because its published guidance is detailed.',
      },
      { type: 'h2', content: 'How to check a licence, step by step' },
      {
        type: 'list',
        items: [
          'Get the licence number from the contract. California law requires a contractor\'s licence number on bids and contracts. If there is none, treat that as a question to put to the company.',
          'Open your state board\'s official lookup. For California, that is the CSLB\'s "Check a License" tool. You can search by licence number, business name, personnel name or salesperson registration number, or call (800) 321-2752.',
          'Read the status, not just the number. Confirm it is active, and that the name and address on the record match the company in front of you.',
          'Check insurance and bond information on the record. CSLB lists insurance details on the licence history page, and the contractor must give you details of both types of insurance in the written contract.',
          'Look for complaint or disciplinary disclosure. CSLB says results include complaint disclosure.',
          'Ask the person at your door to show a pocket licence and a photo ID, and make sure the person matches the licensee.',
        ],
      },
      {
        type: 'stat-block',
        stats: [
          { value: '10% / $1,000', label: 'California down-payment cap: whichever is less' },
          { value: '50', label: 'Names a CSLB business-name search returns' },
        ],
      },
      { type: 'h2', content: 'What about the salesperson?' },
      {
        type: 'p',
        content: 'In California, the person selling a home-improvement contract is a separate registration. CSLB says those people "must be registered with CSLB as a Home Improvement Salesperson," and advises asking to see the registration card along with a photo ID. You can look the registration number up in the same tool.',
      },
      {
        type: 'callout',
        content: 'A good licence check does two things at once: it tells you whether the company is allowed to do the work, and it shows you whether the person selling it is who they say they are. If the record does not match, slow down.',
      },
      { type: 'h2', content: 'Red flags in the paperwork' },
      {
        type: 'list',
        items: [
          'No licence number on the proposal or contract.',
          'A request for a large down payment. In California it is capped at 10% of the contract price or $1,000, whichever is less, unless the contractor has a blanket performance and payment bond on file (CSLB notes that is rare).',
          'Pressure to sign before you have time to review, which the FTC advises avoiding.',
          'Terms that do not match what the salesperson told you. The FTC says to check that the contract terms "match what the company\'s ads, proposals, and salespeople told you about."',
        ],
      },
      {
        type: 'warning',
        content: 'Even a valid licence is not a guarantee of a good job or a happy ending. It is the minimum check, and it is what gives you a regulator to complain to and, in California, a bond to claim against.',
      },
      { type: 'h2', content: 'If you already signed, and the record does not match' },
      {
        type: 'p',
        content: 'A contract with an unlicensed or lapsed contractor raises questions, and the right answer depends on your state and your dates. Contract cancellation windows are short, so find out quickly. Our overview of [your solar contract rescission rights](/blog/solar-contract-rescission-rights) explains the windows, and [how to file a complaint against a solar company with your attorney general](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) is the next step if something looks wrong.',
      },
      {
        type: 'p',
        content: 'For California homeowners, [the CSLB bond claim](/blog/cslb-bond-claim-solar-contractor-california) is the money route, with a deadline measured from the licence date.',
      },
      { type: 'h2', content: 'The recap: what you can do this week' },
      {
        type: 'list',
        items: [
          'Pull the licence number from your contract and look it up on the state board website.',
          'Screenshot the record with today\'s date.',
          'Check the salesperson\'s registration where your state requires one.',
          'Compare the record to the company name, address and insurance in your contract.',
          'If something does not match, write down what and when, and keep the documents.',
        ],
      },
      {
        type: 'p',
        content: 'Not sure what to do with what you found? [See how our case review works](/how-it-works): we read the contract with you and lay out the options, including keeping the system.',
      },
    ],
    relatedSlugs: [
      'cslb-bond-claim-solar-contractor-california',
      'how-to-file-a-complaint-against-solar-company-attorney-general',
      'solar-contract-rescission-rights',
    ],
    faq: [
      {
        q: 'Where do I look up a solar contractor\'s licence?',
        a: 'On your state contractor licensing board\'s official website. In California, use the CSLB Check a License tool or call (800) 321-2752. Search by licence number, business name, personnel name or salesperson registration number.',
      },
      {
        q: 'Does a licence number mean the contractor is licensed?',
        a: 'Not necessarily. CSLB notes that seeing a number does not mean the licence is valid, so check the status on the board\'s own record and make sure the name and address match.',
      },
      {
        q: 'Does a solar salesperson need a licence?',
        a: 'In California, people who sell home-improvement contracts must be registered with CSLB as Home Improvement Salespersons, and you can ask to see the registration card. Other states differ, so check your own board.',
      },
      {
        q: 'How much can a contractor ask for as a down payment?',
        a: 'In California, no more than 10% of the contract price or $1,000, whichever is less, unless the contractor has a blanket performance and payment bond on file with CSLB. Other states have their own rules.',
      },
    ],
  },

  // ---------------------------------------------------------------- 4
  {
    slug: 'can-i-report-a-solar-salesman-for-lying',
    title: 'Can I Report a Solar Salesman for Lying?',
    metaTitle: 'Can I Report a Solar Salesman for Lying? Where to Go',
    metaDescription: 'Yes, you can report one. The FTC, your state attorney general, and a state licensing board each take reports. What to gather first, and what to expect.',
    category: 'Legal Rights',
    readTime: '7 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'You can report a solar salesperson to the FTC, to your state attorney general, and, depending on where you live, to a contractor licensing board. Whether a specific statement was unlawful depends on the facts, so the evidence you gather first matters.',
    heroImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80',
    heroAlt: 'Person reviewing contract documents with red warning signs',
    heroCredential: 'Source-checked against FTC, CSLB and CFPB consumer pages, 15 December 2026. We do not say any statement is unlawful in your case. General information, not legal advice.',
    ctaText: 'Get a Free Review of What You Were Told vs. What You Signed',
    ctaSubtext: 'A 15-minute no-obligation call. We compare the contract to what you remember being promised and lay out the options.',
    content: [
      {
        type: 'p',
        content: 'Yes, you can report a solar salesperson who misled you. The FTC\'s consumer guide says that if you cannot resolve a problem with the company, report it to the Federal Trade Commission at ReportFraud.ftc.gov or to your state attorney general. Whether a particular statement was actually unlawful depends on what was said, what the contract says, and your state\'s law, so gather evidence before you file.',
      },
      {
        type: 'p',
        content: 'Reporting is worth considering even if you are not sure. It is a separate track from cancelling or disputing the contract, though, and it does not pause any deadlines. Keep both in mind.',
      },
      { type: 'h2', content: 'Where can you report a solar salesman?' },
      {
        type: 'list',
        items: [
          'The FTC: ReportFraud.ftc.gov, named in the FTC\'s own solar guide as a place to report if the company does not fix the problem.',
          'Your state attorney general: also named by the FTC. [The attorney general complaint guide](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) walks through the process.',
          'Your state contractor licensing board, where one covers the seller. In California, home-improvement salespeople must be registered with CSLB, and complaints about licensed contractors go through CSLB\'s complaint process.',
          'The CFPB, if the sale involved a loan. See [how to file a CFPB complaint about a solar loan](/blog/cfpb-complaint-solar-loan-how-to-submit).',
        ],
      },
      {
        type: 'callout',
        content: 'The FTC says to try to resolve a problem with the company first. If you do, do it in writing and keep a copy. A dated email or letter is also evidence.',
      },
      { type: 'h2', content: 'What counts as "lying"?' },
      {
        type: 'p',
        content: 'The FTC flags several warning signs in solar sales: offers of "free" or "no cost" solar panels, claims that a government program covers the whole cost, demands for large upfront payments, pressure to sign quickly, and signing on a tablet without being shown the full agreement. These are the FTC\'s own warning signs, and they are a good checklist for comparing what you were told to what you signed.',
      },
      {
        type: 'p',
        content: 'The CFPB\'s 2024 report on solar financing found that some lenders include markups and fees, often called dealer fees, that "can increase the loan principal by 30 percent or more" above the cash price, and that the fees are not always clearly shown as markups. If your salesperson described a loan one way and the loan agreement says another, write the difference down.',
      },
      {
        type: 'warning',
        content: 'Do not accuse anyone of a specific crime in a report. Describe what was said, when, and by whom, and what the paperwork actually says. Let the agency decide what it is.',
      },
      { type: 'h2', content: 'What to gather before you report' },
      {
        type: 'list',
        items: [
          'The contract, proposal, loan agreement and every page you were shown or signed, including anything on a tablet that was emailed after.',
          'The salesperson\'s name, phone number, and their company\'s name and licence number from the paperwork.',
          'A timeline: the date of each visit or call, what was promised about savings, cost, credits or timing.',
          'Texts, emails, and your utility bills before and after.',
          'The size of the system and what it is actually producing, if it is installed.',
        ],
      },
      { type: 'h2', content: 'Reporting is not the same as cancelling' },
      {
        type: 'p',
        content: 'A complaint tells an agency what happened. It does not undo your contract. If the sale was recent, your first question is whether a written cancellation window is still open, and [our guide to solar contract rescission rights](/blog/solar-contract-rescission-rights) explains how those windows work and why they differ by type of contract.',
      },
      { type: 'h2', content: 'The recap: what you can do this week' },
      {
        type: 'list',
        items: [
          'Pull together the contract, loan paperwork and every message from the salesperson.',
          'Write a one-page dated timeline of what was said versus what was signed.',
          'Check whether any cancellation window is still open.',
          'Contact the company in writing and keep a copy.',
          'File at ReportFraud.ftc.gov and with your state attorney general, and add the CFPB if there is a loan.',
        ],
      },
      {
        type: 'p',
        content: 'If you want a second pair of eyes on the comparison, [that is what our free review does](/how-it-works): we read what you signed alongside what you were told and set out the options.',
      },
    ],
    relatedSlugs: [
      'how-to-file-a-complaint-against-solar-company-attorney-general',
      'solar-contract-rescission-rights',
      'cfpb-complaint-solar-loan-how-to-submit',
    ],
    faq: [
      {
        q: 'Where do I report a solar salesperson who lied to me?',
        a: 'The FTC names ReportFraud.ftc.gov and your state attorney general as places to report. If a loan is involved you can also complain to the CFPB, and in some states a contractor licensing board takes complaints about licensed contractors.',
      },
      {
        q: 'Will reporting a solar salesman cancel my contract?',
        a: 'No. A report tells an agency what happened. It does not end your agreement or pause any cancellation deadline. Check your contract\'s cancellation window separately.',
      },
      {
        q: 'What proof do I need to report a solar salesperson?',
        a: 'You do not need perfect proof to file, but your contract, loan agreement, any messages from the salesperson, and a dated timeline of what was promised make a report far more useful.',
      },
      {
        q: 'Does the FTC solve my individual complaint?',
        a: 'The FTC page for consumers says to report there if you cannot resolve the problem with the company. We cannot say what will result from any individual report, so keep your own records and pursue your other options too.',
      },
    ],
  },

  // ---------------------------------------------------------------- 5
  {
    slug: 'cfpb-complaint-solar-loan-how-to-submit',
    title: 'How Do I File a CFPB Complaint About a Solar Loan?',
    metaTitle: 'How to File a CFPB Complaint About a Solar Loan',
    metaDescription: 'File online or by phone at (855) 411-2372. What the CFPB says to include, how long lenders have to respond, and why you should file once and fully.',
    category: 'Legal Rights',
    readTime: '6 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'You can file a CFPB complaint about a solar loan online in under 10 minutes or by phone. The bureau forwards it to the lender, and most companies respond within 15 days. You generally cannot file a second complaint about the same problem, so include everything the first time.',
    heroImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    heroAlt: 'Financial documents and calculator showing increasing payment amounts',
    heroCredential: 'Source-checked against the CFPB complaint page and the CFPB\'s 2024 and 2025 reports, 15 December 2026. General information, not legal advice.',
    ctaText: 'Get a Free 15-Minute Review of Your Solar Loan',
    ctaSubtext: 'No cost, no pressure. We read the loan alongside the contract and tell you plainly what the options are.',
    content: [
      {
        type: 'p',
        content: 'To file a CFPB complaint about a solar loan, go to [consumerfinance.gov/complaint](https://www.consumerfinance.gov/complaint/) and start a new complaint, or call (855) 411-2372 (9 a.m. to 6 p.m. ET, Monday through Friday). The CFPB says submitting online "usually takes less than 10 minutes." The bureau sends your complaint to the lender, and it says most companies respond within 15 days. The [CFPB solar financing spotlight](https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/) describes dealer-fee and disclosure issues consumers have reported.',
      },
      {
        type: 'p',
        content: 'A complaint does not cancel a loan, and the CFPB does not promise any particular result. What it does is put your account of the problem in front of the lender, in writing, with a response you can keep.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '< 10 min', label: 'Typical time to submit online, per the CFPB' },
          { value: '15 days', label: 'Within which most companies respond' },
          { value: '60 days', label: 'Longest a company may take on a final answer in some cases' },
          { value: '50 pages', label: 'Supporting documents you can attach' },
        ],
      },
      { type: 'h2', content: 'How do I file a CFPB complaint about a solar loan?' },
      {
        type: 'list',
        items: [
          'Contact the lender first, in writing, and keep a copy. The CFPB asks that you try to resolve the problem with the company.',
          'Gather the loan agreement, statements, the solar contract, and any messages that show what you were told. Attach statements and documents, up to 50 pages.',
          'Go to [consumerfinance.gov/complaint](https://www.consumerfinance.gov/complaint/) and start a new complaint, or call (855) 411-2372. TTY/TDD users can call (855) 729-2372.',
          'Choose the product type the form offers for your loan. The CFPB\'s 2025 annual report discusses solar-loan complaints in its personal loan section, so look for the personal or installment loan option. The form will guide you, and you can describe the solar context in your own words.',
          'Describe the problem concisely, with the most important dates, amounts and communications. Give your address, because the company cannot respond without it.',
          'Save the confirmation and the company\'s response when it arrives.',
        ],
      },
      {
        type: 'callout',
        content: 'The CFPB says you generally cannot submit a second complaint about the same problem. Put everything in the first one: the facts, the dates, the documents and what you want the lender to do.',
      },
      { type: 'h2', content: 'What should I include in a CFPB complaint?' },
      {
        type: 'p',
        content: 'Include the company name, account number, dates, amounts, what you asked the lender to do, and copies of the loan papers and messages. The CFPB complaint page lists what the form asks for. In its [August 2024 solar financing report](https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/), the CFPB said some lenders include markups and fees, often called dealer fees, that "can increase the loan principal by 30 percent or more" above the cash price, and that these are typically not clearly shown as markups. In its 2025 annual report (March 2026), the bureau recorded consumers who said installers did not complete their installations or went out of business, but they were still expected to pay the loan. Lenders responded in different ways, from refunding past payments in some cases to concluding the consumer remained responsible in others.',
      },
      {
        type: 'p',
        content: 'That mix of outcomes is the honest picture. A complaint is worth filing and worth documenting, and it is worth treating as one step rather than the whole plan.',
      },
      {
        type: 'warning',
        content: 'For wrong credit report information, the CFPB says you must first dispute it directly with the credit reporting agency. Separately, before you change how you handle any payment, read [what happens if you fall behind on a solar loan](/blog/what-happens-if-i-stop-paying-solar-loan).',
      },
      { type: 'h2', content: 'What happens after I file a CFPB complaint?' },
      {
        type: 'p',
        content: 'The CFPB forwards the complaint to the company. Most companies respond within 15 days, and some take up to 60 days for a final answer. Save the confirmation and the response. A complaint does not pause the loan by itself.',
      },
      { type: 'h2', content: 'Does a CFPB complaint cancel my solar loan?' },
      {
        type: 'p',
        content: 'No. A complaint creates a record and asks the lender to respond. It does not cancel the loan, change the balance, or decide a dispute. Keep paying unless a qualified review of your documents says otherwise. Related guides: [who owns my solar loan](/blog/who-owns-my-solar-loan-how-to-find-out), [GoodLeap](/blog/goodleap-solar-loan-cancellation-hidden-fees-2026), and [Sunnova](/blog/how-to-cancel-sunnova-solar-contract-2026).',
      },
      { type: 'h2', content: 'Where else can I take a solar problem?' },
      {
        type: 'p',
        content: 'The CFPB covers the loan. For the sales conduct, the FTC and your attorney general are the places the FTC names, and [the attorney general complaint guide](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) walks through that. If the installer has closed, what happens to your warranty covers what survives, and [the CSLB bond claim](/blog/cslb-bond-claim-solar-contractor-california) is the California route, with its own deadline.',
      },
      { type: 'h2', content: 'The recap: what you can do this week' },
      {
        type: 'list',
        items: [
          'Write to the lender about the problem and keep a dated copy.',
          'Pull the loan agreement, statements, contract and messages together.',
          'Write a short timeline with dates and amounts.',
          'File once, fully, at consumerfinance.gov/complaint or by phone.',
          'Save the confirmation and the lender\'s response.',
        ],
      },
      {
        type: 'p',
        content: 'If you would like a second opinion on the loan and the contract together, [here is how our review works](/how-it-works).',
      },
    ],
    relatedSlugs: [
      'what-happens-if-i-stop-paying-solar-loan',
      'how-to-file-a-complaint-against-solar-company-attorney-general',
      'solar-loan-document-checklist',
    ],
    faq: [
      {
        q: 'How do I file a CFPB complaint about a solar loan?',
        a: 'Online at consumerfinance.gov/complaint, which the CFPB says usually takes less than 10 minutes, or by phone at (855) 411-2372. Describe the problem, include dates and amounts, give your address, and attach up to 50 pages of documents.',
      },
      {
        q: 'How long does a lender have to respond to a CFPB complaint?',
        a: 'The CFPB says most companies respond within 15 days. In some cases a company says the response is in progress and sends a final answer within 60 days.',
      },
      {
        q: 'Can I file a second CFPB complaint about the same problem?',
        a: 'The CFPB says you generally cannot, so include everything in your first complaint.',
      },
      {
        q: 'Will a CFPB complaint cancel my solar loan?',
        a: 'No. A complaint puts your account in front of the lender and gets a response. The CFPB\'s own annual report shows lenders responding in different ways, so no result can be promised.',
      },
    ],
  },
];
