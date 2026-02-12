import styled from 'styled-components';
import { Flex } from '@/components/shared';
import { Spinner } from '@/components/shared';

export const Wrapper = styled(Flex).attrs({
  $direction: 'column',
  $align: 'center',
  $justify: 'center',
  $gap: '1rem',
})`
  padding: 3rem;
`;

export const StyledSpinner = styled(Spinner)``;

export const Text = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;
