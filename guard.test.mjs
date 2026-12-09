import test from 'node:test';
import assert from 'node:assert/strict';
import {allowed} from './guard.mjs';

const head = 'a'.repeat(40);
test('read is permitted', () => {
  assert.equal(allowed('read'), true);
});
test('unknown action is rejected', () => {
  assert.equal(allowed('other'), false);
});
test('matching reviewed head and clean context allow sync', () => {
  assert.equal(allowed('sync', {clean:true,currentHead:head,reviewedHead:head}), true);
});
test('dirty or changed head rejects sync', () => {
  assert.equal(allowed('sync', {clean:false,currentHead:head,reviewedHead:head}), false);
  assert.equal(allowed('sync', {clean:true,currentHead:head,reviewedHead:'b'.repeat(40)}), false);
});
