# Current handoff — 30 December 2026

## Active task
Development-workflow upgrade implemented on `avi/development-workflow-upgrade`.

## Exact repository state
- Base: `main` at `d7bab6e959948b33e51046a4e3594e498b07b05b`.
- Last fully verified implementation/documentation head: `082f39d492e0fc0ac98d83181b45012e95554e0a`.
- Draft PR #401: https://github.com/candy222006/the-neighbours-remaster/pull/401

## Completed
- Three-strike stop-and-wait rule, one-task commits, multi-file planning, pre-merge backup/save compatibility checks and short handoff rules documented.
- Previous long handoff preserved in `CHATGPT-HANDOFF-ARCHIVE-2026-12-30.md`.
- Chapter One graph linter: **274/274 scenes reachable**, zero external roots, one intentional terminal scene; broken destinations and unresolved/contradictory flag gates fail CI.
- F2 development-only Dev Drawer: scene jump, day/period, relationship dimensions and story-flag inspection/editing.
- Sandbox uses a cloned in-memory state; save/settings writes are suppressed; closing restores original state. It refuses to open during active cutscenes/typewriter dialogue.
- Asset manifest covers public runtime assets and imported character portraits; missing imports require a reasoned deferred-reference allowlist. Single-file WebP helper never overwrites source art; no conversion was run.
- Android WebView smoke-test checklist added; no wrapper or APK/device test exists yet.

## Verification
- Verify run #52630483799 passed on exact head `082f39d492e0fc0ac98d83181b45012e95554e0a`: **859/859 tests**, graph lint, asset manifest, TypeScript, production build and production-bundle leak check.
- Build retains one explicitly deferred still title-background reference; do not substitute unrelated animated art.
- No Android WebView test or manual Dev Drawer browser session is claimed.

## Boundaries
- Chapter One PR #371 and Chapter Two PR #283 remain untouched, open and draft.
- Version 1 remains Chapters One and Two only. No story edits, Chapter Three, free-roam expansion or APK work in this technical branch.
- PR #401 remains draft/open/unmerged; do not merge without explicit user approval.

## Next
Resume Chapter One/Two story completion under these workflow rules, keeping the story PRs separate.


## Chapter Two continuity note — 31 December 2026

Nikhil's introduction in the Corner Café mainline scene uses the existing `cafe-talked-to-nikhil` conversation flag; `visited-cafe` records location discovery only. Sahana introduces herself by name in her first mainline pharmacy conversation because no earlier authored introduction exists. Neither change creates a new flag or route.
