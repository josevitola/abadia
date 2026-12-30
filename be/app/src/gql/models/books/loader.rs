use std::collections::HashMap;

use async_graphql::dataloader::*;
use async_graphql::futures_util::TryStreamExt;
use async_graphql::*;
use axum::async_trait;
use sqlx::PgPool;
use uuid::Uuid;

use super::Edition;

pub struct EditionLoader(PgPool);

impl EditionLoader {
    pub fn new(postgres_pool: PgPool) -> Self {
        Self(postgres_pool)
    }
}

#[async_trait]
impl Loader<Uuid> for EditionLoader {
    type Value = Edition;
    type Error = FieldError;

    async fn load(&self, keys: &[Uuid]) -> Result<HashMap<Uuid, Self::Value>, Self::Error> {
        println!("load editions by batch {:?}", keys);

        let book_hash_map = sqlx::query_as("SELECT * FROM editions WHERE id = ANY($1)")
            .bind(keys)
            .fetch(&self.0)
            .map_ok(|edition: Edition| (edition.id, edition))
            .try_collect()
            .await?;

        Ok(book_hash_map)
    }
}
