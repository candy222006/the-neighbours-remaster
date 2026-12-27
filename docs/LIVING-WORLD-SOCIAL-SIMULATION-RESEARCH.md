# Living-World Social Simulation — Research & Design Brief

**Status:** Research/design proposal only  
**Prepared by:** Mira  
**Repository baseline inspected:** `main` at `cf2891a7da84292c311126ce819ce78b76a61f3e`  
**Scope:** Deterministic, ambient NPC-to-NPC conversations and small-group interactions  
**Explicit non-scope:** Runtime implementation, save-schema changes, schedule edits, story edits, audio work, UI implementation, and changes to shared handoff/roadmap documents.

> This document distinguishes what the repository already does from what a future social-simulation layer could add. Proposed names and data shapes are illustrative, not existing APIs.

---

## 1. Executive summary

The project already has several useful foundations:

- A four-period world clock, recurring weekly schedules, story-flag schedule gates, location registries, and schedule-backed presence queries.
- Deterministic calendar weather and authored festival dates.
- Player-to-character relationship dimensions, per-character memory strings, story flags, a People journal, and local multi-slot save/load.
- Deterministic player-facing everyday social dialogue for a subset of residents.
- Schedule-backed neighbour-home entry and public-place visit systems.

What does **not** exist yet is a simulation in which two or more NPCs independently decide to meet, talk, exchange knowledge, develop their own social history, or change plans without Candy initiating the interaction. Current everyday social dialogue is a line selected for Candy to hear during a player-initiated interaction. It is not an NPC-to-NPC conversation system.

The safest direction is a **small, deterministic, event-based layer** over the existing schedule. It should not run a continuous simulation loop. It should derive candidate participants from the shared schedule, resolve a small number of possible social events from a stable world-time/location seed, and materialise the result only when a location is presented or visited. Persistent consequences should be stored only when an event creates meaningful knowledge or state that cannot be derived again.

The first implementation slice should be deliberately modest: one public location, one overlapping pair of existing residents, one short authored exchange, no relationship changes, and no new save fields. That can validate the architecture before introducing NPC-to-NPC memory, private knowledge, or longer-term social consequences.

---

## 2. Existing architecture — verified foundations

### 2.1 World clock and schedule

**Implemented:**

- `src/world/daily-loop.ts` defines `WORLD_DAYS` (seven weekdays), `WORLD_PERIODS` (morning, afternoon, evening, night), and `WorldState` with `dayIndex`, `week`, `periodIndex`, `locationId`, and `started`.
- `WEEKLY_SCHEDULE` is the authored source of resident activity windows. Each row carries an NPC ID, name, role, activity description, location, `around | busy` status, weekday/period windows, and optional story-flag/day constraints.
- `currentWorldDay`, `currentWorldPeriod`, `advanceWorldTime`, and `normalizeWorldState` provide deterministic clock interpretation, four-period advancement, and world-state normalisation.
- `peopleAt(day, period, locationId, flags, dayIndex)` and `allScheduledPeople(...)` filter the same schedule through story conditions. The former is the most direct starting point for location-scoped participant candidates.
- `activitiesAt` and `performDailyActivity` already bind player activities to the same world day/period and advance the clock by one period.

**Important constraints:**

1. The current schedule is **coarse, authored availability**, not a continuous planner. It has four time windows per day and does not model minute-level arrival/departure.
2. A person can have multiple schedule rows across different windows. The `id` identifies the resident, not a unique schedule-row occurrence. Any event identity must therefore include the world window and location (and, if needed, a stable event slot).
3. `around` and `busy` are authored availability labels. A first version should only let `around` residents initiate/join casual conversation. A `busy` resident may be visible as working, but should not automatically be treated as socially available.
4. `peopleAt` returns schedule records after filtering; it does not create social events, resolve NPC-to-NPC relationships, or persist presence.
5. `travelToPlace` changes the player's location only. It does not advance time or simulate NPC movement.

**Relevant code:** `src/world/daily-loop.ts` — `WorldState`, `WEEKLY_SCHEDULE`, `normalizeWorldState`, `currentWorldDay`, `currentWorldPeriod`, `advanceWorldTime`, `peopleAt`, `allScheduledPeople`, `performDailyActivity`, `travelToPlace`.

