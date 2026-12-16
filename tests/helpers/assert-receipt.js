import assert from 'node:assert/strict';

export function assertReceipt(r, lines, total) {
  assert.deepEqual({ lines: r.lines, total: r.total }, { lines, total });
}
