import styles from '@/app/page.module.css';
import { EditionForm } from '@/features/catalog/create/EditionForm';
import { fetchCreateOptions } from '@/features/catalog/create/options';

export default async function CreateEdition() {
  const options = await fetchCreateOptions();
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <EditionForm
          countries={options.countries}
          publishers={options.publishers}
          works={options.texts}
        />
      </main>
    </div>
  );
}
