import styled from 'styled-components';

export const Badge = styled.span`
  font-size: 0.875rem;
  padding: 0.25rem 0.75rem;
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border-radius: ${({ theme }) => theme.radii.full};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const BadgePrimary = styled(Badge)`
  color: ${({ theme }) => theme.colors.primary};
  background: rgba(108, 92, 231, 0.2);
`;
