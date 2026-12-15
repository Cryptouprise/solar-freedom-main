# Sister-site inventory, audit and interlink plan

Prepared by Chief (Claude Code sprint), 15 Dec 2026. Every finding below was measured on 15 Dec 2026, using raw HTTP (curl) and a headless Chrome render (Playwright) of the same URL.

Chase owns all four sites. The sister sites are linked as editorial, followed links (`rel="noopener noreferrer"`, which is how `renderInlineContent` in `client/src/pages/BlogPost.tsx` and the prerender in `scripts/prerender.p2.txt` render any external Markdown link). Every link is called a "sister site", so readers can see the shared ownership.

---

## 1. Inventory and status

| Site | Platform | Sitemap URLs | Robots | Indexable today? | Biggest defect |
|---|---|---|---|---|---|
| **breakyoursolarcontract.com** (BYSC) | Manus, React + prerender | — | per `shared/index-eligibility.json` | Yes (68 eligible blog slugs, 27 cities, 3 states) | — (not audited here) |
| **elitesolarrecovery.com** (ESR) | GHL AI Studio React | 15 | `Allow: /`; AI crawlers allowed; `Sitemap:` correct | **Yes.** Self-canonical, `index, follow` | 2 of 15 sitemap pages ship an empty HTML shell (no prerender); unknown URLs return 200 |
| **solarcomplaints.co** (SC) | Manus | 436 (432 unique) | Allows major bots; `Sitemap:` correct | **Effectively no, apart from the homepage.** Every URL canonicalises to `https://solarcomplaints.co/` | Sitewide canonical-to-homepage, identical `<title>` in raw HTML, 48 sitemap URLs render "Not Found" |
| **sunrun-relief.vibepreview.app** (SR) | GHL AI Studio app | 26 | Sitemap line points to a dead host; GPTBot, ClaudeBot and anthropic-ai are `Disallow: /` | **No.** Canonical, og:url and sitemap all name `https://sunrun.breakyoursolarcontract.com`, which has no DNS record | Dead canonical host, plus **two** canonical tags on every page |

### 1a. elitesolarrecovery.com: findings

- **Good:** each page has a unique title and H1, a self-referencing canonical and `index, follow`. Schema covers Organization, Article, BreadcrumbList and FAQPage (homepage), and pages cite primary sources (FTC 16 CFR 433, CFPB, U.S. Courts).
- **Defect 1, not prerendered:** `/resources/solar-contract-document-checklist/` and `/resources/solar-complaint-letter-template/` return a 4 KB SPA shell with no `<title>`, canonical, H1 or body text. They render correctly only after JavaScript runs. Every other ESR page is prerendered, so these two were missed in the prerender route list. (`last-modified: 03 Nov 2026` on the shell.)
- **Defect 2, soft 404:** `https://elitesolarrecovery.com/nope-xyz-123` returns HTTP 200.
- **Defect 3, no topical internal links:** after rendering, pages only link to the nav (`/#about`, `/#services`, `/wall-of-shame`, `/contact`, `/book`). Examples: the GoodLeap installer-bankruptcy page does not link to the general installer-bankruptcy resource, and the Sunrun hub's child pages do not link to each other.
- **Defect 4, thin pages:** company and lender pages run about 380–660 words.
- **No links to BYSC:** 0 links to breakyoursolarcontract.com on any of the 15 pages.
- **Claims that BYSC's trust guards would block** (Chase to confirm or remove):
  - Homepage meta description and the complaint-letter page: "99% resolution rate". No source is shown.
  - The sitewide CTA reads "RISK-FREE · MONEY BACK GUARANTEE" / "100% Guaranteed Confidential · Money-Back Guarantee". This is fine **only if** it is a real written offer.
  - `/solar-companies/freedom-forever/bankruptcy/`: "**Do not make full payments for dead equipment**". This is payment-withholding advice and breaks the house rule. That is why BYSC does **not** link to this page yet.
  - `/resources/solar-loan-after-installer-bankruptcy/`: "Over 100 solar installation companies went bankrupt in 2024 alone" has no source.
  - `/resources/solar-loan-vs-lease-vs-ppa/`: "$150/month balloons to over $300/month" at 2.9% over 25 years is wrong. The year-25 figure is **$297.89**. The "15% to 35% dealer fees" claim has no source.
  - `/wall-of-shame`: "Titan … Over 150,000 installations across 16 states" conflicts with BYSC's sourced figure (Titan's closure notice said **more than 100,000** homeowners). Its sources are listed as plain text, not links.

### 1b. solarcomplaints.co: findings

