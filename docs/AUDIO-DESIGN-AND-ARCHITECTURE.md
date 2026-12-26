# Music & Sound Design — Architecture and Creative Audit

**Status:** Initial audit plus first procedural ambience prototype (27 December 2026)  
**Branch:** `audio/architecture-audit`  
**Baseline inspected:** `71d76c5689dd0ed491473ed49796871da36ed63b` (27 December 2026)  
**Scope:** Read-only audit. No runtime code, dependencies, audio assets, save data or existing settings were changed.

## 1. Creative mandate

The audio identity should make the town feel inhabited without constantly asking for attention. Silence is a valid mix state. Music is reserved for moments where it adds meaning; ordinary life is carried primarily by location-specific ambience and small, believable sounds.

The soundscape must feel rooted in a quiet inland town in coastal Karnataka, not a generic tropical island or a permanently busy city. The town is 30–45 minutes from the Arabian Sea, so surf should belong to beach/coastal excursions—not sit under every residential scene.

Core principles:

- **Subtle realism:** avoid a continuous music bed and avoid exaggerated, repetitive loops.
- **Place has a sound:** each environment has a recognisable acoustic identity.
- **Time and weather matter:** the same location can sound different in morning, evening, rain or a festival.
- **Emotional restraint:** music supports a scene; it does not dictate the player's emotion.
- **Continuity:** transitions should feel connected, not like hard cuts between unrelated sound files.
- **Player control:** separate music, ambience and effects levels, plus mute.
- **Offline first:** every shipped sound must be bundled locally; no runtime streaming or remote dependency.
- **Android-conscious:** respect WebView autoplay restrictions, interruptions, memory, battery and device volume.
- **Rights-clean:** original work or assets with a verified licence and recorded attribution. No ripped game/movie music or unverified uploads.

## 2. Repository audit

### Confirmed stack and project constraints

- Vite + TypeScript; browser-first development and Android WebView as the intended host.
- Lightweight DOM/CSS rendering; Anime.js 4.5.0 is the only runtime dependency in `package.json`.
- No dedicated audio engine, audio assets or audio-specific settings are currently present in the inspected baseline.
- The app has a single large entry point in `src/main.ts`, with modular systems under `src/animation`, `src/world` and `src/story`.
- Persistent user settings currently use `neighbours-remaster-settings-v1` in localStorage. The existing fields are dialogue text scale, dialogue speed and read-text skipping. Audio settings should be added compatibly to this settings object, not to story save data.
- Existing cutscenes are data-driven through `src/animation/cutscene.ts`, `src/animation/cutscene-player.ts` and `src/animation/cutscenes.ts`. The cutscene step union currently includes visual background, ambient-effect, caption, wait, flag, character and movement steps; the current ambient step is visual presentation, not sound playback.
- World date/period and deterministic weather are already modelled in TypeScript. They can provide stable inputs for audio-scene selection without inventing a real-time simulation.
- The existing UI has a Settings modal in `src/main.ts`; the current setting controls are wired near the end of that file. This is the natural home for audio preferences.
- The app already supports reduced-motion preferences in scene presentation. Audio should not be coupled to animation timing; reduced motion should not unexpectedly mute ambience.

### Existing integration points

| Existing system | Audio opportunity |
|---|---|
| `src/main.ts` scene rendering | Set current scene/location context and trigger interaction cues |
| `src/world/calendar.ts` | Select authored weather/season ambience |
| `src/world/daily-loop.ts` | Select day-period mix and location context |
| `src/animation/cutscene-player.ts` | Add optional, skippable sound cues without making playback block scene progression |
| Settings modal and `SETTINGS_KEY` | Persist master/music/ambience/effects levels and mute |
| Modal open/close and scene transitions | Duck or pause appropriate layers without cutting the world abruptly |
| Android WebView wrapper (future milestone) | Validate user-gesture unlock, focus loss, interruptions and offline playback |

At the audited baseline, the main branch had no audio playback. The current audio PR adds the isolated manager and persistent settings controls, but still has an empty asset manifest: no ambience or music is yet audible in the game.

## 3. Recommended technical direction

### Recommendation: a small, central audio service

Create a focused module under `src/audio/`, with the rest of the game calling semantic methods rather than constructing audio elements directly.

Proposed responsibilities:

1. **Audio manager:** owns initialization, user-gesture unlock, category volumes, mute, lifecycle and disposal.
2. **Music channel:** one foreground music bed at a time, with controlled fades and optional crossfades.
3. **Ambience channel:** a small, bounded set of loops for the current location/weather/time; replace or crossfade the set when context changes.
4. **Effects channel:** short one-shots with concurrency limits and sensible priority.
5. **Story cues:** explicitly authored one-shots or temporary stems attached to cutscene/story events.
6. **Asset manifest:** typed IDs, local file paths, category, loop/trim/volume metadata and licence/attribution record.

