# Mira execution draft — Candy-authorized feature completion

**Date:** 30 December 2026  
**Project owner / authorization:** Candy  
**Technical owner:** Mira  
**Baseline:** `main` at `cfb27b075b761e0e7b7ce5977996b7904aa8c252`

## Authorization and boundaries

Candy explicitly authorized Mira to begin the missing/incomplete feature work discussed on 30 December 2026, without waiting for Avi's separate permission, and authorized Mira to merge her own completed work after successful verification.

This is a bounded technical execution authorization. It does not transfer ownership of authored narrative, dialogue, character arcs, visual-art production, canon, or product-level creative acceptance from Avi. Do not modify Avi-owned story files or create replacement artwork. Do not fabricate NPC replies or story consequences.

This instruction changes the immediate technical work priority for the specific gaps below. It does not authorize a wholesale rewrite, stale-branch merge, Android release packaging ahead of the final delivery gate, or unrelated feature expansion.

## Verified baseline

- The phone has a ten-app launcher and existing message, private-thread, neighbourhood, calendar, alerts, contacts, calls, camera/gallery and My Plans flows.
- The phone has no confirmed dedicated Games/Arcade app.
- The computer WORKSPACE exposes Projects, Work, Browser, Files, Notes, Notebooks, Spreadsheets, Harbour Days, Email, Last Stand Arcade and Learning Centre.
- Harbour Days is a save-backed offline café-management simulation.
- Last Stand is a computer Arcade survival arena with touch controls already implemented in the game surface.
- Tidebound Trail is a computer Arcade adventure with on-screen touch direction controls.
- Touch-capable gameplay is not equivalent to a separately discoverable phone Games app.
- No real Android handset acceptance is claimed. Android packaging remains a final milestone.

## Execution order

### Job 1 — Phone Games app and mobile Arcade entry

**Player-facing result:** A dedicated Games app is discoverable from the existing phone launcher. It presents only games with a usable phone/touch experience and launches the existing game implementations without duplicating simulation logic or creating a second save source.

**Initial candidates:**
- Last Stand: reuse the existing real-time simulation and touch controls.
- Tidebound Trail: reuse the existing stage simulation and touch direction pad.
- Harbour Days: include only if source inspection confirms the current UI can be made genuinely touch-usable in this bounded slice; otherwise leave it for Job 2.

**Acceptance:**
- Stable app ID, launcher tile, open/close/back navigation and accessible labels.
- Game selection and return-to-library flow work without losing active save state.
- Responsive landscape phone layout; touch targets and pointer cancellation are safe.
- No duplicate game state, save schema or game simulation.
- Desktop Arcade remains unchanged.
- Focused tests cover app routing, game launch/return and existing phone launcher behaviour.
- Exact-head full test, story graph validation, typecheck, production build and production-bundle checks pass.

### Job 2 — Mobile game usability and game-loop depth

Inspect the existing games against their implemented requirements. Identify concrete, player-visible gaps rather than inventing extra systems. Improve phone touch usability and the meaningfulness/clarity of the existing loops where source and tests establish a real shortfall. Keep each game change bounded and preserve computer controls.

### Job 3 — Computer game completeness

Review Harbour Days, Last Stand and Tidebound Trail for specific unfinished interactions, progression/replay, state recovery, feedback and usability gaps. Implement only concrete gaps that fit existing game direction. No puzzle, board or card games; no placeholder game catalogue entries.

### Job 4 — Phone ecosystem completion

Inspect existing phone app flows for concrete dead ends or missing interactions. Prioritise continuity between notifications, calendar, calls, contacts, messages, gallery, My Plans and computer handoffs. Reuse current source-of-truth state; do not duplicate objectives, reminders, notifications or authored NPC communication.

### Job 5 — Cross-system acceptance

Verify the phone and computer systems together: save/load, app routing, world-clock behaviour, journal/history, offline use, narrow landscape layouts and reduced-motion/accessibility fallbacks. Document any device-only checks that remain unperformed.

## Deferred / externally owned

