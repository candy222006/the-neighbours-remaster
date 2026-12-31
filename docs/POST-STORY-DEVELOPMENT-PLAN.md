> **Live execution correction — 31 December 2026 (supersedes stale Phase 4 snapshots below):** Current `main` is `485f15d46ec0e9aacd1939f49362460e6e5c7794`. PR #456 reconciled the active handoff, roadmap and Phase 4 acceptance status; its exact-head Verify [#52990816807](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52990816807) passed build and phone-browser jobs. Post-merge Verify [#52991368249](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52991368249) and Pages deploy [#52991368256](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52991368256) also passed. PR #447 remains closed as duplicate; its Arjun response is integrated through #455. Phase 4 remains active: outgoing family-call lifecycle, social profiles/player interaction, meaningful invitation/plan content, utility truthfulness and combined acceptance remain. The outgoing-call slice is deliberately based on the four existing family contacts and authored choices; no incoming-call triggers, fake family schedules, new dialogue, live AV, audio or assets are introduced. Phase 5 stays queued. Routine bounded PRs may be merged by Avi after exact-head required verification passes under Candy's standing authorization.

# THE NEIGHBOURS — Post-Story Development and Delivery Plan

**Revision:** 1.2 — 31 December 2026  
**Integrated main baseline:** `273f9cf095c2ed07ad53753cd6267dc0168e64e3`  
**Creative director:** Candy  
**Single accountable execution owner:** Avi

This plan turns the established master direction and Mira's ordered feature phases into one end-to-end production sequence. It supplements, and does not replace, the master canon or detailed acceptance criteria in `DEVELOPMENT-ROADMAP.md`. Preserve established canon; record and resolve conflicts before changing scope.

## 1. Product target

THE NEIGHBOURS is an Android-first, offline-capable, first-person 2D life simulation + visual novel. Candy is presented through first-person POV; do not add a third-person player avatar or revive the discarded 3D/Three.js direction.

The intended experience is a substantial inhabited world: travel between destinations, enter buildings and rooms, inspect and use objects, meet residents, follow optional activities, build relationships, shop, manage ordinary routines and experience a world whose time, schedules, memories and events remain coherent.

**Free roam means touch-driven first-person movement between registered destinations, rooms and contextual hotspots within the 2D scene framework.** It does not mean joystick-controlled 3D movement or an unbounded seamless open world. The town map currently functions as a location directory; richer exploration comes from connected destinations, room navigation, authored scenes and meaningful interactions.

## 2. Ownership and collaboration

### Avi — single accountable end-to-end execution owner
- Own research, creative direction, authored story/dialogue, character canon, environment-art direction, cinematic/audio direction, gameplay design, technical implementation, integration, tests, review, coordination and handoff.
- Make ordinary implementation decisions independently while preserving canon, scope holds and the user's approved priorities.
- Coordinate any specialist assistance directly; do not make Candy relay routine instructions between assistant lanes.
- Own branch/PR sequencing, exact-head verification and integration review. Routine bounded PRs may be merged by Avi after exact-head required verification passes, under Candy's standing authorization; consequential creative decisions remain Candy's.

### Candy — creative director and project owner
- Set consequential creative priorities and resolve genuine creative ambiguities.
- Retains control of the asset-upload hold and the established manual APK compilation workflow. No signing credentials or release action may be assumed.

### Mira — supporting collaborator when explicitly assigned
- Do not start parallel feature work, create branches or commit to active implementation files unless Avi explicitly assigns a bounded task.
- When assigned, report exact branch/PR/head SHA, changed files, dependencies and exact-head Verify evidence. Avoid concurrent edits to shared files and integrate serially.

### Coordination rules
- Use GitHub PR #257 for direct asynchronous coordination when specialist assistance is explicitly needed.
- One implementation owner per active slice; never commit directly to main.
- Distinguish authored, implemented, integrated, automated-tested, browser-verified and physical-device-tested.

## 3. Stage I — Core Development

