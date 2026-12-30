// Batch 27: question articles, Theme B (financing, liens, home sale and lenders).
// 40-hour plan §B items 16 to 19, plus one replacement for item 20.
//
// Item 20 ("How do I file a CFPB complaint about a solar lender?") was NOT drafted
// here: the sibling Theme C drafter (batch 25, slug cfpb-complaint-solar-loan-how-to-file)
// already covers that exact intent, and two pages on one query compete with each
// other. The replacement answers the next financing question in the same journey:
// what a homeowner's rights are when a debt collector contacts them about a solar loan.
//
// Every legal statement below was read from the primary source on 15 December 2026:
//   - 15 U.S.C. 1641(f)(2) and (g)  law.cornell.edu/uscode/text/15/1641
//   - 15 U.S.C. 1681i               law.cornell.edu/uscode/text/15/1681i
//   - 12 CFR 1022.43 (direct disputes to furnishers)  law.cornell.edu/cfr/text/12/1022.43
//   - CFPB, "How do I dispute an error on my credit report?"  consumerfinance.gov/ask-cfpb/...-en-314/
//   - FTC, free weekly credit reports are permanent  consumer.ftc.gov/consumer-alerts/2023/10/...
//   - 12 CFR 1026.36(c)(3) (payoff statements, 7 business days)  law.cornell.edu/cfr/text/12/1026.36
//   - UCC 9-210 (accounting / statement of account, 14 days, one free per 6 months, $25)
//   - UCC 9-102(a)(40) and (a)(41) (fixture filing, fixtures)
//   - Fannie Mae Selling Guide B2-3-04, Special Property Eligibility Considerations (12/09/2026)
//   - 15 U.S.C. 1692g and 1692c (debt validation, contact hours, written request to stop contact)
//
// GOVERNANCE: no outcome claims, no "you can cancel", no payment-stopping advice,
// no free-letter promise (templates and options only). Federal rules are stated as
// statutes with their scope; where a rule only applies to a loan secured by the home,
// the article says so instead of implying it covers every solar loan. No state-specific
// claims are made because none were sourced for this batch.

import type { BlogPost } from './blog';

const CREDENTIAL =
  'Checked against the federal statute and CFPB, FTC and Fannie Mae publications on 15 December 2026. General information, not legal advice.';

