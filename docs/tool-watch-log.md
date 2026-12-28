# External tool watch — change log

Append-only history of baseline changes from the weekly tool-watch routine. One line per tool
per change, newest at the bottom. [`tool-watch.md`](tool-watch.md) holds the *current* baseline and
check methods; this file holds how it got there. Lines before 2026-10-26 were backfilled from the
git history of `tool-watch.md`.

Format: `YYYY-MM-DD  Tool  old → new` — `⚑` marks a trigger (see "Triggers" in `tool-watch.md`).
Kane's `kane-cli` weekly bumps are summarised, not listed one by one.

## StrykerJS
- 2026-07-23  baseline 9.6.1
- 2026-08-17  9.6.1 → 10.0.0 ⚑ major
- 2026-10-26  10.0.0 → 10.1.1 (114 → 115 versions)
- 2026-12-28  10.1.1 → 10.3.0 (115 → 117 versions; routine)

## Tautest
- 2026-07-23  baseline 1.10.1
- 2026-09-28  1.10.1 → 2.0.2 ⚑ major
- 2026-10-05  2.0.2 → 2.0.5
- 2026-10-19  2.0.5 → 2.1.3 (16 → 20 versions)
- 2026-10-22  2.1.3 → 2.1.5 (20 → 22 versions)

## Exspec (npm `@mnapoli/exspec`)
- 2026-07-23  baseline 0.1.7 (no change since)

## Exspec (`morodomi/exspec`, the linter)
- 2026-10-22  baseline crates.io 1.0.0 (README says v0.6.0; added after the tool-research pass found two tools sharing the name)

