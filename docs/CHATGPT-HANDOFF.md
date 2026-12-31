# Current handoff — 31 December 2026

## Mandatory research-first rule
- Before each substantial task, research that exact task through mature/adult visual-novel design patterns, open-source implementations and relevant current technology.
- Inspect our own implementation first; verify licences before code/asset reuse; compare choices against the existing TypeScript/browser/Android-WebView architecture.
- Record what was learned, what to adopt/reject, recommendation, risks and tests before implementation. Link the brief in the task PR.
- Initial Phase 4 phone-ecosystem findings: [task-specific research note](research/PHASE-4-PHONE-ECOSYSTEM.md), under the [research protocol](RESEARCH-LED-DEVELOPMENT-PROTOCOL.md). Each later task requires a new focused brief; no blanket engine migration or new dependency.

## Current verified status — 31 December 2026
- Last verified main after PR #432: `7119342548be09d9b5493bf0a4447f68628e692f`.
- PR #432 is merged; its ordered production plan is controlling.
- PR #433 research protocol and Phase 4 task note have passed both exact-head Verify runs, but remain open/unmerged at this checkpoint.
- Mira has been directly instructed in PR #257 to finish the six-point Phase 4 acceptance matrix; no Mira-authored acceptance response has been recorded yet.
- Chapters One and Two are integrated (#424 and #423). Old Chapter Two PR #283 and Chapter One PR #371 are closed without merging; their old handoff snapshots are historical.
- PR #414 is a planning build awaiting owner device feedback, not the later Test APK gate. PR #153 audio work remains parked for Phase 8.

## Current production plan
- Controlling plan: [Post-Story Development and Delivery Plan](POST-STORY-DEVELOPMENT-PLAN.md).
- User-approved delivery order: Core Development → Refining & Enhancing → Polishing → Test APK → Final Android Compilation/Delivery.
- Plan creation baseline: `b699041f43200177f1e6544c6f8d0091356c9601`; latest verified main after #432: `7119342548be09d9b5493bf0a4447f68628e692f`. Re-fetch before every task.
- Current active feature phase: Phase 4 phone ecosystem audit; Mira implements, Avi reviews exact-head evidence and retains merge authority.
- Audio is explicitly planned in Phase 8 with animation, cinematics and environment presentation. Audio PR #153 remains parked until that phase.
- Asset-upload hold remains active. Do not inspect, generate, review or integrate held artwork until Candy lifts it.
- Android packaging/device acceptance is deferred until after refinement and polish. Candy's established manual APK workflow remains the default unless he changes it.

## Integrated story and canon
- Chapters One and Two are integrated into `main` through PRs #424 and #423.
- Preserve the seven Chapter Two major choices, optional C2-41, June 29 date-boundary close, first-person Candy POV and Romanised Kannada.
- Candy is 20M and stays at his paternal grandparents' existing home. Exactly six principal homes: grandparents, Ananya, Devika, Meera, Shetty and Nayak. Isha and Tara remain friendship-only.
- Do not start Chapter Three or invent new scenes, choices, NPCs, jobs, schedules or systems without a genuine approved need.
- Nikhil's introduction uses the existing `cafe-talked-to-nikhil` conversation flag; `visited-cafe` records location discovery only. Sahana introduces herself by name in her first mainline pharmacy conversation because no earlier authored introduction exists. Neither change creates a new flag or route.

## Repository and technical status
- Repository: `candy222006/the-neighbours-remaster`; re-fetch main, open PRs and GitHub Actions before every task.
- Phase 3 is complete: #415, #417, #420 and clean integrations #425, #426 and #427 are merged.
- #428 repaired title/loading asset references; exact-head verification passed 1,170 tests, story graph 273/273, asset manifest, TypeScript/build and production-bundle isolation.
- #430 hardened Pages deployment; full checks run before publishing and deployment is main-only. Post-merge Verify and Pages deployment passed.
- #431 refreshed the active handoffs; current main is `b699041f43200177f1e6544c6f8d0091356c9601`.
- No committed npm lockfile exists; add one and switch to `npm ci` in a network-enabled dependency-hygiene pass.
- Human timed playthrough and separate Kannada-fluency review are waived as acceptance blockers, but neither is claimed as performed.
- No APK, physical-device test or full campaign timed playthrough is claimed.
