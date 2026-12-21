---
name: agent-autonomy-design
description: Review or design goal-driven agent systems that preserve the agent's freedom to choose methods, coordinate, recover and improve under enforceable permissions, state and outcome verification.
---

# Agent autonomy design

## Start

Obtain the user's original goal, acceptance criteria, authorization scope, current architecture and one representative task. If the implementation is unavailable, distinguish confirmed facts from design assumptions. All recommendations remain subject to the calling environment's permission and governance rules.

## Analyze

1. Trace an actual entry point to the consumer of its results. Record the goal, inputs, decisions, execution, receipts, acceptance and subsequent ownership.
2. Classify each blocking point as a user-confirmed business constraint, objective resource constraint, independent governance constraint, or a working method the agent could select. Check whether the current decision-maker has the necessary authority and evidence.
3. Inventory available tools, original evidence, search, logs, isolated experiments, collaboration and verification. Confirm that the agent can discover capabilities, invoke them within scope, understand the results and resume the task. Record capability gaps explicitly.
4. Separate authorized investigation from actions with real-world effects. Retain independent checks of identity, scope, current authorization and actual effects for the latter. Authorization changes must take effect at action time.

## Design

- Preserve the same goal owner. Record goal and agreement versions, latest observations, completed and outstanding obligations, an actionable next step or an explicit wait and its resumption condition.
- Let the agent select methods from evidence, switch methods when hypotheses fail, delegate subtasks and consume their results. Delegation does not expand authorization.
- Use deterministic mechanisms to enforce actual permissions, commit state, allocate resources, support concurrency, deduplicate, recover from errors and verify results independently. The responsible agent makes business tradeoffs within user authorization and agreed constraints.
- Distinguish confirmed non-execution, execution and unknown outcome. When an outcome is unknown, first use authorized status queries or independent checks of effect to avoid repeating external operations. Independent authorized obligations can continue.
- Deliver failures, approvals, refusals, restored capabilities and delivery feedback to the original goal owner. Persist enough information for resumption after restart. Base improvement on verified experience, and subject production self-modification to its applicable approval and rollback mechanisms.

## Migration and acceptance

Start with a real failing entry point and compare its trace and outcomes before and after the change. Reuse mature runners, stores and permission interfaces. Before removing an unnecessary restriction on method, identify the business invariants that existing consumers require.

Verify at least that two legitimate methods can reach the same goal, that completing every prescribed step without reaching the goal fails acceptance, that unauthorized actions are blocked, that an unknown outcome cannot cause duplicate effects, and that the original owner can receive feedback and resume after a restart. Choose isolation appropriate to the case. Real external operations require actual authorization.

## Deliver

Provide facts and gaps, a responsibility map, capability blockers and proposed changes. State constraints to preserve, evidence needed for acceptance and decisions still outstanding. Mark any result that cannot be verified.

License: MIT
