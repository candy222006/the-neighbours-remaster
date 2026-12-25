# Game source

The application entry point is main.ts; responsive visual-novel presentation lives in style.css.

## Current playable foundation

- Title screen, opening story, dialogue, branching choices, history, settings, local save/continue and autosave.
- First-person Candy POV and illustrated CSS scene compositions.
- Daily-life loop with time periods, authored NPC schedules, calendar, weather, travel, wallet, inventory and journal.
- Enterable Ravi Stores and tea-stall interiors.
- Enterable bakery with a scheduled baker and order/collection flow.
- Enterable pharmacy with a scheduled pharmacist, general product information and bag purchases.
- Four-room home explorer with object hotspots and contextual actions.
- Phone app shell with group/private messages, neighbourhood feed, reactions and contacts.
- Computer desktop with project tasks, offline browser articles, local files and games entry point.
- First integrated skippable arrival cinematic.

## Shared systems

- world/places.ts — typed town destination registry and access classification.
- world/interactions.ts — pure contextual-action validation and atomic state effects. Existing screens are not yet all migrated to it.
- world/home-rooms.ts — authored home rooms, hotspots and contextual action definitions.
- world/computer.ts — offline desktop tasks, reference articles and local files.
- world/bakery.ts, world/pharmacy.ts and world/market.ts — authored product/stall catalogues.
- animation/cutscene.ts — deterministic cutscene timeline state reducer.
- animation/cutscene-player.ts — skippable playback controller; natural completion and Skip resolve to the same final state.
- animation/cutscenes.ts — authored cinematic timelines, including the integrated arrival sequence.

The complete verified roadmap and architecture/acceptance criteria live in docs/DEVELOPMENT-ROADMAP.md and docs/INTERACTIVE-WORLD-ARCHITECTURE.md.

## Still outstanding

- Full shared place/room/hotspot runtime and migration of all one-off interactions.
- More neighbourhood destinations and deeper shop/service loops.
- Phone gallery, calls, notifications, calendar and family threads.
- Computer notes editing, email, media and richer apps.
- Character movement/expression choreography, more cutscenes, ambient animation and audio.
- Approved art integration, full playtesting and Android wrapper/device validation.

Do not replace temporary art with new assets until the approved asset batch is confirmed complete.
