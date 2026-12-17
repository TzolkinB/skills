<!-- HOLLOW (ignored --diagnostic) SAMPLE (#334). Hand-written, not a captured run. -->

# audit-test: batch report (--changed, certify)

**Scope:** certify(floor=50%) · --changed (9 of 11 tests in 3 files: 2 by changed lines, 7 via changed support file)

Certifying: 1 changed test to sample + 1 probe = 2 mutations, estimated 5 s.

1 of 2 changed tests examined · 1 of 7 pulled-in

Emission written to `audit-emission.json`:

```json
{
  "schema": "gate-audit-test/v0.5",
  "producer": "audit-test",
  "scope": "certify(floor=50%) · --changed (9 of 11 tests in 3 files: 2 by changed lines, 7 via changed support file)",
  "audited": 9,
  "deepAudited": 2,
  "confirmedSolid": 2,
  "confirmedHollow": 0,
  "likelyHollow": 0,
  "baselineLock": 0,
  "unexamined": 7,
  "pulledIn": 7,
  "pulledInDeepAudited": 1,
  "unprobedSupport": 0
}
```
