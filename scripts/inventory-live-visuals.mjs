#!/usr/bin/env node
// Count visuals in the LIVE rendered DOM.
//
// Why this exists: the prerendered HTML shell carries the full article TEXT but
// only the hero image. Body image / stat-block / video sections are rendered by
// React on the client. So counting them in dist/public/*/index.html returns a
// number that matches neither what a customer sees nor what a JS-running
// crawler sees. The live DOM is the only honest measurement.
//
//   node scripts/inventory-live-visuals.mjs [baseUrl] [slug ...]
import { chromium } from 'playwright';
import fs from 'node:fs';

const base = process.argv[2] && process.argv[2].startsWith('http')
  ? process.argv[2]
  : 'http://localhost:3000';
const explicit = process.argv.slice(2).filter(a => !a.startsWith('http'));

const elig = JSON.parse(fs.readFileSync('shared/index-eligibility.json', 'utf8'));
const slugs = explicit.length ? explicit : (elig.blogSlugs || []);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const rows = [];

for (const slug of slugs) {
  const url = `${base}/blog/${slug}`;
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(400);

    const r = await page.evaluate(() => {
      const root = document.querySelector('.article-content')
        || document.querySelector('.article-reading-content')
        || document.querySelector('article')
        || document.querySelector('main');
      if (!root) return { noRoot: true };

      const q = s => root.querySelectorAll(s).length;
      const imgs = [...root.querySelectorAll('img')];
      const broken = imgs.filter(i => i.complete && i.naturalWidth === 0).length;

      // A stat block is any element whose class mentions stat.
      const statEls = [...root.querySelectorAll('[class*="stat" i]')];
      const statBlocks = new Set(statEls.map(e => e.closest('[class*="stat" i]'))).size;

      const h2 = q('h2');
      const ps = [...root.querySelectorAll('p')];
      const words = ps.reduce((s, p) => s + (p.innerText || '').trim().split(/\s+/).filter(Boolean).length, 0);

      // Longest run of consecutive <p> with no heading/list/figure between them.
      let run = 0, best = 0;
      for (const el of root.querySelectorAll('h2,h3,p,ul,ol,figure,blockquote,img,video')) {
        if (el.tagName === 'P') { run++; best = Math.max(best, run); } else { run = 0; }
      }

      return {
        imgs: imgs.length,
        broken,
        figures: q('figure'),
        videos: q('video') + q('iframe'),
        statBlocks,
        h2,
        lists: q('ul') + q('ol'),
        pTags: ps.length,
        words,
        longestRun: best,
        hasAudio: !!document.querySelector('audio'),
        height: document.body.scrollHeight,
      };
    });

    rows.push({ slug, ...r });
    const v = (r.imgs || 0) + (r.videos || 0) + (r.statBlocks || 0);
    console.log(
      (r.noRoot ? 'NOROOT ' : v === 0 ? 'ZERO   ' : '       ') +
      slug.padEnd(50),
      'img=' + String(r.imgs ?? 0).padStart(2),
      'fig=' + String(r.figures ?? 0).padStart(2),
      'vid=' + String(r.videos ?? 0).padStart(2),
      'stat=' + String(r.statBlocks ?? 0).padStart(2),
      'h2=' + String(r.h2 ?? 0).padStart(2),
      'run=' + String(r.longestRun ?? 0).padStart(2),
      'w=' + String(r.words ?? 0).padStart(4),
      'h=' + String(r.height ?? 0).padStart(5),
      r.broken ? 'BROKEN=' + r.broken : '',
      r.hasAudio ? 'AUDIO' : ''
    );
  } catch (e) {
    rows.push({ slug, error: String(e.message).slice(0, 80) });
    console.log('ERROR  ' + slug.padEnd(50) + ' ' + String(e.message).slice(0, 70));
  }
}

await browser.close();

const ok = rows.filter(r => !r.error && !r.noRoot);
const zero = ok.filter(r => (r.imgs || 0) + (r.videos || 0) + (r.statBlocks || 0) === 0);
console.log(`\nmeasured ${ok.length} pages live`);
console.log(`ZERO body visuals: ${zero.length}`);
console.log(`broken images:     ${ok.filter(r => r.broken > 0).length} pages`);
console.log(`with audio player: ${ok.filter(r => r.hasAudio).length}`);
const walls = ok.filter(r => r.longestRun > 3);
console.log(`longest paragraph run > 3: ${walls.length}`);
fs.writeFileSync('/tmp/live-visuals.json', JSON.stringify(rows, null, 1));
