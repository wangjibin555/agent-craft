## Four problems behind a red report

Twenty scenarios turn red during a regression run. One engineer proposes repairing the service. Another suspects the tests. A third wants to increase the timeout. Each could be right, and each proposal could lead the team to change the wrong thing. When an agent takes over the investigation, that uncertainty matters even more. Within minutes, it can edit the code, rewrite assertions, rerun the suite, and deliver an all-green report, moving much faster than a human can review it. The important question is which promise to the user has actually been restored.

This skill organizes failure diagnosis into competing explanations that can be distinguished through evidence. It asks the agent to show how the original failure occurred, where behavior first departed from expectations, what supports the classification, and what effect was observed after verification. It turns recurring attempts to fix red tests into an investigation with concrete deliverables.

## Start with independently observable facts

A test result is an observation. An assertion expresses an expectation about the system, the environment provides the operating conditions, and the code embodies an implementation. Any of those elements can be wrong. Green results have limits too. If a test double guarantees that every operation succeeds, tests can pass while the real downstream service cannot receive the request.

Begin with the current obligations. For example, an order must enter the delivery queue after payment succeeds, and the same payment notification may trigger at most one shipment. Find their basis in confirmed requirements, interface contracts, or business rules. Then freeze the original failure evidence, including versions, commands, inputs, permissions, clocks, effective configuration, and individual assertions. Those records should make it possible to identify what each later experiment changed.

Compare the previous version with the candidate using the same input. Record the last matching observation and the first divergent one. If the first divergence is in authentication, the later amount-calculation assertion has yet to execute. Preserve that fact and investigate the calculation obligation with another legitimately authenticated sample. Otherwise a single prerequisite failure can be mistaken for several algorithmic defects.

Group failures by shared cause while preserving the original list and the mapping between failures and groups. The same error code may have different causes. A failure on the previous version may reveal a longstanding defect. The investigator must account for both possibilities.

## Four classifications and their evidence

**Implementation defect.** A valid request fails to produce its owed outcome, or an action produces an effect outside its permitted scope. The evidence should connect the first violation to an observable impact on users. Duplicate consumption records, for example, support a duplication claim. Two internal method invocations alone cannot establish that a customer was charged twice. A typical treatment is to correct the earliest violation, retain the original counterexample, and check neighboring paths.

**Test error.** Fixtures, simulated behavior, timing, or observation points fail to represent the real entry point, preventing the test from correctly examining a current obligation. This classification needs a controlled experiment. Correct only the test discrepancy, retain the same business constraint, and see whether the assertion can now evaluate the intended effect. Deleting the assertion cannot establish this explanation.

**Changed acceptance requirement.** A confirmed new requirement supersedes an old one, causing the old assertion to exclude a currently valid result. Its authority must explain the change, and additional tests should establish the boundaries of the new rule. If the only evidence is the developer's interpretation, leave the dispute unresolved.

**Environment or parameter problem.** With the same program logic and input, runtime resources, effective limits, network conditions, or timeout configuration explain a divergence. Record the effective values and support the conclusion with a single-variable experiment. If supported default conditions also cause the system to break a business promise, classify that as an implementation defect as well.

Several classifications can coexist, and confidence should change with the evidence. The following three fictional scenarios illustrate how to apply these judgments.

## Three reusable worked examples

### Example 1 · Replayed notifications trigger two shipments (fictional)

A warehouse service receives two deliveries of the same payment event. Two tests fail, one for the number of shipment records and another for inventory changes. The current contract permits repeated message delivery and allows only one shipment instruction per order. The input is order O-204, event E-81, and quantity 2. Both requests are legitimate. The baseline records one shipment and reduces inventory by 2. The candidate records two shipments and reduces inventory by 4.

A prompt for the investigating agent:

```text
Preserve the original requests and assertions for O-204.
Replay the baseline and candidate in an isolated warehouse
test environment. Locate the first appearance of the second
shipment instruction. Inspect actual shipment and inventory
records. Diagnose only; report evidence and proposed treatment.
```

Presented with two failing tests, a tempting misstep is to modify the inventory and shipment services separately, or restrict the test to a single message delivery. The investigation starts with the event deduplication records. Both requests successfully reach the downstream service, and the candidate has moved deduplication after creation of the shipment record. The first divergence is the second request's shipment write. The inventory change is another consequence of the same cause.

The proposed repair restores deduplication before writing and ensures that concurrent replays cannot circumvent it. Once implementation is authorized, verify the original sequential replay, concurrent delivery, and the neighboring scenario involving two distinct events. Evidence of a pass includes exactly one shipment for O-204 and an actual inventory reduction of 2, while two independent orders still ship successfully. An extra shipment or an incorrect inventory quantity constitutes failure. The diagnosis can therefore group both original red tests as one implementation defect and retain each assertion's verification result.

