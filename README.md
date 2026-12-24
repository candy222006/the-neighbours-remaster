# THE NEIGHBOURS

A contemporary life simulation and visual-novel RPG set in a fictional coastal Karnataka town.

This is the clean production home for the remaster. The original `the-neighbours` repository remains untouched as a legacy reference; useful systems and assets may be reviewed and selectively carried forward.

## Principles
- Android-first, portrait-friendly and offline-capable.
- A living, explorable neighbourhood rather than a menu-driven choice game.
- First-person perspective; never show Candy as a third-person avatar.
- Character-led storytelling and relationships that develop gradually.
- NPCs have independent routines, responsibilities and relationships.
- Cohesive visual direction, maintainable systems and quality over arbitrary quotas.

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

The production stack will be finalized after a focused audit of the legacy repository. No legacy files are copied blindly.

## Status
**Phase 0 — Foundation.** Repository and design documentation are being established. No playable build is claimed yet.
