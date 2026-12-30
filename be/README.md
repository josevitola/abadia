# Abadía - Book trade app

## Database schema

`db/dataset/init.sql` initializes a fresh database. Apply pending scripts in
`db/migrations/` to existing databases in order. From the repository root:

```sh
docker compose exec -T db sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' \
  < be/db/migrations/004_add_book_instances.sql
```

## Local object storage

The root Compose file includes SeaweedFS with its S3 gateway for local object
storage. Before starting it for the first time, copy
`be/storage/s3.json.sample` to `be/storage/s3.json` and replace every sample
key with a unique random value. The local `s3.json` is ignored by Git.

Start SeaweedFS and create the `abadia-images` bucket from the repository root:

```sh
docker compose up -d seaweedfs storage-init
```

The S3 API is available to containers at `http://seaweedfs:8333` and locally
at `http://localhost:8333`. The service binds to the local machine only.
Data is persisted in the `seaweedfs_data` Docker volume.

The configuration defines a local administrator key and a separate
application key limited to reading and writing objects in `abadia-images`.
Keep both keys server-side; never expose them to the frontend. This
single-container setup is for local development, not a highly available
deployment.