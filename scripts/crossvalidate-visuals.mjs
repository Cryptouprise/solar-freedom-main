#!/usr/bin/env node
// Two independent measurements of the same question must agree:
//   1. source parser  -> /tmp/sections-correct.json  (type: 'image'|'stat-block'|'video')
//   2. live DOM       -> /tmp/live-visuals.json      (img/video/stat elements in .article-content)
// Any page where one says "has visuals" and the other says "none" is a bug in
// one of them, and I need to know which before I act on the number.
import fs from 'node:fs';

const secs = new Map(JSON.parse(fs.readFileSync('/tmp/sections-correct.json', 'utf8')));
const live = new Map(JSON.parse(fs.readFileSync('/tmp/live-visuals.json', 'utf8')).map(r => [r.slug, r]));

let both = 0, mism = 0;
const rows = [];
for (const [slug, r] of secs) {
  const l = live.get(slug);
  if (!l) continue;
  both++;
  const srcVis = r.visuals;
  const liveVis = (l.imgs || 0) + (l.videos || 0) + (l.statBlocks || 0);
  const agree = (srcVis > 0) === (liveVis > 0);
  if (!agree) mism++;
  rows.push({ slug, srcVis, liveVis, imgs: l.imgs || 0, stat: l.statBlocks || 0, vid: l.videos || 0, agree, run: l.longestRun, h2: l.h2, words: l.words, height: l.height });
}

console.log(`compared ${both} pages`);
console.log(`disagreements: ${mism}\n`);

console.log('pages the SOURCE says have visuals (checking the live DOM agrees):');
for (const r of rows.filter(x => x.srcVis > 0)) {
  console.log('  ' + r.slug.padEnd(52), 'src=' + r.srcVis, 'live img=' + r.imgs, 'stat=' + r.stat, 'vid=' + r.vid, r.agree ? 'ok' : 'MISMATCH');
}

if (mism) {
  console.log('\nDISAGREEMENTS:');
  for (const r of rows.filter(x => !x.agree)) {
    console.log('  ' + r.slug.padEnd(52), 'src=' + r.srcVis, 'live=' + r.liveVis, 'img=' + r.imgs, 'stat=' + r.stat, 'vid=' + r.vid);
  }
}

const zeroLive = rows.filter(r => r.liveVis === 0);
console.log(`\nlive DOM says ZERO body visuals: ${zeroLive.length} of ${both}`);
console.log(`source   says ZERO body visuals: ${rows.filter(r => r.srcVis === 0).length} of ${both}`);

console.log('\nWORST PARAGRAPH RUNS (live DOM, run = consecutive <p> with no break):');
for (const r of rows.filter(x => x.run > 4).sort((a, b) => b.run - a.run)) {
  console.log('  run=' + String(r.run).padStart(2), 'h2=' + String(r.h2).padStart(2), 'w=' + String(r.words).padStart(4), 'h=' + String(r.height).padStart(5), ' ' + r.slug);
}
