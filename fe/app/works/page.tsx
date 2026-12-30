import { getClient } from "@/lib/apollo/client";
import { Work } from "@/types/models";
import { gql } from "@apollo/client";
import Link from "next/link";
import styles from "@/app/page.module.css";

type WorksResponse = {
  works: Pick<Work, "id" | "title">[];
};

const GET_WORKS = gql`
  query Works {
    works: texts {
      id
      title
    }
  }
`;

export default async function WorksPage() {
  const client = getClient();
  const { data } = await client.query<WorksResponse>({ query: GET_WORKS });

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.catalog} aria-labelledby="works-title">
          <p className={styles.eyebrow}>Un índice para empezar a explorar</p>
          <h1 id="works-title">Obras</h1>
          {data.works.length > 0 ? (
            <ul className={styles.discoveryList}>
              {data.works.map((work) => (
                <li key={work.id}>
                  <Link href={`/works/${work.id}`}>{work.title}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.emptyState}>Aún no hay obras registradas.</p>
          )}
          <p>
            <Link href="/editions">Explorar las ediciones que reúnen estas obras →</Link>
          </p>
        </section>
      </main>
    </div>
  );
}
