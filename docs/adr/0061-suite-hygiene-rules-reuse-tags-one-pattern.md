# Skills that propose test changes reuse what the project already has

**Status: Proposed (2026-12-10).** Small rules added to four skills. No new skill.

## Context

A LinkedIn post listed practices that kept a team's codebase from degrading as tests were generated. These skills mostly judge tests, so only the practices that touch a proposal or an edit apply here.

## Considered options

- A new skill for test-suite conventions.
- Short rules inside the skills that already propose or apply changes.

## Decision

Short rules in the existing skills. The ideas come from the post; the wording is ours, and nothing is copied from it.

1. **Tags** (`debug-test`): reuse the project's tag spelling.
2. **Look before you write** (`test-plan`, `coverage-review`, `prune-tests`): name existing factories, fixtures, helpers and page objects.
3. **Move, never copy** (`prune-tests --apply`): a merge is done only when the originals are gone.
4. **One current pattern** (`prune-tests` rewrites): follow the project's pattern, and ask when two compete.

## Consequences

These are instructions to a model, not checks a script enforces. No eval case covers them yet, so treat them as unproven.
