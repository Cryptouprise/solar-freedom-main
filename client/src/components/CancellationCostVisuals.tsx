import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Explainer graphics for ONE article: /blog/solar-contract-cancellation-cost.
 *
 * Added 16 Dec 2026 at the owner's request to make this long article easier to
 * take in without changing any of its words. Every figure, deadline and step
 * drawn here is already written in the article itself; nothing new is claimed.
 * The graphics are inline SVG/HTML with light CSS motion, start animating only
 * when they scroll into view, and show their finished state with no motion when
 * the visitor has asked for reduced motion.
 */

export type CancellationCostGraphicId = 'routes' | 'cooling-off-timeline' | 'cost-pieces' | 'this-week';

const CSS = `
.scc-fig{margin:2.25rem 0;border:1px solid rgba(255,255,255,.10);border-radius:1rem;background:linear-gradient(160deg,#18181b,#111113);padding:1.1rem 1rem 1rem}
@media(min-width:640px){.scc-fig{padding:1.4rem 1.4rem 1.2rem}}
.scc-kicker{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;color:#fbbf24;margin:0 0 .9rem}
.scc-note{margin:.9rem 0 0;font-size:.72rem;line-height:1.5;color:#71717a}
.scc-grid{display:grid;gap:.75rem;grid-template-columns:1fr}
@media(min-width:560px){.scc-grid{grid-template-columns:1fr 1fr}}
.scc-card{border:1px solid rgba(255,255,255,.08);border-radius:.8rem;background:#0d0d0f;padding:.85rem .9rem;display:flex;gap:.8rem;align-items:flex-start;opacity:0;transform:translateY(10px)}
.scc-in .scc-card{animation:scc-rise .55s ease-out forwards;animation-delay:calc(var(--i) * .16s)}
.scc-ico{flex:0 0 auto;width:40px;height:40px;border-radius:.6rem;display:flex;align-items:center;justify-content:center;background:rgba(245,158,11,.12);border:1px solid rgba(245,158,11,.35);color:#fbbf24}
.scc-ico svg{width:22px;height:22px}
.scc-t{display:block;color:#fafafa;font-weight:700;font-size:.98rem;line-height:1.3}
.scc-d{display:block;color:#a1a1aa;font-size:.84rem;line-height:1.45;margin-top:.2rem}
.scc-tl{position:relative;display:grid;gap:1rem;grid-template-columns:1fr;padding-left:1.6rem}
.scc-tl::before{content:"";position:absolute;left:.45rem;top:.4rem;bottom:.4rem;width:3px;border-radius:2px;background:#3f3f46}
.scc-tl-fill{position:absolute;left:.45rem;top:.4rem;bottom:.4rem;width:3px;border-radius:2px;background:linear-gradient(#f59e0b,#fbbf24);transform:scaleY(0);transform-origin:top}
.scc-in .scc-tl-fill{animation:scc-draw-y 2.2s ease-in-out .2s forwards}
@media(min-width:640px){
 .scc-tl{grid-template-columns:repeat(3,1fr);padding-left:0;padding-top:1.7rem;gap:1rem}
 .scc-tl::before{left:8%;right:8%;top:.55rem;bottom:auto;width:auto;height:3px}
 .scc-tl-fill{left:8%;right:8%;top:.55rem;bottom:auto;width:auto;height:3px;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,#f59e0b,#fbbf24)}
 .scc-in .scc-tl-fill{animation-name:scc-draw-x}
}
.scc-step{position:relative;opacity:0;transform:translateY(8px)}
.scc-in .scc-step{animation:scc-rise .5s ease-out forwards;animation-delay:calc(.25s + var(--i) * .7s)}
.scc-dot{position:absolute;left:-1.6rem;top:.25rem;width:1rem;height:1rem;border-radius:50%;background:#0a0a0a;border:3px solid #f59e0b;box-sizing:border-box}
@media(min-width:640px){.scc-dot{left:50%;margin-left:-.5rem;top:-1.7rem}}
.scc-step-in{border:1px solid rgba(255,255,255,.08);border-radius:.8rem;background:#0d0d0f;padding:.8rem .9rem}
@media(min-width:640px){.scc-step-in{text-align:center;min-height:8.2rem}}
.scc-big{display:block;font-family:'Bebas Neue',sans-serif;color:#f59e0b;font-size:1.7rem;line-height:1.05;letter-spacing:.02em}
.scc-eq{display:flex;flex-wrap:wrap;align-items:stretch;gap:.5rem}
.scc-pill{display:flex;align-items:center;gap:.45rem;border-radius:.7rem;padding:.6rem .75rem;font-size:.88rem;line-height:1.3;color:#e4e4e7;background:#0d0d0f;border:1px solid rgba(255,255,255,.10);opacity:0;transform:translateY(8px)}
.scc-in .scc-pill{animation:scc-rise .45s ease-out forwards;animation-delay:calc(var(--i) * .18s)}
.scc-op{display:flex;align-items:center;justify-content:center;min-width:1.6rem;font-weight:900;font-size:1.25rem;color:#fbbf24;opacity:0}
.scc-in .scc-op{animation:scc-fade .4s ease-out forwards;animation-delay:calc(var(--i) * .18s)}
.scc-pill.scc-minus{border-color:rgba(74,222,128,.35);color:#bbf7d0}
.scc-pill.scc-total{border-color:rgba(245,158,11,.55);background:rgba(245,158,11,.12);color:#fde68a;font-weight:700}
.scc-in .scc-pill.scc-total{animation:scc-rise .45s ease-out forwards,scc-pulse 2.4s ease-in-out 1.8s 2;animation-delay:calc(var(--i) * .18s),1.8s}
.scc-list{list-style:none;margin:0;padding:0;display:grid;gap:.55rem}
.scc-li{display:flex;gap:.75rem;align-items:flex-start;border:1px solid rgba(255,255,255,.08);border-radius:.7rem;background:#0d0d0f;padding:.65rem .8rem;opacity:0;transform:translateX(-8px)}
.scc-in .scc-li{animation:scc-slide .45s ease-out forwards;animation-delay:calc(var(--i) * .22s)}
.scc-num{flex:0 0 auto;width:1.6rem;height:1.6rem;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.78rem;font-weight:800;color:#0a0a0a;background:#f59e0b}
.scc-li span.scc-txt{color:#d4d4d8;font-size:.92rem;line-height:1.45;padding-top:.1rem}
/* Mobile legibility (16 Dec 2026, owner feedback from his phone): on phones the
   graphics' descriptions, steps and pills were 13-15px and the labels about 11px,
   which was hard to read without zooming. Below 640px every piece of text in the
   graphics is at least 15-16px, the cost equation stacks into one vertical list,
   and side padding is trimmed so lines are not squeezed. Desktop is unchanged. */
@media (max-width:639.98px){
 .scc-fig{padding:1rem .8rem .95rem}
 .scc-kicker{font-size:.9375rem;letter-spacing:.08em;line-height:1.4;margin-bottom:.85rem}
 .scc-note{font-size:.9375rem;line-height:1.5;color:#a1a1aa}
 .scc-card{padding:.85rem .8rem;gap:.7rem}
 .scc-t{font-size:1.125rem;line-height:1.3}
 .scc-d{font-size:1rem;line-height:1.5;color:#d4d4d8;margin-top:.3rem}
 .scc-tl{padding-left:1.35rem;gap:.85rem}
 .scc-tl::before,.scc-tl-fill{left:.32rem}
 .scc-dot{left:-1.35rem}
 .scc-step-in{padding:.8rem .8rem}
 .scc-big{font-size:1.9rem}
 .scc-eq{flex-direction:column;align-items:stretch;gap:.35rem}
 .scc-pill{font-size:1rem;line-height:1.45;padding:.7rem .85rem;width:100%}
 .scc-op{align-self:flex-start;justify-content:flex-start;padding-left:1rem;font-size:1.5rem;line-height:1;min-width:0}
 .scc-li{padding:.7rem .8rem;gap:.7rem}
 .scc-num{width:1.9rem;height:1.9rem;font-size:.95rem}
 .scc-li span.scc-txt{font-size:1rem;line-height:1.5;color:#e4e4e7;padding-top:.15rem}
}
@keyframes scc-rise{to{opacity:1;transform:none}}
@keyframes scc-slide{to{opacity:1;transform:none}}
@keyframes scc-fade{to{opacity:1}}
@keyframes scc-draw-y{to{transform:scaleY(1)}}
@keyframes scc-draw-x{to{transform:scaleX(1)}}
@keyframes scc-pulse{0%,100%{box-shadow:0 0 0 0 rgba(245,158,11,0)}50%{box-shadow:0 0 0 6px rgba(245,158,11,.18)}}
@media (prefers-reduced-motion:reduce){
 .scc-card,.scc-step,.scc-pill,.scc-op,.scc-li{opacity:1!important;transform:none!important;animation:none!important}
 .scc-tl-fill{transform:none!important;animation:none!important}
}
`;

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setInView(true); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

