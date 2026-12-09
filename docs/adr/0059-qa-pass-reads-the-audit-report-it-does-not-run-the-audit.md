# `qa-pass` reads an `audit-test` report; it does not run the audit

**Status: Accepted (2026-12-09).** Narrows [PR #298](https://github.com/TzolkinB/skills/pull/298)'s rule that the audit section "must come from an `/audit-test` run made in this session". Builds on [ADR-0054](0054-read-only-leaf-skills-are-model-invoked.md) and [ADR-0043](0043-report-to-commit-provenance-over-git-timestamp.md). From a real run on a TypeScript/React app (Vitest + Playwright), where `/qa-pass` returned 🟡 CAUTION because it could not start the audit.

## Context

`/qa-pass` asks for a False-Confidence Audit, and without one the verdict stops at CAUTION. But `/audit-test` mutates source, so it stays user-invoked (ADR-0054, ADR-0001). `/qa-pass` has no way to start it. The result is structural: a model-started `/qa-pass` can never reach 🟢, whatever the branch looks like. The user's only route to a green is to run `/audit-test` by hand and hope `/qa-pass` accepts it. The skill text also never says up front that this is needed, and `/qa-pass` re-runs `/test-plan` and `/qa-review` even when the caller has already run them.

Two fixes were considered by the maintainer: swap the order (audit first, then `qa-pass`), or merge `qa-pass` into `audit-test`.

## Decision

1. **`/qa-pass` reads an audit report. It never runs one.** It takes `--audit-report=<path>`, the file `/audit-test --changed --emit-json=<path>` writes. An `/audit-test` run earlier in the same conversation also counts, with no file.
2. **The report must match the code.** `/qa-pass` compares the report's `commitSha` with the current `HEAD`.
   - Same SHA: fresh. A `dirty: true` flag is shown in the provenance line and does not block.
   - Different SHA: stale. The audit section reads "not run (stale)", and the verdict follows the not-run rule.
   - No SHA (pasted text, older emission): "commit unbound". The findings are shown, and the verdict stays at CAUTION at best.
3. **Say it at the start, and end with the command.** If no usable audit evidence exists, the report opens with one line that the verdict is capped, and closes with the exact two commands: run `/audit-test --changed --emit-json=<path>`, then `/qa-pass <branch> --audit-report=<path>`.
4. **Hand-made mutations still do not count.** The ADR-0013 rule from #298 stands: they may appear only under "Agent's own commentary", with no evidence label.
5. **`--reuse=<test-plan,qa-review,...>` skips a re-run.** If the named skill's result is already in the conversation for the same change, `/qa-pass` uses it and marks it "reused". Provenance is unchanged (`test-plan` stays Likely). If no result is found, it runs the skill.
6. **The audit's own rules are unchanged.** What counts as 🟢, 🔴 and 🟡, the sacred-path override and the digest card all work as before.

## Consequences

- A model-started `/qa-pass` can reach 🟢. The path is: user runs the audit, then `/qa-pass` reads it. This matches how `/gate` already ingests `audit-test` output ([ADR-0029](0029-witness-parsed-audit-test-graduation.md)).
- ADR-0054 stays intact: the mutating skill stays user-invoked, and `qa-pass` stays read-only.
- Order for these skills is now: `audit-test` → `qa-pass` → `gate`.
- Residual risk: a report can match `HEAD` and still be out of date if test files changed afterwards in the working tree. `dirty` makes that visible to the reader. It is not checked by `qa-pass`. [ADR-0043](0043-report-to-commit-provenance-over-git-timestamp.md) already accepts the same limit for `/gate`.
- A report trusted by SHA is still the producer's self-report. `qa-pass` labels its provenance. It does not re-verify it.

## Alternatives considered

- **Merge `qa-pass` into `audit-test`.** Rejected. The read-only synthesis would become a mutating, user-invoked skill (against ADR-0054). Per-test proof and whole-branch judgment are different questions. The verdict would also depend on how many mutations the user had time to run.
- **Give `qa-pass` the `Skill` tool so it can start `audit-test`.** Rejected. The model would be able to start a source-mutating run, and the safety line is the point of ADR-0054.
- **Keep "this session" and only add an upfront warning.** Rejected. It fixes the surprise but leaves green unreachable.

## Inspiration

None. No other tool's code, text or behaviour was used. Clean-room: n/a.
