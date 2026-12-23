---
lang: en
---

# Validation log (presentation content)

This log records how presentation claims were checked.

**Validation date:** 2026-12-23  
**Authoring language:** English (B2)  
**Source briefs:**

1. German slide concept: requirement engineering to KNLOBI XML specification (project owner).
2. Revision request: slides as phases; artefacts, especially requirement formulation; validated baseline to architecture creation and validation; iterative implementation with a check of the complete requirement catalogue; how tests are done.

## Validation levels

| Level | Meaning |
| ----- | ------- |
| **P** | Project-defined — follows an owner brief; not independently verified against an external standard |
| **G** | General practice — widely used in software engineering |
| **E** | External reference — checked against a public document |
| **X** | Illustrative only — example text, not a live project rule |

## Claims

| ID | Claim | Level | Evidence / note |
| -- | ----- | ----- | ---------------- |
| C1 | Sources include Java, PL/SQL, and MDM configuration | P | Owner brief, slide 1 |
| C2 | The baseline holds rules, constraints, implementation facts, and data structures | P | Owner brief, slide 1 |
| C3 | AI drafts are reviewed by domain experts before release | P | Owner brief; **G** matches human review of model output |
| C4 | XSD files are aggregated and reduced before KNLOBI specification | P / G | Owner brief, slide 2; reduction is common when schemas overlap |
| C5 | KNLOBI XML is the project target format | P | Owner brief only |
| C6 | KNLOBI XML is a published industry standard | **Rejected** | No public specification found under this name. Not the same as VDA/prostep KBL ([Harness Description List](https://ecad-wiki.prostep.org/specifications/kbl/)) |
| C7 | Specifications cover implementation and input requirements | P | Owner brief, slide 2 |
| C8 | Slides are phases with a defined handover | P | Revision request, 2026-12-23 |
| C9 | Requirements are written as catalogue entries with ID, statement, source, type, acceptance criterion, and status | P | Revision request asks for a clear formulation of requirements. The field set is the presentation’s working form, not an external standard such as a named ISO template |
| C10 | `REQ-EX-01` is a real approved requirement | **Rejected** | Marked in phase 1 as an illustrative example (**X**) |
| C11 | Architecture is created from the validated baseline and then validated | P | Revision request |
| C12 | Architecture validation checks coverage of the catalogue | P / G | Revision request; traceability from requirements to design is general practice |
| C13 | Implementation is iterative, and each increment checks the complete requirement catalogue | P | Revision request |
| C14 | Tests are derived from acceptance criteria and linked by catalogue ID | P / G | Revision request asks how tests are done; linking tests to acceptance criteria is general practice |
| C15 | A requirement is closed only after a passed test and recorded evidence | P | Follows the revision request and the phase 5 rules in this presentation |
| C16 | Named test tools, environments, or pass rates | **Not claimed** | The brief does not name tools or metrics; the slides do not invent them |

## Actions before stakeholder sign-off

1. Replace `REQ-EX-01` with real, reviewed catalogue entries.
2. Add an internal glossary entry for KNLOBI XML (definition, schema location, owner).
3. Attach a redacted XSD excerpt and a real catalogue excerpt.
4. Re-run this log when sources, KNLOBI scope, or the phase model change.

## Repository cross-check

- Search in `abx-git/xbe-site` for `KNLOBI` on 2026-12-23: no matches in the site sources used for the first presentation.
- Presentation content follows the owner briefs. It is not derived from application code in this repository.
