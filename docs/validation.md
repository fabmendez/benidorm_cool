# Validation

Sprint 003 validation should confirm:

- `npm.cmd run check` passes.
- `npm.cmd run lint` passes.
- Existing routes remain wired.
- Empty index states and missing detail slugs produce useful UI.
- Visible mojibake is removed from frontend copy and mock content.
- Docker, WordPress, PostgreSQL, deployment, and backend infrastructure are untouched.

Manual browser validation is useful for:

- Home page first render.
- Mobile navigation open/close.
- Search producing results.
- Search producing an empty state.
- Unknown detail slug showing a not-found state.
