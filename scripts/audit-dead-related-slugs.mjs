#!/usr/bin/env node
/**
 * Find relatedSlugs entries that resolve to nothing.
 *
 * The article standard records that the Titan article shipped with
 * solar-contract-red-flags-and-scams, which is not defined anywhere in the
 * repository. A dead relatedSlug is a dead link on a live page and, worse, it
 * breaks the reader journey that the whole article standard is built around.
 *
 * Reads real parsed objects, so it cannot be fooled by quote style or by a
 * record boundary landing in the wrong place.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { loadArticles } from './load-articles.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const elig = JSON.parse(readFileSync(join(ROOT, 'shared/index-eligibility.json'), 'utf8'));
const indexable = new Set(elig.blogSlugs);

const { posts, bySlug } = await loadArticles();
const known = new Set(posts.map(p => p.slug));

// Redirect sources are legitimate link targets only if they resolve; a slug that
// appears in the redirect ledger is not an article and must not be linked as one.
let redirectSources = new Set();
try {
  const ledger = JSON.parse(readFileSync(join(ROOT, 'shared/seo-redirects.json'), 'utf8'));
  const entries = Array.isArray(ledger) ? ledger : ledger.redirects || [];
  for (const e of entries) {
    const from = typeof e === 'string' ? e : e.from || e.source;
    if (from) redirectSources.add(String(from).replace(/^\/blog\//, '').replace(/^\//, ''));
  }
} catch { /* ledger absent or different shape */ }

const rows = [];
for (const p of posts) {
  if (!indexable.has(p.slug)) continue;
  for (const target of p.relatedSlugs || []) {
    if (known.has(target)) continue;
    rows.push({
      slug: p.slug,
      target,
      targetIsRedirect: redirectSources.has(target),
    });
  }
}

writeFileSync('/tmp/dead-related-slugs.json', JSON.stringify(rows, null, 2));

if (!rows.length) {
  console.log('no dead relatedSlugs across the indexable set');
} else {
  console.log(`dead relatedSlugs across the indexable set: ${rows.length}`);
  const byTarget = new Map();
  for (const r of rows) {
    if (!byTarget.has(r.target)) byTarget.set(r.target, []);
    byTarget.get(r.target).push(r.slug);
  }
  for (const [target, sources] of [...byTarget].sort((a, b) => b[1].length - a[1].length)) {
    const flag = redirectSources.has(target) ? ' [redirect source, not an article]' : '';
    console.log(`\n  ${target}${flag}`);
    console.log(`    linked from ${sources.length}: ${sources.join(', ')}`);
  }
  console.log('\nwrote /tmp/dead-related-slugs.json');
}
