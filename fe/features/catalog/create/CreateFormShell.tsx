'use client';

import { FormEvent, ReactNode, useState } from 'react';
import { Button } from '@/components/Button';
import styles from './CreateForms.module.scss';

type EntityFormShellProps = {
  title: string;
  children: ReactNode;
  isBusy?: boolean;
  onSubmittingChange?: (isSubmitting: boolean) => void;
  onSubmit: (formData: FormData) => Promise<void>;
};

export function CreateFormShell({
  title,
  children,
  isBusy = false,
  onSubmittingChange,
  onSubmit,
}: EntityFormShellProps) {
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    onSubmittingChange?.(true);

    try {
      await onSubmit(new FormData(event.currentTarget));
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'No fue posible crear el registro.',
      );
    } finally {
      setIsSubmitting(false);
      onSubmittingChange?.(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h1>{title}</h1>
      {children}
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting || isBusy}>
        {isSubmitting ? 'Guardando...' : 'Confirmar'}
      </Button>
    </form>
  );
}
