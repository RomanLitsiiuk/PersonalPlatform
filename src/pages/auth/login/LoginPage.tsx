import { Link } from 'react-router-dom';
import { RedirectIfAuthenticated } from '@/components/auth';
import {
  Page,
  CardWrapper,
  Title,
  Subtitle,
  Hint,
  AuthLink,
} from '../AuthPage.styles';

/**
 * Login page - public, no auth required
 * Redirects to app when already authenticated
 */
export function LoginPage() {
  return (
    <RedirectIfAuthenticated>
      <Page>
        <CardWrapper>
          <Title>Sign in</Title>
          <Subtitle>
            Login form placeholder — implement when backend is ready
          </Subtitle>
          <Hint>
            For development, a default client user is pre-loaded. Set{' '}
            <code>VITE_E2E_TEST=true</code> or remove the default user in{' '}
            <code>main.tsx</code> to test the login flow.
          </Hint>
          <AuthLink as={Link} to="/auth/signup">
            Create account
          </AuthLink>
        </CardWrapper>
      </Page>
    </RedirectIfAuthenticated>
  );
}
