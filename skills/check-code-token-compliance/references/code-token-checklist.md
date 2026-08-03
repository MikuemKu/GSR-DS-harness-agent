# Code Token Checklist

Use this reference only for detailed local code token audits.

## Detect

- Hex colors such as `#3b82f6`.
- `rgb()`, `rgba()`, `hsl()`, and `hsla()` values.
- Hardcoded spacing and sizing where token alternatives exist.
- Default Tailwind color/scale classes such as `bg-red-*`, `text-gray-*`, `text-sm`, or `p-4` when the project requires custom tokens.
- Missing `.stories.tsx` for component implementations.
- Missing `.test.tsx` for component implementations.

## Exclude By Default

- `node_modules/`
- token source and generated token outputs
- `*.svg`
- `*.test.*`
- configuration files unless the user requests config audit

## Report

- File and line.
- Raw value or class.
- Suggested token when known.
- `MISSING_TOKEN` when no approved token exists.
- `UNVERIFIED` when token docs or generated CSS are absent.
