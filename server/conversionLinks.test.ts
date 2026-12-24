import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

/**
 * Guards the internal-link pass the owner asked for on 2 Dec 2026: a systematic
 * pass covering article-to-article links and links from articles to the four
 * conversion pages (/free-cancellation-letter, /how-it-works, /calculator,
 * /compare).
 *
 * WHY THIS EXISTS
 * ---------------
 * Measured before the fix, across the 45 indexable blog articles: only 23 had a
 * link to any of the four, and each individual page was reachable from roughly a
 * fifth of the library — /free-cancellation-letter 8, /how-it-works 9,
 * /calculator 10, /compare 8. Twenty-two articles had zero. Those are the four
 * pages that turn a reader into a lead, and half the library did not link to a
 * single one of them.
 *
 * The cause was not a missing candidate list: HUB_LINKS already contained all
 * four. The related-resources list is capped at 12 and the blog_post branch fills
 * it with 5 related articles, 2 cities, the blog hub, 3 rotated hubs and home, so
 * the four conversion pages were competing with twelve other hub links for three
 * slots and usually lost. A dedicated Next Steps block now guarantees them.
 *
 * This test reads the BUILT output, not the source, because the source scan
 * would pass while the served HTML stayed wrong — the shell is generated from
 * source text and the React tree is a separate path.
 *
 * If dist/public is absent the test skips rather than fails, so it cannot block
 * a checkout that has never been built; the build itself is what this protects.
 */
const DIST = resolve(__dirname, "..", "dist", "public");
const ELIGIBILITY = resolve(__dirname, "..", "shared", "index-eligibility.json");

const CONVERSION_PATHS = [
  "/free-cancellation-letter",
  "/how-it-works",
  "/calculator",
  "/compare",
];

function blogSlugs(): string[] {
  const data = JSON.parse(readFileSync(ELIGIBILITY, "utf8"));
  return data.blogSlugs ?? [];
}

const built = existsSync(join(DIST, "index.html"));

describe.skipIf(!built)("conversion links in the built output", () => {
  it("links every indexable article to all four conversion pages", () => {
    const slugs = blogSlugs();
    expect(slugs.length, "the approved indexable blog set should not be empty").toBeGreaterThan(0);

    const missing: string[] = [];
    for (const slug of slugs) {
      const file = join(DIST, "blog", slug, "index.html");
      if (!existsSync(file)) {
        missing.push(`${slug} (not built)`);
        continue;
      }
      const html = readFileSync(file, "utf8");
      const absent = CONVERSION_PATHS.filter((p) => !html.includes(`href="${p}"`));
      if (absent.length) missing.push(`${slug} -> missing ${absent.join(", ")}`);
    }

    expect(
      missing,
      `Indexable articles not linking to every conversion page:\n${missing.join("\n")}`
    ).toEqual([]);
  });

  it("renders the Next Steps block on an article, not just the paths somewhere in the page", () => {
    // The path could appear in a JSON-LD blob or a canonical and still leave a
    // reader with no clickable route, so assert the actual nav markup too.
    const slug = blogSlugs()[0];
    const file = join(DIST, "blog", slug, "index.html");
    expect(existsSync(file), `expected a built page for ${slug}`).toBe(true);
    const html = readFileSync(file, "utf8");
    expect(html).toContain('aria-label="Next steps with Solar Freedom"');
    expect(html).toContain('<h2>Next Steps</h2>');
  });

  it("does not add the Next Steps block to the blog hub", () => {
    // The hub already lists every article and every hub link; a second copy of
    // the same four links would be duplication rather than internal linking.
    const hub = join(DIST, "blog", "index.html");
    if (!existsSync(hub)) return;
    expect(readFileSync(hub, "utf8")).not.toContain('aria-label="Next steps with Solar Freedom"');
  });

  it("keeps the conversion pages out of their own Next Steps list", () => {
    // A page linking to itself is noise; conversionLinksBlock filters urlPath.
    for (const path of CONVERSION_PATHS) {
      const file = join(DIST, path.replace(/^\//, ""), "index.html");
      if (!existsSync(file)) continue;
      const html = readFileSync(file, "utf8");
      const m = html.match(/aria-label="Next steps with Solar Freedom"([\s\S]*?)<\/nav>/);
      if (!m) continue;
      expect(m[1], `${path} should not link to itself in Next Steps`).not.toContain(
        `href="${path}"`
      );
    }
  });
});