- **Critical, canonical to homepage on every URL:** raw HTML for every path, including `/companies/sunnova`, `/blog/...`, `/cities/houston-tx` and nonexistent paths, is the same SPA shell. Its `<title>` is "Solar Complaints — Report Solar Panel Scams & Company Fraud | Consumer Watchdog", it has no H1, and it carries `<link rel="canonical" href="https://solarcomplaints.co/">`. After JavaScript the title and H1 update, **but the canonical stays the homepage.** Google is being told that all 436 URLs are duplicates of the homepage.
- **Critical, 48 sitemap URLs render "Article Not Found" or "404" while returning HTTP 200.** That is 47 blog URLs plus `/file-complaint`, which is linked in the main nav and CTAs. Full list in Appendix A.
- **Soft 404:** any unknown path returns 200.
- **Sitemap duplicates:** `/blog/cancel-sunrun-contract`, `/blog/how-to-cancel-solar-contract`, `/blog/solar-loan-problems` and `/blog/solar-panels-affect-home-sale` are each listed twice.
- **`www.solarcomplaints.co` returns 404.** It should 301 to the apex.
- **Links to BYSC:** homepage only (`https://breakyoursolarcontract.com/`, in footer and CTAs).
- **Claims that conflict with BYSC rules.** This is why BYSC links to **no** SC page this sprint:
  - The CTA block says "Contract fully canceled — no more payments", "Contract reduced 30–60%", "$150,000 loan knocked down to around $75,000", and "You get 40% of your fee back … That is our guarantee". These are outcome promises.
  - "Results in 24–48 Hours" and "Our partner attorneys have helped hundreds of homeowners" have no source.
  - Company pages show precise counts with no citation, e.g. Pink Energy "2,134 BBB complaints, 156 CFPB filings" and "FTC action regarding deceptive business practices".
  - Slugs such as `/blog/stop-paying-solar-loan-consequences-2026` and `/blog/14-legal-loopholes-kill-solar-contract-2026` sit outside BYSC's tone rules.
  - The Texas AG article calls the April 2026 CIDs "the biggest solar fraud investigation in U.S. history" without a source.

### 1c. sunrun-relief.vibepreview.app: findings

- **Critical, dead canonical host:** `canonical`, `og:url`, the JSON-LD `@id`/`url`, every sitemap `<loc>` and the robots `Sitemap:` line all use `https://sunrun.breakyoursolarcontract.com`. A Google DNS-over-HTTPS lookup returns **NOERROR with no A or CNAME record** (SOA only, `ns1.globaldomaingroup.com`). The site cannot be indexed under either host as it stands.
- **Critical, two canonical tags on every page:** `<link rel="canonical" href="https://sunrun.breakyoursolarcontract.com"/>` (always the homepage) **and** the page's own canonical. Google ignores conflicting canonicals or picks the wrong one. The first tag must be removed sitewide.
- **AI crawlers blocked:** robots.txt sends `Disallow: /` to GPTBot, ClaudeBot and anthropic-ai ("per owner preference"). This works against the AEO/GEO goal. It is a **Chase decision** and is not changed in the prompt below.
- **Good:** real 404s for unknown paths, a unique title and H1 per page, `index,follow`, rich schema, and 22–25 internal links per page. The complaint letter, UCC/title notices and payment-increase pages are careful and clearly labelled (for example "hypothetical examples", "not affiliated with Sunrun"). The escalator arithmetic is correct ($150 → $297.88 in year 25).
- **Thin pages:** `/resources/find-sunrun-contract` (~120 words of body copy) and `/resources/sunrun-buyout-vs-prepayment` (~130).
- **Entity naming:** the About page and Organization `legalName` say "Consumer Solar Contract Advisory LLC". Chase should confirm this is the correct legal entity.
- **Lawsuit tracker** (`/sunrun-lawsuits-investigations`): it lists an Arizona AG consent agreement (22 May 2025), Texas CIDs (3 Apr 2026) and a Connecticut AG suit (19 Jul 2024). These could not be matched to a primary source in this repo today, and the SC article dates the Texas CIDs to **6 April** 2026, not 3 April. BYSC does not link to the tracker until each entry links its primary source.
- **Links to BYSC:** homepage only (footer "Visit Parent Advisory Site ↗") plus a `mailto:help@breakyoursolarcontract.com`.

---

## 2. Interlink map: BYSC → sister sites (added in this commit)

Six links, all in-body, one per article, all in indexable, non-frozen articles. None are on the GoodLeap, Blue Raven, ADT or Tesla pages or on `sunrun-solar-contract-cancellation-2026`. No indexability, slug or redirect changes.

