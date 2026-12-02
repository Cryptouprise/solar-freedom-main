#!/usr/bin/env node
/**
 * Measure the related-posts blocks the reader actually sees.
 *
 * getRelatedPosts resolves relatedSlugs, drops any that do not exist, and then
 * pads the remainder from the top of the blogPosts array:
 *
 *   const fallback = blogPosts.filter(p => !selectedSlugs.has(p.slug))
 *                             .slice(0, count - related.length);
 *
 * That padding is positional, not topical. If a meaningful share of relatedSlugs
 * entries are dead, the same few articles get promoted into the related block of
 * hundreds of pages. The owner has complained, more than once, that the site
 * keeps showing him the same four or five pages, and this is a mechanism that
 * would produce exactly that.
 *
 * This script replicates the resolver so the count reflects the rendered result,
 * and records for each indexable article whether its related block is genuine or
 * partly filler.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { loadArticles } from './load-articles.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const elig = JSON.parse(readFileSync(join(ROOT, 'shared/index-eligibility.json'), 'utf8'));
const indexable = new Set(elig.blogSlugs);

const { posts, bySlug } = await loadArticles();
const blogPosts = posts; // same array the app iterates

// Replicate getRelatedPosts exactly.
function getRelatedPosts(currentSlug, count = 3) {
  const current = bySlug.get(currentSlug);
  if (!current) return blogPosts.slice(0, count);
  const related = (current.relatedSlugs || [])
    .map(s => bySlug.get(s))
    .filter(Boolean)
    .slice(0, count);
  if (related.length >= count) return related;
  const selectedSlugs = new Set([currentSlug, ...related.map(p => p.slug)]);
  const fallback = blogPosts
    .filter(post => !selectedSlugs.has(post.slug))
    .slice(0, count - related.length);
  return [...related, ...fallback];
}

const appearances = new Map();
const rows = [];
for (const p of posts) {
  if (!indexable.has(p.slug)) continue;
  const declared = (p.relatedSlugs || []).length;
  const resolved = (p.relatedSlugs || []).filter(s => bySlug.has(s)).length;
  const out = getRelatedPosts(p.slug, 3);
  const filler = out.filter(r => !(p.relatedSlugs || []).includes(r.slug));
  rows.push({
    slug: p.slug,
    declared,
    resolved,
    dead: declared - resolved,
    shown: out.map(r => r.slug),
    fillerCount: filler.length,
    filler: filler.map(r => r.slug),
  });
  for (const r of out) {
    if (!appearances.has(r.slug)) appearances.set(r.slug, []);
    appearances.get(r.slug).push(p.slug);
  }
}

writeFileSync('/tmp/related-filler.json', JSON.stringify({ rows, appearances: Object.fromEntries(appearances) }, null, 2));

const totalSlots = rows.length * 3;
const fillerSlots = rows.reduce((a, r) => a + r.fillerCount, 0);
const withFiller = rows.filter(r => r.fillerCount > 0);

console.log(`indexable articles: ${rows.length}`);
console.log(`related slots rendered: ${totalSlots}`);
console.log(`slots filled by positional fallback rather than a chosen link: ${fillerSlots} (${(100 * fillerSlots / totalSlots).toFixed(1)}%)`);
console.log(`articles whose related block is partly or wholly filler: ${withFiller.length}`);
console.log('');

console.log('=== WHICH SLUGS OCCUPY THE MOST RELATED SLOTS ===');
const ranked = [...appearances].sort((a, b) => b[1].length - a[1].length);
for (const [slug, sources] of ranked.slice(0, 15)) {
  const isIndexable = indexable.has(slug) ? '' : '  [NOT INDEXABLE]';
  console.log(`${String(sources.length).padStart(4)}  ${slug}${isIndexable}`);
}
console.log('');
console.log(`distinct slugs that ever appear in a related block: ${ranked.length}`);
const never = [...indexable].filter(s => !appearances.has(s));
console.log(`indexable articles that never appear in any related block: ${never.length}`);
if (never.length) console.log(`  ${never.slice(0, 20).join(', ')}${never.length > 20 ? ' …' : ''}`);
