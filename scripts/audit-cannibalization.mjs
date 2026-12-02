#!/usr/bin/env node
/**
 * Find pages on this site that compete for the same query.
 *
 * When two pages target the same entity, Google has to choose which to rank and
 * usually ranks neither as well as one focused page would. That is cannibalization,
 * and it is invisible in a page-level report because each page simply looks weak.
 *
 * This reads the page-query export and groups queries that appear against more
 * than one page, then sums the impressions each page is splitting. It also reports
 * brand entities that have several articles but no impressions on any of them,
 * which is the signature of a stub competing with a stronger page.
 *
 * Input: /tmp/gsc_pq.json  (row shape: keys = [query, pageUrl], clicks, impressions, ctr, position)
 */
import { readFileSync, writeFileSync } from 'node:fs';

const raw = JSON.parse(readFileSync('/tmp/gsc_pq.json', 'utf8'));
const rows = Array.isArray(raw) ? raw : raw.rows || [];

const norm = u => String(u || '').replace('https://breakyoursolarcontract.com', '').replace(/\/$/, '');

// query -> [{page, impressions, clicks, position}]
const byQuery = new Map();
const byPage = new Map();
for (const r of rows) {
  const q = (r.keys?.[0] || '').toLowerCase().trim();
  const page = norm(r.keys?.[1]);
  if (!q || !page) continue;
  if (!byQuery.has(q)) byQuery.set(q, []);
  byQuery.get(q).push({ page, impressions: r.impressions || 0, clicks: r.clicks || 0, position: r.position || 0 });
  if (!byPage.has(page)) byPage.set(page, { impressions: 0, clicks: 0, queries: 0 });
  const p = byPage.get(page);
  p.impressions += r.impressions || 0;
  p.clicks += r.clicks || 0;
  p.queries += 1;
}

// Queries served by more than one page.
const contested = [];
for (const [q, entries] of byQuery) {
  const pages = [...new Set(entries.map(e => e.page))];
  if (pages.length < 2) continue;
  contested.push({
    query: q,
    pages: entries.sort((a, b) => b.impressions - a.impressions),
    totalImpressions: entries.reduce((a, e) => a + e.impressions, 0),
  });
}
contested.sort((a, b) => b.totalImpressions - a.totalImpressions);

console.log(`queries in export: ${byQuery.size}`);
console.log(`queries served by more than one page: ${contested.length}`);
console.log('');

if (contested.length) {
  console.log('=== CONTESTED QUERIES, BY SPLIT IMPRESSIONS ===');
  for (const c of contested.slice(0, 20)) {
    console.log(`\n"${c.query}"  (${c.totalImpressions} impressions split across ${c.pages.length} pages)`);
    for (const p of c.pages) {
      console.log(`   ${String(p.impressions).padStart(4)}i  pos ${p.position.toFixed(1).padStart(5)}  ${p.page}`);
    }
  }
}

// Brand entities with several articles but no impressions on any of them.
const BRANDS = {
  loanpal: ['loanpal'],
  goodleap: ['goodleap'],
  'freedom forever': ['freedom-forever'],
  palmetto: ['palmetto'],
  sunrun: ['sunrun'],
  sunnova: ['sunnova'],
  'pink energy': ['pink-energy'],
  titan: ['titan-solar'],
  momentum: ['momentum-solar'],
  lumio: ['lumio'],
  solaria: ['solaria'],
  verengo: ['verengo'],
  'blue raven': ['blue-raven'],
  sunpower: ['sunpower'],
  tesla: ['tesla-solar'],
  adt: ['adt-solar'],
  vivint: ['vivint'],
};

console.log('\n=== BRAND PAGES: IMPRESSIONS PER ARTICLE ===');
const summary = [];
for (const [brand, needles] of Object.entries(BRANDS)) {
  const pages = [...byPage.keys()].filter(p => needles.some(n => p.includes(n)));
  const total = pages.reduce((a, p) => a + byPage.get(p).impressions, 0);
  const q = rows.filter(r => needles.some(n => (r.keys?.[0] || '').toLowerCase().includes(n)));
  const brandImpr = q.reduce((a, r) => a + (r.impressions || 0), 0);
  summary.push({ brand, pages: pages.length, pageImpressions: total, brandQueryImpressions: brandImpr, queries: q.length });
}
summary.sort((a, b) => b.brandQueryImpressions - a.brandQueryImpressions);
for (const s of summary) {
  const flag = s.brandQueryImpressions > 0 && s.pageImpressions === 0 ? '  <-- demand exists, our pages capture none of it' : '';
  console.log(
    `${s.brand.padEnd(16)} pages=${String(s.pages).padStart(2)}  our-page impressions=${String(s.pageImpressions).padStart(4)}  ` +
    `brand-query impressions=${String(s.brandQueryImpressions).padStart(4)}  queries=${String(s.queries).padStart(3)}${flag}`
  );
}

writeFileSync('/tmp/cannibalization.json', JSON.stringify({ contested, summary }, null, 2));
console.log('\nwrote /tmp/cannibalization.json');
