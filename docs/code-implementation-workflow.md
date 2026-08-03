# Code Implementation Workflow

Status: lightweight workflow guidance.

This workflow is for local application code generated from Figma evidence. It does not authorize Design System Mutation, Figma content authoring, Publish, Library Update acceptance, or organization rollout.

## Flow

```text
Figma evidence
  -> implement-figma-react
  -> generate-storybook-tests
  -> check-code-token-compliance
  -> local build/type/test QA
```

Use `style-dictionary-token-pipeline` when a request involves token source files or generated CSS/Dart outputs.

## Boundaries

- Figma MCP output is evidence, not final code.
- React implementation may edit only requested local code scope.
- Storybook and test files should be generated as part of a component implementation unless the user asks otherwise.
- Hardcoded design values must be replaced with existing tokens or flagged as missing tokens.
- Token source updates should happen in `tokens/*.json` when a Style Dictionary setup exists; generated outputs are build artifacts.
- Missing local app folders, package scripts, or token files are reported as `UNVERIFIED` rather than invented.
