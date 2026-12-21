## Give the agent a valid upstream input and let the real downstream finish

Suppose three teams are building a task orchestration system. Upstream event delivery is unfinished, while downstream consumption logic is ready. It is tempting to conclude that “every module's tests pass.” Yet when integration begins a few days later, event identities cannot be matched, task dispatch never starts, and no final result appears. Everyone tested their own functions, but nobody established that a normal upstream message could make the actual consumer work.

Verify with Valid Upstream offers a method for verifying each runnable stage. Put unfinished dependencies outside the test boundary, supply input conforming to the real contract, observe how the production implementation interprets and processes it, and independently inspect the business outcome. Parallel teams can uncover their own interface, scheduling, and execution problems early. Once the interfaces are connected, the same acceptance criteria can verify an entire task.

Here, validity covers data format, identity, version, prerequisite state, and permissions. Parsable JSON only establishes syntactic correctness. A task that requires payment authorization but lacks it, or a message referring to a version that has yet to be committed, may be unsuitable as a positive case.

## Four principles

**Define the effect first.** Ask whether the user or next component receives the required result. A file's existence, expected persisted database records, and confirmation that the actual consumer received its input are more direct than a success label in a log. If a program that performs no operation at all can satisfy the acceptance conditions, revisit the oracle.

**Preserve the real downstream path.** Replace only the unfinished source and dependencies outside the scope of the test. Real parsing, validation, queuing, scheduling, storage, and execution must participate. When testing automation, trigger the normal entry point, then let the system carry on independently. A tester manually invoking the next function can establish evidence for that function or component alone.

**Keep acceptance independent of implementation.** Derive answers from requirements, protocols, or independently trusted samples. Avoid duplicating the algorithm under test in the test itself. Prefer to examine externally observable artifacts and allow different valid implementations to pass the same outcome criteria. Establish the sensitivity of the oracle with an intentionally incorrect sample or the pre-fix version. Discovering an environment failure is different from detecting a business error.

**Converge segment evidence on a single task.** Temporary inputs let downstream stages progress independently. Receiving task A, processing task B, and observing task C's output cannot establish an end-to-end pass. Once dependencies are ready, remove intermediate substitutes and run a single traceable task through the default entry point to completion.

## From method to execution

Begin with one falsifiable acceptance goal, such as “when a valid import message arrives in the queue, the normal consumer should automatically persist three records, and after one duplicate delivery the number of effective records should remain three.” Select an input source, confirm versions and prerequisites, and create an isolated database, queue, or temporary workspace. Reuse existing test tooling where possible. If building a new fixture, add only the environment capabilities required for the verification.

First observe a known negative case. For example, the old implementation loses the third record, so an actual database read should return two and trigger the count assertion. Then run a normal sample with the same oracle. If it fails, trace the stages of input generation, delivery, actual receipt, processing, and persistent effect to find the first divergence.

Tracing this sequence reduces blind retries. If the consumer never received valid input, its execution logic has yet to be observed. Changing it to appease the test would be premature. If the input violates the contract, fix the fixture. If independently observed results disagree, repair the business logic or revisit the acceptance basis. An unconnected next stage can receive separate, valid preceding-stage input for independent verification, allowing investigation to continue around a single failure.

All three cases below are fictional. The values, systems, task identifiers, and test outcomes illustrate the verification method.

### Case one: Thumbnail sizing and independent artifact verification

A fictional image service raises the minimum side length for square thumbnails from 32 to 64 pixels. The normal development module should receive a change request, update the code, and produce a candidate snapshot. A 48-pixel image should become 64 pixels wide. A 96-pixel image should stay at 96.

A task for the agent could read as follows.

```text
Submit change request P-15 to the development module in a temporary workspace.
The input contract specifies a minimum side length of 64 and preserves other sizing rules.
Let the real module produce a candidate snapshot and run independent
acceptance against that snapshot.
Calculate output widths for fixed inputs (48, 96), expecting (64, 96).
Confirm that the old version fails the first case. Record the candidate and results.
```

A common mistake is reading the configuration file in the test and comparing the minimum-width field with 64. Such a test passes even if the resizing program ignores that field. Another mistake is manually editing the workspace and directly calling the target function. This establishes behavior only for the corresponding fragment of code.

In isolation, simulate the tool request or upstream change message, allow the real development module to generate a versioned snapshot, then build and run an independent acceptance script from that snapshot. Expected results for the fixed inputs come from the written policy, without invoking the resizing function to generate the expected values.

Suppose the old version produces (48, 96). The first case fails, demonstrating that acceptance distinguishes the old rule. A candidate producing (64, 96) passes this segment. If it produces (64, 64), the second case fails, indicating damage to normal resizing. To verify earlier task dispatch as well, the default dispatcher must acquire P-15, and the task identity recorded in the final snapshot must agree with P-15. This is an additional layer of evidence.

