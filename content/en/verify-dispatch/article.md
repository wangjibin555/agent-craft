After work is dispatched to several agents, a row of green status indicators appears quickly. One agent reports reading the implementation, another summarizes potential changes, and another returns a full page of test results. At delivery time, the default entry point still uses the old behavior. The person originally asked to implement the change has left the session, and the replacement believes they were asked only for advice. Every reply may be thoughtful while the original assignment still lacks an implementing owner.

A straightforward practice helps: after dispatch, verify with evidence how far the work has actually advanced. The verify-dispatch skill turns that practice into a repeatable check.

## From message delivery to acceptance results

A dispatch involves several distinct facts. The system sent a message and received a successful response. The recipient accurately understood the intended outcome and has the ability to deliver it. Even when both are established, implementation needs an actual artifact as evidence. Compressing these facts into one status can hide the most important missing link.

| Stage | Inspectable evidence |
|---|---|
| Dispatched | Find a delivery record |
| Accepted | The assignee confirms the original goal. Implementation requires permission to change the target. Verification requires the ability to check it independently. A read-only reviewer cannot take ownership of implementation. |
| Started | Compare against baseline and find a relevant implemented artifact or evidence of actual reuse |
| Connected | Normal entry point of the same build drives the expected, traceable downstream effect |
| Verified | Independently check original acceptance criteria and pertinent counterexamples, identifying the actual test environment |

Each row has its own significance. A read-only agent can complete an excellent diagnosis. Its report demonstrates completion of the diagnosis and can save time during implementation. If the original assignment required a behavior change, that report still needs an implementer to act on it and perform the associated checks.

Sometimes the requested behavior already exists. In that case, verification through the default entry point can suffice, with no requirement to add code merely to demonstrate effort. Status reflects facts, so verified existing implementation can supply sufficient acceptance evidence as well.

## Check the moments when assignments are easily lost

Retain enough meaning when sending a task. Beyond an identifier and goal, specify the permitted write area, where input comes from, the normal caller, where to observe the effect, and actions outside authorization. After several handoffs, the recipient must still understand what the original task requires.

The first reply can establish understanding and capability. The first artifact can establish actual implementation. Exits, session resumptions, and handoffs merit additional checks because the executor might have changed and write ownership might still be occupied. When no new event arrives, check actual execution status and artifacts at the next ordinary progress review. Existing task records are enough.

If you discover the original goal silently changed from implementation to analysis, preserve the analysis and then address the implementation vacancy. Investigate outstanding writes from the previous executor before redispatching or taking over within authorized scope. Inspect the replacement's first artifact. When necessary external authorization is unavailable, retain the blocker and wait for the real authorization event; meanwhile, work independent of that input may advance.

## Three complete exercises

The following three cases are fictional. Names, task identifiers, and sample data are for illustration.

### Case one: the date filter report is complete

**Input.** An internal reporting application only supports filtering by the current date. Task R12 asks for custom start and end dates with the existing report page as the normal caller. Changes to the filter component and query parameter conversion layer are authorized. Downstream must receive a definite date range, and a query crossing a month boundary must return the corresponding records.

**Example dispatch.**

```text
Take R12 and implement custom date ranges.
Use the existing report-page entry point and change only
the filter component and parameter conversion layer.
First confirm acceptance of the original goal and write scope.
Provide a file or commit location with your first artifact.
At completion, select a cross-month interval through the page,
inspect what parameters the query receives and which records
the report returns, and cover an invalid interval as well.
```

**Common misstep.** The executor returns research findings, identifies the two missing date fields precisely, and presents two possible solutions. The dispatcher marks R12 complete. The report still queries the current day. Inspection reveals the actual executor received a read-only assignment. The investigation has value, while implementation ownership remains vacant.

**How to proceed.**

1. Open the original dispatch and the assignment received by the actual executor. Check that implementing a custom range remains the goal and confirm that the read-only restriction applies to the executor.
2. Preserve the findings and inspect existing commits and in-flight writes. Record the diagnostic work as complete and implementation as pending pickup, retaining the task ID and acceptance conditions.
3. Fill the vacancy inside the authorized write scope. When the first implementation artifact arrives, compare it with baseline and establish that date input and parameter conversion have actually changed.
4. On a runnable candidate, select a cross-month range through the existing report page. Inspect the start and end dates actually carried by the query and match them to returned records.
5. Try an end date earlier than the start date and check the expected validation feedback.

**Passing and failing.** The actual page must pass the correct range and display the corresponding records, and invalid ranges must receive the expected handling. That evidence supports acceptance under the original criteria. If dates can only be passed in a unit test, evidence of connection through the page is still missing. Research reports, type declarations, and active sessions cannot establish this result by themselves.

