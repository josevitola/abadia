use super::super::languages::{Language, LanguageDB};
use crate::gql::context::AppContext;
use crate::gql::models::books::{Edition, EditionContent};
use crate::gql::models::humans::Human;
use async_graphql::{ComplexObject, Context, SimpleObject};
use chrono::{DateTime, Utc};
use sqlx::{postgres::PgRow, Row};
use uuid::Uuid;

#[derive(sqlx::FromRow, Hash, Clone, SimpleObject)]
#[graphql(complex)]
pub struct Text {
    pub id: String,
    pub title: String,
    pub orig_language_id: String,
    pub dcr: DateTime<Utc>,
}

struct UuidBridge {
    bridge: Uuid,
}

#[ComplexObject]
impl Text {
    async fn authors(&self, ctx: &Context<'_>) -> Result<Vec<Human>, async_graphql::Error> {
        let context = ctx.data::<AppContext>()?;
        let pool = &context.pool;

        struct AuthorId {
            author_id: String,
        }

        let text_authors: Vec<AuthorId> =
            sqlx::query("SELECT author_id FROM work_authors WHERE work_id = $1")
                .bind(&self.id)
                .map(|row: PgRow| AuthorId {
                    author_id: row.get("author_id"),
                })
                .fetch_all(pool)
                .await?;

        if text_authors.is_empty() {
            ()
        }

        let author_loader = &context.loaders.humans;
        let author_ids: Vec<String> = text_authors
            .into_iter()
            .map(|text_author| text_author.author_id)
            .collect();

        let res = author_loader
            .load_many(author_ids)
            .await?
            .values()
            .cloned()
            .collect();

        Ok(res)
    }

    async fn editions(&self, ctx: &Context<'_>) -> Result<Vec<Edition>, async_graphql::Error> {
        let context = ctx.data::<AppContext>()?;
        let pool = &context.pool;

        let query =
            sqlx::query("SELECT edition_id AS bridge FROM edition_contents WHERE work_id = $1")
                .bind(&self.id);

        let edition_ids: Vec<Uuid> = query
            .map(|row: PgRow| UuidBridge {
                bridge: row.get("bridge"),
            })
            .fetch_all(pool)
            .await?
            .iter()
            .map(|row| row.bridge)
            .collect();

        if edition_ids.is_empty() {
            ()
        }

        let edition_loader = &context.loaders.editions;

        Ok(edition_loader
            .load_many(edition_ids)
            .await?
            .values()
            .cloned()
            .collect())
    }

    async fn edition_contents(
        &self,
        ctx: &Context<'_>,
    ) -> Result<Vec<EditionContent>, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;

        Ok(sqlx::query_as(
            "SELECT * FROM edition_contents WHERE work_id = $1 ORDER BY edition_id, orderidx",
        )
        .bind(&self.id)
        .fetch_all(pool)
        .await?)
    }

    async fn original_language(&self, ctx: &Context<'_>) -> Result<Language, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        let query =
            sqlx::query("SELECT * FROM languages WHERE iso693 = $1").bind(&self.orig_language_id);

        Ok(LanguageDB::fetch_one(&pool, query).await?)
    }
}