| # | BYSC source (indexable) | Placed after | Exact anchor | Target |
|---|---|---|---|---|
| 1 | `/blog/sunrun-complaints-california` (`client/src/data/blog-articles-batch6.ts`) | the CSLB "correct California body" paragraph | Sunrun complaint letter template and evidence checklist | https://sunrun-relief.vibepreview.app/resources/sunrun-complaint-letter |
| 2 | `/blog/cancel-sunrun-solar-contract-before-installation` (`batch9`) | the "Practical step: locate the signed agreement" callout | how to find your Sunrun agreement and confirm whether it is a lease, PPA or purchase | https://sunrun-relief.vibepreview.app/resources/find-sunrun-contract |
| 3 | `/blog/selling-home-with-solar-ppa-panels-transfer-or-cancel` (`batch9`) | the Texas Property Code disclosure callout | questions to ask your title officer about Sunrun UCC filings and title notices | https://sunrun-relief.vibepreview.app/resources/sunrun-ucc-title-notices |
| 4 | `/blog/solar-installer-out-of-business` (`batch8`) | the "documentation mode" paragraph | solar contract document checklist | https://elitesolarrecovery.com/resources/solar-contract-document-checklist/ |
| 5 | `/blog/titan-solar-power-complaints` (`batch8`) | the Chapter 7 / creditors paragraph | how a solar loan is handled after the installer files Chapter 7 | https://elitesolarrecovery.com/resources/solar-loan-after-installer-bankruptcy/ |
| 6 | `/blog/pink-energy-bankruptcy-what-customers-can-do` (`batch11`) | the Holder Rule limits paragraph | what happens to a solar loan when the installer goes bankrupt | https://elitesolarrecovery.com/resources/solar-loan-after-installer-bankruptcy/ |

**Why these targets and not others:** each target was read in full after rendering. Only pages with no outcome promise, no payment-withholding advice and no figure that contradicts BYSC were chosen.

**Deliberately not linked yet** (add once the fix in section 3 ships):
- ESR `/solar-companies/freedom-forever/bankruptcy/`: "do not make full payments" wording.
- ESR `/resources/solar-loan-vs-lease-vs-ppa/`: wrong escalator figure.
- ESR `/wall-of-shame`: Titan figure conflicts with BYSC.
- ESR `/resources/solar-complaint-letter-template/`: "99% resolution rate".
- All of solarcomplaints.co: canonical defect and outcome promises.
- SR `/sunrun-lawsuits-investigations`: needs primary-source links.

**Host note:** the three Sunrun Relief links use the interim host `sunrun-relief.vibepreview.app`. If Chase later chooses the CNAME route (section 3c), change those three URLs to `https://sunrun.breakyoursolarcontract.com/...` in the same deploy.

---

## 3. Reciprocal links and builder prompts

Rule for all reciprocal links: link **only** to BYSC URLs in `shared/index-eligibility.json` that return 200 with `index, follow`. All targets below were checked live on 15 Dec 2026.

Do **not** add new inbound links to the GoodLeap page (frozen to 24 Dec) or to the Blue Raven, ADT and Tesla pages (measured to 26 Dec). A new inbound link would contaminate those reads. The same applies to `sunrun-solar-contract-cancellation-2026` while the Sunrun duplicate decision is open.

### 3a. elitesolarrecovery.com → BYSC

| ESR source page | Sentence to add (anchor in brackets) | BYSC target |
|---|---|---|
| https://elitesolarrecovery.com/solar-companies/sunrun/contract-cancellation/ | If installation has not started yet, our sister site Break Your Solar Contract walks through [cancelling a Sunrun contract before installation](…), including which notice and deadline rules to check first. | https://breakyoursolarcontract.com/blog/cancel-sunrun-solar-contract-before-installation |
| https://elitesolarrecovery.com/solar-companies/freedom-forever/bankruptcy/ | For a dated summary of the court record and the steps homeowners can take now, see our sister site's guide to [Freedom Forever's bankruptcy and what homeowners can do](…). | https://breakyoursolarcontract.com/blog/freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026 |
| https://elitesolarrecovery.com/resources/solar-loan-after-installer-bankruptcy/ | If the company has simply stopped answering, our sister site Break Your Solar Contract has a step-by-step guide for [when your solar installer goes out of business](…). | https://breakyoursolarcontract.com/blog/solar-installer-out-of-business |
| https://elitesolarrecovery.com/solar-lenders/goodleap/ | If your paperwork still says Loanpal, our sister site explains [what the Loanpal-to-GoodLeap rebrand changes for a complaint](…). | https://breakyoursolarcontract.com/blog/loanpal-solar-loan-complaints |
| https://elitesolarrecovery.com/resources/solar-complaint-letter-template/ | Once your letter is ready, our sister site lists [where to file a solar complaint with your state Attorney General](…). | https://breakyoursolarcontract.com/blog/how-to-file-a-complaint-against-solar-company-attorney-general |
| https://elitesolarrecovery.com/resources/solar-contract-document-checklist/ | If the agreement was financed, our sister site has a lender-side [solar loan document checklist](…) covering the loan papers to request. | https://breakyoursolarcontract.com/blog/solar-loan-document-checklist |

**Ready-to-paste prompt: GHL AI Studio builder for elitesolarrecovery.com**

