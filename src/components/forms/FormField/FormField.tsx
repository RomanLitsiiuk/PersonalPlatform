import { forwardRef, useId } from 'react';
import type { FieldError } from 'react-hook-form';
import { Field, Label, Input, ErrorText, HintText } from './FormField.styles';

export interface FormFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: FieldError;
  hint?: string;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, hint, id, className, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? `field-${generatedId.replace(/:/g, '')}`;

    return (
      <Field className={className}>
        <Label htmlFor={inputId}>{label}</Label>
        <Input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
          }
          $error={!!error}
          {...props}
        />
        {error && (
          <ErrorText id={`${inputId}-error`} role="alert">
            {error.message}
          </ErrorText>
        )}
        {hint && !error && (
          <HintText id={`${inputId}-hint`}>{hint}</HintText>
        )}
      </Field>
    );
  }
);

FormField.displayName = 'FormField';