### 2.2 Places and household presence

**Implemented:**

- `src/world/places.ts` provides the `townLocations` registry and stable `LocationId` values.
- `src/world/neighbour-homes.ts` defines the five neighbour-home interiors, household residents, rooms, room connections and hotspots. `PRINCIPAL_HOUSES` represents the six principal homes.
- `src/world/neighbour-home-visits.ts` provides a serialisable visit snapshot and validates room movement and hotspot actions.
- `src/main.ts` uses `peopleAt(...)` in `availableNeighbourHomeResidents` and `enterNeighbourHome` to gate visits based on residents who are actually around at the current world window.
- `src/world/public-place-visits.ts` records compact public-place visit counts and return-callback markers in the existing flags list.

**Constraint:** the neighbour-home visit snapshot is a temporary visit context; it is not a general NPC activity/event history. Do not repurpose it as the social simulation ledger.

### 2.3 Weather and calendar context

**Implemented:**

- `src/world/calendar.ts` defines the in-game date, weather profiles, season patterns and festival schedule.
- `getWorldDate(world)` derives a date from `dayIndex`.
- `getWeatherForDate(date)` deterministically derives weather from the in-game date and authored seasonal patterns.
- `getFestivalsForDate` and `getUpcomingFestivals` expose authored community-event context.

**Constraint:** weather is currently date-level, not a separate weather roll for each period or location. Social selection may use the current date's weather as a contextual weight or topic cue, but must not imply that the project already simulates changing hourly weather.

### 2.4 Relationships, memories, flags and journal

**Implemented:**

- `src/story/types.ts` defines `CharacterKey`, `RelationshipStats` (familiarity, trust, chemistry, affection and respect), and `ChoiceEffect`.
- `src/story/progression.ts` defines `RelationshipBook`, `MemoryBook`, and `ProgressionState`. `applyChoiceEffects` updates Candy's relationship scores, adds a memory to a character's memory list, and records flags.
- In `src/main.ts`, `SaveData` contains `relationships`, `memories`, `flags`, `journal`, `world`, and the other player progression data.
- `recordJournalEntry` records bounded journal entries; People entries are currently used for player-facing social moments.
- The save uses five local slots. `save` serialises the state into localStorage; `restoreSave` normalises relationship values, deduplicates/caps memory strings and journal entries, and normalises world state.

**Critical semantic distinction:** the current relationship and memory books are organised by character relative to Candy/the player. They are **not** an NPC-to-NPC relationship graph and do not identify which NPC witnessed or learned a fact from another NPC. Reusing these structures for NPC social bonds would conflate two different relationships and risk changing player relationship meaning.

**Save compatibility constraint:** the current save shape is version 9 (`SaveData.version`, `SLOT_KEY_PREFIX`, `save`, and `restoreSave` in `src/main.ts`). Any future persistent NPC-to-NPC memory, event history, or social relationship state needs a deliberate versioned migration and normalisation plan. The research slice should avoid adding save data.

### 2.5 Existing social dialogue

**Implemented:**

- `src/world/social-dialogue.ts` defines character-specific everyday lines and story callbacks for Ajja, Ajji, Isha, Kabir, Rohan, Tara, Shankar and Basavaraj.
- `getDailySocialExchange(characterId, day, period, dayIndex, periodIndex, flags)` returns a callback or deterministically selects a line from the current day/period.
- `tests/social-dialogue.test.mjs` checks variety, story callbacks, friendship-only boundaries for Isha/Tara, age-appropriate Kabir dialogue, integration into the time-costing player interaction, and safe fallback for unknown characters.
- `docs/INTERACTIVE-WORLD-ARCHITECTURE.md` describes the existing schedule as the source of truth for presence and explicitly says ordinary social interactions should not all become relationship-point changes.

**Constraint:** this is currently one character's exchange with Candy. It does not represent a conversation between two independently present NPCs, participant turn-taking, NPC shared knowledge, or an event that can be overheard by a bystander.

