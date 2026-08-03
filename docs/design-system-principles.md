# Design-system principles

Status: approved current policy.
Decision: `DS-DEC-001`
Scope: Global Design System, Edge Semantic, Semantic Starter Template, Product Semantic wrappers, Variables, Alias policy, component semantics, and Figma investigation/validation criteria.
Changed: 2026-08-03

This document contains the current effective policy only. Decision rationale and prior alternatives live in `docs/decisions/`; searchable metadata lives in `docs/decision-index.json`.

## System structure

Global Design System is a separate Figma Library for shared foundations. It owns meaning-free primitive values, Color, Size, Spacing, Radius, Typography, Effect, Motion Foundation, and common component structure, slots, and behavior contracts. It does not own product brand meaning or product-specific policy. Common Global components are reusable structural foundations, not finished product policy.

Edge Semantic is the Product Semantic Design System for the Edge product. It references Global primitives, gives them Edge-specific meaning and policy, manages Edge brand/content/component policy, and may provide Semantic Wrapper components around Global Component Instances.

Semantic Starter Template is a Product Semantic sample that new product teams copy. Edge Semantic and Semantic Starter Template are peers. They do not reference each other; each references only Global Design System.

```text
Global Design System -> Edge Semantic -> Edge Product UI
Global Design System -> Semantic Starter Template copy -> New Product UI
```

## Operating principles

- Raw Value is owned only by Global Foundation.
- Product meaning, theme, and channel differences are translated in Product Semantic.
- Component Semantic exists only for independently evidenced policy or change contract.
- Before creating Component Semantic, check whether existing Product Semantic can be used directly.
- Alias by same role, not by equal final value.
- Names should let an AI infer role and use context without guessing hidden product intent.
- Do not increase Variable depth only for AI friendliness.
- Do not pre-create states that do not actually exist.
- Global Component must not directly own Product Semantic values such as `brand/default` or `surface/selected`.
- Do not chain Component Semantic to Component Semantic.
- Avoid Instance Detach and Raw Color/Raw Value overrides.
- Repeated values may remain separate tokens when roles or independent change contracts differ.
- If Figma implementation differs from this policy, record it as policy/implementation mismatch; do not promote the current Figma state to policy automatically.

## Semantic Variable structure

Product Semantic and Component Semantic live in the same Collection. Do not use separate `semantic` or `component` prefixes.

Product Semantic namespaces:

```text
brand
text
icon
surface
background
border
interaction
```

Component Semantic namespaces:

```text
button
tab
input
dropdown
checkbox
radiobutton
toggle
stepper
toast
tag
product-card
```

Rules:

- Do not use a `form` namespace.
- Do not group input components under one `form` namespace.
- Separate by real component unit.
- Textarea reuses Input Color Variables while its visual policy matches Input.
- Split Textarea only when it gains independent visual policy.
- Use `dropdown`, not `select`.

## Naming

- Use `/` for hierarchy.
- Use `-` inside one segment for compound words.
- Use lowercase kebab-case.
- Put one axis in one segment.
- Component, Variant, State, and Property must be distinguishable in the name.

Examples:

```text
button/solid/primary/bg
tab/selected/label
input/focus/border
checkbox/checked/bg
interaction/hover/on-light
blue-gray/100
```

State terms must match real component meaning and property:

- Input: `focus`
- Dropdown: `active` or `open`, according to the actual property
- Tab: `selected`
- Checkbox: `checked`, `unchecked`, `indeterminate`
- Radio Button: `selected`, `unselected`
- Toggle: `on`, `off`
- Disabled: availability
- Placeholder: temporary content shown when no value exists

Do not treat `selected`, `focus`, `active`, `checked`, and `on` as interchangeable.

## Alias

Preferred flow:

```text
Global Primitive
-> Product Semantic
-> optional Component Semantic
-> UI or Semantic Wrapper
```

Example:

```text
blue/500
-> brand/default
-> button/solid/primary/bg
-> Button Wrapper Fill
```

Rules:

- Avoid unnecessary intermediate aliases.
- Do not connect Component Semantic to Component Semantic.
- Apply Product Semantic directly to a component when Product Semantic is sufficient.
- Do not use excessive intermediate layers such as `surface/selected -> control/selected/bg -> toggle/on/bg`.

## Color roles

Do not reference another role's token only because the color is the same.

