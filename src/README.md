# Game source

The application entry point is `main.ts`; responsive visual-novel presentation lives in `style.css`.

The current slice contains:
- A title screen and opening arrival sequence.
- Illustrated CSS scene compositions as temporary art placeholders.
- Dialogue presentation and branching choices.
- Dialogue history and text-size settings.
- Local save and continue using browser storage.

Planned modules as the game grows:
- `story/` — chapter content, dialogue and choice data.
- `characters/` — character definitions, portraits, expressions and dialogue voice.
- `scenes/` — illustrated backgrounds, staging and transitions.
- `systems/` — relationships, calendar, events and save data.
- `ui/` — reusable visual-novel screens and interaction components.

Keep authored story content separate from interface logic and game-state systems wherever practical. Final character and background art must use approved, consistent references rather than temporary placeholders.
