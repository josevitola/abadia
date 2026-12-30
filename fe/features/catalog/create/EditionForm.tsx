'use client';

import { gql, useApolloClient } from '@apollo/client';
import { useRouter } from 'next/navigation';
import type { CreateOptions } from './options';
import { Input } from '@/components/Input';
import { CreateFormShell } from './CreateFormShell';
import { readFormIds, readFormValue, readOptionalNumber } from './formData';
import styles from './CreateForms.module.scss';

const CREATE_EDITION = gql`
  mutation CreateEdition($input: CreateEditionInput!) {
    createEdition(input: $input)
  }
`;

type CreateEditionFormProps = {
  countries: CreateOptions['countries'];
  publishers: CreateOptions['publishers'];
  works: CreateOptions['texts'];
};

export function EditionForm({ countries, publishers, works }: CreateEditionFormProps) {
  const client = useApolloClient();
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    const { data } = await client.mutate<{ createEdition: string }>({
      mutation: CREATE_EDITION,
      variables: {
        input: {
          title: readFormValue(formData, 'title'),
          publisherId: readFormValue(formData, 'publisherId'),
          npages: Number(readFormValue(formData, 'npages')),
          printedIn: readFormValue(formData, 'printedIn'),
          isbn10: readOptionalNumber(formData, 'isbn10'),
          isbn13: readOptionalNumber(formData, 'isbn13'),
          year: readOptionalNumber(formData, 'year'),
          workIds: readFormIds(formData, 'workIds'),
        },
      },
    });
    if (!data?.createEdition) throw new Error('No se recibió la edición creada.');
    router.push(`/editions/${data.createEdition}`);
  }

  return (
    <CreateFormShell title="Crear edición" onSubmit={handleSubmit}>
      <label className={styles.field}>
        Título de la edición
        <Input name="title" required />
      </label>
      <label className={styles.field}>
        Editorial
        <select className={styles.select} name="publisherId" defaultValue="" required>
          <option value="" disabled>
            Selecciona una editorial
          </option>
          {publishers.map((publisher) => (
            <option key={publisher.id} value={publisher.id}>
              {publisher.name}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        País de impresión
        <select className={styles.select} name="printedIn" defaultValue="" required>
          <option value="" disabled>
            Selecciona un país
          </option>
          {countries.map((country) => (
            <option key={country.iso31662} value={country.iso31662}>
              {country.name}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        Número de páginas
        <Input name="npages" type="number" min="1" required />
      </label>
      <label className={styles.field}>
        Año
        <Input name="year" type="number" />
      </label>
      <label className={styles.field}>
        ISBN-10
        <Input name="isbn10" type="number" />
      </label>
      <label className={styles.field}>
        ISBN-13
        <Input name="isbn13" type="number" />
      </label>
      <label className={styles.field}>
        Obras incluidas
        <select className={styles.select} name="workIds" multiple size={5}>
          {works.map((work) => (
            <option key={work.id} value={work.id}>
              {work.title}
            </option>
          ))}
        </select>
      </label>
    </CreateFormShell>
  );
}
