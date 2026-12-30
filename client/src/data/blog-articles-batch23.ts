// Batch 23 — Question-style (People Also Ask / AEO) articles, theme A:
// cancelling, rescission and contract terms for solar contracts.
//
// Why these five: the library already answers "can you cancel in 3 days"
// (solar-contract-rescission-rights) and the company-specific cancel guides.
// These five answer the adjacent questions a homeowner types next and that no
// existing page answers directly:
//   1. what is left after the 3-day window closes
//   2. whether a contract signed on a tablet is binding
//   3. whether you can cancel before installation starts
//   4. what a salesperson is actually required to tell and hand you
//   5. whether installer problems can be raised against the lender (FTC Holder Rule)
//
// Primary sources, fetched and read 15 December 2026:
//   - 16 CFR Part 429 (FTC Cooling-Off Rule), sections 429.0, 429.1, 429.2 — ecfr.gov
//   - 16 CFR Part 433 (FTC Holder Rule), sections 433.1, 433.2 — ecfr.gov
//   - 12 CFR 1026.23 (Regulation Z, right of rescission) — consumerfinance.gov
//   - 15 U.S.C. 7001 (E-SIGN Act) — law.cornell.edu
//
// GOVERNANCE: facts are limited to what those texts say. No state-specific
// deadline is asserted. No outcome claims, no "stop paying", no free-letter
// promise (templates and options only), no universal cancellation rights.

import type { BlogPost } from './blog';