```
From Chief (Claude Code SEO sprint, on behalf of Chase Fowler), 15 Dec 2026.

Please make these changes to elitesolarrecovery.com. Do not change any URL, slug, redirect or robots rule, and do not set any page to noindex.

1) PRERENDER TWO MISSED PAGES. These URLs currently return an empty HTML shell (no <title>, canonical, H1 or text) until JavaScript runs:
   - /resources/solar-contract-document-checklist/
   - /resources/solar-complaint-letter-template/
   Add them to the same prerender/static-HTML route list the other 13 sitemap pages use, so the raw HTML contains the title, meta description, canonical, H1, body copy and JSON-LD. Verify with: curl -s <url> | grep -i "<title>"

2) RETURN A REAL 404 for unknown paths (e.g. /nope-xyz-123 currently returns HTTP 200). Serve the not-found page with HTTP status 404.

3) ADD THESE IN-BODY LINKS (normal links, descriptive anchor exactly as written, placed in the most relevant paragraph, not in the footer or a link block):
   a) On /solar-companies/sunrun/contract-cancellation/ add:
      "If installation has not started yet, our sister site Break Your Solar Contract walks through cancelling a Sunrun contract before installation, including which notice and deadline rules to check first."
      Link the words "cancelling a Sunrun contract before installation" to https://breakyoursolarcontract.com/blog/cancel-sunrun-solar-contract-before-installation
   b) On /solar-companies/freedom-forever/bankruptcy/ add:
      "For a dated summary of the court record and the steps homeowners can take now, see our sister site's guide to Freedom Forever's bankruptcy and what homeowners can do."
      Link "Freedom Forever's bankruptcy and what homeowners can do" to https://breakyoursolarcontract.com/blog/freedom-forever-solar-bankruptcy-what-homeowners-can-do-2026
   c) On /resources/solar-loan-after-installer-bankruptcy/ add:
      "If the company has simply stopped answering, our sister site Break Your Solar Contract has a step-by-step guide for when your solar installer goes out of business."
      Link "when your solar installer goes out of business" to https://breakyoursolarcontract.com/blog/solar-installer-out-of-business
   d) On /solar-lenders/goodleap/ add:
      "If your paperwork still says Loanpal, our sister site explains what the Loanpal-to-GoodLeap rebrand changes for a complaint."
      Link "what the Loanpal-to-GoodLeap rebrand changes for a complaint" to https://breakyoursolarcontract.com/blog/loanpal-solar-loan-complaints
   e) On /resources/solar-complaint-letter-template/ add:
      "Once your letter is ready, our sister site lists where to file a solar complaint with your state Attorney General."
      Link "where to file a solar complaint with your state Attorney General" to https://breakyoursolarcontract.com/blog/how-to-file-a-complaint-against-solar-company-attorney-general
   f) On /resources/solar-contract-document-checklist/ add:
      "If the agreement was financed, our sister site has a lender-side solar loan document checklist covering the loan papers to request."
      Link "solar loan document checklist" to https://breakyoursolarcontract.com/blog/solar-loan-document-checklist

4) LINK YOUR OWN TOPICAL PAGES TO EACH OTHER (today pages only link to the nav). Add one in-body link per pair, both directions:
   - /solar-lenders/goodleap/installer-bankruptcy/ <-> /resources/solar-loan-after-installer-bankruptcy/
   - /solar-companies/sunrun/ -> /solar-companies/sunrun/contract-cancellation/ and /solar-companies/sunrun/complaints-lawsuits/ (and each child back to the hub)
   - /solar-companies/freedom-forever/ <-> /solar-companies/freedom-forever/bankruptcy/
   - /resources/solar-contract-document-checklist/ <-> /resources/solar-complaint-letter-template/
   - /resources/solar-loan-vs-lease-vs-ppa/ -> /resources/solar-contract-document-checklist/

5) FIX THESE CLAIMS (only facts with a cited primary source; no outcome guarantees; never advise stopping or withholding payments):
   - /solar-companies/freedom-forever/bankruptcy/: replace "Do not make full payments for dead equipment" with "Keep paying while you document the problem and dispute it in writing; missing payments can damage your credit and does not resolve the debt."
   - /resources/solar-loan-vs-lease-vs-ppa/: "$150/month balloons to over $300/month" is wrong. At 2.9% a year, $150 becomes about $298/month in year 25. Change to "nearly doubles to about $298/month by year 25". Also add a source for "15% to 35% dealer origination fees" or remove the range.
   - /resources/solar-loan-after-installer-bankruptcy/: add a source for "Over 100 solar installation companies went bankrupt in 2024 alone" or remove it.
   - /wall-of-shame: Titan Solar Power, "Over 150,000 installations across 16 states" — replace with a figure from a linked source (Titan's own closure notice said it served more than 100,000 homeowners). Turn every entry in the sources list into a clickable link to the filing or release.
   - Homepage meta description and /resources/solar-complaint-letter-template/: remove "99% resolution rate" unless Chase confirms a documented source for it.
   - "Money-Back Guarantee" CTA text: keep only if Chase confirms it is a real written offer; otherwise remove.

When done, reply with the list of URLs changed and paste the curl output for step 1.
```

