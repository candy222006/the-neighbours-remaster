## Version 1 release-scope override — 29 December 2026

This override supersedes older sequencing and status snapshots in this historical rewind document. **Version 1's authored campaign is exactly Chapter One and Chapter Two.** Chapters Three through Seven are future-expansion material and are not Version 1 tasks.

The current execution order is:
1. Finish and polish Chapter One completely.
2. Finish and polish Chapter Two completely.
3. Only after both chapters pass their story, continuity, route-accessibility and verification gates, resume free-roam and the remaining Version 1 activities/systems.
4. Complete integration, polish and Android delivery after the story and gameplay scope are ready.

Do not start Chapter Three or return to point-and-click integration while either of the first two chapters remains unfinished. Older statements in this document about Chapter One transitioning directly to free-roam, or Chapter Two having only the original 14-scene map, describe earlier baselines and are not the current Version 1 plan.

---

**Latest verified main update (28 December 2026):** PR #333, [Show household availability in grandparents' home](https://github.com/candy222006/the-neighbours-remaster/pull/333), merged as `3de7ac8b23b0360239bd31645cc1f356b33577e3`. Exact-head Verify run **#52301364501** passed on `13c40bd2936403b56ddef743115fa80ca7b12581`, including dependency installation, story/relationship validation, TypeScript checking and production build. The grandparents' home explorer now shows scheduled household members as AVAILABLE or BUSY, or an empty state when nobody is scheduled. It rebuilds the panel on each render and does not expose authored activity descriptions. Regression coverage extends the existing schedule-aware home interaction test. No authored story/dialogue, relationship effects, save flags/schema, dependencies, assets, audio or Android packaging changes. No manual gameplay or Android-device test is claimed.

**Latest verified main update (28 December 2026):** PR #332, [Show remembered objects in grandparents' home](https://github.com/candy222006/the-neighbours-remaster/pull/332), merged as `922fc3edea8b8f03dadc719240505bf094d84bf3`. Exact-head Verify run **#52300589913** passed on `1e3112f4c855cc0cd5340371254b872276b95497`, including dependency installation, story/relationship validation, TypeScript checking and production build. Inspected objects in the grandparents' home now display **REMEMBERED** in both the hotspot list and selected hotspot heading, using the existing save-backed `home-inspected:` flag; accessible labels describe the state. The wardrobe's separate outfit interaction remains excluded. No authored story/dialogue, save schema, dependency, assets, audio or Android packaging changes. No manual gameplay or Android-device test is claimed.

**Latest verified main update (28 December 2026):** PR #331, [Disable unavailable neighbour-home actions](https://github.com/candy222006/the-neighbours-remaster/pull/331), merged as `44f3a4adf8e083dba131d963eb131fc19ca58065`. Exact-head Verify run **#52299394442** passed on `0f139fa76696fa6f2f5003cc9177fb217bb27d3b`, including dependency installation, story/relationship validation, TypeScript checking and production build. Neighbour-home actions requiring any household member or a specific named resident are visibly marked **UNAVAILABLE** and disabled while that resident is unavailable; the existing action engine remains authoritative. Regression tests cover the availability feedback and named-resident helper. No authored story/dialogue, save schema, dependency, assets, audio or Android packaging changes. No manual gameplay or Android-device test is claimed.

**Latest verified main update (28 December 2026):** PR #330, [Show current household presence in neighbour homes](https://github.com/candy222006/the-neighbours-remaster/pull/330), merged as `8c5b5ac243dd26ec3a365535268962ae25ed8e3e`. Exact-head Verify run **#52298691674** passed on `6f2d0320398cace840e8c34dcd759455810b05d9`, including dependency installation, story/relationship validation, TypeScript checking and production build. The neighbour-home explorer now shows who is scheduled at the visited home in the current period, distinguishing AVAILABLE from BUSY and showing an empty state when nobody is scheduled. It reuses schedule data without exposing authored activity descriptions or changing story moments, dialogue or interaction gating. No save schema, dependency, asset, audio or Android packaging changes. No manual gameplay or Android-device test is claimed.

