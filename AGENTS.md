# Project instructions

## Frontend development

- For frontend changes, work from `fe/` and use the local pnpm scripts rather than building or running the frontend in Docker.
- Start the development server with `pnpm run dev` to inspect frontend changes at `http://localhost:3000`.
- Use `pnpm run build` when a production build check is needed.
- Start Docker services only when the change or local run actually depends on a backend, database, or other containerized service.

## Project plans

- Save project plans and their supporting project notes under `.ai/projects/<project-name>/`.
- Use a concise, descriptive `kebab-case` project name based on the domain or intended outcome; do not include dates in the folder name.
- Keep the canonical plan at `.ai/projects/<project-name>/plan.md`. Put related project-specific notes or references in the same folder when needed.
- Give the plan a human-readable title and track status, phases, and acceptance criteria inside it.
- Do not create a top-level `.ai/plan.md`; move an existing plan into its appropriately named project folder when adopting this convention.
