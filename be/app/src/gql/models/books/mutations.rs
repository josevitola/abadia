use async_graphql::{Context, InputObject, Object};
use uuid::Uuid;

use super::db::{CreateEditionPayload, EditionDB};
use crate::gql::AppContext;
use crate::utils::db::DBManager;

#[derive(InputObject)]
pub struct CreateEditionInput {
    title: String,
    publisher_id: String,
    npages: i16,
    printed_in: String,
    isbn10: Option<i64>,
    isbn13: Option<i64>,
    year: Option<i16>,
    work_ids: Vec<String>,
}

#[derive(Default)]
pub struct BookMutation;

#[Object]
impl BookMutation {
    async fn add_texts_to_edition(
        &self,
        ctx: &Context<'_>,
        edition_id: String,
        text_ids: Vec<String>,
    ) -> Result<u64, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;

        let mut tx = pool.begin().await?;
        let conn = &mut *tx;

        let edition_id_col: Vec<String> = vec![edition_id; text_ids.len()];

        let edition_contents_insert_res =
            sqlx::query("INSERT INTO edition_contents (edition_id, work_id) SELECT * FROM UNNEST($1::uuid[], $2::text[])")
                .bind(edition_id_col)
                .bind(&text_ids)
                .execute(conn)
                .await?;

        tx.commit().await?;

        Ok(edition_contents_insert_res.rows_affected())
    }

    async fn create_edition(
        &self,
        ctx: &Context<'_>,
        input: CreateEditionInput,
    ) -> Result<String, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        let mut tx = pool.begin().await?;
        let edition_id = EditionDB::insert_one(
            &mut *tx,
            CreateEditionPayload {
                title: input.title,
                publisher_id: input.publisher_id,
                npages: input.npages,
                printed_in: input.printed_in,
                isbn10: input.isbn10,
                isbn13: input.isbn13,
                year: input.year,
            },
        )
        .await?;

        if !input.work_ids.is_empty() {
            let edition_uuid = Uuid::parse_str(&edition_id)?;
            let edition_ids = vec![edition_uuid; input.work_ids.len()];
            sqlx::query(
                "INSERT INTO edition_contents (edition_id, work_id, orderidx) \
                 SELECT edition_id, work_id, ordinality::smallint \
                 FROM UNNEST($1::uuid[], $2::text[]) WITH ORDINALITY AS contents(edition_id, work_id, ordinality)",
            )
            .bind(edition_ids)
            .bind(input.work_ids)
            .execute(&mut *tx)
            .await?;
        }

        tx.commit().await?;
        Ok(edition_id)
    }

    async fn create_book(
        &self,
        ctx: &Context<'_>,
        edition_id: Uuid,
        owner: String,
        current_location: String,
    ) -> Result<String, async_graphql::Error> {
        let pool = &ctx.data::<AppContext>()?.pool;
        let id: Uuid = sqlx::query_scalar(
            "INSERT INTO books (edition_id, owner, current_location) \
             VALUES ($1, $2, $3) RETURNING id",
        )
        .bind(edition_id)
        .bind(owner)
        .bind(current_location)
        .fetch_one(pool)
        .await?;
        Ok(id.to_string())
    }
}
