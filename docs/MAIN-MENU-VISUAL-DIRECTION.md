# Main menu visual direction and implementation plan

**Status:** design proposal; no runtime changes in this PR  
**Baseline:** `main` at `7385c567ac6085898e28c0d3a58e002a53781f06`  
**Creative owner:** Avi  
**Technical implementation:** Mira  
**Narrative boundary:** Avi retains story, dialogue, character arcs, continuity and canon.

## 1. Design intent

The title screen should feel like arriving in a quiet, lived-in coastal Karnataka neighbourhood — not opening a website, dashboard or generic visual-novel template.

The quality bar is cinematic composition, deliberate typography and art-led atmosphere. The references supplied by Candy are inspiration for polish and hierarchy only; their fantasy, science-fiction and adult-game imagery or visual identities are not to be copied.

The emotional register is intimate, warm, grounded and quietly inviting. Avoid flashy neon, sci-fi HUDs, ornate fantasy frames, overly glossy gradients and oversized generic buttons.

## 2. Proposed composition

Landscape-first, designed around a 16:9 game viewport and then checked at narrow landscape-phone sizes.

- **Scene:** a full-bleed neighbourhood/environment composition. The setting should carry most of the visual weight; title/menu controls should occupy a calm, intentionally reserved area rather than cover the focal point.
- **Title placement:** a compact, confident wordmark in the left third or upper-left safe region, with enough negative space to remain readable against the scene. Avoid the current oversized centred two-line title treatment.
- **Menu group:** a restrained vertical group aligned to the title. Primary action is visually unmistakable; secondary actions are quieter text/icon treatments with clear hover, focus, pressed and disabled states.
- **Atmosphere:** controlled tonal grading and layered contrast to make the scene legible. Keep environmental motion out of this first slice; no animated cutscene or elaborate title animation.
- **Information:** version/build metadata, if needed, stays subtle and peripheral. No permanent website navigation bar.

### Suggested menu hierarchy

1. **Continue** — shown only when a valid saved story exists; becomes the primary action when available.
2. **New story** — always available, with a confirmation step if it would overwrite/replace the active slot.
3. **Save slots** — opens the existing slot management.
4. **Settings** — opens existing preferences.
5. **Credits** — opens existing credits.

The exact wording should preserve the game's existing actions and player expectations. Do not add gallery, quit or online/community links without a product requirement.

## 3. Visual language

- **Palette:** deep leaf green / shaded veranda, warm ivory, muted terracotta and restrained brass/sunlight accents. Use colour to support hierarchy, not decoration.
- **Typography:** expressive editorial serif or approved display face for the title; highly legible restrained sans-serif for controls and metadata. Check actual font licensing and offline availability before adding any font dependency.
- **Surfaces:** avoid a stack of opaque rectangular buttons. Use spacing, subtle rules, tonal panels and restrained translucent backing only where contrast requires it.
- **Controls:** consistent hit areas, keyboard focus, touch feedback and disabled/selected states. Keep labels readable at phone scale.
- **Depth:** use the scene, controlled shadows and layered contrast; don't simulate depth with excessive cards, borders or glassmorphism.

## 4. Existing implementation and assets audit

Current title UI is authored in `src/main.ts` inside `.title-screen`, with title styles in `src/style.css`. It currently uses a CSS-built placeholder landscape, centred title/copy, one large rectangular primary button and stacked text actions. The game shell also has a persistent horizontal `.topbar` with many text tabs; that shell is explicitly outside this first title-screen slice.

Existing title actions and IDs to preserve:
- `start-button`
- `continue-button` (conditional)
- `save-slots-button`
- `title-settings-button`
- `credits-button`

The repository contains environment source artwork under `art-bible/`, including:
- `bg01_grandparents_house_exterior.png`
- `bg07_green_walking_path.png`
- `bg08_town_square.png`
- `bg09_market_street.png`
- `bg10_lakeside.png`

These are source/reference assets, not automatically approved optimized runtime files. Before using one in the menu, verify its art-bible approval/fit and create an optimized runtime export in `public/images/` through the established asset workflow. Do not link multi-megabyte art-bible source files directly from the runtime. Do not generate or invent replacement character/environment artwork in this slice.

## 5. First implementation slice

