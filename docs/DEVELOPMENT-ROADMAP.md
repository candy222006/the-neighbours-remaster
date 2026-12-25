# Development Roadmap

This is the complete intended scope of THE NEIGHBOURS: an Android-first, offline-capable, first-person 2D life simulation with visual-novel storytelling. The player should feel present in a lived-in neighbourhood: moving between places, exploring rooms, using personal devices, meeting people in context and seeing the world respond.

## Status language

- [x] Complete first version: implemented and verified in the playable build.
- [~] Partial: a real first version exists, but it does not yet meet the full acceptance criteria.
- [ ] Not started or still outstanding.
- Art production and asset integration remain separate. Do not modify or replace user-uploaded assets until the user confirms the upload batch is complete and the asset hold is lifted.

## Verified baseline

- [x] Vite + TypeScript application foundation and browser test surface.
- [x] Android-first, offline-capable direction established; native Android wrapper is still pending.
- [x] First-person Candy POV and chapter/story data separation.
- [x] Title screen, dialogue, branching choices, history, settings, local save/continue and autosave.
- [x] Relationship dimensions, story flags, memories and authored consequences.
- [x] Daily-life loop with four day periods, authored NPC schedules, weather/calendar and travel between registered destinations.
- [x] Persistent wallet, inventory and transaction ledger.
- [x] Shared typed registry for town destinations and background mapping.
- [x] First enterable Ravi Stores and tea-stall interiors.
- [x] Enterable Kavya’s Bakery with a scheduled baker, product menu, wallet-checked order, time advance and persistent collection.
- [x] Enterable Sahana Pharmacy with a scheduled pharmacist, general product information, wallet-checked purchases and bag inventory updates.
- [x] Interactive open-air morning market with two scheduled vendors, six produce/spice products, vendor dialogue and persistent bag purchases.
- [~] Home explorers for the grandparents’ house (four rooms) and Ananya’s home (six rooms), with touch hotspots, object descriptions, journal discoveries and time-advancing actions. Connected-room movement, household-member interactions and deeper home simulation remain outstanding.
- [~] Phone app shell with group messages, private neighbour threads, reply choices, neighbourhood feed, saved reactions and contacts. Gallery, calls, notifications, calendar and family threads remain outstanding.
- [~] Bedroom computer desktop with project tasks, offline browser articles, local files and a games entry point. Notes editing, email, media player and a richer desktop ecosystem remain outstanding.
- [x] Deterministic cutscene state engine and skippable playback controller.
- [x] First integrated arrival cinematic with captions, ambient presentation, camera drift, Skip/Escape and reduced-motion handling.
- [x] Week One story expansion merged to main in PR #2.
- [ ] Timed representative playthrough and continuity review. Word-count estimates are not a substitute for playtesting.

## Phase 1 — Interaction and world architecture

**Goal:** replace one-off location screens with reusable systems that support a coherent, explorable world.

- [x] Centralise the current town destinations in a typed location registry with access classification and background lookup.
- [x] Add a pure contextual-action engine with requirements, costs, effects, repeat policies and atomic validation tests.
- [~] Use room-specific hotspots and actions in the home explorer.
- [ ] Migrate the existing shop, tea stall, bakery, pharmacy and personal-device actions onto shared interaction definitions where this reduces duplicated logic.
- [ ] Define a general place/room/scene model with stable IDs, parent-child relationships, exits, entry requirements and presentation keys.
- [ ] Make map, travel, scene presentation, NPC presence and place availability consume one source of truth.
- [ ] Add common interaction feedback and accessibility behavior across every location.
- [ ] Add save/load and migration tests for all persistent interaction outcomes.

**Acceptance:** places can be entered, explored, interacted with, exited and revisited without bespoke duplicated state logic. Failed actions never partially charge money, advance time or apply effects.

## Phase 2 — Home and personal spaces

**Goal:** make the grandparents’ house feel like a place Candy actually lives in.

