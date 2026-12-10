# `test-plan` ranks its cases, filters low-value ones, and stops at about 12

**Status: Proposed (2026-12-09), tracked in [#316](https://github.com/TzolkinB/skills/issues/316).** From [#283](https://github.com/TzolkinB/skills/issues/283). Related: [#295](https://github.com/TzolkinB/skills/issues/295) (criteria mapping and refactor mode), which this ADR leaves for a later change so the output shape is decided once.

## Context

A real user reads only the risks, not the plan, because the plan is too long. They also suspect that many of the proposed tests are low risk, and that writing them would add test pollution, not confidence. The cause is in the skill text. "Include boundary conditions (0, 1, max-int, negative, null)" applies to every value, so it invents boundaries the system never defined. Nothing checks existing tests, ranks cases, or lets a case be dropped. The output example shows 3 to 4 cases in each section, and models copy that shape.

## Decision

1. **Boundaries only where something defines them** (a rule, a limit, a spec). No invented boundaries, and no tests of the language or a library.
2. **A relevance filter.** A case stays only if a real caller can reach it, it tests this project's logic, no existing test covers it at the same or a lower layer, and an experienced reviewer would expect it. Failing cases go to a **Considered, not planned** section with one line each.
3. **Never filtered out: a mismatch between what the user believes and what is true** (looks saved but is not, swallowed error, work lost without notice). `must` when the user would act on the false belief, otherwise `should`, and never `over budget`. Every failure path names what the user sees. A missing answer in the ticket becomes an open criterion. Failures the user should not see are outside the rule. A critical-path e2e journey is also never dropped for its layer.
4. **A budget of about 12 cases**, each marked `must` or `should`. The budget never drops a `must`. `should` cases that do not fit are listed as `over budget`, apart from cases the filter rejected. More than 12 `must` cases is reported as a sign the feature should be split. `--thorough` lifts the budget. Cases that already exist are marked `(exists)` and do not count.
5. **"Start here" first**: the top 3 cases. The reader can stop there.
6. **Goal and trust boundary in one line**, and variants grouped into one data-driven case.
7. **`/threat-model` first** when the feature handles credentials or input that reaches an interpreter or a file path.

**Amendment (2026-12-09), from a first real run (#316).** Cases that already exist carry no `must`/`should` mark and do not count toward the budget. Every case line starts with its status (`missing` or `exists`) so a reader can scan for the new ones. "Start here" lists cases to write or verify and is not repeated below. `over budget` is used only when the budget was exceeded. One line per case. When half or more of the cases exist, they collapse into one "Already covered" line per test file. Each case appears once. Open questions get their own section. One run is a sample: two runs on the same ticket flagged different `missing` cases (#316), so the list is Likely, and a ticket that matters should be run twice.

**Amendment 2 (2026-12-09).** Accessibility cases (keyboard, focus, accessible name, meaning beyond colour) are never dropped because the ticket is silent. They use `component` or `e2e` when a script can check them, and layer `manual`, with a reason, when it cannot.

**Amendment 3 (2026-12-09), from the second #9 run.** Every acceptance criterion is reached by a case or marked covered, so a criterion that names a journey gets a journey case. No `missing` tags when nothing exists yet. Empty sections are left out. A case is held when it guesses the answer to its own open question.

**Amendment 4 (2026-12-09), from two runs (#122, #9).** The covered-at-a-lower-layer test also applies to cases inside the same plan. A higher-layer case stays only for wiring, visibility or the journey, not to repeat a rule a lower layer pins. The `must` marks are not tightened yet: 7/10 and 9/12 on #9 is one ticket, and more runs are needed first.

**Amendment 5 (2026-12-09), from #43 (two runs).** `must` is now narrow: a wrong number or fact shown, lost data, a failure the user cannot see, or a blocked critical action. Reason: the same ticket got 3 of 9 `must` in one run and 7 of 9 in the next, and #9, #43 and #122 sat near 70-78%, so the mark was not ranking anything. The plan re-checks its marks when most cases are `must`. A case that assumes the answer to an open question is held. A control that sends a write gets one double-submit case, `should`, even when the request is idempotent (the risk is a second request racing the first). One behavior per case line. Every dropped candidate is listed. Layer names come from the project's `CLAUDE.md` when it declares them, and the `/threat-model` footer follows the Goal line's trust boundary. Still Likely, not Confirmed: re-test on #43 and #78.

**Amendment 6 (2026-12-09), from #43 run 3 and #78.** #78 (an umbrella ticket) passed the budget with 14 `must` cases and the plan said to split it, as designed, and found a schema change the ticket never mentioned. Four fixes: a **Layers** line under the Goal defines every layer name; when `must` cases alone pass the budget no `should` stays in the plan; open questions are grouped to about 7; Acceptance Criteria holds criteria only (a new Core Cases section takes the other happy-path cases) and the code-state note is one line. The 14 of 18 `must` share on #78 is still high and is not tightened further until another run.

## Consequences

- A shorter plan with a visible record of what was cut. Dropping a case becomes a decision the reader can reverse, not a silent loss.
- **12 is a starting guess, not a measured value.** It needs tuning on real runs. Each run should record the `must` count and the `over budget` count, so the number can be set from data. The filter's four questions are judgment calls, and the model can apply them too strictly or too loosely.
- The `must` and `should` marks are the model's own risk estimate. They are labelled as reasoned (Likely), never confirmed.
- The skill gets slightly longer. This works against [#236](https://github.com/TzolkinB/skills/issues/236) (skill length), and is accepted for now.

A broader rule was tried first: "anything that could confuse the user is always a `must`". It was rejected. It has no boundary, so a model can use it to skip the filter, and it inflates the `must` count.

## Alternatives considered

- **Ranking only, no budget.** Rejected: the plan stays long, and the reader still scrolls.
- **A hard cap with no "Considered" section.** Rejected: dropped cases would be invisible.
- **Rely on `--digest`.** Kept as is, but it trims after the fact and does not fix the invented cases.

## Inspiration

None. The fixes come from the maintainer's own review of this skill. No other tool's code, text or behaviour was used. Clean-room: n/a.