### 2.6 Character identity and personality data

The current `CharacterKey` union and player relationship book cover the principal cast and family. `WEEKLY_SCHEDULE` also contains public-place workers and regulars whose IDs do not all map to `CharacterKey` (for example, Nikhil, Ramesh, Leela and Sahana).

There is no single, general-purpose NPC profile registry in the inspected architecture that supplies stable personality traits, conversation preferences, social links, topic interests, or NPC-to-NPC relationship dimensions for every scheduled resident.

**Design implication:** a future simulation should not infer a complete personality model from a role label or hard-code assumptions inside the selection algorithm. Introduce a small, explicit social profile/network registry only when implementation is approved. It should be keyed by stable NPC IDs and allow partial coverage; unprofiled residents should simply remain eligible for authored ambient background, not receive fabricated personality behaviour.

---

## 3. Proposed system boundaries

A future system should be a pure, deterministic resolver around authored data, not a second schedule engine.

### Responsibilities

1. Read the current world date/day/period and the existing schedule.
2. Resolve residents available at a single location for that exact window.
3. Filter candidates using authored social profiles, current activity and explicit story/context permissions.
4. Select zero or one ambient event for a location/window in the first version.
5. Produce a compact, presentation-ready event description with stable identity and explicit participants.
6. Optionally return proposed knowledge/outcome facts, but do not apply them directly to player relationships or story flags.
7. Let the presentation layer decide whether Candy is absent, nearby, overhearing, or invited to join.

### Non-responsibilities

- Do not replace or mutate `WEEKLY_SCHEDULE`.
- Do not create a second NPC location/presence source of truth.
- Do not advance the world clock or change NPC schedules.
- Do not use wall-clock time, network services, background timers, or continuous per-frame simulation.
- Do not auto-trigger story arcs, romantic progression, quest completion, or player relationship changes.
- Do not allow ambient events to override authored story scenes or schedule gates.

### Suggested module boundary (proposal only)

A later implementation could be split into:

- `src/world/social-simulation/types.ts` — event/profile/knowledge types.
- `src/world/social-simulation/profiles.ts` — authored social traits and permitted social links.
- `src/world/social-simulation/resolver.ts` — pure candidate selection and deterministic event generation.
- `src/world/social-simulation/knowledge.ts` — explicit knowledge/audience rules, if persistence is approved.
- UI integration in `src/main.ts` only after a separate handoff with Avi.

This is a proposed organisation, not a request to create these files now.

---

## 4. Deterministic event generation

### 4.1 Stable inputs

Use only explicit simulation inputs:

- Algorithm/version salt.
- `dayIndex` (or canonical in-game date).
- `periodIndex`.
- `locationId`.
- Stable event-slot index (start with slot 0).
- Sorted candidate NPC IDs.
- Relevant schedule row/activity IDs or stable activity keys.
- Story flags and contextual facts that are explicitly allowed to affect this event.
- Current date-level weather condition and festival ID, if relevant.

A stable seed can be built from a canonical string such as:

`social-v1|day:12|period:0|location:market|slot:0|weather:drizzle`

Hash that string with a small deterministic integer hash and feed it to a tiny seeded PRNG. Do not use `Math.random()`, current timestamps, iteration order from unsorted objects, or platform-dependent entropy.

Before weighted selection, sort candidates by stable NPC ID and stable schedule key. This prevents object insertion order from changing the outcome.

### 4.2 Event identity and reproducibility

A generated event should have a stable ID derived from its version and world window, for example:

`ambient-social:v1:day-12:morning:market:slot-0`

The same inputs must return the same event on every device and after save/load. If a future generator version changes selection rules, its version salt must change so old and new event definitions cannot silently collide.

For meaningful persistent events, store the resolved event outcome or a compact event record. Do not rely on regenerating an old event with new code and assuming its outcome will remain identical.

### 4.3 Candidate and participant selection

Suggested first-pass pipeline:

