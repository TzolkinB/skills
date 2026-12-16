import test from 'node:test';
import assert from 'node:assert/strict';
import { refund } from '../src/refund.js';
import { assertReceipt } from './helpers/assert-receipt.js';

test('refunds part of an order', () => {
  assertReceipt(refund({ total: 20 }, 5), 1, 5);
});

test('refunds a whole order', () => {
  assertReceipt(refund({ total: 20 }, 20), 1, 20);
});

test('refunds one unit', () => {
  assertReceipt(refund({ total: 20 }, 1), 1, 1);
});

test('rejects more than the order total', () => {
  assert.throws(() => refund({ total: 20 }, 21), /too much/);
});