- [~] First room explorer: living room, kitchen, veranda and Candy’s bedroom.
- [~] First object interactions: family photograph, radio, window, kitchen shelf, kettle, counter, veranda chair, jasmine plant, desk, bed, phone and wardrobe.
- [ ] Expand the house to include entrance, dining area, garden and other useful spaces.
- [ ] Replace the current room navigation with clear connected-room/doorway movement while preserving touch accessibility.
- [ ] Add meaningful interactions with Ajja and Ajji inside rooms based on their schedules and activities.
- [ ] Add persistent room changes, keepsakes and room customisation where appropriate.
- [~] Bedroom desk opens the in-world computer; bedroom phone opens the phone interface.
- [ ] Expand rest/sleep behavior and connect it to day transitions and household continuity.
- [ ] Add more room-specific actions, objects and time-sensitive details.

**Acceptance:** the player can move room-to-room, inspect and use multiple objects, encounter household members and return later to see meaningful persistent changes.

## Phase 3 — Neighbourhood and enterable destinations

**Goal:** every major destination should offer a believable activity loop, not just a decorative background and an ENTER button.

- [x] Ravi Stores — shelves, products, shopkeeper interaction and purchase flow.
- [x] Old Junction tea stall — menu, owner/regular interactions, ordering and seating interaction.
- [x] Kavya’s Bakery — product browsing, staff interaction, purchase, waiting/time advance and collection.
- [x] Sahana Pharmacy — everyday essentials, pharmacist questions, wallet-checked purchases and inventory updates.
- [ ] Improve bakery with eat-in/take-away choices, seating, customer presence, stock and repeat-visit callbacks.
- [ ] Improve pharmacy with stock/availability, more useful everyday product interactions and repeat visits.
- [x] Build the morning market as an interactive set of vendors and stalls with produce/spice stalls, scheduled vendors and bag purchases.
- [ ] Add a café/eatery and other story-relevant destinations.
- [~] Ananya’s home is enterable when she is available, with six distinct first-version rooms: living room, dining area, kitchen, design workroom, children’s room and garden. Interactions currently focus on observation and brief time use; character/family interactions and persistent household changes remain outstanding.
- [ ] Add the remaining neighbour homes as distinct, enterable places after their household canon and schedules are established.
- [ ] Add more public spaces and meaningful outdoor interactions at the square, park and lakeside.
- [ ] Make opening hours, stock, prices, crowd levels and NPC presence respond to day and time.
- [ ] Ensure each new destination has a distinct activity loop, staff/regulars and a reason to revisit.

**Acceptance:** each released destination has multiple meaningful actions, persistent outcomes, time-aware availability and a reason to return.

## Phase 4 — Phone and computer ecosystems

**Goal:** devices are interactive places within the game, not static menus or narrative placeholders.

### Phone
- [~] App navigation shell with Messages, Private, Neighbourhood and Contacts.
- [x] Neighbourhood group messages with persistent read state.
- [x] Private neighbour threads with authored reply choices and saved history/journal outcomes.
- [x] Neighbourhood feed with story-unlocked posts and persistent likes.
- [ ] Full home screen, notification centre and actionable notification history.
- [ ] Family message threads and richer private conversation history.
- [ ] Gallery with discovered/taken photographs and captions.
- [ ] Calls and authored video-call experiences with call history.
- [ ] Calendar, reminders and event notifications.
- [ ] More utility apps, settings and media features when they have real interactions.
- [ ] Keep message, event and contact availability consistent with story/world progression.

### Computer
- [~] In-world desktop opened from Candy’s bedroom.
- [x] Projects workspace with saved task completion.
- [x] Offline browser with authored reference articles and read-state progression.
- [x] Local files with story-unlocked documents.
- [~] Games entry point reuses the current gaming activity flow.
- [ ] Editable notes and personal documents.
- [ ] Email/messaging, richer file management and a proper personal-project workspace.
- [ ] Media player and more substantial game activities.
- [ ] Share relevant fictional content between computer and phone where it makes narrative sense.

**Acceptance:** device activity can be entered and exited, state persists, content evolves over time, and important messages/events/files can be revisited.

## Phase 5 — Character presentation, animation and cutscenes

**Goal:** scenes feel directed and alive while remaining deterministic, skippable and performant on Android.

