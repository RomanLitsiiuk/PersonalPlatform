# Components Structure

Components are organized by **purpose** for clarity and scalability.

## Domains

| Folder | Purpose | Examples |
|--------|---------|----------|
| `shared/` | Design primitives, reusable UI building blocks | Box, Flex, Button, Card, Badge, Spinner |
| `layout/` | Page structure and shell components | AppLayout, AuthLayout, Header |
| `forms/` | Form controls and composed forms | FormField, FormTextarea, ContactForm |
| `feedback/` | Loading, errors, notifications | ErrorBoundary, PageLoader, NotificationContainer |
| `providers/` | App-level wrappers (theme, init) | AppInitializer, ThemeProvider |
| `auth/` | Route guards for auth flows | ProtectedRoute, RedirectIfAuthenticated |
| `game/` | Game-specific components | GameCanvas |

## Conventions

- **One component per folder** with `index.ts` barrel
- **Colocation**: styles, tests next to the component
- **Imports**: Prefer domain-specific paths for tree-shaking, e.g. `@/components/feedback` instead of `@/components`
- **Internal imports**: Avoid circular deps; components in subfolders import siblings directly (e.g. `FormField` from `forms/FormField`) not via barrel when inside the same domain

## Adding a New Component

1. Create `components/{domain}/{ComponentName}/`
2. Add `ComponentName.tsx` and `index.ts`
3. Export from `components/{domain}/index.ts`
4. Use theme values and shared primitives when available
