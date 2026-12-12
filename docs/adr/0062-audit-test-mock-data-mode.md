# `audit-test` can change a test's mock data when it cannot change the app's code

**Status: Proposed (2026-12-10).** Draft for discussion. Nothing is built. Would extend
[ADR-0056](0056-audit-test-checks-the-mutation-is-on-the-tests-path.md) and keep
[ADR-0039](0039-audit-test-green-requires-execution.md).

## Context

`audit-test` breaks the app's code and runs one test. This needs the running app to pick up the edit.
Some teams run their browser tests against a deployed QA environment, where it cannot. The reachability
check then ends at 🟡.

Many of those tests stub their APIs with mock data (`page.route`, `cy.intercept`). The mock is in the
test code on the developer's machine, so it can be changed even when the app is deployed.

## Decision

Add an opt-in mode, `--mock-data`. It changes what the mocked API returns, runs the one test, and
reverts.

**Which change to make.** It must hit a value the test claims to check, going by the test's name and
assertions. For "shows the room name", rename the room. A change the test has no reason to notice
proves nothing.

**An empty response comes second.** Only if the test still passed after the value change, also return
an empty response and run again. This shows whether the test needs the data at all. A failure on an
empty response never earns "Depends on the mock data", because almost any page looks different when
empty. The result stays "Ignores", with the note that the test notices missing data but not wrong data.

**How to tell the mock was used.** Playwright: a temporary marker in the `page.route` handler. Cypress:
give the intercept a temporary alias and `cy.wait` on it. The Cypress method is not yet tried.

**Before a result counts:**

1. The unchanged test passes first. A shared environment can fail on its own.
2. The mock was really used during the changed run. A mock that no request reached proves nothing.
3. A failure is an assertion failure in this test, not a crash or a time-out.
4. After the revert, the test passes again.

If any of these is not met, the result is 🟡.

**What the report says.** Two new results, worded apart from the code-change verdicts:

| Result | Meaning | Does not mean |
| --- | --- | --- |
| **Depends on the mock data** | The test failed when the data changed | The test would catch a bug in the app's logic |
| **Ignores the mock data** | The test passed although a value it claims to check changed | The test checks nothing at all |

"Depends on the mock data" is not 🟢.

**Gate.** In the first version these results do not go into `--emit-json` counts. The tests stay
`unexamined` there, so a mock-data result can never raise a Gate verdict. No schema change.

**Safety.** The clean-tree and revert rules of the code mode apply, including to shared fixture files.
The mode must not run against production. Calls the test does not mock still reach the real
environment, so each rerun can create data there. The skill says so before it runs.

## Considered options

- **Keep 🟡 for deployed apps.** Honest, but these teams get no execution evidence.
- **Require a local app.** Gives the stronger proof. Some teams cannot run one.
- **Count a mock-data result as 🟢.** Rejected: it proves less, and Gate could reach `ship` on it.
- **Fall back to this mode automatically.** Not chosen for now: the user should know the claim is weaker.

## Out of scope

Server-side calls that the browser does not make, so `page.route` and `cy.intercept` cannot see them.

## Open questions

1. Should "Ignores the mock data" count against a Gate verdict? It is real execution evidence.
2. Does the Cypress alias method work for fixture stubs?

## Consequences

Stubbed tests against a deployed app get some execution evidence. The report gains a second, weaker kind
of result that users must not read as 🟢.

**Before building:** try it by hand on a few stubbed tests, including one known to ignore its data.
