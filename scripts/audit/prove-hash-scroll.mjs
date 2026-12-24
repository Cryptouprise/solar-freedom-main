import { chromium } from 'playwright';

const BASE = 'http://localhost:3000';
const OUT = [];

function log(...a) { const s = a.join(' '); OUT.push(s); console.log(s); }

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();

// ---------------------------------------------------------------
// TEST A: land on /#form directly (cold load, hash already present)
// ---------------------------------------------------------------
await page.goto(BASE + '/#form', { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
const aScroll = await page.evaluate(() => window.scrollY);
const aFormTop = await page.evaluate(() => {
  const el = document.getElementById('form');
  return el ? Math.round(el.getBoundingClientRect().top) : null;
});
log('TEST A — cold load of /#form');
log('   window.scrollY =', aScroll);
log('   #form top relative to viewport =', aFormTop, '(0 = flush at top; 3000+ = way below fold)');
log('   VERDICT:', aFormTop !== null && aFormTop < 200 ? 'SCROLLED (browser native)' : 'DID NOT SCROLL');

// ---------------------------------------------------------------
// TEST B: start on another page, click a wouter <Link href="/#form">
// ---------------------------------------------------------------
await page.goto(BASE + '/how-it-works', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const bBefore = await page.evaluate(() => window.scrollY);

// find the first wouter link to /#form and click it
const clicked = await page.evaluate(() => {
  const links = Array.from(document.querySelectorAll('a[href="/#form"]'));
  if (!links.length) return null;
  links[0].scrollIntoView({ block: 'center' });
  links[0].click();
  return links[0].getAttribute('href');
});
await page.waitForTimeout(2500);
const bUrl = page.url();
const bScroll = await page.evaluate(() => window.scrollY);
const bFormTop = await page.evaluate(() => {
  const el = document.getElementById('form');
  return el ? Math.round(el.getBoundingClientRect().top) : null;
});
log('');
log('TEST B — click wouter <Link href="/#form"> from /how-it-works');
log('   link found & clicked:', clicked);
log('   scrollY before =', bBefore, '-> after =', bScroll);
log('   final URL =', bUrl);
log('   #form top relative to viewport =', bFormTop, '(0 = flush at top; 3000+ = way below fold)');
log('   VERDICT:', bFormTop !== null && bFormTop < 200 ? 'SCROLLED' : 'DID NOT SCROLL  <-- DEFECT');

// ---------------------------------------------------------------
// TEST C: plain <a href="/#form"> from the letter page (LeadMagnet)
// ---------------------------------------------------------------
await page.goto(BASE + '/free-cancellation-letter', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const cClicked = await page.evaluate(() => {
  const links = Array.from(document.querySelectorAll('a[href="/#form"]'));
  if (!links.length) return 'NO LINK FOUND';
  links[0].scrollIntoView({ block: 'center' });
  links[0].click();
  return links[0].getAttribute('href');
});
await page.waitForTimeout(2500);
const cUrl = page.url();
const cScroll = await page.evaluate(() => window.scrollY);
const cFormTop = await page.evaluate(() => {
  const el = document.getElementById('form');
  return el ? Math.round(el.getBoundingClientRect().top) : null;
});
log('');
log('TEST C — plain <a href="/#form"> from /free-cancellation-letter');
log('   link found & clicked:', cClicked);
log('   scrollY after =', cScroll);
log('   final URL =', cUrl);
log('   #form top relative to viewport =', cFormTop);
log('   VERDICT:', cFormTop !== null && cFormTop < 200 ? 'SCROLLED' : 'DID NOT SCROLL  <-- DEFECT');

await browser.close();
log('');
log('=== SUMMARY ===');
log(OUT.filter(l => l.includes('VERDICT') || l.startsWith('TEST')).join('\n'));
