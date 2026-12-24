#!/usr/bin/env node
/**
 * Whole-library dead relatedSlug report, including noindex articles.
 *
 * The indexable-only audit understated the problem: relatedSlugs is authored on
 * 196 posts, and a dead entry in a noindex post still renders on that page and
 * still gets padded with an unrelated article.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { loadArticles } from './load-articles.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const elig = JSON.parse(readFileSync(join(ROOT, 'shared/index-eligibility.json'), 'utf8'));
const indexable = new Set(elig.blogSlugs);

const { posts, bySlug } = await loadArticles();
const known = new Set(posts.map(p => p.slug));

// Map slug -> source file, so the report points at the line to edit.
const files = readdirSync(join(ROOT, 'client/src/data')).filter(f => f.startsWith('blog') && f.endsWith('.ts'));
const slugFile = new Map();
const SLUG_RE = /\bslug:\s*["'`]([a-z0-9-]+)["'`]/g;
for (const f of files) {
  const src = readFileSync(join(ROOT, 'client/src/data', f), 'utf8');
  SLUG_RE.lastIndex = 0;
  let m;
  while ((m = SLUG_RE.exec(src))) if (!slugFile.has(m[1])) slugFile.set(m[1], f);
}

const dead = [];
for (const p of posts) {
  for (const t of p.relatedSlugs || []) {
    if (known.has(t)) continue;
    dead.push({ source: p.slug, target: t, indexable: indexable.has(p.slug), file: slugFile.get(p.slug) || '?' });
  }
}

console.log(`whole-library dead relatedSlugs: ${dead.length}`);
console.log(`  in indexable articles: ${dead.filter(d => d.indexable).length}`);
console.log(`  in noindex articles:   ${dead.filter(d => !d.indexable).length}`);
console.log('');

const byTarget = new Map();
for (const d of dead) {
  if (!byTarget.has(d.target)) byTarget.set(d.target, []);
  byTarget.get(d.target).push(d);
}
for (const [target, ds] of [...byTarget].sort((a, b) => b[1].length - a[1].length)) {
  console.log(`${target}  (${ds.length} source article(s))`);
  for (const d of ds) {
    console.log(`   ${d.indexable ? 'INDEXABLE' : 'noindex  '}  ${d.source}  [${d.file}]`);
  }
  console.log('');
}
