---
name: implement-figma-react
description: Implement a Figma design as local React component code. Use for Figma-to-React requests with a current design URL; do not use for Figma writes, design-system mutation, token policy changes, or rollout approval.
---

# Implement Figma React

Inputs: current Figma `/design/` URL, requested component/page scope, existing component paths, token docs or CSS, and user constraints.

Procedure:
1. Inspect Figma evidence only when the user provides a current URL; capture structure, screenshot, variants, and visible states when tools are available.
2. Check for existing components before creating new files.
3. Map semantic Figma variants to React props; map hover/pressed/focus to CSS states; map disabled/loading to boolean props.
4. Plan local files: component, Storybook story, test, and barrel export when applicable.
5. Generate code using existing components and design tokens. Do not copy MCP-generated React/Tailwind as final code without review.
6. Load `../generate-storybook-tests/SKILL.md` when Storybook/Test files are needed.
7. Load `../check-code-token-compliance/SKILL.md` before reporting completion.

Output: changed local files, prop mapping, tokens used, reused components, missing tokens, verification commands, and remaining risks.

Stop conditions: missing Figma URL for Figma inspection, unclear local code scope, existing component conflict requiring user choice, missing token source for required design values, or failed build/type/test checks that cannot be fixed within scope.

Never mutate Figma Variables, Aliases, Components, Instances, Libraries, Publish state, or rollout state.
