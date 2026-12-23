---
lang: en
---

# Slide 2: Schema reduction and AI-supported specification (KNLOBI XML)

## Goal

Create **clear implementation and input specifications** for the target format **KNLOBI XML**. Link reduced schema data with the **ruleset / baseline** from slide 1.

> **Term note:** *KNLOBI XML* is the **project target format** named in the migration brief. It is **not** the public automotive standard **KBL** (Harness Description List). See the validation log for details.

## Slide grid (three columns)

| Column | Module | Role |
| ------ | ------ | ---- |
| Left | Schema aggregation and reduction | Collect relevant XSD files; reduce to the scope needed for KNLOBI XML output |
| Centre | AI fusion prompt | Combine the reduced XSD with the ruleset from slide 1 |
| Right | Specification artefact | Structured specs for implementation and input requirements |

```mermaid
flowchart LR
  subgraph xsd [Schema aggregation and reduction]
    IN[Interface XSD set]
    RED[Reduced KNLOBI scope]
    IN --> RED
  end
  subgraph fuse [AI fusion prompt]
    PR[Prompt: XSD + ruleset]
  end
  subgraph out [Specification artefact]
    IMP[Required implementation]
    INP[Input requirements]
  end
  RED --> PR
  BL[Ruleset from slide 1] --> PR
  PR --> IMP
  PR --> INP
```

## Building blocks

### 1. Aggregation and reduction of XSD files (left column)

- **Input:** A large set of **XML Schema (XSD)** files from the existing interface landscape.
- **Processing:**
  - **Aggregate** all functionally relevant schema definitions.
  - **Reduce** the model: remove redundant structures until only what **KNLOBI XML output** needs remains.
- **Handover:** Pass the minimised schema definitions to the central synthesis prompt.

### 2. AI prompt and specification creation (centre and right columns)

- **AI prompting:** Merge **reduced XSD structures** with **business and technical rules** from the baseline (slide 1).
- **Specification artefact (outputs):**
  - **Required implementation:** What to build or change—transformations, mappings, and new development.
  - **Input requirements:** Structure, mandatory fields, data types, and formats the inbound data stream must provide.

## Speaker notes (short)

- Reduction keeps prompts and specs **focused**; full XSD sets are usually too large for reliable AI use.
- Every specification should **trace back** to baseline rules and to a reduced schema element.