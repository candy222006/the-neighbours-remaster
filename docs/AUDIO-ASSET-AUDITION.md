# Audio asset audition sheet

**Status:** Candidate shortlist only — not approved for runtime use.
**Purpose:** Give the project owner a quick way to audition a few tiny CC0 interface cues before any files are copied into the game.

## Kenney UI Audio — CC0

Original creator: Kenney Vleugels. Source pack: [Kenney UI Audio](https://kenney.nl/assets/ui-audio). The pack's Godot-prepackaged mirror documents 50 UI effects and includes the original CC0 1.0 license: [Calinou/kenney-ui-audio](https://github.com/Calinou/kenney-ui-audio).

Open each WAV to listen:

| Candidate file | Possible role | Source preview |
|---|---|---|
| `click1.wav` | General button press | [Listen](https://raw.githubusercontent.com/Calinou/kenney-ui-audio/master/addons/kenney_ui_audio/click1.wav) |
| `click2.wav` | Alternate button press | [Listen](https://raw.githubusercontent.com/Calinou/kenney-ui-audio/master/addons/kenney_ui_audio/click2.wav) |
| `mouseclick1.wav` | More tactile click candidate | [Listen](https://raw.githubusercontent.com/Calinou/kenney-ui-audio/master/addons/kenney_ui_audio/mouseclick1.wav) |
| `mouserelease1.wav` | Back/release candidate | [Listen](https://raw.githubusercontent.com/Calinou/kenney-ui-audio/master/addons/kenney_ui_audio/mouserelease1.wav) |
| `rollover1.wav` | Optional focus/hover cue; probably omit for mobile-first play | [Listen](https://raw.githubusercontent.com/Calinou/kenney-ui-audio/master/addons/kenney_ui_audio/rollover1.wav) |
| `switch1.wav` | Toggle/mute switch candidate | [Listen](https://raw.githubusercontent.com/Calinou/kenney-ui-audio/master/addons/kenney_ui_audio/switch1.wav) |

## Freesound — peaceful nature and household recordings (CC0)

Only nature and quiet household layers are eligible. Freesound may require login to download files.

| Recording | Potential use | Source preview |
|---|---|---|
| Old Noisy Ceiling Fan + RoomTone | Possible living-room fan layer. The middle can be looped; the full recording includes switching on/off. | [Listen](https://freesound.org/people/seventhsamurai/sounds/327449/) |
| Early morning Interior room tone + exterior natural ambience | Possible quiet indoor/post-rain layer with crickets and frogs heard outside; recorded in Karnataka. | [Listen](https://freesound.org/people/seventhsamurai/sounds/644990/) |
| Ceiling Fan in silent room | Dedicated 30-second fan recording; possible layer under a quieter room bed. | [Listen](https://freesound.org/people/Valerie-Vivegnis/sounds/803447/) |

## New peaceful nature candidates — 27 December 2026

All are candidate-only; no file has been downloaded or listened to in-game. They were selected from the source descriptions and published licence information, not from a human audition.

| Recording | Intended role | Source preview |
|---|---|---|
| [River side ambience in India, water flowing, birds, breeze](https://freesound.org/people/seventhsamurai/sounds/332419/) — Chalakudy River, Kerala | A natural river/stream reference with steady water and birds. CC0; 1:57; 43 MB WAV. Large; trim and convert if selected. | [Listen](https://freesound.org/people/seventhsamurai/sounds/332419/) |
| [Lakeshore Birds](https://freesound.org/people/pwerrell/sounds/368807/) | Quiet lakeside birds/water layer. CC0; 36.65 seconds; 574 KB MP3. Smallest practical candidate. | [Listen](https://freesound.org/people/pwerrell/sounds/368807/) |
| [Forest Sounds Stereo.wav](https://freesound.org/people/deadmanswill/sounds/568214/) — Nilgiris, Western Ghats | Birds and forest ambience from the Western Ghats. CC BY 4.0; 36.5 seconds; 6.7 MB WAV. Creator notes one close fly buzz. Required credit: "Forest Sounds Stereo.wav" by deadmanswill — Freesound — CC BY 4.0. | [Listen](https://freesound.org/people/deadmanswill/sounds/568214/) |
| [Gentle Rain on leaves, babbling stream & Birds (Loopable)](https://freesound.org/people/thinkingfish/sounds/693699/) | Rain, stream and birds recorded in a garden; creator reports a clean loop. CC0; 6:54; 76 MB WAV. Recorded in New York, so use only as a generic layer if it fits. | [Listen](https://freesound.org/people/thinkingfish/sounds/693699/) |

**Important:** The Kerala river and Western Ghats forest recordings are geographically closer to the game's broad region than generic international ambience, but neither is from the fictional town. The lakeshore recording has no confirmed local provenance. Keep all of them as audition candidates only until a person listens and approves the actual sound.

## Selection rules

- **Hard exclusion:** no horns, traffic, engines, scooters, cars, passing-vehicle recordings or road-noise ambience. Outdoor beds should be birds, leaves, gentle wind, rain and water appropriate to the location.

- Choose no more than two or three cues for the first pilot.
- Prefer short, soft and non-fatiguing sounds. Avoid sharp, arcade-like, metallic or high-pitched cues.
- A hover cue is not a priority: the game is Android-first and touch interfaces have no hover.
- Test at low volume alongside dialogue and ambience. UI audio must never compete with story text.
- Check the source file's duration, peak level and file size before bundling. Keep only the chosen files under `public/audio/sfx/ui/`.
- Record the exact filename, creator, source URL, licence, modifications and SHA-256 in `docs/AUDIO-ASSET-REGISTER.md`.
- Do not hotlink these source URLs from the game. They are audition links only; shipped audio must be local/offline.

**Important:** The shortlist is not an artistic approval. The files have not been auditioned in the game mix, so none is wired to an interaction yet.


## Procedural CC0 sound library — foleykit (new research lead)

[foleykit](https://github.com/rudqlsdla/foleykit) is an open-source procedural sound generator. It contains no recordings or samples: sounds are synthesized from noise and oscillators, and the project publishes a browser audition catalogue of 1,000 sounds at [Listen to foleykit](https://rudqlsdla.github.io/foleykit/).

Useful families to audition:

- **Soft UI set:** restrained wooden taps, soft clicks, selection, toggle, open/close and notification-style cues. This may fit the game's touch-first interface better than bright arcade sounds.
- **Nature:** drizzle, rain on a window, rain on leaves, distant birds, songbirds, crickets, gentle wind, leaf movement, soft rain and quiet water-like outdoor beds. These are synthetic sound-design impressions, not field recordings or species-accurate wildlife recordings.
- **Everyday props:** doors, switches, desk objects and footsteps may be useful as prototypes, but each sound still needs listening and contextual review.

**Rights are split by output type:** foleykit's source code is MIT licensed; rendered audio is dedicated under CC0 1.0 Universal. See [sound-output licence](https://github.com/rudqlsdla/foleykit/blob/main/LICENSE-SOUNDS.md) and [source-code licence](https://github.com/rudqlsdla/foleykit/blob/main/LICENSE).

The project can render WAV files locally with Python 3.10+ and NumPy, SciPy and SoundFile. This is an offline production tool, not a runtime dependency; we should render only selected IDs and seeds, then store the resulting local files in the game. The README reports 24-bit WAV release exports and automated technical checks, but those checks do not replace human listening.

**Status:** Research lead only. Mira has inspected the source descriptions and licence text, not listened to the generated audio. No foleykit output has been approved or added to the game.

## Runtime interface sounds

The game now synthesizes three lightweight interface cues locally with the Web Audio API: a soft click, a gentle toggle tone and a short panel-opening accent. They are offline, require no bundled recordings or third-party audio library, and can be disabled independently in Settings under **Interface sounds**. The previous WAV sketches were removed because they were not reliably audible in the preview workflow; they are not runtime assets.


## New room/fan candidates (27 December 2026)

The Bangalore residential recordings and Mumbai room-tone candidate have been rejected because their urban/vehicle context conflicts with the peaceful nature-only direction. The remaining Karnataka post-rain recording, gentle rain and ceiling-fan candidate still require human audition and loop review. None is approved or bundled.
