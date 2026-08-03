# DS-DEC-001 Import official Global and Product Semantic policy

```json decision-record
{
  "decisionId": "DS-DEC-001",
  "title": "Import official Global and Product Semantic policy",
  "topic": "design-system-governance",
  "status": "APPROVED",
  "decidedAt": "2026-08-03",
  "decidedBy": "user",
  "releaseId": null,
  "userDecisionText": "현재 Design System Harness 프로젝트에 아래 디자인 시스템 정책을 공식 기준으로 이관해 기록해줘.",
  "context": "Policy was finalized in another conversation and imported as the current official policy for Global Design System improvement and shared operations.",
  "confirmedFacts": [
    "Global Design System, Edge Semantic, and Semantic Starter Template are the named operating assets in project context.",
    "Existing approved principles already covered Global Primitive, Product Semantic, optional Component Semantic, lowercase kebab-case, role-over-value, focus/selected distinction, alias flow, form namespace prohibition, and dropdown naming.",
    "No Figma state was inspected during this import."
  ],
  "assumptions": [
    "The provided policy text is the latest approved policy unless explicitly marked otherwise.",
    "Examples and candidates are not mandatory structures unless policy text states they are required.",
    "Unmentioned states, Variables, Aliases, and Components remain unapproved."
  ],
  "referenceEvidence": [
    "docs/design-system-principles.md",
    "docs/source-of-truth-policy.md",
    "docs/project-context.md"
  ],
  "optionsConsidered": [
    "Keep the short initial principles only",
    "Create separate Markdown files per policy area",
    "Expand the single current policy document and link one Decision Record"
  ],
  "selectedOption": "Expand the single current policy document and link one Decision Record",
  "rationale": "A single current policy document avoids duplicating policy across Agent, Skill, and Reference files while Decision Record and Index preserve the reason and search metadata.",
  "affectedVariables": [
    "brand",
    "text",
    "icon",
    "surface",
    "background",
    "border",
    "interaction",
    "input/focus/border",
    "surface/selected",
    "interaction/hover/on-light",
    "interaction/hover/on-dark",
    "text/disabled",
    "icon/disabled",
    "interaction/disabled",
    "tag/palette-1/fg",
    "tag/palette-1/bg"
  ],
  "affectedComponents": [
    "button",
    "tab",
    "input",
    "dropdown",
    "checkbox",
    "radiobutton",
    "toggle",
    "stepper",
    "toast",
    "tag",
    "product-card",
    "DataTable"
  ],
  "affectedCollections": [
    "Global Foundation",
    "Product Semantic"
  ],
  "affectedProducts": [
    "Edge",
    "Semantic Starter Template copies"
  ],
  "exceptions": [
    "Items marked as candidates require actual policy and layer-use confirmation before application.",
    "Unknown implementation state is recorded as UNVERIFIED rather than assumed."
  ],
  "reconsiderWhen": [
    "A product needs independently different component semantics",
    "Pressed gains confirmed on-light/on-dark policy differences",
    "Textarea gains independent visual policy from Input",
    "Tag palette meaning becomes fixed",
    "Figma capability exposes stronger remote alias evidence",
    "Global and Product Semantic ownership model changes",
    "Policy/implementation mismatch reveals outdated assumptions"
  ],
  "supersedes": null,
  "supersededBy": null,
  "migrationRequired": false,
  "migrationIds": [],
  "validationIds": [],
  "relatedDecisionIds": []
}
```

## Summary

The official current policy is recorded in `docs/design-system-principles.md`. This Decision captures why the longer policy was imported into that single current-policy document instead of splitting policy content across multiple Markdown files or Skills.

## Options Considered

- Keep the short initial principles only.
- Create separate Markdown files per policy area.
- Expand the single current policy document and connect it to Decision Index/Record.

## Rationale And Assumptions

The policy is intended to become the default judgment basis for future Figma design-system investigation, validation, and improvement. Figma implementation state was not inspected during this import, so any implementation difference must be treated as policy/implementation mismatch rather than policy change.

## Impact

The policy affects Global Foundation ownership, Product Semantic structure, Component Semantic creation, naming, aliasing, state policy, Semantic Wrapper use, Tag palette policy, Figma investigation criteria, and validation criteria.

## Reconsider When

- A product needs independently different component semantics.
- Pressed gains confirmed `on-light`/`on-dark` policy differences.
- Textarea gains independent visual policy from Input.
- Tag palette meaning becomes fixed.
- Figma capability exposes stronger remote alias evidence.
- Global and Product Semantic ownership model changes.
- Policy/implementation mismatch reveals outdated assumptions.

## Migration And Validation Links

No Figma migration is approved by this Decision. Future Figma changes require the existing Migration Map, Figma-change approval, and independent validation workflow.
