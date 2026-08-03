---
name: author-figma-content
description: Create or revise Figma presentation, document, explanatory, diagram, or example-frame content without changing design-system structure. Use when a user explicitly asks to write, add, draft, or modify such content at a provided Figma URL and Node.
---
# Author Figma Content

Delegate to `figma-content-editor`. Treat an explicit user request to write, add, draft, or modify as approval only for the named Content Authoring scope. Require a current exact `/design/` URL with `node-id`, a bounded placement, a declared write tool, and confirmed Edit permission.

Read Metadata, Design Context, and Screenshot before writing. Create content in small units; record changed Node IDs; then re-read Metadata and Screenshot. Mark any unreadable result `UNVERIFIED`.

Do not mutate Variables, Collections, Modes, Aliases, Components, Variants, Properties, Bindings, instance/main-component relations, or Library settings. Do not Publish or accept Library updates. Stop and route to the Orchestrator if a Design System Mutation is required.
