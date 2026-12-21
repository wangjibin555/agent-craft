## When parallel work creates management overhead

One agent can modify files, run tests, and deliver a result independently. With five agents working simultaneously, the questions change. Who can modify a shared interface? Do two investigators' conclusions refer to the same version? Why can't a user see the change even though the submission passed its tests? When a project spans several working days, these questions become harder to answer as sessions continue and change hands. Everyone can look busy while nobody owns the user's original goal.

Layered agent supervision suits collaboration with several delivery phases, interdependent responsibilities, and evolving tasks. It organizes work around distinct responsibilities and establishes a traceable chain of evidence across execution teams. The lead coordinator retains the original goal and user authorization. Executors choose implementation approaches within agreed boundaries. Reviewers determine whether the normal entry point delivers the expected behavior. Overseers independently watch for the entire effort drifting off course.

The value of the method emerges across sessions, versions, and handoffs. A single file edit seldom needs four roles. As dependencies grow, even a team of three needs clear responsibility for shared interfaces and acceptance.

## How the four roles work together

**Lead coordination** maintains decisions and priorities and defines delivery from the user's perspective. The coordinator needs to know when the task can close, what requires user adjudication, and who has write authority. Each shared interface, integration, and release has a single accountable owner. The lead coordinator should remain available to the user while delegating the details of execution.

**Execution coordination** decomposes the goal into independently deliverable work, checks dependencies, assigns owners, and coordinates writing scopes. Before resuming or replacing an existing session, check its original responsibility to avoid assigning the work twice. Every task has one direct assigning supervisor. That rule stays in force when work is delegated further.

**Independent acceptance** determines whether the user has received the required behavior. If developers provide a test log, reviewers must establish whether it came from the target version, exercised a normal business entry point, and excluded concrete counterexamples. Acceptance exposes omissions and returns a precise failure to the original owner. Reviewers should avoid adding business criteria that have never been agreed upon.

**Read-only oversight** detects systemic drift. Examples include several groups investigating the same problem, unclaimed assignments, a local metric masquerading as a global milestone, and an external dependency blocking unrelated deliverables. Overseers communicate evidence and impact to the lead coordinator while remaining independent in their observations. They report material risks within the existing authorization.

The number of people or agents in each role depends on task complexity. Critical work needs explicit independent reviewers with verifiable evidence. If the environment lacks sufficient capacity, record the reduction in assurance accurately. An author's own checks cannot be recorded as independent acceptance.

## Turn intent into queryable facts with a ledger

A shared ledger records goals, task owners, direct supervisors, exclusive write scopes, dependency versions, acceptance criteria, and recovery conditions. It can be a simple table or structured event record, scaled to the project's needs. The important feature is that effective changes arriving through different communication channels map to the same responsibility entry.

A typical task progresses through sent, claimed, active, submitted, accepted, and effective states. For blocked work, attach the specific blocking facts. An agent may receive a message without having execution capability or may only express an intention. A verifiable first action, such as producing the first relevant change on a branch, provides evidence that execution actually started. Once an artifact exists, independent verification and the result taking effect in its intended environment still require their own evidence.

Handoffs should capture the furthest completed action, the first failure, existing evidence, outstanding obligations, and the condition for proceeding. Confirm that the original owner relinquishes write authority before assigning a successor. Independent work can keep running in the meantime. Record each change once and share the findings of common investigations. Periodic reviews primarily identify unclaimed or stalled work. Actual events naturally trigger follow-up actions.

A strong progress report may be just a few sentences: "The search endpoint has a candidate version that passed acceptance against the sample set. Its connection to the administration interface remains unverified. The integration owner has claimed the assignment. The next step is to run two queries through the real entry point and inspect the results." It is more useful for decisions than a dozen unsupported completion percentages.

## Three fictional worked examples

All scenarios, project names, inputs, and sample evidence below are fictional. They use constructed local data to demonstrate the method and its verification.

### Example one: Three groups redesign an inventory search

A fictional stationery shop is developing an inventory search page. Entering a product identifier should display inventory. Unknown identifiers should clearly show that there is no result. The existing endpoint returns `{sku:"P-17",quantity:8}`, while the interface still expects the old field `stock`. Two other groups handle data import and error messages. A typical misstep is for all three groups to change the shared response model independently. Tests pass in each group's environment, but the combined version has mismatched fields.

The lead coordinator can receive this input:

```text
Goal: Search P-17 and display inventory 8. X-99 must show no result.
Sample data: P-17 = 8, P-22 = 0.
Group A owns the service endpoint and is the sole owner of the shared response.
Group B owns the search interface; Group C owns sample data import.
Reviewer V checks the candidate through the normal entry point and counterexamples.
Create a responsibility ledger and update states after verifiable first actions.
```

