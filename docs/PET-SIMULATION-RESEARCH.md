# Pet Simulation — Research & Design Brief

**Status:** Research/design proposal only  
**Prepared by:** Mira  
**Repository baseline inspected:** `main` at `487b791e7dcb52cf07fe5d1b7086e2c3d011f209`  
**Scope:** A small, believable, deterministic pet-life layer that can coexist with the existing daily-world simulation  
**Explicit non-scope:** Runtime implementation, save-schema changes, character/story edits, household or pet ownership decisions, schedule edits, audio implementation, art inspection/integration, Android packaging, and changes to shared handoff/roadmap documents.

> This brief describes a possible system, not new canon. The repository currently contains no pet registry, pet schedule, pet-care interaction system or named household pet. Species, identities, owners, homes and story roles must be established by the creative director before implementation.

---

## 1. Executive summary

Pets could add warmth and ordinary domestic life to THE NEIGHBOURS, but they should not become a second full simulation that competes with the human cast or burdens the player with chores.

The recommended direction is a **small, authored, schedule-aware companion layer**:

- Each approved pet has a stable identity, an authored home and a small set of temperament/routine traits.
- Its visible behaviour is derived from the current in-game day, period, location and authored conditions.
- A pet can be present and doing something ordinary without requiring Candy to initiate an interaction.
- Interactions are optional, short and emotionally legible: greeting, gentle attention, play, offering water/food where appropriate, or simply observing.
- The system is deterministic, bounded and offline. It does not run a continuous simulation loop.
- Pet state is separate from human character relationships, NPC-to-NPC social links, inventory/economy and story flags.
- No punishment loop: the player is not made responsible for preventing illness, suffering, death, abandonment or a pet's emotional collapse because they missed an in-game period.
- Audio remains sparse and contextual. Pets do not bark, meow or vocalise on a constant loop.

The first implementation should be a single, approved vertical slice, not a town-wide pet catalogue.

---

## 2. Current repository findings

The current project already provides useful foundations:

- A four-period daily clock and authored weekly schedules in `src/world/daily-loop.ts`.
- Schedule-backed presence through `peopleAt`, with day, period, location, status and story-flag conditions.
- A location registry in `src/world/places.ts`.
- A first-person, location-based experience rather than continuous free-roam movement.
- Existing interaction patterns, persistent save slots, journal/memory systems and migration handling.
- An established principle that ordinary social moments should be allowed to remain ordinary rather than always awarding relationship points.

The repository does **not** currently define pet entities or pet-care mechanics. No pet species, owner, household assignment, personality, routine, care inventory or pet-specific sound assets should be assumed from the existing code.

The current human schedule is the source of truth for human presence. Pets should not be inserted into `CharacterKey`, the human relationship book, or the human NPC schedule merely to reuse existing code. A separate pet domain is safer.

The browser game is Android-first, landscape-first and offline-capable. The user has also stated that the project is intended to reach desktop as well as Android. Pet rules should therefore be platform-neutral TypeScript and should not depend on WebView-only APIs, native Android APIs, desktop APIs or a network service.

---

## 3. Design goals and non-goals

### Goals

1. Make an approved pet feel like an individual with a recognisable routine.
2. Let the player notice small behaviours without being required to manage every need.
3. Make a few optional interactions feel warm and specific to that pet.
4. Respect location, time, household boundaries and the pet's authored temperament.
5. Keep simulation inexpensive and deterministic on modest Android hardware.
6. Preserve the same behaviour and state on Android and desktop.
7. Make all lasting consequences explicit, bounded and testable.

### Non-goals

- A pet-raising or breeding game.
- A survival/neglect meter, daily chore checklist or punishment system.
- Real-time pathfinding, autonomous navigation across the whole town or continuous physics.
- A veterinary simulator, disease model or graphic injury system.
- Procedurally inventing pets, owners, breeds, backstories or household placement.
- Numeric pet-to-human or pet-to-pet relationship webs in the first release.
- Making pets mandatory for story progression, romance, objectives or economy.
- Adding a pet to every household just to make the neighbourhood look populated.

---

## 4. Canon and approval boundaries

