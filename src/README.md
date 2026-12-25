# Game source

The application entry point is main.ts; responsive visual-novel presentation lives in style.css.

## Current playable foundation

- Title screen, opening arrival sequence, dialogue and branching choices.
- Illustrated CSS scene compositions as temporary art placeholders.
- Dialogue history, text-size settings, local save/continue and autosave.
- Relationship, story progression, daily schedule, calendar, weather and economy modules.
- Enterable first-version Ravi Stores and tea-stall interiors.
- First phone layer with neighbourhood group messages and unlocked contacts.

## Shared systems under development

- world/interactions.ts — pure contextual-action validation and atomic state effects. It supports requirements, time/money costs, inventory/object state, flags and once-only actions. It is a foundation module; existing screens are not yet all migrated to it.
- animation/cutscene.ts — deterministic timeline state reducer. Natural completion and skip resolve to the same authored final state.
- animation/cutscene-player.ts — skippable playback controller with an adapter boundary for visual rendering and animation. It is not yet wired into the story renderer.

The broader implementation plan and acceptance criteria live in docs/DEVELOPMENT-ROADMAP.md and docs/INTERACTIVE-WORLD-ARCHITECTURE.md.

## Planned modules

- story/ — chapter content, dialogue, choices and authored consequences.
- characters/ — character definitions, portraits, expressions and dialogue voice.
- scenes/ — connected places, rooms, hotspots and presentation.
- world/ — schedules, time, travel, interactions and persistent simulation.
- animation/ — reusable character motion, scene transitions and cutscene playback.
- ui/ — reusable screens and interaction components.

Keep authored story content separate from interface logic and game-state systems wherever practical. Do not replace temporary art with new assets until the approved asset batch is confirmed complete.
