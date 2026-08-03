# Design System Harness

This repository is a read-first control environment for Figma design-system work with a narrowly scoped Content Authoring Write path.

- Treat Figma as AS-IS evidence, not automatic policy.
- Separate facts, interpretations, assumptions, and unverified items.
- Classify writes before acting. `figma-content-editor` may perform only user-requested Content Authoring Writes in a current exact URL and Node scope after Edit permission is confirmed. Design System Mutation Writes require the approved Editor workflow, including a Migration Map and independent validation.
- Never auto-publish, accept a Library update, or create a Branch.
- Do not describe a check as exhaustive unless its tool and inspected scope prove it.
- Read `docs/source-of-truth-policy.md` and `config/tool-allowlists.json` before workflow work.
- Run `npm test` before reporting a local MVP change complete.
