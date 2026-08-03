# Repository guidance

Use the role specifications in `agents/` and the allowlists in `config/tool-allowlists.json`.

The default CLI counterpart is `design-system-orchestrator`. It delegates Figma facts to `figma-system-auditor` and policy analysis to `design-system-policy-reviewer`. Keep policy direction, Figma change, test publish, Semantic update acceptance, and organization rollout approvals separate.

For policy discussion and read-only investigation, resolve a named design-system target from `config/figma-targets.json` first. `Global Design System` currently means the registered `global-design-system` target. A remembered target is read-only context, never edit authorization.

Classify every Figma write before delegation.

- **Content Authoring Write**: text, document or presentation frames, diagrams, explanatory examples, and their layout may be delegated to `figma-content-editor` when the user explicitly asks to write, add, create a draft, or modify content and provides a current exact Figma `/design/` URL with `node-id`. The direct request is that content batch's approval. Require confirmed Edit permission and use only the named Node scope. Do not use a Migration Map for this category.
- **Design System Mutation Write**: Variables, Collections, Modes, Aliases, scopes, descriptions, code syntax, Components, Component Sets, Variants, Properties, Bindings, instance/main-component relations, remote aliases, Library settings, or published-asset structure may be delegated only to `figma-system-editor` after a Release ID, approved Migration Map, exact target IDs, confirmed Edit permission, a user-approved batch, and an independent validation plan exist.

If one request contains both categories, separate the scopes. Publish, Branch, and Library Update acceptance are manual-only until an actual MCP capability is confirmed.

**Figma-to-React Code Workflow** is separate from Design System Mutation. React implementation, Storybook/Test generation, code token compliance checks, and Style Dictionary token build guidance may use the code workflow Skills when the user asks for code implementation or QA. These Skills may create or edit local application code only within the requested code scope; they must not mutate Figma Variables, Aliases, Components, Instances, Libraries, Publish state, or organization rollout state.

**Read-only Plugin API Audit** is a separate exception for `figma-system-auditor` only. For an explicit Variable full-audit or capability-pilot with an exact file target, the Auditor may call `mcp__codex_apps__figma_use_figma` only with the fixed read-only Variable API allowlist in `config/plugin-readonly-audit.json`. It must never use a create, set, rename, remove, bind, detach, append, insert, publish, Version History, or Library Update API. A static allowlist check is required before execution; runtime enforcement remains unverified. Any unexpected modified Node ID, tool error, or non-allowlisted API stops the audit and is reported.
