import { getClient } from "@/lib/apollo/client";
import { Edition, EditionContentRole, Human, Work } from "@/types/models";
import { editionContentRoleLabels } from "@/lib/editionContent";
import { gql } from "@apollo/client";
import Link from "next/link";

const GET_WORK_DETAIL = gql`
    query Work($id: String!) {
        work: text(id: $id) {
            id
            title
            authors {
                id
                name
                texts {
                    id
                    title
                }
            }
            editionContents {
                workId
                orderidx
                contentRole
                relatedWork {
                    id
                    title
                }
                edition {
                    id
                    title
                    year
                    publisher {
                        name
                    }
                }
            }
        }
    }
`;

type GetWorkDetailResponse = {
    work: Pick<Work, "id" | "title"> & {
        authors: (Pick<Human, "id" | "name"> & {
            texts: Pick<Work, "id" | "title">[];
        })[];
        editionContents: {
            workId: string;
            orderidx: number;
            contentRole: EditionContentRole;
            relatedWork: Pick<Work, "id" | "title"> | null;
            edition: Pick<Edition, "id" | "title" | "year"> & {
                publisher: { name: string };
            };
        }[];
    };
};

type ServerWorkProps = {
    workId: string;
};

export const ServerWork = async ({ workId }: ServerWorkProps) => {
    const client = getClient();
    const { data } = await client.query<GetWorkDetailResponse>({
        query: GET_WORK_DETAIL,
        variables: { id: workId }
    });

    const { work } = data;
    const otherWorks = new Map<string, { title: string; authors: Set<string> }>();
    work.authors.forEach((author) => {
        author.texts.forEach((otherWork) => {
            if (otherWork.id === work.id) return;
            const existing = otherWorks.get(otherWork.id);
            if (existing) {
                existing.authors.add(author.name);
            } else {
                otherWorks.set(otherWork.id, {
                    title: otherWork.title,
                    authors: new Set([author.name]),
                });
            }
        });
    });

    return (
        <article>
            <p><Link href="/works">Obras</Link></p>
            <h1>{work.title}</h1>
            <p>
                Autoría:{" "}
                {work.authors.length > 0
                    ? work.authors.map((author, index) => (
                        <span key={author.id}>
                            {index > 0 ? ", " : ""}
                            <Link href={`/humans/${author.id}`}>{author.name}</Link>
                        </span>
                    ))
                    : "Sin autores registrados."
                }
            </p>

            {otherWorks.size > 0 && (
                <section>
                    <h2>Otras obras de estas personas</h2>
                    <ul>
                        {[...otherWorks.entries()].map(([id, relatedWork]) => (
                            <li key={id}>
                                <Link href={`/works/${id}`}>{relatedWork.title}</Link>
                                {" — "}
                                {Array.from(relatedWork.authors).join(", ")}
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <section>
                <h2>Ediciones donde aparece esta obra</h2>
                {work.editionContents.length > 0
                    ? <ul>
                        {work.editionContents.map((content) => (
                            <li key={`${content.edition.id}-${content.workId}`}>
                                <Link href={`/editions/${content.edition.id}`}>{content.edition.title}</Link>
                                {" — "}{content.edition.publisher.name}
                                {" — "}{content.edition.year ?? "Año sin registrar"}
                                {" — "}{editionContentRoleLabels[content.contentRole]}
                                {content.relatedWork && (
                                    <> de <Link href={`/works/${content.relatedWork.id}`}>{content.relatedWork.title}</Link></>
                                )}
                            </li>
                        ))}
                    </ul>
                    : <p>Aún no hay ediciones registradas para esta obra.</p>
                }
            </section>
        </article>
    );
};
