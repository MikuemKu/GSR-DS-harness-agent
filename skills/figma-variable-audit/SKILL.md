---
name: figma-variable-audit
description: Audit Figma Variable evidence for Collections, Modes, values, aliases, scopes, descriptions, and code syntax. Use inside read-only audits; do not use for policy decisions, migration plans, validation-only checks, or Figma writes.
---

# Figma Variable Audit

Use only through `figma-system-auditor` during `skills/audit-figma-system/SKILL.md`.

Inputs: Figma URL or file key, audit mode, requested Collection/Variable scope, returned metadata, returned variable definitions, library search results, and optional `config/plugin-readonly-audit.json` approval for getter-only Variable API inventory.

Procedure:
1. Record the target file key and requested Collection names.
2. Enumerate accessible pages with `figma_get_metadata`; follow only returned page/node IDs.
3. Query `figma_get_variable_defs` only for concrete, user-supplied or metadata-returned Variable-bearing nodes.
4. Use `figma_get_libraries` and `figma_search_design_system` only as supplementary evidence unless they return explicit library ownership fields.
5. For explicit Variable full-audit or capability-pilot, use the constrained Plugin API exception only after the static allowlist check.
6. Preserve Collection, Mode, Variable, Scope, Description, Code Syntax, raw value, alias target, local/remote, and usage fields only when directly returned.
7. Classify absent or tool-limited fields as `UNVERIFIED`, `UNAVAILABLE_WITH_CURRENT_TOOL`, `PERMISSION_REQUIRED`, `TOOL_ERROR`, or `NOT_READY`.

Completion rule: call a Variable inventory complete only when every requested Collection has an authoritative Collection list, Mode list, complete Variable list, and all pagination/cursors are exhausted.

Output: inspected scope, confirmed variable facts, raw-value findings, alias findings, unavailable fields, readiness, and unverified items.

References: read `references/variable-inventory-checklist.md` only when full Variable inventory, scope/description/code syntax, or completeness is questioned. Read `../resolve-cross-file-alias/SKILL.md` only when classifying cross-file alias relationships.

Never infer Variable values, aliases, source relationships, local/remote status, or usage from a token table, screenshot, name, or resolved value alone. Never modify Figma or local Harness files during audit.
