## Supervising long-running tasks through delivery

Imagine an agent is responsible for importing documents, updating an index, and checking search availability. The import completes, but indexing keeps retrying and the new documents cannot be found.

Use `layered-agent-supervision` to establish ownership and completion criteria across the stages. Then use `trace-autonomous-workflow` to follow one example document with a traceable task identifier. Record the entry point, import output, actual index consumption, search result, and evidence at each handoff. If a failure repeats, use `root-cause-recovery` to test the cause of the first actual divergence. After the fix, use `verify-with-valid-upstream` to verify the original path and affected downstream stages.

Reusable prompt:

> The goal is to find the imported example document through the normal search entry point. Maintain a ledger of tasks, owners, versions, evidence, and recovery conditions. Follow one task to its last successful action and first failure. Form a falsifiable causal hypothesis, then apply and verify the fix in isolation. Record actionable recovery conditions for unresolved dependencies. Continue other authorized work.

When supervising a long task, look for the latest real progress, the next verifiable action, and who can resolve a blocker. While waiting for an external result, prepare downstream verification. For an external operation with an unknown outcome, look up the original request before retrying to prevent duplicate effects.

## Accepting work from parallel development teams

Suppose one team produces notification events, another consumes events and saves notifications, and a third owns integration and acceptance. The upstream interface is unfinished, but the consumer team's code is runnable.

- Use `layered-agent-supervision` to establish exclusive write scopes, interface ownership, acceptance ownership, and integration ownership. Share versions and evidence through one ledger.
- Use `verify-with-valid-upstream` to submit contract-valid examples to an isolated queue and drive the real consumer. Read the notification store independently to check content and count, including duplicate deliveries.
- If tests fail, use `triage-test-failures` to compare the baseline, candidate, and business obligations. Distinguish product defects, test defects, obsolete acceptance criteria, and environment or parameter issues.
- Use `root-cause-recovery` to fix the earliest breakpoint supported by evidence. Once the real upstream is connected, remove intermediate substitutes and exercise one task from the default entry point through the persistent effect. Check event identity and actual consumption.

Reusable delegation prompt:

> Own the consumer module and its tests exclusively. Implement persistent notifications using the current event contract. Submit valid event examples through the normal queue, exercise the real consumer, and independently inspect stored content and occurrence counts. Deliver the version, commands, positive and negative results, dependencies, and unverified scope. Coordinate shared interface changes through the integration owner.

Record each team's progress separately, then accept the integrated candidate on one version. Modules with valid inputs can be tested and checked against neighboring stages early. Delivery depends on independent evidence from the integrated path for the same task.

## Avoiding false completion

Suppose an import test passes, but it invokes the indexing function directly and seeds a terminal status record. When a document is submitted through the normal entry point, the scheduler never starts indexing.

Use `trace-autonomous-workflow` to reconstruct the actual scheduling and consumption handoff. Use `verify-with-valid-upstream` to submit a valid example through the normal entry point and observe scheduling, indexing, and search. If the test also failed on the original version, use `triage-test-failures` to reconstruct its current obligation and first divergence before deciding what to change. Use `root-cause-recovery` to repair the scheduling breakpoint and rerun the original failure and normal path.

Ask two questions during acceptance:

- Would the test pass if a different lawful implementation fulfilled the same business obligation?
- Would the test fail if the expected steps were performed but the intended business effect was missing?

Reusable independent acceptance prompt:

> Start with the observable effect the user requested and independently replay the same task through the real entry point. Record the version, input, actual input received at each stage, authorization state, and independently observed result. Verify that repeated submission produces the intended effect only once. Distinguish component tests, isolated integration, actual execution, and stages that were never reached. Mark completion only when the required criteria have corresponding evidence.

For any stage that has not been reached, retain its owner and verification conditions. Report the current status of the original objective, verified scope, first blocker, and next concrete action.

## Choosing and composing skills

Choose an entry point based on the problem at hand and adapt as evidence develops.

| Current problem | First skill | Next step |
|---|---|---|
| Overlapping sessions, unclear ownership, or disconnected delivery | `layered-agent-supervision` | Establish ownership, handoffs, and independent acceptance |
| Individual stages completed but the user result is missing, or a long workflow stalls | `trace-autonomous-workflow` | Trace actual consumption for one task and find the first divergence |
| A breakpoint is known but its cause remains unclear | `root-cause-recovery` | Run a minimal contrast experiment and replay the original path after repair |
| Many tests fail or acceptance criteria are disputed | `triage-test-failures` | Group failures by cause and evaluate impact on the objective separately |
| An upstream is unfinished or a component or integrated build needs acceptance | `verify-with-valid-upstream` | Drive the real consumer with valid input and observe independent results |
| A decision mixes too many constraints | `struct-thinking` | Map dependencies and ask the decision maker to confirm the criteria |
| An agent has tools but cannot choose a suitable method | `agent-autonomy-design` | Assign each decision to a human, the runtime or the agent |
| A message arrived but implementation has no owner | `verify-dispatch` | Check ownership, effective permissions and the first observable result |
| One task passed and the overall target is under review | `autonomous-loop-verification` | Verify the denominator, time window and counterexamples before generalizing |

One common composition is to establish responsibilities with supervision, locate breakpoints with workflow tracing, carry out repairs with root-cause recovery, triage any failing tests, and verify component and integrated results using valid upstream inputs. A straightforward problem with a known cause can proceed directly to repair and verification. The order depends on actual dependencies and evidence.

If real verification requires additional permission or an unavailable environment, report the furthest verified point, the gap, and the condition for resuming verification. Continue independent work within existing authorization.
