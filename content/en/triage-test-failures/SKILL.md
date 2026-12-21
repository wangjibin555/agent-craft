---
name: triage-test-failures
description: Diagnose test failures, integration regressions, recurring fix-and-test cycles, and questionable assertions. Use the current behavior contract and first observable divergence to distinguish implementation defects, test errors, changed requirements, and runtime conditions. Assess impact and design verification.
---

## Triage test failures

Start with the outcome owed to the user and preserve the failing evidence. Several causes may contribute to one failure, and the cause may remain unresolved. In diagnostic-only tasks, leave code, tests, and configuration intact.

## Reproduce and locate the first divergence

1. Preserve the command, versions, inputs, assertions, effective configuration, permissions, and timing conditions. Identify the applicable current contract and its authority.
2. Compare a baseline and candidate in isolation with equivalent inputs and conditions whenever possible. Record the last matching point, first observable difference, assertions reached, and actual effects.
3. When a prerequisite fails, mark later assertions as unreached. Run another experiment with valid prerequisites to check downstream obligations independently.
4. Group failures by common cause while preserving the original count and per-failure mapping. Identical messages can have different causes, and failures shared by both versions can reveal longstanding defects.

## Categories and distinguishing experiments

| Category | Distinguishing evidence | Treatment |
|---|---|---|
| Implementation defect | Valid input under applicable permissions violates the current contract or produces a forbidden effect | Correct the earliest violation and preserve the counterexample and neighboring paths |
| Test error | Fixture, simulated behavior, timing, or observation differs from the real entry point. Correcting that difference allows the original obligation to be evaluated | Correct the fixture or observation while preserving the meaning of the business assertion |
| Changed requirement | An explicit decision supersedes the old requirement, so the assertion excludes a currently valid outcome | Cite the old and new requirements, update the assertion, and test counterexamples to the new rule |
| Environment or parameter | A controlled comparison with unchanged logic shows that resources, effective budgets, network, or time settings explain the difference | Distinguish experimental conditions from supported runtime conditions and record an implementation defect as well when appropriate |

Error messages and pass rates alone are insufficient. Keep the cause unresolved when evidence is missing.

## Verify obligations and actual effects

- Check whether a different legitimate method can fulfill the same obligation and whether expected steps without the required effect cause the test to fail. Identify the contractual basis for mandated steps.
- For multistage workflows, reconcile the original request, actual inputs, permissions, downstream receipt, and observable effect. Record material supplied later separately.
- Distinguish unreached, denied, waiting, completed, and unknown outcomes. If an unknown outcome might have side effects, establish its state before deciding whether to repeat execution.
- For loops and timeouts, note the first point of stalled progress, duration, retries, and actual call counts. A longer timeout or repeated execution alone cannot establish a cause.
- Judge causation and whether the current objective is blocked separately. Permission violations, duplicate effects, lost results, and failures in required paths block affected actions. Deferral requires an applicable rule, an owner, and a condition for resumption.
- After isolated reproduction, run the affected complete path on one fixed version and independently check the effect. Tests that produce real side effects require actual authorization.

## Output

For each group, report original failure count and mapping, current obligation and authority, first-divergence evidence, category and confidence, unreached assertions, actual impact, minimal treatment, and verification result. When evidence is missing, propose the next distinguishing experiment. Distinguish code changes, isolated verification, and real-runtime verification according to what was actually completed.
