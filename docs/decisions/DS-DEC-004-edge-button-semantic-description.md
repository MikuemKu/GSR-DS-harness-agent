# DS-DEC-004 Document Edge `button++` as the Product Semantic button wrapper

```json decision-record
{
  "decisionId": "DS-DEC-004",
  "title": "Document Edge button++ as the Product Semantic button wrapper",
  "topic": "semantic-component-documentation",
  "status": "APPROVED",
  "decidedAt": "2026-12-07",
  "decidedBy": "user",
  "releaseId": "DS-2026-1207-02",
  "userDecisionText": "피그마도 수정해주겟니?",
  "context": "The user requested that the previously identified AI retrieval and semantic-contract gap be filled in Figma. Live inspection confirmed that the requested outline-primary bindings were already correct, while the button++ component-set description was empty.",
  "confirmedFacts": [
    "Edge-Library node 4220:3429 is a local COMPONENT_SET named button++.",
    "The set has 84 direct COMPONENT children across variant, size, and state axes.",
    "The component-set description is empty.",
    "The set key is 5235d6b7613cd141a9b8522678b903a85180d366.",
    "The set exposes variant, size, and state definitions.",
    "The inspected outline-primary bindings are already correct in the live editable file."
  ],
  "assumptions": [
    "The user's request authorizes a bounded metadata-only Figma update that fills the previously discussed semantic contract.",
    "The migration-era name button++ remains unchanged until a separate canonical naming decision is approved."
  ],
  "referenceEvidence": [
    "docs/audits/edge-button-outline-primary-live-validation-2026-12-07.md",
    "Figma Edge-Library node 4220:3429 live Plugin API inspection"
  ],
  "optionsConsidered": [
    "Do not change Figma because the variable bindings are already correct",
    "Add a semantic description to the button++ component set only",
    "Rename or restructure the component set and its properties"
  ],
  "selectedOption": "Add a semantic description to the button++ component set only",
  "rationale": "The set-level description improves AI and human retrieval without changing component IDs, properties, bindings, nested instances, or consumer behavior.",
  "affectedVariables": [],
  "affectedComponents": [
    "button++",
    "gsr-button-horizontal"
  ],
  "affectedCollections": [],
  "affectedProducts": [
    "Edge"
  ],
  "exceptions": [
    "Canonical naming, Shape property extraction, legacy hiding, and Publish are excluded from this release.",
    "Child variant descriptions are excluded; the semantic contract is placed on the component set."
  ],
  "reconsiderWhen": [
    "The canonical semantic button name replaces button++",
    "The component property model changes",
    "Global Base ownership or direct-use policy changes"
  ],
  "supersedes": null,
  "supersededBy": null,
  "migrationRequired": true,
  "migrationIds": [
    "DS-MIG-2026-1207-02"
  ],
  "validationIds": [
    "DS-VAL-2026-1207-02"
  ],
  "relatedDecisionIds": [
    "DS-DEC-001"
  ]
}
```

## Approved scope

Set the empty description on Edge-Library component set `4220:3429`. Preserve its name, key, 84 child components, property definitions, variable bindings, nested Global Base instances, and publish state.

## Approved description

> Edge Product Semantic button wrapper. Use this component for Edge actions instead of placing the Global Base `gsr-button-horizontal` directly in product UI. Select the required visual role with `variant`, scale with `size`, and interaction/availability with `state`. `pressed` is an interaction preview and `disabled` represents unavailable actions. `pill-secondary` is the current pill-shaped secondary action until Shape becomes an independently approved property. Do not use legacy button families for new UI. Dependency: `gsr-button-horizontal`. Migration status: in progress; preserve existing instance overrides when updating from older button assets.

## Validation plan

- Read back the exact description from node `4220:3429`.
- Confirm the component-set key is unchanged.
- Confirm all 84 direct component children remain.
- Confirm the `variant`, `size`, and `state` definitions are unchanged.
- Confirm a representative render remains visually unchanged.
- Do not publish.
