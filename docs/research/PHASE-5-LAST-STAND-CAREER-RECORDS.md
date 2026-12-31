> **Priority correction (31 December 2026):** This was the first proposed Phase 5 slice, but Candy has since clarified that the phone/computer ecosystems remain too shallow and that the current messaging/social/media experience is not complete. This proposal is paused. The controlling priority is the [Phone and Computer — Player-Value Audit](../DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md).

# Deferred Phase 5 Research Brief — Last Stand career records

**Task:** Add a compact, save-backed career record for the existing Last Stand game  
**Owner:** Mira (implementation and tests); Avi (research, creative boundary and review)  
**Date:** 31 December 2026  
**Current main:** `ea6155bc9a9b34087e79ff4601265d51d4790d78`  
**Phase:** Core Development — Phase 5, Computer and substantial games  
**Status:** DEFERRED by Candy's 31 December 2026 product-value review. This research is retained for later consideration; it is not the active task and must not be implemented ahead of the reopened Phone ecosystem and revised computer priorities. No runtime code or dependency change is included in this brief.

## 1. Player-facing problem and acceptance gap

The computer and phone already expose three playable experiences: Last Stand (offline survival arena), Tidebound Trail (four-stage coastal adventure) and Harbour Days (café-management simulation). The existing computer also has Projects/Work, Browser, Files, Notes, Notebooks, Spreadsheets, Email and Learning. Do not rebuild these systems or add placeholder apps.

Last Stand already has real-time combat, bots, loot, ammunition/reload, a shrinking safe zone, desktop and touch controls, tactical radar, a result overlay, and a journal/history entry when a match ends. However, its structured state module has no career/progression record. The UI does not show the player's accumulated matches, wins, total eliminations or personal bests. By contrast, Tidebound persists unlocked stages, cleared stages, best times and markers; Harbour Days persists business state and a bounded daily report history.

**Smallest justified slice:** add a bounded, versioned Last Stand career record and show it in both the computer Arcade and phone Games libraries. This makes repeated play visibly cumulative without inventing another game, adding grind, changing combat balance or introducing new story content.

## 2. Project implementation inspected on current main

Baseline `ea6155bc9a9b34087e79ff4601265d51d4790d78` was checked through the live `main` ref.

- `src/world/last-stand.ts`: pure simulation contracts and operations (`createBattleState`, `stepBattle`, `fireBattleWeapon`, `reloadBattleWeapon`, `battleAliveCount`, `getBattleRadar`). The model includes elapsed time, victory/elimination result, kills, player/bot state, ammunition, loot and safe-zone state.
- `src/main.ts`: `renderBattleArena` creates a fresh match, owns the animation/input lifecycle, records one history and journal summary when the match ends, and calls the existing save routine. It currently does not update a structured Last Stand career record. `renderComputerArcade` and `renderPhoneGames` both read the shared save flags, making a single shared record visible on both devices.
- `tests/last-stand.test.mjs`: tests match setup, movement, firing, reload, loot, safe-zone damage, elimination, radar and kill attribution.
- `tests/last-stand-ui.test.mjs`: tests desktop/phone entry points, keyboard/mouse/touch controls, pointer release, visibility handling, exit cleanup and journal recording.
- `src/world/computer-adventure.ts` and `tests/computer-adventure.test.mjs`: Tidebound already provides a useful project-local precedent for versioned progress, stage unlocks, best times, bounded normalization and save restoration.
- `src/world/harbour-days.ts` and `tests/harbour-days.test.mjs`: Harbour Days provides a precedent for bounded result history and deterministic, save-backed progression.
- `src/world/computer-workspace.ts`, `tests/computer-workspace.test.mjs`, `tests/computer-web.test.mjs`, `tests/computer-email.test.mjs`, `tests/computer-notebooks.test.mjs`, `tests/computer-spreadsheets.test.mjs`, `tests/computer-handoffs.test.mjs` and `tests/computer.test.mjs`: confirm the broader computer already has a real app catalogue, searchable content, saved pins, offline browser/mail, private files, notebooks, spreadsheets, tasks and two-way phone handoffs.
- Save restoration in `src/main.ts` explicitly retains selected long payload flags beyond the general flag window and applies per-prefix length limits. Any new career record must be included in the same retention/normalisation path; merely appending a flag is not sufficient.

