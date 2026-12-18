# Shared-code tests leave the floor, and a test nobody read is never counted as read

**Status: Accepted (2026-12-17).** From [#330](https://github.com/TzolkinB/skills/issues/330) and
[#331](https://github.com/TzolkinB/skills/issues/331). Amends
[ADR-0055](0055-audit-test-changed-counts-tests-with-changed-lines.md) (decision 2: the fallback) and
[ADR-0063](0063-gate-floor-applies-to-changed-tests-not-pulled-in-ones.md) (decision 1: a test in scope through its own
file is changed; decision 4: one probe per support file).

## Context

[ADR-0063](0063-gate-floor-applies-to-changed-tests-not-pulled-in-ones.md) and
[ADR-0064](0064-audit-test-changed-certifies-by-default.md) fixed the helper-file case, but two gaps stayed open.
Both show in the PR that ADR-0063 recounted (102 changed tests, 6 examined):

1. **Shared code in a spec file.** 56 of the 102 came in through ADR-0055's fallback: an edit to a hook, helper or
   constant outside any test pulled in every test it can reach. They counted as changed, so certification needed 51
   mutations (about 9 to 20 minutes on browser tests) to clear the floor. A helper file is not treated that way.
2. **Unread tests counted as read.** The run did not read the pulled-in tests it did not probe, yet `audited`
   means triaged and every other test fell into `unexamined`, which means "read, looked fine, never mutated". A hollow
   test among them would not be flagged, and the counts said it was looked at.

## Considered options

- **#330:** (1) count shared-code tests apart and require a probe per shared edit (chosen); (2) bring in only the
  tests that use the changed name, which relies on the model tracing usage; (3) leave it and use `--certify`.
- **#331:** (1) read every pulled-in test, honest but slow and costly on a large suite; (2) do not require reading, and
  report them as "not read" (chosen); (3) read only the tests that use the edited helper, which relies on tracing again.

## Decision

1. **A test reached only through shared code is not a changed test.** That covers the fallback in ADR-0055 decision 2
   (a hook, helper or constant in a `describe`, or at file top level, or a changed or removed import) as well as a changed
   support file. It joins the pulled-in group and sits outside the examined-floor. A test with changed lines of its own,
   or in a new file, stays changed. This amends ADR-0063 decision 1.
2. **Each shared edit needs a probe.** At least one test it reaches must be mutated, one per edit (adjacent lines count
   as one). If every test it reaches is already changed, one of those. Edits with no runnable test or devisable mutation
   count in `unprobedSupport`, which caps the decision at `canary`. This extends ADR-0063 decision 4 from support files
   to every shared edit. An edited `beforeEach` can weaken every test under it, so these tests are never simply dropped.
3. **A reached test does not have to be read.** `audited` counts only tests that were read. A reached test that was not
   read is counted in a new `pulledInNotRead`, outside `audited` and outside `unexamined`. A reached test that was read
   counts in `pulledIn`. A probe is always read.
4. **Emission `gate-audit-test/v0.6`** adds `pulledInNotRead`, required. `pulledIn` now means reached and read. The
   other counts and their arithmetic are unchanged, and a v0.6 emission with `pulledInNotRead` above 0, nothing mutated
   and nothing unprobed is rejected, as in ADR-0063. v0.5 and v0.4 stay accepted and behave as before. `pulledInNotRead`
   on v0.5 or v0.4 is rejected, as is v0.6 without it.
5. **No changed tests is still `canary`.** A PR that edits only shared code in a spec file has no changed tests, the same
   as a helper-only PR (ADR-0063 decision 3).
6. **Gate's report names the unread tests**, for example `55 more pulled-in tests not read`, and a `ship` still says
   it covers changed tests only.

## Consequences

- Certification on the PR above needs 23 changed tests examined instead of 51, plus one probe per shared edit. This
  is arithmetic from the counts in ADR-0063's recount, not a run of the skill.
- `pulledIn` in the emission now mixes two routes (support file and shared edit). The scope line keeps them apart in
  prose. A separate count was rejected to keep the schema small.
- The probe is one test per shared edit, so a single mutated test can miss a weakened assertion that other tests
  rely on. That limit is the one ADR-0063 already accepts.
- The split still comes from a model reading the diff. Gate checks the arithmetic, not the truth.
- An older Gate rejects a v0.6 emission rather than ignoring the new count.
- Not read does not mean healthy. The report says so, and Gate prints the count.

## Clean-room note

No other tool's code, text or idea was used.
