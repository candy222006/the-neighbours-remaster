# Current handoff — 30 December 2026

## Active task
Implement the agreed development-workflow upgrade on `avi/development-workflow-upgrade`.

## Exact repository state
- Base: `main` at `d7bab6e959948b33e51046a4e3594e498b07b05b`.
- Latest branch head before this task: `21878dee9fde03972df693a75fbe1bff4ce42903`.
- Draft PR #401: https://github.com/candy222006/the-neighbours-remaster/pull/401

## Completed
- Workflow rules, three-strike stop policy, merge safety and 50-line handoff format documented.
- Previous long handoff preserved in `CHATGPT-HANDOFF-ARCHIVE-2026-12-30.md`.
- Chapter One graph linter, focused unit tests and CI step added.
- Reversible development-only Dev Drawer added: F2 opens a temporary sandbox for scene jump, day/period, relationship and flag inspection/editing. Sandbox save calls are suppressed and closing restores the original state.
- Runtime asset manifest/WebP helper and Android WebView acceptance checklist are being added on this branch only.

## Verification
- GitHub Actions has not yet returned a workflow run for the current branch commits.
- No local npm test, typecheck or production build is claimed.
- No Android wrapper, APK install or device test is claimed.

## Boundaries
- Chapter One PR #371 and Chapter Two PR #283 remain untouched, open and draft.
- Version 1 remains Chapters One and Two only. No story editing, Chapter Three, free-roam expansion or APK work during this technical task.
- After this branch is verified and reviewed, resume the two chapter gates; do not merge this PR without the user's approval.

## Next
1. Finish asset manifest/check and Android smoke-test documentation.
2. Run exact-head CI; address issues under the three-strike rule.
3. Confirm production bundle excludes the Dev Drawer and sandbox writes never touch saves.
