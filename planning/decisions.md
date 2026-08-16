# Decisions

## Keep Benidorm.Cool Frontend-First

Decision: the `benidorm_cool` repo remains a React/Vite frontend prototype.

Reason: the current sprint is about stabilizing the public directory experience, not expanding backend or deployment architecture.

## Keep Data Mock-First

Decision: V1 frontend work uses typed local mock data behind a small API interface.

Reason: this keeps product iteration fast while preserving a future integration boundary.

## Treat Docker as External Infrastructure

Decision: Docker infrastructure lives outside this repo at `F:\Codex Playground\Benidorm Cool\docker` and is not changed by frontend sprints.

Reason: WordPress and PostgreSQL runtime concerns are intentionally separated from frontend experimentation.

## Preserve Route Structure

Decision: Sprint 003 preserves the current routes for Home, Places, Services, Stay, Guides, Community, detail pages, and not found.

Reason: the route model already matches the V1 product scope.

## Avoid Scope Expansion

Decision: Sprint 003 excludes auth, payments, booking systems, reviews, forums, social feeds, submissions, admin dashboards, SaaS abstractions, and backend expansion.

Reason: these features are outside the curated lightweight public directory foundation.
