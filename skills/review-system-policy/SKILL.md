---
name: review-system-policy
description: Compare design-system policy options from current policy and related history. Use for policy review after facts exist; do not use for Figma inspection, migration planning, decision recording, or policy approval.
---

# Review System Policy

Orchestrator delegates this Skill to `design-system-policy-reviewer`.

Inputs: user policy question, Auditor evidence, approved current policy, Decision Index, selected related Decision records, relevant Exceptions, product/organization context, optional external references, and unverified items.

Procedure:
1. Classify the discussion stage: `EXPLORATION`, `POLICY_REVIEW`, `DECISION_RECORDING`, or `MIGRATION_PLANNING`.
2. For `POLICY_REVIEW`, extract topics, keywords, affected Variables, Components, Collections, and products from the question and facts.
3. Read `docs/source-of-truth-policy.md` and current policy docs only when the request requires policy comparison.
4. Search `docs/decision-index.json` first by topic, keyword, affected asset, status, product, and supersession relation. Do not read every Decision body.
5. Read only the selected related Decision records. Compare their assumptions, rationale, rejected/maintained options, status, and `reconsiderWhen` against current conditions.
6. Classify each prior Decision as `STILL_VALID`, `CONDITIONS_CHANGED`, `PARTIALLY_CHANGED`, `INSUFFICIENT_EVIDENCE`, or `SUPERSEDE_CANDIDATE`.
7. Read `docs/exception-log.md` only when exception scope or precedent is relevant.
8. Read `docs/policy-review-criteria.md` and `docs/reference-evidence-policy.md` only for new policy, policy-change, external-reference, trend, accessibility, or official-guidance questions.
9. Separate confirmed facts, current policy, related history, past assumptions, current conditions, changed/unchanged conditions, interpretation, assumptions, and recommendation.
10. Always include a maintain option; compare change and exception options only when supported by evidence.

Output: confirmed facts, current policy, related prior Decisions, prior assumptions, current conditions, changed and unchanged conditions, prior-decision validity, maintain option, change option, exception option, impacts, unverified information, recommendation, user decision required, and Decision candidate.

Stop conditions: no Auditor evidence for required Figma facts, source-of-truth conflict, Decision Index/body status mismatch, missing current conditions that could change the conclusion, or ambiguous request stage.

Do not create or change Figma or local assets. Do not promote proposals or historical Decisions to current policy. A prior deferred or rejected Decision is evidence for reassessment, not an absolute prohibition.
