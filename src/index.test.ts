import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getVersion } from './index.ts';

// Original behaviour: non-empty string. Retained from baseline.
test('getVersion returns a non-empty string', () => {
  const v = getVersion();
  assert.equal(typeof v, 'string');
  assert.ok(v.length > 0, 'version should be non-empty');
});

// FR-5: composed format inside a git tree.
test('getVersion matches <semver>+<short-sha> inside a git tree', () => {
  const v = getVersion();
  assert.match(v, /^\d+\.\d+\.\d+\+[0-9a-f]{7,}$/);
});

// FR-3: fallback when git is not on PATH. We disable the git lookup by
// clearing PATH for the duration of the call, then assert that the output
// is just the package's semver (no '+sha' suffix).
test('getVersion falls back to bare semver when git is unavailable', () => {
  const origPath = process.env.PATH;
  process.env.PATH = '';
  try {
    const v = getVersion();
    assert.match(v, /^\d+\.\d+\.\d+$/, `expected bare semver, got "${v}"`);
  } finally {
    process.env.PATH = origPath;
  }
});
