
import { ErrorBoundary } from '@/components/feedback';
import { GameCanvas } from '@/components/game';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

export const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  animation: ${fadeIn} 0.3s ease-out;
`;

export const Header = styled.div`
  text-align: center;
`;

export const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing.sm};
`;

export const Subtitle = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0;
`;

export const CanvasWrapper = styled.div`
  position: relative;
  width: 1200px;
  height: 640px;
  margin: 0 auto;
  aspect-ratio: 16 / 9;
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  overflow: hidden;
`;

export const CanvasError = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.875rem;
`;

export const Footer = styled.div`
  text-align: center;
`;

export const Hint = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin: 0;

  code {
    padding: 0.125rem 0.375rem;
    background: ${({ theme }) => theme.colors.surfaceElevated};
    border-radius: 4px;
    font-size: 0.8125rem;
  }
`;

/**
 * Game page - ready for Pixi.js integration
 *
 * The GameCanvas component provides a canvas container with Pixi.Application
 * mounted. Replace the placeholder content in GameCanvas with your game logic.
 *
 * Resources for learning Pixi.js:
 * - https://pixijs.com/guides
 * - https://pixijs.download/dev/docs/index.html
 */
export function GamePage() {
  return (
    <Page>
      <Header>
        <Title>Game</Title>
        <Subtitle>Pixi.js canvas ready — implement your game here</Subtitle>
      </Header>

      <CanvasWrapper>
        <ErrorBoundary
          fallback={
            <CanvasError>
              Failed to load game canvas. Check browser console for details.
            </CanvasError>
          }
        >
          <GameCanvas />
        </ErrorBoundary>
      </CanvasWrapper>

      <Footer>
        <Hint>
          Edit <code>src/components/game/GameCanvas/GameCanvas.tsx</code> to build your
          game. The Pixi.Application is initialized and ready for sprites,
          graphics, and animations.
        </Hint>
      </Footer>
    </Page>
  );
}
