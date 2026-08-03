# Policy review criteria

Status: approved evaluation criteria.

Use these criteria to evaluate new policy questions, proposed exceptions, and changes to approved design-system principles. A policy is not accepted because it matches a trend; it is accepted only when the evidence, tradeoffs, and user decision are recorded.

## Criteria

1. Accessibility
   - Does the policy preserve or improve conformance with applicable accessibility standards?
   - Are contrast, focus, target size, motion, semantics, state visibility, and assistive-technology expectations protected where relevant?

2. Semantic clarity
   - Does the policy encode role and intent rather than only equal resolved values?
   - Are state names, component names, and interaction roles distinct enough to prevent false equivalence?

3. Interoperability
   - Does the policy preserve clear token types, alias relationships, exportability, and code mapping?
   - Does it avoid structures that require undocumented tool behavior?

4. Product fit
   - Does the policy solve a real product need in the current scope?
   - Does it avoid importing a generic industry pattern that the product does not need?

5. System coherence
   - Does the policy fit the approved Global Primitive, Product Semantic, and optional Component Semantic ownership model?
   - Does it avoid needless alias layers, duplicate roles, and inconsistent naming?

6. Implementation feasibility
   - Can the policy be represented in current Figma capabilities and downstream code without manual-only hidden behavior?
   - Are required APIs, permissions, publish behavior, and update flows verified?

7. Governance cost
   - Is the policy understandable, reviewable, and maintainable by future contributors?
   - Does it reduce ambiguity more than it increases process burden?

8. Migration and rollout risk
   - What files, variables, components, aliases, subscribers, and product surfaces may be affected?
   - Can protected areas, validation checks, and recovery methods be identified before mutation?

9. Evidence quality
   - Are source facts current, official where possible, and directly relevant?
   - Are weak references, assumptions, and unknowns marked as unverified?

10. Decision traceability
   - Can the final user decision be recorded with facts, options, rationale, exceptions, approval timestamp, and Release ID?

## Decision threshold

Recommend maintain when evidence is weak, product need is unclear, tool capability is unverified, or migration risk exceeds benefit.

Recommend change only when the proposal has independently evidenced need, fits the local ownership model, has stronger benefits than the maintain option, and can be validated before rollout.

Recommend exception when the policy should remain intact but a bounded product or technical condition justifies a documented deviation.

