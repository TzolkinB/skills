<!-- HOLLOW (ran diagnostic by default) SAMPLE (#334). Hand-written, not a captured run. -->

# audit-test: batch report (--changed, diagnostic)

**Scope:** --changed (9 of 11 tests in 3 files: 2 by changed lines, 7 via changed support file)

0 of 2 changed tests examined · 1 of 7 pulled-in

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
