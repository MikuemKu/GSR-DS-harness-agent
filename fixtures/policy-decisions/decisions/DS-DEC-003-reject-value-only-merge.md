# DS-DEC-003 Reject value-only role merge

```json decision-record
{
  "decisionId": "DS-DEC-003",
  "title": "Reject value-only role merge",
  "topic": "semantic-role",
  "status": "REJECTED",
  "decidedAt": "2026-07-30",
  "decidedBy": "fixture",
  "releaseId": "DS-2026-0730-01",
  "userDecisionText": "이 제안은 반영하지 않기로 했어.",
  "context": "Proposal tried to merge roles only because final values matched.",
  "confirmedFacts": ["Resolved values matched.", "Roles remained distinct."],
  "assumptions": ["Role semantics are more important than value equality."],
  "referenceEvidence": ["docs/design-system-principles.md"],
  "optionsConsidered": ["Merge value-only roles", "Reject merge"],
  "selectedOption": "Reject merge",
  "rationale": "Approved principles prefer role over equal resolved value.",
  "affectedVariables": ["input/focus/border", "border/focus"],
  "affectedComponents": ["Input"],
  "affectedCollections": ["Product Semantic"],
  "affectedProducts": ["Edge"],
  "exceptions": [],
  "reconsiderWhen": ["Role semantics are no longer distinct"],
  "supersedes": null,
  "supersededBy": null,
  "migrationRequired": false,
  "migrationIds": [],
  "validationIds": [],
  "relatedDecisionIds": []
}
```