export const batch23BlogPosts: BlogPost[] = [

  // ───────────────────────────────────────────────────────────────────────
  // 1. After the 3-day window
  // ───────────────────────────────────────────────────────────────────────
  {
    slug: 'can-you-cancel-a-solar-contract-after-the-3-day-window',
    title: 'Can You Cancel a Solar Contract After the 3-Day Window Has Passed?',
    // 25 Dec 2026 CTR-rescue variant B (missed-deadline scenario + year + payoff).
    metaTitle: 'Missed the 3-Day Solar Cancellation Window? 2026 Options',
    metaDescription: "Past day three, cooling-off is closed — but rescission defects, seller mistakes and contract terms can still apply. Which route fits which fact. Free review.",
    category: 'Legal Rights',
    readTime: '8 min read',
    // Narration (16 Dec 2026): same player, voice and method as solar-contract-cancellation-cost; served from client/public/blog-audio.
    audioUrl: '/blog-audio/can-you-cancel-a-solar-contract-after-the-3-day-window.mp3',
    audioTitle: 'Listen to this article (7 min)',
    audioDuration: 447,
    publishDate: 'December 15, 2026',
    excerpt: 'The FTC 3-day right to cancel ends at midnight of the third business day, but it is rarely the only thing in a solar deal. The contract itself, the loan paperwork and the way the sale was made can each open or close other options.',
    heroImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80',
    heroAlt: 'homeowner reviewing a written solar contract cancellation notice',
    heroCredential: 'Checked against 16 CFR Part 429 and 12 CFR 1026.23, 15 December 2026. General information, not legal advice.',
    ctaText: 'Get a Free 15-Minute Case Review',
    ctaSubtext: 'Bring the contract and loan papers. We will tell you plainly which routes could apply to your documents and which do not. No obligation.',
    content: [
      {
        type: 'p',
        content: 'Often yes, but not through the 3-day right. The FTC Cooling-Off Rule ends at midnight of the third business day, and after that a solar contract can generally be exited only through something else: a cancellation or termination clause in the contract, a separate right attached to the financing, or a claim based on how the sale was made. Which one applies depends on your documents.',
      },
      {
        type: 'p',
        content: 'Missing the window feels final, and for that one right it is. But a solar deal is usually several agreements stacked together: the installation contract, a loan or lease, and often a utility interconnection application. Each has its own terms. This page walks through what is left to check, in the order worth checking it.',
      },
      {
        type: 'image',
        src: 'https://breakyoursolarcontract.com/blog-images/three-day-window-routes-infographic.webp',
        alt: 'Infographic: missed the 3-day window? Six routes that may still apply and the documents to gather.',
        caption: 'Missed the 3-day window? Six routes that may still apply, and the documents to gather before a review. Tap the image to open it full size.',
        maxWidth: 800,
        width: 1024,
        height: 1024,
      },
      {
        type: 'video',
        src: '/blog-videos/can-you-cancel-a-solar-contract-after-the-3-day-window.mp4',
        poster: '/blog-videos/can-you-cancel-a-solar-contract-after-the-3-day-window-poster.webp',
        youtubeId: 'mESB--kGdtc',
        videoName: 'Can You Cancel a Solar Contract After the 3-Day Window?',
        videoDescription: 'A 5-minute explainer on what the FTC Cooling-Off Rule covers, when the 3-business-day window ends, and what can still matter after day three: the contract clause, the loan rescission right, how the sale was made, and state rules.',
        videoUploadDate: '2026-12-17T04:02:34+00:00',
        videoDuration: 'PT5M24S',
        caption: 'Prefer video? Watch the 5-minute breakdown of what can still apply after the 3-day window.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '3 business days', label: 'FTC Cooling-Off window (16 CFR 429.1)' },
          { value: '10 business days', label: 'Seller refund deadline after a valid notice' },
          { value: '3 years', label: 'Outer limit of the Reg Z loan rescission right if required notices were never delivered' },
        ],
      },
      { type: 'h2', content: 'When exactly does the 3-day window end?' },
      {
        type: 'p',
        content: 'Under [16 CFR 429.1](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-429/section-429.1), a covered buyer may cancel at any time before midnight of the third business day after the sale. The rule defines a business day as any calendar day except Sunday or a federal holiday, so a Saturday counts and a Sunday does not. A contract signed on a Friday evening therefore runs through midnight on the following Tuesday, unless a federal holiday falls in between. State windows can be longer; see the [50-state cancellation table](/blog/solar-contract-cancellation-period-by-state).',
      },
      {
        type: 'p',
        content: 'Before you decide the window has closed, check the dates on your own paperwork. The rule requires the seller to complete the notice of cancellation, including the date of the transaction and the last day to cancel, before handing it to you. If your copy is blank, has no deadline, or was never given to you, that is worth noting. Where a seller failed to give the required notice, that failure is itself addressed by the rule, which is covered in our guide to what a solar salesperson must tell you about the right to cancel.',
      },
      { type: 'h2', content: 'What can still apply after day three?' },
      {
        type: 'list',
        items: [
          'The contract\'s own cancellation or termination clause. Read the section on cancellation, termination and fees. Some contracts allow cancellation before work starts, sometimes with a stated charge. Know the exact wording and any deadline before you act.',
          'The loan\'s separate rescission right. Under Regulation Z (12 CFR 1026.23), a consumer has a right to rescind a credit transaction that places a security interest in their principal dwelling. The period is until midnight of the third business day after the later of consummation, delivery of the notice of the right to rescind, or delivery of the material disclosures. If the required notice or disclosures were never delivered, the right expires three years after consummation instead. Many solar loans are unsecured, so this applies only where the paperwork shows a security interest in your home.',
          'Claims based on how the sale was made. A seller may not misrepresent your right to cancel (16 CFR 429.1(f)). Other statements made to sell the system, such as savings or incentives, may raise state consumer-protection questions that a state attorney general or a lawyer can assess.',
          'State rules. A state can give a longer or different cancellation right than the federal rule. The federal rule says it does not exempt a seller from complying with state law ([16 CFR 429.2](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-429/section-429.2)). The [50-state table](/blog/solar-contract-cancellation-period-by-state) lists each state.',
        ],
      },
      {
        type: 'warning',
        content: 'Do not send a rescission notice copied from a template without checking which agreement it is aimed at. A notice that cites the wrong right, or goes to the wrong company, can cost you time you cannot get back. Keep every document, and keep proof of when and how anything you send was delivered.',
      },
      { type: 'h2', content: 'What should you do this week?' },
      {
        type: 'list',
        items: [
          'Gather every page you signed or received: contract, any notice of cancellation, loan disclosures, and the email confirming each.',
          'Write down the dates: when you signed, when the loan documents were signed, and when work began.',
          'Find the cancellation, termination and fees sections of the contract and read them in full.',
          'Check whether your loan paperwork mentions a security interest in your home, a mortgage, or a lien. See our [solar loan document checklist](/blog/solar-loan-document-checklist) for what to look for.',
          'Send any cancellation in writing, in the manner the contract specifies, and keep proof of delivery.',
        ],
      },
      { type: 'h2', content: 'Is there anything to be careful about?' },
      {
        type: 'p',
        content: 'Two things. First, cancelling the installation contract does not automatically cancel a loan taken out through it. They can be separate agreements with separate companies, and the loan may keep running unless it is also dealt with. If the loan carries the FTC Holder Rule notice, installer problems may be raised with the lender too. Our guide to [what happens if you fall behind on a solar loan](/blog/what-happens-if-i-stop-paying-solar-loan) explains why that needs a plan rather than a guess.',
      },
      {
        type: 'p',
        content: 'Second, no page can tell you whether a specific contract can be exited. Dates, state law and the exact wording decide that. If you want a second pair of eyes, [how to get out of a solar contract](/blog/how-to-get-out-of-a-solar-contract) lays out the options in full, and our [cancellation letter template](/free-cancellation-letter) gives you a starting point to adapt to your own paperwork.',
      },
      {
        type: 'callout',
        content: 'Next question most people have: what if the work has not started yet? Read can you cancel a solar contract before installation.',
      },
      // Closing takeaways + case review CTA (16 Dec 2026, owner request).
      { type: 'h2', content: 'The takeaways, and an easy next step' },
      { type: 'p', content: 'So the takeaways are pretty simple. Missing the 3-day window feels final. For that one right it is, but it\'s rarely the end of the road. Here\'s what to remember:' },
      { type: 'list', items: [
        'The 3-day right ends at midnight of the third business day, but it is rarely the only thing in a solar deal.',
        'Sometimes the window never really closed, because the required notices or disclosures were never delivered.',
        'The contract itself, the loan paperwork and the way the sale was made can each open or close other options, so your documents decide.',
      ] },
      { type: 'p', content: 'If you want to know whether you have real grounds to cancel, the next step is a free 15-minute case review. Solar Freedom is not a law firm. You can book by tapping any of the buttons on this page, or [book here](#case-review). Or [call](tel:9049214971) or [text](sms:9049214971) our AI assistant at (904) 921-4971 for a very short conversation. She\'ll gather the basics and book you with one of our solar advocates. She doesn\'t give legal advice, but she\'s informative and easy to talk to. Give her a try; we\'d love your feedback.' },
    ],
    relatedSlugs: [
      'solar-contract-rescission-rights',
      'how-to-get-out-of-a-solar-contract',
      'what-happens-if-i-stop-paying-solar-loan',
    ],
    faq: [
      {
        q: 'Can you cancel a solar contract after 3 days?',
        a: 'Not under the FTC 3-day right, which ends at midnight of the third business day. Other routes may still exist: a cancellation clause in the contract, a separate right attached to the loan, state law, or a claim based on how the sale was made. Your documents decide which apply.',
      },
      {
        q: 'Do Saturdays count in the 3 business days?',
        a: 'Yes. The FTC rule defines a business day as any calendar day except Sunday or a federal holiday, so Saturdays count.',
      },
      {
        q: 'How long can a solar loan be rescinded?',
        a: 'Where Regulation Z rescission applies, the period is until midnight of the third business day after the last of three events: consummation, delivery of the notice of the right to rescind, and delivery of the material disclosures. If the required notice or disclosures were never delivered, the right expires three years after consummation. It only applies to credit secured by your principal dwelling.',
      },
      {
        q: 'Does cancelling the solar contract cancel the solar loan?',
        a: 'Not automatically. The installation contract and the loan can be separate agreements with separate companies. Check each document for its own cancellation terms and deal with both in writing.',
      },
      {
        q: 'Who can I report a misleading solar sale to?',
        a: 'Your state attorney general\'s consumer protection office takes complaints, and so does the FTC. See our guide to filing a complaint with your attorney general.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  // 2. Tablet signature
  // ───────────────────────────────────────────────────────────────────────
  {
    slug: 'is-a-solar-contract-signed-on-a-tablet-legally-binding',
    title: 'Is a Solar Contract Signed on a Tablet Legally Binding?',
    metaTitle: 'Is a Solar Contract Signed on a Tablet Binding?',
    metaDescription: 'Under the federal E-SIGN Act a signature cannot be denied effect just because it is electronic. See what that means, and what it does not, for a solar deal.',
    category: 'Legal Rights',
    readTime: '7 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Signing on a tablet or phone does not make a solar contract invalid. Federal law says an electronic signature cannot be denied effect solely because it is electronic. What matters is what the contract says and whether you got the copies and notices the law requires.',
    heroImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80',
    heroAlt: 'homeowner reviewing solar contract paperwork',
    heroCredential: 'Checked against 15 U.S.C. 7001 and 16 CFR 429.1, 15 December 2026. General information, not legal advice.',
    ctaText: 'Get a Free 15-Minute Case Review',
    ctaSubtext: 'If you signed on a tablet and never received a copy, bring what you have. We will walk through what the paperwork shows. No obligation.',
    content: [
      {
        type: 'p',
        content: 'Generally yes. Under the federal E-SIGN Act (15 U.S.C. 7001), a signature or contract cannot be denied legal effect solely because it is in electronic form. So a solar contract signed on a salesperson\'s tablet is not automatically invalid. But "binding" is not the same as "beyond question": your cancellation rights and your right to a copy still apply.',
      },
      {
        type: 'p',
        content: 'Many homeowners feel that something signed with a finger on a screen, at a kitchen table, with the pages flipping past, cannot really count. That instinct is understandable, and it is the wrong lever. The better question is what the law requires to have happened around the signature, and whether it did.',
      },
      {
        type: 'callout',
        content: 'Short version: a tablet signature is valid in itself. Missing copies, missing cancellation notices, or things you were told that are not in the document are separate issues, and those are the ones worth checking.',
      },
      { type: 'h2', content: 'What does the E-SIGN Act actually say?' },
      {
        type: 'p',
        content: 'Section 7001(a) provides that a signature, contract or other record relating to a transaction in interstate commerce may not be denied legal effect, validity or enforceability solely because it is in electronic form, and that a contract may not be denied effect solely because an electronic signature or record was used in forming it. The key word is "solely". Electronic form alone is not a defense. A contract can still be challenged on other grounds, such as misrepresentation.',
      },
      {
        type: 'p',
        content: 'The Act also contains a consumer-protection layer. Where a law requires information to be given to a consumer in writing, electronic delivery can satisfy that only if the consumer has affirmatively consented to electronic records and has not withdrawn that consent. Before consenting, the consumer must receive specified disclosures, and the consent must be given in a way that reasonably demonstrates the consumer can actually access the electronic format that will be used.',
      },
      { type: 'h2', content: 'Does signing on a tablet change my 3-day right to cancel?' },
      {
        type: 'p',
        content: 'The signing device is not what decides it. The FTC Cooling-Off Rule (16 CFR Part 429) turns on where and how the sale was made, not on whether ink or a screen was used. Where it applies, the seller must give you a completed copy of the contract or receipt and a completed notice of cancellation, in the same language as the sales pitch, and must tell you about the right to cancel orally at the time you sign (16 CFR 429.1). It covers sales made at your home or at a place other than the seller\'s place of business; it does not cover sales conducted entirely by mail or telephone.',
      },
      {
        type: 'p',
        content: 'A tablet sale at your kitchen table is the kind of in-person, at-home sale the rule was written for. If you were never given the notice, or never received a copy of what you signed, write that down with the date. Our guide to [what a solar salesperson must tell you about the right to cancel](/blog/what-must-a-solar-salesperson-tell-you-about-the-right-to-cancel) lists each item.',
      },
      { type: 'h2', content: 'What should you do if you signed on a tablet?' },
      {
        type: 'list',
        items: [
          'Check your email, including spam, for the signed document and any notice of cancellation. Save every one as a PDF.',
          'If you received nothing, ask the company in writing for a complete copy of everything you signed, with all pages, and keep the request.',
          'Read the document you receive against what you were told. Compare price, payment terms, any escalator and any savings statements.',
          'Note the date you signed and count three business days (Sundays and federal holidays do not count).',
          'If something you were promised is missing, ask for it to be added in writing before you rely on it.',
        ],
      },
      {
        type: 'warning',
        content: 'Do not assume an electronic signature means you have no options, and do not assume it means you have an easy exit. Neither is true. Your options come from the contract terms, the financing paperwork, state law and how the sale was made.',
      },
      { type: 'h2', content: 'Why do the details of a tablet signing matter?' },
      {
        type: 'p',
        content: 'Because disputes usually come down to proof. A tablet process can scroll past pages, auto-fill dates, or send documents to an email address you did not check. Keeping the originals, and the timestamps in the emails that carried them, is what lets you show what you received and when. Our [solar loan document checklist](/blog/solar-loan-document-checklist) shows which pages matter most, and [solar fraud warning signs](/blog/solar-fraud-warning-signs) explains patterns worth watching for.',
      },
      {
        type: 'p',
        content: 'If you already regret the deal, [solar contract regret: what to do](/blog/solar-contract-regret-what-to-do) is the calm, step-by-step place to continue.',
      },
    ],
    relatedSlugs: [
      'solar-contract-rescission-rights',
      'solar-loan-document-checklist',
      'solar-contract-regret-what-to-do',
    ],
    faq: [
      {
        q: 'Is an electronic signature on a solar contract legally valid?',
        a: 'Generally yes. The E-SIGN Act, 15 U.S.C. 7001(a), says a signature or contract may not be denied legal effect solely because it is in electronic form. It can still be challenged on other grounds.',
      },
      {
        q: 'Do I still get a 3-day right to cancel if I signed on a tablet?',
        a: 'The signing method does not decide it. The FTC Cooling-Off Rule depends on where and how the sale was made. Sales made at your home or away from the seller\'s place of business can be covered, with exclusions such as sales conducted entirely by mail or telephone.',
      },
      {
        q: 'What if I never received a copy of what I signed?',
        a: 'Ask the company in writing for a complete copy of everything, keep the request, and note the date. Where the Cooling-Off Rule applies, the seller must give you a completed copy of the contract or receipt at signing.',
      },
      {
        q: 'Can I challenge a contract because I did not read it on the tablet?',
        a: 'Not on that basis alone. Courts generally look at the terms, what was represented and what the law required. If statements made to sell the system are not in the contract or were misleading, that is a separate question for your state attorney general or a lawyer.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  // 3. Before installation
  // ───────────────────────────────────────────────────────────────────────
  {
    slug: 'can-you-cancel-a-solar-contract-before-work-starts',
    title: 'Can You Cancel a Solar Contract Before Installation Starts?',
    metaTitle: 'Can You Cancel a Solar Contract Before Installation?',
    metaDescription: 'Cancelling before work starts is usually easier than after, but it depends on the dates and terms. See the checks to make and what to put in writing.',
    category: 'Legal Rights',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Before installation starts you often have the most options, but the answer depends on your signing date, the contract terms and any financing. Here is what to check first and what to put in writing.',
    heroImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    heroAlt: 'solar panel installation on suburban home',
    heroCredential: 'Checked against 16 CFR 429.1 and 12 CFR 1026.23, 15 December 2026. General information, not legal advice.',
    ctaText: 'Get a Free 15-Minute Case Review',
    ctaSubtext: 'Before work starts is the best time to ask. Bring the contract and any loan papers and we will go through them with you. No obligation.',
    content: [
      {
        type: 'p',
        content: 'Often it is possible, and it is usually the most flexible moment to ask. Whether cancelling before installation is open to you depends on three things: whether you are still inside the 3-day Cooling-Off window, what the contract\'s own cancellation clause says, and whether a loan has already been signed. Check those in that order, and put any cancellation in writing.',
      },
      {
        type: 'p',
        content: 'If your panels have not gone up yet, you are in a stronger position than someone whose roof has already been drilled. The rest of this page explains why, and what to do without making the common mistakes.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: 'Midnight of day 3', label: 'End of the FTC window, counting business days' },
          { value: '10 business days', label: 'Time a seller has to refund after a valid notice' },
          { value: '20 days', label: 'Period for a seller to pick up any goods after notice (16 CFR 429.1)' },
        ],
      },
      { type: 'h2', content: 'Step 1: Are you still inside the 3-day window?' },
      {
        type: 'p',
        content: 'If the sale was made at your home or away from the seller\'s place of business, 16 CFR Part 429 lets a covered buyer cancel any time before midnight of the third business day. A cancellation under the rule is without penalty or obligation, and the seller must refund payments within 10 business days of receiving a valid notice. The seller may not include a waiver of your right to cancel in the contract (16 CFR 429.1(d)).',
      },
      {
        type: 'p',
        content: 'The rule covers sales of $25 or more made at the buyer\'s residence and has exclusions, so confirm it fits your sale. Count the days carefully: Sundays and federal holidays are not business days, Saturdays are. If you are inside the window, sign and date the notice of cancellation included with your paperwork, send it in a way that gives proof of delivery, and keep a copy.',
      },
      { type: 'h2', content: 'Step 2: What does the contract say about cancelling?' },
      {
        type: 'p',
        content: 'After the window, the contract\'s own terms matter. Look for words like cancellation, termination, deposit, restocking, design fee, permit fee and liquidated damages. Some contracts allow cancellation before work starts, some set a charge, and some say nothing. Whatever it says, note any deadline and how notice must be given (mail, email, a named address).',
      },
      {
        type: 'p',
        content: 'Be careful with the word "fee". A charge written clearly into a contract is one thing; a demand that appears only afterward is another. Ask the company to point to the exact clause in writing before you pay anything. Our guide to [how to get out of a solar contract](/blog/how-to-get-out-of-a-solar-contract) covers the clause-by-clause reading in more depth.',
      },
      { type: 'h2', content: 'Step 3: Is there a loan, and is it separate?' },
      {
        type: 'p',
        content: 'Most homeowners finance solar, and the loan is usually a separate agreement with a different company. Cancelling the installation does not automatically cancel it. If the loan is secured by your home, Regulation Z (12 CFR 1026.23) gives a right to rescind until midnight of the third business day after the last of three events: signing, delivery of the notice of the right to rescind, and delivery of the material disclosures. If you also signed a loan, find out whether it is cancelled, whether it has funded, and whether any payment has been sent to the installer.',
      },
      {
        type: 'warning',
        content: 'If the loan has already funded, do not assume the money has come back. Ask the lender in writing for the status of the loan and confirm in writing that it will be closed. Keep the confirmation.',
      },
      { type: 'h2', content: 'What do you put in writing?' },
      {
        type: 'list',
        items: [
          'State clearly that you are cancelling, name the contract and the date you signed.',
          'Send it the way the contract requires, and also by email, and keep proof of delivery for both.',
          'Ask for written confirmation of cancellation and of any refund, with a date.',
          'Notify the lender separately if you signed a loan, and ask for written confirmation there too.',
          'Do not agree to a start date for work, a permit pickup or a site visit while you are cancelling.',
        ],
      },
      {
        type: 'p',
        content: 'If you want a starting point to adapt, our [cancellation letter template](/free-cancellation-letter) shows the structure. It is a template, not advice on your specific contract. For a company-specific example of this exact situation, see [cancelling a Sunrun contract before installation](/blog/cancel-sunrun-solar-contract-before-installation), and for how our review process works, see [how it works](/how-it-works).',
      },
      {
        type: 'callout',
        content: 'Already past this point and the system is installed? The next article answers that: [can you cancel a solar contract after the 3-day window](/blog/can-you-cancel-a-solar-contract-after-the-3-day-window).',
      },
    ],
    relatedSlugs: [
      'solar-contract-rescission-rights',
      'how-to-get-out-of-a-solar-contract',
      'cancel-sunrun-solar-contract-before-installation',
    ],
    faq: [
      {
        q: 'Can I cancel a solar contract before installation?',
        a: 'Often, but it depends on your signing date, the contract\'s cancellation terms and any loan. Inside the 3-day window a covered buyer can cancel without penalty or obligation under 16 CFR Part 429. After it, the contract terms and other rights decide.',
      },
      {
        q: 'Will I get my deposit back if I cancel before installation?',
        a: 'Under the FTC rule, a seller must refund payments within 10 business days of a valid cancellation notice. Outside the window it depends on the contract. Ask the company to point to the exact clause in writing before you pay any charge.',
      },
      {
        q: 'Does cancelling the installer also cancel my solar loan?',
        a: 'Not automatically. The loan is often a separate agreement. Notify the lender in writing and get written confirmation that the loan is closed.',
      },
      {
        q: 'What if the installer says work is already scheduled?',
        a: 'A scheduled date does not remove a valid right to cancel. Put your cancellation in writing, keep proof of delivery, and do not agree to work or site visits while you are cancelling.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  // 4. What a salesperson must tell you
  // ───────────────────────────────────────────────────────────────────────
  {
    slug: 'what-must-a-solar-salesperson-tell-you-about-the-right-to-cancel',
    title: 'What Must a Solar Salesperson Tell You About Your Right to Cancel?',
    metaTitle: 'What a Solar Salesperson Must Say About Cancelling',
    metaDescription: 'Where the FTC Cooling-Off Rule applies, a seller must tell you orally, give a written statement and a completed form. Check your paperwork against the list.',
    category: 'Legal Rights',
    readTime: '7 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Where the FTC Cooling-Off Rule applies, a seller has to do five specific things at signing. Most homeowners have never been told what they are, which makes this a useful checklist to hold against your own paperwork.',
    heroImage: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=1200&q=80',
    heroAlt: 'calculator and solar contract documents showing cancellation costs',
    heroCredential: 'Checked against 16 CFR 429.0, 429.1 and 429.2 on ecfr.gov, 15 December 2026. General information, not legal advice.',
    ctaText: 'Get a Free 15-Minute Case Review',
    ctaSubtext: 'Not sure what your paperwork should have contained? Bring it and we will compare it with the rule. No obligation.',
    content: [
      {
        type: 'p',
        content: 'Where the FTC Cooling-Off Rule covers the sale, the seller must tell you orally about the right to cancel when you sign, put a cancellation statement in the contract or receipt, give you a completed notice of cancellation form, give you a copy of what you signed, and never misrepresent or waive your right to cancel (16 CFR 429.1). Check each item against your own paperwork.',
      },
      {
        type: 'p',
        content: 'Most people only hear about the 3-day right from a company after something goes wrong. The rule is more specific than that: it lists what has to happen at the table. Knowing the list lets you see, calmly and with documents, what actually happened in your sale.',
      },
      { type: 'h2', content: 'Does the rule cover my solar sale?' },
      {
        type: 'p',
        content: 'Not every sale. The rule covers a sale where the seller personally solicits the buyer and the buyer\'s agreement is made at a place other than the seller\'s place of business, such as the buyer\'s home, for $25 or more at the buyer\'s residence (16 CFR 429.0). It excludes transactions conducted and completed entirely by mail or telephone, and others such as real property and insurance. So a sale at your kitchen table is the central case; a sale you completed entirely online or by phone is not.',
      },
      {
        type: 'p',
        content: 'The rule also does not replace state law. Section 429.2 says it does not exempt a seller from complying with state law, and it treats a state rule as inconsistent only where it gives a weaker right or allows a cancellation fee. Some states add their own rules for home-solicited solar sales, so check yours with your attorney general\'s consumer page.',
      },
      { type: 'h2', content: 'The five things the seller must do' },
      {
        type: 'list',
        items: [
          'Tell you orally. At the time you sign, the seller must tell you about your right to cancel (16 CFR 429.1(e)).',
          'Include a written statement. The contract or receipt must say, in bold type of at least 10 points, in the language used in the sales pitch, that you may cancel at any time before midnight of the third business day (429.1(a)).',
          'Give you a completed notice of cancellation. A form titled "Notice of Cancellation" or "Notice of Right to Cancel", stating that you may cancel without any penalty or obligation within three business days, with the seller\'s name and address, the date of the sale and the last day to cancel filled in (429.1(b) and (c)).',
          'Give you a copy of what you signed, completed, at the time of signing (429.1(a)).',
          'Not waive or misrepresent your right. A contract may not contain a waiver of your right to cancel, and the seller may not misrepresent it in any manner (429.1(d) and (f)).',
        ],
      },
      {
        type: 'stat-block',
        stats: [
          { value: '5', label: 'Seller duties at signing' },
          { value: '$25+', label: 'Threshold for a sale at your residence' },
          { value: '10 business days', label: 'Refund deadline after valid notice (429.1(g))' },
        ],
      },
      { type: 'h2', content: 'What if your paperwork does not match?' },
      {
        type: 'p',
        content: 'Do not guess at consequences. The rule lists failing to do these things as an unfair or deceptive practice, which is an FTC enforcement matter. How a missed notice affects your own cancellation deadline can depend on state law and the facts, so a lawyer or your state attorney general is the right place to ask, not a blog post, including this one.',
      },
      {
        type: 'p',
        content: 'What you can do now is document what happened. Write down the date you signed, who was in the room, what was said about cancelling, and what you were handed. Photograph every page you hold. If you were never given a copy, ask for it in writing. Then, if you want to act, [how to file a complaint with your attorney general](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) walks through the process and [solar fraud warning signs](/blog/solar-fraud-warning-signs) shows what to compare against.',
      },
      {
        type: 'warning',
        content: 'A salesperson who tells you that you "cannot cancel", or that the window "does not apply to solar", may be misrepresenting your right. Do not argue about it at the door. Ask for the statement in writing and check it against the rule yourself.',
      },
      { type: 'p', content: 'If you checked the list and the cancellation form is missing, the next question is whether the clock ever started. [Does the 3-day clock start if you were never given a cancellation form?](/blog/never-given-cancellation-form-does-3-day-clock-start) covers that, including the California rule.' },
      { type: 'h2', content: 'What should you check this week?' },
      {
        type: 'list',
        items: [
          'Find the notice of cancellation form. Is it filled in, with a date and a last day to cancel?',
          'Find the written cancellation statement in the contract. Is it in bold type and in the language the pitch was given in?',
          'Confirm you received a complete copy at signing, not days later. If you signed on a tablet, see [is a solar contract signed on a tablet binding](/blog/is-a-solar-contract-signed-on-a-tablet-legally-binding).',
          'Write down what you were told aloud about cancelling.',
          'If you still have time inside the window, act in writing and keep proof of delivery.',
        ],
      },
      {
        type: 'p',
        content: 'If the window has passed, [can you cancel a solar contract after the 3-day window](/blog/can-you-cancel-a-solar-contract-after-the-3-day-window) covers the other routes, and the full overview is in [solar contract rescission rights](/blog/solar-contract-rescission-rights).',
      },
    ],
    relatedSlugs: [
      'solar-contract-rescission-rights',
      'how-to-file-a-complaint-against-solar-company-attorney-general',
      'solar-fraud-warning-signs',
    ],
    faq: [
      {
        q: 'What must a salesperson tell you about the 3-day right to cancel?',
        a: 'Where the FTC rule applies, the seller must tell you orally at signing, include a written statement in the contract or receipt, give you a completed notice of cancellation, give you a copy of what you signed, and not waive or misrepresent your right (16 CFR 429.1).',
      },
      {
        q: 'Does the Cooling-Off Rule apply to every solar sale?',
        a: 'No. It covers sales where the buyer\'s agreement is made away from the seller\'s place of business, such as at your home, for $25 or more at a residence. It excludes sales conducted entirely by mail or telephone, and some other transaction types.',
      },
      {
        q: 'Can a contract take away my right to cancel?',
        a: 'Under 16 CFR 429.1(d), the seller may not include a waiver of your right to cancel in a covered sale.',
      },
      {
        q: 'How fast must I be refunded if I cancel?',
        a: 'Within 10 business days of the seller receiving a valid notice of cancellation, the seller must refund payments and cancel any related security interest (16 CFR 429.1(g)).',
      },
      {
        q: 'Where do I report a seller who did not follow the rule?',
        a: 'The FTC and your state attorney general\'s consumer protection office both accept complaints. See our guide to reporting solar fraud to your attorney general.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────
  // 5. FTC Holder Rule
  // ───────────────────────────────────────────────────────────────────────
  {
    slug: 'can-you-raise-installer-problems-with-your-solar-lender-holder-rule',
    title: 'Can You Raise Installer Problems Against Your Solar Lender? The FTC Holder Rule',
    metaTitle: 'FTC Holder Rule and Your Solar Loan: What It Says',
    metaDescription: 'The FTC Holder Rule can put a notice in your loan that lets you raise claims against the lender. See the exact wording, what it covers and its limit.',
    category: 'Legal Rights',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'If your solar loan contains the FTC Holder Rule notice, claims you have against the installer may also be raised against whoever holds the loan, up to the amount you paid. Here is the exact wording, how to find it, and what it does not do.',
    heroImage: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=80',
    heroAlt: 'solar panels on residential home',
    heroCredential: 'Checked against 16 CFR 433.1 and 433.2 on ecfr.gov, 15 December 2026. General information, not legal advice.',
    ctaText: 'Get a Free 15-Minute Case Review',
    ctaSubtext: 'Bring your loan agreement. We will help you find out whether the notice is there and what your options look like. No obligation.',
    content: [
      {
        type: 'p',
        content: 'Sometimes. The FTC Holder Rule (16 CFR Part 433) requires certain consumer credit contracts to carry a notice saying the holder of the loan is subject to all claims and defenses you could raise against the seller, but recovery cannot exceed what you paid. If your solar loan has that notice, an installer problem may be raised against the lender too. Find the notice first.',
      },
      {
        type: 'p',
        content: 'When an installer does not finish the job, misleads you about savings, or goes out of business, the loan usually continues. Many homeowners are told the loan is a separate matter and that nothing can be done. The Holder Rule exists to narrow that gap, and it is one of the least-known documents in the stack. This page explains what it says, in the rule\'s own words, and what it cannot do.',
      },
      {
        type: 'callout',
        content: 'The notice that must appear, as set out in 16 CFR 433.2: "ANY HOLDER OF THIS CONSUMER CREDIT CONTRACT IS SUBJECT TO ALL CLAIMS AND DEFENSES WHICH THE DEBTOR COULD ASSERT AGAINST THE SELLER OF GOODS OR SERVICES OBTAINED PURSUANT HERETO OR WITH THE PROCEEDS HEREOF. RECOVERY HEREUNDER BY THE DEBTOR SHALL NOT EXCEED AMOUNTS PAID BY THE DEBTOR HEREUNDER."',
      },
      { type: 'h2', content: 'Which solar loans does the Holder Rule reach?' },
      {
        type: 'p',
        content: 'The rule applies to a "consumer credit contract", defined in 16 CFR 433.1 as an instrument evidencing a debt from a purchase money loan or a financed sale. A purchase money loan is a cash advance made for a finance charge under the Truth in Lending Act and Regulation Z that is applied, in whole or substantial part, to a purchase of goods or services from a seller who refers consumers to the creditor or is affiliated with the creditor by common control, contract or business arrangement.',
      },
      {
        type: 'p',
        content: 'In plain terms: a loan arranged through the installer, to pay for the installer\'s system, is the kind of loan the rule was written for. A loan you went and found entirely on your own, with no referral or arrangement between your lender and the installer, may not meet the definition. Whether yours does is a question about your own file.',
      },
      { type: 'h2', content: 'How do you find the notice in your loan?' },
      {
        type: 'list',
        items: [
          'Open the loan agreement or retail installment contract, not the installation contract.',
          'Search the PDF for the words "holder", "claims and defenses" or "amounts paid by the debtor".',
          'Look near the signature page or in a section of notices, where required legends often sit.',
          'If you find it, copy the page. If you cannot find it, ask the lender in writing whether the loan contains the notice and keep the reply.',
        ],
      },
      { type: 'h2', content: 'What does the notice not do?' },
      {
        type: 'p',
        content: 'Three limits worth stating plainly. First, it is a rule about claims and defenses. It does not cancel the loan, and it does not by itself entitle anyone to a refund. Second, the last sentence caps what you can recover from the holder at the amount you have paid under the contract. Third, it only helps where you actually have a valid claim against the seller, such as misrepresentation or non-performance. Raising a claim does not make it succeed.',
      },
      {
        type: 'warning',
        content: 'Do not treat this page as a reason to change how you handle your loan payments. Missing payments can have credit and default consequences even where a claim exists. Read [what happens if you fall behind on a solar loan](/blog/what-happens-if-i-stop-paying-solar-loan) before making any decision about payments, and get advice on your own contract.',
      },
      { type: 'h2', content: 'What should you do first?' },
      {
        type: 'list',
        items: [
          'Write down the claim in one paragraph: what was promised, what was delivered, and the dates.',
          'Collect proof: the contract, savings estimates, messages, photos and utility bills.',
          'Locate the Holder Rule notice in the loan and copy it.',
          'Put your concern to the lender in writing, citing the notice, and ask for a written response. Keep a copy.',
          'File a complaint with your state attorney general or the CFPB if the response is unsatisfactory. The [attorney general complaint guide](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) shows how.',
        ],
      },
      {
        type: 'p',
        content: 'The Holder Rule is one possible route, not the only one, and it sits beside the cancellation rights covered in [solar contract rescission rights](/blog/solar-contract-rescission-rights). If the installer has already closed, [what to do when your solar installer goes out of business](/blog/solar-installer-out-of-business) is the practical next page.',
      },
    ],
    relatedSlugs: [
      'what-happens-if-i-stop-paying-solar-loan',
      'solar-installer-out-of-business',
      'how-to-file-a-complaint-against-solar-company-attorney-general',
    ],
    faq: [
      {
        q: 'What is the FTC Holder Rule?',
        a: '16 CFR Part 433 requires certain consumer credit contracts to state that any holder of the contract is subject to all claims and defenses the borrower could assert against the seller of the goods or services, with recovery limited to the amounts the borrower paid.',
      },
      {
        q: 'Does the Holder Rule cancel my solar loan?',
        a: 'No. It governs claims and defenses. It does not itself cancel a loan or guarantee a refund.',
      },
      {
        q: 'How much can I recover under the Holder Rule?',
        a: 'The notice says recovery by the debtor shall not exceed amounts paid by the debtor under the contract. Whether you have a valid claim is a separate question.',
      },
      {
        q: 'How do I know if my solar loan includes the notice?',
        a: 'Search the loan agreement for "holder" or "claims and defenses". If it is not there, ask the lender in writing whether the loan contains the notice.',
      },
      {
        q: 'Does the Holder Rule apply if I found my own lender?',
        a: 'It depends on whether the loan meets the definition, which centers on a seller who refers consumers to the lender or is affiliated with it. Review your own documents or ask for advice.',
      },
    ],
  },
];
