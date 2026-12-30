# Current handoff — 30 December 2026

## Active task
Integrate the current mainline workflow upgrade into Chapter One PR #371, then diagnose and verify the latest Chapter One test/build state.

## Exact repository state
- Main integrated: `cfb27b075b761e0e7bce5977996b7904aa8c252`.
- Chapter One branch before merge: `0a565794d3c4b36f4d9fa2548e36391d4c09934e`.
- This commit is a normal two-parent merge: Chapter One branch first parent, main second parent.
- PR #371 remains open/draft/unmerged. Do not rebase, merge the PR, or mark it ready.
- PR #283 remains separate, open/draft/unmerged. Version 1 story scope remains Chapters One and Two only.

## Mainline work retained
- PR #401 was squash-merged to main as `04051e338c189d71c1a070b89c4ac593297f9120`.
- Main adds `workflow_dispatch` to Verify game, the runtime story-graph linter, asset-manifest validation, production-bundle check, development-only F2 Dev Drawer/sandbox, and the safe WebP helper.
- Verify run [#52630483799](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52630483799) passed on exact main implementation head `082f39d492e0fc0ac98d83181b45012e95554e0`: 859/859 tests, graph lint, asset manifest, TypeScript, production build and production-bundle check.
- No WebP conversion, Android wrapper/APK, device test or manual Dev Drawer session is claimed. The still title-background reference remains intentionally deferred.

## Chapter One work retained
- Preserve the branch's Romanised Kannada, dialogue-presentation, route/callback, missed-introduction and screenplay/runtime reconciliation work.
- Branch handoff history is preserved in `docs/CHATGPT-HANDOFF-STORY-ARCHIVE-2026-12-30.md`; main's earlier handoff archive remains unchanged.
- The Version 1 scope and Chapter One choice-cadence updates in `docs/DEVELOPMENT-ROADMAP.md` are retained alongside main's roadmap.
- Current Chapter One source/test work is not yet accepted as complete. No timed story-only playthrough or fluent-Kannada review is claimed; the latter remains scheduled after both chapters are complete.

## Verification state before integration
- Verify game run [#52641334241](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52641334241) failed on pre-merge head `0a565794d3c4b36f4d9fa2548e36391d4c09934e` because the branch's `package.json` lacked the `lint:story-graph` script required by its workflow. Main's package scripts and validation files are now brought into this branch.
- That run stopped before `npm test`, TypeScript or production build; it did not report two test failures. Any later test failures must be inspected against the exact run logs and classified as stale assertions versus actual story/continuity defects.
- Exact post-merge tests, build and GitHub Actions status remain pending until a run exists for the merge commit.

## Boundaries
- Work only on PR #371 for this task. Do not update main or its handoff.
- Do not change Chapter One story content merely to satisfy an incorrect assertion. Fix demonstrably stale expectations; report real story faults without plot spoilers.
- Do not merge/rebase PR #371 or change its draft state.
