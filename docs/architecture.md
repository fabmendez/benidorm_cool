# Architecture

Benidorm.Cool V1 is a frontend-first curated directory prototype.

## Runtime Role

This repo owns the React/Vite frontend experience only. Docker runtime infrastructure is external at `F:\Codex Playground\Benidorm Cool\docker` and currently contains WordPress and PostgreSQL. Frontend sprints must not restructure or merge that infrastructure.

## Stack

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Typed mock data
- Thin API interface

## Route Model

- `/` - home discovery
- `/places` and `/places/:slug`
- `/services` and `/services/:slug`
- `/stay` and `/stay/:slug`
- `/guides` and `/guides/:slug`
- `/community`
- `*` - not found

## Source Organization

- `src/components` - reusable UI primitives and layout components
- `src/pages` - route-level pages and shared index/detail page shells
- `src/entities` - entity types, route helpers, and mock data
- `src/services/api` - API interface and mock client
- `src/hooks` - local UI hooks
- `src/lib` - small utilities

## Data Flow

Pages call the exported `api` client. The current implementation uses `createMockApi()` and typed local mock data. The UI should continue to depend on the API interface instead of importing mock arrays directly.

## Explicit Non-Goals

No backend expansion, auth, payments, reviews, forums, social feeds, submissions, admin dashboard, deployment redesign, or container/orchestration changes are part of the V1 frontend stabilization scope.
