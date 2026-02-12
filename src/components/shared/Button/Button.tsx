import styled from 'styled-components';

export const Button = styled.button`
  /* padding: 0.5rem 1rem; */
  font-size: 0.875rem;
  font-weight: 500;
  font-family: ${({ theme }) => theme.fontFamily.sans};
  border-radius: ${({ theme }) => theme.radii.sm};
  cursor: pointer;
  transition: opacity 0.2s, border-color 0.2s, color 0.2s;
  border: none;
  padding: 10px 50px;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const ButtonPrimary = styled(Button)`
  color: white;
  background: ${({ theme }) => theme.colors.primary};
  margin-bottom: 60px;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`;

export const ButtonGhost = styled(Button)`
  color: ${({ theme }) => theme.colors.textMuted};
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border};

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors.text};
    border-color: ${({ theme }) => theme.colors.textMuted};
  }
`;