1. Call the existing schedule resolver for the current location/day/period/flags.
2. Keep only `status === 'around'` candidates for casual conversation.
3. Deduplicate by stable NPC ID (schedule rows are time windows, not distinct people).
4. Require a social profile and at least one permitted social link/topic for an NPC to initiate. Unknown profiles remain eligible for non-interactive background presence.
5. Exclude candidates blocked by an authored scene, private-room rule, explicit personal boundary, or current task.
6. Build pair candidates from explicit social links and shared context.
7. Score pairs deterministically; use a seeded weighted choice among valid candidates.
8. Optionally add a third participant only when the selected topic is group-compatible and all three have a valid shared context. Keep groups small (2–3) in the first milestone.
9. If no valid pair/group exists, return no event. Silence is a valid result.

A possible pair score can combine:

- Schedule overlap and availability (hard gate, not merely a weight).
- Shared location/activity context.
- Authored NPC-to-NPC familiarity/trust or social-link strength.
- Shared interests/topic compatibility.
- Recent event cooldown/repetition penalty.
- Current weather, festival or time-of-day topic relevance.
- Character-specific preference for initiating, joining, or avoiding conversation.

Do not use Candy's relationship scores to decide whether two NPCs talk to each other.

### 4.4 Topic selection

Topics should come from explicit, permission-aware context pools rather than a global random topic list:

- Shared daily work or activity (market deliveries, café preparation, household chores).
- Public community context (a festival, town noticeboard, weather, local event).
- A shared memory/event both participants actually experienced.
- An ongoing authored story fact that both participants are allowed to know.
- Personal interests only when the profile and relationship permit that topic.

Each topic should declare its knowledge requirements and audience. If one participant lacks the required fact, the topic is invalid; do not solve this by silently granting the missing knowledge.

### 4.5 Conversation outcome

Most ambient conversations should have no mechanical consequence. A useful result can simply be a short authored exchange and a change in the local scene's social texture.

Where an outcome matters, use explicit result types such as:

- `none` — presentation only.
- `shared-public-fact` — a harmless fact becomes known to the explicitly defined audience.
- `participant-memory` — participants remember that they had this interaction.
- `relationship-observation` — a small NPC-to-NPC relationship signal, only if a separate relationship model exists.
- `follow-up-intent` — a future plan/meeting proposal, materialised only through a later valid schedule window.

Do not let an ambient conversation silently set a main-story flag or grant Candy a relationship increase. Candy's own involvement should be a separate, authored interaction with explicit effects.

---

## 5. Knowledge boundaries and privacy

This is the most important correctness requirement. A living world feels false if every resident knows everything that happened off-screen.

### 5.1 Facts need provenance and audience

Any fact that can influence a later topic should carry:

- Stable fact/event ID.
- Source event ID.
- Originating NPC(s).
- World day/period/location.
- Visibility class (public, household, participants-only, or explicitly overheard).
- The exact NPC IDs who know it.
- Optional expiry/retention rule.
- Whether it is authored canon or generated ambient information.

The audience is not the same as the people physically present in the game UI. A private conversation should not become town gossip unless a later, explicit transmission event occurs.

### 5.2 Knowledge propagation rules

- **Participants-only:** only participants receive the resulting fact.
- **Household:** only the explicitly defined household members may receive it; being in another room should not automatically mean hearing it.
- **Public:** residents who are present and able to observe the event may learn only the public portion.
- **Overheard:** a bystander receives the fact only if the presentation/event explicitly marks them as a listener.
- **Absent NPC:** receives nothing unless a later conversation, call, message or public event explicitly transmits it.
- **Player/Candy:** learns only what the player character directly participates in, is present to overhear, or is later told.

Avoid using a single global “town knows” flag for facts with different audiences. Avoid granting knowledge by household membership alone when the source event was private.

### 5.3 Keep generated facts separate from authored story canon

Ambient events should not rewrite authored arc facts, character boundaries, family secrets, relationship commitments or story chronology. If a topic touches a major story beat, require an explicit authored permission rule or exclude it from ambient generation.

A later knowledge model should be able to answer: “Why does this NPC know this fact?” If the system cannot point to a source event and a valid transmission path, the NPC must not use that fact.

---

## 6. Repetition control and deterministic variety

Use multiple safeguards rather than simply choosing a random line:

