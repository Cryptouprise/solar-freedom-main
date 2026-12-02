# Six indexable city pages with no FAQ — audit and drafting notes

**Date:** 26 Nov 2026
**Scope:** austin-tx, murfreesboro-tn, san-francisco-ca, san-jose-ca, santa-ana-ca, youngstown-oh

## Why these six are different

They are the only indexable city pages that are **not** among the 21 priority
guides. The prerender shell builds city FAQ content from
`shared/priority-city-content.json` alone, so the 21 priority cities ship FAQ
markup and these six ship none.

## The architecture problem, confirmed by measurement

`scripts/prerender.assembled.mjs` **never reads the `city-content-depth-*.ts`
files at all**. Verified: `grep -n "city-content-depth" scripts/prerender.assembled.mjs`
returns nothing. The shell takes city FAQs from the priority guide record:

```js
faq: guide?.faq,   // prerender.assembled.mjs line 671
```

The client (`client/src/pages/CityPage.tsx`) renders FAQ from a completely
different source — the city's `localFaq` array in its depth file. So for these
six cities the two paths disagree by construction:

| path | source | ships FAQ today |
|---|---|---|
| pre-rendered shell | priority guide record | no |
| runtime React | depth `localFaq` | yes |

Measured in `dist/public` on 26 Nov 2026: all six report
`shell-faq-section=0  h3=0  FAQPage=0`. A crawler that does not run JavaScript
sees no FAQ on any of them, and no FAQPage JSON-LD is emitted at all.

## Existing FAQ content: what is already there

All six already have a `localFaq` array in their depth file. Item counts:
austin-tx 4, murfreesboro-tn 3, san-francisco-ca 3, san-jose-ca 3,
santa-ana-ca 3, youngstown-oh 3.

**Two first-party outcome claims in this content were already rewritten on
26 Nov 2026** as part of the trust-governance work (san-francisco-ca item 1,
san-jose-ca item 2). They now read as statements about the law rather than
about this site's results.

## Legal and accuracy items flagged for human review

These are the claims that should not ship without a lawyer reading them. Each is
recorded with the reason rather than silently rewritten, because the fix is a
judgement call about risk appetite, not a factual correction.

### san-francisco-ca, item 2 — unsourced court-recognition claim

> "This is a strong cancellation argument. ... **California courts have
> recognized failure of consideration as grounds to void a financing agreement
> when the underlying product is no longer functional.**"

Flags: (a) asserts what courts have done with no citation, (b) calls the
argument "strong", which is a merits prediction, (c) failure of consideration is
a contract defence with specific elements that this sentence does not address.
The underlying situation is real — a system with no warranty support and no
monitoring — but the legal conclusion is not something this site can state.

### youngstown-oh, item 3 — unsourced judicial-outcome claim

> "**Ohio courts have awarded rescission in cases where production shortfalls
> were caused by inflated projections.**"

Flags: (a) asserts a pattern of judicial outcomes with no citation, (b) the CSPA
is a consumer-protection statute aimed at deceptive acts; it is not a general
production-guarantee remedy, so "cancellation under Ohio's CSPA" conflates two
different things, (c) breach of contract and a CSPA claim have different
elements and different remedies.

### santa-ana-ca, item 2 — outcome promise plus unverified statutory effect

> "**you may be entitled to full rescission and return of all payments**" and
> "an unlicensed contractor **cannot enforce the contract**"

Flags: (a) "full rescission and return of all payments" is an outcome promise,
(b) the unlicensed-contractor rule is real in California but its scope, its
exceptions and its interaction with a financing agreement are fact-specific and
were not verified against the statute this session.

### san-jose-ca, item 3 — asserts a ranked complaint league table from named sources

> "Based on **CPUC, BBB, and Santa Clara County DA complaint data**, the top
> companies are GoodLeap (lender), Mosaic (lender, now bankrupt), SunPower
> (installer, now bankrupt), Freedom Forever, and Sunrun."

