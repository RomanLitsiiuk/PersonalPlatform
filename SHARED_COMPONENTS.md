# Shared Components Strategy

## Overview

The project uses **styled-components** with a shared component library for reusable primitives.

## Structure

```
src/
├── theme/
│   ├── theme.ts        # Design tokens (colors, spacing, radii)
│   └── src/styled.d.ts # TypeScript augmentation for styled-components
│
├── components/
│   ├── shared/         # Reusable primitives - use these as building blocks
│   │   ├── Box         # Base layout
│   │   ├── Flex        # Flex container
│   │   ├── Button      # ButtonPrimary, ButtonGhost
│   │   ├── Badge       # Badge, BadgePrimary
│   │   ├── Card        # Card container
│   │   ├── Spinner     # Loading spinner
│   │   └── Link        # Link, NavLink
│   │
│   ├── layout/         # AppLayout, AuthLayout, Header
│   ├── forms/          # Form components
│   ├── feedback/       # ErrorBoundary, PageLoader, NotificationContainer
│   ├── providers/      # AppInitializer, ThemeProvider
│   ├── auth/           # Route guards (ProtectedRoute, RedirectIfAuthenticated)
│   └── game/           # GameCanvas
```

## Usage

### Import shared components

```tsx
import { ButtonPrimary, Card, Flex } from '@/components/shared';
```

### Use theme in custom styled components

```tsx
import styled from 'styled-components';

const MyComponent = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.md};
`;
```

### Component-level styles

Create `ComponentName.styles.ts` next to the component for complex styling:

```tsx
// Header.styles.ts
import styled from 'styled-components';

export const StyledHeader = styled.header`
  background: ${({ theme }) => theme.colors.surface};
`;
```

## Adding New Shared Components

1. Create folder: `components/shared/MyComponent/`
2. Add `MyComponent.tsx` and `index.ts`
3. Export from `components/shared/index.ts`
4. Use theme values for consistency

## Migrating Pages from CSS Modules

1. Create `PageName.styles.ts` next to the page with styled components
2. Use shared primitives (Card, Badge, Flex) where they fit
3. Replace `className={styles.x}` with the styled component
4. Remove the `.module.css` file
5. Example: `pages/main/MainPage.styles.ts` + `MainPage.tsx`

## Theme

Extend `src/theme/theme.ts` for new design tokens. All styled-components receive `theme` via ThemeProvider.

## Radix UI + Lucide Icons

- **radix-ui** – Full bundle of headless primitives (Dialog, DropdownMenu, Tooltip, Select, Accordion, Tabs, Toast, etc.). Unstyled, accessible, smooth animations. Style with styled-components.
- **Lucide React** – Modern icon library (1,500+ icons). Tree-shakeable.

```tsx
import { Dialog } from 'radix-ui';
import { Mail } from 'lucide-react';
import styled from 'styled-components';

const StyledOverlay = styled(Dialog.Overlay)`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
`;

<Dialog.Root>
  <Dialog.Trigger asChild>
    <button>Open</button>
  </Dialog.Trigger>
  <StyledOverlay />
  <Dialog.Content>...</Dialog.Content>
</Dialog.Root>
```