**Latest verified main update (28 December 2026):** PR #329, [Show persistent memories in neighbour-home rooms](https://github.com/candy222006/the-neighbours-remaster/pull/329), merged as `8ec8bece6a0a3a095d1900c379f8145cc9faad8f`. Exact-head Verify run **#52298037936** passed on `0f76b2af5b2aa2cf00fca855572cadecfeeb21bb`, including dependency installation, story/relationship validation, TypeScript checking and production build. Neighbour-home hotspots now display **REMEMBERED** after their existing persistent `home-memory:` flag is earned; the marker survives visits and save restoration, independently of daily interaction limits. No new authored story/dialogue, save schema, dependency, assets, audio or Android packaging was introduced. No manual gameplay or Android-device test is claimed.

**Latest verified main update (28 December 2026):** PR #328, [Add schedule-aware everyday conversations at grandparents' home](https://github.com/candy222006/the-neighbours-remaster/pull/328), merged as `06eb73617cd606f8bfc4aaf6acb0689052b2f179`. Exact-head Verify run **#52297360754** passed on `115672f4c3cb468cb913d9fb8b613650d2169c83`, including dependency installation, story/relationship validation, TypeScript checking and production build. The grandparents' home explorer now surfaces existing Ajja/Ajji everyday exchanges only when the resident is scheduled and present; eligible story moments retain priority, and the other available grandparent remains available for an ordinary catch-up. Existing daily-social flags, dialogue, journal/history and shared time advancement are reused. The home explorer refreshes after the interaction. No new story/dialogue, relationship effect, save schema, dependency, artwork, audio or Android packaging was introduced. No manual gameplay or Android-device test is claimed.

# Project Rewind and Progress Plan

**Audit date:** 27 December 2026  
**Repository baseline audited:** `main` at `b4a737eb60feddff10f5c9123c193f5232f4c8b2`  
**Purpose:** Re-establish one trustworthy picture of what THE NEIGHBOURS is, what is actually implemented, what remains, and the order in which to finish it. This document is a status and execution plan, not a replacement canon.

## 1. Project identity — the thing we are building

THE NEIGHBOURS is an Android-first, offline-capable, landscape-first, first-person 2D neighbourhood life simulation with visual-novel storytelling. Candy is a 20-year-old man, 5'9", staying at his paternal grandparents' existing home in a contemporary fictional coastal Karnataka town. The game is about inhabiting a lived-in neighbourhood: moving between meaningful places, exploring homes and rooms, spending ordinary days, meeting people in context, and seeing their independent lives and shared relationships change.

The game is **not** a third-person 3D free-roam game, a chores checklist, a sequence of disconnected dialogue menus, or a linear visual novel that happens to have a map. Story is a major pillar, but the wider life simulation remains the product's defining ambition.

### Non-negotiable collaboration constraints

- The user is creative director and expects the assistant to make sensible implementation decisions without repeatedly requesting approval for routine details.
- The user creates character/NPC artwork. The assistant owns story development, environment art direction, homes/interiors, shops/public spaces and environmental assets.
- The asset-upload hold remains active. Do not inspect, review, generate, modify or integrate the user's character art until the user explicitly says the upload batch is complete and lifts the hold.
- Shetty family character assets have been created; Nayak family assets are in progress. Do not ask the user to approve individual asset requests; clearly list what is needed when the asset phase is ready.
- Do not ask the user to play an intermediate browser build. Their first full playthrough is reserved for the completed Android build.
- Android packaging and release validation are the final milestone, not current work.
- Keep canon, implemented code, proposals and unverified assumptions clearly separate.

## 2. Rewind — verified current state

### Main and verification