Flags: (a) names three authorities as the basis for a ranking, which asserts
that those bodies publish a comparative ranking they do not publish, (b) the
ordering is not reproducible from any published source, (c) "Mosaic (lender,
now bankrupt)" is stale — see the corporate-status note below.

### austin-tx, item 1 — TILA applied without distinguishing loan from lease

> "legal cancellation based on misrepresentation **or TILA violations**"

Flags: TILA governs credit transactions. Most Austin homeowners on a lease or a
PPA are not in a TILA-covered transaction, so naming TILA as a general
cancellation route for "their contract type" is imprecise.

## Corporate-status corrections needed

**Mosaic.** The existing content says "Mosaic Solar Loans just filed bankruptcy"
and "Mosaic Solar Loans bankruptcy (June 2025)". Verified 26 Nov 2026: Mosaic
Sustainable Finance Corporation filed Chapter 11 and its Fourth Amended Joint
Chapter 11 Plan **took effect 22 September 2025**, with **Forbright Bank** owning
the reorganized company. So the filing is not recent, the word "just" is stale,
and "now bankrupt" is wrong — the company has emerged under new ownership. This
matters because a reader checking the docket will find an emerged debtor and
conclude the page is out of date.

## Page content each FAQ must match

Drafted answers must reflect what the page actually says rather than importing
new claims. What each page already covers:

- **austin-tx** — Austin Energy net metering capacity limits and the Value of
  Solar structure; tree canopy and shading in site assessment; municipal utility
  (no retail choice); documents to gather.
- **murfreesboro-tn** — MTEMC versus TVA-served areas; MTEMC export credits
  well below retail; low Tennessee utility rates making payback 10-15 years;
  UCC-1 lien disclosure.
- **san-francisco-ca** — SunPower dealer-network collapse and dead monitoring;
  fog and building shading in savings projections; HOA approval; GoodLeap
  disbursement timing; Sunrun escalator; Civil Code 1689.6/1689.7 notice.
- **san-jose-ca** — Mosaic financing volume and servicer change; GoodLeap
  disbursement before operational; installer defunct with lender still
  collecting; required cancellation notice and disclosure documents.
- **santa-ana-ca** — SCE NEM 3.0 transition and export credit reduction;
  unlicensed contractor and CSLB; Civil Code 1632 Spanish-language requirement;
  dense urban shading; HOA.
- **youngstown-oh** — low local irradiance against national-average projections;
  fixed-income and high-pressure sales; tax-credit assumptions on loan balance;
  company exit and successor servicing; roof damage.

## Verified external facts recorded this session

- **MTEMC / TVA:** surplus generation is credited at the **TVA avoided-cost
  rate of roughly 2 cents per kWh**, not 1:1 net metering; systems need an MTE
  interconnection agreement. (mte.com solar FAQ; TVA renewable programs)
- **Tennessee has no statewide net metering.** (Tennessee Solar Authority;
  corroborated by two independent sources)
- **Austin Energy:** the Solar Standard Offer Program is **funded to 30 MW-ac,
  first-come first-served, and incentives are not guaranteed until after
  approval**; Austin Energy also operates a **Value of Solar** rate rather than
  simple net metering. (austinenergy.com)
- **Austin Energy is a municipal utility** that never opted into Texas retail
  competition, so an Austin homeowner cannot choose an electricity supplier.
- **Mosaic:** Chapter 11 plan effective **22 September 2025**; **Forbright Bank**
  owns the reorganized company. (Kroll restructuring docket; plan analysis)
- **Ohio:** Attorney General Yost **sued G3 Solar in January 2026** alleging
  violations of the **Ohio Consumer Sales Practices Act and the Home
  Solicitation Sales Act** over high-pressure sales and misleading savings
  claims. This is a live enforcement action and a citable fact for the
  Youngstown page.
