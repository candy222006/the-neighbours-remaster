# Current handoff — 31 December 2026

## Governing rules
- Source of truth: `candy222006/the-neighbours-remaster`; refresh main, PRs and Actions before each task.
- Avi owns end-to-end execution and routine coordination. Candy retains consequential creative decisions and the asset hold.
- One bounded task per branch/PR; no direct-to-main commits. Routine bounded PRs may merge after exact-head required verification passes under Candy's standing authorization.
- No new characters, routes, jobs, schedules or major story consequences outside approved scope.
- Do not claim physical-device tests, human timed playthrough or Kannada review unless performed. Human timed playthrough and separate Kannada review are waived blockers.

## Integrated baseline
- Main: `f980f285303f144b9f5160dd1009f58a5f9919e5`.
- PR #458 integrated the existing C2-72 incoming Appa call lifecycle. Exact-head Verify #52999164388 passed 1,212/1,212 automated tests and 40/40 desktop/narrow browser tests.
- Post-merge Main Verify #52999644097 and Pages deploy #52999644192 passed.
- Chapters One and Two integrated; Phase 0–3 accepted complete. Phase 4 active; Phase 5 queued.

## Phase 4 integrated state
- #442 call interaction research, #444 calendar/invitation research, #448 social-feed vertical slice, #449 Ananya authored content, #450 Ananya runtime message, #451 revised acceptance, #452 messaging research/content, #454 Meera player-originated messaging and #455 Arjun call response are merged.
- #447 is closed as duplicate; its proposed Arjun response is integrated through #455.
- Meera C2-47 player-originated messaging is save-backed, multi-turn, authored, delayed to existing schedule windows and deep-linked through Alerts. Legacy free-text composer remains a local note/comment, not delivered NPC messaging.
- Social feed has eight authored resident posts with gated comments/replies and persistent publication/read/like state.
- #457 outgoing calls and #458 the existing incoming Appa call now provide save-backed family-call flows for the four existing family contacts and the existing C2-72 event. Video calls remain invitation-gated illustrated scenes, not live AV.
- Calendar has one authored invitation (Ananya lane clean-up) plus player reminders. Do not invent fake invitations or duplicate the objective/reminder engine.
- Asset-upload hold remains active; no artwork review/generation/integration. No audio before Phase 8; no Xexy runtime/media while held.

## Active work
- PR #460: text-only profiles for the existing eight feed identities, author-to-profile navigation, and a bounded save-local player feed composer (20 posts, 240 characters) with deletion. It creates no NPC delivery/replies or relationship changes.
- PR #461: aligns the profile unit test with the repository's standard TypeScript loader; merge after exact-head checks pass.
- Remaining after social: calendar/plan value grounded in existing canon; Camera/Gallery/Shared truthfulness; combined save-slot/offline/notification/browser acceptance.
- Keep Phase 5 computer/games queued until combined Phase 4 acceptance passes.

## Continuity and verification
- Nikhil's introduction uses `cafe-talked-to-nikhil`; `visited-cafe` records location discovery only. Sahana introduces herself by name in her first mainline pharmacy conversation.
- Browser CI includes desktop and narrow/touch viewport emulation; it is not a physical handset test.
- No APK, Android WebView smoke test, human timed playthrough or full-campaign playtime claim is made.
- Keep this handoff at 50 lines or fewer; refresh exact SHA, PR/head, files, tests, results and next task after each meaningful slice.
