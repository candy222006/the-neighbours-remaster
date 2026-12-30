# Mira — Current Technical Handoff

## Current Candy-authorized technical execution — 30 December 2026

This section supersedes the older "NEXT STEP FOR MIRA" for the bounded technical feature-completion work Candy explicitly authorized on 30 December. Avi continues to own authored story, dialogue, character canon and artwork; no such content is being edited here.

### Completed job — dedicated phone Games entry
- **Outcome:** Added a discoverable phone Games app reusing the existing Last Stand and Tidebound Trail runners, with device-specific return navigation and lifecycle cleanup. Desktop Arcade remains available.
- **Evidence:** PR [#403](https://github.com/candy222006/the-neighbours-remaster/pull/403), branch `mira/phone-games-app-2026-12-30`, exact verified head `f4c70fec720bf3e28bb19e8e8d3166b90806b91d`, squash merge `bdb2f62caa711ec0a6bb8fca2b3ae3ae885a7177`. Verify run #3807 passed all workflow steps, including `npm test`, story graph lint, asset checks, typecheck/build and production-bundle validation.
- **Limit:** No Android handset test is claimed.

### Active job — add Harbour Days to phone Games
- **Outcome so far:** Source inspection confirmed the existing deterministic Harbour Days simulation and `harbour-days-state:` save flag can be reused. A bounded implementation is in draft PR [#404](https://github.com/candy222006/the-neighbours-remaster/pull/404), branch `mira/phone-harbour-days-2026-12-30`. It adds a third phone card, phone-only return navigation, shared-save messaging and coarse-pointer 44px controls while preserving the computer entry and default renderer behaviour.
- **Remaining / blocker:** Exact-final-head CI is pending. Do not merge until the final PR head passes the full workflow and the PR remains mergeable.
- **Target files:** `src/main.ts`, `src/style.css`, `tests/phone-games-ui.test.mjs`, this handoff and the per-task execution draft.
- **Next action:** Finish the exact-head verification for PR #404; if all checks pass, mark ready, re-fetch its exact head and merge using an expected-head SHA. If checks fail, fix only the bounded regression and rerun.
- **Dependency / owner:** Candy's 30 December authorization covers this technical feature slice and Mira-owned merge after successful verification. No Avi-owned story/art dependency.

### Next job after Harbour Days
Inspect concrete mobile-game usability/depth gaps in the existing games, starting from current main and the accepted feature plan. Do not add placeholder games or invent unrelated game systems. Keep Android packaging and real-device acceptance at the final delivery gate.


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
