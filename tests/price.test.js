import test from 'node:test';
import assert from 'node:assert/strict';
import { withTax, format } from '../src/price.js';

test('adds tax and rounds to a whole cent', () => {
  assert.equal(withTax(999, 0.1), 1099);
});

test('formats cents as dollars', () => {
  assert.equal(format(1234), '12.34 USD');
});
