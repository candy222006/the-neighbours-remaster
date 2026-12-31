# Current handoff — 31 December 2026

## Governing rules
- Source of truth: `candy222006/the-neighbours-remaster`; refresh main, PRs and Actions before each task.
- Avi owns end-to-end execution and routine coordination. Candy retains consequential creative decisions and the asset hold.
- One bounded task per branch/PR; no direct-to-main commits. Routine bounded PRs may merge after exact-head required verification passes under Candy's standing authorization.
- No new characters, routes, jobs, schedules or major story consequences outside approved scope.
- Do not claim physical-device tests, human timed playthrough or Kannada review unless performed. Human timed playthrough and separate Kannada review are waived blockers.

## Integrated baseline
- Main: `e10b649f6d7ea82ebc0a341068b5605a03333849`.
- PR #457 outgoing family-call lifecycle and #458 the existing C2-72 incoming Appa call are integrated. Both preserve the four existing family contacts and authored outcomes; calls are not live AV.
- PR #460 integrated text-only profiles for the eight existing feed identities, profile links, and save-local player posts (20 maximum, 240 characters each) with deletion. No NPC delivery/replies or relationship effects.
- PR #460 exact-head Verify #53004180033 passed 1,219/1,219 tests and 42/42 desktop/narrow browser tests; post-merge Verify #53004694652 and Pages deploy #53004694689 passed.
- PR #461 standardised the profile test loader; exact-head and post-merge Verify passed 1,215/1,215 tests and 40/40 browser tests. Pages deploy #53002730104 passed.
- Chapters One and Two integrated; Phase 0–3 accepted complete. Phase 4 active; Phase 5 queued.

## Phase 4 integrated state
- #442 call interaction research, #444 calendar/invitation research, #448 social-feed vertical slice, #449 Ananya authored content, #450 Ananya runtime message, #451 revised acceptance, #452 messaging research/content, #454 Meera player-originated messaging and #455 Arjun call response are merged.
- #447 is closed as duplicate; its proposed Arjun response is integrated through #455.
- Meera C2-47 player-originated messaging is save-backed, multi-turn, authored, delayed to existing schedule windows and deep-linked through Alerts. Legacy free-text composer remains a local note/comment, not delivered NPC messaging.
- Social feed has eight authored resident posts, gated comments/replies, persistent publication/read/like state, text-only profiles and save-local player updates. It is a bounded social feature, not a general social network.
- Calls have outgoing and incoming save-backed family flows for the four existing contacts and the existing C2-72 event. Video calls remain invitation-gated illustrated scenes, not live camera/microphone calls.
- Calendar has one authored invitation (Ananya lane clean-up), the existing weekly resident/place rhythm and personal reminders. Do not invent invitations or duplicate the objective/reminder engine.
- Camera saves illustrated scene memories; Gallery displays them. Shared transfers notes/documents within the active save. These are not physical camera capture, cloud sharing or external delivery.
- Asset-upload hold remains active; no artwork review/generation/integration. No audio before Phase 8; no Xexy runtime/media while held.

## Active work
- Current branch: `avi/phase4-calendar-and-camera-acceptance-2026-12-31`. It adds browser acceptance for the existing invitation → My Plans → calendar → exact alert route and clarifies Camera's no-device-camera boundary.
- Remaining after this slice: combined save-slot/offline/notification/browser acceptance and decide whether the single authored invitation is sufficient. Adding invitations, new events or NPC social replies requires Candy's creative approval.
- Keep Phase 5 computer/games queued until combined Phase 4 acceptance passes.

## Continuity and verification
- Nikhil's introduction uses `cafe-talked-to-nikhil`; `visited-cafe` records location discovery only. Sahana introduces herself by name in her first mainline pharmacy conversation.
- Browser CI includes desktop and narrow/touch viewport emulation; it is not a physical handset test.
- No APK, Android WebView smoke test, human timed playthrough or full-campaign playtime claim is made.
- Keep this handoff at 50 lines or fewer; refresh exact SHA, PR/head, files, tests, results and next task after each meaningful slice.
