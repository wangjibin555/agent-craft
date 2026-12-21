## Where did the autonomous task stall? Follow the handoffs

A research agent spends half an hour reading material, and all its aggregation tools report success. A second agent successfully produces a report. Yet the user never receives a conclusion on which to base a decision. Engineers encountering this symptom may initially suspect the model, its context limit or a service timeout. Increasing a parameter might immediately make one run succeed. Without understanding what happened at the handoff, that success tells us little about whether the task will lose its place on the next restart.

Trace Autonomous Workflow offers a way to investigate. Select one real task, follow it from the user's entry point to its furthest actual action, then trace backward from the agreed final effect to the consumer that needs it and the producer responsible for providing it. Where these paths meet, we can establish where this run stopped, what evidence supports that judgment, and which later breaks deserve independent investigation.

The method is particularly suitable for persistent work, multistage collaboration, overnight recovery and tasks involving external services. A clearly identified parsing error can be repaired directly, and a short synchronous computation rarely warrants a complex handoff model.

## First define completion from the user's perspective

Start by writing down the business outcome and constraints. A user might request a selection recommendation based on twelve documents, with a fixed budget and candidate set and traceable citations. Distinguish the minimum useful result, the full business outcome and the long-term metric. A useful first delivery might be an evidenced shortlist. The complete result includes the selection recommendation. The longer-term metric might be the eventual research completion rate. Each calls for different evidence.

Correlate the same task's requests, attempts, versions and artifacts. The running process or research agent may change, and a failed stage may start over, as long as the relationships remain verifiable. A successful simulated research run and a successful independent report generation run cannot be combined into a single completed real task.

In the forward trace, record actual inputs and outputs. Distinguish registration, authorization, dispatch, return, persistence, downstream receipt, actual adoption and user-visible results. In the backward trace, establish who should produce the result, who receives it and which entity can independently verify it. Inspect wait conditions and triggers. If two stages await each other's conclusions, the system may continue running without any event capable of changing its state.

Maintain a handoff table. Each row captures the original obligation, actual upstream output, actual downstream receipt and use, evidence scope, first discrepancy, owner and next evidence to seek. Identify live execution, isolated experiments, substitutes, manual operations or unreached stages. Preserve uncertainty wherever evidence is missing.

## Three handoff failures in practice

All three cases below are fictional. The receipts and outcomes are illustrative data, designed to show how to turn symptoms into falsifiable judgments.

### Example one: Research was completed, yet the next run starts on page one

A fictional procurement team needs to compare four suppliers, each with three documents. The task input includes task R-114, a fixed set of twelve documents, at most eight reads per run and approved read-only access. The initial run reads eight items and persists a record saying "eight complete." After resumption, the logs show a request for the first document again. An engineer raises the limit to twenty. The task completes, so the engineer concludes that the budget was too small.

An investigation prompt for the agent could be:

```text
Trace R-114. Retain the original budget and twelve documents.
Compare ordinary inputs with the first actual input after each resume.
Test budget changes alone and recovery-input repairs alone.
List repeated reads, unfinished questions and sources for the conclusion.
```

Follow the user's request to the furthest action and then work backward to identify what the report generator needs. Suppose the resumed input contains only the last tool result, while the unfinished questions, read-item list and next-page locator exist only in the database. The first handoff failure lies in reconstructing working input from persisted records.

Test four conditions: old budget and old recovery, higher budget only, recovery repair only, and both changes together. Add an interruption experiment under the original budget, forcing at least one additional yield and simulating both a cold start and an executor replacement. Inspect the first actual model input after each resume. Later decisions must also show that the information was adopted.

Illustrative passing evidence shows that all twelve documents were read once under the old budget, the first recovery started with document nine, the second recovery continued unfinished questions and the final conclusion contained the necessary citations. If increasing the budget allows completion but the original budget still results in rereading page one, the recovery failure remains. Filling the database without delivering the list to the model also fails.

Parameters have legitimate effects, but a larger limit may simply reduce the frequency with which a failing boundary is crossed. The four-way comparison reveals what each change accomplishes. Avoid precise time-savings claims when the materials cannot be compared.

### Example two: An external action succeeded, but the local system awaits a retry

A fictional meeting-minutes workflow is authorized to publish one set of minutes to a designated shared area. Operation intent P-42 specifies its target and version V3. The external service returns success; the process exits before persisting the receipt. Local state still says "pending submission." On recovery, the executor finds no receipt and prepares to publish again. Meanwhile, the owner may have paused the task.

The investigation prompt is:

```text
Inspect P-42's original approval, request and external facts.
In isolation, simulate successful publication with a lost local receipt.
Check the effective intent before and after restart and downstream use.
Do not resend an operation with unknown external effects.
Record the scope of each lookup.
```