- Authored Chapter One/Two story content, dialogue, beat IDs, choices, character arcs and NPC-authored replies: Avi-owned.
- Environment and character artwork, visual direction and scene manifests: Avi-owned. Technical renderer integration requires approved asset packages and an appropriate handoff.
- Full spatial environment presentation and character animation cannot be declared complete without those assets and runtime acceptance.
- Android wrapper reconciliation, APK/AAB packaging, real-device profiling and final device acceptance remain at the final delivery gate.
- Real online email/browser services are not implied; current implementations are deliberately offline.

## Working method

For each job:
1. Inspect current `main`, active PRs, actual source and tests.
2. Write a short implementation contract before editing more than two files.
3. Create a clean branch from the current main head.
4. Open a draft PR before broad implementation.
5. Implement one coherent vertical slice and focused regression tests.
6. Run exact-head checks; never claim manual/device testing that did not occur.
7. Merge only after all required checks pass and no unresolved blocker remains.
8. Update `docs/CHATGPT-HANDOFF.md` and the owning roadmap only where technical status can be updated without rewriting Avi-owned direction.
9. Record a concrete next action after every completed job.

## First implementation target

Start with Job 1: a dedicated phone Games app reusing existing mobile-capable games. This is the first concrete gap; do not start a broad computer or Android audit in parallel.


## Execution update — 30 December 2026

### Job 1 — Phone Games app and mobile Arcade entry: completed

The phone Games app is now merged with three entries:
- **Last Stand** — reuses the existing survival arena and touch controls.
- **Tidebound Trail** — reuses the existing adventure and direction pad.
- **Harbour Days** — reuses the deterministic café simulation and the same `harbour-days-state:` save flag as the computer version; includes phone-only return navigation and 44px coarse-pointer controls.

Evidence:
- PR #403 merged as `bdb2f62caa711ec0a6bb8fca2b3ae3ae885a7177`; exact-head Verify run #3807 passed the full workflow.
- PR #404 merged as `93f09fb3838e4fc3f1da92720a4777c6665ab64f`; exact-head Verify run #3856 passed the full workflow.
- No Android handset test or packaging is claimed.

### Job 2 — Mobile game usability/depth: completed

Tidebound Trail's touch controls now meet the 44px coarse-pointer target standard, including D-pad, stage, game-action, back and overlay buttons. Its held keyboard/touch input is cleared when the document becomes hidden, and the visibility listener is removed when a run stops. Desktop dimensions and the existing level, movement, dash, hazard, progression and save rules are unchanged.

Evidence:
- PR #406 merged as `6b11f503fd98c156a8d76578920173e75980f365`; exact-head Verify run #3881 passed the full workflow.
- No Android handset test or packaging is claimed.

### Job 3 — Computer game completeness: completed

The Harbour Days price slider now refreshes the visitor forecast, stock recommendation/shortage and promotion hint live on every input event without rebuilding the dashboard or interrupting the drag. The existing deterministic forecast, business economics, price rules, save state and phone/computer rendering are unchanged.

Evidence:
- PR #408 merged as `4083b8f68930530c3683b78bbbf914f9f7880a0d`; exact-head Verify run #3906 passed the full workflow.
- No Android handset test or packaging is claimed.

### Job 4 — Phone ecosystem completion: completed

The shared phone indicator-count helper now includes active objectives scheduled for today in both Calendar and Alerts badge totals, matching the plan notifications already rendered in Alerts. It reuses `getScheduledObjectivesForDay` and `getObjectiveStatus`; existing unread-message, private-thread, family-check-in, neighbourhood-post and reminder sources are unchanged. No duplicate notification, objective, reminder or save state was created.

Evidence:
- PR #410 merged as `e587cc5dfc15b65202d637489d23399981388fd6`; exact-head Verify run #3923 passed the full workflow.
- No Android handset test or packaging is claimed.

### Job 5 — Cross-system acceptance: completed

Added explicit acceptance coverage for phone reminder and computer-device-handoff save restoration, short-landscape phone app scrolling, Last Stand landscape sizing, Tidebound coarse-pointer controls, reduced-motion fallback and in-game calendar timing. Existing suites also cover save-slot migration/recovery, reminder lifecycle, My Plans/calendar/objective transitions, family calls and journal history, player messages, offline local browser routes/search, and two-way computer/phone handoffs.

