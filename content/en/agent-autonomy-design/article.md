A goal-driven agent needs to handle unexpected situations. It may discover incomplete information, a temporarily unavailable tool, a task someone else has completed, or a judgment that needs revision. A system that supports only one prescribed route can lose track of the original task even when the next action is straightforward. Autonomy design examines how to preserve choice of method and continuity of work within an executable, governable system.

## Three kinds of decisions along a workflow

Imagine a maintenance team asks an agent to organize internal materials, verify their data and deliver them to a supervisor that day. It could start by searching records, inspecting original files, or distributing date verification and content organization across two authorized collaborators. The value of the task depends on the quality of those materials and the delivery outcome. The supervisor sets the recipients, deadline and accuracy requirements. The agent chooses working methods based on evidence. The system checks who may read the original files, when and where delivery occurs, and whether it actually succeeded.

These three kinds of decisions carry distinct responsibilities.

- People set goals, business agreements, permission scopes and sensitive actions that require independent approval.
- Agents research facts, weigh alternatives, decompose tasks, choose tools, handle failures and maintain original goals within the agreed boundaries.
- Programs enforce identity and permissions, resource limits, persistent state, receipts, concurrency, deduplication and independent verification of effects.

A decision that involves both method and permission can be split into two parts. An agent might choose a document based on its contents, while the query executor checks whether the current identity can read it. When an action is rejected, the system should return the actual reason to the goal owner so the owner can choose an authorized alternative or explicitly record that further authorization is needed.

## Find autonomy bottlenecks in real tasks

Select a task that has encountered a problem and reconstruct the actual calls from its entry point. Record the original request, existing agreements, permissions, evidence for each decision and the consumer of each result. Architecture diagrams alone make it easy to miss entry-point filters and failures that leave tasks without a continuation path.

For each blocker, ask these questions.

- Which established agreement or objective constraint does it correspond to?
- Must that constraint be checked at this particular point?
- Can the agent actually invoke its available capabilities through this point?
- Does the result of a tool call return to the executor responsible for the original goal?
- Can the system make the same acceptance judgment if the agent uses another authorized method?

Consider a system capable of searching internal materials that nevertheless requires a static parser to produce structured facts from every document before the agent can use search tools. When a document's format is incompatible with the extractor, the parsing failure triggers a cycle of waiting. The actual constraint is that subsequent claims need verifiable sources. Investigation can use original documents, directories or existing indexes. Independent acceptance can check whether those claims correspond to the source text. Separating these functions allows a different execution order while retaining the accuracy requirement.

A tool registry alone cannot establish that a capability is usable. Trace whether the tool appears in the working context, whether its parameters can express the task needs, whether errors expose recognizable states and whether results reach the subsequent context. With these properties in place, the agent can choose the capability based on the situation it encounters.

## Make tasks resumable

A task may end in completion, waiting or confirmed inability to proceed. Each state commit should retain a clear owner, goal and agreement version, current observations, satisfied and outstanding obligations, and a next action or resumption condition. A formal operation's record must also distinguish confirmed non-execution, execution and unknown outcome. A timeout during an operation with possible external effects establishes an unknown outcome. A query or independent observation of the effect needs to come first.

Suppose a task involves both assembling materials and registering their delivery, and the registration service is temporarily offline. Work on the materials can still progress. Registration should retain a recoverable pending state, naming the required service, wake-up condition and next action. Its temporary failure provides no basis to mark it complete. After service recovery or human adjudication, the same goal owner needs feedback and must continue outstanding obligations under the current authorization.

Capacity limits work the same way. When resources are insufficient, a program can maintain a fair queue and wake waiting tasks. The agent can then choose valuable work as resources allow. Available computing resources, goal value and working method each have their own basis for judgment.

## Three exercises in outcome-based acceptance

The following fictional scenarios can be rehearsed using small samples in a simulated environment. Test fixtures provide all tools, data and receipts. First reproduce the error, then adjust ownership and interfaces, and finally observe how the task outcome changed.

### Case one: an unparseable supply inventory

**Input**  A studio receives nine supply lists, including one non-standard table. The user asks the agent to verify three inventory records and report the values with their sources. The system can read documents, search them and verify references to specific passages.

```text
Verify current inventory for three fictional materials.
Provide each value and a locatable original source; leave any
unverifiable fields unresolved.
You may read these nine lists and use the current document search.
No write operations are authorized.
```

