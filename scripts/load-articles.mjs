#!/usr/bin/env node
/**
 * Load the real parsed article objects instead of regex-guessing TypeScript source.
 *
 * Every previous attempt to count sections, words, images or headings by scanning
 * the .ts files with a regex produced a confidently wrong number at least once:
 * a [a-z-]+ type pattern silently skipped every h2, a slice from one slug to the
 * next ran through neighbouring records when the quote style changed, and a cut at
 * `faq:` wiped bodies because most records declare faq before content.
 *
 * esbuild is already a dependency, so bundle the data module to a temporary ESM
 * file and import it. This yields the same objects the app renders.
 *
 * Usage (as a library):
 *   import { loadArticles } from './load-articles.mjs';
 *   const { posts, bySlug } = await loadArticles();
 *
 * Usage (as a CLI):
 *   node scripts/load-articles.mjs                      # summary table
 *   node scripts/load-articles.mjs <slug>               # one article, section by section
 *   node scripts/load-articles.mjs <slug> --json        # write /tmp/article-<slug>.json
 *   node scripts/load-articles.mjs --audit              # whole-library visual/rhythm audit
 */
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(import.meta.dirname, '..');

export async function loadArticles() {
  const outdir = mkdtempSync(join(tmpdir(), 'articles-'));
  const entry = join(outdir, 'entry.ts');
  writeFileSync(
    entry,
    `export * from ${JSON.stringify(join(ROOT, 'client/src/data/blog.ts'))};\n` +
      readdirSync(join(ROOT, 'client/src/data'))
        .filter(f => /^blog-articles-batch.*\.ts$/.test(f))
        .sort()
        .map(f => `export * from ${JSON.stringify(join(ROOT, 'client/src/data', f))};`)
        .join('\n') + '\n'
  );
  const outfile = join(outdir, 'articles.mjs');
  await build({
    entryPoints: [entry],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'error',
    // React/JSX components may be imported for types only; stub anything unresolved.
    external: ['react', 'react-dom', 'wouter', 'lucide-react'],
  });
  const mod = await import(pathToFileURL(outfile).href);

  // Collect every exported array of post-shaped objects, de-duplicated by slug.
  const bySlug = new Map();
  const collect = value => {
    if (!Array.isArray(value)) return;
    for (const item of value) {
      if (item && typeof item === 'object' && typeof item.slug === 'string' && Array.isArray(item.content)) {
        if (!bySlug.has(item.slug)) bySlug.set(item.slug, item);
      }
    }
  };
  for (const key of Object.keys(mod)) collect(mod[key]);

  return { posts: [...bySlug.values()], bySlug, mod };
}

export function measure(post) {
  const sections = Array.isArray(post.content) ? post.content : [];
  const words = s => (typeof s === 'string' ? s.split(/\s+/).filter(Boolean).length : 0);
  const bodyWords = sections.filter(s => s.type === 'p').reduce((a, s) => a + words(s.content), 0);
  const headings = sections.filter(s => s.type === 'h2' || s.type === 'h3');
  const images = sections.filter(s => s.type === 'image');
  const videos = sections.filter(s => s.type === 'video');
  const stats = sections.filter(s => s.type === 'stat-block');
  const lists = sections.filter(s => s.type === 'list');
  const callouts = sections.filter(s => s.type === 'callout' || s.type === 'warning');

  // Longest consecutive run of body text with no heading, image, list or callout
  // breaking it up — the "wall of text" metric the owner complained about.
  let run = 0;
  let longestRun = 0;
  for (const s of sections) {
    if (s.type === 'p' || s.type === 'quote') {
      run += 1;
      if (run > longestRun) longestRun = run;
    } else if (s.type === 'h2' || s.type === 'h3' || s.type === 'image' || s.type === 'video' ||
               s.type === 'list' || s.type === 'stat-block' || s.type === 'callout' || s.type === 'warning') {
      run = 0;
    }
  }

  const visuals = images.length + videos.length + stats.length;

  return {
    slug: post.slug,
    title: post.title,
    publishDate: post.publishDate,
    sectionCount: sections.length,
    bodyWords,
    headingCount: headings.length,
    h2Count: sections.filter(s => s.type === 'h2').length,
    imageCount: images.length,
    videoCount: videos.length,
    statCount: stats.length,
    listCount: lists.length,
    calloutCount: callouts.length,
    visuals,
    longestParagraphRun: longestRun,
    hasAudio: Boolean(post.audioUrl),
    hasVideoField: Boolean(post.videoUrl),
    faqCount: Array.isArray(post.faq) ? post.faq.length : 0,
    relatedCount: Array.isArray(post.relatedSlugs) ? post.relatedSlugs.length : 0,
    hasFaqSchema: Array.isArray(post.faq) && post.faq.length > 0,
  };
}

