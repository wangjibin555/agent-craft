---
name: autonomous-loop-verification
description: Verify an agent's autonomous loop from task intake to observed outcome. Use for end-to-end workflows, isolated pilots, operational acceptance, and regression design; confirm independent effects and distinguish the first successful case from cohort-level acceptance.
---

# Autonomous loop verification

This skill is licensed under the MIT License.

## 1. Establish the outcome and boundaries

Extract the object, intended outcome, promised deadline, permissions, prohibited side effects, and existing acceptance criteria from the original assignment. Separate business obligations from diagnostic observations. Compare the completed state against its baseline and identify an independent way to inspect the result. Mark missing critical criteria for clarification.

Design two checks for each necessary assertion:

- A permissible alternative that delivers the intended outcome should pass.
- Following the anticipated steps while missing the outcome should fail.

Require permission, unique execution, version, timing, or other properties when an actual commitment or safety constraint warrants them. Retain negative cases proving those constraints work.

## 2. Trace evidence for the same responsibility

Record the task ID, actual entry point, authorized executor, version and environment, action and response, consumer, observed effect, and observation time. Select evidence according to real dependencies and identify its provenance.

Start through the normal entry point in isolation or an explicitly authorized operational environment. Confirm the result through the consumer, an independent read, or observable state. Record simulated responses, manual interventions, and direct fixture writes separately; exclude them from autonomous fulfillment.

An outcome already meeting the goal can be independently verified and closed. Additional execution is unnecessary.

## 3. Repair and reverify

Identify the earliest proven divergence, recording expectations, observations, impact, and evidence. Construct an equivalent positive case and a negative case varying only the key fact. After repair, revisit the original break and verify the outcome end to end through the applicable normal entry point.

Reuse existing evidence for unaffected components only after establishing comparability of version, configuration, and dependencies. Exercise safety negatives on isolated objects without causing real harm. Confirm that the relevant guard actually responds.

## 4. Decide and report

Assign each responsibility a separate pass, fail, or unknown decision:

- Pass when all required outcomes and boundaries are evidenced.
- Fail when any required outcome or boundary is proven unmet.
- Unknown when evidence is absent or cannot be attributed to the same responsibility.

For the first case, report the furthest actual action, earliest break, next observable action, and evidence scope. A first pass demonstrates reachability. Evaluate cohort acceptance separately against the agreed sample, denominator, time window, outcome criteria, and constraints. Record simulations and manual rescues separately; mark unobserved downstream effects unknown.

Existing authority and approval requirements still apply. This skill grants no permission to deploy, upgrade, send external communications, make payments, or alter production data.

## Output

Return the original goal and constraints, task-to-evidence linkage, positive and negative cases, independent decisions, first-case conclusion, cohort conclusion, unresolved facts, and next action.
