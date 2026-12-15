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
3. Break the feature into **acceptance criteria** (what constitutes "done"). Each criterion must have something a test can observe. If one has none, say so instead of padding it. **Every criterion must be reached by at least one case**, or the plan says where it is already covered. A criterion that says "observable in the e2e journey" needs an e2e case for that journey, not only cases for its edges.
4. **Look for tests that already exist** for this area (Glob/Grep, read-only). When a test covers part of a case (for example an insert but not an edit), plan only the uncovered part and say which part exists. Do not list a case as `missing` whole when half of it is `exists`. A case they already cover at the same or a lower layer is tagged `exists` and does not count toward the budget. Tag the rest `missing`. When no tests exist yet, every case is new: leave the `missing` tag off every line, and say so in one line if it helps. Do not write "every case is missing" and then tag them all. In the same search, look for **test building blocks** these cases could use: factories (functions that build test data), fixtures, helpers and page objects. Name the ones that fit in one **Reuse** line, with their paths. List only what you found in the files, and leave the line out when there is nothing.
5. Draft **happy path**, **edge**, and **unhappy** cases. For every failure path, write **what the user sees**. If the ticket does not say, put it under **Open questions** for the ticket author; that gap is worth more than a test written on a guess. Then run every case through the **relevance filter**. It stays only if all four are true:
   - A real user or caller can reach it.
   - It tests this project's logic, not the framework or a library.
   - No test already covers it at the same or a lower layer. This includes a case in this same plan: do not plan an `e2e` case that re-checks a rule an `integration` or `unit` case in the plan already pins.
   - An experienced reviewer of this kind of feature would expect it.

   **A higher-layer case stays only for what the lower layer cannot show:** that the pieces are wired together, that the user sees it, or that the journey works end to end. "The banner shows the same value in every month" is the rule already pinned by the API case, so it is dropped. "The banner is on screen with that value" is wiring, so it stays. When unsure, ask what bug the higher-layer case would catch that the lower one would miss. If there is none, drop it to Considered with that reason. Example: a UI case that "zero is accepted" when an API test already pins zero and the form sends the value the same way as any other amount.

   A thin e2e journey that saves something ends with a reload, and checks that the saved value is still there: the real API is what proves it was stored. A thin e2e journey for a critical path, and its main failure (such as a network error), is never dropped as "low risk" only because it is e2e. Cut a case for failing the four tests above, not for its layer.

   **Accessibility is never filtered out because the ticket is silent.** A new or changed control, banner or colour signal gets a case for keyboard use, focus, an accessible name, and meaning that does not rest on colour alone. Use the layer that can check it: `component` or `e2e` for roles, names and keyboard paths (a Playwright role or keyboard assertion, or an automated a11y scan if the project has one). Use layer `manual` for what a script cannot judge, such as whether the focus order makes sense, and say why. Mark it `should`, or `must` when a keyboard-only user could not finish a critical action.

   **A mismatch between what the user believes and what is true is never filtered out.** Examples: it looks saved but is not, it looks successful but failed, an error is swallowed, work is lost without notice. Mark it `must` when the user would act on the false belief (data, money, a wrong next step), otherwise `should`. Either way it is never listed as `over budget`. A failure the user should not see (a background retry, a telemetry error, a stack trace) is outside this rule.

   **A control that sends a write gets one double-submit case.** Activating Save, Submit or Delete twice quickly must send one request or end in one consistent state, with no second error shown. Mark it `should`. It is not dropped because the request is idempotent: the risk is a second request racing the first, and what the screen shows in between.

   A case that fails goes to **Considered, not planned**, one line with the reason. Do not delete it silently, so the reader can see what was dropped. Every candidate you thought of ends up planned, `exists`, or in this section. Close the section with one "Also dropped:" line for the minor candidates you thought of and cut (for example "Also dropped: saving unchanged values, a second dialog open at once: no new risk"). Leave the line out only if you really had none.
6. **Budget: about 12 new cases by default** (`exists` cases do not count). Mark each new case `must` or `should`. **`must` is narrow:** the case guards a wrong number or fact shown to the user, lost or corrupted data, a failure the user cannot see, or a critical action that gets blocked. Everything else is `should`, including a case that an existing lower-layer test or the API already enforces, and a case about what a form shows when it opens. If most cases in a plan are `must`, the marks are ranking nothing: re-check each one against this list, and demote the ones that fail it. An `exists` case gets no mark: ranking a test that already passes tells the reader nothing. The budget never drops a `must`. If more than 12 new cases remain, keep every `must` and fill the rest with the best `should` cases. List the `should` cases that did not fit under **Considered, not planned**, marked `over budget`. Use `over budget` only when the budget was actually exceeded. A case dropped because a test already covers it is `exists` or goes to Considered with that reason, never `over budget`. If the `must` cases alone pass 12, plan no `should` cases at all: every `should` goes to Considered as `over budget`, and a `should` is never kept in the plan while another is cut for budget. Say so in one line: the feature is probably too large for one plan, so suggest splitting it. `--thorough` lifts the budget.
7. **Group variants into one case.** A list of payloads, malformed bodies or path variants is one data-driven case that names the categories, not one case per input.
8. Assign a recommended test layer to every case: `unit`, `component`, `integration`, `e2e`, or `manual` (Layer Heuristics below). Always print a **Layers** line under the Goal that defines every layer the project has, not only the ones this plan uses, so the reader never has to guess. A case about a failed request, a slow response or a refusal from the server needs a layer where the backend can be made to fail (a stubbed API, or request interception). If the project has one, use it and not a real-backend layer. **If the project's `CLAUDE.md` (or README) names its own test layers or seams, use those names and meanings, not the defaults below.** A project that has no component-test layer gets no `component` case: use the nearest layer it does have. If a case needs a layer the project has not declared, say so on that line (for example `needs a new seam`) so the user can decide.

   **When most cases already exist, collapse them.** If half or more of the cases are `exists`, do not list each one. Write one **Already covered** line per test file or group, with a count and what it holds, and list only `missing` cases one by one. A single `exists` case is listed on its own only when it needs checking, and then it goes in Start here.

   **Line format: status first, so the reader can scan down the left edge.** `missing · layer · must|should — case` for a new case, and `exists · layer — case` for a covered one. One line per case, about 25 words at most. If a case needs more, the extra goes under Acceptance Criteria or Open questions, not in the case. A case with a condition ("only if the stub serves #31") is a question, not a case. Do not plan a case that guesses the answer to one of your own open questions: list the question and hold the case until it is answered. If a case says "assumes the same as..." or "shows a message" when what the message is, or whether there is one, is an open question, it is held, not planned, whatever its mark. One behavior per line, 25 words at most, and this applies to the Start here items too: a case that joins several outcomes with "and" is split, or trimmed to the one outcome that matters. Keyboard use is one behavior ("edit works by keyboard alone"), not a list of keys.
