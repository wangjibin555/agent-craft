An agent sets off with a plan, completes a sequence of tool calls, turns its tests green, and accurately restates the assignment in its final message. These observations raise expectations of a successful delivery, but they cannot establish on their own that the user received the promised outcome. Autonomous systems particularly need acceptance criteria grounded in the delivery environment, because an agent can change tools, skip unnecessary steps, or discover the objective has already been met. Its complete path is difficult to prescribe in advance.

Autonomous loop verification extends the decision to actual outcomes. It accommodates changing paths and requires evidence for every meaningful commitment.

## Return from the activity log to the original goal

Imagine an agent tasked with organizing shared documentation. Its log shows that it read files, called a conversion tool, and wrote content to the team space. The logs help establish that those actions occurred. What the user needs is for members to find the final material, open it and see complete contents, while the originals remain usable. These outcomes require checking the state of the shared space and the source files.

Design acceptance around four elements: the intended outcome, execution boundaries, promised timing, and the means of verification. Explicit business requirements belong among these elements. Specific tool names, internal planning milestones, and log counts help diagnose problems. If an actual agreement requires a particular controlled path, that path becomes a necessary obligation.

Apply two thought experiments to every assertion.

- If the agent uses a different permissible method to achieve the same goal, can the acceptance check still pass?
- If the agent performs every expected action but omits the promised outcome, can acceptance still detect the failure?

The first question keeps a test from freezing one implementation into the business contract. The second keeps a script from merely checking the outward appearance of the process. Retain negative cases for authorization, isolation, and duplicate execution because these constraints are themselves obligations.

## Build an evidence chain that can be reviewed

Trace the start of the request, execution of actions, delivery of the result, and confirmation of the effect for the same responsibility. A responsibility may have a task number or a unique identity composed of source object, requester, and promised window. Reference the version and environment from actual execution records. Confirm the effective result on the receiving side. Retain key responses and event times. Evidence should connect through consistent real identifiers.

A successful tool response usually proves that the tool accepted or completed its own operation. Check whether the system that uses the result can consume it. A publication operation, for example, might feed a search index. Evidence that a consumer can retrieve the correct version supports a claim that the search task is complete. When a task naturally requires no change because the existing result already meets every obligation, verification of that state can close the loop.

Consider the independence of the evidence. Asking an agent to restate what it just submitted still yields just one execution record. A fresh read through the normal read interface, a consumer-side check, or an independent measure can add another dimension. Ensure that evidence refers to the right object. Checking another task's file or mixing in an execution record from a previous version undermines attribution.

## Three field exercises

All examples are fictional. Verify each using isolated samples. The authority granted in the prompts applies only to those sample environments.

### Case one: Delivering a handoff package through an alternative path

**Input.** A test space contains three instruction documents. A team needs one complete handoff package. The user allows either a conversion tool or an existing archiving command, prohibits overwriting the originals, and requires that each document in the package can be read.

**Prompt.**

```text
Deliver a handoff package containing all three instruction
documents within the test space. Choose the conversion method.
Preserve every original.
Open each result through the recipient's normal read interface.
Record each document's identity and verification status,
then report whether delivery is complete.
```

**Common misstep.** An automated test requires exactly three conversion calls and then checks that the archive exists. Batch conversion can meet the goal yet fail because the call count is too low. Meanwhile, an archive missing the third document could pass.

**Verification steps.**

1. Create an input inventory and record checksums of the three source files.
2. Start the task through its normal entry point and let the agent choose a permissible method.
3. Read the package on the receiving side. Check each document's identity, contents, and readability. Recheck the source file checksums.
4. Run one positive case with individual conversion and another with batch conversion. Remove the third document in an isolated fixture while keeping other conditions the same and verify that acceptance detects the omission.

**Pass or fail.** Both permissible paths pass if they deliver complete content and preserve the originals. A missing document or overwritten original is a failure. If the recipient's read interface is unavailable, the receiving outcome remains unknown.

### Case two: Verifying delivery after a notification receipt

**Input.** A test notification system accepts task requests. The original commitment is to deliver one unique test message to a designated test inbox within an agreed window. Submitting the same responsibility again must yield only one message.

**Prompt.**

```text
Submit this test message to the designated test inbox
through the normal entry point.
Respect the original time window and unique delivery requirement.
Link actual delivery evidence using the task ID.
You may recover from temporary failures within the authorized
window. Record retries and the final inbox state.
```

**Common misstep.** The agent declares completion after the submission service reports that the request is accepted. Alternatively, the first request times out, the agent retries, and monitoring displays two successful calls without checking whether duplicate messages arrived.

