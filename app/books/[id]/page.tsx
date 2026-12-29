import styles from "@/app/page.module.css";
import { serif500, serif700 } from "@/fonts";
import { getClient } from "@/lib/apollo/client";
import { PageProps } from "@/types/ui";
import { GET_BOOK_DETAIL, GetBookDetailResponse } from "./constants";
import { Button } from "@/components/Button";
import Link from "next/link";

export default async function BookIdPage({ params }: PageProps) {
    const { id } = await params;
    const client = getClient();

    const { data: bookById } = await client.query<GetBookDetailResponse>({
        query: GET_BOOK_DETAIL,
        variables: { id }
    });

    const { book } = bookById;

    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <h1 style={serif500.style}>{book.title}</h1>
                <div>
                    <Button variant="secondary">Agregar texto</Button>
                </div>

                <section>
                    <h3 style={serif700.style}>Datos del libro</h3>
                    <dl style={{
                        display: "grid",
                        gridTemplateColumns: "max-content 1fr",
                        columnGap: "1rem",
                        rowGap: "0.5rem"
                    }}>
                        <dt>Editorial</dt>
                        <dd>{book.publisher.name}</dd>
                        <dt>Año</dt>
                        <dd>{book.year ?? "Sin registrar"}</dd>
                        <dt>Páginas</dt>
                        <dd>{book.npages}</dd>
                        <dt>ISBN-10</dt>
                        <dd>{book.isbn10 ?? "Sin registrar"}</dd>
                        <dt>ISBN-13</dt>
                        <dd>{book.isbn13 ?? "Sin registrar"}</dd>
                        <dt>Impreso en</dt>
                        <dd>{book.printedInCountry?.name ?? book.printedIn}</dd>
                        <dt>Tipo</dt>
                        <dd>{book.isCompilation ? "Compilación" : "Obra individual"}</dd>
                        <dt>Registro creado</dt>
                        <dd>{new Date(book.dcr).toLocaleDateString("es-CO")}</dd>
                    </dl>
                </section>

                <section>
                    <h3 style={serif700.style}>Autores</h3>
                    {book.authors.length > 0
                        ? <ul>
                            {book.authors.map((author) =>
                                <li key={author.id}><Link href={`/humans/${author.id}`}>{author.name}</Link></li>
                            )}
                        </ul>
                        : <p>Sin autores registrados.</p>
                    }
                </section>

                <section>
                    <h3 style={serif700.style}>Editores</h3>
                    {book.editors.length > 0
                        ? <ul>
                            {book.editors.map((editor) =>
                                <li key={editor.id}><Link href={`/humans/${editor.id}`}>{editor.name}</Link></li>
                            )}
                        </ul>
                        : <p>Sin editores registrados.</p>
                    }
                </section>

                <div>
                    <h3 style={serif700.style}>Este libro incluye:</h3>
                    <ol>
                        {book.texts.map((text) =>
                            <li key={text.id}>
                                <em><Link href={`/texts/${text.id}`}>{text.title}</Link></em>, por&nbsp;
                                {text.authors.map((author, index) =>
                                    <span key={author.id}>
                                        {index > 0 ? ", " : ""}
                                        <Link href={`/humans/${author.id}`}>{author.name}</Link>
                                    </span>
                                )}
                            </li>
                        )}
                    </ol>
                </div>

                {book.biographyEntries.length > 0 && (
                    <section>
                        <h3 style={serif700.style}>Notas biográficas</h3>
                        <ul>
                            {book.biographyEntries.map((biography) =>
                                <li key={biography.id}>
                                    {biography.entry}{" "}
                                    <Link href={`/humans/${biography.humanId}`}>Ver persona</Link>
                                </li>
                            )}
                        </ul>
                    </section>
                )}
            </main>
        </div>
    );
}
