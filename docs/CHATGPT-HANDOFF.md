# Current handoff — 30 December 2026

## Active task
Chapter One PR #371 integration and exact-head verification.

## Exact repository state
- Main integrated by normal two-parent merge commit: `7048841d08ebd2c5ad4890ab13a76a0450f179be` (first parent Chapter One branch, second parent main).
- Main parent: `cfb27b075b761e0e7b7ce5977996b7904aa8c252`; pre-merge Chapter One head: `0a565794d3c4b36f4d9fa2548e36391d4c09934e`.
- Latest source/test head: `2ae96b0ce03d1bd0b5c4b851d0e972781c67cbf6`; this handoff update is documentation-only.
- PR #371 remains open/draft/unmerged. Do not rebase, merge the PR or mark it ready. PR #283 remains separate/open/draft.
- No commits or handoff edits were made to main.

## Mainline work retained
- PR #401 squash-merged to main as `04051e338c189d71c1a070b89c4ac593297f9120`.
- Integrated workflow dispatch, story-graph lint, asset-manifest check, production-bundle check, dev-only F2 sandbox/Dev Drawer and safe WebP helper.
- Main Verify run #52630483799 passed on `082f39d492e0fc0ac98d83181b45012e95554e0`: 859/859 tests and all mainline verification steps.
- Main handoff archive and the Chapter One branch's prior long handoff are both preserved separately. The active handoff is concise.

## Chapter One test investigation and fix
- First post-merge Verify run #52642845724 found 2 reported failures (924/926 pass), both caused by one nested subtest failure counted again by its parent.
- Root cause: the family-attribution regression was accidentally nested inside the preceding Srinivasa test, and its word-boundary regexes were double-escaped. The story text matched the intended counts; no narrative change was needed.
- Fixed test structure and regexes in `tests/chapter-one-voice.test.mjs`, commit `2ae96b0ce03d1bd0b5c4b851d0e972781c67cbf6`.
- Verify game run #3708 / [#52643362568](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52643362568) passed on that exact source/test head: **926/926 tests**, story-graph lint, asset manifest, TypeScript, production build and production-bundle isolation all passed.
- Build emitted only the already-deferred still title-background reference warning and a non-fatal large-chunk advisory. No asset substitution or conversion was made.

## Chapter One status and boundaries
- Romanised Kannada, dialogue presentation, route/callback, missed-introduction and screenplay/runtime reconciliation work remains intact.
- The story is not declared complete: full editorial/route acceptance, timed story-only playthrough and final story gates remain. Fluent-Kannada review is deferred until both chapters are complete.
- Version 1 story scope remains Chapters One and Two only. Do not start Chapter Three or gameplay integration before both story gates pass.
- No Android wrapper/APK or device test is claimed.
