#!/usr/bin/env node
/**
 * Visual and rhythm audit restricted to the indexable blog set.
 *
 * Reads real parsed article objects via load-articles.mjs and intersects them
 * with shared/index-eligibility.json, so the numbers describe only the pages
 * Google can actually rank. Whole-library counts are misleading here: 129 of the
 * 196 posts are deliberately noindex.
 *
 * Writes /tmp/indexable-visuals.json and prints a ranked worklist.
 */
import { writeFileSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { loadArticles, measure } from './load-articles.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const elig = JSON.parse(readFileSync(join(ROOT, 'shared/index-eligibility.json'), 'utf8'));
const indexable = new Set(elig.blogSlugs);

const { posts } = await loadArticles();
const rows = posts
  .filter(p => indexable.has(p.slug))
  .map(measure)
  .sort((a, b) => b.bodyWords - a.bodyWords);

const missing = [...indexable].filter(s => !posts.some(p => p.slug === s));

writeFileSync('/tmp/indexable-visuals.json', JSON.stringify(rows, null, 2));

const zeroVisual = rows.filter(r => r.visuals === 0);
const walls = rows.filter(r => r.longestParagraphRun > 3);
const thin = rows.filter(r => r.bodyWords < 250);
const fewH2 = rows.filter(r => r.h2Count < 2);
const noFaq = rows.filter(r => !r.hasFaqSchema);

console.log(`indexable blog articles: ${rows.length} (eligibility list says ${indexable.size})`);
if (missing.length) console.log(`in eligibility list but not found as posts: ${missing.join(', ')}`);
console.log('');
console.log(`zero body visuals (image/video/stat-block): ${zeroVisual.length}`);
console.log(`longest paragraph run > 3: ${walls.length}`);
console.log(`body words < 250: ${thin.length}`);
console.log(`fewer than 2 h2: ${fewH2.length}`);
console.log(`no faq schema: ${noFaq.length}`);
console.log(`with audio: ${rows.filter(r => r.hasAudio).length}`);
console.log(`with video field: ${rows.filter(r => r.hasVideoField).length}`);
console.log('');

const demand = (() => {
  try {
    const raw = JSON.parse(readFileSync('/tmp/zero-visual-ranked.json', 'utf8'));
    return Array.isArray(raw) ? raw : raw.ranked || [];
  } catch {
    return null;
  }
})();
const impr = new Map();
if (demand) {
  for (const d of demand) {
    const slug = d.slug || d.page?.split('/blog/')[1];
    if (slug) impr.set(slug, d.imp ?? d.impressions ?? 0);
  }
}

// Cross-check against the live DOM reading, which is a different measurement of
// the same thing. A gap between the two is itself a finding: the live page can
// only disagree with the source if something other than the source is rendering.
let live = null;
try {
  live = JSON.parse(readFileSync('/tmp/live-visuals.json', 'utf8'));
} catch { /* not available */ }
if (Array.isArray(live)) {
  const liveBySlug = new Map(live.map(r => [r.slug, r]));
  const disagreements = [];
  for (const r of rows) {
    const l = liveBySlug.get(r.slug);
    if (!l) continue;
    const sourceVisual = r.visuals > 0;
    const liveVisual = (l.imgs || 0) > 0 || (l.videos || 0) > 0 || (l.statBlocks || 0) > 0;
    if (sourceVisual !== liveVisual) {
      disagreements.push({ slug: r.slug, sourceVisuals: r.visuals, liveImgs: l.imgs, liveVideos: l.videos, liveStats: l.statBlocks });
    }
  }
  if (disagreements.length) {
    console.log(`source and live DOM disagree on visuals for ${disagreements.length} article(s):`);
    for (const d of disagreements) {
      console.log(`  ${d.slug}: source visuals=${d.sourceVisuals} but live imgs=${d.liveImgs} videos=${d.liveVideos} stats=${d.liveStats}`);
    }
    console.log('');
  } else {
    console.log('source and live DOM agree on which articles have body visuals');
    console.log('');
  }
}

console.log('=== ZERO-VISUAL ARTICLES, BY GSC IMPRESSIONS ===');
const ranked = zeroVisual
  .map(r => ({ ...r, impressions: impr.get(r.slug) ?? null }))
  .sort((a, b) => (b.impressions ?? -1) - (a.impressions ?? -1));
for (const r of ranked.slice(0, 25)) {
  const i = r.impressions === null ? '  ?' : String(r.impressions).padStart(4);
  console.log(`${i}i  run=${String(r.longestParagraphRun).padStart(2)}  ${String(r.bodyWords).padStart(5)}w  h2=${String(r.h2Count).padStart(2)}  ${r.slug}`);
}
console.log(`... ${Math.max(0, ranked.length - 25)} more with no measured impressions`);

console.log('');
console.log('=== THIN (<250 words) ===');
for (const r of thin) console.log(`${String(r.bodyWords).padStart(4)}w  ${r.slug}`);

console.log('');
console.log('=== FEW H2 (<2) ===');
for (const r of fewH2) console.log(`h2=${r.h2Count}  ${r.slug}`);
