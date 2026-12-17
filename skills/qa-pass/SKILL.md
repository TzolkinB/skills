---
name: qa-pass
description: Run a QA judgment pass over a feature branch — test plan gaps, coverage, assertion quality, false-confidence audit, regression risks
argument-hint: "[branch or file path] [--audit-report=<path>] [--reuse=<test-plan,qa-review>] [--sacred=<glob>] [--digest] [--explain]"
allowed-tools: [Read, Bash, Glob]
---

QA Pass is the **orchestrator**: it runs no original analysis of its own — it composes the atomic QA skills over a feature branch and synthesizes one QA read (🟢/🟡/🔴) you act on. The question every part serves: do the tests *verify behavior*, or just show green lights? It surfaces the AI-generated suite that passes while guarding nothing before you merge. **This is a QA judgment read, not the release gate** — `/qa-pass` does not speak shippability; pair it with **`/gate`** for the actual ship/canary/hold decision ([#99](https://github.com/TzolkinB/skills/issues/99)).

## Steps

1. Parse the branch/path from $ARGUMENTS. Also parse:
   - `--sacred=<glob>` (repeatable, or comma-separated) — the **sacred paths** for this run: code/test paths critical enough that a *confirmed* false-confidence there is un-overridable. If absent, no path is sacred and the verdict stays a pure gradient (see Sacred-Path FAIL Override).
   - `--known-failures=<file>` — tests already red on the base branch (title, error first line, owner per entry). See [baseline-failures](../shared/baseline-failures.md). If absent, every failure counts as new and the report says "no baseline supplied".
   - `--audit-report=<path>` — the file `/audit-test --changed --emit-json=<path>` wrote. That run certifies by default, so it can reach Gate's floor. `/qa-pass` **reads** it; it never runs the audit ([ADR-0059](../../docs/adr/0059-qa-pass-reads-the-audit-report-it-does-not-run-the-audit.md)). An `/audit-test` report already in this conversation counts too.
   - `--reuse=<test-plan,qa-review>` — use the named skill's result if it is already in this conversation for the same change, instead of running it again. Mark it "reused". If no result is found, run the skill.
   - `--explain` — walkthrough mode.
2. Find all test files and code files in the change. Then check the audit evidence (step 5) **before** the other work. If there is none that you can use, say so in the first line of the report, so the cap on the verdict is no surprise.
3. If `--explain` is present in $ARGUMENTS, pass it through to every sub-skill call below, and append your own "Why This Matters" section at the end (see Explain Mode).
4. For each file pair (test + code):
   - Run `/test-plan` (or reuse its result, see `--reuse`) on the feature description (from commit message or ask) — this section is **reasoned-only** (Likely provenance): its criteria are generated from the commit message, not graded against a written spec, so it never *forces* a verdict on its own
   - Run `/coverage-review` (test vs code)
   - Run `/qa-review` (testability issues; or reuse its result, see `--reuse`)
   - Run `/debug-test` on any failing tests found in the change — except those matched by `--known-failures` (same test, same error first line), which are reported as **pre-existing** and not diagnosed. A failing test with a different error from its baseline entry is **new**.
5. **Read the audit evidence.** `/qa-pass` never starts `/audit-test`: it changes source files, so only the user runs it ([ADR-0054](../../docs/adr/0054-read-only-leaf-skills-are-model-invoked.md)). Take the audit from, in order: the `--audit-report` file, or an `/audit-test` report earlier in this conversation. Each flagged finding carries a verdict (🔴 confirmed / 🟡 likely) and the **file path** it lives in. This is the False-Confidence Audit; it answers "do the *passing* tests in this change actually guard anything?", which none of the other skills ask.
   - **Check the report belongs to this code.** Compare its `commitSha` with `git rev-parse HEAD`. Same SHA → fresh (if `dirty: true`, say so in the provenance line; it does not block). Different SHA → **stale**: treat it as not run and say "stale: audited `<sha>`, HEAD is `<sha>`". No SHA (pasted text, older emission) → show the findings, label them **commit unbound**, and cap the verdict at CAUTION.
   - **No usable report → not run.** The section reads **"not run"**, the provenance line says `audit NOT run`, and the verdict follows the INCONCLUSIVE rule below (CAUTION at best). End the report with the exact next step: `/audit-test --changed --emit-json=<path>`, then `/qa-pass <branch> --audit-report=<path>`.
   - **Mutations you try by hand are not an audit.** Never report them as audit-test output, and never write "audit ran" for them. They may appear only under a clearly labelled **"Agent's own commentary"** line, with no 🔴/🟢 labels ([ADR-0013](../../docs/adr/0013-evidence-provenance-sentinel-labels-not-gates.md)). When a usable report is present, include audit-test's per-test report (Verdict / How it fails / Proof) for each 🔴 finding — not a paraphrase.
6. Aggregate layer recommendations from the `/test-plan` output and compute a one-line layer distribution summary (`unit/component/integration/e2e`)
7. **Map audit-test findings and coverage-review boundary gaps to sacred paths.** A finding is *sacred* if **either** the test file **or** the code it exercises — its paired source file from step 4 — matches any `--sacred` glob. This matters because an `/audit-test` finding is reported against the *test* file, while a `--sacred` glob is usually written against *source* (e.g. `src/booking/**`); mapping through the test↔code pairing means designating the source path is enough to make a hollow test of it sacred, without the user having to also glob the test directory. **Name the paired source file on each finding** so a reader can see why a `--sacred` glob did or did not trip — a no-fire must be visibly a no-match, never a silent swallow ([ADR-0014](../../docs/adr/0014-sacred-path-integrity-discovery-fails-loud.md)). Determine whether the Sacred-Path FAIL Override fires (see below).
8. Synthesize findings into a **verdict**:
   - 🟢 **PASS**: no major coverage gaps, no testability blockers, no false-confidence findings — **and a fresh `/audit-test` report was read** (not INCONCLUSIVE, not stale, not commit-unbound, not missing). PASS is a statement of *static judgment*, never a claim the tests were confirmed; it carries a mandatory provenance line (see Output Format) and never dresses Unexamined tests up as confirmed-solid.
   - 🟡 **CAUTION**: Minor gaps, loose assertions, or an isolated 🟡 likely-false-confidence finding — shippable with notes
   - 🔴 **FAIL**: Major untested paths, brittleness risks, assertions that make no sense, **enough confirmed false-confidence to sink the change** (see How audit-test findings shift the verdict — a lone non-sacred confirmed finding is CAUTION, not FAIL), or a fired Sacred-Path Override
   - **Pre-existing failures neither raise nor lower the verdict.** Only new failures drive it. The pre-existing count is always printed (see Output Format), so a red base branch stays visible.
   - The False-Confidence Audit shifts the verdict categorically (see How audit-test findings shift the verdict). A fired Sacred-Path Override is an **un-overridable FAIL** — it cannot be softened to CAUTION regardless of how solid the rest of the branch looks.
9. Output a **QA Pass Report** with risk summary
10. If `--digest` is present in $ARGUMENTS, emit the [shared digest card](../shared/digest-format.md) **instead of** the full report — the verdict line plus at most three cards for the findings that actually drove it. QA Pass composes and originates no evidence of its own, so its confidence label is **worst-wins**: the weakest label among the inputs behind the verdict. A PASS carried by four reasoned reads is `Likely`, and a mostly-Unexamined audit tally is reported as such, never as confirmed-solid. `--digest` never changes the verdict — it changes how much of the report you read to reach it.

## How audit-test findings shift the verdict

The False-Confidence Audit is not just an extra section — it moves the verdict, categorically (QA Pass never emits a numeric score; see [ADR-0002](../../docs/adr/0002-sentinel-is-judgment-not-release-evidence.md)). Map count-and-severity onto the gradient:

- **No false-confidence findings** → the audit doesn't hold the verdict back; PASS stays reachable on the other signals — **but only if the audit ran.** If no usable audit report exists, treat it the same as INCONCLUSIVE: say "not run" and drop to CAUTION at best. If it returned **INCONCLUSIVE** (no recognized test files, per [ADR-0014](../../docs/adr/0014-sacred-path-integrity-discovery-fails-loud.md)), the flagship check contributed nothing: report INCONCLUSIVE and drop to CAUTION at best — never a clean PASS. A tally that is mostly **Unexamined** is reported as "shippable on static judgment, N tests unexamined," never as confirmed-solid ([ADR-0013](../../docs/adr/0013-evidence-provenance-sentinel-labels-not-gates.md)).
- **One or more 🔴 confirmed false-confidence (non-sacred)** → **cannot be PASS.** A single confirmed-hollow test is CAUTION at best; several of them, or one on an important-but-not-sacred path, is a FAIL. Confirmed means a mutation actually ran and the test stayed green — treat it as hard evidence, not a hunch.
- **🟡 likely false-confidence only** → informs the report and can pull PASS down to CAUTION, but reasoning-only never *forces* a FAIL by itself. This mirrors audit-test's own confirmed-vs-likely discipline: don't dress up reasoning as proof.
- **Any 🔴 confirmed false-confidence on a sacred path** → the Sacred-Path Override fires (below). Un-overridable FAIL.

"Proportional" here is categorical, not arithmetic: more and higher-severity findings push further toward FAIL, but there is no percentage.

## Sacred-Path FAIL Override

CAUTION is the right default for most gaps — it keeps QA Pass a QA conversation, not a CI gate ([why a 3-state verdict](../../ARCHITECTURE.md)). But on the paths that actually matter, "shippable with notes" is the wrong answer to *confirmed-hollow protection*. So QA Pass borrows J-Rig-style binary rigor for sacred paths only ([ADR-0007](../../docs/adr/0007-sentinel-sacred-path-fail-override.md)):

**The override fires when — on a sacred path (matched via the test↔code mapping in step 7) — either:**
- `/audit-test` returns a **🔴 confirmed false-confidence** finding (a test that guards the sacred behavior guards nothing, confirmed by mutation), **or**
- `/coverage-review` finds an **unhandled boundary condition** in the sacred logic.

**When it fires, the verdict is an un-overridable 🔴 FAIL.** It cannot be reduced to CAUTION by an otherwise-solid branch, and the report must name which sacred path tripped it and why. Everything *not* on a sacred path keeps the normal gradient — CAUTION is still available for non-sacred minor gaps.

Guardrails that keep this honest:
- **Confirmed only.** A 🟡 *likely* false-confidence never fires the override — reasoning alone isn't enough to burn a hard FAIL. If the code couldn't be run, say so and leave the verdict on the gradient.
- **The user designates sacred paths**, per run, via `--sacred`. QA Pass never guesses what's critical. No `--sacred`, no override — and that's a valid way to run.

## Output Format

```
# QA Pass Report: [Branch Name]

## Overview
**Verdict:** 🟡 CAUTION  
**Provenance:** static judgment — 0 confirmed-solid · 1 confirmed-hollow · 1 likely-hollow · 4 unexamined (audit read from `audit.json` at `a1b2c3d` = HEAD; not INCONCLUSIVE — or `audit NOT run` / `audit stale` / `commit unbound` if not usable)  
**Risk Level:** Medium  
**Failures:** 0 new · 9 pre-existing (owner: #33, from `--known-failures`) — or `no baseline supplied`; pre-existing never moves the verdict  
**Sacred paths:** `src/payments/**` (1 designated) — none tripped (the flagged tests cover booking, not payments)

---

## Test Plan Coverage
_Provenance: Likely — criteria model-generated from the commit message, not verified against a written spec._
✓ Happy path mapped  
✓ Edge cases listed  
⚠ Error paths incomplete (database failure not tested)
Layers: 2 unit / 3 component / 4 integration / 1 e2e

---

## Coverage Review Summary
**Coverage:** Broadly covered, high-risk gaps below (source: static inference — no instrumentation run)  
**High-Risk Gaps:**
- Line 42: Database write error handling — no test
- Line 15: Date boundary condition (midnight) — not tested

**Loose Assertions:**
- `expect(result).toBeDefined()` (line 8) — should assert structure

---

## False-Confidence Audit
Audited 6 changed tests · deep-audited 2 (0 🟢 confirmed-solid · 1 🔴 confirmed-hollow · 1 🟡 likely-hollow) · 4 unexamined
🔴 "rejects overlapping bookings" (BookingService.test.js) — overmocked, confirmed (removed the overlap guard → test stayed green) — paired to `src/booking/BookingService.js`
🟡 "sends confirmation email" (BookingService.test.js) — likely incidental (env not runnable, reasoned only) — paired to `src/booking/BookingService.js`
→ 1 confirmed false-confidence, none on a sacred path — holds the verdict at CAUTION (confirmed-hollow ⇒ not PASS). The 4 unexamined tests are triaged-clean only, not proof. The flagged test pairs to `src/booking/`, which no `--sacred` glob matched, so no override fired; had `src/booking/**` been sacred, this confirmed finding would force an un-overridable FAIL.

---

## Testability Audit
🔴 **HIGH** Hard-coded API URL (line 12) — can't test with mock  
⚠ **MEDIUM** Uses Date.now() directly (line 28) — flaky tests  
✓ All error paths have catch blocks with logging

---

## Assertion Quality
_Provenance: reused from `/coverage-review`'s static read — not a separate analysis QA Pass performs._
- Tests are verifying behavior (not just green lights) ✓
- Mocks are set up correctly ✓
- Async/await handled properly ✓
- One suspicious test (line 45): `expect(bookings.length).toBeGreaterThan(0)` — too loose

---

## Risk Summary
| Category | Count | Severity |
|----------|-------|----------|
| Untested paths | 2 | HIGH |
| Confirmed false-confidence | 1 | HIGH |
| Likely false-confidence | 1 | MEDIUM |
| Testability issues | 2 | MEDIUM |
| Loose assertions | 1 | MEDIUM |
| Brittleness risks | 1 | LOW |

---

## Recommendations
**Before merging**
1. Strengthen "rejects overlapping bookings" — assert the 2nd booking is rejected with 409, not that save() ran (confirmed false-confidence)
2. Add a test for database write failure — today a failed save could report success
3. Tighten the assertion on line 45 to check the returned booking — any non-empty list passes now

**File an issue**
1. Nothing tests two people booking the same slot at once — a double booking would reach users; needs a real test database the suite does not have

---

## Notes
- QA Pass report generated at 2026-07-07 15:42 UTC
- Branch: `feat/booking-calendar`
- Files reviewed: BookingService.test.js, BookingService.js
- Sacred paths designated: `src/payments/**` — none tripped this run
- This is a QA judgment read, not the release gate — pair with `/gate` for the ship/canary/hold decision

**Next:** `/gate` — this is the QA read; `/gate` is the one that says ship / canary / hold
```

Close every report — full or `--digest` ([shared card](../shared/digest-format.md)) — with that one-line [`Next:` footer](../shared/next-footers.md). QA Pass's row is the same for every verdict: the chain ends at `/gate`, which is where shippability is actually spoken.

## Explain Mode (`--explain`)

Usage: `/qa-pass feature-branch --explain`

When present:
- Every sub-skill call includes `--explain`, so each of their reports carries its own "Why This Matters" section
- Add one additional top-level section after the Risk Summary:

```
### Why This Matters (Overall)
[2-3 sentences tying the verdict to the core QA Pass philosophy: tests verify behavior,
not green lights. Point to the specific finding in this run that best illustrates it.]
```

This is the mode to use when reviewing a branch with someone newer to testing — the report becomes a walkthrough, not just a checklist.

## Notes

- A finding earns a recommendation only if you can answer "if this is never done, what goes wrong, and for whom?" with something concrete. Then it gets one of three outcomes. There is no fourth level for "later" or "nice to have".
  - **Before merging:** it is worth doing and small enough to do in this change. A small test tweak goes here or nowhere — never "next time someone edits the file".
  - **File an issue:** it matters and is too large to do now. Say why it is too large. Do not list one that is already filed.
  - **Left out:** everything else. Do not list it under Recommendations.
- An empty list is a normal result. Write `Nothing to do.` and never add an item to fill a heading. Omit a heading that has no items.
- Process steps (run the audit, push, wait for CI) are not recommendations. They go in the `Next:` footer.
- `/threat-model` exists as a separate skill and is intentionally NOT part of this chain — it answers a different question (what breaks in production) than this chain's QA read (are the tests solid). Call it on its own when that's the question; don't assume `/qa-pass` covers it.
