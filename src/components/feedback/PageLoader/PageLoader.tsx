import { Wrapper, StyledSpinner, Text } from './PageLoader.styles';

export function PageLoader() {
  return (
    <Wrapper>
      <StyledSpinner />
      <Text>Loading...</Text>
    </Wrapper>
  );
}
