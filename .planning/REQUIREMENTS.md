# Requirements: Retro PingPong

## v1 Requirements

### Core Gameplay
- [ ] **GAME-01**: Implement fixed-timestep game loop for consistent physics.
- [ ] **GAME-02**: Ball-to-paddle and ball-to-wall collision detection with position correction.
- [ ] **GAME-03**: Velocity Transfer ("Spin") — transfer paddle vertical velocity to the ball on impact.
- [ ] **GAME-04**: Single-player AI opponent with reactive movement and human-like error margin.
- [ ] **GAME-05**: Scoring system (Player vs CPU) and Win/Loss conditions.

### Progression & Meta
- [ ] **META-01**: Level progression system (Stages 1-5+) with increasing ball speed and difficulty.
- [ ] **META-02**: Local high-score leaderboard persisted via `localStorage`.
- [ ] **META-03**: Settings menu for music toggle, color palettes, and theme selection (Retro/Modern).

### UI & UX
- [ ] **UI-01**: Main Menu, Settings Overlay, and Game HUD (Score/Level).
- [ ] **UI-02**: Modern Retro visual effects (Screen shake, basic particles on hit, optional CRT filter).

## v2 Requirements (Deferred)
- [ ] **MOBILE-01**: Dedicated touch-and-drag controls for mobile browsers.
- [ ] **ONLINE-01**: Global leaderboard via backend service.
- [ ] **GAME-06**: Power-ups (multi-ball, paddle size increase).

## Out of Scope
- Multiplayer (Online or Local Couch Co-op).
- Complex physics (gravity, non-rectangular paddles).

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| GAME-01 | Phase 1 | Pending |
| GAME-02 | Phase 2 | Pending |
| GAME-03 | Phase 6 | Pending |
| GAME-04 | Phase 5 | Pending |
| GAME-05 | Phase 3 | Pending |
| META-01 | Phase 7 | Pending |
| META-02 | Phase 7 | Pending |
| META-03 | Phase 8 | Pending |
| UI-01 | Phase 4 | Pending |
| UI-02 | Phase 8 | Pending |

---
*Last updated: 2026-05-02*
