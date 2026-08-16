# Project State

Current project: Benidorm.Cool.

Goal: maintain a curated, lightweight, public directory prototype for Benidorm covering places, services, stays, guides, and community resources.

Repository role: frontend-first experimentation and prototyping layer.

External runtime context:

- Docker infrastructure lives outside this repo at `F:\Codex Playground\Benidorm Cool\docker`.
- The external Docker stack is intentionally limited to WordPress and PostgreSQL.
- WordPress is the intended public directory/CMS layer.
- PostgreSQL is reserved for future structured data if needed.

Active sprint: Sprint 003.

Current status: Sprint 003 complete.

Sprint 003 scope:

- Align planning and docs with Benidorm.Cool.
- Clean up visible text encoding issues.
- Improve empty and not-found states.
- Tighten the mock-first API abstraction to match the current frontend architecture.
- Refine mobile UX within the existing visual direction.
- Keep reusable component cleanup small and practical.

Locked constraints:

- Work only inside the `benidorm_cool` frontend repo.
- Keep the app frontend-first, mock-first, lightweight, and calm.
- Preserve the current route structure.
- Do not change Docker, WordPress, PostgreSQL, containers, orchestration, deployment, or backend architecture.
- Do not introduce auth, payments, reviews, forums, social feeds, submissions, SaaS abstractions, or speculative infrastructure.

Validation target:

- TypeScript check passes.
- ESLint passes.
- Core directory flows remain available from the existing routes.

Next recommended sprint: Sprint 004 - content readiness and CMS mapping design.
