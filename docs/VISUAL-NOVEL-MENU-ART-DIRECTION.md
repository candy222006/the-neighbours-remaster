# Visual Novel Menu Art Direction and UX Brief

**Status:** researched design direction; implementation specification, not final visual approval  
**Updated:** 1 January 2027  
**Primary device:** Realme P4 Pro, Android, landscape  
**Project:** THE NEIGHBOURS REMASTER

## 1. Purpose

Replace the current generic-feeling title presentation with a cohesive, authored visual-novel interface. The goal is not to disguise a web page with decorative CSS. The game may continue to use its current Vite/TypeScript/DOM renderer internally, but the player-facing composition must read as a deliberately art-directed game.

This brief is based on:
- Candy's supplied Desert Stalker and Innocent Witches menu references.
- Ren'Py's documented separation of scene imagery and interactive screens, its main-menu/game-menu conventions, and its reusable navigation/save/load/preferences patterns.
- Custom VN GUI examples that carry one art direction through title, dialogue, choices, save/load, preferences, gallery and confirmation screens.
- Existing THE NEIGHBOURS source and established art bible. No new characters, story facts or locations are authorised here.

## 2. Research findings

### 2.1 Main-menu composition
- A full-bleed, story-specific background gives the game its first emotional impression.
- The title mark and navigation should be composed into deliberate negative space rather than placed in arbitrary floating cards.
- A character can be a focal point, but the environment must still establish the world and should not be obscured by controls.
- Navigation can be a quiet vertical list, a horizontal bar, or a physical/in-world object. The correct choice depends on the artwork's composition; it should not be chosen before the background layout is sketched.
- Hover/focus/pressed states should be legible and restrained. Desktop hover must have a touch equivalent.

### 2.2 Menu family
A polished VN interface is a family of connected screens:
- Title / main menu.
- Continue and Load, with visible save metadata and thumbnails where supported.
- Save, with clear slot state, date/time, chapter/location and overwrite confirmation.
- Settings / Preferences, including audio, text speed, auto-advance, display and accessibility options that the game actually supports.
- Gallery / memories, showing locked and unlocked content honestly.
- History / backlog.
- Pause / in-game menu with Resume, Save, Load, Settings, History and Return to Title.
- Credits, About and confirmation dialogs.

All these screens should share typography, frame language, spacing, transitions, focus states and background treatment. Do not build decorative buttons that have no action behind them.

### 2.3 Loading and boot
- Keep the boot/loading screen distinct from the title menu.
- Use the game's own logo and approved artwork; provide a real progress or loading-state signal where possible.
- Avoid flashing an unrelated intermediate app/web layout between boot and title.
- Respect reduced-motion preferences and keep animations lightweight on mobile.

## 3. Art direction for THE NEIGHBOURS

### 3.1 Mood and visual language
- Mature, warm, grounded, cinematic and welcoming.
- Western Ghats / coastal Karnataka landscape: lush greenery, humid atmosphere, warm late-afternoon or early-evening light, generous vegetation and spacious homes.
- Illustrated / painterly semi-realistic environment art consistent with the project's art bible; do not switch to 3D-rendered realism or anime UI because the references use different production styles.
- Refined typography, warm ivory text, deep forest/charcoal shadows and restrained brass/earth accents.
- No neon cyber styling, generic glassmorphism, dashboard panels, browser-like nav bars or stock-template cards.

### 3.2 Title-screen scene
- Use a canon-checked environment. Grandparents' home is the first candidate location because it is the established arrival anchor.
- The house architecture, garden, veranda and sightlines must be verified against story/world documentation before final artwork.
- Compose the environment as a single coherent wide illustration with layered depth and controlled light.
- Reserve a quiet area for the logo/menu; do not place text over busy foliage, faces or important architectural detail.
- Character presence is optional and must use approved reference-consistent art. Do not add a character solely to fill space.
- Subtle ambient animation may include foliage, light, rain/mist or small environmental movement, but no perpetual heavy animation.

### 3.3 Interface language
- Main menu controls should feel like a bespoke VN interface, not generic website buttons.
- Use a strong primary action (New Game or Continue, depending on save state), with secondary navigation visually quieter.
- Avoid displaying duplicate or confusing actions. If no save exists, Continue should be absent/disabled and Load should clearly explain empty slots.
- The interface must be keyboard/focus accessible and fully touch-operable.
- Text must remain readable over every background crop and at phone viewing distance.

## 4. Landscape and Realme P4 Pro constraints

- Design canonical layouts for landscape first; do not design portrait and crop it.
- Treat 16:9 as a composition reference, not a hard-coded assumption. Use the actual viewport aspect ratio and safe areas.
- Support short landscape heights, including the space consumed by Android system gestures/cutouts.
- Keep touch targets comfortably large (target at least 44 CSS px; larger for primary actions), with sufficient separation.
- Keep critical UI inside safe insets. Avoid placing small links along the extreme edge.
- Maintain stable composition across desktop 16:9, wide phone landscape and narrower landscape ratios.
- Use responsive art positioning/cropping rather than stretching images.
- Avoid expensive blur filters, large animated layers and excessive full-resolution transparent textures.
- Browser emulation is useful but does not count as a Realme physical-device test. Device verification remains pending until the Android wrapper is available.