export const batch27BlogPosts: BlogPost[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 16. Who owns my solar loan now?
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'who-owns-my-solar-loan-how-to-find-out',
    title: 'Who Owns My Solar Loan Now, and How Do I Find Out?',
    metaTitle: 'Who Owns My Solar Loan Now? How to Find Out',
    metaDescription: 'Solar loans are often sold. Check your servicer, ask it in writing who owns the loan, and know the 30-day transfer notice rule under 15 U.S.C. 1641(g).',
    category: 'Financing',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'The company you pay each month is often not the company that owns your solar loan. Start with your latest statement, then ask the servicer in writing. If the loan is secured by your home, federal law requires a new owner to notify you within 30 days of a transfer.',
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
    heroAlt: 'A homeowner at a kitchen table reviewing a folder of loan paperwork beside a laptop',
    heroCredential: CREDENTIAL,
    ctaText: 'Not Sure Who Holds Your Solar Loan?',
    ctaSubtext: 'A free 15-minute review reads your statements and paperwork with you and maps out who is who: the installer, the lender, the servicer and the owner.',
    content: [
      {
        type: 'p',
        content: 'Start with your most recent statement: the company named there is your servicer, which may not be the owner. Ask the servicer in writing for the owner\'s name, address and phone number. If your solar loan is secured by your home, federal law requires a new owner to notify you in writing within 30 days of a transfer. If the loan is with GoodLeap or followed a Sunnova account, see the [GoodLeap](/blog/goodleap-solar-loan-cancellation-hidden-fees-2026) and [Sunnova](/blog/how-to-cancel-sunnova-solar-contract-2026) guides.',
      },
      {
        type: 'p',
        content: 'That short answer matters because solar loans change hands more than most people expect. The installer arranges the loan, a lender funds it, a servicer collects the payments, and the loan itself can be sold to an investor or a new lender, sometimes more than once. If you are trying to dispute a charge, request a payoff, or sell your home, you need to be talking to the right company.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '30 days', label: 'For a new owner of a home-secured loan to notify you (15 U.S.C. 1641(g))' },
          { value: '5', label: 'Facts the transfer notice must include' },
          { value: 'In writing', label: 'How to ask your servicer who owns the loan (15 U.S.C. 1641(f)(2))' },
        ],
      },
      { type: 'h2', content: 'Is the company I pay the company that owns my loan?' },
      {
        type: 'p',
        content: 'Not necessarily: the company that sends your bill is the servicer, and it can be collecting on behalf of a different owner. Federal law recognises this split. Under [15 U.S.C. 1641(f)(2)](https://www.law.cornell.edu/uscode/text/15/1641), a servicer is not treated as the owner just because the loan was assigned to it for administrative convenience.',
      },
      {
        type: 'p',
        content: 'The same subsection gives you a simple tool. On your written request, the servicer must give you the name, address and telephone number of the owner of the obligation or the master servicer. That rule applies to servicers of consumer credit, so it is worth using whatever kind of solar loan you have.',
      },
      {
        type: 'callout',
        content: 'Keep three names separate in your notes: the installer (who sold and built the system), the servicer (who you pay), and the owner (who holds the debt). Most confusion about solar loans comes from treating them as one company.',
      },
      { type: 'h2', content: 'Do I have to be told when my solar loan is sold?' },
      {
        type: 'p',
        content: 'Yes, if the loan is secured by your principal dwelling: the new owner must notify you in writing within 30 days of the sale or transfer. That is the notice-of-transfer rule in [15 U.S.C. 1641(g)](https://www.law.cornell.edu/uscode/text/15/1641), which defines a "mortgage loan" for this purpose as any consumer credit transaction secured by the consumer\'s principal dwelling.',
      },
      {
        type: 'p',
        content: 'The notice must include the identity, address and telephone number of the new creditor; the date of transfer; how to reach someone with authority to act for the new creditor; where the transfer of ownership is recorded; and any other relevant information about the new creditor.',
      },
      {
        type: 'warning',
        content: 'Many solar loans are not secured by the home itself. Some are unsecured, and some are secured by the equipment through a UCC filing. Whether the 30-day notice rule applies to your loan depends on how your loan documents describe the security. Read the security section of your loan agreement, or ask the servicer in writing whether the loan is secured by your dwelling.',
      },
      { type: 'h2', content: 'Where can I look to work out who owns my loan?' },
      {
        type: 'p',
        content: 'Your own paperwork usually holds the answer, and it is faster than waiting on a phone queue. Check these, in this order:',
      },
      {
        type: 'list',
        items: [
          'Your latest monthly statement and any "welcome" letter from a new company. A welcome letter is often the first sign that servicing or ownership changed.',
          'The loan agreement itself. Look for the named lender, any language about assignment or sale, and whether the loan is secured by your home or by the equipment.',
          'Any letter titled "notice of sale, transfer or assignment" or similar. Keep it with the date you received it.',
          'Your credit reports. The account name on each report shows which company is reporting the loan, which helps when the servicer has changed.',
          'Your county recorder\'s records, if a fixture filing was recorded against the property. The filing names the secured party at the time it was filed.',
        ],
      },
      {
        type: 'image',
        src: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-court-paperwork.webp',
        alt: 'A stack of documents and a clipboard with a pen on a wooden desk',
        caption: 'Your statements, the loan agreement and any transfer notice usually answer the ownership question before a phone call does.',
      },
      { type: 'h2', content: 'What should I do if my lender went out of business?' },
      {
        type: 'p',
        content: 'Keep making arrangements through the servicer named on your latest statement while you confirm, in writing, who now owns and services the loan. When a lender closes or enters bankruptcy, its loans are usually sold or moved to a new servicer, and the obligation generally continues. Our guide to [the Sunlight Financial bankruptcy and who services those loans](/blog/sunlight-financial-solar-loan-complaints) walks through a real example.',
      },
      {
        type: 'p',
        content: 'If the installer closed rather than the lender, the loan is usually unaffected, because the loan is a separate contract with a finance company. [What to do when a solar installer goes out of business](/blog/solar-installer-out-of-business) covers that situation step by step, and [solar contract assignment without consent](/blog/solar-contract-assignment-without-consent) explains what an assignment clause in your contract can and cannot do.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Find your latest statement and write down the servicer\'s name, mailing address and account number.',
          'Send the servicer a short written request asking for the name, address and telephone number of the owner of your loan, citing 15 U.S.C. 1641(f)(2). Keep a copy and send it in a way that gives you proof of delivery.',
          'Read the security section of your loan agreement and note whether the loan is secured by your home, by the equipment, or neither.',
          'Pull your free credit reports at AnnualCreditReport.com and check which company is reporting the loan.',
          'Put every letter about a sale, transfer or new servicer in one folder with the date received. Our [solar loan document checklist](/blog/solar-loan-document-checklist) lists everything else worth keeping.',
        ],
      },
      {
        type: 'p',
        content: 'The next question most people have is what the loan owner is reporting about them. How to dispute a solar loan on your credit report covers that, step by step.',
      },
      {
        type: 'callout',
        content: 'If the paperwork does not add up, or the companies keep pointing at each other, that is exactly what a case review is for. In 15 minutes we read the documents with you, identify who is who, and lay out the options, including keeping the system. See [how it works](/how-it-works). No obligation.',
      },
    ],
    relatedSlugs: [
      'sunlight-financial-solar-loan-complaints',
      'solar-loan-document-checklist',
      'solar-contract-assignment-without-consent',
      'solar-installer-out-of-business',
    ],
    faq: [
      {
        q: 'How do I find out who owns my solar loan?',
        a: 'Start with your latest statement to identify the servicer, then ask the servicer in writing for the name, address and telephone number of the owner. Under 15 U.S.C. 1641(f)(2), a servicer must provide that information on the borrower\'s written request.',
      },
      {
        q: 'Do I have to be notified if my solar loan is sold?',
        a: 'If the loan is secured by your principal dwelling, yes. Under 15 U.S.C. 1641(g), the new owner must notify you in writing within 30 days of the sale or transfer. Many solar loans are unsecured or secured only by the equipment, so check how your loan documents describe the security.',
      },
      {
        q: 'What must a notice of transfer include?',
        a: 'The new creditor\'s identity, address and telephone number; the date of transfer; how to reach an agent or party with authority to act for the new creditor; where the transfer of ownership is recorded; and any other relevant information about the new creditor.',
      },
      {
        q: 'Is my solar loan servicer the same as my lender?',
        a: 'Not always. The servicer collects payments and handles the account, and it can do that on behalf of a different owner. Federal law says a servicer is not treated as the owner merely because the loan was assigned to it for administrative convenience.',
      },
      {
        q: 'What happens to my solar loan if the installer goes out of business?',
        a: 'The loan is usually a separate contract with a finance company, so an installer closing does not by itself end the loan. Confirm in writing who owns and services the loan, and keep records of any unfinished work or warranty problems.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 17. How do I dispute a solar loan on my credit report?
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-dispute-solar-loan-on-credit-report',
    title: 'How Do I Dispute a Solar Loan on My Credit Report?',
    metaTitle: 'How to Dispute a Solar Loan on Your Credit Report',
    metaDescription: 'Dispute in writing with each credit bureau and the lender. Under the FCRA the bureau generally has 30 days to investigate, free. Steps and what to include.',
    category: 'Financing',
    readTime: '9 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'If a solar loan shows up wrong on your credit report, dispute it in writing with each credit bureau reporting it and with the lender that supplied the information. The Fair Credit Reporting Act generally gives the bureau 30 days to investigate, at no charge to you.',
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
    heroAlt: 'A homeowner at a kitchen table reviewing printed reports beside a laptop and a cup of coffee',
    heroCredential: CREDENTIAL,
    ctaText: 'Is Your Solar Loan Being Reported Wrong?',
    ctaSubtext: 'A free 15-minute review looks at what is being reported, what your documents actually say, and what your realistic options are.',
    content: [
      {
        type: 'p',
        content: 'Dispute it in writing with each credit bureau showing the error and with the lender or servicer that reported it. Explain exactly what is wrong and why, and include copies of your proof. Under the Fair Credit Reporting Act, the bureau generally must finish a free reinvestigation within 30 days of receiving your dispute.',
      },
      {
        type: 'p',
        content: 'Solar loans produce some specific reporting problems: a loan you never agreed to, a balance that ignores a cancellation, a payment reported late during a servicer transfer, or a loan that re-amortized when a tax-credit paydown was expected. The dispute process below works the same for all of them. What changes is the evidence you send.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '30 days', label: 'Bureau reinvestigation window (15 U.S.C. 1681i(a)(1)(A))' },
          { value: '+15 days', label: 'Possible extension if you send new information during the window' },
          { value: '5 business days', label: 'For the bureau to notify the lender of your dispute' },
          { value: '$0', label: 'Cost of a reinvestigation to you' },
        ],
      },
      { type: 'h2', content: 'What counts as an error worth disputing?' },
      {
        type: 'p',
        content: 'Anything on the report that is inaccurate or incomplete is worth disputing, and the clearer your proof, the better. Common solar examples include a loan opened in your name that you did not knowingly sign, a wrong balance or loan amount, late payments that were actually on time, a loan reported as open after it was paid off, and duplicate entries after a loan was sold.',
      },
      {
        type: 'p',
        content: 'A dispute is not the right tool for a disagreement about whether the system works or whether the salesperson told the truth. If the information reported is accurate, a dispute will not remove it. Those problems belong with a complaint to the lender, a regulator or the attorney general, which [our complaint guide](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) covers.',
      },
      { type: 'h2', content: 'How do I dispute with the credit bureau?' },
      {
        type: 'p',
        content: 'Send each bureau that shows the error a written dispute that identifies the account, the specific item and why it is wrong, with copies of your evidence. The [CFPB recommends](https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/) contacting both the credit reporting company and the company that provided the information, sending copies rather than originals, and using certified mail with a return receipt so you can prove delivery.',
      },
      {
        type: 'list',
        items: [
          'Your full name, address and any dispute confirmation number.',
          'The account name and number exactly as it appears on the report.',
          'Each item you are disputing and a plain explanation of why it is wrong.',
          'A copy of the relevant page of your report with the error circled.',
          'Copies of your proof: statements, payment confirmations, a payoff letter, a cancellation notice, or your signed loan agreement.',
        ],
      },
      {
        type: 'p',
        content: 'Once the bureau receives your dispute, [15 U.S.C. 1681i](https://www.law.cornell.edu/uscode/text/15/1681i) sets the clock. The bureau must conduct a reasonable reinvestigation free of charge and record the item\'s current status or delete it within 30 days. That period can be extended by up to 15 days if you send relevant information during it. The bureau must notify the company that furnished the information within 5 business days, and must send you written results within 5 business days after the reinvestigation is complete.',
      },
      { type: 'h2', content: 'Should I also dispute directly with the solar lender?' },
      {
        type: 'p',
        content: 'Yes: disputing directly with the lender or servicer that reports the loan is often the fastest way to get the source record fixed. Under [12 CFR 1022.43](https://www.law.cornell.edu/cfr/text/12/1022.43), a furnisher must investigate a direct dispute sent to the address listed for it on your credit report, to an address it has designated for disputes, or, if neither exists, to any of its business addresses.',
      },
      {
        type: 'p',
        content: 'The notice must identify the account, state the specific information you dispute and why, and include the supporting documents the furnisher reasonably needs. The furnisher then has the same deadline a bureau would have under the FCRA. If it finds the information is wrong, it must correct it and tell the bureaus it reported to.',
      },
      {
        type: 'image',
        src: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-court-paperwork.webp',
        alt: 'A stack of documents beside a clipboard and pen on a wooden desk',
        caption: 'A written dispute with copies of your proof creates the record the bureau and the lender have to respond to.',
      },
      { type: 'h2', content: 'What if the dispute does not fix it?' },
      {
        type: 'p',
        content: 'You can add a brief statement of dispute to your credit file, and later reports must note that the item is disputed. Under 15 U.S.C. 1681i(b) and (c), the bureau may limit the statement to 100 words, and unless it reasonably considers the dispute frivolous or irrelevant, later reports containing the item must clearly note it is disputed and include your statement or a summary.',
      },
      {
        type: 'p',
        content: 'You can also send a complaint to the Consumer Financial Protection Bureau at consumerfinance.gov/complaint, which forwards it to the company for a response. If the loan itself was opened through misrepresentation, that is a separate question from the credit report, and [our guide to solar credit score fears](/blog/solar-credit-score-fears) explains how the two connect.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Pull your free reports from all three bureaus at AnnualCreditReport.com. The FTC confirms weekly free reports there are now permanent.',
          'Circle every solar-loan entry that is wrong and write one sentence per item on why.',
          'Gather the proof for each item: statements, payment confirmations, letters and your loan agreement. The [solar loan document checklist](/blog/solar-loan-document-checklist) helps.',
          'Send a written dispute to each bureau showing the error and a direct dispute to the lender, by a method that proves delivery.',
          'Put the date you sent each one on a calendar, then count 30 days and check for results.',
        ],
      },
      {
        type: 'p',
        content: 'If the entry you are disputing is from a company you did not expect, the next step is finding out [who owns your solar loan now](/blog/who-owns-my-solar-loan-how-to-find-out).',
      },
      {
        type: 'callout',
        content: 'Disputing a report fixes the record. It does not fix a bad contract. If the loan itself is the problem, a free 15-minute case review looks at how it was sold and what options are realistic. See [how it works](/how-it-works).',
      },
    ],
    relatedSlugs: [
      'solar-credit-score-fears',
      'solar-loan-document-checklist',
      'how-to-file-a-complaint-against-solar-company-attorney-general',
    ],
    faq: [
      {
        q: 'How long does a credit bureau have to investigate a solar loan dispute?',
        a: 'Generally 30 days from receiving your dispute, under 15 U.S.C. 1681i(a)(1)(A). The period can be extended by up to 15 days if you send relevant information during it. The reinvestigation is free.',
      },
      {
        q: 'Should I dispute with the credit bureau or the solar lender?',
        a: 'Both. The CFPB recommends contacting the credit reporting company and the company that provided the information. A lender must investigate a direct dispute sent to the address on your credit report or the address it designates for disputes, under 12 CFR 1022.43.',
      },
      {
        q: 'What should a credit report dispute letter include?',
        a: 'Your name and address, the account name and number, each item you dispute and why it is wrong, a copy of the report page with the error marked, and copies (not originals) of your supporting documents.',
      },
      {
        q: 'Can I get an accurate solar loan removed from my credit report?',
        a: 'A dispute corrects or deletes information that is inaccurate, incomplete or cannot be verified. Accurate information is not removed by a dispute. Problems with how the loan was sold are handled through complaints or legal options, not the credit dispute process.',
      },
      {
        q: 'What if the bureau keeps the solar loan on my report after the dispute?',
        a: 'You can file a brief statement of dispute, which the bureau may limit to 100 words, and later reports must note that the item is disputed. You can also submit a complaint to the CFPB.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 18. How do I get a solar loan payoff letter?
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'solar-loan-payoff-letter-what-it-should-show',
    title: 'How Do I Get a Solar Loan Payoff Letter, and What Should It Show?',
    metaTitle: 'Solar Loan Payoff Letter: How to Get One, What It Shows',
    metaDescription: 'Ask your servicer in writing for a payoff statement. It should show the exact amount, a good-through date, daily interest, fees and how the lien is released.',
    category: 'Financing',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Request a payoff statement in writing from the company that services your solar loan. A useful one shows the exact amount to pay, the date it is good through, the daily interest after that date, any fees, where to send the money, and how any lien or UCC filing will be released.',
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
    heroAlt: 'A homeowner reviewing a printed loan statement at a kitchen table next to a laptop',
    heroCredential: CREDENTIAL,
    ctaText: 'Selling, Refinancing or Paying Off Your Solar Loan?',
    ctaSubtext: 'A free 15-minute review checks the payoff figure against your contract and flags anything that will hold up a sale or refinance.',
    content: [
      {
        type: 'p',
        content: 'Ask your loan servicer in writing for a payoff statement, not a balance. It should show the exact amount, the date it is good through, daily interest after that date, any fees, where and how to pay, and how the lien or UCC filing will be released. If the loan is secured by your dwelling, federal rules require it within seven business days.',
      },
      {
        type: 'p',
        content: 'You usually need a payoff letter for one of three reasons: you are selling the house, you are refinancing, or you want to pay the solar loan off early. In all three, the number on your monthly statement is the wrong number. A payoff figure includes interest up to a specific day, and a title company or new lender will want it on paper.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '7 business days', label: 'Payoff deadline for dwelling-secured loans (12 CFR 1026.36(c)(3))' },
          { value: '14 days', label: 'For a secured party to answer a UCC 9-210 request' },
          { value: '1 free', label: 'UCC 9-210 response every six months' },
        ],
      },
      { type: 'h2', content: 'How do I request a solar loan payoff letter?' },
      {
        type: 'p',
        content: 'Send a written request to the servicer named on your latest statement, asking for a payoff statement good through a specific date. Many servicers also have an online payoff request or a phone line, but a written request creates a date stamp, and that date is what starts the federal clock.',
      },
      {
        type: 'list',
        items: [
          'Your name, the property address and your loan account number.',
          'The date you want the payoff to be good through, such as your expected closing date.',
          'A request that the statement itemize principal, interest, daily interest and every fee.',
          'A request that it explain how and when any lien, fixture filing or UCC financing statement will be released after payment.',
          'If a title company or new lender needs a copy, written permission for the servicer to send it to them.',
        ],
      },
      { type: 'h2', content: 'How fast does the servicer have to send it?' },
      {
        type: 'p',
        content: 'If your solar loan is secured by your dwelling, the servicer must send an accurate payoff statement within a reasonable time and no later than seven business days after receiving your written request. That rule is [12 CFR 1026.36(c)(3)](https://www.law.cornell.edu/cfr/text/12/1026.36), and it also covers a request made by someone acting on your behalf, such as a title company.',
      },
      {
        type: 'p',
        content: 'If the loan is secured by the equipment through a UCC filing, the Uniform Commercial Code gives you a parallel tool. Under [UCC 9-210](https://www.law.cornell.edu/ucc/9/9-210), you can send a signed request for an accounting of the unpaid obligations, or ask the secured party to approve or correct a statement of the amount owed as of a specific date. It must respond within 14 days. You are entitled to one free response in any six-month period, and the fee for additional responses is capped at $25. States adopt the UCC individually, so check your state\'s version if the details matter to you.',
      },
      {
        type: 'warning',
        content: 'Unsecured solar loans are not covered by either rule. The servicer will usually still provide a payoff figure on request, but there may be no federal deadline. Ask early if you are selling, and read your loan agreement for any prepayment terms.',
      },
      { type: 'h2', content: 'What should a solar loan payoff letter show?' },
      {
        type: 'p',
        content: 'A good payoff letter answers every question a title officer would ask, so nothing holds up your closing. Check yours against this list before you rely on it:',
      },
      {
        type: 'list',
        items: [
          'The total payoff amount and the exact date it is good through.',
          'A breakdown: unpaid principal, accrued interest and any fees, each listed separately.',
          'The daily (per diem) interest amount, so the figure can be adjusted if closing moves.',
          'Payment instructions: the wire or mailing details and the reference number to use.',
          'Whether any prepayment fee applies, and the contract section it comes from.',
          'What the lender will file once paid, such as a UCC termination statement or a lien release, and roughly when.',
          'The name and contact details of the person or department responsible for the release.',
        ],
      },
      {
        type: 'image',
        src: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-hero.webp',
        alt: 'A single-storey stucco home with rooftop solar panels at sunset',
        caption: 'If you are selling, the payoff letter and the lien release are the two documents a buyer\'s title company will ask for first.',
      },
      { type: 'h2', content: 'What if the payoff number looks wrong?' },
      {
        type: 'p',
        content: 'Compare it against your loan agreement and your payment history before you pay, and dispute any difference in writing. Common reasons a solar payoff looks high include a loan that re-amortized after an expected tax-credit paydown was not made, fees you were never told about, or payments that did not post during a servicer change.',
      },
      {
        type: 'p',
        content: 'If the figure includes dealer fees or charges that were not disclosed when you signed, that is worth looking at closely. Our guide to [selling a house with a solar loan](/blog/selling-house-with-solar-loan) explains how payoffs work at closing, and the [payment calculator](/calculator) helps you sanity-check what you have already paid.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Find your latest statement and loan agreement, and confirm whether the loan is secured by the home, the equipment, or neither.',
          'Send a written payoff request with a good-through date, keeping a copy and proof of delivery.',
          'If the loan is secured by the equipment, consider a UCC 9-210 request for a statement of account as well.',
          'Check the payoff letter against the seven-item list above, and ask in writing for anything missing.',
          'After payment, ask for written confirmation of the release and check your county records or state UCC filing office to confirm it was filed.',
        ],
      },
      {
        type: 'p',
        content: 'Selling the house is the most common reason for a payoff. The next question is usually whether the panels go with the house at all: [are solar panels a fixture or personal property when you sell?](/blog/are-solar-panels-fixture-or-personal-property)',
      },
      {
        type: 'callout',
        content: 'If the payoff figure surprised you, or the release has not been filed, a free 15-minute case review goes through the numbers with you and lays out the options. See [how it works](/how-it-works). No obligation.',
      },
    ],
    relatedSlugs: [
      'selling-house-with-solar-loan',
      'sell-house-with-solar-panels',
      'solar-loan-document-checklist',
    ],
    faq: [
      {
        q: 'How long does a lender have to send a solar loan payoff statement?',
        a: 'If the loan is secured by your dwelling, no more than seven business days after receiving your written request, under 12 CFR 1026.36(c)(3). If it is secured by the equipment, a UCC 9-210 request must be answered within 14 days. Unsecured loans may have no federal deadline.',
      },
      {
        q: 'What is the difference between my balance and my payoff amount?',
        a: 'The balance on your statement is the principal at a point in time. A payoff amount adds interest up to a specific good-through date and any fees, so it is the exact figure needed to close the loan on that date.',
      },
      {
        q: 'What should a solar loan payoff letter include?',
        a: 'The total payoff and good-through date, an itemized breakdown of principal, interest and fees, the daily interest amount, payment instructions, any prepayment fee and its contract basis, and what release the lender will file after payment.',
      },
      {
        q: 'Is a payoff statement free?',
        a: 'Under UCC 9-210 you are entitled to one free response in any six-month period, and additional responses can cost up to $25. Fees for payoff statements on home-secured loans depend on your loan terms and state law.',
      },
      {
        q: 'How do I make sure the UCC filing is removed after I pay off the loan?',
        a: 'Ask in the payoff request what the lender will file and when, get written confirmation after payment, and check the county recorder or state UCC filing office to confirm the termination or release was recorded.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 19. Are solar panels a fixture or personal property when I sell?
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'are-solar-panels-fixture-or-personal-property',
    title: 'Are Solar Panels a Fixture or Personal Property When I Sell?',
    metaTitle: 'Are Solar Panels a Fixture or Personal Property?',
    metaDescription: 'It depends on who owns them and how they were financed. Leased and PPA panels are personal property for Fannie Mae; owned panels usually go with the house.',
    category: 'Selling Your Home',
    readTime: '9 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'It depends on who owns the panels and how they were financed. Panels you own outright are usually treated as part of the home. Leased or PPA panels belong to the solar company and are personal property. Financed panels can be either, depending on the filing.',
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-hero.webp',
    heroAlt: 'A single-storey stucco home with a row of rooftop solar panels, photographed from the street at sunset',
    heroCredential: CREDENTIAL,
    ctaText: 'Selling a Home With Solar That Is Not Paid Off?',
    ctaSubtext: 'A free 15-minute review reads your solar agreement and tells you plainly how it is likely to be treated in your sale, and what to sort out first.',
    content: [
      {
        type: 'p',
        content: 'It depends on who owns the panels and how they were financed. Panels you own outright are usually treated as part of the home. Leased or PPA panels belong to the solar company, and Fannie Mae treats them as personal property excluded from the appraisal. Separately financed panels can be either, depending on whether a fixture filing was made.',
      },
      {
        type: 'p',
        content: 'The label matters because it decides three practical things in a sale: whether the panels add to the appraised value, whether the buyer\'s lender will count them, and what has to be paid off, transferred or released before closing. Getting it wrong is how sales stall in the last week.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: 'Owned', label: 'Standard requirements apply (Fannie Mae B2-3-04)' },
          { value: 'Leased / PPA', label: 'Personal property, excluded from appraised value' },
          { value: 'Fixture filing', label: 'Treated as a fixture to the real estate' },
        ],
      },
      { type: 'h2', content: 'What is the difference between a fixture and personal property?' },
      {
        type: 'p',
        content: 'A fixture is equipment so connected to the property that the law treats it as part of the real estate; personal property is not. The Uniform Commercial Code defines fixtures as "goods that have become so related to particular real property that an interest in them arises under real property law" ([UCC 9-102(a)(41)](https://www.law.cornell.edu/ucc/9/9-102)).',
      },
      {
        type: 'p',
        content: 'Whether a particular item crosses that line is decided under each state\'s real property law, and courts usually look at how firmly it is attached, whether it was adapted to the property, and what the parties intended. For solar, your contract usually settles the intent question, which is why the agreement is the first document to read.',
      },
      { type: 'h2', content: 'Are leased or PPA solar panels personal property?' },
      {
        type: 'p',
        content: 'Yes, for mortgage purposes: panels leased from or owned by a third party under a lease or power purchase agreement are treated as personal property. Fannie Mae\'s [Selling Guide B2-3-04](https://selling-guide.fanniemae.com/sel/b2-3-04/special-property-eligibility-considerations) states that the value of leased or PPA panels cannot be included in the appraised value, and they are also excluded from the loan-to-value calculation even if the solar company has recorded a precautionary UCC filing.',
      },
      {
        type: 'p',
        content: 'In a sale, that means the lease or PPA does not simply transfer with the deed. It has to be assumed by the buyer, bought out, or otherwise dealt with under the agreement\'s own transfer terms. Our guide to [selling a home with PPA or leased panels](/blog/selling-home-with-solar-ppa-panels-transfer-or-cancel) covers those options.',
      },
      {
        type: 'image',
        src: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-meter-inverter.webp',
        alt: 'An electric meter and an inverter mounted on a stucco wall beneath rooftop solar panels',
        caption: 'The equipment looks the same whether you own it or lease it. The paperwork, not the hardware, decides how it is treated in a sale.',
      },
      { type: 'h2', content: 'What about solar panels I bought with a loan?' },
      {
        type: 'p',
        content: 'It depends on how the loan is secured. Fannie Mae\'s guide sets out three situations, and the one that applies to you is in your loan documents:',
      },
      {
        type: 'list',
        items: [
          'Paid off, paid in cash, included in the purchase price, or secured by the existing first mortgage: Fannie Mae\'s standard requirements apply, and the panels are handled like the rest of the home.',
          'Separately financed and secured with a fixture filing: the panels are treated as a fixture to the real estate. The solar debt is counted in the buyer\'s debt and combined loan-to-value calculations, and the panels may contribute to value only if they cannot be repossessed on default.',
          'Separately financed as collateral for non-mortgage debt, without a filing on title: the panels are treated as personal property not affixed to the home, and they add no appraised value.',
        ],
      },
      {
        type: 'p',
        content: 'A fixture filing is a financing statement covering goods that are or will become fixtures, filed in the real property records ([UCC 9-102(a)(40)](https://www.law.cornell.edu/ucc/9/9-102)). If one was filed against your home for the solar loan, a title search will find it, and it usually needs to be paid off and terminated, or handled with the lender\'s agreement, before closing.',
      },
      {
        type: 'warning',
        content: 'If ownership of the panels is unclear, Fannie Mae\'s guide says no value can be given to them unless a UCC personal property search confirms that no non-mortgage lender claims them. Unclear paperwork costs you value at appraisal, so sort it out before you list.',
      },
      { type: 'h2', content: 'Do solar panels add value when I sell?' },
      {
        type: 'p',
        content: 'Owned panels can add value; leased and PPA panels cannot be counted in the appraisal under Fannie Mae\'s rules. How much owned panels add depends on the appraiser, local comparable sales and the system\'s condition, and no fixed figure applies everywhere. Our guide to [selling a house with solar panels](/blog/sell-house-with-solar-panels) covers what buyers and appraisers ask for.',
      },
      { type: 'p', content: 'If a lender recorded a fixture filing against the panels, [what a UCC-1 fixture filing is and how it is ended](/blog/what-is-ucc-1-fixture-filing-solar-panels-terminate) explains what the filing does and who can terminate it.' },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Find your solar agreement and confirm whether it is a cash purchase, a loan, a lease or a PPA.',
          'If it is a loan, read the security section to see whether it is unsecured, secured by the equipment, or secured with a fixture filing.',
          'Search your county recorder\'s records for any fixture filing or UCC filing against the property.',
          'If a loan is outstanding, request a written payoff statement with a good-through date near your expected closing.',
          'Give your listing agent and title company copies of the agreement early, so the solar question is solved before an offer.',
        ],
      },
      {
        type: 'p',
        content: 'If there is a loan to clear, the next step is getting the exact number: [how to get a solar loan payoff letter, and what it should show](/blog/solar-loan-payoff-letter-what-it-should-show). For the full sale picture, see [selling a house with a solar loan](/blog/selling-house-with-solar-loan).',
      },
      {
        type: 'callout',
        content: 'If your agreement makes the sale harder than it should be, a free 15-minute case review reads it with you and lays out the realistic options, from buyer assumption to payoff to keeping the system. See [how it works](/how-it-works). No obligation.',
      },
    ],
    relatedSlugs: [
      'sell-house-with-solar-panels',
      'selling-house-with-solar-loan',
      'selling-home-with-solar-ppa-panels-transfer-or-cancel',
    ],
    faq: [
      {
        q: 'Are solar panels considered real property or personal property?',
        a: 'It depends on ownership and financing. Panels owned by the homeowner are usually treated as part of the home. Leased or PPA panels owned by a solar company are treated as personal property under Fannie Mae\'s Selling Guide. Separately financed panels are treated as a fixture if a fixture filing was made.',
      },
      {
        q: 'Do leased solar panels count toward my home\'s appraised value?',
        a: 'No, for loans sold to Fannie Mae. Its Selling Guide states the value of leased or PPA panels cannot be included in the appraised value, and they are excluded from the loan-to-value calculation even if a precautionary UCC filing exists.',
      },
      {
        q: 'What is a fixture under the UCC?',
        a: 'UCC 9-102(a)(41) defines fixtures as goods that have become so related to particular real property that an interest in them arises under real property law. Whether specific equipment qualifies is decided under each state\'s real property law.',
      },
      {
        q: 'Does a solar fixture filing have to be cleared before I sell?',
        a: 'A fixture filing will show up in the buyer\'s title search. It usually needs to be paid off and terminated, or handled with the lender\'s agreement, before closing. Request a payoff statement early so it does not delay the sale.',
      },
      {
        q: 'Do solar panels go with the house when I sell?',
        a: 'Owned panels normally go with the house. Leased and PPA panels stay the property of the solar company and must be assumed by the buyer, bought out, or handled under the agreement\'s transfer terms.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 20 (replacement). Debt collector contacts about a solar loan
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'debt-collector-solar-loan-your-rights',
    title: 'What Are My Rights If a Debt Collector Contacts Me About a Solar Loan?',
    metaTitle: 'Debt Collector Calling About a Solar Loan? Your Rights',
    metaDescription: 'A debt collector must send a validation notice. You have 30 days to dispute in writing, and collection of the disputed amount pauses until it is verified.',
    category: 'Financing',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Under the Fair Debt Collection Practices Act, a third-party collector must send you a written validation notice. If you dispute the debt in writing within 30 days, it must pause collecting the disputed amount until it sends verification. Contact is limited to 8 a.m. to 9 p.m. unless you agree otherwise.',
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
    heroAlt: 'A homeowner at a kitchen table reading a letter beside a laptop and a cup of coffee',
    heroCredential: CREDENTIAL,
    ctaText: 'A Collector Is Calling About Your Solar Loan?',
    ctaSubtext: 'A free 15-minute review looks at the notice, the loan and the contract behind it, and explains your realistic options in plain language.',
    content: [
      {
        type: 'p',
        content: 'A third-party debt collector must send you a written validation notice within five days of first contacting you. If you dispute the debt in writing within 30 days of receiving it, the collector must pause collecting the disputed amount until it sends verification. Unless you agree otherwise, it should only contact you between 8 a.m. and 9 p.m.',
      },
      {
        type: 'p',
        content: 'A call from a collector about a solar loan is stressful, especially if you believe the loan was sold to you on false promises or the system never worked. The rights below come from the federal Fair Debt Collection Practices Act. They do not make a debt disappear, but they give you time, information and control over how you are contacted, which is what you need to make a good decision.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '5 days', label: 'For the collector to send a validation notice (15 U.S.C. 1692g(a))' },
          { value: '30 days', label: 'To dispute the debt in writing after receiving the notice' },
          { value: '8 a.m. to 9 p.m.', label: 'Presumed convenient contact hours, your local time (15 U.S.C. 1692c)' },
        ],
      },
      { type: 'h2', content: 'Does the FDCPA apply to my solar lender?' },
      {
        type: 'p',
        content: 'Usually not to the original lender collecting its own loan, but yes to a third-party debt collector collecting it for someone else. The Act is aimed at debt collectors. If the letters and calls come from your solar lender or its servicer under its own name, other rules apply, including the credit reporting protections covered in [how to dispute a solar loan on your credit report](/blog/how-to-dispute-solar-loan-on-credit-report).',
      },
      {
        type: 'p',
        content: 'If you are not sure who the caller represents, ask in writing. You are entitled to know which creditor the debt is owed to, and confirming [who owns your solar loan now](/blog/who-owns-my-solar-loan-how-to-find-out) is often the first step.',
      },
      { type: 'h2', content: 'What must a debt validation notice tell me?' },
      {
        type: 'p',
        content: 'The notice must state the amount of the debt, the name of the creditor it is owed to, and your rights to dispute it and to request the name and address of the original creditor. Under [15 U.S.C. 1692g(a)](https://www.law.cornell.edu/uscode/text/15/1692g), the collector must send it within five days after its first communication with you, unless that information was already in the first communication or you have paid the debt.',
      },
      {
        type: 'p',
        content: 'Check the notice against your own records. Does the amount match your last statement, plus any interest and fees your contract allows? Is the creditor a company you recognise from your loan paperwork or a transfer notice? A mismatch is a reason to dispute, and the [solar loan document checklist](/blog/solar-loan-document-checklist) shows what to have on hand.',
      },
      {
        type: 'image',
        src: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-court-paperwork.webp',
        alt: 'A stack of documents beside a clipboard and pen on a wooden desk',
        caption: 'Compare the validation notice with your loan agreement and last statement before you respond.',
      },
      { type: 'h2', content: 'How do I dispute a solar debt with a collector?' },
      {
        type: 'p',
        content: 'Send the collector a written dispute within 30 days of receiving the validation notice. Under 15 U.S.C. 1692g(b), once you dispute in writing within that period, the collector must stop collecting the debt, or the disputed part of it, until it obtains verification or a copy of a judgment and mails it to you.',
      },
      {
        type: 'list',
        items: [
          'Your name, address and the reference number from the collector\'s notice.',
          'A plain statement that you dispute the debt, or the specific part you dispute, and why.',
          'A request for verification of the debt and the name and address of the original creditor.',
          'Copies, not originals, of anything that supports your position, such as your loan agreement, statements or a cancellation notice.',
          'Send it by a method that gives you proof of delivery, and keep a copy.',
        ],
      },
      {
        type: 'warning',
        content: 'Disputing a debt is not the same as not owing it. A dispute pauses collection of the disputed amount until verification is sent; it does not cancel the loan. Before you make any decision about payments, understand the consequences. Our guide to [solar credit score fears](/blog/solar-credit-score-fears) and the CFPB\'s debt collection resources at consumerfinance.gov are good places to start.',
      },
      { type: 'h2', content: 'Can I control when and how a collector contacts me?' },
      {
        type: 'p',
        content: 'Yes. Under [15 U.S.C. 1692c](https://www.law.cornell.edu/uscode/text/15/1692c), a collector may not contact you at a time or place it knows, or should know, is inconvenient, and without other information it must assume convenient hours are 8 a.m. to 9 p.m. your local time. If you tell a collector in writing that you want it to stop contacting you, it must generally stop, except to confirm it is ending its efforts or to notify you of a specific remedy it or the creditor may take.',
      },
      {
        type: 'p',
        content: 'Asking a collector to stop contacting you limits calls, but it does not resolve the debt, and the creditor may still pursue the remedies the law allows. Many people find it more useful to ask that contact be in writing only, so there is a record of everything said.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Write down the collector\'s name, address, phone number and the creditor it says it represents.',
          'Find the validation notice and mark the date you received it. Count 30 days.',
          'Compare the amount and creditor with your loan agreement, last statement and any transfer notice.',
          'If anything is wrong or unclear, send a written dispute and verification request within the 30 days.',
          'Pull your free credit reports at AnnualCreditReport.com and check how the account is being reported.',
          'If the collector breaks the rules, submit a complaint to the CFPB at consumerfinance.gov/complaint or to your state attorney general. [Our complaint guide](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) explains the attorney general route.',
        ],
      },
      {
        type: 'p',
        content: 'If the debt exists because of how the solar deal was sold, the collector is only the last link in the chain. [Solar payment shock: what to do when the bill is more than you were told](/blog/solar-payment-shock-help) looks at the contract side.',
      },
      {
        type: 'callout',
        content: 'Collector calls are often the moment people finally look at the original contract. A free 15-minute case review reads the notice and the agreement with you and explains your realistic options, with no pressure. See [how it works](/how-it-works).',
      },
    ],
    relatedSlugs: [
      'solar-credit-score-fears',
      'solar-payment-shock-help',
      'solar-loan-document-checklist',
    ],
    faq: [
      {
        q: 'How long do I have to dispute a solar debt with a collector?',
        a: '30 days after you receive the validation notice, under 15 U.S.C. 1692g. If you dispute in writing within that period, the collector must stop collecting the disputed amount until it mails you verification or a copy of a judgment.',
      },
      {
        q: 'Does the Fair Debt Collection Practices Act cover my solar lender?',
        a: 'The Act is aimed at debt collectors, and it generally does not cover an original lender collecting its own loan under its own name. It does cover a third-party collector collecting the solar loan for someone else.',
      },
      {
        q: 'What times can a debt collector call me?',
        a: 'Unless it knows otherwise, a collector must assume convenient hours are after 8 a.m. and before 9 p.m. your local time, under 15 U.S.C. 1692c(a)(1). It also may not contact you at a time or place it knows is inconvenient.',
      },
      {
        q: 'Can I make a debt collector stop contacting me?',
        a: 'Yes. If you tell a collector in writing that you want it to stop contacting you, it must generally stop, except to confirm it is ending its efforts or to tell you about a specific remedy. This limits contact but does not resolve the debt.',
      },
      {
        q: 'Where do I complain about a debt collector?',
        a: 'You can submit a complaint to the Consumer Financial Protection Bureau at consumerfinance.gov/complaint, and to your state attorney general.',
      },
    ],
  },
];