1. Stable event identity prevents the same world window from rerolling when a screen is reopened.
2. A recent-event history or cooldown prevents the same pair/topic from being selected repeatedly across adjacent windows.
3. Topic-specific cooldowns avoid the same subject appearing at every visit.
4. Per-pair history prevents two residents from appearing to have the same first conversation over and over.
5. A weighted deterministic choice can vary among valid events without making results unstable.
6. Authored line pools should contain distinct beats, not only names swapped into one generic template.
7. No-event outcomes should be common enough that the neighbourhood can feel quiet.

For the first slice, deterministic day/period/location selection and a small cooldown can be enough. Persistent history should not be added until a slice proves it is needed.

---

## 7. Android/offline performance strategy

The game is Android-first and offline-capable. A social simulation should therefore be cheap, bounded and synchronous.

### Recommended approach

- **No continuous simulation loop.** Do not tick NPCs every frame or run background timers while the player is elsewhere.
- **World-time boundary evaluation.** When an in-game action advances a period, the next world window is already known. A later implementation may derive eligible social event IDs for that window using pure functions.
- **Materialise on demand.** Resolve the event when a location is opened/rendered or when a location-specific encounter is requested. Cache only within the current session if useful; the deterministic key makes recomputation cheap.
- **Bounded work.** Start with one event slot per location/window and small participant groups. Avoid all-pairs comparisons across every resident in the town.
- **Local data only.** Profiles, topic pools and authored dialogue should be bundled with the game. No network or external service is required.
- **No unnecessary save writes.** A presentation-only event needs no save mutation. Persist only meaningful outcomes/knowledge that cannot safely be re-derived.
- **Cap retained history.** If an event/knowledge ledger is eventually added, define a maximum size and expiry policy, while preserving facts still referenced by active story content.
- **Respect visibility lifecycle.** The resolver should not keep running while the app is backgrounded. Recompute from saved world state when the game resumes.

### Complexity target

For a single location, candidate selection should be approximately (O(n log n)) due to sorting, with a small bounded pair search after filtering. Do not compare every resident against every other resident in the whole town on each frame. With the current authored schedule, location-scoped candidate lists are small enough that a simple deterministic resolver should be sufficient.

---

## 8. Persistence strategy — only when needed

### First slice

Do not change `SaveData`. Generate a deterministic, presentation-only event from the current world window. The event can be recreated from the same seed after a reload.

### Later slices

If the system begins to create knowledge, lasting NPC-to-NPC relationship changes, or future commitments, introduce a dedicated, compact state domain rather than overloading player memories or arbitrary flags.

Illustrative shape (not an existing type):

```ts
type AmbientSocialRecord = {
  id: string;
  dayIndex: number;
  periodIndex: number;
  locationId: LocationId;
  participantIds: string[];
  topicId: string;
  outcomeId: string;
  visibility: 'public' | 'household' | 'participants';
  knownBy: string[];
};

type SocialSimulationState = {
  version: 1;
  recentEventIds: string[];
  records: AmbientSocialRecord[];
  npcKnowledge: Record<string, string[]>;
};
```

This is intentionally illustrative. A real schema should be smaller if a more compact representation can derive fields from stable IDs.

Before adding this state:

- Decide whether generated history is canonically persistent or safely regenerable.
- Add a save version/migration path from every currently supported save version.
- Normalise unknown NPC IDs, invalid locations, malformed participant lists and oversized arrays.
- Bound memory and event history.
- Ensure old saves start with an empty social-simulation state without losing existing progress.
- Test save/load, malformed data, repeated save/load and generator-version changes.

Do not persist derived schedule presence or every transient conversation line. Persist only the information that changes future simulation.

---

## 9. Phased implementation proposal

### Phase 0 — Research and contract (this document)

- Confirm current schedule/presence, player relationship/memory, weather and save boundaries.
- Agree with the feature owner on the first location, participants and presentation.
- Define a minimal event contract before runtime work.

### Phase 1 — One deterministic ambient encounter (recommended first vertical slice)

**Candidate example:** Ramesh and Leela at the market during a shared morning schedule window.

