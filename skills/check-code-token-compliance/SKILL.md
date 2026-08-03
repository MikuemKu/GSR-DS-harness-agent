---
name: check-code-token-compliance
description: Check local code for design-token compliance. Use for code QA, hardcoded color/spacing/type scans, and generated component verification; do not use for Figma Variable audit or token source migration.
---

# Check Code Token Compliance

Inputs: local code scope, token docs, token CSS, generated component files, and optional Storybook files.

Procedure:
1. Determine target files from the requested scope; exclude token outputs, SVGs, test files, and dependency folders unless explicitly requested.
2. Read available token docs and CSS custom properties.
3. Scan implementation code for raw hex/rgb/hsl colors, non-token spacing/font sizes, default Tailwind color/size classes, and missing Story/Test files.
4. Suggest existing token replacements when the mapping is clear.
5. Report missing tokens separately; do not create token policy or source updates from a code scan alone.

Output: pass/fail/unverified summary, file/line findings, suggested token replacements, `MISSING_TOKEN` findings, missing Story/Test files, and skipped files.

Reference: read `references/code-token-checklist.md` when writing a detailed audit report.

Do not edit files unless the user explicitly asks for fixes. Do not call Figma MCP.
