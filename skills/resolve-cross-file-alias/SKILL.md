---
name: resolve-cross-file-alias
description: Classify cross-file Figma Variable alias evidence. Use when alias ID, key, target name, type, uniqueness, or value evidence must be distinguished; do not use for token sync, migration approval, or Figma writes.
---

# Resolve Cross-file Alias

Use only with evidence collected by `figma-system-auditor` or fresh read evidence from `figma-system-validator`.

Inputs: source Variable, candidate target Variable, alias target ID/key/name/path, target file or Collection scope, Variable type, mode values, resolved values, and evidence availability.

Procedure:
1. Prefer direct Alias Target ID or Variable key evidence.
2. If ID/key is unavailable, compare the alias target full path against a unique target in the specified Global file/Collection.
3. Check Variable Type equality.
4. Compare every corresponding Mode's resolved value.
5. Keep name match, value match, ambiguity, conflict, and tool limitation separate.
6. Never fill missing relationships by inference.

Output: one relationship status from `references/cross-file-alias-status.md`, evidence fields, confidence, and unverified items.

Stop conditions: missing target scope, ambiguous target names, unavailable alias target fields, type conflict, mode conflict, or request to use assumed evidence as a write/migration basis.

`ASSUMED_BY_NAMING_CONVENTION` may support AS-IS analysis and policy review. It must not be the sole basis for deletion, merge, alias reassignment, remote alias detach, or large-scale Migration planning.

References: read `references/cross-file-alias-status.md` when assigning or validating a relationship status.

Never modify Figma or local Harness files as part of alias resolution.
