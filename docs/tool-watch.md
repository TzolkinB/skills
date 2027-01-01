# External tool watch — baseline

Source of truth for the automated competitive/adjacent-tool watch. Two cloud routines read and
update this file: a weekly deterministic registry/release diff (Job 1) and a monthly WebSearch
discovery sweep (Job 2, advisory-only — does not write here). Manual edits are fine; routines
diff against whatever this file last said, not against their own memory.

Format per tool: check method, current baseline, last-checked date. `last-checked` moves forward
each time Job 1 runs, whether or not anything changed.

Every known-tool check reaches only `registry.npmjs.org` and `raw.githubusercontent.com` — never
`api.github.com` or `github.com`. The cloud session's outbound GitHub access is proxy-scoped to
`TzolkinB/skills` only, so any request to another repo's GitHub-API/HTML endpoint 403s; npm and
raw-content are not scoped and work for any public repo. See the Notes section.

## Known tools (Job 1 — weekly deterministic check)

| Tool | Check | Baseline | Last checked |
|---|---|---|---|
| StrykerJS | npm `@stryker-mutator/core` dist-tags.latest | 10.3.0 (117 versions, modified 2026-12-27) | 2026-12-28 |
| Tautest | npm `tautest` dist-tags.latest | 2.1.5 (22 versions, modified 2026-10-22) | 2026-12-28 |
| Exspec (npm `@mnapoli/exspec` — Gherkin specs run in a browser by an AI agent; **not** the linter) | npm `@mnapoli/exspec` dist-tags.latest | 0.1.7 (11 versions) | 2026-12-28 |
| Exspec (`morodomi/exspec` — the static test-quality linter our docs describe) | crates.io `exspec` `max_stable_version` (`curl -sA tool-watch https://crates.io/api/v1/crates/exspec`) | 1.0.0 on crates.io (updated 2026-03-27); README says v0.6.0 — the two disagree, so treat any change as worth a look | 2026-12-28 |
| TEA (BMAD Test Architect) | raw `bmad-code-org/bmad-method-test-architecture-enterprise` `main/package.json` version | v4.10.3 (routine minor bump from v4.3.1 — major version unchanged at 4, not a trigger; §3 not re-read) | 2026-12-28 |
| Playwright test agents | raw `microsoft/playwright` `main/docs/src/release-notes-js.md`, top `## Version` block + grep it for `planner`/`generator`/`healer`/`agent`; npm `@playwright/test` dist-tags.latest for the version number | v1.66.1 (no agent-keyword hit: top block is still `## Version 1.66`, a patch within the same block; no `planner`/`generator`/`healer`/`agent` keyword in that block, so not a trigger) | 2026-12-28 |
| Cypress AI (`cy.prompt`) | raw `cypress-io/cypress-documentation` `main/docs/app/releases/changelog.mdx` (⚠ check-method change: `cypress-io/cypress` `develop/cli/CHANGELOG.md` is now just a redirect stub with no version entries — the real changelog moved to this file in cypress-documentation), top 3 `## ` version blocks + grep for `prompt`/`AI` as a feature | 16.7.0 at top (16.7.0/16.6.0/16.5.1 are the top 3 blocks); none adds a new prompt/AI capability, not a trigger. 16.4.0's `--headless`/`cypress tap` AI-agent capability is tracked in #284 | 2026-12-28 |
| Schema validators (sclavijosuero) — **recommended, not competitor** | npm `cypress-schema-validator`, `playwright-schema-validator`, `core-ajv-schema-validator` dist-tags.latest | cypress-schema-validator 2.0.0 (2026-06-07); playwright-schema-validator 1.1.0 (2026-10-19); core-ajv-schema-validator 1.0.0 (2025-04-06) | 2026-12-28 |
| Kane / LambdaTest (`kane-cli`, `evidence-cli`) | npm `@testmuai/kane-cli` + `@testmuai/evidence-cli` dist-tags.latest; raw `LambdaTest/evidence-cli` `HEAD/package.json` HTTP status (404 = repo still private/absent, 200 = went public); `evidence-cli.dev` DNS | kane-cli 0.10.23 (routine bump from 0.10.17); evidence-cli 0.2.0 (7 versions, unchanged); repo raw-status 200 (`LambdaTest/evidence-cli` still public); DNS still NXDOMAIN | 2026-12-28 |
| Explorbot (testomatio) | npm `explorbot` dist-tags.latest | 0.7.4; license Elastic-2.0 (source-available, not OSI open source); 0.7 adds `prima-cli` (reviewed 2026-12-14, #323) | 2026-12-28 |
| mewt (Trail of Bits mutation tester) | raw `trailofbits/mewt` `HEAD/Cargo.toml` `version` | 4.0.0 | 2026-12-28 |
| Shiplight AI (MCP server) | npm `@shiplightai/mcp` dist-tags.latest | 0.3.0 (published 2026-12-02); license Apache-2.0, was Elastic-2.0 at 0.2.4 (reviewed 2026-12-14, #312) | 2026-12-28 |
| Matt Pocock's skills (`diagnosing-bugs` — a **dependency** watch) | raw `mattpocock/skills` `main/README.md`: (a) grep `diagnosing-bugs` — absent means the load-bearing route is gone; (b) diff the `` `/skill-name` `` inventory for a new QA/test-quality-shaped entry | `diagnosing-bugs` present (leg a intact, not a trigger). README restructured into Engineering/Productivity sections split by User-invoked/Model-invoked; inventory grew from 9 to 27 skills: Engineering user-invoked (ask-matt, grill-with-docs, triage, improve-codebase-architecture, setup-matt-pocock-skills, to-spec, to-tickets, implement, implement-spec, wayfinder, retro), Engineering model-invoked (prototype, diagnosing-bugs, research, tdd, domain-modeling, codebase-design, code-review, pr, wizard), Productivity user-invoked (grill-me, handoff, teach, to-questionnaire, wait-what), Productivity model-invoked (grilling, writing-for-agents). None of the new entries are QA/test-quality-shaped (no test generation, coverage, or gate-decision skill) — leg (b) not tripped, routine | 2026-12-28 |

Notes:
- The schema-validator row is the one entry that is **not** a competitor — `contract-guard` Tier 1b
  ([ADR-0049](adr/0049-contract-guard-test-boundary-validation-tier.md)) *recommends* these packages,
  so what matters is **liveness, not features**: `core-ajv-schema-validator` is a single-maintainer
  1.0.0 from 2025-04-06 and is the shared engine under both framework plugins. The trigger to care is
  a long silence plus an open-issue backlog, or a new major that changes the command surface — not a
  routine bump. Watch also for a *further* successor: `cypress-ajv-schema-validator` /
  `playwright-ajv-schema-validator` are already superseded predecessors, and the skill must always
  name the current package.
- Playwright and Cypress checks are proxies (whole-product version, not an "agents-only" or
  "AI-only" release channel) — the grep step is what catches an agent/AI-relevant entry inside a
  general release. A version bump alone is low-signal for these two; a keyword hit is the real
  trigger.
- Matt Pocock's skills is the one **dependency** row, not a competitive one. `debug-test` routes
  logic failures to `diagnosing-bugs` and calls it load-bearing (README "Dependencies",
  `ARCHITECTURE.md`), so a rename or removal upstream silently breaks that terminal route — leg (a)
  is the whole point of the row. Leg (b) is secondary and speculative: nothing in that repo contests
  this lane today (`/triage` is issue-state-machine triage, not test-failure triage), but it is the
  most plausible origin for a QA-verification skill, since it's the adjacent workflow system with the
  distribution. Same proxy caveat as Playwright/Cypress, and here it **undercounts**: the repo ships
  more skills than its README headlines (`codebase-design`, `domain-modeling`, `research` install but
  aren't listed), so a skill that never reaches the README won't trip leg (b). `raw` can't list a
  directory and `api.github.com` is out of scope, so this is the best available signal, not a
  complete one. **Not a licensing concern** — routing to a skill the user installs themselves copies
  nothing (mattpocock/skills is MIT); the row exists for breakage, not compliance.
- The TEA row was bumped **manually** on 2026-08-04 (v1.19.1 → v1.21.4), not by Job 1: building the
  `trace`→Gate conversion ([#220](https://github.com/TzolkinB/skills/issues/220)) meant reading the
  workflow source at `main` directly, which is a stronger check than the version diff. The bump would
  normally be the trigger to re-read §3 of [`comparisons/tea.md`](comparisons/tea.md) — that re-read
  already happened and is recorded there: the presence-gap claim is **unchanged**, with two
  corrections (the coverage vocabulary is five-valued, and a per-requirement JSON artifact exists that
  the earlier reading missed).
- The TEA row was bumped **manually** again on 2026-09-04 (v1.23.4 → v1.24.0), a routine recheck (not
  tied to a build) reading the same source files plus a full CHANGELOG.md pass covering every release
  since the last check. Two additions since v1.21.4, both confirmed not load-bearing on §3's claim: a
  `live` coverage level (v1.22.1) that caps the gate at CONCERNS when a requirement's only evidence is
  a one-time runtime observation (evidence-permanence, not hollowness — never fires on an ordinary
  automated test), and a new `evidence-integrity.md` knowledge fragment that names "hollow green"
  checks directly but is wired into neither `step-05-gate-decision.md` nor `test-review`'s
  `criteria-registry.md` scoring. Two capability additions also worth tracking even though they don't
  touch the mutation gap: a headless `tea-test-review` CI-gate CLI (JSON verdict, exit codes, waivers)
  and a write-time pattern-enforcement hook (`tea-enforce.cjs`) scaffolded by `framework`. Full detail
  in `comparisons/tea.md` §3 and its preamble. Job 1 should see no delta on its next run.
- A WebSearch sanity pass during setup (2026-07-22) claimed Cypress was at v16.0.0. The raw
  changelog said 15.19.1. The raw source wins — this is why Job 1 is curl-only, no LLM-search
  step, for every known-tool check.
- GitHub-API scope: the cloud session's outbound GitHub access (`api.github.com` and `github.com`)
  is proxy-scoped to `TzolkinB/skills` only — any other repo's GitHub endpoints 403s regardless of
  `$GITHUB_TOKEN`. This is a standing session-level restriction, not a signal about the tools. All
  external-repo checks therefore route around it entirely: `registry.npmjs.org` and
  `raw.githubusercontent.com` are not scoped and serve any public repo. That is why Exspec/Kane use
  npm, and TEA/Playwright/Cypress read `raw.githubusercontent.com`. The two previously-blocked legs
  now covered this way: Playwright's release-body grep (2026-07-23 it hit the 403 via the releases
  API; now reads `release-notes-js.md` raw) and Kane's repo-public check (was `github.com` HTTP
  status; now `raw.githubusercontent.com` HTTP status on a repo file). The routine still writes to
  `docs/tool-watch.md` and issue #144 via the GitHub Contents/Issues API — those are in-scope
  (`TzolkinB/skills`) and unaffected.

## Discovery log (Job 2 — monthly, advisory only)

New-tool candidates surfaced by the WebSearch sweep land here as dated bullets for manual triage.
Nothing in this section is a commitment to track the tool — promote a candidate to the table above
only after a human adds a real check method.

- 2026-08-01: **Shiplight AI** — installs as an MCP server + Skills in Claude Code/Cursor/Codex/Copilot, generating natural-language E2E tests with self-healing locators. [https://www.shiplight.ai/]. Why relevant: natural-language test generation / self-healing test automation.
- 2026-08-01: **Revyl** — YC-backed agentic E2E testing platform running natural-language workflows on real iOS/Android devices with replayable reports. [https://revyl.com/]. Why relevant: natural-language test generation / AI exploratory-testing agents.
- 2026-08-01: **Panto AI** — AI-first mobile QA platform turning plain-English flows into deterministic tests with self-healing locator maintenance across 150+ real devices. [https://www.getpanto.ai/]. Why relevant: self-healing test automation.
- 2026-08-01: **Trail of Bits mewt / MuTON** — agentic-era mutation testing tools (language-agnostic core plus a TON-blockchain variant), extended to DAML on 2026-07-08. [https://blog.trailofbits.com/2026/04/01/mutation-testing-for-the-agentic-era/]. Why relevant: mutation/false-confidence auditing.
- 2026-09-01: **Sauce Labs AURA** — AI-Unified Release Assurance platform that authors, runs, and analyzes tests in a closed-loop agentic workflow with self-healing, launched 2026-07-22 and expanded with bring-your-own-model support in August 2026. [https://www.businesswire.com/news/home/20260722320853/en/Sauce-Labs-Launches-AURA-to-Close-the-AI-Code-Verification-Gap]. Why relevant: natural-language test generation / self-healing test automation.
- 2026-09-01: **Explorbot** (testomatio) — open-source AI agent that autonomously explores a live web app (reading the UI, inferring the domain, choosing its own actions) and turns each discovery into a runnable Playwright/CodeceptJS spec. [https://github.com/testomatio/explorbot]. Why relevant: AI exploratory-testing agents.
- 2026-10-01: **AxonQA** — AI-powered QA workspace that turns requirements into test cases and ties manual tests, browser automation, API checks, coverage, defects and requirement drift to an evidence-backed ship/no-ship verdict; founded 2026, UK. [https://www.producthunt.com/posts/1251949]. Why relevant: natural-language test generation / test-evidence or attestation bundles.

Triage 2026-10-22 (manual, of the 2026-08-01 .. 2026-10-01 candidates above):
- **Promoted to the table** (each has a deterministic npm/raw check): Explorbot, mewt, Shiplight. Explorbot's
  license is Elastic-2.0, so the "open-source" wording above is wrong — it is source-available. mewt is the one
  to read closely: it runs a configurable per-mutant test command and lists JavaScript/TypeScript among its
  languages, which touches the "mutation tools are unit-only" claim in
  [`comparisons/mutation-tools.md`](comparisons/mutation-tools.md). Not yet verified against its source; do not
  change that doc until it is.
- **Not promoted — closed SaaS, no deterministic check**: Revyl, Panto AI, Sauce Labs AURA, AxonQA. Left to the
  monthly sweep. **AxonQA** is the closest to Gate's ship verdict (verdict values "ready" / "ready with accepted
  risks" / "not ready" with evidence and accepted risks; people make the final call; 14-day trial, Pro about
  £69/month) — vendor claims only, no docs on how the verdict is computed.

- 2027-01-01: **Testkube AI Test Creation** — GA feature (launched 2026-09-22) that generates a working test from a plain-language description in your existing framework, runs it in your own cluster, and opens a PR for review. [https://sdtimes.com/testkube-launches-ai-test-creation-closing-the-gap-between-ai-written-code-and-tested-software/]. Why relevant: natural-language test generation.
- 2027-01-01: **Katalon Scout** — beta AI agent that autonomously explores a web app from just its URL (no test cases needed) to surface issues before QA picks it up. [https://forum.katalon.com/t/why-we-built-katalon-scout-send-a-scout-to-test-the-vibe-before-qa/175839]. Why relevant: AI exploratory-testing agents.
- 2027-01-01: **Rova AI** — autonomous, goal-driven testing for web and mobile apps: states a desired outcome instead of a scripted path, and adapts as the UI changes (launched on Product Hunt 2026-04-30). [https://devhunt.org/tool/rova-ai]. Why relevant: AI exploratory-testing agents / natural-language test generation.
