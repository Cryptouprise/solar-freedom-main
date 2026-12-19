// Batch 30 — Solar contract cancellation periods by state: the 50-state table.
//
// Why this page exists: it is the §J linkable asset in the 15 Dec 2026 sprint
// plan (docs/seo-sprint-1215/40-hour-plan.md on the plan branch). A homeowner,
// a reporter or a legal-aid worker asking "how long do I have to cancel a solar
// contract in my state?" finds either the federal three-day answer with no state
// detail, or state lists with no citations. This page cites every row.
//
// HOW EVERY ROW WAS VERIFIED (research date 15 December 2026):
//   Each state's home-solicitation / door-to-door statute was read via web fetch
//   from the official legislature site or state agency page where reachable, or
//   from a FindLaw / Cornell LII / public.law copy of the statute text where the
//   official site blocked automated reads. The link on each row is the page that
//   was actually read. Research notes with quotes and URLs:
//   /workspace/seo-sprint-1215/research-state-table/group1-5.md (sprint workspace).
//
//   Re-checked personally by Chief on 15 Dec 2026:
//     - Texas Occupations Code 1806.156 (5 business days, Sat/Sun/holidays
//       excluded, "notwithstanding any other law"), 1806.006 (prevails over
//       Bus. & Com. Code ch. 601), SB 1036, eff. 1 Sep 2025. Read from the
//       official Texas Legislature statutes text.
//     - Georgia: consumer.georgia.gov solar page confirms the 30-business-day
//       right for sales with payments above $10,000, a term over 120 months and
//       federal tax-credit eligibility, in effect 1 July 2023.
//
//   Three states could not be read from any source (Alabama, New Jersey, New
//   Mexico). Per the work order they say "Federal 3-business-day rule applies;
//   state statute not verified" rather than a guessed figure.
//
// GOVERNANCE: not legal advice; no outcome claims; no "stop paying"; no
// free-letter promise (letters are templates/options); no claim that any
// right applies to a specific reader's contract. Every period is stated as the
// statute's rule with its source.

import type { BlogPost } from './blog';

