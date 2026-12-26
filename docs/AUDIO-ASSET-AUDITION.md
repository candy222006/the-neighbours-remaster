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

## Selection rules

- Choose no more than two or three cues for the first pilot.
- Prefer short, soft and non-fatiguing sounds. Avoid sharp, arcade-like, metallic or high-pitched cues.
- A hover cue is not a priority: the game is Android-first and touch interfaces have no hover.
- Test at low volume alongside dialogue and ambience. UI audio must never compete with story text.
- Check the source file's duration, peak level and file size before bundling. Keep only the chosen files under `public/audio/sfx/ui/`.
- Record the exact filename, creator, source URL, licence, modifications and SHA-256 in `docs/AUDIO-ASSET-REGISTER.md`.
- Do not hotlink these source URLs from the game. They are audition links only; shipped audio must be local/offline.

**Important:** The shortlist is not an artistic approval. The files have not been auditioned in the game mix, so none is wired to an interaction yet.
