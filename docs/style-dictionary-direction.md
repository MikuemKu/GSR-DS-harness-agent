# Style Dictionary Direction

Status: guidance, not an installed dependency contract.

Use Style Dictionary as the preferred direction when this project or a target app has token source JSON and generated platform outputs.

## Intended Model

```text
tokens/*.json
  -> Style Dictionary
  -> CSS custom properties for React
  -> Dart/Swift/Kotlin outputs when configured
```

## Rules

- Treat `tokens/*.json` as editable source when present.
- Treat generated CSS or platform files as build outputs; do not hand-edit them unless no generator exists.
- Preserve alias/reference structure in token source where possible.
- Compare token sync by final resolved value and separately report whether alias relationships are confirmed.
- If `build:tokens` is absent, report that token generation is `NOT_IMPLEMENTED` for the target app.

## Minimal Checks

- Source token JSON parses.
- Generated token command exists before running it.
- Generated CSS exposes expected custom properties.
- React code uses custom properties rather than raw hex/rgb/hsl/px values where a token exists.
