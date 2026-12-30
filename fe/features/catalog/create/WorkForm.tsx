'use client';

import { gql, useApolloClient } from '@apollo/client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { CreateOptions } from './options';
import { Input } from '@/components/Input';
import { WorkAuthorPicker } from './WorkAuthorPicker';
import { CreateFormShell } from './CreateFormShell';
import { readFormValue } from './formData';
import styles from './CreateForms.module.scss';

const CREATE_WORK = gql`
  mutation CreateWork($title: String!, $origLanguageId: String!, $authorIds: [String!]!) {
    createTextWithAuthors(title: $title, origLanguageId: $origLanguageId, authorIds: $authorIds) {
      textId
    }
  }
`;

type CreateWorkFormProps = {
  countries: CreateOptions['countries'];
  humans: CreateOptions['humans'];
  languages: CreateOptions['languages'];
};

export function WorkForm({ countries, humans, languages }: CreateWorkFormProps) {
  const client = useApolloClient();
  const router = useRouter();
  const [selectedAuthorIds, setSelectedAuthorIds] = useState<string[]>([]);
  const [isAuthorFlowBusy, setIsAuthorFlowBusy] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(formData: FormData) {
    const { data } = await client.mutate<{
      createTextWithAuthors: { textId: string };
    }>({
      mutation: CREATE_WORK,
      variables: {
        title: readFormValue(formData, 'title'),
        origLanguageId: readFormValue(formData, 'origLanguageId'),
        authorIds: selectedAuthorIds,
      },
    });
    const id = data?.createTextWithAuthors.textId;
    if (!id) throw new Error('No se recibió la obra creada.');
    router.push(`/works/${id}`);
  }

  return (
    <CreateFormShell
      title="Crear obra"
      isBusy={isAuthorFlowBusy}
      onSubmittingChange={setIsSubmitting}
      onSubmit={handleSubmit}
    >
      <label className={styles.field}>
        Título
        <Input name="title" required />
      </label>
      <label className={styles.field}>
        Idioma original
        <select className={styles.select} name="origLanguageId" defaultValue="" required>
          <option value="" disabled>
            Selecciona un idioma
          </option>
          {languages.map((language) => (
            <option key={language.iso693} value={language.iso693}>
              {language.name}
            </option>
          ))}
        </select>
      </label>
      <WorkAuthorPicker
        countries={countries}
        humans={humans}
        selectedAuthorIds={selectedAuthorIds}
        isSubmitting={isSubmitting}
        onSelectedAuthorIdsChange={setSelectedAuthorIds}
        onBusyChange={setIsAuthorFlowBusy}
      />
    </CreateFormShell>
  );
}
