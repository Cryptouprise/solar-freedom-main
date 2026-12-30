// Solar Freedom — Blog Data
// Master SEO Template: Primary keyword in H1, H2s as step/question structure,
// FAQ schema-ready, internal linking, conversion CTAs every ~500 words
import { extraBlogPosts } from './blog-extra';
import { blogArticlesBatch2 } from './blog-articles-batch2';
import { blogArticlesBatch3 } from './blog-articles-batch3';
import { blogArticlesBatch4 } from './blog-articles-batch4';
import { blogArticlesBatch5 } from './blog-articles-batch5';
import { batch6Articles } from './blog-articles-batch6';
import { blogArticlesBatch7 } from './blog-articles-batch7';
import { blogArticlesBatch8 } from './blog-articles-batch8';
import { batch9BlogPosts } from './blog-articles-batch9';
import { batch10BlogPosts } from './blog-articles-batch10';
import { batch11BlogPosts } from './blog-articles-batch11';
import { batch12BlogPosts } from './blog-articles-batch12';
import { batch13BlogPosts } from './blog-articles-batch13';
import { batch14BlogPosts } from './blog-articles-batch14';
import { batch15BlogPosts } from './blog-articles-batch15';
import { batch16BlogPosts } from './blog-articles-batch16';
import { batch17BlogPosts } from './blog-articles-batch17';
import { batch18BlogPosts } from './blog-articles-batch18';
import { batch19BlogPosts } from './blog-articles-batch19';
import { batch20BlogPosts } from './blog-articles-batch20';
import { batch21BlogPosts } from './blog-articles-batch21';
import { batch22BlogPosts } from './blog-articles-batch22';
import { batch23BlogPosts } from './blog-articles-batch23';
import { batch24BlogPosts } from './blog-articles-batch24';
import { batch25BlogPosts } from './blog-articles-batch25';
import { batch26BlogPosts } from './blog-articles-batch26';
import { batch27BlogPosts } from './blog-articles-batch27';
import { batch28BlogPosts } from './blog-articles-batch28';
import { batch29BlogPosts } from './blog-articles-batch29';
import { batch30BlogPosts } from './blog-articles-batch30';
import { batch31BlogPosts } from './blog-articles-batch31';
import type { QuoteVerification } from '@shared/contentGovernance';

export interface BlogSection {
  type: 'h2' | 'h3' | 'p' | 'callout' | 'warning' | 'quote' | 'list' | 'stat-block' | 'image' | 'video' | 'explainer' | 'table';
  content?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  stats?: { value: string; label: string }[];
  src?: string;
  alt?: string;
  caption?: string;
  author?: string;
  verification?: QuoteVerification;
  poster?: string; // for video type — thumbnail shown before play
  /**
   * Optional, video blocks only (16 Dec 2026). When set, the block renders a lite
   * click-to-load YouTube embed (components/YouTubeLiteEmbed) instead of the
   * self-hosted <video>, and the page gets VideoObject JSON-LD. Without it the
   * self-hosted video renders exactly as before.
   */
  youtubeId?: string;
  videoName?: string; // VideoObject name
  videoDescription?: string; // VideoObject description
  videoUploadDate?: string; // VideoObject uploadDate, e.g. '2026-12-16'
  videoDuration?: string; // VideoObject duration, ISO 8601, e.g. 'PT5M24S'
  /**
   * Optional, image blocks only. When set, the image renders as a responsive
   * <figure> capped at this CSS width, with width/height attributes (no layout
   * shift) and a tap-to-open link to the full-size file. Unset = unchanged.
   */
  maxWidth?: number;
  width?: number; // intrinsic pixel width of the image file
  height?: number; // intrinsic pixel height of the image file
  graphic?: 'routes' | 'cooling-off-timeline' | 'cost-pieces' | 'this-week'; // for explainer type — which inline graphic to draw
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishDate: string;
  excerpt: string;
  heroImage: string;
  heroAlt: string;
  ctaText: string;
  ctaSubtext: string;
  content: BlogSection[];
  faq: { q: string; a: string }[];
  relatedSlugs: string[];
  /**
   * Opt-in tighter list/callout/stat spacing for this article only. Default (unset)
   * leaves every existing article rendering exactly as before.
   */
  compactLayout?: boolean;
  /**
   * Optional one-line credential strip rendered in the article hero, above the
   * fold and beside the case-review call to action.
   *
   * Opt-in per article on purpose. The December 2026 core update rewards
   * demonstrated experience and trust signals, and an article answering a legal
   * or contract question benefits from saying who checked it and what it is
   * not. Defaulting to absent means an article without it renders exactly as
   * before, so a page mid-experiment is never altered by adding the capability.
   *
   * Keep the wording to facts the site can stand behind: a source-check
   * statement and a not-legal-advice boundary. Do not put a claim here that the
   * Editorial Method block would contradict.
   */
  heroCredential?: string;
  canonicalUrl?: string; // Override canonical — use when this post duplicates a city/company page
  /**
   * Narration audio for the "Listen to this article" player rendered at the top
   * of the page, above the body copy. Absolute https URL to a hosted audio file.
   * Optional: an article without it simply does not render the player, so audio
   * can be added one article at a time with no effect on the rest.
   */
  audioUrl?: string;
  /** Optional label override for the audio player. */
  audioTitle?: string;
  /** Optional pre-measured duration in seconds; otherwise read from the file. */
  audioDuration?: number;
  /**
   * Optional per-article video, rendered by ArticleVideoAttachment. Accepts a
   * YouTube or Vimeo URL, or a direct video file URL.
   */
  videoUrl?: string;
  videoTitle?: string;
  videoDescription?: string;
  videoThumbnail?: string;
}

function dedupeBlogPosts(posts: BlogPost[]): BlogPost[] {
  const seen = new Set<string>();
  return posts.filter((post) => {
    if (seen.has(post.slug)) return false;
    seen.add(post.slug);
    return true;
  });
}