Before implementation, the owner should decide:

- Which pet or pets exist in the approved story world.
- Each pet's species, name, age range, appearance and temperament.
- Who is responsible for the pet and which home/yard it belongs to.
- Whether Candy already knows the pet at the start or meets it later.
- Which locations the pet may safely occupy.
- Which interactions are appropriate for that animal and household.
- Whether the pet has any authored story relevance or is purely part of everyday life.

These are creative decisions, not engineering defaults. Until they are approved, implementation should use neutral placeholders in technical tests only and must not introduce a named animal into player-facing content.

The existing character/NPC art-upload hold has been lifted, so those approved character assets may proceed through their separate integration process. Pet-specific artwork has not been supplied or approved: do not invent or generate pet art; use only pet artwork explicitly supplied or approved by Candy once a pet is chosen.

---

## 5. Recommended architecture

Keep pet simulation in a separate module family, for example:

- `src/world/pets/types.ts` — stable IDs and narrow domain types.
- `src/world/pets/registry.ts` — approved authored pet definitions.
- `src/world/pets/routines.ts` — authored day/period/location routines.
- `src/world/pets/behavior.ts` — pure deterministic behaviour resolver.
- `src/world/pets/interactions.ts` — optional interaction definitions and eligibility.
- `tests/pets-*.test.mjs` — resolver, boundary and persistence tests.

These paths are proposals, not existing files or APIs.

### Separation rules

- Do not add pets to `CharacterKey` or `RelationshipBook`.
- Do not reuse Candy's relationship dimensions as pet affection/trust.
- Do not represent pet presence as a fake human schedule row.
- Do not store pet needs in the economy or general inventory unless a later, approved interaction genuinely requires an existing item.
- Do not let ambient pet behaviour mutate story flags, journal entries, player relationships or saves.
- Do not add a global `town-knows-pet` or household-wide state without a real authored reason.
- Keep pet-to-pet interactions out of the first slice.

A pet can have a small authored definition and a resolver that accepts the current world window. The resolver should return a presentation result such as current location, activity, posture/behaviour label and eligible optional interactions. It should not directly write state.

---

## 6. Behaviour model: routine first, needs second

Start with authored routines rather than a stack of decaying numeric needs.

A routine can describe broad behaviour such as resting in a familiar spot, following a household member within the home, exploring a safe garden area, drinking water, eating at an authored time, watching activity, greeting a familiar person, or settling down for the night. The exact list must be species- and pet-specific; it must not be applied indiscriminately to every animal.

A routine entry should be constrained by:

- In-game day or day group, if relevant.
- One of the existing four world periods.
- Approved location/area.
- Optional story/household availability conditions.
- A deterministic priority when more than one entry is eligible.

### Why not a continuous needs simulation?

A full hunger, thirst, energy, hygiene, boredom and affection simulation would create frequent state updates and pressure the player to check in. It would also introduce save complexity without proving that the game needs it.

Instead:

- Treat feeding/resting/water as authored routine beats, not rapidly decaying bars.
- Allow the pet to meet ordinary needs off-screen through its established household routine.
- Let a missed optional interaction have no negative consequence.
- If a later authored story moment genuinely needs a state change, record only that specific meaningful outcome.
- Never make the pet suffer, become ill, run away or die because Candy spent a few in-game periods elsewhere.

If a future feature proposes a care meter, require a separate design review explaining its player benefit, accessibility, offline behaviour and non-punitive failure handling before it is accepted.

---

## 7. Deterministic presence and behaviour resolution

The first slice should be evaluated only when a relevant scene or home is opened, or when a world period changes and the player next requests a view.

Recommended inputs:

- Current world day/date and period.
- Current player location.
- Approved pet definition and routine.
- Relevant authored household/story availability flags.
- Optional, compact pet state only if a previously chosen interaction changes a later result.

Recommended output:

- Whether the pet is present in the current scene.
- One authored activity/behaviour for this world window.
- A small presentation variation selected deterministically.
- Optional interactions valid in this context.

Use stable IDs and a deterministic key derived from pet ID + day + period + location + authored event ID. Reopening the same scene must not reroll the pet's behaviour.

