# Phone/computer cross-system acceptance — execution draft

**Date:** 30 December 2026  
**Owner authorization:** Candy's 30 December 2026 feature-completion authorization  
**Technical owner:** Mira  
**Base:** `main` at `2899961fb735820703d9d5e53015da35bf26a749`

## Acceptance scope

Verify the existing phone and computer systems together without adding features:
- Save/load and recovery for phone reminders, computer-to-phone and phone-to-computer handoffs.
- App routing and shared source-of-truth state.
- In-game day/period behaviour and journal/history links.
- Offline local browser content.
- Narrow landscape scrolling and game-control sizing.
- Reduced-motion fallbacks.

## Inspection result

Existing focused tests already cover save-slot migration/recovery, reminder lifecycle and due periods, objectives/My Plans/calendar, family call history, player phone messages, offline browser routes/search, bidirectional computer handoffs, Last Stand and Tidebound input, and phone game navigation.

The acceptance test will explicitly lock down the remaining integration assertions: cross-device payload retention in `restoreSave`, phone app content scrolling in short viewports, Last Stand landscape sizing, Tidebound coarse-pointer controls, and reduced-motion styling for phone game controls.

## Implementation contract

1. Add tests only; no runtime code or state-schema changes.
2. Assert that `phone-reminder:v1:` and `computer-device-handoffs:v1:` survive the shared save-restoration retention path.
3. Assert the phone app content remains scrollable, Last Stand has a coarse-pointer landscape layout, Tidebound retains 44px touch targets, and phone game controls respect reduced-motion preferences.
4. Keep existing save, world-clock, journal, offline-browser and two-way handoff tests as the evidence for those systems.
5. Explicitly record that Android packaging and physical-device checks have not been performed.

## Completion condition

The exact final head passes the complete CI workflow. Automated acceptance is complete only for the tested browser/runtime paths; device-only checks remain open for the final delivery gate.
