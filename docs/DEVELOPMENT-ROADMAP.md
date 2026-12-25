# Development Roadmap

This roadmap describes the complete intended game, not just the current playable slice. The project is an Android-first, offline-capable, first-person 2D life simulation with visual-novel storytelling. The player should feel present in a lived-in neighbourhood: moving between places, inspecting rooms and objects, using personal devices, meeting people in context, and seeing the world respond.

**Status language**
- **Complete** means implemented and verified in the playable build.
- **Partial** means a first version exists but does not yet meet the acceptance criteria.
- **Not started** means no meaningful playable implementation exists.
- Art production remains separate from asset integration; do not modify or replace user-uploaded assets without explicit permission.

## Verified baseline

- [x] Vite + TypeScript application foundation and browser test surface.
- [x] Android-first, offline-capable direction established; native Android wrapper is still pending.
- [x] First-person Candy POV and chapter/story data separation.
- [x] Title screen, dialogue, branching choices, history, settings, local save/continue and autosave.
- [x] Relationship dimensions, story flags, memories and authored consequences.
- [x] First daily-life loop with four day periods, authored NPC schedules, weather/calendar and travel between currently authored map locations.
- [x] Persistent wallet, inventory and transaction ledger.
- [x] First enterable Ravi Stores interior with shelf browsing, item inspection, purchase flow and shopkeeper interaction.
- [x] First enterable tea-stall interior with menu, owner/regular interactions and purchase flow.
- [x] First phone layer: neighbourhood group messages, contacts unlocked through story progression and persistent read state.
- [x] Week One story expansion merged to main in PR #2. Its automated validation, type-check and production build passed.
- [ ] Timed representative playthrough and continuity review. Word-count estimates are not a substitute for playtesting.

## Phase 1 — Interaction and world architecture

**Goal:** replace one-off location screens with reusable systems that support a coherent, explorable world.

- [ ] Audit existing scene, map, location, interaction, modal, save and time systems; record the actual source of truth for each.
- [ ] Define a shared place/room/scene model with stable IDs, descriptions, availability, entry/exit, background presentation and discoverability.
- [ ] Define reusable hotspots and contextual actions: inspect, use, take, buy, talk, sit, open, close, enter and leave, as appropriate.
- [ ] Support action requirements and outcomes: time cost, wallet/inventory changes, story flags, relationship effects, journal entries and follow-up availability.
- [ ] Ensure the same location state is used by map, travel, scene presentation, NPC presence and save data.
- [ ] Add interaction focus/selection feedback that works with touch, keyboard and screen readers; avoid permanently cluttering the art with hotspot labels.
- [ ] Add tests for invalid actions, unavailable places, repeated actions, save/load and state migration.

**Acceptance:** a place can be entered, explored, interacted with, exited and revisited without bespoke duplicated state logic. Actions have validated, persistent outcomes.

## Phase 2 — Home and personal spaces

**Goal:** make the grandparents' house feel like a place Candy actually lives in.

- [ ] Build the house as connected, enterable spaces: entrance, living room, dining area, kitchen, veranda, garden and Candy's bedroom.
- [ ] Give each room distinct objects, inspection text, contextual actions and time-sensitive details.
- [ ] Support natural household interactions with Ajja and Ajji based on their schedules and current activity.
- [ ] Make the bedroom a persistent personal hub: bed/rest, wardrobe, desk, computer, phone charging, keepsakes, window/weather and room customisation where appropriate.
- [ ] Model rest and sleep as meaningful time transitions, with sensible constraints and continuity.
- [ ] Connect room actions to inventory, journal, relationships, daily schedule and save state.

**Acceptance:** the player can move room-to-room, inspect and use multiple objects, encounter household members, and return later to see persistent changes.

## Phase 3 — Neighbourhood and enterable destinations

**Goal:** every major destination should offer a small but believable activity loop, not just a decorative background and an ENTER button.

