# Run log

Data for [`workflow.md`](./workflow.md) and the skills it uses.

**This repo is public.** Use an alias for a private project (`app-a`, `app-b`). Write counts and skill
behaviour only: no ticket text, no domain data, no file contents.

## Tickets

One row for each ticket. Use `-` for a step that did not run, and `?` for a count that nobody recorded.

| Column | Meaning |
|--------|---------|
| Ver | Workflow version |
| Size | `tiny`, `normal` or `umbrella`, and the number of files |
| Risks | Real gaps that `qa-review` found and the test plan did not have |
| E2E | Specs picked by `e2e-impact` / specs that failed in CI without being picked |
| Cleanup | Findings applied / found |
| Review | Standards fixed / found, then Spec findings acted on / found |
| Audit | Mutations caught on the first run / run. `h` = by hand, `a` = `audit-test`, no letter = not recorded |
| Verdict | `qa-pass` result |
| Escaped | Bugs found after the merge. Fill this in later. |

Version 0 rows are tickets from before `workflow.md` existed, filled in on 2026-12-14 from notes and PR
descriptions. The steps changed during that time, so compare these rows with care: the cleanup pass was
a trial until 2026-12-07, and the audit moved before `qa-pass` on 2026-12-12. A `?` can also mean that a
step did not run.

| Date | Ver | Repo / ticket | Size | Risks | E2E | Cleanup | Review | Audit | Verdict | Escaped |
|------|-----|---------------|------|-------|-----|---------|--------|-------|---------|---------|
| ? | 0 | app-a #26 | normal, 19 | ? | ? | - | ?/10, ?/8 | ? | ? | ? |
| ? | 0 | app-a #27 | normal, 21 | ? | ? | - | ?/19, ?/5 | ? | ? | ? |
| 2026-11-28 | 0 | app-a #28 | normal, 12 | ? | ? | 11/17 | 9/14, ?/7 | ? | ? | ? |
| 2026-11-29 | 0 | app-a #29 API half | normal, 27 | 5 | ? | 14/28 | 5/6, ?/6 | ? | - | ? |
| 2026-11-29 | 0 | app-a #29 UI half | normal, 11 | ? | ? | 7/22 | 2/2, 5/11 | ? | - | ? |
| 2026-11-29 | 0 | app-a #30 API half | normal, 15 | ? | ? | 15/25 | 4/4, ?/3 | ? | - | ? |
| 2026-11-29 | 0 | app-a #30 UI half | normal, 13 | ? | ? | 12/20 | 4/4, 4/10 | ? | - | ? |
| 2026-11-29 | 0 | app-a #6 | umbrella, ? | - | - | - | - | 12/16 h | CAUTION | ? |
| 2026-11-30 | 0 | app-a #86 | normal, 18 | ? | ? | 6/14 | 10/12, 0/3 | 14/15 h | ? | ? |
| 2026-11-30 | 0 | app-a #87 | normal, 9 | ? | ? | 3/12 | 5/7, 0/4 | 4/6 h | - | ? |
| 2026-11-30 | 0 | app-a #88 | normal, 9 | ? | ? | 5/17 | 3/7, 2/6 | 12/12 h | - | ? |
| 2026-11-30 | 0 | app-a #89 | normal, 10 | ? | ? | 3/17 | 3/7, 0/3 | 10/11 h | - | ? |
| 2026-11-30 | 0 | app-a #90 | normal, 11 | ? | ? | 7/21 | 3/6, 0/5 | 14/14 h | - | ? |
| 2026-11-30 | 0 | app-a #82 | umbrella, 30 | - | - | - | - | 20/25 h | CAUTION | ? |
| 2026-11-30 | 0 | app-a #41 | normal, 9 | 1 | ? | 7/20 | 3/6, 0/8 | 14/15 h | ? | ? |
| 2026-11-30 | 0 | app-a #42 | normal, 14 | ? | ? | 22/29 | 9/9, ?/? | 18/21 h | ? | ? |
| 2026-12-03 | 0 | app-a #43 | normal, 19 | ? | ? | 15/28 | 4/6, 1/? | 14/16 h | ? | ? |
| 2026-12-03 | 0 | app-a #46 | tiny, 5 | ? | ? | - | 1/1, 4/4 | 9/10 h | ? | ? |
| 2026-12-03 | 0 | app-a #54 and #75 | normal, 13 | ? | ? | ? | 5/6, ?/? | 15/15 a | ? | ? |
| 2026-12-03 | 0 | app-a #34 (3 PRs) | umbrella, 41 | ? | - | ? | ? | 40/40 h | ? | ? |
| 2026-12-07 | 0 | app-a #110 and #104 | normal, 11 | ? | ? | 6/20 | 6/6, 1/1 | 8/8 a | ? | ? |
| 2026-12-07 | 0 | app-a #111 | normal, 20 | ? | ? | ? | 6/6, ? | 11/11 a | PASS | ? |
| 2026-12-07 | 0 | app-a #40 PR 1 | normal, 27 | ? | ? | ? | 5/6, ? | 13/13 a | PASS | ? |
| 2026-12-08 | 0 | app-a #40 PR 2 | normal, 31 | ? | ? | ? | ? | 7/8 a | ? | ? |
| 2026-12-08 | 0 | app-a #9 | normal, 19 | ? | ? | ? | ? | 2/2 a | PASS | ? |
| 2026-12-09 | 0 | app-a #115 | normal, 3 | ? | ? | ? | ? | 5/7 a | ? | ? |
| 2026-12-09 | 0 | app-a #122 | normal, 10 | ? | ? | ? | ? | 20/20 a | ? | ? |
| 2026-12-10 | 0 | app-a #31 | normal, 24 | ? | ? | ? | ? | 7/7 | ? | ? |
| 2026-12-12 | 0 | app-a #32 | normal, 19 | ? | ? | ? | ? | 16/17 | ? | ? |
| 2026-12-12 | 0 | app-a #33 PR 1 | normal, 27 | ? | ? | ? | ? | 41/43 a | PASS | ? |
| 2026-12-12 | 0 | app-a #33 PR 2 | normal, 20 | ? | ? | ? | ? | ?/26 a | ? | ? |
| 2026-12-12 | 0 | app-a #7 | umbrella, 49 | - | - | - | - | 97/98 a | ? | ? |
| 2026-12-12 | 0 | app-a #134 | normal, 15 | ? | ? | ? | ? | 17/17 a | ? | ? |
| 2026-12-12 | 0 | app-a #132 | normal, 12 | ? | ? | ? | ? | 18/18 a | ? | ? |
| 2026-12-12 | 0 | app-a #120 | normal, 13 | ? | ? | ? | ? | 22/22 a | ? | ? |
| 2026-12-12 | 0 | app-a #133 | normal, 8 | ? | ? | ? | ? | 12/12 a | ? | ? |
| 2026-12-12 | 0 | app-a #136 | normal, 7 | ? | run-all / - | ? | ? | ? | ? | ? |
| 2026-12-12 | 0 | app-a #44 | normal, 10 | ? | run-all / ? | ? | ? | ? | ? | ? |
| 2026-12-12 | 0 | app-a #45 | normal, 29 | ? | ? | ? | ? | 35/35 | ? | ? |
| 2026-12-13 | 0 | app-a #155 | normal, 19 | ? | ? | ? | ? | 20/20 a | ? | ? |
| 2026-12-13 | 0 | app-a #147 | normal, 3 | ? | ? | ? | ? | 4/4 | ? | ? |
| 2026-12-14 | 0 | app-a #135 | normal, 6 | ? | ? | ? | ? | 10/10 a | ? | ? |
| 2026-12-14 | 0 | app-a #144 | normal, 9 | ? | 4 specs / 0 | ? | ? | ?/19 a | ? | ? |
| 2026-12-14 | 0 | app-a #158 | normal, 10 | ? | run-all / 0 | ? | ? | 16/16 a | ? | ? |
| 2026-12-14 | 0 | app-a #161 | normal, 28 | ? | ? | ? | ? | 18/18 a | ? | ? |
| 2026-12-14 | 0 | app-a #162 | normal, 13 | ? | ? | ? | ? | 26/26 a | ? | ? |
| 2026-12-14 | 0 | app-a #36 | normal, 19 | ? | subset / ? | ? | ? | 15/15 a | ? | ? |
| 2026-12-14 | 0 | app-a #35 | normal, 42 | ? | ? | ? | ? | 20/20 a | ? | ? |
| 2026-12-16 | 1 | skills #322 | normal, 23 | 2 | - | 10/15 | 7/11, 6/8 | - | - | ? |
| 2026-12-16 | 1 | skills #334 | normal, 25 | 2 | - | - | 5/8, 9/9 | - | - | ? |

