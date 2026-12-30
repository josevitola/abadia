import { EditionCard } from "@/components/EditionCard/EditionCard";
import { CatalogSearch } from "@/components/CatalogSearch/CatalogSearch";
import { getClient } from "@/lib/apollo/client";
import { EditionPreview, Human, Work } from "@/types/models";
import { gql } from "@apollo/client";
import Link from "next/link";
import styles from "./page.module.css";

type HomeResponse = {
  editions: EditionPreview[];
  works: Pick<Work, "id" | "title">[];
  people: Pick<Human, "id" | "name">[];
};

const GET_EDITION_INFO = gql`
  query HomeCatalog {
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
    works: texts {
      id
      title
    }
    people: humans {
      id
      name
    }
  }
`;

export default async function Home() {
  const client = getClient();
  const { data } = await client.query<HomeResponse>({
    query: GET_EDITION_INFO,
  });
  const editions = data.editions.slice(0, 3);
  const randomDestinations = [
    ...data.editions.map((edition) => ({
      href: `/editions/${edition.id}`,
      title: edition.title,
      kind: "edición",
    })),
    ...data.works.map((work) => ({
      href: `/works/${work.id}`,
      title: work.title,
      kind: "obra",
    })),
    ...data.people.map((person) => ({
      href: `/humans/${person.id}`,
      title: person.name,
      kind: "persona",
    })),
  ];
  const randomDestination =
    randomDestinations[Math.floor(Math.random() * randomDestinations.length)];
  const sampleWorks = data.works.slice(0, 5);
  const samplePeople = data.people.slice(0, 5);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="home-title">
          <p className={styles.eyebrow}>Catálogo Abadía</p>
          <h1 id="home-title">Explora ediciones, obras y autores</h1>
          <p className={styles.intro}>
            Encuentra una edición por su título, una obra, su autor o su
            editorial.
          </p>
          <CatalogSearch />
          <Link className={styles.browseLink} href="/editions">
            Explorar todas las ediciones <span aria-hidden="true">→</span>
          </Link>
          <div className={styles.exploreActions}>
            <Link href="/works">Obras</Link>
            <Link href="/humans">Autores y personas</Link>
            {randomDestination && (
              <Link href={randomDestination.href}>
                Sorpréndeme: {randomDestination.title} ({randomDestination.kind}) →
              </Link>
            )}
          </div>
        </section>

        <section className={styles.catalog} aria-labelledby="catalog-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Para empezar a descubrir</p>
              <h2 id="catalog-title">Ediciones del catálogo</h2>
            </div>
            <Link className={styles.allEditionsLink} href="/editions">
              Ver todas
            </Link>
          </div>
          {editions.length > 0 ? (
            <div className={styles.editionList}>
              {editions.map((edition) => (
                <EditionCard key={edition.id} edition={edition} />
              ))}
            </div>
          ) : (
            <p className={styles.emptyState}>Aún no hay ediciones registradas.</p>
          )}
        </section>

        <section className={styles.catalog} aria-labelledby="works-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Un camino entre muchos</p>
              <h2 id="works-title">Obras</h2>
            </div>
            <Link className={styles.allEditionsLink} href="/works">
              Ver todas
            </Link>
          </div>
          {sampleWorks.length > 0 ? (
            <ul className={styles.discoveryList}>
              {sampleWorks.map((work) => (
                <li key={work.id}>
                  <Link href={`/works/${work.id}`}>{work.title}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.emptyState}>Aún no hay obras registradas.</p>
          )}
        </section>

        <section className={styles.catalog} aria-labelledby="people-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Sigue el rastro de una persona</p>
              <h2 id="people-title">Autores y personas</h2>
            </div>
            <Link className={styles.allEditionsLink} href="/humans">
              Ver todas
            </Link>
          </div>
          {samplePeople.length > 0 ? (
            <ul className={styles.discoveryList}>
              {samplePeople.map((person) => (
                <li key={person.id}>
                  <Link href={`/humans/${person.id}`}>{person.name}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.emptyState}>Aún no hay personas registradas.</p>
          )}
        </section>
      </main>
    </div>
  );
}
