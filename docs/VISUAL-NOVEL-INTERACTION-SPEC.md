# Visual-novel interaction and touch UX specification

**Status:** approved design direction; implementation pending  
**Date:** 1 January 2027  
**Platform:** landscape-first Android WebView, with desktop browser support  
**Implementation constraint:** retain the existing Vite + TypeScript + lightweight DOM/CSS + Anime.js architecture. This document adapts proven Ren'Py interaction ideas; it does not authorize an engine migration.

## Product principle

> The game screen shows the story; the phone shows Candy's life; the map shows the neighbourhood; Settings controls the experience.

The gameplay view must remain artwork- and dialogue-led. It must not become a dashboard or permanent toolbar. Keep routine controls as small, understated icons integrated into the scene's negative space. Avoid feature-name labels on the gameplay HUD. Use restrained opacity, clear hit targets, focus/pressed feedback and subtle transitions. Text labels and explanations belong in the relevant screen, tooltip, accessibility name or Settings—not permanently beside every icon.

The phone and map are separate in-world entry points:
- **Phone:** opens Candy's smartphone and its app launcher.
- **Map:** opens the neighbourhood destination directory and resident-availability view.
They must not be combined into one panel or represented as free-roam movement. The existing map is a location directory, not continuous free-roaming navigation.

## Gameplay surface

- Full-screen illustrated scene with first-person perspective and no third-person Candy portrait.
- Dialogue box and speaker presentation remain visually dominant when dialogue is active.
- A small contextual icon cluster may expose only the most useful in-world actions, especially Phone and Map. Additional system controls appear on demand through a subtle quick-menu affordance, gesture or keyboard shortcut.
- No persistent numerical relationship, money, hunger, thirst, stamina, inventory or other personal-stat readouts on the gameplay HUD.
- No permanently visible feature-name text labels. Icons need accessible names and discoverable help in Settings.
- All controls must remain reachable by touch, mouse and keyboard where applicable. Hover feedback is supplementary, never the only feedback.
- The hide-interface action must leave a discreet, always-reachable reveal affordance. Hiding the interface must never trap the player or hide a critical confirmation.

## Ren'Py-inspired feature family

Provide the quality-of-life behaviours players expect from polished visual novels, while keeping the gameplay surface uncluttered.

### Reading and dialogue
- Dialogue advance by tap/click or the established keyboard action.
- History/log with speaker attribution and readable dialogue replay.
- **Rollback:** step back through previously presented dialogue interactions, one at a time (or repeatedly), restoring the corresponding story state so the player can reread text they tapped past.
- **Replay after rollback:** the player does not need a separate Roll-forward button or gesture. The ordinary dialogue tap advances from the rolled-back point through the already-seen sequence in its original order until the player catches up to their former position. After catching up, ordinary taps continue new dialogue.
- Preserve the existing sequence/state while replaying. Do not duplicate side effects, award money/items twice, resend messages, or re-trigger one-time events merely because the player is rereading. If the player makes a different permitted choice, branch handling must be explicit and state-consistent.
- Keep the History screen as a separate read-only transcript; selecting a history entry may offer a deliberate jump-back only if supported, but simply browsing history must not alter story state.
- Auto-forward with a configurable delay and a clear pause/stop action.
- Skip controls with preferences for previously read non-choice passages; never silently skip unresolved choices or unread critical content.
- Per-slot read-text tracking and dialogue speed remain respected.

### Saves and menus
- Save, load, autosave and quick-save/quick-load.
- Slot previews, timestamps, chapter/location context and safe overwrite confirmation.
- Pause/game menu, preferences, history, help and confirmations.
- Screenshot capture using a truthful in-game/browser-supported implementation; do not claim access to device screenshots or filesystem permissions that are not implemented.
- A reversible hide-interface mode.
- Save/load/rollback operations must preserve active-slot isolation and existing save migration guarantees.

### Preferences and accessibility
- Dialogue text size and speed.
- Auto-forward delay and skip policy.
- Dialogue-window visibility, opacity, size and appearance.
- UI icon visibility/opacity and quick-menu behaviour.
- Music, ambience, effects and voice settings when those channels are implemented; do not expose nonfunctional audio controls.
- Animation intensity and reduced-motion mode.
- Touch gesture enablement, sensitivity, mappings and conflict handling.
- Keyboard/mouse shortcuts, focus visibility, readable contrast and accessible control names.
- Optional confirmation for destructive or easy-to-trigger actions such as loading over progress, quick-load and leaving an active scene.
- Settings are the complete discoverability/configuration surface even when gameplay controls remain icon-only.

