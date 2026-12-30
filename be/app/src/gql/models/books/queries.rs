use super::{book::Edition, book_instance::Book, db::EditionDB};
use crate::gql::AppContext;
use crate::utils::db::DBManager;
use async_graphql::{Context, Object};
use uuid::Uuid;

#[derive(Default)]
pub struct BookQuery;

#[Object]
impl BookQuery {
    async fn editions(&self, ctx: &Context<'_>) -> Result<Vec<Edition>, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        let query = sqlx::query("SELECT * FROM editions ORDER BY title");

        Ok(EditionDB::fetch_many(pool, query).await?)
    }

    async fn edition(&self, ctx: &Context<'_>, id: Uuid) -> Result<Edition, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        let query = sqlx::query("SELECT * FROM editions WHERE id = $1").bind(id);

        Ok(EditionDB::fetch_one(pool, query).await?)
    }

    async fn books(&self, ctx: &Context<'_>) -> Result<Vec<Book>, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        Ok(
            sqlx::query_as("SELECT * FROM books ORDER BY current_location, owner")
                .fetch_all(pool)
                .await?,
        )
    }

    async fn book(&self, ctx: &Context<'_>, id: Uuid) -> Result<Book, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        Ok(sqlx::query_as("SELECT * FROM books WHERE id = $1")
            .bind(id)
            .fetch_one(pool)
            .await?)
    }
}
