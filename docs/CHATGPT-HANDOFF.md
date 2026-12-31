# Current handoff — 31 December 2026

## Governing rules
- Source of truth: `candy222006/the-neighbours-remaster`; refresh main, PRs and Actions before each task.
- Avi owns end-to-end execution and routine coordination. Candy retains consequential creative decisions and the asset hold.
- One bounded task per branch/PR; never commit directly to main. Avi may merge routine bounded PRs after exact-head required verification passes, under Candy's standing authorization. Stop for consequential creative decisions or scope changes.
- No new characters, routes, jobs, schedules or major story consequences outside the approved scope.
- Do not claim physical-device tests, human timed playthrough or Kannada review unless performed. Human timed playthrough and separate Kannada review are waived blockers.

## Integrated baseline
- Main: `2a192659ddbfd801bb7d76853c52a9c705f23ab6` (PR #457 outgoing family-call lifecycle).
- Post-merge Verify [#52988212376](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52988212376): build and phone-browser jobs passed.
- Pages deploy [#52991368256](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52991368256): build and deploy passed.
- Post-merge Verify [#52991368249](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52991368249): build and phone-browser jobs passed.
- Chapters One and Two integrated; Phase 0–3 accepted complete. Phase 4 active; Phase 5 queued.

## Phase 4 integrated state
- #448 social-feed vertical slice, #449 Ananya authored content, #450 Ananya runtime message, #451 revised acceptance, #452 messaging research/content, #454 Meera player-originated messaging and #455 Arjun call response are merged.
- #442 call interaction research and #444 calendar/invitation research are merged.
- #447 is closed as duplicate; its proposed Arjun response is integrated through #455.
- Meera C2-47 player-originated messaging is save-backed, multi-turn, authored, delayed to existing schedule windows and deep-linked through Alerts. Legacy free-text composer remains a local note/comment, not delivered NPC messaging.
- Social feed has eight additional authored posts with gated comments/replies and persistent publication/read/like state. It is not yet a full social platform.
- PR #457 completes outgoing family calls for all four existing contacts: connected state, authored response selection, explicit hang-up/end, resumable save-backed session and journal-derived Recent Calls. Video calls remain invitation-gated illustrated scenes, not live AV.
- The existing C2-72 incoming Appa call is now the next bounded slice. It reuses the existing Thursday-evening home window and `c2-72-missed` outcome; no new event or schedule is authored.
- Calendar has one authored invitation (Ananya lane clean-up) plus player reminders. Do not invent fake invitations or duplicate the objective/reminder engine.
- Asset-upload hold remains active; no artwork review/generation/integration. No audio before Phase 8; no Xexy runtime/media while held.

## Active work
- Phase 4 completion is the current authorized workstream. Current branch: `avi/phase4-incoming-appa-call-2026-12-31`; exact PR head and Verify evidence are recorded on its pull request. After the existing C2-72 incoming call is integrated, continue with text-only social profiles/player-authored feed interaction, calendar/plan value using existing canon, utility truthfulness and combined acceptance.
- Reassess Camera/Gallery/Shared labels and player value; do not imply physical camera capture or real file sharing.
- Keep Phase 5 computer/games queued until combined Phase 4 acceptance passes.

## Continuity reminders
- Nikhil's introduction uses the existing `cafe-talked-to-nikhil` conversation flag; `visited-cafe` records location discovery only.
- Sahana introduces herself by name in her first mainline pharmacy conversation; location discovery alone does not imply a prior introduction.

## Verification boundary
- Browser CI includes desktop and narrow/touch viewport emulation; it is not a physical handset test.
- No APK, Android WebView smoke test, human timed playthrough or full-campaign playtime claim is made.
- Keep handoff at 50 lines or fewer; update exact SHA, PR/head, files, tests, results and next task after each meaningful slice.
