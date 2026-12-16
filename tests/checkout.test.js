import test from 'node:test';
import assert from 'node:assert/strict';
import { total, receipt } from '../src/checkout.js';
import { assertReceipt } from './helpers/assert-receipt.js';

test('totals one item', () => {
  assert.equal(total([{ price: 5, qty: 2 }]), 10);
});

test('totals nothing as zero', () => {
  assert.equal(total([]), 0);
});

test('counts the receipt lines', () => {
  assertReceipt(receipt([{ price: 1, qty: 1 }]), 1, 1);
});

test('totals several items', () => {
  assert.equal(total([{ price: 5, qty: 2 }, { price: 3, qty: 1 }]), 13);
});

test('builds a receipt for several items', () => {
  assertReceipt(receipt([{ price: 5, qty: 2 }, { price: 3, qty: 1 }]), 2, 13);
});
