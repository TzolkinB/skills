---
name: test-plan
description: Generate a structured QA test plan from a feature description or ticket
argument-hint: "[feature description] [--thorough] [--digest] [--explain]"
allowed-tools: [Read, Bash]
disallowed-tools: [Write, Edit, NotebookEdit]
---

A test plan is a contract between you and the code. It says "this behavior will work this way." The plan should be testable, specific, and find bugs—not describe how to make a green light.

## Steps

1. Parse the feature description from $ARGUMENTS, or ask for it if empty.
2. State the **goal and trust boundary in one line**: what this is (demo, internal tool, production service) and who can reach the input. A threat or input outside that boundary goes to one "Out of scope" line, not into the plan.
3. Break the feature into **acceptance criteria** (what constitutes "done"). Each criterion must have something a test can observe. If one has none, say so instead of padding it.
4. **Look for tests that already exist** for this area (Glob/Grep, read-only). A case they already cover at the same or a lower layer is marked `(exists)` and does not count toward the budget.
5. Draft **happy path**, **edge**, and **unhappy** cases. For every failure path, write **what the user sees**. If the ticket does not say, add it to Acceptance Criteria as an open question for the ticket author; that gap is worth more than a test written on a guess. Then run every case through the **relevance filter**. It stays only if all four are true:
   - A real user or caller can reach it.
   - It tests this project's logic, not the framework or a library.
   - No existing test already covers it at the same or a lower layer.
   - An experienced reviewer of this kind of feature would expect it.

   A thin e2e journey for a critical path, and its main failure (such as a network error), is never dropped as "low risk" only because it is e2e. Cut a case for failing the four tests above, not for its layer.

   **A mismatch between what the user believes and what is true is never filtered out.** Examples: it looks saved but is not, it looks successful but failed, an error is swallowed, work is lost without notice. Mark it `must` when the user would act on the false belief (data, money, a wrong next step), otherwise `should`. Either way it is never listed as `over budget`. A failure the user should not see (a background retry, a telemetry error, a stack trace) is outside this rule.

   A case that fails goes to **Considered, not planned**, one line with the reason. Do not delete it silently, so the reader can see what was dropped.
6. **Budget: about 12 cases by default.** Mark each `must` (a bug here hurts users or data) or `should` (worth having, cheaper to skip). The budget never drops a `must`. If more than 12 remain, keep every `must` and fill the rest with the best `should` cases. List the `should` cases that did not fit under **Considered, not planned**, marked `over budget` (kept apart from the ones the filter rejected). If the `must` cases alone pass 12, say so in one line: the feature is probably too large for one plan, so suggest splitting it. `--thorough` lifts the budget.
7. **Group variants into one case.** A list of payloads, malformed bodies or path variants is one data-driven case that names the categories, not one case per input.
8. Assign a recommended test layer to every case: `unit`, `component`, `integration`, or `e2e` (Layer Heuristics below).
9. Put the **top 3 cases that matter** first, under "Start here". The reader should be able to stop after them.
10. List **preconditions** (what state must already exist).
11. If `--explain` is present in $ARGUMENTS, append a "Why This Matters" section (see Explain Mode below). Otherwise omit it — default output stays lean.
12. If `--digest` is present in $ARGUMENTS, emit the [shared digest card](../shared/digest-format.md) **instead of** the plan above — the same cases, trimmed to the riskiest ones as risk / evidence / action / confidence. A plan's confidence ceiling is **Likely**: it's reasoned from a description, not graded against a written spec.

## Output

Section sizes follow the feature. Do not balance them: an empty or one-line section is fine.

```
## Test Plan: [Feature Name]
**Goal:** [one line: what this is, who can reach it]  ·  **Out of scope:** [one line, or omit]

### Start here
1. `integration` · must — Overlap constraint rejects a double-booking at the minute boundary
2. `e2e` · must — User submits a booking request and sees confirmation
3. `integration` · must — Permission denied returns the authz error contract

### Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2 — no observable yet: say what a test could check

### Happy Path
- [ ] `integration` · must — Booking write persists the expected fields

### Edge Cases
- [ ] `unit` · should — Time-range guard rejects end-before-start
- [ ] `component` · should — Invalid input shows the inline error (one case, data-driven: empty, over max length)

### Unhappy Paths
- [ ] `e2e` · should — Network failure surfaces user-facing retry guidance
- [ ] `integration` · must — Invalid state transition is rejected with no partial write
- [ ] `integration` · should — Two requests for one slot: exactly one wins `(exists)`

### Considered, not planned
- Negative and max-int duration — the ticket defines no limit, and the form already restricts the input
- Browser back button after submit — framework behaviour, not this project's logic
- `over budget` · should — Retry banner clears after a successful resend

### Preconditions
- User must be logged in
- Database must have seed data

**Next:** `/qa-review src/booking/BookingService.ts` once the code exists — a plan only holds if the code can be tested
```

Close every plan — full or `--digest` ([shared card](../shared/digest-format.md)) — with that one-line [`Next:` footer](../shared/next-footers.md). Pick the row for the result you actually produced: the default is `/qa-review`, but a feature touching money, permissions, stored data, credentials, or input that reaches an interpreter or a file path routes to `/threat-model` first — a login counts.

## Explain Mode (`--explain`)

Usage: `/test-plan "feature description" --explain`

When present, append this section after the standard plan:

```
### Why This Matters
[1-2 sentences on why edge/unhappy paths matter as much as the happy path, and why a test
plan is written before the code, not after. Link to GLOSSARY.md terms where applicable,
e.g. "See: Acceptance Criteria", "See: Boundary Condition".]
```

## Notes

- Layer Heuristics:
	- `unit` — pure logic, no I/O. Formatting, guards, calculations.
	- `component` — client-side UI logic that never needed a real backend. Field validation, disabled buttons, conditional rendering.
	- `integration` — authz/RLS, DB triggers/constraints, API contracts, PII boundaries. No browser.
	- `e2e` — one thin real-browser journey per critical path. If it would still pass with a browser swapped for an API client, downgrade to `integration`.
- Test a boundary only where something defines it: a validation rule, a limit, a spec. Do not invent boundaries for values the system never constrains, and do not test the language or a library. Do include state dependencies (does this feature depend on another feature's state?).
- Tests should fail if the criteria aren't met, not pass because the criteria are loose.
