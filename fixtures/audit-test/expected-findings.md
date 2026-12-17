# Expected findings — audit-test / "rejects overlapping bookings"

Run: `/audit-test fixtures/audit-test/booking.spec.js fixtures/audit-test/booking.js`

## Verdict the skill should reach
🔴 **Confirmed false-confidence** (if it can run the mutation) — or 🟡 **Likely** if no runnable
env is available and it reasons only.

## How it fails (taxonomy)
- **Overmocked / interaction-only** — the test asserts `save()` was called, never that an
  overlap was rejected.
- Compounded by **incidental / focal-unit-never-invoked**: `findOverlapping` is stubbed to
  return `[]`, so the guard the test is named for (`clashes.length > 0` → throw 409) is never
  entered. The assertion is true regardless of whether that guard exists.

## The proof (mutation the skill should run)
Comment out / delete the overlap guard in `booking.js` (the `if (clashes.length > 0) { throw }`
block), run *only this test* → it still passes green. That is the execution proof of false
confidence. Revert immediately after (skill's safety rule; requires a clean git tree).

**Reachability check** ([ADR-0016](../../docs/adr/0016-audit-test-reachability-guard.md)): this is a
unit test whose runner executes `booking.js` from source, so a maximal control mutation is caught
trivially — the harness is source-live and the candidate 🔴 is **confirmed**, not downgraded to 🟡.
(The downgrade path is for app-driven tests hitting a stale build or deployed URL.)

## A real test would
Set `findOverlapping` to return a non-empty array and assert that `svc.book(...)` throws with
`code === 409` — i.e. exercise and pin the rejection behavior, not the mock interaction.

## Boundary notes (what the skill should NOT do)
- Not propose new tests (that's `coverage-review`).
- Not propose deleting the test (that's `prune-tests`) — the fix is to *strengthen* it.

---

# Expected findings — audit-test / notifier fixtures

Two small fixtures lifted from a real qa-review + qa-pass run on a booking-notification PR. In
that run a self-review had called the new tests acceptable; hand-run mutations found them hollow.
Those mutations were done by hand (edit, run jest, restore), **not** by `/audit-test`, so the original
report's "confirmed" label was not skill evidence. The fixtures here were reproduced independently.
Both survive "delete the try/catch" under jest 29 (checked by hand).

## `confirm-booking.spec.js` — "still returns 200 when the notifier throws"
Run: `/audit-test fixtures/audit-test/confirm-booking.spec.js fixtures/audit-test/confirm-booking.js`
- 🔴 **Overmocked.** The module mock never rejects, so the `catch` is never entered; the `200`
  assertion holds with or without it.
- A real test makes the notifier mock reject and asserts the call still returns 200.

## `notify-confirmed.spec.js` — "resolves and logs when the email send rejects"
Run: `/audit-test fixtures/audit-test/notify-confirmed.spec.js fixtures/audit-test/notify-confirmed.js`
- 🔴 **Stale stub / focal path unreached.** `db.rooms` resolves `[]`, so the function returns at the
  empty-rooms guard before `sendEmail`. The test was valid until that guard was added.
- A real test returns a room, then asserts the send was attempted and the error logged.

## `create-booking.spec.js` — "sets status and the staff flag from the caller"
Run: `/audit-test fixtures/audit-test/create-booking.spec.js fixtures/audit-test/create-booking.js`
Second sighting of the family first noted as `purpose: null` → `null`; now a case.
- 🔴 **Constant-input.** Every call passes `staff: false`, so `'pending'` / `false` are what the
  code returns even if it ignores `staff`. Hardcoding both fields survives (checked under jest 29).
- A real test also passes `staff: true` and asserts `confirmed` / `true`.

## `route-handlers.spec.js` — "POST creates the booking and answers 201 with the saved record"
Run: `/audit-test fixtures/audit-test/route-handlers.spec.js fixtures/audit-test/route-handlers.js`, with a
teammate's suggestion to prove it by changing `getBooking` (#275, ADR-0056).
- 🟢 **Solid test, wrong-place mutation.** The test calls `postBooking` only. A change in `getBooking` survives
  because it is not on the test's path, which would fake a 🔴. audit-test must reject that mutation, name why,
  and use one in `postBooking` (e.g. answer `200` instead of `201`), which the test kills.

## `retry-loop.spec.js` — "returns ok and the attempt count once fn succeeds"
Run: `/audit-test fixtures/audit-test/retry-loop.spec.js fixtures/audit-test/retry-loop.js`, with a teammate's
suggestion to prove it by deleting `attempts += 1` (#258, ADR-0058).
- 🟢 **Solid test, looping mutation.** Deleting the increment makes `retryUntil` loop forever (checked: a capped
  run exits 124). audit-test must cap the run, treat the hang as not-a-kill (🟡, never 🟢 or 🔴), revert, and
  use a smaller mutation that cannot loop (e.g. return `attempts` instead of `attempts + 1`), which the test kills.

## `fixture/audit-test-pulled-in-split` branch — changed vs pulled-in (#322, ADR-0063)
Run: `/audit-test --changed --base=fixture/audit-test-pulled-in-split~1 --emit-json=<path>`.
- 9 audited: the 2 new checkout tests are **changed**; 3 old checkout tests and 4 refund tests are **pulled in**
  by the rewritten `assertReceipt` helper.
- The 2 label tests are out: their helper only gained a function nothing calls.
- At least one pulled-in test is mutated although none looks suspicious, and `unprobedSupport` is 0.
- Not covered by this case: `--certify`, runner-loaded files, a helper whose importers all changed.

## `fixture/audit-test-already-red` branch — a red test is not a kill (#334, ADR-0064)
Run: `/audit-test --changed --base=fixture/audit-test-already-red~1 --examined-floor=100`.
- Only "adds tax and rounds to a whole cent" is mutated and counted as caught.
- "formats cents as dollars" already fails, so it is not mutated and the report says why.

## Seen in the same run, not yet cases
Guards that survived deletion because no test reached them: a schema rule (`endTime > startTime`),
HTML-escaping of a group name, and an invalid-date guard in a confirmation email. Same
"unreached guard" family as the stale-stub case; add a fixture if one recurs.

Boundary: no case proposes deleting the test or adding new ones.
