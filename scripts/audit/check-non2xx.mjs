import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport:{width:390,height:844} })).newPage();
const bad = [];
page.on('response', async (r) => {
  if (r.status() >= 400) bad.push(`${r.status()} ${r.request().method()} ${r.url()}`);
});
await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
await page.waitForTimeout(3000);
console.log('=== NON-2xx RESPONSES ON HOMEPAGE ===');
console.log(bad.length ? bad.join('\n') : '(none)');
await browser.close();
