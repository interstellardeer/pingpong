# Roadmap: Retro PingPong

## Phases
- [ ] **Phase 1: Foundation** - Stable fixed-timestep game loop and basic rendering.
- [ ] **Phase 2: Physics & Collisions** - Reliable ball/paddle/wall interaction and collision resolution.
- [ ] **Phase 3: Scoring & Match Flow** - Scoring system, win/loss conditions, and game reset.
- [ ] **Phase 4: Interface & Navigation** - Main menu, HUD, and state transitions.
- [ ] **Phase 5: AI Opponent** - Reactive CPU paddle with human-like error simulation.
- [ ] **Phase 6: Advanced Mechanics** - Velocity transfer (spin) and impact feedback.
- [ ] **Phase 7: Progression & Persistence** - Level-based difficulty scaling and local high scores.
- [ ] **Phase 8: Customization & Polish** - Settings menu, themes, and "Modern Retro" visual effects.

## Phase Details

### Phase 1: Foundation
**Goal**: Establish a stable fixed-timestep game loop to ensure consistent physics across hardware.
**Depends on**: Nothing
**Requirements**: GAME-01
**Success Criteria** (what must be TRUE):
  1. The game loop maintains a stable update rate (60Hz) independent of frame rate.
  2. A blank game canvas is rendered and scales to the browser window.
**Plans**: 2 plans
- [x] 01-01-PLAN.md — Foundation: Environment & Canvas Surface
- [ ] 01-02-PLAN.md — Foundation: Heartbeat & Interaction

### Phase 2: Physics & Collisions
**Goal**: Implement robust 2D collision detection and resolution for core entities.
**Depends on**: Phase 1
**Requirements**: GAME-02
**Success Criteria** (what must be TRUE):
  1. Ball bounces off top and bottom boundaries without tunneling.
  2. Ball bounces off paddles with immediate position correction to prevent sticking.
  3. The ball correctly detects when it has passed the left/right goal boundaries.
**Plans**: TBD

### Phase 3: Scoring & Match Flow
**Goal**: Track points and manage the lifecycle of a single match.
**Depends on**: Phase 2
**Requirements**: GAME-05
**Success Criteria** (what must be TRUE):
  1. Player or CPU score increments when the ball enters the opponent's goal.
  2. The match ends when a target score (e.g., 5 points) is reached.
  3. User can trigger a match restart via keyboard input.
**Plans**: TBD

### Phase 4: Interface & Navigation
**Goal**: Create a cohesive user flow from startup to gameplay.
**Depends on**: Phase 3
**Requirements**: UI-01
**Success Criteria** (what must be TRUE):
  1. User is greeted with a "Main Menu" upon loading the application.
  2. A HUD displays the current score and "Level" during active gameplay.
  3. Transitions between Menu, Playing, and Game Over states are smooth.
**Plans**: TBD
**UI hint**: yes

### Phase 5: AI Opponent
**Goal**: Provide a challenging but fair single-player experience.
**Depends on**: Phase 2
**Requirements**: GAME-04
**Success Criteria** (what must be TRUE):
  1. CPU paddle tracks the vertical position of the ball automatically.
  2. CPU paddle includes a configurable "error margin" to allow the player to win.
**Plans**: TBD

### Phase 6: Advanced Mechanics
**Goal**: Add depth to the gameplay through "spin" and basic impact feedback.
**Depends on**: Phase 2
**Requirements**: GAME-03
**Success Criteria** (what must be TRUE):
  1. Ball vertical velocity is modified by the paddle's movement speed upon impact (Spin).
  2. Hitting the paddle causes a subtle visual feedback (e.g., small camera shake or flash).
**Plans**: TBD

### Phase 7: Progression & Persistence
**Goal**: Reward long-term play with increasing difficulty and record keeping.
**Depends on**: Phase 3, Phase 4
**Requirements**: META-01, META-02
**Success Criteria** (what must be TRUE):
  1. Ball speed and AI difficulty increase as the player advances through levels.
  2. High scores are saved to `localStorage` and persist across browser restarts.
**Plans**: TBD

### Phase 8: Customization & Polish
**Goal**: Finalize the "Modern Retro" look and provide user settings.
**Depends on**: Phase 4, Phase 7
**Requirements**: META-03, UI-02
**Success Criteria** (what must be TRUE):
  1. User can toggle audio and select color palettes via a settings overlay.
  2. The game displays optional visual filters (CRT scanlines, chromatic aberration).
  3. All UI elements follow the "Modern Retro" aesthetic consistently.
**Plans**: TBD
**UI hint**: yes

## Progress Table

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 1/2 | In Progress | - |
| 2. Physics & Collisions | 0/1 | Not started | - |
| 3. Scoring & Match Flow | 0/1 | Not started | - |
| 4. Interface & Navigation | 0/1 | Not started | - |
| 5. AI Opponent | 0/1 | Not started | - |
| 6. Advanced Mechanics | 0/1 | Not started | - |
| 7. Progression & Persistence | 0/1 | Not started | - |
| 8. Customization & Polish | 0/1 | Not started | - |
