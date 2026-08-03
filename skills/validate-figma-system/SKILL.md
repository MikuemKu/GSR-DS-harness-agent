---
name: validate-figma-system
description: Independently validate Figma design-system evidence or an approved change result. Use after audit or approved Editor batches; do not use for applying changes or approving rollout.
---

# Validate Figma System

Use only Validator read tools.

Inputs: approved scope, expected change or audit claim, Editor result when present, protected scope, and fresh read evidence.

Procedure:
1. Re-read the actual approved scope rather than trusting an Editor report.
2. Check approved change, protected scope, raw values, aliases, bindings, properties, main-component/instance relations, detach risk, library relations, visual evidence, and unverified items only when the tool exposes those facts.
3. Load `../resolve-cross-file-alias/SKILL.md` only when cross-file alias classification is part of the validation.
4. Mark inaccessible checks `unverified`; a failed or unverified check is never a pass.
5. Use `templates/validation-report.md` and `schemas/validation-report.schema.json` when producing a structured artifact.

Output: validation report with pass/fail/unverified results, regressions, protected-scope findings, and remaining issues.

Never edit Figma. Never approve publish, Semantic update acceptance, or organization rollout.
