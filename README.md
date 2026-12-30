# Abadía

Abadía is maintained as a monorepo:

- `fe/` contains the Next.js frontend.
- `be/app/` contains the Rust GraphQL backend.
- `be/db/` contains the database initialization data and migrations.
- `be/storage/` contains local object-storage configuration.

## Local development

Run the frontend independently from `fe/`:

```sh
pnpm install
pnpm run dev
```

To run the full local stack from the repository root, configure
`be/db/.env` with `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB`,
then run:

```sh
docker compose up --build
```

For local object storage, follow the setup instructions in [be/README.md](be/README.md).
Keep local environment files and storage credentials out of Git.
