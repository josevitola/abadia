import Link from "next/link";
import { gql } from "@apollo/client";
import styles from "@/app/page.module.css";
import { getClient } from "@/lib/apollo/client";
import { Book } from "@/types/models";

const GET_BOOKS = gql`
  query Books {
    books {
      id
      owner
      currentLocation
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

export default async function BooksPage() {
  const client = getClient();
  const { data } = await client.query<{ books: Omit<Book, "dcr">[] }>({
    query: GET_BOOKS,
  });

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Libros</h1>
        {data.books.length ? (
          <ul>
            {data.books.map((book) => (
              <li key={book.id}>
                <Link href={`/books/${book.id}`}>{book.edition.title}</Link>
                {" — "}{book.edition.publisher.name}
                {" — Dueño: "}{book.owner}
                {" — Ubicación: "}{book.currentLocation}
              </li>
            ))}
          </ul>
        ) : (
          <p>No hay libros registrados.</p>
        )}
      </main>
    </div>
  );
}
