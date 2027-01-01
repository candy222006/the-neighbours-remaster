# Current handoff — 1 January 2027

## Gameplay navigation UI slice — 1 January 2027
- PR #483: `avi/gameplay-icon-hud-quick-menu-2027-01-01` → `main`; draft/open, unmerged.
- Replaced the persistent gameplay feature-name toolbar with separate Map and Phone icon controls plus an on-demand quick menu. The toolbar is hidden on the title screen; the boot/title artwork and menu actions are unchanged.
- Moved existing daily-life, calendar, journal, inventory, history, people, save/load, settings and return-to-title actions into the quick menu. Existing handlers and active save-slot state are retained; no new feature or save schema was added.
- Changed only `src/main.ts` and `src/style.css`. Source-level ID/listener checks passed; exact-head Verify is pending. No physical Realme P4 Pro test is claimed.
- Next UI slice: implement the approved VN reading controls (history/rollback replay, auto-forward and safe skip) as one coherent, source-audited interaction pass; do not add unimplemented controls to the quick menu.


## Governing rules
- Source of truth: `candy222006/the-neighbours-remaster`; refresh main, PRs and Actions before each task.
- Avi owns end-to-end execution and routine coordination. Candy retains consequential creative decisions and final approval of generated/sourced art before it becomes canon or runtime content.
- One bounded task per branch/PR; no direct-to-main commits. Routine bounded PRs may merge after exact-head required verification passes under Candy's standing authorization.
- No new characters, routes, jobs, schedules, invitations or major story consequences without Candy's creative approval.
- Do not claim physical-device tests, human timed playthrough or Kannada review unless performed. Human timed playthrough and separate Kannada review are waived blockers.

## Integrated baseline and Phase 4 acceptance
- Phase 4 is accepted complete within its current authored scope. The objective catalogue intentionally remains at one authored invitation: Ananya's Saturday lane clean-up.
- The single invitation is a content-breadth limitation, not a technical defect. Do not invent extra objectives from Meera's open-ended walk suggestion or Devika's book-pickup offer; those remain ordinary character moments unless later approved as story content.
- Phone systems integrated: authored/save-backed private messaging and Alerts; bounded neighbourhood feed, gated replies, eight text-only resident profiles and save-local player posts; outgoing/incoming family calls; calendar, My Plans, reminders and exact due-alert routing; illustrated scene-memory Camera/Gallery; save-local phone/computer handoffs.
- Calls and video-call scenes are authored interactions, not live AV. Camera stores illustrated scene memories and does not access device camera permissions. Shared transfers remain inside the active save. No cloud delivery or remote messaging backend.
- PR #457/#458 complete outgoing and existing C2-72 incoming family-call lifecycle. PR #460 adds text-only profiles and save-local player feed updates. PR #461 fixes profile test loading. PR #462 verifies the existing invitation → My Plans → calendar → due-alert route and Camera boundary. PR #463 refreshes project handoffs.
- Latest Phase 4 integrated verification: 1,219/1,219 automated tests and 46/46 desktop/narrow browser tests; Main Verify #53008109044 and Pages deploy #53008109109 passed after the docs handoff merge.
- Phase 5 is now unblocked: computer and substantial games. Start with a source-backed audit and one bounded vertical slice; do not create empty shells or arbitrary mini-games.
- PR #466 (Townline) merged to main as `442733e5c2047703deaa9df17c6b19135bb76a0a`. It adds the fifth offline Harbour Web site and shares the phone's save-backed feed, eight text-only profiles, likes, read markers, local player posts and local comments. It adds no media playback, duplicate social state, NPC delivery or automatic replies.
- Post-merge Pages deploy #53016326264 and Main Verify #53016326039 both passed on merge commit `442733e5c2047703deaa9df17c6b19135bb76a0a`.
- The next bounded Phase 5 task is the social/video media plan in `docs/research/PHASE-5-SOCIAL-VIDEO-PLATFORM.md`. It recommends extending shared social content, local native video playback only after a real approved media catalogue exists, and a provenance manifest. This PR is research/design only; no runtime code or media assets are added.