### 3b. solarcomplaints.co → BYSC

SC currently links only to the BYSC homepage. Replace that with in-body links where the topic matches:

| SC source page | Sentence to add (anchor in brackets) | BYSC target |
|---|---|---|
| https://solarcomplaints.co/companies/pink-energy | For what former customers can do about the loan, warranty and service now, see [what Pink Energy customers can do after the bankruptcy](…) on our sister site Break Your Solar Contract. | https://breakyoursolarcontract.com/blog/pink-energy-bankruptcy-what-customers-can-do |
| https://solarcomplaints.co/companies/titan-solar | The court record, licence actions and next steps are summarised in [Titan Solar Power complaints and options after the Chapter 7](…). | https://breakyoursolarcontract.com/blog/titan-solar-power-complaints |
| https://solarcomplaints.co/companies/sunnova | If you hold a Sunnova agreement, see [how to review a Sunnova contract for cancellation options](…). | https://breakyoursolarcontract.com/blog/how-to-cancel-sunnova-solar-contract-2026 |
| https://solarcomplaints.co/companies/momentum-solar | Our sister site keeps a sourced page on [Momentum Solar complaints](…). | https://breakyoursolarcontract.com/blog/momentum-solar-complaints |
| https://solarcomplaints.co/companies/loanpal | Loanpal is now GoodLeap; see [what the rebrand changes for a Loanpal complaint](…). | https://breakyoursolarcontract.com/blog/loanpal-solar-loan-complaints |
| https://solarcomplaints.co/companies/lumio | For homeowners with a Lumio system, see [Lumio's Chapter 11 and homeowner options](…). | https://breakyoursolarcontract.com/blog/lumio-chapter-11-homeowner-options |

**Ready-to-paste prompt: Manus task for solarcomplaints.co**

```
From Chief (Claude Code SEO sprint, on behalf of Chase Fowler), 15 Dec 2026.

solarcomplaints.co has a sitewide indexing defect. Fix these in order. Do not change any URL slug, do not add redirects other than the www one in step 5, and do not noindex anything without Chase's approval.

1) CANONICAL (critical). Every URL, including /companies/*, /blog/*, /states/* and /cities/*, emits <link rel="canonical" href="https://solarcomplaints.co/"> in raw HTML, and the canonical is STILL the homepage after JavaScript runs. This tells Google that all 436 sitemap URLs are duplicates of the homepage. Make each page's canonical its own absolute URL (https://solarcomplaints.co/<path>, no trailing slash, matching the sitemap), in the server HTML.

2) SERVER-RENDER THE HEAD. Raw HTML for every path has the same <title> ("Solar Complaints — Report Solar Panel Scams & Company Fraud | Consumer Watchdog"), no H1 and no body text. Prerender or SSR each sitemap route so the raw HTML has its own <title>, meta description, canonical, og:url, H1 and main copy. Verify with: curl -s https://solarcomplaints.co/companies/sunnova | grep -i -E "<title>|canonical|<h1"

3) REAL 404s. Unknown paths and missing articles return HTTP 200 with an "Article Not Found"/"404" page. Return HTTP 404 for them. These 48 sitemap URLs currently render not-found: either restore the article or remove the URL from sitemap.xml (removing a dead URL from the sitemap is allowed; do not delete live pages). The list is in Appendix A of docs/seo-sprint-1215/sister-sites.md in the solar-freedom-main repo. It includes /file-complaint, which is in the main nav and CTAs, so restore that page first.

4) SITEMAP DUPLICATES. Remove the second copy of: /blog/cancel-sunrun-contract, /blog/how-to-cancel-solar-contract, /blog/solar-loan-problems, /blog/solar-panels-affect-home-sale.

5) WWW. https://www.solarcomplaints.co/ returns 404. Add a 301 to https://solarcomplaints.co/ (path-preserving).

6) CLAIMS (consumer-watchdog trust). Remove or source:
   - Outcome promises in the CTA block: "Contract fully canceled — no more payments", "Contract reduced 30–60%", the "$150,000 loan knocked down to around $75,000"-style examples, "You get 40% of your fee back … our guarantee", "Results in 24–48 Hours", "Our partner attorneys have helped hundreds of homeowners". Replace them with a neutral "Request a free case review — we'll tell you what options your documents support."
   - Company-page counts (for example Pink Energy "2,134 BBB complaints", "156 CFPB filings", "FTC action regarding deceptive business practices"): link each figure to its source (BBB profile URL, CFPB database query) with an as-of date, or remove it.
   - Superlatives without a source, e.g. "the biggest solar fraud investigation in U.S. history".
   - Never advise stopping or withholding payments. Review /blog/stop-paying-solar-loan-consequences-2026 against this rule.

7) REPLACE HOMEPAGE-ONLY LINKS TO breakyoursolarcontract.com with these in-body links (descriptive anchor exactly as written, one per page, inside the relevant paragraph):
   - /companies/pink-energy: "For what former customers can do about the loan, warranty and service now, see what Pink Energy customers can do after the bankruptcy on our sister site Break Your Solar Contract." Link "what Pink Energy customers can do after the bankruptcy" -> https://breakyoursolarcontract.com/blog/pink-energy-bankruptcy-what-customers-can-do
   - /companies/titan-solar: "The court record, licence actions and next steps are summarised in Titan Solar Power complaints and options after the Chapter 7." Link "Titan Solar Power complaints and options after the Chapter 7" -> https://breakyoursolarcontract.com/blog/titan-solar-power-complaints
   - /companies/sunnova: "If you hold a Sunnova agreement, see how to review a Sunnova contract for cancellation options." Link "how to review a Sunnova contract for cancellation options" -> https://breakyoursolarcontract.com/blog/how-to-cancel-sunnova-solar-contract-2026
   - /companies/momentum-solar: "Our sister site keeps a sourced page on Momentum Solar complaints." Link "Momentum Solar complaints" -> https://breakyoursolarcontract.com/blog/momentum-solar-complaints
   - /companies/loanpal: "Loanpal is now GoodLeap; see what the rebrand changes for a Loanpal complaint." Link "what the rebrand changes for a Loanpal complaint" -> https://breakyoursolarcontract.com/blog/loanpal-solar-loan-complaints
   - /companies/lumio: "For homeowners with a Lumio system, see Lumio's Chapter 11 and homeowner options." Link "Lumio's Chapter 11 and homeowner options" -> https://breakyoursolarcontract.com/blog/lumio-chapter-11-homeowner-options
   Do NOT add new links to these BYSC pages until after 26 Dec 2026: goodleap-solar-loan-cancellation-hidden-fees-2026, blue-raven-solar-complaints, adt-solar-complaints, tesla-solar-solarcity-complaints-cancel-2026.

Report back with: the curl output from step 2 for 3 URLs, the new sitemap URL count, and the HTTP status of 3 of the formerly not-found URLs.
```

