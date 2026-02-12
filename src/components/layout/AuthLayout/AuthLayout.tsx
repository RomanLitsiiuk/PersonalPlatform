import { Outlet } from 'react-router-dom';
import { Layout, Header, Logo, Main } from './AuthLayout.styles';

/**
 * Minimal layout for auth pages (login, signup, forgot password)
 */
export function AuthLayout() {
  return (
    <Layout>
      <Header>
        <Logo to="/">Personal Platform</Logo>
      </Header>
      <Main>
        <Outlet />
      </Main>
    </Layout>
  );
}