### Case two: Asynchronous arrival order and unique effects

A fictional document export system waits for two conditions: the document is ready, and export is permitted. Once both hold, the system automatically produces an archive record. Upstream work is distributed across two teams. Either event may arrive first, and the system may receive duplicates or restart.

```text
Create an isolated queue and database for document D-42.
Submit contract-valid ready(D-42, version=8)
and grant(D-42, version=8) events.
Use separate cases to verify ready first, grant first,
and both prerequisites satisfied before startup.
Replay the same events, then query the archive table and object store.
Expect exactly one archive for D-42 version 8 in each case.
Confirm that a mismatched version produces no archive.
```

A common mistake is waiting for two Boolean fields to become true, and then manually calling the export function. This conceals a scheduling defect that checks prerequisites only when receiving grant. The test should create real contract-valid events, submit them through the original entry point, and let the consumer respond independently without performing state transitions on its behalf.

Reset the isolated environment for each case and record ordered messages, task identifiers, and consumer receipts. Before execution, independently confirm that the archive is empty. The ready-first case might succeed, but if the archive remains empty when grant arrives first, that legal order has failed. Investigate the scheduling condition following arrival of the last event. After repair, rerun both cases and check the scenario with both prerequisites already satisfied before startup.

Passing evidence consists of exactly one archive record for D-42 version 8 in each case, exactly one corresponding archive effect in object storage, no additional object after replay, and zero archives for mismatched-version events. You can also submit a new task after a simulated process restart to confirm that deduplication has not blocked the entire queue.

### Case three: Permission and delivery in an agent import workflow

A fictional team-material import agent receives a work order and converts records from a designated test directory into a structured index. It should check current permissions when it accepts a task; permissions might also be revoked while the job is running. An index consumer service ultimately ingests the generated data.

```text
Create three synthetic records, A, B, and C, in an isolated directory.
Create import order I-73 with authorization limited to test-input.
Expect one record each for A, B, and C in the downstream index.
Submit through the work-order entry point and let the real agent
and index service continue. Read the actual index for comparison.
Run two more cases: deny authorization before starting, and
revoke authorization before execution. Observe actual writes.
```

A common mistake is fabricating an import-complete receipt and checking the final work-order state. Such evidence does not establish that all three records ever appeared. Another mistake is expanding production permissions to simplify testing. Instead, use synthetic records in a temporary directory and independent index, and exercise test permissions consistent with the contract. Any necessary permission-service substitute remains confined to the isolated environment.

In the normal case, the real work-order consumer acquires I-73, and the index service receives the three objects it generated. Independent queries return the set {A,B,C}, each exactly once, with consistent task-chain identity. The normal path passes. In the case where authorization has been revoked before execution, the presence of A in the index constitutes a failure even if the agent ultimately reports denial. To pass, no unauthorized writes may occur, and normal authorized tasks must be able to continue.

If the index team has not connected its service yet, independently verify that service with contract-valid simulated agent outputs. Once the connection is available, use a single traceable task such as I-73 to traverse the full path and verify the association between its work order, artifacts, and index records.

## Suitable scenarios and boundaries

The method fits inter-service messages, asynchronous callbacks, agent tool invocations, workflow orchestration, and multi-component repairs. It is particularly useful for unfinished dependencies, parallel development, complicated integration protocols, and systems where event order or duplication affects outcomes.

Its effectiveness depends on contract quality. If the upstream format and behavior are purely hypothetical, the value of the segment pass is limited. Record assumptions awaiting confirmation and check them against the actual producer as soon as possible. Simulated environments may fail to reflect real network delay, operational quotas, data distributions, and concurrent loads. Those conditions require dedicated tests. Isolated success also cannot expand operational permissions or automatically authorize a release.

Combine the method with unit tests to locate fine-grained errors and contract tests to obtain valid inputs from protocols and samples. Combine it with fault injection, idempotency testing, and end-to-end testing to gain evidence of recovery and overall continuity. Select the dimensions relevant to each objective; repeating every possible test in every iteration is unnecessary.

## What to deliver

Deliver the candidate version, input provenance, entry point, simulation boundary, execution commands, cleanup procedure, task identity, expected outcomes, and independently observed results together. Distinguish segment passes, isolated end-to-end passes for the same task, and passes involving real connected dependencies. Give explicit status to consumers never reached, environments unavailable for execution, and assumptions yet to be verified. Keep the original failing case for retesting after repairs, and fill in cross-component evidence after integration.

The resulting verification record answers a specific, consequential question: if the real upstream submits a valid task, what outcome does the system produce, and how much of the normal business path does the evidence actually cover?
