# Game Logic

Game code lives here, separate from React components. This keeps the game logic framework-agnostic and testable.

## Current structure

```
game/
├── createApp.ts   # Pixi app factory
├── GameScene.ts   # Main game scene (setup, update loop, cleanup)
└── index.ts
```

## Scaling up

When the game grows, split into:

- **`systems/`** – InputSystem, PhysicsSystem, RenderSystem, etc.
- **`scenes/`** – MainMenuScene, PlayScene, GameOverScene (one per game state)
- **`entities/`** – Player, Enemy, Projectile (game objects)
- **`utils/`** – collision, math helpers, asset loading

Keep `GameScene` (or scene classes) as thin orchestrators that wire systems and entities together.
