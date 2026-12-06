import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('mcp-ts-semantic-cache-key', async () => {
  assert.equal(mod.promptCacheKey('m', 'Hi   there'), mod.promptCacheKey('m', 'hi there'));
});
