import styles from "@/app/page.module.css";
import { GET_HUMAN_DETAIL, GetHumanDetailResponse } from "./constants";
import { getClient } from "@/lib/apollo/client";
import { serif500 } from "@/fonts";
import { PageProps } from "@/types/ui";
import Link from "next/link";

export default async function Home({ params }: PageProps) {
    const { id } = await params;
    const client = getClient();

    const { data } = await client.query<GetHumanDetailResponse>({
        query: GET_HUMAN_DETAIL,
        variables: { id }
    });

    const { human } = data;
    const editions = new Map<
        string,
        { title: string; year: number | null; publisher: string }
    >();
    human.works.forEach((work) => {
        work.editions.forEach((edition) => {
            if (!editions.has(edition.id)) {
                editions.set(edition.id, {
                    title: edition.title,
                    year: edition.year,
                    publisher: edition.publisher.name,
                });
            }
        });
    });

    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <p><Link href="/humans">Autores y personas</Link></p>
                <h1 style={serif500.style}>{human.name}</h1>
                <h3>({human.birthyear || 'desconocido'}-{human.deathyear})</h3>
                {human.country1 && (
                    <div>
                        <span>nacido en <strong>{human.country1.name}</strong></span>
                    </div>
                )}

                <h3>Obras:</h3>
                <ul>
                    {(human.works.map(({ id, title }) => <li key={id}><Link href={`/works/${id}`}>{title}</Link></li>))}
                </ul>

                {editions.size > 0 && (
                    <section>
                        <h2>Ediciones donde aparecen estas obras</h2>
                        <ul>
                            {[...editions.entries()].map(([id, edition]) => (
                                <li key={id}>
                                    <Link href={`/editions/${id}`}>{edition.title}</Link>
                                    {" — "}{edition.publisher}
                                    {" — "}{edition.year ?? "Año sin registrar"}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </main>
        </div>
    );
}