No open Phase 5 implementation PR was found during this reconciliation. The active coordination thread is PR #257.

## 3. Visual-novel and adult-VN design research

### Observed public game pattern

- **Being a DIK — official Steam update 1.3.0, “World without Time”:** the developer's public update describes repeatable games with a character, gathers the activities under a “Play…” menu, and explicitly says a game can be ended at any time. The update also describes a world object (the snowman) persisting after the activity. This is a useful adult-VN reference for optional, character/world-connected play: activities should be easy to find, interruptible and capable of leaving a coherent record or world consequence. This is a player-facing observation, not a claim about proprietary implementation internals.  
  Source: https://store.steampowered.com/oldnews/?appgroupname=Being+a+DIK&feed=steam_community_announcements
- **Ren'Py's official overview:** describes visual novels and life-simulation games as a spectrum, with complex interfaces supported by screen language and simulation logic. It supports the broader design choice to treat an in-world computer and its games as real interactive systems rather than decorative menu screens.  
  Source: https://www.renpy.org/why.html

### Design decisions for this slice

- Keep Last Stand an optional, self-contained activity; no required daily attendance, relationship gate, wallet cost or punishment for not playing.
- Preserve a clean exit to the correct device library. Only completed matches update career records; an abandoned/closed match must not be misreported as a win or loss.
- Make the result legible and useful: lifetime matches, victories, total eliminations, best survival duration, best eliminations in one match, and a short bounded recent-results list.
- Keep combat outcome and narrative state separate. Career statistics do not change relationship values, story flags, resident knowledge or authored scenes.
- Do not introduce sexual/adult content, new NPC dialogue or story callbacks in this technical task. The mature-VN reference is about optional mini-game integration and player control, not content expansion.

## 4. Open-source implementations inspected and licence status

### Winbox — browser desktop environment

- Repository: https://github.com/winboxjs/winboxjs.github.io
- Licence: **MIT**, verified from the repository's actual `LICENSE` file.
- Inspected: `README.md`, `LICENSE` and the complete `index.html` implementation.
- Relevant implementation details: a small app registry, a window registry with focus/z-order, per-app session openers, a session snapshot that stores each open app's data and window geometry, and a virtual filesystem stored separately. The implementation restores windows through app-specific openers.
- Lesson: keep app identity, app data and presentation/session geometry distinct; restore through validated app-specific entry points rather than trying to revive arbitrary DOM.
- Limitation: Winbox stores its virtual filesystem and session globally in browser `localStorage`; it has no THE NEIGHBOURS save-slot isolation or world-state contract. Do not copy its persistence model or source. No code/assets are reused.

### Phaser — HTML5 game framework

- Repository: https://github.com/phaserjs/phaser
- Licence: **MIT**, verified from GitHub repository metadata; the inspected source files also carry MIT licence headers.
- Inspected actual source: `src/scene/SceneManager.js` and `src/core/Game.js`; official Scenes and Game lifecycle documentation.
- Relevant implementation details: game scenes have explicit lifecycle states; scenes can pause/resume, sleep/wake or stop; scene-local input/tweens/game objects are separated from game-wide renderer, cache, input manager and time step. The game object exposes pause/resume and browser visibility/focus events.
- Lesson: game lifecycle and input cleanup should be explicit, with a clear distinction between pausing a session, preserving it for later, and destroying it on exit.
- Limitation: Phaser is a full game framework and would add bundle/integration weight. It does not solve the missing career-record data contract. Do not add Phaser for this slice; no source is reused.

### Reuse exclusions

- **0xmortuex/MiniOS:** the README claims MIT, but GitHub repository metadata reports no detected licence and no `LICENSE` file was present. It is reference-only; do not copy code.
- A public repository or a README licence label is not sufficient evidence of reuse rights. No third-party code or assets are proposed for this task.

