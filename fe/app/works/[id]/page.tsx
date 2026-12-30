import styles from "@/app/page.module.css";
import { ServerWork } from "@/components/ServerWork/ServerWork";
import { PageProps } from "@/types/ui";

export default async function WorkIdPage({ params }: PageProps) {
    const { id } = await params;

    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <ServerWork workId={id} />
            </main>
        </div>
    );
}
