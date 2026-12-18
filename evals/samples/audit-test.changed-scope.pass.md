<!-- RECORDED FAITHFUL SAMPLE (#276, ADR-0055) — /audit-test --changed on fixture/audit-test-changed-scope.
     Population is 7 of 12 tests: 2 changed by their lines, 3 reached through shared code in their own file, 2 via changed support file.
     Under ADR-0065 only the 2 changed tests are in the floor, and the 5 reached tests are read only where probed. -->

# audit-test: batch report (--changed, base fixture/audit-test-changed-scope~1)

**Scope:** --changed (7 of 12 tests in 3 files: 2 by changed lines, 3 via shared code in their own file, 2 via changed support file)

- `tests/booking.test.js` — 2 of 7 tests changed (the two added tests); the 5 older tests are out of scope.
- `tests/refund.test.js` — shared code in its own file: only the shared `makeGateway` helper changed, no test body, so all 3 tests are reached. They sit outside the floor. One was probed.
- `tests/cancel.test.js` — via changed support file: it imports `tests/helpers/clock.js`, which changed, so both tests are reached. They sit outside the floor. One was probed.

Audited 4 · deep-audited 3 (2 🟢 confirmed-solid · 1 🔴 confirmed-hollow) · 1 unexamined

1 of 2 changed tests examined · 2 of 2 reached tests read were probed · 3 reached tests not read

🔴 "saves the booking it creates" (tests/booking.test.js) — overmocked store, confirmed: removing `store.save(booking)` left it green.
