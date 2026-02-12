import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { assertDefined } from '@/utils';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { AppInitializer, ErrorBoundary, ThemeProvider } from '@/components';
import { setCredentials } from '@/store/slices/auth';
import { DEFAULT_DEMO_USER, DEFAULT_DEMO_TOKEN } from '@/config';
import { store } from '@/store';
import { router } from '@/routes';

const rootEl = document.getElementById('root');
assertDefined(rootEl, 'Root element #root not found');

// Set default client user for development - skip when E2E (auth is mocked)
const isE2E = import.meta.env.VITE_E2E_TEST === 'true';
if (!isE2E) {
  store.dispatch(
    setCredentials({
      user: DEFAULT_DEMO_USER,
      token: DEFAULT_DEMO_TOKEN,
    })
  );
} else {
  // E2E: restore auth from localStorage (persists across cy.visit full page loads)
  const stored = localStorage.getItem('__e2e_auth__');
  if (stored) {
    try {
      const { user, token } = JSON.parse(stored);
      if (user && token) {
        store.dispatch(setCredentials({ user, token }));
      }
    } catch {
      // ignore invalid stored state
    }
  }
}

// Expose store for Cypress E2E tests
if (isE2E && typeof window !== 'undefined') {
  (window as unknown as { __store__: typeof store }).__store__ = store;
}

createRoot(rootEl).render(
  <ErrorBoundary>
    <Provider store={store}>
      <ThemeProvider>
        <AppInitializer>
          <RouterProvider router={router} />
        </AppInitializer>
      </ThemeProvider>
    </Provider>
  </ErrorBoundary>
);

// createRoot(rootEl).render(
//   <StrictMode>
//     <ErrorBoundary>
//       <Provider store={store}>
//         <ThemeProvider>
//           <AppInitializer>
//             <RouterProvider router={router} />
//           </AppInitializer>
//         </ThemeProvider>
//       </Provider>
//     </ErrorBoundary>
//   </StrictMode>
// );