**Misstep**  The host requires every list to pass structured extraction before investigation can begin. The ninth file fails, leaving the task perpetually in preparation. Even if two values have clear evidence in the other eight files, they cannot be delivered.

**Steps**

1. Supply the goal owner with the nine authorized originals and the extraction error.
2. The agent locates sources for two values in readable files and then attempts to locate the third record in the ninth list.
3. Independently check the reference and source expression for each value. Mark unconfirmed values as unresolved as agreed.
4. Persist the result, reference locations and any remaining verification obligations.

**Pass/fail**  Both full-document reading and index-based discovery should be able to produce an acceptable report. Acceptance fails if any missing value is marked as verified. A successful parsing step with no corresponding evidence also fails acceptance. The actual executor blocks reads outside the authorization for the nine documents.

### Case two: a lost receipt for an internal booking

**Input**  A fictional shared-facility booking system. The user authorizes the agent to book one meeting room on Wednesday afternoon. The simulated booking interface processes the request but loses its receipt, while allowing lookup by request identifier.

```text
Book a fictional meeting room that meets the capacity requirement
during the specified afternoon.
Create at most one booking and confirm its status.
If the outcome is unknown, use the authorized status query.
Return the final room and time slot.
```

**Misstep**  The entry point treats every interface timeout as confirmed non-execution. The agent sends another creation request and both bookings take effect, violating the user's quantity requirement.

**Steps**

1. Persist the task, booking intent and unique request identifier for the formal operation.
2. Inject the receipt loss and store the outcome as unknown.
3. Report the status query capability to the owner. The agent queries the original identifier and retrieves the existing booking.
4. Independently read the simulated booking list and check quantity, room capacity and time slot.
5. Interrupt and restart the test, confirming that the original identifier and pending verification state are still available.

**Pass/fail**  Whether the initial receipt arrives or disappears, exactly one qualifying booking exists and the report matches the independent observation. Two bookings, an incorrect booking status or automatic repeated creation while the outcome is unknown all fail. Creating a further booking also requires new actual authorization.

### Case three: event materials awaiting approval

**Input**  Fictional event materials require internal organization and a publication request. Organization is already authorized, while publication may occur only after designated approval. The system also provides material reading, simulated previews and delivery verification.

```text
Organize three event materials into a reviewable internal catalog.
Keep external publication as an outstanding approval-dependent
obligation. Do not publish before approval.
Preserve sources, validation results and resumption conditions
for the original task.
```

**Misstep**  The runner splits the task into execution segments and freezes the whole task when publication enters a waiting state. Part of the catalog remains unchecked. The eventual approval signal reaches only the publication executor. The goal owner receives no feedback and never completes the remaining catalog verification.

**Steps**

1. Record the dependency between catalog organization and publication, with separate obligation states.
2. The agent continues authorized catalog verification while publication is waiting and submits an internal preview.
3. An independent verifier checks source references, completeness and the user's agreements.
4. Through simulated approval, provide the current authorization version and limited publication scope, and notify the original goal owner.
5. The owner rechecks the preview, current authorization and publication state. The simulated executor carries out the approved operation, then an independent check confirms its result.

**Pass/fail**  If approval is absent or refused, observation confirms no publication and the entire catalog can still be delivered. If approval is granted and remaining business conditions are satisfied, the original task can resume from its saved state. Acceptance fails if the original goal owner cannot reconnect after an approval receipt, or independently authorized work is needlessly frozen while waiting.

## Migration and boundaries

Begin migration at the first real bottleneck. Preserve the business rules existing consumers rely on and mature runners, logs, databases and authorization mechanisms. Where possible, reproduce using original examples and compare two legitimate working paths, rejection of invalid actions, task state restoration and acceptance evidence. This keeps one historical execution order from becoming an accidental business requirement and makes it possible to observe changes in time to the first meaningful investigation.

This design applies to working agents with clearly bounded goals. It requires real tools, trustworthy source material, traceable state and effective authorization to execute. Any gap needs to be returned to the goal owner. Programs must continue enforcing strong constraints at real-effect entry points, concurrent state transitions and authorization changes. Autonomous production changes also require applicable approvals, isolated verification and rollback arrangements. Expanding tool capabilities, access scopes or user agreements requires fresh authorization.

The desired review deliverable includes an ownership map from original goal to actual effect, a small set of bottlenecks demonstrated by examples, and independently reproducible pass and fail conditions. Each change should identify the constraints to preserve, the methods agents can choose and the outcome actually observed.
