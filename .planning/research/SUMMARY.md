# Research Summary: Retro PingPong

**Project:** Retro PingPong
**Researched:** 2026-05-02
**Status:** COMPLETE

## Executive Summary

Retro PingPong is a web-based arcade game designed with a "modern retro" aesthetic and precise physics logic. It utilizes a lightweight stack (Vanilla TypeScript + HTML5 Canvas) to ensure performance and control without the overhead of heavy game engines. The project focuses on "juicy" gameplay mechanics, such as velocity transfer (spin) and difficulty scaling, while avoiding the complexities of online multiplayer.

The recommended approach centers on a robust game loop with a fixed timestep to ensure physics consistency across varying hardware. Key technical challenges include preventing "tunneling" (objects passing through each other at high speeds) and "sticky" collisions, both of which are addressed through Continuous Collision Detection (CCD) and immediate position correction. The architecture follows a simple hybrid model, separating state (entities) from logic (physics engine) and rendering.

## Key Findings

### Technology Stack (from STACK.md)
- **Core Logic:** Vanilla TypeScript for type safety and zero-overhead physics math.
- **Rendering:** HTML5 Canvas 2D API for high-performance arcade graphics.
- **Build Tool:** Vite for rapid development and optimized HMR.
- **Persistence:** LocalStorage for saving high scores and settings without a backend.
- **Audio:** Web Audio API for low-latency sound effects.

### Feature Landscape (from FEATURES.md)
- **Table Stakes:** Responsive input, consistent physics, basic AI, and scoring HUD.
- **Differentiators:** Velocity transfer ("spin"), level-based difficulty progression, and "juicy" visuals (CRT effects, screen shake).
- **Anti-Features:** Online multiplayer and heavy physics libraries (like Matter.js) are explicitly out of scope for v1.

### Architecture Patterns (from ARCHITECTURE.md)
- **Fixed Timestep:** Use an accumulator to decouple physics updates (60Hz) from the render loop (`requestAnimationFrame`).
- **Stateless Physics:** Implement collision and resolution as pure functions for testability.
- **Component Boundaries:** Clear separation between Game Manager (state), Renderer (visuals), and Physics Engine (logic).

### Critical Pitfalls (from PITFALLS.md)
- **Tunneling:** Fast-moving balls skipping boundaries. *Prevention:* Use sub-stepping or CCD.
- **Sticky Collisions:** Ball vibrating inside paddles. *Prevention:* Immediate position correction and directional checks.
- **Non-Deterministic Physics:** Speed variations across different monitors. *Prevention:* Fixed timestep pattern.
- **UX Hurdles:** Blurry canvas on High-DPI screens and browser audio autoplay blocks.

## Roadmap Implications

### Suggested Phase Structure

1. **Phase 1: Core Engine & Physics**
   - **Rationale:** Establishing the foundation of movement and collision is critical before layering any other features.
   - **Deliverable:** Reliable ball/paddle collision and responsive input.
   - **Key Features:** Core Physics, Responsive Input.
   - **Pitfalls:** Tunneling, Sticky Collisions, Non-Deterministic Physics.

2. **Phase 2: Game Loop & UI**
   - **Rationale:** Transitioning between game states (Menu, Playing, Game Over) and managing levels allows for a cohesive experience.
   - **Deliverable:** Functional game loop with scoring and basic HUD.
   - **Key Features:** Scoring & UI, Level Progression.
   - **Pitfalls:** Silent Startup (Audio policy).

3. **Phase 3: AI & Game Feel**
   - **Rationale:** Once the core loop is solid, the game needs a challenge and unique "juicy" feel.
   - **Deliverable:** Single-player AI and "spin" mechanics.
   - **Key Features:** Single Player AI, Velocity Transfer.
   - **Pitfalls:** AI difficulty balancing.

4. **Phase 4: Polishing & Persistence**
   - **Rationale:** Fine-tuning visuals and ensuring players have a reason to return.
   - **Deliverable:** CRT effects, screen shake, audio, and high-score saving.
   - **Key Features:** Modern Retro Aesthetic, Local Leaderboard, Settings.
   - **Pitfalls:** Blurry Canvas, Mobile Gesture Interception.

### Research Flags
- **Needs Research:** Phase 3 (AI behavior patterns) and Phase 4 (Canvas post-processing filters/shaders).
- **Standard Patterns:** Phase 1 (Collision math) and Phase 2 (Game state machines) are well-documented.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Vanilla TS/Canvas is a proven industry standard for this scale. |
| Features | HIGH | Clear separation of table stakes vs. differentiators. |
| Architecture | HIGH | Gaffer on Games' timestep pattern is the "gold standard" for 2D physics. |
| Pitfalls | HIGH | Specific, well-documented issues with actionable preventions. |

### Gaps to Address
- **AI Logic:** Precise parameters for "human-like" AI errors need testing during Phase 3.
- **Mobile UX:** Specific touch-gesture mappings for paddle control (e.g., relative vs. absolute touch).

## Sources
- Gaffer on Games (Fix Your Timestep!)
- MDN Web Audio & Canvas Documentation
- Juice it or Lose it (Martin Jonasson & Petri Purho)
- HTML5 Rocks (High DPI Canvas)
