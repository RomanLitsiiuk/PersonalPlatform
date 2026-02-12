import { useState } from 'react';
import { Dialog } from 'radix-ui';
import { X } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { useNotifications } from '@/hooks/useNotifications';
import { ButtonPrimary } from '@/components/shared';
import {
  Overlay,
  Content,
  Title,
  Description,
  MockNote,
  CloseButton,
} from './ContactModal.styles';

interface ContactModalProps {
  trigger?: React.ReactNode;
}

export function ContactModal({ trigger }: ContactModalProps) {
  const [open, setOpen] = useState(false);
  const { success } = useNotifications();

  const handleSuccess = () => {
    success('Message sent successfully!');
    setOpen(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        {trigger ?? (
          <ButtonPrimary type="button">Contact</ButtonPrimary>
        )}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Overlay />
        <Content>
          <Title>Get in touch</Title>
          <Description>
            Send me a message and I'll get back to you as soon as possible.
          </Description>
          <MockNote>
            Note: This form is a demo and not connected to an API. Your message will not be delivered. Use email or LinkedIn to reach me.
          </MockNote>
          <CloseButton asChild aria-label="Close">
            <button type="button">
              <X size={18} />
            </button>
          </CloseButton>
          <ContactForm onSuccess={handleSuccess} />
        </Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