Evidence:
- PR #412 merged as `33a9eef83d0c362e26a5d16ed01a565911b369eb`; exact-head Verify run #3929 passed the full workflow.
- No Android package, physical handset test or release is claimed.

### Final delivery gate — still open

The feature-completion and automated cross-system acceptance jobs are complete. Android packaging/build/install and physical-device acceptance remain unperformed. Outstanding checks include real handset portrait/landscape rotation, touch feel, background/foreground lifecycle, cold offline launch, persistence after force-close/reopen, and device-level reduced-motion settings.

Next owner action: Candy to decide/arrange the final Android build and physical-device acceptance. If Mira is asked to prepare the package, inspect the current Android project/toolchain and required signing configuration first; do not invent credentials or publish a release.


---

## Current governing direction — 30 December 2026

This section supersedes any earlier generic continuation instruction in this draft where it conflicts with the current Avi-owned master execution plan and the latest project handoff. This document records Mira's technical execution; it is not a competing product roadmap.

### Authority and ownership

- Candy remains project owner and final authority.
- Avi owns project delivery direction, story, dialogue, character arcs, narrative integration timing, visual direction/art production, cross-system product acceptance and merge approval.
- Mira owns only the technical implementation specifically assigned or authorised within Avi's current plan: technical architecture, implementation, persistence, regression coverage, build evidence and handoffs.
- The earlier generic statement that Mira may merge her own work is superseded. Mira must not merge; Avi retains merge approval.
- Do not modify Avi's story branches, story files, dialogue, beat IDs, choices, arcs, narrative documents, character assets or environment art.

### Current V1 story gate

Avi's current execution sequence is Chapter One, then Chapter Two. These are active Avi-owned deliverables (PRs #371 and #283). Mira must not edit, rebase, transplant or otherwise alter either branch.

Until Avi completes the story gates and provides an explicit technical integration handoff, Mira must not start new feature expansion, free-roam/point-and-click integration, environment rendering, character-art processing or audio work. Existing audio work remains paused. Only a critical, isolated technical blocker that is necessary to keep the current game functioning may be addressed during this hold.

### Existing technical work — do not duplicate

- **Title/loading asset delivery:** PR #400 already implements the isolated path/bundling fix. Exact head `678f3c33abb1512d90b6f13abe84b351084caec1`; Verify run #3201 completed successfully on that exact head. The PR remains open/draft/unmerged and is ready for Avi's integration decision. Do not recreate or extend this fix without new evidence.
- **Android planning build:** PR #414 remains an experimental planning build, open/draft/unmerged. Candy reported remaining problems and asked to revisit them with Avi. Preserve it unchanged; do not merge or continue Android work without a new explicit assignment.
- Jobs 1–5 in this draft (phone Games entry, mobile game usability, computer game feedback, phone ecosystem badge continuity, and cross-system automated acceptance) are recorded as completed in the execution history above. Do not repeat them.

### Next action for Mira

**Hold new feature implementation until Avi provides the Chapter One/Two integration handoff.** When that handoff arrives:

1. Fetch the live exact heads and current main before acting.
2. Use a clean branch from the then-current main.
3. Integrate only Avi-approved story material and keep edits outside Avi-owned authored files.
4. Implement only the necessary technical runtime contracts and regression tests.
5. Run the full required verification on the exact resulting head.
6. Prepare a precise handoff for Avi; do not merge.

If a critical isolated technical blocker appears before that handoff, record its concrete player-facing impact and evidence, fix only that blocker on a separate branch, and stop at a review-ready handoff.

### Completion and reporting

Every bounded job must record its exact branch/head, changed files, tests actually run, exact-head CI result, remaining limitations, and one specific next action. Automated verification is not manual gameplay or Android-device acceptance. No work is considered integrated merely because a draft PR exists.

**Current next-step pointer:** Wait for Avi's Chapter One/Two story-gate completion and explicit technical integration handoff. No new feature branch is authorised by this pointer.