The manager should expose intent-level operations such as `setSceneContext(...)`, `playCue(...)`, `setCategoryVolume(...)`, `setMuted(...)`, `suspend()` and `resumeAfterUserGesture()`. Story and UI code should never reach into the underlying playback library.

The first world-context resolver now lives in `src/audio/audio-scene.ts`. It maps the current authored location, zone (interior/veranda/exterior/public), day period and weather to stable semantic ambience keys. It intentionally returns no music cue by default and remains independent from the eventual asset manifest. The companion `resolveAudioSceneAssets()` adapter filters those semantic keys against an approved local asset map, deduplicates resolved IDs and safely omits missing assets before they reach `AudioManager.setAmbience()`.

### Library decision

**Do not add a dependency in the audit phase.** Prototype the smallest required feature set first, then choose one engine.

Candidates:

- **Native Web Audio API / HTMLAudioElement:** no new package, direct browser support and good control. More lifecycle, pooling and crossfade code must be maintained by this project.
- **Howler.js (MIT):** mature asset playback, groups, looping, fades, sprites and HTML5 Audio fallback. Strong candidate if the first prototype needs reliable multi-channel playback without building a low-level engine.
- **Tone.js (MIT):** powerful synthesis and sequencing framework. Not recommended as the default playback engine; it is likely excessive for the first production milestone. It may be useful later for original procedural musical material.

Initial preference: evaluate Howler.js against a small native implementation using the same acceptance tests. Choose the simpler option that behaves correctly in Android WebView. Avoid combining multiple playback engines without a demonstrated need.

## 4. Proposed audio layers and mix behaviour

### Music

- Usually absent during ordinary exploration and routine dialogue.
- A restrained neighbourhood/home theme can appear at chapter transitions or rare reflective moments.
- Character motifs should be short, recognisable musical ideas—not full-time character jingles.
- Location themes should be sparse and used only when a place benefits from musical identity.
- Festival music should be localised to the event space and recede when the player leaves.
- Crossfade only when two musical states genuinely need continuity; do not crossfade every scene change.

### Ambience

Use a few quiet, layered elements rather than one dense recording. Examples:

- Residential lane: birds, leaves, distant domestic activity, very faint road movement.
- Grandparents' veranda: breeze through foliage, distant birds, occasional house sounds.
- Kitchen: room tone, fan, vessels and activity when authored for the scene.
- Tea stall / market: restrained voices, cups, vendor activity and passing movement, scaled to the town's quiet population.
- Café / bakery / pharmacy / stores: distinct indoor room tone and relevant activity, not one generic crowd loop.
- Green path / lakeside: vegetation, birds and water appropriate to the actual location.
- Monsoon: rain on the relevant surface, runoff and occasional distant thunder; avoid a single rain loop being used for every room.
- Coastal excursion: sea/wind/surf only when the player is actually near the coast.
- Night: quieter, reduced high-frequency activity and occasional distant sounds rather than a constant insect wall.

### Effects and interaction

Build a consistent, restrained vocabulary for:
- UI confirmation, back/close and error feedback.
- Phone notification, incoming message and call-state cues.
- Door, gate, footsteps and room transitions.
- Object inspection and contextual interactions.
- Shop purchases, orders, collection and small environmental actions.
- Cutscene-specific one-shots.

Effects should be short, non-fatiguing and never fire repeatedly just because a component rerendered.

### Dialogue and story

Do not add generic typing sounds to every dialogue line. Dialogue remains readable and quiet. Story cues should be authored at intentional narrative beats, with an explicit skip-safe policy. Skipping a cutscene must stop temporary audio and leave the correct ambient/music state.

## 5. Settings and accessibility

Proposed controls:

- Master volume
- Music volume
- Ambience volume
- Sound-effects volume
- Mute all

Use native range controls with readable percentages and keyboard/touch operation. Store these fields in the existing settings record with safe defaults and backwards-compatible loading. Do not change the save schema or migrate story slots for audio preferences.

Behaviour requirements:

- A first real user interaction unlocks audio; no attempt to autoplay sound on page load.
- If the browser blocks playback, the game continues silently and can retry after the next user gesture.
- A muted or zero-volume category does not create unnecessary looping sources.
- On page visibility loss or WebView interruption, suspend or quiet playback; restore only when appropriate and without surprising the player.
- Avoid abrupt starts/stops; use short ramps to prevent clicks.
- Respect system reduced-motion independently from audio settings.
- No audio may be essential to understanding story information. Important cues should have visual equivalents where necessary.

## 6. Asset and licence pipeline

Keep runtime audio local under `public/audio/`. Maintain a manifest and an accompanying source register containing:

- Stable asset ID and runtime path.
- Description, category, intended location/scene and loop/one-shot status.
- Source URL and creator.
- Exact licence (e.g. CC0, CC BY 4.0, MIT for code—not for recordings).
- Required attribution text and any modification notes.
- Whether the asset is original, commissioned, recorded, or third-party.
- Loudness/peak review, trim points and loop seam review.