### Case two: appointment cancellation stalls at a handoff

**Input.** A fictional appointment system needs a cancellation capability. The goal of B07 is to cancel an appointment that has not started, using its normal detail page. The appointment should become canceled, its time slot should reopen, and repeated clicks should not create duplicate notifications. The initial implementer writes a cancellation function and leaves the session. A second executor takes over.

**Example handoff.**

```text
Continue B07 and complete the remaining cancellation work.
Read the existing cancellation function and inspect the current
commit. Confirm exclusive write ownership has been released.
Connect the appointment detail entry point to the same behavior;
trace appointment status, time slot, and notification.
Preserve existing rules for appointments that have started.
Use the isolated test environment; no real external notifications.
The first artifact must show the normal entry point reusing
the existing implementation or adding necessary wiring.
```

**Common misstep.** The replacement sees that the previous executor wrote a cancellation function, runs only its unit tests, and reports that everything passes. The detail page has no action calling it. Notification deduplication exists only as a mock assertion. Adding more tests of that same function cannot close the gap between the entry point and downstream.

**How to proceed.**

1. Confirm the previous implementer released write ownership. Identify the branch and version containing the cancellation function, then compare the replacement's implementation access and original assignment.
2. Inspect the normal cancellation action in the detail page. Follow the call into the service and check the appointment data and the time-slot read endpoint. Identify the first missing call.
3. The new implementer adds that connection or directly uses a complete existing implementation. The first artifact needs to correspond to this path.
4. In the isolated candidate, create an appointment that has not started and cancel it through the detail page. Independently read appointment status and time-slot availability. Verify that the isolated notification receiver's records correspond to that same appointment.
5. Repeat the request, then try canceling one that has already started. Independently read the records again to verify idempotency and preservation of the existing business rules.

**Passing and failing.** Normal cancellation produces the expected status and time-slot changes. Repeated delivery preserves the result, and an appointment that has already started is not incorrectly canceled. Together these observations support acceptance. Internal function checks alone support at most the started stage. If complete wiring already exists, it can be verified through the normal call without writing a second cancellation function.

### Case three: supplier samples have not arrived

**Input.** A fictional procurement system needs to receive delivery confirmations from a partner. Task S03 includes format validation, inventory synchronization, and duplicate-message protection. The partner has yet to provide formal authentication authorization and message samples. The team already has permission to modify its local receiver and has confirmed the basic field contract.

**Example dispatch.**

```text
Take S03. Implement local receipt and inventory protection
against the confirmed basic field contract.
Use clearly labeled simulated messages in isolation.
Record missing formal authentication or samples, their provider,
and the event that allows integration to resume.
Do not fabricate partner authentication or use live business connections.
Report local-receiver evidence and pending live integration
conditions separately. Once legitimate samples arrive,
verify actual effects through the authorized normal entry point.
```

**Common misstep.** One response is to freeze the entire assignment because upstream is missing. Another is to send multiple agents to seek access independently, or even report local simulation success as completed partner integration. Both responses obscure facts and remaining obligations in the original task.

**How to proceed.**

1. Distinguish already authorized local implementation from partner integration permissions that have yet to be granted. Record missing formal inputs and the authorization event required to resume integration.
2. Confirm the implementer's write access to the receiver. Use legitimate isolated simulation data to verify required fields, inventory writes, and duplicate-message protection.
3. Preserve the original requests, processing logs, and readback results as a baseline for future integration. State that these observations cover the local receiving path.
4. Once real inputs and authorization arrive, start integration in the permitted environment and inspect receipt and inventory effects through the normal entry point.
5. If the real payload differs, trace the first field that fails to meet the contract. After fixing it, rerun the same input-to-result verification path.

**Passing and failing.** Successful local sample checks can satisfy the local portion of acceptance. Real partner integration requires evidence from the corresponding integration. While authorization is missing, retain a precisely described blocker. Synthetic messages and local assumptions cannot establish that an actual partner has sent a confirmation.

## Boundaries and result records

This practice applies to assignments with established goals and acceptance conditions, including handoffs, session resumptions, waits for external prerequisites, and integration of individually implemented components. Pending scope approvals, production releases, real external notifications, and unauthorized data access remain governed by their corresponding permissions. Changing the executor cannot remove an objective authorization constraint. Where exclusive write ownership exists, confirm its release before assigning someone else.

For each progress update, extract a few facts from existing records: the actual executor, inspected files or runtime artifacts, furthest evidenced stage, first missing link, and next observable result. If a completion estimate has lost its basis, state what is missing and estimate again once the dependency or actual artifacts appear. Even when a session is compacted or ends mid-task, the next executor then has enough information to reconstruct the implementation path and continue the original assignment.
