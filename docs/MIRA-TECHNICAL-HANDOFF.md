# Mira — Current Technical Handoff

## Authoritative current status — 31 December 2026

This block supersedes older dated status snapshots and earlier phase orders below wherever they conflict. Re-fetch GitHub before acting.

- **Last verified main:** `7119342548be09d9b5493bf0a4447f68628e692f` (after merged PR #432).
- **Controlling production sequence:** merged `docs/POST-STORY-DEVELOPMENT-PLAN.md`: Core Development Phase 4 phone audit → Phase 5 computer/games → Phase 6 activities/progression → Phase 7 technical story support only where needed → Phase 8 presentation/animation/cinematics/environment/audio → Phase 9 whole-game acceptance. Then Refining & Enhancing → Polishing → Test APK → Final Android Compilation/Delivery.
- **Phase 0–3:** accepted complete in the current execution sequence. Earliest incomplete phase is **Phase 4**.
- **Mira's immediate task:** complete the six-point Phase 4 phone acceptance matrix in PR #257. Audit current main and tests first; report either a specific evidence-backed gap and smallest vertical slice, or documented no-code acceptance. No replacement phone system, fake NPC replies or unapproved live calling.
- **Research-first rule:** PR #433 contains the mandatory research protocol and Phase 4 research note. Its two Verify runs passed on exact head `86e3d04d338e32f597a8d30ee2584e7fe4e58e61` before this handoff refresh; PR #433 remains open/unmerged while the latest documentation refresh is verified. Read `docs/RESEARCH-LED-DEVELOPMENT-PROTOCOL.md` and `docs/research/PHASE-4-PHONE-ECOSYSTEM.md` from that branch before continuing. Every later substantial task requires its own focused research note before implementation.
- **Story status:** Chapters One and Two are integrated through merged PRs #424 and #423. PRs #283 and #371 are closed without merging; their old 28–29 December status snapshots below are historical only. Story authorship is complete for current scope. Do not start Chapter Three or edit narrative content without new Candy-approved scope.
- **Ownership:** Mira owns gameplay/technical implementation and tests. Avi owns story/dialogue, environment-art production, cinematic direction, soundscape direction and exact-head review/merge authority. Candy retains creative direction, held-artwork control and manual APK compilation/delivery decisions.
- **Audio:** explicitly belongs to Phase 8 with animation/cinematics. PR #153 remains parked; inspect it only when Phase 8 is reached and never merge blindly.
- **Artwork:** Candy's asset-upload hold remains active. Do not inspect, generate, source, review or integrate held artwork until Candy explicitly lifts it.
- **Android:** PR #414 is a separate planning-build candidate awaiting Candy's device feedback, not the Test APK or final delivery gate. Do not treat its successful CI/artifact as physical-device acceptance. No final APK/device acceptance is claimed.
- **Older planning drafts:** PR #402 and the original phase list in PR #257 are historical where they differ from merged PR #432. PR #257 remains the direct coordination thread; use #432 for phase order and #433 for research requirements.
- **Tooling debt:** no committed npm lockfile was present at the last audit; schedule lockfile/`npm ci` work for a network-enabled dependency-hygiene pass, not as a reason to interrupt the current phase.


## Mandatory research-first rule — 31 December 2026

Before every substantial task, study the specific problem through mature/adult visual-novel design, relevant open-source code and current technology. Inspect our own implementation first, verify licences before reuse, compare options against the existing TypeScript/browser/Android-WebView architecture, record lessons and a recommendation, then implement the smallest justified slice. Link the research brief in the task PR before coding. Do not migrate engines or add dependencies by default.

**Read:** [Research-Led Development Protocol](RESEARCH-LED-DEVELOPMENT-PROTOCOL.md). The initial Phase 4 phone-system research is recorded in `docs/research/PHASE-4-PHONE-ECOSYSTEM.md`. Future Phase 5+ tasks require fresh task-specific research; do not treat one general study as permanent approval.

## New controlling production plan — 31 December 2026

**Read first:** [Post-Story Development and Delivery Plan](POST-STORY-DEVELOPMENT-PLAN.md).

Candy has approved the post-story production sequence and ownership split in that plan. It is now the controlling end-to-end sequence; older job records below remain historical evidence.

- **Main baseline at plan creation:** `b699041f43200177f1e6544c6f8d0091356c9601`. Re-fetch main before each task.
- **Active work:** Phase 4 — phone ecosystem audit. Continue the direct instructions and acceptance bullets in PR #257; do not duplicate current-main work.
- **Mira owns:** gameplay systems, exploration/map/hotspots, simulation, phone/computer, activities, persistence, technical animation/cutscene/audio playback, tests and implementation.
- **Avi owns:** story/dialogue, narrative consequences, environment-art production, cinematic/visual direction, audio direction and review/merge authority for Mira's feature PRs.
- **Candy owns:** creative direction, priority changes, asset-upload hold and final delivery decisions.
- **Audio is included:** Phase 8 covers nature/household/place ambience, UI sounds, contextual SFX, selective music, controls, offline/missing-asset fallback and tests. Audio PR #153 stays parked until Phase 8.
- **Asset hold remains active:** do not inspect, generate, review or integrate held uploaded artwork until Candy explicitly lifts it.
- **Delivery order:** Core Development → Refining & Enhancing → Polishing → Test APK → Final Android Compilation/Delivery. No APK/device work during core feature development.
- **Coordination:** report exact PR/branch/head SHA, changed files, dependencies and exact-head Verify in PR #257. Do not ask Candy to relay messages.

---

# Mira — Current Technical Handoff

## Current status — 31 December 2026

This status overlay supersedes older “next step” and phase-readiness notes further down; those entries remain as historical task records.

- **Story:** Chapters One and Two are integrated on `main` through clean PRs #424 and #423. The original #283/#371 branches are archival source candidates only; do not rebase, merge or edit them as if story integration were pending.
- **Phase 3:** complete. #415, #417, #420 and clean integrations #425, #426 and #427 are merged.
- **Phase 4:** current authorized work is the phone-ecosystem audit tracked in PR #257. Audit current `main` and existing tests first; avoid recreating implemented phone apps or reviving stale branches. Keep story/dialogue and art files untouched.
- **Title/loading delivery:** current-main fix #428 is merged as `e0d17bb3cf0e259156c59b2b8a3f2b45b2c700a6`; exact-head Verify passed 1,170 tests plus story graph, asset manifest, TypeScript/build and production-bundle checks.
- **Deployment safety:** #430 is merged as `dd684ffb770c3095efb90c8d76401fcd996ddc54`; Pages now runs the complete verification suite before publishing and is main-only. Post-merge Verify and Pages deployment both passed on that exact main SHA.
- **Artwork:** the user-controlled asset-upload hold remains active. Do not inspect, review, generate, or integrate uploaded artwork until explicitly lifted.
- **Android:** packaging and physical-device acceptance remain the final delivery gate. No installable APK or handset test is claimed.


## Current Candy-authorized technical execution — 30 December 2026

This section supersedes the older "NEXT STEP FOR MIRA" for the bounded technical feature-completion work Candy explicitly authorized on 30 December. Avi continues to own authored story, dialogue, character canon and artwork; no such content is being edited here.

### Completed job — dedicated phone Games entry
- **Outcome:** Added a discoverable phone Games app reusing the existing Last Stand and Tidebound Trail runners, with device-specific return navigation and lifecycle cleanup. Desktop Arcade remains available.
- **Evidence:** PR [#403](https://github.com/candy222006/the-neighbours-remaster/pull/403), branch `mira/phone-games-app-2026-12-30`, exact verified head `f4c70fec720bf3e28bb19e8e8d3166b90806b91d`, squash merge `bdb2f62caa711ec0a6bb8fca2b3ae3ae885a7177`. Verify run #3807 passed all workflow steps, including `npm test`, story graph lint, asset checks, typecheck/build and production-bundle validation.
- **Limit:** No Android handset test is claimed.

### Completed job — add Harbour Days to phone Games
- **Outcome:** Added Harbour Days as the third phone Games card. The phone uses the existing deterministic simulation and the same `harbour-days-state:` save flag as the computer; phone-only Back to Games navigation and coarse-pointer 44px controls were added. The computer entry and default renderer behaviour remain intact.
- **Evidence:** PR [#404](https://github.com/candy222006/the-neighbours-remaster/pull/404), branch `mira/phone-harbour-days-2026-12-30`, exact verified head `04b51c3fd3480222363f8b62d3479450856726d8`, squash merge `93f09fb3838e4fc3f1da92720a4777c6665ab64f`. Verify run #3856 passed on that exact head: full `npm test`, story graph lint, asset checks, TypeScript/build and production-bundle validation.
- **Limit:** No Android handset test is claimed.
- **Target files:** `src/main.ts`, `src/style.css`, `tests/phone-games-ui.test.mjs`, and `docs/MIRA-PHONE-HARBOUR-DAYS-EXECUTION-DRAFT-2026-12-30.md`.
- **Dependency / owner:** Candy's 30 December authorization covers this technical feature slice and Mira-owned merge after successful exact-head verification. No Avi-owned story/art dependency.

### Completed job — Tidebound Trail phone touch robustness
- **Outcome:** Raised Tidebound's D-pad, stage, game-action, back and overlay targets to at least 44px on coarse-pointer devices while retaining the original desktop sizing and grid layout. Added a `visibilitychange` handler that clears held movement/dash input when the document is hidden and removes the handler when the run stops. No level, movement, dash, hazard, progression or save rules changed.
- **Evidence:** PR [#406](https://github.com/candy222006/the-neighbours-remaster/pull/406), branch `mira/tidebound-phone-touch-robustness-2026-12-30`, exact verified head `9963fbe5fe2bc30e8a65ef8bebe9286da525a678`, squash merge `6b11f503fd98c156a8d76578920173e75980f365`. Verify run #3881 passed on that exact head: full `npm test`, story graph lint, asset checks, TypeScript/build and production-bundle validation.
- **Limit:** No Android handset test is claimed.
- **Target files:** `src/main.ts`, `src/style.css`, `tests/computer-adventure-ui.test.mjs`, and the per-task execution draft.

### Completed job — Harbour Days live forecast feedback
- **Outcome:** The Harbour Days menu-price slider now recalculates the visitor forecast, stock recommendation/shortage and promotion hint on every `input` event. The dashboard and slider are not rebuilt while dragging, so the interaction remains continuous. The deterministic forecast model, business economics, price bounds, save state, computer and phone renderer behaviour are unchanged.
- **Evidence:** PR [#408](https://github.com/candy222006/the-neighbours-remaster/pull/408), branch `mira/harbour-live-forecast-2026-12-30`, exact verified head `3374e143572295784783035e7df7a489f49e25ae`, squash merge `4083b8f68930530c3683b78bbbf914f9f7880a0d`. Verify run #3906 passed on that exact head: full `npm test`, story graph lint, asset checks, TypeScript/build and production-bundle validation.
- **Limit:** No Android handset test is claimed.
- **Target files:** `src/main.ts`, `tests/harbour-days-ui.test.mjs`, and `docs/MIRA-HARBOUR-LIVE-FORECAST-EXECUTION-DRAFT-2026-12-30.md`.

### Completed job — phone plan notification badge continuity
- **Outcome:** The shared phone indicator-count helper now includes active objectives scheduled for today in both the Calendar and Alerts badge totals. The calculation uses the existing `getScheduledObjectivesForDay` and `getObjectiveStatus` source of truth, matching the plan notifications already rendered in Alerts. Existing unread-message, private-thread, family-check-in, neighbourhood-post and due-reminder sources remain unchanged; no duplicate notification, objective or reminder state was added.
- **Evidence:** PR [#410](https://github.com/candy222006/the-neighbours-remaster/pull/410), branch `mira/phone-plan-notification-badges-2026-12-30`, exact verified head `07a925cf782cb6d1fcf271014c07fd36aaf17809`, squash merge `e587cc5dfc15b65202d637489d23399981388fd6`. Verify run #3923 passed on that exact head: full `npm test`, story graph lint, asset checks, TypeScript/build and production-bundle validation.
- **Limit:** No Android handset test is claimed.
- **Target files:** `src/main.ts`, `tests/phone-notification-badges.test.mjs`, and the per-task execution draft.

### Completed job — phone/computer cross-system acceptance
- **Outcome:** Added explicit acceptance coverage for phone reminder and computer-device-handoff save restoration, short-landscape phone app scrolling, Last Stand landscape sizing, Tidebound coarse-pointer controls, reduced-motion fallback and in-game calendar timing. Existing suites also cover save-slot migration/recovery, reminder lifecycle, My Plans/calendar/objective transitions, family calls and journal history, player messages, offline local browser routes/search, and two-way computer/phone handoffs.
- **Evidence:** PR [#412](https://github.com/candy222006/the-neighbours-remaster/pull/412), branch `mira/cross-system-acceptance-2026-12-30`, exact verified head `3c274c28909f5af3d33043031a88892825f39bd1`, squash merge `33a9eef83d0c362e26a5d16ed01a565911b369eb`. Verify run #3929 passed on that exact head: full `npm test`, story graph lint, asset checks, TypeScript/build and production-bundle validation.
- **Automated acceptance result:** Passed for the tested browser/runtime paths. No runtime feature changes were required for this final acceptance slice.

### Remaining final delivery gate — Android packaging and physical-device acceptance
- **Not performed:** Android packaging/build/install, physical handset testing, portrait/landscape rotation, real touch feel, background/foreground lifecycle, cold offline launch, persistence after force-close/reopen, and device-level reduced-motion settings.
- **Next action:** Candy to decide/arrange the final Android build and physical-device acceptance. If Mira is asked to prepare the package, first inspect the current Android project/toolchain and required signing configuration; do not invent credentials or publish a release.
- **Status:** Feature-completion and automated cross-system acceptance jobs are complete. Device-only acceptance remains open and must not be described as passed.
- **Ownership:** Candy owns the final delivery decision. No Avi-owned story or art changes are required for this gate.


**Updated:** 29 December 2026  
**Repository:** `candy222006/the-neighbours-remaster`

## JOB COMPLETE

- **Outcome:** The grandparents' kitchen now reflects the cooking ingredients present in the active save inventory. When cooking consumes ingredients, they disappear from the room description automatically. Existing cooking-memory, plant-care and computer/gaming feedback remains intact. No new save field or flag was introduced.
- **Evidence:** PR [#383](https://github.com/candy222006/the-neighbours-remaster/pull/383), branch `mira/phase6-kitchen-inventory-feedback`, verified head `33e099969c495cd84cfa3efecab37685b739c6b2`, squash merge `082d5fc86d802e05962e8b16c5ac3690dde1843e`.
- **Verification actually performed:** Verify game run #3147 passed on the exact head: story/relationship validation, complete automated test suite, TypeScript checking and production build. No unresolved review threads or submitted reviews. No manual gameplay or Android-device test is claimed.
- **Remaining work / blocker:** Phase 7 story-system integration and campaign completion are Avi-owned. Avi's active narrative PRs #283 and #371 remain open/draft and are not currently mergeable. No workflow run is attached to their current exact heads; no review threads or submitted reviews were found. Do not modify their authored story content or merge them.

## Current-main feature reconciliation

The following old branches were closed because their feature is already present on current main with implementation and regression coverage. Do not port or recreate them:

- **#229 — offline local web browser:** `src/world/computer-web.ts`, browser/site/page UI in `src/main.ts`, and `tests/computer-web.test.mjs`.
- **#238 — phone reminders/calendar:** `src/world/phone-reminders.ts`, calendar integration and phone UI, with `tests/phone-reminders.test.mjs`.
- **#244 — computer workspace hub:** `src/world/computer-workspace.ts`, `renderComputerWorkspace`, and `tests/computer-workspace.test.mjs`.
- **#237 and #245 — Harbour Days and forecast/history:** `src/world/harbour-days.ts`, computer UI, and `tests/harbour-days.test.mjs` cover save-backed management, upgrades, pricing, forecasts, deterministic daily reports, bounded recent history and legacy normalisation.
- **#377 — kitchen inventory feedback:** superseded by merged #383.

Also closed without merging: #378 (generic RPG XP/attributes, redundant with existing progression) and #379 (extra invitations/objective content, outside the assigned next deliverable).

## Phase 7 technical readiness

The technical integration checklist is merged in `docs/PHASE7-TECHNICAL-INTEGRATION-CHECKLIST.md` through PR #382 (merge `6d08ee6133b3c00b3e3ec9307c66461df9a1c282`). It maps existing choice/flag, authored-scene presence, free-roam schedule, objective lifecycle, neighbour-home visit, social-memory and persistence contracts, plus regression anchors.

Current Avi-owned work:

- **PR #283 — Chapter Two mainline expansion:** exact head `8c767e5fd7d2d67099fa140e4a0e3287230e26d3`; currently changes Chapter Two screenplay/continuity documents, route-count script and tests. The branch remains draft and has no exact-head verification run yet.
- **PR #371 — Chapter One dialogue flow/Romanised Kannada:** latest exact head `a2b9613fe443a0a1354d689d0df14d79d1514265`; includes `src/story/chapter-1.ts`, story regression tests and narrative documentation. The branch changed after the prior handoff, but remains draft and has no exact-head verification run yet.

Mira may inspect technical contracts and prepare integration support, but must not edit story files, dialogue, beat IDs, arcs, authored campaign decisions or character assets. Wait for Avi's integration window/requirements. Do not treat authored screenplay text as runtime-integrated content.

## NEXT STEP FOR MIRA

- **Action:** Once Avi marks the relevant narrative branch ready for integration or supplies a specific technical integration request, reconcile its exact head against the current story resolver and runtime contracts. Keep all edits outside Avi-owned narrative files; add only necessary technical integration and regression tests.
- **Roadmap phase:** Phase 7 — story-system integration and campaign completion.
- **Target PRs/files:** #283 and #371; `src/story/progression.ts`, `src/story/routines.ts`, `src/story/types.ts`, `src/world/objectives.ts`, resident schedule/presence and home-visit interfaces, plus relevant story tests.
- **Dependency / owner:** Avi owns authored narrative and integration timing; Candy has authorised Mira to merge Mira-owned technical PRs only after exact-head verification and no blockers.
- **Completion condition:** Avi-approved story content is integrated through existing runtime contracts; attendance/knowledge/optional recovery, schedule/location, invitation lifecycle, shared-memory and save compatibility regressions are covered; exact-head story validation, full tests, TypeScript and production build pass.

## Boundaries

No artwork/character assets while the upload hold remains active; audio remains paused; no puzzle, board-game or card-game additions. No Android packaging or device acceptance before Phase 10. The feature freeze is lifted. Do not repeat completed audits or recreate features already present on main.


### Latest check — 29 December 2026
- PR #283 remains draft at `8c767e5fd7d2d67099fa140e4a0e3287230e26d3`; changes are narrative documents, route inventory/matrix/script and route-count tests.
- PR #371 remains draft at `a2b9613fe443a0a1354d689d0df14d79d1514265`; its newer head includes Chapter One authored script, `src/story/chapter-1.ts` and story regression tests.
- Neither exact head has a workflow run or review threads/reviews at this check. Both report non-mergeable while draft.
- No runtime integration was attempted. Avi remains the content owner and must mark the relevant branch ready/provide the integration window before Mira touches dependent technical integration.
- PR #384 merged as `cad6ba9efd353b54255941b758bf266a3ebfec34`.


### Latest check — 29 December 2026 (handoff refresh)
- PR #283 remains draft at exact head `8c767e5fd7d2d67099fa140e4a0e3287230e26d3`; no workflow run is attached to that head.
- PR #371 remains draft at exact head `a2b9613fe443a0a1354d689d0df14d79d1514265`; this supersedes the previously recorded `adce83b...` head. No workflow run is attached to the current head.
- Both PRs currently report non-mergeable while draft. Both have zero review threads and zero submitted reviews at this check.
- No story files were edited and no runtime integration was attempted. Wait for Avi to mark the relevant authored branch ready or provide the integration window.
- PR #385's handoff refresh merged as `cf6b429511628f313c64b49a1058a992644b04a2`; this entry records the subsequent Chapter One head update.