// ── CLI ──────────────────────────────────────────────────────────────────────
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const args = process.argv.slice(2);
  const { posts, bySlug } = await loadArticles();

  if (args.includes('--audit')) {
    const rows = posts.map(measure);
    const out = '/tmp/library-audit.json';
    writeFileSync(out, JSON.stringify(rows, null, 2));
    const zero = rows.filter(r => r.visuals === 0);
    const walls = rows.filter(r => r.longestParagraphRun > 3);
    const thin = rows.filter(r => r.bodyWords < 250);
    const fewH2 = rows.filter(r => r.h2Count < 2);
    console.log(`posts: ${rows.length}`);
    console.log(`zero body visuals: ${zero.length}`);
    console.log(`longest paragraph run > 3: ${walls.length}`);
    console.log(`body words < 250: ${thin.length}`);
    console.log(`fewer than 2 h2: ${fewH2.length}`);
    console.log(`with audio: ${rows.filter(r => r.hasAudio).length}`);
    console.log(`with video field: ${rows.filter(r => r.hasVideoField).length}`);
    console.log(`with faq schema: ${rows.filter(r => r.hasFaqSchema).length}`);
    console.log(`wrote ${out}`);
    process.exit(0);
  }

  const slug = args.find(a => !a.startsWith('--'));
  if (!slug) {
    console.log(`posts: ${posts.length}`);
    console.log('pass a slug, or --audit');
    process.exit(0);
  }
  const post = bySlug.get(slug);
  if (!post) {
    console.error(`slug not found: ${slug}`);
    process.exit(2);
  }
  const m = measure(post);

  if (args.includes('--json')) {
    const out = `/tmp/article-${slug}.json`;
    writeFileSync(out, JSON.stringify({ ...m, content: post.content, faq: post.faq, relatedSlugs: post.relatedSlugs }, null, 2));
    console.log(`wrote ${out}`);
  }

  console.log(`# ${post.title}`);
  console.log(`${post.publishDate} | sections=${m.sectionCount} bodyWords=${m.bodyWords} h2=${m.h2Count} h3=${m.headingCount - m.h2Count}`);
  console.log(`images=${m.imageCount} videos=${m.videoCount} stats=${m.statCount} lists=${m.listCount} callouts=${m.calloutCount} visuals=${m.visuals}`);
  console.log(`longestParagraphRun=${m.longestParagraphRun} audio=${m.hasAudio} videoField=${m.hasVideoField} faq=${m.faqCount} related=${m.relatedCount}`);
  console.log('');
  post.content.forEach((s, i) => {
    const bits = [s.type];
    if (typeof s.content === 'string' && s.content.trim()) {
      bits.push(`${s.content.split(/\s+/).filter(Boolean).length}w`);
    }
    if (Array.isArray(s.items)) bits.push(`${s.items.length} items`);
    if (Array.isArray(s.stats)) bits.push(`${s.stats.length} stats`);
    if (s.src) bits.push(`src=${s.src}`);
    const preview = typeof s.content === 'string' && s.content.length > 200 ? s.content.slice(0, 200) + ' …' : (s.content || '');
    console.log(`[${String(i).padStart(2)}] ${bits.join(' | ')}`);
    if (preview && s.type !== 'image') console.log(`     ${preview}`);
  });
}