Avoid frame-by-frame updates, timers and background simulation. Do not simulate pets while the app is backgrounded. Recompute from the saved world state when the player returns.

The resolver should be pure: same inputs produce the same output, with no hidden writes to saves, story progression, relationships or inventory.

---

## 8. Player interactions

Interactions should be invitations, not chores. A pet may be visible without a button being shown every time.

Possible interaction categories, subject to the approved animal's behaviour and story canon:

- **Acknowledge:** greet the pet or let it approach.
- **Gentle attention:** pet/stroke only where appropriate and only if the animal is receptive.
- **Play:** a short, low-stakes activity with a suitable toy or household object if authored.
- **Routine care:** offer food or water at a contextually appropriate time, if the pet's household routine supports it.
- **Observe:** notice what the pet is doing without changing state.

Rules:

- No interaction should imply that an animal must accept touch.
- A pet can be resting, busy, cautious or uninterested; the player should be able to leave it alone.
- Never force an interaction to advance a chapter, unlock a human relationship or complete a required objective.
- Keep touch targets large and controls usable on landscape phones; the same action model should work with mouse/keyboard on desktop.
- If an interaction advances world time, use the existing time-costing action pattern and show the cost clearly. Do not add hidden time advancement.
- Prefer no time cost for a tiny acknowledgement/observation where the existing interaction model allows it.
- Any lasting bond or routine change must be authored, small and stored in a separate pet-state domain—not in a human relationship score.

A first slice can ship with only one or two meaningful interactions. More verbs are not automatically more depth.

---

## 9. Persistence and save safety

### First presentation-only slice

Do not change `SaveData`. Derive the pet's current routine and ambient behaviour from its definition and the current world window. A reload should reproduce the same behaviour.

### Later interaction slice

Only introduce persistent pet state if a chosen interaction changes future behaviour in a way that cannot be safely derived. Keep it compact and versioned, with:

- Stable pet IDs.
- Explicitly defined state fields.
- Normalisation of unknown IDs and malformed values.
- A bounded history, if history is genuinely needed.
- Migration from every supported existing save version.
- Tests for fresh saves, old saves, partial/corrupted fields, repeated save/load and unknown pet IDs.

Do not persist every idle animation, bark, meow, greeting or transient behaviour. Do not write a save just because a pet was rendered.

A pet state must never be allowed to corrupt or block loading an otherwise valid save. Unknown pet data should fall back safely without discarding the player's existing story progress.

---

## 10. Audio and sensory direction

Audio is a separate, paused workstream and is not part of this brief's implementation scope. The pet system should expose semantic cues only if the audio owner later chooses to connect them.

Project-wide sound direction is peaceful and nature-focused. For pets:

- Vocalisations occur only during a relevant interaction or occasional, believable natural behaviour.
- A dog may give one or two contextual barks, not a repeated barking bed.
- A cat may occasionally meow or purr in an appropriate context, not on every scene render.
- Do not loop pet vocalisations as continuous ambience.
- Do not play pet sounds while the relevant pet is absent.
- Do not add horns, traffic, engines, vehicles or road noise to make a pet scene feel busy.
- Quiet gaps are intentional; silence is preferable to constant audio activity.
- Keep pet cues separate from general ambience so they can be muted/adjusted consistently if later integrated.

No recordings, synthetic sounds or audio assets are selected or approved by this research brief.

---

## 11. Species differences and animal welfare

Do not treat “pet” as one generic behaviour template. Once a species is approved, routines and interactions should be reviewed for that animal's ordinary behaviour, comfort and boundaries.

Examples of distinctions to consider later (not a decision about which animals the game contains):

- Dogs may have authored walks, resting places, greeting styles and play preferences.
- Cats may choose elevated/resting spots, observe quietly, approach selectively and initiate contact on their own terms.
- Other species would need their own researched care, movement, sensory and interaction rules rather than inheriting dog/cat assumptions.

The game should avoid presenting harmful handling as a normal or rewarded interaction. Do not use distress, deprivation or coercive training as a gameplay loop. If a pet is unavailable, show an ordinary explanation consistent with its routine (resting, with its owner, in a safe area), not a dramatic failure state.

