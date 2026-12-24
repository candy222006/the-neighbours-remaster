# Chapter 1 — Implementation Specification

**Project:** THE NEIGHBOURS REMASTER  
**Status:** First implementation plan derived from the screenplay; not engine code  
**Source of truth:** `docs/CHAPTER-1-SCRIPT.md` for authored scenes and dialogue  
**Purpose:** Define how the seven-day screenplay becomes a reliable, testable visual-novel chapter without turning the game into a large simulation system.

---

## 1. Implementation goal

Convert the approved Chapter 1 screenplay into a data-driven sequence of illustrated scenes, dialogue beats, choices and small continuity callbacks.

The first playable chapter should support:
- Monday–Sunday progression.
- First-person dialogue presentation.
- Character portraits and expressive portrait states.
- Illustrated location backgrounds.
- Choices with authored consequences.
- Optional encounters and scenes that can be missed safely.
- A small set of persistent flags and named memories.
- Dialogue history, manual save and autosave.
- Offline play.

Do not build a full open-world scheduler, relationship simulator, inventory system or economy as part of this chapter. The authored chapter should create the feeling of a living neighbourhood through scene composition, dialogue, availability and callbacks.

## 2. Content architecture

Keep story content separate from rendering and save logic.

Suggested source layout:

```text
src/
  main.ts
  story/
    types.ts
    chapter-1.ts
    chapter-1-state.ts
  systems/
    save.ts
    story-runner.ts
  ui/
    dialogue.ts
    choices.ts
    history.ts
    settings.ts
```

This is a proposed organisation, not a requirement to split every small function into its own file. Avoid unnecessary abstraction.

### Scene data model

A scene is a named unit of content. It may contain:
- An ID and day.
- A location/background key.
- A time-of-day label.
- Optional character portrait entries.
- Ordered dialogue or narration beats.
- Optional look/inspect interactions.
- Choices with conditions and effects.
- A next-scene route or a branch resolver.
- Optional scene-entry conditions.

Suggested TypeScript shape:

```ts
type ChapterDay =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

type SpeakerId =
  | 'candy'
  | 'srinivasa'
  | 'saraswathi'
  | 'ananya'
  | 'meera'
  | 'devika'
  | 'shopkeeper'
  | 'tea-stall-owner'
  | 'regular-1'
  | 'regular-2'
  | 'resident'
  | 'narration';

type DialogueBeat = {
  speaker: SpeakerId;
  text: string;
  expression?: string;
  language?: 'english' | 'kannada' | 'mixed';
};

type ChoiceEffect =
  | { type: 'set-flag'; flag: string; value: boolean | string }
  | { type: 'add-memory'; memory: string };

type StoryChoice = {
  id: string;
  label: string;
  nextScene?: string;
  nextBeat?: string;
  effects?: ChoiceEffect[];
  conditions?: Condition[];
};

type Condition =
  | { type: 'flag-is'; flag: string; value: boolean | string }
  | { type: 'flag-is-not'; flag: string; value: boolean | string };

type StoryScene = {
  id: string;
  day: ChapterDay;
  location: string;
  background: string;
  timeLabel: string;
  characters?: { id: SpeakerId; expression?: string }[];
  beats: DialogueBeat[];
  choices?: StoryChoice[];
  nextScene?: string;
  entryConditions?: Condition[];
};
```

Treat this as a starting contract. Refine types when the actual implementation begins; do not over-engineer a generic narrative engine for one chapter.

## 3. State model

Use explicit, typed state. Keep the initial state in one place and validate loaded saves against the current chapter version.

### Chapter flags

```ts
type ChapterOneState = {
  version: 1;
  currentSceneId: string;
  history: HistoryEntry[];
  flags: {
    arrivalStyle: 'affectionate' | 'practical' | 'playful' | null;
    inspectedFamilyPhoto: boolean;
    askedAboutTown: boolean;
    heardAboutGathering: boolean;
    metAnanya: boolean;
    metMeera: boolean;
    metDevika: boolean;
    visitedGrocery: boolean;
    visitedTeaStall: boolean;
    stayedAtTeaStall: boolean;
    visitedCafe: boolean;
    visitedMarket: boolean;
    visitedGreenPath: boolean;
    noticedNoticeboard: boolean;
    helpedAtGathering: boolean;
    gatheringContribution: 'path' | 'planting' | 'supplies' | null;
    saturdayIntent: 'join' | 'undecided' | 'skip' | null;
    marketCompanion: 'grandfather' | 'alone' | 'home' | null;
    meeraTopic: 'photography' | 'garden' | 'brief' | null;
    sundayOuting: 'family' | 'solo' | 'home' | null;
    visitedLakeside: boolean;
  };
  memories: string[];
};
```