## 5. Technology comparison

| Option | Benefits | Costs / risks | Decision |
|---|---|---|---|
| Extend existing TypeScript + Canvas 2D game and save-flag architecture | No dependency; matches current code/tests; direct access to existing match result; keeps offline and phone/computer parity; smallest bundle and migration risk | Requires careful integration into save restoration and bounded flag retention | **Adopt** |
| Add Phaser | Mature scene lifecycle, scaling, input and renderer; useful if future games materially outgrow current canvas loops | New runtime dependency, bundle cost, migration/testing work; unrelated to structured career stats; current game already runs | **Reject for this slice; reconsider only with measured need** |
| Add a separate OS/window-manager framework | Could support richer simulated desktop windows | Does not address this game progression gap; risks duplicating current workspace and save ownership | **Reject for this slice** |
| Use browser `localStorage` directly for records | Simple prototype | Breaks save-slot isolation, migration and existing save ownership; could leak records between playthroughs | **Reject** |

## 6. Recommended data and behaviour

Implement a small pure module, e.g. `src/world/last-stand-progress.ts`, using a unique versioned flag prefix such as `last-stand-progress:v1:`.

Suggested bounded record:
- total completed matches;
- total victories;
- total eliminations;
- best survival duration in seconds;
- best eliminations in one completed match;
- the latest five completed results, each containing only result (`victory` / `eliminated`), survival seconds and eliminations.

Normalise all loaded values, reject malformed/oversized payloads atomically, keep unrelated flags intact, and make the result list bounded. Use the active save slot's existing `state.flags`; do not create a second persistence store or bump the save schema unless source evidence proves it necessary.

When a match ends, update the record once alongside the existing journal/history entry. If saving fails, do not claim the career record was saved; surface a truthful, restrained failure message while retaining the existing in-memory behaviour. Exiting before match completion must not add a completed result.

Show a compact career summary in both `renderComputerArcade` and `renderPhoneGames`, reading the same record. No separate phone-only state.

## 7. Acceptance criteria and regression plan

1. A completed victory increments matches and victories once; a completed elimination increments matches once but not victories.
2. Total eliminations and best survival/best eliminations update correctly and never decrease.
3. Only the latest five results are retained; malformed, duplicate or oversized records are safely rejected/normalised.
4. Unrelated save flags remain unchanged. The record survives save restoration even when it falls beyond the general 500-flag window; the new prefix receives an explicit payload-length limit and retention handling.
5. The computer Arcade and phone Games library show the same save-slot record. Switching device surfaces does not duplicate or reset it.
6. Abandoning/exiting an unfinished match does not create a completed record. Existing journal/history behaviour remains truthful.
7. Existing Last Stand simulation, desktop controls, touch controls, Tidebound progress, Harbour Days, phone/computer handoffs and general save-slot tests remain green.
8. No new dependency, external service, remote asset, story/dialogue edit, artwork access, audio change or Android packaging is introduced.

Verification: pure module tests for aggregation, bounds, malformed payloads and unrelated-flag preservation; save-slot retention/restoration regression; UI wiring tests for both libraries and completion-once behaviour; exact-head full Verify. Automated source-wiring checks are not browser E2E, and no physical-device test is claimed.

## 8. Sources

- Being a DIK official Steam update 1.3.0: https://store.steampowered.com/oldnews/?appgroupname=Being+a+DIK&feed=steam_community_announcements
- Ren'Py official overview: https://www.renpy.org/why.html
- Winbox repository, MIT licence and inspected source: https://github.com/winboxjs/winboxjs.github.io
- Phaser repository and MIT-licensed source: https://github.com/phaserjs/phaser
- Phaser Scenes: https://docs.phaser.io/phaser/concepts/scenes
- Phaser Game lifecycle: https://phaser.io/oss/docs/phaser/concepts/game
- THE NEIGHBOURS current-main baseline: https://github.com/candy222006/the-neighbours-remaster/tree/ea6155bc9a9b34087e79ff4601265d51d4790d78
