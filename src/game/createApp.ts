import { Application } from 'pixi.js';

/**
 * Creates and initializes a Pixi Application.
 * Extracted for reuse and testability.
 */
export async function createApp(container: HTMLElement): Promise<Application> {
  const app = new Application();

  await app.init({
    resizeTo: container,
    backgroundColor: 0x1a1a2e,
    antialias: true,
    resolution: window.devicePixelRatio ?? 1,
    autoDensity: true,
  });

  return app;
}