---

## Candy's technical-only continuation direction — 30 December 2026

Candy clarified that Mira's ongoing remit is **technical implementation only**. Avi's creative ownership is a boundary on what Mira may change; it is not a blanket pause on independent technical work. Continue the next distinct technical deliverable in the current canonical roadmap without waiting for story work, unless the specific technical task depends on an Avi-owned asset or decision. In that case, choose another independent technical task in the current phase.

This owner clarification supersedes the earlier generic instruction above to hold all new feature implementation for the Chapter One/Two handoff. All other boundaries remain: do not touch Avi-owned story/art, do not alter Avi branches, do not make creative acceptance decisions, and do not merge.

### Job 6 — Phase 6 festival-aware public-place availability: implementation complete, PR awaiting Avi's integration decision

**Outcome**
- The Monsoon Welcome Market's existing description says it stays open later than usual, but the shared business-hours resolver treated the market as closed in the evening.
- Added typed event-specific extended opening periods to the existing festival schedule and a deterministic world-day resolver.
- The shared main-screen availability wrapper now combines regular business hours with explicit festival extensions. The map status, map-entry guards, daily place selector, and festival entry action all use that same rule.
- The market is open during the Monsoon Welcome Market evening only; it remains closed at night and on adjacent non-event days.
- Known business locations fail closed if their mapped opening activity is missing.
- No authored dialogue, story scenes, character canon, art, audio, save schema, or Android packaging changed.

**Evidence**
- Draft PR #415: https://github.com/candy222006/the-neighbours-remaster/pull/415
- Branch: `mira/phase6-festival-opening-hours-2026-12-30`
- Exact head: `844c47fbc0e0329c308114aa0851af31de52e992`
- Exact-head Verify run #52775414216 passed: story graph lint, asset manifest, story/relationship validation, type-check, production build, and production-bundle leak check.
- Focused regression coverage verifies the event evening override, no night extension, no adjacent-day extension, and consistent UI routing.
- No manual gameplay or device acceptance is claimed.
- PR remains draft/open/unmerged. Avi retains merge approval.

### Next technical deliverable — preserve public-place visit history through save retention

**Phase:** 6 — living-world continuity and persistence.

**Target files:** `src/world/public-place-visits.ts`, the save-restore retention path in `src/main.ts`, and focused public-place / Phase 6 save-recovery tests.

**Dependency/owner:** Mira-owned technical work; no Avi story, art, or narrative dependency.

**Task:** Add bounded retention for the public-place visit-count, last-visit, and return-callback flags so they survive the generic save-flag cap. Preserve the latest valid count and visit key per public place and the latest valid callback marker per interaction key. Reject malformed records without allowing unbounded save growth.

**Completion condition:** Regression tests place more than the generic flag cap ahead of these records, restore the save, and prove visit counts and one-shot return-callback state remain intact. Exact-head full Verify must pass. No merge; prepare the handoff for Avi.



### Job 7 — Phase 6 public-place visit save retention: implementation complete, PR awaiting Avi's integration decision

**Outcome**
- Added bounded retention for public-place visit counts, latest visit keys, and one-shot return-callback markers.
- The helper canonicalizes duplicate records, rejects unknown locations, malformed numeric fields, invalid periods, future visit markers and invalid interaction keys.
- Preserves at most one count and latest valid visit marker per known public place, plus at most 100 callback markers.
- Wired the helper into the actual `restoreSave()` pipeline after the existing specialized retention helpers. No save-version bump was needed because the existing flag format is unchanged.

**Evidence**
- Draft PR #416: https://github.com/candy222006/the-neighbours-remaster/pull/416
- Branch: `mira/phase6-public-place-visit-save-retention-2026-12-30`
- Exact head: `8ca83dc2186532d83c85476247a448d09a01c835`
- Exact-head Verify run #52777272947 passed: story graph lint, asset manifest, story/relationship validation, type-check, production build, and production-bundle leak check.
- Focused tests cover more than 500 unrelated flags, duplicate/malformed records, future last-visit markers, one-shot callback restoration, and the 100-marker bound.
- No manual gameplay or device acceptance is claimed.
- PR remains draft/open/unmerged. Avi retains merge approval.

