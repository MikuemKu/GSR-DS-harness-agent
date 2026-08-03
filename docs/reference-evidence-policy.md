# Reference evidence policy

Status: approved evaluation input.

Reference evidence may inform policy review, but it does not override approved principles, Decision Log entries, Exception Log entries, or user approval. Use it to test whether a new or questioned policy is defensible, current, interoperable, accessible, and operationally feasible.

## Evidence classes

1. Normative standards and laws
   - Examples: WCAG, WAI-ARIA, platform accessibility requirements, applicable local law.
   - Weight: strongest external evidence for accessibility, usability risk, and compliance-sensitive decisions.
   - Use: policy must either align, document a scoped exception, or record why the standard does not apply.

2. Official tool and platform documentation
   - Examples: Figma Help, Figma developer documentation, platform design and developer documentation.
   - Weight: strongest evidence for tool capability, feature constraints, naming/API behavior, publishing behavior, and implementation limits.
   - Use: policy must not depend on behavior that official documentation or verified capability checks do not support.

3. Interoperability specifications
   - Examples: Design Tokens Community Group reports, token exchange formats, platform token mapping references.
   - Weight: strong evidence for portability, naming, typing, aliasing, and automation compatibility.
   - Use: policy should prefer structures that preserve type clarity, semantic meaning, and cross-tool mapping unless product context justifies divergence.

4. Established design-system references
   - Examples: public design systems from mature product organizations, documented component/token models, published governance practices.
   - Weight: comparative evidence, not binding policy.
   - Use: policy may borrow patterns only when the local product context, Figma facts, and operating model support them.

5. Industry trend and expert commentary
   - Examples: conference talks, articles, vendor blogs, community discussions.
   - Weight: weak-to-moderate evidence.
   - Use: may raise a policy question or option, but cannot justify a policy change without stronger evidence or local validation.

6. Local product and operational evidence
   - Examples: user needs, implementation constraints, recurring exceptions, adoption failures, support cost, code integration evidence.
   - Weight: strong local evidence when directly tied to the product and Release scope.
   - Use: may outweigh generic external practice when the tradeoff is explicit and recorded.

## Required review method

For every new policy or policy-change question, Policy Reviewer must:

- state which evidence classes were used and which were unavailable;
- separate confirmed source facts from interpretation;
- prefer current official or normative sources when external evidence is time-sensitive;
- include at least one maintain option;
- compare alternatives against accessibility, interoperability, semantic clarity, implementation feasibility, governance cost, migration risk, and product fit;
- identify contradictions between external references and local approved policy;
- record missing references or outdated references as unverified information;
- produce a Decision Log candidate, not a final decision.

## Freshness

Use the latest stable published version of standards and official documentation when the question depends on current behavior. If the latest version cannot be verified, mark the reference as unverified and do not treat it as decisive.

## Baseline reference set

Use these as starting points, then verify current versions when the decision depends on them:

- W3C WCAG overview and WCAG 2.2 Recommendation: `https://www.w3.org/WAI/standards-guidelines/wcag/`, `https://www.w3.org/TR/WCAG22/`
- Figma variables, collections, modes, and aliasing: `https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes`
- Figma variables guide: `https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma`
- Design Tokens Community Group and reports: `https://www.w3.org/community/design-tokens/`, `https://www.designtokens.org/`

