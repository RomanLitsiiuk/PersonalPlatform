import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormField } from '@/components/forms/FormField';
import { FormTextarea } from '@/components/forms/FormTextarea';
import { FormError } from '@/components/forms/FormError';
import { useNotifications } from '@/hooks/useNotifications';
import { schemas } from '@/lib/validation';
import { Form, SubmitButton } from './ContactForm.styles';

const contactSchema = z.object({
  name: schemas.name,
  email: schemas.email,
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  /** Called on successful submission. When provided (e.g. in modal), parent handles snackbar + close. */
  onSuccess?: () => void;
}

/**
 * Contact form - react-hook-form + zod validation + notifications.
 * When onSuccess is provided, parent is responsible for showing success and closing modal.
 */
export function ContactForm({ onSuccess }: ContactFormProps) {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (_data: ContactFormData) => {
    try {
      // Simulate API call - replace with actual API when backend is ready
      await new Promise((r) => setTimeout(r, 500));
      reset();
      if (onSuccess) {
        onSuccess();
      } else {
        success('Message sent successfully!');
      }
    } catch {
      error('Failed to send message. Please try again.');
    }
  };

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      aria-busy={isSubmitting}
      noValidate
    >
      <FormField
        label="Name"
        placeholder="Your name"
        error={errors.name}
        {...register('name')}
      />
      <FormField
        label="Email"
        type="email"
        placeholder="you@example.com"
        error={errors.email}
        {...register('email')}
      />
      <FormTextarea
        label="Message"
        placeholder="Your message..."
        error={errors.message}
        {...register('message')}
      />
      <FormError errors={errors} />
      <SubmitButton type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send'}
      </SubmitButton>
    </Form>
  );
}
