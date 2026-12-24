#!/usr/bin/env node
/**
 * Dump one article's sections so it can be inspected without fighting
 * truncated terminal output.
 *
 * Uses the quote-agnostic record boundary rule: a record starts at a slug
 * declaration that may use backticks, single or double quotes. Slicing from
 * one `slug: "` to the next `slug: "` spans into neighbouring records when the
 * next record uses single quotes, so every boundary here is quote-agnostic.
 *
 * Usage: node scripts/dump-article.mjs <slug> [--json]
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DATA_DIR = 'client/src/data';
const slug = process.argv[2];
const asJson = process.argv.includes('--json');
if (!slug) {
  console.error('usage: node scripts/dump-article.mjs <slug> [--json]');
  process.exit(1);
}

const files = readdirSync(DATA_DIR).filter(f => f.startsWith('blog') && f.endsWith('.ts'));
const SLUG_RE = /\bslug:\s*["'`]([a-z0-9-]+)["'`]/g;

let found = null;
let sourceFile = null;
for (const f of files) {
  const src = readFileSync(join(DATA_DIR, f), 'utf8');
  SLUG_RE.lastIndex = 0;
  const marks = [];
  let m;
  while ((m = SLUG_RE.exec(src))) marks.push({ slug: m[1], at: m.index });
  const i = marks.findIndex(x => x.slug === slug);
  if (i === -1) continue;
  const start = marks[i].at;
  const end = i + 1 < marks.length ? marks[i + 1].at : src.length;
  found = src.slice(start, end);
  sourceFile = f;
  break;
}

if (!found) {
  console.error(`slug not found: ${slug}`);
  process.exit(2);
}

// Title / description / dates
const pick = re => (found.match(re) || [])[1];
const title = pick(/title:\s*["'`]([\s\S]*?)["'`],\n/) || '';
const publishDate = pick(/publishDate:\s*["'`]([^"'`]+)["'`]/) || '';
const updatedDate = pick(/updatedDate:\s*["'`]([^"'`]+)["'`]/) || '';
const audioUrl = pick(/audioUrl:\s*["'`]([^"'`]+)["'`]/) || '';
const videoUrl = pick(/videoUrl:\s*["'`]([^"'`]+)["'`]/) || '';

// Sections: the type key must allow digits (h2, h3) — [a-z-]+ silently skips them.
const SECTION_RE = /\{\s*type:\s*["'`]([a-z0-9-]+)["'`]/g;
const sections = [];
let sm;
while ((sm = SECTION_RE.exec(found))) {
  const type = sm[1];
  const after = found.slice(sm.index + sm[0].length);
  const contentMatch = after.match(/content:\s*([\s\S]*?)(?=,\s*\n\s*(?:type:|items:|stats:|src:|author:|verification:|caption:|alt:|poster:|imageCaption:|)\s*[a-z]+:|\n\s*\}\s*,?\s*\n)/);
  let content = contentMatch ? contentMatch[1] : '';
  content = content.replace(/^[`'"]/, '').replace(/[`'"]$/, '').trim();
  const srcMatch = after.match(/src:\s*["'`]([^"'`]+)["'`]/);
  const altMatch = after.match(/alt:\s*["'`]([^"'`]+)["'`]/);
  const itemsMatch = after.match(/items:\s*\[([\s\S]*?)\]/);
  const statsMatch = after.match(/stats:\s*\[([\s\S]*?)\]/);
  sections.push({
    type,
    content,
    chars: content.length,
    words: content ? content.split(/\s+/).filter(Boolean).length : 0,
    src: srcMatch ? srcMatch[1] : undefined,
    alt: altMatch ? altMatch[1] : undefined,
    itemCount: itemsMatch ? (itemsMatch[1].match(/["'`]/g) || []).length / 2 : undefined,
    statCount: statsMatch ? (statsMatch[1].match(/value:/g) || []).length : undefined,
  });
}

const totalWords = sections.reduce((a, s) => a + (s.type === 'p' ? s.words : 0), 0);
const headingCount = sections.filter(s => s.type === 'h2' || s.type === 'h3').length;
const imageCount = sections.filter(s => s.type === 'image').length;

const report = {
  slug,
  sourceFile,
  title,
  publishDate,
  updatedDate,
  audioUrl: audioUrl || '(none)',
  videoUrl: videoUrl || '(none)',
  sectionCount: sections.length,
  bodyWords: totalWords,
  headingCount,
  imageCount,
  sections,
};

if (asJson) {
  const out = `/tmp/article-${slug}.json`;
  writeFileSync(out, JSON.stringify(report, null, 2));
  console.log(`wrote ${out}`);
  console.log(`sections=${sections.length} bodyWords=${totalWords} headings=${headingCount} images=${imageCount}`);
  console.log(`audio=${report.audioUrl} video=${report.videoUrl}`);
} else {
  console.log(`# ${title}`);
  console.log(`${sourceFile} | ${publishDate} | sections=${sections.length} bodyWords=${totalWords} headings=${headingCount} images=${imageCount}`);
  console.log(`audio=${report.audioUrl}  video=${report.videoUrl}`);
  console.log('');
  sections.forEach((s, i) => {
    const meta = [
      s.type,
      s.words ? `${s.words}w` : null,
      s.itemCount ? `${s.itemCount} items` : null,
      s.statCount ? `${s.statCount} stats` : null,
      s.src ? `src=${s.src}` : null,
    ].filter(Boolean).join(' | ');
    const preview = s.content.length > 220 ? s.content.slice(0, 220) + ' …' : s.content;
    console.log(`[${String(i).padStart(2)}] ${meta}`);
    if (preview) console.log(`     ${preview}`);
  });
}
