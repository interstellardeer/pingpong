# Architecture Patterns: Retro PingPong

**Domain:** Web-based Arcade Games
**Researched:** 2026-05-02

## Recommended Architecture: Simple Hybrid (OOP + Composition)

For a single-screen arcade game, a full Entity Component System (ECS) is overkill. Instead, we use a structured Object-Oriented approach with a decoupled Game Loop and stateless Physics.

### Component Boundaries

| Component | Responsibility | Communicates With |
|-----------|---------------|-------------------|
| **Game Manager** | Orchestrates the game loop, state transitions (Menu -> Playing -> Over), and level management. | All components |
| **Physics Engine** | Pure functions for AABB collision detection, position correction, and velocity reflection. | Entities (Ball, Paddle) |
| **Entities** | Classes (`Ball`, `Paddle`) that hold state (position, velocity, dimensions). | Game Manager |
| **Renderer** | Translates entity states into Canvas `draw` calls. Handles High-DPI scaling. | Game Manager, Entities |
| **Input Handler** | Maps Keyboard/Pointer events to paddle movement. | Paddle Entity |
| **Store** | Manages `localStorage` for high scores and theme settings. | Game Manager |

### Data Flow

1. **Input:** Browser events updated in `InputHandler`.
2. **Fixed Update:** `GameManager` runs physics at 60Hz. `PhysicsEngine` updates `Ball` and `Paddle` positions.
3. **Collision:** `PhysicsEngine` checks for overlaps and applies "Position Correction" and "Velocity Transfer".
4. **Render:** `requestAnimationFrame` triggers the `Renderer` to draw the latest state of all entities.

## Patterns to Follow

### Pattern 1: Fixed Timestep with Accumulator
Ensures physics consistency across different monitor refresh rates (60Hz, 144Hz) and prevents tunneling during lag.

**Example:**
```typescript
let accumulator = 0;
const FIXED_STEP = 1 / 60;

function loop(timestamp: number) {
  const deltaTime = (timestamp - lastTime) / 1000;
  lastTime = timestamp;
  accumulator += deltaTime;

  while (accumulator >= FIXED_STEP) {
    updatePhysics(FIXED_STEP); // Pure logic
    accumulator -= FIXED_STEP;
  }

  draw(); // Smooth rendering
  requestAnimationFrame(loop);
}
```

### Pattern 2: Stateless Physics Functions
Keep collision logic separate from entity classes to make testing and debugging easier.

```typescript
function resolveCollision(ball: Ball, paddle: Paddle) {
  if (isColliding(ball, paddle)) {
    // 1. Position Correction
    ball.x = (ball.vx > 0) ? paddle.x - ball.radius : paddle.x + paddle.width + ball.radius;
    // 2. Velocity Reflection + Spin
    ball.vx *= -1;
    ball.vy += paddle.vy * 0.2; // Transfer 20% of paddle velocity
  }
}
```

## Anti-Patterns to Avoid

### Anti-Pattern 1: Logic inside `requestAnimationFrame`
**Why bad:** If the frame rate drops (e.g., 30fps), the ball moves at half speed. If it's high (144fps), the ball moves at 2x speed.
**Instead:** Always separate physics updates from rendering.

### Anti-Pattern 2: Drawing directly in the Game Loop
**Why bad:** Makes it impossible to implement screen shake, CRT filters, or multi-layered rendering without messy code.
**Instead:** Use a dedicated `Renderer` class or module.

## Scalability Considerations

| Concern | At Start | If adding Power-ups | If adding Levels |
|---------|----------|---------------------|------------------|
| **Entity Management** | Two paddles, one ball. | List of `entities[]`. | Configuration-driven levels. |
| **Physics** | Simple AABB. | Add "Trigger" zones. | Obstacles (bumpers). |
| **Rendering** | Single Canvas. | Multiple layers (Background, Game, UI). | Post-processing effects. |

## Sources

- [Gaffer on Games: Fix Your Timestep!](https://gafferongames.com/post/fix_your_timestep/)
- [MDN: Game Loop](https://developer.mozilla.org/en-US/docs/Games/Anatomy)
- [Clean Architecture for Games (Bobbynz)](https://github.com/bobbynz/clean-architecture-game)
