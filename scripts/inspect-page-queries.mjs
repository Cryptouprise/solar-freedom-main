#!/usr/bin/env node
// Show the full query profile for one or more pages from the GSC export, so we
// can tell a real ranking problem from a real CTR problem. The two need
// completely different fixes and the aggregate page number hides which is which.
//
//   node scripts/inspect-page-queries.mjs <slug> [slug2 ...]
import fs from 'node:fs';

const pq = JSON.parse(fs.readFileSync('/tmp/gsc_pq.json', 'utf8'));
const g = Array.isArray(pq) ? pq : (pq.rows || pq.data || []);

// CTR curve bands, per-query position (never the page average).
const bands = [[1, 3, 0.110], [3, 5, 0.070], [5, 8, 0.025], [8, 12, 0.010], [12, 20, 0.004], [20, 1000, 0.001]];
const expectedCtr = p => (bands.find(([lo, hi]) => p >= lo && p < hi) || [0, 0, 0.001])[2];

for (const slug of process.argv.slice(2)) {
  const rows = g.filter(r => (r.keys?.[1] || '').includes('/blog/' + slug));
  if (!rows.length) { console.log(`\n=== ${slug}: no rows ===`); continue; }

  rows.sort((a, b) => b.impressions - a.impressions);
  const imp = rows.reduce((s, r) => s + r.impressions, 0);
  const clk = rows.reduce((s, r) => s + r.clicks, 0);
  const wpos = rows.reduce((s, r) => s + r.position * r.impressions, 0) / imp;
  const expected = rows.reduce((s, r) => s + r.impressions * expectedCtr(r.position), 0);

  console.log(`\n=== ${slug}`);
  console.log(`    ${imp} impr / ${clk} clicks = ${(100 * clk / imp).toFixed(2)}% CTR / impression-weighted avg pos ${wpos.toFixed(1)}`);
  console.log(`    clicks expected at these positions: ${expected.toFixed(1)}  ->  gap ${(expected - clk).toFixed(1)}`);

  // Split the impressions by whether the position is even eligible to rank.
  const p1 = rows.filter(r => r.position <= 10);
  const p2 = rows.filter(r => r.position > 10);
  const s = a => a.reduce((x, r) => x + r.impressions, 0);
  console.log(`    imp at pos<=10: ${s(p1)} (${p1.length} q)   imp at pos>10: ${s(p2)} (${p2.length} q)`);

  console.log('    top queries by impressions:');
  for (const r of rows.slice(0, 14)) {
    console.log(
      '     ' + String(r.impressions).padStart(5) + 'i',
      String(r.clicks).padStart(3) + 'c',
      'pos ' + r.position.toFixed(1).padStart(5),
      ' ' + (r.keys?.[0] || '').slice(0, 60)
    );
  }
}