Once this direction is reviewed, implement a contained title-screen-only PR:

1. Replace the current title-screen composition and CSS without changing story, save schema, world simulation or navigation behavior.
2. Preserve existing action handlers and save-slot semantics.
3. Make Continue conditional on a valid save and give it correct hierarchy when present.
4. Keep New Story safe around existing saves; do not silently overwrite.
5. Add responsive layout rules for 16:9 and narrow landscape Android viewports, including `env(safe-area-inset-*)`, readable type, minimum touch targets and overflow checks.
6. Add reduced-motion support. The first slice should remain visually complete with motion disabled.
7. Include before/after screenshots at representative landscape dimensions in the implementation PR.

## 6. Out of scope

- Persistent in-game navigation redesign (separate follow-up).
- Dialogue presentation redesign (separate follow-up).
- Loading-screen redesign, cinematic title sequences, animated cutscenes or character choreography.
- New character art, generated environmental art or unapproved asset replacement.
- Story/dialogue/canon edits, save-schema changes or gameplay changes.
- Android packaging/device validation in this phase.

## 7. Acceptance checks

- The screen reads as a game title screen, not a responsive website landing page.
- The environment is the visual anchor; title and menu controls feel composed into the scene.
- No persistent website-style tab strip appears on the title screen.
- Primary and secondary actions have immediate, obvious hierarchy.
- Existing New Game, Continue, Save Slots, Settings and Credits behavior is preserved.
- No save is silently overwritten.
- Landscape phone layouts remain legible and usable without clipping or horizontal scrolling.
- Touch targets, keyboard focus, contrast and reduced-motion behavior are checked.
- Automated tests, typecheck and production build pass.
- The PR documents screenshots and any manual visual checks not performed.

## 8. Suggested review sequence

1. Review this visual direction and confirm the proposed art-led, grounded coastal-neighbourhood identity.
2. Confirm which existing environment source image is the best candidate for an optimized title-screen export, or keep the current CSS environment temporarily if no source is approved for this use.
3. Implement the title screen as an isolated runtime slice.
4. After the title screen is accepted, carry the shared visual language into the in-game shell and dialogue screen in separate PRs.


---

## Revised creative quality gate — 29 December 2026

The earlier proposal's CSS-built landscape and restrained text-menu direction is not the final target. Candy has supplied two game-menu references that establish the expected level of polish, character prominence and Live2D-style animation. They are quality/composition references only; do not copy their art, characters, logos or UI identity.

The final menu must be an original, full-bleed, art-led game composition in landscape 16:9, adapted to narrow landscape Android viewports. Use a richly detailed coastal-Karnataka environment and one established adult character as a major focal point. Compose a distinctive menu panel into the scene. The title, character, environment and controls must look like one deliberately art-directed game screen — not a website landing page, dashboard, generic button stack or profile-card gallery.

The featured character needs genuine Live2D-style 2D animation or an equivalent authored layered rig/frame system: subtle breathing, natural blinking, small head/eye movement and hair/accessory response where source layers permit. A flattened portrait wobble, procedural stickers or CSS scale loop is not accepted as finished character animation. OpenBone remains only a candidate until an actual rig is authored, rendered and measured on mobile.

The current screenshots show broken image placeholders and do not pass acceptance. Mira's one immediate technical task is limited to diagnosing/fixing concrete existing title/loading asset path, bundling or deployment-root defects. She must preserve current menu behaviour and not redesign the UI, create art, start a renderer project or add an animation dependency. If no repository-side defect reproduces, she reports evidence and stops.

Avi owns the visual design and production: environment key art, featured-character layers/expressions, animation source material, title/logo artwork and manifest. After the story gates and controlled story integration, Mira integrates the approved package into the existing runtime, preserving save/menu behaviour and implementing local asset loading, composition, animation playback, responsive landscape handling, reduced-motion fallback and performance checks.

Acceptance requires reviewed 16:9 and narrow-landscape screenshots, all assets loading in the built/deployed offline runtime, genuine authored character animation with fallback, working existing menu actions and save safety, no placeholders/broken images, and exact-head technical verification. Automated tests alone do not constitute visual acceptance. Avi owns creative/product acceptance; Mira supplies technical evidence.
