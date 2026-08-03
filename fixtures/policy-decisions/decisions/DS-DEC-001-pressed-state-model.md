# DS-DEC-001 Keep pressed state as one semantic role

```json decision-record
{
  "decisionId": "DS-DEC-001",
  "title": "Keep pressed state as one semantic role",
  "topic": "interaction-state",
  "status": "APPROVED",
  "decidedAt": "2026-07-28",
  "decidedBy": "fixture",
  "releaseId": "DS-2026-0728-01",
  "userDecisionText": "Pressed는 하나의 semantic role로 유지한다.",
  "context": "Only one product had pressed-state requirements.",
  "confirmedFacts": ["No surface-specific pressed value was confirmed."],
  "assumptions": ["Pressed behavior is shared across light and dark surfaces."],
  "referenceEvidence": [],
  "optionsConsidered": ["Maintain one pressed role", "Split pressed by surface"],
  "selectedOption": "Maintain one pressed role",
  "rationale": "No confirmed product need justified split semantics.",
  "affectedVariables": ["interaction/pressed"],
  "affectedComponents": [],
  "affectedCollections": ["Product Semantic"],
  "affectedProducts": ["Edge"],
  "exceptions": [],
  "reconsiderWhen": ["A product needs different pressed behavior for light and dark surfaces"],
  "supersedes": null,
  "supersededBy": "DS-DEC-006",
  "migrationRequired": false,
  "migrationIds": [],
  "validationIds": [],
  "relatedDecisionIds": []
}
```
