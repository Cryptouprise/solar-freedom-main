import { chromium } from "playwright";
const BASE = process.env.BASE || "http://localhost:3000";
const slug = process.argv[2] || "you-did-nothing-wrong";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(`${BASE}/blog/${slug}`, { waitUntil: "networkidle", timeout: 45000 });
const out = await page.evaluate(() => {
  const paras = [...document.querySelectorAll(".article-content p")].slice(0, 6);
  return paras.map((p, i) => {
    const cs = getComputedStyle(p);
    const r = p.getBoundingClientRect();
    const prev = p.previousElementSibling;
    return {
      i,
      tag: p.tagName,
      parentClass: (p.parentElement?.className || "").slice(0, 120),
      marginTop: cs.marginTop,
      marginBottom: cs.marginBottom,
      height: Math.round(r.height),
      gapFromPrev: prev ? Math.round(r.top - prev.getBoundingClientRect().bottom) : null,
      prevTag: prev?.tagName ?? null,
    };
  });
});
console.log(JSON.stringify(out, null, 2));
await browser.close();
