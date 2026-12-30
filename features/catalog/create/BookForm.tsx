'use client';

import { gql, useApolloClient } from '@apollo/client';
import { useRouter } from 'next/navigation';
import type { CreateOptions } from './options';
import { Input } from '@/components/Input';
import { CreateFormShell } from './CreateFormShell';
import { readFormValue } from './formData';
import styles from './CreateForms.module.scss';

const CREATE_BOOK = gql`
  mutation CreateBook($editionId: UUID!, $owner: String!, $currentLocation: String!) {
    createBook(editionId: $editionId, owner: $owner, currentLocation: $currentLocation)
  }
`;

type CreateBookFormProps = {
  editions: CreateOptions['editions'];
};

export function BookForm({ editions }: CreateBookFormProps) {
  const client = useApolloClient();
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    const { data } = await client.mutate<{ createBook: string }>({
      mutation: CREATE_BOOK,
      variables: {
        editionId: readFormValue(formData, 'editionId'),
        owner: readFormValue(formData, 'owner'),
        currentLocation: readFormValue(formData, 'currentLocation'),
      },
    });
    if (!data?.createBook) throw new Error('No se recibió el libro creado.');
    router.push(`/books/${data.createBook}`);
  }

  return (
    <CreateFormShell title="Registrar libro" onSubmit={handleSubmit}>
      <label className={styles.field}>
        Edición
        <select className={styles.select} name="editionId" defaultValue="" required>
          <option value="" disabled>
            Selecciona una edición
          </option>
          {editions.map((edition) => (
            <option key={edition.id} value={edition.id}>
              {edition.title}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        Dueño
        <Input name="owner" required />
      </label>
      <label className={styles.field}>
        Ubicación actual
        <Input name="currentLocation" required />
      </label>
    </CreateFormShell>
  );
}
