# Current handoff — 30 December 2026

## Active Version 1 task
Finish the authoring and source-level acceptance gates for Chapters One and Two, in order. Chapter One's story/source/automated gates are now closed; Chapter Two is the active story task. Do not start Chapter Three, free-roam integration, gameplay-system expansion, APK work or unrelated systems until both chapters pass their authoring gates.

## Repository boundaries
- Chapter One: PR #371, `avi/chapter-one-dialogue-flow-roman-kannada`.
- Chapter Two: PR #283, `avi/chapter-two-mainline-expansion-1`.
- Both PRs remain open, draft and unmerged. Do not merge, rebase or mark either ready until both story gates pass.
- Do not edit main or main's handoff as part of this story task.
- No interim build is to be sent to Candy. Final manual playthrough/device validation is deferred until the complete game is ready for the eventual APK stage.
- Candy has delegated ordinary creative and implementation decisions. Do not add approval checkpoints for routine work.
- Fluent Kannada review is deferred until both chapters are complete; Candy will arrange it externally.

## Chapter One — authoring/source gate passed
- Latest source/test head: `d9fb4a131db2de6f26954520c83c181a05fef592`.
- Verify game run [#52648040625](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52648040625) passed on that exact head: **927/927 tests**, story-graph lint, asset manifest, story/relationship validation, TypeScript, production build and production-bundle isolation.
- Story graph: **273/273 scenes reachable**, one terminal; route metrics: 23,826 player-visible branch words, 5,885 shortest and 12,302 longest flag-valid route words. These are source-derived counts, not measured playtime.
- The exact-head test suite verifies next/choice destinations, flag-valid reachability and termination, screenplay/runtime scene-ID reconciliation, chronology, choice persistence and key character/relationship boundaries.
- The latest editorial correction removed an awkward repeated location phrase from Tuesday's family dinner and added a regression test.
- The route/knowledge matrix has been reconciled to the verified 273-scene source and exact-head metrics.
- No manual timed playthrough, Android device test, APK or fluent native-speaker review is claimed. Those are final playable-build/language validation, not blockers to moving on to Chapter Two's authoring gate.

## Chapter Two — next and only active story task
- PR #283, branch `avi/chapter-two-mainline-expansion-1`; refresh the exact head before edits.
- Scope: Monday 15 June through Sunday 28 June 2026. Quiet, human-scale two-week story about shared space, upkeep, access and expectations. No villain/crisis framing; residents own their decisions.
- Preserve the seven major choices: C2-01, C2-12, C2-28, C2-43, C2-47, C2-58 and C2-60. C2-62 is the family midpoint without an extra choice; C2-14 closes the chapter based on what Candy actually saw/heard.
- Reconcile all 61 required screenplay entries with runtime. Optional entries must remain explicitly optional. At the last audit, 54/61 required entries were not yet connected; do not report this as resolved without a fresh audit and actual integration.
- Preserve resident arcs, schedule/presence rules, route-specific knowledge, missed-scene recovery, relationship boundaries and all seven choice consequences.
- Last known C2 head: `086419cabb400c41b193e9e7776a0dea1f1221b2`; last known successful run [#52645991732](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52645991732), 622/622 tests. Refresh both before relying on them.
- Complete Chapter Two story, runtime connections, route audit and exact-head verification before any other system work.

## Mainline integration already retained
- PR #401 was squash-merged to main as `04051e338c189d71c1a070b89c4ac593297f9120`.
- Main includes workflow dispatch, story-graph lint, asset-manifest check, production-bundle isolation, development-only F2 sandbox/Dev Drawer and safe WebP helper.
- Main Verify run #52630483799 passed on `082f39d492e0fc0ac98d83181b45012e95554e0`: 859/859 tests.
- No Android wrapper/APK or device test has been performed.
