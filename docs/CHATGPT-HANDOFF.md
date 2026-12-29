# Current handoff — 30 December 2026

## Active task
Implement the agreed development-workflow upgrade on `avi/development-workflow-upgrade`, based on `main` at `d7bab6e959948b33e51046a4e3594e498b07b05b`.

## Scope and boundaries
- Pause all Chapter One/Two story edits while this technical branch is active.
- Do not rebase, cherry-pick, merge, retarget or mark PR #371 or #283 ready.
- Version 1 remains Chapters One and Two only; no Chapters Three–Seven, free-roam expansion or APK work.
- Follow `docs/DEVELOPMENT-WORKFLOW.md`: one bounded task/commit, plan before edits over two files, three genuine failed attempts then stop and document.

## Work completed
- Created the isolated workflow branch from the current main head.
- Read the current project instructions, master plan, story continuity handoff, app entry point, save model, story graph, CI workflow and Android delivery note.
- Confirmed the app is Vite/TypeScript with no Capacitor project yet; Android smoke testing is therefore a documented future gate, not a claimed test.

## Verification
- No code or workflow changes have been committed yet.
- No tests, typecheck, production build, Android WebView test or device test have been run on this branch.

## Next bounded tasks
1. Add the workflow rules, concise handoff/archive and story-graph linter with unit tests and CI invocation.
2. Add the development-only reversible Dev Drawer and regression checks.
3. Add the runtime asset manifest/validation and WebP conversion helper.
4. Document the Android WebView smoke-test checklist and required evidence.
5. Run exact-head CI; fix issues under the three-strike rule; open a draft PR without touching story PRs.
