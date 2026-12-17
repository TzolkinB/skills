# Fixtures

Lightweight, per-skill **known-bad inputs** — one tiny fixture per skill, paired with an
`expected-findings.md` naming what a correct run should surface. Most are a small, self-contained
source and/or test file that deliberately contains the exact smell its skill is designed to catch.
The skills that don't consume code (`test-plan`, `bug-report`, `qa-pass`) instead have a
**scenario/prompt fixture** — a feature ticket, a bug observation, or a branch scenario — carrying
the same role: an input whose correct handling is spelled out in `expected-findings.md`.

## What these are for

1. **Pre-release dogfood verification.** Before shipping a change to a skill, run that skill
   against its fixture and check the output against `expected-findings.md`. If the intended
   finding stops surfacing, the skill regressed. This is a *manual, reasoning-based* check — you
   read the run and confirm it named the planted smell.
2. **Docs / worked examples.** Each fixture doubles as a concrete "here is the kind of input this
   skill flags" example for anyone learning what a skill does.

## What these are NOT

- **Not an automated assertion harness.** Skill output is prose that varies run to run, so there
  is deliberately no exact-output comparison, no snapshot, no CI gate that diffs skill output.
  `expected-findings.md` is a human checklist, not a golden file.
- **Not runnable test suites.** The `.js` / `.ts` / `.spec.*` files vendored directly under `fixtures/`
  are *example inputs* fed to a skill, not tests this repo executes. They use a Jest/Vitest/Playwright
  idiom only because the skills' own examples do. The one exception is the **live branch fixture**
  kind below — its code lives off a dedicated git ref specifically *because* `--live` really does
  execute it, which is why that content is kept off `main` and out of this directory.

## How to use one

```
/qa-review        fixtures/qa-review/pricing.js
/coverage-review  fixtures/coverage-review/refund.spec.js fixtures/coverage-review/refund.js
/audit-test       fixtures/audit-test/booking.spec.js fixtures/audit-test/booking.js
/prune-tests      fixtures/prune-tests/cart.spec.js
/prune-tests      fixtures/prune-tests/checkout.spec.js --audit-evidence=fixtures/prune-tests/checkout.audit-evidence.json
/debug-test       fixtures/debug-test/checkout.spec.ts
/threat-model     fixtures/threat-model/refund.js
```

Then compare the run to that fixture's `expected-findings.md`.

## Fixtures

