import { Outlet } from 'react-router-dom';
import { NotificationContainer } from '@/components/feedback';
import { Header } from '../Header';
import { Footer } from '../Footer';
import { Layout, Main } from './AppLayout.styles';

export function AppLayout() {
  return (
    <Layout>
      <Header />
      <Main>
        <Outlet />
      </Main>
      <Footer />
      <NotificationContainer />
    </Layout>
  );
}