- Text -> `text`
- Icon -> `icon`
- Fill/surface -> `surface` or `background`
- Stroke/line -> `border`
- Interaction overlay -> `interaction`

Examples:

```text
Button Icon -> icon/inverse
Input Icon -> icon/primary
Input Border -> border/default
```

Button Icon must not reference `text/inverse` only because both are white.

## State policy

### Focus and selected

```text
border/focus -> brand/default
border/selected -> brand/strong
input/focus/border -> border/focus
```

Use `border/selected` for strong selection borders such as product-card selection. Do not merge Focus and Selected only because they currently share a final value.

### Surface selected

```text
surface/selected -> brand/default
checkbox/checked/bg -> surface/selected
```

`surface/selected` may be used as a common role for persistent selected fills.

Current candidates:

- Tab selected background
- Checkbox checked background
- Checkbox indeterminate background
- Radio selected indicator
- Toggle on background

Candidates are not mandatory creation/application requirements. Confirm actual policy and layer usage before applying.

### Interaction

Hover keeps two policies because real behavior differs by background lightness:

```text
interaction/hover/on-light
interaction/hover/on-dark
```

`on-light` and `on-dark` describe the brightness of the surface under the overlay, not the overlay color itself.

Pressed currently has one policy. Do not pre-expand Pressed to `on-light` and `on-dark`.

### Disabled

```text
text/disabled
icon/disabled
interaction/disabled
```

These roles are distinct and must not alias each other. Disabled Overlay may be layered over existing Fill or Stroke. Validate rendered contrast separately.

## Global components and Semantic Wrappers

Recommended structure:

1. Global provides structure, size, icon slot, label slot, and base interaction contract.
2. Product Semantic imports a Global Component Instance.
3. Product Semantic connects Product Semantic Variables and visual policy.
4. Product Semantic may expose a product Semantic Wrapper Component.
5. Product UI uses the Wrapper.

Global Component must not directly own product-specific meaning such as `brand/default` or `surface/selected`.

Consistency is managed through:

- Global Library connection
- Detach prohibition or minimization
- explicit wrapper editable areas
- Variable Scope and Description quality
- replaceable Slot vs fixed Contract separation
- documented change and validation criteria

## Tag

Tag is used for promotional badges such as product-card promotion labels. Because promotional meaning is not fixed, prefer palette combinations over fixed meanings such as `success` or `warning`.

```text
tag/palette-1/fg
tag/palette-1/bg
tag/palette-2/fg
tag/palette-2/bg
```

If actual policy allows free foreground/background combination, do not force `fg`/`bg` pairs. Review Palette Tokens and application rules separately.

## Figma investigation and change criteria

Agents and Skills that inspect or change Figma design systems must:

1. Read actual Variables, Aliases, Scope, Description, and Component structure in the specified file.
2. Check whether existing Product Semantic can solve the need.
3. Propose Component Semantic only with confirmed independent policy or change contract.
4. Inspect Raw Color, obsolete Variables, and detached Instances.
5. Verify newly changed Variables are attached to the intended layers.
6. Distinguish repeated values from unnecessary Alias Chains.
7. Check consistency between Variable names and Component Property names.
8. Avoid creating states or Variables without evidence.
9. Mark unconfirmed areas as `확인 불가`.
10. Compare maintain/change/exception options, tradeoffs, and impact.
11. Report target and impact before large changes.
12. Change only the user-approved scope.
13. Re-read actual results after change.

If the tool cannot expose a required fact, do not confirm the relationship from name or final value alone. Cross-file Variable Alias requires Remote Variable ID or explicit reference evidence returned by the tool.

## Inspection criteria

Use these as automatic or manual inspection criteria.

Automatic when tool evidence exists:

- Published Global Library reference
- broken Remote Alias
- detached Global Component Instance
- Raw Color or Raw Value
- missing Scope
- missing Description
- naming-rule violation
- unnecessary Alias Depth
- Component Semantic chain
- pre-created state without actual use
- changed/new Variable not attached to an intended layer

Requires context judgment:

- independent change contract for Component Semantic
- product meaning of Focus vs Selected
- whether a component belongs in Global
- whether Tag Palette meaning is fixed
- whether Global and Product Semantic ownership are mixed
- whether Wrapper editable areas are appropriate

Inspection reports must separate tool-detectable findings from human judgment items.
