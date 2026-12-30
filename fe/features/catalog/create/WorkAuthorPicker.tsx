'use client';

import { gql, useApolloClient } from '@apollo/client';
import { Dispatch, SetStateAction, useState } from 'react';
import type { CreateOptions } from './options';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import styles from './CreateForms.module.scss';

const CREATE_HUMAN = gql`
  mutation CreateHuman($input: CreateHumanInput!) {
    createHuman(input: $input)
  }
`;

const CREATE_COUNTRY = gql`
  mutation CreateCountry($iso31662: String!, $name: String!) {
    createCountry(iso31662: $iso31662, name: $name)
  }
`;

type WorkAuthorPickerProps = {
  humans: CreateOptions['humans'];
  countries: CreateOptions['countries'];
  selectedAuthorIds: string[];
  isSubmitting: boolean;
  onSelectedAuthorIdsChange: Dispatch<SetStateAction<string[]>>;
  onBusyChange: (isBusy: boolean) => void;
};

export function WorkAuthorPicker({
  humans,
  countries: initialCountries,
  selectedAuthorIds,
  isSubmitting,
  onSelectedAuthorIdsChange,
  onBusyChange,
}: WorkAuthorPickerProps) {
  const client = useApolloClient();
  const [authors, setAuthors] = useState(humans);
  const [countries, setCountries] = useState(initialCountries);
  const [isCreatingAuthor, setIsCreatingAuthor] = useState(false);
  const [isSavingAuthor, setIsSavingAuthor] = useState(false);
  const [authorError, setAuthorError] = useState('');
  const [isCreatingCountry, setIsCreatingCountry] = useState(false);
  const [isSavingCountry, setIsSavingCountry] = useState(false);
  const [countryError, setCountryError] = useState('');
  const [newCountryCode, setNewCountryCode] = useState('');
  const [newCountryName, setNewCountryName] = useState('');
  const [authorFirstName, setAuthorFirstName] = useState('');
  const [authorLastName, setAuthorLastName] = useState('');
  const [authorPseudonym, setAuthorPseudonym] = useState('');
  const [authorIdentityType, setAuthorIdentityType] = useState<'name' | 'pseudonym'>('name');
  const [authorCountry1Id, setAuthorCountry1Id] = useState('');
  const [authorCountry2Id, setAuthorCountry2Id] = useState('');
  const [authorBirthyear, setAuthorBirthyear] = useState('');
  const [authorDeathyear, setAuthorDeathyear] = useState('');

  async function handleCreateAuthor() {
    setAuthorError('');
    setIsSavingAuthor(true);
    onBusyChange(true);

    try {
      const { data } = await client.mutate<{ createHuman: string }>({
        mutation: CREATE_HUMAN,
        variables: {
          input: {
            lastName:
              authorIdentityType === 'pseudonym' ? authorPseudonym.trim() : authorLastName.trim(),
            firstName: authorIdentityType === 'name' ? authorFirstName.trim() : null,
            pseudonym: authorIdentityType === 'pseudonym' ? authorPseudonym.trim() : null,
            birthyear: authorBirthyear ? Number(authorBirthyear) : null,
            deathyear: authorDeathyear ? Number(authorDeathyear) : null,
            country1Id: authorCountry1Id,
            country2Id: authorCountry2Id || null,
          },
        },
      });
      const id = data?.createHuman;
      if (!id) throw new Error('No se recibió la persona creada.');

      const name =
        authorIdentityType === 'pseudonym'
          ? authorPseudonym.trim()
          : [authorFirstName.trim(), authorLastName.trim()].filter(Boolean).join(' ');
      setAuthors((currentAuthors) => [...currentAuthors, { id, name }]);
      onSelectedAuthorIdsChange((currentIds) => [...currentIds, id]);
      setAuthorFirstName('');
      setAuthorLastName('');
      setAuthorPseudonym('');
      setAuthorIdentityType('name');
      setAuthorCountry1Id('');
      setAuthorCountry2Id('');
      setAuthorBirthyear('');
      setAuthorDeathyear('');
      setIsCreatingAuthor(false);
    } catch (submissionError) {
      setAuthorError(
        submissionError instanceof Error
          ? submissionError.message
          : 'No fue posible crear el autor.',
      );
    } finally {
      setIsSavingAuthor(false);
      onBusyChange(false);
    }
  }

  async function handleCreateCountry() {
    setCountryError('');
    setIsSavingCountry(true);
    onBusyChange(true);

    try {
      const iso31662 = newCountryCode.trim().toUpperCase();
      const name = newCountryName.trim();
      const { data } = await client.mutate<{ createCountry: number }>({
        mutation: CREATE_COUNTRY,
        variables: { iso31662, name },
      });
      if (!data?.createCountry) throw new Error('No se recibió confirmación del país creado.');

      setCountries((currentCountries) =>
        [...currentCountries, { iso31662, name }].sort((left, right) =>
          left.name.localeCompare(right.name),
        ),
      );
      setAuthorCountry1Id(iso31662);
      setNewCountryCode('');
      setNewCountryName('');
      setIsCreatingCountry(false);
    } catch (submissionError) {
      setCountryError(
        submissionError instanceof Error
          ? submissionError.message
          : 'No fue posible crear el país.',
      );
    } finally {
      setIsSavingCountry(false);
      onBusyChange(false);
    }
  }

  return (
    <>
      <label className={styles.field}>
        Autores
        <select
          className={styles.select}
          multiple
          size={5}
          disabled={isCreatingAuthor}
          value={isCreatingAuthor ? undefined : selectedAuthorIds}
          onChange={(event) =>
            onSelectedAuthorIdsChange(
              Array.from(event.currentTarget.selectedOptions, (option) => option.value),
            )
          }
        >
          {authors.map((human) => (
            <option key={human.id} value={human.id}>
              {human.name}
            </option>
          ))}
        </select>
      </label>
      <div className={styles.authorActions}>
        <Button
          type="button"
          variant="secondary"
          disabled={isSavingAuthor || isSubmitting}
          aria-expanded={isCreatingAuthor}
          onClick={() => {
            setIsCreatingAuthor((current) => !current);
            setAuthorError('');
          }}
        >
          {isCreatingAuthor ? 'Cancelar' : 'Crear autor nuevo'}
        </Button>
      </div>
      {isCreatingAuthor && (
        <div className={styles.authorForm}>
          <p className={styles.requiredNote}>
            Los campos marcados con <span className={styles.required}>*</span> son obligatorios.
          </p>
          <fieldset className={styles.authorIdentity}>
            <legend>
              Identificación <span className={styles.required}>*</span>
            </legend>
            <label className={styles.identityOption}>
              <input
                type="radio"
                name="authorIdentityType"
                value="name"
                checked={authorIdentityType === 'name'}
                onChange={() => {
                  setAuthorIdentityType('name');
                  setAuthorPseudonym('');
                }}
              />
              Nombre y apellido
            </label>
            {authorIdentityType === 'name' && (
              <>
                <label className={styles.field}>
                  Nombres <span className={styles.required}>*</span>
                  <Input
                    value={authorFirstName}
                    onChange={(event) => setAuthorFirstName(event.target.value)}
                    aria-required="true"
                  />
                </label>
                <label className={styles.field}>
                  Apellidos <span className={styles.required}>*</span>
                  <Input
                    value={authorLastName}
                    onChange={(event) => setAuthorLastName(event.target.value)}
                    aria-required="true"
                  />
                </label>
              </>
            )}
            <label className={styles.identityOption}>
              <input
                type="radio"
                name="authorIdentityType"
                value="pseudonym"
                checked={authorIdentityType === 'pseudonym'}
                onChange={() => {
                  setAuthorIdentityType('pseudonym');
                  setAuthorFirstName('');
                  setAuthorLastName('');
                }}
              />
              Pseudónimo
            </label>
            {authorIdentityType === 'pseudonym' && (
              <label className={styles.field}>
                Pseudónimo <span className={styles.required}>*</span>
                <Input
                  value={authorPseudonym}
                  onChange={(event) => setAuthorPseudonym(event.target.value)}
                  aria-required="true"
                />
              </label>
            )}
          </fieldset>
          <label className={styles.field}>
            País principal <span className={styles.required}>*</span>
            <select
              className={styles.select}
              value={authorCountry1Id}
              onChange={(event) => setAuthorCountry1Id(event.target.value)}
              aria-required="true"
            >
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
          <div className={styles.countryActions}>
            <Button
              type="button"
              variant="secondary"
              disabled={isSavingCountry || isSavingAuthor || isSubmitting}
              aria-expanded={isCreatingCountry}
              onClick={() => {
                setIsCreatingCountry((current) => !current);
                setCountryError('');
              }}
            >
              {isCreatingCountry ? 'Cancelar' : 'Crear país nuevo'}
            </Button>
          </div>
          {isCreatingCountry && (
            <div className={styles.countryForm}>
              <label className={styles.field}>
                Código del país
                <Input
                  value={newCountryCode}
                  onChange={(event) => {
                    setNewCountryCode(event.target.value);
                    setCountryError('');
                  }}
                  placeholder="AR"
                  maxLength={10}
                  aria-required="true"
                />
              </label>
              <label className={styles.field}>
                Nombre del país
                <Input
                  value={newCountryName}
                  onChange={(event) => {
                    setNewCountryName(event.target.value);
                    setCountryError('');
                  }}
                  placeholder="Argentina"
                  aria-required="true"
                />
              </label>
              {countryError && (
                <p className={styles.error} role="alert">
                  {countryError}
                </p>
              )}
              <Button
                type="button"
                disabled={
                  isSavingCountry ||
                  isSavingAuthor ||
                  isSubmitting ||
                  !newCountryCode.trim() ||
                  !newCountryName.trim()
                }
                onClick={handleCreateCountry}
              >
                {isSavingCountry ? 'Guardando país...' : 'Guardar país'}
              </Button>
            </div>
          )}
          <label className={styles.field}>
            Segundo país
            <select
              className={styles.select}
              value={authorCountry2Id}
              onChange={(event) => setAuthorCountry2Id(event.target.value)}
            >
              <option value="">Selecciona un país</option>
              {countries.map((country) => (
                <option key={country.iso31662} value={country.iso31662}>
                  {country.name}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.field}>
            Año de nacimiento
            <Input
              type="number"
              value={authorBirthyear}
              onChange={(event) => setAuthorBirthyear(event.target.value)}
            />
          </label>
          <label className={styles.field}>
            Año de fallecimiento
            <Input
              type="number"
              value={authorDeathyear}
              onChange={(event) => setAuthorDeathyear(event.target.value)}
            />
          </label>
          {authorError && (
            <p className={styles.error} role="alert">
              {authorError}
            </p>
          )}
          <Button
            type="button"
            disabled={
              isSavingAuthor ||
              isSavingCountry ||
              isSubmitting ||
              !authorCountry1Id ||
              (authorIdentityType === 'name'
                ? !authorFirstName.trim() || !authorLastName.trim()
                : !authorPseudonym.trim())
            }
            onClick={handleCreateAuthor}
          >
            {isSavingAuthor ? 'Guardando autor...' : 'Guardar autor'}
          </Button>
        </div>
      )}
    </>
  );
}
