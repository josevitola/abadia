'use client';

import { gql, useApolloClient } from '@apollo/client';
import { useRouter } from 'next/navigation';
import type { CreateOptions } from './options';
import { Input } from '@/components/Input';
import { CreateFormShell } from './CreateFormShell';
import { readFormValue, readOptionalNumber } from './formData';
import styles from './CreateForms.module.scss';

const CREATE_HUMAN = gql`
  mutation CreateHuman($input: CreateHumanInput!) {
    createHuman(input: $input)
  }
`;

type CreateHumanFormProps = {
  countries: CreateOptions['countries'];
};

export function HumanForm({ countries }: CreateHumanFormProps) {
  const client = useApolloClient();
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    const { data } = await client.mutate<{ createHuman: string }>({
      mutation: CREATE_HUMAN,
      variables: {
        input: {
          lastName: readFormValue(formData, 'lastName'),
          firstName: readFormValue(formData, 'firstName') || null,
          pseudonym: readFormValue(formData, 'pseudonym') || null,
          birthyear: readOptionalNumber(formData, 'birthyear'),
          deathyear: readOptionalNumber(formData, 'deathyear'),
          country1Id: readFormValue(formData, 'country1Id') || null,
          country2Id: readFormValue(formData, 'country2Id') || null,
        },
      },
    });
    if (!data?.createHuman) throw new Error('No se recibió la persona creada.');
    router.push(`/humans/${data.createHuman}`);
  }

  return (
    <CreateFormShell title="Crear persona" onSubmit={handleSubmit}>
      <label className={styles.field}>
        Nombres
        <Input name="firstName" />
      </label>
      <label className={styles.field}>
        Apellidos
        <Input name="lastName" required />
      </label>
      <label className={styles.field}>
        Pseudónimo
        <Input name="pseudonym" />
      </label>
      <label className={styles.field}>
        Año de nacimiento
        <Input name="birthyear" type="number" />
      </label>
      <label className={styles.field}>
        Año de fallecimiento
        <Input name="deathyear" type="number" />
      </label>
      <label className={styles.field}>
        País de origen
        <select className={styles.select} name="country1Id" defaultValue="">
          <option value="">Selecciona un país</option>
          {countries.map((country) => (
            <option key={country.iso31662} value={country.iso31662}>
              {country.name}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        Segundo país
        <select className={styles.select} name="country2Id" defaultValue="">
          <option value="">Selecciona un país</option>
          {countries.map((country) => (
            <option key={country.iso31662} value={country.iso31662}>
              {country.name}
            </option>
          ))}
        </select>
      </label>
    </CreateFormShell>
  );
}
