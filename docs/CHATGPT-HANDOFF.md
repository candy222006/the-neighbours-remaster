# Current handoff — 31 December 2026

## Governing rules
- Source of truth: `candy222006/the-neighbours-remaster`; refresh main, PRs and Actions before each task.
- Avi owns end-to-end execution and routine coordination. Candy retains consequential creative decisions and the asset hold.
- One bounded task per branch/PR; never commit directly to main. Avi may merge routine bounded PRs after exact-head required verification passes, under Candy's standing authorization. Stop for consequential creative decisions or scope changes.
- No new characters, routes, jobs, schedules or major story consequences outside the approved scope.
- Do not claim physical-device tests, human timed playthrough or Kannada review unless performed. Human timed playthrough and separate Kannada review are waived blockers.

## Integrated baseline
- Main: `c6736453290ec2ca41c70e04d25ab698ff9b63ef` (PR #455).
- Post-merge Verify [#52988212376](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52988212376): build and phone-browser jobs passed.
- Pages deploy [#52988212341](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52988212341): build and deploy passed.
- Chapters One and Two integrated; Phase 0–3 accepted complete. Phase 4 active; Phase 5 queued.

## Phase 4 integrated state
- #448 social-feed vertical slice, #449 Ananya authored content, #450 Ananya runtime message, #451 revised acceptance, #452 messaging research/content, #454 Meera player-originated messaging and #455 Arjun call response are merged.
- #442 call interaction research and #444 calendar/invitation research are merged.
- #447 is closed as duplicate; its proposed Arjun response is integrated through #455.
- Meera C2-47 player-originated messaging is save-backed, multi-turn, authored, delayed to existing schedule windows and deep-linked through Alerts. Legacy free-text composer remains a local note/comment, not delivered NPC messaging.
- Social feed has eight additional authored posts with gated comments/replies and persistent publication/read/like state. It is not yet a full social platform.
- Calls remain authored activities plus journal-derived Recent Calls; no ringing/answer/decline/missed/in-progress lifecycle yet. Video calls remain illustrated scenes, not live AV.
- Calendar has one authored invitation (Ananya lane clean-up) plus player reminders. Do not invent fake invitations or duplicate the objective/reminder engine.
- Asset-upload hold remains active; no artwork review/generation/integration. No audio before Phase 8; no Xexy runtime/media while held.

## Active work
- Phase 4 completion is the current authorized workstream. Next: design and implement a bounded, persistent outgoing call lifecycle using the merged call research and current schedule/save contracts; then finish the social-profile/player-interaction and calendar invitation gaps with grounded existing canon/content.
- Reassess Camera/Gallery/Shared labels and player value; do not imply physical camera capture or real file sharing.
- Keep Phase 5 computer/games queued until combined Phase 4 acceptance passes.

## Continuity reminders
- Nikhil's introduction uses the existing `cafe-talked-to-nikhil` conversation flag; `visited-cafe` records location discovery only.
- Sahana introduces herself by name in her first mainline pharmacy conversation; location discovery alone does not imply a prior introduction.

## Verification boundary
- Browser CI includes desktop and narrow/touch viewport emulation; it is not a physical handset test.
- No APK, Android WebView smoke test, human timed playthrough or full-campaign playtime claim is made.
- Keep handoff at 50 lines or fewer; update exact SHA, PR/head, files, tests, results and next task after each meaningful slice.