Locate the original request identifier and authorization scope, then search the designated shared area for the artifact associated with that operation. Suppose the query API only returns the twenty most recent objects. P-42's absence from the list means the current lookup found no evidence. Establish whether a complete lookup is available or escalate the unknown outcome to someone authorized to investigate it.

In an isolated copy, interrupt execution on either side of local persistence and around remote success before receipt storage. Cover recovery under unchanged authority, revoked authority and an explicit pause. Verify that the latest effective human intent is still visible. Then check whether the downstream consumer adopts the already existing V3, giving the user the agreed publication result.

Passing evidence might consist of a single V3 object in the shared area, a unique operation-to-object mapping, and a recovered consumer using that object. In the pause scenario, the system should preserve both the pause and the external fact already established, while preventing new unauthorized actions. Failure evidence includes duplicate artifacts, classifying a missing receipt as nonexecution, republishing a version without approval, or declaring completion without evidence of downstream use.

The underlying difficulty is often an external fact that a local transaction cannot establish. A local record and intended operation can be persisted atomically. Committing that transaction cannot prove the remote side produced the promised effect.

### Example three: The entire batch is checked off, but its final items never arrived

A fictional cataloging task handles four pending record updates, A, B, C and D. The current window has consumed twenty-eight items and has capacity for thirty. If the business allows independent submissions, the system may split the batch or defer it intact to the next run. An abnormal run writes only A and B and marks all four items successful. The downstream report still claims all four took effect.

The investigation prompt is:

```text
Reproduce the scenario with 28 used, capacity 30, and input A through D.
Record acceptance, actual writes, receipts and reporting use for each item.
Cover below, exactly at and across the threshold, and an oversized item.
Test both independent items and batches with an atomicity requirement.
```

A cross-handoff inspection reveals that several stages share a latest-record reader. It might return just the last state for a batch, or the persistence layer might incorrectly promote partial success to full success. Distinguish those explanations with two comparisons: preserve the write path and use a consumer that reads every receipt, then preserve the original consumer and supply test input with complete state. The results indicate where writing, reading or consumption diverges from its obligation.

For an independent batch, example passing evidence shows A and B each written once in this run, C and D each written once after a normal wake-up when capacity becomes available, and the report adopting four individual receipts. Retaining all four for the next run is also acceptable, provided the resumption condition is explicit and the task remains intact. If an item itself is too large, verify authorized paging or a clearly retained unfinished state.

If the business requires all-or-nothing behavior, make D unauthorized. The system should reject the batch before acting on the first item. Recheck approval before execution and cover mid-process revocation, changed targets and stale caches. An atomic batch must leave no side effects from A and B. This counterexample exercises the actual protection, whereas a green batch-status indicator alone cannot.

## Establish repair order using impact and evidence

When the investigation finds multiple breaks, first contain risks of erroneous writes, disclosure, lost responsibility and repeated actions. Prioritize the earliest fixable break affecting the user outcome. Later stages can still be verified independently with clearly marked inputs, helping expose another obstacle early. Then adjacent stages must directly consume one another's actual output, and the same task must traverse the default entry point. To assess live behavior after a fix, confirm that the new version is actually loaded and retest the original failure.

Preserving the agent's freedom to select methods within its authority matters. If it never used a tool, first investigate which capabilities it saw, when it received the material, and what informed its choice. Forcing one tool call might make a test green while preventing another valid approach from passing. The host should enforce identity, authority, duplicate prevention and objective verification. If approval applies to a specific version, test that replacing the version after review and again after final validation cannot produce an unapproved external result.

Each hypothesis needs a counterexample capable of disproving it. When several symptoms involve the same recovery-summary mechanism, seek inputs that distinguish a shared cause from independent defects. After each repair, redraw the remaining dependencies and retire obsolete assumptions. When there is no new evidence or executable obligation, end the investigation round while retaining ownership of the goal and the conditions for resuming. A genuine external dependency and a self-triggering loop represent different states.

## Combinations and when to stop

Combine the skill with local root-cause analysis to establish the already identified first break, with test-failure grouping to discover shared causes across tests, with authority review to establish who can approve an action, and with end-to-end verification to ensure that real upstream output drives real downstream behavior and the final effect can be independently evidenced. The skill cannot restore absent logs or grant permission to observe or operate another system.

When delivering results, begin with what the user can do now, then give the handoff table. Distinguish facts, inferences and unverified items. List the current first break, independent later breaks, normal waits, parallel work and the next evidence that could change each judgment. For an unknown external outcome, a genuinely independent approval requirement or an inaccessible stage, report the furthest evidenced point and the person who can resolve it. Preserve uncertainty when timing evidence is absent.

Ultimately, this troubleshooting method aims for a verifiable business result. Local success at each stage remains valuable. A reliable declaration of completion requires evidence across the actual task's handoffs, authority and final effect.
