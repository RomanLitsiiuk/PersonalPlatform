import type { Application, Ticker } from 'pixi.js';
import { Container, Graphics } from 'pixi.js';

/**
 * Game scene - owns all game content and update logic.
 */

type InputState = { up: boolean; right: boolean; down: boolean; left: boolean };

const ROCKET_RADIUS = 50;
const CRASH_DURATION_MS = 500;
const PARTICLE_COUNT = 12;

interface CrashParticle {
  g: Graphics;
  vx: number;
  vy: number;
  life: number;
}

export class GameScene {
  private root = new Container();
  private app: Application;
  private ship: Graphics;
  private input: InputState = { up: false, right: false, down: false, left: false };
  private readonly onUpdate: (ticker: Ticker) => void;

  private crashState = {
    active: false,
    elapsed: 0,
    particles: [] as CrashParticle[],
  };

  constructor(app: Application) {
    this.app = app;
    this.app.stage.addChild(this.root);
    this.ship = this.createShip();
    this.onUpdate = (ticker) => this.update(ticker);
    this.setupBackground();
    this.setupGameLoop();
  }

  setInput(partial: Partial<InputState>) {
    this.input = { ...this.input, ...partial };
  }

  private createShip(): Graphics {
    const g = new Graphics();

    // Rocket body - pointed nose, fuselage, fins
    // Draw centered at 0,0, pivot will be at center
    g.poly([
      0, -35,        // nose
      12, 8,         // right top
      18, 38,        // right fin tip
      8, 32,         // right inner
      0, 40,         // bottom center
      -8, 32,        // left inner
      -18, 38,       // left fin tip
      -12, 8,        // left top
    ], true)
      .fill(0x4cc9f0);

    // Cockpit/ accent
    g.ellipse(0, -10, 8, 6)
      .fill(0x7df9ff);

    // Engine glow
    g.ellipse(0, 28, 6, 4)
      .fill(0xff6b35);

    // Center pivot for positioning and collision
    g.pivot.set(0, 2.5);
    g.x = this.app.screen.width / 2;
    g.y = this.app.screen.height / 2;
    this.root.addChild(g);

    return g;
  }

  private spawnCrashParticles(x: number, y: number): void {
    const particles: CrashParticle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2 + Math.random() * 0.5;
      const speed = 80 + Math.random() * 120;
      const g = new Graphics()
        .circle(0, 0, 4 + Math.random() * 6)
        .fill([0xff6b35, 0x4cc9f0, 0xffd700][Math.floor(Math.random() * 3)]);
      g.x = x;
      g.y = y;
      this.root.addChild(g);
      particles.push({
        g,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
      });
    }
    this.crashState.particles = particles;
  }

  private triggerCrash(): void {
    if (this.crashState.active) return;
    this.crashState.active = true;
    this.crashState.elapsed = 0;
    this.spawnCrashParticles(this.ship.x, this.ship.y);
  }

  private resetShip(): void {
    this.crashState.active = false;
    this.crashState.elapsed = 0;
    for (const p of this.crashState.particles) {
      p.g.destroy();
    }
    this.crashState.particles = [];

    this.ship.visible = true;
    this.ship.scale.set(1);
    this.ship.rotation = 0;
    this.ship.alpha = 1;
    this.ship.x = this.app.screen.width / 2;
    this.ship.y = this.app.screen.height / 2;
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
    const dt = ticker.deltaTime;
    const dtMs = ticker.deltaMS;

    if (this.crashState.active) {
      this.updateCrash(dtMs);
      return;
    }

    const speed = 6;
    const dx = (this.input.right ? 1 : 0) - (this.input.left ? 1 : 0);
    const dy = (this.input.down ? 1 : 0) - (this.input.up ? 1 : 0);

    // Rotate rocket to face movement direction (nose points up by default = -y)
    if (dx !== 0 || dy !== 0) {
      this.ship.rotation = Math.atan2(dy, dx) + Math.PI / 2;
    }

    if (dx === 0 && dy === 0) {
      return;
    }

    const newX = this.ship.x + dx * speed * dt;
    const newY = this.ship.y + dy * speed * dt;

    const half = ROCKET_RADIUS;
    const minX = half;
    const maxX = this.app.screen.width - half;
    const minY = half;
    const maxY = this.app.screen.height - half;

    const hitEdge = newX < minX || newX > maxX || newY < minY || newY > maxY;

    if (hitEdge) {
      this.triggerCrash();
      return;
    }

    this.ship.x = newX;
    this.ship.y = newY;
  }

  private updateCrash(dtMs: number): void {
    this.crashState.elapsed += dtMs;

    const t = Math.min(1, this.crashState.elapsed / CRASH_DURATION_MS);

    // Ship: shrink, spin, fade
    this.ship.scale.set(Math.max(0, 1 - t * 1.2));
    this.ship.rotation += 0.15 * (1 - t);
    this.ship.alpha = Math.max(0, 1 - t * 1.5);

    // Particles: fly out and fade
    const dtSec = dtMs / 1000;
    for (const p of this.crashState.particles) {
      p.g.x += p.vx * dtSec;
      p.g.y += p.vy * dtSec;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.life = Math.max(0, p.life - dtMs / CRASH_DURATION_MS);
      p.g.alpha = p.life;
      p.g.scale.set(p.life);
    }

    if (this.crashState.elapsed >= CRASH_DURATION_MS) {
      this.resetShip();
    }
  }

  /** Cleanup when unmounting or switching scenes */
  destroy(): void {
    this.app.ticker.remove(this.onUpdate);
    for (const p of this.crashState.particles) {
      p.g.destroy();
    }
    this.root.destroy({ children: true });
  }
}
