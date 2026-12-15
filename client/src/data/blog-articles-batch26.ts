// Batch 26 — Question articles, theme A continued (items 6–10 of §B in the
// 15 Dec 2026 sprint plan): the cancellation form, price changes, verbal
// promises, arbitration clauses, and getting a complete copy of your documents.
//
// Format (§B): the title is the exact question; a 40–60 word answer opens the
// page; 3–5 question-style H2s, each answered in its first sentence; a "What you
// can do this week" list; one visual; a visible FAQ that matches `faq`; a
// next-question link; the booking block renders automatically.
//
// Every legal fact below was checked against a primary source on 15 December
// 2026, and each article closes with its own linked source list:
//   - 16 CFR 429.1 (FTC Cooling-Off Rule), via law.cornell.edu
//   - 12 CFR 1026.23 (Regulation Z right of rescission), via consumerfinance.gov
//   - Cal. Civ. Code 1689.7(g); Cal. Bus. & Prof. Code 7159; Cal. Code Civ.
//     Proc. 1856, via california.public.law
//   - 9 U.S.C. 2 and 4; 15 U.S.C. 7001(e); 15 U.S.C. 1641(f)(2); UCC 9-501,
//     via law.cornell.edu
//   - Pub. L. 115-74 (H.J.Res. 111, approved 1 Nov 2017), via govinfo.gov
//   - AAA consumer fees and small-claims option, via adr.org/consumer
//   - CPUC California Solar Consumer Protection Guide page
//   - CFPB Issue Spotlight: Solar Financing (7 Aug 2024)
//   - FTC: Solar Power for Your Home; Free Credit Reports
// State facts are stated for California only, because that is the only state
// sourced here. Nothing is claimed for any other state.
//
// GOVERNANCE: no outcome claims, no universal cancellation right, no "stop
// paying", no free-letter promise (request wording is offered as a template
// only), no attorney authorship. General information, not legal advice.

import type { BlogPost } from './blog';

const CREDENTIAL =
  'Checked against the statutes, federal regulations and agency guidance cited at the end, 15 December 2026. General information, not legal advice.';

