// Batch 22 — The CSLB route: bond claims and what a licence expiry actually means.
//
// Why this page exists: when a California solar installer closes, the two routes
// a homeowner actually has run through the Contractors State License Board, and
// almost nothing written for homeowners explains them accurately. The bond-claim
// route in particular has a hard clock that most people never hear about, and
// the clock is measured from the LICENCE EXPIRATION DATE, not from the date the
// problem happened. For the Solar Negotiators closure that licence expires
// 31 Dec 2026, so the window on a pre-closure problem closes 31 Dec 2028.
//
// Every fact below is from CSLB's own consumer publications or its statute,
// checked 11 December 2026:
//   - Fast Facts: A Guide to Contractor License Bonds (Rev. 8/2025)
//     cslb.ca.gov/Resources/GuidesAndPublications/2025/Fast_Facts--License_Bond--2025_update.pdf
//   - Complaint Process Against Licensed Contractors
//     cslb.ca.gov/consumers/filing_a_complaint/Complaint_Against_Licensed_Contractors.aspx
//   - Business and Professions Code Section 7071.11 (two-year window)
//
// GOVERNANCE: no outcome claims, no "you can cancel", no "stop paying", no
// free-letter promise. The two-year window is stated as a statute, with its
// source, and is never presented as advice about anyone's specific case.

import type { BlogPost } from './blog';