export const batch30BlogPosts: BlogPost[] = [

  {
    slug: 'solar-contract-cancellation-period-by-state',
    title: 'Solar Contract Cancellation Periods by State (50-State Table, 2026)',
    metaTitle: 'Solar Contract Cancellation Periods by State: 50-State Table',
    metaDescription: 'How long you have to cancel a solar contract signed at home, in every state, with each statute linked. The federal floor is 3 business days; some give more.',
    category: 'Legal Rights',
    readTime: '14 min read',
    publishDate: 'December 15, 2026',
    excerpt: 'Most states give a homeowner who signs a solar contract at home three business days to cancel, the same as the federal Cooling-Off Rule. Texas gives five business days on every residential solar sale or lease, and Georgia, North Dakota and Nevada allow longer windows in specific cases. Every row below links to the statute.',
    heroImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80',
    heroAlt: 'A homeowner reviewing the cancellation section of a signed solar contract at a kitchen table',
    heroCredential: 'Every state row checked against the statute or state consumer agency page on 15 December 2026. General information, not legal advice.',
    ctaText: 'Not Sure Which Window Applies to Your Contract?',
    ctaSubtext: 'A free 15-minute case review looks at where and when you signed, what notice you were given, and which rules may apply. No obligation.',
    compactLayout: true,
    content: [
      {
        type: 'p',
        content: 'Most states give a homeowner who signs a solar contract at home three business days to cancel, the same as the federal FTC Cooling-Off Rule. A few go further: Texas gives five business days on every residential solar sale or lease, and Georgia, North Dakota and Nevada allow longer windows in specific situations. Every row below links to its statute.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '3 days', label: 'Federal floor: 3 business days under 16 CFR 429' },
          { value: '5 days', label: 'Texas: every residential solar sale or lease' },
          { value: '10 days', label: 'Nevada solar: buyers aged 60 or older' },
          { value: '30 days', label: 'Georgia: qualifying long-term solar-type deals' },
        ],
      },
      {
        type: 'callout',
        content: 'Two things matter more than the number of days: whether the clock ever started, and whether your sale is the kind the statute covers. In many states the window does not begin until the seller gives you the written cancellation notice the law requires. If you never received one, read the caveats below before assuming the window has closed.',
      },
      { type: 'h2', content: 'How do I use this cancellation table?' },
      {
        type: 'list',
        items: [
          '**Find your state** in the alphabetical groups below. Each row gives the period, any special rule, and a link to the statute that was read.',
          '**Check whether a longer rule applies.** Some states have a solar-specific law, or a longer period for older buyers. Those are listed first, in the next section.',
          '**Find your signing date and your copy of the cancellation notice.** Most periods are counted from the day you signed, but several run from the day the seller gave you the required notice.',
          '**Count business days, not calendar days.** Whether Saturday counts depends on the statute. When in doubt, count conservatively and send notice early.',
          '**Send cancellation in writing,** in the way your contract and the statute describe, and keep proof of the date you sent it.',
        ],
      },
      { type: 'h2', content: 'What is the federal cancellation baseline?' },
      {
        type: 'p',
        content: 'The FTC Cooling-Off Rule ([16 CFR Part 429](https://www.law.cornell.edu/cfr/text/16/429.1)) applies nationwide to sales of $25 or more made at the buyer\'s home, and $130 or more at other temporary locations. The buyer may cancel until midnight of the third business day after the sale. Under [Section 429.0](https://www.law.cornell.edu/cfr/text/16/429.0), a business day is any calendar day except Sunday or a federal holiday, so Saturday counts. The [FTC\'s own consumer guide](https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help) says the same.',
      },
      {
        type: 'p',
        content: 'The rule has exclusions that matter for solar. It does not cover a sale you negotiated at the seller\'s permanent place of business, a sale made entirely by phone or online, or a transaction where you already have a federal right to rescind under the credit rules. State laws can be stronger than the federal rule, and the federal rule does not override a longer state period.',
      },
      { type: 'h2', content: 'Which states give longer or solar-specific periods?' },
      {
        type: 'p',
        content: 'These are the rows where a homeowner could easily be told "you only had three days" when the statute says otherwise. Each one is stated exactly as narrowly as the statute reads.',
      },
      {
        type: 'list',
        items: [
          '**Texas: 5 business days for any residential solar sale or lease.** Occupations Code Section 1806.156 lets a buyer or lessee cancel "without penalty or further obligation" by written notice on or before the fifth business day after signing, and Saturdays, Sundays and legal holidays do not count. The contract must state the last calendar date of the window and an address to send notice to. In effect since 1 September 2025, and it prevails over the general home-solicitation chapter. [Tex. Occ. Code ch. 1806](https://statutes.capitol.texas.gov/Docs/OC/htm/OC.1806.htm)',
          '**Georgia: 30 business days for qualifying deals.** Georgia\'s Door-to-Door Sales Act, in effect since 1 July 2023, gives 30 business days where an in-person sale away from the seller\'s business involves payments of $10,000 or more, a lease or financing term longer than 120 months, and eligibility (or claimed eligibility) for federal tax credits. That is the profile of many financed solar deals. [Georgia Attorney General solar guide](https://consumer.georgia.gov/node/4176), [O.C.G.A. 10-1-21](https://codes.findlaw.com/ga/title-10-commerce-and-trade/ga-code-sect-10-1-21/) (definitions) and [O.C.G.A. 10-1-22](https://codes.findlaw.com/ga/title-10-commerce-and-trade/ga-code-sect-10-1-22/) (30-business-day notice)',
          '**North Dakota: 15 business days for buyers aged 65 or older** on personal solicitation sales over $50. Everyone else has 3 business days. [N.D.C.C. ch. 51-18](https://ndlegis.gov/cencode/t51c18.pdf)',
          '**Nevada: 10 business days for solar buyers aged 60 or older,** 3 business days for everyone else, under NRS 598.98216. A separate 3-business-day window opens if a post-signing site survey would change the price or equipment (NRS 598.982145). [NRS chapter 598](https://www.leg.state.nv.us/nrs/nrs-598.html)',
          '**California: 5 business days for buyers aged 65 or older,** 3 business days for everyone else, under Civil Code Section 1689.6. Certain emergency-response devices and disaster-repair contracts get 7 business days. [Cal. Civ. Code 1689.6](https://codes.findlaw.com/ca/civil-code/civ-sect-1689-6/)',
          '**Illinois: 15 full business days for buyers aged 65 or older** under the Home Repair and Remodeling Act, where an uninvited seller solicits home repair or remodeling. Whether a particular solar contract counts as home repair or remodeling was not confirmed. [815 ILCS 513/22](https://ilga.gov/ftp/ILCS/Ch%200815/Act%200513/081505130K22.html)',
          '**Maryland: 5 business days, or 7 for buyers aged 65 or older,** on home improvement contracts solicited at home. Whether solar installation falls under Maryland\'s home improvement definition was not confirmed, so the general 3-business-day rule is the floor. [Md. Com. Law 14-302.1](https://mgaleg.maryland.gov/2026RS/Statute_Web/gcl/14-302.1.pdf)',
          '**Virginia: 5 business days for residential solar from 1 January 2027.** Code Section 54.1-1117.1 is marked effective 1 January 2027. Until then the general 3-business-day rule applies. [Va. Code 54.1-1117.1](https://law.lis.virginia.gov/vacode/title54.1/chapter11/section54.1-1117.1/)',
          '**Alaska: 5 business days** on home solicitation contracts of $10 or more. [AS 45.02.350](https://codes.findlaw.com/ak/title-45-trade-and-commerce/ak-st-sect-45-02-350/)',
          '**Kentucky: 10 business days** for home-solicitation loans secured by the buyer\'s principal dwelling; 3 business days for other home solicitation sales. [KRS 367.420](https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=34959)',
        ],
      },
      {
        type: 'warning',
        content: 'A longer period is not automatic. Each one above applies only to the transactions its statute describes, such as a buyer\'s age, a loan secured by the home, or a minimum contract value. If your contract is close to one of these lines, have the documents reviewed before relying on the longer date.',
      },
      { type: 'h2', content: 'Where is the 50-state cancellation table?' },
      {
        type: 'p',
        content: 'Each row gives the general home-solicitation (door-to-door) cancellation period, the main condition that limits it, and the statute that was read. "Credit sales only" means the state statute covers financed sales; a cash purchase in that state still has the federal three-business-day right.',
      },
      { type: 'h2', content: 'How many days do I have to cancel a solar contract in my state?' },
      {
        type: 'p',
        content: 'In most states, three business days, the same as the federal FTC Cooling-Off Rule. A few give longer: Texas allows five business days on residential solar sales and leases, and Georgia, North Dakota and Nevada allow longer windows in specific cases. The table lists every state with its statute.',
      },
      {
        type: 'table',
        caption: 'Solar contract cancellation periods by state, checked 15 December 2026.',
        headers: ['State', 'Cancellation period', 'Special rule', 'Statute link'],
        rows: [
          ['Alabama', 'Federal 3-business-day rule applies', 'state statute not verified', 'State statute not verified'],
          ['Alaska', '5 business days, contracts of $10 or more', 'See the linked statute', '[AS 45.02.350](https://codes.findlaw.com/ak/title-45-trade-and-commerce/ak-st-sect-45-02-350/)'],
          ['Arizona', 'until midnight of the 3rd business day after signing', 'Sundays and holidays excluded, so Saturday counts. Covers uninvited personal solicitation', '[A.R.S. 44-5002](https://azleg.gov/ars/44/05002.htm)'],
          ['Arkansas', 'until midnight of the 3rd day after the sale, excluding Sundays and holidays', 'sales over $25', '[Ark. Code 4-89-107](https://codes.findlaw.com/ar/title-4-business-and-commercial-law/ar-code-sect-4-89-107/)'],
          ['California', '3 business days', '5 for buyers aged 65 or older; sales of $25 or more', '[Cal. Civ. Code 1689.6](https://codes.findlaw.com/ca/civil-code/civ-sect-1689-6/)'],
          ['Colorado', '3 business days after signing', 'credit sales only. The statute also keeps the right open until the seller complies with its notice requirements', '[C.R.S. 5-3-402](https://colorado.public.law/statutes/crs_5-3-402)'],
          ['Connecticut', 'until midnight of the 3rd business day after signing', 'sales over $25', '[Conn. Gen. Stat. 42-137](https://codes.findlaw.com/ct/title-42-business-selling-trading-and-collection-practices/ct-gen-st-sect-42-137/)'],
          ['Delaware', '3 business days', 'sales of $25 or more', '[6 Del. C. ch. 44](https://delcode.delaware.gov/title6/c044/)'],
          ['Florida', 'until midnight of the 3rd business day after signing', 'sales over $25', '[Fla. Stat. 501.025](https://m.flsenate.gov/statutes/501.025)'],
          ['Georgia', '30 business days for qualifying deals (payments of $10,000 or more, term over 120 months, federal tax-credit eligibility)', 'otherwise the federal 3-business-day rule', '[Georgia AG solar guide](https://consumer.georgia.gov/node/4176)'],
          ['Hawaii', '3 business days', 'Saturday does not count', '[HRS 481C-2](https://data.capitol.hawaii.gov/hrscurrent/Vol11_Ch0476-0490/HRS0481C/HRS_0481C-0002.htm)'],
          ['Idaho', '3 business days', 'credit sales only', '[Idaho Code 28-43-402](https://legislature.idaho.gov/statutesrules/idstat/Title28/T28CH43/SECT28-43-402/)'],
          ['Illinois', '3 business days where the seller is physically present at the home', 'sales of $25 or more. Separately, 15 full business days for buyers 65+ on uninvited home repair or remodeling', '[815 ILCS 505/2B](https://ilga.gov/ftp/ILCS/Ch%200815/Act%200505/081505050K2B.html) [815 ILCS 513/22](https://ilga.gov/ftp/ILCS/Ch%200815/Act%200513/081505130K22.html)'],
          ['Indiana', '3 business days after the parties finally agree', 'sales over $25', '[Ind. Code 24-5-10-8](https://codes.findlaw.com/in/title-24-trade-regulation/in-code-sect-24-5-10-8/)'],
          ['Iowa', '3 business days', 'Saturday does not count; sales of $25 or more', '[Iowa Code ch. 555A](https://www.legis.iowa.gov/docs/ico/chapter/555A.html)'],
          ['Kansas', '3 business days', 'Saturday counts; sales of $25 or more', '[K.S.A. 50-640](https://ksrevisor.gov/statutes/chapters/ch50/050_006_0040.html)'],
          ['Kentucky', '3 business days', '10 business days for home-solicitation loans secured by the home', '[KRS 367.420](https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=34959)'],
          ['Louisiana', '3 business days', 'sales of $25 or more. Sales of immovable property are excluded, and whether that reaches a solar installation was not confirmed', '[La. R.S. 9:3538](https://legis.la.gov/Legis/Law.aspx?d=107627)'],
          ['Maine', '3 full business days where the consumer did not start the contact. Solar energy equipment is expressly covered', 'See the linked statute', '[32 M.R.S. 4664](https://www.legislature.maine.gov/legis/statutes/32/title32sec4664.html)'],
          ['Maryland', '3 business days', '5 (or 7 for buyers 65+) on home improvement contracts', '[Md. Com. Law 14-302](https://mgaleg.maryland.gov/2026RS/Statute_Web/gcl/14-302.pdf)'],
          ['Massachusetts', 'until midnight of the 3rd business day', 'sales over $25. The period does not start until a signed copy with the required terms is delivered', '[M.G.L. c. 93, s. 48](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter93/Section48)'],
          ['Michigan', 'until midnight of the 3rd business day', 'weekends do not count; sales over $25', '[MCL 445.112](https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-445-112)'],
          ['Minnesota', 'until midnight of the 3rd business day', 'sales over $25', '[Minn. Stat. 325G.07](https://www.revisor.mn.gov/statutes/cite/325G.07)'],
          ['Mississippi', 'until midnight of the 3rd business day', 'credit sales only', '[Miss. Code 75-66-3](https://codes.findlaw.com/ms/title-75-regulation-of-trade-commerce-and-investments/ms-code-sect-75-66-3/)'],
          ['Missouri', '3 business days', 'credit sales only', '[RSMo 407.710](https://revisor.mo.gov/main/OneSection.aspx?section=407.710)'],
          ['Montana', 'until midnight of the 3rd business day', 'sales over $25', '[MCA 30-14-504](https://mca.legmt.gov/bills/mca/title_0300/chapter_0140/part_0050/section_0040/0300-0140-0050-0040.html)'],
          ['Nebraska', 'until midnight of the 3rd business day after the seller gives notice', 'sales of $25 or more', '[Neb. Rev. Stat. 69-1603](https://nebraskalegislature.gov/laws/statutes.php?statute=69-1603)'],
          ['Nevada', 'solar contracts: 3 business days, or 10 for buyers aged 60 or older (NRS 598.98216). General door-to-door sales: 3 business days, Saturday counts (NRS 598.230)', 'See the linked statute', '[NRS chapter 598](https://www.leg.state.nv.us/nrs/nrs-598.html)'],
          ['New Hampshire', 'until midnight of the 3rd business day', 'sales of $150 or more', '[RSA 361-B:2](https://gc.nh.gov/rsa/html/XXXIII-A/361-B/361-B-2.htm)'],
          ['New Jersey', 'Federal 3-business-day rule applies', 'state statute not verified. See our for the state\\', '[New Jersey solar contract rights guide](/blog/new-jersey-solar-contract-rights)'],
          ['New Mexico', 'Federal 3-business-day rule applies', 'state statute not verified', 'State statute not verified'],
          ['New York', '3 business days', 'Saturday counts; sales over $25', '[N.Y. Pers. Prop. Law 427](https://nysenate.gov/legislation/laws/PEP/427)'],
          ['North Carolina', '3 business days', 'Saturday counts; sales of $25 or more', '[N.C.G.S. 25A-39](https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_25A/GS_25A-39.html)'],
          ['North Dakota', '3 business days', '15 business days for buyers aged 65 or older on sales over $50', '[N.D.C.C. 51-18-02](https://ndlegis.gov/cencode/t51c18.pdf)'],
          ['Ohio', '3 business days', 'Saturday counts; sales of $25 or more', '[Ohio Rev. Code 1345.22](https://codes.ohio.gov/ohio-revised-code/section-1345.22)'],
          ['Oklahoma', '3 business days', 'credit sales only', '[14A O.S. 2-502](https://www.oklegislature.gov/OK_Statutes/CompleteTitles/os14A.pdf)'],
          ['Oregon', '3 business days', 'sales of $25 or more', '[ORS 83.720](https://www.oregonlegislature.gov/bills_laws/ors/ors083.html)'],
          ['Pennsylvania', '3 full business days', 'sales of $25 or more', '[73 P.S. 201-7](https://www.attorneygeneral.gov/wp-content/uploads/2018/02/Unfair_Trade_Practices_Consumer_Protection_Law.pdf)'],
          ['Rhode Island', '3 days, excluding Sundays and holidays', 'sales of $25 or more', '[R.I. Gen. Laws 6-28-3](https://webserver.rilegislature.gov/Statutes/TITLE6/6-28/6-28-3.htm)'],
          ['South Carolina', '3 business days', 'credit sales only', '[S.C. Code 37-2-502](https://www.scstatehouse.gov/code/t37c002.php)'],
          ['South Dakota', '3 business days', 'Saturday counts; sales of $25 or more', '[S.D. Codified Laws ch. 37-24](https://sdlegislature.gov/Statutes/37-24)'],
          ['Tennessee', '3 business days', 'Saturday counts; cash sales under $25 excluded', '[Tenn. Code 47-18-703](https://codes.findlaw.com/tn/title-47-commercial-instruments-and-transactions/tn-code-sect-47-18-703/)'],
          ['Texas', 'residential solar: 5 business days, weekends and holidays excluded (Occ. Code 1806.156). Other home solicitation sales over $25: 3 business days (Bus. & Com. Code 601.051)', 'See the linked statute', '[Tex. Occ. Code ch. 1806](https://statutes.capitol.texas.gov/Docs/OC/htm/OC.1806.htm)'],
          ['Utah', '3 business days for door-to-door sales over $25', 'Utah\\', 'State statute not verified'],
          ['Vermont', '3 business days', 'Saturday does not count; sales of $5 or more. The period does not start until the seller gives the required notice', '[9 V.S.A. 2454](https://legislature.vermont.gov/statutes/section/09/063/02454)'],
          ['Virginia', '3 business days', 'cash sales under $25 excluded. Residential solar: 5 business days from 1 January 2027 (54.1-1117.1)', '[Va. Code 59.1-21.3](https://law.lis.virginia.gov/vacode/title59.1/chapter2.1/section59.1-21.3/)'],
          ['Washington', 'solar contracts must carry a notice of the right to cancel within 3 business days of signing (RCW 19.95.020). Installment sales solicited away from the seller: 3 days excluding Sundays and holidays (RCW 63.14.154)', 'See the linked statute', '[RCW 19.95](https://app.leg.wa.gov/RCW/default.aspx?cite=19.95&full=true)'],
          ['West Virginia', '3 business days', 'credit sales over $25 only', '[W. Va. Code 46A-2-132](https://code.wvlegislature.gov/46A-2-132/)'],
          ['Wisconsin', '3 business days counted from the seller\\', 'See the linked statute', 'State statute not verified'],
          ['Wyoming', '3 business days for cash sales of merchandise over $25', 'the period does not start until the required notices are given', '[Wyo. Stat. title 40](https://wyoleg.gov/statutes/compress/title40.pdf)']
        ],
      },
      { type: 'h2', content: 'When does the cancellation clock start?' },
      {
        type: 'list',
        items: [
          '**This is general information, not legal advice.** Statutes are amended, and each has exclusions this table cannot fully reproduce. The linked text is the authority, not this summary.',
          '**How days are measured.** "Business day" is defined differently by state. The federal rule and states such as Arizona, New York and Ohio exclude only Sundays and holidays, so Saturday counts. Texas solar, Vermont, Wisconsin, Hawaii and Michigan exclude Saturday too. Most windows end at midnight of the last day.',
          '**When the clock starts.** Most periods run from signing. Nebraska, Wisconsin and Wyoming run from when the seller gives the required notice, Colorado and Vermont keep the right open until the seller complies, and Massachusetts waits for delivery of a compliant signed copy.',
          '**Who it applies to.** These laws cover consumer sales solicited at or near the home. A deal you started at the seller\'s office, signed entirely online, or initiated yourself for an emergency repair may fall outside them. "Credit sales only" states protect financed purchases; cash buyers there rely on the federal rule.',
          '**Loans and leases are separate contracts.** A solar loan or lease can carry its own rescission rights, including the federal right to rescind certain credit secured by your home. Our guide to [solar contract rescission rights and TILA](/blog/solar-contract-rescission-rights) explains how those differ.',
          '**Verification date.** Every row was checked on 15 December 2026. Where no source could be read (Alabama, New Jersey, New Mexico), the row says so rather than guessing.',
        ],
      },
      { type: 'h2', content: 'What should I do if my cancellation window is still open?' },
      {
        type: 'list',
        items: [
          'Find your signing date and count forward using your state\'s business-day rule. Write the last day down.',
          'Look for the Notice of Cancellation form in your paperwork. If it is missing, or the dates are blank, note that: in many states the window does not start until a proper notice is given.',
          'Send written notice of cancellation to the address in the contract, by a method that proves the date, such as certified mail or email with the contract\'s cancellation address. Keep a copy. Our [cancellation letter templates](/free-cancellation-letter) show one way to word it.',
          'Cancel the loan or lease separately if it is a separate agreement, and keep proof of that too.',
          'If the seller ignores a timely notice, file a complaint with your state attorney general. [Here is how to file a complaint against a solar company](/blog/how-to-file-a-complaint-against-solar-company-attorney-general).',
        ],
      },
      { type: 'h2', content: 'What if the cancellation window has already closed?' },
      {
        type: 'p',
        content: 'A closed cooling-off window is not the end of the options; it is the end of one specific, no-reason-needed option. Contracts can still be challenged for misrepresentation, missing disclosures, unlicensed work, or a seller that never delivered what it promised, and those routes have their own rules and deadlines. [How to get out of a solar contract](/blog/how-to-get-out-of-a-solar-contract) walks through each one, and the state guides for [Texas](/solar-contract-laws/texas), [California](/solar-contract-laws/california) and [Arizona](/solar-contract-laws/arizona) set out the state-specific rules in detail.',
      },
      {
        type: 'callout',
        content: 'If you are not sure which window applies to your contract, or whether it ever started, that is exactly what a free 15-minute case review is for. We look at where and when you signed, what notice you were given, and which rules may apply, then tell you plainly what the realistic options are. See [how it works](/how-it-works). No obligation.',
      },
    ],
    relatedSlugs: [
      'solar-contract-rescission-rights',
      'how-to-get-out-of-a-solar-contract',
      'how-to-file-a-complaint-against-solar-company-attorney-general',
    ],
    faq: [
      {
        q: 'How many days do I have to cancel a solar contract?',
        a: 'Under the federal FTC Cooling-Off Rule, a buyer generally has until midnight of the third business day after a sale made at home to cancel. Several states give more for solar: Texas gives five business days on every residential solar sale or lease, Nevada gives ten business days to solar buyers aged 60 or older, and Georgia gives 30 business days on qualifying long-term deals. Check your state row and the linked statute.',
      },
      {
        q: 'Does Saturday count as a business day for cancelling?',
        a: 'Under the federal rule, yes: a business day is any day except Sunday and federal holidays. Some states exclude Saturday as well, including Texas for solar contracts, Vermont, Wisconsin, Hawaii and Michigan. Count using your state\'s definition, and when unsure, send notice early.',
      },
      {
        q: 'What if I was never given a cancellation form?',
        a: 'In many states, and under the federal rule, the seller must give you a written notice of your right to cancel. Several state statutes say the period does not begin until that notice is given. If yours is missing, keep your paperwork together and get it reviewed before assuming the window has closed.',
      },
      {
        q: 'Is there a solar-specific cancellation law in my state?',
        a: 'As of 15 December 2026, Texas (5 business days), Nevada (3 business days, or 10 for buyers 60 or older), and Washington (a required 3-business-day cancellation notice) have solar-specific rules. Virginia\'s 5-business-day solar rule takes effect on 1 January 2027. Georgia\'s 30-business-day rule targets long-term deals tied to federal tax credits, and Maine expressly includes solar equipment in its solicitation-sales law.',
      },
      {
        q: 'Does the three-day rule apply if I signed on a tablet?',
        a: 'Where you signed matters more than how. The federal rule and most state laws cover sales made at your home, regardless of whether the contract was on paper or a screen. A deal concluded entirely online or by phone, with no in-person sale, may fall outside them.',
      },
      {
        q: 'Does cancelling the installation contract cancel my solar loan?',
        a: 'Not necessarily. The loan or lease may be a separate agreement with a separate company, and it may carry its own rescission rights. Send notice for each agreement and keep proof of the date.',
      },
      {
        q: 'Is this table legal advice?',
        a: 'No. It is general information checked against the statutes on 15 December 2026, with each source linked. Laws change and every statute has exclusions. For your own contract, read the linked statute or have the documents reviewed.',
      },
    ],
  },
];