This is a narrative simulation, not a substitute for real animal-care guidance.

---

## 12. Performance and cross-platform constraints

The system should remain cheap enough for modest Android hardware and deterministic on desktop:

- No continuous AI, pathfinding, physics or per-frame pet decision-making.
- No network dependency, remote asset fetch or cloud simulation.
- Use small, authored candidate lists per pet/location/window.
- Resolve behaviour on scene entry or world-window change.
- Use the same TypeScript rules and data on Android WebView and desktop.
- Keep rendering/input adapters separate from the behaviour resolver.
- Avoid platform-specific file paths, APIs and timing assumptions.
- Make reduced-motion settings suppress or simplify non-essential movement.
- Ensure missing art/audio never prevents the pet interaction or scene from loading.

The system should not increase the game's baseline startup work materially; a pet definition should be loaded with the rest of the local game data.

---

## 13. Phased implementation proposal

### Phase 0 — Canon and ownership

- Approve pet identity, species, owner, home, routine and visual direction.
- Confirm whether the pet is a recurring background presence or has a small authored story role.
- Confirm which interactions are appropriate.
- Do not invent or generate pet art; use only pet artwork explicitly supplied or approved by Candy once a pet is chosen. The existing character/NPC art assets may continue through their separate integration process. Keep unapproved audio untouched.

### Phase 1 — One deterministic ambient pet

- Implement one approved pet only.
- Reuse the existing world clock and location context without inserting the pet into the human schedule.
- Resolve one authored behaviour for the current location/window.
- Keep it presentation-only and deterministic.
- No save writes, care meters, relationship changes or required objectives.
- Verify the pet is absent from scenes where it should not be.

### Phase 2 — A few optional interactions

- Add one or two interactions that suit the approved pet.
- Respect receptiveness and routine.
- Use existing interaction/time-cost conventions.
- Keep ambient behaviour side-effect-free.
- Add tests for valid/invalid contexts and repeat visits.

### Phase 3 — Small persistent outcomes, only if justified

- Add a separate, compact pet-state model only if meaningful future callbacks require it.
- Add migrations and save/load tests before using it in story content.
- Keep human relationships and pet state separate.
- Do not add a general care-depletion system.

### Phase 4 — Carefully expand

- Add another pet only when its owner/home/routine and content purpose are approved.
- Add pet-to-pet interactions only when the cast and schedules create a genuine authored reason.
- Add more interactions only when they create new meaningful play, not just more buttons.
- Review performance and UI on Android and desktop targets before expanding the number of active pets.

---

## 14. Regression and acceptance tests

### Existing systems that must remain stable

- World time advances through the four existing periods and day/week boundaries.
- Human schedule and presence queries remain unchanged.
- Pet presence never causes a human NPC to appear in a location.
- Existing save slots, migration and story progression continue to load unchanged.
- Ambient social conversations remain deterministic and do not gain pet-related side effects.
- Existing location interactions, time costs, inventory and economy remain unchanged.

### New resolver tests

1. Same pet + same world inputs always produces the same behaviour.
2. Different day/period/location inputs select only eligible routine entries.
3. The pet is not rendered in an unapproved location.
4. An unavailable/absent pet produces no interaction or audio cue.
5. Reopening a scene does not reroll the behaviour.
6. Candidate ordering does not change the selected behaviour.
7. No continuous timer or frame loop is required.
8. Rendering a pet does not mutate save/story/relationship/inventory state.
9. A pet that is resting or unreceptive cannot be forced into an incompatible interaction.
10. Optional interactions do not become required chapter gates.
11. A missed interaction has no care/health/relationship penalty.
12. If persistence is later introduced, unknown IDs and malformed state normalise safely.
13. Old saves remain valid and keep all prior progress.
14. The same behaviour resolver returns the same result independent of Android/desktop presentation.

### First-slice acceptance

The first pet slice is ready for review when:

- The pet identity, owner and home are explicitly approved.
- Its routine is authored and grounded in the existing world clock/location model.
- It appears only in valid scenes and windows.
- Its behaviour is deterministic across revisits and reloads.
- No care meter or punishment mechanic exists.
- Ambient presence has no save, story, relationship or economy side effects.
- Optional interactions respect animal boundaries.
- Tests cover both valid and invalid contexts.
- No claim of Android/desktop device verification is made until actual builds and device tests exist.