Rules:
- Use named flags for meaningful authored continuity, not generic counters.
- Do not store relationship scores in Chapter 1 unless a later design decision demonstrates a real need.
- A polite decline is not a negative relationship event.
- A scene should never be blocked solely because the player chose a reserved dialogue option.
- Every flag read by a scene must have a defined initial value.
- Keep memory IDs stable once used in save files.

## 4. Scene routing and missed content

The chapter is a sequence of day hubs with optional branches, not a free-roaming map.

### Required route spine

```text
Monday:
M01 -> M02 -> M03 -> M04 -> M05

Tuesday:
T01 -> T02 -> T03 -> [T04 optional] -> T05 -> T06

Wednesday:
W01 -> W02 -> W03 -> W04

Thursday:
H01 -> [H02 -> H03 -> H04 if town trip] -> H05

Friday:
F01 -> [F02 optional] -> F03 -> F04

Saturday:
[S01 -> S02 -> S03 -> S04 -> S05] OR [short home version of S05]

Sunday:
U01 -> [U02 if outing] -> U03 -> U04 -> U05
```

### Required routing fixes before implementation

1. **Tuesday deferred errand:** If Candy postpones the grocery trip, do not automatically play the shop scene. Route to a short free-time beat and allow the grocery/tea-stall outing later, or have Saraswathi ask again at a believable later time.
2. **Wednesday Meera encounter:** If the player does not approach or the scene is skipped, do not set `metMeera`. Her first full introduction must be available later, preferably at Saturday's gathering.
3. **Thursday Devika encounter:** If the market is skipped, introduce Devika at Saturday's gathering with a short natural introduction before she speaks as though she knows Candy.
4. **Friday optional path:** If Candy stays home, do not set `visitedGreenPath` and do not schedule a path encounter.
5. **Saturday decline:** A player who selected `skip` must get a clear choice on seeing the gathering: join now or remain home. Neither choice is punished.
6. **Saturday first introductions:** If Candy has not met one or more neighbours, add one short introduction at the gathering. Avoid repeating introductions for characters already met.
7. **Sunday outing:** If the player chooses `home`, skip the lakeside scene and still play the complete closing sequence.
8. **Callbacks:** Select at most two callbacks in a single dinner scene. Prefer the most recent or most personally relevant memory; do not read out a checklist of player actions.

## 5. Dialogue and Kannada requirements

Kannada-English code-switching is a core part of the town's identity and must be implemented in the actual game content, not left as a note for later.

- Kannada should occur frequently on every day of the chapter.
- Family dialogue should regularly mix Kannada and English: affectionate instructions, teasing, practical questions, household chatter and familiar forms of address.
- Candy should use natural Kannada phrases with family, shopkeepers and local residents. Do not make him speak like a textbook or force him to use Kannada in every line.
- Neighbours should code-switch naturally while retaining their distinct personalities.
- Tea-stall regulars, shopkeepers and older residents can use longer stretches of Kannada among themselves.
- Keep Kannada in Kannada script. Do not romanise it in the final script or game dialogue.
- Use parenthetical translations sparingly for lines whose meaning is not clear from the immediate response or action. Repeated everyday expressions do not need constant translation.
- Use a consistent Kannada register and review it with a fluent speaker before recording/release.
- Do not use Tamil family terms such as `Paati` in this Karnataka setting. Use the appropriate Kannada family terms where a character would naturally say them; confirm the exact family address form during language review.

English remains the primary language for overall readability, but the player should hear Kannada repeatedly and organically throughout the chapter.

## 6. Character voice checks

| Character | Dialogue identity | Avoid |
|---|---|---|
| Srinivasa | Dry, understated humour; concise Kannada-English phrasing; local knowledge without lectures | Constant exposition or generic gruff-grandfather lines |
| Saraswathi | Warm, practical, affectionate; frequent Kannada in household talk | Repeating food instructions in every scene |
| Ananya | Friendly and perceptive; busy but not dismissive; relaxed code-switching | Instant intimacy or generic flirtation |
| Meera | Curious, playful, observant; conversational and spontaneous | Making every line a joke or every interaction an invitation |
| Devika | Precise, composed, lightly dry; Kannada used naturally without losing her professional clarity | Coldness, excessive formality or therapy-style exposition |
| Candy | Player-defined; can be reserved, warm, playful or curious through choices | Fixed personality, forced extroversion or unnatural Kannada fluency |

