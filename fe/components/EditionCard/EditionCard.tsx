import { EditionPreview } from "@/types/models";
import { editionContentRoleLabels } from "@/lib/editionContent";
import styles from "./EditionCard.module.scss";
import Link from "next/link";

type EditionCardProps = {
    edition: EditionPreview;
};

export const EditionCard = ({ edition }: EditionCardProps) => {
    const primaryContents = edition.contents.filter(({ contentRole }) => contentRole === "primary");
    const supplementaryContents = edition.contents.filter(({ contentRole }) => contentRole !== "primary");

    return (
        <article className={styles.edition}>
            <h2><Link href={`/editions/${edition.id}`}>{edition.title}</Link></h2>
            <p>
                {primaryContents.length > 1
                    ? `Compilación · ${primaryContents.length} obras`
                    : primaryContents.length === 1
                        ? <>Edición de <Link href={`/works/${primaryContents[0].work.id}`}>{primaryContents[0].work.title}</Link></>
                        : "Sin obra principal registrada"}
                {" · "}{edition.publisher.name}
                {" · "}{edition.year ?? "Año sin registrar"}
            </p>
            {primaryContents.length > 1 && (
                <ul>
                    {primaryContents.map(({ work }) => (
                        <li key={work.id}>
                            <Link href={`/works/${work.id}`}>{work.title}</Link>
                        </li>
                    ))}
                </ul>
            )}
            {supplementaryContents.length > 0 && (
                <p>
                    {supplementaryContents.map(({ work, contentRole, relatedWork }, index) => (
                        <span key={work.id}>
                            {index > 0 ? "; " : "Incluye: "}
                            {editionContentRoleLabels[contentRole].toLowerCase()}
                            {": "}
                            <Link href={`/works/${work.id}`}>{work.title}</Link>
                            {work.authors.length > 0 && ` — ${work.authors.map(({ name }) => name).join(", ")}`}
                            {relatedWork && <> (para <Link href={`/works/${relatedWork.id}`}>{relatedWork.title}</Link>)</>}
                        </span>
                    ))}
                </p>
            )}
        </article>
    );
};
