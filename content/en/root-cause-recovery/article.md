## How a blocked task gets moving again

Some of the most expensive moments in automated engineering occur after logs have been collected, candidate fixes have been proposed, and perhaps three changes have already been made. The task remains stuck while the agent consumes time and context. Every attempt appears to add something, yet it is difficult to say which step brought the user closer to the result they originally wanted.

The root-cause recovery skill gives this work a basic structure. Start from the original objective, locate the first real divergence, establish a causal hypothesis that evidence can disprove, choose the smallest practical repair, execute it, and verify it through the original entry point. Two questions measure the value of a round. What new evidence did we obtain? How far has the task actually progressed?

This skill suits live troubleshooting in complex engineering work, repeatedly failing tests, multistage automated tasks, and workflows missing successor actions. A local problem with a clearly established cause and repair can be fixed and verified directly. All three cases below are fictional demonstrations of how the approach works across different failure types. Their data and results are illustrative.

## Find the first actual divergence

A workflow often includes an entry point, data production, message transfer, result consumption, persistence, and subsequent execution. The final symptom may be an error on a page, a missing report, or a result the user never receives. The causal condition may occur much earlier. Modifying the location where the error appears can introduce another failure and obscure the original problem.

During investigation, put the expected actions alongside actual records. Establish the entry parameters and running version, identify the last action that demonstrably succeeded, and confirm the action expected immediately afterward. Narrow the search through logs, persisted records, and independently verifiable results. For example, a producer recording task completion establishes that it finished its part. Whether the consumer actually obtained the data requires separate confirmation.

A useful hypothesis specifies a condition that can change, a prediction, and evidence that would disprove it. Keep the version, input, and experimental environment consistent where practical, changing only one suspected condition. If the original path remains blocked afterward, update the hypothesis. Conversely, an error disappearing after a restart is insufficient evidence of a cache problem. The restart may have reloaded configuration, released resources, and reestablished connections together.

## Three troubleshooting cases

### Case 1 | A successful artifact never reaches the next stage

In a fictional document generation system, task R-204 has produced the object report/R-204.pdf at 09:30. The object is 18,420 bytes and has digest h1. The system subsequently emits a completed event. The publishing process should establish a publication record for the same object and return a link. Ten minutes later, the user still has no link, and the page displays a generation timeout.

An easy mistake is to add three retries to the generator. This repeats the generation workload and may overwrite the timestamp or contents of the first artifact, complicating investigation. A missing publisher record is also insufficient to conclude immediately that the message was lost.

Give the agent the skill along with a prompt like this.

```text
Investigate the successor action for fictional task R-204.
The artifact is 18420 bytes, digest h1. Do not regenerate it.
Trace the completion event and publication record from the normal entry point.
Locate the first divergence and perform a single-variable comparison.
Preserve the artifact. Verify handling of duplicate events and missing objects.
```

Compare the illustrative records. The producer did write the object, and the consumer received the event. The event contains the identifier reportId, but the consumer reads task identity from jobId. The resulting empty value causes the event to enter a pending queue. The first divergence occurs immediately after the consumer parses the identifier, far downstream of generation time.

To verify this hypothesis, consume the same event twice in an isolated environment using the original object. The previous mapping leaves the consumer waiting. The corrected mapping reads R-204, obtains digest h1, and establishes its publication record. Changing the event mapping is a small design decision. It preserves evidence of successful generation and follows the identity semantics the consumer already supports.

For the acceptance test, complete the workflow from its normal task entry point and check that the link actually received resolves to the correct object for R-204. Deliver one event again to test deduplication, and submit an event for an absent object to verify legitimate waiting. Passing evidence consists of one valid link, one publication record, and the same artifact digest. A log claiming "publication succeeded" still fails acceptance if the link cannot be opened.

### Case 2 | A test fixture no longer satisfies a business prerequisite

A fictional reservation system introduces a rule requiring appointments to occur during store opening hours. Six calendar display tests and two appointment modification tests fail in the existing regression suite. All report OUTSIDE_HOURS. The test inputs specify opening hours of 10:00 to 18:00, a fixed clock of 12:00, and a reservation fixture set to 09:00 the following day.

Someone might propose restoring the old rule so that the reservation endpoint accepts all times, or changing every assertion to expect an error code. The first approach loses the new business constraint. The second provides no evidence that calendar display and reservation modification still work. Eight identical errors also cannot establish that all failures have the same cause. A failed prerequisite may conceal additional defects further along the path.

```text
Investigate eight failures following the introduction of opening-hours validation.
Fixed clock: 12:00. Opening hours: 10:00-18:00.
Identify each test's intended behavior and prerequisites for reaching it.
Change only the reservation fixture's time and compare results on the same version.
Preserve the opening-hours rule and verify that out-of-hours bookings are rejected.
Do not use a lower failure count alone as the completion criterion.
```

