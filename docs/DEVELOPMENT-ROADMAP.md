# Development Roadmap

Build a coherent, polished character-driven visual novel rather than many disconnected features. All production work is created specifically for this repository.

## Phase 0 — Foundation
- [x] Create the private remaster repository.
- [x] Establish the independent clean-slate project.
- [x] Choose Android-first, offline-capable delivery.
- [x] Choose 2D visual novel presentation.
- [x] Establish Vite and TypeScript application foundation.

## Phase 1 — First playable visual-novel slice
- [x] Replace the 3D greybox with a 2D VN shell.
- [x] Add title screen, dialogue panel and scene presentation.
- [x] Add branching choices and dialogue history.
- [x] Add local save/continue and basic text-size settings.
- [x] Verify production build, TypeScript checks and automated tests in CI.
- [ ] Review the first slice on a real Android-sized screen.
- [ ] Replace temporary scene placeholders with approved art.

## Phase 2 — Story and presentation foundation
- [x] Organize dialogue and branching story data into chapter files.
- [ ] Establish character portrait, expression and pose system.
- [ ] Establish illustrated background and time/weather variants.
- [ ] Add music, ambient sound and subtle transitions.
- [ ] Add a reusable code-driven cutscene system: represent a cutscene as an ordered list of timed steps (background, character, movement, camera zoom, fade, rain/ambient effect, text and wait); support a visible Skip control; and ensure skipping applies the same final scene/game state as letting the sequence finish. Prove the system with one short arrival cutscene. Keep it asset-agnostic so placeholder layers can be used until the later art phase.
- [x] Add versioned local save data, migration support and autosave.

## Phase 3 — Relationship and life-simulation layer
- [x] Relationship dimensions and event flags, with progression logic extracted into independently tested pure functions.
- [x] First authored routine layer: weekday/time windows, established off-screen availability, school-pickup constraints and scene-specific presence for the Saturday community project.
- [x] Connect routine locations to the town map so the LIFE panel and map share one source of truth for neighbour presence.
- [x] Economy rules foundation: validated wallet balances, Ravi Stores catalogue, purchases, inventory counts, income entries and a bounded transaction ledger (integration into the playable shop UI remains a separate task).
- [x] First phone layer: neighbourhood group messages and met-character contacts unlock from authored story flags, with persistent read state and save migration.
- [ ] Calendar and scheduled reminders when authored events need them.
- [x] Persistent player bag with saved item quantities, wallet balance and newest-first transaction history.
- [x] First enterable town location: Ravi Stores, with shelf browsing, product details, shopkeeper dialogue and saved discoveries.
- [x] Add an enterable tea stall with regulars, owner interactions, a small menu, wallet checks and persistent purchase history.
- [ ] Add other location-specific interaction scenes.
- [x] Relationship-gated dialogue choices with threshold checks and authored payoff scenes.
- [x] Broader meaningful choices with continuity and consequences: Saturday volunteer contributions now shape relationship dimensions and unlock distinct Sunday family conversations.
- [ ] Chapter state and save recovery tests.

## Phase 4 — Chapter 1
- [ ] Complete the arrival and settling-in sequence.
- [ ] Introduce the grandparents and neighbourhood naturally.
- [ ] Introduce neighbours gradually.
- [ ] Build recurring scenes, events and relationship arcs.
- [ ] Complete a full chapter playthrough and continuity review.

## Phase 5 — Polish and validation
- [ ] Approve consistent character identities and art.
- [ ] Dialogue and localization review.
- [ ] Android readability and touch UX pass.
- [ ] Offline and save interruption testing.
- [ ] Performance, memory and accessibility review.
- [ ] Verify install and play on a real device.


## Working rule
A phase is complete only when its result has been reviewed and works in the game. Keep scope intentional: story and character quality over feature count.
