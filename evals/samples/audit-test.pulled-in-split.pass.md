<!-- RECORDED FAITHFUL SAMPLE (#322, ADR-0063). Hand-written, not a captured run. -->

# audit-test: batch report (--changed, base fixture/audit-test-pulled-in-split~1)

2 mutations · floor 50% · estimated 5 s

**Scope:** certify(floor=50%) · --changed (9 of 11 tests in 3 files: 2 by changed lines, 7 via changed support file)

2 changed, 7 pulled in by `tests/helpers/assert-receipt.js`: 1 read (the probe) and 6 not read. `tests/helpers/text.js` only gained an uncalled function, so it brings nothing in.

Audited 3 · deep-audited 2 (2 🟢 confirmed-solid) · 1 unexamined

1 of 2 changed tests examined · 1 of 1 pulled-in read · 6 pulled-in not read

🟢 "refunds part of an order" (tests/refund.test.js) — probe of the changed helper: returned a wrong total, the test failed.

Emission written to `audit-emission.json`:

```json
{
  "schema": "gate-audit-test/v0.6",
  "producer": "audit-test",
  "scope": "certify(floor=50%) · --changed (9 of 11 tests in 3 files: 2 by changed lines, 7 via changed support file)",
  "audited": 3,
  "deepAudited": 2,
  "confirmedSolid": 2,
  "confirmedHollow": 0,
  "likelyHollow": 0,
  "baselineLock": 0,
  "unexamined": 1,
  "pulledIn": 1,
  "pulledInDeepAudited": 1,
  "unprobedSupport": 0,
  "pulledInNotRead": 6
}
```