- [x] Deterministic cutscene timeline state reducer.
- [x] Skippable playback controller; natural completion and Skip resolve to the same final state.
- [x] First integrated arrival cinematic with captions, ambience, camera drift, Skip/Escape and reduced-motion handling.
- [~] Existing character portraits, expression/pose data, natural blinking and entrance motion foundations.
- [ ] Reusable character staging: identity, expression, pose, position, layering and entrance/exit.
- [ ] Expression and pose changes triggered by dialogue, context and character state.
- [ ] Subtle idle animation: blinking, breathing, posture shifts and contextual gestures where assets support them.
- [ ] Scene staging for multiple characters and foreground/background layers.
- [ ] Character movement and camera/framing choreography in representative social cutscenes.
- [ ] Ambient animation for rain, wind, steam, foliage, lighting and time-of-day changes.
- [ ] Audio system for music, ambience, dialogue cues and UI feedback, with volume controls and missing-asset handling.
- [ ] Reduced-motion and mute settings applied consistently.

**Acceptance:** an arrival sequence and representative social scene work end-to-end, can be skipped safely, and remain smooth at Android target sizes.

## Phase 6 — Living-world simulation and continuity

- [~] Shared daily periods, travel, authored NPC schedules, weather/calendar and location presence.
- [ ] Unify time, room/place availability, travel, schedules and event scheduling.
- [ ] Make NPCs perform authored activities independently of the player’s current scene.
- [ ] Add contextual encounters, recurring routines and revisits with memory.
- [ ] Connect devices, shops, household spaces, journal, economy and story progression.
- [ ] Add calendar reminders and event invitations when authored content needs them.
- [ ] Ensure consequences are visible later through dialogue, availability, messages, inventory, journal or world state.
- [ ] Add robust save migration and recovery tests for every new persistent system.

**Acceptance:** the same day and world state are respected across map, rooms, scenes, devices, shops, schedules, story and save/load.

## Phase 7 — Story, content and balance

- [x] Week One story expansion merged.
- [ ] Playtest Week One from a clean save and from a migrated save; record actual duration, dead ends, repetition and missed context.
- [ ] Fix continuity and pacing issues found in playtesting rather than adding words to meet an estimate.
- [ ] Expand later weeks in response to working systems and character arcs.
- [ ] Preserve equal narrative importance for Ananya, Meera and Devika; keep their lives distinct and grounded.
- [ ] Review natural Kannada-English code-switching, character voice and localization consistency.

## Phase 8 — Art integration and audiovisual polish

- [ ] Resume asset integration only when the user confirms the upload batch is complete and the asset hold is lifted.
- [ ] Validate character identity consistency, scale, camera perspective and scene continuity against approved references.
- [ ] Replace temporary scene compositions and CSS environment placeholders with approved art.
- [ ] Ensure every hotspot aligns with the environment and has clear touch feedback.
- [ ] Add sound and visual effects with performance budgets and fallback behavior.
- [ ] Review typography, hierarchy, spacing, transitions, empty states and error states across every screen.

## Phase 9 — Android delivery and release validation

- [ ] Create and verify the Android wrapper/WebView host.
- [ ] Verify offline launch, local asset loading, back-button behavior, safe areas, orientation and persistent saves.
- [ ] Test interruptions: backgrounding, app termination, low storage and interrupted saves.
- [ ] Check touch target sizes, text scaling, contrast, reduced motion and accessibility labels.
- [ ] Profile startup, memory, animation and scene transitions on a real Android device.
- [ ] Produce a release APK/AAB and verify installation and a complete playthrough on device.
- [ ] Record known limitations; do not mark release-ready based only on browser build or CI.

## Working rules

1. Build shared systems before multiplying content that depends on them.
2. A feature is not complete because a button or mock screen exists; its interaction, persistence and consequences must work.
3. Do not sacrifice the broader life-simulation vision to make a narrow milestone look finished.
4. Do not claim real-device performance, playtime or Android readiness without direct verification.
5. Keep story, simulation, UI and content data separated where practical.
6. Keep the project offline-capable and asset-agnostic until approved assets are ready.
7. Finish a coherent vertical slice, test it, then expand it. Prefer a few rich systems over many hollow menus.
