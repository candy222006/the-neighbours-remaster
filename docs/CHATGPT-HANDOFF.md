# Current handoff — 31 December 2026

## Repository baseline
- Repository: `candy222006/the-neighbours-remaster`.
- Current code/deployment baseline after repository-review fixes: `dd684ffb770c3095efb90c8d76401fcd996ddc54` (PR #430 Pages deployment hardening). Last runtime/source review baseline: `e0d17bb3cf0e259156c59b2b8a3f2b45b2c700a6` (PR #428 title/loading fix); re-fetch `main` before every new task.
- Re-fetch main, open PRs and GitHub Actions before every new task; this file is a resume point, not a substitute for live status.

## Integrated story and canon
- Version 1 story scope on main: Chapter One and Chapter Two, integrated through clean PRs #424 and #423 respectively.
- Chapter One covers 8–14 June 2026. Chapter Two covers 15–28 June and runs through the daily-life/resolver layer after Chapter One.
- Preserve the seven Chapter Two major choices, optional C2-41, the June 29 date-boundary close, first-person Candy POV and Romanised Kannada.
- Candy is 20M and stays at his paternal grandparents' existing home. Exactly six principal homes: grandparents, Ananya, Devika, Meera, Shetty and Nayak. Isha and Tara remain friendship-only.
- Do not start Chapter Three or invent new scenes, choices, NPCs, jobs, schedules or systems without a genuine approved need.
- Nikhil's introduction uses the existing `cafe-talked-to-nikhil` conversation flag; `visited-cafe` records location discovery only. Sahana introduces herself by name in her first mainline pharmacy conversation because no earlier authored introduction exists. Neither change creates a new flag or route.

## Technical status
- Phase 3 is complete: #415, #417, #420 and clean current-main integrations #425, #426, #427 are merged.
- #428 fixed the missing title-backdrop reference, GitHub Pages subpath asset URLs, stale deferred-reference configuration and generated manifest. Exact-head Verify passed on `15440df257c6d7f43e47c7307e905514c1117b6b`: 1,170 tests passed, 0 failed; story graph 273/273 reachable; asset manifest, TypeScript/build and production-bundle isolation passed.
- #430 hardened Pages deployment: full story lint, asset validation, automated tests, production build and bundle isolation run before publishing; manual dispatch is restricted to `main`. Post-merge Verify #52943065072 and Pages deployment #52943065039 both passed on current main; Pages deployment completed successfully.
- The original #400 candidate is closed as superseded; its branch/history is preserved.
- The current user-authorized next feature review is Phase 4 phone ecosystem audit, coordinated through PR #257. Inspect current main and existing candidates first; do not duplicate implemented systems.
- Android packaging/device acceptance remains the final delivery gate. No APK, physical-device test or measured story runtime is claimed.

## Active constraints and known tooling debt
- Asset-upload hold remains active. Do not inspect, review, generate, or integrate uploaded art until Candy explicitly lifts it.
- Human timed playthrough and separate Kannada-fluency review are waived as acceptance blockers, but neither is claimed as performed.
- No committed npm lockfile exists; CI currently uses `npm install`. Add a lockfile and switch to `npm ci` in a network-enabled dependency-hygiene pass.
- Pages deployment now runs story-graph lint, asset-manifest validation, the full automated test suite, the production build and production-bundle isolation check before publishing; both build and deploy jobs are restricted to `main`, including manual dispatch.
- Keep the active handoff at 50 lines or fewer. Do not claim browser CI is Android acceptance.
