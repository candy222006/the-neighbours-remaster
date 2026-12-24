# Technical Decisions

Record meaningful architecture and tooling choices here so the project does not drift.

## Confirmed

### Independent implementation
THE NEIGHBOURS REMASTER is a standalone project. Its code, story implementation, systems, art direction and assets are created specifically for this repository. No existing project implementation or assets are carried into it.

### Target platform
Android first, portrait-friendly, offline-capable and responsive. The browser build is the development and testing surface; Android WebView is the intended app host.

### Presentation format
- **2D visual novel** with illustrated backgrounds, character portraits, dialogue and meaningful choices.
- No 3D scene, free-roam movement, or third-person player avatar.
- Character expression, readable dialogue and scene composition take priority over simulated movement.
- The interface must work comfortably on phone screens and remain usable on desktop.

### Application stack
- Vite for development and production builds.
- TypeScript for story and interface logic.
- DOM/CSS rendering for lightweight scenes and VN UI.
- Browser-native APIs, including localStorage for the first local save implementation.
- No 3D engine dependency.

### First playable milestone
A short opening sequence at the grandparents' home, with scene transitions, dialogue, branching choices, history, text-size settings and local save/continue. Current scene art is a composition placeholder, not final character or background art.

## Pending
- Final visual art pipeline and approved character identity references.
- Story data format and chapter organization.
- Robust versioned save schema and migration handling.
- Android WebView wrapper and Gradle integration.
- Audio, accessibility and performance targets.

## Decision record
### 2026-12-25 — Switch from 3D prototype to 2D visual novel
**Decision:** Replace the initial Three.js greybox direction with a 2D visual novel.

**Reason:** Keep scope sustainable and focus effort on characters, expressive scenes, dialogue, relationships and story quality rather than 3D production and movement systems.

**Trade-off:** Less free-roam exploration. The neighbourhood will be presented through authored illustrated scenes and scene choices.

**Migration:** Remove the 3D runtime and controls; retain this repository as the sole clean-slate home for all future game work.
