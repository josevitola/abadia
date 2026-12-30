import { getClient } from "@/lib/apollo/client";
import { EditionPreview } from "@/types/models";
import { gql } from "@apollo/client";
import { EditionCard } from "../EditionCard/EditionCard";

const GET_EDITION_INFO = gql`
    query Editions {
        editions {
            id
            title
            year
            publisher {
                name
            }
            contents {
                editionId
                workId
                orderidx
                contentRole
                relatedWork {
                    id
                    title
                }
                work {
                id
                title
                authors {
                    id
                    name
                }
                }
            }
        }
    }
`;

type GetEditionInfoResponse = {
    editions: EditionPreview[];
};

type ServerEditionListProps = {
    query?: string;
};

const normalizeSearchText = (value: string) =>
    value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();

export const ServerEditionList = async ({ query = "" }: ServerEditionListProps) => {
    const client = getClient();
    const { data } = await client.query<GetEditionInfoResponse>({
        query: GET_EDITION_INFO
    });
    const normalizedQuery = normalizeSearchText(query.trim());
    const editions = normalizedQuery
        ? data.editions.filter((edition) => {
            const searchableValues = [
                edition.title,
                edition.publisher.name,
                ...edition.contents.flatMap(({ work, relatedWork }) => [
                    work.title,
                    relatedWork?.title ?? "",
                    ...work.authors.map(({ name }) => name)
                ])
            ];

            return searchableValues.some((value) =>
                normalizeSearchText(value).includes(normalizedQuery)
            );
        })
        : data.editions;

    return (
        editions.length > 0
            ? <div>
                {editions.map((edition) => (
                    <EditionCard key={edition.id} edition={edition} />
                ))}
            </div>
            : <p>{normalizedQuery ? "No encontramos ediciones que coincidan con tu búsqueda." : "No hay ediciones registradas."}</p>
    );
};
