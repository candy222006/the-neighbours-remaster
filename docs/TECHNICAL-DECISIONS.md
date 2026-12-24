# Technical Decisions

Record meaningful architecture and tooling choices here so the project does not drift.

## Confirmed

### Independent implementation
THE NEIGHBOURS REMASTER is a standalone project. Its code, story implementation, systems, art direction and assets are created specifically for this repository. No existing project implementation or assets are carried into it.

### Target platform
Android first, using a web technology stack suitable for packaging inside an Android WebView. Requirements: portrait-friendly, offline-capable, responsive and testable in a desktop browser.

### Perspective and rendering
- Full 3D, first-person player perspective.
- Three.js is the 3D rendering engine.
- Do not render a third-person Candy avatar.
- Desktop keyboard/mouse and Android touch controls are both required.

### Application stack
- Vite is the development server and production build tool.
- TypeScript is the application language.
- Three.js is installed as the 3D engine.
- Browser-native APIs are preferred where they keep the application lightweight and WebView-compatible.

### First playable milestone
Build a small, navigable section of the grandparents' house before expanding the world. The first slice should establish camera look, movement, collision, room navigation and contextual object interaction. It is a foundation for the game, not a disposable prototype.

## Pending
- Persistent save schema and IndexedDB integration.
- Android WebView wrapper and Gradle integration.
- Automated checks and build workflow.
- Asset formats, resolution tiers and loading strategy.
- Final art pipeline, lighting budget and device performance targets.

## Decision process
For each significant choice, record the problem, options considered, chosen approach and rationale, trade-offs, migration implications, date and status.
