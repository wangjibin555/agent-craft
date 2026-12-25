## Where the next turn should start

Long tasks often get expensive when a new turn rereads the whole history, rediscovers the same sample or repeats an attempt without gaining evidence. Let the main session own acceptance. Keep only valid evidence, applicable versions and the next action in the checkpoint. On resumption, retain valid conclusions and retest only what changed. These cases are fictional and do not represent measured savings.

## Three resumption cases

### Case one | Resume from a failing sample

A fictional ticketing system already has `RUN-18`, a browser failure record with the tested version and failing input. The fixer need not rerun the full suite first. Confirm that the record applies, use the input to locate the break and then verify again from the ticket entry point.

```text
Resume RUN-18. Check the version and reuse the recorded failing input.
Verify the validator breakpoint first, then replay the original ticket entry.
Record local and end-to-end results separately. Do not substitute one for the other.
```

Pass if the same input yields the expected result after the fix and the original entry saves the correct ticket. Evidence of an old failure helps locate the issue, but does not establish that the new version passes.

### Case two | Hand off independent verification

A fictional report refactor has a fixed output contract. Cross-browser download verification has independent inputs and artifacts, so another session can run it. The main thread retains integration and final acceptance.

```text
Verify downloads only on build B17 with fixed sample R5.
Return browser versions, outcomes and evidence locations. Do not edit the implementation.
The main thread checks that the build still matches before updating acceptance.
```

Pass if both specified browsers download conforming reports and the evidence identifies B17 and R5. If the build changes, check whether the evidence still applies rather than inheriting a pass label.

### Case three | Two attempts without progress

A fictional offline import times out twice without new state evidence. Instead of blindly attempting it a third time, look up the actual import record by run ID. If the read path is unavailable, mark the blocker and continue independent format preflight.

```text
Import RUN-32 timed out twice. Do not retry it directly.
Query the trusted read path by run ID to confirm whether the import persisted.
If the read path is unavailable, record the resumption condition and continue only independent preflight.
```

Pass if the import is classified as successful, failed or still unknown without introducing a duplicate. Passing preflight does not prove a successful import.

## How to measure

Look first for fewer repeat searches, repeated checks and turns without progress. If usage statistics are available, separate context, cumulative input and output, cached and uncached input, and delegated usage. Elapsed time, visible reply length and main-session context do not establish total project cost.