## 5. Screen-by-screen design requirements

### Title / main menu
- Full-bleed approved environment artwork.
- Integrated logo and a single coherent navigation group.
- New Game, Continue (only when valid save exists), Load, Gallery, Settings, Credits, Quit.
- Optional small version/build label; never let debug labels enter production.
- Subtle entrance motion and clear focus/pressed feedback.

### Load / Save
- Reusable save-slot component with screenshot/thumbnail, chapter, in-world date/time, real-world save timestamp and slot status where available.
- Empty slots must be visually distinct from populated slots.
- Page navigation and auto/quick saves only if supported by the save model.
- Confirm destructive overwrite and deletion actions.
- Phone layout must preserve readable metadata and usable slot controls.

### Settings
- Organise actual supported options into clear groups.
- Use sliders/toggles with visible values and immediate feedback.
- Include text size and reduced-motion/accessibility options only when implemented.
- Never display a fake control that does not persist or affect the game.

### Gallery / memories
- Respect existing unlock state and save boundaries.
- Distinguish locked, available and viewed content.
- Use the same frame and transition language as other menus.

### Pause / in-game menu
- Preserve the active scene behind a controlled dim/blur layer where performance permits.
- Resume must be the clearest exit.
- Save/Load/History/Settings and Return to Title should use the shared navigation system.
- Confirm return-to-title when unsaved progress could be lost.

### Loading
- Distinct from the title menu.
- Use approved artwork/logo, lightweight motion and an honest loading indicator.
- No fabricated percentage if actual progress is unavailable.

## 6. Interaction and motion principles

- Every button has idle, focused/hover, pressed and disabled states as applicable.
- Touch feedback replaces hover-only information on phones.
- Transitions should be short and purposeful; respect reduced motion.
- Avoid animating text or controls in ways that impair reading.
- Preserve the current save/start wiring unless a separately tested change is required.
- Keep UI semantic and accessible: labelled regions, keyboard navigation, visible focus and appropriate contrast.

## 7. Production sequence

1. Complete and verify the existing landscape layout foundation.
2. Audit canonical grandparents' house descriptions, existing location assets and camera viewpoints.
3. Create a text-only composition sheet: scene view, menu negative space, title/logo placement and alternate crop notes.
4. Produce one environment artwork review candidate. Keep it out of runtime until Candy approves it.
5. Build a visual prototype of the title screen using approved art and the actual game controls.
6. Design a reusable menu design system and implement the Load/Save/Settings/Gallery/Pause family.
7. Test browser layouts at desktop and multiple landscape phone ratios.
8. When the Android wrapper exists, test on the Realme P4 Pro physically; adjust safe areas, text and touch targets.
9. Only then proceed to wider environment/map/interactive-place production using the same approved art direction.

## 8. Non-goals and approval gates

- This brief does not approve the existing SVG house candidate or any new environment art as canon.
- No external asset pack is approved for use merely because its site is free. Check the individual asset's licence, creator, attribution and commercial/distribution terms.
- Do not copy the supplied commercial game references, their logos, characters, exact compositions or distinctive UI assets.
- Do not invent new locations or alter the established house architecture.
- Do not replace the runtime architecture or introduce a new engine as part of this UI task.
- Final environment artwork and any major character placement require Candy's visual approval before entering runtime.


## 9. Research references

These references informed interface conventions and visual-design principles; they are not assets to copy.

- Ren'Py, Screens and Screen Language: https://www.renpy.org/doc/html/screens.html
- Ren'Py, Special Screen Names (main menu, navigation, save/load): https://www.renpy.org/doc/html/screen_special.html
- Ren'Py, GUI Customization Guide: https://www.renpy.org/doc/html/gui.html
- Ren'Py, Saving, Loading and Rollback: https://www.renpy.org/doc/html/save_load_rollback.html
- Ren'Py tutorial UX overview: https://www.renpy.org/doc/html/tutorial.html
- Vintage Romantic GUI (example of one visual system spanning title, dialogue, choices, save/load, preferences, history and gallery): https://julliet-tales.itch.io/vintage-romantic-gui
- Negligee: Spring Clean UI case study (main menu, settings, load/save, gallery and pause UI): https://motionlessani.artstation.com/projects/WKLaWJ
- Stolen Destiny GUI case study (story tone reflected in title screen, hover states and preferences): https://kellygibbsdesign.com/ux_game.html
- Dark Coffee UI design process (consistent interface language across main menu, pause and settings): https://gamedev.net/blogs/entry/2298427-making-the-interface-part-of-the-comic-ui-design-i
- Coffee Talk screenshot reference: https://www.mobygames.com/game/138352/coffee-talk/screenshots/
- Our Life: Beginnings & Always official Steam page: https://store.steampowered.com/app/1129190/Our_Life_Beginnings_Always/
