# THE NEIGHBOURS REMASTER

A contemporary, character-driven 2D visual novel set in a fictional coastal Karnataka town.

This repository is the sole home of the game. It is an independent project designed and implemented from scratch. All code, story, systems, art direction and assets created for this game belong here.

## Principles
- Android-first, portrait-friendly and offline-capable.
- 2D visual novel presentation: illustrated scenes, expressive character portraits, dialogue and meaningful choices.
- Character-led storytelling and relationships that develop gradually.
- Characters have independent lives, responsibilities and boundaries.
- Cohesive art direction, readable dialogue and quality over feature count.
- No inherited implementation or assets.

## Technology
- Vite for development and production builds.
- TypeScript for story and interface logic.
- Lightweight DOM/CSS scene rendering.
- Browser-first development, with Android WebView as the intended app host.

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```bash
npm run build
npm run preview
```

## Documentation
- [Game design](docs/GAME-DESIGN.md)
- [World bible](docs/WORLD-BIBLE.md)
- [Character bible](docs/CHARACTER-BIBLE.md)
- [Development roadmap](docs/DEVELOPMENT-ROADMAP.md)
- [Technical decisions](docs/TECHNICAL-DECISIONS.md)
- [Art bible](art-bible/README.md)

## Structure
```text
docs/             Design, world, character and technical documentation
art-bible/        Approved visual references and art direction
public/           Runtime images, audio and fonts
src/              Game application and story code
android/          Android WebView wrapper and build configuration
.github/          Automation and build workflows
```

## Current status
**Phase 1 — First playable visual-novel slice.** The previous 3D greybox has been replaced with a lightweight 2D VN shell. It includes an opening scene, dialogue, choices, history, text-size settings and local save/continue. Temporary scene artwork is a composition placeholder, not final character or background art. Build and Android-device validation are still pending.
