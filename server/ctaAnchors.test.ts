import { describe, expect, it } from "vitest";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

/**
 * Guards the conversion path against fragment anchors that resolve to nothing.
 *
 * WHY THIS EXISTS
 * ---------------
 * Two separate defects were live on this site at once, and each one alone was
 * enough to break the primary call to action.
 *
 * Defect 1 (dead anchor): 13 links pointed at "/#contact" or "/#qualify".
 * Neither id existed on the homepage, which defines only #form, #faq and
 * #how-it-works. Every one of those clicks landed at the top of the homepage
 * instead of the intake form. /free-cancellation-letter carried two of them,
 * including the button directly under the download action.
 *
 * Defect 2 (correct anchor, no scroll): after those 13 were repointed at
 * "/#form", the target existed but the page still did not move. This app routes
 * with wouter, whose <Link> calls event.preventDefault() and then
 * history.pushState(). Per the HTML spec, pushState does not perform the
 * browser's fragment scroll, so a <Link href="/#form"> changes the URL without
 * moving the viewport. Measured 2 Dec 2026 at a 390x844 mobile viewport: the
 * form sat 1197px below the fold after a <Link> click, while a plain <a> to the
 * same fragment scrolled correctly. client/src/components/HashScroll.tsx now
 * performs that scroll for both link types.
 *
 * These tests are static so they run fast and cannot be flaky. They assert the
 * two invariants that a future edit could silently break:
 *
 *   A. every in-app fragment link has a matching id somewhere in the source
 *   B. HashScroll is still mounted in the router
 *
 * A note on what these tests deliberately do NOT do: they do not try to prove
 * the scroll happens. That was verified in a real browser with Playwright
 * (scripts/audit/prove-hash-scroll.mjs) and belongs in a browser test, not a
 * unit test. Asserting scroll behaviour against a DOM stub would pass even if
 * the real browser never moved, which is exactly the false confidence that let
 * defect 2 survive the fix for defect 1.
 */

const ROOT = resolve(__dirname, "..");
const CLIENT_SRC = join(ROOT, "client", "src");

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx|ts)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const SOURCE_FILES = walk(CLIENT_SRC).map((f) => ({
  path: f,
  rel: f.slice(ROOT.length + 1),
  text: readFileSync(f, "utf8"),
}));

/**
 * Strips comments so an assertion tests CODE, not the prose describing it.
 *
 * This is not hypothetical. The first version of this file asserted that
 * HashScroll.tsx does not contain "scrollTo(0,0)" — and it failed immediately,
 * because the component's own explanatory comment contains the sentence
 * "Never calls scrollTo(0,0)". The guard was reading the documentation and
 * reporting it as a defect. That is the same false-positive shape this project
 * has hit repeatedly: a scanner that matches a string without regard to
 * whether it is the thing it means to find.
 */
function stripComments(src: string): string {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, "") // block comments
    .replace(/(^|[^:])\/\/[^\n]*/g, "$1"); // line comments, keeping "://" intact
}

/** Every id="..." declared anywhere in client source. */
const DECLARED_IDS = new Set<string>();
for (const f of SOURCE_FILES) {
  for (const m of f.text.matchAll(/\bid="([^"{}`]+)"/g)) {
    DECLARED_IDS.add(m[1]);
  }
}

/**
 * Every fragment link that points at the CURRENT origin or is bare.
 * "/#form" and "#form" both resolve to the document at "/" plus #form.
 */
const FRAGMENT_LINKS: { rel: string; href: string; target: string }[] = [];
for (const f of SOURCE_FILES) {
  const re = /(?:href|to)="(\/?#[A-Za-z0-9_-]+)"/g;
  for (const m of f.text.matchAll(re)) {
    const href = m[1];
    const target = href.slice(href.indexOf("#") + 1);
    // A bare "#" is a placeholder, not a fragment target.
    if (!target) continue;
    FRAGMENT_LINKS.push({ rel: f.rel, href, target });
  }
}

describe("call-to-action fragment anchors", () => {
  it("has no fragment link pointing at an id that does not exist", () => {
    const orphans = FRAGMENT_LINKS.filter((l) => !DECLARED_IDS.has(l.target));
    const detail = orphans.map((o) => `${o.rel} -> ${o.href} (no id="${o.target}")`).join("\n");
    expect(orphans, `Fragment links with no matching id:\n${detail}`).toEqual([]);
  });

  it("does not reintroduce the two anchors that never existed", () => {
    // #contact and #qualify were the original defects. #qualify does exist, but
    // only on /solar-panel-scam, so a cross-page "/#qualify" is still wrong:
    // it would resolve against the homepage, which has no such id.
    const crossPage = FRAGMENT_LINKS.filter(
      (l) => l.href.startsWith("/#") && (l.target === "contact" || l.target === "qualify")
    );
    const detail = crossPage.map((o) => `${o.rel} -> ${o.href}`).join("\n");
    expect(crossPage, `Cross-page links to a homepage id that does not exist:\n${detail}`).toEqual([]);
  });

  it("keeps the homepage intake form reachable by its documented fragment", () => {
    // The whole point of the fix: "/#form" must resolve, so assert both that
    // the id exists and that callers still point at it.
    const home = SOURCE_FILES.find((f) => f.rel.endsWith("pages/Home.tsx"));
    expect(home, "client/src/pages/Home.tsx should exist").toBeTruthy();
    expect(home!.text).toContain('id="form"');

    const callers = FRAGMENT_LINKS.filter((l) => l.href.endsWith("#form"));
    expect(
      callers.length,
      "at least one CTA should still point at /#form; if this dropped to zero the conversion path was removed"
    ).toBeGreaterThan(0);
  });
});

describe("hash-scroll handler", () => {
  it("is mounted in the router", () => {
    const app = SOURCE_FILES.find((f) => f.rel.endsWith("App.tsx"));
    expect(app, "client/src/App.tsx should exist").toBeTruthy();
    expect(app!.text).toMatch(/import\s+HashScroll\s+from/);
    expect(app!.text).toMatch(/<HashScroll\s*\/>/);
  });

  it("exists and handles both the mount and hashchange cases", () => {
    const path = join(CLIENT_SRC, "components", "HashScroll.tsx");
    expect(existsSync(path), "HashScroll.tsx should exist").toBe(true);
    const text = readFileSync(path, "utf8");
    const code = stripComments(text);
    // Mount/route-change case (the <Link> path) and the same-page case.
    expect(code).toContain("hashchange");
    expect(code).toContain("scrollIntoView");
    // Guard against a future edit that force-scrolls to the top on every route,
    // which would fight the page components that own scroll restoration.
    expect(code).not.toMatch(/scrollTo\(\s*0\s*,\s*0\s*\)/);
  });

  it("declares a bounded retry so a missing target cannot spin forever", () => {
    const code = stripComments(readFileSync(join(CLIENT_SRC, "components", "HashScroll.tsx"), "utf8"));
    expect(code).toMatch(/MAX_ATTEMPTS\s*=\s*\d+/);
    expect(code).toMatch(/attempts\s*<\s*MAX_ATTEMPTS/);
  });
});
