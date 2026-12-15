# Ticket workflow

Version: 1 (2026-12-14)

The one source for how I take a ticket from spec to merge. A repo links to this file and states only
what differs. Log each ticket in [`run-log.md`](./run-log.md) so that changes to this file, and to the
skills, come from evidence.

## Use it in a repo

Add this to the repo's `CLAUDE.md`, and fill in the settings. Change the path if your checkout of
this repo is somewhere else.

```markdown
## Workflow

@~/projects/skills/personal/workflow.md

Settings for this repo:

- Tracker: <GitHub repo, ticket and branch rules>
- Domain docs: <glossary, ADR folder>
- Test commands: <unit, API, E2E>
- Seams: <what is tested where, and which E2E folder is the default>
- CI: <which specs run on a PR>
- Exceptions to the workflow: <none, or the step and the reason>
```

The import works only on a machine that has this checkout. A cloud session or a teammate does not see
it.

## Steps

All work is test-first: write the failing test, write the minimum code, then refactor.

| # | Step | Tool | Skip when | Who starts it |
|---|------|------|-----------|---------------|
| 1 | Test plan from the acceptance criteria | `kimbell-skills:test-plan` | never | agent |
| 2 | Testability review of the design | `kimbell-skills:qa-review` | never | agent |
| 3 | Build, red first | TDD | never | agent |
| 4 | Pick the E2E specs after each change, and run only those | `kimbell-skills:e2e-impact` | no E2E suite | agent |
| 5 | Cleanup pass on the finished branch | `simplify` | tiny change | agent |
| 6 | Code review against the base branch, with the ticket as the spec | `/code-review` | never | agent |
| 7 | False-confidence audit of the committed code | `/kimbell-skills:audit-test --changed --emit-json=<path outside the repo>` | no changed tests | **me** |
| 8 | Ship verdict | `kimbell-skills:qa-pass --audit-report=<that path>` | never | agent |

### Rules for the steps

- **1 and 2:** run them as two passes. One combined pass is cheaper, but it missed real risks.
- **4:** CI runs every spec. If a spec fails in CI that was not picked, log it as a miss.
- **5:** give the cleanup agents the repo's `CLAUDE.md`, glossary and test conventions.
- **6:** scope it to the changed files and the files that import them. Fix at least 80-90% of the
  Standards findings. Skip only what I name. Ask me first about any Spec finding that changes
  behaviour or scope.
- **7:** the agent commits, stops and asks me to type the command. It needs a clean tree. After a fix,
  commit and ask again.
- **8:** run it last, so that it judges the final code. Without an audit report for the current commit,
  the verdict cannot be better than CAUTION.

### Tiny change

A few files and no new behaviour beyond the ticket's one rule. Skip step 5. Keep the other steps.

### Umbrella tickets (trial)

A large ticket is an umbrella with child tickets. The umbrella branch comes from `main`, each child
branch comes from the umbrella branch, and one PR goes into `main` at the end.

- Once for the umbrella: steps 1 and 8.
- For each child: steps 2 to 6.
- Step 7: before step 8, on the umbrella branch.

## Testing defaults

A repo's own conventions win.

- Unit tests for pure logic, API or service tests for behaviour, Playwright or Cypress for UI flows.
- Group tests in a `describe` block when they share a starting state or cover one behaviour, and name
  the block after it. Use `beforeEach` only for setup that every test in the block needs.
- Put file-local helpers at the top of the file, and shared helpers in a helpers file.
- Keep test data in shared data files, so that the test levels use the same cases.
- Use Playwright's planner for new screens. Generated specs are reviewed like other code, and must
  fail before the feature exists.

## Working rules

- Keep a PR to about 10 new or heavily changed files. A few-line edit to an existing file counts for
  little.
- After the red tests, report how many are red and why. Add detail only for a surprise.
- Read the code behind a review claim before you recommend a change. Say when the evidence is thin.
- Do not `export` a thing unless something imports it now, or a planned ticket will.

## Improve it

1. After each ticket, add one row to the run log. The agent does this before the PR is merged.
2. Add a skill observation when a skill was wrong, was awkward, or missed something.
3. Raise an observation as an issue when two runs show it, or when one case is clear.
4. Change a step only with rows that support the change. Increase the version above, so that later rows
   can be compared with earlier rows.
5. Try one change at a time. If two change together, the rows cannot show which one had the effect.
