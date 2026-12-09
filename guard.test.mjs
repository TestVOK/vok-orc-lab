import test from 'node:test';
import assert from 'node:assert/strict';
import {allowed} from './guard.mjs';

test('read is permitted', () => {
  assert.equal(allowed('read'), true);
});
test('unknown action is rejected', () => {
  assert.equal(allowed('other'), false);
});
