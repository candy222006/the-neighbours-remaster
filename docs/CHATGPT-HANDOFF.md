# Current handoff — 31 December 2026

## Governing rules
- Source of truth: `candy222006/the-neighbours-remaster`; refresh live main, open PRs and Actions before each task.
- Avi owns end-to-end execution. Candy retains consequential creative decisions and merge approval. Never make Candy relay routine instructions.
- One bounded task per branch/PR; never commit directly to main. No merge without Candy's explicit approval.
- No new story events, routes, characters, jobs, schedules or relationship consequences without approval.
- Do not claim physical-device testing, human timed playthrough or Kannada review unless performed. Human timed playthrough and separate Kannada review are waived blockers.

## Integrated main
- Main: `0dc4d1dc6a1c136bd4d90feb01f33687a70c89a5`.
- PR #454 (delayed player-originated Meera messaging) merged as this commit.
- Post-merge Verify [#52985365785](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52985365785) passed both build and phone-browser jobs; Pages deploy [#52985365816](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52985365816) passed.
- PRs #448–#452 are merged. Chapters One and Two integrated; Phase 0–3 accepted complete; Phase 4 phone active/reopened; Phase 5 computer/games queued.

## Phase 4 current facts
- PR #454 adds save-backed Meera C2-47 player-originated two-way authored messaging: two opening intents, branch-specific turns, delayed replies at stored existing schedule windows, per-message unread state and exact Alerts routing.
- Legacy arbitrary-text private/group composer remains a local note/comment, not delivered NPC messaging.
- Social feed has original posts plus eight authored posts, gated replies and persistent publication/read/like state; it is not a complete social platform.
- Calls remain authored activities; video calls are illustrated scenes, not live AV. No incoming/ringing/answer/decline/missed lifecycle, pause/resume or persisted active call yet.
- Calendar/invitation catalogue remains limited. Asset-upload hold remains active; no audio before Phase 8 and no Xexy runtime/media while assets are held.
- Android packaging/device acceptance remains final.

## Active task
- PR #455 — integrate the existing Arjun family-call authored replacement only. Branch: `avi/phase4-arjun-call-runtime-copy-2026-12-31`.
- Scope: replace only the existing `personal-call-arjun` response using the authored candidate from PR #447; preserve label, flag, Recent Calls title, journal behaviour and intentional absence of an Arjun family-arc continuation. Add a focused regression test.
- Explicitly no new call state machine, event, callback, schedule, relationship effect, audio, asset or dependency.
- PR #454's merged verification is not evidence for PR #455. Record exact-head checks for #455 when available.

## Continuity reminders
- Nikhil's introduction uses `cafe-talked-to-nikhil`, not `visited-cafe`; café discovery alone does not mean they have met.
- No separate Sahana conversation handler or meeting flag exists; location discovery does not imply they have met.

## Next action
- Verify PR #455 on its exact head, review its diff, and leave it open for Candy's merge approval.
- After #455 integration, continue Phase 4 call lifecycle research/implementation in one bounded slice. Do not start Phase 5 until Phase 4 acceptance.
- No APK, physical handset test or full campaign playthrough is claimed.
