import styles from "./CatalogSearch.module.scss";

type CatalogSearchProps = {
    initialQuery?: string;
    compact?: boolean;
    inputId?: string;
};

export const CatalogSearch = ({
    initialQuery = "",
    compact = false,
    inputId = "catalog-query",
}: CatalogSearchProps) => (
    <form
        className={`${styles.search} ${compact ? styles.compact : ""}`}
        action="/editions"
        method="get"
        role="search"
    >
        <label htmlFor={inputId}>Buscar en el catálogo</label>
        <div className={styles.controls}>
            <input
                id={inputId}
                name="q"
                type="search"
                placeholder={compact ? "Buscar en el catálogo" : "Título, obra, autor o editorial"}
                defaultValue={initialQuery}
            />
            <button type="submit">Buscar</button>
        </div>
    </form>
);
