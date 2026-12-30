/**
 * OutcomesSection — what a case review looks at.
 * Replaces outcome-promise cards with a factual review checklist.
 */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const REVIEW_ITEMS = [
  "Your signed agreement and any cancellation notice",
  "What you were told during the sale, compared with the documents",
  "Loan disclosures, fees and payment changes",
  "Service, production and complaint records",
];

const GUIDES = [
  { label: "Sunrun", href: "/blog/sunrun-solar-contract-cancellation-2026" },
  { label: "GoodLeap", href: "/blog/goodleap-solar-loan-cancellation-hidden-fees-2026" },
  { label: "Sunnova", href: "/blog/how-to-cancel-sunnova-solar-contract-2026" },
  { label: "Freedom Forever", href: "/blog/cancel-freedom-forever-contract" },
  { label: "SunPower", href: "/blog/sunpower-bankruptcy-solar-contract" },
  { label: "Blue Raven", href: "/blog/blue-raven-solar-complaints" },
  { label: "ADT Solar", href: "/blog/adt-solar-complaints" },
  { label: "Tesla / SolarCity", href: "/blog/tesla-solar-solarcity-complaints-cancel-2026" },
];

export default function OutcomesSection({ onBookCall }: { onBookCall?: () => void }) {
  return (
    <>
      <section className="py-24 lg:py-32" style={{ background: "oklch(0.10 0.012 265)" }}>
        <div className="container max-w-5xl">
          <Reveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-widest mb-5"
                style={{ background: "oklch(0.72 0.19 50 / 15%)", color: "oklch(0.85 0.19 50)", border: "1px solid oklch(0.72 0.19 50 / 40%)" }}>
                CASE REVIEW
              </div>
              <h2 className="font-display text-white leading-none mb-4" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>
                WHAT A CASE REVIEW
                <br />
                <span style={{ background: "linear-gradient(90deg, oklch(0.85 0.19 50), oklch(0.72 0.19 50))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  LOOKS AT
                </span>
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                A review explains which questions apply to your documents. It cannot promise cancellation, a lower balance or any other result.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-4 mb-12">
            {REVIEW_ITEMS.map((item, index) => (
              <Reveal key={item} delay={index * 0.05}>
                <div className="rounded-2xl p-6 border h-full" style={{ background: "oklch(0.13 0.015 265)", borderColor: "oklch(0.72 0.19 50 / 35%)" }}>
                  <p className="text-gray-200 text-base leading-relaxed">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="text-center">
              <p className="text-gray-400 text-lg mb-6">
                In a free 15-minute call, we look at the documents you have and explain which questions apply. No outcome is guaranteed.
              </p>
              {onBookCall && (
                <button
                  onClick={onBookCall}
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-xl font-black text-black text-lg uppercase tracking-widest transition-all duration-300 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
                  style={{ background: "linear-gradient(135deg, oklch(0.72 0.19 50), oklch(0.60 0.21 40))", boxShadow: "0 0 40px oklch(0.72 0.19 50 / 35%)" }}
                >
                  BOOK MY FREE 15-MINUTE CALL
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28" style={{ background: "oklch(0.12 0.012 265)" }}>
        <div className="container max-w-5xl">
          <Reveal>
            <div className="text-center mb-14">
              <div className="badge-success inline-block mb-4">FEDERAL AND STATE RULES</div>
              <h2 className="font-display text-white mb-3" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                RULES A REVIEW MAY CHECK
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Whether any rule applies depends on where the sale happened, the documents, and the jurisdiction.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              {
                title: "FTC Cooling-Off Rule",
                subtitle: "16 CFR Part 429",
                body: "Certain sales made at home or at a temporary location may have a three-business-day cancellation window, with exclusions. The rule is not a universal solar cancellation right.",
              },
              {
                title: "State consumer protection laws",
                subtitle: "State statutes",
                body: "Some states add longer windows or solar-specific notice rules. The 50-state table lists the period and the statute that was checked.",
              },
              {
                title: "TILA rescission",
                subtitle: "Home-secured loans",
                body: "TILA's right of rescission is separate from the Cooling-Off Rule. It applies only to certain loans secured by the home, and only when the required notices and disclosures are at issue.",
              },
            ].map((shield, i) => (
              <Reveal key={shield.title} delay={i * 0.1}>
                <div className="rounded-2xl p-6 border border-white/10 bg-white/4 h-full">
                  <div className="text-xs font-mono font-bold uppercase tracking-widest mb-1 text-amber-400">
                    {shield.subtitle}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3">{shield.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{shield.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28" style={{ background: "oklch(0.10 0.012 265)" }}>
        <div className="container max-w-5xl">
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="font-display text-white mb-3" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                GUIDES BY COMPANY
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                These guides describe records and questions. They do not decide whether a specific contract can be cancelled.
              </p>
            </div>
          </Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {GUIDES.map((guide) => (
              <a
                key={guide.href}
                href={guide.href}
                className="px-4 py-2 rounded-full border border-white/15 text-sm text-gray-200 hover:border-amber-500/50 hover:text-white"
              >
                {guide.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
