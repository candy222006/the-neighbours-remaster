# Game source

The application entry point is `main.ts`; global presentation and responsive touch controls live in `style.css`.

The first environment slice establishes the Three.js scene, first-person camera, desktop and touch movement, basic wall collision, room labels and proximity-based object inspection.

Planned modules as the game grows:
- `engine/` — runtime, time, navigation and persistence.
- `systems/` — NPC schedules, relationships, economy, weather and events.
- `story/` — chapter content and authored scenes.
- `characters/` — character definitions and dialogue data.
- `world/` — locations, map and world data.
- `ui/` — screens, components and interaction presentation.

Keep authored story/world data separate from simulation mechanics wherever practical.
