#!/usr/bin/env node
// Is the "zero body visuals" problem concentrated on pages nobody visits, or
// does it also hit the pages that already earn impressions? That single
// question decides whether adding visuals is high-value work or busywork.
import fs from 'node:fs';

const secs = new Map(JSON.parse(fs.readFileSync('/tmp/sections-correct.json', 'utf8')));
const elig = JSON.parse(fs.readFileSync('shared/index-eligibility.json', 'utf8'));
const indexable = new Set(elig.blogSlugs || []);

const pq = JSON.parse(fs.readFileSync('/tmp/gsc_pq.json', 'utf8'));
const g = Array.isArray(pq) ? pq : (pq.rows || pq.data || []);
const imp = new Map();
for (const r of g) {
  const page = (r.keys || [])[1] || '';
  const m = page.match(/\/blog\/([^/?#]+)/);
  if (!m) continue;
  const cur = imp.get(m[1]) || { i: 0, c: 0, q: 0 };
  cur.i += Number(r.impressions || 0);
  cur.c += Number(r.clicks || 0);
  cur.q += 1;
  imp.set(m[1], cur);
}

const rows = [...indexable].map(s => {
  const rec = secs.get(s) || { visuals: 0, types: {} };
  const d = imp.get(s) || { i: 0, c: 0, q: 0 };
  return { slug: s, visuals: rec.visuals, p: rec.types.p || 0, h2: rec.types.h2 || 0, imp: d.i, clk: d.c, q: d.q };
});

const totImp = rows.reduce((s, r) => s + r.imp, 0);
const zero = rows.filter(r => r.visuals === 0);
const some = rows.filter(r => r.visuals > 0);

console.log(`total impressions across ${rows.length} indexable articles: ${totImp}\n`);
console.log(`group          n   impressions   %ofImp   clicks   clicks/1k imp`);
for (const [name, grp] of [['HAS visuals', some], ['ZERO visuals', zero]]) {
  const i = grp.reduce((s, r) => s + r.imp, 0);
  const c = grp.reduce((s, r) => s + r.clk, 0);
  console.log(
    name.padEnd(13),
    String(grp.length).padStart(3),
    String(i).padStart(12),
    (100 * i / totImp).toFixed(1).padStart(8) + '%',
    String(c).padStart(8),
    (1000 * c / Math.max(1, i)).toFixed(2).padStart(13)
  );
}

console.log('\n--- the 20 highest-impression articles ---');
console.log('   imp  clk   q  vis  p  h2  slug');
for (const r of rows.sort((a, b) => b.imp - a.imp).slice(0, 20)) {
  console.log(
    String(r.imp).padStart(6), String(r.clk).padStart(4), String(r.q).padStart(3),
    String(r.visuals).padStart(4), String(r.p).padStart(3), String(r.h2).padStart(3),
    ' ' + r.slug + (r.visuals === 0 ? '   <-- ZERO VISUALS' : '')
  );
}

console.log('\n--- zero-visual articles ranked by impressions ---');
for (const r of zero.sort((a, b) => b.imp - a.imp).slice(0, 22)) {
  console.log(String(r.imp).padStart(6), String(r.clk).padStart(4), String(r.q).padStart(3), ' p=' + String(r.p).padStart(3), ' ' + r.slug);
}
