---
name: long-task-continuity
description: Advance, resume or hand off long-running tasks using acceptance checks and short checkpoints. Use for multi-session engineering and research, or when repeated attempts consume context without progress. Skip one-step tasks.
---

# Keep long tasks moving

This skill is MIT-licensed.

## 1. Establish the main thread

Record the original outcome, permission boundaries, observable acceptance checks and dependencies. Give each check a pass condition and evidence source. Reuse an existing task board or status document. Create a short checkpoint only when work must resume later and writing is permitted. Keep one session responsible for a single goal by default; don't open another just to shorten history.

## 2. Advance one acceptance check at a time

1. Read the latest checkpoint. Verify relevant versions, inputs, environments and prior evidence. Read files or logs as needed rather than replaying the entire history.
2. Choose one unmet check whose dependencies are ready; prioritize checks that unblock later work. Run the smallest verification that can distinguish the outcomes. Unknown is not a pass.
3. Update the checkpoint in place with still-valid decisions, new evidence and the next action. Keep large logs, screenshots and reports at their source; record locatable references and their scope.
4. After two attempts without new evidence, do not repeat them unchanged. Change the observation point or hypothesis, or record the blocker and resumption condition. If an action with side effects has an uncertain outcome, verify actual state before retrying.

Checkpoint format:

```text
Goal / permission boundaries:
Checks: <ID> <pass|fail|unknown|blocked> — <evidence location, version or run ID>
Confirmed decisions still in force:
Next: <one action>; pass if: <observable result>
Blockers and resumption conditions (if any):
```

## 3. Split only independent work

Split when a branch can be accepted independently, its inputs can be pinned and its result can be integrated. Hand off the goal, scope, evidence references, deliverable, pass condition and actions that must not be repeated or exceed authorization. Name the main-thread owner and change owners. The main thread checks whether the result applies to the current version before updating acceptance. Keep work on the main thread while acceptance dependencies remain unstable.

## 4. Close and measure

Finish only when all required checks have evidence. If external input or approval is needed and no independent work remains, report the exact blocker, completed checks and resumption condition. The skill neither starts background jobs nor expands permissions.

To measure cost, distinguish current context from cumulative input and output, cached from uncached input, and main-session from delegated use. Tool time is not model usage; neither cache hits nor splitting sessions guarantees savings.
