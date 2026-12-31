# Current handoff — 31 December 2026

## Governing rules
- Repository `candy222006/the-neighbours-remaster` is the source of truth. Read `AGENTS.md`, `README.md`, this handoff, `docs/DEVELOPMENT-ROADMAP.md` and `docs/POST-STORY-DEVELOPMENT-PLAN.md` before substantial work.
- Avi owns end-to-end execution: research, creative direction, authored content, runtime implementation, tests, coordination, review and handoff. Candy retains consequential creative decisions and merge approval. Do not make Candy relay routine instructions.
- One bounded task per branch/PR; never commit directly to main. Avoid concurrent edits to shared files/save code/styles. Verify exact PR head; do not claim physical-device testing.
- No new story events, routes, characters, jobs, schedules or relationship consequences without approval.

## Integrated main
- Main: `273f9cf095c2ed07ad53753cd6267dc0168e64e3`.
- Post-merge Verify [#52977108665](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52977108665) passed; Pages deploy [#52977108588](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52977108588) passed.
- PRs #448 (social feed), #449 (Ananya content), #450 (Ananya runtime), #451 (acceptance/handoff) and #452 (messaging research/content) are merged.
- PR #447 (Arjun call content) remains open/unmerged and is not runtime-integrated.
- Chapters One and Two remain integrated. Phase 0–3 accepted complete. Phase 4 phone ecosystem active/reopened; Phase 5 computer/games queued.

## Continuity reminders
- Nikhil's introduction uses the existing `cafe-talked-to-nikhil` conversation flag, not `visited-cafe`; café discovery alone does not mean Candy has met him.
- There is no separate Sahana conversation handler or meeting flag, so she always introduces herself; location discovery does not imply they have met.

## Phase 4 — current facts
- The legacy free-text group/private composer stores local notes only; it does not deliver NPC replies.
- Ananya C2-46 is integrated. The social feed includes the eight-post vertical slice in addition to the original posts, with gated comments/replies and persistent publication/read/like state. This is not a complete social platform.
- Calls remain authored story interactions; video calls are illustrated scenes, not live AV. Calendar has limited authored invitation content.
- Asset-upload hold remains active. No audio before Phase 8; no Xexy runtime/media while assets are held. Android packaging/device acceptance remains final.

## Active implementation branch
- Branch: `avi/phase4-player-originated-meera-messaging-2026-12-31`.
- Implements the first Meera C2-47 player-originated conversation using a separate `phone-player-originated:v1:` save-flag namespace, exact existing story gates, two authored opening intents, branch-specific second choices, and replies scheduled at the next stored existing Meera `around` window.
- Incoming messages have individual read state and exact Alerts deep-links. The old arbitrary-text composer is explicitly labelled as a saved local note/comment. No journal, relationship, social-memory or story-event effect; no new schedule, dependency or save-schema version.
- State/unit and browser tests have been added. Exact-head CI/browser verification is pending. This branch is not merged.

## Next action
- Create a draft PR from the active branch, run exact-head Verify, fix any failures in small bounded commits, and review the resulting browser flows. Mark ready only after exact-head checks pass.
- Do not merge this new PR without Candy's explicit approval. Continue Phase 4 after integration; do not start Phase 5 until Phase 4 acceptance.
- Human timed playthrough and separate Kannada-fluency review remain waived blockers, but are not claimed as performed. No APK, physical handset test or full campaign playthrough is claimed.