export const batch22BlogPosts: BlogPost[] = [

  {
    slug: 'cslb-bond-claim-solar-contractor-california',
    title: "CSLB Bond Claim: What California Homeowners Can Recover",
    metaTitle: "CSLB Bond Claim for a Solar Contractor: Deadlines",
    metaDescription: "A California contractor's bond is $25,000 and claims go to the surety, not the CSLB. The deadline runs from the licence expiry date, not the problem.",
    category: 'Legal Rights',
    readTime: '11 min read',
    publishDate: 'December 11, 2026',
    excerpt: "California requires every licensed contractor to carry a $25,000 bond for exactly this situation. The claim is filed with the surety company, not the CSLB, and the deadline is measured from the licence expiry date rather than from the day the problem happened.",
    heroImage: 'https://breakyoursolarcontract.com/blog-images/cslb-bond-claim-steps-infographic.webp',
    heroAlt: 'Infographic titled How a CSLB bond claim works, in five steps: look up the licence and bond on the CSLB licence lookup, the licence was valid when the problem happened, file with the surety company not the CSLB, a $25,000 bond limit, and two years to act from the licence\'s original expiry date under B&P Code 7071.11. A worked example shows a licence expiring 31 Dec 2026 and a claim window to about 31 Dec 2028',
    heroCredential: 'Reviewed against CSLB consumer publications, last checked 11 December 2026',
    ctaText: 'Find Out What Your California Bond Claim Is Worth',
    ctaSubtext: 'A no-obligation review looks at the licence record, the bond and the dates, and tells you plainly whether there is a route worth pursuing.',
    content: [
      {
        type: 'p',
        content: "A California contractor's licence is backed by a bond, and the bond exists for one purpose: to pay a consumer who was harmed when the contractor broke licence law. Most homeowners never hear about it until after a company has closed, which is usually the worst possible moment to be learning the rules, because the claim has a deadline that starts from a date most people would never think to check.",
      },
      {
        type: 'callout',
        content: "Editor's note, 21 December 2026: we re-checked every figure on this page against CSLB's current consumer publications today. The $25,000 bond amount, the two-year window under Business and Professions Code Section 7071.11, and the rule that the claim goes to the surety rather than the CSLB are all unchanged. What this page cannot tell you is whether your own contractor's licence was valid on the day your problem happened -- that is a two-minute lookup on the CSLB licence search, and it decides whether this route is open to you at all.",
      },
      {
        type: 'p',
        content: 'This page sets out what the bond is, who the claim actually goes to, what the deadline is measured from, and what a licence that expires or lapses does and does not mean for a homeowner with an unfinished system. Every figure and rule below comes from CSLB publications or California statute, and each is linked so you can check it yourself. If your question is about backing out of a contract you signed only recently, [California\'s three-day right to cancel](/blog/cancel-solar-contract-sacramento-ca) is covered in our Sacramento guide.',
      },
      {
        type: 'callout',
        content: 'The single most important sentence on this page: if the licence was still valid when the problem happened, you generally have up to two years from the licence\'s original expiration date to act. The clock is not measured from the day your system failed or the day you noticed. It is measured from the licence date. For an installer whose licence expires 31 December 2026, that puts a pre-closure claim in the region of 31 December 2028.',
      },
      { type: 'h2', content: 'What the bond is and how much it covers' },
      {
        type: 'p',
        content: 'To hold a California contractor licence, a contractor must post a $25,000 surety bond or a cashier\'s check with the CSLB. That figure is current for bonds initiated or renewed on or after 1 January 2023. The bond is filed to protect consumers: if the contractor violates licence law, causes property damage, or fails to pay workers, a claim can be filed against it.',
      },
      {
        type: 'p',
        content: 'Most contractors carry the bond through a surety company, which under certain circumstances guarantees payment if the contractor violates state licence law. Some contractors instead deposit a cashier\'s check, and that route works completely differently, which is worth understanding before you assume the two are interchangeable.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '$25,000', label: 'Standard licence bond' },
          { value: '2 years', label: 'Window from licence expiry' },
          { value: '$12,500', label: 'Threshold below which CSLB points to small claims' },
          { value: '$10,000', label: 'Small claims court ceiling' },
        ],
      },
      { type: 'h2', content: 'Who can actually file, and who the claim goes to' },
      {
        type: 'p',
        content: 'A bond claim can be filed by homeowners harmed by a licence-law violation on a home improvement or single-family build, by anyone damaged by a willful and deliberate violation of a construction contract, by employees who were not paid wages, and by express trusts owed fringe benefits for eligible employees.',
      },
      {
        type: 'p',
        content: 'The claim is filed with the surety company that wrote the bond, not with the CSLB. This is the point most people get wrong. CSLB does not process claims against surety companies. The two run on separate tracks and resolve independently: the surety investigates the claim against the bond, and the CSLB investigates the complaint against the licence.',
      },
      {
        type: 'p',
        content: 'That separation matters practically. Filing a complaint with the CSLB does not start your bond clock, and it does not preserve your claim against the bond. If you only file the complaint, you can still lose the bond route by letting its deadline pass while you wait.',
      },
      { type: 'h2', content: 'How to file a bond claim, step by step' },
      {
        type: 'list',
        items: [
          'Identify the surety company. Look the contractor up in the CSLB licence record and read the bond details, which name the surety and the bond number.',
          'Gather your records. The signed contract, every payment you made, your messages with the company, and anything that documents the violation or the damage.',
          'Contact the surety company directly. Tell them what happened and submit your evidence to open the claim. Do this in writing so you have a record of the date.',
          'Stay involved. The surety will investigate and will ask you for more information. Cooperating promptly is what moves the claim forward.',
          'Wait for the outcome. When the investigation closes, the surety decides whether the claim is paid.',
        ],
      },
      {
        type: 'warning',
        content: 'If the contractor used a cashier\'s check instead of a surety bond, the route above does not apply. You must file a lawsuit against both the licensee and the CSLB Registrar of Contractors, because CSLB can only release money from a cashier\'s check under a court order. Once the lawsuit is filed you must serve CSLB with the summons and complaint.',
      },
      { type: 'h2', content: 'The deadline, and why it is not the date you expect' },
      {
        type: 'p',
        content: 'This is the part that catches people out. Consumers must file surety bond claims within specified time frames, and the frame that matters runs from the licence, not the incident.',
      },
      {
        type: 'p',
        content: 'Under Business and Professions Code Section 7071.11, a claim can still be filed even if the licence has since been revoked or has lapsed, provided the problem happened before that. The window is up to two years from the original expiration date of the licence. So the question to answer is not "when did my system fail" but "when did this contractor\'s licence expire".',
      },
      {
        type: 'p',
        content: 'For an installer whose licence expires on 31 December 2026, that puts a problem that occurred while the licence was valid inside a window running to roughly 31 December 2028. Two years is a long time, but it is not unlimited, and it is running whether or not anyone tells you it exists. Dates, statutes and circumstances differ between cases; the statute is the general rule and your own situation needs its own review.',
      },
      {
        type: 'p',
        content: "A practical wrinkle worth acting on now: for any installer whose licence shows a 31 December 2026 expiry, the licence record is about to change on its own. Renewals and lapses show up on the CSLB lookup, but the bond claim window still runs from the original expiration date, so what the record looks like in February tells you nothing about what it said in June. If your system is unfinished or the work was defective, save a dated screenshot of the licence and bond page today, while it shows the status that existed when your problem occurred.",
      },
      {
        type: 'p',
        content: 'The screenshot matters for a second reason. A claim file built months later has to reconstruct what the record showed at the time, and a contemporaneous capture of the licence status, the bond company name, and the bond number is the cheapest evidence you will ever gather. Pair it with the signed contract and your payment records and you have the core of a claim file.',
      },
      {
        type: 'image',
        src: 'https://breakyoursolarcontract.com/blog-images/cslb-bond-claim-steps-infographic.webp',
        alt: 'Five-step CSLB bond claim diagram: check the licence and bond on the CSLB lookup, confirm the licence was valid when the problem happened, file with the surety company rather than the CSLB, $25,000 bond limit, and two years to act from the original licence expiry date. Timeline example: licence expires 31 Dec 2026, window runs to about 31 Dec 2028',
        caption: 'The claim goes to the surety company, not the CSLB, and the deadline runs from the licence expiry date. Compiled from CSLB consumer publications, last checked 11 December 2026.',
      },
      { type: 'h2', content: 'What a licence expiry actually means, and what it does not' },
      {
        type: 'p',
        content: 'A licence expiring is not the same as a licence being revoked, and neither one erases a claim. This distinction gets blurred constantly in coverage of installer closures, so it is worth separating.',
      },
      {
        type: 'p',
        content: 'An active licence expires every two years and is renewed on a cycle. An inactive licence expires every four years. Renewal is routine and a lapsed licence can be reactivated. None of that is discipline, and none of it is a finding against the contractor.',
      },
      {
        type: 'p',
        content: 'A separate mechanism does matter for homeowners, and it is worth knowing about. A licence bond is cancelled 30 days after the date CSLB receives a cancellation notice from the bond company. If CSLB does not receive a reinstatement or a replacement bond before those 30 days end, the licence is suspended. In other words, a bond can be pulled out from under a licence, and the suspension follows the bond rather than the other way around.',
      },
      {
        type: 'p',
        content: 'A qualifying-person note on a licence record is a related but different signal. It usually reflects a change in who is responsible for the licence rather than a lapse in the licence itself, and it is worth checking the current status directly rather than reading a headline about it.',
      },
      { type: 'h2', content: 'If CSLB cannot settle it: small claims and arbitration' },
      {
        type: 'p',
        content: 'Where mediation does not resolve a dispute, the contractor has no history of repeated violations, and the estimated financial injury is under $12,500, CSLB may direct the consumer to small claims court and to the bond. Small claims handles amounts up to $10,000; anything above that has to be filed in superior court.',
      },
      {
        type: 'p',
        content: 'CSLB also administers two arbitration programs: a mandatory program for alleged damages of $25,000 or less, and a voluntary program for alleged damages between $25,000 and $50,000. Complaints must meet specific criteria to be referred, and CSLB staff decide whether a dispute qualifies.',
      },
      {
        type: 'p',
        content: 'One outcome to be realistic about: CSLB states plainly that while it makes every attempt to obtain restitution for consumers financially harmed by a licensed contractor, it cannot guarantee that any money is returned. The bond is a route, not a promise.',
      },
      { type: 'h2', content: 'Where this fits with everything else' },
      {
        type: 'p',
        content: 'A bond claim is one thread. If your installer has closed, the financing agreement behind your system is a separate contract with a company that is usually still trading, and it is unaffected by the installer\'s closure. Our guide to [what happens if you fall behind on a solar loan](/blog/what-happens-if-i-stop-paying-solar-loan) explains the default and credit consequences, and it is worth reading before you make any decision about a payment.',
      },
      {
        type: 'p',
        content: 'If the closure was a Chapter 7 bankruptcy, there is a second, separate route through the trustee, and a meeting of creditors is often the only date in that process a homeowner can actually attend. [What a Chapter 7 closure means for your loan, your warranty and your system](/blog/solar-negotiators-closed-fresno-central-valley-homeowners) walks through a live case in the Central Valley with the court record attached, and it is the clearest example of how the two routes sit side by side.',
      },
      {
        type: 'p',
        content: 'For the underlying legal picture, [your solar contract rescission rights](/blog/solar-contract-rescission-rights) covers the cancellation windows and how they differ by transaction, and [California solar contract law](/solar-contract-laws/california) collects the state-specific rules in one place.',
      },
      {
        type: 'callout',
        content: 'If you are trying to work out which route applies to your own situation, that is the conversation. A 15-minute case review looks at the contract, the licence record and the dates, and tells you plainly whether there is a route worth pursuing and what it would involve. No obligation, and no pressure.',
      },
    ],
    relatedSlugs: [
      'solar-negotiators-closed-fresno-central-valley-homeowners',
      'solar-contract-rescission-rights',
      'what-happens-if-i-stop-paying-solar-loan',
    ],
    faq: [
      {
        q: 'How long do I have to file a bond claim against a California contractor?',
        a: 'Generally up to two years from the original expiration date of the licence, under Business and Professions Code Section 7071.11, provided the problem occurred while the licence was valid. The clock is measured from the licence date rather than the date of the problem, which is why the licence record is the first thing to check.',
      },
      {
        q: 'Do I file the bond claim with the CSLB?',
        a: 'No. Bond claims are filed with the surety company that wrote the bond. The CSLB does not process claims against surety companies. Filing a complaint with CSLB is a separate track and does not preserve your bond deadline.',
      },
      {
        q: 'How much can I recover from a contractor licence bond in California?',
        a: 'The standard licence bond is $25,000 for bonds initiated or renewed on or after 1 January 2023. That is the bond limit, not a guaranteed payment; the surety investigates and decides whether a claim is paid.',
      },
      {
        q: 'Can I still file a bond claim if the licence was revoked?',
        a: 'Yes, if the problem happened before the revocation. CSLB states that a claim can still be filed, with up to two years from the original licence expiration date to take action.',
      },
      {
        q: 'What happens if the contractor used a cashier\'s check instead of a bond?',
        a: 'The claim route changes completely. You must file a lawsuit against both the licensee and the CSLB Registrar of Contractors, because CSLB can only make payment from a cashier\'s check under a court order. After filing, CSLB must be served with the summons and complaint.',
      },
      {
        q: 'Does an expired licence mean the contractor is in trouble?',
        a: 'Not by itself. Active licences expire every two years and inactive licences every four, and renewal is routine. What does affect a licence is a bond cancellation: a bond is cancelled 30 days after CSLB receives notice from the bond company, and the licence is suspended if no reinstatement or replacement arrives in that period.',
      },
      {
        q: 'What if CSLB cannot get my money back?',
        a: 'CSLB may direct you to small claims court, which handles up to $10,000, or to the bond. Claims above $10,000 go to superior court. CSLB also runs arbitration programs for disputes up to $25,000 and between $25,000 and $50,000, subject to qualifying criteria.',
      },
    ],
  },
];