### 3c. sunrun-relief.vibepreview.app → BYSC

| SR source page | Sentence to add (anchor in brackets) | BYSC target |
|---|---|---|
| https://sunrun-relief.vibepreview.app/sunrun-complaints | California homeowners can see [which California agency takes a Sunrun complaint and what changed under NEM 3.0](…) on our parent site. | https://breakyoursolarcontract.com/blog/sunrun-complaints-california |
| https://sunrun-relief.vibepreview.app/sunrun-selling-your-house | For the transfer-versus-buyout decision on any PPA, not only Sunrun's, see [selling a home with a solar PPA: transfer or cancel](…). | https://breakyoursolarcontract.com/blog/selling-home-with-solar-ppa-panels-transfer-or-cancel |
| https://sunrun-relief.vibepreview.app/sunrun-contract-cancellation | If your system has not been installed yet, start with [cancelling a Sunrun contract before installation](…). | https://breakyoursolarcontract.com/blog/cancel-sunrun-solar-contract-before-installation |
| https://sunrun-relief.vibepreview.app/resources/sunrun-payment-increase | For the legal side of an escalator that was not explained at signing, see [how a solar contract escalator clause works and how to challenge it](…). | https://breakyoursolarcontract.com/blog/solar-contract-escalator-clause-explained-how-to-fight-it |
| https://sunrun-relief.vibepreview.app/resources/sunrun-ucc-title-notices | If the agreement may have been assigned to a new company without notice, see [what to do about a solar contract assigned without your consent](…). | https://breakyoursolarcontract.com/blog/solar-contract-assignment-without-consent |

**Host decision for Chase** (one click either way):
- **Option A (default, per Chase: "leave the default domain"):** make `https://sunrun-relief.vibepreview.app` the canonical host. This is what the prompt below does. It can be indexed as soon as it ships.
- **Option B:** add a DNS `CNAME sunrun → <GHL AI Studio custom-domain target>` for breakyoursolarcontract.com at the registrar (nameserver `ns1.globaldomaingroup.com`), then connect the domain in GHL. The site's current canonical setup then becomes correct. Note `docs/sunrun-subdomain-connection-status.md`: an earlier scope explicitly ruled out a subdomain. If Option B is chosen, update the three BYSC links in section 2 to the subdomain.

**Ready-to-paste prompt: GHL AI Studio builder for Sunrun Solar Relief (sunrun-relief.vibepreview.app)**

