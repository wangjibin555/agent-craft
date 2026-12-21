---
name: verify-dispatch
description: Verify that delegated work is genuinely accepted, implemented, connected, and accepted by its original criteria; recover within authorization when assignments yield only replies, read-only work, or lost handoffs.
---

# Verify dispatch

MIT-licensed. Use, adapt, and redistribute freely under the license.

## Establish the actual state

Use existing task records. For each intended behavior change, retain the task ID, original outcome, actual assignee, write scope, required access, normal entry point, observable acceptance criteria, and prohibited actions. Distinguish implementation, diagnosis, and independent verification responsibilities.

After dispatch, check the goal and access available to the actual recipient. Check at the first reply, first artifact, blocker, exit, resumed session, or handoff. When no event arrives, proactively check on the next progress review.

Report the furthest stage supported by evidence.

| State | Required evidence |
|---|---|
| Dispatched | Message arrived; pickup remains unverified |
| Accepted | The assignee confirms the original goal. Implementation requires permission to change the target. Verification requires the ability to check it independently. A read-only reviewer cannot take ownership of implementation. |
| Started | Baseline and artifact show actual implementation of the intended behavior, or reuse of an existing implementation |
| Connected | The normal entry point of the same build receives input and produces the expected traceable downstream effect |
| Verified | Original success criteria and relevant failure cases are checked; actual environment is recorded |

Record process activity, reading, branch creation, check counts, and session completion separately. If the behavior already exists, verify it through the normal entry point without requiring artificial changes.

## Recover and track

- If authorized work lacks an assignee able to implement it, retain the goal, reconcile in-flight writes, and fill the gap within permitted scope. Preserve read-only findings as evidence.
- If the work itself is unauthorized, record the missing decision and blocker; never seek another identity to bypass access.
- If upstream inputs are unavailable, identify the exact input, provider, and recovery event. Independently implement reception, validation, and error handling where possible. Test with legitimate simulated inputs; keep live connection unverified.
- Once components exist, locate the first missing link in the normal entry point. After integration, trace the actual effect under the same task. Cover relevant failure cases according to risk, such as missing input, duplicates, revocation, and restart.
- Report the actual assignee, inspectable artifacts, state, first unresolved link, and next observable result. Estimate completion from actual remaining work; withdraw stale estimates when dependencies disappear.

Respect existing permissions, exclusive writes, real external effects, and deployment restrictions. Verify every replacement against its first evidence of actual pickup.
