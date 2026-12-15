// Batch 29 — Cross-cutting questions for the AI-answer surface (40-hour plan §B, items 31-34).
//
// Why these pages exist: four questions sit underneath almost every other question
// a homeowner asks us. Which kind of agreement do I have? Who is it actually with?
// What does the production guarantee promise? And, for the newest signers, what do
// I do first? Each page answers its question in the first 40-60 words so it can be
// lifted as a snippet, then gives the full do-it-yourself path before any offer of
// help (docs/article-standard.md).
//
// Drafted 15 December 2026 by Chief (Claude Code sprint) as STAGED DRAFTS. Manus
// publishes in weekly batches.
//
// Every fact below is from a primary source, checked 15 December 2026:
//   - FTC Cooling-Off Rule, 16 CFR 429.0 and 429.1 (door-to-door threshold $25 at
//     the buyer's home / $130 elsewhere; midnight of the third business day;
//     business day = every day except Sunday and federal holidays; copy of the
//     contract and a Notice of Cancellation form must be given; seller acts within
//     10 business days of a valid cancellation).
//     law.cornell.edu/cfr/text/16/429.0 and /429.1
//   - TILA right of rescission, Regulation Z, 12 CFR 1026.23 (only where a security
//     interest is retained in the principal dwelling; written notice; notice is
//     given when mailed; midnight of the third business day; up to 3 years if the
//     notice or material disclosures were not delivered).
//     law.cornell.edu/cfr/text/12/1026.23
//   - TILA closed-end disclosures, 12 CFR 1026.18 (creditor identity, amount
//     financed, finance charge, APR, total of payments, payment schedule).
//     law.cornell.edu/cfr/text/12/1026.18
//   - FTC Holder Rule, 16 CFR 433.2 (required notice text).
//     law.cornell.edu/cfr/text/16/433.2
//   - CFPB, "Solar Financing" Issue Spotlight, 7 August 2024 (sale, installation
//     and financing blend into one interaction; tablet signing; overestimated
//     production; dealer fees typically 10-30% of cash price).
//     consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/
//   - FTC consumer advice, "Solar Power for Your Home" (lease: company owns, about
//     20 years; PPA: pay for power produced, usually per kWh; ask about a minimum
//     production guarantee and what happens if output falls short).
//     consumer.ftc.gov/articles/solar-power-your-home
//   - U.S. DOE, "Homeowner's Guide to Going Solar" (loans work like home
//     improvement loans; PPA = set price per kWh; lease/PPA customers do not get
//     the tax benefits because they do not own the system).
//     energy.gov/eere/solar/homeowners-guide-going-solar
//   - UCC 9-501(a)(1)(B): a fixture filing is filed in the office where a mortgage
//     on the real property would be recorded (the county land records).
//
// GOVERNANCE: no outcome claims, no "you can cancel" promises, no payment-stopping
// advice, no free-letter promise (templates and options only). No state-specific
// rule is stated for a state we have not sourced. Production guarantees are
// contract terms, not law, and are described as such.

import type { BlogPost } from './blog';

const IMG_PAPERWORK = 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-review-paperwork.webp';
const IMG_METER = 'https://breakyoursolarcontract.com/blog-images/solar-negotiators-bankruptcy-meter-inverter.webp';
const CREDENTIAL = 'Checked against FTC, CFPB and federal regulations on 15 December 2026. General information, not legal advice.';

