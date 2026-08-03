# DS-DEC-006 Split pressed by surface

```json decision-record
{
  "decisionId": "DS-DEC-006",
  "title": "Split pressed state by surface",
  "topic": "interaction-state",
  "status": "APPROVED",
  "decidedAt": "2026-08-01",
  "decidedBy": "fixture",
  "releaseId": "DS-2026-0801-01",
  "userDecisionText": "기존 결정을 이 내용으로 대체해줘.",
  "context": "A second product confirmed different pressed behavior by surface.",
  "confirmedFacts": ["Edge and Storefront need different pressed behavior."],
  "assumptions": ["Surface-specific roles are now justified."],
  "referenceEvidence": ["docs/design-system-principles.md"],
  "optionsConsidered": ["Keep one pressed role", "Split by surface"],
  "selectedOption": "Split by surface",
  "rationale": "The reconsider condition from DS-DEC-001 is now met.",
  "affectedVariables": ["interaction/pressed/on-light", "interaction/pressed/on-dark"],
  "affectedComponents": [],
  "affectedCollections": ["Product Semantic"],
  "affectedProducts": ["Edge", "Storefront"],
  "exceptions": [],
  "reconsiderWhen": ["Surface-specific pressed values converge again"],
  "supersedes": "DS-DEC-001",
  "supersededBy": null,
  "migrationRequired": true,
  "migrationIds": [],
  "validationIds": [],
  "relatedDecisionIds": ["DS-DEC-001"]
}
```