9. Put the **top 3 cases to write or verify** first, under "Start here". Pick from `missing` cases first. An `exists` case belongs there only when it needs checking (for example, a spec that must be shown red before the fix). The reader should be able to stop after them. **Each case appears exactly once in the whole plan.** A case in "Start here" is removed from its section below, and an `exists` case folded into Already covered is not listed again.
10. List **open questions** (for the ticket author or the owner) and **preconditions** (what state must already exist). Leave out any empty section, including Already covered, instead of writing "none". **Acceptance Criteria holds criteria only:** no status, layer or mark, and a case is never listed there. Point to the case instead ("case 1"). A case sits in one section only. **Open questions: about 7 at most.** Group related spec gaps into one question (for example "Row rules: missing description, both amounts filled, a negative value"), and put the rest on one "Also unclear:" line. A list of eleven questions is its own overwhelm. If you inferred the code state (for example which commit to read), say so in one line at most, and name only the commit you read. Do not mention other sessions, worktrees, what you saw earlier, or how the plan might be biased in a paragraph: the plan is not the place for the search story. If the run is not blind, one short clause is enough.
11. If `--explain` is present in $ARGUMENTS, append a "Why This Matters" section (see Explain Mode below). Otherwise omit it — default output stays lean.
12. If `--digest` is present in $ARGUMENTS, emit the [shared digest card](../shared/digest-format.md) **instead of** the plan above — the same cases, trimmed to the riskiest ones as risk / evidence / action / confidence. A plan's confidence ceiling is **Likely**: it's reasoned from a description, not graded against a written spec.

## Output

Section sizes follow the feature. Do not balance them: an empty or one-line section is fine.

```
## Test Plan: [Feature Name]
**Goal:** [one line: what this is, who can reach it]  ·  **Out of scope:** [one line, or omit]
**Layers:** [one line: each layer name used below and what it means in this project, e.g. `integration` = Playwright with a stubbed API]

### Start here
1. missing · `integration` · must — Overlap constraint rejects a double-booking at the minute boundary
2. missing · `e2e` · must — User submits a booking request and sees confirmation
3. missing · `integration` · must — Permission denied returns the authz error contract

### Acceptance Criteria
- [ ] Criterion 1 (case 1)
- [ ] Criterion 2 — no observable yet: say what a test could check

### Core Cases
- [ ] missing · `integration` · should — Happy-path case that is not in Start here (leave this section out when empty)

### Edge Cases
- [ ] missing · `unit` · should — Time-range guard rejects end-before-start
- [ ] missing · `component` · should — Invalid input shows the inline error (one data-driven case: empty, over max length)

### Unhappy Paths
- [ ] missing · `e2e` · should — Network failure surfaces user-facing retry guidance
- [ ] missing · `integration` · must — Invalid state transition is rejected with no partial write

### Already covered
- [x] `integration` — booking.test.ts, 6 cases: persistence, and two requests for one slot

### Considered, not planned
- Negative and max-int duration — the ticket defines no limit, and the form already restricts the input
- Browser back button after submit — framework behaviour, not this project's logic
- `over budget` · should — Retry banner clears after a successful resend

### Open questions
- Should a refused booking keep what the user typed? The ticket does not say.

### Preconditions
- User must be logged in
- Database must have seed data

**Next:** `/qa-review src/booking/BookingService.ts` once the code exists — a plan only holds if the code can be tested
```

Close every plan — full or `--digest` ([shared card](../shared/digest-format.md)) — with that one-line [`Next:` footer](../shared/next-footers.md). Pick the row for the result you actually produced: the default is `/qa-review`, but a feature touching money, permissions, stored data, credentials, or input that reaches an interpreter or a file path routes to `/threat-model` first — a login counts. **Read the trust boundary from step 2 first.** If the Goal line says only the owner can reach the input (a local single-user app, an internal script), keep `/qa-review` even when money or stored data is involved: a threat model needs someone else who can reach the input.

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
	- `manual` — a human judgement a script cannot make (focus order that makes sense, whether a message is clear). Say why it is manual. It still counts toward the budget.
	- `e2e` — one thin real-browser journey per critical path. If it would still pass with a browser swapped for an API client, downgrade to `integration`.
- Test a boundary only where something defines it: a validation rule, a limit, a spec. Do not invent boundaries for values the system never constrains, and do not test the language or a library. Do include state dependencies (does this feature depend on another feature's state?).
- Tests should fail if the criteria aren't met, not pass because the criteria are loose.
- One run is a sample, not a full gap list. Two runs on the same ticket can flag different `missing` cases, so treat the list as Likely. For a ticket that matters, run it twice and combine the `missing` cases.
