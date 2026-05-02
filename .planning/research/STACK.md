# Technology Stack: Retro PingPong

**Project:** Retro PingPong
**Researched:** 2026-05-02

## Recommended Stack

### Core Framework
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Vanilla TypeScript** | Latest | Core Logic | Type safety for physics math; zero overhead; maximum control over the game loop. |
| **HTML5 Canvas** | — | Rendering | High-performance 2D drawing API; standard for web-based arcade games. |

### Development & Build
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Vite** | Latest | Build Tool | Extremely fast HMR (Hot Module Replacement) for rapid physics tuning; easy production builds. |
| **ESLint / Prettier** | Latest | Linting/Formatting | Code consistency. |

### Storage & State
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **LocalStorage** | Browser API | Persistence | Simple, no-backend solution for saving high scores and settings. |

### Supporting Libraries
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **Web Audio API** | Browser API | Audio | Low-latency audio playback for "clink" and "ping" sounds. |
| **Howler.js** | (Optional) | Audio Wrapper | Use if cross-browser audio issues become too complex to handle manually. |

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Engine | Vanilla JS | Phaser 3 | Phaser is ~1MB and overkill for a 1-ball, 2-paddle game. Vanilla JS offers more "retro" purity. |
| Language | TypeScript | JavaScript | TS catches common "undefined" errors in game state and simplifies vector math operations. |
| Graphics | Canvas 2D | WebGL | Canvas 2D is more than sufficient for 60FPS Pong; WebGL adds unnecessary complexity for simple shapes. |

## Installation

```bash
# Initialize project with Vite (Vanilla TS)
npm create vite@latest pingpong -- --template vanilla-ts

# Dev dependencies
npm install -D typescript vite

# Install Howler only if needed later
# npm install howler
```

## Sources

- [Vite Documentation](https://vitejs.dev/guide/)
- [MDN: Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Phaser vs Vanilla JS Comparison](https://dev.to/search?q=phaser+vs+vanilla+js)
