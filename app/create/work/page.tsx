import styles from '@/app/page.module.css';
import { WorkForm } from '@/features/catalog/create/WorkForm';
import { fetchCreateOptions } from '@/features/catalog/create/options';

export default async function CreateWork() {
  const options = await fetchCreateOptions();
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <WorkForm
          countries={options.countries}
          humans={options.humans}
          languages={options.languages}
        />
      </main>
    </div>
  );
}
