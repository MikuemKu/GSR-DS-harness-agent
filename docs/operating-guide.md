# Operating guide

1. Start a CLI conversation with `design-system-orchestrator`.
2. Classify any Figma write. Delegate user-requested document, presentation, diagram, explanatory-frame, example-frame, text, shape, image, or layout work to `figma-content-editor`. Require a current exact Figma URL with `node-id`, a bounded authoring location, a declared write tool, and confirmed Edit permission; the direct request approves only that content scope.
3. For Content Authoring, inspect target Metadata, Design Context, and Screenshot; write in small units; record changed Node IDs; then re-read Metadata and Screenshot. Stop when the location is ambiguous, existing content may be overwritten, or a Design System Mutation is needed.
4. For Variable, Alias, Collection, Mode, Component, Variant, Property, Binding, instance/main-component, Library, or published-asset structure mutation, run audit, Policy Reviewer discussion using approved policy criteria and reference evidence policy, user policy-direction approval, Release/Decision recording, Migration Map planning, separate Figma-change approval, Editor batch, and independent validation.
5. Require separate approvals for Figma mutation, test publish, Semantic Update acceptance, and organization rollout. A Content Authoring request is not an approval for any mutation or Publish.
6. Use an operating-file Branch only after Branch capability, Publish behavior, and permission are actually confirmed. Do not automatically create a test file.
7. Publish and Semantic Update acceptance are manual-only until their MCP APIs are confirmed; report these as `USER_ACTION_REQUIRED`.
8. Return independent mutation-validation results to Policy Reviewer before rollout.
9. For Figma-to-React code work, keep implementation separate from design-system mutation: inspect Figma only when the user provides a current URL, generate local React/Storybook/Test files within the requested scope, check token compliance, and use Style Dictionary guidance for generated token outputs.

Use `npm test` for local Harness validation. A failed or unverified check is never a pass.