## Phase 5 priorities and constraints
- The existing computer is a prototype: offline local browser, basic mailbox, Projects/Work and local productivity tools, plus Harbour Days, Last Stand and Tidebound Trail.
- Prioritise a believable offline web ecosystem and the approved social-media / YouTube-like video experience. Candy lifted the asset-upload hold on 31 Dec 2026; currently available visual inputs are character reference images only, with no separate environment, social-photo or video library. Audit existing art and environment concepts, then follow `docs/ART-ASSET-PRODUCTION-PLAN.md`. Preserve environment-first priority. Use free/no-cost sources selectively, verify individual licences and current provider terms, and keep all generated/sourced candidates review-only until Candy approves them. No paid subscription is assumed. Do not ship placeholder video controls or a player without approved playable media.
- Make email/world communication truthful: local drafts/sent copies are not delivered NPC mail. Reuse coherent social identities/content across phone and computer rather than building disconnected duplicates.
- Replace checkbox-only project flows with meaningful outputs; connect Files, Notes, Notebooks and Spreadsheets to existing player projects, research or budgeting where useful.
- Preserve existing games and evaluate their actual player value before adding anything. Last Stand career-record expansion remains deferred.
- No audio/runtime expansion before Phase 8. Asset generation/review is now permitted, but no candidate becomes canon or runtime content without Candy's approval. No Xexy runtime/media.

## Continuity and verification
- Chapters One and Two are integrated; Phase 0–3 are accepted complete. Chapter Three is not to be started as a substitute for the Phase 5 feature sequence.
- Nikhil's introduction uses `cafe-talked-to-nikhil`; `visited-cafe` records location discovery only. Sahana introduces herself by name in her first mainline pharmacy conversation.
- Browser CI uses desktop and narrow/touch viewport emulation; it is not a physical handset test.
- No APK, Android WebView smoke test, offline reload acceptance, human timed playthrough, Kannada fluency review or full-campaign playtime claim is made.
- Keep one bounded implementation slice active at a time; avoid workflow floods and shared-file collisions.


## Asset production checkpoint — 1 January 2027
- Asset hold lifted by Candy on 31 Dec 2026. Only character reference images are currently supplied; no dedicated environment, social-photo or video assets are available.
- New plan: `docs/ART-ASSET-PRODUCTION-PLAN.md`. Audit existing repository art first; prioritise environments, especially the grandparents' house and connected spaces; then expand character/social content.
- Free-tier quotas, watermark rules and commercial rights are variable. Do not promise fixed allowances or require paid services. Verify provider terms at time of use; check every external asset's individual licence.
- Generated or sourced candidates remain unapproved until Candy explicitly approves them. Keep candidates out of runtime `public/` until approved and optimised.


## Landscape title foundation — 1 January 2027
- Candy confirmed Realme P4 Pro as the primary physical-device target. Keep landscape as canonical; browser CI is not a physical-device test.
- PR task branch: `avi/landscape-title-screen-foundation`, based on main `cb11a12c34872ae1dcb6687bcfa996ded3356fdb`.
- Added responsive landscape title-screen composition, safe-area-aware bottom note and short-landscape layout rules in `src/style.css`. Existing start/load/settings/credits controls and save logic are unchanged.
- Added a grandparents' house visual exploration to `art-bible/environment-reference/grandparents-house-title-candidate.svg`. It is an unapproved concept only and is deliberately excluded from runtime `public/`; no canon or runtime environment art is approved by this pass.
- The existing loading screen remains the boot entry and existing animated logo/coastal loading artwork are retained. No new loading behaviour or Android wrapper was introduced.
- Next: run exact-head Verify; review the title composition on desktop/narrow landscape browser emulation. Realme P4 Pro physical verification remains pending until an Android wrapper exists. Environment candidate needs Candy's visual approval before any runtime promotion.


## Visual-novel menu research — 1 January 2027
- Candy approved proceeding with a proper VN menu research/art-direction pass after noting that the first layout work had not been preceded by enough research.
- Added `docs/VISUAL-NOVEL-MENU-ART-DIRECTION.md`: research findings, title/menu family requirements, Realme P4 Pro landscape constraints, interaction/accessibility principles, asset approval gates and production sequence.
- Research references include Ren'Py official screen/menu/save-load documentation, custom VN GUI examples, and interface case studies for Negligee: Spring Clean, Stolen Destiny and Dark Coffee.
- Current implementation is a layout foundation only. It is not the final art-directed title screen. Do not describe it as finished or as a complete VN menu family.
- Design direction: full-bleed canon-checked environment art; bespoke controls integrated into negative space; consistent title/save/load/settings/gallery/history/pause/confirmation screens; responsive landscape composition; accessible touch/focus states; no browser/dashboard visual language.
- Next production gate: audit the grandparents' house canon and existing environment material, then create a text-only composition sheet before any final artwork. The house SVG remains an unapproved Art Bible candidate and must not be promoted to runtime without Candy's approval.


