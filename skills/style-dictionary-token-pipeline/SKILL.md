---
name: style-dictionary-token-pipeline
description: Guide Style Dictionary token source and generated outputs. Use for build:tokens, CSS/Dart token generation, or token source direction; do not use for Figma writes or component implementation.
---

# Style Dictionary Token Pipeline

Inputs: token source directory, Style Dictionary config, package scripts, generated output paths, and requested platform outputs.

Procedure:
1. Read `docs/style-dictionary-direction.md` before advising token source or generated output changes.
2. Confirm `tokens/*.json`, `style-dictionary.config.*`, and `build:tokens` exist before treating the pipeline as implemented.
3. Edit token source JSON only when the user requests token source changes and scope is clear.
4. Run the configured token build command only when present.
5. Treat generated CSS/Dart/platform files as outputs; avoid hand edits when a generator exists.
6. Report `NOT_IMPLEMENTED` for missing pipeline pieces instead of creating a full setup unless explicitly requested.

Output: source files, generated outputs, build command, platform coverage, skipped/missing pieces, and verification result.

Never mutate Figma, publish libraries, or accept Semantic updates.