Prefer original music and original recordings for signature sounds. CC0 is the easiest third-party asset route; CC BY is acceptable only when attribution can be shipped in credits and the register. Do not assume a site's general terms apply to every file. Verify each asset individually. Exclude non-commercial-only assets from a project that may later be distributed commercially unless the project owner explicitly approves that restriction.

Suggested initial folder structure:

```text
public/audio/
  music/
  ambience/
    exterior/
    interior/
    weather/
    public/
  sfx/
    ui/
    phone/
    movement/
    interaction/
  story/
docs/
  AUDIO-DESIGN-AND-ARCHITECTURE.md
  AUDIO-ASSET-REGISTER.md
src/
  audio/
    audio-manager.ts
    audio-manifest.ts
    audio-context.ts
    audio-settings.ts
```

Do not add empty placeholder sound files or commit unlicensed downloads merely to populate the folders.

## 7. Production sequence

### Phase A — foundation
- [x] Implement typed audio settings with backward-compatible defaults.
- [x] Implement user-gesture unlock and lifecycle handling.
- [x] Add separate category gains and bounded playback.
- [x] Add persistent Settings UI controls and tests for manager/settings behaviour.
- [ ] Add the first small, auditioned and approved local sound set; no test sounds have been shipped yet.

### Phase B — environmental identity
- Create a short reference palette for the six main acoustic environments.
- Produce/record or source the first approved local ambience assets.
- Implement context changes for location, period and weather.
- Validate no duplicate loops, stale ambience or abrupt transitions.

### Phase C — interaction and story
- Add UI/phone/interaction cues with rate limits.
- Add explicit cutscene cue steps or adapter hooks.
- Ensure skip, close, pause and scene changes stop or restore temporary layers correctly.

### Phase D — original score
- Establish the main musical identity and a small motif palette.
- Compose only where a scene has a clear musical purpose.
- Test music against dialogue and ambience; avoid masking speech/text pacing.

### Phase E — delivery validation
- Browser test on supported desktop/mobile browsers.
- Android WebView test on actual hardware during the Android milestone.
- Test airplane mode, repeated scene transitions, background/foreground, incoming interruptions, mute, zero volume, storage pressure and long sessions.
- Confirm every shipped asset has a licence record and local path.

## 8. First acceptance criteria

The first implementation slice is complete only when:

1. The app remains fully playable if audio initialization fails or is blocked.
2. No sound starts before a user gesture.
3. Category volumes and mute persist across reloads without touching story saves.
4. Changing location replaces the prior ambience without stacking duplicate loops.
5. A weather/period change updates only the relevant layers.
6. Cutscene skip and modal/scene teardown stop temporary cues and leave the correct scene mix.
7. Audio files are local and work offline.
8. Missing assets fail silently with a development diagnostic, not a broken game.
9. Playback concurrency and memory are bounded.
10. Tests cover settings migration/defaults, context transitions, mute, lifecycle and cue de-duplication.

## 9. Immediate next engineering task

Select and audition a very small CC0 UI sound set, then add only the chosen files under `public/audio/sfx/ui/` with a typed manifest and complete provenance. Wire one or two low-frequency interface actions as a controlled pilot. Do not wire every button at once. After the pilot feels right, proceed to the first residential-home/lane ambience layers and authored world-context adapter. Keep work on the audio branch and do not modify story content, character canon, existing art, Android packaging or unrelated systems.

---

## References

- [Howler.js](https://github.com/goldfire/howler.js) — MIT-licensed web audio playback library.
- [Tone.js](https://github.com/Tonejs/Tone.js) — MIT-licensed Web Audio framework.
- [MDN Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) — browser audio primitives and lifecycle.
- [MDN autoplay guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) — user-gesture and autoplay policy background.
- [Freesound](https://freesound.org/) — possible recording source; individual asset licences must be checked.
- [Kenney assets](https://kenney.nl/assets) — possible source for placeholder/game UI effects; check the specific pack licence before inclusion.


## First runtime prototype — 27 December 2026

A small procedural ambience player now exists in `src/audio/procedural-ambience.ts`. It uses Web Audio filtered noise and oscillators rather than bundled recordings. The first authored routes are:

- Grandparents' living room, kitchen and Candy's bedroom: a low, gently modulated ceiling-fan/room-tone sketch with a very quiet 50 Hz tonal component.
- Grandparents' veranda: the exterior lane texture with a little more leaf noise and sparse synthetic bird chirps.
- Residential lane: a quieter filtered distant-road/leaf texture with widely spaced synthetic chirps.

The player is unlocked only by a real pointer/key gesture, follows the existing master and ambience volume controls, crossfades scene changes, and suspends on page visibility loss/pagehide. It is deliberately not a substitute for field recordings: chirps and environmental textures are synthetic, and no local recording has been approved. It currently does not vary by time/weather, does not cover the five neighbour homes or public businesses, and has not been tested in Android WebView or by a human listener. Keep this labelled as a prototype until those checks happen.
