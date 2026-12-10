# test-plan — define what to test, before the code exists

> **Agent instructions:** [`skills/test-plan/SKILL.md`](../skills/test-plan/SKILL.md)
>
> **Run:** `/test-plan "feature description"`

## What it does

`test-plan` turns a feature description or a ticket into a plan you write before the code. The plan is a contract: "this behavior will work this way." It breaks the feature into acceptance criteria, a happy path, edge cases, unhappy paths, and preconditions. It assigns every case the cheapest test layer that still proves it: `unit`, `component`, `integration`, `e2e`, or `manual` (for what a script cannot judge, such as whether the focus order makes sense). If your project's `CLAUDE.md` names its own layers, the plan uses those names and prints a **Layers** line that defines them.

The plan is short on purpose. It keeps about 12 new cases, marks each `must` or `should`, and lists the cases it cut with a reason. It also checks which tests already exist and marks each case `exists` or `missing`. A **Reuse** line names the test helpers you already have that fit the new cases.

Its value is that it forces a definition of _done and correct_ up front, when disagreement is cheap. The alternative is reverse-engineering that definition from whatever tests the code happens to make green. `test-plan` sits at the front of the QA flow. The other skills judge tests that already exist. This skill decides what those tests need to be.

## When to use it

| Your situation | Where to go |
| --- | --- |
| You are about to build a feature, and want the cases and their layers before writing a line of code | **`/test-plan "feature description"`** — this page |
| You want the edge and unhappy paths named explicitly, not just the happy one | **`/test-plan`** |
| You add these skills to an existing repository, and want upcoming work planned with layer recommendations | **`/test-plan`** — see the README's _Existing Project Bootstrap_ section |
| Tests already exist and you want the gaps | [`coverage-review`](./coverage-review.md) instead |
| You want to know whether a passing test protects anything | [`audit-test`](./audit-test.md) instead |
| You want the production-risk view of a change | [`threat-model`](./threat-model.md) instead |

## Prerequisites

Just Claude Code. `test-plan` reads the feature description you give it, and writes a plan. It runs no code. It needs nothing installed. It adds no network calls of its own.

## Worked example

`test-plan` reads a feature description, not a source file, so it has no code fixture ([why](../fixtures/README.md)). Given this input:

```
/test-plan "Users can book a room from 9am-5pm, no overlaps allowed"
```

a good plan names the acceptance criteria first, then spreads cases across layers instead of piling every case into one:

- **Happy path** — `e2e`: user submits a booking and sees confirmation. `integration`: the write persists the expected fields.
- **Edge cases** — `integration`: the overlap constraint rejects a double-booking _at the minute boundary_. `unit`: the time-range guard rejects end-before-start. `component`: empty input shows inline validation.
- **Unhappy paths** — `integration`: permission denied returns the authz contract. `e2e`: network failure surfaces retry guidance.
- **Preconditions** — user logged in, seed data present.

Each case line starts with its status, layer and mark, for example `missing · integration · must — overlap constraint rejects a double-booking`. The plan also gives an **Open questions** list for what the ticket does not say. A case that would guess the answer is held until you answer.

The tell of a good plan is that the boundary and rejection cases appear _before_ anyone writes code to handle them.

## It's Working If

- Boundary and rejection cases appear in the plan before anyone writes code to handle them.
- Every case is assigned the cheapest layer that still proves it — not everything inflated to `e2e`.
- The plan states acceptance criteria as a contract, not a description of code that already exists.
- You can stop after "Start here" (the top 3) and still hold the riskiest cases. About 12 cases in total, each marked `must` or `should`.
- Each case line starts with `missing` or `exists`, so you can scan down the left edge to the new tests. Cases that exist already collapse into an "Already covered" line.
- A ticket that is too big gets a one-line "split this" suggestion when the `must` cases alone pass 12.
- Every new or changed control gets a keyboard and name case (or a `manual` one), and every save control gets one double-submit case.
- Cases it dropped appear under "Considered, not planned" with a reason. If a plan holds cases that feel like nitpicks, say so in an issue: the filter needs tuning from real runs ([ADR-0060](./adr/0060-test-plan-budget-filter-and-ranking.md)). `--thorough` lifts the budget.

If `test-plan` ever writes to rationalize tests that already pass, or inflates every case to `e2e`, that is a bug — file it. See [Contributing & Support](../README.md#contributing--support).

## FAQ

**Q: Does test-plan work once the code and tests already exist?**
A: It still plans from the description, and it looks for existing tests only to mark cases `exists` or `missing`. It does not judge how good those tests are. For gaps in existing tests, use [`coverage-review`](./coverage-review.md). To find out whether they protect anything, use [`audit-test`](./audit-test.md).

**Q: Why is the plan so short? I expected every case.**
A: A long list stops being read. The plan keeps the cases most worth writing and lists the rest as "Considered, not planned". Use `--thorough` to lift the budget.

**Q: Two runs gave me different `missing` lists. Is that a bug?**
A: It is expected. One run is a sample. For a ticket that matters, run it twice and combine the `missing` cases.

## Where it fits

`test-plan` sits at the front of the [QA flow](./qa-compass.md). It runs before any code or tests exist. The per-case layer labels it produces are what [`qa-pass`](./qa-pass.md) later aggregates into a branch's layer-distribution snapshot. Once the tests are written, hand off to [`coverage-review`](./coverage-review.md) for the gaps, and to [`audit-test`](./audit-test.md) for whether the passing tests actually catch real bugs.

## Anti-patterns

- **Writing the plan after the code**, to rationalize the tests that already pass. The plan then describes the implementation, not the contract.
- **Restating the happy path three ways**, with no edge or unhappy cases. A plan with no way to fail is not a plan.
- **Layer inflation** — marking every case `e2e`. If a case still passes with the browser swapped for an API client, move it to `integration` or below.
