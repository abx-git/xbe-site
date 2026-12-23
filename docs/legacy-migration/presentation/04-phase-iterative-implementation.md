---
lang: en
---

# Phase 4: Iterative implementation and catalogue check

## Goal

Implement the **validated architecture in increments**. After each increment, check the **complete requirement catalogue**.

An increment may deliver only part of the architecture. The catalogue check still covers **all** validated requirements, so missing or broken rules stay visible.

## Inputs

- Validated architecture and trace matrix (phase 3)
- Requirement catalogue (phase 1)
- Approved specifications (phase 2)

## One increment

```mermaid
flowchart TB
  Plan[Select increment]
  Build[Implement the slice]
  Check[Check full catalogue]
  Report[Check report]
  Plan --> Build --> Check --> Report
  Report -->|failed or missing| Build
  Report -->|accepted| Next[Next increment or testing]
```

| Step | Work | Artefact |
| ---- | ---- | -------- |
| 1 | Choose the next architecture slice | Increment plan with the catalogue IDs in scope |
| 2 | Implement that slice | Working software for the slice |
| 3 | Check **every** catalogue ID | Catalogue check report |
| 4 | Record status | Each ID stays Validated, or moves to Implemented only when the check for that ID passes |

## What the complete catalogue check does

For each catalogue ID, the report records one result:

| Result | Meaning |
| ------ | ------- |
| Not in this increment | The requirement is still open; the architecture element is not delivered yet |
| Implemented, not yet tested | The slice exists; phase 5 must still prove the acceptance criterion |
| Failed | The current build does not meet the statement or breaks an earlier requirement |
| Blocked | A decision or a source conflict prevents the check |

The check is **complete** even when the increment is small. A requirement that was already implemented is checked again, so a later change cannot silently break it.

## Rules for the iteration

- Implementation follows the validated architecture. A shortcut that skips a mapped element is a catalogue failure.
- AI may help to draft code or mappings. The catalogue check and the later tests decide whether the result is accepted.
- A failed or blocked ID returns to the increment. It is not closed by a comment alone.
- If the check shows that the catalogue itself is wrong, the change goes back to phase 1 and needs expert validation again.

## Handover

Phase 5 uses the catalogue check report and the acceptance criteria. Testing proves the items that the increment claims to have implemented.