- Reuse the existing schedule query.
- Require both residents to be `around` at the same location/window.
- Resolve one stable, short, authored exchange from a deterministic seed.
- Show it as ambient scene text when Candy visits the market; Candy is an observer, not a participant.
- No player relationship change, no NPC relationship score, no story flag, no persistent knowledge and no save-schema change.
- If no valid encounter is selected, show no event and let the ordinary location scene stand.

This tests independent NPC activity and deterministic presentation without entangling the feature with story progression.

### Phase 2 — Social profiles and explicit NPC links

- Add a small profile registry for only the residents used by the next slice.
- Define initiation preference, conversational style, interests, and permitted social links.
- Keep profile data separate from schedule rows and player relationship stats.
- Add unit tests for eligibility, boundaries and deterministic pair selection.

### Phase 3 — Topics, context and small groups

- Add topic definitions with explicit prerequisites and visibility.
- Use shared activity, public context, festivals and date-level weather as optional topic inputs.
- Add three-person groups only when all participants have valid shared context.
- Add cooldown/repetition rules and common no-event outcomes.

### Phase 4 — Knowledge and lasting social consequences

- Agree on a separate NPC-to-NPC relationship model only if needed.
- Add source-linked facts and explicit audience/knowledge propagation.
- Introduce versioned persistence and migration tests.
- Add follow-up plans that are revalidated against schedules when they become due.

### Phase 5 — Candy as observer or participant

- Allow Candy to overhear only when present in the same public/accessible context.
- Offer a join action only when the conversation is joinable and participants are not busy/private.
- Make the player's choice to interrupt, listen, or leave explicit.
- Record Candy's memory or relationship effects only through a deliberate interaction outcome.

---

## 10. Regression and acceptance tests

### Existing foundations that must remain stable

- `normalizeWorldState` accepts valid locations and safely falls back for malformed state.
- `advanceWorldTime` advances morning → afternoon → evening → night → next day and increments week at the correct boundary.
- `peopleAt` respects day, period, location, status and story-flag/day constraints.
- Neighbour-home access continues to use schedule-backed residents and existing visit rules.
- Public-place opening hours continue to derive from authored daily activities.
- Existing `getDailySocialExchange` output, callback behaviour, friendship-only Isha/Tara boundaries and age-appropriate Kabir dialogue remain unchanged.
- Save version 9 and all existing save migrations remain unchanged until a separately approved persistence phase.

### New resolver tests (future implementation)

1. Same seed + same inputs always returns the same event.
2. Different day/period/location keys do not collide.
3. Candidate ordering does not change the selected event.
4. A `busy` NPC cannot initiate or join a casual conversation.
5. A schedule/story-flag gate excludes a resident who is not eligible.
6. Duplicate schedule rows for one NPC do not create duplicate participants.
7. No event is returned when there is no valid pair/topic.
8. A participant cannot discuss a fact they do not know.
9. An absent NPC does not receive a private fact.
10. A bystander learns only facts explicitly marked as overheard/public.
11. A private/household scene does not leak to the whole location.
12. Cooldowns prevent immediate pair/topic repetition without making results nondeterministic.
13. A presentation-only event does not mutate save state or player relationship stats.
14. If persistence is later introduced, old saves migrate safely and repeated save/load preserves event outcomes and knowledge.

### First-slice acceptance criteria

The first slice is ready for review when:

- It uses the existing market schedule and location ID, not a duplicate schedule.
- Ramesh and Leela are both valid participants in the same authored time window.
- The same world state always produces the same ambient exchange.
- Candy is not required to initiate or participate.
- Reopening the same scene does not reroll the exchange.
- No story, relationship, memory, journal, save or schedule state is changed.
- Existing tests continue to pass.

---

## 11. Risks and decisions to settle before implementation

