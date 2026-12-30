use super::book::Edition;
use crate::utils::db::*;
use sqlx::{
    postgres::{PgArguments, PgRow},
    query::Query,
    PgConnection, PgPool, Postgres, Row,
};

pub struct CreateEditionPayload {
    pub title: String,
    pub publisher_id: String,
    pub npages: i16,
    pub printed_in: String,
    pub isbn10: Option<i64>,
    pub isbn13: Option<i64>,
    pub year: Option<i16>,
}

pub struct EditionDB;

impl DBManager<Edition, CreateEditionPayload> for EditionDB {
    async fn insert_one(
        tx: &mut PgConnection,
        input: CreateEditionPayload,
    ) -> Result<String, DBError> {
        let CreateEditionPayload {
            title,
            publisher_id,
            npages,
            printed_in,
            isbn10,
            isbn13,
            year,
        } = input;

        let res: Result<String, sqlx::Error> = sqlx::query_scalar(
            "INSERT INTO editions (title, publisher_id, npages, printed_in, isbn10, isbn13, year) \
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id::text",
        )
        .bind(title)
        .bind(publisher_id)
        .bind(npages)
        .bind(printed_in)
        .bind(isbn10)
        .bind(isbn13)
        .bind(year)
        .fetch_one(tx)
        .await;

        match res {
            Ok(id) => Ok(id.to_string()),
            Err(err) => {
                println!("{:?}", err);
                Err(DBError::Insert(err.to_string()))
            }
        }
    }

    async fn fetch_many(
        pool: &PgPool,
        query: Query<'_, Postgres, PgArguments>,
    ) -> Result<Vec<Edition>, sqlx::Error> {
        Ok(query.map(EditionDB::to_struct).fetch_all(pool).await?)
    }

    async fn fetch_one(
        pool: &PgPool,
        query: Query<'_, Postgres, PgArguments>,
    ) -> Result<Edition, sqlx::Error> {
        Ok(query.map(EditionDB::to_struct).fetch_one(pool).await?)
    }

    fn to_struct(row: PgRow) -> Edition {
        Edition {
            id: row.get("id"),
            dcr: row.get("dcr"),
            title: row.get("title"),
            publisher_id: row.get("publisher_id"),
            isbn10: row.get("isbn10"),
            isbn13: row.get("isbn13"),
            npages: row.get("npages"),
            year: row.get("year"),
            printed_in: row.get("printed_in"),
        }
    }
}