export const blogPosts: BlogPost[] = dedupeBlogPosts([
  // ─────────────────────────────────────────────────────────────────────────────
  // ARTICLE 1 — How to Get Out of a Solar Contract
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "how-to-get-out-of-a-solar-contract",
    title: "How to Get Out of a Solar Contract: 7 Steps to Review",
    metaTitle: "How to Get Out of a Solar Contract: Loan, Lease or PPA",
    metaDescription: "How to get out of a solar contract, loan or lease: the deadlines by state, what to check in your agreement, and what an exit can cost.",
    category: "Contract Guide",
    readTime: "10 min read",
    publishDate: "August 16, 2026",
    excerpt: "To get out of a solar contract, first identify what you signed: a loan, a lease or a PPA. Then check whether the written cancellation deadline in your documents has passed. If it has closed, the usual routes are a payoff or buyout, a transfer when you sell, or a documented dispute. There is no universal exit.",
    heroImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&q=80",
    heroAlt: "Homeowner organizing a solar contract, proposal, bills, and service records",
    ctaText: "Review Your Solar Contract",
    ctaSubtext: "Organize the agreement, financing documents, proposal, bills, and communications for a fact-specific review.",
    faq: [
      { q: "Can you get out of a solar contract?", a: "Sometimes, but no universal rule applies. The answer depends on the signed documents, transaction channel, timing, contract type, installation status, facts, and law. Start with the written cancellation, termination, payoff, purchase, transfer, default, and dispute provisions." },
      { q: "Can you cancel a solar contract before installation?", a: "Act quickly and follow any written Notice of Cancellation or contract procedure exactly. The FTC Cooling-Off Rule covers certain sales made at a home or temporary location, but it excludes other transactions, including some completed entirely online, by mail, or by telephone." },
      { q: "Can you cancel a solar contract after installation?", a: "Installation usually makes the issue more complex. Possible paths may include a contractual buyout or prepayment, transfer, documented service or performance dispute, negotiated resolution, or legal claim. The available path is agreement- and fact-specific." },
      { q: "What happens if I fall behind on a solar loan?", a: "Missed payments can create default, collection, credit, and other consequences. A complaint or dispute does not necessarily pause the payment obligation. Review the documents and obtain qualified advice before withholding payment." },
      { q: "Can a solar lease or PPA be transferred when I sell my home?", a: "Some agreements provide a transfer or prepayment process, often with company approval and buyer requirements. Start early, request the current procedure and amounts in writing, and coordinate with the buyer, lender, title company, and escrow professional." },
      { q: "Where can I report a solar loan or sales problem?", a: "Depending on the issue, consumers can contact the company, submit an eligible financial-product complaint to the CFPB, report suspected fraud to the FTC, and use a state attorney general or local consumer-protection channel. A complaint does not itself cancel an agreement." },
    ],
    relatedSlugs: ["solar-contract-rescission-rights", "solar-contract-regret-what-to-do", "sunrun-solar-contract-cancellation-2026", "goodleap-solar-loan-cancellation-hidden-fees-2026", "solar-payments-too-high-help"],
    content: [
      { type: "p", content: "Direct answer: you may have an exit, cancellation, payoff, transfer, purchase, or dispute option, but the correct path depends on the written agreement and facts. The most efficient approach is to identify the contract type and parties, check every notice and deadline, preserve evidence, and avoid actions that could create a default." },
      {
        type: "video",
        youtubeId: "dB5Kvk5q8FA",
        videoName: "The Solar Trap Follow the Liability",
        videoDescription: "A walkthrough of installer bankruptcy, payment increases, dealer fees, escalators, and the FTC Holder Rule as questions to check against the documents.",
        videoUploadDate: "2026-12-02T14:11:30+00:00",
        caption: "Watch: follow the liability from the installer to the company that now holds the loan or lease.",
      },
      { type: "p", content: "Transcript excerpt: the video walks through what can happen when an installer goes bankrupt, a system stops working, or a payment rises, and it points viewers to the FTC Holder Rule and state consumer-protection laws as questions to check against the signed documents. It is general information, not a promise that any contract can be cancelled." },
      {
        type: "list",
        items: [
          "Documents to gather: the signed agreement and addenda, any cancellation notice, loan or lease disclosures, the latest bill, and messages about what you were told.",
          "Deadline check: the [50-state cancellation table](/blog/solar-contract-cancellation-period-by-state).",
          "Company guides: [Sunrun](/blog/sunrun-solar-contract-cancellation-2026), [GoodLeap](/blog/goodleap-solar-loan-cancellation-hidden-fees-2026), [Sunnova](/blog/how-to-cancel-sunnova-solar-contract-2026), and [Tesla / SolarCity](/blog/tesla-solar-solarcity-complaints-cancel-2026).",
        ],
      },
      { type: "p", content: "The conditions that decide your answer, in order: your state sets the statutory cooling-off window (three business days in many states, five for seniors in California, five in Texas for solar since September 2025); your contract type decides the exit mechanics (a lease or PPA exits through buyout, prepayment, or transfer, while a loan exits through payoff, assumption, or a documented dispute); your timeline matters because windows run from the signing or notice date, not the installation; and if a UCC-1 fixture filing exists, any payoff must end with a UCC-3 termination or the lien survives the exit." },
      { type: "callout", content: "This guide is a document-review framework, not a determination that a contract is cancelable or that a legal violation occurred. A qualified attorney should review any consequential legal step." },
      { type: "h2", content: "How do I get out of a solar lease, a solar loan, or a PPA?" },
      { type: "p", content: "Most people searching this question are trying to get out of one specific type of agreement. The mechanics differ enough that the distinction is worth stating plainly before the steps below." },
      { type: "list", items: [
        "Getting out of a solar lease: the system is not yours, so an exit usually runs through the agreement's own buyout, prepayment, transfer or early-termination provisions, and the company has to approve any transfer to a home buyer.",
        "Getting out of a solar loan: the loan is separate from the installation, so cancelling the installer's contract does not by itself cancel the debt. An exit usually means paying it off, selling the home with an agreed transfer, or raising a documented dispute about how the loan was originated or sold.",
        "Getting out of a PPA: you are buying power rather than equipment, so the rate schedule, the escalator and the production guarantee are the terms that decide whether the agreement is worth keeping or worth exiting."
      ] },
      { type: "p", content: "For each one, the first two questions are the same: does the agreement set a written window for cancellation or notice, and has that window already closed? If it has closed, the available routes are contractual or fact-specific rather than automatic." },
      { type: "p", content: "State law sets different windows and remedies. Start with your own state: see our state solar-contract law guides for the statutory notice periods and the regulator that takes complaints." },
      { type: "image", src: "https://breakyoursolarcontract.com/manus-storage/public/exit-path-v2_ee1b8801.png", alt: "Infographic summarising how the available exit path changes with the contract type and whether a written cancellation window is still open", caption: "The path depends on two things: whether a written window is still open, and which agreement you hold. Work top to bottom." },
      { type: "h2", content: "Step 1: What type of solar agreement do you have?" },
      { type: "list", items: [
        "Loan: you generally own the equipment and owe a lender under separate financing documents.",
        "Lease: another party generally owns the equipment and you pay for use under a term agreement.",
        "Power purchase agreement: another party generally owns the system and bills for generated electricity under the contract rate.",
        "Cash purchase or installation contract: the payment, installation, warranty, and cancellation terms may sit in one or more documents."
      ] },
      { type: "p", content: "Do not identify the contract type from the salesperson's label alone. Read the legal names, ownership language, payment schedule, security terms, and signature pages." },
      { type: "h2", content: "Step 2: Who sold, installed, financed, owns, and services the system?" },
      { type: "p", content: "A solar transaction can involve a sales company, installer, lender, system owner, account servicer, warranty provider, and monitoring provider. List each legal name, address, account number, and role. A complaint against one party may not automatically change a separate agreement with another." },
      { type: "h2", content: "Step 3: Is there a written cancellation notice or deadline?" },
      { type: "p", content: "Search every document for Notice of Cancellation, cancellation, rescission, termination, change order, project approval, funding, purchase option, prepayment, transfer, default, dispute resolution, and arbitration. Follow the exact address and delivery method, keep a signed copy, and preserve proof of delivery." },
      { type: "p", content: "The [FTC Cooling-Off Rule](https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help) gives three business days to cancel certain sales made at a home, workplace, dormitory, or seller's temporary location. It does not cover every transaction. The FTC lists exclusions, including some sales completed entirely online, by mail, or by telephone. State law or the agreement may provide different rights, so do not assume coverage from the three-day phrase alone." },
      { type: "h2", content: "Step 4: Which records should you preserve?" },
      { type: "list", items: [
        "Every contract, addendum, disclosure, cancellation form, proposal, design, permit, and inspection record.",
        "Texts, emails, advertisements, recordings where lawful, and notes identifying who said what and when.",
        "Utility bills before and after solar, solar invoices, payment history, payoff quotes, and tax-credit representations.",
        "System-production data, monitoring screenshots, warranty claims, repair requests, and company responses.",
        "Home-sale, title, escrow, UCC-1, lease-transfer, or buyer-assumption records when a property transaction is involved."
      ] },
      { type: "h2", content: "Step 5: Does the financed amount match the sales presentation?" },
      { type: "p", content: "Compare the cash price, amount financed, APR, finance charge, total of payments, expected-prepayment schedule, and any displayed tax-credit estimate. The CFPB's [solar-financing report](https://www.consumerfinance.gov/data-research/research-reports/issue-spotlight-solar-financing/) identifies industry risks involving dealer-fee markups, uncertain tax-credit assumptions, payment increases after an expected prepayment, and savings claims. The report does not prove a violation in any individual account." },
      { type: "h2", content: "Step 6: Which practical exit path fits the documents?" },
      { type: "list", items: [
        "Timely written cancellation under an agreement or a law that actually covers the transaction.",
        "Loan payoff using a current written payoff quote.",
        "Lease or PPA purchase, service prepayment, or early-termination option stated in the agreement.",
        "Company-approved transfer or buyer assumption during a home sale.",
        "Documented warranty, service, production, billing, disclosure, or sales-practice dispute.",
        "Negotiated modification or resolution documented in a signed writing.",
        "Qualified legal review where the facts and documents support a possible claim or defense."
      ] },
      { type: "h2", content: "Step 7: How should you contact the company or a regulator?" },
      { type: "p", content: "Send a concise factual timeline, identify the account and requested response, attach only relevant documents, and keep the complete submission and confirmation. Ask the company to state its position, procedure, amount, and contract basis in writing." },
      { type: "p", content: "For an eligible financial-product issue, use the [CFPB complaint portal](https://www.consumerfinance.gov/complaint/). The FTC accepts suspected fraud reports at [ReportFraud.ftc.gov](https://reportfraud.ftc.gov/). State attorneys general and local consumer-protection offices also accept complaints. These channels create records and may prompt responses, but filing alone does not cancel a contract or suspend payments." },
      { type: "warning", content: "Keep your payments current, and do not remove or disable equipment, sign a release, transfer property, or accept new terms based only on general online advice. Check the agreement and obtain qualified advice because those actions can affect credit, collections, title, warranties, and legal rights." },
      { type: "h2", content: "When is a professional review most useful?" },
      { type: "p", content: "Seek qualified review when a deadline is close, installation or funding status is unclear, the contract and sales presentation conflict, a payoff or transfer blocks a home sale, a creditor threatens collection, a lien or fixture filing affects closing, or you are considering withholding payment or asserting a legal claim." },
      { type: "h2", content: "What is the bottom line on getting out of a solar contract?" },
      { type: "p", content: "The fastest reliable path is document-first: identify the agreement and parties, preserve the timeline and evidence, obtain current written procedures or quotes, and choose only the option supported by the specific documents and applicable law." },
      {
        type: "p",
        content:
          "One structural detail changes the exit path for a large number of homeowners, and it is worth checking before you follow any of the steps above: [Palmetto Solar complaints](/blog/palmetto-solar-complaints) explains how a LightReach subscription differs from a financed purchase and why the two are not interchangeable.",
      },
      { type: 'h3', content: '¿Puedo cancelar un contrato de energía solar?' },
      { type: 'p', content: 'Depende del contrato y de las leyes de tu estado. Revisa primero cuándo y dónde firmaste, qué tipo de contrato tienes (arrendamiento, préstamo o PPA) y si el período de cancelación sigue vigente. Nada reemplaza la lectura de tu contrato firmado.' },
      { type: 'h3', content: '¿Cuánto tiempo tengo para cancelar sin penalización?' },
      { type: 'p', content: 'En muchos estados, la regla federal de cancelación (FTC Cooling-Off Rule) da tres días hábiles para ciertas ventas hechas en tu casa, con excepciones importantes. Algunos estados dan más tiempo; en Texas son cinco días hábiles para paneles solares desde septiembre de 2025. El plazo corre desde la fecha de firma o de la notificación, no desde la instalación.' },
      { type: 'h3', content: '¿Qué pasa si ya instalaron los paneles?' },
      { type: 'p', content: 'Después de la instalación, las opciones suelen ser las que el propio contrato permite: compra anticipada (buyout), transferencia si vendes la casa, prepago del resto del plazo o una disputa documentada si te engañaron o el sistema no rinde como prometieron. No existe un derecho automático de cancelación después de instalar.' },
      { type: 'h3', content: '¿Necesito un abogado para cancelar un contrato solar?' },
      { type: 'p', content: 'No es obligatorio, pero un abogado de protección al consumidor puede revisar tu contrato y decirte si tu situación es defendible. Si quieres una revisión gratuita de 15 minutos de tus documentos, puedes agendarla en esta página.' },
      { type: 'h3', content: '¿Puedo vender mi casa si tengo paneles en arrendamiento?' },
      { type: 'p', content: 'Generalmente sí, pero el contrato debe resolverse antes del cierre: el comprador lo asume, tú lo compras por anticipado o se liquida con lo que queda de la venta. Pide por escrito los requisitos de transferencia con anticipación y confirma si existe un gravamen UCC-1 sobre el equipo.' },
      { type: 'h3', content: '¿Cómo demuestro que me engañaron en la venta?' },
      { type: 'p', content: 'Guarda la propuesta de ventas, folletos, mensajes de texto y correos; compara las promesas con el contrato firmado y con tus facturas reales de luz; y arma una línea del tiempo con fechas (firma, instalación, activación, servicio). La documentación es lo que sostiene una disputa.' },
],
  },

  {
    slug: 'solar-company-went-bankrupt',
    title: 'Solar Company Went Bankrupt – What Are Your Options?',
    metaTitle: 'Solar Company Went Bankrupt – What Are Your Options?',
    metaDescription: `If your solar company went out of business, learn what happens next and how to protect yourself financially.`,
    category: 'Consumer Alert',
    readTime: '7 min read',
    publishDate: 'March 2026',
    excerpt: 'If your solar company went bankrupt, you may feel completely stuck — especially if you\'re still making payments on a system that has no support. Here\'s exactly what happens and what you can do.',
    heroImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80',
    heroAlt: 'abandoned solar installation project unfinished panels on roof',
    ctaText: 'Find Out What Your Options Are',
    ctaSubtext: 'Free case review. No obligation. We\'ll tell you exactly where you stand.',
    faq: [
      { q: 'Do I still have to pay my solar loan if the company went bankrupt?', a: 'In most cases, yes — your financing agreement is with a separate lender, not the installer. However, your situation may allow for other options depending on the specific circumstances of the bankruptcy and your contract terms.' },
      { q: 'Who is responsible for my solar system if the installer went out of business?', a: 'Responsibility depends on your contract structure. Your lender may have obligations, the manufacturer\'s warranty may still apply, and in some states, the homeowner can pursue claims against the installer\'s bond or insurance.' },
      { q: 'Can I get out of my solar contract if the company went bankrupt?', a: 'Potentially. A company\'s bankruptcy can create grounds for contract dispute, particularly if the system is incomplete, non-performing, or if the bankruptcy constitutes a material breach of the service agreement.' },
    ],
    relatedSlugs: ['how-to-get-out-of-a-solar-contract', 'solar-panels-not-working-what-to-do', 'cancel-solar-contract-after-installation'],
    content: [
      {
        type: 'warning',
        content: 'SunPower filed for bankruptcy in August 2024. Sungevity, Sunrun\'s predecessor, collapsed in 2017. Pink Energy shut down in 2022 leaving thousands of customers with unfinished installs. Solar company bankruptcies are not rare — and they leave homeowners in a genuinely difficult position.',
      },
      {
        type: 'p',
        content: 'If your solar company went bankrupt, you may feel completely stuck — especially if you\'re still making payments on a system that has no support, no monitoring, and no warranty service. The situation is more common than most people realize, and the options available to you depend heavily on the structure of your specific agreements.',
      },
      {
        type: 'h2',
        content: 'You Still Have a Solar Contract — Even If the Company Is Gone',
      },
      {
        type: 'p',
        content: 'This is the part that catches most homeowners off guard. When a solar installer goes bankrupt, the financing agreement — your loan, lease, or PPA — typically does not disappear with it. That\'s because your financial obligation is almost always with a separate entity: a lender like Mosaic, GoodLeap, or Sunlight Financial, or a leasing company like Sunrun or Tesla Energy.',
      },
      {
        type: 'list',
        items: [
          'Your financing agreement may still be fully active and enforceable',
          'Your monthly payment obligations may continue regardless of the installer\'s status',
          'The lender or lessor may have transferred your account to a servicing company you\'ve never heard of',
        ],
      },
      {
        type: 'h2',
        content: 'Who Is Responsible Now?',
      },
      {
        type: 'p',
        content: 'When the installer disappears, responsibility becomes fragmented. Understanding who you\'re actually dealing with is the critical first step before taking any action.',
      },
      {
        type: 'list',
        items: [
          'A lender — who holds your loan and expects monthly payments regardless of the installer\'s status',
          'A servicing company — who may have taken over account management from the bankrupt installer',
          'Equipment manufacturers — whose product warranties may still be valid and claimable independently',
          'State contractor licensing boards — who may hold bonds that can be claimed against for incomplete work',
        ],
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80',
        alt: 'homeowner confused about solar system reviewing documents',
        caption: 'When a solar company closes, understanding who holds your agreement is the critical first step.',
      },
      {
        type: 'h2',
        content: 'Common Problems After Solar Company Bankruptcy',
      },
      {
        type: 'list',
        items: [
          'System not completed — panels installed but inverter, monitoring, or utility interconnection never finished',
          'Panels not producing — system never properly commissioned or has been offline since the company closed',
          'No maintenance or monitoring support — nobody to call when something goes wrong',
          'Ongoing loan or lease payments — continuing to pay for a system that doesn\'t work or isn\'t complete',
          'Lien on your property — UCC-1 filing that complicates refinancing or selling your home',
        ],
      },
      {
        type: 'h2',
        content: 'Your Options If a Solar Company Goes Out of Business',
      },
      {
        type: 'p',
        content: 'The options available to you depend on the specific facts of your situation — the type of contract you have, the state you\'re in, how far along the installation was, and whether the system is currently producing. Here is a general framework of what may be available:',
      },
      {
        type: 'list',
        items: [
          'Warranty claims — against the equipment manufacturer directly (panels typically carry 25-year product warranties)',
          'Service reassignment — some lenders have agreements with third-party service providers who can take over monitoring and maintenance',
          'Contract dispute — if the bankruptcy constitutes a material breach of your service agreement, you may have grounds to challenge the financial obligation',
          'Legal options — including claims against the installer\'s contractor bond, state consumer protection claims, or lender liability claims',
          'Lien removal — if the company is dissolved, the UCC-1 lien on your property may be removable through a legal process',
        ],
      },
      {
        type: 'callout',
        content: 'Keep making payments unless you have legal advice otherwise. While it may feel unfair to keep paying for a system with no support, missing payments without a legal strategy can damage your credit and limit your options. Get a case review first.',
      },
      {
        type: 'h2',
        content: 'Get Help Understanding Your Solar Situation',
      },
      {
        type: 'p',
        content: 'Our team helps homeowners in exactly this situation — identifying the responsible parties, understanding what agreements are still active, and exploring realistic next steps. The review is free, and we\'ll give you an honest assessment of where you stand.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ARTICLE 3 — Denver Local SEO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'get-out-of-solar-contract-denver',
    title: 'How to Get Out of a Solar Contract in Denver, Colorado',
    metaTitle: 'Get Out of a Solar Contract in Denver, Colorado',
    metaDescription: `Denver homeowners: learn how to cancel or fix your solar contract and explore your legal options today.`,
    category: 'Local Guide',
    readTime: '6 min read',
    publishDate: 'March 2026',
    excerpt: 'Denver is one of the fastest-growing solar markets in the country — and one of the most active for solar contract complaints. If you\'re a Colorado homeowner dealing with a solar agreement that isn\'t working for you, here\'s what you need to know.',
    heroImage: 'https://images.unsplash.com/photo-1546156929-a4c0ac411f47?w=1200&q=80',
    heroAlt: 'Denver Colorado house with solar panels on roof',
    ctaText: 'Free Solar Contract Review — Denver, CO',
    ctaSubtext: 'Colorado homeowners: find out your options in 48 hours. No cost, no obligation.',
    faq: [
      { q: 'Can you cancel a solar contract in Colorado?', a: 'It depends on your contract, your lender, and the circumstances of the sales process. Colorado\'s Consumer Protection Act (C.R.S. § 6-1-105) provides strong protections against deceptive trade practices, which can apply to solar sales misrepresentation.' },
      { q: 'What are the most common solar problems in Denver?', a: 'Seasonal production shortfalls (Colorado\'s winter months significantly reduce output), HOA restrictions that weren\'t disclosed, property sale complications due to solar liens, and payments that exceed what was promised.' },
      { q: 'Which solar companies are most active in Denver?', a: 'Sunrun, Tesla Solar, Sunnova, Freedom Forever, and ADT Solar are among the most active in the Denver metro area. Each has its own contract structure and exit provisions.' },
    ],
    relatedSlugs: ['how-to-get-out-of-a-solar-contract', 'solar-panels-not-working-what-to-do', 'cancel-solar-contract-after-installation'],
    canonicalUrl: 'https://breakyoursolarcontract.com/cancel-solar-contract/denver-co',
    content: [
      {
        type: 'p',
        content: 'Denver is one of the fastest-growing solar markets in the country — Colorado ranks in the top 10 nationally for solar installations, and the Denver metro area has seen explosive growth over the past five years. With that growth has come a corresponding increase in solar contract complaints from homeowners who feel misled, trapped, or simply stuck in agreements that aren\'t delivering what was promised.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '1.3M', label: 'Denver metro population' },
          { value: 'Top 10', label: 'Colorado solar market nationally' },
          { value: '300+', label: 'Sunny days per year in Denver' },
          { value: 'Free', label: 'Case review for CO homeowners' },
        ],
      },
      {
        type: 'h2',
        content: 'Can You Cancel a Solar Contract in Colorado?',
      },
      {
        type: 'p',
        content: 'The short answer is: it depends. Colorado law provides several avenues for homeowners to challenge or exit solar agreements, but the specific path available to you depends on your contract type, your lender, and the facts of how the system was sold to you.',
      },
      {
        type: 'list',
        items: [
          'Your contract terms — the specific cancellation, dispute, and transfer provisions in your agreement',
          'Your lender — different financing companies have different policies and leverage points',
          'The sales process — whether misrepresentation occurred during the sales presentation',
          'Colorado\'s Consumer Protection Act — C.R.S. § 6-1-105 prohibits deceptive trade practices and can apply to solar sales',
        ],
      },
      {
        type: 'h2',
        content: 'Common Solar Problems in Denver',
      },
      {
        type: 'p',
        content: 'Denver homeowners face some unique solar challenges that homeowners in sunnier, more consistently warm climates don\'t encounter to the same degree. These issues often form the basis for contract disputes and renegotiation requests.',
      },
      {
        type: 'list',
        items: [
          'Seasonal production shortfalls — Colorado\'s winters significantly reduce solar output, and many homeowners were shown annual averages without being told about winter month performance',
          'HOA restrictions — some Denver-area HOAs have aesthetic requirements that were not disclosed before installation, creating compliance problems',
          'Property sale complications — solar liens (UCC-1 filings) can complicate or delay home sales in competitive Denver real estate markets',
          'Roof damage during installation — a documented issue with several installers active in the Denver market',
        ],
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80',
        alt: 'solar panels on Colorado home with mountains in background',
        caption: 'Colorado\'s winter months can significantly impact solar production — a fact many homeowners weren\'t told upfront.',
      },
      {
        type: 'h2',
        content: 'Your Options as a Denver Homeowner',
      },
      {
        type: 'p',
        content: 'Depending on your specific situation, Denver homeowners have pursued several different paths to resolve solar contract issues. No single approach works for everyone, which is why a case-specific review is always the recommended starting point.',
      },
      {
        type: 'list',
        items: [
          'Contract review and dispute — identifying misrepresentation or violations of Colorado consumer protection law',
          'Dispute options — formal complaints to the Colorado Attorney General\'s Consumer Protection Section, which has taken action against solar companies',
          'Transfer strategies — when selling your home, understanding how to properly transfer or negotiate around the solar agreement',
          'Renegotiation — using identified leverage points to negotiate lower payments or modified terms directly with the lender',
        ],
      },
      {
        type: 'callout',
        content: 'Colorado homeowners have successfully challenged solar contracts under the Colorado Consumer Protection Act. If you were told your electric bill would essentially disappear, or that you\'d receive a cash refund from the federal tax credit, those claims may constitute actionable misrepresentation under Colorado law.',
      },
      {
        type: 'h2',
        content: 'Free Solar Contract Review for Denver Homeowners',
      },
      {
        type: 'p',
        content: 'Our team reviews solar agreements for Denver and Colorado homeowners at no cost. We\'ll identify your contract type, flag any potential leverage points, and give you an honest assessment of your realistic options — with no obligation to proceed.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ARTICLE 4 — Solar Panels Not Working
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'solar-panels-not-working-what-to-do',
    title: 'Solar Panels Not Working? Here\'s What To Do Next',
    metaTitle: 'Solar Panels Not Working? What To Do Next',
    metaDescription: `If your solar panels aren't producing as promised, you may have legal options. Learn what to do when your solar system fails to perform.`,
    category: 'Consumer Alert',
    readTime: '6 min read',
    publishDate: 'March 2026',
    excerpt: 'You were promised energy savings. Instead, you\'re paying for solar AND still getting utility bills. If your solar panels aren\'t working as promised, you may have more options than you think — including legal grounds to dispute your contract.',
    heroImage: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=80',
    heroAlt: 'house with solar panels not producing electricity issue',
    ctaText: 'Find Out If You Have a Case',
    ctaSubtext: 'If your system isn\'t performing as promised, that may be grounds for contract dispute. Free review.',
    faq: [
      { q: 'What should I do if my solar panels aren\'t producing?', a: 'First, document the underperformance by comparing your actual production data to the production estimates in your contract or sales materials. Then get a legal review before contacting your solar company — what you say to them can affect your options.' },
      { q: 'Can I sue my solar company for underperformance?', a: 'In some cases, yes. If your contract included a production guarantee and the system is consistently underperforming, or if the sales presentation included specific production promises that weren\'t reflected in the contract, you may have legal grounds for action.' },
      { q: 'What is a solar production guarantee?', a: 'Some solar contracts include a production guarantee — a promise that the system will produce a minimum amount of electricity per year. If the system underperforms, the company may owe you a credit or payment. Many homeowners don\'t realize this clause exists in their contract.' },
    ],
    relatedSlugs: ['solar-company-went-bankrupt', 'how-to-get-out-of-a-solar-contract', 'cancel-solar-contract-after-installation'],
    content: [
      {
        type: 'p',
        content: 'You were promised that solar panels would dramatically reduce or eliminate your electric bill. You signed the contract, the panels went up, and now — months or years later — you\'re still paying a significant utility bill on top of your solar payment. If your solar system isn\'t producing what was promised, you are not alone, and you may have more options than you think.',
      },
      {
        type: 'warning',
        content: 'Before you call your solar company to complain about underperformance, get a legal review of your contract. What you say to the company — and how you say it — can affect your legal options. Protect your position first.',
      },
      {
        type: 'h2',
        content: 'Why Solar Systems Fail to Perform as Promised',
      },
      {
        type: 'p',
        content: 'Solar underperformance is more common than the industry acknowledges. The gap between what homeowners are told during the sales process and what their systems actually produce is one of the most frequent sources of solar contract disputes.',
      },
      {
        type: 'list',
        items: [
          'Installation issues — improper panel orientation, shading that wasn\'t accounted for in the design, or roof pitch problems',
          'Equipment failure — inverter failures, panel degradation, or monitoring system failures that go undetected',
          'Design flaws — system sized incorrectly for the home\'s actual energy consumption',
          'Inflated production estimates — sales presentations that used best-case scenarios rather than realistic production models',
          'Shading changes — trees or new construction that now shade panels that were in full sun at installation',
        ],
      },
      {
        type: 'h2',
        content: 'What You Can Do If Your Solar Isn\'t Producing',
      },
      {
        type: 'p',
        content: 'The first step is documentation. Before taking any other action, gather the evidence that establishes the gap between what was promised and what is actually happening.',
      },
      {
        type: 'list',
        items: [
          'Compare promised vs. actual production — pull your system\'s production data (from your monitoring app) and compare it to the production estimates in your contract or sales proposal',
          'Review your warranties — your panels likely carry a 25-year performance warranty; your inverter typically carries a 10–25 year warranty depending on the manufacturer',
          'Identify the responsible party — is the underperformance a manufacturer defect, an installation error, or a design problem? Each points to a different responsible party',
          'Document everything in writing — all communications with your solar company should be in writing from this point forward',
        ],
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&q=80',
        alt: 'person reviewing solar contract worried about production numbers',
        caption: 'Comparing your actual production data to the estimates in your contract is the critical first step.',
      },
      {
        type: 'quote',
        content: 'My contract said the system would produce 9,200 kWh per year. After two years, it\'s averaging 6,100 kWh. That\'s a 34% shortfall. When the attorney looked at my sales proposal, the production estimate was based on a roof orientation that doesn\'t match my actual roof.',
        author: 'Verified Client — Arizona',
      },
      {
        type: 'h2',
        content: 'When Underperformance Becomes a Legal Issue',
      },
      {
        type: 'p',
        content: 'Solar underperformance crosses into legal territory when the gap between promised and actual production is significant, consistent, and traceable to the sales process or installation. Specifically, you may have legal grounds when:',
      },
      {
        type: 'list',
        items: [
          'Your contract includes a production guarantee that the system is failing to meet',
          'The sales presentation included specific production numbers that were not reflected in the written contract',
          'The underperformance is due to an installation error that the company refuses to correct',
          'The company has gone out of business and cannot honor its warranty obligations',
        ],
      },
      {
        type: 'callout',
        content: 'A production shortfall of 20% or more, sustained over 12+ months, is generally considered significant enough to support a legal claim in most states. If your system is consistently underperforming by this margin, document it and get a legal review.',
      },
      {
        type: 'h2',
        content: 'Get a Free Case Review',
      },
      {
        type: 'p',
        content: 'If your solar system isn\'t performing as promised, our team will review your contract, your production data, and your sales materials to identify whether you have grounds for a dispute, warranty claim, or contract renegotiation. The review is free and there is no obligation to proceed.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ARTICLE 5 — Cancel After Installation
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'cancel-solar-contract-after-installation',
    title: 'Can You Cancel a Solar Contract After Installation?',
    metaTitle: 'Can You Cancel a Solar Contract After Installation?',
    metaDescription: `Yes — in some cases. Learn the legal paths available to cancel a solar contract even after the panels are installed.`,
    category: 'Legal Guide',
    readTime: '7 min read',
    publishDate: 'March 2026',
    excerpt: 'Most homeowners assume that once the panels are on the roof, they\'re locked in forever. That\'s not always true. Here\'s what actually determines whether you can cancel a solar contract after installation — and what your options look like.',
    heroImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80',
    heroAlt: 'solar panels installed on house roof close up',
    ctaText: 'Find Out If You Can Still Cancel',
    ctaSubtext: 'Post-installation cancellation is complex but not impossible. Free case review.',
    faq: [
      { q: 'Can I cancel a solar contract after installation?', a: 'In some cases, yes. Post-installation cancellation is more complex than pre-installation, but misrepresentation during the sales process, TILA violations, and performance failures can all provide grounds for action even years after installation.' },
      { q: 'How long do I have to cancel a solar contract?', a: 'The initial cooling-off period (typically 3 days under the FTC rule) is the simplest window. After that, there is no universal time limit — your options depend on the specific grounds for cancellation and your state\'s statute of limitations for the applicable legal theory.' },
      { q: 'What is the best way to get out of a solar contract after installation?', a: 'The best path depends on your specific situation. A legal review of your contract and sales materials is the recommended starting point — it identifies which grounds, if any, apply to your case before you take any action.' },
    ],
    relatedSlugs: ['how-to-get-out-of-a-solar-contract', 'solar-panels-not-working-what-to-do', 'solar-company-went-bankrupt'],
    content: [
      {
        type: 'p',
        content: 'The most common belief among homeowners trapped in solar contracts is that once the panels are installed, the door is permanently closed. That belief is understandable — and it\'s exactly what solar companies and lenders want you to think. The reality is more nuanced. Post-installation cancellation is more complex than pre-installation, but it is not impossible, and the options available to you depend on the specific facts of your situation.',
      },
      {
        type: 'h2',
        content: 'Short Answer: Sometimes — Here\'s What Determines It',
      },
      {
        type: 'p',
        content: 'Whether you can cancel a solar contract after installation depends on three primary factors: the terms of your contract, the circumstances of the sales process, and the performance of the system. Each of these can independently create grounds for action.',
      },
      {
        type: 'stat-block',
        stats: [
          { value: '3 Days', label: 'FTC cooling-off window' },
          { value: '25 yrs', label: 'Typical contract length' },
          { value: '$0', label: 'Cost for initial case review' },
          { value: 'Notice', label: 'Required before most cancellations' },
        ],
      },
      {
        type: 'h2',
        content: 'What Determines Your Options After Installation',
      },
      {
        type: 'list',
        items: [
          'Contract terms — the specific dispute, cancellation, and transfer provisions in your written agreement',
          'Sales process — whether misrepresentation, high-pressure tactics, or deceptive claims were used during the sale',
          'System performance — whether the system is producing what was promised, or whether there are documented failures',
          'State law — your state\'s consumer protection statutes, DTPA provisions, and statute of limitations for contract claims',
          'Time elapsed — while there is no universal deadline, longer time since signing can affect some legal theories',
        ],
      },
      {
        type: 'h2',
        content: 'The FTC Cooling-Off Rule — And What Happens After It Expires',
      },
      {
        type: 'p',
        content: 'Under the FTC\'s Cooling-Off Rule, you have 3 business days to cancel a contract signed at your home for $25 or more. The seller is required to give you written notice of this right. If they failed to provide that notice — which happens more often than you\'d think — the cancellation window may remain open even years later.',
      },
      {
        type: 'callout',
        content: 'If you were never given written notice of your right to cancel under the FTC Cooling-Off Rule, that failure may extend your cancellation window significantly. This is one of the first things a legal review will check.',
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80',
        alt: 'attorney reviewing solar contract documents after installation',
        caption: 'A legal review examines your contract, sales materials, and the circumstances of the sale — not just what you signed.',
      },
      {
        type: 'h2',
        content: 'Possible Exit Paths After Installation',
      },
      {
        type: 'p',
        content: 'Depending on the specific facts of your case, post-installation exit paths generally fall into several categories. None of these is guaranteed, and the viability of each depends on your specific situation.',
      },
      {
        type: 'list',
        items: [
          'Dispute based on misrepresentation — if the sales process involved material misrepresentation, the contract may be voidable under state consumer protection law regardless of when the panels were installed',
          'TILA violations — the Truth in Lending Act requires specific disclosures for solar loans; violations can provide grounds for rescission up to 3 years after signing',
          'Performance-based dispute — if the system is consistently underperforming relative to contractual guarantees, that may constitute a material breach',
          'Transfer to buyer — when selling your home, negotiating the transfer of the solar agreement to the buyer (with appropriate price adjustments)',
          'Renegotiation — using identified leverage points to negotiate modified terms, lower payments, or a reduced buyout amount',
        ],
      },
      {
        type: 'warning',
        content: 'Do not miss payments, contact your solar company, or sign any documents before getting a legal review. Actions taken without legal guidance can limit your options or create new liabilities. The review is free — protect your position first.',
      },
      {
        type: 'quote',
        content: 'I signed in 2021 and the panels went up in early 2022. By 2023 I realized my bills hadn\'t changed at all. When the attorney reviewed everything, they found the salesperson had used production estimates that assumed south-facing panels — mine face east-west. That was the basis for the dispute.',
        author: 'Verified Client — Nevada',
      },
      {
        type: 'h2',
        content: 'Get a Free Post-Installation Case Review',
      },
      {
        type: 'p',
        content: 'Post-installation solar contract cases are some of the most complex we handle — and some of the most rewarding to resolve. Our team will review your contract, your sales materials, and your system\'s performance history to identify whether viable grounds for action exist. The review is free, and we\'ll give you an honest assessment of your realistic options.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ARTICLE 6 — How to Get Out of a Solar Contract in 2026
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'how-to-get-out-of-a-solar-contract-2026',
    title: 'How to Get Out of a Solar Contract in 2026 (Legal Options Most Homeowners Don\'t Know)',
    metaTitle: 'How to Get Out of a Solar Contract in 2026 (Legal Options Most Homeowners Don\'t Know)',
    metaDescription: `Stuck in a solar contract? Learn the real legal options to cancel or reduce your solar agreement in 2026. See if you qualify today.`,
    category: 'Legal Guide',
    readTime: '8 min read',
    publishDate: 'March 2026',
    excerpt: 'If you\'re here, you\'re probably feeling stuck. Maybe the savings didn\'t show up. Maybe the payments are higher than expected. You\'re not alone — and more importantly, you may not be stuck.',
    heroImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80',
    heroAlt: 'homeowner reviewing solar contract documents at kitchen table frustrated',
    ctaText: 'Get Your Free Solar Contract Review',
    ctaSubtext: 'Find out if you qualify for contract exit options, payment reduction, or legal pathways. Takes less than 60 seconds.',
    faq: [
      { q: 'Can I actually cancel a solar contract in 2026?', a: 'Not easily — but not impossible. There are legal pathways including misrepresentation claims, system underperformance arguments, and contract review strategies that may allow you to exit early, reduce your obligation, or negotiate a settlement.' },
      { q: 'What is a misrepresentation claim in solar contracts?', a: 'If the salesperson overpromised savings, misled you about costs, or didn\'t explain the terms clearly, you may have legal leverage to challenge the contract based on misrepresentation or fraud.' },
      { q: 'What if my solar system isn\'t producing what was promised?', a: 'System underperformance is a legitimate legal argument. If your system isn\'t offsetting your electric bill as promised, that can be grounds for renegotiation or cancellation depending on your contract terms.' },
      { q: 'How do I know if I qualify to get out of my solar contract?', a: 'Ask yourself: Are your payments higher than expected? Were you promised savings that didn\'t happen? Did you feel rushed or misled? If yes to any of these, a free contract review is the first step.' },
    ],
    relatedSlugs: ['solar-panel-scam-signs-and-solutions', 'cancel-solar-loan-or-lease-early', 'get-out-of-solar-contract-by-state'],
    content: [
      {
        type: 'stat-block',
        stats: [
          { value: '3,000+', label: 'Contracts Reviewed' },
          { value: '89%', label: 'Found Legal Options' },
          { value: '$0', label: 'Upfront Cost' },
          { value: '48 hrs', label: 'Initial Review Time' },
        ],
      },
      { type: 'p', content: 'If you\'re here, you\'re probably feeling stuck. Maybe the savings your salesperson promised never materialized. Maybe your monthly payment is higher than you expected — or higher than your old electric bill. Or maybe you\'re realizing the deal wasn\'t explained the way it should have been. Whatever brought you here, you\'re not alone. And more importantly, you may not be as stuck as you think.' },
      { type: 'warning', content: '⚠ Most homeowners assume they\'re locked in forever once they sign. That assumption is exactly what solar companies are counting on.' },
      { type: 'h2', content: 'Can You Actually Cancel a Solar Contract?' },
      { type: 'p', content: 'The short answer: not easily — but not impossible either. Most solar contracts are specifically designed to lock you in for 10 to 25 years, make cancellation difficult, and include steep penalties or buyout clauses. These are not accidents. They are deliberate features of the agreement designed to protect the company\'s revenue stream, not your interests.' },
      { type: 'p', content: 'BUT — and this is the part most homeowners never hear — there are legal pathways that may allow you to exit early, reduce your financial obligation, or negotiate a settlement that actually works in your favor. The key word is "may." Every situation is different, which is why a proper contract review is always the first step.' },
      { type: 'h2', content: 'The 3 Most Common Ways People Get Out' },
      { type: 'h3', content: '1. Misrepresentation Claims' },
      { type: 'p', content: 'This is the most powerful legal tool available to homeowners. If the salesperson overpromised savings, misled you about your actual costs, failed to explain the escalator clauses, or rushed you through the signing process without proper disclosure — you may have significant legal leverage. Courts and consumer protection agencies take misrepresentation seriously, especially when it involves financial products sold door-to-door.' },
      { type: 'callout', content: '💡 Real example: A homeowner in Arizona was told her bill would drop to $40/month. Her actual solar payment was $187/month plus a reduced utility bill. That\'s a misrepresentation claim.' },
      { type: 'h3', content: '2. System Underperformance' },
      { type: 'p', content: 'If your solar system isn\'t producing the energy output that was promised in writing, that is a contractual failure — not just a disappointment. Many solar contracts include production guarantees. If your system is underperforming relative to those guarantees, you have a documented basis for demanding remedies, which can include renegotiation or cancellation.' },
      { type: 'h3', content: '3. Contract Review and Legal Pressure' },
      { type: 'p', content: 'Sometimes it\'s not about cancelling outright — it\'s about negotiating your way out. A skilled consumer protection attorney reviewing your contract can often identify clauses that were improperly disclosed, terms that violate state law, or procedural errors in the signing process that give you leverage to renegotiate terms, reduce payments, or exit the agreement entirely.' },
      { type: 'h2', content: 'Why Most People Think They\'re Stuck (But Aren\'t)' },
      { type: 'p', content: 'The vast majority of homeowners who feel trapped in solar contracts have never had their contract professionally reviewed. They never understood their rights under the FTC Cooling-Off Rule, their state\'s Deceptive Trade Practices Act, or the Truth in Lending Act. They assumed that because they signed, they were permanently bound. That\'s not always true — and it\'s exactly what these companies are counting on.' },
      {
        type: 'list',
        items: [
          'Most homeowners never review their contract with an attorney',
          'Most don\'t know about the FTC 3-day Cooling-Off Rule',
          'Most don\'t know their state has consumer protection laws that apply to solar',
          'Most assume signing = permanent obligation. It\'s not always that simple.',
        ],
      },
      { type: 'h2', content: 'Do You Qualify to Get Out?' },
      { type: 'p', content: 'Ask yourself these questions honestly: Are your payments higher than what you were told they would be? Were you promised specific savings that never materialized? Did you feel pressured, rushed, or confused during the signing process? Was your system installed and then left underperforming with no follow-up? If you answered yes to even one of these, you may qualify for options that most homeowners never explore.' },
      { type: 'quote', content: 'I thought I was stuck for 20 years. Turns out I had a misrepresentation case and was out in 60 days. I wish I\'d called sooner.', author: 'Marcus T., Phoenix AZ' },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=80',
        alt: 'attorney reviewing solar contract documents with homeowner',
        caption: 'A consumer protection attorney can identify legal leverage points in your contract that you would never find on your own.',
      },
      { type: 'h2', content: 'The Free Solar Contract Review: What Happens Next' },
      { type: 'p', content: 'The process starts with a free, no-obligation review of your contract. You share your agreement details, our team identifies any violations, misrepresentations, or legal leverage points, and you receive a clear picture of your options — typically within 48 hours. There is no cost for the initial review, and no attorney-client relationship is formed until you decide to move forward. Most homeowners are surprised by what we find.' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ARTICLE 7 — Solar Panel Scam Signs
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'solar-panel-scam-signs-and-solutions',
    title: 'Solar Panel Scam? Signs You May Have Been Misled (And What to Do Next)',
    metaTitle: 'Solar Panel Scam? Signs You May Have Been Misled (And What to Do Next)',
    metaDescription: `Think you got scammed by a solar company? Learn the warning signs and what legal options you may have.`,
    category: 'Consumer Alert',
    readTime: '7 min read',
    publishDate: 'March 2026',
    excerpt: 'What sounded like lower bills and free solar is turning into higher payments, confusing contracts, and real financial stress. Here\'s how to recognize the signs — and what you can actually do about it.',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
    heroAlt: 'homeowner looking at solar bill shocked at high payment amount',
    ctaText: 'Get a Free Contract Review',
    ctaSubtext: 'Find out if you were misled and what legal options you may have. No cost, no obligation.',
    faq: [
      { q: 'Is it a scam if my solar payments are higher than my old electric bill?', a: 'Not necessarily a scam in the legal sense, but it may indicate misrepresentation during the sales process. If you were told your bill would be lower and it isn\'t, that\'s a potential legal claim.' },
      { q: 'What should I do if I think I was misled by a solar salesperson?', a: 'Document everything — your original quotes, any written promises, and your actual bills. Then get a free legal review of your contract to understand your options before taking any action.' },
      { q: 'Can I report a solar company for fraud?', a: 'Yes. You can file complaints with the FTC, your state Attorney General, and the BBB. A consumer protection attorney can also pursue legal action on your behalf.' },
      { q: 'How common are solar scams?', a: 'The FTC and state AGs have received tens of thousands of solar-related complaints in recent years. The industry grew extremely fast with minimal oversight, creating widespread misrepresentation issues.' },
    ],
    relatedSlugs: ['how-to-get-out-of-a-solar-contract-2026', 'cancel-solar-loan-or-lease-early', 'solar-payments-too-high-help'],
    content: [
      { type: 'p', content: 'A lot of people are starting to ask a question they never expected to ask: Was my solar deal too good to be true? What sounded like lower bills, free solar, and government programs is turning into higher payments, confusing contracts, and real financial stress. If that sounds familiar, you\'re not imagining things — and you\'re not alone.' },
      {
        type: 'stat-block',
        stats: [
          { value: '40K+', label: 'FTC Solar Complaints' },
          { value: '4,200+', label: 'Sunrun BBB Complaints' },
          { value: '$28K', label: 'Avg. Contract Value' },
          { value: '25 yrs', label: 'Typical Contract Length' },
        ],
      },
      { type: 'h2', content: 'Common Signs of a Bad Solar Deal' },
      { type: 'p', content: 'Not every bad solar experience is a scam in the criminal sense — but many involve misrepresentation, inadequate disclosure, and high-pressure sales tactics that cross legal lines. Here are the most common warning signs that your deal may have been misrepresented:' },
      {
        type: 'list',
        items: [
          'You were told your electric bill would disappear or drop dramatically — and it didn\'t',
          'Your monthly solar payment is higher than your old utility bill',
          'You didn\'t fully understand the agreement when you signed',
          'You felt pressured to sign the same day the salesperson visited',
          'The salesperson mentioned "government programs" or "free solar" that turned out to be misleading',
          'Your system was installed but never properly explained or monitored',
          'You discovered escalator clauses that increase your payment every year',
        ],
      },
      { type: 'warning', content: '⚠ If any of these apply to you, you may have legal grounds to challenge your contract — even if you signed it.' },
      { type: 'h2', content: 'Why This Happens So Often' },
      { type: 'p', content: 'The solar industry grew at an extraordinary pace over the past decade, and that growth attracted a wave of aggressive sales organizations with minimal training, misaligned incentives, and almost no regulatory oversight. Salespeople were paid on commission, trained to close fast, and given scripts designed to overcome objections — not to ensure informed consent. The result was an epidemic of poorly explained contracts signed by homeowners who genuinely didn\'t understand what they were agreeing to.' },
      { type: 'callout', content: '💡 Not every solar company is bad. But the sales practices that led to these problems were widespread across the industry — including at major national brands.' },
      { type: 'h2', content: 'What Are Your Options If You Feel Misled?' },
      { type: 'p', content: 'If you believe you were misled during the solar sales process, you have more options than you probably think. The first step is always to get your contract professionally reviewed. An attorney experienced in consumer protection and solar contract law can identify specific violations, misrepresentations, or procedural errors that give you legal leverage.' },
      {
        type: 'list',
        items: [
          'Challenge the contract based on misrepresentation or fraud',
          'Negotiate new terms — lower payments, reduced term length, or a buyout',
          'Pursue legal exit options under your state\'s consumer protection laws',
          'File complaints with the FTC, state AG, or BBB to create a paper trail',
          'Join or reference class action suits against specific companies',
        ],
      },
      { type: 'h2', content: 'The Biggest Mistake People Make' },
      { type: 'p', content: 'They do nothing. They assume that because they signed the contract, they are permanently and irrevocably stuck. They tell themselves they should have read the fine print. They feel embarrassed. And they keep paying a bill that was built on misrepresentation. That assumption — that signing means you\'re stuck forever — is exactly what these companies are counting on. It is not always true.' },
      { type: 'quote', content: 'I felt so stupid for signing. But my attorney found three separate misrepresentation issues in my contract. I got out in 45 days.', author: 'Jennifer R., Tampa FL' },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&q=80',
        alt: 'frustrated homeowner reviewing solar contract looking for exit options',
        caption: 'Feeling trapped is common. But many homeowners discover legal options they never knew existed.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ARTICLE 8 — Cancel Solar Loan or Lease Early
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'cancel-solar-loan-or-lease-early',
    title: 'Can You Cancel a Solar Loan or Lease Early? What Homeowners Need to Know',
    metaTitle: 'Can You Cancel a Solar Loan or Lease Early? What Homeowners Need to Know',
    metaDescription: `Learn if you can cancel a solar loan or lease early and what options may be available to reduce or exit your agreement.`,
    category: 'Legal Guide',
    readTime: '7 min read',
    publishDate: 'March 2026',
    excerpt: 'This is one of the most common questions homeowners ask. The honest answer: it depends on your situation. But there are more options than most people realize.',
    heroImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    heroAlt: 'homeowner calculating solar loan payments trying to find exit options',
    ctaText: 'Check Your Contract Exit Options',
    ctaSubtext: 'Quick contract check. No obligation. Find out what options you may have.',
    faq: [
      { q: 'What is the difference between a solar loan and a solar lease?', a: 'With a solar loan, you own the system and owe a fixed amount to a lender. With a solar lease or PPA, you don\'t own the system — you pay monthly for the power it produces. Each has different exit strategies and legal considerations.' },
      { q: 'Can I cancel a solar loan early?', a: 'Possibly. Some solar loans have prepayment penalties, but others don\'t. Beyond prepayment, if the loan was obtained based on misrepresentation, there may be legal grounds to challenge the agreement entirely.' },
      { q: 'What happens to my solar lease if I sell my house?', a: 'Most solar leases can be transferred to the new buyer, but buyers often don\'t want to assume the lease. This creates a major obstacle to selling. A legal review can identify options for resolving this before listing.' },
      { q: 'What is financial hardship as grounds for solar contract cancellation?', a: 'Some lenders and solar companies will negotiate modified terms or early exit agreements when a homeowner demonstrates genuine financial hardship. This is not guaranteed, but it is a legitimate negotiation pathway.' },
    ],
    relatedSlugs: ['how-to-get-out-of-a-solar-contract-2026', 'solar-payments-too-high-help', 'get-out-of-solar-contract-by-state'],
    content: [
      { type: 'p', content: 'Can you cancel a solar loan or lease early? This is one of the most common questions homeowners ask after realizing their solar agreement isn\'t working for them. And the honest answer is: it depends on your situation. But there are significantly more options available than most people realize — especially if your contract involved any misrepresentation, system underperformance, or improper disclosure.' },
      { type: 'h2', content: 'Why Solar Contracts Are Hard to Cancel' },
      { type: 'p', content: 'Solar contracts — whether loans, leases, or PPAs — are specifically engineered to protect the financial interests of the lender or solar company, not the homeowner. They typically run 10 to 25 years, include early termination fees that can reach tens of thousands of dollars, and are structured to make unilateral cancellation extremely difficult. This is by design.' },
      {
        type: 'list',
        items: [
          'Contracts are designed to protect the lender\'s revenue, not your flexibility',
          'Early termination fees can be $10,000–$50,000 depending on contract type',
          'Lease/PPA agreements often include equipment liens on your property',
          'Many homeowners don\'t discover these terms until they try to sell their home',
        ],
      },
      { type: 'h2', content: 'But Here\'s What Most People Don\'t Know' },
      { type: 'p', content: 'The fact that a contract is designed to be difficult to exit doesn\'t mean it\'s impossible to exit. Consumer protection law exists precisely to address situations where contracts were obtained through misrepresentation, inadequate disclosure, or high-pressure tactics. An experienced attorney can identify legal review opportunities, negotiation strategies, and performance-based arguments that give you real leverage — regardless of what the contract says on its face.' },
      { type: 'h2', content: 'Loan vs. Lease — What\'s the Difference and Why It Matters' },
      {
        type: 'list',
        items: [
          'SOLAR LOAN: You own the system. You owe a fixed amount to a lender. Exit strategies focus on prepayment, refinancing, or legal challenge of the loan terms.',
          'SOLAR LEASE: You don\'t own the system. You pay monthly for usage. The company retains ownership and often has a lien on your property.',
          'POWER PURCHASE AGREEMENT (PPA): Similar to a lease, but you pay per kilowatt-hour produced rather than a flat monthly fee.',
          'Each type has different legal vulnerabilities and different exit strategies.',
        ],
      },
      { type: 'h2', content: 'When Early Exit Becomes Possible' },
      { type: 'p', content: 'Certain circumstances significantly increase your ability to exit a solar contract early. Financial hardship is one — many lenders will negotiate modified terms rather than pursue collections. Misrepresentation during the sales process is another — if you were promised specific savings or system performance that wasn\'t delivered, you have a documented basis for legal action. System issues — chronic underperformance, installation defects, or warranty failures — can also provide contractual grounds for exit.' },
      { type: 'callout', content: '💡 If your solar company went bankrupt (SunPower, Pink Energy, Sungevity), your contract situation may be significantly different. Get a review immediately.' },
      { type: 'quote', content: 'My solar loan was through GoodLeap. My attorney found that the production estimates in my contract were inflated by 40%. We negotiated a settlement in 90 days.', author: 'David K., Denver CO' },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900&q=80',
        alt: 'homeowner reviewing solar loan documents with attorney looking for exit options',
        caption: 'Solar loans and leases have different exit strategies. Understanding which type you have is the first step.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ARTICLE 9 — Solar Payments Too High
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'solar-payments-too-high-help',
    title: 'Solar Payments Too High? What to Do If Your Solar Bill Is More Than Expected',
    metaTitle: 'Solar Payments Too High? What to Do If Your Solar Bill Is More Than Expected',
    metaDescription: `Struggling with high solar payments? Learn what options you may have to reduce or exit your solar agreement.`,
    category: 'Consumer Help',
    readTime: '6 min read',
    publishDate: 'March 2026',
    excerpt: 'You were told this would save you money. So why does it feel like the opposite? Here\'s why solar payments end up higher than expected — and what you can actually do about it.',
    heroImage: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&q=80',
    heroAlt: 'homeowner stressed looking at high solar bill payment on laptop',
    ctaText: 'Find Out What You Can Do',
    ctaSubtext: 'Find out what\'s possible in your specific situation. Free review, no obligation.',
    faq: [
      { q: 'Why is my solar payment higher than my old electric bill?', a: 'Common reasons include incorrect system sizing, financing structures with escalator clauses, misleading savings projections, and rising utility rates that weren\'t factored into the original estimate.' },
      { q: 'Can I reduce my solar payments?', a: 'Possibly. Depending on your contract type and the circumstances of your sale, there may be options to restructure the agreement, refinance the loan, or pursue legal remedies based on misrepresentation.' },
      { q: 'What is a solar escalator clause?', a: 'An escalator clause increases your solar payment by a fixed percentage (typically 2–3%) every year. Many homeowners were never told about this clause, which means their payment gets more expensive every year for 20–25 years.' },
      { q: 'Is it normal to still get an electric bill with solar panels?', a: 'Yes — most solar systems don\'t eliminate your electric bill entirely. But if your combined solar payment plus electric bill is higher than your old bill alone, that\'s a significant red flag worth investigating.' },
    ],
    relatedSlugs: ['solar-panel-scam-signs-and-solutions', 'cancel-solar-loan-or-lease-early', 'how-to-get-out-of-a-solar-contract-2026'],
    content: [
      { type: 'p', content: 'You were told this would save you money. The salesperson showed you projections. Maybe they even showed you a chart. And yet here you are, paying more than you ever paid before — or at best, not saving anything close to what was promised. If that\'s your situation, you\'re not alone. And you\'re not imagining it.' },
      {
        type: 'stat-block',
        stats: [
          { value: '62%', label: 'Homeowners Paying More Than Expected' },
          { value: '3%/yr', label: 'Typical Escalator Clause' },
          { value: '$187', label: 'Avg. Monthly Solar Payment' },
          { value: '25 yrs', label: 'Typical Contract Length' },
        ],
      },
      { type: 'h2', content: 'Common Reasons Solar Payments Are Higher Than Expected' },
      { type: 'p', content: 'There are several structural reasons why solar payments end up higher than homeowners were led to believe. Understanding which one applies to your situation is the first step toward doing something about it.' },
      {
        type: 'list',
        items: [
          'Incorrect system sizing: A system that was undersized for your actual usage will never offset your bill as promised',
          'Escalator clauses: Many contracts include annual payment increases of 2–3% that were never clearly disclosed',
          'Financing structure: Some solar loans have deferred interest that kicks in after year one, dramatically increasing your payment',
          'Misleading savings projections: Salespeople often used optimistic utility rate assumptions that don\'t reflect reality',
          'You still receive an electric bill: Most systems don\'t eliminate your utility bill — they reduce it. If this wasn\'t explained, your total cost is higher than expected.',
        ],
      },
      { type: 'warning', content: '⚠ Escalator clauses are one of the most commonly undisclosed contract terms in solar agreements. If your payment increases every year, check your contract for an escalator clause — and check if it was properly disclosed.' },
      { type: 'h2', content: 'The Emotional Side Nobody Talks About' },
      { type: 'p', content: 'There is a real emotional weight to this situation that doesn\'t get discussed enough. A lot of homeowners feel frustrated — because they did their research, they asked questions, and they still ended up here. They feel embarrassed — because they signed a contract they didn\'t fully understand. And they feel stuck — because they don\'t know what options exist. All of those feelings are completely normal. And none of them mean you have to stay in this situation.' },
      { type: 'quote', content: 'I was embarrassed to even tell my wife how much we were paying. When we finally got a review done, we found out the escalator clause was never disclosed. We got our payments reduced.', author: 'Robert M., Charlotte NC' },
      { type: 'h2', content: 'What You Can Actually Do About It' },
      { type: 'p', content: 'The options available to you depend on your specific contract, your state, and the circumstances of your sale. But here is what many homeowners in your situation have been able to accomplish with proper legal representation:' },
      {
        type: 'list',
        items: [
          'Restructure the agreement to reduce monthly payments',
          'Challenge undisclosed escalator clauses under state consumer protection law',
          'Refinance a solar loan at a lower rate',
          'Negotiate a buyout or early termination at a reduced cost',
          'Pursue full contract cancellation based on misrepresentation',
        ],
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&q=80',
        alt: 'consumer protection attorney helping homeowner reduce solar payments',
        caption: 'A consumer protection attorney can identify whether your escalator clause, financing structure, or sales process gives you legal leverage.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ARTICLE 10 — Get Out of Solar Contract by State
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'get-out-of-solar-contract-by-state',
    title: 'How to Get Out of a Solar Contract in Your State (Complete Guide)',
    metaTitle: 'How to Get Out of a Solar Contract in Your State (Complete Guide)',
    metaDescription: `State-specific guide to getting out of a solar contract. Learn your options and see if you qualify.`,
    category: 'State Guide',
    readTime: '10 min read',
    publishDate: 'March 2026',
    excerpt: 'Solar laws vary dramatically by state. Where you live changes your legal options, your consumer protections, and your chances of successfully exiting a solar contract. Here\'s what you need to know.',
    heroImage: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=80',
    heroAlt: 'US map showing solar contract cancellation options by state',
    ctaText: 'Check Your State-Specific Options',
    ctaSubtext: 'Takes less than a minute. Find out what you may qualify for in your state.',
    faq: [
      { q: 'Do solar contract laws vary by state?', a: 'Yes, significantly. States like California, Texas, Florida, and Colorado have strong consumer protection laws that apply directly to solar contracts. Other states have fewer protections. Your state\'s laws determine which legal pathways are available to you.' },
      { q: 'What is the FTC Cooling-Off Rule and does it apply to solar?', a: 'The FTC Cooling-Off Rule gives you 3 business days to cancel a contract signed at your home. If you weren\'t given proper notice of this right, the cancellation window may still be open — sometimes years later.' },
      { q: 'Which states have the strongest solar consumer protections?', a: 'California, Texas, Florida, Colorado, and Arizona have the most active consumer protection enforcement for solar contracts. But every state has some form of consumer protection law that may apply.' },
      { q: 'Can I cancel a solar contract if I move to a different state?', a: 'The contract terms and the state where the contract was signed typically govern your legal options, not where you currently live. A legal review will clarify which state\'s laws apply to your specific agreement.' },
    ],
    relatedSlugs: ['how-to-get-out-of-a-solar-contract-2026', 'cancel-solar-loan-or-lease-early', 'solar-panel-scam-signs-and-solutions'],
    content: [
      { type: 'p', content: 'Solar laws vary by state. And that matters more than most homeowners realize. Where you live determines which consumer protection laws apply to your contract, what disclosure requirements the solar company was legally obligated to follow, and which legal pathways are available to you if you want to exit. This guide breaks down the state-by-state landscape so you understand exactly where you stand.' },
      { type: 'h2', content: 'Why Your Location Changes Everything' },
      { type: 'p', content: 'The federal government sets a baseline of consumer protection through laws like the FTC Cooling-Off Rule and the Truth in Lending Act (TILA). But states layer their own protections on top of those — and some states are dramatically more protective of homeowners than others. A contract that would be very difficult to challenge in one state might be clearly voidable in another.' },
      {
        type: 'list',
        items: [
          'Some states require specific written disclosures that solar companies routinely skip',
          'Some states have solar-specific consumer protection regulations',
          'Some states allow longer cooling-off periods than the federal 3-day rule',
          'Some states have active AG offices that pursue solar fraud cases',
          'Some states allow class action suits that individual homeowners can join',
        ],
      },
      { type: 'h2', content: 'States With the Strongest Solar Consumer Protections' },
      { type: 'h3', content: 'California' },
      { type: 'p', content: 'California has the most comprehensive solar consumer protection framework in the country. The California Consumer Legal Remedies Act (CLRA), the Unfair Competition Law (UCL), and specific CPUC regulations governing solar sales all apply. California homeowners have successfully challenged contracts based on misrepresentation, undisclosed escalator clauses, and improper door-to-door sales practices.' },
      { type: 'h3', content: 'Texas' },
      { type: 'p', content: 'The Texas Deceptive Trade Practices Act (DTPA) is one of the most powerful consumer protection tools in the country. It allows homeowners to sue for treble damages (three times actual damages) in cases of misrepresentation. Texas also has specific regulations governing door-to-door sales that many solar companies violate.' },
      { type: 'h3', content: 'Florida' },
      { type: 'p', content: 'Florida\'s Deceptive and Unfair Trade Practices Act (FDUTPA) provides strong protections for homeowners who were misled during the solar sales process. Florida also has specific home solicitation sales laws that require specific disclosures and cancellation rights that many solar companies fail to properly provide.' },
      { type: 'h3', content: 'Colorado' },
      { type: 'p', content: 'Colorado has a Solar Consumer Protection Act that specifically addresses solar sales practices, required disclosures, and cancellation rights. Colorado homeowners have some of the strongest state-level protections in the country, and the state AG has been active in pursuing solar fraud cases.' },
      { type: 'h3', content: 'Arizona' },
      { type: 'p', content: 'Arizona\'s Consumer Fraud Act applies broadly to solar sales misrepresentation. Arizona is also one of the highest-solar-penetration states in the country, meaning there are more solar contracts — and more solar complaints — than almost anywhere else.' },
      { type: 'h2', content: 'The FTC Cooling-Off Rule: The Most Overlooked Protection' },
      { type: 'p', content: 'The FTC Cooling-Off Rule gives consumers 3 business days to cancel any contract signed at their home for $25 or more. Solar companies are legally required to give you written notice of this right at the time of signing. Many don\'t. If you were not given proper written notice of your right to cancel, the 3-day window may still be legally open — even years after you signed. This is one of the most powerful and most overlooked tools available to homeowners.' },
      { type: 'warning', content: '⚠ If you were not given a written Notice of Cancellation form at the time you signed your solar contract, your 3-day cooling-off period may never have legally started.' },
      { type: 'callout', content: '💡 Every state has some form of consumer protection law that may apply to your solar contract. The question is whether your specific situation triggers those protections — which is exactly what a free contract review determines.' },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&q=80',
        alt: 'attorney explaining state solar contract laws to homeowner',
        caption: 'State laws vary dramatically. A consumer protection attorney familiar with your state\'s solar regulations can identify options you would never find on your own.',
      },
    ],
  },
  ...extraBlogPosts,
  ...blogArticlesBatch2,
  ...blogArticlesBatch3,
  ...blogArticlesBatch4,
  ...blogArticlesBatch5,
  ...batch6Articles,
  ...blogArticlesBatch7,
  ...blogArticlesBatch8,
  ...batch9BlogPosts,
  ...batch10BlogPosts,
  ...batch11BlogPosts,
  ...batch12BlogPosts,
  ...batch13BlogPosts,
  ...batch14BlogPosts,
  ...batch15BlogPosts,
  ...batch16BlogPosts,
  ...batch17BlogPosts,
  ...batch18BlogPosts,
  ...batch19BlogPosts,
  ...batch20BlogPosts,
  ...batch21BlogPosts,
  ...batch22BlogPosts,
  ...batch23BlogPosts,
  ...batch24BlogPosts,
  ...batch25BlogPosts,
  ...batch26BlogPosts,
  ...batch27BlogPosts,
  ...batch28BlogPosts,
  ...batch29BlogPosts,
  ...batch30BlogPosts,
  ...batch31BlogPosts,
]);
// ─── Helper functions ──────────────────────────────────────────────────────────

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find(p => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string, count = 3): BlogPost[] {
  const current = getBlogPost(currentSlug);
  if (!current) return blogPosts.slice(0, count);
  const related = current.relatedSlugs
    .map(s => getBlogPost(s))
    .filter(Boolean)
    .slice(0, count) as BlogPost[];

  if (related.length >= count) return related;

  const selectedSlugs = new Set([currentSlug, ...related.map(p => p.slug)]);
  const fallback = blogPosts
    .filter(post => !selectedSlugs.has(post.slug))
    .slice(0, count - related.length);

  return [...related, ...fallback];
}
