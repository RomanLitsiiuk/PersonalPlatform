import { Link } from 'react-router-dom';
import { RedirectIfAuthenticated } from '@/components/auth';
import {
  Page,
  CardWrapper,
  Title,
  Subtitle,
  AuthLink,
} from '../AuthPage.styles';

/**
 * Signup page - public, no auth required
 */
export function SignupPage() {
  return (
    <RedirectIfAuthenticated>
      <Page>
        <CardWrapper>
          <Title>Create account</Title>
          <Subtitle>
            Signup form placeholder — implement when backend is ready
          </Subtitle>
          <AuthLink as={Link} to="/auth/login">
            Sign in
          </AuthLink>
        </CardWrapper>
      </Page>
    </RedirectIfAuthenticated>
  );
}