export const batch26BlogPosts: BlogPost[] = [

  // ─────────────────────────────────────────────────────────────────────────
  // 6. Cancellation form never given
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'never-given-cancellation-form-does-3-day-clock-start',
    title: 'Does the 3-Day Clock Start If I Was Never Given a Cancellation Form?',
    metaTitle: 'Does the 3-Day Cancel Clock Start Without a Cancellation Form?',
    metaDescription: 'The FTC rule requires two copies of a cancellation form at signing. What a missing form means federally, in California, and for home-secured loans.',
    category: 'Legal Rights',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: "If a solar salesperson never handed you a cancellation form, the seller did not follow the federal Cooling-Off Rule. In California, the statute says the buyer may cancel until the seller complies. Here is what a missing form means and what to check first.",
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: CREDENTIAL,
    ctaText: 'Check Whether Your Cancellation Window Ever Started',
    ctaSubtext: 'A free 15-minute review looks at what you were handed at signing, the dates and your state, and tells you plainly what the paperwork shows.',
    content: [
      {
        type: 'p',
        content: "If you signed a solar contract at home and were never given a cancellation form, the seller did not follow the federal Cooling-Off Rule, which requires two copies of a completed form at signing. Whether your deadline moved depends on state law: in California, the statute says the buyer may cancel until the seller complies.",
      },
      {
        type: 'p',
        content: 'That is the short answer. The rest of this page explains which rule covers your sale, what "never given a form" actually has to mean, how a loan secured by your home works differently, and how to put the facts on paper this week.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '2 copies', label: 'Cancellation form the FTC rule requires at signing' },
          { value: '3 business days', label: 'Standard federal cooling-off window' },
          { value: 'Until compliance', label: 'California: buyer may cancel until the seller complies' },
          { value: 'Up to 3 years', label: 'Rescission limit on a home-secured loan if notices were never delivered' },
        ],
      },
      { type: 'h2', content: 'What does the federal rule require when you sign?' },
      {
        type: 'p',
        content: "The FTC Cooling-Off Rule requires the seller to give you a completed copy of the contract and two copies of a completed form titled \"Notice of Cancellation\" or \"Notice of Right to Cancel\" at the time you sign, and to tell you about your cancellation right out loud. The rule, at 16 CFR 429.1, covers sales made at your home and other places that are not the seller's regular place of business.",
      },
      {
        type: 'p',
        content: 'Two more details from the same rule are worth knowing. The contract must be in the same language as the sales presentation, so a pitch given in Spanish needs Spanish paperwork. And the seller may not sell or assign your note to a finance company before midnight of the fifth business day after you sign.',
      },
      { type: 'h2', content: 'Does the cancellation period still run if the form was missing?' },
      {
        type: 'p',
        content: 'It depends on which law covers your sale, because the federal rule and state law answer this differently. The federal rule makes a missing form a violation by the seller, but its text does not itself set out a longer cancellation deadline.',
      },
      {
        type: 'p',
        content: "Some states go further. California's home solicitation law, Civil Code section 1689.7(g), states: \"Until the seller has complied with this section the buyer may cancel the home solicitation contract or offer.\" In other words, in California the window is tied to the seller doing what the law requires. Other states have their own rules, and this page does not claim any of them; check your own state's statute or ask someone who has.",
      },
      {
        type: 'callout',
        content: '"Never given a form" has to be literal to matter. A form buried in a 40-page e-signature packet, or a form sent by email that you did not open, is a different fact from no form at all. Before you rely on the missing form, find out exactly what was in the packet you signed.',
      },
      { type: 'h2', content: 'What if my solar loan is secured by my home?' },
      {
        type: 'p',
        content: 'A loan that takes a security interest in your principal dwelling has its own federal rescission right, separate from the Cooling-Off Rule. Under Regulation Z, 12 CFR 1026.23, the lender must give each borrower two copies of a notice of the right to rescind, and the three-business-day window runs from consummation, delivery of that notice, or delivery of all material disclosures, whichever happens last.',
      },
      {
        type: 'p',
        content: 'If the notice or the material disclosures were never delivered, the right generally expires three years after consummation, or earlier if the property is sold or transferred. Many solar loans are not secured by the home itself, so this rule does not apply to every solar loan. Whether yours is depends on the loan documents, which is why getting a [complete copy of your contract and loan documents](/blog/how-to-get-copy-of-solar-contract-and-loan-documents) comes first.',
      },
      { type: 'h2', content: 'What if I signed on a tablet and never received anything?' },
      {
        type: 'p',
        content: 'An electronic signature can be valid, but the federal E-SIGN Act says an electronic record can be denied legal effect where the law requires a written record and the electronic version could not be kept and accurately reproduced by the people entitled to keep it (15 U.S.C. 7001(e)). The CFPB has documented solar customers who say documents were presented on tablets or phones and not explained.',
      },
      {
        type: 'p',
        content: 'Practically, that makes your inbox and your text messages evidence. Search them for the signing-platform email, the date it arrived, and whether it contained a copy of the contract and a cancellation notice.',
      },
      { type: 'p', content: 'Not sure what you were supposed to receive? [What a solar salesperson must tell you about your right to cancel](/blog/what-must-a-solar-salesperson-tell-you-about-the-right-to-cancel) lists every disclosure the FTC rule requires, so you can check your paperwork item by item.' },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Write down, today, what you were handed at signing: the contract, any form titled "Notice of Cancellation", and whether anyone told you about cancelling out loud. Date the note.',
          'Search your email and texts for the e-signature platform message and download everything it links to while the link still works.',
          'Note the sale location (your home or the seller\'s office) and the language the salesperson used.',
          'If you have a loan, find out whether it is secured by your home. The loan agreement or the Truth in Lending disclosure will say.',
          'If the form is missing, ask the installer in writing for a complete copy of everything you signed, and keep a copy of the request with its date.',
          'Do not miss any payment while you sort this out. A missing form does not change what you owe on a loan in the meantime.',
        ],
      },
      { type: 'h2', content: 'Your next question' },
      {
        type: 'p',
        content: 'Everything here turns on what is actually in your file. The next step is [how to get a complete copy of your solar contract and loan documents](/blog/how-to-get-copy-of-solar-contract-and-loan-documents), including who to ask for each piece. For the wider picture on cancellation windows, read [your solar contract rescission rights](/blog/solar-contract-rescission-rights), and if you want to see how a review works first, [here is how it works](/how-it-works).',
      },
      {
        type: 'callout',
        content: 'If you want a second pair of eyes on what you were given at signing and what the dates mean in your state, that is what the free 15-minute case review is for. No obligation, and no pressure.',
      },
      {
        type: 'p',
        content: 'Sources, checked 15 December 2026: [16 CFR 429.1, FTC Cooling-Off Rule](https://www.law.cornell.edu/cfr/text/16/429.1); [12 CFR 1026.23, right of rescission](https://www.consumerfinance.gov/rules-policy/regulations/1026/23/); [California Civil Code 1689.7](https://california.public.law/codes/civil_code_section_1689.7); [15 U.S.C. 7001, E-SIGN Act](https://www.law.cornell.edu/uscode/text/15/7001); [CFPB Issue Spotlight: Solar Financing, 7 August 2024](https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/); [FTC: Buyer\'s Remorse and the Cooling-Off Rule](https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help).',
      },
    ],
    relatedSlugs: [
      'solar-contract-rescission-rights',
      'cancel-solar-contract-rescission-rights',
      'solar-loan-document-checklist',
    ],
    faq: [
      {
        q: 'Does the 3-day cancellation period start if I never got a cancellation form?',
        a: 'Federally, a missing form is a violation of the FTC Cooling-Off Rule (16 CFR 429.1), but the rule\'s text does not itself set a longer deadline. Some states do: California Civil Code 1689.7(g) says the buyer may cancel until the seller has complied. Check your own state\'s law.',
      },
      {
        q: 'How many copies of the cancellation form should I have been given?',
        a: 'Two. The FTC rule requires the seller to give each buyer a completed cancellation form in duplicate at the time of signing, along with a completed copy of the contract, and to tell the buyer about the right to cancel out loud.',
      },
      {
        q: 'Is a solar loan rescission right different from the 3-day cooling-off rule?',
        a: 'Yes. If the loan takes a security interest in your principal dwelling, Regulation Z (12 CFR 1026.23) gives a separate three-business-day rescission right that runs from the last of consummation, delivery of the rescission notice, or delivery of the material disclosures. If those were never delivered, the right generally lasts up to three years. Many solar loans are not secured by the home, so check your documents.',
      },
      {
        q: 'What if the cancellation form was in the e-signature packet but I did not see it?',
        a: 'That is a different situation from never being given a form. Download the full signed packet from the signing platform and check page by page before relying on the form being missing.',
      },
      {
        q: 'What should I do about my loan payments while I check whether I got a cancellation form?',
        a: 'Keep them current. A missing form does not change what you owe on a loan while the question is being sorted out, and a missed payment has its own consequences. Put your questions in writing instead.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 7. Price change after signing
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'can-solar-company-change-price-after-signing',
    title: 'Can a Solar Company Change the Price After I Sign?',
    metaTitle: 'Can a Solar Company Change the Price After I Sign?',
    metaDescription: 'Your signed contract sets the price. Changes generally need your written agreement, and California requires a signed change order. What to check first.',
    category: 'Legal Rights',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: "Once you sign, the contract sets the price. A solar company generally cannot raise it on its own; a change normally needs your written agreement, and in California a signed change order that states the cost. Here is how to tell a real price change from a term you already agreed to.",
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: CREDENTIAL,
    ctaText: 'Find Out Whether Your Price Change Holds Up',
    ctaSubtext: 'A free 15-minute review compares what you signed with what you are being asked to pay now, and tells you plainly what the documents say.',
    content: [
      {
        type: 'p',
        content: 'Generally, no, not on its own. The signed contract sets the price, and a change normally needs your agreement in writing. In California, any change to a home improvement contract must be a written change order, signed by both sides, that states the cost added or subtracted, signed before the extra work starts.',
      },
      {
        type: 'p',
        content: 'The catch is that some "price changes" are not changes at all. They are terms you already signed: a price adjustment clause, a lease escalator, or a loan amount that was always higher than the cash price. This page shows you how to tell the difference.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: 'In writing', label: 'California: contract changes must be written and signed by both parties' },
          { value: 'Before work', label: 'When a California change order must be signed' },
          { value: '50%+', label: 'Hidden solar loan fees can exceed this share of the cash price (CFPB, 2024)' },
        ],
      },
      { type: 'h2', content: 'What sets the price once I sign?' },
      {
        type: 'p',
        content: 'The contract does. California\'s home improvement contract statute, Business and Professions Code section 7159, requires the contract to show the heading "Contract Price" followed by the amount in dollars and cents, and requires the contractor to give you a signed and dated copy before any work starts.',
      },
      {
        type: 'p',
        content: 'Outside California the details differ by state, and this page does not claim them. The general principle is ordinary contract law: once both sides sign, a change to a core term like price is a new agreement, and you are the other party to it.',
      },
      { type: 'h2', content: 'When can the price legitimately change?' },
      {
        type: 'p',
        content: 'The price can change when you agree to a change in writing, or when your contract already contains a term that allows it. In California, section 7159 says a change order becomes part of the contract only if it is in writing and signed by the parties before the work it covers begins, and it must describe the change and the cost to be added or subtracted.',
      },
      {
        type: 'p',
        content: 'Some contracts also contain their own adjustment language, for example a clause tied to the final system design after a site survey. If yours does, the clause sets the limits, so read the exact wording rather than a summary of it. A lease or PPA escalator is a different thing again: it is a scheduled increase you agreed to at signing, explained in our guide to [the solar escalator clause](/blog/solar-contract-escalator-clause-explained-how-to-fight-it).',
      },
      {
        type: 'warning',
        content: 'Watch for a "new" document presented as routine paperwork. A revised contract, a new loan agreement or a change order you sign becomes your agreement. You are entitled to read it, take it away and compare it with the original before you sign anything.',
      },
      { type: 'h2', content: 'Is my loan amount the same as the price?' },
      {
        type: 'p',
        content: 'Not necessarily, and this is the most common "price change" homeowners discover later. The CFPB found in 2024 that solar lenders often charge fees that raise the loan principal above the cash price of the system, that these fees often are not identified as a markup, and that they can exceed 50 percent of the cash price.',
      },
      {
        type: 'p',
        content: 'For a closed-end loan, federal Regulation Z requires the lender to give you written disclosures before the loan is finalized, including the amount financed, the finance charge, the annual percentage rate and the total of payments. Comparing those figures with the cash price on your installer contract shows whether the gap was there from the start. If it was, the issue is how it was presented to you, which is covered in [misleading solar savings claims](/blog/solar-misleading-savings-claims).',
      },
      { type: 'h2', content: 'What should I do if they ask me to pay more?' },
      {
        type: 'p',
        content: 'Ask for the request in writing and compare it line by line with your signed contract before you agree to anything. A legitimate change can point to the contract clause or the signed change order that allows it. If it cannot, you have a written record of the request, which is exactly what a regulator or an attorney will want to see.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Find the contract price in your signed installer contract and write it down next to the amount you are now being asked to pay.',
          'Search the contract for words like "adjust", "change order", "survey" and "escalator", and read those clauses in full.',
          'If you have a loan, put the Truth in Lending disclosure (amount financed, finance charge, APR, total of payments) beside the installer contract and compare.',
          'Reply to any price increase in writing and ask which contract clause or signed change order it relies on.',
          'Do not sign a revised contract or loan document on the spot. Ask for a copy to review.',
          'Keep making payments that are due under what you already signed while the question is open.',
        ],
      },
      { type: 'h2', content: 'Your next question' },
      {
        type: 'p',
        content: 'If the price you were quoted out loud never matched the paper, the next question is whether that spoken promise counts: [is a verbal promise from a solar salesperson part of your contract?](/blog/is-verbal-promise-from-solar-salesperson-part-of-contract) If you want the numbers checked first, the [solar savings calculator](/calculator) is a quick place to start.',
      },
      {
        type: 'callout',
        content: 'If you are looking at a higher number than the one you signed for, a free 15-minute case review compares the two documents and tells you plainly what they show. No obligation, and no pressure.',
      },
      {
        type: 'p',
        content: 'Sources, checked 15 December 2026: [California Business and Professions Code 7159](https://california.public.law/codes/business_and_professions_code_section_7159); [CFPB Issue Spotlight: Solar Financing, 7 August 2024](https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/); [12 CFR 1026.18, closed-end credit disclosures](https://www.consumerfinance.gov/rules-policy/regulations/1026/18/); [FTC: Solar Power for Your Home](https://consumer.ftc.gov/articles/solar-power-your-home).',
      },
    ],
    relatedSlugs: [
      'solar-misleading-savings-claims',
      'solar-contract-escalator-clause-explained-how-to-fight-it',
      'solar-loan-document-checklist',
    ],
    faq: [
      {
        q: 'Can a solar company raise the price after I sign the contract?',
        a: 'Generally not on its own. The signed contract sets the price, and a change normally needs your written agreement or a term in the contract that already allows it. In California, a change order must be written, signed by both parties before the work starts, and state the cost added or subtracted (Business and Professions Code 7159).',
      },
      {
        q: 'Why is my solar loan bigger than the price I was quoted?',
        a: 'The CFPB reported in 2024 that solar lenders often charge fees that raise the loan principal above the cash price, sometimes by more than 50 percent of the cash price, and that these fees are often not shown as a markup. Compare your Truth in Lending disclosure with your installer contract to see whether the gap was there from the start.',
      },
      {
        q: 'Is a solar lease escalator a price change?',
        a: 'No. An escalator is a scheduled increase written into the lease or PPA at signing. It is part of what you agreed to, which is why it is important to read the exact percentage and schedule in your own contract.',
      },
      {
        q: 'What should I do if the installer sends a revised contract with a higher price?',
        a: 'Do not sign it on the spot. Ask in writing which clause or signed change order allows the increase, compare the revised document with your original, and keep copies of everything.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 8. Verbal promises
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'is-verbal-promise-from-solar-salesperson-part-of-contract',
    title: 'Is a Verbal Promise From a Solar Salesperson Part of My Contract?',
    metaTitle: "Is a Solar Salesperson's Verbal Promise Part of My Contract?",
    metaDescription: 'Usually not, if the contract says it is the whole agreement. The exception is fraud. How the rule works, what evidence counts, and where to report.',
    category: 'Legal Rights',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: "Usually not, if your written contract says it is the complete agreement. But a spoken promise that was false can still matter, because the rule that keeps it out has an exception for fraud. Here is how it works and what evidence to gather.",
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: CREDENTIAL,
    ctaText: 'See Whether the Promise You Were Given Still Matters',
    ctaSubtext: 'A free 15-minute review looks at what you were told, what you can show, and what the contract says, and tells you plainly where that leaves you.',
    content: [
      {
        type: 'p',
        content: 'Usually not, if your written contract says it is the complete agreement. Courts generally will not let an earlier spoken promise contradict a final written contract. The big exception is fraud: California\'s parol evidence statute expressly allows evidence offered to prove fraud, so a false promise can still matter even when it is not in writing.',
      },
      {
        type: 'p',
        content: '"You will never pay an electric bill again." "The tax credit pays off the loan." "You can back out any time." If you were told something like that and the contract says otherwise, this page explains where that leaves you, and what to do with it.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: 'The writing', label: 'Usually controls when the contract says it is the complete agreement' },
          { value: 'Fraud', label: 'Exception written into California\'s parol evidence statute' },
          { value: 'Signed guide', label: 'California interconnection requires a signed CPUC consumer guide' },
        ],
      },
      { type: 'h2', content: 'Why does the written contract usually win?' },
      {
        type: 'p',
        content: 'Because the law treats a final written contract as the agreement itself. This is called the parol evidence rule. California\'s version, Code of Civil Procedure section 1856, says the terms of a writing intended as the final expression of the agreement "may not be contradicted by evidence of a prior agreement or of a contemporaneous oral agreement."',
      },
      {
        type: 'p',
        content: 'Most solar contracts reinforce this with an "entire agreement" or "integration" clause stating that the document replaces anything said before signing. That is why the FTC tells consumers to check that the contract terms match what the company\'s ads, proposals and salespeople said, and why the CPUC\'s consumer guide says: "Make sure everything you were promised is written in the contract."',
      },
      { type: 'h2', content: 'When can a verbal promise still count?' },
      {
        type: 'p',
        content: 'A spoken promise can still matter when it is evidence of fraud, when the validity of the contract itself is in dispute, or when it explains an ambiguous term. Section 1856 says the rule does not exclude evidence relevant to whether the agreement is valid, and does not exclude evidence offered to explain an ambiguity or "to establish illegality or fraud."',
      },
      {
        type: 'p',
        content: 'It also matters only if the writing was meant to be the complete agreement. Under section 1856(b), consistent additional terms can be shown where the writing was not intended as a complete and exclusive statement of the terms. Whether a promise you were given fits any of these depends on the exact words, the documents, and the facts, which is why the evidence matters so much.',
      },
      {
        type: 'warning',
        content: 'Fraud is a serious claim with a high bar. It is not the same as a salesperson being optimistic, and nothing on this page says your situation meets it. What this page does say is that a false promise is not automatically erased by the contract, so it is worth documenting properly.',
      },
      { type: 'h2', content: 'What counts as proof of what the salesperson said?' },
      {
        type: 'p',
        content: 'Anything written or saved at the time is far stronger than memory alone. The proposal or savings estimate, texts and emails from the salesperson, marketing materials, screenshots of the presentation, and notes you or a family member made at the time all count.',
      },
      {
        type: 'p',
        content: 'In California, the CPUC says solar providers are "required to collect customer initials and a signature on the California Solar Consumer Protection Guide" for residential interconnection in the listed utility territories, and the guide covers the standardized bill-savings estimate. Ask the installer or your utility for the signed copy: it shows what you were given in writing at the time. The CFPB\'s 2024 review of solar complaints quotes a homeowner who was told "I wouldn\'t have to pay an electric bill", so you are not the first person to raise this.',
      },
      { type: 'h2', content: 'Who can I tell about a false promise?' },
      {
        type: 'p',
        content: 'You can report it to your state attorney general, to the FTC at ReportFraud.ftc.gov, and, if a loan is involved, to the CFPB. In California, a complaint about a licensed contractor also goes to the Contractors State License Board. Our step-by-step guide to [filing a complaint against a solar company](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) covers each route. A complaint creates a public record; it does not by itself change your contract.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Write down every promise you remember, word for word where you can, with the date, who said it and who else was present.',
          'Collect the proposal, savings estimate, texts, emails and any marketing you were shown, and save copies somewhere outside the installer\'s portal.',
          'Read your contract for an "entire agreement" or "integration" clause and for any statement about savings, tax credits or cancellation.',
          'In California, ask for your signed copy of the CPUC Solar Consumer Protection Guide and the solar disclosure document.',
          'Compare each promise with the written terms and mark which ones the contract contradicts.',
          'Keep paying what is due while you gather this. A false promise is a reason to act, not a reason to fall behind.',
        ],
      },
      { type: 'h2', content: 'Your next question' },
      {
        type: 'p',
        content: 'If you decide to act on a false promise, the next thing to check is where a dispute would be heard, because many solar contracts send it to arbitration: [what does an arbitration clause in a solar contract mean, and can you still go to court?](/blog/solar-contract-arbitration-clause-can-i-still-go-to-court) For how savings promises typically go wrong, see [misleading solar savings claims](/blog/solar-misleading-savings-claims), and [here is how a case review works](/how-it-works).',
      },
      {
        type: 'callout',
        content: 'If a promise was what made you sign, a free 15-minute case review looks at the evidence you have and the contract you signed, and tells you plainly whether there is a route worth pursuing. No obligation, and no pressure.',
      },
      {
        type: 'p',
        content: 'Sources, checked 15 December 2026: [California Code of Civil Procedure 1856](https://california.public.law/codes/code_of_civil_procedure_section_1856); [CPUC California Solar Consumer Protection Guide](https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/demand-side-management/customer-generation/california-solar-consumer-protection-guide); [FTC: Solar Power for Your Home](https://consumer.ftc.gov/articles/solar-power-your-home); [CFPB Issue Spotlight: Solar Financing, 7 August 2024](https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/); [FTC ReportFraud](https://reportfraud.ftc.gov/); [CFPB complaint portal](https://www.consumerfinance.gov/complaint/).',
      },
    ],
    relatedSlugs: [
      'solar-misleading-savings-claims',
      'how-to-file-a-complaint-against-solar-company-attorney-general',
      'solar-fraud-report-to-attorney-general',
    ],
    faq: [
      {
        q: 'Is a verbal promise from a solar salesperson legally binding?',
        a: 'Usually not, if the written contract was intended as the complete agreement. Under the parol evidence rule (in California, Code of Civil Procedure 1856), earlier or contemporaneous spoken promises generally cannot contradict the final written terms.',
      },
      {
        q: 'Can I use what the salesperson told me if it was false?',
        a: 'Possibly. California\'s parol evidence statute expressly allows evidence offered to establish fraud, to challenge the validity of the agreement, or to explain an ambiguity. Fraud has a high bar, so the strength of your evidence matters.',
      },
      {
        q: 'What is an entire agreement clause in a solar contract?',
        a: 'It is a clause stating that the written contract is the whole agreement and replaces anything said or written before signing. It is the main reason spoken promises usually do not become contract terms.',
      },
      {
        q: 'What evidence helps prove what a solar salesperson promised?',
        a: 'Anything saved at the time: the proposal and savings estimate, texts and emails, marketing materials, and notes made at the time. In California, the signed CPUC Solar Consumer Protection Guide and solar disclosure document show what you were given in writing.',
      },
      {
        q: 'Where do I report a solar salesperson who lied?',
        a: 'Your state attorney general, the FTC at ReportFraud.ftc.gov, and the CFPB if a loan is involved. In California, complaints about licensed contractors go to the Contractors State License Board.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 9. Arbitration clause
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'solar-contract-arbitration-clause-can-i-still-go-to-court',
    title: 'What Does an Arbitration Clause in a Solar Contract Mean, and Can I Still Go to Court?',
    metaTitle: 'Solar Contract Arbitration Clause: Can I Still Go to Court?',
    metaDescription: 'An arbitration clause sends disputes to a private arbitrator, not a judge. When you can still use a court, what it costs, and what to check in your contract.',
    category: 'Legal Rights',
    readTime: '9 min read',
    publishDate: 'December 15, 2026',
    excerpt: "An arbitration clause means disputes go to a private arbitrator instead of a judge and jury. Federal law usually enforces these clauses, but you may still use a court to challenge the clause itself, and some arbitration rules let consumers use small claims court. Here is what to check.",
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-court-paperwork.webp',
    heroAlt: 'A stack of legal paperwork and a clipboard beside a gavel and scales on a desk',
    heroCredential: CREDENTIAL,
    ctaText: 'Find Out Where Your Solar Dispute Would Be Heard',
    ctaSubtext: 'A free 15-minute review reads the dispute clauses in your installer contract and your loan, and tells you plainly what they say.',
    content: [
      {
        type: 'p',
        content: 'An arbitration clause means you agreed to resolve disputes before a private arbitrator instead of a judge and jury. Federal law makes these clauses enforceable in most cases, but not all: you can still ask a court to decide whether the clause is valid, and some arbitration rules let consumers take qualifying claims to small claims court.',
      },
      {
        type: 'p',
        content: 'Most solar homeowners have more than one clause to read. The installer contract and the loan or lease agreement are separate documents, and each can name its own forum, its own rules and its own opt-out window.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '9 U.S.C. 2', label: 'Federal law making arbitration clauses enforceable' },
          { value: '$225', label: 'Most a consumer is asked to pay to file a AAA consumer case' },
          { value: '2017', label: 'Year Congress overturned the CFPB arbitration rule' },
        ],
      },
      { type: 'h2', content: 'What does an arbitration clause actually do?' },
      {
        type: 'p',
        content: 'It moves a dispute out of the court system and into a private process run by an arbitrator, whose decision is usually final with very limited appeal. The Federal Arbitration Act, 9 U.S.C. 2, says a written arbitration provision in a contract involving commerce is "valid, irrevocable, and enforceable, save upon such grounds as exist at law or in equity" for revoking any contract.',
      },
      {
        type: 'p',
        content: 'Many consumer clauses also include a class-action waiver, which means each homeowner brings a claim individually rather than as part of a group. Read your clause for those words specifically.',
      },
      { type: 'h2', content: 'Can I still go to court?' },
      {
        type: 'p',
        content: 'Yes, in limited ways. First, a court can decide whether a valid arbitration agreement was made at all. Under 9 U.S.C. 4, when the making of the agreement is in issue, the court hears that question, and in federal court the party resisting arbitration can demand a jury on it. That matters if you say you never saw or agreed to the clause.',
      },
      {
        type: 'p',
        content: 'Second, the exception in section 2 means ordinary contract defenses such as fraud or duress can be raised against the clause. Third, small claims court is often still open: the American Arbitration Association\'s consumer page says consumers may take qualifying disputes to small claims court instead of arbitration, and many clauses carve out small claims expressly. Check the exact wording in yours.',
      },
      {
        type: 'callout',
        content: 'Look for an opt-out. Some consumer arbitration clauses let you reject arbitration by sending written notice within a set number of days after signing. If yours has one, the deadline and the address are in the clause itself, and it may have already passed, but it is the first thing to check.',
      },
      { type: 'h2', content: 'How much does arbitration cost a homeowner?' },
      {
        type: 'p',
        content: 'Under AAA\'s consumer rules, "the most the consumer would be asked to pay for a AAA consumer arbitration case is $225," and the company pays the remaining administrative fees and all arbitrator compensation. If the clause says the company pays all fees, the consumer often pays nothing to file.',
      },
      {
        type: 'p',
        content: 'Not every clause names AAA. Other providers have their own fee rules, and some clauses set out their own cost terms, so the figure above applies only where AAA\'s consumer rules govern. Your clause will name the provider and the rules.',
      },
      { type: 'h2', content: 'Did regulators ever ban these clauses?' },
      {
        type: 'p',
        content: 'The CFPB issued a rule in 2017 restricting arbitration clauses in consumer financial contracts, but Congress disapproved it under the Congressional Review Act, and the resolution was approved on 1 November 2017 as Public Law 115-74. So there is no general federal ban on arbitration clauses in consumer loan agreements, and each clause is judged on its own terms.',
      },
      {
        type: 'p',
        content: 'A complaint to a government agency is a different thing from a lawsuit. The CFPB, the FTC, state attorneys general and, in California, the Contractors State License Board all take consumer complaints. Our guide to [filing a complaint against a solar company](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) walks through each route.',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Find the dispute-resolution section in your installer contract and, separately, in your loan, lease or PPA agreement.',
          'For each one, note: the arbitration provider, any small claims carve-out, any class-action waiver, and any opt-out deadline and address.',
          'If an opt-out window is still open, follow the clause\'s exact instructions and keep proof of when you sent it.',
          'Check whether you actually saw the clause at signing. If you signed on a tablet, download the full signed packet and look for where the clause appeared.',
          'Write down your dispute in two sentences and the amount involved, so you can see whether small claims is realistic.',
          'Keep paying what is due while you work this out. The dispute route does not change your payment obligations in the meantime.',
        ],
      },
      { type: 'h2', content: 'Your next question' },
      {
        type: 'p',
        content: 'Arbitration is one route among several, and not always the first one. The broader map of your options, including lender routes and regulator complaints, is in [how to get out of a solar contract](/blog/how-to-get-out-of-a-solar-contract). If you want to see how a review works before you book, [here is how it works](/how-it-works).',
      },
      {
        type: 'callout',
        content: 'Dispute clauses are dense, and two of them can point in different directions. A free 15-minute case review reads both and tells you plainly where your dispute would be heard. No obligation, and no pressure.',
      },
      {
        type: 'p',
        content: 'Sources, checked 15 December 2026: [9 U.S.C. 2](https://www.law.cornell.edu/uscode/text/9/2) and [9 U.S.C. 4](https://www.law.cornell.edu/uscode/text/9/4), Federal Arbitration Act; [Public Law 115-74 (H.J.Res. 111)](https://www.govinfo.gov/app/details/PLAW-115publ74); [American Arbitration Association: consumer disputes](https://www.adr.org/consumer); [CFPB complaint portal](https://www.consumerfinance.gov/complaint/).',
      },
    ],
    relatedSlugs: [
      'how-to-get-out-of-a-solar-contract',
      'how-to-file-a-complaint-against-solar-company-attorney-general',
      'solar-contract-regret-what-to-do',
    ],
    faq: [
      {
        q: 'What does an arbitration clause in a solar contract mean?',
        a: 'It means you agreed that disputes will be decided by a private arbitrator instead of a judge and jury. Under the Federal Arbitration Act (9 U.S.C. 2), these clauses are generally enforceable, subject to the same defenses that can be raised against any contract.',
      },
      {
        q: 'Can I still sue a solar company if my contract has an arbitration clause?',
        a: 'In limited ways. A court can decide whether a valid arbitration agreement was made at all (9 U.S.C. 4), ordinary contract defenses such as fraud can be raised against the clause, and some arbitration rules and clauses allow qualifying claims in small claims court. Read your clause for those terms.',
      },
      {
        q: 'How much does solar contract arbitration cost?',
        a: 'Under the American Arbitration Association\'s consumer rules, the most a consumer is asked to pay to file is $225, and the company pays the remaining administrative fees and arbitrator compensation. Other providers and clauses have their own terms.',
      },
      {
        q: 'Can I opt out of arbitration in my solar contract?',
        a: 'Only if your clause gives you an opt-out, and only within its deadline. Some consumer clauses allow written opt-out within a set number of days after signing; the clause states the deadline and the address.',
      },
      {
        q: 'Does an arbitration clause stop me from filing a complaint with a regulator?',
        a: 'A complaint to a government agency is not a lawsuit. The CFPB, the FTC, state attorneys general and, in California, the CSLB all accept consumer complaints.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 10. Getting a complete copy of documents
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-get-copy-of-solar-contract-and-loan-documents',
    title: 'How Do I Get a Complete Copy of My Solar Contract and Loan Documents?',
    metaTitle: 'How to Get a Complete Copy of Your Solar Contract and Loan',
    metaDescription: 'Ask each company in writing: the installer for the contract, the servicer for the loan. What you were owed at signing and what to do if they will not send it.',
    category: 'Legal Rights',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: "Ask each company in writing: the installer for the contract and the loan servicer for the loan agreement and disclosures. You should already have received copies at signing. Here is the full list of documents, who holds each one, and what to do if they will not send them.",
    heroImage: 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp',
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: CREDENTIAL,
    ctaText: 'Get Help Reading Your Solar Documents',
    ctaSubtext: 'Once you have the paperwork, a free 15-minute review goes through it with you and tells you plainly what it shows.',
    content: [
      {
        type: 'p',
        content: 'Ask each company in writing. You should have received a completed copy when you signed: the FTC Cooling-Off Rule requires one for sales made at your home, and California requires a signed copy before work starts. For the loan, ask the servicer for the agreement, the Truth in Lending disclosures, and the name of the loan\'s owner.',
      },
      {
        type: 'p',
        content: 'Your solar file is almost never one document. It is usually two contracts with two companies, plus disclosures, filings and utility paperwork. This page lists every piece, who holds it, and how to ask.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '2 companies', label: 'Most solar files: an installer contract and a separate finance agreement' },
          { value: 'At signing', label: 'When the FTC rule requires a completed copy of the contract' },
          { value: 'Weekly', label: 'How often you can check each credit report free at AnnualCreditReport.com' },
        ],
      },
      { type: 'h2', content: 'What documents make up a complete solar file?' },
      {
        type: 'p',
        content: 'A complete file is every document you signed or were given, from both the installer and the finance company. Use this as a checklist:',
      },
      {
        type: 'list',
        items: [
          'The installer contract, including every page and attachment, and any signed change orders.',
          'The Notice of Cancellation form you were given at signing (the FTC rule requires two copies).',
          'The proposal and savings estimate, and in California the signed CPUC Solar Consumer Protection Guide and solar disclosure document.',
          'The loan, lease or PPA agreement with the finance company.',
          'For a loan: the Truth in Lending disclosure, and if the loan is secured by your home, the notice of the right to rescind.',
          'Any UCC fixture filing recorded against your property.',
          'Warranty documents, the permit, and the utility\'s permission-to-operate letter.',
        ],
      },
      { type: 'h2', content: 'Who do I ask for each document?' },
      {
        type: 'p',
        content: 'Ask the installer for the installer contract, change orders, proposal and cancellation form, and the loan servicer or lease company for the finance agreement and disclosures. Under the federal Truth in Lending Act, a loan servicer must, on your written request, tell you the name, address and telephone number of the owner of the obligation, to the best of its knowledge (15 U.S.C. 1641(f)(2)).',
      },
      {
        type: 'p',
        content: 'A fixture filing is a public record. Under the Uniform Commercial Code, section 9-501, a fixture filing is filed in the office where a mortgage on the property would be recorded, which is usually your county recorder, so you can request a copy there. If you are not sure who holds your loan at all, your credit reports will list it; the FTC notes that you can check each of the three bureaus once a week for free at AnnualCreditReport.com.',
      },
      {
        type: 'callout',
        content: 'A short written request works best. One template you can adapt: "Please send me a complete copy of every document I signed or was given in connection with account [number] at [address], including the contract, all attachments, any change orders, and the notice of cancellation. Please send it to [email or address]." Keep a dated copy of what you send.',
      },
      { type: 'h2', content: 'What if I signed on a tablet and only have an email link?' },
      {
        type: 'p',
        content: 'Download everything from that link now, and check that the download includes every page. The federal E-SIGN Act says an electronic contract can be denied legal effect where the law requires a written record and the electronic version could not be retained and accurately reproduced by the people entitled to keep it (15 U.S.C. 7001(e)).',
      },
      {
        type: 'p',
        content: 'The CFPB has documented solar customers who say documents were presented on tablets or phones, and one who said: "I have requested my contract from [LENDER NAME] and they have not sent me a copy." If you are in that position, your written request and its date are part of the record.',
      },
      { type: 'h2', content: 'What if the company will not send my documents?' },
      {
        type: 'p',
        content: 'Escalate in writing, and then to a regulator. For the loan, a complaint through the CFPB\'s portal goes to the company for a response. For the installer, your state attorney general takes consumer complaints, and in California the Contractors State License Board handles complaints about licensed contractors. Our guide to [filing a complaint against a solar company](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) lays out each route. If the installer has closed, start with [what to do when a solar installer goes out of business](/blog/solar-installer-out-of-business).',
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Gather what you already have: email attachments, signing-platform links, paper copies, and the utility\'s permission-to-operate letter.',
          'Check it against the checklist above and list what is missing.',
          'Send one written request to the installer and one to the loan servicer or lease company, and keep dated copies.',
          'Ask the servicer, in writing, who owns your loan.',
          'Pull your free credit reports at AnnualCreditReport.com to confirm the lender and account.',
          'Ask your county recorder whether a fixture filing is recorded against your property.',
        ],
      },
      { type: 'h2', content: 'Your next question' },
      {
        type: 'p',
        content: 'Once the file is complete, the first thing to check is what you were handed at signing: [does the 3-day clock start if you were never given a cancellation form?](/blog/never-given-cancellation-form-does-3-day-clock-start) Our [solar loan document checklist](/blog/solar-loan-document-checklist) goes deeper on the finance side, and [here is how a case review works](/how-it-works).',
      },
      {
        type: 'callout',
        content: 'When the paperwork is in front of you, a free 15-minute case review goes through it with you and tells you plainly what it shows and what your options are. No obligation, and no pressure.',
      },
      {
        type: 'p',
        content: 'Sources, checked 15 December 2026: [16 CFR 429.1, FTC Cooling-Off Rule](https://www.law.cornell.edu/cfr/text/16/429.1); [California Business and Professions Code 7159](https://california.public.law/codes/business_and_professions_code_section_7159); [15 U.S.C. 1641, Truth in Lending Act](https://www.law.cornell.edu/uscode/text/15/1641); [UCC 9-501](https://www.law.cornell.edu/ucc/9/9-501); [15 U.S.C. 7001, E-SIGN Act](https://www.law.cornell.edu/uscode/text/15/7001); [12 CFR 1026.23](https://www.consumerfinance.gov/rules-policy/regulations/1026/23/); [CFPB Issue Spotlight: Solar Financing, 7 August 2024](https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/); [FTC: Free Credit Reports](https://consumer.ftc.gov/articles/free-credit-reports); [CFPB complaint portal](https://www.consumerfinance.gov/complaint/).',
      },
    ],
    relatedSlugs: [
      'solar-loan-document-checklist',
      'how-to-file-a-complaint-against-solar-company-attorney-general',
      'solar-installer-out-of-business',
    ],
    faq: [
      {
        q: 'How do I get a copy of my solar contract?',
        a: 'Ask the installer in writing for a complete copy of every document you signed, and keep a dated copy of the request. You should already have received one: the FTC Cooling-Off Rule requires a completed copy at signing for sales made at your home, and California requires a signed copy before work starts.',
      },
      {
        q: 'How do I get my solar loan documents?',
        a: 'Ask the loan servicer in writing for the loan agreement and Truth in Lending disclosures. Under 15 U.S.C. 1641(f)(2), the servicer must also tell you, on written request, who owns the loan.',
      },
      {
        q: 'How do I find out who holds my solar loan?',
        a: 'Ask the servicer in writing, and check your credit reports, which list the lender and account. You can check each of the three bureaus once a week for free at AnnualCreditReport.com.',
      },
      {
        q: 'Where do I find a UCC fixture filing on my solar panels?',
        a: 'Under UCC 9-501, a fixture filing is filed in the office where a mortgage on the property would be recorded, which is usually the county recorder. You can request a copy there.',
      },
      {
        q: 'What if the solar company will not give me my contract?',
        a: 'Put the request in writing, then escalate: the CFPB for the loan, your state attorney general for the installer, and in California the Contractors State License Board for licensed contractors.',
      },
    ],
  },
];
