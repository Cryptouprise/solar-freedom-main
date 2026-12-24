#!/usr/bin/env node
// Rank the zero-visual indexable articles by real search demand from the GSC
// page-query export (/tmp/gsc_pq.json). Rows look like:
//   {"keys":["query text","https://.../blog/slug"],"clicks":N,"impressions":N,...}
//
// The point is to spend image/video effort where impressions already exist,
// rather than on the alphabetically convenient page.
import fs from 'node:fs';

const rows = JSON.parse(fs.readFileSync('reports/operator-review/duplication/quality-indexable.json', 'utf8'));
const elig = JSON.parse(fs.readFileSync('shared/index-eligibility.json', 'utf8'));
const slugs = new Set(elig.blogSlugs || []);
const novis = new Set(
  rows.filter(r => slugs.has(r.slug) && r.visuals === 0).map(r => r.slug)
);

const pq = JSON.parse(fs.readFileSync('/tmp/gsc_pq.json', 'utf8'));
const g = Array.isArray(pq) ? pq : (pq.rows || pq.data || []);

const agg = new Map();
for (const r of g) {
  const keys = r.keys || [];
  const page = keys[1] || r.page || '';
  const m = page.match(/\/blog\/([^/?#]+)/);
  if (!m) continue;
  const s = m[1];
  if (!novis.has(s)) continue;
  const cur = agg.get(s) || { imp: 0, clicks: 0, q: 0, best: 999, bestq: '' };
  cur.imp += Number(r.impressions || 0);
  cur.clicks += Number(r.clicks || 0);
  cur.q += 1;
  const pos = Number(r.position || 999);
  if (pos < cur.best) { cur.best = pos; cur.bestq = keys[0] || ''; }
  agg.set(s, cur);
}

const out = [...agg.entries()].sort((a, b) => b[1].imp - a[1].imp);
const zero = [...novis].filter(s => !agg.has(s));

console.log(`zero-visual indexable articles: ${novis.size}`);
console.log(`  ...with GSC page data:        ${out.length}`);
console.log(`  ...with NO GSC impressions:   ${zero.length}\n`);

console.log('RANKED BY IMPRESSIONS (spend effort here first)');
console.log('  imp  clk   q  bestpos  slug  <best query>');
for (const [s, v] of out) {
  console.log(
    String(v.imp).padStart(5),
    String(v.clicks).padStart(4),
    String(v.q).padStart(3),
    v.best.toFixed(1).padStart(6),
    ' ' + s,
    ' <- ' + v.bestq.slice(0, 52)
  );
}

console.log('\nNO IMPRESSIONS AT ALL (lower priority for visuals)');
for (const s of zero) console.log('  ' + s);

fs.writeFileSync(
  '/tmp/zero-visual-ranked.json',
  JSON.stringify({ ranked: out.map(([s, v]) => ({ slug: s, ...v })), zero }, null, 1)
);
console.log('\nwrote /tmp/zero-visual-ranked.json');
