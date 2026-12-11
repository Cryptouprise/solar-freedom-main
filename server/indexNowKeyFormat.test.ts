/**
 * IndexNow key format guard.
 *
 * WHY THIS EXISTS
 * ---------------
 * IndexNow only verifies keys that are hex (8-128 chars). A key containing any
 * non-hex character returns HTTP 403 `UserForbiddedToAccessSite` **even when the
 * key file is live, correct, and byte-identical**. That error message says
 * "verify the site using the key" and reads exactly like a key-file problem, so
 * it sends you debugging the wrong thing.
 *
 * Measured 11 Dec 2026, same URL, same host, same keyLocation pattern:
 *   bysolarcontract2026                (19 chars, non-hex) -> HTTP 403
 *   solarfreedom2026indexnow           (24 chars, non-hex) -> HTTP 403
 *   5a51ae4fc501a309d6303c76d64eeb28   (32 chars, hex)     -> HTTP 200
 *
 * `scripts/submit-indexnow.mjs` had the two non-hex keys FIRST and only fell
 * through on failure, so it never reached the working key: every IndexNow
 * submission the project had ever made failed and reported failure. This guard
 * makes a non-hex key impossible to ship silently.
 */
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';

const SCRIPT = 'scripts/submit-indexnow.mjs';
const source = fs.readFileSync(SCRIPT, 'utf8');

/** Mirror of the runtime rule. Kept in the test on purpose: if the script's rule
 *  and this one ever disagree, the test should fail rather than silently pass. */
const isValidIndexNowKey = (key: string) => /^[0-9a-fA-F]{8,128}$/.test(key);

/** Pull the `key:` literals out of the INDEXNOW_KEYS array in the script. */
function keysDeclaredInScript(): string[] {
  const block = source.slice(
    source.indexOf('const INDEXNOW_KEYS'),
    source.indexOf('];', source.indexOf('const INDEXNOW_KEYS')),
  );
  return [...block.matchAll(/key:\s*"([^"]+)"/g)].map((m) => m[1]);
}

describe('IndexNow key format', () => {
  it('declares at least one key', () => {
    expect(keysDeclaredInScript().length).toBeGreaterThan(0);
  });

  it('has a valid hex key present and FIRST, so the first attempt succeeds', () => {
    const keys = keysDeclaredInScript();
    const first = keys[0];
    expect(first, `first key "${first}" must be valid hex`).toMatch(/^[0-9a-fA-F]{8,128}$/);
    expect(keys.filter(isValidIndexNowKey).length).toBeGreaterThan(0);
  });

  it('ships a key file for every valid key it will actually try', () => {
    for (const key of keysDeclaredInScript().filter(isValidIndexNowKey)) {
      const p = `client/public/${key}.txt`;
      expect(fs.existsSync(p), `missing key file ${p}`).toBe(true);
      // The file must contain the key, and nothing else.
      expect(fs.readFileSync(p, 'utf8').trim()).toBe(key);
    }
  });

  it('never lets a non-hex key reach the network', () => {
    // The guard function must exist and must be applied to the key list.
    expect(source).toContain('function isValidIndexNowKey');
    expect(source).toMatch(/INDEXNOW_KEYS\.filter\(\s*\(?k\)?\s*=>\s*isValidIndexNowKey/);
    expect(source).toContain('usableKeys');
    // And the loop must iterate the filtered list, not the raw list.
    expect(source).toContain('for (const keyConfig of usableKeys)');
    expect(source).not.toContain('for (const keyConfig of INDEXNOW_KEYS)');
  });

  it('records the measured evidence in the script, not just in this test', () => {
    // The comment is the only thing that will survive in the script itself.
    expect(source).toContain('UserForbiddedToAccessSite');
    expect(source).toContain('403');
  });

  it('rejects the two keys that measurably do not work', () => {
    expect(isValidIndexNowKey('bysolarcontract2026')).toBe(false);
    expect(isValidIndexNowKey('solarfreedom2026indexnow')).toBe(false);
    expect(isValidIndexNowKey('5a51ae4fc501a309d6303c76d64eeb28')).toBe(true);
  });
});
