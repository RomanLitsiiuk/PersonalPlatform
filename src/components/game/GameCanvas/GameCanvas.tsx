import { useEffect, useRef, useCallback } from 'react';
import { Application, Graphics, Text } from 'pixi.js';
import { Canvas } from './GameCanvas.styles';

/**
 * GameCanvas - Pixi.js integration ready
 *
 * This component:
 * 1. Creates a Pixi.Application and mounts it to a canvas container
 * 2. Shows a placeholder "game" text to verify Pixi is working
 * 3. Cleans up on unmount
 *
 * To implement your game:
 * - Replace the placeholder content with your game logic
 * - Use app.stage to add/remove display objects
 * - Use app.ticker for game loop / animations
 * - Access textures, sprites, containers from pixi.js
 */
export function GameCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);

  const initPixi = useCallback(async () => {
    if (!containerRef.current) return;

    const app = new Application();

    await app.init({
      resizeTo: containerRef.current,
      backgroundColor: 0x1a1a2e,
      antialias: true,
      resolution: window.devicePixelRatio ?? 1,
      autoDensity: true,
    });

    containerRef.current.appendChild(app.canvas);

    // Placeholder: "game" text - replace with your game content
    const text = new Text({
      text: 'game',
      style: {
        fontFamily: 'system-ui, sans-serif',
        fontSize: 72,
        fill: 0xeeeeee,
        fontWeight: 'bold',
      },
    });
    text.anchor.set(0.5);
    text.x = app.screen.width / 2;
    text.y = app.screen.height / 2;
    app.stage.addChild(text);

    // Optional: subtle background decoration
    const bg = new Graphics()
      .rect(0, 0, app.screen.width, app.screen.height)
      .fill(0x16213e);
    bg.alpha = 0.3;
    app.stage.addChildAt(bg, 0);

    appRef.current = app;
  }, []);

  useEffect(() => {
    initPixi();

    return () => {
      if (appRef.current) {
        appRef.current.destroy(true, { children: true });
        appRef.current = null;
      }
    };
  }, [initPixi]);

  return <Canvas ref={containerRef} />;
}