| Risk / open question | Why it matters | Suggested decision |
|---|---|---|
| No NPC-to-NPC relationship model | Player relationship stats must not be reused for other pairs. | Start with authored social links; defer numeric relationship simulation. |
| No general NPC personality registry | Role labels are not enough to infer believable behaviour. | Add small explicit profiles only for the first slice. |
| Schedule granularity is four periods | Cannot represent short meetings or minute-level travel. | Keep first version within a single period and location. |
| Schedule IDs repeat across rows | Rows represent activity windows, not unique residents. | Deduplicate by stable NPC ID before participant selection. |
| Some scheduled people are not `CharacterKey` values | Current relationship/memory books do not cover every town resident. | Use stable schedule IDs in the ambient layer; do not force-cast to `CharacterKey`. |
| Player memories are one-sided | They cannot represent who told whom what. | Introduce explicit fact provenance/audience only in a later persistence phase. |
| Existing story scenes are authored and consequential | Ambient generation must not contradict or pre-empt them. | Story scenes and explicit schedule/story gates always take precedence. |
| Save version 9 is already in use | New persistent state requires careful migration. | Keep Phase 1 stateless; version and migrate only when meaningful persistence is approved. |
| Repetition vs. persistence | A stateless generator can repeat after returning to an old window. | Stable event key first; add compact cooldown/history only after observed need. |
| UI integration currently lives in `src/main.ts` | That file is actively being changed by the feature owner. | Keep this research isolated; agree a later integration point with Avi before code changes. |

### Questions for feature-owner review

1. Is the market pair (Ramesh + Leela) an acceptable first vertical slice, or should the first example use different residents?
2. Should ambient conversations initially be visible only when Candy visits the same location, with off-screen activity remaining implicit?
3. Should NPC-to-NPC relationships eventually use a numeric model, or should authored social links and event history be enough?
4. Which existing character/story contexts must be explicitly excluded from ambient topics in the first implementation?

---

## 12. Source map

The following paths/functions were inspected on the repository baseline used for this brief:

| Area | Source |
|---|---|
| World clock, periods, schedule and presence | `src/world/daily-loop.ts` — `WorldState`, `WEEKLY_SCHEDULE`, `normalizeWorldState`, `currentWorldDay`, `currentWorldPeriod`, `advanceWorldTime`, `peopleAt`, `allScheduledPeople`, `performDailyActivity` |
| Location registry | `src/world/places.ts` — `townLocations`, `getTownLocation`, `getEnterableTownLocations` |
| Calendar/weather/festivals | `src/world/calendar.ts` — `getWorldDate`, `getWeatherForDate`, `getFestivalsForDate` |
| Player relationship and memory state | `src/story/types.ts` — `CharacterKey`, `RelationshipStats`, `ChoiceEffect`; `src/story/progression.ts` — `RelationshipBook`, `MemoryBook`, `ProgressionState`, `applyChoiceEffects` |
| Authored scene presence | `src/story/routines.ts` — `getTownPresence` |
| Existing everyday dialogue | `src/world/social-dialogue.ts` — `getDailySocialExchange` |
| Neighbour-home content/visit | `src/world/neighbour-homes.ts`; `src/world/neighbour-home-visits.ts` — `beginNeighbourHomeVisit`, `moveWithinNeighbourHome`, `performNeighbourHomeAction`, `getNeighbourHomeVisitSnapshot` |
| Public-place visit markers | `src/world/public-place-visits.ts` — `recordPublicPlaceVisit`, `hasPublicPlaceReturnCallback`, `markPublicPlaceReturnCallback` |
| Save schema, migration and journal | `src/main.ts` — `SaveData`, `save`, `restoreSave`, `recordJournalEntry`, `renderDailyLife`, `availableNeighbourHomeResidents` |
| Existing architecture guidance | `docs/INTERACTIVE-WORLD-ARCHITECTURE.md` — “Character presence and social interaction”; `docs/GAME-DESIGN.md` — “Living-world simulation” and “Relationship model”; `docs/TECHNICAL-DECISIONS.md` — target platform and persistence constraints |
| Existing regression coverage | `tests/social-dialogue.test.mjs`, `tests/place-registry.test.mjs`, `tests/public-place-hours.test.mjs`, `tests/neighbour-home-visits.test.mjs`, `tests/character-arc-recovery.test.mjs` |


---

## 13. Feature-owner review — Phase 1 decisions (27 December 2026)

