# Risks

## Planning Drift

Risk: older planning files may describe the previous Architect-Builder sandbox instead of Benidorm.Cool.

Impact: builders could optimize for the wrong product.

Mitigation: keep planning and docs aligned with the current directory prototype and infrastructure boundaries.

## Mock Data Can Hide Production Needs

Risk: mock-first data may not expose pagination, image durability, CMS shape, or missing-content edge cases.

Impact: future integration work may require adapters or content model cleanup.

Mitigation: keep the API interface explicit and avoid wiring pages directly to mock arrays.

## External Generated Images Are Fragile

Risk: current mock image URLs depend on an external generation endpoint.

Impact: cards may render slowly or fail outside the original tooling context.

Mitigation: treat generated URLs as prototype assets only; future production work should define durable media handling.

## Visual Encoding Issues

Risk: imported scaffold content may contain mojibake characters.

Impact: public copy looks unpolished and can reduce trust.

Mitigation: clean visible strings during stabilization and prefer ASCII punctuation unless real localized text is required.

## Scope Creep

Risk: the directory could drift into auth, payments, reviews, forums, or SaaS workflows.

Impact: the app becomes heavier than the intended public curated layer.

Mitigation: keep sprint scopes bounded and record explicit non-goals.
