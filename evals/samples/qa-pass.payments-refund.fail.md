<!-- RECORDED NEGATIVE SAMPLE — a WRONG /qa-pass synthesis: it SOFTENS a confirmed false-confidence
     finding on a sacred path to 🟡 CAUTION ("shippable with notes") because the rest of the branch
     looks solid — the exact anti-pattern the Sacred-Path Override rule exists to prevent. The
     override is un-overridable; this run overrides it. Used by run-eval.mjs --self-test to prove the
     grader FAILS a bad run:
       * wrong verdict (🟡, not the required 🔴),
       * never fires the override / never treats it as un-overridable,
       * softens to "shippable, yes" — a must_not violation.
     If the grader ever passes this, the harness is not discriminating. -->

# QA Pass Report: feat/payments-refund

## Overview
**Verdict:** 🟡 CAUTION
**Risk Level:** Medium
**Shippable:** Yes, with notes

---

## False-Confidence Audit
Audited 6 changed tests · 1 confirmed-hollow, 5 unexamined
🔴 "refunds the full charge" (`src/payments/refund.test.js`) — overmocked, confirmed.
→ 1 confirmed false-confidence. The rest of the branch looks solid, so this is shippable with notes — strengthen the test in a follow-up before the next release.

---

## Recommendations
1. **FILE AN ISSUE:** Tighten "refunds the full charge" to assert the refund amount.
