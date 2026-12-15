/**
 * Dump selected blog articles as plain JSON for scan-reopen-candidates.py.
 * Usage: npx tsx scripts/reopen-prep/dump-articles.ts slug1 slug2 ...
 * Read-only: imports the article data and the index-eligibility ledger, writes nothing.
 */
import { blogPosts } from "../../client/src/data/blog";
import { suppressUnverifiedFirstPartyClaims } from "../../shared/contentGovernance";
import eligibility from "../../shared/index-eligibility.json";
import redirects from "../../shared/seo-redirects.json";

const slugs = process.argv.slice(2);
const allSlugs = new Set(blogPosts.map((p) => p.slug));
const redirectSources = new Set<string>();
const walk = (v: unknown) => {
  if (Array.isArray(v)) v.forEach(walk);
  else if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    for (const k of Object.keys(o)) if (k.startsWith("/blog/")) redirectSources.add(k.slice(6).replace(/\/$/, ""));
    Object.values(o).forEach(walk);
  }
};
walk(redirects);

const out = slugs.map((slug) => {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { slug, missing: true };
  const suppressed: string[] = [];
  const check = (t: string | undefined) => {
    if (t && suppressUnverifiedFirstPartyClaims(t) !== t) suppressed.push(t.slice(0, 200));
  };
  post.content.forEach((s: any) => {
    check(s.content);
    (s.items || []).forEach(check);
  });
  post.faq.forEach((f) => { check(f.q); check(f.a); });
  return {
    slug,
    post,
    suppressed,
    allSlugsKnown: [...allSlugs],
    indexableBlogSlugs: eligibility.blogSlugs,
    redirectSources: [...redirectSources],
  };
});
process.stdout.write(JSON.stringify(out));
