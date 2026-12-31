# Research Brief — Phase 4 Calendar, Invitations and Plans

**Owner:** Avi (research, authored-content review and creative contract); Mira (runtime, state, UI, persistence and tests)  
**Date:** 31 December 2026  
**Current-main baseline:** `697943a61fd66ab0ecd9724af02724b363831048`  
**Status:** Task-specific research complete. This is a research and acceptance brief, not an implementation or authorization to invent new story events.

## 1. Player-facing problem

The phone already has a Calendar, editable personal reminders, Alerts and My Plans. These are real foundations, not empty shells. However, the 31 December player-value audit found that the authored objective catalogue currently contains only one invitation: Ananya's Saturday lane clean-up. As a result, My Plans and the authored commitment side of Calendar can feel empty even though the reminder mechanics are useful.

The aim is not to replace the calendar or add another scheduling engine. It is to make the existing invitation → decision → plan/calendar → scheduled event → journal/memory chain reliably discoverable and meaningful, using only already-authored story/world events and existing schedule/location data until Candy authorizes new narrative content.

## 2. Current-main inspection

Inspected on `697943a61fd66ab0ecd9724af02724b363831048`:

- `src/world/objective-content.ts`: `OBJECTIVES` currently contains exactly one definition, `ananya-lane-cleanup`, an invitation sourced from `phone-private:ananya`, requiring `met-ananya`, available from day index 1, expiring after day index 12, scheduled for day index 12, requiring acceptance and completing on `ananya-lane-cleanup-complete`.
- `src/world/objectives.ts`: typed objective kinds/statuses and explicit accept/decline/complete transitions exist. Terminal states cannot be resolved a second time; acceptance-required objectives cannot be completed before acceptance; missed/declined/completed states are explicit. Scheduled objectives are selected by their scheduled day and active/completed state.
- `src/world/phone-reminders.ts`: personal reminders already support create/edit/complete/reopen/delete, bounded titles/counts, period validation, due calculation and deterministic sorting. These are player-authored reminders, not NPC commitments.
- `docs/INTERACTIVE-WORLD-ARCHITECTURE.md`: Calendar displays in-game dates, authored events, weather, schedule information and editable player reminders. The schedule is the source of truth for NPC availability. Notifications route to exact items.
- `docs/research/PHASE-4-PHONE-ECOSYSTEM.md`: existing research explicitly rejects a duplicated reminder/calendar/objective engine and requires invitation lifecycle and save-slot/offline verification.
- `docs/DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md`: current Calendar shows the in-game week's resident/place rhythm, scheduled plans and reminders; one authored invitation is the content bottleneck.

This is a content-depth gap, not evidence that the core objective lifecycle needs replacement.

## 3. Genre and product research

### Visual-novel / life-sim patterns

- **Koi Days 0.8 (developer update, 19 December 2026):** its phone calendar exposes the timetable and next seven days, while the wider life-sim ties weekday structure to classes, lunch, clubs, invitations and outings. The useful pattern is that a calendar is valuable when it reflects activities that already happen in the world and lets the player anticipate them—not because it has many decorative entries. Its update also describes invitations to lunch/walk-home activities and actual place-specific date scenes. This is a product observation, not evidence about its internal code.
- **LUMINA Engine feature overview:** describes weekly schedule selection, characters appearing when conditions are met, dated/time-slot events, invitations/dates, calls and events triggered by time, conditions or chance. The relevant lesson is the tight connection between schedule conditions and scene availability. LUMINA is a commercial product; no source-code reuse is proposed.
- **Ren'Py official save/load and screen documentation:** reinforces that UI presentation and mutable story state must restore coherently. We should keep the calendar view as a projection over canonical event/objective state, not a second authority.

### Open-source implementations inspected

