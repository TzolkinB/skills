import assert from 'node:assert/strict';

export function assertReceipt(r, lines, total) {
  assert.equal(r.lines, lines);
  assert.equal(r.total, total);
}