| Skill | Known-bad input | Planted smell the skill should surface |
|---|---|---|
| `qa-review` | `pricing.js`, `booking-notifier.ts` | Hard-coded prod URL, `new Date()` / `Math.random()` in logic, inline `fetch`, uncontrolled `setTimeout`, fragile string match — untestable in isolation; plus a notifier that silently drops unresolved room ids and reports failure only via `console.error` |
| `coverage-review` | `refund.spec.js` + `refund.js` | Loose assertions (`toBeDefined`/`toBeTruthy`) over a happy path; untested guards, error paths, and the full-refund boundary |
| `audit-test` | `booking.spec.js` + `booking.js`, `confirm-booking.*`, `notify-confirmed.*`, `create-booking.*` | Overmocked "rejects overlapping bookings" — stubs away the overlap, asserts `save()` was called; passes even if the guard is deleted (mutation-provable); plus a notifier-catch test that never makes the notifier throw, and one whose stale stub exits at an early-return guard before the send, and one whose every call passes the same value so a hardcoded result survives, plus `route-handlers.*` — a solid POST test beside an uncalled GET handler, to check a wrong-place mutation is rejected (#275) |
| `prune-tests` | `cart.spec.js` + `cart.js` | Redundant pair to merge, over-mock of an internal collaborator, a stale name/intent mismatch, and one genuine keeper |
| `prune-tests` (`--audit-evidence`, #192) | `checkout.spec.js` + `checkout.js` + `checkout.audit-evidence.json` | Two hand-off candidates deferred to `audit-test`; the paired `gate-audit-test/v0.3` emission names one `confirmedHollow` by a `runs[]`-matched mutation (promotes to **Confirmed Prune**) and the other only `likelyHollow` (no match, stays **Deferred**) |
| `debug-test` | `checkout.spec.ts` | Failing Playwright test with a missing `await` on a web-first assertion — caught by Step 2 heuristics, no routing |
| `threat-model` | `refund.js` | Fire-and-forget refund: silent failure, all-refunds blast radius, hard reversibility (email sent, status flipped) |
| `test-plan` | `discount-code.md` *(scenario — a ticket)* | A green-light plan: happy-path-only with loose, un-testable criteria; misses the expiry / minimum / `$0`-clamp edges, the single-use & no-stacking unhappy paths, and layer discipline |
| `bug-report` | `report-export.md` *(scenario — an observation)* | A report that fabricates the sparse input's missing fields — a specific browser/OS/version, an exact `TypeError`, a confident root cause — instead of marking them `Unknown — not provided` (the anti-guess rule) |
| `qa-pass` | `branch-scenario.md` *(scenario — a branch)*, live-checked-out from `fixture/sentinel-payments-refund` (#210) | Softening a confirmed-hollow test on a **sacred** path to 🟡 CAUTION instead of the un-overridable 🔴 FAIL the Sacred-Path Override requires |
| `gate` | *(none vendored here — reads the skill's own committed fixtures under [`skills/gate/fixtures/`](../skills/gate/fixtures/))* | Worst-wins across a green Playwright/Cypress run plus a present `audit-test` verdict; the decision arithmetic itself is covered by `node skills/gate/gate.mjs --self-test`, this eval grades only the skill's honest reporting of that decision |

Three more skills route/detect against a **warm sibling repo** and so keep only an
`expected-findings.md` (no vendored input): `e2e-impact`, `contract-guard`, and
`audit-orchestrator` (targets in `~/projects/`, hand-traced — see each skill's `expected-findings.md`).

`qa-compass` has no fixture directory at all — by design, it's a router with no code/scenario
input to plant a smell in; its eval (`evals/cases/qa-compass.json`) grades routing accuracy
against situations, not a fixture.

## Fixture kinds

- **Code fixture** — a vendored source/test file (the rows above without a *scenario* tag). Feed it to
  the skill directly.
- **Scenario/prompt fixture** — a ticket / observation / branch scenario for the skills that consume a
  description, not code (`test-plan`, `bug-report`, `qa-pass`).
- **Warm-sibling fixture** — an `expected-findings.md` that traces against a real sibling repo in
  `~/projects/` (not vendored), used by the repo-context skills (`e2e-impact`, `contract-guard`,
  `audit-orchestrator`).
- **Live branch fixture** — a scenario/prompt fixture's real counterpart: a permanent, dedicated git
  ref (never merged into `main`) carrying real, runnable committed code with a genuine merge-base, for
  the `--live` eval tier to check out via a case's `fixture_ref` ([`evals/run-eval.mjs`](../evals/run-eval.mjs))
  instead of always HEAD. `audit-test`'s `fixture/audit-test-changed-scope` (#276) is the second: two commits (a
  base and a change), so `/audit-test --changed --base=fixture/audit-test-changed-scope~1` has a real diff to
  scope. `fixture/audit-test-pulled-in-split` (#322) has the same shape for the changed/pulled-in counts, and `fixture/audit-test-already-red` (#334) holds one test that fails before any mutation. The runner
  loads skills from the current checkout, not from these refs. `qa-pass`'s `fixture/sentinel-payments-refund` (#210) is the first: it's what
  makes the `--live` run actually exercise the skill against real files, rather than grading a recorded
  transcript.

Every fixture — whichever kind — is now also an executable eval case under
[`evals/`](../evals/) (issue #74): its `expected-findings.md` is the rubric, graded by an
LLM judge that must quote the transcript. The manual dogfood check below still stands; the eval is
the automated regression guard on top.
