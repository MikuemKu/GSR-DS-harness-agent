---
name: plan-system-migration
description: Convert approved design-system decisions into an AS-IS to TO-BE Migration Map. Use only after a user-approved Decision Log entry exists; do not use for proposals or Figma writes.
---

# Plan System Migration

Delegate to `migration-planner`.

Inputs: Release ID, approved Decision Log entry, AS-IS evidence, TO-BE target, exact target IDs, dependency order, protected scope, manual-review items, and verified recovery statement.

Procedure:
1. Reject unapproved proposals, hypotheses, and draft policy reviews.
2. Convert only the approved decision into batches.
3. Record dependencies, impact, protected scope, stop conditions, validation requirements, and manual reviews.
4. Use `schemas/migration-map.schema.json` and `templates/release-record.md` when a structured artifact is requested.

Output: Migration Map candidate with batches, dependencies, protected scope, validation plan, and unverified items.

A Migration Map is not Figma change approval. Never access Figma, publish, or invent rollback capability.
