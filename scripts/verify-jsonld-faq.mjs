// Sanity-check FAQPage JSON-LD on a built page: it must parse, and its answers
// must contain no Markdown link syntax.
import { readFileSync } from 'node:fs';

const file = process.argv[2] || 'dist/public/blog/how-to-file-a-complaint-against-solar-company-attorney-general/index.html';
const html = readFileSync(file, 'utf8');

const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
if (!blocks.length) {
  console.log('no JSON-LD found');
  process.exit(1);
}

let faqCount = 0;
let mdLeaks = 0;
for (const [, raw] of blocks) {
  let parsed;
  try {
    parsed = JSON.parse(raw.replace(/\\u003c/g, '<'));
  } catch (error) {
    console.log(`JSON-LD PARSE FAILED: ${error.message}`);
    process.exit(1);
  }
  const list = Array.isArray(parsed) ? parsed : [parsed];
  for (const block of list) {
    if (block?.['@type'] !== 'FAQPage') continue;
    for (const q of block.mainEntity ?? []) {
      faqCount++;
      const answer = q?.acceptedAnswer?.text ?? '';
      if (/\[[^\]]+\]\([^)]+\)/.test(answer)) {
        mdLeaks++;
        console.log(`  raw markdown in answer: ${answer.slice(0, 100)}`);
      }
    }
  }
}

console.log(`JSON-LD parses OK, FAQPage questions: ${faqCount}`);
console.log(`answers still containing raw markdown: ${mdLeaks}`);
process.exit(mdLeaks === 0 ? 0 : 1);
