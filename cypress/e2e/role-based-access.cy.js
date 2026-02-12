/**
 * Role-based access control E2E tests
 * 4 scenarios: non-auth, client, staff, admin
 * 3 tests each: auth pages, home/dashboard, admin
 *
 * Run: npm run e2e (or npm run dev:e2e + npm run e2e:run)
 */
const AUTH_LOGIN = '/auth/login';
const HOME = '/';
const ADMIN = '/admin';

describe('Non-auth user', () => {
  before(() => {
    cy.reload(true);
  });

  beforeEach(() => {
    cy.visit(HOME);
    cy.logout();
  });

  it('can access non-auth pages (login)', () => {
    cy.visit(AUTH_LOGIN);
    cy.url().should('include', '/auth/login');
    cy.contains('Sign in').should('be.visible');
  });

  it('cannot access dashboard (home) - redirects to login', () => {
    cy.visit(HOME);
    cy.url().should('include', '/auth/login');
  });

  it('cannot access admin page - redirects to login', () => {
    cy.visit(ADMIN);
    cy.url().should('include', '/auth/login');
  });
});

describe('Client user', () => {
  before(() => {
    cy.reload(true);
  });

  beforeEach(() => {
    cy.visit(HOME);
    cy.setUserRole('client');
  });

  it('cannot access auth pages - redirects to home', () => {
    cy.visit(AUTH_LOGIN);
    cy.url().should('eq', Cypress.config().baseUrl + HOME);
  });

  it('can access home page', () => {
    cy.visit(HOME);
    cy.url().should('eq', Cypress.config().baseUrl + HOME);
    cy.contains('Roman Litsiiuk').should('be.visible');
  });

  it('cannot access admin page - redirects to home', () => {
    cy.visit(ADMIN);
    cy.url().should('eq', Cypress.config().baseUrl + HOME);
  });
});

describe('Staff user', () => {
  before(() => {
    cy.reload(true);
  });

  beforeEach(() => {
    cy.visit(HOME);
    cy.setUserRole('staff');
  });

  it('cannot access auth pages - redirects to home', () => {
    cy.visit(AUTH_LOGIN);
    cy.url().should('eq', Cypress.config().baseUrl + HOME);
  });

  it('can access home page', () => {
    cy.visit(HOME);
    cy.url().should('eq', Cypress.config().baseUrl + HOME);
    cy.contains('Roman Litsiiuk').should('be.visible');
  });

  it('cannot access admin page - redirects to home', () => {
    cy.visit(ADMIN);
    cy.url().should('eq', Cypress.config().baseUrl + HOME);
  });
});

describe('Admin user', () => {
  beforeEach(() => {
    cy.visit(HOME);
    cy.setUserRole('admin');
  });

  it('cannot access auth pages - redirects to home', () => {
    cy.visit(AUTH_LOGIN);
    cy.url().should('eq', Cypress.config().baseUrl + HOME);
  });

  it('can access home page', () => {
    cy.visit(HOME);
    cy.url().should('eq', Cypress.config().baseUrl + HOME);
    cy.contains('Roman Litsiiuk').should('be.visible');
  });

  it('can access admin page', () => {
    cy.visit(ADMIN);
    cy.url().should('include', '/admin');
    cy.contains('Admin Panel').should('be.visible');
  });
});
