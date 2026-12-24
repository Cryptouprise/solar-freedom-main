import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { blogPosts, getBlogPost } from "../client/src/data/blog";
import { batch9BlogPosts } from "../client/src/data/blog-articles-batch9";

/**
 * Guards the reader journey against dead internal links.
 *
 * WHY THIS EXISTS
 * ---------------
 * `getRelatedPosts` in client/src/data/blog.ts resolves each relatedSlug, drops
 * any that does not exist, and then pads the shortfall from the TOP of the
 * blogPosts array:
 *
 *   const fallback = blogPosts.filter(p => !selectedSlugs.has(p.slug))
 *                             .slice(0, count - related.length);
 *
 * That padding is positional, not topical. So a dead relatedSlug does not show
 * up as a broken link — which is why it survived review. It silently replaces
 * the reader's next step with an unrelated article.
 *
 * Measured 2 Dec 2026 across the 67 indexable articles: 201 related slots were
 * rendered and 13 of them (6.5%) were filled by that fallback.
 * `solar-contract-red-flags-and-scams` alone was declared by 11 articles,
 * including LoanPal, Palmetto and Freedom Forever — three of the brands the
 * owner named as the top commercial priority. `solar-lien-removal` and
 * `selling-house-with-solar` were each declared once. None of the three exists
 * anywhere in the repository, so all 13 slots served an unrelated page.
 *
 * After the fix: 0 dead relatedSlugs, 0 filler slots.
 *
 * This test reads the real exported arrays rather than the source text, so it
 * cannot be fooled by quote style or by a record boundary landing in the wrong
 * place — two failure modes that produced confidently wrong counts earlier in
 * this session.
 */

// Every slug the app can resolve. The blog list merges static and database
// posts, and blogPosts is the static surface that relatedSlugs is authored
// against; getBlogPost is the resolver the renderer actually calls.
function allKnownSlugs(): Set<string> {
  const slugs = new Set<string>();
  for (const p of blogPosts) slugs.add(p.slug);
  for (const p of batch9BlogPosts) slugs.add(p.slug);
  return slugs;
}

describe("relatedSlugs resolve to real articles", () => {
  const known = allKnownSlugs();

  it("every relatedSlug in the static library resolves through getBlogPost", () => {
    const dead: string[] = [];
    for (const post of blogPosts) {
      for (const target of post.relatedSlugs ?? []) {
        if (!known.has(target) || !getBlogPost(target)) {
          dead.push(`${post.slug} -> ${target}`);
        }
      }
    }
    expect(
      dead,
      `these relatedSlugs do not resolve, so the reader's next step is being ` +
        `replaced by positional fallback padding from the top of blogPosts:\n${dead.join("\n")}`
    ).toEqual([]);
  });

  it("the specific slugs that shipped dead stay dead-free", () => {
    // Named individually so a future author who reintroduces one of these gets a
    // failure that explains itself instead of a count.
    const knownBad = [
      "solar-contract-red-flags-and-scams",
      "solar-lien-removal",
      "selling-house-with-solar",
    ];
    const reintroduced: string[] = [];
    for (const post of blogPosts) {
      for (const target of post.relatedSlugs ?? []) {
        if (knownBad.includes(target)) reintroduced.push(`${post.slug} -> ${target}`);
      }
    }
    expect(
      reintroduced,
      `these slugs are not defined anywhere in the repository and must not be ` +
        `linked as related articles:\n${reintroduced.join("\n")}`
    ).toEqual([]);
  });

  it("every indexable article declares at least three related slugs", () => {
    // Three is the count the renderer asks for. Declaring fewer guarantees a
    // positional fallback slot, because getRelatedPosts pads up to `count`.
    const eligibility = JSON.parse(
      readFileSync(join(resolve(__dirname, ".."), "shared", "index-eligibility.json"), "utf8")
    ) as { blogSlugs?: string[] };
    const indexable = new Set(eligibility.blogSlugs ?? []);
    const short: string[] = [];
    for (const post of blogPosts) {
      if (!indexable.has(post.slug)) continue;
      const declared = (post.relatedSlugs ?? []).length;
      if (declared < 3) short.push(`${post.slug} declares ${declared}`);
    }
    expect(
      short,
      `these indexable articles declare fewer than three related slugs, so the ` +
        `related block is padded from the top of the array:\n${short.join("\n")}`
    ).toEqual([]);
  });
});
