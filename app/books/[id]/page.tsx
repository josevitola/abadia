import Link from "next/link";
import { gql } from "@apollo/client";
import styles from "@/app/page.module.css";
import { serif500 } from "@/fonts";
import { getClient } from "@/lib/apollo/client";
import { PageProps } from "@/types/ui";
import { Book } from "@/types/models";

const GET_BOOK = gql`
  query Book($id: UUID!) {
    book(id: $id) {
      id
      owner
      currentLocation
      dcr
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
`;

export default async function BookDetailPage({ params }: PageProps) {
  const { id } = await params;
  const client = getClient();
  const { data } = await client.query<{ book: Book }>({
    query: GET_BOOK,
    variables: { id },
  });
  const { book } = data;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p><Link href="/books">Libros</Link></p>
        <h1 style={serif500.style}>{book.edition.title}</h1>
        <p>
          Edición: <Link href={`/editions/${book.edition.id}`}>{book.edition.title}</Link>
        </p>
        <dl>
          <dt>Dueño</dt>
          <dd>{book.owner}</dd>
          <dt>Ubicación actual</dt>
          <dd>{book.currentLocation}</dd>
          <dt>Editorial</dt>
          <dd>{book.edition.publisher.name}</dd>
          <dt>Año de edición</dt>
          <dd>{book.edition.year ?? "Sin registrar"}</dd>
        </dl>
      </main>
    </div>
  );
}
