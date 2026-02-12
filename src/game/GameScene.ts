import type { Application, Ticker } from 'pixi.js';
import { Container, Graphics } from 'pixi.js';

/**
 * Game scene - owns all game content and update logic.
 *
 * Best practices for scaling:
 * - Split into systems (e.g. InputSystem, PhysicsSystem) when logic grows
 * - Use scene/level modules for different game states (MainMenu, Play, etc.)
 * - Extract entities into separate files (Player, Enemy, etc.)
 * - Keep this class as a thin orchestrator
 */

type InputState = { up: boolean; right: boolean; down: boolean; left: boolean };

export class GameScene {
  private root = new Container();
  private app: Application;
  private box: Graphics;
  private input: InputState = { up: false, right: false, down: false, left: false };
  private readonly onUpdate: (ticker: Ticker) => void;

  constructor(app: Application) {
    this.app = app;
    this.app.stage.addChild(this.root);
    this.box = this.createBox();
    this.onUpdate = (ticker) => this.update(ticker);
    this.setupBackground();
    this.setupGameLoop();
  }

  setInput(partial: Partial<InputState>) {
    this.input = { ...this.input, ...partial };
  }

  private createBox(): Graphics {
    const box = new Graphics()
      .rect(0, 0, 120, 120)
      .fill(0x4cc9f0);
    box.pivot.set(60, 60);
    box.x = this.app.screen.width / 2;
    box.y = this.app.screen.height / 2;
    this.root.addChild(box);

    // box.eventMode = 'static';

    return box;
  }

  private setupBackground(): void {
    const bg = new Graphics()
      .rect(0, 0, this.app.screen.width, this.app.screen.height)
      .fill(0x16213e);
    bg.alpha = 0.3;
    this.root.addChildAt(bg, 0);
  }

  private setupGameLoop(): void {
    this.app.ticker.add(this.onUpdate);
  }

  private update(ticker: Ticker): void {
    const speed = 6;
    const dt = ticker.deltaTime;

    const dx = (this.input.right ? 1 : 0) - (this.input.left ? 1 : 0);
    const dy = (this.input.down ? 1 : 0) - (this.input.up ? 1 : 0);

    if (dx === 0 && dy === 0) {
      return;
    }

    this.box.x = this.box.x + dx * speed * dt;
    this.box.y = this.box.y + dy * speed * dt;

    const half = 60;
    this.box.x = Math.max(half, Math.min(this.app.screen.width - half, this.box.x));
    this.box.y = Math.max(half, Math.min(this.app.screen.height - half, this.box.y));
  }

  /** Cleanup when unmounting or switching scenes */
  destroy(): void {
    this.app.ticker.remove(this.onUpdate);
    this.root.destroy({ children: true });
  }
}