---

## 15. Open questions for the feature owner

1. Which pet, if any, is already part of the intended canon, and who owns it?
2. Should the first pet be a quiet background presence at home, or should Candy have an optional first-meeting interaction?
3. Should the first release include only ambient behaviour, or one small interaction as part of its vertical slice?
4. Are there any species or behaviours that should be explicitly excluded?
5. Should pets remain entirely outside the main story, or may a pet have a small optional character moment?

These are the only decisions needed before selecting a first implementation slice. The engineering recommendation is to keep Phase 1 ambient and stateless, then add a single interaction after the pet's identity and boundaries are approved.

---

## 16. Source map

The following current repository sources informed this proposal:

| Area | Source |
|---|---|
| Product direction and Android-first/offline constraints | `README.md`; `AGENTS.md` |
| World clock, periods, human schedule and presence | `src/world/daily-loop.ts` — `WorldState`, `WEEKLY_SCHEDULE`, `peopleAt`, `advanceWorldTime` |
| Location registry | `src/world/places.ts` — `townLocations`, `getTownLocation` |
| Location-based experience and schedule as source of truth | `docs/GAME-DESIGN.md`; `docs/INTERACTIVE-WORLD-ARCHITECTURE.md` |
| Save schema, migration and player state | `src/main.ts` — existing save/load boundary; `src/story/types.ts` — human character and location types |
| Ambient social design boundary | `docs/LIVING-WORLD-SOCIAL-SIMULATION-RESEARCH.md` |
| Cross-platform Android direction | `android/README.md`; `docs/DEVELOPMENT-ROADMAP.md` |

---

**Recommendation:** approve one pet identity and home before any implementation. Build a deterministic, stateless ambient slice first. Let the animal feel present because it has a believable routine—not because the game constantly asks the player to feed, pet or manage it.


---

## 17. Feature-owner decision — grandparents' dog and cat (27 December 2026)

Candy delegated the first pet choices and confirmed that the paternal grandparents' home should have **both a dog and a cat**. The following authored canon and implementation boundary supersede the earlier open questions in Sections 4, 11 and the original recommendation above:

- The household dog is **Bhoora**, an adult male Indian indie dog: sandy-brown coat, pale chest, darker muzzle and one softly folded ear. He is affectionate, steady and quietly alert; he is especially fond of Ajja and often stays near Ajji while she tends the veranda.
- The household cat is **Malli**, an adult female Indian domestic short-haired cat: charcoal tabby coat, pale chin, white socks and amber eyes. She is independent, observant and quietly curious; she likes sunny ledges and keeps Ajji in sight without following her constantly.
- Both belong to the existing grandparents' household. Their detailed canon is recorded in `docs/PET-CANON.md` and linked from `docs/CHARACTER-BIBLE.md`.
- The first runtime slice uses authored four-period room routines in the existing grandparents' home: Bhoora keeps Ajja company in the morning, rests on the veranda in the afternoon, stays near Ajji's plant-watering in the evening and sleeps on his mat at night. Malli watches breakfast from the kitchen window, rests in a living-room sun patch, inspects the veranda plants and claims the living-room armchair at night.
- Candy can select a visible pet marker and make a brief optional interaction: greet or gently scratch Bhoora; offer a hand or sit quietly near Malli. These responses are observational and do not advance time or change player/NPC relationships, story flags, economy, inventory, journal or save state.
- Pet presence is a pure deterministic result of day, period and room. There is no continuous simulation, need meter, care chore, punishment for absence, pet-to-pet relationship system or background processing.
- No pet illustrations were supplied or approved. The initial UI uses accessible name/activity markers over the existing room presentation; do not generate or fabricate replacement pet artwork.

Runtime implementation is on `world/grandparents-pets-v1`, pending PR review and exact-head CI. The first slice includes the pet registry, deterministic resolver, room-scene integration, optional responses and automated tests. No manual playthrough or device test is claimed.
