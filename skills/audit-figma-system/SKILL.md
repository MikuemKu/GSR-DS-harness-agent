---
name: audit-figma-system
description: Run read-only Figma design-system audit modes. Use for capability-pilot, scoped-audit, or AS-IS audit routing; do not use for policy review, migration planning, validation, or Figma writes.
---

# Audit Figma System

Use `config/tool-allowlists.json`. Delegate Figma inspection to `figma-system-auditor`; the Orchestrator selects the mode, validates inputs, preserves scope, and combines the outcome.

## Common contract

- Use only declared Figma read tools. For an explicit Variable full-audit or capability-pilot, `figma-system-auditor` may use the constrained Read-only Plugin API exception in `config/plugin-readonly-audit.json`; it is not a mutation authorization.
- Do not modify Variables, Collections, Modes, Components, Libraries, or local Harness files.
- Distinguish `CONFIRMED`, `PARTIALLY_CONFIRMED`, `UNAVAILABLE_WITH_CURRENT_TOOL`, `PERMISSION_REQUIRED`, `TOOL_ERROR`, and `UNVERIFIED`.
- Record only MCP response fields as facts. Keep alias origin separate from resolved value and screenshot evidence separate from structural evidence.
- For Variable inventory, load `../figma-variable-audit/SKILL.md` only when the request asks for Collection, Mode, Variable, Scope, Description, Code Syntax, raw value, alias, or full Variable inventory evidence.
- For cross-file alias relationships, load `../resolve-cross-file-alias/SKILL.md` only when the request asks whether one Variable aliases another across files or libraries.
- State Figma change occurrence, inspected scope, capabilities, limitations, and unverified items.
- Do not expand a user-specified scope.

## Mode selection

| Mode | Required input | Use for |
|---|---|---|
| `capability-pilot` | Figma URL | Read connectivity, delegation, allowlist, response fields, and audit readiness. Collection, Variable, Component Set, and Node ID are optional probes. |
| `scoped-audit` | Figma URL and at least one Collection, Variable, Component Set, or Node ID | Inspect only the named scope. |
| `full-audit` | Figma URL | Audit only the file information that read tools actually expose. `full` never means all internal Figma data was read. |

Interpret a request containing “읽기 전용 Pilot” or “capability-pilot” as `capability-pilot`; a request naming a Collection, Variable, Component Set, or Node-only scope as `scoped-audit`; and an “AS-IS 디자인 시스템 감사” request as `full-audit`. An explicit mode overrides these defaults. If the URL is missing, ask only for the URL. If `scoped-audit` has no scope, ask only for the inspection scope. If no mode can be inferred, ask only for the execution mode.

## Mode workflows

### capability-pilot

Report the planned Agent, read tools, write tools excluded, expected evidence, and expected gaps before MCP calls. Auditor then records direct response fields and returns `READY`, `READY_WITH_LIMITATIONS`, or `NOT_READY`. Do not treat optional probes as file-wide inventory.

### scoped-audit

Pass the exact named scope to Auditor. Do not inspect adjacent Collections, Components, Pages, or libraries unless they are necessary to resolve the named target and the user included them. Report all out-of-scope items as `UNVERIFIED`.

### full-audit

For Variable full-audit details, use `../figma-variable-audit/SKILL.md`. Search is supplementary and cannot prove complete coverage. When the user explicitly requests a Variable full-audit, run the Plugin API static allowlist check before the constrained getter-only exception. Report `NOT_READY` when the combined response lacks authoritative Collection/Mode/Variable enumeration or has an unexhausted cursor.
