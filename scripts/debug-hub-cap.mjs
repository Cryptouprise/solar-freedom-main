// Diagnostic: how many blogs are linkable vs the /blog hub link cap of 60?
// A cap smaller than the linkable set silently drops the tail of the list from
// the one page that is supposed to be the crawl entry point for every article.
import fs from "node:fs";

const elig = JSON.parse(fs.readFileSync("shared/index-eligibility.json", "utf8"));
const red = JSON.parse(fs.readFileSync("shared/seo-redirects.json", "utf8"));
const redirected = new Set(Object.keys(red.blog).map(p => p.replace(/^\/blog\//, "")));
const quarantine = new Set((elig.trustQuarantine?.paths ?? []).map(e => e.path));

const linkable = elig.blogSlugs.filter(
  s => redirected.has(s) === false && quarantine.has(`/blog/${s}`) === false
);

console.log("blogSlugs total:", elig.blogSlugs.length);
console.log("redirected blog slugs:", redirected.size);
console.log(
  "quarantined blog paths:",
  [...quarantine].filter(p => p.startsWith("/blog/")).length
);
console.log("linkable:", linkable.length);
console.log("hub cap: 60");
console.log("dropped by the cap:", Math.max(0, linkable.length - 60));
const NEW = "solar-negotiators-closed-fresno-central-valley-homeowners";
console.log("new slug position in blogSlugs:", elig.blogSlugs.indexOf(NEW));
console.log("new slug position in linkable:", linkable.indexOf(NEW));
console.log("dropped tail:", linkable.slice(60));