## 7. Visual and UI requirements

- Keep first-person perspective. Never show a fixed Candy portrait.
- Dialogue should support speaker name, portrait/expression and readable text.
- Choices should be large, clear touch targets.
- Scene backgrounds should change with location and time; use temporary CSS placeholders only until approved artwork exists.
- Keep background, character sprites and ambient effects as independent visual layers.
- Portraits should be optional for narration and environmental beats.
- Provide dialogue history and accessible text-size settings.
- Keep transitions short; do not turn every walk into a loading screen.
- The title screen should lead into the actual Chapter 1 arrival sequence.
- Do not introduce a phone UI or map system unless a scene genuinely needs it.

## 8. Animation and visual-layer contract

Animation is part of the 2D visual-novel direction from the beginning. Keep it lightweight, layered and independent from authored background artwork.

### Scene composition layers

1. **Background artwork:** static location illustration with no characters baked into it.
2. **Character sprites:** transparent character images positioned independently over the background. The first-person player character is never shown.
3. **Ambient effects:** CSS or lightweight canvas effects such as rain, drifting leaves, steam, dust motes and soft light movement.
4. **UI and transitions:** short fades and restrained portrait entrance/idle motion.

### Implementation rules

- Scene data may request a named ambient effect; the renderer maps it to a visual layer.
- Effects must never be required for scene readability or story progression.
- Prefer CSS for simple loops; reserve canvas or a dedicated animation library for effects that genuinely need it.
- Character entrance and idle motion should be subtle. Avoid constant bobbing, exaggerated bounce or distracting movement while dialogue is being read.
- Future portrait animation (blink/talking/expression swaps) requires aligned variants from the approved character art. Do not fake mouth movement with arbitrary scaling.
- Keep backgrounds character-free and prepare character art as transparent PNG/WebP assets.
- Respect `prefers-reduced-motion`; provide a user-facing motion setting before adding elaborate effects.
- Keep performance suitable for mid-range Android devices and avoid large video loops for ordinary scenes.

The current implementation uses CSS ambient layers and a restrained portrait entrance/idle treatment as a first technical proof. It does not yet include approved character art or facial animation.

## 9. Save and recovery requirements

- Save current scene ID, chapter version, flags, memories and dialogue history.
- Autosave after meaningful scene transitions and choices.
- Manual save remains available.
- Validate the loaded scene ID and state shape before resuming.
- If the save is from an older version or invalid, show a clear recovery message and offer a new chapter start; do not silently crash.
- Do not store transient UI state such as an open settings modal in the narrative save.

## 10. Implementation order

1. Finalise this scene-routing and state contract against the screenplay.
2. Define typed story data and the initial chapter state.
3. Implement a small story runner that can render sequential dialogue and branch choices.
4. Implement the complete Monday arrival sequence first and test it.
5. Add Tuesday and the first local outing; verify optional tea-stall routing.
6. Add Wednesday–Friday and missed-introduction routing.
7. Add Saturday and Sunday.
8. Add save migration/recovery and test reloads at branch points.
9. Replace placeholders with approved backgrounds and portraits as art becomes available.
10. Run typecheck/build and test the full chapter on a narrow Android viewport.

## 11. Acceptance criteria

Chapter 1 is ready for art/content integration when:
- Every required scene is reachable.
- Every optional scene can be skipped without a broken transition.
- No character refers to an event the player did not witness.
- No neighbour is introduced twice.
- No branch traps the player or requires a relationship score.
- Kannada appears frequently and naturally across all seven days.
- Ambient effects respect reduced-motion preferences and do not block offline play.
- The chapter can be completed offline.
- Save/load works before and after choices and scene transitions.
- The ending is reachable whether or not the player visits the tea stall, café, market, green path, Saturday event or lakeside.

---

## Open questions retained from the story bible

- Final town name and street names.
- Final neighbourhood layout and exact travel distances.
- Final house architecture and room plan.
- Whether the lakeside is a lake or river location.
- The exact family address forms Candy uses for his grandparents in Kannada.
- Final Saturday event details and recurring background resident names.

These remain open until the world and language review is complete.