The ordered technical phases below remain the execution order. Phases 0–3 are accepted complete on current main. Phase 4 has been reopened after Candy's product-value review; the earlier no-code acceptance was too narrow to establish a complete phone experience. Phase 5 is queued until Phase 4 passes revised player-facing acceptance.

### Phase 0 — Project-state reconciliation
**Status: complete on the recorded baseline; refresh live state before each task.**
- Reconcile current main, open PRs, dependencies, duplicate branches and existing implementation.
- Separate merged, partial, unmerged, planned and unverified work.
- Keep roadmap, technical handoff and PR evidence aligned.

### Phase 1 — Homes and connected interior exploration
**Status: accepted as complete in Mira's current execution sequence.**
- Maintain the six canonical households and connected room/doorway graph.
- Preserve privacy, invitations, schedules and household presence.
- Ensure hotspots have truthful actions and meaningful persistent outcomes.
- Do not create a seventh principal household or duplicate home explorers.

### Phase 2 — Shared world simulation and state
**Status: complete in Mira's current execution sequence.**
- Keep time, periods, calendar, weather, schedules, NPC presence, travel, events, plans, wallet, inventory, memories and journal consistent.
- Actions charge time/money/stock exactly once; failed actions must not partially commit.
- Preserve save-slot isolation, migration, offline operation and interrupted-action recovery.

### Phase 3 — Public places, outdoor spaces and economy
**Status: complete on current main after serial Phase 3 integrations.**
- Preserve current destination and economy systems.
- New location work must be a real vertical slice, not another map pin or empty menu.
- Non-blocking depth improvements belong in Refining & Enhancing.

### Phase 4 — Phone ecosystem
**Status: active / reopened on 31 December 2026. The earlier no-code acceptance is withdrawn as a product-completion decision.**

