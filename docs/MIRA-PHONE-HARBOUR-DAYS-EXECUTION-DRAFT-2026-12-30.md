# Phone Harbour Days integration — execution draft

**Date:** 30 December 2026  
**Owner authorization:** Candy's 30 December 2026 feature-completion authorization  
**Technical owner:** Mira  
**Base:** `main` at `bdb2f62caa711ec0a6bb8fca2b3ae3ae885a7177`

## Inspection result

Harbour Days is suitable for the existing phone Games app as a bounded reuse task:

- `src/world/harbour-days.ts` contains a pure deterministic simulation and state normalisation.
- `renderComputerHarbour` already reads/writes the existing `harbour-days-state:` save flag. Reusing this renderer preserves the same business state across computer and phone.
- The existing stylesheet already switches stats to two columns and upgrades to one column below 620px.
- The current UI is not phone-integrated, identifies itself as computer-only, and has several 38px controls. Touch-target polish and phone-specific navigation/copy are required.

## Implementation contract

1. Add Harbour Days as a third card in the phone Games library.
2. Reuse `renderComputerHarbour` with an explicit `'phone' | 'computer'` surface argument; retain the default computer behaviour and desktop entry unchanged.
3. Add a phone-only Back to Games control. It must return to the phone library without resetting the shared simulation or save flag.
4. Keep the existing `harbour-days-state:` key, simulation functions, business economy, forecast, report history and save restoration unchanged.
5. On coarse-pointer devices, make the price slider and Harbour Days action/upgrade controls at least 44px high. Keep the existing responsive one-column upgrade layout.
6. Add focused regression tests for phone library discovery, launch and return routing, desktop compatibility, and touch sizing.

## Explicit exclusions

- No second simulation, save key/schema, new progression system, new dependencies or external services.
- No changes to story, dialogue, NPC-authored content, character canon or artwork.
- No desktop feature removal or desktop navigation regression.
- No Android packaging or device acceptance claim.

## Verification and completion

- Run focused phone Games and Harbour Days tests, then the complete `npm test` suite.
- Run story graph lint, asset manifest checks, TypeScript/production build and production-bundle validation on the exact final head.
- Merge only if the exact final head passes all required checks and the PR remains mergeable.
- Record the merged SHA, verification evidence, remaining work and next specific action in the technical handoff.
