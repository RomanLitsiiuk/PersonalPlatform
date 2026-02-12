import { ErrorBoundary } from '@/components/feedback';
import { GameCanvas } from '@/components/game';
import {
  Page,
  Header,
  Title,
  Subtitle,
  CanvasWrapper,
  CanvasError,
  Footer,
  Hint,
} from './GamePage.styles';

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