### Next technical deliverable — festival schedule registry integrity

**Phase:** 6 — living-world time, place availability and event scheduling.

**Target:** `tests/place-registry.test.mjs` and, only if needed, a focused calendar test.

**Dependency/owner:** Mira-owned technical validation; no Avi story, art, or narrative dependency.

**Task:** Validate that every scheduled town festival references a registered location, uses a valid calendar date, has a unique event ID/date, and declares only valid world periods for any extended opening hours. Keep this as a registry-integrity check; do not rewrite event descriptions or creative content.

**Completion condition:** Regression tests fail on unknown destinations, duplicate festival dates/IDs, invalid dates or invalid period names; exact-head full Verify passes.


### Job 8 — Phase 6 festival schedule registry integrity: implementation complete, PR awaiting Avi's integration decision

**Outcome**
- Added test-only validation that all town festivals have stable unique slug IDs, valid calendar dates, unique month/day pairs, and registered town destinations.
- Verifies every scheduled date resolves to exactly its own festival.
- If event-specific opening periods are present, verifies the list is non-empty, contains no duplicates, and uses only canonical world periods.
- No festival descriptions, event choices, or other creative data changed.

**Evidence**
- Draft PR #417: https://github.com/candy222006/the-neighbours-remaster/pull/417
- Branch: `mira/phase6-festival-registry-integrity-2026-12-30`
- Exact head: `8d950f49b475d120c914821a165ee13d3ecf03ab`
- Exact-head Verify run #52777993671 passed: story graph lint, asset manifest, story/relationship validation, type-check, production build, and production-bundle leak check.
- PR remains draft/open/unmerged. Avi retains merge approval.

### Next technical deliverable — verify festival attendance and choice flags survive save restoration

**Phase:** 6 — persistent event consequences and save recovery.

**Target:** `tests/phase6-save-recovery.test.mjs`, `src/world/calendar.ts` retention helper, and the existing `restoreSave()` pipeline only if a defect is found.

**Dependency/owner:** Mira-owned technical verification; no Avi narrative edits.

**Task:** Add an integration regression proving festival attendance and choice flags survive the generic 500-flag save cap through the existing `retainFestivalActivityFlags()` restore path, and that unrelated non-festival flags are not misclassified.

**Completion condition:** Tests exercise actual festival flags beyond the generic cap and confirm they remain in the restored flag set; exact-head full Verify passes. Only change runtime code if the regression exposes a real defect.


### Job 9 — Phase 6 festival save-recovery verification: implementation complete, PR awaiting Avi's integration decision

**Outcome**
- Added regression coverage proving festival attendance and choice flags beyond the generic 500-flag window survive the existing `retainFestivalActivityFlags()` restore path.
- Verified unrelated late flags are not accidentally classified as festival state.
- Added a live `restoreSave()` source assertion for the festival retention helper.
- No runtime code or creative festival data changed.

**Evidence**
- Draft PR #418: https://github.com/candy222006/the-neighbours-remaster/pull/418
- Branch: `mira/phase6-festival-save-recovery-2026-12-30`
- Exact head: `8cf1314f54bd5d6a3d32b3c21d1550b4bdf4dda4`
- Exact-head Verify run #52778567609 passed: story graph lint, asset manifest, story/relationship validation, type-check, production build, and production-bundle leak check.
- PR remains draft/open/unmerged. Avi retains merge approval.

### Next technical deliverable — preserve outdoor observation flags through save retention

**Phase:** 6 — persistent outdoor-world consequences and save recovery.

**Target:** `src/world/outdoor-interactions.ts`, the `restoreSave()` retention pipeline in `src/main.ts`, `tests/outdoor-interactions.test.mjs`, and Phase 6 save-recovery tests.

**Dependency/owner:** Mira-owned technical work; no Avi narrative or art dependency.

**Task:** Add a bounded retention helper for the six known `outdoor-observation:v1:` flags and integrate it into save restoration. Preserve valid known observations beyond the generic 500-flag cap; discard unknown or malformed observation flags.

