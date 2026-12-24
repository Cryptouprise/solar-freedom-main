import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * Restores fragment navigation on a client-side-routed site.
 *
 * WHY THIS EXISTS
 * ---------------
 * This app is a single-page app routed by wouter. wouter's <Link> calls
 * `event.preventDefault()` and then `history.pushState()`. Per the HTML spec,
 * `pushState` does NOT perform the browser's normal "scroll to fragment"
 * behaviour — only a real document navigation does. So on this site:
 *
 *   - <Link href="/#form">  → URL becomes /#form, but the page does not scroll
 *   - <a href="/#form">     → real navigation → the browser DOES scroll
 *   - cold load of /#form   → the fragment is present before React mounts, and
 *                             the homepage renders its sections asynchronously,
 *                             so the browser's initial scroll attempt can miss
 *
 * Measured 2 Dec 2026 with Playwright at a 390x844 mobile viewport, before this
 * component existed:
 *
 *   cold load of /#form .......... #form was 1402px below the fold — no scroll
 *   <Link> click from /how-it-works  #form was 1197px below the fold — no scroll
 *   plain <a> from the letter page   #form landed flush at 0 — scrolled
 *
 * That matters commercially because the intake form is the conversion event.
 * 19 anchors on the site point at "/#form", including both call-to-action
 * buttons on /free-cancellation-letter, which is the best-converting page on
 * the site. Every one of those clicks previously delivered a visitor to the
 * top of the homepage instead of the form.
 *
 * WHAT IT DOES
 * ------------
 * On mount, on every route change, and on every hashchange, it looks up the
 * element named by the fragment and scrolls it into view. It retries across a
 * few animation frames because the target may be inside a lazy-loaded route
 * (the page components are React.lazy) and because web fonts can shift layout
 * after the first paint.
 *
 * Deliberately scoped:
 *   - No hash in the URL → does nothing. It never hijacks normal navigation.
 *   - Hash present but no matching element → does nothing. Silent no-op rather
 *     than a console error, so a stale link can never break a page.
 *   - Uses scrollIntoView so the target's own `scroll-margin-top` is honoured,
 *     which keeps the fixed 64px navbar from covering the heading.
 *   - Never calls scrollTo(0,0). Scroll-to-top on route change is owned by the
 *     individual page components that already implement it.
 */
export default function HashScroll() {
  const [location] = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    let frame = 0;
    let attempts = 0;
    const MAX_ATTEMPTS = 12;

    const scrollToHash = () => {
      if (cancelled) return;

      const raw = window.location.hash;
      if (!raw || raw === "#") return;

      // decodeURIComponent so a fragment like #caf%C3%A9 resolves correctly,
      // and guard the call: a malformed sequence would otherwise throw and
      // abort the scroll for every subsequent attempt.
      let id = raw.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        /* keep the raw value */
      }

      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ block: "start", behavior: "instant" });
        return;
      }

      // Target not in the DOM yet (lazy route still resolving, or fonts still
      // settling). Retry on the next frame, up to a bounded number of times so
      // a genuinely absent element cannot spin forever.
      attempts += 1;
      if (attempts < MAX_ATTEMPTS) {
        frame = window.requestAnimationFrame(scrollToHash);
      }
    };

    // First attempt after paint, then again once fonts are ready — a late font
    // swap changes section heights, which can move the target after the first
    // successful scroll.
    frame = window.requestAnimationFrame(scrollToHash);
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          attempts = 0;
          scrollToHash();
        }
      });
    }

    window.addEventListener("hashchange", scrollToHash);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", scrollToHash);
    };
    // Re-run when the route changes. wouter does not re-render on a hash-only
    // change, so the hashchange listener above covers that case.
  }, [location]);

  return null;
}
