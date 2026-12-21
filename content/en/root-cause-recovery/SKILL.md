---
name: root-cause-recovery
description: Locate causal conditions behind repeated failures, stalled engineering or automation workflows, and missing successor actions; apply a falsifiable, minimal repair and verify that the original task resumes. Use for genuine blockers with an uncertain cause.
---

## Root-cause recovery

Each troubleshooting round should generate meaningful new evidence or verifiable progress toward the original objective. Fix simple problems with established causes directly and retest.

### 1. Locate the first real divergence

- Record the original task, acceptance criteria, active version, authorized scope, and unresolved side effects.
- Trace the normal entry point through production, transfer, consumption, persistence, and subsequent actions. Identify the last action that genuinely succeeded and the action expected immediately afterward.
- Distinguish failure, normal progress, legitimate waiting, and stages that have not yet been reached. Locate the first observable divergence.
- Form a falsifiable causal hypothesis. Reuse the same input, version, and available evidence where practical. Use the cheapest single-variable comparison to determine whether changing that condition restores the original path. Treat correlation as provisional evidence.

### 2. Select and design a repair

- Compare the costs and effects of removing the cause, using an available alternative, performing a partial recovery, and isolating affected actions. Prefer the smallest reversible change that eliminates the common cause.
- Specify the causal condition to change, the responsible party, the observable next action, positive and negative acceptance criteria, and the conditions for recovery or exit.
- Preserve valid historical outcomes, ownership, and applicable identity, authorization, concurrency, deduplication, and independent verification constraints. Make formal writes within existing authorization. Query trustworthy records before retrying an operation with unknown side effects.
- Adapt investigation methods, reversible isolated experiments, and independent verification within authorized scope. Pause only actions that depend on the blocker and continue independent work.

### 3. Execute and retest

- Isolate potentially conflicting work and prepare observations of subsequent stages. Reuse unaffected evidence from the same version or demonstrably equivalent conditions.
- Repeat the failing path from the normal task entry point. Verify that the original failure has disappeared, the intended outcome is real, and the expected successor action occurs.
- Check that valid alternative methods can pass and that merely completing prescribed steps will fail when the intended outcome is absent. Verify applicable authorization, deduplication, and concurrency negative cases according to risk.
- If the result still fails, locate the first real divergence again and update the hypothesis or repair. Change verification methods when repeated attempts produce no new evidence. Keep unknown external effects pending verification.

### 4. Report succinctly

Record the blocker and causal evidence, repair mechanism and scope, verification actions and results, remaining gaps, and the next observable action. Distinguish isolated experiments, actual loading, execution through normal entry points, and the final outcome. Declare completion only when the original acceptance criteria are met. For a genuine external dependency, report the condition for resuming and continue independent work.

### Example

A batch job has generated a report, but the publishing process is still waiting. Confirm that the report exists and identify its write version. Compare the completion event with the identifier expected by the consumer. Change only the identifier mapping in a controlled experiment and confirm that the consumer publishes the same report. Verify that duplicate events yield a single publication and that an absent report still causes the process to wait. Preserve the original report to avoid unnecessary regeneration.
