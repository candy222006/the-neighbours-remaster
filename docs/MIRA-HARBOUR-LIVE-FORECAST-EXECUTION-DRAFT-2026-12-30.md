# Harbour Days live forecast feedback — execution draft

**Date:** 30 December 2026  
**Owner authorization:** Candy's 30 December 2026 feature-completion authorization  
**Technical owner:** Mira  
**Base:** `main` at `6b11f503fd98c156a8d76578920173e75980f365`

## Inspection finding

In `renderComputerHarbour`, the menu-price slider's `input` handler updates the saved price and the visible price label, but does not refresh the forecast panel. The panel is only recalculated on the next full render (for example, after restocking or opening the day). This conflicts with the visible hint that the forecast updates when price changes.

## Implementation contract

1. Keep the existing price slider and its live drag interaction.
2. Extract/reuse a small in-render forecast refresh function that recalculates visitor estimate, stock recommendation/gap and promotion hint from the current `sim`.
3. Call it on initial render and every slider `input` event, without rebuilding the dashboard or replacing the slider during drag.
4. Preserve the existing deterministic forecast model, price bounds/increments, save key, state shape, desktop and phone presentation.
5. Add focused UI regression coverage proving the slider input updates the forecast and that the update path does not call the full renderer.

## Explicit exclusions

- No changes to business economics, visitor formula, prices, upgrade costs, day progression, reports, save schema or game-over rules.
- No story, dialogue, artwork, new game, dependency or online service changes.
- No Android packaging or device acceptance claim.

## Verification and completion

- Run focused Harbour Days simulation/UI tests, then the full `npm test` suite.
- Run story graph lint, asset manifest checks, TypeScript/production build and production-bundle validation on the exact final head.
- Merge only after all checks pass and the PR remains mergeable.
