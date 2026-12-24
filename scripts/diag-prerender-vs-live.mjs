#!/usr/bin/env node
// The built HTML is what a crawler with no JS sees. The live DOM is what a
// customer sees. If those two show DIFFERENT versions of the same article, that
// is a serious problem: the indexed text and the visible text disagree.
//
// For each slug, take a distinctive heading that exists ONLY in the static data
// file, and check for it in (a) the prerendered HTML and (b) the live DOM.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const DATA = 'client/src/data';
const SLUG = /\bslug:\s*["'`]([a-z0-9-]+)["'`]/g;

// Build a map of slug -> the h2 headings declared in the static file.
const staticH2 = new Map();
for (const f of fs.readdirSync(DATA).filter(n => /^blog.*\.ts$/.test(n))) {
  const raw = fs.readFileSync(path.join(DATA, f), 'utf8');
  const hits = [...raw.matchAll(SLUG)];
  hits.forEach((m, i) => {
    const end = i + 1 < hits.length ? hits[i + 1].index : raw.length;
    const chunk = raw.slice(m.index, end);
    const h2s = [...chunk.matchAll(/\{\s*type:\s*["']h2["']\s*,\s*content:\s*(["'`])((?:\\[\s\S]|(?!\1)[\s\S])*?)\1/g)]
      .map(x => x[2].replace(/\\'/g, "'").replace(/\\"/g, '"').trim())
      .filter(s => s.length > 25);
    if (!staticH2.has(m[1])) staticH2.set(m[1], h2s);
  });
}

const slugs = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

for (const slug of slugs) {
  const h2s = staticH2.get(slug) || [];
  const htmlPath = `dist/public/blog/${slug}/index.html`;
  const built = fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath, 'utf8') : '';
  const norm = s => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ');

  await page.goto(`http://localhost:3000/blog/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForTimeout(500);
  const live = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  const liveH2 = await page.evaluate(() => [...document.querySelectorAll('h2')].map(h => h.innerText.trim()));

  const nb = norm(built), nl = norm(live);
  const inBuilt = h2s.filter(h => nb.includes(norm(h)));
  const inLive = h2s.filter(h => nl.includes(norm(h)));

  console.log(`\n=== ${slug}`);
  console.log(`  static file declares ${h2s.length} h2 headings (len>25)`);
  console.log(`  prerendered HTML contains ${inBuilt.length} of them`);
  console.log(`  live DOM        contains ${inLive.length} of them`);
  console.log(`  live DOM h2 count: ${liveH2.length}`);
  console.log(`  built HTML chars ${built.length}   live text chars ${live.length}`);

  if (inBuilt.length > inLive.length) {
    console.log('  *** CRAWLER SEES MORE THAN THE CUSTOMER ***');
    for (const h of h2s.filter(h => nb.includes(norm(h)) && !nl.includes(norm(h))).slice(0, 3)) {
      console.log('      missing live:', h.slice(0, 70));
    }
  }
  if (inLive.length > inBuilt.length) {
    console.log('  *** CUSTOMER SEES MORE THAN THE CRAWLER ***');
    for (const h of h2s.filter(h => !nb.includes(norm(h)) && nl.includes(norm(h))).slice(0, 3)) {
      console.log('      missing built:', h.slice(0, 70));
    }
  }
}

await browser.close();