## Ren'Py-inspired touch gestures

Ren'Py's official gesture recognizer classifies swipes into eight compass directions and supports mapping gesture sequences to actions on touch devices. Its documentation also describes long-press behaviour and alternate activation. We should adapt the interaction model—not copy Ren'Py implementation details or imply that this project runs Ren'Py.

### Proposed default gesture map

| Gesture | Proposed action | Safety rule |
|---|---|---|
| Swipe up | Open the compact game/quick menu | Ignore when starting on a choice, text input, scrollable panel or active drag. |
| Swipe down | Toggle dialogue/interface visibility | When hidden, preserve a visible reveal handle and accessible reveal shortcut. |
| Swipe right | Step back to the previous dialogue interaction | Only in active dialogue; never when interacting with a map, phone, inventory list or scrollable content. |
| Swipe left | No default action | Leave unassigned to avoid inventing a separate forward command; normal tap/click replays the rolled-back sequence. |
| Long-press on dialogue area | Open contextual reading controls (history, auto-forward, skip, hide UI) | Do not advance dialogue on release; cancel if movement exceeds the long-press radius. |
| Long-press on a character/object hotspot | Show its contextual inspection/action affordance | Must not trigger a purchase, irreversible choice or intimate action. |
| Configurable multi-direction gesture | Optional accessibility/help or user-assigned action | Off by default until explicitly enabled and explained in Settings. |

These are project defaults proposed for usability, not claims about Ren'Py's default bindings. Gesture mappings must be configurable and individually disableable. Provide an on-screen gesture guide in Settings.

### Gesture recognizer requirements

- Use a deliberate movement threshold, time window and direction tolerance; ignore small finger drift.
- Track the touch start target and cancel recognition when the gesture begins on an interactive control, input, choice, scroll container, drag handle or map interaction.
- Prevent browser page navigation/overscroll from hijacking game gestures where the game surface owns the interaction; preserve normal scrolling inside phone apps and long content.
- Never interpret a gesture as both a dialogue action and a UI action.
- Never bind a single casual swipe to a destructive or consequential action.
- Rollback gestures operate only in a valid dialogue context and show subtle feedback. There is no dedicated roll-forward gesture: normal dialogue tap/click replays forward through the rolled-back sequence.
- Long-press must not conflict with text selection, native accessibility, browser context menus or hotspot activation.
- Respect reduced motion and touch accessibility settings. Provide non-gesture alternatives for every action.
- Test on narrow landscape touch emulation and, later, the actual Realme P4 Pro. Emulation is not physical-device acceptance.
- Gesture recognition must be suspendable while modal overlays, save/load confirmation, keyboard input, text entry or active choice selection are in progress.

## Phone: Candy's personal device

All player/personal statistics live inside the phone, not on the gameplay HUD. The phone is a believable in-world smartphone with separate apps, not one giant stats page.

Required app architecture:
- **Profile:** money/wallet summary and personal information/status.
- **Relationships:** per-character relationship dimensions and relevant memories; do not flatten all dimensions into one score.
- **Needs:** implemented needs such as hunger, thirst and stamina, with clear explanations and no invented mechanics.
- **Body:** applicable adult-player body statistics only, and only when the mechanic exists in the game. Any sensitive personal statistic remains private to the active save slot.
- **Inventory:** owned items and relevant item details.
- **Journal:** story moments, encounters, activities, discoveries and memories.
- **Messages / Calls:** existing conversations, family communications, authored calls and notifications.
- **Calendar:** dates, plans, reminders and due alerts.
- **Developer/Cheats:** optional player-controlled testing controls for implemented stats (for example money, relationships and needs). Keep this inside the phone; do not leak cheat controls onto the gameplay HUD. Never create cheat controls for minors or friendship-only residents' adult content.

Do not present unavailable apps or unimplemented stats as functional. Reuse canonical state and save data rather than creating duplicate app-specific copies. Keep each app scoped, readable and navigable.