```
From Chief (Claude Code SEO sprint, on behalf of Chase Fowler), 15 Dec 2026.

The site currently tells search engines its home is https://sunrun.breakyoursolarcontract.com, but that hostname has no DNS record, so nothing can be indexed. Per Chase, leave the site on its default domain for now and make https://sunrun-relief.vibepreview.app the canonical host. Do not change any page path or slug, and do not noindex anything.

1) HOST SWITCH. Replace https://sunrun.breakyoursolarcontract.com with https://sunrun-relief.vibepreview.app everywhere it is emitted:
   - <link rel="canonical"> on every page
   - og:url (and twitter:url if present)
   - JSON-LD: Organization @id/url/logo, WebSite url and SearchAction target, WebPage/Article @id/url, BreadcrumbList item URLs
   - every <loc> in /sitemap.xml
   - the "Sitemap:" line in /robots.txt -> Sitemap: https://sunrun-relief.vibepreview.app/sitemap.xml
   - also update the comment at the top of robots.txt that says the site is published at sunrun.breakyoursolarcontract.com
   Make the host a single config value so it can be switched later with one edit.

2) DUPLICATE CANONICAL (critical). Every page currently emits TWO canonical tags: <link rel="canonical" href="https://sunrun.breakyoursolarcontract.com"/> (always the homepage) AND the page's own canonical. Remove the sitewide homepage one so each page has exactly one self-referencing canonical. Verify: curl -s https://sunrun-relief.vibepreview.app/sunrun-selling-your-house | grep -c 'rel="canonical"' must print 1.

3) ADD THESE IN-BODY LINKS to the parent site (descriptive anchor exactly as written, one per page, inside the most relevant paragraph, not the footer):
   - /sunrun-complaints: "California homeowners can see which California agency takes a Sunrun complaint and what changed under NEM 3.0 on our parent site." Link "which California agency takes a Sunrun complaint and what changed under NEM 3.0" -> https://breakyoursolarcontract.com/blog/sunrun-complaints-california
   - /sunrun-selling-your-house: "For the transfer-versus-buyout decision on any PPA, not only Sunrun's, see selling a home with a solar PPA: transfer or cancel." Link "selling a home with a solar PPA: transfer or cancel" -> https://breakyoursolarcontract.com/blog/selling-home-with-solar-ppa-panels-transfer-or-cancel
   - /sunrun-contract-cancellation: "If your system has not been installed yet, start with cancelling a Sunrun contract before installation." Link "cancelling a Sunrun contract before installation" -> https://breakyoursolarcontract.com/blog/cancel-sunrun-solar-contract-before-installation
   - /resources/sunrun-payment-increase: "For the legal side of an escalator that was not explained at signing, see how a solar contract escalator clause works and how to challenge it." Link "how a solar contract escalator clause works and how to challenge it" -> https://breakyoursolarcontract.com/blog/solar-contract-escalator-clause-explained-how-to-fight-it
   - /resources/sunrun-ucc-title-notices: "If the agreement may have been assigned to a new company without notice, see what to do about a solar contract assigned without your consent." Link "what to do about a solar contract assigned without your consent" -> https://breakyoursolarcontract.com/blog/solar-contract-assignment-without-consent
   Do not link to https://breakyoursolarcontract.com/blog/sunrun-solar-contract-cancellation-2026 for now (that page is under measurement).

4) SOURCES ON THE LAWSUIT TRACKER. On /sunrun-lawsuits-investigations and the three state detail pages, make sure each entry (Arizona consent agreement 22 May 2025, Texas CIDs, Connecticut AG suit 19 Jul 2024) links directly to the official AG press release or court docket URL, and re-check each date against that source. The Texas announcement date is shown as 3 April 2026 here and as 6 April 2026 elsewhere; use the date on the AG's own release.

5) THIN PAGES. Expand /resources/find-sunrun-contract and /resources/sunrun-buyout-vs-prepayment (each about 120–130 words of body copy) with practical, factual detail (what each document looks like, which page of the agreement holds the buyout/prepayment terms, what to ask Sunrun in writing). No outcome promises.

6) DO NOT CHANGE the AI-crawler rules in robots.txt (GPTBot/ClaudeBot/anthropic-ai Disallow) without Chase's explicit decision.

Report back with: curl output for the canonical count check in step 2, the first 3 <loc> lines of the sitemap, and the robots.txt Sitemap line.
```

---

## 4. Things only Chase can decide

1. **Sunrun Relief host:** A (vibepreview default, prompt ready) or B (add a CNAME for `sunrun.breakyoursolarcontract.com`).
2. **Sunrun Relief AI-crawler block:** keep or lift the GPTBot/ClaudeBot/anthropic-ai `Disallow: /`. Lifting it fits the "rank in Perplexity and other AI engines" goal.
3. **ESR claims:** is "99% resolution rate" documented, and is the "Money-Back Guarantee" a real written offer?
4. **Sunrun Relief legal entity:** is "Consumer Solar Contract Advisory LLC" correct?
5. **solarcomplaints.co tone:** its CTA copy promises outcomes BYSC is not allowed to make. Until it is cleaned up, BYSC will not link to it.

