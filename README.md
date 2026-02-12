# Personal Platform

A production-ready, scalable React + TypeScript platform. Enterprise-grade boilerplate for large applications.

## Stack

- **React 18** + **TypeScript** (strict mode)
- **Vite** – build tooling
- **Redux Toolkit** – state management + RTK Query for API
- **React Router v6** – split routes by domain
- **React Hook Form** + **Zod** – forms with validation
- **Pixi.js** – game canvas
- **Vitest** – unit testing
- **Axios** – HTTP client (use RTK Query for new features)

## Project Structure

```
src/
├── api/
│   ├── client.ts         # Axios client (interceptors)
│   ├── endpoints.ts      # Endpoint constants
│   └── rtk/
│       └── baseApi.ts    # RTK Query base - inject endpoints per feature
├── components/
│   ├── shared/           # Design primitives (Box, Flex, Button, Card, etc.)
│   ├── layout/           # AppLayout, AuthLayout, Header
│   ├── forms/            # FormField, FormTextarea, FormError, ContactForm
│   ├── feedback/         # ErrorBoundary, PageLoader, NotificationContainer
│   ├── providers/        # AppInitializer, ThemeProvider
│   ├── auth/             # ProtectedRoute, RedirectIfAuthenticated
│   └── game/             # GameCanvas
├── config/               # Centralized env + constants
├── hooks/
├── lib/                  # validation schemas, shared logic
├── pages/                # Folder per page
├── routes/               # Split by domain (app, auth)
├── theme/                # styled-components theme, GlobalStyles
├── services/
│   └── websocket/       # WebSocketService, useWebSocket
├── store/
│   └── slices/          # auth, ui, app, notifications, websocket
├── test/                # Test setup
├── types/
└── utils/               # assert, etc.
```

## Getting Started

```bash
yarn install
yarn dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Description |
|---------|-------------|
| `yarn dev` | Start dev server |
| `yarn build` | Production build |
| `yarn preview` | Preview production build |
| `yarn typecheck` | Run TypeScript check |
| `yarn lint` | Run ESLint |
| `yarn test` | Run tests (watch mode) |
| `yarn test:run` | Run tests once |
| `yarn test:coverage` | Run tests with coverage |
| `yarn e2e` | Run Cypress E2E tests (starts dev server) |
| `yarn e2e:open` | Open Cypress UI |

## Key Features

### Config Module
- `src/config/env.ts` – all env access centralized
- `src/config/constants.ts` – magic numbers (timeouts, limits)

### Error Handling
- Global `ErrorBoundary` wraps the app
- GameCanvas wrapped in ErrorBoundary for Pixi failures
- `assertDefined()` in main.tsx for root element

### Forms
- `FormField`, `FormTextarea`, `FormError` – reusable, accessible
- `lib/validation.ts` – shared Zod schemas
- `noValidate` + `aria-busy` for accessibility

### Notifications
- `useNotifications()` – success, error, info, warning
- Max 5 visible (configurable)
- Auto-dismiss with configurable duration

### API
- **RTK Query**: `baseApi.injectEndpoints()` – no circular deps
- **Axios**: `apiClient` with auth interceptors

### WebSockets
- `WebSocketService` – reconnect, configurable attempts
- `useWebSocket({ path, onMessage, connect })`
- Redux slice for connection status

### E2E Testing (Cypress)
- **Role-based E2E tests** – 4 scenarios (non-auth, client, staff, admin), 3 tests each
- **Auth mocking** – `cy.setUserRole('admin')`, `cy.logout()` via exposed Redux store
- **Run**: `yarn e2e` (starts dev server with `VITE_E2E_TEST=true` on port 5174)
- **Manual**: `yarn dev:e2e` in one terminal, `yarn e2e:run` in another

### Role-Based Access (RBAC)
- **Roles**: `admin`, `staff`, `client` (admin > staff > client)
- **ProtectedRoute** – wraps auth-required pages, redirects to `/auth/login` when not logged in
- **RedirectIfAuthenticated** – wraps public pages (login, signup), redirects to app when logged in
- **Hooks**: `useRole()`, `useHasRole(role)`, `useHasAnyRole(roles)`
- **Demo**: Default client user set in `main.tsx` – remove when real auth is implemented

## Adding Features

| Add | Location |
|-----|----------|
| Page | `pages/my-feature/` + add to `routes/config.tsx` and `app.routes.tsx` |
| Route domain | `routes/my-domain.routes.tsx` + add to `routes/index.tsx` |
| Redux slice | `store/slices/my-feature/` + register in `store/index.ts` |
| RTK endpoint | `baseApi.injectEndpoints({ endpoints: ... })` |
| Validation schema | `lib/validation.ts` |
