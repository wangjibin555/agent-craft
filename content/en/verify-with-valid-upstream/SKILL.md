---
name: verify-with-valid-upstream
description: Verify service, queue, orchestration, and agent workflow changes by driving the real downstream consumer with contract-valid upstream input and independently observing business effects. Especially useful when upstream is unavailable, teams develop in parallel, or automatic and asynchronous handoffs need acceptance testing.
---

## Establish the verification target

- Identify the normal consumer, entry point, input contract, next component, and observable business effect. Write an acceptance condition that evidence can falsify.
- Derive valid inputs and expected results from requirements, versioned contracts, verified samples, or an independent reference implementation. Check permissions, identity, version, and prerequisites. Mark any assumption still awaiting confirmation.
- An oracle should fail an implementation that merely claims success without producing the effect, and accept alternative implementations producing an equally valid effect. Derive expected values independently of the code under test.

## Run in isolation

1. Use authorized temporary databases, queues, or workspaces. Simulate unavailable or unsuitable dependencies only outside the test boundary. Preserve real downstream parsing, validation, state changes, scheduling, and execution. Use synthetic data and isolate external side effects.
2. Submit contract-valid upstream input through the normal entry point. For automatic handoffs, observe the default scheduler continuing independently, and record the actual consumer and task identity.
3. Use a known-bad business case or pre-fix implementation to establish that the oracle detects the intended business error, then run a valid positive case. Compare independently observed results, counts, artifacts, and persistent state. Distinguish environment failures from business mismatches.
4. Test duplicate delivery, restart, legal arrival orders, and permission changes as warranted by risk. When an outcome is unknown, look for the effect of the original operation first. Retry for a diagnosed cause or new evidence.
5. Record the first divergence. If valid input never reaches the consumer, investigate wiring and scheduling. If it arrives without the intended outcome, investigate the consumer and oracle. Untouched downstream stages can receive separate valid upstream inputs for segment verification.
6. When upstream becomes available, remove the simulated source and drive one task from the normal entry point to its destination. Verify handoffs, persistent effects, and effect counts. Independent segment results cannot establish continuity for a single task.

## After implementation and repair

Run segment verification after every runnable increment, reusing repeatable entry points. After a repair, rerun the original failing case and affected normal paths. After integration, verify task continuity. If the environment is unavailable, record the specific blocker and recovery condition, and continue independent verification where possible. Observe existing authorization and release procedures.

## Deliver evidence

Record the version, reproducible steps, cleanup, sample provenance, simulation boundary, identities and task identifiers, expected and actual results, first divergence, and unverified scope. Distinguish isolated segment success, isolated end-to-end success for one task, and real integration success. Mark independently reproduced outcomes and results derived from others' records.
