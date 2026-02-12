import type { FieldErrors } from 'react-hook-form';
import { Error } from './FormError.styles';

interface FormErrorProps {
  errors: FieldErrors;
  field?: string;
}

/**
 * Displays form-level or field-level errors
 */
export function FormError({ errors, field }: FormErrorProps) {
  const error = field ? errors[field] : errors.root;

  if (!error) return null;

  const message =
    typeof error === 'object' && 'message' in error
      ? String((error as { message?: string }).message)
      : null;

  if (!message) return null;

  return (
    <Error role="alert">
      {message}
    </Error>
  );
}