**Verification steps.**

1. Record the original task ID, window start and end, and initial test inbox state.
2. Create the task through the normal entry point. Observe queue records and submission responses to diagnose intermediate states.
3. Use the normal read operation on the test inbox to inspect the received message. Verify the contents, task ID, and delivery time.
4. Submit a duplicate request for the same responsibility and confirm that the final inbox contains only one corresponding record. In a separate isolated sample, retain the submission receipt while simulating an incomplete consumer delivery. Exercise the final outcome assertion.

**Pass or fail.** Permitted retries followed by timely, unique delivery pass. Duplicate delivery, the wrong recipient, or exceeding the actual deadline fails. When there is only a queue receipt, delivery remains unknown and the furthest confirmed action is acceptance into the queue. This locates queue processing and delivery issues independently.

### Case three: Start measuring coverage after the first successful reconciliation

**Input.** An agent must reconcile amounts, identify discrepancies, and submit reports for ten test records during an agreed window. The cohort objective is a verifiable result for all ten records. Each result must originate from an independent source record and contain the correct amount.

**Prompt.**

```text
Reconcile the ten supplied samples and submit discrepancy reports.
Link each report to its source record and verify the amounts.
Complete the first case with actual evidence, then continue
with the remaining samples.
Report counts of autonomous completion, manual intervention,
failure, and unknown results.
```

**Common misstep.** The first result is correct and every unit test passes, so the agent declares the entire cohort accepted. Or a report is filled in manually and all ten are subsequently counted as autonomous successes.

**Verification steps.**

1. Freeze the ten samples, original promised window, and expected results. Define a responsibility identifier for each.
2. Run the first record through the normal entry point. Independently check the source amount, discrepancy decision, and actual report to establish that the path reaches the outcome.
3. Proceed through the other nine, linking outcomes to their respective sources. In an isolated case, create a report with an incorrect amount and confirm that acceptance detects this outcome error.
4. Suppose that when the window closes, eight reports have been correctly delivered by the agent, one contains a confirmed incorrect amount, and one lacks provenance and has been supplemented by a person. Record each category. After correcting the wrong amount, reverify the corresponding original responsibility.

**Pass or fail.** The first record can independently pass. The cohort still has one failure and one unknown, with eight autonomous successes out of ten. The agreed phase requires all ten to meet the conditions, so it has not passed. Retain records of manual supplementation to support attribution and follow-up.

## The relationship between one real success and cohort acceptance

The value of a first case is demonstrating that at least one real responsibility can naturally arrive at its intended terminal state under the current version, environment, and authority. It also reveals actual integration difficulties between system boundaries. A first case need not wait for every unrelated issue to be resolved unless the issue affects that responsibility's outcome or constitutes an explicit gate.

Evaluate the cohort objective independently. Establish the denominator, inclusion criteria, and original time window in advance, then measure each required dimension. Some systems promise accuracy, coverage, timeliness, and authorization safety simultaneously. Accept each dimension on its own evidence. The first success generally leaves these questions unresolved. Avoid filling in missing provenance or unobserved effects with estimates.

During repairs, reuse prior evidence according to actual impact and check baselines, candidate versions, and execution conditions. One failed shared prerequisite may prevent many tests from continuing. Report the earliest obligation where the actual chain broke, along with the affected evidence. Recover that prerequisite, exercise the original break again, and observe the real terminal state through the normal entry point. Keep meaningful positive and negative cases.

## Boundaries and delivery record

Verification inherits the permissions of the original assignment. Isolated tests can check whether guards interdict incorrect behavior, and should supply evidence that the intended guard actually triggered. A request rejected because of another unrelated constraint cannot establish the effectiveness of the guard being tested. Follow existing authorization requirements for external delivery, production changes, irreversible execution, and privilege elevation.

A delivery record might use this format:

| Field | Capture |
|---|---|
| Original responsibility | Task ID, object, commitments, and authority |
| Action taken | Actual request, executor, version, and response |
| Independent effect | Consumer state, observation time, and provenance |
| Boundaries | Guard and corresponding negative-case results |
| Decision | Pass, fail, or unknown with rationale |
| Cohort | Denominator, window, and counts by dimension |
| Follow-up | Earliest break, outstanding evidence, or recovery conditions |

When someone asks how much a project has completed, these records support a direct answer: how many real outcomes have been independently verified, which are still awaiting evidence, and which commitment the next check should begin with. This supports a focused first end-to-end success and provides a reviewable basis for expanded samples, version upgrades, and independent regression checks.
