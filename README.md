# Benidorm.Cool

Frontend-first prototype for a curated public directory covering Benidorm places, services, stays, guides, and community resources.

## Current Role

This repo is the lightweight React/Vite experimentation layer. It is mock-first and keeps public directory flows isolated behind a small API interface.

External runtime infrastructure lives outside this repo at:

`F:\Codex Playground\Benidorm Cool\docker`

That external stack is intentionally limited to WordPress and PostgreSQL and is not managed from this frontend repo.

## Scripts

```bash
npm run dev
npm run check
npm run lint
npm run build
```

## Architecture

- React 18 + TypeScript + Vite
- React Router route tree
- Tailwind CSS styling
- Typed entity model in `src/entities`
- Mock data in `src/entities/mock`
- API interface in `src/services/api`

## Scope Boundaries

The V1 frontend does not include auth, payments, reviews, social feeds, forums, submissions, admin dashboards, backend expansion, deployment redesign, or container orchestration.
