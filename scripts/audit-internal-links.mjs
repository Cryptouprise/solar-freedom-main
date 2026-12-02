#!/usr/bin/env node
/**
 * Measure the internal link graph between indexable articles.
 *
 * Two graphs matter and they are not the same:
 *
 * 1. relatedSlugs - authored links. These determine the related block, which is
 *    the reader's next step.
 * 2. Inline links inside body copy - the markdown-style [text](/blog/slug) links
 *    an author writes mid-paragraph. These are the stronger signal and the ones
 *    an answer engine follows.
 *
 * A page with no inbound link from either is an orphan: no internal PageRank, no
 * reader path in, and much less likely to be recrawled. Measured 2 Dec 2026,
 * how-to-get-out-of-a-solar-contract held 36 of the 201 related slots while 42 of
 * the 67 indexable articles held none.
 *
 * Writes /tmp/internal-links.json.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { loadArticles } from './load-articles.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const elig = JSON.parse(readFileSync(join(ROOT, 'shared/index-eligibility.json'), 'utf8'));
const indexable = new Set(elig.blogSlugs);

const { posts, bySlug } = await loadArticles();
const known = new Set(posts.map(p => p.slug));

// Inline /blog/ links written in body copy.
const INLINE_RE = /\]\(\/blog\/([a-z0-9-]+)\)/g;
// Also catch raw hrefs that appear in some records.
const HREF_RE = /href="\/blog\/([a-z0-9-]+)"/g;

const inboundRelated = new Map();
const inboundInline = new Map();
const outboundRelated = new Map();
const outboundInline = new Map();
const orphans = [];

for (const p of posts) {
  if (!indexable.has(p.slug)) continue;
  const rel = (p.relatedSlugs || []).filter(s => known.has(s));
  outboundRelated.set(p.slug, rel);
  for (const t of rel) {
    if (!inboundRelated.has(t)) inboundRelated.set(t, []);
    inboundRelated.get(t).push(p.slug);
  }

  const inline = new Set();
  for (const s of p.content || []) {
    const text = typeof s.content === 'string' ? s.content : '';
    for (const re of [INLINE_RE, HREF_RE]) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(text))) if (known.has(m[1])) inline.add(m[1]);
    }
    // list items can carry links too
    for (const item of s.items || []) {
      for (const re of [INLINE_RE, HREF_RE]) {
        re.lastIndex = 0;
        let m;
        while ((m = re.exec(item))) if (known.has(m[1])) inline.add(m[1]);
      }
    }
  }
  const inlineArr = [...inline].filter(s => s !== p.slug);
  outboundInline.set(p.slug, inlineArr);
  for (const t of inlineArr) {
    if (!inboundInline.has(t)) inboundInline.set(t, []);
    inboundInline.get(t).push(p.slug);
  }
}

const rows = [...indexable].map(slug => {
  const rIn = inboundRelated.get(slug) || [];
  const iIn = inboundInline.get(slug) || [];
  const total = rIn.length + iIn.length;
  const post = bySlug.get(slug);
  const words = post ? (post.content || []).filter(s => s.type === 'p').reduce((a, s) => a + String(s.content || '').split(/\s+/).filter(Boolean).length, 0) : 0;
  return {
    slug,
    inboundRelated: rIn.length,
    inboundInline: iIn.length,
    inboundTotal: total,
    outboundRelated: (outboundRelated.get(slug) || []).length,
    outboundInline: (outboundInline.get(slug) || []).length,
    bodyWords: words,
    inboundFrom: [...new Set([...rIn, ...iIn])],
  };
}).sort((a, b) => a.inboundTotal - b.inboundTotal || a.bodyWords - b.bodyWords);

writeFileSync('/tmp/internal-links.json', JSON.stringify(rows, null, 2));

const orphanRows = rows.filter(r => r.inboundTotal === 0);
const weak = rows.filter(r => r.inboundTotal === 1);

console.log(`indexable articles: ${rows.length}`);
console.log(`orphans (no inbound related link and no inbound inline link): ${orphanRows.length}`);
console.log(`only one inbound link of any kind: ${weak.length}`);
console.log(`median inbound links: ${rows.map(r => r.inboundTotal).sort((a, b) => a - b)[Math.floor(rows.length / 2)]}`);
console.log('');
console.log('=== LEAST-LINKED ARTICLES ===');
for (const r of rows.slice(0, 25)) {
  console.log(
    `${String(r.inboundTotal).padStart(2)} in (${r.inboundRelated} rel, ${r.inboundInline} inline)  ` +
    `${String(r.outboundInline).padStart(2)} out-inline  ${String(r.bodyWords).padStart(5)}w  ${r.slug}`
  );
}
console.log('');
console.log('=== MOST-LINKED ARTICLES ===');
for (const r of rows.slice(-8).reverse()) {
  console.log(`${String(r.inboundTotal).padStart(2)} in  ${r.slug}`);
}
console.log('');
console.log(`articles with no inline outbound link at all: ${rows.filter(r => r.outboundInline === 0).length}`);
console.log('wrote /tmp/internal-links.json');
