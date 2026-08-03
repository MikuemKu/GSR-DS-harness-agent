# DS-DEC-004 Dense table exception

```json decision-record
{
  "decisionId": "DS-DEC-004",
  "title": "Allow product exception for dense table selected state",
  "topic": "interaction-state",
  "status": "EXCEPTION_APPROVED",
  "decidedAt": "2026-07-31",
  "decidedBy": "fixture",
  "releaseId": "DS-2026-0731-01",
  "userDecisionText": "이 경우만 예외로 허용해줘.",
  "context": "Dense table needed a bounded selected-state exception.",
  "confirmedFacts": ["Exception applies only to DataTable dense mode."],
  "assumptions": ["Global selected-state policy remains valid."],
  "referenceEvidence": [],
  "optionsConsidered": ["Change global policy", "Approve bounded exception"],
  "selectedOption": "Approve bounded exception",
  "rationale": "The product condition is bounded.",
  "affectedVariables": ["table/selected/background"],
  "affectedComponents": ["DataTable"],
  "affectedCollections": ["Product Semantic"],
  "affectedProducts": ["Edge"],
  "exceptions": ["Dense DataTable only"],
  "reconsiderWhen": ["Dense table selection policy is generalized"],
  "supersedes": null,
  "supersededBy": null,
  "migrationRequired": false,
  "migrationIds": [],
  "validationIds": [],
  "relatedDecisionIds": []
}
```