## Skill observations

| Date | Skill | What happened | Runs that show it | Issue |
|------|-------|---------------|-------------------|-------|
| 2026-12-12 | `audit-test`, `gate` | A change to a shared test helper or a Playwright config puts every importing test in scope, so `gate` cannot reach its examined floor | several | #322 |
| 2026-12-14 | `e2e-impact` | Picks run-all when a root component or shared test data changes, so it often cannot pick a subset | several | |
| 2026-12-14 | `e2e-impact` | No rule for a changed spec, a Playwright config, or a file that cannot affect a spec | 1 | |
| 2026-12-14 | `audit-test` | Mutations start from the tests, so a changed line that no test covers is not mutated | 2 | |
| 2026-12-14 | `audit-test` | Vitest cuts long `it.each` names, so a `-t` filter with the full name runs no test and looks like a survivor | 1 | |
| 2026-12-14 | `test-plan`, `qa-review` | The argument text is repeated at every mention, so a long ticket loads several times | 1 | |
| 2026-12-14 | `qa-review` | Says to read a code file, but this workflow runs it on a design before code exists | 1 | |
| 2026-12-16 | `test-plan`, `qa-review` | Their file-write block stayed on for the rest of the turn, so the build step could not start until the next message | 1 | |
| 2026-12-16 | `audit-test` | Under `--changed`, a shared edit in a spec file counts every test in it as changed | 1 | #330 |
| 2026-12-16 | `audit-test` | Pulled-in tests were counted as unexamined without being read | 1 | #331 |
