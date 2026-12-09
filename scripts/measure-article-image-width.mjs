/**
 * Measures the real on-screen width of an in-body article image.
 *
 * WHY THIS EXISTS
 * ---------------
 * scripts/render-infographic.mjs prints a "smallest text renders at Npx" line,
 * and that line is wrong by exactly the device scale factor. Its formula is
 *
 *     smallest * 768 / px        where px = CSS width * deviceScaleFactor
 *
 * but the scale cancels: a font of f CSS px in an 800 CSS px design renders at
 * f * scale device px inside a PNG that is 800 * scale px wide, and when that
 * PNG is displayed at D CSS px the text lands at
 *
 *     f * scale * D / (800 * scale)  =  f * D / 800
 *
 * so the correct divisor is the CSS width (800), not the device width (1600).
 * Using 1600 halves the reported figure, which makes a readable infographic look
 * unreadable — the same class of error as reporting a metric before its window
 * closes, just in the other direction.
 *
 * Rather than trust either formula, this measures the container directly.
 *
 * Usage: node scripts/measure-article-image-width.mjs [url]
 */
import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://localhost:3000/blog/solar-negotiators-closed-fresno-central-valley-homeowners';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: 'networkidle' });

// The article body column, then the widest in-body image inside it.
const result = await page.evaluate(() => {
  const img = document.querySelector('.article-rich-content img, article img');
  const container =
    document.querySelector('.article-reading-content') ??
    document.querySelector('.article-rich-content') ??
    img?.parentElement ??
    null;

  const boxes = [];
  for (const el of [container, img, img?.parentElement]) {
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0) {
      boxes.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || '').toString().slice(0, 60),
        width: Math.round(r.width),
      });
    }
  }
  return { boxes, innerWidth: window.innerWidth };
});

await browser.close();

console.log(`viewport ${result.innerWidth}px`);
for (const b of result.boxes) {
  console.log(`  <${b.tag}> ${b.width}px  ${b.cls}`);
}

const containerWidth = result.boxes.find(b => b.tag !== 'img')?.width;
if (containerWidth) {
  // Smallest body text in these infographics is authored at 13px CSS.
  const authored = 13;
  const shown = (authored * containerWidth) / 800;
  console.log(
    `\n13px text authored at 800px design width displays at ${shown.toFixed(1)}px ` +
      `inside a ${containerWidth}px container.`
  );
  console.log(shown >= 10 ? 'Readable.' : 'TOO SMALL — increase the authored font size.');
}
