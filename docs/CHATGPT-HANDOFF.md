# Current handoff — 31 December 2026

## Mandatory research-first rule
- Before each substantial task, research that exact task through mature/adult visual-novel design patterns, open-source implementations and relevant current technology.
- Inspect our own implementation first; verify licences before code/asset reuse; compare choices against the existing TypeScript/browser/Android-WebView architecture.
- Record what was learned, what to adopt/reject, recommendation, risks and tests before implementation. Link the brief in the task PR.
- Existing research notes are task-specific, not blanket approvals.

## Current verified status — 31 December 2026
- Last verified main: `481322f303010060792f3b3976bda799692d2ee2` (post-#436; Verify #4508 and Pages deploy #44 passed).
- PR #432 production plan and PR #433 research protocol are merged and controlling.
- **Phase 4 phone ecosystem is active/reopened.** Candy's product-value review withdrew the earlier no-code acceptance as a product-completion decision. The old matrix checked narrow technical flows but did not establish a useful two-way messaging/social/call experience. See [Phone and Computer — Player-Value Audit](DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md).
- **Phase 5 computer/games is queued.** The computer has four fictional local websites/nine pages, a local mailbox with three generic starter messages, checkbox-heavy Projects/Work, basic personal tools and three game experiences. There is no social-media platform or YouTube-like video platform/site.
- The Last Stand career-record proposal is deferred; do not continue it as the next implementation task.
- PR #414 is a planning build awaiting owner device feedback, not the later Test APK gate. PR #153 audio work remains parked for Phase 8.
- Chapters One and Two are integrated (#424 and #423). No new story chapter work is authorized by this device audit.

## Current production plan
- Controlling plan: [Post-Story Development and Delivery Plan](POST-STORY-DEVELOPMENT-PLAN.md).
- User-approved delivery order: Core Development → Refining & Enhancing → Polishing → Test APK → Final Android Compilation/Delivery.
- Latest verified main: `b54a3dc25f44c0615e508400b3d1b3a22e671605`. Re-fetch before every task.
- Immediate: Mira must read the merged research protocol, Phase 4 research note and #436 player-value audit, then complete the revised Phase 4 acceptance matrix on current main. Avi owns authored NPC messages/posts/call content and narrative consequences. The direct assignment is in PR #257 comment #8252597759.
- Avi has started a text-only candidate content pack and its task-specific research brief: `docs/research/PHASE-4-AUTHORED-PHONE-CONTENT.md` and `docs/PHASE-4-AUTHORED-PHONE-CONTENT-PACK-01.md`. These are authored proposals, not runtime-integrated content.
- After Phase 4 acceptance, begin Phase 5 with a fresh task-specific computer research brief. Prioritise the social/video web ecosystem and substantive workflows; do not automatically resume Last Stand career stats.
- Audio is planned in Phase 8. Asset-upload hold remains active. Android packaging/device acceptance is deferred until after refinement and polish.
- Product-value rule: a UI control or persisted flag is not a completed feature. Require a meaningful complete player loop, believable response, cross-system consistency, persistence and genuine UI interaction coverage.

## Integrated story and canon
- Chapters One and Two are integrated into `main` through PRs #424 and #423. No new chapter work is active; current Avi work is the bounded phone-content pack, not Chapter Three.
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
