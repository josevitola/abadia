use super::{db::TextDB, Text};
use crate::{gql::AppContext, utils::db::*};
use async_graphql::{Context, Object};
use uuid::Uuid;

#[derive(Default)]
pub struct TextQuery;

#[Object]
impl TextQuery {
    async fn texts(&self, ctx: &Context<'_>) -> Result<Vec<Text>, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        let query = sqlx::query("SELECT * FROM works ORDER BY id");

        Ok(TextDB::fetch_many(pool, query).await?)
    }

    async fn text(&self, ctx: &Context<'_>, id: String) -> Result<Text, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        let query = sqlx::query("SELECT * FROM works WHERE id = $1").bind(id);

        Ok(TextDB::fetch_one(pool, query).await?)
    }

    async fn texts_by_author(
        &self,
        ctx: &Context<'_>,
        author_id: String,
    ) -> Result<Vec<Text>, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        let query =
            sqlx::query("SELECT w.* FROM work_authors wa JOIN works w ON (wa.work_id = w.id) WHERE wa.author_id = $1")
            .bind(author_id);

        Ok(TextDB::fetch_many(pool, query).await?)
    }

    async fn texts_by_book(
        &self,
        ctx: &Context<'_>,
        book_id: Uuid,
    ) -> Result<Vec<Text>, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        let query =
            sqlx::query("SELECT w.* FROM edition_contents ec JOIN works w ON (ec.work_id = w.id) WHERE ec.edition_id = $1")
            .bind(book_id);

        Ok(TextDB::fetch_many(pool, query).await?)
    }

    async fn texts_by_title(
        &self,
        ctx: &Context<'_>,
        keyword: String,
    ) -> Result<Vec<Text>, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        let keyword = format!("%{keyword}%");
        let query = sqlx::query("SELECT * FROM works WHERE title ILIKE $1").bind(keyword);

        Ok(TextDB::fetch_many(pool, query).await?)
    }
}