First establish that these tests concern calendar display and appointment modification. Confirm the business contract genuinely requires reservations within opening hours. Examine the failure location of each test. All eight are rejected while creating their reservation fixture, before reaching their behavioral assertions. Change only the appointment time in the fixture to 11:00 the next day. Keep the application version, store identity, fixed clock, and assertions unchanged. In the illustrative results, all six display tests and one modification test pass. The remaining modification test finally reaches its body but still fails.

Locate the first divergence for that remaining test again. Its date display uses the local date while the API returns a UTC date. Continue with the same reservation object, inspect the conversion point, and verify it against the established store time-zone convention. Recovery of the overall task requires actual correct calendar display and reservation modification results.

Passing evidence includes all eight original behavior assertions being reached and passing, continued rejection of a 09:00 reservation, and successful booking within opening hours. If only the original six display tests are run after adjusting the fixture, the evidence supports partial recovery. Full test results cannot be inferred from the pass rate. Fixture repairs also require a legitimate business prerequisite as their justification.

### Case 3 | Waiting for an external receipt and avoiding duplicate effects

Consider a fictional file distribution workflow. Task D-18 must send version v3 of a design package to controlled storage and register it in a publication manifest after receiving confirmation. The client call times out, but no confirmed failure receipt exists locally. The task has been suspended for twenty minutes. The queue also contains two independent document preflight jobs.

The most dangerous attempt is to upload the file again immediately. A timeout only establishes that the client did not receive an answer in time. The write may already have occurred. If the first write succeeded, retrying may create a second file, generate version ambiguity, or cause duplicate downstream processing. Suspending the entire queue also wastes processing capacity that the independent work could still use.

```text
Recover fictional task D-18, publishing file version v3.
The upload call timed out. Its actual write status is unknown.
Query trusted storage records first using the existing request identifier.
Retry only if the original request is confirmed unwritten and authorization remains valid.
Verify file version, digest, manifest registration, and deduplication.
Continue the two independent document preflight jobs.
```

In the example, the existing request identifier q18 corresponds to stored object d18-v3. Its digest matches the local file, and its save time precedes the client timeout. The causal hypothesis is that the confirmation was lost in transit while the write itself succeeded. Compare the storage record, actual object contents, and trustworthy request ownership to verify that they agree. Next use the existing registration interface to establish the missing manifest item for that object, preserving the original upload record and ownership.

Verification should query the actual stored object and final manifest. Confirm that exactly one version-v3 package exists, the manifest refers to that same object, and processing q18 again creates no second record. If the file query interface is temporarily unavailable, retain a pending-verification status. State that resumption requires a new check of the actual external effect associated with q18. The two independent preflight tasks can continue to completion.

Acceptance in this case includes authorization. Registration must preserve the existing responsibility and permission requirements. Expired authorization cannot result in a new formal write. Restoring only the local task marker cannot establish that the package arrived intact or was registered correctly.

## Boundaries and combinations

This skill improves the effectiveness of troubleshooting, but its conclusions remain limited by the quality of the evidence. Concurrency, timing, resources, and external services can make single-variable experiments difficult to reproduce. When that happens, narrow the observation window, add correlation identifiers, or use an experiment closer to the actual entry point, stating which variables could not be controlled. With insufficient evidence, preserve candidate hypotheses and unknown states. Avoid presenting one coincidental success as an established conclusion.

Recovery costs also matter. When an existing capability can produce the correct output safely, an alternative path may be more reasonable than broad refactoring. When an external dependency blocks just one item, isolating that action preserves capacity for other work. In continuously running workflows, identity, authorization, persistence, and deduplication conditions should carry through from design into verification. Recovery logic must preserve existing valid outcomes.

Pair this skill with workflow tracing to reconstruct the real actions at each stage. Use test failure triage to group related failures into verifiable hypotheses. Once a repair is made, combine it with verification driven by valid upstream input, allowing real data to reach downstream components through the normal entry point. Use an independent check to confirm the final result where needed. These practices share the original task's acceptance criteria, with each stage accountable for its own evidence.

## Closing a recovery cycle

A good recovery report states the first real divergence, evidence supporting the cause, the selected repair, actual execution results, and what comes next. If a genuine dependency remains, identify its owner and the condition for resuming. Continue independent work within the authorized scope.

Finally, ask one simple question. Can the result the user originally needed now be obtained through the normal entry point? With verifiable evidence that it can, the recovery cycle is genuinely complete. If the answer remains unclear, return to the specific gap in the evidence chain and continue investigating.
