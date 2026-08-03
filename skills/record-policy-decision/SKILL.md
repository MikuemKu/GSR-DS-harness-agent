---
name: record-policy-decision
description: Record an explicit user policy decision. Use only after a policy review or policy question has a clear final user decision; do not use for exploration, ambiguous preference, Figma changes, or migration approval.
---

# Record Policy Decision

Use only through `design-system-orchestrator`. `design-system-policy-reviewer` remains read-only and must not run this Skill.

Inputs: Decision candidate, user's actual decision text, status, Release ID, policy ID, related prior Decision IDs, confirmed facts, options considered, evidence, rationale, affected Variables/Components/Collections/products, reconsider conditions, migration requirement, and supersession relation.

Supported statuses: `APPROVED`, `DEFERRED`, `REJECTED`, `EXCEPTION_APPROVED`, `SUPERSEDED`.

Explicit final decision examples: "이 안으로 확정해줘", "A안으로 결정할게", "이번에는 보류해줘", "이 제안은 반영하지 않기로 했어", "이 경우만 예외로 허용해줘", "기존 결정을 이 내용으로 대체해줘".

Ambiguous phrases such as "이게 더 나은 것 같아", "이런 방향은 어때?", or "조금 더 검토해보자" must not create a Decision Record.

Procedure:
1. Confirm the user decision is explicit and maps to a supported status.
2. Check `docs/decision-index.json` and `docs/decisions/` for duplicate IDs or duplicate active Decisions.
3. Generate the next `DS-DEC-###` ID and a slugged record path.
4. Write one Decision Record under `docs/decisions/`.
5. Update `docs/decision-index.json` with search fields only, not the full body.
6. Update `docs/decision-log.md` with a short human-readable row or list entry.
7. For supersession, connect both `supersedes` and `supersededBy`.
8. Only `APPROVED`, `EXCEPTION_APPROVED`, and `SUPERSEDED` may produce a Current Policy update candidate. `DEFERRED` and `REJECTED` must not change Current Policy.
9. If migration is required, pass a Migration candidate to the existing migration workflow; do not treat it as Figma change approval.

Required fields: `decisionId`, `title`, `topic`, `status`, `decidedAt`, `decidedBy`, `releaseId`, `userDecisionText`, `context`, `confirmedFacts`, `assumptions`, `referenceEvidence`, `optionsConsidered`, `selectedOption`, `rationale`, `affectedVariables`, `affectedComponents`, `affectedCollections`, `affectedProducts`, `exceptions`, `reconsiderWhen`, `supersedes`, `supersededBy`, `migrationRequired`, `migrationIds`, `validationIds`, and `relatedDecisionIds`.

Use `null`, empty arrays, or `UNVERIFIED` rather than inventing unknown values.

Output: created/updated record path, updated index entry, updated decision-log entry, policy update candidate when allowed, migration candidate when needed, and explicit note that no Figma change was approved.
