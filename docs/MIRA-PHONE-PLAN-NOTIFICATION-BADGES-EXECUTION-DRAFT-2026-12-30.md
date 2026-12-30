# Phone plan notification badges — execution draft

**Date:** 30 December 2026  
**Owner authorization:** Candy's 30 December 2026 feature-completion authorization  
**Technical owner:** Mira  
**Base:** `main` at `fe21ad2f30069c1bfd9c26366a2d766a92e704ab`

## Inspection finding

`renderPhoneNotifications` creates a notification for each active objective scheduled for today, and opens the matching phone Calendar entry. However, `getPhoneAppIndicatorCounts` omits those same scheduled-plan notifications from both the Alerts badge and the Calendar badge. The home screen and phone tabs can therefore show fewer pending items than the actual notification/calendar content.

## Implementation contract

1. Compute today's scheduled active objectives using the existing `getScheduledObjectivesForDay` and `getObjectiveStatus` source-of-truth functions.
2. Include that count in both the Calendar and Alerts badge totals.
3. Keep message, private-thread, family-check-in, neighbourhood-post and reminder counts unchanged.
4. Do not create new notification records, flags, objective state or reminder state.
5. Add focused regression coverage proving the badge count uses the same active-plan filter as the notification list.

## Explicit exclusions

- No changes to objective definitions, schedule dates, notification content, read-state, reminder lifecycle or save schema.
- No story, dialogue, NPC-authored communication, artwork, dependencies or external services.
- No Android packaging or device acceptance claim.

## Verification and completion

- Run focused phone notification/objective tests, then the full `npm test` suite.
- Run story graph lint, asset manifest checks, TypeScript/production build and production-bundle validation on the exact final head.
- Merge only after all checks pass and the PR remains mergeable.
