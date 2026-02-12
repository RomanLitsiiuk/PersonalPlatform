import styled from 'styled-components';

export const Error = styled.div`
  padding: 0.75rem;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.error};
  background: rgba(231, 76, 60, 0.1);
  border: 1px solid rgba(231, 76, 60, 0.3);
  border-radius: ${({ theme }) => theme.radii.md};
`;
