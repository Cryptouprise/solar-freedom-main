import { useSeoMeta } from "@/hooks/useSeoMeta";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Link } from "wouter";
import StickyMobileBar from "@/components/StickyMobileBar";
import SocialLinks from "@/components/SocialLinks";
import { BookingButton, LeadCaptureForm } from "@/components/ConversionActions";
import { useSiteConfig } from "@/hooks/useSiteConfig";

/**
 * Contact page — 23 Dec 2026, agent-booking readiness (Dec 23 briefing item 1).
 *
 * Why this page exists: /contact (and every /book, /case-review, /consult,
 * /schedule alias) returned 404, and the React footer's phone and email never
 reached the raw HTML, so crawlers and AI agents had no readable contact path.
 This page is the single canonical contact URL. It states the phone, email,
 hours, and booking path exactly as the pre-rendered contact block on every
 page does, so an agent starting from any entry point sees consistent facts.
 *
 * Chase owns the published phone/email; they come from SITE_CONFIG_DEFAULTS
 * (shared/const.ts) and the footer, not from a new source.
 */
export default function Contact() {
  const { phoneDisplay, phoneHref } = useSiteConfig();
  useSeoMeta({
    title: "Contact Solar Freedom | Free 15-Minute Case Review",
    description:
      "Call or text (904) 921-4971, email info@breakyoursolarcontract.com, or book a free 15-minute solar contract case review online. Mon-Fri 8am-8pm ET.",
    canonical: "https://breakyoursolarcontract.com/contact",
  });

  return (
    <div
      className="min-h-screen"
      style={{
        background: "oklch(0.10 0.01 265)",
        color: "oklch(0.95 0.01 265)",
      }}
    >
      <StickyMobileBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Solar Freedom",
            url: "https://breakyoursolarcontract.com/contact",
            description:
              "Contact Solar Freedom: call or text, email, or book a free 15-minute solar contract case review.",
          }),
        }}
      />

      <nav
        className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 px-6 py-4"
        style={{
          background: "oklch(0.10 0.01 265 / 95%)",
          backdropFilter: "blur(12px)",
        }}
      >
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded bg-amber-500">
            <span className="text-black">⚡</span>
          </div>
          <span className="font-display text-lg text-white">SOLAR FREEDOM</span>
        </Link>
        <Link
          href="/how-it-works"
          className="text-sm text-gray-300 transition-colors hover:text-amber-400"
        >
          How It Works
        </Link>
      </nav>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1
          className="mb-3 text-4xl font-black text-white"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          CONTACT SOLAR FREEDOM
        </h1>
        <p className="mb-10 max-w-2xl leading-relaxed text-zinc-400">
          Three ways to reach us. All of them lead to the same place: a free
          15-minute case review of your solar contract. It is a document review,
          not legal advice, and no outcome is guaranteed.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          <a
            href={phoneHref}
            className="rounded-2xl border border-amber-500/30 bg-zinc-900/70 p-6 transition-all hover:border-amber-500/60"
          >
            <Phone className="mb-3 h-7 w-7 text-amber-500" />
            <div className="mb-1 font-bold text-white">Call or text Grace Silver</div>
            <div className="font-mono text-lg text-amber-400">{phoneDisplay}</div>
            <div className="mt-2 text-xs text-zinc-500">
              Mon–Fri, 8am–8pm ET. Grace is our AI assistant: she gathers the
              basics and books you with a solar advocate. She does not give
              legal advice.
            </div>
          </a>

          <a
            href="mailto:info@breakyoursolarcontract.com"
            className="rounded-2xl border border-amber-500/30 bg-zinc-900/70 p-6 transition-all hover:border-amber-500/60"
          >
            <Mail className="mb-3 h-7 w-7 text-amber-500" />
            <div className="mb-1 font-bold text-white">Email us</div>
            <div className="font-mono text-sm text-amber-400">
              info@breakyoursolarcontract.com
            </div>
            <div className="mt-2 text-xs text-zinc-500">
              Send what you have: the agreement, proposals, texts, bills. We
              reply during business hours.
            </div>
          </a>

          <div className="rounded-2xl border border-amber-500/30 bg-zinc-900/70 p-6">
            <MessageCircle className="mb-3 h-7 w-7 text-amber-500" />
            <div className="mb-1 font-bold text-white">Book online</div>
            <div className="text-sm text-zinc-400">
              Pick a time that suits you — the calendar shows real availability
              in your time zone.
            </div>
            <div className="mt-4">
              <BookingButton path="/contact" placement="hero" label="Pick a time now" />
            </div>
          </div>
        </div>

        <section className="mt-12 rounded-2xl border border-white/10 bg-zinc-900/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-white">
            Prefer we call you?
          </h2>
          <LeadCaptureForm
            formName="contact_page_callback"
            path="/contact"
            placement="hero"
            intent="contact_page"
            heading=""
            subheading="Leave your number and we will reach out. No obligation."
          />
        </section>

        <section className="mt-8 text-sm leading-relaxed text-zinc-500">
          <h2 className="mb-2 text-lg font-bold text-zinc-300">
            What a case review is — and is not
          </h2>
          <p>
            Solar Freedom is not a law firm. A case review is a structured look
            at your documents: what was promised, what was signed, what the
            financing papers say, and what deadlines may still matter. We tell
            you plainly what the papers show. We do not promise cancellations,
            loan reductions, or lien releases, and where a file needs a type of
            review this site does not perform, we say so.
          </p>
        </section>

        <section className="mt-8 text-sm text-zinc-500">
          <Link href="/how-it-works" className="text-amber-400 hover:underline">
            See how the review process works →
          </Link>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-600">
        <SocialLinks />
      </footer>
    </div>
  );
}