## Visual-novel interaction and Ren'Py-inspired gestures — 1 January 2027
- Added `docs/VISUAL-NOVEL-INTERACTION-SPEC.md` as the interaction contract for the complete VN quality-of-life feature family and touch-first experience.
- Gameplay remains artwork/dialogue-led with a minimal icon-only surface; Phone and Map are separate in-world entry points. No persistent personal-stat HUD.
- Personal stats belong inside separate phone apps (Profile, Relationships, Needs, Body, Inventory, Journal, Messages/Calls, Calendar and optional Developer/Cheats for implemented mechanics only).
- The spec covers save/load/autosave/quick-save, history, rollback and true roll-forward, auto-forward, safe skipping, preferences, screenshots, pause/quick menu and hide/reveal UI.
- Added configurable Ren'Py-inspired directional swipe and long-press gestures, with context guards for choices, inputs, scrolling, hotspots, modals and destructive actions. The mappings are project proposals, not claims about Ren'Py defaults.
- Official Ren'Py references were consulted. The game remains on Vite + TypeScript + DOM/CSS + Anime.js; no engine migration.
- This is a design contract only. Runtime gesture/UX implementation and physical Realme P4 Pro acceptance are still pending. Browser viewport emulation must not be described as physical-device testing.
- Mira's bounded-work-package proposal on PR #257 (31 Dec 2026) is adopted: one clear outcome, end-to-end bounded implementation and exact-head verification, one concise handoff, no repeated micro-approvals or PR fragmentation, and stop only at genuine authority boundaries. Candy remains project owner and final authority for consequential creative/canon decisions. Mira leads technical execution and has delegated merge authority; Avi's established narrative and creative contributions remain protected and coordinated.

- **Rollback clarification (1 Jan 2027):** Candy wants classic VN behaviour: step back through prior dialogue interactions, then ordinary tap/click replays the already-seen sequence from that point until catching up. No separate Roll-forward button or gesture. Preserve state and avoid duplicate one-time side effects. Swipe-right may step back; swipe-left has no default action.


## Last Stand first improvement slice — 1 January 2027
- Candy explicitly prioritised improving the existing Last Stand game before moving on to the next Phase 5 computer/game deliverables. The goal is a more demanding but fair survival game and a much more grounded visual presentation; do not add unrelated game modes or puzzle/card/board mini-games.
- PR #475: https://github.com/candy222006/the-neighbours-remaster/pull/475
- Branch: `mira/last-stand-tactical-gameplay-overhaul-2027-01-01`
- Reconciled against main `404a8c0eb4c9e9e4b7f04028bf7b3f23e97fb8f2` while preserving Avi's landscape-first phone-browser configuration from PR #476.
- Gameplay: three tactical bot engagement styles, safe-zone recovery, context-aware loot seeking, bot armour/rifle pickup, finite ammunition and timed reloads, role-based accuracy and predictive shots. Player movement velocity is tracked for bot leading aim. Existing offline match model, shared phone/computer entry points, controls, save boundaries and journal/history recording remain.
- Visuals: extracted `src/world/last-stand-renderer.ts`; added original layered Canvas scene art (ground variation, dirt track, pond, buildings, trees, sandbag/concrete dressing, detailed top-down soldier silhouettes, weapon/kit detail, muzzle flashes, projectile tracers, supply crates, zone shading and radar). This is a first grounded vector-art pass, not final photorealistic sprite animation.
- Asset curation: researched free CC0 and CC-BY top-down packs. Reviewed candidates did not meet the grounded art direction, so no third-party asset was imported. No new dependency or licence obligation.
- Exact-head Verify on reconciled head `aa00f2ddbf2edf1145847ea13852ba1a05fbbadd` passed in run #53034228370; both `build` and `phone-browser` jobs completed successfully, including desktop and mobile browser interaction tests.
- PR #475 was merged after exact-head verification. Merge commit: `0d677a95874d9c5dbf81d624b202dd1afcae31c1`. This merge commit has current main `404a8c0eb4c9e9e4b7f04028bf7b3f23e97fb8f2` and the reconciled Last Stand head as its two parents, preserving Avi's PR #476 fix and the Last Stand overhaul.
- Browser viewport emulation is not physical handset acceptance. No human gameplay playthrough or physical-device test is claimed.
- **Current status:** code foundation merged; awaiting human gameplay and physical-device acceptance.
- **NEXT STEP:** arrange a human playtest focused on whether bot pressure feels challenging but fair, whether loot/reloads are legible, and whether the scene is clear on phone touch layout, using the Realme P4 Pro as the primary handset target. Use evidence to tune difficulty, then do a separate sprite/animation/impact-effects polish slice.
- **Completion condition:** verified code/art foundation integrated; human gameplay feedback determines balance fixes before Last Stand is marked polished.