### Example 2 · A test double and an old assertion collide (fictional)

A document review workflow can submit files to an archive service after human approval. Its current protocol permits an immediate 200 result and also a 202 asynchronous acceptance followed by a status lookup for the final outcome. Three scenarios fail, concerning normal approval status, pending archival status, and rejection when approval is absent.

The baseline and candidate both use an archive double lacking 202 behavior. The reviewer in the normal test fixture is also missing a valid approval marker. The team considers setting every expected status to 200 to eliminate the discrepancies quickly.

```text
Find the current approval and archival rules. Preserve all
three original scenarios and their permission requirements.
Compare the archive double with an isolated real entry point.
Report effects before and after fixture correction, after a 202
response reaches final archival, and when approval is absent.
Keep assertion disputes open if no changed requirement is found.
```

Begin with equivalent inputs and look for divergence. The normal approval scenario stops at the review prerequisite, so the archival assertion is unreached. Supply a legitimate approval for that scenario and provide a simulated response matching the interface contract. Only then can it enter the later workflow. Another assertion explicitly accepts only 200, although the previously confirmed protocol now permits 202. There are two causes in this set: a test error and a changed acceptance requirement.

Verification maintains all three semantics. Valid approval can lead to archival, 202 still requires evidence of final completion, and unapproved documents cannot be archived. Passing evidence includes confirmed downstream receipt of legitimate files, a transition from pending to complete in the asynchronous case, and zero archival records for the unapproved document. Treating 202 or every request as immediate success would miss the latter two conditions. Updating the old assertion in this example requires citing the protocol decision, while fixture corrections need their own explanation.

### Example 3 · A retry loop after the budget runs out (fictional)

An agent that organizes material has a 30-second runtime budget and a maximum of six external lookups. One lookup is slow and takes 18 seconds. The candidate introduces another synchronous lookup and has produced no result by the 29-second mark. The test times out at 30 seconds. The team's initial reaction is to increase the test timeout to 120 seconds.

```text
Compare 30-second and 120-second environments using the same
candidate and fixed input. Record individual call durations,
actual call counts, the first stall, and the result.
Check the supported runtime budget, handoff state on failure,
and already-observed effects. Distinguish a test-budget issue
from failure to fulfill a promise to the user.
```

The investigation finds that the 120-second environment completes normally, so time conditions explain one failure. But in the supported 30-second runtime environment, the task times out without saving completed work or reporting an incomplete state to the caller. A longer test timeout would conceal that genuine impact. If some operations may already have taken effect, consult their recorded results before deciding whether to retry.

This group contains both an environmental factor and an implementation defect. Verify within the legitimate time budget whether the agent completes the task or reports the remaining responsibility in an explicit state permitted by the contract. Passing evidence also includes no more than six external calls and the ability to reconcile effects before and after interruption. If the report claims completion while results are missing, calls repeat without restraint, or the task state is permanently lost during timeout, verification fails. Experiments above 30 seconds help locate latency but cannot substitute for acceptance checks under product operating conditions.

## Hand the diagnosis to the next engineer

A complete deliverable can be a table. For each group, include the original failure identifiers, obligation and authority, first divergence, classification and confidence, unreached assertions, impact, proposed treatment, verification evidence, and current status. List unresolved explanations when necessary and specify how the next experiment can distinguish them.

Record the blocking decision separately. In the third example, the timeout cause is already understood, but whether the release may proceed depends on the actual requirements of the affected tasks. If a required path still fails, permissions are violated, or duplicate effects could continue, block the affected operation. If the applicable rules permit deferral, document evidence of isolation, ownership, and the conditions for reopening the issue.

After merging several repairs, rerun the actual affected path end to end on one candidate version. Components passing independently against test doubles provide component-level evidence. Real downstream receipt, permissions, and business effects across stages still need verification. Logs help locate problems, but distinguish observations of past runs from evidence obtained by rerunning the workflow now.

## When to use it, limits, and complementary practices

Apply this skill during integration regressions, sudden increases in test failures, repeated attempts to repair the same error, and proposals to update acceptance criteria. For a single deterministic local fault, the work can usually be compressed into four steps: original counterexample, first divergence, repair, and verification.

For nondeterministic workflows, pair it with controlled replay and execution trace analysis. Maintain equivalent inputs and permissions, and run multiple experiments to observe variation. When decision authority is missing, combine it with requirements and acceptance review, updating criteria only after the responsible owner confirms the current obligation. If downstream steps have real side effects, use an approved test environment or controlled real-world verification with an observable final state.

The skill cannot determine requirement priorities from test outcomes alone or approve actions in live environments on someone's behalf. When reproduction is impossible, an environment is unavailable, or historical contracts are missing, document the evidence gap. A diagnosis containing unresolved items can still advance the work, because it identifies eliminated explanations, the experiments still needed, and the facts that could change the current judgment.
