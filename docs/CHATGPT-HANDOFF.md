# Current handoff — 31 December 2026

## Governing rules
- Source of truth: `candy222006/the-neighbours-remaster`; refresh main, PRs and Actions before each task.
- Avi owns end-to-end execution and routine coordination. Candy retains consequential creative decisions and the asset hold.
- One bounded task per branch/PR; no direct-to-main commits. Routine bounded PRs may merge after exact-head required verification passes under Candy's standing authorization.
- No new characters, routes, jobs, schedules, invitations or major story consequences without Candy's creative approval.
- Do not claim physical-device tests, human timed playthrough or Kannada review unless performed. Human timed playthrough and separate Kannada review are waived blockers.

## Integrated baseline
- Runtime main: `297c8a6630b22c3c90ef4d7ebb6e86a0d21534bb`.
- PR #457/#458 complete outgoing and the existing C2-72 incoming Appa family-call lifecycle. Calls use authored story activities and are not live AV.
- PR #460 integrates text-only profiles for the eight existing feed identities, author/profile links, and save-local player posts (20 maximum, 240 characters each) with deletion. No NPC delivery/replies or relationship effects.
- PR #461 standardised the profile unit-test loader.
- PR #462 integrates browser acceptance for the existing Ananya invitation → My Plans → phone calendar → exact due alert route and clarifies Camera's scene-memory/no-device-camera boundary.
- PR #462 exact-head Verify #53005882043 passed 1,219/1,219 automated tests and 46/46 desktop/narrow browser tests; post-merge Main Verify #53006451825 and Pages deploy #53006451856 passed.
- Chapters One and Two integrated; Phase 0–3 accepted complete. Phase 4 systems are integrated; Phase 5 remains queued.

## Phase 4 integrated state
- #442 call interaction research, #444 calendar/invitation research, #448 social-feed vertical slice, #449 Ananya authored content, #450 Ananya runtime message, #451 revised acceptance, #452 messaging research/content, #454 Meera player-originated messaging and #455 Arjun call response are merged.
- #447 is closed as duplicate; its proposed Arjun response is integrated through #455.
- Meera C2-47 player-originated messaging is save-backed, multi-turn, authored, delayed to existing schedule windows and deep-linked through Alerts. Legacy free-text composer remains a local note/comment, not delivered NPC messaging.
- Social feed has eight authored resident posts, gated comments/replies, persistent publication/read/like state, text-only profiles and save-local player updates. It is a bounded offline social feature, not a general social network.
- Calls have outgoing and incoming save-backed family flows for the four existing contacts and the existing C2-72 event. Video calls remain invitation-gated illustrated scenes, not live camera/microphone calls.
- Calendar has one authored invitation (Ananya lane clean-up), the existing weekly resident/place rhythm and personal reminders. The canonical objective → plan → calendar → scheduled activity → journal/memory chain is implemented.
- Camera saves illustrated scene memories; Gallery displays them. Camera does not access device camera permissions. Shared transfers notes/documents only within the active save, not through cloud/external delivery.
- Phone state is local/save-slot-backed and does not use a remote messaging backend. Browser CI does not certify offline reload or Android WebView packaging.

## Remaining decision
- The only substantive Phase 4 content gap is invitation breadth: the objective catalogue contains one authored invitation. Research confirms the existing objective/reminder architecture is the correct model; more invitations/events or NPC social replies require Candy's explicit creative approval. Do not invent filler.
- After that decision, run any approved authored-content slice and the final combined regression. Do not move to Phase 5 until Phase 4 content acceptance is resolved.
- Asset-upload hold remains active; no artwork review/generation/integration. No audio before Phase 8; no Xexy runtime/media while held.

## Continuity and verification
- Nikhil's introduction uses `cafe-talked-to-nikhil`; `visited-cafe` records location discovery only. Sahana introduces herself by name in her first mainline pharmacy conversation.
- Browser CI includes desktop and narrow/touch viewport emulation; it is not a physical handset test.
- No APK, Android WebView smoke test, human timed playthrough or full-campaign playtime claim is made.
- Keep this handoff at 50 lines or fewer; refresh exact SHA, branch/PR/head, files, tests, results and next action after each meaningful slice.