**Completion condition:** Regression tests place valid observations after 500 unrelated flags, verify all six known observation flags survive, reject unknown locations, and prove the live restore path calls the helper. Exact-head full Verify passes.


---

## Avi's latest execution direction and current phase pointer — 30 December 2026

This addendum supersedes the earlier generic Chapter One/Two global hold and the earlier Phase 6 classification of public-place work. The canonical development order is PR #257, file docs/MIRA-FEATURE-COMPLETION-EXECUTION-ORDER.md. This execution draft is only a technical work log and must not compete with that roadmap.

### Current authority
- Candy remains project owner and final authority.
- Avi owns all authored story, dialogue, character arcs, narrative decisions, art direction/assets, product acceptance and final review/merge approval.
- Chapter Two completion remains Avi's protected priority and must not be displaced by the technical feature queue. Mira must not touch PR #283, PR #371 or any Avi-owned story/creative files or branches.
- Story production continues independently. Its active status is not a blanket blocker for unrelated technical work in the current roadmap phase. If a specific technical task depends on Avi-owned content or a creative decision, record that exact dependency and select another independent task in the active phase.
- Mira must not merge PRs. Keep technical candidates draft/open and hand off exact heads and evidence to Avi.

### Current baseline and phase status
- Current main: 973dd4ccb005f84ddb4eb9048e0f192420af852a; exact-main Verify #52665448136 passed.
- Phase 0: 5/5 complete.
- Phase 1: 20/20 complete on current main. PRs #157, #256 and #268 are merged; #267 is closed unmerged and has no remaining unique runtime behaviour to port.
- Phase 2: 10/10 complete on current main. PRs #260, #284 and #285 are merged; current tests cover resident co-presence, day-index-aware schedules, time finalization, off-screen social activity/memory, cross-system invitation-to-plan consistency and save-calendar reconciliation.
- Current weighted score: 44.29/100 (44%). Phase 3 bullets 2 and 3 are each at 0.75 pending Avi review/integration.
- Phase 3: active. Jobs 6–10 (#415–#419) are Phase 3 public-place/event/outdoor persistence candidates, not Phase 6 work. Their branch names retain the earlier phase6- prefix as historical identifiers only. All four remain draft/open/unmerged and passed exact-head Verify:
  - #415 head 844c47fbc0e0329c308114aa0851af31de52e992; Verify #52775414216 — festival-specific opening hours.
  - #416 head 8ca83dc2186532d83c85476247a448d09a01c835; Verify #52777272947 — public-place visit-history retention.
  - #417 head 8d950f49b475d120c914821a165ee13d3ecf03ab; Verify #52777993671 — festival registry integrity.
  - #418 head 8cf1314f54bd5d6a3d32b3c21d1550b4bdf4dda4; Verify #52778567609 — festival attendance/choice save recovery.
- #415 and #416 both touch src/main.ts. #416 and #418 both touch tests/phase6-save-recovery.test.mjs. Review them serially; suggested order #415 → #417 → #416 → #418.

### Job 10 — Phase 3 outdoor observation save retention

- PR #419: https://github.com/candy222006/the-neighbours-remaster/pull/419
- Branch: mira/phase3-outdoor-observation-save-retention-2026-12-30
- Current exact head: d4b9062e5a3a8cb822f99c3da3abcaef25bff52c
- Scope: preserve the six known outdoor-observation flags beyond the generic 500-flag save cap; discard malformed/unknown markers; deduplicate; integrate into restoreSave and add focused regression coverage.
- Changed files: src/world/outdoor-interactions.ts, src/main.ts, tests/outdoor-interactions.test.mjs, tests/neighbour-home-lifecycle.test.mjs, tests/phone-computer-cross-system.test.mjs and tests/phone-outbox.test.mjs. The last three changes update restore-source assertions to the new final flags variable.
- Verify run #52792236244 failed only because three existing source assertions still expected the prior restore variable name. Those assertions have been updated; replacement exact-head run #52792699610 is currently pending. Do not claim it passed until GitHub reports success.
- #419 shares the restore insertion in src/main.ts with #416. Reconcile it on the resulting main after Avi approves the earlier visit-retention integration.

### Next action
Hand off the Phase 3 candidate sequence #415–#419 to Avi for review. Reconcile #416 before #419 because they overlap in src/main.ts and restore-source tests; rerun exact-head Verify on the final combined candidate after each approved integration. Do not start Phase 4, Phase 6 or Android packaging early. No PR merge by Mira.


### Job 10 — Phase 3 outdoor observation save retention: exact-head verification passed

- PR #419 remains draft/open/unmerged. Exact head d4b9062e5a3a8cb822f99c3da3abcaef25bff52c.
- Verify run #52792699610 passed after updating three restore-source assertions that still expected the previous flags variable name.
- The helper preserves all six known outdoor observation flags beyond the generic save cap, discards malformed/unknown markers and deduplicates. The live restore path calls the helper.
- This is Phase 3 outdoor-world persistence, not Phase 6. It overlaps PR #416 and must be reconciled after that candidate's review/integration.


### Job 11 — Phase 3 public-place activity visit accounting

- PR #420: https://github.com/candy222006/the-neighbours-remaster/pull/420
- Branch: mira/phase3-public-place-activity-visit-accounting-2026-12-30
- Exact head: 32c0eea882df7e1fac2c5b869d0dd714be75f909
- Scope: map every daily activity performed inside a public destination to that destination's visit ledger; include all three paid boathouse trips; call the visit helper in the boat-trip branch only after successful payment. Same-day/period deduplication remains the source of truth.
- Changed files: src/main.ts and tests/public-place-visits.test.mjs.
- Verify run #52801487830 passed: 879 tests, 0 failures; story graph lint, asset manifest, story/relationship validation, TypeScript, production build and production-bundle isolation all passed.
- This candidate does not overlap the save-retention file changes in #416/#419. It can be reviewed before those candidates.


### Phase 3 Job 12 — reviewed candidates reconciled into one verified integration PR (30 December 2026)

- **Outcome:** After Avi reviewed all six candidates and reported no blocking correctness findings, Candy authorized a combined integration branch. Applied #415 → #417 → #420 → #416 → #418 → #419, preserving the event-hours and registry changes, public-place activity accounting, public-place visit retention, festival save-recovery coverage, and outdoor-observation retention. Reconciled the restore chain as player-message retention → public-place visit retention → outdoor-observation retention, with the final result assigned to `state.flags`. Combined overlapping test assertions rather than replacing them.
- **PR / branch / exact SHA:** [Draft PR #422](https://github.com/candy222006/the-neighbours-remaster/pull/422), `mira/phase3-combined-integration-2026-12-30`, exact head `ce1ddb739b1f154f188b2afa5fade9c5b1c29353`; base `main` at `973dd4ccb005f84ddb4eb9048e0f192420af852a`.
- **Files:** 13 changed files. The six source PRs (#415–#420) remain open, draft, unmerged and untouched.
- **Verification:** Exact-head Verify run [#52814278524](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52814278524) passed: 886/886 tests, 0 failures; story graph lint, runtime asset manifest, story/relationship validation, TypeScript/type-check, production build and production-bundle isolation all passed. Initial run #52813501526 exposed two test-composition issues; both were corrected before the passing run.
- **Not claimed:** no manual gameplay, visual, Android or physical-device acceptance.
- **Remaining blocker / owner:** Avi's review of combined PR #422 and her approval/merge decision. PR #422 remains draft and unmerged; Mira will not approve or merge it. Phase 3 score remains 44.29/100 until approved integration reaches main.
- **Next action:** Avi reviews PR #422. Address any concrete review feedback within the approved technical scope, rerun exact-head verification, and wait for Avi's integration decision. Phase 4 remains gated; do not advance it early.

**Current Phase 3 status supersedes the earlier Job 11 waiting note above:** all six source candidates have now been reviewed and serially reconciled into verified draft PR #422. The current wait is for Avi's review of the combined result, not the six original reviews.
