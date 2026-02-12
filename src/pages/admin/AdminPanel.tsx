import { useAppSelector } from '@/store/hooks';
import {
  Page,
  Title,
  Subtitle,
  CardWrapper,
  Hint,
} from './AdminPanel.styles';

/**
 * Admin panel - admin-only dashboard
 */
export function AdminPanel() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <Page>
      <Title>Admin Panel</Title>
      <Subtitle>
        Admin-only area. Staff and client cannot access this page.
      </Subtitle>
      <CardWrapper>
        <h2>Welcome, {user?.name}</h2>
        <p>Role: {user?.role}</p>
        <Hint>
          Add admin-specific features here: user management, analytics,
          settings, etc.
        </Hint>
      </CardWrapper>
    </Page>
  );
}
