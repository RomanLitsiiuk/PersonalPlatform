import { useEffect } from 'react';
import { CONSTANTS } from '@/config';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { removeNotification } from '@/store/slices/notifications';
import type { NotificationType } from '@/store/slices/notifications';
import {
  Container,
  Item,
  Icon,
  Content,
  Title,
  Message,
  DismissButton,
} from './NotificationContainer.styles';

const typeIcons: Record<NotificationType, string> = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
};

export function NotificationContainer() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.notifications.items).slice(
    0,
    CONSTANTS.notification.maxVisible
  );

  return (
    <Container aria-live="polite">
      {items.map((item) => (
        <NotificationItem
          key={item.id}
          id={item.id}
          type={item.type}
          message={item.message}
          title={item.title}
          duration={item.duration ?? CONSTANTS.notification.defaultDuration}
          onDismiss={() => dispatch(removeNotification(item.id))}
        />
      ))}
    </Container>
  );
}

interface NotificationItemProps {
  id: string;
  type: NotificationType;
  message: string;
  title?: string;
  duration: number;
  onDismiss: () => void;
}

function NotificationItem({
  id,
  type,
  message,
  title,
  duration,
  onDismiss,
}: NotificationItemProps) {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onDismiss, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onDismiss]);

  return (
    <Item $type={type} role="alert" data-notification-id={id}>
      <Icon className="icon">{typeIcons[type]}</Icon>
      <Content>
        {title && <Title>{title}</Title>}
        <Message>{message}</Message>
      </Content>
      <DismissButton type="button" onClick={onDismiss} aria-label="Dismiss">
        ×
      </DismissButton>
    </Item>
  );
}
