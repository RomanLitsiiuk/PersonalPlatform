import { forwardRef, useId } from 'react';
import type { FieldError } from 'react-hook-form';
import { Field, Label, Textarea, ErrorText, HintText } from './FormTextarea.styles';

export interface FormTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: FieldError;
  hint?: string;
}

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ label, error, hint, id, className, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? `field-${generatedId.replace(/:/g, '')}`;

    return (
      <Field className={className}>
        <Label htmlFor={inputId}>{label}</Label>
        <Textarea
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

FormTextarea.displayName = 'FormTextarea';
