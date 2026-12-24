# THE NEIGHBOURS REMASTER

A contemporary life simulation and character-driven RPG set in a fictional coastal Karnataka town.

This repository is the sole home of the game. It is an independent project being designed and implemented from scratch. All code, story, systems, art direction and assets created for this game belong here.

## Principles
- Android-first, portrait-friendly and offline-capable.
- A living, explorable neighbourhood rather than a menu-driven choice game.
- Full 3D, first-person perspective; never show Candy as a third-person avatar.
- Character-led storytelling and relationships that develop gradually.
- NPCs have independent routines, responsibilities and relationships.
- Cohesive visual direction, maintainable systems and quality over arbitrary quotas.
- No inherited implementation or assets: build and approve each part for this project.

## Technology
- Vite for development and production builds.
- TypeScript for application code.
- Three.js for 3D rendering.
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
src/              Game application and simulation code
android/          Android WebView wrapper and build configuration
.github/          Automation and build workflows
```

## Status
**Phase 1 — First playable environment.** The Vite/TypeScript/Three.js application shell and an initial greybox house scene are in the repository. This is an early development build; it has not yet been run through a verified production build or tested on a physical Android device.
