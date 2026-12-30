# THE NEIGHBOURS REMASTER

A contemporary, character-driven 2D visual novel set in a fictional coastal Karnataka town.

This repository is the sole home of the game. It is an independent project designed and implemented from scratch. All code, story, systems, art direction and assets created for this game belong here.

**Project continuity:** Before contributing or resuming work in a new session, read [`AGENTS.md`](AGENTS.md) and [`docs/CHATGPT-HANDOFF.md`](docs/CHATGPT-HANDOFF.md). The handoff points to the current task and must be refreshed after meaningful work.

## Principles
- Android-first, landscape-first and offline-capable. Landscape is the canonical gameplay orientation; responsive layouts must be designed and verified for horizontal phone screens.
- 2D visual novel presentation: illustrated scenes, expressive character portraits, dialogue and meaningful choices.
- Character-led storytelling and relationships that develop gradually.
- Characters have independent lives, responsibilities and boundaries.
- Cohesive art direction, readable dialogue and quality over feature count.
- No inherited implementation or assets.

## Technology
- Vite for development and production builds.
- TypeScript for story and interface logic.
- Lightweight DOM/CSS scene rendering, with Anime.js for scene choreography.
- Browser-first development; Android WebView is the intended app host.

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```bash
npm run test
npm run typecheck
npm run build
npm run preview
```


## Developer workflow tools

In a Vite development session, press **F2** during gameplay to open the reversible developer sandbox. It can jump to runtime scenes, set the in-game day/period, inspect or edit relationship dimensions, and toggle story flags. Closing it restores the original session; sandbox changes are never written to save slots or settings. The drawer is removed from production builds and CI checks for leaks.

Useful checks:

```bash
npm run lint:story-graph
npm test
npm run typecheck
npm run build
npm run verify:production-bundle
npm run assets:check
```

To regenerate the runtime asset manifest after adding/removing files, run `npm run assets:manifest`. To convert one approved raster file, run `npm run assets:webp -- path/to/source.png` (requires `cwebp`); source files are never overwritten. See [the development workflow](docs/DEVELOPMENT-WORKFLOW.md) and [Android smoke-test gate](android/WEBVIEW-SMOKE-TEST.md).

## Current implementation

The playable story follows Candy's first week in town, Monday through Sunday. Chapter One is a self-contained seven-day arc; Chapter Two begins only after Chapter One is complete. Its current systems include:

- Branching dialogue, conditional choices, persistent relationship dimensions, memories and event flags.
- A four-period daily loop (morning, afternoon, evening and night), with time-cost activities, place access and authored NPC schedules.
- Five independent local save slots, autosave, migration from older save formats and per-slot read-text tracking.
- Adjustable dialogue speed and automatic skipping of previously read passages while preserving choice scenes.
- A calendar, seasonal in-game weather, recurring town festivals with playable activities and a persistent journal.
- Personal activities for Candy: computer time, gaming, cooking, walks and calls with family. Amma and Nandini are present from Day One through daily authored messages, saved replies and direct calls, with optional multi-week stories layered on top.
- Phone contacts, private/group neighbourhood messages, a neighbourhood feed, calendar, notifications, camera/gallery memories and a first My Plans invitation tracker.
- A town map and LIFE panel that share authored neighbour-presence data, with schedule-gated visits to five enterable neighbour homes and a separate grandparents’ home explorer.
- Optional multi-stage stories for Ananya, Meera, Devika, the four younger neighbours, both grandparents and immediate-family members Lakshmi and Nandini; Raghav and Arjun remain supporting family roles.
- The first Chapter Two content is now playable: a two-stage shared-square thread, optional Deepa and Kiran scenes at the Shetty home, an optional Ajji veranda scene, Meera's photo-essay sequence decision, Devika's plain-language agreement, Kabir's model-town scene and Rohan's game-night scene. Household choices feed conditional callbacks into the shared-square trial; the remaining two-week chapter scenes and date-boundary close are still in development.
- Seven enterable destinations: Ravi Stores, Old Junction tea stall, Kavya's Bakery, Sahana Pharmacy, Mitra Garments, the morning market and Corner Café.
- A wallet, inventory and transaction history, plus a save-backed first-person wardrobe with three starter outfits and three purchasable complete sets at Mitra Garments.
- Optional scene observations, character presentation metadata, portrait motion and animated scene entrances.
- Reduced-motion support and an automated story/relationship/system test suite.

The calendar begins on Monday, 8 June 2026; free-roam begins on Monday, 15 June 2026. Weather is a deterministic in-game seasonal forecast, not a live weather service. Calendar, weather and journal features use native TypeScript and browser APIs; no additional library dependency was needed.

The current experience is still a story-driven prototype, not a finished life simulator. The map is a destination-based travel interface, not continuous free-roaming movement; destinations have first-version interaction loops rather than fully simulated businesses; neighbour routines are authored availability windows rather than a fully simulated world; and the economy does not yet provide a complete job or income loop.

## Validation and delivery status

The automated test suite, TypeScript checks and production build are verified in GitHub Actions. This confirms the browser build, not Android delivery.

The environmental artwork phase is deliberately deferred until the non-art game systems and Chapter One are complete. There is no verified installable Android build or real-device playtest yet. Android packaging, device UX, offline interruption testing, audio and final visual polish remain part of the roadmap.

## Documentation
- [Game design](docs/GAME-DESIGN.md)
- [World bible](docs/WORLD-BIBLE.md)
- [Character bible](docs/CHARACTER-BIBLE.md)
- [Development roadmap](docs/DEVELOPMENT-ROADMAP.md)
- [Development workflow](docs/DEVELOPMENT-WORKFLOW.md)
- [Narrative expansion tracker](docs/NARRATIVE-EXPANSION-TRACKER.md)
- [Technical decisions](docs/TECHNICAL-DECISIONS.md)
- [Art bible](art-bible/README.md)

## Structure
```text
docs/             Design, world, narrative and technical documentation
art-bible/        Approved visual references and art direction
public/           Runtime images, audio and fonts
src/              Game application and story code
android/          Android delivery notes and future wrapper plan
.github/          Automation and build workflows
tests/            Automated story and system regression tests
```
