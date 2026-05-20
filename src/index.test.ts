import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getVersion } from './index.ts';

test('getVersion returns a non-empty string', () => {
  const v = getVersion();
  assert.equal(typeof v, 'string');
  assert.ok(v.length > 0, 'version should be non-empty');
});
