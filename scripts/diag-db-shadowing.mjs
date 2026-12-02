#!/usr/bin/env node
// The blogPosts table has 25 rows; the static data files have 196 posts. When a
// slug exists in BOTH, the database row wins at render time — so every edit I
// make to the static file for that slug is invisible on the live page.
//
// This script prints, per DB row: is there a static twin, and how far apart are
// they in size? A large gap on a slug I have been editing is a silent failure.
import fs from 'node:fs';
import path from 'node:path';

// Reuse the corrected parser to get static bodies.
const DATA = 'client/src/data';
const SLUG = /\bslug:\s*["'`]([a-z0-9-]+)["'`]/g;
const staticBodies = new Map();
for (const f of fs.readdirSync(DATA).filter(n => /^blog.*\.ts$/.test(n))) {
  const raw = fs.readFileSync(path.join(DATA, f), 'utf8');
  const hits = [...raw.matchAll(SLUG)];
  hits.forEach((m, i) => {
    const end = i + 1 < hits.length ? hits[i + 1].index : raw.length;
    if (!staticBodies.has(m[1])) staticBodies.set(m[1], { file: f, chars: end - m.index });
  });
}

const dbRows = JSON.parse(fs.readFileSync('/tmp/db-blog-posts.json', 'utf8'));
const elig = JSON.parse(fs.readFileSync('shared/index-eligibility.json', 'utf8'));
const indexable = new Set(elig.blogSlugs || []);

const shadow = [], orphan = [];
for (const r of dbRows) {
  const st = staticBodies.get(r.slug);
  if (st) shadow.push({ ...r, staticChars: st.chars, file: st.file });
  else orphan.push(r);
}

console.log(`DB rows: ${dbRows.length}   static posts: ${staticBodies.size}\n`);

console.log('=== DB ROW SHADOWS A STATIC ARTICLE (DB wins at render time) ===');
console.log('  index?  dbChars  staticChars   ratio   slug');
for (const r of shadow.sort((a, b) => b.len - a.len)) {
  const ratio = (r.len / r.staticChars).toFixed(2);
  console.log(
    '  ' + (indexable.has(r.slug) ? 'INDEX ' : '      '),
    String(r.len).padStart(7),
    String(r.staticChars).padStart(12),
    String(ratio).padStart(8),
    '  ' + r.slug
  );
}

console.log('\n=== DB ROW WITH NO STATIC TWIN (page exists only in the DB) ===');
for (const r of orphan.sort((a, b) => b.len - a.len)) {
  console.log('  ' + (indexable.has(r.slug) ? 'INDEX ' : '      '), String(r.len).padStart(7), ' ' + r.slug);
}

console.log('\n=== INDEXABLE SLUGS WITH NO DB ROW (render from static file) ===');
const dbSlugs = new Set(dbRows.map(r => r.slug));
const staticOnly = [...indexable].filter(s => !dbSlugs.has(s) && staticBodies.has(s));
console.log(`  ${staticOnly.length} of ${indexable.size} indexable articles render from the static file`);
const missingBoth = [...indexable].filter(s => !dbSlugs.has(s) && !staticBodies.has(s));
if (missingBoth.length) console.log('  MISSING FROM BOTH:', missingBoth.join(', '));