- Updated baseline after PR #326: `main` at `00c3d4e91f4ffc9f8176ed42c22204434e57308e`.
- PR #326, Old Junction tea-stall daily stock and sold-out handling, merged as `00c3d4e91f4ffc9f8176ed42c22204434e57308e`. Exact-head Verify run **#52294394759** passed dependency installation, story/relationship validation, TypeScript checking and production build. The three existing items have independent deterministic daily batches, click-time stock rechecks, transaction-ordered stock commits and next-day restocking; current-day flags survive the general save-flag cap. No manual gameplay or Android-device test is claimed.
- PR #325, Ravi Stores daily stock and sold-out handling, merged as `fa2b683f1dc82885fdc66b813062cb3b88fabd69`. Exact-head Verify run **#52292493823** passed dependency installation, story/relationship validation, TypeScript checking and production build. Daily stock is deterministic per item/day, purchases recheck and commit stock only after successful wallet/inventory transactions, and the next in-game day restocks. No manual gameplay or Android-device test is claimed.
- Audited `main`: `b4a737eb60feddff10f5c9123c193f5232f4c8b2`.
- Post-merge main CI after PR #142, run **#52002721824**, passed. PR #145 exact-head CI **#52004587607** passed; post-merge main CI after PR #145, run **#52004810990**, passed.
- PR #141 (Rohan's Chapter Two scene) exact-head CI **#51999572130** passed and the change is merged.
- PR #142, documenting the approved Chapter Two duration target, merged as `c56344c4d94b3ae9f0d4eb19c272a142c9574b79`; exact-head CI **#52001551476** and post-merge main CI **#52002721824** passed. Its approved 5–6-hour story-only requirement is on `main`.
- PR #144 (project rewind/progress plan) merged as `fe5d58897a9651369bf94f3f6c98ba13bb4f4c80`; exact-head CI **#52003570926** and post-merge main CI **#52003785801** passed.
- PR #145 (Sunday callback hub) merged as `ae27e3577f2a240da2e5c021b85ca1076efdac10`; exact-head CI **#52004587607** passed. Post-merge main CI **#52004810990** is still running.
- PR #146 (Chapter One metrics and Sunday crosswalk) merged as `4db3ae91ae184752262e61b103966cbb513ad3fa`; exact-head CI **#52005138396** and post-merge main CI **#52005408465** passed.
- PR #147 (neighbour-home action outcomes) merged as `b79a0d00592e7ca4e95fb65e5063fbecbdb7cd9d`; exact-head CI **#52006209128** and post-merge main CI **#52006445087** passed.
- PR #148 (home interaction milestone documentation) merged as `f2b531e9786118276c0a07f1ee763639403c1992`; exact-head CI **#52006681840** and post-merge main CI **#52006876407** passed.
- PR #149 (Candy dialogue voice guard and environment PR review) merged as `71d76c5689dd0ed491473ed49796871da36ed63b`; exact-head CI **#52007159607** and post-merge main CI **#52007330767** passed.
- PR #150 (daily market stock) merged as `c4eda06c385a4a6e3cdc916511b2812c0ab24fd4`; exact-head CI **#52007567960** passed. Post-merge main CI **#52008928079** is running.
- PR #26 (Ananya enterable six-room home) was closed as superseded after confirming the current shared home registry already contains Ananya's seven-room enterable home. PR #1 (environment continuity/asset records) remains a draft for selective reconciliation; do not merge it wholesale.

### Latest public-place progress — 27 December 2026

- PR #150 morning-market daily stock is merged; exact-head CI #52007567960 and post-merge main CI #52008928079 passed.
- PR #152 Kavya’s Bakery daily batches are merged as `b4a737eb60feddff10f5c9123c193f5232f4c8b2`; exact-head CI #52009285588 and post-merge main CI #52009835730 passed.
- The current branch `world/tea-stall-regulars` adds two schedule-driven supporting locals at Old Junction tea stall, with distinct Kannada-English daily exchanges and time-costed, journalled free-roam conversations. It is not merged or CI-verified yet.
- These are incremental public-place slices, not completion of the wider economy, NPC simulation or all six public destinations.

### Core engine and everyday loop — first versions exist

