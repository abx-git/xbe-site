---
lang: en
---

# Phase 2: Target specification (KNLOBI XML)

## Goal

Write **implementation specifications** and **input specifications** for the target format **KNLOBI XML**. Use the validated baseline from phase 1 and a reduced schema.

> **Term note:** *KNLOBI XML* is the project target format named in the owner brief. It is not the public standard KBL (Harness Description List).

## Inputs

- Validated baseline and requirement catalogue from phase 1
- XML Schema (XSD) files from the current interface landscape

## Work

1. **Aggregate** the XSD definitions that matter for the target output.
2. **Reduce** the schema to the scope that KNLOBI XML output needs. Remove redundant structures.
3. **Combine** the reduced schema with the validated catalogue in a structured AI prompt.
4. **Review** the generated specification. Domain experts approve it before architecture work starts.

```mermaid
flowchart TB
  X[Interface XSD set]
  R[Reduced KNLOBI schema]
  B[Validated baseline]
  P[Fusion prompt]
  S[Specification artefacts]
  V[Expert review]
  X --> R --> P
  B --> P
  P --> S --> V
```

## Artefacts of phase 2

| Artefact | Content |
| -------- | ------- |
| Reduced schema | The XSD scope required for KNLOBI XML output |
| Implementation specification | Transformations, mappings, and new development that must be built or changed |
| Input specification | Structure, mandatory fields, data types, and formats that the inbound data must provide |
| Trace list | Each specification item points to one or more catalogue IDs and to a schema element |

## Formulation rule

A specification item is not a free-text wish. It names:

- the catalogue ID it implements, for example `REQ-014`;
- the schema element or mapping it concerns;
- the expected result that a later test can check.

## Handover

Phase 3 uses the approved specifications together with the validated baseline. Architecture must cover every approved specification item.