First, A confirms the response contract, registers the files it owns and their current version, and shares the contract with B and C. B can start preparing the interface using the agreed response. C uses its own data directory. Oversight checks whether any other agent edits the response type and confirms the data set includes both zero inventory and an unknown product case.

Once the candidate is integrated, V searches the three identifiers through the search page, recording actual page results and corresponding service requests. Acceptance requires 8 for P-17, 0 for P-22, and a clear no-result message for X-99, all on the same candidate version. If P-22 is treated as an unknown product, even with green tests in all three groups, investigate whether the response or the UI's emptiness check is responsible and return the failure to its owner. After correction, rerun the original cases and deliver the integrated candidate.

### Example two: A nightly archive always reports success

A fictional event registration system needs to produce an archive file nightly. Input includes two records from ended events, A-01 and A-02, and one record from an ongoing event, B-07. The archive must contain the first two, and repeated runs must not duplicate records. The existing script prints "Complete," but the archive file is empty. A previous team reported success for two consecutive days because its only check was that the script's exit code was zero.

Give the follow-on session these instructions:

```text
Goal: Archive A-01 and A-02 and retain active record B-07.
After repeating the run on the same input, the archive must still have 2 records.
Trace the actual entry point, first failed step, and final persisted file.
Only executor E owns the fix. Reviewer V checks the results independently.
Overseer S reports repeated attempts or evidence that fails to establish success.
```

The executor first reproduces one run and connects the input reads, record selection, output location, and write result to identify the furthest completed action. Suppose the logs show two selected records and that writing created a temporary file, yet the agreed archive path was never updated. Record this earliest failure and relevant artifacts in the ledger. Once the actual files and code path establish the cause, the executor fixes it within the assigned writing scope.

V runs the nightly job through its usual launch entry point in an isolated sample directory, reads the actual archive and checks identifiers directly. After the second run, V verifies the count and which records were retained. Acceptance fails if the file exists only in the temporary directory, the count grows to 4, or B-07 is mistakenly archived. The exit code can still be recorded as process termination evidence. Oversight checks that nobody has disguised the problem by changing the success message or removing a failing assertion. Record the repaired version and re-verification results; release to the real environment remains subject to the actual authorization.

### Example three: Project work continues while an external file is delayed

A fictional library events page must display weekly sessions and registration status. A supplier promised the official event file, but it has not arrived by the agreed date. An internal sample includes event T-12 on Wednesday at 19:00, with capacity 30 and 18 registrations. Group A owns the page, B owns file integration, and V must establish that the page agrees with the real source. Ineffective approaches include having every team ask the supplier for updates every day, repeatedly reassigning integration, or signing final acceptance using the sample.

Give the lead coordinator these instructions:

```text
Goal: The official page shows T-12 and subsequent real sessions with accurate remaining places.
Current data is a sample: T-12, Wednesday 19:00, capacity 30, registered 18.
Isolated development and sample verification may proceed while awaiting the official source.
B retains integration ownership. A can finish the display.
V must reserve final acceptance for the real source.
```

The ledger marks B's work as "Blocked: official file not received." Recovery requires a readable file containing the agreed fields. A finishes the page against the sample, where T-12 should display 12 remaining places. V prepares to verify the actual file against the resulting page. Oversight confirms that B still owns the assignment and can naturally resume when the file arrives. Page development and isolated verification proceed without keeping every agent waiting.

Suppose the official file arrives later with capacity 30 and 23 registrations. B integrates the actual format. V imports it through the entry point and refreshes the page, recording the source file version and the resulting 7 available places. Only then does real data verification pass. Results fail if the page still shows 12, the file cannot be associated with the recorded version, or the visible numbers come solely from manually entered data. If the official file never arrives, the final report must state that the sample display was verified while real integration and final acceptance remain outstanding, with ownership and recovery conditions preserved.

## When to adapt the method and combine practices

For a cross-group interface dispute, return to the original objective and decision record, and have the appropriate authority adjudicate. For recurrent failures, combine supervision with systematic root cause analysis to locate the common earliest failing condition, then specify repair and re-verification. After bringing repairs into the same candidate, exercise the normal chain of upstream and downstream entry points to establish an actual change in business behavior. Attach that evidence to the same ledger. With test-intensive work, reviewers can separately examine whether assertions preserve business requirements or enforce unnecessary implementation assumptions.

Hierarchy cannot guarantee capability, permission, environment availability, or external dependencies. Accurate coordination cannot create unavailable data. It also has maintenance costs, particularly frequent small assignments, regular messages, and adding new roles. Short records, event-driven updates, existing owners, and shared evidence reduce that overhead. Add further layers when actual coordination conflicts call for them.

At completion, the lead coordinator traces evidence and the target environment's state back to each original requirement. Oversight independently checks omissions. Any unresolved responsibility has an owner and a recovery condition. That keeps long-running collaboration resumable. Even if an executor changes, the project is paused, or delivery happens in stages, sufficient facts remain to determine the next actual action.
