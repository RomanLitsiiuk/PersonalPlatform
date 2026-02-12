import type { Application, Ticker } from 'pixi.js';
import { Container, FillGradient, Graphics } from 'pixi.js';

/** Ship is a container: body + flame. Flame animates when flying. */
type ShipContainer = Container & { body: Graphics; flame: Graphics };

/**
 * Game scene - owns all game content and update logic.
 */

type InputState = { up: boolean; right: boolean; down: boolean; left: boolean };

const ROCKET_RADIUS = 50;
const CRASH_DURATION_MS = 500;
const PARTICLE_COUNT = 12;
const STAR_COUNT = 120;
const NEBULA_COUNT = 6;
const SHOOTING_STAR_INTERVAL_MS = 3000;

interface CrashParticle {
  g: Graphics;
  vx: number;
  vy: number;
  life: number;
}

interface Star {
  g: Graphics;
  baseX: number;
  baseY: number;
  depth: number;
  twinklePhase: number;
  size: number;
}

interface NebulaCloud {
  g: Graphics;
  vx: number;
  vy: number;
  pulsePhase: number;
  baseAlpha: number;
}

interface ShootingStar {
  g: Graphics;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export class GameScene {
  private root = new Container();
  private app: Application;
  private ship: ShipContainer;
  private input: InputState = { up: false, right: false, down: false, left: false };
  private readonly onUpdate: (ticker: Ticker) => void;

  private crashState = {
    active: false,
    elapsed: 0,
    particles: [] as CrashParticle[],
  };

  private bgState = {
    stars: [] as Star[],
    nebulas: [] as NebulaCloud[],
    shootingStars: [] as ShootingStar[],
    shootingStarTimer: 0,
    time: 0,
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

  private createShip(): ShipContainer {
    const container = new Container() as ShipContainer;

    const body = new Graphics();

    // Main hull - pointed nose, fuselage, fins
    body.poly([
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

    // Hull stripe
    body.poly([-4, -20, 4, -20, 6, 25, -6, 25], true)
      .fill(0x3aa8d8);

    // Cockpit window with highlight
    body.ellipse(0, -10, 8, 6)
      .fill(0x7df9ff);
    body.ellipse(0, -11, 4, 3)
      .fill({ color: 0xffffff, alpha: 0.6 });

    // Engine housing
    body.ellipse(0, 26, 10, 6)
      .fill(0x2a2a3a);
    body.ellipse(0, 28, 7, 4)
      .fill(0x1a1a2a);

    // Engine glow ring
    body.ellipse(0, 28, 6, 3)
      .fill(0xff6b35);

    // Flame - drawn behind body, extends from engine
    const flame = new Graphics();
    flame.visible = false;
    container.addChild(flame);
    container.addChild(body);

    container.body = body;
    container.flame = flame;
    container.pivot.set(0, 2.5);
    container.x = this.app.screen.width / 2;
    container.y = this.app.screen.height / 2;
    this.root.addChild(container);

    return container;
  }

  private drawFlame(flame: Graphics, scale = 1): void {
    flame.clear();
    // Outer orange glow
    const flicker = 0.9 + Math.sin(this.bgState.time * 0.02) * 0.15;
    flame.poly([
      0, 32,
      -10 * flicker * scale, 32 + 28 * scale,
      -4 * flicker, 32 + 18 * scale,
      0, 32 + 35 * scale,
      4 * flicker, 32 + 18 * scale,
      10 * flicker * scale, 32 + 28 * scale,
    ], true)
      .fill({ color: 0xff6b35, alpha: 0.9 });
    // Inner yellow core
    flame.poly([
      0, 34,
      -4 * flicker, 34 + 22 * scale,
      0, 34 + 28 * scale,
      4 * flicker, 34 + 22 * scale,
    ], true)
      .fill({ color: 0xffdd44, alpha: 0.95 });
    // Bright white tip
    flame.ellipse(0, 32 + 12 * scale, 3, 8 * scale)
      .fill({ color: 0xffffff, alpha: 0.9 });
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
    this.ship.flame.visible = false;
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
    const w = this.app.screen.width;
    const h = this.app.screen.height;

    // 1. Base gradient - deep space (midnight blue → purple → black)
    const gradient = new FillGradient({
      type: 'linear',
      textureSpace: 'global',
      start: { x: 0, y: 0 },
      end: { x: 0, y: h },
      colorStops: [
        { offset: 0, color: 0x0d0221 },
        { offset: 0.15, color: 0x1a0a2e },
        { offset: 0.4, color: 0x16213e },
        { offset: 0.7, color: 0x0f3460 },
        { offset: 1, color: 0x050510 },
      ],
    });
    const bg = new Graphics()
      .rect(0, 0, w, h)
      .fill(gradient);
    this.root.addChildAt(bg, 0);

    // 2. Nebula clouds - soft drifting orbs
    const nebulaColors = [0x4a148c, 0x7b1fa2, 0x512da8, 0x311b92, 0x1a237e];
    for (let i = 0; i < NEBULA_COUNT; i++) {
      const g = new Graphics();
      const radiusX = 80 + Math.random() * 160;
      const radiusY = 60 + Math.random() * 120;
      const alpha = 0.08 + Math.random() * 0.12;
      g.ellipse(0, 0, radiusX, radiusY).fill({
        color: nebulaColors[i % nebulaColors.length],
        alpha,
      });
      g.x = Math.random() * w;
      g.y = Math.random() * h;
      this.root.addChildAt(g, 1);
      this.bgState.nebulas.push({
        g,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 6,
        pulsePhase: Math.random() * Math.PI * 2,
        baseAlpha: alpha,
      });
    }

    // 3. Stars - layered twinkling field
    for (let i = 0; i < STAR_COUNT; i++) {
      const depth = 0.3 + Math.random() * 0.7;
      const size = (1.5 + Math.random() * 2.5) * depth;
      const g = new Graphics()
        .circle(0, 0, size)
        .fill(0xffffff);
      g.alpha = 0.4 + depth * 0.6;
      g.x = Math.random() * w;
      g.y = Math.random() * h;
      this.root.addChildAt(g, 2);
      this.bgState.stars.push({
        g,
        baseX: g.x,
        baseY: g.y,
        depth,
        twinklePhase: Math.random() * Math.PI * 2,
        size,
      });
    }

    // 4. Shooting stars spawn in update
  }

  private setupGameLoop(): void {
    this.app.ticker.add(this.onUpdate);
  }

  private updateBackground(dt: number, dtMs: number): void {
    const w = this.app.screen.width;
    const h = this.app.screen.height;
    this.bgState.time += dtMs;

    // Nebulas: drift and pulse
    for (const n of this.bgState.nebulas) {
      n.g.x += n.vx * dt;
      n.g.y += n.vy * dt;
      if (n.g.x < -200) n.g.x = w + 100;
      if (n.g.x > w + 200) n.g.x = -100;
      if (n.g.y < -200) n.g.y = h + 100;
      if (n.g.y > h + 200) n.g.y = -100;
      const pulse = 0.7 + 0.3 * Math.sin(this.bgState.time * 0.002 + n.pulsePhase);
      n.g.alpha = n.baseAlpha * pulse;
    }

    // Stars: twinkle and parallax drift
    for (const s of this.bgState.stars) {
      const twinkle = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(this.bgState.time * 0.003 + s.twinklePhase));
      s.g.alpha = twinkle * (0.5 + s.depth * 0.5);
      s.g.x = s.baseX + Math.sin(this.bgState.time * 0.0005 * s.depth) * 20 * s.depth;
      s.g.y = s.baseY + Math.cos(this.bgState.time * 0.0007 * s.depth) * 15 * s.depth;
    }

    // Shooting stars: spawn and update
    this.bgState.shootingStarTimer += dtMs;
    if (this.bgState.shootingStarTimer > SHOOTING_STAR_INTERVAL_MS + Math.random() * 2000) {
      this.bgState.shootingStarTimer = 0;
      const angle = -0.6 - Math.random() * 0.5;
      const speed = 400 + Math.random() * 200;
      const g = new Graphics()
        .roundRect(-40, -1.5, 80, 3, 1.5)
        .fill({ color: 0xffffff, alpha: 0.9 });
      g.rotation = angle;
      g.x = Math.random() * w * 0.5;
      g.y = Math.random() * h * 0.3;
      this.root.addChildAt(g, 3);
      this.bgState.shootingStars.push({
        g,
        x: g.x,
        y: g.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
      });
    }
    const dtSec = dtMs / 1000;
    for (let i = this.bgState.shootingStars.length - 1; i >= 0; i--) {
      const ss = this.bgState.shootingStars[i];
      ss.x += ss.vx * dtSec;
      ss.y += ss.vy * dtSec;
      ss.g.x = ss.x;
      ss.g.y = ss.y;
      ss.life -= dtMs / 800;
      ss.g.alpha = Math.max(0, ss.life);
      if (ss.life <= 0 || ss.x > w + 100 || ss.y > h + 50) {
        ss.g.destroy();
        this.bgState.shootingStars.splice(i, 1);
      }
    }
  }

  private update(ticker: Ticker): void {
    const dt = ticker.deltaTime;
    const dtMs = ticker.deltaMS;

    this.updateBackground(dt, dtMs);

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
      this.ship.flame.visible = true;
      this.drawFlame(this.ship.flame);
    } else {
      this.ship.flame.visible = false;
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
    for (const ss of this.bgState.shootingStars) {
      ss.g.destroy();
    }
    this.root.destroy({ children: true });
  }
}
