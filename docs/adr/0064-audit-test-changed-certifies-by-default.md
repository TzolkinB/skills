# `audit-test --changed` certifies by default

**Status: Accepted (2026-12-17).** From [#334](https://github.com/TzolkinB/skills/issues/334). Amends
[ADR-0038](0038-gate-trust-boundary-and-examined-floor-population.md) Decision 1 (certification was opt-in) for
`--changed` only.

## Context

A diagnostic run mutates suspects and probes. The better the changed tests look, the fewer are mutated, so a clean
PR got `canary`: one real PR examined 6 of 102 changed tests. Opt-in certification was chosen when the floor
covered every triaged test, including hundreds pulled in by helpers.
[ADR-0063](0063-gate-floor-applies-to-changed-tests-not-pulled-in-ones.md) removed those from the floor.

## Considered options

- **Keep opt-in:** every PR that wants `ship` needs a flag the user must remember.
- **Offer certification after a quick run:** a second run, and a headless caller cannot answer an offer.
- **Certify by default under `--changed`** (chosen).

## Decision

1. `--changed` certifies. `--diagnostic` gives the suspects-only run. `--certify` with `--diagnostic` is refused.
2. Directory, glob and whole-suite runs stay diagnostic unless `--certify` is given.
3. In every batch run, all selected tests run unmutated first. Only those that pass are mutated, so an already-failing
   test is never counted as a caught mutation.
4. The number of mutations and an estimated time are printed before the first mutation, with no confirmation.

## Consequences

- A normal `--changed` run takes longer. Two observed browser runs took about 23 s and at most about 11 s per
  mutation (8 in about 3 minutes; 46 in 8 m 19 s), so 102 changed tests need about 9 to 20 minutes.
- No Gate or schema change.
- The sample is fixed by a seed, so it is reproducible and also predictable (ADR-0041).
- Each audit costs one extra ordinary run of the selected tests. The estimate can still be far off.

## Clean-room note

No other tool's code, text or idea was used.
