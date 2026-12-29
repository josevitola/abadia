# Abadía - Book trade app

## Database schema

`db/dataset/init.sql` initializes a fresh database. Apply scripts in `db/migrations/`
to existing databases; from the repository root, for example:

```sh
docker compose exec -T db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' \
  < be/db/migrations/001_rename_catalog_tables.sql
```