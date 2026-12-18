# Gate's examined-floor applies to changed tests, not pulled-in ones

**Status: Accepted (2026-12-17).** From [#322](https://github.com/TzolkinB/skills/issues/322). Amends
[ADR-0035](0035-gate-examined-floor.md) and [ADR-0038](0038-gate-trust-boundary-and-examined-floor-population.md)
(what the floor measures, and what `--certify` samples under `--changed`) and
[ADR-0055](0055-audit-test-changed-counts-tests-with-changed-lines.md) (decisions 1 and 4).

> **Amended 2026-12-17 by [ADR-0065](0065-shared-code-tests-leave-the-floor-and-unread-tests-are-not-audited.md):** a test reached only through shared code in its own spec file leaves the floor too (decision 1), each shared edit needs a probe (decision 4), and unread reached tests are counted apart.

> **Amended 2026-12-16 by [ADR-0064](0064-audit-test-changed-certifies-by-default.md):** the rejection of certifying every PR no longer holds; `--changed` certifies by default.

## Context

A modified helper brings every test file that imports it into `--changed`, and Gate measured the floor against
all of them. Two real PRs scored 3% and 5% examined while every mutated test caught its break. A browser suite
cannot mutate hundreds of tests per PR, so nearly every PR got `canary`.

## Considered options

- **Lower the floor:** rejected in ADR-0055, and 5% is below any sensible minimum.
- **`--certify` on every PR:** too slow for browser tests.
- **Separate PR and release modes:** not needed once the counts are split.

## Decision

1. The emission (`gate-audit-test/v0.5`) adds `pulledIn`, `pulledInDeepAudited` and `unprobedSupport`. A test in
   scope through its own file is **changed**, even if it also imports a changed helper.
2. The floor is changed tests examined over changed tests. Floor, default and clamp are unchanged.
3. No changed tests means `canary`.
4. Each support file that counts needs at least one of its pulled-in tests mutated, or one of its changed
   importers when all of them were edited, else `canary`. Gate rejects pulled-in tests with none mutated and
   nothing reported unprobed.
5. An addition brings nothing in only if it cannot change what an existing test does. Hooks, registrations,
   overrides, config options and import-time code count. Runner-loaded files are never exempt, newly added ones
   included (this amends ADR-0055 decision 4), and they pull in the whole suite.
6. v0.4 is still accepted and behaves as before. v0.4 carrying a new count is rejected, and so is v0.5 missing one.
7. `--certify` samples and tops up on changed tests only.
8. A `ship` line says it covers changed tests only and shows both counts.

## Consequences

- The split comes from a model reading the diff. Gate checks the arithmetic, not the truth.
- "At least one test" is per support file, not per edited function, and one test can miss a weakened assertion
  that others rely on.
- An older Gate rejects a v0.5 emission rather than ignoring the split.

## First recount (2026-12-16)

One PR from a private web app (not one of the two above), diagnostic `--changed` run, 8 mutations, all killed:

| Rule | Examined | Gate |
|---|---|---|
| Before | 8 of 690 (1%) | `canary` |
| This ADR | 6 of 102 changed (6%) | `canary` |

The split removes 588 pulled-in tests but does not by itself reach the floor. Of the 102 changed tests, 46 are in a
new file and 56 came in through ADR-0055's whole-file fallback. Reaching 50% takes 51 changed tests examined. The
run also did not read the pulled-in tests other than the 2 it probed, although `audited` means triaged.

## Clean-room note

No other tool's code, text or idea was used.