Implemented foundations include:
- Vite + TypeScript application, DOM/CSS scene presentation and Anime.js choreography.
- First-person Candy POV, branching dialogue, choice outcomes, relationship dimensions, memories and persistent story flags.
- Five local save slots, autosave and migration support (current save schema v9).
- Four daily periods, authored NPC schedules, calendar, deterministic seasonal weather and destination-based travel.
- Journal, wallet, inventory and transaction history.
- Daily/personal activity entry points (computer time, gaming, cooking, walks, family calls and festival activities).
- Phone foundations: contacts, private/group threads, neighbourhood feed, calendar, notifications, camera/gallery and invitation/My Plans tracking.
- Computer foundations: offline browser, local files, projects, games entry point and editable notes.
- Reduced-motion support, cutscene state/playback foundations and an integrated arrival cinematic.
- A tested contextual-action engine, currently used by a growing but not universal set of location actions.

These are implemented foundations, not proof that the complete life-simulation experience is finished.

### Places and homes

- Six enterable public destinations: Ravi Stores, Old Junction tea stall, Kavya's Bakery, Sahana Pharmacy, morning market and Corner Café.
- Grandparents' home has a four-room explorer.
- The canonical six homes are the grandparents' existing home plus Ananya's, Devika's, Meera's, Shetty's and Nayak's.
- Five neighbour-home content blueprints and a tested visit/access lifecycle exist.
- Home interiors, connected-room movement, room-specific interactions, persistent household details and fully realised environmental presentation remain incomplete.
- PR #26 was closed as superseded after verifying that current main already contains Ananya's enterable home in the shared neighbour-home registry (seven rooms) and generic visit/room flow.

### Characters and story

- Optional multi-stage stories exist for Ananya, Meera, Devika, the four younger neighbours, both grandparents and immediate-family members Lakshmi and Nandini. Raghav and Arjun remain supporting family roles.
- The first-week story is playable Monday 8 June through Sunday 14 June 2026, then transitions into free-roam from 15 June.
- Chapter One has had a substantial expansion and a seven-day screenplay/runtime crosswalk. First-meeting recovery and multiple branch-continuity fixes have been implemented. The final editorial pass is not complete.
- **Latest reproducible Chapter One graph metrics (27 Dec 2026):** 264 beats; all 264 graph-reachable; 23,654 all-branch words; 5,415 shortest declared-path words; 12,923 longest declared-path words; and 110,917,061,754,494,913,147,486,416,928,768 declared graph paths. Exact-head CI #52004587607 passed. The route test respects one-shot negative flags but deliberately does not resolve positive `requiresFlag` eligibility, so the longest path and path count are structural upper bounds, not necessarily selectable player routes. The separate conservative floor is 23,266 scene-text tokens / 17,856 path words using a different tokenizer and all visible choice labels. Older metrics are historical. None of these values are measured playtime.
- Chapter Two's script covers 15–28 June 2026 and contains a 14-scene map. Runtime implementations now cover C2-01/C2-12 (shared-space opening/trial), C2-02 Deepa, C2-03 Kiran, C2-04 Ajji, C2-05 Meera, C2-06 Devika, C2-07 Kabir and C2-08 Rohan. C2-09 through C2-14 remain script-only at this baseline, including Tara's music-set scene and the chapter's later developments/close.
- The user has now approved keeping Chapter Two, with a firm requirement of **5–6 hours of story content on a normal playthrough, excluding everyday activities and free-roam time**. This is a future acceptance target, not current measured content. Count a real route, not mutually exclusive branches added together. No padding, repeated greetings, forced chores or idle time. A documented timed story-only playthrough is required before claiming the target is met.
- Chapter Two remains part of the same persistent world, not a separate game mode. Its story must deepen the original life-simulation vision rather than displace it.

### Presentation, art and Android

- Portrait/expression metadata, blinking/entrance-motion foundations and one integrated arrival cinematic exist.
- Reusable multi-character staging, pose/expression choreography, environmental animation, layered locations and audio remain unfinished.
- Asset integration is deliberately on hold under the user's instruction.
- A WebView wrapper foundation exists on a separate branch, but native landscape lock, offline Android validation, interruption/save testing, device performance and release packaging remain unverified and reserved for the final phase.

## 3. What "done" means

Do not mark a system complete because a screen, button, data type or isolated test exists. A meaningful feature must have:
1. A coherent player-facing interaction.
2. Correct availability in the relevant place, time and story state.
3. Persistent consequences where appropriate.
4. Consistent behaviour across map, rooms, schedule, devices, journal and save/load.
5. Tests for important success, failure, recovery and migration paths.
6. A clear accessibility and touch interaction path.

