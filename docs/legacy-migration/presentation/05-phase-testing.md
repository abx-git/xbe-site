---
lang: en
---

# Phase 5: Testing

## Goal

Show, with tests, that the implemented architecture meets the **acceptance criteria** in the requirement catalogue.

A requirement is **Tested** only when its test has passed and the result is stored with the catalogue ID.

## Where tests come from

Tests are not invented at the end. Each test is derived from a catalogue acceptance criterion and, where relevant, from a specification item.

| Catalogue field | Test use |
| --------------- | -------- |
| ID | The test case names the same ID, for example `TC-014` for `REQ-014` |
| Statement | The test checks this behaviour |
| Acceptance criterion | The test states the expected result in observable terms |
| Source and type | The test data follows the source rule, the constraint, or the schema rule |

## Test levels

| Level | What is tested | Typical evidence |
| ----- | -------------- | ---------------- |
| Rule and mapping test | One business rule, constraint, or mapping | Input and expected output for one catalogue ID |
| Schema and input test | Mandatory fields, types, and formats from the input specification and the reduced XSD | Valid message accepted; invalid message rejected with a clear error |
| Integration test | Components from the validated architecture working together, including KNLOBI XML output | End-to-end run of one increment |
| Regression test | The **complete** catalogue after each increment | Re-run of tests for IDs that were already Tested |
| Expert acceptance | Rules that need a domain decision, not only an automated check | Signed review note linked to the catalogue ID |

```mermaid
flowchart TB
  AC[Acceptance criterion]
  TC[Test case, same ID]
  RUN[Run increment tests]
  REG[Regression: full catalogue]
  RES[Record pass or fail]
  AC --> TC --> RUN --> REG --> RES
  RES -->|fail| FIX[Back to implementation]
  RES -->|pass| DONE[Status: Tested]
```

## How a test run is done

1. Select the catalogue IDs that the increment claims to implement.
2. Run the new tests for those IDs.
3. Run the regression set for **all** IDs that were already Tested.
4. Write the result on each ID: pass or fail, with the test evidence.
5. Send every failed ID back to phase 4. Do not mark it Tested.

## Pass and fail

| Result | Catalogue status |
| ------ | ---------------- |
| Test passed and evidence stored | Tested |
| Test failed | Remains Implemented or returns to the increment; the failure is recorded |
| No test exists for a validated ID | The ID cannot be closed |
| Expert review rejects the result | The ID stays open, even if an automated test passed |

## What this phase does not do

Testing does not replace the catalogue check in phase 4. The check asks whether each requirement is addressed. Testing asks whether the acceptance criterion is **proven**.

## End of the delivery loop

Delivery of an increment is complete when:

- the architecture slice is implemented;
- the complete catalogue check is recorded;
- the related tests and the regression run have passed;
- domain experts have accepted any item that needs a human decision.
