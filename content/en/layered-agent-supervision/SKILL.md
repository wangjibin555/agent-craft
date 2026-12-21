---
name: layered-agent-supervision
description: Coordinate complex, long-running multi-agent work through unified scheduling, isolated execution, independent acceptance, read-only oversight, and a verifiable handoff ledger.
---

## Scope

Use when multiple agents collaborate across several phases, share interfaces or resources, and require sustained handoffs, course correction, and unified acceptance. Execute simple independent tasks directly.

## Establish layered responsibility

- The lead coordinator owns the user's goals, authorization, decisions, priorities, and final acceptance criteria. Assign a single accountable owner to each shared entry point, integration, and release.
- Execution coordinators partition work by independently deliverable outcomes. Each task has one accountable owner and one direct assigning supervisor. Agree on exclusive write scopes and assign common interfaces to a designated integrator.
- Independent reviewers start from the original goal and verify the actual outcome, counterexamples, and version through normal entry points. Return failures to the original owner for correction and rerun the original failing path.
- Read-only oversight checks for drift, duplicate assignments, unclaimed responsibilities, resource conflicts, unnecessary gates, and ineffective tests. Report evidence, impact, and corrective proposals to the lead coordinator. Escalate material risks promptly within existing authorization.

## Dispatch and handoff

Maintain one shared ledger with these fields for each task:

| Field | Meaning |
| --- | --- |
| Goal and task | Original requirement and independently verifiable deliverable |
| Responsibility | Current owner, direct supervisor, reviewer |
| Scope | Exclusive write location, dependent entry points, and version |
| State | Sent, claimed, active, submitted, accepted, effective, or blocked |
| Evidence | Actual first action, deliverable location, verification results |
| Recovery condition | Blocking facts, remaining obligations, next action |

After dispatch, confirm that the owner has claimed the assignment and produced a verifiable first action. If the owner's work becomes read-only investigation, retain the findings and assign a single new owner to the implementation task. Confirm relinquished write authority and the last version before transferring ownership.

Before parallelizing, check for existing owners, actual dependencies, and resource capacity. Reuse existing assigned sessions first; continue independent work. While waiting on external results, prepare real downstream entry points, evidence mappings, or unrelated independent tasks.

## Schedule by evidence

- Track the furthest completed action, the first failing step, and the next falsifiable outcome. For recurrent failures, investigate their common cause and correct the earliest failing condition.
- Distinguish isolated tests, simulated results, real calls, persisted outcomes, and independent acceptance. Reuse evidence across versions only when relevant behavior is demonstrably unaffected.
- Integrate and accept completed items promptly under the original criteria. Restrict milestone blockers to actual dependencies and safety constraints. Changes to goals, criteria, or permissions require a decision by the authorized party.
- Update the ledger on events and use periodic checks to identify omissions. Report progress changes, material risks, real milestones, and next actions. Avoid generating duplicate assignments through monitoring.
- If parallel or independent review capacity is unavailable, report the reduced assurance and preserve evidence and outstanding acceptance obligations.

## Close the task

The lead verifies all original requirements, authorization, and actual delivery. Oversight independently checks for omissions. For unfinished items, record evidence, the accountable owner, recovery conditions, and next action. Tell the user which outcomes are effective, awaiting acceptance, or blocked.
