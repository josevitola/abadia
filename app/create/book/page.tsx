import styles from '@/app/page.module.css';
import { BookForm } from '@/features/catalog/create/BookForm';
import { fetchCreateOptions } from '@/features/catalog/create/options';

export default async function CreateBook() {
  const options = await fetchCreateOptions();
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <BookForm editions={options.editions} />
      </main>
    </div>
  );
}
