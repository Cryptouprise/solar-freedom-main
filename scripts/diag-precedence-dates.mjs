#!/usr/bin/env node
// Print, for every slug that exists in BOTH the database and the static files,
// the static publishDate and the database updatedAt, and what the precedence
// rule decides. If the rule decides "database wins" for a row I know is stale,
// the boundary is wrong and I need to see the dates to fix it.
import fs from 'node:fs';
import path from 'node:path';
import { shouldUseDbPost, parseWhen, parseStaticPublishedAt } from '../shared/articlePrecedence.ts';

const DATA = 'client/src/data';
const SLUG = /\bslug:\s*["'`]([a-z0-9-]+)["'`]/g;

const staticDates = new Map();
for (const f of fs.readdirSync(DATA).filter(n => /^blog.*\.ts$/.test(n))) {
  const raw = fs.readFileSync(path.join(DATA, f), 'utf8');
  const hits = [...raw.matchAll(SLUG)];
  hits.forEach((m, i) => {
    const end = i + 1 < hits.length ? hits[i + 1].index : raw.length;
    if (staticDates.has(m[1])) return;
    const chunk = raw.slice(m.index, end);
    const pd = /publishDate:\s*["'`]([^"'`]+)["'`]/.exec(chunk);
    staticDates.set(m[1], pd ? pd[1] : null);
  });
}

const dbRows = JSON.parse(fs.readFileSync('/tmp/db-blog-posts.json', 'utf8'));
const elig = JSON.parse(fs.readFileSync('shared/index-eligibility.json', 'utf8'));
const indexable = new Set(elig.blogSlugs || []);

console.log('index?  static publishDate        db updatedAt             rule says   slug');
for (const r of dbRows) {
  const sd = staticDates.get(r.slug);
  if (sd === undefined) continue; // DB-only, no static twin
  const use = shouldUseDbPost({ staticPublishedAt: sd, dbUpdatedAt: r.updatedAt });
  const st = parseStaticPublishedAt(sd);
  const dt = parseWhen(r.updatedAt);
  const gap = st !== null && dt !== null ? Math.round((dt - st) / 86400000) : null;
  console.log(
    (indexable.has(r.slug) ? 'INDEX ' : '      '),
    String(sd).padEnd(24),
    String(r.updatedAt).padEnd(24),
    (use ? 'DB WINS  ' : 'static   ').padEnd(11),
    (gap === null ? '   ?' : String(gap).padStart(4)) + 'd  ' + r.slug
  );
}
