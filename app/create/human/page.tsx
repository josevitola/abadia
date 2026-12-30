import styles from '@/app/page.module.css';
import { HumanForm } from '@/features/catalog/create/HumanForm';
import { fetchCreateOptions } from '@/features/catalog/create/options';

export default async function CreateHuman() {
  const options = await fetchCreateOptions();
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <HumanForm countries={options.countries} />
      </main>
    </div>
  );
}
