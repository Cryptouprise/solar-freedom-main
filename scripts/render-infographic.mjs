#!/usr/bin/env node
// Render an HTML infographic to PNG, sized to the content.
//
// Two lessons are baked into this script, both learned by measuring the output
// rather than trusting the design:
//
//  1. DESIGN AT THE DISPLAY WIDTH. An article image shows at about 768px wide.
//     A 1600px design scales by 0.48, so 19px body text lands at 9px and cannot
//     be read. The first version of this infographic was unreadable for exactly
//     that reason. Pass a width close to the real display width.
//
//  2. LET THE HEIGHT FOLLOW THE CONTENT. A fixed height leaves a dead band at
//     the bottom of the image, which reads as a broken asset. The document is
//     measured and the viewport is set to fit it.
//
//   node scripts/render-infographic.mjs <input.html> <output.png> [width] [maxHeight]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const [input, output, w = '800', maxH = '2400'] = process.argv.slice(2);
if (!input || !output) {
  console.error('usage: node scripts/render-infographic.mjs <in.html> <out.png> [width] [maxHeight]');
  process.exit(2);
}

const width = Number(w);
const maxHeight = Number(maxH);
const scale = 2; // device pixels per CSS pixel, so the PNG stays sharp

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width, height: 1200 },
  deviceScaleFactor: scale,
});
await page.goto('file://' + path.resolve(input), { waitUntil: 'load' });
await page.waitForTimeout(300);

// Measure the real content height, then set the viewport to fit it exactly.
const height = Math.min(
  maxHeight,
  await page.evaluate(() => Math.ceil(document.documentElement.getBoundingClientRect().height))
);
await page.setViewportSize({ width, height });
await page.waitForTimeout(200);
await page.screenshot({ path: output, clip: { x: 0, y: 0, width, height } });
await browser.close();

const px = width * scale;
console.log(`rendered ${output}  ${px}x${height * scale}px  ${(fs.statSync(output).size / 1024).toFixed(1)} KB`);
// Smallest body text in these layouts is 13-14px at design width.
const smallest = 13;
console.log(`display width ${px}px -> at 768px on screen the smallest text renders at ${(smallest * 768 / px).toFixed(1)}px`);
