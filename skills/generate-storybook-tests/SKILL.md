---
name: generate-storybook-tests
description: Generate Storybook CSF3 stories and component tests for local React components. Use after or during component implementation; do not use for Figma inspection, token sync, or design-system mutation.
---

# Generate Storybook Tests

Inputs: component file, public props, variants/states, expected interactions, Figma URL when available, and test framework present in the target app.

Procedure:
1. Derive stories from public props: enum props become variant stories, boolean props become state stories.
2. Use CSF3 with TypeScript, `satisfies Meta<typeof Component>`, `tags: ['autodocs']`, and `parameters.design.url` when a Figma URL exists.
3. Include at least one `play` function when `@storybook/test` is available.
4. Generate component tests for render, key variants, disabled/loading states, and basic interactions.
5. If Storybook or test dependencies are absent, report `NOT_IMPLEMENTED` rather than inventing setup.

Output: story file, test file, covered variants/states, missing coverage, and verification commands.

Never alter Figma or design-system policy.
