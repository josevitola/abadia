import styles from "@/app/page.module.css";
import { serif500, serif700 } from "@/fonts";
import { getClient } from "@/lib/apollo/client";
import { PageProps } from "@/types/ui";
import { GET_EDITION_DETAIL, GetEditionDetailResponse } from "./constants";
import { Button } from "@/components/Button";
import { editionContentRoleLabels } from "@/lib/editionContent";
import Link from "next/link";

export default async function EditionIdPage({ params }: PageProps) {
    const { id } = await params;
    const client = getClient();
    const { data } = await client.query<GetEditionDetailResponse>({
        query: GET_EDITION_DETAIL,
        variables: { id }
    });

    const { edition } = data;
    const primaryContents = edition.contents.filter(({ contentRole }) => contentRole === "primary");
    const supplementaryContents = edition.contents.filter(({ contentRole }) => contentRole !== "primary");
    const otherEditions = new Map<
        string,
        { title: string; year: number | null; publisher: string }
    >();
    primaryContents.forEach(({ work }) => {
        work.editions.forEach((otherEdition) => {
            if (otherEdition.id !== edition.id && !otherEditions.has(otherEdition.id)) {
                otherEditions.set(otherEdition.id, {
                    title: otherEdition.title,
                    year: otherEdition.year,
                    publisher: otherEdition.publisher.name,
                });
            }
        });
    });

    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <p><Link href="/editions">Ediciones</Link></p>
                <h1 style={serif500.style}>{edition.title}</h1>
                <p>
                    {primaryContents.length > 1
                        ? `Compilación · ${primaryContents.length} obras`
                        : primaryContents.length === 1
                            ? <>Edición de <Link href={`/works/${primaryContents[0].work.id}`}>{primaryContents[0].work.title}</Link></>
                            : "Sin obra principal registrada"}
                </p>
                <div>
                    <Button variant="secondary">Agregar obra</Button>
                </div>

                <section>
                    <h2 style={serif700.style}>Datos de la edición</h2>
                    <dl style={{
                        display: "grid",
                        gridTemplateColumns: "max-content 1fr",
                        columnGap: "1rem",
                        rowGap: "0.5rem"
                    }}>
                        <dt>Editorial</dt>
                        <dd>{edition.publisher.name}</dd>
                        <dt>Año</dt>
                        <dd>{edition.year ?? "Sin registrar"}</dd>
                        <dt>Páginas</dt>
                        <dd>{edition.npages}</dd>
                        <dt>ISBN-10</dt>
                        <dd>{edition.isbn10 ?? "Sin registrar"}</dd>
                        <dt>ISBN-13</dt>
                        <dd>{edition.isbn13 ?? "Sin registrar"}</dd>
                        <dt>Impreso en</dt>
                        <dd>{edition.printedInCountry?.name ?? edition.printedIn}</dd>
                        <dt>Registro creado</dt>
                        <dd>{new Date(edition.dcr).toLocaleDateString("es-CO")}</dd>
                    </dl>
                </section>

                {primaryContents.length > 1 && (
                    <section>
                        <h2 style={serif700.style}>Obras incluidas</h2>
                        <ol>
                            {primaryContents.map(({ work }) => (
                                <li key={work.id}>
                                    <em><Link href={`/works/${work.id}`}>{work.title}</Link></em>
                                    {work.authors.length > 0 && (
                                        <>
                                            {" — "}
                                            {work.authors.map((author, index) => (
                                                <span key={author.id}>
                                                    {index > 0 ? ", " : ""}
                                                    <Link href={`/humans/${author.id}`}>{author.name}</Link>
                                                </span>
                                            ))}
                                        </>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </section>
                )}

                {primaryContents.length === 0 && <p>Esta edición aún no tiene una obra principal asociada.</p>}

                {otherEditions.size > 0 && (
                    <section>
                        <h2 style={serif700.style}>Otras ediciones de estas obras</h2>
                        <ul>
                            {[...otherEditions.entries()].map(([id, otherEdition]) => (
                                <li key={id}>
                                    <Link href={`/editions/${id}`}>{otherEdition.title}</Link>
                                    {" — "}{otherEdition.publisher}
                                    {" — "}{otherEdition.year ?? "Año sin registrar"}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {supplementaryContents.length > 0 && (
                    <section>
                        <h2 style={serif700.style}>Material complementario</h2>
                        <ul>
                            {supplementaryContents.map(({ work, contentRole, relatedWork }) => (
                                <li key={work.id}>
                                    <strong>{editionContentRoleLabels[contentRole]}:</strong>{" "}
                                    <Link href={`/works/${work.id}`}>{work.title}</Link>
                                    {work.authors.length > 0 && (
                                        <>
                                            {" — "}
                                            {work.authors.map((author, index) => (
                                                <span key={author.id}>
                                                    {index > 0 ? ", " : ""}
                                                    <Link href={`/humans/${author.id}`}>{author.name}</Link>
                                                </span>
                                            ))}
                                        </>
                                    )}
                                    {relatedWork && (
                                        <>; para <Link href={`/works/${relatedWork.id}`}>{relatedWork.title}</Link></>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <section>
                    <h2 style={serif700.style}>Editores de la edición</h2>
                    {edition.editors.length > 0
                        ? <ul>
                            {edition.editors.map((editor) => (
                                <li key={editor.id}>
                                    <Link href={`/humans/${editor.id}`}>{editor.name}</Link>
                                </li>
                            ))}
                        </ul>
                        : <p>Sin editores registrados.</p>
                    }
                </section>

                {edition.biographyEntries.length > 0 && (
                    <section>
                        <h2 style={serif700.style}>Notas biográficas</h2>
                        <ul>
                            {edition.biographyEntries.map((biography) => (
                                <li key={biography.id}>
                                    {biography.entry}{" "}
                                    <Link href={`/humans/${biography.humanId}`}>Ver persona</Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </main>
        </div>
    );
}
