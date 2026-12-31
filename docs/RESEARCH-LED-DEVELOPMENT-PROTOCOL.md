# Research-Led Development Protocol

**Introduced:** 31 December 2026  
**Applies to:** every substantial Avi- or Mira-owned task, from Core Development through final Android delivery.  
**Purpose:** learn from mature visual novels, adult relationship VNs, open-source implementations and current platform technology before choosing an implementation.

## 1. Mandatory rule

No substantial task moves directly from idea to code. Before implementation, the task owner produces a short, task-specific research brief. Research must answer: how do successful visual novels (including mature/adult relationship VNs where relevant) solve this player-facing problem; what do open-source projects demonstrate; what technology best fits this repository; and what can be improved rather than copied?

This is a learning and engineering gate, not a demand for endless research. The brief should be proportionate: focused tasks need a focused brief; architecture-level tasks need a deeper comparison. Do not research unrelated features just to fill a template.

Tiny typo fixes, mechanical documentation edits and narrowly scoped regression repairs may use a short rationale instead of a full brief, provided no new system or architecture is introduced.

## 2. Required research sequence for each task

1. **Define the task and player outcome.** State the current-main baseline, the concrete gap, affected systems, acceptance criteria and what is explicitly out of scope.
2. **Inspect our own implementation first.** Read relevant source, tests, data contracts, save schema, current PRs and prior decisions. Avoid rebuilding an existing feature.
3. **Study genre examples.** Examine relevant visual-novel patterns: character expression/staging, relationship progression, route and event flags, scene pacing, CG/memory galleries, phone/social interfaces, backlog/skip/auto, save/rollback, replay, accessibility, sound and adult-scene presentation when relevant. Use public developer documentation, postmortems, public demos and clearly described products. Distinguish observed facts from design interpretation.
4. **Study open-source implementations.** Prefer source code and official docs with inspectable licences. Record repository, exact feature studied, licence, maintenance/activity signal, platform, strengths and limitations. Never copy code/assets until licence compatibility and attribution obligations are checked. A public repository is not automatically permissively licensed.
5. **Compare technology options.** Consider fit with the current Vite + TypeScript + DOM/CSS + browser APIs + Anime.js architecture, Android WebView, offline operation, current save slots, bundle/performance budget, accessibility, testability, maintenance and migration cost. Evaluate new libraries, browser APIs, open-source engines and a small custom implementation. Do not add a dependency merely because it is fashionable.
6. **Extract lessons and decide.** Write what we learned, what to adopt, what to reject, why, and the smallest useful improvement. Identify risks, compatibility/migration implications and a prototype/spike if uncertainty is material.
7. **Implement and verify.** Work in a small vertical slice with tests for normal, edge, persistence, offline, interruption and regression behaviour as relevant. Verify the exact PR head. Record what was not tested.
8. **Update the research record.** Link the brief from the task PR and handoff. Research is not a substitute for implementation evidence.

## 3. Minimum research brief template

- Task / owner / date / current-main SHA
- Player-facing problem and acceptance criteria
- Existing implementation and tests inspected
- VN/adult-VN references studied and the concrete pattern learned
- Open-source repositories studied, relevant code/docs and licence status
- Technology options compared (including the no-new-dependency option)
- Recommendation and reasons it fits this game
- Ideas adopted / rejected / deferred
- Risks, save migration, offline and Android implications
- Implementation slice and verification plan
- Sources and exact links

## 4. Adult visual-novel design lens

