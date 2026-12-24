/**
 * Calibration harness for the first-party track-record pattern.
 *
 * Standing rule this session: a guard that has never been seen to fail is not a
 * guard. So before trusting the new pattern, run it against (a) the eight exact
 * pre-fix strings that were serving in the repo, and (b) the legitimate
 * third-party market statements that appear in dozens of articles, to prove the
 * discriminator is the first-person subject and not the volume word.
 *
 * The pattern is READ OUT OF server/firstPartyClaims.test.ts rather than copied
 * here. A calibration that tests its own private copy proves nothing about the
 * guard that actually runs -- that is the failure mode this harness exists to
 * prevent, so it must not commit it.
 */
import fs from "fs";
import path from "path";

const ROOT = path.resolve(import.meta.dirname, "..");
const TEST_FILE = path.join(ROOT, "server/firstPartyClaims.test.ts");
const src = fs.readFileSync(TEST_FILE, "utf8");

// Isolate the FIRST_PARTY_CLAIM_PATTERNS array body first, then pull every
// regex literal inside it and take the last one. Matching across the whole file
// without this step greedily swallows the intervening entries.
const arrStart = src.indexOf("const FIRST_PARTY_CLAIM_PATTERNS");
const arrEnd = src.indexOf("\n];", arrStart);
if (arrStart < 0 || arrEnd < 0) {
  console.error("Could not locate the FIRST_PARTY_CLAIM_PATTERNS array.");
  process.exit(2);
}
const arrayBody = src.slice(arrStart, arrEnd);
const literals = [...arrayBody.matchAll(/(\/(?:[^\/\\\n]|\\.)+?\/[a-z]*)/g)].map(
  (m) => m[1],
);
if (literals.length === 0) {
  console.error("Could not locate any pattern literal in the test file.");
  process.exit(2);
}
const literal = literals[literals.length - 1];
let PATTERN;
try {
  PATTERN = eval(literal);
} catch (e) {
  console.error("Could not compile the pattern literal:", literal, e.message);
  process.exit(2);
}
console.log("Pattern under test (read from the live guard):");
console.log("  " + literal);
console.log();

// ---- (a) MUST FIRE: the eight exact strings that were in the repo ----------
const MUST_FIRE = [
  "We have helped thousands of people just like you break free from predatory contracts",
  "We have helped countless people navigate the complexities of solar contract cancellation",
  "We've helped countless people just like you understand their rights",
  "We have helped thousands of homeowners understand their rights and find the legal path to exit",
  "We have helped countless homeowners navigate the complex process",
  "We have helped countless homeowners navigate this exact timeline",
  "We have helped homeowners across the country deal with the fallout",
  "We have helped thousands of Vivint homeowners cancel their contracts",
  // shapes the guard should also catch
  "Our firm has helped 200+ homeowners cancel",
  "Our team helped 50 families escape",
  "we've assisted many homeowners",
  "We have guided hundreds of clients",
  "our company represented dozens of homeowners",
  "Our team has assisted clients",
];

// ---- (b) MUST NOT FIRE: legitimate third-party market statements -----------
const MUST_NOT_FIRE = [
  "Thousands of homeowners across the country are in the exact same boat",
  "thousands of homeowners are finding themselves in the exact same position",
  "Thousands of homeowners are waking up to the same realization",
  "thousands of homeowners have successfully challenged contracts",
  "Thousands of homeowners across the country find themselves in this exact position",
  "thousands of homeowners are fighting back against these same tactics",
  "Thousands of homeowners are in this exact position",
  "thousands of homeowners across the country are currently fighting back against solar fraud",
  "left thousands of homeowners wondering what would happen",
  "Thousands of homeowners across the country have been targeted by the same predatory sales tactics",
  "join the thousands of homeowners who are successfully fighting back",
  "Thousands of homeowners across the country are currently fighting the same battles",
  // approved replacements must not trip the guard either
  "Our free guides walk you through the complexities of solar contract cancellation",
  "Our free guides cover what Vivint contract holders are facing",
  "Our free guides break down the rights you have",
  "Our free guides explain the rights homeowners have",
  "Our free guides walk through the complex process",
  "Our free guides walk through this exact timeline",
  "Our free guides cover the fallout from SunPower, Titan Solar, and Lumio",
];

let bad = 0;
console.log("=== MUST FIRE ===");
for (const s of MUST_FIRE) {
  const hit = PATTERN.test(s);
  if (!hit) bad += 1;
  console.log(`${hit ? "  ok  " : " MISS "} ${s.slice(0, 78)}`);
}
console.log("\n=== MUST NOT FIRE ===");
for (const s of MUST_NOT_FIRE) {
  const hit = PATTERN.test(s);
  if (hit) bad += 1;
  console.log(`${hit ? " FALSE" : "  ok  "} ${s.slice(0, 78)}`);
}
console.log(`\n${bad === 0 ? "PASS" : "FAIL"}: ${bad} miscalibration(s)`);
process.exit(bad === 0 ? 0 : 1);
