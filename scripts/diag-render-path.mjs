#!/usr/bin/env node
// Why do 11 articles show ZERO visuals live when the data file clearly has
// image / stat-block sections? And why does blue-raven-solar-complaints render
// 28 consecutive paragraphs with no h2 at all?
//
// Hypothesis to test: the page is rendering a DIFFERENT copy of the article
// than the one in client/src/data — e.g. a stale database row taking precedence
// over the static file. If so, every data-file edit I make to those pages is
// invisible, which would invalidate a whole class of my recent work.
import { chromium } from 'playwright';

const targets = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

for (const slug of targets) {
  await page.goto(`http://localhost:3000/blog/${slug}`, { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForTimeout(600);

  const info = await page.evaluate(() => {
    const pick = sel => {
      const el = document.querySelector(sel);
      return el ? { n: el.querySelectorAll('*').length, h2: el.querySelectorAll('h2').length, p: el.querySelectorAll('p').length, img: el.querySelectorAll('img').length } : null;
    };
    return {
      title: document.title,
      h1: document.querySelector('h1')?.innerText?.slice(0, 90) || null,
      containers: {
        'article-content': pick('.article-content'),
        'article-reading-content': pick('.article-reading-content'),
        article: pick('article'),
        main: pick('main'),
      },
      docH2: document.querySelectorAll('h2').length,
      docP: document.querySelectorAll('p').length,
      docImg: document.querySelectorAll('img').length,
      // Any element carrying a data attribute that hints at the source.
      dataAttrs: [...document.querySelectorAll('[data-source],[data-post-id],[data-article-id],[data-origin]')]
        .slice(0, 4).map(e => e.tagName + ':' + JSON.stringify({ ...e.dataset }).slice(0, 120)),
      // Does the DB-backed marker exist?
      hasDbMarker: !!document.querySelector('[data-from-db],[data-db-post]'),
    };
  });

  console.log('\n=== ' + slug);
  console.log('  title:', info.title.slice(0, 100));
  console.log('  h1   :', info.h1);
  console.log('  doc  : h2=' + info.docH2 + ' p=' + info.docP + ' img=' + info.docImg);
  for (const [k, v] of Object.entries(info.containers)) {
    console.log('  ' + k.padEnd(24), v ? `els=${v.n} h2=${v.h2} p=${v.p} img=${v.img}` : 'ABSENT');
  }
  if (info.dataAttrs.length) console.log('  dataAttrs:', info.dataAttrs.join(' | '));
  if (info.hasDbMarker) console.log('  *** DB-backed marker present ***');
}

await browser.close();
