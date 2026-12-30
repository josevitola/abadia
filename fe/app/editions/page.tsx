import styles from "@/app/page.module.css";
import { CatalogSearch } from "@/components/CatalogSearch/CatalogSearch";
import { ServerEditionList } from "@/components/ServerEditionList/ServerEditionList";

type EditionsPageProps = {
    searchParams: Promise<{ q?: string | string[] }>;
};

export default async function EditionsPage({ searchParams }: EditionsPageProps) {
    const { q } = await searchParams;
    const query = Array.isArray(q) ? q[0] ?? "" : q ?? "";

    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <section className={styles.catalog}>
                    <h1>{query ? `Resultados para “${query}”` : "Ediciones"}</h1>
                    <CatalogSearch initialQuery={query} />
                    <ServerEditionList query={query} />
                </section>
            </main>
        </div>
    );
}
