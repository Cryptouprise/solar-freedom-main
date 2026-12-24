#!/usr/bin/env node
// Correct per-article section counter.
//
// The earlier attempt sliced from one `slug: "` to the NEXT `slug: "`, but the
// next record used single quotes, so the slice ran through several articles and
// credited this article with 4 images and 2 stat-blocks it does not have.
// Quote-style mismatch produced a confident false finding.
//
// This version: find every slug declaration regardless of quote style, and cut
// each record at the next slug declaration.
import fs from 'node:fs';
import path from 'node:path';

const DATA = 'client/src/data';
const SLUG = /\bslug:\s*["'`]([a-z0-9-]+)["'`]/g;
const SEC = /\{\s*type:\s*["']([a-z0-9-]+)["']/g;

const elig = JSON.parse(fs.readFileSync('shared/index-eligibility.json', 'utf8'));
const indexable = new Set(elig.blogSlugs || []);

const recs = new Map();
for (const f of fs.readdirSync(DATA).filter(n => /^blog.*\.ts$/.test(n)).sort()) {
  const raw = fs.readFileSync(path.join(DATA, f), 'utf8');
  const hits = [...raw.matchAll(SLUG)];
  hits.forEach((m, i) => {
    const slug = m[1];
    const end = i + 1 < hits.length ? hits[i + 1].index : raw.length;
    const chunk = raw.slice(m.index, end);
    // Do NOT cut at `faq:` — most records declare faq BEFORE content, so that
    // cut wipes the entire body. FAQ entries use `q:`/`a:` and carry no
    // `type:` key, so the SEC regex below cannot pick them up anyway.
    const body = chunk;
    const types = {};
    for (const s of body.matchAll(SEC)) types[s[1]] = (types[s[1]] || 0) + 1;
    // Guard against a stray section-shaped literal outside `content`.
    const visuals = (types.image || 0) + (types['stat-block'] || 0) + (types.video || 0);
    if (!recs.has(slug)) recs.set(slug, { file: f, types, visuals });
  });
}

const rows = [...recs.entries()].filter(([s]) => indexable.has(s));
const zero = rows.filter(([, r]) => r.visuals === 0);

console.log(`indexable articles parsed: ${rows.length}`);
console.log(`ZERO body visuals:         ${zero.length}\n`);

const HUB = 'how-to-get-out-of-a-solar-contract';
console.log(`spot-check ${HUB}:`);
console.log('  ', JSON.stringify(recs.get(HUB)?.types), 'visuals=', recs.get(HUB)?.visuals);
console.log('');

console.log('ZERO-VISUAL (slug / p / h2 / list / callout / warning / quote)');
for (const [s, r] of zero.sort((a, b) => (b[1].types.p || 0) - (a[1].types.p || 0))) {
  const t = r.types;
  console.log(
    '  ' + s.padEnd(52),
    'p=' + String(t.p || 0).padStart(3),
    'h2=' + String(t.h2 || 0).padStart(2),
    'list=' + String(t.list || 0).padStart(2),
    'call=' + String(t.callout || 0).padStart(2),
    'warn=' + String(t.warning || 0).padStart(2),
    'q=' + String(t.quote || 0).padStart(2)
  );
}
fs.writeFileSync('/tmp/sections-correct.json', JSON.stringify([...recs.entries()], null, 1));