For story content, "complete" additionally means the central route is coherent, ordinary missed encounters recover, characters retain independent agency, choices have proportionate callbacks, and the experience has been read end-to-end. Word counts are diagnostics, not proof of playtime.

## 4. Execution plan — ordered milestones

### Milestone 0 — Establish one trustworthy baseline

**Purpose:** stop stale status, duplicate plans and old PRs from steering implementation.

- [x] Merge PR #142 after reviewing its exact diff; approved Chapter Two story-duration requirement is on `main`.
- [x] Reconcile and close PR #26 as superseded; its feature is already implemented in the current shared home registry.
- [ ] Selectively reconcile safe environment-document material from draft PR #1 against current world canon; preserve historical asset records and do not treat its image-inspection notes as current approvals.
- [x] Reconcile the Chapter One tracker and roadmap using the existing source-derived route-metrics regression test; record its counting method and distinguish the separate conservative floor test.
- [x] Refresh the current handoff and roadmap baseline after PR #142 merged.
- [x] Confirm current open-PR and CI state for this audit.

**Exit criteria:** one verified main SHA, one accurate open-PR list, consistent project status and reproducible story metrics.

### Milestone 1 — Finish Chapter One as a polished first week

**Purpose:** make the opening seven days coherent and emotionally complete before treating it as production-ready.

- [x] Consolidate the Sunday callback hub to six earned, one-shot callbacks; defer twelve detailed callbacks and four non-task Saturday follow-ups to `docs/CHAPTER-1-DEFERRED-CALLBACK-RESERVE.md`, and keep the Saturday task selector to its three actual tasks.
- [x] Add a voice regression guard: Candy's direct dialogue contains no casual `bro` filler and no repeated `sir`/`madam` address.
- [ ] Read the playable runtime route in chronological order, including clean-start, stay-home, optional encounter and alternate first-meeting routes.
- [ ] Reconcile screenplay and runtime wording where they materially diverge; runtime source is authoritative unless a deliberate canon change is recorded.
- [ ] Check knowledge ownership: Candy must not know events he did not witness or learn about.
- [ ] Complete distinct voice passes for Ananya, Meera, Devika, Ajja, Ajji, Amma, Nandini and the younger residents.
- [ ] Complete Kannada-English naturalness pass using the voice guide: situational code-switching, Kannada-dominant local service interactions and grandparents, with individual character differences.
- [ ] Review optional encounters, Sunday alternatives, callbacks, family contact availability, scene timing and transitions into free-roam.
- [x] Reproduce shortest and longest declared-route metrics from current source; keep mutually exclusive branches separate. A representative-route sample and stateful knowledge-ownership audit remain editorial work.
- [ ] Add/retain regression tests for every corrected route and important callback.

**Exit criteria:** every normal route reaches a satisfying Sunday close; no route depends on perfect choices; the seven-day story reads cleanly; route metrics are reproducible. Actual playtime remains unclaimed until timed validation is possible on the final device build.

### Milestone 2 — Complete the six homes and room-level interaction foundation

**Purpose:** make the neighbourhood's homes feel like real places rather than visit flags or generic room lists.

- [x] First interaction slice: 24 accessible authored hotspot outcomes across the five neighbour homes, unique persistent `home-memory:` flags, visible room-panel feedback and a meaningful knock/talk invitation flow. This is a foundation, not completion of every room or household arc.

- [ ] Audit the existing seven-room Ananya home for connected movement, meaningful interactions and persistent household state; do not reintroduce a duplicate home model.
- [ ] Complete distinct, character-grounded interiors for Devika, Meera, Shetty and Nayak homes.
- [ ] Expand the grandparents' house beyond the current four-room explorer where the design calls for it (entrance, dining, veranda/garden and other useful spaces).
- [ ] Establish stable place/room IDs, parent-child relationships, exits, access rules, hotspots and presentation keys.
- [ ] Add connected doorway/room navigation with touch-friendly feedback.
- [ ] Add meaningful room-specific actions, household schedules and recurring interactions with residents.
- [ ] Add persistent room/household changes only when they represent meaningful player-caused state.