## Map: neighbourhood directory

- A separate map screen with authored destinations, categories and resident availability.
- Preserve schedule-aware presence and location access rules.
- Clearly distinguish enterable destinations, open-area scene destinations and informational map entries.
- Map selection navigates to the supported destination; do not imply continuous character movement or free-roam pathfinding unless separately implemented.
- Return to the previous story/location context safely.

## Settings and quick menu

Settings is the complete preferences surface. It should expose all supported Ren'Py-inspired features and gesture mappings even though the gameplay HUD remains minimal. Organise options by Reading, Controls, Interface, Accessibility, Audio and Save/Load. Do not show controls for systems that do not exist yet.

The quick menu should be compact and context-sensitive. It may provide icon-only access to Save, Load, History, Auto-forward, Skip, Rollback, Settings and Hide UI when those actions are valid. Do not add a separate Roll-forward control: normal dialogue tap/click replays the rolled-back sequence. Phone and Map remain distinct in-world entry points.

## Visual and interaction quality bar

- Landscape-first composition designed around the Realme P4 Pro target; preserve safe areas and readable dialogue.
- High-quality illustrated scene art and bespoke iconography; no generic browser/dashboard styling.
- Consistent screen family: title, save/load, history, preferences, pause, confirmations, phone and map.
- Icons use one coherent visual language, subtle opacity and restrained feedback; touch targets remain comfortably usable despite small visual size.
- Transitions should feel intentional and quick, not delay ordinary reading.
- No persistent numeric stat HUD, large toolbar, decorative labels or feature clutter.
- The hide-UI reveal affordance is always reachable.
- Every feature must work, persist correctly and be tested; no decorative dead controls.

## Delivery sequence and acceptance gates

1. **Design contract:** this document and the current menu art-direction document agree on the minimal gameplay surface and complete supporting screen family.
2. **Source-backed implementation audit:** map each requirement to existing code, tests and actual behaviour. Mark existing, partial, missing or intentionally deferred. Do not rebuild existing functionality.
3. **Interaction foundation:** implement and test contextual quick menu, hide/reveal behaviour and touch gesture recognizer in a bounded slice.
4. **Reading controls:** verify stepwise rollback, normal-tap replay through the rolled-back sequence, history, auto-forward, skip rules and per-slot read tracking. No separate roll-forward button or gesture.
5. **Save/menu family:** verify save/load/autosave/quick-save, confirmations, screenshots and preferences without weakening migration or slot isolation.
6. **Phone and map refinement:** keep player stats inside phone apps; keep map and phone distinct; reuse existing state and navigation.
7. **Responsive QA:** desktop and narrow landscape browser tests first, then physical Android WebView/Realme P4 Pro acceptance when the wrapper exists.
8. **Polish:** icon art, opacity, focus/pressed feedback, transitions, reduced motion and accessibility.

Acceptance requires real interactions, correct state/persistence, no dead controls, no gesture conflicts with choices/scrolling, a reachable interface-reveal control, and successful regression tests. Do not claim physical-device acceptance from viewport emulation.

## Research references

- Ren'Py — Gestures: https://www.renpy.org/doc/html/gesture.html
- Ren'Py — Screens and Screen Language (buttons, alternate activation, screen variants): https://www.renpy.org/doc/html/screens.html
- Ren'Py — Configuration (long-press timing/radius and input configuration): https://www.renpy.org/doc/html/config.html
- Ren'Py — Customizing the Keymap: https://www.renpy.org/doc/html/keymap.html

The gesture direction mapping and interaction safeguards above are our own proposed design for THE NEIGHBOURS. Ren'Py is a reference, not the target engine.


## Clarification: rollback and replay semantics

Candy clarified the intended behaviour on 1 January 2027: rollback is primarily a way to recover dialogue the player tapped past. For example, if the player speeds through a scene and then notices an important line, they can step back to the earlier dialogue and reread it. From that point, an ordinary tap shows the next line in the original sequence; continued taps replay the already-seen lines until the player catches up, after which normal new dialogue continues. This is the standard rollback/replay experience, not a separate player-facing "roll-forward" mode or gesture. The implementation must preserve state and avoid duplicating one-time side effects during replay.
