# Research Note — Phase 4 Phone Ecosystem

**Owner:** Mira (implementation/audit); Avi (independent design/review)  
**Date:** 31 December 2026  
**Main baseline:** `7119342548be09d9b5493bf0a4447f68628e692f`  
**Status:** Research pass complete; Phase 4 acceptance audit remains in progress. This note does not itself declare Phase 4 complete.

## 1. Task and acceptance gap

Phase 4 requires a current-main audit of the phone ecosystem before any new implementation. The acceptance areas are message threads/replies/read state, call history, calendar/reminders, notification routing, invitation-to-event-to-journal continuity, offline/save-slot consistency and truthful controls.

Initial source review finds substantial existing coverage. No replacement phone screen or new calling feature is justified by the evidence gathered so far. Mira must still complete the six-bullet acceptance matrix and confirm exact-main verification before closing the phase.

## 2. Existing project evidence

Current-main source/test review recorded in PR #257 identifies:

- `tests/phone-outbox.test.mjs`: group/private composers, stable IDs, player comments linked to source posts, save restoration and the intentional absence of fabricated NPC replies/unread counts for player-authored posts.
- `tests/phone-calls.test.mjs` and `tests/video-calls.test.mjs`: family call history, navigation/read state, invitation gating and clearly illustrated/authored interactions rather than live audio/video.
- `tests/phone-reminders.test.mjs`: reminder create/edit/complete/reopen/delete, date/period validation, due behaviour, save retention and calendar/notification wiring.
- `tests/objectives-ui.test.mjs` and `tests/objectives.test.mjs`: Ananya invitation → accept/decline → My Plans → calendar → destination/activity → journal completion, plus lifecycle and persistence.
- `tests/phone-notification-badges.test.mjs`, `tests/phone-contacts.test.mjs` and `tests/phone-computer-cross-system.test.mjs`: state-derived indicators, exact-item routing, read state, handoffs, save restoration, landscape scrolling, reduced-motion and world-clock consistency.

Existing design boundary: no fabricated NPC replies; no live video/audio call claim; no call audio before Phase 8. Current-week calendar view with all-date reminder list is a possible later enhancement, not an automatic Phase 4 blocker.

## 3. External technical references inspected