function Figure({ kicker, note, children, id }: { kicker: string; note?: string; children: ReactNode; id: string }) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <figure ref={ref} className={`scc-fig${inView ? ' scc-in' : ''}`} data-explainer={id} aria-label={kicker}>
      <style>{CSS}</style>
      <figcaption className="scc-kicker">{kicker}</figcaption>
      {children}
      {note && <p className="scc-note">{note}</p>}
    </figure>
  );
}

const v = (i: number) => ({ ['--i' as string]: i } as CSSProperties);

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

function Routes() {
  const cards = [
    { t: 'Cooling-off cancellation', d: 'Covered sales: cancel before midnight of the third business day.', icon: <svg viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M9 2h6" /></svg> },
    { t: 'Loan payoff', d: 'The payoff balance, plus any prepayment charge your loan allows.', icon: <svg viewBox="0 0 24 24" {...stroke}><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h4" /></svg> },
    { t: 'Lease or PPA buyout', d: 'The buyout or early-termination figure from your agreement and the system owner.', icon: <svg viewBox="0 0 24 24" {...stroke}><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M9 20v-6h6v6" /></svg> },
    { t: 'Lien release', d: 'A termination of the fixture filing, plus the county recorder\u2019s recording fees.', icon: <svg viewBox="0 0 24 24" {...stroke}><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M9.5 12h6M9.5 16h6" /></svg> },
  ];
  return (
    <Figure id="routes" kicker="Four routes, four different costs" note="Summary of the routes explained below. General information, not legal advice.">
      <div className="scc-grid">
        {cards.map((c, i) => (
          <div key={c.t} className="scc-card" style={v(i)}>
            <span className="scc-ico" aria-hidden="true">{c.icon}</span>
            <span><span className="scc-t">{c.t}</span><span className="scc-d">{c.d}</span></span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

function CoolingOffTimeline() {
  const steps = [
    { big: 'Day of signing', d: 'The transaction date. Find the "Notice of Right to Cancel" form in your signing packet.' },
    { big: '3rd business day', d: 'A covered buyer can cancel "at any time prior to midnight of the third business day after the date of this transaction."' },
    { big: '10 business days', d: 'After receiving your notice, the seller must refund your payments and act to end any security interest.' },
  ];
  return (
    <Figure id="cooling-off-timeline" kicker="The cooling-off timeline, for covered sales" note="Only if the FTC Cooling-Off Rule covers your sale. Your state may add its own window.">
      <div className="scc-tl">
        <span className="scc-tl-fill" aria-hidden="true" />
        {steps.map((s, i) => (
          <div key={s.big} className="scc-step" style={v(i)}>
            <span className="scc-dot" aria-hidden="true" />
            <div className="scc-step-in"><span className="scc-big">{s.big}</span><span className="scc-d">{s.d}</span></div>
          </div>
        ))}
      </div>
    </Figure>
  );
}

function CostPieces() {
  const items: { kind: 'op' | 'pill'; text: string; cls?: string }[] = [
    { kind: 'pill', text: 'Payoff or buyout figure' },
    { kind: 'op', text: '+' },
    { kind: 'pill', text: 'Early-termination or prepayment charge' },
    { kind: 'op', text: '+' },
    { kind: 'pill', text: 'Equipment removal, if the contract requires it' },
    { kind: 'op', text: '+' },
    { kind: 'pill', text: 'Recording fees for the lien release' },
    { kind: 'op', text: '\u2212' },
    { kind: 'pill', text: 'Anything you are owed back', cls: 'scc-minus' },
    { kind: 'op', text: '=' },
    { kind: 'pill', text: 'Your estimated total', cls: 'scc-total' },
  ];
  return (
    <Figure id="cost-pieces" kicker="Add up the pieces that apply to your route" note="Use the written figures from the company or lender. Not every piece applies to every route.">
      <div className="scc-eq">
        {items.map((it, i) => it.kind === 'op'
          ? <span key={i} className="scc-op" style={v(i)} aria-hidden="true">{it.text}</span>
          : <span key={i} className={`scc-pill ${it.cls ?? ''}`} style={v(i)}>{it.text}</span>)}
      </div>
    </Figure>
  );
}

function ThisWeek() {
  const steps = [
    'Pull your signed contract and financing paperwork: loan, lease or PPA?',
    'Check the date you signed and whether a cancellation notice was in your packet.',
    'Send a written request for the payoff, buyout or termination figure.',
    'Loan: request a payoff statement in writing and find the prepayment statement.',
    'Search your county recorder\u2019s records for any fixture filing.',
    'Write down every figure with its source, then compare routes in the calculator.',
  ];
  return (
    <Figure id="this-week" kicker="This week, at a glance" note="The same six steps as the list below, in short form.">
      <ol className="scc-list">
        {steps.map((s, i) => (
          <li key={s} className="scc-li" style={v(i)}><span className="scc-num" aria-hidden="true">{i + 1}</span><span className="scc-txt">{s}</span></li>
        ))}
      </ol>
    </Figure>
  );
}

export default function CancellationCostGraphic({ id }: { id: CancellationCostGraphicId }) {
  switch (id) {
    case 'routes': return <Routes />;
    case 'cooling-off-timeline': return <CoolingOffTimeline />;
    case 'cost-pieces': return <CostPieces />;
    case 'this-week': return <ThisWeek />;
    default: return null;
  }
}
