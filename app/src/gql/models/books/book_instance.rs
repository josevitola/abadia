use async_graphql::{ComplexObject, Context, SimpleObject};
use chrono::{DateTime, Utc};
use uuid::Uuid;

use crate::gql::AppContext;

use super::Edition;

#[derive(sqlx::FromRow, Clone, SimpleObject)]
#[graphql(complex)]
pub struct Book {
    pub id: Uuid,
    pub edition_id: Uuid,
    pub owner: String,
    pub current_location: String,
    pub dcr: DateTime<Utc>,
}

#[ComplexObject]
impl Book {
    async fn edition(&self, ctx: &Context<'_>) -> Result<Edition, async_graphql::Error> {
        let loader = &ctx.data::<AppContext>()?.loaders.editions;
        loader
            .load_one(self.edition_id)
            .await?
            .ok_or_else(|| async_graphql::Error::new("Edition referenced by book was not found"))
    }
}