| Reference | License / evidence type | Inspected material | Useful lesson | Application |
|---|---|---|---|---|
| [Ren'Py documentation](https://www.renpy.org/doc/html/screens.html) | Official docs | Screen model | Separate story imagery from interactive UI; UI can be composed from reusable screens and actions. | Keep phone app presentation separate from its state transitions and shared world state. |
| [Ren'Py save/load/rollback](https://www.renpy.org/doc/html/save_load_rollback.html) | Official docs | Save model | Save the meaningful runtime state and understand rollback/load boundaries. | Phone state, reminder actions and objective decisions must restore consistently with the active save slot. |
| [Monogatari](https://github.com/Monogatari/Monogatari) | MIT; project README and official docs | TypeScript engine feature set and docs | Web VNs treat mobile responsiveness, offline/PWA, save slots, history, rollback, auto/skip, media and asset lifecycle as first-class systems. | Reinforces testing phone UX as a mobile/offline feature, not just a desktop modal. No engine migration proposed. |
| [Galgame Web Engine](https://github.com/bettercallcaleb/galgame-web-engine) | MIT; source repository | `docs/ARCHITECTURE.md`, `docs/STORY_SCHEMA.md`, `js/engine-state2.js`, `js/engine-story.js`, `js/engine-ui.js` | Explicit node/variable state, typed node handlers, save/history/rollback, gallery unlocks and independent audio controls are easy to inspect in a compact browser VN. | Reuse the principles of explicit state and clean separation; do not copy its simple localStorage schema or replace our existing save system. |
| [Ren'Py persistent data](https://www.renpy.org/doc/html/persistent.html) and [gallery/replay](https://www.renpy.org/doc/html/rooms.html) | Official docs | Persistent unlocks and scene replay | Per-run save state and cross-run unlock state are distinct concerns; replay can preserve the current game context. | Relevant to later VN extras/replay work; not a reason to expand Phase 4 phone scope. |

## 4. Adult-VN and relationship-design references

These are public-facing game descriptions or developer commentary, not access to proprietary game code:

- [Jury AVN — Game Mechanics](https://www.jury-avn.com/game-mechanics): developer describes layered choices, relationship progression and scene variation based on prior relationship progress. Useful as a design reference for continuity; its render-volume trade-off also warns against uncontrolled scene permutations.
- [Bound by Night — developer note](https://boundbynight.itch.io/bbn-vn/devlog/226444/bts-sex-and-violence-in-bound-by-night): developer describes intimate scenes as serving plot or relationship development rather than being inserted as disconnected rewards.
- [Amai Works — Choices Part 2: Exploration](https://amai-works.itch.io/complex-relations/devlog/210011/choices-part-2-exploration): developer argues that choices should be relevant, understandable and produce meaningful outcomes near the decision point.
- [Love vs Lust feature overview](https://www.macgaming.com/news/love-vs-lust-the-story-of-a-gigolo-on-mac): secondary coverage describes route variables, a phone, journal, gallery and scene replay as connected player-facing systems. Treat this as a feature observation, not proof of internal architecture.

Project application remains governed by the uploaded master plan and story handoff: only Ananya (34), Devika (34) and Meera (28) are romance routes in the current build; Isha and Tara remain friends/neighbours only; intimacy is opt-in and separately consented; friendship paths remain complete. The adult scene is not unlocked merely by a numeric relationship score.

## 5. Findings: adopt / adapt / reject

### Adopt
- Keep player-authored messages distinct from authored NPC communication. Do not invent social responses to make the phone appear busy.
- Treat message/read state, calls, reminders, plans, calendar entries and journal outcomes as explicit state transitions with stable identifiers and save restoration.
- Preserve truthful labels for illustrated calls; do not imply real-time voice/video functionality.
- Keep notification badges derived from the underlying unread/due state rather than separately mutable counters.
- Test the phone in landscape/touch, offline and after save-slot restoration.

### Adapt
- Use diegetic phone interactions as a way to make the world feel inhabited, but keep them grounded in established NPC knowledge, schedules and authored communication.
- Consider richer calendar browsing later only if it improves access to existing reminders/plans without duplicating the all-date reminder list.
- Apply VN replay/gallery patterns later to appropriate authored story scenes and adult-only CG unlocks, with separate unlock state and spoiler-safe presentation.

### Reject
- No new fake NPC chat feed or fabricated replies.
- No live video/voice call feature or call audio in Phase 4.
- No duplicated reminder/calendar/objective engine.
- No arbitrary affection threshold that implies consent or grants intimate access.
- No extra romance routes or sexual framing for Isha/Tara.
- No new framework or VN engine migration.

## 6. Recommended Phase 4 verification

Mira's six acceptance bullets remain controlling. In addition, verify:
- Every visible phone action has a real outcome or a clear unavailable state.
- No app badge becomes stale after opening/reading/completing the source item.
- Reminder edits and objective transitions remain correct after load, slot switch and day/period advancement.
- The invitation lifecycle cannot be completed twice or resurrected after decline/expiry.
- Player-authored outbox records never generate invented NPC replies.
- All phone apps remain usable at target landscape/touch dimensions and offline.

## 7. Research conclusion

The current phone foundation already follows several strong VN and mobile-game practices: explicit state, stable IDs, derived badges, journal-linked history, persistent reminders/objectives and cross-system handoffs. The next step is evidence-led acceptance, not another feature invented from reference games.

No new implementation is authorized by this research note alone. If the acceptance matrix passes, Mira should document no-code Phase 4 acceptance and proceed to Phase 5. If a criterion fails, implement only the smallest vertical slice that closes that proven gap, with a separate task-specific research note if the gap materially changes scope.
