---
lang: en
---

# Slide 1: Requirement engineering and baseline (ruleset)

## Goal

Bring together **heterogeneous, distributed source systems** into one **standardised, AI-readable knowledge base** (ruleset / baseline). After that, run **domain expert verification** on the results.

## Slide grid (three columns, left to right)

| Column | Area | Core content | Flow |
| ------ | ---- | ------------ | ---- |
| Left | Source systems | Three separate boxes: Java code, PL/SQL procedures, MDM configuration | Arrows into the centre |
| Centre | Consolidation | Ruleset / baseline (rules, constraints, implementation, data) | Arrow to the AI and review cycle |
| Right | AI and review | Three steps: AI prompting, artefact creation, domain expert review | Validated final result |

```mermaid
flowchart LR
  subgraph sources [Source systems]
    J[Java code]
    P[PL/SQL procedures]
    M[MDM configuration and more]
  end
  subgraph baseline [Consolidation]
    R[Ruleset / baseline]
  end
  subgraph ai [AI and review]
    A1[AI prompting]
    A2[Artefact]
    A3[Domain expert review]
    A1 --> A2 --> A3
  end
  J --> R
  P --> R
  M --> R
  R --> A1
```

## Building blocks

### 1. Source systems (left column)

- **Java code:** Business logic, application-specific validation, and interface implementations.
- **PL/SQL procedures:** Database logic, triggers, stored procedures, and batch processes.
- **MDM configuration and more:** Master data rules, system parameters, and other configuration sources.

### 2. Consolidation: ruleset / baseline (centre column)

The baseline **aggregates and harmonises** extracted information:

- **Business and technical rules:** Unified processing and business rules.
- **Constraints:** System and process boundaries; integrity conditions.
- **Implementation details:** Technical facts about the legacy architecture.
- **Data structures:** A consolidated logical data model across subsystems.

### 3. AI evaluation and domain review (right column)

1. **AI prompt:** Structured prompts query the baseline with a clear goal.
2. **Artefact:** The model produces a consolidated answer document or analysis artefact.
3. **Review:** Domain experts check quality, verify content, and approve the result formally.

## Speaker notes (short)

- The baseline is the **single source of truth** for later specification work (see slide 2).
- Expert review is mandatory; AI output is a draft, not a release.