export const batch29BlogPosts: BlogPost[] = [

  // ── 31 ────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-tell-if-you-have-a-solar-loan-lease-or-ppa',
    title: 'How do I know if I have a solar loan, a lease or a PPA?',
    metaTitle: 'How Do I Know If I Have a Solar Loan, a Lease or a PPA?',
    metaDescription: 'Look at who owns the panels and what your bill charges for. A loan has an APR box, a lease has a fixed monthly payment, a PPA bills per kWh.',
    category: 'Solar Financing',
    readTime: '7 min read',
    publishDate: 'December 15, 2026',
    excerpt: "Check two things: who owns the panels, and what your monthly bill is charging you for. If you own the system and your paperwork shows an APR and a finance charge, it is a loan. If the company owns it and you pay a set monthly amount, it is a lease. If you pay per kilowatt-hour, it is a PPA.",
    heroImage: IMG_PAPERWORK,
    heroAlt: 'A homeowner seen from behind, reviewing contract papers and a laptop at a kitchen table',
    heroCredential: CREDENTIAL,
    ctaText: 'Not Sure What You Signed? Get a Second Pair of Eyes',
    ctaSubtext: 'A free 15-minute review reads your paperwork with you and tells you plainly what kind of agreement it is and what your options look like.',
    content: [
      {
        type: 'p',
        content: "Check two things: who owns the panels, and what your bill charges for. If you own the system and your paperwork shows an APR and a finance charge, it is a loan. If the company owns it and you pay a set monthly amount, it is a lease. If you pay for each kilowatt-hour it produces, it is a PPA.",
      },
      {
        type: 'p',
        content: "If you are not sure which one you have, you are not alone, and it is not a sign you missed something obvious. The Consumer Financial Protection Bureau found in its August 2024 solar financing report that the sale, the installation and the financing often blend into a single interaction, frequently signed on a tablet in one sitting. This page shows you how to tell the three apart from the documents you already have.",
      },
      {
        type: 'stat-block',
        stats: [
          { value: 'Loan', label: 'You own the system. Your paperwork shows an APR and a finance charge.' },
          { value: 'Lease', label: 'The company owns it. You pay a set monthly amount to use it.' },
          { value: 'PPA', label: 'The company owns it. You pay for the power it makes, usually per kWh.' },
        ],
      },
      { type: 'h2', content: 'What does each type actually mean?' },
      {
        type: 'p',
        content: "The difference comes down to ownership and what you are paying for. With a loan, you bought the system and borrowed the money to pay for it; the U.S. Department of Energy describes solar loans as working the same way as home improvement loans. With a lease, the Federal Trade Commission explains that the company owns the system and you sign a long-term contract, typically around 20 years, to use it. With a power purchase agreement, the company also owns the system, and you agree to buy the power it produces at a rate the provider sets, usually per kilowatt-hour.",
      },
      {
        type: 'p',
        content: "Ownership has real consequences. The DOE notes that lease and PPA customers are not entitled to the solar tax benefits, because they do not own the system. So if you were told you would receive the federal tax credit and your agreement turns out to be a lease or a PPA, that mismatch is worth writing down.",
      },
      { type: 'h2', content: 'Which document tells me for certain?' },
      {
        type: 'p',
        content: "The signed agreement itself tells you, and the fastest clue is a box of loan disclosures. Federal Truth in Lending rules (12 CFR 1026.18) require a closed-end consumer loan to disclose the creditor's name, the amount financed, the finance charge, the annual percentage rate, the total of payments and the payment schedule. If you find that box, you have a loan. A lease or a PPA will not normally carry an APR.",
      },
      {
        type: 'list',
        items: [
          'Loan clues: a Truth in Lending disclosure box showing the annual percentage rate, the finance charge and the amount financed, a promissory note, and a lender\'s name that is different from the installer\'s.',
          'Lease clues: "lessor" and "lessee", a fixed monthly payment for a set term, often an escalator that raises the payment each year, and language saying the company keeps ownership of the equipment.',
          'PPA clues: a price per kilowatt-hour (kWh), a monthly bill that changes with how much the system produced, and "power purchase agreement" or "energy agreement" in the title.',
          'Any of the three: look for a separate document with a different company name on it. Many homeowners signed an installation contract with one company and a financing agreement with another.',
        ],
      },
      { type: 'h2', content: 'What if I cannot find my contract?' },
      {
        type: 'p',
        content: "Your monthly statement is the next best source, and the company that sends it is the company you owe. A loan statement usually shows a principal balance, an interest rate and a payoff amount. A lease statement shows the same fixed charge every month. A PPA bill shows kilowatt-hours multiplied by a rate.",
      },
      {
        type: 'p',
        content: "You can also ask in writing. Email or write to the company that bills you and request a complete copy of every document you signed, including the financing agreement and any disclosures. Keep a copy of the request with the date on it. Our [solar loan document checklist](/blog/solar-loan-document-checklist) lists every page worth collecting before you make any decision.",
      },
      {
        type: 'callout',
        content: "One more place to look: your county land records. Financed and leased systems are often recorded against the property as a UCC fixture filing, which is filed where a mortgage on the home would be recorded. The filing names the secured party, which tells you who holds the paperwork, but it does not by itself tell you whether the agreement is a loan or a lease.",
      },
      { type: 'h2', content: 'Why does the type matter for my options?' },
      {
        type: 'p',
        content: "The type decides which rules apply and who you deal with. A loan is credit, so federal lending rules apply, and the lender, not the installer, is usually the party you negotiate a payoff or a dispute with. A lease or a PPA is a long-term service contract with the company that owns the equipment, and the FTC warns that ending one early can be difficult and expensive. Selling your home works differently for each, too: a loan is usually paid off at closing, while a lease or a PPA is usually transferred to the buyer or bought out.",
      },
      {
        type: 'p',
        content: "That is why identifying the type is the first step in almost every other question. [How to get out of a solar contract](/blog/how-to-get-out-of-a-solar-contract) walks through the routes for each, and [selling a home with a PPA or leased panels](/blog/selling-home-with-solar-ppa-panels-transfer-or-cancel) covers the transfer question.",
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Find the signed agreement and every attachment. Look for the Truth in Lending box first.',
          'Pull your most recent monthly statement and note the company name, the balance or rate, and the account number.',
          'Write down which company installed the system and which company bills you. If they are different, you have two contracts.',
          'If anything is missing, request a complete copy in writing from the company that bills you, and keep a dated copy of the request.',
          'Compare what you were told at the kitchen table (ownership, tax credit, monthly cost) with what the paperwork says, and note any mismatch.',
        ],
      },
      { type: 'h2', content: 'Your next question' },
      {
        type: 'p',
        content: "Once you know the type, the next thing most people need to know is who the contract is actually with. Read [is my solar contract with the installer or with the finance company?](/blog/is-solar-contract-with-installer-or-finance-company) next. If you would like to see how cancellation requests are usually worded, our [cancellation letter templates](/free-cancellation-letter) show the options.",
      },
      {
        type: 'callout',
        content: "If you have the paperwork in front of you and still cannot tell, that is a quick conversation. A free 15-minute case review reads it with you, tells you plainly what kind of agreement you have and who holds it, and walks through what your real options are, including keeping the system. No obligation.",
      },
    ],
    relatedSlugs: [
      'how-to-get-out-of-a-solar-contract',
      'solar-loan-document-checklist',
      'selling-home-with-solar-ppa-panels-transfer-or-cancel',
      'is-solar-contract-with-installer-or-finance-company',
    ],
    faq: [
      {
        q: 'How do I know if I have a solar loan, a lease or a PPA?',
        a: 'Check who owns the panels and what you are paying for. A loan means you own the system and your paperwork shows an APR and a finance charge. A lease means the company owns it and you pay a set monthly amount. A PPA means the company owns it and you pay for the power it produces, usually per kilowatt-hour.',
      },
      {
        q: 'Where is the APR on a solar loan?',
        a: 'In the Truth in Lending disclosure box. Federal rules (12 CFR 1026.18) require a closed-end consumer loan to disclose the creditor, the amount financed, the finance charge, the annual percentage rate, the total of payments and the payment schedule. A lease or a PPA will not normally show an APR.',
      },
      {
        q: 'Do I get the solar tax credit with a lease or a PPA?',
        a: 'Not directly. The U.S. Department of Energy explains that lease and PPA customers are not entitled to the tax benefits because they do not own the system. If you were promised the credit and your agreement is a lease or a PPA, write down who told you and when.',
      },
      {
        q: 'What if my installer and my lender are different companies?',
        a: 'That is common, and it usually means you have two separate agreements: an installation contract with the installer and a financing agreement with the lender. The company that sends your monthly statement is the one you currently owe.',
      },
      {
        q: 'Can I tell from my monthly bill?',
        a: 'Usually, yes. A loan statement shows a principal balance and an interest rate. A lease bill shows the same fixed charge each month, sometimes rising once a year. A PPA bill shows the kilowatt-hours produced multiplied by a rate.',
      },
    ],
  },

  // ── 32 ────────────────────────────────────────────────────────────────────
  {
    slug: 'solar-production-guarantee-how-to-make-a-claim',
    title: 'What is a solar production guarantee, and how do I make a claim?',
    metaTitle: 'What Is a Solar Production Guarantee, and How Do I Make a Claim?',
    metaDescription: 'A production guarantee is a contract promise of minimum output. Find the clause, compare your real kWh to it, and file a written claim with dated records.',
    category: 'Solar Problems',
    readTime: '8 min read',
    publishDate: 'December 15, 2026',
    excerpt: "A solar production guarantee is a promise in your contract that the system will produce at least a set amount of electricity over a set period, with a remedy if it falls short. To claim, find the clause, compare your actual kilowatt-hours to the guaranteed figure, and send a written claim with your production records.",
    heroImage: IMG_METER,
    heroAlt: 'A home electricity meter and solar inverter mounted on a stucco wall beneath rooftop panels',
    heroCredential: CREDENTIAL,
    ctaText: 'Is Your System Producing What You Were Promised?',
    ctaSubtext: 'A free 15-minute review compares your production records with your contract and tells you plainly whether a guarantee claim is worth making.',
    content: [
      {
        type: 'p',
        content: "A solar production guarantee is a promise in your contract that the system will produce at least a set amount of electricity over a set period, with a remedy if it falls short. To make a claim, find the clause, compare your actual kilowatt-hours to the guaranteed figure for that period, and send a written claim with your production records.",
      },
      {
        type: 'p',
        content: "Not every contract has one, and the ones that do are not all the same. There is no federal law that creates a production guarantee; it exists only if your contract says so. That makes the exact wording of your own agreement the most important document on this page.",
      },
      {
        type: 'image',
        src: IMG_METER,
        alt: 'A home electricity meter and solar inverter on an exterior wall, with solar panels on the roof above',
        caption: 'Your inverter, monitoring app and utility meter each keep a record of production. Collect all three before you file a claim. Illustration created for this article.',
      },
      { type: 'h2', content: 'What does a production guarantee actually promise?' },
      {
        type: 'p',
        content: "It promises a minimum amount of output, measured in kilowatt-hours, and says what the company will do if the system produces less. The Federal Trade Commission's consumer guidance on solar tells homeowners to compare exactly this: the minimum power the provider says a system will produce, and what happens if the system does not produce that amount.",
      },
      {
        type: 'p',
        content: "The remedy is usually money, either a payment or a bill credit for the shortfall, calculated at a rate the contract sets. Some guarantees are measured every year and some only over several years. Many sit inside leases and PPAs, where the company owns the equipment, but loan-financed systems sometimes carry one from the installer as well.",
      },
      { type: 'h2', content: 'How do I find out if my contract has one?' },
      {
        type: 'p',
        content: "Search the signed agreement and its attachments for a section that promises a minimum amount of output. It may be headed as a production guarantee or a performance guarantee, and it is often in an exhibit or schedule at the back rather than in the main contract.",
      },
      {
        type: 'list',
        items: [
          'The guaranteed amount: a number of kWh, or a percentage of an estimate (for example, a percentage of the estimated annual output).',
          'The measurement period: annual, cumulative over several years, or measured only at set anniversaries.',
          'The remedy and rate: how a shortfall is paid (refund, check or bill credit) and at what price per kWh.',
          'Who gives the guarantee: the installer, the leasing company, the PPA provider or the lender. This is the company your claim goes to.',
          'Exclusions: common carve-outs include shading from new trees or buildings, grid outages, the system being switched off, monitoring that was disconnected, and damage the homeowner caused.',
          'The claim process: any notice deadline, required form, or address for claims. Miss a notice deadline and the claim can be refused on that ground alone.',
        ],
      },
      {
        type: 'warning',
        content: "A sales proposal is not a guarantee. The CFPB's August 2024 solar financing report found that some installers overestimate how much electricity panels will produce. If the only production number you have is in a sales presentation, it may not be a contractual promise, although the gap between that number and your real output is still worth documenting.",
      },
      { type: 'h2', content: 'How do I prove the system underproduced?' },
      {
        type: 'p',
        content: "You prove it with production records that cover the exact period the guarantee measures. The strongest file uses more than one source, so a single gap in the monitoring app does not sink the claim.",
      },
      {
        type: 'list',
        items: [
          'Monitoring app or portal: download or screenshot monthly and annual kWh totals. Do this now, while the account is active.',
          'Inverter display: photograph the lifetime kWh reading with the date visible. Do it again on the anniversary date the contract uses.',
          'Utility bills: they show energy sent to and taken from the grid. They do not show total production, but they back up the trend.',
          'A dated log of problems: outages, error codes, service visits, and every call or email with the company.',
        ],
      },
      {
        type: 'p',
        content: "Then do the arithmetic the contract describes. Take the guaranteed kWh for the period, subtract what the system actually produced, and multiply any shortfall by the contract's rate. Write that calculation into your claim so the company has to respond to a specific number.",
      },
      { type: 'h2', content: 'How do I make the claim, and what if it is denied?' },
      {
        type: 'p',
        content: "Send the claim in writing to the company named as the guarantor, at the address the contract gives for notices, and keep proof of when you sent it. Include your account number, the period, the guaranteed figure, your actual figure, the shortfall calculation, and copies of your records. Ask for a written response by a reasonable date.",
      },
      {
        type: 'p',
        content: "If the claim is refused, ask for the reason in writing and for the data the company relied on. A refusal that points to an exclusion should name it. If you believe the refusal is wrong, your state attorney general's consumer protection office accepts complaints, and our guide to [filing a complaint against a solar company](/blog/how-to-file-a-complaint-against-solar-company-attorney-general) shows the routes step by step. If a lender is involved, the CFPB also accepts complaints about consumer financial products.",
      },
      {
        type: 'callout',
        content: "If your system has no guarantee, or the guarantee has expired, low production can still matter, for example if the system was sized or sold on figures that did not match reality. [My solar system is underperforming: what can I do?](/blog/solar-system-underperforming) covers the technical checks to run first.",
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Search your contract and its exhibits for the guarantee clause, and note the amount, period, rate, guarantor and any claim deadline.',
          'Export or screenshot your production data from the monitoring app for every period the guarantee covers.',
          'Photograph the inverter\'s lifetime kWh reading with today\'s date visible.',
          'Do the shortfall calculation using the contract\'s own formula.',
          'Send a written claim to the guarantor\'s notice address and keep proof of sending.',
        ],
      },
      { type: 'h2', content: 'Your next question' },
      {
        type: 'p',
        content: "Who the claim goes to depends on who you actually contracted with, which is not always the company that installed the panels. Read [is my solar contract with the installer or with the finance company?](/blog/is-solar-contract-with-installer-or-finance-company) next. If low production was part of what you were sold, [misleading solar savings claims](/blog/solar-misleading-savings-claims) explains what to document.",
      },
      {
        type: 'callout',
        content: "If you would like a second opinion before you file, a free 15-minute case review looks at your guarantee clause and your production numbers together and tells you plainly whether a claim looks worth making, and what else your contract may offer. No obligation, and no pressure.",
      },
    ],
    relatedSlugs: [
      'solar-system-underperforming',
      'solar-misleading-savings-claims',
      'how-to-file-a-complaint-against-solar-company-attorney-general',
      'is-solar-contract-with-installer-or-finance-company',
    ],
    faq: [
      {
        q: 'What is a solar production guarantee?',
        a: 'A promise in your contract that the system will produce at least a set number of kilowatt-hours over a set period, with a remedy, usually a payment or bill credit, if it falls short. It exists only if your contract includes it; no federal law creates one.',
      },
      {
        q: 'How do I make a solar production guarantee claim?',
        a: 'Find the clause, collect production records for the period it measures, calculate the shortfall using the contract\'s rate, and send a written claim to the company named as guarantor at the notice address in the contract. Keep proof of when you sent it.',
      },
      {
        q: 'Is the production estimate in my sales proposal a guarantee?',
        a: 'Not necessarily. A guarantee is a contract term; an estimate in a proposal may not be. The CFPB\'s August 2024 solar financing report found that some installers overestimate production, so the gap is still worth documenting even if it is not a guarantee.',
      },
      {
        q: 'Who do I send a production guarantee claim to?',
        a: 'The company the contract names as giving the guarantee. In a lease or a PPA that is usually the company that owns the system, which may not be the company that installed it.',
      },
      {
        q: 'What records prove my system underproduced?',
        a: 'Monthly and annual totals from the monitoring app, a dated photo of the inverter\'s lifetime kWh reading, your utility bills, and a dated log of outages, error codes and contact with the company.',
      },
      {
        q: 'What can I do if my claim is denied?',
        a: 'Ask for the reason and the data behind it in writing. If you believe the denial is wrong, you can complain to your state attorney general\'s consumer protection office, and to the CFPB if a lender is involved.',
      },
    ],
  },

  // ── 33 ────────────────────────────────────────────────────────────────────
  {
    slug: 'is-solar-contract-with-installer-or-finance-company',
    title: 'Is my solar contract with the installer or with the finance company?',
    metaTitle: 'Is My Solar Contract With the Installer or With the Finance Company?',
    metaDescription: 'Often both. Many homeowners signed an installation contract with the installer and a separate loan, lease or PPA with a finance company. How to tell.',
    category: 'Solar Financing',
    readTime: '7 min read',
    publishDate: 'December 15, 2026',
    excerpt: "Often it is both. Many homeowners signed two agreements in one sitting: an installation contract with the installer and a separate loan, lease or PPA with a finance company. The company that sends your monthly bill holds the financing. The installer is responsible for the work.",
    heroImage: IMG_PAPERWORK,
    heroAlt: 'A homeowner seen from behind, reviewing two sets of contract papers and a laptop at a kitchen table',
    heroCredential: CREDENTIAL,
    ctaText: 'Find Out Who You Actually Signed With',
    ctaSubtext: 'A free 15-minute review sorts your paperwork into who did the work and who holds the money, and explains what that means for your options.',
    content: [
      {
        type: 'p',
        content: "Often it is both. Many homeowners signed two agreements in one sitting: an installation contract with the installer and a separate loan, lease or PPA with a finance company. The company that sends your monthly bill holds the financing, and the installer is responsible for the work.",
      },
      {
        type: 'p',
        content: "It is easy to miss that there were two contracts. The CFPB's August 2024 solar financing report describes salespeople and installers working with lenders so that a loan offer appears instantly alongside the installation contract on a digital tablet. One signature screen can feel like one deal when it is really two.",
      },
      {
        type: 'image',
        src: IMG_PAPERWORK,
        alt: 'Contract papers in a folder beside a laptop on a kitchen table, ready to be sorted',
        caption: 'Sort your paperwork into two piles: the installation contract and the financing agreement. The company names will tell you who is responsible for what. Illustration created for this article.',
      },
      { type: 'h2', content: 'How can I tell how many contracts I signed?' },
      {
        type: 'p',
        content: "Look at the company name at the top of each document and on each signature page. If more than one company name appears as a party, you signed more than one agreement.",
      },
      {
        type: 'list',
        items: [
          'Installation contract: names the installer, describes the equipment and the work, sets the price and the schedule, and usually includes the installer\'s workmanship warranty.',
          'Loan agreement: names a lender, includes a Truth in Lending box with an APR and finance charge, and sets your monthly payment.',
          'Lease or PPA: names the company that will own the equipment, which may or may not be the installer, and sets a monthly payment or a per-kWh rate.',
          'Your monthly statement: whoever sends it is the company you currently owe. That may have changed since you signed if the agreement was sold or transferred.',
        ],
      },
      {
        type: 'p',
        content: "Not sure which kind of financing you have? [How do I know if I have a solar loan, a lease or a PPA?](/blog/how-to-tell-if-you-have-a-solar-loan-lease-or-ppa) shows how to tell from the documents.",
      },
      { type: 'h2', content: 'Who do I contact about which problem?' },
      {
        type: 'p',
        content: "Contact the installer about the work and the finance company about the money. Problems with installation quality, roof leaks, permits, missing equipment or workmanship go to the installer. Payment amounts, balances, payoff figures, autopay and credit reporting go to the lender or the leasing or PPA company.",
      },
      {
        type: 'p',
        content: "Some problems involve both, and those are the ones where knowing the structure matters most. A system that was never switched on, or that was sold on promises the installer did not keep, is an installer problem that shows up as a finance-company bill.",
      },
      { type: 'h2', content: 'Can I raise installer problems with my lender?' },
      {
        type: 'p',
        content: "Sometimes, yes, and the clause to look for is the FTC Holder Rule notice. Under 16 CFR 433.2, when a seller arranges consumer credit for a purchase, the credit contract must contain a notice saying that any holder of the contract is subject to all claims and defenses the borrower could assert against the seller. The same rule caps recovery at the amounts the borrower has paid under the contract.",
      },
      {
        type: 'callout',
        content: 'Search your loan agreement for this wording, usually in capital letters: "ANY HOLDER OF THIS CONSUMER CREDIT CONTRACT IS SUBJECT TO ALL CLAIMS AND DEFENSES WHICH THE DEBTOR COULD ASSERT AGAINST THE SELLER..." If it is there, write it down with the page number. Whether it helps in your situation depends on the facts, but it is the first thing a reviewer will ask about.',
      },
      {
        type: 'p',
        content: "The Holder Rule applies to consumer credit, so it is most relevant to loans. Leases and PPAs are different contracts, and their terms need to be read on their own.",
      },
      { type: 'h2', content: 'What happens if the installer has gone out of business?' },
      {
        type: 'p',
        content: "The financing agreement usually continues, because it is a separate contract with a company that is usually still operating. The installer's closure can affect the workmanship warranty and who services the system, but it does not by itself end the loan, lease or PPA.",
      },
      {
        type: 'p',
        content: "That is also why the company you pay can change without your involvement. Financing agreements are regularly sold or transferred to other companies. [Solar contract assignment without consent](/blog/solar-contract-assignment-without-consent) explains what that means, and [what to do when your solar installer goes out of business](/blog/solar-installer-out-of-business) covers the warranty and service side.",
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Lay out every document you signed and write down every company name that appears as a party.',
          'Label each one: installation contract, loan, lease or PPA.',
          'Check your latest statement and confirm which company you currently pay, and whether it matches the name on the agreement.',
          'Search the loan agreement for the Holder Rule notice and note the page.',
          'Make a two-column list: problems with the work (installer) and problems with the money (finance company), so each request goes to the right place in writing.',
        ],
      },
      { type: 'h2', content: 'Your next question' },
      {
        type: 'p',
        content: "Once you know who holds each agreement, the next question is usually what your options are with each. [How to get out of a solar contract](/blog/how-to-get-out-of-a-solar-contract) walks through them. If you would like to see how written requests are typically worded, our [cancellation letter templates](/free-cancellation-letter) show the options.",
      },
      {
        type: 'callout',
        content: "If the paperwork does not make the answer obvious, that is exactly what a free 15-minute case review is for. We sort out who did the work, who holds the money, and which of the two your problem belongs to, then tell you plainly what the realistic options are, including keeping the system. No obligation.",
      },
    ],
    relatedSlugs: [
      'solar-contract-assignment-without-consent',
      'solar-installer-out-of-business',
      'how-to-get-out-of-a-solar-contract',
      'how-to-tell-if-you-have-a-solar-loan-lease-or-ppa',
    ],
    faq: [
      {
        q: 'Is my solar contract with the installer or with the finance company?',
        a: 'Often both. Many homeowners signed an installation contract with the installer and a separate loan, lease or PPA with a finance company. The company that sends your monthly bill holds the financing; the installer is responsible for the work.',
      },
      {
        q: 'Who do I call about a problem with my solar panels?',
        a: 'Problems with the work, such as leaks, permits, workmanship or missing equipment, go to the installer. Questions about payments, balances, payoff amounts and credit reporting go to the lender or the leasing or PPA company.',
      },
      {
        q: 'Can my solar lender be responsible for what the installer did?',
        a: 'Sometimes. Under the FTC Holder Rule, 16 CFR 433.2, a consumer credit contract arranged by the seller must say that any holder is subject to the claims and defenses the borrower could assert against the seller, with recovery capped at the amounts paid. Check your loan agreement for that notice.',
      },
      {
        q: 'Does my solar loan end if the installer goes out of business?',
        a: 'Not by itself. The financing agreement is a separate contract, usually with a company that is still operating, so it normally continues. The installer\'s closure mainly affects the workmanship warranty and who services the system.',
      },
      {
        q: 'Why is a different company billing me now?',
        a: 'Financing agreements are often sold or transferred after signing. Your current statement shows who you owe now. Keep the transfer notice or first statement from the new company with your records.',
      },
    ],
  },

  // ── 34 ────────────────────────────────────────────────────────────────────
  {
    slug: 'regret-signing-solar-contract-this-week-what-to-do-first',
    title: 'What should I do first if I regret signing a solar contract this week?',
    metaTitle: 'What Should I Do First If I Regret Signing a Solar Contract This Week?',
    metaDescription: 'Check the date you signed and find the cancellation notice. If a sale was at your home, the FTC rule gives 3 business days. Act in writing, today.',
    category: 'Legal Rights',
    readTime: '7 min read',
    publishDate: 'December 15, 2026',
    excerpt: "Find the date you signed and look for a Notice of Cancellation in your paperwork, today. If a salesperson sold it to you at your home, the FTC Cooling-Off Rule generally gives you until midnight of the third business day to cancel. Send your cancellation in writing, keep proof of the date, and do not wait for installation.",
    heroImage: IMG_PAPERWORK,
    heroAlt: 'A homeowner seen from behind, reading a newly signed contract at a kitchen table with a laptop and coffee',
    heroCredential: CREDENTIAL,
    ctaText: 'Signed This Week and Having Second Thoughts?',
    ctaSubtext: 'A free 15-minute review checks your dates and your paperwork with you today, so you know exactly where you stand before any window closes.',
    content: [
      {
        type: 'p',
        content: "Find the date you signed and look for a Notice of Cancellation, today. If a salesperson sold it to you at your home, the FTC Cooling-Off Rule generally gives you until midnight of the third business day to cancel. Send your cancellation in writing, keep proof of the date, and do not wait for installation day.",
      },
      {
        type: 'p',
        content: "Regret in the first few days is very common, and it is the moment you have the most room to act. The clock is short, though, so this page is in the order you should do things, starting with the deadline.",
      },
      {
        type: 'stat-block',
        stats: [
          { value: '3 business days', label: 'FTC Cooling-Off Rule window for qualifying home sales' },
          { value: 'Sundays', label: 'and federal holidays do not count. Saturdays do.' },
          { value: '10 business days', label: 'for the seller to act after a valid cancellation' },
        ],
      },
      { type: 'h2', content: 'How long do I have to cancel?' },
      {
        type: 'p',
        content: "For a sale made at your home, generally until midnight of the third business day after you signed. The FTC's Cooling-Off Rule (16 CFR 429) covers door-to-door sales of $25 or more made at the buyer's home, and $130 or more at other locations away from the seller's business. Under the rule, a business day is every day except Sunday and federal holidays, so Saturday counts.",
      },
      {
        type: 'p',
        content: "Some states give longer windows, and some contracts give more time than the law requires, so read the cancellation section of your own contract carefully. Our guide to [solar contract rescission rights](/blog/solar-contract-rescission-rights) explains how the windows differ by transaction.",
      },
      {
        type: 'warning',
        content: "Count the days now, on a calendar. If you signed on a Thursday, the third business day is Monday (Friday, Saturday, Monday, skipping Sunday). If a federal holiday falls in between, skip it too. Do not rely on a salesperson's count.",
      },
      { type: 'h2', content: 'How do I actually cancel?' },
      {
        type: 'p',
        content: "Cancel in writing, using the Notice of Cancellation form if you were given one. The Cooling-Off Rule requires the seller to give you a copy of the contract and a completed form titled \"Notice of Cancellation\" or \"Notice of Right to Cancel\". Sign and date it, keep a copy, and send it to the address on the form before the deadline.",
      },
      {
        type: 'list',
        items: [
          'Use the form in your paperwork if there is one. If not, a short signed letter stating that you are cancelling the contract, with your name, address, the contract date and the company name, does the same job.',
          'Send it in a way that proves the date: certified mail with a return receipt, plus email if the contract gives an email address for notices.',
          'Photograph the signed notice and the mailing receipt before you send it.',
          'If you signed a separate financing agreement, send a copy of your cancellation to the finance company as well.',
          'Write down every call: who you spoke with, when, and what they said. Phone calls do not replace the written notice.',
        ],
      },
      {
        type: 'p',
        content: "Once a valid cancellation is received, the rule gives the seller 10 business days to refund payments you made under the contract. If you would like to see how a written cancellation is usually worded, our [cancellation letter templates](/free-cancellation-letter) show the options.",
      },
      { type: 'h2', content: 'What if I was never given a cancellation notice?' },
      {
        type: 'p',
        content: "Write that down, because it matters. The Cooling-Off Rule requires the seller to give you the cancellation form at the time of sale. If you did not receive one, note exactly what you were given and when, and still send your written cancellation as soon as possible rather than waiting.",
      },
      {
        type: 'p',
        content: "If your financing is a loan secured by your home, a separate federal right may also apply. Under Truth in Lending rules (12 CFR 1026.23), when a lender takes a security interest in your principal dwelling, you can generally rescind until midnight of the third business day, and that right can extend up to 3 years if the required notice or disclosures were not delivered. Many solar loans are not secured by the home, so check your loan documents before relying on this.",
      },
      { type: 'h2', content: 'What if the installation is already scheduled?' },
      {
        type: 'p',
        content: "Send your written cancellation before installation day, and do not let the schedule talk you out of it. A crew arriving does not change the deadline, and it is far easier to cancel before equipment is on your roof than after.",
      },
      {
        type: 'p',
        content: "If you are past the window, you may still have options, including cancelling before installation under the contract's own terms or negotiating with the company. [How to get out of a solar contract](/blog/how-to-get-out-of-a-solar-contract) walks through the routes that remain, and [extended rescission rights](/blog/cancel-solar-contract-rescission-rights) covers situations where the clock may not have started.",
      },
      { type: 'h2', content: 'What you can do this week' },
      {
        type: 'list',
        items: [
          'Today: find the date you signed and count three business days on a calendar, skipping Sundays and federal holidays.',
          'Today: find the Notice of Cancellation form, or note in writing that you never received one.',
          'Before the deadline: sign, date and send your written cancellation by certified mail, and email if the contract allows.',
          'Send a copy to any separate finance company named in your paperwork.',
          'Keep every document, receipt and note together in one folder, and watch for the refund within 10 business days of receipt.',
        ],
      },
      { type: 'h2', content: 'Your next question' },
      {
        type: 'p',
        content: "If you are unsure what kind of agreement you signed, that changes who you send notices to. Read [how do I know if I have a solar loan, a lease or a PPA?](/blog/how-to-tell-if-you-have-a-solar-loan-lease-or-ppa) next.",
      },
      {
        type: 'callout',
        content: "If you signed in the last few days and the clock is running, a free 15-minute case review can go through your dates and your paperwork with you today, so you know exactly where you stand and what to send. No obligation, and no pressure to do anything other than what is right for you.",
      },
    ],
    relatedSlugs: [
      'solar-contract-rescission-rights',
      'how-to-get-out-of-a-solar-contract',
      'cancel-solar-contract-rescission-rights',
      'how-to-tell-if-you-have-a-solar-loan-lease-or-ppa',
    ],
    faq: [
      {
        q: 'What should I do first if I regret signing a solar contract?',
        a: 'Find the date you signed and the Notice of Cancellation in your paperwork, today. If the sale was made at your home, the FTC Cooling-Off Rule generally gives you until midnight of the third business day to cancel in writing.',
      },
      {
        q: 'Does Saturday count toward the 3-day cancellation window?',
        a: 'Under the FTC Cooling-Off Rule, yes. A business day is any day except Sunday and federal holidays, so Saturdays count.',
      },
      {
        q: 'How do I send a solar contract cancellation?',
        a: 'In writing, using the Notice of Cancellation form if you received one, or a short signed letter if not. Send it in a way that proves the date, such as certified mail with a return receipt, and keep copies.',
      },
      {
        q: 'How long does the company have to refund me after I cancel?',
        a: 'Under the FTC Cooling-Off Rule, the seller must act within 10 business days of receiving a valid cancellation notice, including refunding payments made under the contract.',
      },
      {
        q: 'What if I was never given a cancellation form?',
        a: 'Note exactly what you were given and when, because the Cooling-Off Rule requires the seller to provide the form at the time of sale. Still send a written cancellation as soon as possible rather than waiting.',
      },
      {
        q: 'Should I also contact the finance company?',
        a: 'Yes, if you signed a separate loan, lease or PPA. Send the finance company a copy of your written cancellation so both companies have it on record.',
      },
    ],
  },
];
