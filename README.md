# Design System Harness

Read-first harness for investigating, governing, planning, and validating Figma design systems, with a bounded Content Authoring Write path.

## Current workflow

The Harness provides role specifications, policy review, Release states, approval gates, Schemas, fixtures, and local validation. Figma audit is read-only by default. A user-requested document, presentation, diagram, explanatory frame, or example-frame write may use `figma-content-editor` when a current URL, Node scope, and Edit permission are confirmed. Design System Mutation still requires a separate approved Editor batch and independent validation. Publish and Semantic Update acceptance remain manual-only until MCP support is confirmed.

## Run

```sh
npm test
```

No package installation is required. Node.js runs the local scripts.

## Safety

`config/tool-allowlists.json` is a declarative contract tested locally; it is not proof of runtime tool isolation. Content Authoring Write is limited to `figma-content-editor`; Design System Mutation remains a separately approved phase.
