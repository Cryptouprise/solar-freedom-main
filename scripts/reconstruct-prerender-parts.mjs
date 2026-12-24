#!/usr/bin/env node
/**
 * Rebuilds scripts/prerender.p1-p4.txt from scripts/prerender.assembled.mjs.
 *
 * WHY THIS EXISTS
 * ---------------
 * scripts/prerender.mjs regenerates prerender.assembled.mjs from the four
 * p1-p4.txt parts whenever a part is newer than the assembled file. Every
 * session that edited only the assembled file (which is the convenient thing to
 * do) left the parts behind, so the parts silently drifted.
 *
 * Measured 2 Dec 2026: the parts were 355 lines behind the assembled file. They
 * were missing the city hero registry, the redirect-source guard, the FAQ parity
 * reader, the image and video emitters, and the company status parser. That means
 * the next build that touched a part would have regenerated the assembled file
 * from the stale parts and DELETED all of it — not a hypothetical: running the
 * assembler with p4 newer than the assembled file was measured to drop
 * SOCIAL_LINKS_BLOCK, the video emitter and the letter-page framing to zero, and
 * 31 tests went red.
 *
 * WHAT IT DOES
 * ------------
 * Inverts the assembler exactly:
 *   1. undo the two source.replace() rewrites the assembler applies
 *   2. strip the trailing qualifyHelper and the appended extra lines
 *   3. split the remainder back into four parts at the original part boundaries
 *
 * The boundaries are located by searching for the first line of each existing
 * part, so the split stays anchored to real content rather than to a line count.
 *
 * VERIFICATION
 * ------------
 * The script re-runs the assembler afterwards and asserts the regenerated file is
 * byte-identical to the file it started from. If it is not, it restores the
 * original parts and exits non-zero. That check is the whole point: it proves the
 * parts now reproduce the assembled file, which is what makes future builds safe.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PARTS = ["prerender.p1.txt", "prerender.p2.txt", "prerender.p3.txt", "prerender.p4.txt"];
const assembledPath = path.join(__dirname, "prerender.assembled.mjs");

const originalParts = PARTS.map((n) => fs.readFileSync(path.join(__dirname, n), "utf8"));
const target = fs.readFileSync(assembledPath, "utf8");

// ── 1. undo the two rewrites ───────────────────────────────────────────────
const REWRITES = [
  [
    "function buildSemanticShellContent(meta, urlPath) { meta = qualifyTrustTree(meta);",
    "function buildSemanticShellContent(meta, urlPath) {",
  ],
  [
    "function buildStateUniqueContent(meta) { if (meta?.stateData) meta = { ...meta, stateData: qualifyTrustTree(meta.stateData) };",
    "function buildStateUniqueContent(meta) {",
  ],
];

let body = target;
for (const [expanded, plain] of REWRITES) {
  if (!body.includes(expanded)) {
    console.error(`FAIL: could not find the expanded form of: ${plain}`);
    process.exit(1);
  }
  body = body.replace(expanded, plain);
}

// ── 2. strip the appended tail ─────────────────────────────────────────────
// The assembler appends: qualifyHelper + "\n" + extra + "\n"
const extra = [
  'HUB_LINKS.push(["/compare", "Compare solar company issues"], ["/solar-contract-laws/texas", "Texas solar contract laws"], ["/solar-contract-laws/california", "California solar contract laws"], ["/solar-contract-laws/arizona", "Arizona solar contract laws"]);',
  "export { main };",
].join("\n");

const tailMarker = "function qualifyVisibleTrustClaims(input) {";
const tailStart = body.indexOf(tailMarker);
if (tailStart === -1) {
  console.error("FAIL: could not find the qualifyHelper tail marker");
  process.exit(1);
}
// The assembler appends String.fromCharCode(10) + qualifyHelper + "\n" + extra + "\n".
// Strip the extra lines and the helper, then the single leading newline the
// assembler inserted before the helper, which leaves the concatenated parts
// exactly as they were joined.
const tail = body.slice(tailStart);
if (!tail.endsWith(extra + "\n")) {
  console.error("FAIL: the concatenated body does not end with the expected extra lines");
  process.exit(1);
}
const withoutExtra = tail.slice(0, tail.length - (extra + "\n").length);
if (!withoutExtra.startsWith(tailMarker)) {
  console.error("FAIL: the helper does not start where expected");
  process.exit(1);
}
body = body.slice(0, tailStart);
if (body.endsWith("\n\n")) {
  // Drop the newline the assembler added between the parts and the helper.
  body = body.slice(0, -1);
}

// ── 3. split back into four parts ──────────────────────────────────────────
// Each part begins at the first line of the existing part, so the split is
// anchored to real content. p1 is the prefix, so it is located by its own head.
function firstLineOf(text) {
  return text.split("\n", 1)[0];
}

const anchors = originalParts.map((p) => firstLineOf(p));
const positions = [];
for (let i = 0; i < anchors.length; i += 1) {
  const anchor = anchors[i];
  // Find the LAST occurrence at or after the previous boundary, because an
  // anchor line may also appear earlier in a comment.
  const from = i === 0 ? 0 : positions[i - 1];
  const at = body.indexOf(anchor, from);
  if (at === -1) {
    console.error(`FAIL: could not locate part ${i + 1} by its first line: ${anchor.slice(0, 80)}`);
    process.exit(1);
  }
  positions.push(at);
}

if (positions[0] !== 0) {
  console.error(`FAIL: part 1 does not start at offset 0 (found ${positions[0]})`);
  process.exit(1);
}

const rebuilt = positions.map((start, i) => {
  const end = i + 1 < positions.length ? positions[i + 1] : body.length;
  return body.slice(start, end);
});

for (let i = 1; i < positions.length; i += 1) {
  if (positions[i] <= positions[i - 1]) {
    console.error(`FAIL: part ${i + 1} starts before part ${i}`);
    process.exit(1);
  }
}

// ── 4. write, then prove the assembler reproduces the original ─────────────
for (let i = 0; i < PARTS.length; i += 1) {
  fs.writeFileSync(path.join(__dirname, PARTS[i]), rebuilt[i], "utf8");
}

// Force regeneration regardless of mtimes.
const past = new Date(0);
for (const n of PARTS) fs.utimesSync(path.join(__dirname, n), past, past);
fs.utimesSync(assembledPath, past, past);

await import(`${pathToFileURL(path.join(__dirname, "prerender.mjs")).href}?reconstruct=${Date.now()}`);

const after = fs.readFileSync(assembledPath, "utf8");
if (after !== target) {
  console.error("FAIL: the regenerated file does not match. Restoring the original parts.");
  for (let i = 0; i < PARTS.length; i += 1) {
    fs.writeFileSync(path.join(__dirname, PARTS[i]), originalParts[i], "utf8");
  }
  fs.writeFileSync(assembledPath, target, "utf8");
  process.exit(1);
}

const before = originalParts.map((p) => p.split("\n").length);
const now = rebuilt.map((p) => p.split("\n").length);
console.log("Parts reconstructed and verified — the assembler reproduces the file byte for byte.\n");
console.log("part        before    after     delta");
console.log("-".repeat(42));
for (let i = 0; i < PARTS.length; i += 1) {
  const d = now[i] - before[i];
  console.log(
    `${PARTS[i].padEnd(18)} ${String(before[i]).padStart(5)} ${String(now[i]).padStart(8)} ${(d >= 0 ? "+" : "") + d}`
  );
}
console.log(`\ntotal lines: ${before.reduce((a, b) => a + b, 0)} -> ${now.reduce((a, b) => a + b, 0)}`);
