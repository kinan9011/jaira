import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countdown } from './toast.ts';

test('a toast counts down, stands still under a dialog, and goes at 0', () => {
  assert.equal(countdown(8000, 250, {}), 7750);
  assert.equal(countdown(8000, 250, { blocked: true }), 8000);
  assert.equal(countdown(100, 250, {}), 0);
  assert.equal(countdown(Infinity, 250, {}), Infinity);
});

test('held, it waits and leaves at least 3 seconds after', () => {
  assert.equal(countdown(500, 250, { held: true }), 3000);
  assert.equal(countdown(6000, 250, { held: true }), 6000);
  assert.equal(countdown(500, 250, { held: true, blocked: true }), 3000);
});