**Exit criteria:** all six homes can be entered through coherent rules, rooms connect naturally, actions reflect who is home and what time it is, and meaningful changes survive save/load.

### Milestone 3 — Unify the living-world systems

**Purpose:** make one consistent world state drive the map, rooms, schedules, scenes, devices, shops and saves.

- [ ] Consolidate place/room availability, travel costs, time advancement, schedules and event scheduling around shared domain rules.
- [ ] Ensure travel, waiting, activities and story events advance time exactly once.
- [ ] Make NPC presence and activity resolve consistently across map, home visits, public places and dialogue.
- [ ] Add independent authored NPC activity beats that can progress while Candy is elsewhere; do not fake a full simulation with decorative schedule text.
- [ ] Add recurring encounters and revisits that remember meaningful previous interactions.
- [ ] Ensure story, wallet/inventory, journal, messages, My Plans and location state agree after each interaction.
- [ ] Extend save/load and migration tests for every new persistent field.

**Exit criteria:** the same date, time, people and consequences are respected in every game surface, including after save/load.

### Milestone 4 — Deepen everyday neighbourhood life

**Purpose:** create reasons to inhabit the town beyond following story scenes.

- [ ] Extend changing stock, hours, regulars, crowd levels and repeat-visit callbacks across the six public destinations. Daily stock is merged for the morning market (PR #150) and bakery (PR #152); recurring tea-stall regulars are in progress on `world/tea-stall-regulars`.
- [~] Public outdoor access foundation: PR #327 makes the registered lane, green path, square and lakeside reachable from the free-roam map, preserving zero-time travel and loading each destination's existing activity/presence state. Meaningful environmental interactions and distinct outdoor activity loops remain outstanding; no empty pins or placeholder activities were added.
- [~] Develop ordinary activities and personal routines with proportionate time/cost/consequence; optional bedroom-only Private Time now records last session, total and rolling seven-/thirty-day frequency, a fictional readiness estimate and gradual familiarity in save-backed state (PR #321). Broader ordinary routines remain planned.
- [x] Build a modest, coherent income/work/economy loop without forced poverty or grind: one deterministic, modestly paid remote task per in-game day feeds the existing wallet/income ledger, consumes one period, and records persistent completion, journal and history; transaction IDs remain unique through rolling-ledger retention (PRs #271 and #273), and the current task is discoverable through WORKSPACE search (PR #312).
- [~] Deepen sleep/rest and day transitions; the bedroom bed retains one-period daytime rest and now offers optional evening/night Sleep Until Morning, advancing every skipped period through the shared visit-aware time helper and recording one day-scoped journal/history entry (PR #324). Broader household continuity remains planned.
- [~] Expand phone: family threads, the Calls app/history and editable personal reminders are implemented; broader authored voice/video-call experiences and richer social features remain.
- [x] Expand computer: WORKSPACE, task search/routing, multiple notebooks, persistent files/folders, two-way phone/computer handoffs, offline email, spreadsheets, offline browser, Harbour Days management, Last Stand Arcade and Learning Centre are integrated (PRs #311–#319); a media player remains deferred while audio is paused.
- [ ] Add examples where an invitation or message leads to a plan, an encounter, a consequence and a later callback.
- [ ] Preserve freedom: not every available action becomes a tracked chore or objective.

**Exit criteria:** a player can choose how to spend an ordinary day, and the world responds consistently without forcing checklist completion.

### Milestone 5 — Complete and validate Chapter Two (5–6 hours of story)

**Purpose:** deliver the user-approved story length while keeping the chapter embedded in the persistent neighbourhood simulation.

- [ ] Treat C2-01–C2-08 as existing foundation, not a finished chapter.
- [ ] Reconcile all 14 scripted scenes with actual character schedules, existing arcs, first-meeting priority and Chapter One knowledge.
- [ ] Implement C2-09 through C2-14 and any necessary connective scenes; Tara's collaboration arc must progress rather than repeat its earlier disagreement.
- [ ] Give the main neighbours, younger residents, grandparents and family substantial but distinct contributions. Protect independent family/grandparent arcs rather than making them compulsory exposition.
- [ ] Build interwoven events where residents act and make decisions with one another even when Candy is not present.
- [ ] Create a satisfying chapter climax and date-boundary close; preserve quiet days and freedom from mandatory chores.
- [ ] Ensure optional scenes are recoverable and the central story remains understandable without exhaustive side content.
- [ ] Add forward/reverse callbacks only where a prior event genuinely changes what a character would say or do.
- [ ] Measure a normal route without summing mutually exclusive branches. Use word counts as diagnostics; do not pad to a numeric quota.
- [ ] Complete a documented timed story-only playthrough on the finished presentation build. Exclude travel, shopping, activities, minigames, idle/free-roam and time spent exploring.

**Exit criteria:** a coherent normal route delivers 5–6 hours of authored story; ordinary optional encounters can be missed without breaking the main story; the chapter has a real ending; timing is directly measured rather than inferred.

### Milestone 6 — Character and environmental presentation

**Purpose:** turn the functional scene engine into the intended illustrated experience.

- [ ] Keep character-art hold in force until the user explicitly lifts it.
- [ ] When lifted, catalogue and validate the user's character assets without overwriting originals.
- [ ] Produce the required environment set: six home exteriors/interiors, shops, tea stall, bakery, pharmacy, market, square, green path, lakeside and other approved public spaces.
- [ ] Implement reusable multi-character staging, expressions, poses, layering and entrance/exit choreography.
- [ ] Add environmental ambience and restrained animation for weather, foliage, steam, light and time of day.
- [ ] Add music, ambience and UI sound with volume controls, mute/reduced-motion settings and missing-asset fallbacks.
- [ ] Validate composition, camera perspective, touch hotspots and readability at landscape phone dimensions.

**Exit criteria:** representative home, shop, outdoor and group scenes use a consistent approved art direction and perform smoothly at target mobile sizes.

### Milestone 7 — Android delivery (last)

- [ ] Reconcile the separate WebView wrapper with final main.
- [ ] Verify landscape lock, offline launch, local asset loading, safe areas and back-button behaviour.
- [ ] Test saves across backgrounding, process death, low storage and interrupted writes.
- [ ] Validate touch targets, text scaling, contrast, accessibility and reduced motion.
- [ ] Profile startup, memory and transitions on a real Android device.
- [ ] Produce and install release APK/AAB.
- [ ] Run the complete game on device and record actual story playtime and known limitations.

**Exit criteria:** installed release build completes a full end-to-end playthrough on device. CI/browser build alone is not Android acceptance.

## 5. Priority rules and scope control

1. Protect the original life-simulation vision. Do not let Chapter Two scene implementation consume every development cycle while homes, world consistency and ordinary life remain shallow.
2. Build shared foundations before multiplying content that depends on them.
3. Work in coherent vertical slices: design → implementation → tests → review → handoff.
4. Prefer a few substantial interactions with persistence and callbacks over many shallow screens.
5. Story length must come from character development and interwoven events, never padding.
6. Do not touch character art while the upload hold is active.
7. Do not start Android packaging before the other milestones are genuinely ready.
8. Never claim tests, CI, playtime, device performance or release success without current evidence.

## 6. Immediate next actions

1. Review draft PR #1 selectively for safe environment-document material; do not treat its historical image inspections or character-art notes as current approval.
2. Continue the seven-day Chapter One route-by-route continuity and knowledge-ownership audit.
3. Expand authored room interactions across the six homes and connect persistent `home-memory:` flags to later character callbacks.
3. Complete the line-by-line dialogue, character-voice and Kannada-English pass.
4. Design the shared place/room model around the existing registries, then complete meaningful room interactions and persistence.
5. Complete outstanding clean-save and migrated-save checks for the Lakshmi/Nandini family-call arcs.

**Do not jump straight to more Chapter Two dialogue scenes until these baseline and foundation tasks are under control.**
