# Edge `button++` outline-primary live-binding validation

## Audit metadata

- Date: 2026-12-07
- Target: `edge-semantic-library`
- File: `Edge-Library`
- Component area: `button++`
- Scope: eight `variant=outline-primary` components in enabled and pressed states
- Status: `CONFIRMED` for the exact inspected scope
- Release ID: none; this was a read-only validation and no Figma mutation was applied

## Inspected scope

| State | Size | Node ID |
| --- | --- | --- |
| enabled | large | `4238:9971` |
| enabled | medium | `4238:9973` |
| enabled | small | `4238:9975` |
| enabled | xsmall | `4238:9977` |
| pressed | large | `4238:9979` |
| pressed | medium | `4238:9981` |
| pressed | small | `4238:9983` |
| pressed | xsmall | `4238:9985` |

Disabled variants were deliberately excluded because the requested scope preserves their generic disabled-token policy.

## Confirmed facts

- Every inspected node is a local `COMPONENT`.
- Every inspected component contains exactly one `gsr-button-horizontal` Global Base instance.
- Every inspected component resolves the following live paint bindings:
  - `component/button/outline/primary/bg`
  - `component/button/outline/primary/border`
  - `component/button/outline/primary/icon`
  - `component/button/outline/primary/label`
- No non-primary `component/button/outline/*` binding was found in the inspected scope.
- All four pressed variants preserve `interaction/pressed`.
- Representative enabled and pressed renders completed successfully.

## Resolved color evidence

The large enabled representative (`4238:9971`) resolved the current mode as follows:

| Semantic Variable | Resolved value |
| --- | --- |
| `component/button/outline/primary/bg` | `#FFFFFF` |
| `component/button/outline/primary/border` | `#D7D7D7` |
| `component/button/outline/primary/icon` | `#5F5F5F` |
| `component/button/outline/primary/label` | `#5F5F5F` |

The gray appearance is therefore consistent with the current primary semantic values and is not evidence of a tertiary binding.

## Source discrepancy

The live Plugin API inspection and an earlier variable-definition snapshot disagreed. The snapshot reported tertiary names, while the editable document's paint-level aliases reported primary names. For mutation decisions in this audit, the live editable node and paint bindings were treated as the authoritative current-state evidence. Published or cached retrieval surfaces may remain stale until the library is published or re-indexed.

## AI retrieval and semantic-contract assessment

| Asset | Confirmed role | Generation use | Current assessment |
| --- | --- | --- | --- |
| `button++` | Product Semantic wrapper over Global Base | Intended candidate | Structure and token ownership are suitable; documentation and stable naming remain incomplete |
| `gsr-button-horizontal` | Global Base dependency | Direct generation should be avoided | Correctly reused as one nested instance per inspected wrapper |

The live binding structure is AI-friendly because an agent can select a semantic wrapper while the Global Base remains an implementation dependency. The remaining risk is retrieval ambiguity: `button++` is a migration name rather than a durable semantic contract, and the inspected evidence does not yet prove populated `purpose`, `whenToUse`, `whenNotToUse`, `props`, aliases, replacement, or migration-status fields.

## Recommended semantic contract candidate

This text is a review candidate, not confirmed Figma documentation and not a Figma change approval.

- Purpose: Product Semantic button wrapper that preserves the Global Base button structure while applying Edge-owned semantic Variables.
- When to use: Use for Edge actions when the required style, emphasis, size, state, and shape are available as component properties.
- When not to use: Do not use the Global Base directly in product screens; do not use legacy button families for new UI; do not use a button for navigation-only links or non-action labels.
- Props: `variant`, `size`, `state`; treat shape as a future independent property only after a separately approved property migration.
- Retrieval aliases: `button`, `버튼`, `action`, `CTA`, `Edge button`.
- Dependency: `gsr-button-horizontal`.
- Migration status: `in-progress` until all legacy/current instances have been migrated and validated.
- Replacement guidance: Mark the older button family as legacy and point its replacement to the final semantic button name after the canonical naming decision is approved.

## Unverified items

- Published Library checkpoint and search index freshness.
- Full disabled-variant token bindings beyond their deliberate exclusion from this batch.
- Canonical post-migration name that will replace `button++`.
- Existing Figma component description and property-description completeness.
- Consumer-screen adoption and override preservation across all product files.
- Whether the older button family is hidden, deprecated, or still search-visible in every consuming file.

## Decision

No Figma write was applied because the requested primary bindings were already correct in the live editable file. Rebinding identical aliases would add risk without changing the result. Publishing, renaming properties, changing component structure, and accepting Library updates remain separate manual or explicitly approved steps.
