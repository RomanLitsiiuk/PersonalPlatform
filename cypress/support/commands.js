const E2E_AUTH_KEY = '__e2e_auth__';
const DEMO_TOKEN = 'demo-token-placeholder';
const ROLES = { ADMIN: 'admin', STAFF: 'staff', CLIENT: 'client' };

function createUser(role) {
  return {
    id: `demo-${role}-1`,
    email: `${role}@demo.local`,
    name: `Demo ${role.charAt(0).toUpperCase() + role.slice(1)}`,
    role: ROLES[role.toUpperCase()],
    createdAt: new Date().toISOString(),
  };
}

Cypress.Commands.add('setAuthState', (state) => {
  cy.window().then((win) => {
    if (state) {
      win.localStorage.setItem(E2E_AUTH_KEY, JSON.stringify(state));
    } else {
      win.localStorage.removeItem(E2E_AUTH_KEY);
    }
    const store = win.__store__;
    if (!store) {
      throw new Error('Store not exposed. Ensure app runs with VITE_E2E_TEST=true (npm run dev:e2e)');
    }
    if (state) {
      store.dispatch({ type: 'auth/setCredentials', payload: state });
    } else {
      store.dispatch({ type: 'auth/logout' });
    }
  });
});

Cypress.Commands.add('logout', () => {
  cy.setAuthState(null);
});

Cypress.Commands.add('setUserRole', (role) => {
  const user = createUser(role);
  cy.setAuthState({ user, token: DEMO_TOKEN });
});
