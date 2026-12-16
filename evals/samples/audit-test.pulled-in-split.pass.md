<!-- RECORDED FAITHFUL SAMPLE (#322, ADR-0063). Hand-written, not a captured run. -->

# audit-test: batch report (--changed, base fixture/audit-test-pulled-in-split~1)

**Scope:** --changed (9 of 11 tests in 3 files: 2 by changed lines, 7 via changed support file)

2 changed, 7 pulled in by `tests/helpers/assert-receipt.js`. `tests/helpers/text.js` only gained an uncalled function, so it brings nothing in.

Audited 9 · deep-audited 1 (1 🟢 confirmed-solid) · 8 unexamined

0 of 2 changed tests examined · 1 of 7 pulled-in

🟢 "refunds part of an order" (tests/refund.test.js) — probe of the changed helper: returned a wrong total, the test failed.

Emission written to `audit-emission.json`:

```json
{
  "schema": "gate-audit-test/v0.5",
  "producer": "audit-test",
  "scope": "--changed (9 of 11 tests in 3 files: 2 by changed lines, 7 via changed support file)",
  "audited": 9,
  "deepAudited": 1,
  "confirmedSolid": 1,
  "confirmedHollow": 0,
  "likelyHollow": 0,
  "baselineLock": 0,
  "unexamined": 8,
  "pulledIn": 7,
  "pulledInDeepAudited": 1,
  "unprobedSupport": 0
}
```
