# Current handoff — 31 December 2026

## Governing rules
- Read `AGENTS.md`, this handoff, `README.md`, `docs/DEVELOPMENT-ROADMAP.md` and the controlling `docs/POST-STORY-DEVELOPMENT-PLAN.md` before substantial work.
- Research each substantial task before coding. Inspect current source/tests, compare mature VN patterns and inspectable open-source references, check licences, record adopt/adapt/reject decisions and verify the exact PR head.
- The project owner wants one accountable assistant to coordinate the whole project. Do not make Candy relay routine instructions between assistant lanes. Assistant owns research, creative/technical coordination, implementation planning, review and follow-through; Candy retains consequential creative decisions and merge approval.
- One bounded task per branch/PR; never commit directly to main. Avoid concurrent edits to shared files, save/restore code and global styles. Keep drafts until implementation and exact-head verification are complete.
- Do not claim integration, tests, browser/device acceptance or deployment without exact evidence.

## Current integrated baseline
- Repository: `candy222006/the-neighbours-remaster`.
- Current main: `fffc57e7ec9a69819b5ae68f47085cc056a8a38a` (PR #446 merge).
- Last successful main push Verify: [#52967207016](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52967207016); Pages deploy: [#52967206904](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52967206904). Later cancelled runs are not counted.
- Chapters One and Two are integrated. Do not reopen story work, start Chapter Three or invent new story events/routes/characters/jobs/schedules without an approved need.
- Nikhil's introduction uses the existing `cafe-talked-to-nikhil` conversation flag, not `visited-cafe`; `visited-cafe` records location discovery only. Sahana introduces herself by name in her first mainline pharmacy conversation. Neither change creates a new flag or route.
- Phase 0–3 are accepted complete. **Phase 4 phone ecosystem is active/reopened and incomplete. Phase 5 computer/games remains queued.** The controlling product-value audit is `docs/DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md`; revised acceptance matrix: `docs/PHASE-4-REVISED-PHONE-ACCEPTANCE-MATRIX-2026-12-31.md`.
- Product rule: a screen, button, flag or source-level test is not feature completion. Require a worthwhile player loop, believable response, world consistency, save-slot persistence, repeat value and genuine browser interaction coverage.

## Phase 4 current PRs and evidence
- **#438 Meera contextual messaging — merged** as `2990417cdc1367c78a88f411d5c0603b50d8a660`; exact Verify #52964321079 passed (1,179 Node tests; 8/8 Playwright).
- **#448 neighbourhood social feed — open/ready/unmerged**; latest head `e686e5c786378f0cd334dcb4287b894a019d1870`; Verify #52975167870 passed (1,190 Node tests; 18/18 Playwright). A follow-up regression protects published-post visibility after relationship eligibility changes. Adds eight gated authored posts, gated comment/reply chains, in-game publication pacing, state retention and exact Alerts links. This is not yet a complete social platform.
- **#450 Ananya contextual messaging — open/ready/unmerged**; head `a93166e336a5cf2abb36a0f46a2e15d79bb7f926`; Verify #52973930785 passed (1,183 Node tests; 18/18 Playwright). Adds the exact authored Ananya C2-46 continuation to the existing Private thread. Final exact-head review found no blocker.
- **#449 Ananya authored content — open/ready/unmerged**; source for #450. No Rohan contact/thread was created.
- **#447 Arjun call content — open/ready/unmerged**; documentation-only candidate for existing call. **#446 Raghav call content/research is merged**, but neither candidate is runtime-integrated by that fact.
- **#442 call interaction research** and **#444 calendar/invitation research** are merged. Calls remain authored story interactions; video calls are illustrated scenes, not live AV. Calendar has one authored invitation plus personal reminders.
- **#451 revised Phase 4 matrix/handoff** is documentation-only, open and ready for review. The handoff preserves the Nikhil/Sahana continuity notes; the matrix distinguishes integrated main behaviour from unmerged candidates.
- **#452 player-originated messaging research and Meera content pack** is documentation-only, ready/unmerged; head `081c764a1d84f07c2ae650dedebd06bbb1f2db9b`; exact Verify #52975983439 passed Build (1,179/1,179 Node tests, 273/273 story scenes, asset manifest, story/relationship validation, TypeScript, production build and bundle isolation). Browser job was skipped on the docs-only path. It defines a multi-turn authored Meera conversation using existing C2-47 context and schedule data; it is not runtime-integrated.
- #453 was a duplicate draft research note and is closed in favour of #452. No runtime work was lost.
- #448/#450 browser runs include desktop and narrow/touch viewport emulation, not physical handset acceptance. PR review does not authorize merge; obtain Candy's explicit merge decision.

## Remaining Phase 4 gaps
1. Outgoing free-text messages remain local outbox entries; they are not delivered to NPCs and do not generate replies. The next substantive messaging task is a researched, offline, authored, context-aware player-originated loop with honest sent/delivered/pending/replied states, in-game-clock scheduling, exact notifications and save-slot isolation. Do not pretend arbitrary free text has semantic understanding.
2. #448 is a richer authored feed candidate, not full social-media functionality. Profiles/bios, player-created posts, ongoing content and NPC response behaviour remain unimplemented; eight bios are parked.
3. Calls lack a complete incoming/answer/decline/missed/end lifecycle and meaningful ongoing call loop. Do not claim unsupported lifecycle behaviour.
4. Plans/calendar need more meaningful authored commitments while preserving the existing invitation → decision → plan/calendar → event → journal/memory chain.
5. Reassess camera/gallery and utilities for truthful labels and repeat value.
6. Re-run combined browser interaction flows and full verification after candidate PRs are integrated.

## Unchanged boundaries
- Asset-upload hold active: do not inspect, generate, review, source or integrate held artwork.
- No audio before Phase 8; no Xexy runtime/media while assets are held.
- Phase 5 computer/social-video website work stays queued until Phase 4 acceptance.
- Android packaging/device acceptance remains a final delivery gate. User retains manual APK compilation workflow.
- Human timed playthrough and separate Kannada-fluency review are waived blockers, but are not claimed as performed.
- No APK, physical handset test or full campaign playthrough is claimed.

## Next action
- Obtain owner merge decision for reviewed #448 and #450; do not merge without it.
- Continue Phase 4 by completing the research-first design for genuine player-originated messaging, then implement the smallest useful vertical slice on a fresh branch from the then-current main.
- After each meaningful task, update this handoff with exact main SHA, branch/PR/head, files, tests/results, merged-versus-unmerged status and next action.
