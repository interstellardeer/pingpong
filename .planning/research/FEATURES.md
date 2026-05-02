# Feature Landscape: Retro PingPong

**Domain:** Web-based Arcade Games
**Researched:** 2026-05-02

## Table Stakes

Features users expect. Missing = product feels incomplete.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Responsive Input** | Paddle must respond instantly to keyboard/mouse/touch. | Low | Use Pointer Events for unified input. |
| **Physics Consistency** | Ball must bounce predictably and never "glitch" through walls. | Medium | Requires CCD or sub-stepping. |
| **Single Player AI** | Need a basic opponent that follows the ball with varied accuracy. | Low | Simple `targetY` lerping with error margins. |
| **Scoring & UI** | Score tracking, Game Over state, and a way to restart. | Low | Basic HUD overlay. |
| **Settings** | Volume toggle and basic color customization. | Low | Persistence via LocalStorage. |

## Differentiators

Features that set this product apart from a basic clone.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Velocity Transfer ("Spin")** | Moving the paddle while hitting the ball changes the bounce angle. | Medium | Transfers `paddle.vy` to `ball.vy`. |
| **Level Progression** | Each level increases ball speed or reduces paddle size. | Low | Level-based config objects. |
| **Modern Retro Aesthetic** | CRT scanline effects, screen shake, and "juice" (particles). | Medium | Purely visual; implemented via Canvas filters. |
| **Local Leaderboard** | Saves high scores across sessions without a backend. | Low | Store top 10 scores in `localStorage`. |

## Anti-Features

Features to explicitly NOT build (for v1).

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| **Online Multiplayer** | Adds massive complexity (latency, netcode, servers). | Focus on a "smart" AI that mimics human error. |
| **Complex Physics** | Using a library like Matter.js is overkill for circle/rect collisions. | Use custom AABB math for precision. |
| **Story Mode** | Unnecessary for a quick arcade session. | Use a simple "Stage 1, Stage 2..." progression. |

## Feature Dependencies

```
Core Physics (Ball/Paddle) -> Scoring System -> Game Loop (Start/Win/Loss)
Game Loop -> Difficulty Scaling (Levels)
Settings (Themes) -> Rendering Engine
```

## MVP Recommendation

Prioritize:
1. **Core Physics:** Precise collision detection with position correction.
2. **"Juicy" Movement:** Implement "Spin" (velocity transfer) as it's the core "fun" mechanic.
3. **Basic AI:** An opponent that can be beaten but scales in difficulty.
4. **Local Persistence:** High scores and chosen theme saved in browser.

Defer:
- **Mobile Touch Optimization:** Get the desktop experience perfect first, then adapt for touch.

## Sources

- [Juice it or Lose it - Talk by Martin Jonasson & Petri Purho](https://www.youtube.com/watch?v=Fy0aCDmgnxg)
- [Pong Game Mechanics Research](https://gamehammer.co.uk/tag/pong/)
