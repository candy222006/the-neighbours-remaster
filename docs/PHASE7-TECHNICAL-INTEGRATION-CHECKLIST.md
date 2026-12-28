# Phase 7 — Technical Integration Checklist (Mira-owned)

**Purpose:** define the existing runtime contracts that Avi-authored campaign content must integrate with. This is a technical checklist only. It does not author, revise or decide any story scene, dialogue, character arc, beat ID, route or campaign outcome.

## Ownership boundary

- **Avi supplies and owns:** authored scenes and dialogue, chapter/beat structure, character arcs, story decisions, narrative flags/memories and the intended recovery/callback rules.
- **Mira supports:** runtime integration, world/schedule coordination, persistence compatibility, resolver correctness and automated regression coverage.
- Do not invent story flags, beat IDs, NPC reactions or narrative objectives to fill a gap before Avi defines the requirement.

## Existing runtime contracts

| Concern | Existing interface | Integration rule |
|---|---|---|
| Conditional story choices | `getAvailableChoices(choices, state)` | Availability is flag-based. Relationship scores shape effects but must not hide dialogue options. |
| Choice effects | `applyChoiceEffects(state, effects)` | Relationship values stay bounded; memories and flags are deduplicated. |
| Authored scene presence | `getTownPresence(day, period, beatId, speaker, flags)` | Use authored day/period/beat windows. Exact scene appearances may override normal unlock requirements; do not replace this with free-roam schedule guesses. |
| Free-roam clock and place | `WorldState`, `currentWorldDay`, `currentWorldPeriod`, `peopleAt`, `allScheduledPeople` | Resolve residents against the current day, period, location and discovery flags. Keep story-scene presence and free-roam presence distinct. |
| Optional commitments | `getObjectiveStatus`, `transitionObjective`, `getScheduledObjectivesForDay` | Use explicit accept/decline/complete lifecycle and existing expiry rules. Do not create a second invitation state store. |
| Neighbour-home access | `beginNeighbourHomeVisit`, `moveWithinNeighbourHome`, `performNeighbourHomeAction` | Respect invitation/family access, room connectivity, resident availability, daily action limits and visit restoration. |
| Shared social memory | `rememberSocialConversation`, `getLatestSharedSocialMemory` | Only current participants know a shared event; callbacks must respect later-window timing and participant knowledge. |
| Persistence and journal | existing save flags, journal entries and retention helpers | Reuse stable IDs/flags. Preserve older save slots and retained critical flags; never infer narrative state from display text. |

## Required regression matrix when Avi provides a concrete integration request

- [ ] **Schedule and location:** the scene appears only in its authored time/place window; resident availability and access checks agree with the same world state.
- [ ] **Knowledge and eligibility:** a character can only use flags/memories they could know; relationship values affect authored outcomes, not option visibility.
- [ ] **Optionality and recovery:** missing an optional encounter does not silently block required mainline content; catch-up behaviour follows Avi's authored rule.
- [ ] **Invitation lifecycle:** if the authored content uses a commitment, accept/decline/expiry/completion all route through the existing objective engine and calendar.
- [ ] **Cross-system effects:** approved flags, memories, journal entries, schedule changes and location access update atomically and do not duplicate on reload.
- [ ] **Social memory:** group callbacks are visible only to participants who shared the event and only in valid later windows.
- [ ] **Home visit continuity:** any story-driven home access or interaction respects current room access, resident availability and save-restored visit state.
- [ ] **Save compatibility:** fresh, current and supported legacy saves resolve the same intended story eligibility without destructive migration.
- [ ] **Regression:** story/relationship validation, focused resolver tests, full automated suite, TypeScript and production build pass on the exact integrated head.

## Existing test anchors

- Choice eligibility/effects and story reachability: `tests/story.test.mjs`.
- Missed scene and family-call recovery: `tests/character-arc-recovery.test.mjs`, `tests/family-arcs.test.mjs`.
- Authored routine and free-roam resident schedules: `tests/resident-autonomy.test.mjs`, `tests/resident-activity-ledger.test.mjs`.
- Invitation and calendar lifecycle: `tests/objectives.test.mjs`, `tests/objectives-ui.test.mjs`.
- Neighbour-home access and save restoration: `tests/neighbour-home-lifecycle.test.mjs`, `tests/neighbour-home-visits.test.mjs`.
- Participant-only shared memory: `tests/social-memory.test.mjs`, `tests/ambient-social.test.mjs`.
- Save-slot and legacy migration: `tests/save-slots.test.mjs`, plus subsystem-specific normalization tests.

## Start condition

Do not implement story-specific changes from this checklist alone. Start only after Avi provides the authored content and the exact integration requirement. Until then, Mira may fix a confirmed technical regression that blocks the current accepted runtime, but must not expand narrative scope.
