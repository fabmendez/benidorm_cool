# Sprint 003 Requirements

## Objective

Stabilize the Benidorm.Cool frontend prototype without changing architecture or infrastructure.

## In Scope

- Align planning and docs with the current Benidorm.Cool product direction.
- Document that Docker is external runtime infrastructure.
- Clean visible text encoding issues.
- Add useful empty states for directory indexes.
- Add useful missing-entry states for detail routes.
- Tighten the mock-first API abstraction.
- Make small mobile UX refinements.
- Keep reusable component cleanup minimal and practical.

## Out of Scope

- Docker changes.
- WordPress or PostgreSQL changes.
- Backend expansion.
- Deployment redesign.
- Container or orchestration changes.
- Auth, payments, booking, reviews, forums, social feeds, submissions, admin dashboards, AI systems, or SaaS abstractions.

## Acceptance Criteria

- Work stays inside `benidorm_cool`.
- Existing route structure is preserved.
- Mock-first architecture is preserved.
- `npm.cmd run check` passes.
- `npm.cmd run lint` passes.
- Remaining risks are documented.
