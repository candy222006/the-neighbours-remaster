# Current handoff — 30 December 2026

## Active task
Implement and verify the agreed development-workflow upgrade on `avi/development-workflow-upgrade`.

## Exact repository state
- Base: `main` at `d7bab6e959948b33e51046a4e3594e498b07b05b`.
- Latest branch head before this update: `3700e05e3a452eada75a585b5e8f0865f477ba96`.
- Draft PR #401: https://github.com/candy222006/the-neighbours-remaster/pull/401

## Completed
- Workflow rules, three-strike stop policy, pre-merge safety and concise handoff format documented; prior handoff archived.
- Runtime Chapter One graph linter and unit tests added; external resolver entry points are accounted for.
- F2 developer drawer added for scene jump, day/period, relationship dimensions and flag inspection/editing.
- Developer session runs on a reversible in-memory clone; save and settings writes are suppressed; closing restores the original state, including an active neighbour-home visit.
- Runtime asset manifest, freshness check and one-file-at-a-time WebP helper added.
- Android WebView acceptance checklist added; wrapper/device testing remains a future gate.

## Verification
- Verify run #52628658557 passed on exact head `e94eb4794ff60bfc41c3226296336b0cdd8997e6`: graph lint, asset manifest check, **857/857 tests**, TypeScript, production build and production-bundle leak check.
- Initial graph run counted presentation metadata as 50 external roots; the linter is being tightened to use an explicit entrypoint allowlist so those references cannot hide orphaned scenes.
- No Android wrapper, APK install or device test is claimed.

## Boundaries
- Chapter One PR #371 and Chapter Two PR #283 remain untouched, open and draft.
- Version 1 remains Chapters One and Two only. No story edits, Chapter Three, free-roam expansion or APK work during this technical task.
- Do not merge PR #401 without the user's approval.

## Next
1. Run exact-head CI including the production-bundle leak check.
2. Review any failures under the three-strike rule and update this handoff.
3. Once verified, hand back to Chapter One/Two story completion.
