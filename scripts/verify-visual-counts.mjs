#!/usr/bin/env node
// Independent re-count of body visuals per article, deliberately written a
// different way from scripts/audit/duplication-audit.py so the two can disagree.
// When two independent parsers agree, the number is trustworthy. When they
// disagree, one of them is wrong and I need to know which before acting.
//
// Method here: scan the BUILT HTML for each indexable article and count
// <figure>, <img>, <video>, and stat-block markup inside the article body.
// The built page is ground truth — it is what a reader and a crawler see.
import fs from 'node:fs';
import path from 'node:path';

const elig = JSON.parse(fs.readFileSync('shared/index-eligibility.json', 'utf8'));
const slugs = elig.blogSlugs || [];
const DIST = 'dist/public';

const rows = [];
for (const slug of slugs) {
  const p = path.join(DIST, 'blog', slug, 'index.html');
  if (!fs.existsSync(p)) { rows.push({ slug, missing: true }); continue; }
  const html = fs.readFileSync(p, 'utf8');

  // Isolate the article body so nav/footer/related-card images are excluded.
  const start = html.indexOf('article-content');
  if (start < 0) { rows.push({ slug, noBody: true }); continue; }
  const tail = html.slice(start);
  const endRel = tail.search(/data-article-end-cta|id="case-review"/);
  const body = endRel > 0 ? tail.slice(0, endRel) : tail.slice(0, 120000);

  const imgs = (body.match(/<img\b/gi) || []).length;
  const figures = (body.match(/<figure\b/gi) || []).length;
  const videos = (body.match(/<video\b|<iframe\b/gi) || []).length;
  const statBlocks = (body.match(/stat-block|statBlock/gi) || []).length;
  const pTags = (body.match(/<p\b/gi) || []).length;

  rows.push({ slug, imgs, figures, videos, statBlocks, pTags, visuals: imgs + videos + statBlocks });
}

const ok = rows.filter(r => !r.missing && !r.noBody);
const zero = ok.filter(r => r.visuals === 0);

console.log(`indexable slugs:        ${slugs.length}`);
console.log(`built pages found:      ${ok.length}`);
console.log(`missing/no-body:        ${rows.length - ok.length}`);
console.log(`ZERO body visuals:      ${zero.length}  (independent count)`);
console.log(`  of those, with <img>: ${zero.filter(r => r.imgs > 0).length}`);
console.log('');
console.log('slug                                        img  fig  vid  stat   p');
for (const r of zero.sort((a, b) => b.pTags - a.pTags)) {
  console.log(
    '  ' + r.slug.padEnd(44),
    String(r.imgs).padStart(3), String(r.figures).padStart(4),
    String(r.videos).padStart(4), String(r.statBlocks).padStart(5),
    String(r.pTags).padStart(4)
  );
}

const withVis = ok.filter(r => r.visuals > 0);
console.log(`\nWITH body visuals: ${withVis.length}`);
fs.writeFileSync('/tmp/visual-counts-built.json', JSON.stringify(rows, null, 1));
