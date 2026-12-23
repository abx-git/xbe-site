---
lang: en
---

# Validation log (presentation content)

This log records how presentation claims were checked. It supports audit and later updates.

**Validation date:** 2026-12-23  
**Authoring language:** English (B2)  
**Source brief:** German slide concept (requirement engineering → KNLOBI XML specification), provided by the project owner.

## Validation levels

| Level | Meaning |
| ----- | ------- |
| **P** | Project-defined — follows the owner brief; not independently verified against an external standard |
| **G** | General practice — widely used in software engineering / migration |
| **E** | External reference — checked against a public document or specification |

## Claims

| ID | Claim | Level | Evidence / note |
| -- | ----- | ----- | ---------------- |
| C1 | Three source lanes: Java, PL/SQL, MDM (+ further config) | P | Matches the owner brief for slide 1 |
| C2 | Ruleset / baseline contains rules, constraints, implementation, data | P | Matches the owner brief |
| C3 | AI cycle: prompt → artefact → domain expert review | P | Matches the owner brief; **G** aligns with human-in-the-loop for LLM outputs |
| C4 | XSD aggregation and reduction before specification work | G | Common when many interface schemas overlap |
| C5 | KNLOBI XML is the target output format | P | Name and role from the owner brief only |
| C6 | KNLOBI XML is a published industry standard | **Rejected** | No public specification found under this name; do not equate with VDA/prostep **KBL** ([Harness Description List](https://ecad-wiki.prostep.org/specifications/kbl/)) |
| C7 | Specifications cover implementation + input requirements | P | Matches slide 2 in the owner brief |
| C8 | Slide 2 uses the baseline from slide 1 | P | Explicit dependency in the owner brief |

## Actions for production use

1. Replace placeholder chapter text under `verfahren/` when the migration method is final.
2. Add a **project glossary entry** for KNLOBI XML (internal definition, XSD location, owners).
3. Attach real **examples** (redacted XSD snippet, sample ruleset excerpt) before stakeholder sign-off.
4. Re-run this log when source systems or the KNLOBI scope change.

## Repository cross-check

- Search in `abx-git/xbe-site` for `KNLOBI`: **no matches** (2026-12-23).
- Presentation content is therefore **brief-aligned**, not codebase-derived.