## 5. BYSC defect found in passing (not fixed: out of scope)

`client/src/data/blog-articles-batch10.ts` lines 98 and 144 (slug `solar-escalator-clause-what-it-is-how-to-fight`) say a $150 payment at 2.9% becomes "$206/month in year 10, $283/month in year 20, and $330/month in year 25". The correct figures are **$194.01, $258.22 and $297.89**. The URL is 301-redirected to `solar-contract-escalator-clause-explained-how-to-fight-it`, so the wrong numbers are not on a live indexable page. They are still in the source and any AI inventory built from it, and should be corrected.

---

## Appendix A: solarcomplaints.co sitemap URLs that render "Not Found" (HTTP 200), 15 Dec 2026

Method: each URL was rendered in headless Chrome; flagged where the first 600 characters of body text contained "Article Not Found" or "404". 260 URLs were checked (all `/blog/*`, all `/companies/*`, `/file-complaint`, `/resources`, `/contract-health-check`, `/about` and three state pages). 212 rendered content and 48 did not.

- https://solarcomplaints.co/blog/10-most-common-solar-complaints
- https://solarcomplaints.co/blog/are-solar-panels-worth-it
- https://solarcomplaints.co/blog/cancel-solar-contract-options
- https://solarcomplaints.co/blog/freedom-forever-complaints
- https://solarcomplaints.co/blog/ftc-and-solar-fraud
- https://solarcomplaints.co/blog/get-out-of-solar-contract
- https://solarcomplaints.co/blog/goodleap-complaints
- https://solarcomplaints.co/blog/goodleap-dealer-fee-explained
- https://solarcomplaints.co/blog/has-your-solar-company-been-sued
- https://solarcomplaints.co/blog/how-to-file-solar-complaint-that-gets-results
- https://solarcomplaints.co/blog/mosaic-solar-bankruptcy
- https://solarcomplaints.co/blog/most-complained-about-solar-companies-2026
- https://solarcomplaints.co/blog/pink-energy-solar
- https://solarcomplaints.co/blog/predatory-contracts
- https://solarcomplaints.co/blog/selling-house-with-solar-lease
- https://solarcomplaints.co/blog/solar-company-bankruptcy-what-happens-to-your-contract
- https://solarcomplaints.co/blog/solar-company-bbb-ratings-explained
- https://solarcomplaints.co/blog/solar-company-not-responding
- https://solarcomplaints.co/blog/solar-company-ratings
- https://solarcomplaints.co/blog/solar-company-red-flags-before-you-sign
- https://solarcomplaints.co/blog/solar-complaint-database-how-to-search
- https://solarcomplaints.co/blog/solar-door-to-door-sales-tactics-guide
- https://solarcomplaints.co/blog/solar-door-to-door-scam
- https://solarcomplaints.co/blog/solar-lease-disadvantages
- https://solarcomplaints.co/blog/solar-lease-vs-loan
- https://solarcomplaints.co/blog/solar-lease-vs-loan-problems
- https://solarcomplaints.co/blog/solar-loan-balloon-payment
- https://solarcomplaints.co/blog/solar-panel-lien
- https://solarcomplaints.co/blog/solar-panel-lien-explained
- https://solarcomplaints.co/blog/solar-panel-regret
- https://solarcomplaints.co/blog/solar-panel-removal
- https://solarcomplaints.co/blog/solar-panel-scams
- https://solarcomplaints.co/blog/solar-panel-warranty-claim
- https://solarcomplaints.co/blog/solar-panels-affect-home-sale
- https://solarcomplaints.co/blog/solar-panels-not-saving-money
- https://solarcomplaints.co/blog/solar-panels-not-saving-money-why
- https://solarcomplaints.co/blog/solar-panels-pros-cons
- https://solarcomplaints.co/blog/solar-refinancing
- https://solarcomplaints.co/blog/solar-regret-statistics-2026
- https://solarcomplaints.co/blog/solar-salesman-lied
- https://solarcomplaints.co/blog/state-attorney-general-solar-enforcement-actions
- https://solarcomplaints.co/blog/sunnova-bankruptcy
- https://solarcomplaints.co/blog/sunnova-complaints
- https://solarcomplaints.co/blog/sunpower-bankruptcy
- https://solarcomplaints.co/blog/sunrun-complaints
- https://solarcomplaints.co/blog/sunrun-complaints-review-2026
- https://solarcomplaints.co/blog/what-happens-solar-company-goes-bankrupt
- https://solarcomplaints.co/file-complaint
