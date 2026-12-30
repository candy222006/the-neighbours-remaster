# Tidebound Trail phone touch robustness — execution draft

**Date:** 30 December 2026  
**Owner authorization:** Candy's 30 December 2026 feature-completion authorization  
**Technical owner:** Mira  
**Base:** `main` at `93f09fb3838e4fc3f1da92720a4777c6665ab64f`

## Inspection finding

Tidebound Trail supports phone touch input, but several controls fall below the 44px touch-target standard already used by Last Stand:
- Direction pad cells are 42px wide by 38px high.
- Overlay action buttons have a 38px minimum height.
- Stage selection and game action buttons do not have a consistent coarse-pointer minimum.
- Input is cleared on window blur, but the run does not explicitly clear touch/keyboard input when the document becomes hidden.

## Implementation contract

1. Add a coarse-pointer rule giving Tidebound's direction pad, dash, stage selection, resume/back, game action and overlay buttons at least 44px minimum width/height where appropriate.
2. Preserve the existing D-pad grid layout and its relative spacing; avoid inflating desktop controls.
3. Add a document `visibilitychange` handler that calls the existing `clearInput` when the page becomes hidden; remove the handler when the run stops.
4. Keep existing window blur handling and pointer capture/release behaviour.
5. Add focused regression tests for touch sizing and hidden-document input cleanup.

## Explicit exclusions

- No changes to Tidebound levels, map layouts, hazards, movement speeds, dash cooldown, health, unlock progression or save format.
- No changes to Last Stand, desktop game rules, story, dialogue, artwork, dependencies or online services.
- No Android packaging or device acceptance claim.

## Verification and completion

- Run focused Tidebound UI and simulation tests, then the full `npm test` suite.
- Run story graph lint, asset manifest checks, TypeScript/production build and production-bundle validation on the exact final head.
- Merge only after all checks pass and the PR remains mergeable.