| Project | Licence / evidence | Useful pattern | Decision |
|---|---|---|---|
| [OpenCal](https://github.com/BoazCohenJ/OpenCal) | MIT; inspected repository README and LICENSE directly. Android-first/local-first, with agenda/day/week/month views, recurring events, reminders, invitation import/export and an undoable review inbox for externally proposed changes. | A calendar should make event details, reminder timing, invite updates and user control explicit. Its offline/local-first approach is directionally relevant. | Adopt product lessons only. Do not port its Expo/React Native implementation or native reminder modules into the Vite/TypeScript WebView game. |
| [ChronoLaneJS](https://github.com/MaximilianWalker/ChronoLaneJS) | MIT; inspected README and LICENSE. React + TypeScript calendar component with day/week/month/agenda/time-grid views, controlled state, typed contracts, timezone handling and accessibility examples. | Separate a calendar's view/rendering model from the state owner; typed event contracts and accessible navigation matter. | Reference only. It adds React and date/time dependencies and solves a broader appointment-calendar problem; not justified for our lightweight DOM/CSS architecture or four-period fictional clock. |
| [NullCal](https://github.com/KamranBoroomand/NullCal) | Public repository inspected; no licence was established in this pass. | Its README describes local-first event data, profiles, attendees, reminders and IndexedDB storage. | Reference only; no code or assets may be copied without a verified licence. |
| [Koi Days](https://mightyos.itch.io/koi-days/devlog/1880398/koi-days-08-is-out) | Commercial game update; not open-source. | Calendar tied to timetable, seven-day horizon, NPC invitations and place-specific activities. | Product/design reference only; no assets, code or text reuse. |

### Technology comparison

- **Keep the existing typed objective and reminder modules:** best fit. They already represent the distinct domains, share the game's four-period clock, use stable identifiers and persist through the existing save flags.
- **Add a new calendar package:** reject for this task. The game does not need general-purpose recurring appointment grids, timezone conversion or arbitrary resource scheduling. React-based components also conflict with the current DOM/CSS presentation architecture.
- **Add an external calendar/sync service:** reject. The game is offline-first and fictional; real accounts, remote reminders or calendar sync add privacy, network and deployment complexity without improving the core player loop.
- **Introduce another event/plan database:** reject. It would duplicate `OBJECTIVES`, authored world events, schedule data, reminders and notification routing.

## 4. Design decisions

### Adopt

1. **One canonical lifecycle.** An authored invitation remains an objective with stable ID and explicit status. My Plans and Calendar display that state; neither invents its own copy.
2. **Personal reminders remain separate.** A reminder is a private player note. An invitation is an authored commitment from a character/world source. Do not merge their labels, lifecycle or notification semantics.
3. **Use the four-period clock.** Morning, afternoon, evening and night are the project's canonical time slots. Avoid minute-level time controls or real-world timezone concepts unless the existing game model explicitly requires them.
4. **Keep the schedule authoritative.** A character's availability, location and event participation must use the existing schedule/conditions. Do not infer presence merely from a calendar card.
5. **Preserve the complete lifecycle.** Available → accept/decline; accepted → active; scheduled event → completed or missed according to existing rules. Terminal decisions cannot be repeated or silently reversed.
6. **Deep-link to the exact item.** An invitation alert opens that invitation; a scheduled plan opens its exact plan/event; a reminder alert opens its exact reminder. Reading one alert changes only its own read state.
7. **Journal only real outcomes.** Completion should be recorded by the canonical event/activity outcome, not simply by opening the calendar or accepting an invitation.
8. **Keep the calendar legible.** The existing week view and all-date reminder list are enough for this slice. Prefer clear source/status/time/place and useful filters over adding month/week/day view complexity.

### Reject / defer

- Do not fabricate NPC invitations, replies, birthdays, festivals or social plans to fill empty calendar space.
- Do not create new story beats, residents, locations, jobs, activities or relationship consequences as part of this research.
- Do not create a parallel event bus, calendar database, notification counter or recurring-event engine.
- Do not add live synchronization, external calendar accounts, email delivery or minute-precision scheduling.
- Do not treat a personal reminder as an NPC promise, or an accepted plan as a completed event.
- Defer a richer month/agenda calendar UI unless later usability evidence shows the current week plus all-date reminders cannot surface existing content.

## 5. Proposed acceptance contract for any bounded follow-up

This is a checklist for auditing existing behaviour and any future, separately authorized implementation. It does not claim all items have been browser-tested.

1. **Discovery:** an eligible invitation appears only when its canonical source/eligibility conditions are met; unavailable or expired invitations do not appear as actionable.
2. **Decision:** accept and decline are distinct, persistent, one-time decisions. Declined, completed or missed invitations cannot be reaccepted or resurrected by reload.
3. **Plan projection:** an accepted invitation appears once in My Plans and on its scheduled calendar day with its authored time period and registered destination.
4. **Event execution:** entering the scheduled activity uses the canonical world schedule and location/activity resolver. The calendar cannot complete it by itself.
5. **Outcome:** completion is recorded only from the actual activity result and journal/memory source; missing the window produces the defined missed state without a false completion.
6. **Notifications:** each notification opens its exact source invitation/plan/reminder. Badge counts derive from underlying unread/due records.
7. **Save and offline:** state survives save/load, slot switching and offline restart; no cross-slot leakage or duplicate completion.
8. **Touch and landscape:** all actionable calendar/plan controls are reachable at the established horizontal phone layout and keyboard/touch interaction remains clear.
9. **No regressions:** personal reminder CRUD/due behaviour remains unchanged and separate from authored objective state.

Before declaring acceptance, Mira should provide exact-head automated and real browser interaction evidence for the invitation decision → plan projection → scheduled activity → journal outcome path. Source-string assertions alone are insufficient. Physical Android testing remains a later project gate.

## 6. Scope and ownership

- **Avi:** research, canon/content review, exact wording for already-authorized authored material, and handoff. No new story events are created by this brief.
- **Mira:** inspect the actual UI/state contracts, identify which acceptance points already pass, and own any bounded runtime change with tests and exact-head verification.
- **Candy:** retains creative authorization for any additional invitation content, new events or new story beats.

No implementation is authorized solely by this document. The immediate next step is to reconcile the current UI against the checklist and report proven gaps. If the current lifecycle is sound and the only shortfall is the single authored invitation, the team must obtain Candy's direction before creating additional event content.

## 7. References

- Koi Days 0.8 developer update (19 Dec 2026): https://mightyos.itch.io/koi-days/devlog/1880398/koi-days-08-is-out
- LUMINA Engine features (commercial VN/life-sim reference): https://alcsoftlab.com/en/lumina/features.html
- Ren'Py screens: https://www.renpy.org/doc/html/screens.html
- Ren'Py save/load/rollback: https://www.renpy.org/doc/html/save_load_rollback.html
- OpenCal repository and MIT licence: https://github.com/BoazCohenJ/OpenCal
- ChronoLaneJS repository and MIT licence: https://github.com/MaximilianWalker/ChronoLaneJS
- NullCal repository (licence not established): https://github.com/KamranBoroomand/NullCal
