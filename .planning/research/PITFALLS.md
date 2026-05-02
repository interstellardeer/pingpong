# Domain Pitfalls: Retro PingPong

**Domain:** Web-based Arcade Games
**Researched:** 2026-05-02
**Confidence:** HIGH

## Critical Pitfalls

Mistakes that cause rewrites or major gameplay frustration.

### 1. The "Tunneling" Effect (Bullet-Through-Paper)
**What goes wrong:** The ball moves so fast that between Frame A and Frame B, it skips over the paddle's collision boundary entirely.
**Why it happens:** Discrete collision detection only checks positions at specific time intervals. High speed + low frame rate = teleportation.
**Consequences:** Game feels "broken" or "unfair" as the ball passes through the paddle.
**Prevention:** 
- Use **Continuous Collision Detection (CCD)**: Raycast from the previous position to the current position.
- Or use **Sub-stepping**: Run the physics loop multiple times per render frame (e.g., 2-4x updates at a smaller delta).
- **Detection:** Ball speed exceeds paddle width/thickness.

### 2. The "Sticky Paddle" (Collision Vibration)
**What goes wrong:** The ball hits the paddle, flips velocity, but remains inside the paddle's volume on the next frame. It flips again, getting "stuck" or vibrating inside the paddle.
**Why it happens:** Simple velocity negation (`vx *= -1`) without position correction or directional verification.
**Consequences:** Ball glides along the paddle or gets trapped, breaking the game state.
**Prevention:** 
- **Position Correction:** Immediately teleport the ball to the surface of the paddle upon collision.
- **Directional Check:** Only trigger a bounce if the ball is moving *toward* the paddle (`vx < 0` for left paddle).
- **Detection:** Ball position overlapping paddle for more than one frame.

### 3. Non-Deterministic Physics (Variable Timestep)
**What goes wrong:** The ball moves faster or slower depending on the player's monitor refresh rate (60Hz vs 144Hz) or browser lag.
**Why it happens:** Updating physics using a raw `deltaTime` from `requestAnimationFrame` without clamping or a fixed timestep.
**Consequences:** Inconsistent difficulty; physics bugs appear only on slow devices.
**Prevention:** 
- Use a **Fixed Timestep** for physics (e.g., 60 updates per second) while allowing variable rendering.
- Accumulate `deltaTime` and consume it in fixed chunks: `while (accumulator >= fixedStep) { updatePhysics(); accumulator -= fixedStep; }`.
- **Detection:** Ball speed changes when resizing window or during CPU spikes.

## Moderate Pitfalls

### 4. Blurry Canvas (High DPI / Retina)
**What goes wrong:** The game looks fuzzy or pixelated on modern smartphones and high-end laptops (MacBooks).
**Why it happens:** Canvas renders at 1:1 CSS pixels, but high-DPI screens have a `devicePixelRatio` > 1.
**Prevention:** 
- Scale the `canvas.width` and `canvas.height` by `window.devicePixelRatio`.
- Scale the CSS size back down and use `ctx.scale(dpr, dpr)` to keep coordinates simple.
- **Detection:** Visual comparison between text on the page (sharp) and the game (blurry).

### 5. Silent Startup (Audio Autoplay Policy)
**What goes wrong:** Music and sound effects fail to play when the game starts.
**Why it happens:** Browsers block audio until a user interaction (click/tap) occurs.
**Consequences:** Lack of immersion; user thinks their volume is broken.
- **Prevention:** Use a "Click to Start" overlay. Resume the `AudioContext` only within that first click handler.
- **Detection:** `AudioContext.state` remains `suspended` after the game starts.

### 6. Input Interception (Browser Gestures)
**What goes wrong:** Trying to move the paddle on mobile scrolls the whole page or triggers "pull-to-refresh."
**Why it happens:** Default browser behavior for touch events.
**Prevention:** 
- Set `touch-action: none;` on the canvas CSS.
- Use `e.preventDefault()` in touch/pointer event listeners.
- Use **Pointer Events** (`pointerdown`, `pointermove`) for unified mouse/touch support.
- **Detection:** Paddle doesn't move, but page scrolls when touching the game area.

## Minor Pitfalls

### 7. Aspect Ratio Distortion
**What goes wrong:** Game elements look stretched or "squished" on different screen sizes.
**Prevention:** Decide on a fixed internal resolution (e.g., 800x600) and use "Letterboxing" or "Fill" scaling strategies to maintain the aspect ratio.

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| **Physics Core** | Tunneling & Sticky Collisions | Implement CCD/Position Correction from day one. |
| **Input & UI** | Audio Blocking & Mobile Gestures | Add a "Start" screen and `touch-action: none`. |
| **Polishing** | Blurry Canvas | Implement DPI-aware scaling before finalizing graphics. |
| **Scaling** | GC Spikes | Use object pooling for particles or temporary vectors. |

## Sources

- [Mozilla: Web Audio Autoplay Policy](https://developer.mozilla.org/en-US/docs/Web/Media/Autoplay_guide)
- [HTML5 Rocks: Case Study on High DPI Canvas](https://www.html5rocks.com/en/tutorials/canvas/hidpi/)
- [Gaffer on Games: Fix Your Timestep!](https://gafferongames.com/post/fix_your_timestep/)
- [StackOverflow: Collision Resolution in Pong](https://stackoverflow.com/questions/15443722/collision-detection-and-resolution-for-a-ping-pong-game)
