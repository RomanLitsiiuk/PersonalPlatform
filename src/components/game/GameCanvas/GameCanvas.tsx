import { useEffect, useRef, useCallback } from 'react';
import type { Application } from 'pixi.js';
import { createApp, GameScene } from '@/game';
import { Canvas } from './GameCanvas.styles';
import { ControlsPad, Dir } from '@/game/ControlsPad';

/**
 * GameCanvas - React wrapper for the Pixi game.
 *
 * Keeps the component thin: mounts container, bootstraps app + scene, cleans up.
 * All game logic lives in @/game (GameScene, systems, entities, etc.)
 */
export function GameCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const sceneRef = useRef<GameScene | null>(null);

  const initPixi = useCallback(async () => {
    if (!containerRef.current) return;

    const app = await createApp(containerRef.current);
    containerRef.current.appendChild(app.canvas);

    const scene = new GameScene(app);
    sceneRef.current = scene;
    appRef.current = app;
  }, []);

  useEffect(() => {
    initPixi();

    return () => {
      sceneRef.current?.destroy();
      sceneRef.current = null;
      if (appRef.current) {
        appRef.current.destroy(true, { children: true });
        appRef.current = null;
      }
    };
  }, [initPixi]);


  const onPressStart = useCallback((dir: Dir) => {
    sceneRef.current?.setInput({ [dir]: true });
  }, []);

  const onPressEnd = useCallback((dir: Dir) => {
    sceneRef.current?.setInput({ [dir]: false });
  }, []);

  return (
    <>
      <Canvas ref={containerRef} />
      <ControlsPad onPressStart={onPressStart} onPressEnd={onPressEnd} />
    </>
  );
}
