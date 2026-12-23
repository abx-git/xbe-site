---
lang: en
---

# Phase 1: Requirement engineering and validated baseline

## Goal

Collect rules from the legacy sources, write them as a **requirement catalogue**, and release a **validated baseline**. Later phases may use only this validated baseline.

## Sources

| Source | What is extracted |
| ------ | ----------------- |
| Java code | Business logic, application checks, interface behaviour |
| PL/SQL procedures | Database logic, triggers, stored procedures, batch jobs |
| MDM configuration and other settings | Master-data rules, parameters, further configuration |

AI may help to draft extracts and catalogue entries. Domain experts **verify and approve** the result. An AI draft is not a release.

```mermaid
flowchart TB
  J[Java]
  P[PL/SQL]
  M[MDM and configuration]
  D[Draft ruleset]
  C[Requirement catalogue]
  V[Expert validation]
  B[Validated baseline]
  J --> D
  P --> D
  M --> D
  D --> C --> V --> B
```

## How a requirement is formulated

Every catalogue entry uses the same fields. The statement is **one testable sentence**. The acceptance criterion says **how a test or a review can decide** pass or fail.

| Field | Rule |
| ----- | ---- |
| ID | Stable identifier, for example `REQ-014`. The ID does not change when the wording is improved. |
| Statement | One sentence in the form: **The system shall …** |
| Source | Where the rule was found: Java, PL/SQL, MDM, XSD, or a named expert decision |
| Type | Business rule, constraint, data rule, interface rule, or input rule |
| Acceptance criterion | Observable check: data, schema result, mapping result, or expert decision |
| Status | Draft, Validated, Implemented, or Tested |

### Illustrative example (not a live project rule)

| Field | Example value |
| ----- | ------------- |
| ID | `REQ-EX-01` |
| Statement | The system shall reject an inbound record when a mandatory KNLOBI field is missing. |
| Source | Reduced target XSD, confirmed by a domain expert |
| Type | Input rule |
| Acceptance criterion | A test message without that field is rejected, and the error names the missing field. |
| Status | Draft until expert approval |

This example shows the **form**. Real catalogue text must come from the project sources and expert review.

## Artefacts of phase 1

| Artefact | Content | Who releases it |
| -------- | ------- | --------------- |
| Source extracts | Findings per source, with a pointer to the origin | Analyst, after AI draft if used |
| Draft ruleset | Harmonised rules, constraints, implementation facts, data structures | Analyst |
| Requirement catalogue | One row per requirement, in the form above | Domain experts |
| Validated baseline | The approved catalogue plus the agreed source extracts | Domain experts, formal approval |

## What “validated” means

A baseline is validated only when:

- every catalogue entry has an ID, a statement, a source, a type, and an acceptance criterion;
- conflicts between sources are resolved or recorded as open decisions;
- domain experts approve the catalogue;
- the approved version is the only input for specification and architecture.

## Handover to the next phase

Phase 2 and phase 3 start from the **validated baseline** and the **requirement catalogue**. They do not start from raw source code.