## TEA (BMAD Test Architect)
- 2026-07-23  baseline v1.19.1
- 2026-08-04  v1.19.1 → v1.21.4 (manual; `comparisons/tea.md` §3 re-read)
- 2026-08-10  v1.21.4 → v1.21.10
- 2026-08-17  v1.21.10 → v1.23.1
- 2026-08-24  v1.23.1 → v1.23.3
- 2026-08-31  v1.23.3 → v1.23.4
- 2026-09-04  v1.23.4 → v1.24.0 (manual; `comparisons/tea.md` §3 re-read)
- 2026-09-14  v1.24.0 → v1.26.0
- 2026-09-21  v1.26.0 → v1.27.2
- 2026-10-12  v1.27.2 → v2.0.1 ⚑ major — §3 re-read not yet done
- 2026-10-19  v2.0.1 → v3.2.0 ⚑ major (workflows renamed `bmad-testarch-*` → `bmad-tea-*`) — §3 re-read not yet done
- 2026-10-22  v3.2.0 → v3.4.0 — §3 re-read not yet done
- 2026-11-02  v3.4.0 → v3.6.0
- 2026-11-09  v3.6.0 → v4.0.0 ⚑ major
- 2026-11-16  v4.0.0 → v4.0.1 (patch only; routine)
- 2026-11-17  v4.0.1 → v4.0.2 (manual; `comparisons/tea.md` §3 re-read at v4.0.2, covers the v4.0.0 major: falsifier not triggered, presence gap unchanged, #281)
- 2026-11-23  v4.0.2 → v4.3.1 (routine; major unchanged at 4, §3 not re-read)
- 2026-12-14  v4.3.1 → v4.10.3 (routine; major unchanged at 4, §3 not re-read)

## Playwright test agents
- 2026-07-23  baseline v1.61.1
- 2026-07-25  v1.61.1 → v1.62
- 2026-08-03  v1.62 → v1.62.1
- 2026-09-07  v1.62.1 → v1.63.0
- 2026-10-12  v1.63.0 → v1.64.0 ⚑ agent-keyword hit (WebMCP: `Page.webmcp`, `webmcp_<tool>`)
- 2026-10-19  v1.64.0 → v1.64.1 (same 1.64 block, patch only)
- 2026-11-09  v1.64.1 → v1.65.0 (new block, headlined by running the test runner under Bun; no agent-keyword hit, so not a trigger)
- 2026-11-16  v1.65.0 → v1.65.1 (same 1.65 block, patch only; routine)
- 2026-12-14  v1.65.1 → v1.66.0 (new block, headlined by error-message-based retry rules; no agent-keyword hit, so not a trigger)
- 2026-12-28  v1.66.0 → v1.66.1 (same 1.66 block, patch only; routine)

## Cypress AI (`cy.prompt`)
- 2026-07-23  baseline 15.19.1
- 2026-08-10  15.19.1 → 15.20.1
- 2026-08-17  15.20.1 → 15.21.0 (keyword hit: `cypress tap`)
- 2026-08-24  15.21.0 → 15.21.1
- 2026-08-31  15.21.1 → 16.0.0 (major release)
- 2026-09-07  16.0.0 → 16.0.1
- 2026-09-14  16.0.1 → 16.1.0
- 2026-10-05  16.1.0 → 16.1.2
- 2026-10-12  16.1.2 → 16.2.0 (`cy.getByRole()`; only `prompt` hit is a bugfix)
- 2026-10-19  16.2.0 → 16.2.1 (bugfixes)
- 2026-11-02  16.2.1 → 16.2.2 (bugfixes + new `CYPRESS_AGENT_MODE` CLI ergonomics for AI coding agents; `cy.prompt` bugfix line again carried forward, no new AI capability)
- 2026-11-09  16.2.2 → 16.3.0 (further bugfixes extending the existing `CYPRESS_AGENT_MODE` auto-detection; `cy.prompt` bugfix line again carried forward, no new AI capability)
- 2026-11-16  16.3.0 → 16.4.0 (`webpack-dev-server` 6 support for Angular 22.2, perf/bugfixes; no `prompt`/`AI` mention in top block; routine)
- 2026-11-23  16.4.0 → 16.4.0 ⚑ same unreleased `develop` version block grew: new `cypress open --headless` + `cypress tap` session support explicitly so "an AI coding agent" can drive tests (PR #35376) — a new Feature, not a bugfix
- 2026-12-14  check method broken: `develop/cli/CHANGELOG.md` is now a one-paragraph redirect stub with no version entries. Diagnostic-only read of `cypress-io/cypress-documentation`'s `docs/app/releases/changelog.mdx` shows top 3 blocks (16.5.1, 16.5.0, 16.4.0) add no new prompt/AI capability — no trigger found by inspection, but the documented check needs a human to repoint it
- 2026-12-14  check repointed to `cypress-io/cypress-documentation` `docs/app/releases/changelog.mdx` (from #311); top version 16.5.1, no new AI capability
- 2026-12-14  manual review (#284, T1): 16.4.0 released 2026-11-25; `cypress open --headless` lets an agent drive `cypress tap` with no window. `tap` is free, beta, needs no account. `edge-review.md` and `orchestration-map.md` updated
- 2026-12-28  16.5.1 → 16.7.0 at top (16.7.0/16.6.0/16.5.1 top 3 blocks); no new prompt/AI capability; routine

## Kane / LambdaTest
- 2026-07-23  baseline kane-cli 0.6.2; evidence-cli 0.1.6
- 2026-07-23  evidence-cli 0.1.6 → 0.1.7 (6 versions)
- 2026-07 → 2026-10  kane-cli 0.6.2 → 0.9.0 (weekly bumps; 0.9.0 on 2026-10-19)
- Unchanged through 2026-10-19: `LambdaTest/evidence-cli` raw status 200; `evidence-cli.dev` NXDOMAIN
- 2026-11-02  evidence-cli 0.1.7 → 0.2.0 (6 → 7 versions) ⚑ version changed; kane-cli also bumped 0.9.0 → 0.10.0 (routine)
- 2026-11-09  kane-cli 0.10.0 → 0.10.3 (routine); evidence-cli unchanged at 0.2.0 (7 versions); repo raw-status unchanged 200; DNS still NXDOMAIN
- 2026-11-16  kane-cli 0.10.3 → 0.10.4 (routine); evidence-cli unchanged at 0.2.0 (7 versions); repo raw-status unchanged 200; DNS still NXDOMAIN
- 2026-11-17  manual read of evidence-cli 0.2.0 source (#280): new `evidence verdict` command (policy gates over pack metrics, separate verdict file). Still no cryptographic signing, no hollow-test audit; `edge-review.md` Verdict SaaS row updated (T2)
- 2026-11-23  kane-cli 0.10.4 → 0.10.8 (routine); evidence-cli unchanged at 0.2.0 (7 versions); repo raw-status unchanged 200; DNS still NXDOMAIN
- 2026-12-14  kane-cli 0.10.8 → 0.10.17 (routine); evidence-cli unchanged at 0.2.0 (7 versions); repo raw-status unchanged 200; DNS still NXDOMAIN
- 2026-12-28  kane-cli 0.10.17 → 0.10.23 (routine); evidence-cli unchanged at 0.2.0 (7 versions); repo raw-status unchanged 200; DNS still NXDOMAIN

## Explorbot (testomatio)
- 2026-10-22  baseline 0.5.8 (promoted from the discovery log)
- 2026-10-26  0.5.8 → 0.5.9
- 2026-11-02  0.5.9 → 0.6.0 ⚑ minor version changed (0.x)
- 2026-11-09  0.6.0 → 0.6.2 (patch only, same minor; routine)
- 2026-11-16  0.6.2 → 0.6.6 (patch only, same minor; routine)
- 2026-11-17  manual read of 0.6.0 release notes (#279; Elastic-2.0, behaviour only): planning, blocked-page recovery, late-render waits; output still Playwright/CodeceptJS specs. Author-row text holds, no edit
- 2026-12-14  0.6.6 → 0.7.2 ⚑ minor version changed (0.x)
- 2026-12-14  manual review of 0.7.0 to 0.7.2 release notes and docs (#323, T1; behaviour only): adds `prima-cli`, an agent-facing browser checker with model-judged verdicts, plus deeper API exploration. License unchanged (Elastic-2.0). `edge-review.md` gained a trend row
- 2026-12-28  0.7.2 → 0.7.4 (patch only, same minor; routine)

## mewt (Trail of Bits)
- 2026-10-22  baseline 4.0.0 (promoted from the discovery log)

## Shiplight AI
- 2026-10-22  baseline @shiplightai/mcp 0.2.3 (promoted from the discovery log)
- 2026-11-23  0.2.3 → 0.2.4 (routine patch bump) ⚑ license changed MIT → Elastic-2.0 on this release — not covered by the numbered version-trigger rule, flagged separately for clean-room relevance
- 2026-12-14  0.2.4 → 0.3.0 ⚑ minor version changed (0.x); license changed Elastic-2.0 → Apache-2.0 on this release (now permissive again)
- 2026-12-14  manual review of 0.3.0 (#312, T1): LICENSE file is Apache-2.0; adds native Android and iOS sessions; MCP server needs no AI key; linked source repo returns 404; site sells paid plans and names no Cloud shutdown

## Schema validators (sclavijosuero)
- 2026-10-26  playwright-schema-validator 1.0.0 → 1.1.0

## Matt Pocock's skills
- 2026-12-07  README restructured into Engineering/Productivity sections split by User-invoked/Model-invoked; inventory grew 9 → 27 skills; `diagnosing-bugs` still present (leg a intact, not a trigger); no new QA/test-quality-shaped entry found (leg b not tripped); routine