Use mature/adult VNs as a design and technical reference, not as a template to imitate blindly. Relevant lessons can include:
- Relationship development built from character-specific scenes, remembered choices, boundaries, context and callbacks—not one generic affection meter.
- Route/event availability governed by explicit, inspectable story flags and conditions, with clear recovery paths for missed optional scenes.
- Intimate scenes treated as authored dramatic beats with pacing, character agency, clear consent and aftermath/consequences; not as disconnected reward screens.
- Optional scene/memory galleries and replay systems that respect save state and do not accidentally alter the live campaign.
- Phone/social systems that make conversations, images, calls, posts and notifications feel coherent, while keeping authorship truthful (never fabricate an NPC reply or unread event).
- Reader-quality features such as backlog, sensible skip/auto behaviour, text speed, save/load, clear choice feedback and accessibility.
- Expressive character presentation through layered poses, expressions, gaze, entrances/exits, timing, camera/composition and restrained animation.
- Audio as a layered system: dialogue, ambience, music and SFX independently controllable, with context-aware transitions and robust mute/fallback behaviour.

Keep THE NEIGHBOURS' established canon and boundaries: first-person Candy POV, human-scale social realism, resident agency, the six principal households, and friendship-only status for Isha and Tara. In the current build, the only approved adult romance routes are Ananya (34), Devika (34) and Meera (28). Do not introduce sexualised content involving minors or move minors into adult situations. Mature content applies only to clearly adult characters and only within Candy-approved story scope.

For future adult relationship work, keep relationship progress, familiarity, trust, knowledge, route commitment, explicit scene opt-in, scene completion and gallery unlocks as distinct state concepts. A relationship score or prior intimacy never equals consent. Each intimate scene must be character-led, separately and explicitly opted into, include a genuine stop/defer path and have meaningful aftermath. Friendship paths must remain complete and worthwhile. Do not use coercion, leverage, intoxication or impaired capacity as a substitute for consent. These are design guardrails, not authorization to add new story content.

## 5. Technology selection principles