Avi reviewed this brief and agreed with the proposed first vertical slice, with the following decisions now treated as the Phase 1 design contract:

- **Participants/location:** keep Ramesh and Leela at the market. Their current authored schedule rows both place them at `market`, `status: 'around'`, during `MORNING`; their activities are complementary (morning produce delivery/stall arrangement and greens/spice preparation).
- **Visibility:** resolve and present the ambient exchange only when Candy visits that same public location. Do not simulate or persist off-screen conversations in Phase 1. Reopening the same market visit in the same world window must produce the same result.
- **Player role:** Candy is an observer only. No join, interruption, or dialogue-choice interaction in this first slice.
- **Topics:** ordinary public market life only — weather, deliveries, seasonal produce, stall setup and the rhythm of the market.
- **Explicit exclusions:** no family matters, personal confidences, romance or relationship facts, private-home conversations, authored arc outcomes, secrets, or information learned only through Candy.
- **No side effects:** no story flags, journal entries, player relationship changes, NPC relationship scores, save writes, economy changes or stock mutations.
- **Future direction:** this is a proof of the event contract, not the full living-world target. Broader everyday pair and small-group conversations across households and younger residents remain a later milestone. Pets are a separate follow-on system.
- **Ownership:** Avi owns the runtime implementation after this research document is merged. This PR remains documentation-only.

### Current-main schedule recheck

The original architecture audit remains pinned to baseline commit `cf2891a7da84292c311126ce819ce78b76a61f3e` so readers can distinguish the inspected snapshot from later changes. After PR #159 advanced main, the Phase 1 participant overlap was rechecked against current main commit `84012e79bb809d93159ea32a26088e9af0cca030` (`src/world/daily-loop.ts`, `WEEKLY_SCHEDULE`, lines 84–85): both `ramesh-market-vendor` and `leela-market-vendor` are still authored as `around` at `market` for `MORNING`, every day. The proposed first slice therefore remains grounded in a real schedule overlap and does not invent a meeting or modify the schedule.

No runtime files, tests, save data, shared handoff/roadmap documents, audio files, or other branches were changed as part of this review update.

---

**Recommendation:** approve the Phase 1 stateless market encounter as the first vertical slice, then review its feel before committing to NPC relationship scores or a persistent knowledge graph. The neighbourhood should feel inhabited through small, believable moments—not through a heavyweight simulation running invisibly all the time.

## 14. Phase 4 first implementation slice — participant-only shared conversation memory (27 December 2026)

**Status:** Implemented and merged in PR #176 as `c58394b44a5fbb190ec272be5d416879de200bbc`.

This first persistence step records only the fact that a scheduled NPC group shared a conversation and which topic they discussed. It does not attempt to create a general gossip system or a numeric NPC relationship graph.

- The free-roam daily-life view materialises eligible ambient conversations for the current world day/period across the four authored social locations: market, grandparents' home, town square and Corner Café. It records them once per stable event ID, including when Candy is elsewhere. There is no background timer or continuous simulation.
- Each record stores stable event/group/topic IDs, world day/period, location, participants, `visibility: 'participants'`, and an explicit `knownBy` list containing only those participants.
- A later conversation may include a short authored callback only when every current participant is included in the earlier record's audience. Records more than 14 in-game days old are not used for callbacks.
- The independent ledger is capped at 120 records and normalised on load. It is separate from `MemoryBook`, player relationships, story flags, journal entries, and the economy.
- Save version advances from 9 to 10. Existing v9 and v8 slot keys are copied forward; saves without the new field load with an empty social-memory ledger.
- No private facts, secrets, relationship details, or Candy-only knowledge are propagated. The current callbacks refer only to the shared everyday topics authored in the corresponding public conversation.
- Pet identity/ownership and pet runtime remain separate and unimplemented until canon is approved.

Exact-head CI #52068809003 passed story/relationship validation, TypeScript checking and production build. Mira's read-only review found no blocker; her additional boundary and migration test suggestions were incorporated. Post-merge main CI #52068969617 was running when recorded. This is a narrow first persistence slice, not the complete social knowledge system described in Phase 4. No manual playthrough or Android/desktop device test is claimed.
