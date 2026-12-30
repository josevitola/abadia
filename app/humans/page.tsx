import { getClient } from "@/lib/apollo/client";
import { Human } from "@/types/models";
import { gql } from "@apollo/client";
import Link from "next/link";
import styles from "@/app/page.module.css";

type HumansResponse = {
  people: Pick<Human, "id" | "name">[];
};

const GET_HUMANS = gql`
  query Humans {
    people: humans {
      id
      name
    }
  }
`;

export default async function HumansPage() {
  const client = getClient();
  const { data } = await client.query<HumansResponse>({ query: GET_HUMANS });

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.catalog} aria-labelledby="people-title">
          <p className={styles.eyebrow}>Sigue el rastro de quienes escribieron y editaron</p>
          <h1 id="people-title">Autores y personas</h1>
          {data.people.length > 0 ? (
            <ul className={styles.discoveryList}>
              {data.people.map((person) => (
                <li key={person.id}>
                  <Link href={`/humans/${person.id}`}>{person.name}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.emptyState}>Aún no hay personas registradas.</p>
          )}
          <p>
            <Link href="/works">Explorar las obras vinculadas →</Link>
          </p>
        </section>
      </main>
    </div>
  );
}