- Preserve the current browser-first stack unless research proves a concrete, material benefit to changing it.
- Treat Ren'Py, Godot/Dialogic, Naninovel and other complete engines as reference architectures unless a separate migration proposal demonstrates why a migration is worth its cost. Do not casually port the project.
- Investigate modular narrative runtimes (e.g. Ink/inkjs, Yarn Spinner, Monogatari, Pixi'VN) for specific needs such as data-driven dialogue, graph validation, localisation or authoring tools. Check current compatibility, licence, maintenance and integration before adoption.
- Prefer typed data contracts, deterministic state transitions, event-driven updates, explicit feature boundaries and derived UI state over duplicated mutable flags.
- Keep save data versioned and migratable; isolate slots; make all gameplay functional offline.
- Prefer progressive enhancement and feature detection for audio, animation and media; support reduced motion, mute and missing-asset fallback.
- Measure actual performance and bundle impact on representative Android hardware before adopting heavier rendering/audio libraries.
- Every new dependency needs a written reason, version/licence review, maintenance check, bundle impact and removal/rollback plan.

## 6. First research pass — Phase 4 phone ecosystem

**Scope:** current Phase 4 audit/acceptance, not a redesign or replacement of existing phone apps. The full source-backed task note is [docs/research/PHASE-4-PHONE-ECOSYSTEM.md](research/PHASE-4-PHONE-ECOSYSTEM.md).

### Genre/product patterns observed
Mature visual-novel phone systems commonly combine several narrative surfaces: branching direct messages, group chats, image messages, social feeds, simulated calls, contacts, notifications and galleries. Some systems let phone interactions set story flags, affect relationship values, unlock gallery memories and advance conversation nodes. This gives the phone a role as a persistent narrative interface rather than a decorative menu.

### Open-source / inspectable references
- [campanellaaa/renpy_phone](https://github.com/campanellaaa/renpy_phone): public Ren'Py phone-message implementation. Its README describes reusing Ren'Py's NVL dialogue screen and retained conversation history as a phone-chat presentation, and says the code may be used freely. No standard LICENSE file was visible in the repository file list during this review, so treat it as a design reference only until its terms are rechecked; do not transplant Ren'Py code into the TypeScript app.
- [shawna-p/mysterious-messenger](https://github.com/shawna-p/mysterious-messenger): public Ren'Py messenger-style VN with phone calls, text messages, chatrooms, email and VN sections. Use as a reference for a phone-centred narrative structure; inspect the repository licence before reusing any code or assets.
- [Stories Engine](https://github.com/AlexisVedrenne/storie-engine): MIT-licensed open-source narrative editor/game project organised around a simulated smartphone, with messages, social feed, calls, gallery, journal, settings, branching graph, flags and offline play. Its README describes a Quasar/Vue 3 + Pinia editor/runtime split, an Electron editor, browser SPA mode and a separately vendored game shell for Android export. This is a strong reference for separating authoring/editor code from shipped runtime code, but its architecture is much larger and different from our current Vite/TypeScript app; study, do not port wholesale. Its bundled default assets have separate attribution terms.
- [Ink](https://github.com/inkle/ink): MIT-licensed interactive narrative scripting language; its JavaScript runtime (inkjs) is relevant as a possible future data-driven dialogue/branching option, not an automatic dependency.
- [Monogatari](https://monogatari.io/): MIT-licensed web visual-novel engine with script-driven scenes and choices. Useful as a browser-native reference; not a reason to replace our life-simulation architecture.
- [Yarn Spinner](https://docs.yarnspinner.dev/2.2): MIT-licensed dialogue tooling/runtime with screenplay-like scripts and engine integrations. Potential authoring/validation reference; check the exact integration and release before adopting.
- Commercial systems such as [PocketLife](https://o-het.itch.io/pocketlife-modern-smartphone-social-media-system-for-renpy) document useful feature combinations (messages, feeds, calls, contacts, gallery, notifications and story effects), but are not open-source code. Do not copy proprietary source, visuals or assets.

### Lessons for this project
1. Treat the phone as one coherent narrative surface whose apps read and write the same canonical story/world state.
2. Derive badges and notifications from real persisted events; avoid separate counters that drift.
3. Make images/gallery items unlock only from authored or genuinely earned events, and preserve source context.
4. Keep message history, player replies, read state, call history and save restoration deterministic.
5. Preserve the existing rule that player-authored outbox entries do not create invented NPC replies or fake unread notifications.
6. Do not add app shells merely to match a feature checklist. Each app must have reachable, truthful behaviour and a reason to exist.
7. Current-week calendar limitations can be considered later in Refining & Enhancing if all-date reminders remain discoverable; do not inflate Phase 4 scope without evidence.

### Phase 4 technology decision
No engine migration and no new dependency are justified by this research. Continue with the current typed TypeScript state, existing phone UI, save system and event/notification contracts. Mira should audit and test the actual current-main behaviour first; implement only a demonstrated acceptance gap. A later, separately researched slice may consider a data-driven content schema or narrative runtime if repeated authoring/branching complexity demonstrates a measurable need.

### References
- [Ren'Py screens](https://www.renpy.org/doc/html/screens.html) — reusable UI screens and interaction model.
- [Ren'Py save/load/rollback](https://www.renpy.org/doc/html/save_load_rollback.html) — state restoration and rollback implications.
- [Ren'Py image display and transitions](https://www.renpy.org/doc/html/displaying_images.html) — layered visual-novel presentation.
- [Ren'Py ATL transforms](https://www.renpy.org/doc/html/transforms.html) — reusable animated transforms.
- [Ink source and licence](https://github.com/inkle/ink) — open narrative runtime and MIT licence.
- [Yarn Spinner 2.2](https://docs.yarnspinner.dev/2.2) — open dialogue scripting and engine integrations.
- [Monogatari](https://monogatari.io/) — browser-based open visual-novel architecture.
- [Pixi'VN](https://pixi-vn.com/) — modular web visual-novel engine reference with Ink, TypeScript and JSON story options plus character/scene transition APIs; its exact licence and production maturity were not established in this pass, so do not adopt or copy until verified.
- [Ren'Py Android packaging](https://www.renpy.org/doc/html/android.html) — packaging reference only; our established WebView/manual APK workflow remains authoritative.


### Additional independent review — 31 December 2026

This supplementary pass strengthens the initial Phase 4 research. These references are additive; they do not change the Phase 4 scope or imply new implementation.

**Official Ren'Py technical documentation**
- [Screens and Screen Language](https://www.renpy.org/doc/html/screens.html): separates story imagery from UI screens and actions; useful for keeping phone presentation separate from state transitions.
- [Saving, Loading, and Rollback](https://www.renpy.org/doc/html/save_load_rollback.html): explains which runtime elements are restored, including current statement, visible images/screens, music and mutable game state.
- [Persistent Data](https://www.renpy.org/doc/html/persistent.html): shows why cross-run unlock state (such as a gallery) should be distinct from a per-run save.
- [Image Gallery, Music Room and Replay](https://www.renpy.org/doc/html/rooms.html): gallery unlocks can use explicit conditions; replay can return to the invoking game context without changing it.
- [Audio](https://www.renpy.org/doc/html/audio.html): separate channels/mixers, queue/fade behaviour and independent volume controls.

**Additional open-source source inspection**
- [Monogatari](https://github.com/Monogatari/Monogatari), MIT: its TypeScript/browser VN documentation and README identify mobile-responsive presentation, PWA/offline support, save/load, rollback, history, auto/skip, multimedia and explicit asset preload/unload. This is a relevant browser platform reference; no migration is recommended.
- [Galgame Web Engine](https://github.com/bettercallcaleb/galgame-web-engine), MIT: inspected `docs/ARCHITECTURE.md`, `docs/STORY_SCHEMA.md`, `js/engine-state2.js`, `js/engine-story.js` and `js/engine-ui.js`. Its implementation uses an explicit current-node/variable state, typed node handlers, save snapshots, rollback/history, CG unlocks and separate BGM/SFX controls. Its small localStorage save model is not a substitute for our versioned multi-slot save system; adopt principles, not code or architecture wholesale.

**Public adult-VN design/developer references**
- [Jury AVN — Game Mechanics](https://www.jury-avn.com/game-mechanics): developer describes layered choices, route progress influencing later scene variation and the corresponding render/content multiplication cost. Lesson: allow meaningful state-dependent variation, but avoid combinatorial scene explosion.
- [Bound by Night — developer note](https://boundbynight.itch.io/bbn-vn/devlog/226444/bts-sex-and-violence-in-bound-by-night): developer describes intimate scenes as serving plot or relationship development rather than appearing as disconnected rewards.
- [Amai Works — Choices Part 2: Exploration](https://amai-works.itch.io/complex-relations/devlog/210011/choices-part-2-exploration): developer argues choices should be relevant, understandable and lead to meaningful near-term outcomes.
- [Love vs Lust feature overview](https://www.macgaming.com/news/love-vs-lust-the-story-of-a-gigolo-on-mac): secondary coverage describes a phone, journal, gallery and replay theatre as connected player-facing systems. This is a feature observation, not evidence of internal code.

**Additional lessons for THE NEIGHBOURS**
- Keep the phone a coherent narrative surface backed by canonical, persisted state; derived badges should not become independently mutable counters.
- Keep player-authored outbox entries distinct from NPC-authored communication. Do not invent replies or unread events.
- Later replay/gallery features should separate per-slot story state from cross-run unlock state, and replay must not mutate the active campaign.
- Relationship values, route commitment and explicit scene consent are separate state concepts. A numeric relationship score never grants consent.
- Intimate scenes should be character-led, opt-in, have ongoing check-ins and a genuine stop/defer option, then carry meaningful aftermath and later continuity.
- Branching variation should be selected deliberately: use conditional scenes and recombination where appropriate rather than rendering every permutation.
- Keep the current Vite + TypeScript + DOM/CSS + browser APIs + Anime.js stack unless a task-specific comparison proves a material advantage to changing it.