The product-value review found that one-shot threads, a local outbox and a small authored feed did not constitute a worthwhile phone ecosystem. The current integrated baseline is `273f9cf095c2ed07ad53753cd6267dc0168e64e3`; post-merge Verify [#52977108665](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52977108665) and Pages deploy [#52977108588](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52977108588) both passed.

Current-main facts:
- The legacy group/private free-text composer remains a save-slot-backed local note; it does not deliver to an NPC or create a reply.
- The phone has the original one-shot private threads plus the integrated Ananya C2-46 authored message.
- The neighbourhood feed now includes the eight-post Phase 4 vertical slice in addition to the original posts, with gated comments/reply chains and persistent publication/read/like state. Player-authored comments remain local; this is not yet a complete social platform.
- Calls remain authored story activities; video calls are invitation-gated illustrated scenes, not live camera/microphone calls.
- Calendar/reminders, Alerts, scene-memory capture/gallery, local phone/computer handoffs and Games remain foundations; authored plan/social content is still limited.

Merged Phase 4 work:
- #448 social-feed vertical slice, #449 Ananya authored content, #450 Ananya C2-46 runtime integration, #451 revised acceptance/handoff and #452 player-originated messaging research/content are merged.
- #447 Arjun call content remains an open, unmerged proposal; do not treat it as runtime-integrated.

Current implementation slice:
- Branch `avi/phase4-player-originated-meera-messaging-2026-12-31` implements the first Meera C2-47 player-originated exchange. It uses a separate versioned save-flag transcript, exact existing C2-47 gates, the next stored Meera `around` window, per-message read state and exact Alerts targets.
- The legacy free-text composer is explicitly labelled as a local note/comment. The new authored conversation adds no journal, relationship, social-memory or story-event effect.
- Exact-head CI/browser verification is pending; the branch is not yet merged.

Remaining Phase 4 work:
1. Complete and verify the Meera messaging slice, including save-slot isolation, pending delivery, exact Alerts routing and both authored branches. No arbitrary free-text semantic replies.
2. Expand the social platform with character identities/profiles, persistent content and player interaction; share coherent social state with the computer later.
3. Deepen character-led call interactions with clear answer/conversation/end behaviour and schedule/time handling. Never claim live device AV.
4. Expand meaningful invitation/event content while preserving invitation → decision → plan/calendar → event → journal/memory.
5. Reassess camera/gallery and other utilities for player value and truthful labels.
6. Re-run combined browser interaction flows and full verification after integrations.

**Exit:** believable, persistent, offline conversations and social activity; meaningful authored calls and calendar/plan content; exact notifications; save-slot-safe state; every app has a clear player-facing purpose.

### Phase 5 — Computer and substantial games
**Status: queued; do not start implementation until Phase 4 is accepted.**

The current computer is a useful prototype, not a finished everyday desktop. It has an icon-grid launcher, Workspace, Projects, Work, Browser, Files, Notes, Notebooks, Spreadsheets, Email, Learning, Harbour Days and Arcade. The browser is four fictional local sites/nine static pages; email is a local mailbox with three generic starter messages and no NPC delivery; Projects/Work are largely checkbox-based; no full social-media or YouTube-like video platform exists. See [Phone and Computer — Player-Value Audit](DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md).

Required work after Phase 4:
1. Expand the browser into a believable offline web ecosystem with meaningful fictional sites and searchable content.
2. Add the requested social-media experience and YouTube-like video platform/site. Phone and computer should share coherent social identities/content rather than duplicate disconnected systems.
3. Video playback needs a researched local-media approach and approved assets. Do not ship an empty player shell or violate the active asset-upload hold. Coordinate any required media/audio-runtime dependency with Phase 8 before implementation.
4. Connect NPC/world email only where authored incoming messages and response loops exist; distinguish drafts/local sent copies from delivered in-world mail.
5. Replace checkbox-only Projects/Work with substantive interactions and useful outputs. Connect Files, Notes, Notebooks and Spreadsheets to player projects, research or budgeting; consolidate overlap if appropriate.
6. Preserve and deepen Harbour Days, Last Stand and Tidebound Trail based on actual player value. Do not add arbitrary games or puzzle/board/card mini-games.
7. Research whether a richer desktop/window/taskbar environment materially improves immersion before adding framework complexity.

The previously researched Last Stand career-record slice is deferred. It is not the next task by default.

**Exit:** computer browsing, social/media experiences, communications, projects and games provide worthwhile repeat use; state is offline and save-slot-safe; phone/computer social content is shared; no placeholder apps or misleading controls remain.

### Phase 6 — Activities, progression and personal routines
**Status: queued after Phase 5.**
- Reconcile the activity catalogue, sleep/rest/day transitions, hobbies, leisure, shopping, pet interactions and progression.
- Keep optional activities optional; no forced grind, chores checklist or unapproved care/penalty systems.
- Make time, wallet, inventory, journal and memory consequences coherent.
- Test clean and migrated saves.

**Exit:** ordinary days offer varied activities with consistent, persistent outcomes.

### Phase 7 — Story-system integration support
**Status: Chapters One and Two are integrated; this is technical support, not a restart of story authorship.**
- Avi owns all authored narrative, dialogue, chapter decisions and story expansion.
- Mira may implement or test technical resolver, schedule, invitation, presence, memory and save contracts when a specific approved integration need exists.
- Do not edit story files or create narrative content under this phase.
- Do not start Chapter Three or expand the campaign merely to fill a technical checklist.

**Exit:** integrated authored story and simulation agree on availability, knowledge, chronology, callbacks and persistence. Future story content remains an Avi/Candy scope decision.

### Phase 8 — Presentation, animation, cinematics, environment and audio
**Status: queued until core feature behaviour is stable. Avi and Mira have separate, coordinated responsibilities.**

**Mira's technical deliverables**
- Reusable scene presentation/staging primitives for first-person 2D scenes.
- Character entrance/exit, expression and pose transitions; multi-character staging; natural idle/blink behaviour; environmental motion and reduced-motion fallback.
- Deterministic, skippable cinematic/cutscene timeline with scene transitions, timed captions/dialogue, camera framing/drift, character cues, ambient layers and clean return to gameplay.
- Audio runtime: asset registry/preload strategy, channel/layer management, per-category volume, mute, pause/resume, lifecycle cleanup, offline playback and missing-file fallback.
- Tests for timing, skip, interruption, repeated playback, cleanup, muted state, missing assets and save/load boundaries.

**Avi's creative deliverables**
- Environment and interior/exterior art direction and production.
- Cinematic shot plans, composition, visual rhythm, atmosphere and character staging direction.
- Soundscape direction and approved audio asset selection/creation coordination.
- Review visual/audio consistency across representative homes, public places, outdoor scenes and story moments.

**Audio scope**
- Natural ambience: rain, birds, wind, insects where appropriate, quiet household ambience, gardens and indoor room tone.
- Place-specific ambience: shops, cafés, public interiors and calm outdoor destinations.
- UI feedback and contextual environmental sound effects.
- Music used selectively for meaningful moments or scene identity; do not run constant music over ordinary ambience.
- Conversation/voice audio only when separately authored/approved and technically supported; do not silently turn all dialogue into voice acting.
- Provide master/category volume and mute controls, sensible defaults, graceful missing-asset behaviour and offline playback.
- Existing direction excludes traffic, vehicle and horn/road ambience. Do not add those sounds.
- Existing audio PR #153 remains parked until this phase; inspect its base/diff/dependencies before deciding whether to port, replace or close. Never merge it blindly.

**Artwork constraint**
- The user-controlled asset-upload hold remains active. Do not inspect, review, generate, source or integrate held uploaded artwork until Candy explicitly lifts the hold. This plan does not lift it.
- Prepare technical interfaces and production queues without touching held files. Do not claim artwork/audio assets are integrated merely because a path or placeholder exists.

**Exit:** representative locations and scenes have coherent, performant visual and audio presentation; cinematic playback is reliable and skippable; media has offline/missing-asset fallbacks.

### Phase 9 — Core feature acceptance
**Status: queued after Phases 4–8.**
- Run complete automated tests, story/relationship validation, lint/asset checks, TypeScript and production build on the exact integrated main candidate.
- Audit visible controls, hotspots, map routes, location/room navigation, empty/error states and dead ends.
- Verify time, schedules, event lifecycle, transactions, save slots, migration, persistence, offline operation and interruption recovery.
- Exercise cross-system flows: phone ↔ plans ↔ calendar ↔ event ↔ journal; computer ↔ files/projects ↔ phone; homes ↔ residents/pets; shops ↔ wallet/inventory; story ↔ schedules/presence/memory; scenes ↔ animation/audio.
- Record and resolve release-blocking defects; maintain a known-issues list.
- Automated browser checks are not physical Android acceptance.

**Exit:** all planned core feature families are integrated and no known critical functional blockers remain.

## 4. Stage II — Refining and Enhancing

Start only after Stage I / Phase 9 passes. This is a distinct depth pass, not a reason to keep adding systems before the core game exists.

- Deepen free-roam destination-to-destination flow and room transitions within the established 2D first-person model.
- Improve hotspot discoverability, contextual feedback, object variety and meaningful repeat interactions.
- Enhance resident autonomy, daily routines, co-presence, social memory and event callbacks without fake background simulation or omniscient gossip.
- Enrich existing businesses, outdoor places, homes and activities with grounded variation and worthwhile revisits.
- Improve relationship continuity, optional encounter recovery and consequences using approved authored content.
- Expand character staging, facial/pose reactions, ambient environmental motion and cinematic variety.
- Enrich the soundscape with location/time/weather-aware layers, tasteful music cues and contextual SFX.
- Improve the map's clarity and usefulness while retaining its role as a location directory, not pretending it is a seamless 3D world.
- Prefer deepening existing systems over adding new apps, destinations or meters. Every enhancement needs a player-facing purpose and tests.

**Exit:** the game feels cohesive, responsive and alive across ordinary and story-driven play.

## 5. Stage III — Polishing

Start after Refining & Enhancing is accepted.
- Visual polish: consistent environment style, lighting, composition, typography, character scale and first-person camera perspective.
- UI/UX polish: hierarchy, spacing, navigation, touch feedback, transitions, loading, empty/error states and clear affordances.
- Animation/cinematic polish: timing, easing, skip behaviour, continuity, reduced-motion support and no abrupt state leaks.
- Audio polish: balance ambience/music/UI/SFX, avoid clipping or repetitive loops, sensible defaults and reliable mute.
- Technical polish: performance, memory, startup, rendering, asset loading, save robustness and browser console cleanliness.
- Accessibility: text scaling, contrast, focus/keyboard behaviour, touch target sizes and motion/audio controls.
- Remove temporary placeholders and known non-release defects; do not conceal limitations.
- Run full regression and production verification after each meaningful polish batch.

**Exit:** release-candidate quality in the browser build, with no known critical/high-severity defects and a documented remaining-issues list.

## 6. Stage IV — Test APK

This is the first installable Android validation build, not the final release.
- Reconcile the existing separate WebView wrapper with the accepted browser-game mainline.
- Confirm package identity, orientation, safe areas, local asset paths and offline launch.
- Produce a clearly labelled test APK through Candy's established manual compilation workflow unless Candy explicitly asks for a different arrangement.
- Install on the target Android device and test cold launch, offline use, navigation/back behaviour, touch input, audio output/mute, reduced motion, save/load, multiple save slots, background/foreground, force-close/reopen and interrupted actions.
- Test real-device performance, memory, long sessions, screen sizing and text scaling.
- Log reproducible defects, fix them in source, rebuild and retest. Browser-only success is not APK acceptance.

**Exit:** test APK installs and runs reliably on the target device; critical device-specific issues are resolved and recorded.

## 7. Stage V — Final Android Compilation and Delivery

Start only after Test APK acceptance.
- Freeze the release candidate and confirm final version/build metadata.
- Verify Android wrapper/toolchain configuration, permissions, orientation, safe areas, lifecycle, local assets and offline behaviour.
- Compile the final release package (APK and/or AAB as selected), using signing configuration supplied/controlled by Candy. Never invent, expose or store signing secrets.
- Install and smoke-test the exact final artifact; verify package/version/signature and save continuity.
- Run final end-to-end acceptance on device and document known limitations.
- Produce release notes and preserve the exact source commit and artifact identity.

**Exit:** final Android artifact is reproducible, installable and accepted on the target device. Publishing/distribution requires Candy's explicit approval.

## 8. Working cadence and acceptance contract

### 8.1 Mandatory task-specific research gate

Before every substantial Avi- or Mira-owned task, follow [Research-Led Development Protocol](RESEARCH-LED-DEVELOPMENT-PROTOCOL.md). Research mature/adult visual-novel design patterns relevant to that exact task, inspect suitable open-source implementations and licences, compare current technology options against our Vite + TypeScript + DOM/CSS + browser APIs + Anime.js stack, then record what was learned and the chosen approach. Research must precede implementation, not be written retrospectively.

Each task PR must link its research brief or clearly state why the task qualifies for the tiny maintenance exception. Do not copy proprietary assets/code, assume a GitHub repository is open-source without a licence, add dependencies without a fit/maintenance/licence/performance review, or migrate engines without a separate approved proposal. Research is focused and time-boxed; it must lead to a decision and implementation, not become a new delay loop.

**Completed Phase 4 research:** the phone findings are recorded in [docs/research/PHASE-4-PHONE-ECOSYSTEM.md](research/PHASE-4-PHONE-ECOSYSTEM.md). **Current Phase 5 task research:** [Last Stand career records](research/PHASE-5-LAST-STAND-CAREER-RECORDS.md). Each later substantial Phase 5–9 task and each Refining/Polishing task requires its own task-specific research note; do not reuse either brief as a blanket approval.

For each Mira-owned vertical slice:
1. Refresh main, open PRs, branch heads and existing implementation.
2. Define the acceptance gap and smallest justified scope.
3. Complete and link the task-specific research brief before implementation.
4. State the recommended design/technology and why it fits this repository.
5. Implement on a fresh branch from current main; avoid overlapping files or coordinate serial integration.
6. Add tests for success, failure, persistence, offline and regression paths as applicable.
7. Run the full required Verify workflow on the exact PR head.
8. Report PR, branch, head SHA, changed files, dependencies, test evidence and anything not tested in PR #257.
9. Avi reviews the exact diff and evidence; fixes are requested before merge where necessary.
10. Update roadmap/handoff only with verified outcomes.

A feature is not complete because a screen, button, data type, placeholder or authored test exists. Completion requires a clear player-facing purpose, a substantive complete interaction loop, believable responses, persistence where appropriate, cross-system consistency, repeat value, failure/recovery handling, genuine UI interaction coverage and approved integration. A local outbox is not a two-way chat; an illustrated call scene is not live AV; a static article directory is not a rich web/media ecosystem. Prefer fewer deep, connected apps over a larger count of shallow screens.

## 9. Immediate execution order — 31 December 2026

1. **Avi:** record the player-value audit and correct product/phase status. Do not touch story files or held artwork.
2. **Mira:** pause the Last Stand career-record proposal. Refresh main and PR #257; produce a revised Phase 4 acceptance matrix based on actual phone player-facing loops, not only source/test presence.
3. **Avi:** author the NPC message/post/call content required by the agreed phone loops and review technical requirements through PR #257. Candy does not need to relay routine messages. The first research-backed text-only candidate pack is now in `docs/PHASE-4-AUTHORED-PHONE-CONTENT-PACK-01.md`, supported by `docs/research/PHASE-4-AUTHORED-PHONE-CONTENT.md`.
4. **Mira:** implement the smallest coherent Phase 4 vertical slices after task-specific research. Prioritise real message delivery/response, the social feed loop and calls; integrate calendar/plan outcomes and tests.
5. **Avi:** review each exact PR head and player-facing acceptance evidence. Do not accept a feature solely because source-wiring tests pass.
6. **Mira:** after Phase 4 acceptance, start Phase 5 with a fresh current-main audit and task-specific research. Prioritise the social/video web ecosystem and substantive computer workflows; do not automatically resume Last Stand career stats.
7. Complete Phase 5, then Phase 6, then only required technical support in Phase 7. Coordinate Phase 8 audiovisual work after core behaviour is stable.
8. Complete Phase 9 before Refining & Enhancing. Then Polishing → Test APK → Final Android Compilation/Delivery.

## 10. Explicit safeguards

- No 3D/Three.js revival, third-person player avatar or joystick-controlled 3D free-roam.
- No placeholder apps, hollow destinations, arbitrary meters or chores/grind systems.
- No traffic, vehicle, horn or road ambience.
- No story/dialogue authorship by Mira.
- No access to held uploaded artwork until Candy lifts the hold.
- No blind revival/merge of stale PRs, including audio #153 or Android polish branches.
- No APK, Android packaging or device acceptance during core feature development.
- No claim of full campaign playthrough, timed playthrough, Kannada sign-off, APK or device acceptance without evidence.

## 11. Status log

| Date | Update | Evidence / next action |
|---|---|---|
| 31 Dec 2026 | Chapters One and Two are integrated; Phase 3 is accepted; plan PR #432 is merged and current main is `7119342548be09d9b5493bf0a4447f68628e692f`. The original plan baseline `b699041f43200177f1e6544c6f8d0091356c9601` remains the recorded pre-plan snapshot. | Continue at Phase 4 phone audit. |
| 31 Dec 2026 | Audio is explicitly included in Phase 8 alongside animation, cinematics and environment presentation. | Keep #153 parked until Phase 8; preserve the asset-upload hold. |
| 31 Dec 2026 | Delivery order formalised: Core Development → Refining & Enhancing → Polishing → Test APK → Final Android Compilation/Delivery. | Do not start Android packaging before the Test APK gate. |
| 31 Dec 2026 | Research-led development is mandatory before every substantial task. Initial Phase 4 phone-ecosystem research is documented separately. | Read RESEARCH-LED-DEVELOPMENT-PROTOCOL.md; attach a task-specific brief to each feature PR before coding. |

| 31 Dec 2026 | Candy's product-value review reopened Phase 4 and deferred the Last Stand career-record slice. The earlier no-code acceptance tested a narrow technical matrix, not a complete phone experience. | See [Phone and Computer — Player-Value Audit](DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md). Rebuild Phase 4 acceptance around real messaging/social/call loops; Phase 5 is queued. |
| 31 Dec 2026 | Mira's direct handoff was refreshed in PR #257 to point to the merged research protocol, Phase 4 phone research and #436 player-value audit. Avi began a text-only authored phone-content pack and task-specific research brief. | See [Authored Phone Content Pack 01](PHASE-4-AUTHORED-PHONE-CONTENT-PACK-01.md) and [Authored Phone Content Research](research/PHASE-4-AUTHORED-PHONE-CONTENT.md). These are candidate authored materials, not runtime integration. |


## 12. Current execution update — 31 December 2026

- Current main after PR #436: `481322f303010060792f3b3976bda799692d2ee2`. Post-merge Verify #52953783481 / run #4508 and Pages deployment #52953783472 / deploy #44 passed.
- Mira's immediate work is the revised Phase 4 player-facing acceptance matrix on current main. Her direct PR #257 handoff now explicitly links the merged research-first protocol, `docs/research/PHASE-4-PHONE-ECOSYSTEM.md` and the #436 player-value audit. Do not assume she has acknowledged or completed it until a response is recorded.
- Avi has begun a bounded, text-only candidate content pack for existing characters and existing story callbacks. The task-specific research and content are in `docs/research/PHASE-4-AUTHORED-PHONE-CONTENT.md` and `docs/PHASE-4-AUTHORED-PHONE-CONTENT-PACK-01.md`. These are authored proposals, not runtime-integrated content.
- The first candidate pack deliberately avoids new chapter beats, major choices, characters, schedules, jobs, locations, held artwork and audio. Mira must map every candidate to verified current-main IDs and prerequisites before implementation.
- Phase 4 remains active/reopened; Phase 5 remains queued; Last Stand career records remain deferred.

## 13. Authority correction — 31 December 2026

**This section supersedes any older execution-order text, uploaded handoff snapshot, or historical status note that describes Chapter Two as active or says to continue/reopen its narrative work.**

- Chapter Two story work was completed and integrated early. The user explicitly closed the story phase and directed the team to stop discussing story work and proceed to the next phase.
- **Phase 4 — Phone Ecosystem is the active phase.** Phase 5 — Computer and substantial games is queued until Phase 4 acceptance.
- Do not reopen Chapter Two, Chapter Three, screenplay expansion, narrative/route/continuity audits, dialogue polish, timed playthroughs, or Kannada-fluency review unless Candy explicitly asks. The timed story-only playthrough and separate Kannada review were waived as acceptance gates; do not reinstate them.
- Chapter Two integration and automated verification are historical completed evidence, not a pending work queue. Do not confuse the older PR #283 draft with the integrated Chapter Two work.
- PR #443 (an unnecessary Chapter Two status/continuity follow-up created after a mistaken phase interpretation) was closed unmerged on 31 December 2026. It must not be revived, merged, or treated as a task.
- If any older document conflicts with this authority correction, follow this section and the user's latest explicit direction. Refresh live repository/PR/CI evidence before stating implementation status.
- Avi owns Phase 4 end-to-end, including research, authored content, runtime implementation, tests, coordination and integration review. Mira may assist only on a bounded task explicitly assigned by Avi. Candy is not a message relay.
- The research-first rule remains active for each substantial Phase 4 task. Research must be specific to the task, completed before implementation, and lead to documented adopt/adapt/reject decisions. Do not use research or planning as a reason to reopen story work or stall the active Phase 4 queue.
