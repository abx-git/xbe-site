---
lang: en
---

# AI-supported software development

## From a validated baseline to tested delivery

This presentation is a **phase model**. Each phase produces named **artefacts**. Later phases use those artefacts and check them again.

The core artefact is the **requirement catalogue**. It is written in a fixed form, validated by domain experts, and used until the end of delivery.

| Phase | Name | Main artefacts | Exit condition |
| ----- | ---- | -------------- | -------------- |
| 1 | Requirement engineering and validated baseline | Source extracts, draft ruleset, **requirement catalogue**, validated baseline | Domain experts approve the catalogue |
| 2 | Target specification (KNLOBI XML) | Reduced XSD, implementation specification, input specification | Specs trace to catalogue IDs and the reduced schema |
| 3 | Architecture creation and validation | Target architecture, mapping of architecture elements to catalogue IDs | Architecture review passes against the full catalogue |
| 4 | Iterative implementation and catalogue check | Increment plan, implemented slice, catalogue check report | Every catalogue item in scope is checked for that increment |
| 5 | Testing | Test cases derived from acceptance criteria, test results, regression run | Tests prove the acceptance criteria; failed items stay open |

```mermaid
flowchart TB
  P1[1 Baseline and catalogue]
  P2[2 Target specification]
  P3[3 Architecture validated]
  P4[4 Iterative implementation]
  P5[5 Testing]
  P1 --> P2 --> P3 --> P4 --> P5
  P5 -->|open items| P4
  P4 -->|catalogue gap| P1
```

## How the work continues

1. Phase 1 ends only when the **baseline and the requirement catalogue are validated**.
2. Phase 2 turns that baseline, together with the reduced KNLOBI schema, into **implementation and input specifications**.
3. Phase 3 creates the **target architecture** from the validated baseline and **validates** that architecture against the full catalogue.
4. Phase 4 implements the architecture **in increments**. After each increment, the team checks the **complete requirement catalogue**, not only the items that were in the increment plan.
5. Phase 5 runs **tests derived from the acceptance criteria**. A requirement is closed only when its test passes and the result is recorded.

All slide text in this folder is **English (CEFR B2)**. Claim checks are in `presentation/validation-log.md`.

> **Term note:** *KNLOBI XML* is the project target format from the owner brief. It is not the public automotive standard KBL. See the validation log.