- [x] Ravi Stores — first playable interior exists; improve its depth and integrate it with the shared place/action framework.
- [x] Old Junction tea stall — first playable interior exists; improve its depth and integrate it with the shared place/action framework.
- [ ] Bakery — browse products, talk to staff, place an order, wait, collect, sit/eat and encounter people.
- [ ] Pharmacy — browse permitted everyday essentials, ask the pharmacist general product questions, purchase items and handle stock/availability.
- [ ] Market and grocery destinations — browse stalls, compare goods, interact with vendors and make purchases.
- [ ] Additional useful destinations selected for story and neighbourhood logic: café/eatery, clinic exterior or other community places, park/square and lakeside facilities.
- [ ] Distinct interiors, service loops, staff and regulars for each destination.
- [ ] Opening hours, stock, prices, crowd levels and NPC presence respond to day and time.
- [ ] Travel and return journeys preserve context and time costs.

**Acceptance:** each released destination has multiple meaningful actions, at least one persistent outcome, time-aware availability and a reason to revisit.

## Phase 4 — Phone and computer ecosystems

**Goal:** devices are interactive places within the game, not static menus or narrative placeholders.

### Phone
- [x] Basic neighbourhood group and contact unlock layer.
- [ ] Home screen, app navigation, notification centre and persistent unread/read state.
- [ ] Private message threads with family and neighbours; replies, history and message consequences.
- [ ] Neighbourhood/social feed with authored posts, comments/reactions and time-aware updates.
- [ ] Gallery with discovered/taken story photographs and image captions.
- [ ] Contacts, call history and authored calls/video calls.
- [ ] Calendar, reminders and event notifications.
- [ ] Settings and believable utility apps; only add apps when their interactions are functional.
- [ ] Device use consumes or fits into time and respects story availability.

### Computer
- [ ] A computer desktop inside Candy's bedroom with a consistent app/window model.
- [ ] Functional personal-project workspace with saved progress.
- [ ] Browser/research experience using authored offline content.
- [ ] File manager and documents/notes.
- [ ] Media and game activities with meaningful state, not empty buttons.
- [ ] Notifications/messages where appropriate, with continuity shared with the phone.

**Acceptance:** device activity can be entered and exited, state persists, content evolves over time, and important messages/events can be revisited.

## Phase 5 — Character presentation, animation and cutscenes

**Goal:** scenes feel directed and alive while remaining deterministic, skippable and performant on Android.

- [ ] Reusable character presentation system: identity, portrait, expression, pose, position, layering and entrance/exit.
- [ ] Expression and pose changes triggered by dialogue, context and character state.
- [ ] Subtle idle animation: blinking, breathing, posture shifts and contextual gestures where assets support them.
- [ ] Scene staging for multiple characters and foreground/background layers.
- [ ] Reusable cutscene timeline with ordered steps for background, character, movement, camera/framing, fades, text, ambience and waits.
- [ ] Visible skip control; skipping must produce the same final story and world state as watching the scene.
- [ ] Ambient animation and transitions for rain, wind, steam, foliage, lighting and time-of-day changes.
- [ ] Audio system for music, ambience, dialogue cues and UI feedback, with volume controls and graceful missing-asset handling.
- [ ] Reduced-motion and mute options; avoid animation that blocks interaction or causes discomfort.

**Acceptance:** a sample arrival sequence and representative social scene work end-to-end, can be skipped safely, and remain smooth at Android target sizes.

## Phase 6 — Living-world simulation and continuity

- [ ] Unify time, travel, room/place availability, NPC schedules and event scheduling.
- [ ] Make NPCs perform authored activities independently of the player's current scene.
- [ ] Add contextual encounters, recurring routines and revisits with memory.
- [ ] Connect social devices, shops, household spaces, journal, economy and story progression.
- [ ] Add calendar reminders and event invitations when authored content needs them.
- [ ] Ensure consequences are visible later through dialogue, availability, messages, inventory, journal or world state.
- [ ] Add robust save migration and recovery tests for every new persistent system.

**Acceptance:** the same day and world state are respected across map, scenes, devices, shops, schedules, story and save/load.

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
- [ ] Replace temporary scene compositions with approved backgrounds and character assets.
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
