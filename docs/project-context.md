# Project context

This is an independent Design System Harness. It does not modify or merge with a Figma-to-Code Harness.

Operating assets are Global Design System, Edge Semantic, and Semantic Starter Template files. A separate test file is an exception proposed to the user only when Branches, permission, recovery, or update-risk conditions require it; it is never created automatically.

## Named read target

`Global Design System` means the `global-design-system` entry in `config/figma-targets.json`: file key `3tMfiAgLqsZCMC80P7p1W2`, root Node `1:1851`. Orchestrator may resolve this target for policy discussion and read-only audit. It must not use this remembered target for a Figma change; the user must provide a current exact `/design/` URL with a `node-id` for every edit request.
