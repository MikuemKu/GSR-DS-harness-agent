# DS-DEC-002 Defer pressed split

```json decision-record
{
  "decisionId": "DS-DEC-002",
  "title": "Defer pressed split",
  "topic": "interaction-state",
  "status": "DEFERRED",
  "decidedAt": "2026-07-29",
  "decidedBy": "fixture",
  "releaseId": "DS-2026-0729-01",
  "userDecisionText": "이번에는 보류해줘.",
  "context": "Split proposal lacked confirmed second-product evidence.",
  "confirmedFacts": ["Pressed split was requested but not confirmed in two products."],
  "assumptions": ["Governance cost may exceed benefit."],
  "referenceEvidence": [],
  "optionsConsidered": ["Split now", "Defer"],
  "selectedOption": "Defer",
  "rationale": "More product evidence is needed.",
  "affectedVariables": ["interaction/pressed"],
  "affectedComponents": [],
  "affectedCollections": ["Product Semantic"],
  "affectedProducts": ["Edge"],
  "exceptions": [],
  "reconsiderWhen": ["Two products repeat the same split request"],
  "supersedes": null,
  "supersededBy": null,
  "migrationRequired": false,
  "migrationIds": [],
  "validationIds": [],
  "relatedDecisionIds": ["DS-DEC-001"]
}
```
