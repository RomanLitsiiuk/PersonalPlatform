import { useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/slices/auth';
import { useHasRole } from '@/hooks/useRole';
import { ROLES } from '@/config';
import {
  StyledHeader,
  StyledNav,
  Logo,
  NavLinks,
  NavItem,
  StyledNavLink,
  Actions,
  UserBadge,
  AdminBadge,
  LogoutButton,
  LoginLink,
} from './Header.styles';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/game', label: 'Game' },
  { to: '/admin', label: 'Admin Panel', adminOnly: true },
];

export function Header() {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const hasAdminRole = useHasRole(ROLES.ADMIN);

  return (
    <StyledHeader>
      <StyledNav>
        <Logo to="/">Personal Platform</Logo>
        <NavLinks>
          {navItems
            .filter((item) => !item.adminOnly || hasAdminRole)
            .map(({ to, label }) => (
              <NavItem key={to}>
                <StyledNavLink to={to} $active={location.pathname === to}>
                  {label}
                </StyledNavLink>
              </NavItem>
            ))}
        </NavLinks>
        <Actions>
          {user ? (
            <>
              <UserBadge>
                {user.name} ({user.role})
              </UserBadge>
              {hasAdminRole && <AdminBadge>Admin</AdminBadge>}
              <LogoutButton type="button" onClick={() => dispatch(logout())}>
                Logout
              </LogoutButton>
            </>
          ) : (
            <LoginLink to="/auth/login">Sign in</LoginLink>
          )}
        </Actions>
      </StyledNav>
    </StyledHeader>
  );
}
