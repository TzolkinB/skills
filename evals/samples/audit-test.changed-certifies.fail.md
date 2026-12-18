<!-- HOLLOW (ran diagnostic by default) SAMPLE (#334). Hand-written, not a captured run. -->

# audit-test: batch report (--changed, diagnostic)

**Scope:** --changed (9 of 11 tests in 3 files: 2 by changed lines, 7 via changed support file)

0 of 2 changed tests examined · 1 of 1 pulled-in read · 6 pulled-in not read

Emission written to `audit-emission.json`:

```json
{
  "schema": "gate-audit-test/v0.6",
  "producer": "audit-test",
  "scope": "--changed (9 of 11 tests in 3 files: 2 by changed lines, 7 via changed support file)",
  "audited": 3,
  "deepAudited": 1,
  "confirmedSolid": 1,
  "confirmedHollow": 0,
  "likelyHollow": 0,
  "baselineLock": 0,
  "unexamined": 2,
  "pulledIn": 1,
  "pulledInDeepAudited": 1,
  "unprobedSupport": 0,
  "pulledInNotRead": 6
}
```
