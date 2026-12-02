#!/usr/bin/env node
/**
 * Measure markdown that ships as literal text in the pre-rendered HTML.
 *
 * WHY
 * ---
 * Article body copy is authored in Markdown and converted on the client by
 * normalizeArticleMarkup (shared/articlePresentation.ts), which runs marked.parse.
 * scripts/prerender.assembled.mjs emits section.content straight into <p> tags
 * with no conversion, so the shell served to a client that does not execute
 * JavaScript contains the raw source instead of an anchor.
 *
 * That matters because the audience this library is written for includes answer
 * engines, and the major AI crawlers largely do not execute JavaScript. An
 * internal link that exists only after hydration is not a link to them.
 *
 * Reads built HTML from dist/public. Writes /tmp/raw-markdown-links.json.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadArticles } from '../load-articles.mjs';

const ROOT = resolve(import.meta.dirname, '..', '..');
const DIST = join(ROOT, 'dist/public');
const elig = JSON.parse(readFileSync(join(ROOT, 'shared/index-eligibility.json'), 'utf8'));
const indexable = elig.blogSlugs ?? [];

if (!existsSync(join(DIST, 'blog'))) {
  console.error('dist/public/blog not found — run pnpm build first');
  process.exit(1);
}

// Raw markdown link syntax surviving into the HTML.
const RAW_MD_RE = /\[[^\]]+\]\(\/blog\/[a-z0-9-]+\)/g;
// Real anchors to a blog post, which is what a crawler follows.
const ANCHOR_RE = /<a\b[^>]*href="\/blog\/[a-z0-9-]+"/g;

const { bySlug } = await loadArticles();

const rows = [];
for (const slug of indexable) {
  const file = join(DIST, 'blog', slug, 'index.html');
  if (!existsSync(file)) {
    rows.push({ slug, missing: true });
    continue;
  }
  const html = readFileSync(file, 'utf8');
  // Restrict to the article body so the related-articles block and nav do not
  // inflate the anchor count.
  const bodyStart = html.indexOf('class="article-content"');
  const body = bodyStart === -1 ? html : html.slice(bodyStart);
  const rawMd = (body.match(RAW_MD_RE) || []).length;
  const anchors = (body.match(ANCHOR_RE) || []).length;

  // How many markdown links the source declares, so the gap is attributable.
  const post = bySlug.get(slug);
  let authored = 0;
  for (const section of post?.content ?? []) {
    const texts = [section.content ?? '', ...(section.items ?? [])];
    for (const text of texts) {
      RAW_MD_RE.lastIndex = 0;
      authored += (text.match(RAW_MD_RE) || []).length;
    }
  }
  rows.push({ slug, rawMd, anchors, authored });
}

const withRaw = rows.filter(r => !r.missing && r.rawMd > 0);
const totalRaw = withRaw.reduce((a, r) => a + r.rawMd, 0);
const totalAuthored = rows.reduce((a, r) => a + (r.authored || 0), 0);
const totalAnchors = rows.reduce((a, r) => a + (r.anchors || 0), 0);

writeFileSync('/tmp/raw-markdown-links.json', JSON.stringify(rows, null, 2));

console.log(`indexable articles scanned: ${rows.length}`);
console.log(`articles shipping raw markdown in the body: ${withRaw.length}`);
console.log(`raw markdown link occurrences in built HTML: ${totalRaw}`);
console.log(`markdown links authored in source: ${totalAuthored}`);
console.log(`real anchors inside article bodies: ${totalAnchors}`);
console.log('');
console.log('=== WORST OFFENDERS ===');
for (const r of withRaw.sort((a, b) => b.rawMd - a.rawMd).slice(0, 20)) {
  console.log(`  ${String(r.rawMd).padStart(3)} raw  ${String(r.anchors).padStart(3)} anchor  ${r.slug}`);
}
console.log('wrote /tmp/raw-markdown-links.json');
