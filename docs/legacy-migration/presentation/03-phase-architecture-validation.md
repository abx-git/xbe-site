---
lang: en
---

# Phase 3: Architecture creation and validation

## Goal

Create the **target architecture** from the **validated baseline**, then **validate** that architecture before implementation starts.

The architecture is not a separate wish list. It is the design that realises the requirement catalogue and the approved specifications.

## Inputs

- Validated baseline and requirement catalogue (phase 1)
- Approved implementation and input specifications (phase 2)

## Architecture artefacts

| Artefact | What it shows |
| -------- | ------------- |
| Context view | Systems around the target solution and the KNLOBI XML boundary |
| Component view | Building blocks that implement rules, mappings, and checks |
| Interface and data view | Inbound structures, target output, and stored data |
| Trace matrix | Each architecture element maps to catalogue IDs and specification items |
| Validation record | Review result: accepted, accepted with open items, or rejected |

```mermaid
flowchart TB
  B[Validated baseline]
  S[Approved specifications]
  A[Target architecture]
  T[Trace to catalogue IDs]
  V[Architecture validation]
  B --> A
  S --> A
  A --> T --> V
  V -->|accepted| I[Phase 4 implementation]
  V -->|gap| B
```

## How architecture is validated

Validation checks the architecture against the **complete requirement catalogue**, not against a sample.

| Check | Pass condition |
| ----- | -------------- |
| Coverage | Every validated catalogue ID is mapped to at least one architecture element |
| Specification fit | Every approved implementation and input specification item is covered |
| Constraint fit | Business and technical constraints from the baseline are visible in the design |
| Testability | Each mapped requirement still has an acceptance criterion that a test or review can use |
| Expert review | Domain and architecture reviewers record a formal result |

If a requirement has no architecture element, the architecture is **not validated**. The team either extends the design or sends the gap back to the catalogue with a recorded decision.

## Exit condition

Phase 3 ends when the validation record says the architecture is accepted. Open items must be listed with an owner. Implementation does not start on an unvalidated architecture.

## Handover

Phase 4 receives the validated architecture, the trace matrix, and the requirement catalogue.
