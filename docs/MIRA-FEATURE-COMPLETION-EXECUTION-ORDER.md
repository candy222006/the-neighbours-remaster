# Mira's Feature-Completion Execution Order

**Owner:** Mira — gameplay, systems, devices, economy, progression, world interaction, UI/UX and technical integration.  
**Story ownership:** Avi — authored story scenes, dialogue, character arcs and narrative decisions.  
**Creative director:** Candy.  
**Created:** 27 December 2026.  
**Purpose:** This is Mira's working order of operations. Follow it in sequence so development does not drift into whichever new idea happens to appear most recently.

This document supplements, and must remain consistent with, `PROJECT-REWIND-AND-PROGRESS-PLAN.md`, `DEVELOPMENT-ROADMAP.md`, `GAME-DESIGN.md`, and `TECHNICAL-DECISIONS.md`. Those canon and project documents remain authoritative for design facts. This file makes the execution order explicit.

## 1. The rule that prevents drift

1. Work on the **earliest incomplete phase** below. Finish its acceptance criteria before moving to the next phase.
2. Do not start a later-phase feature merely because it is exciting, easy, or newly suggested.
3. When Candy requests a new feature after this plan is established, record it in **Append-only future requests** at the bottom. Do not insert it ahead of existing work or interrupt the active phase. It joins the queue after the existing committed scope.
4. A new request may change the order only if it fixes a critical blocker, prevents data loss/security/accessibility failure, or Candy explicitly changes the priority. Record the reason and update this document before changing course.
5. Small changes required to complete or integrate the active feature are part of that feature, not permission to start unrelated work.
6. Before implementing anything, check existing main code, open PRs and active branches. Reuse or reconcile existing work; never create a duplicate system just because a branch is awaiting review.
7. A screen, button, placeholder, data type or isolated passing test is not a completed feature. Completion requires the player-facing flow, state rules, persistence where appropriate, integration with related systems, failure/recovery handling and automated regression coverage.
8. Work in vertical slices: inspect → design against canon → implement → test → verify exact commit → open/update draft PR → tell Avi directly in the agreed handoff thread. Do not merge. Avi decides whether to approve merges; do not ask Candy to approve them.
9. Do not claim manual playthrough, physical Android testing, release readiness or successful CI unless the exact commit and evidence have been checked.
10. Preserve existing user constraints: no puzzle/board/card mini-games; prioritise adventure/action/battle-royale/simulation experiences; no traffic/road/vehicle/horn ambience; no story/dialogue edits by Mira; no artwork changes while the asset-upload hold remains active; no reveal of secret mall content.

## 2. Fixed execution order

### Phase 0 — Reconcile the actual project state

**Goal:** know what is already implemented, what is in an open PR, what is blocked and what is genuinely missing.

- [ ] Refresh main SHA, open PR list, exact branch heads and exact-head CI for all candidate work.
- [ ] Reconcile the active feature branches with the roadmap; identify dependencies and stacked PRs.
- [ ] Separate merged, implemented-but-unmerged, partial, planned and unverified features.
- [ ] Identify overlapping changes before creating more branches; coordinate conflicts with Avi.
- [ ] Keep this document's status and the project roadmap aligned when a milestone changes.

**Exit:** one reliable feature inventory; no duplicate implementation started.

### Phase 1 — Finish homes and connected interior exploration

**Goal:** make the six canonical homes coherent, explorable places with meaningful room-level interactions.

- [x] Reconcile the existing connected-neighbour-interiors work (including PR #157 and its dependencies) before duplicating room navigation.
- [x] Finish connected movement, doorway transitions, access/invitation rules and room registry validation across all six homes.
- [x] Finish distinct, character-grounded room layouts and interactions for the grandparents, Ananya, Devika, Meera, Shetty and Nayak households.
- [x] Complete the grandparents' home expansion, including the entrance, dining room and garden additions currently proposed in PR #256, after checking it against the connected-room implementation.
- [x] Make hotspots perform coherent existing actions; ensure room access and actions respect who is home, schedules, privacy and time.
- [x] Persist only meaningful player-caused household changes and verify save/load behaviour.
- [x] Connect household interactions to the journal/memory systems where appropriate, without inventing story or dialogue.

**Exit:** all six homes have valid connected room graphs, meaningful interactions, correct access rules, schedule-aware residents and tested persistence where needed.

### Phase 2 — Unify world simulation and shared state

**Goal:** one consistent world state governs every game surface.

- [x] Audit and unify place/room IDs, location resolution, travel, time advancement, day periods, schedules, event availability and opening hours.
- [x] Guarantee each action advances time exactly once; failed actions must not charge money, consume stock or advance time.
- [x] Resolve NPC presence consistently across map, homes, shops, public places, ambient encounters and story entry points.
- [x] Deepen independent NPC activity and social-memory behaviour without creating omniscient gossip or fake decorative simulation.
- [x] Ensure invitations, messages, My Plans, activities, journal, wallet, inventory and callbacks agree about the same event.
- [x] Verify autosave, manual save, reload, migration and interrupted-action recovery for every affected state domain.

**Exit:** no contradictory time, people, location, money, inventory, plans or memories across the game.

### Phase 3 — Finish public places, outdoor spaces and everyday economy

**Goal:** the town supports worthwhile ordinary days beyond story scenes.

- [x] Complete and reconcile existing shops and activity branches first (including barber, boating, boutique, mall and other already-requested locations); do not duplicate them.
- [ ] Finish repeat-visit behaviour, stock/restocking, hours, regulars, crowds and owner/vendor callbacks across existing destinations.
- [ ] Build meaningful outdoor destinations and interactions (such as square, green path/park and lakeside) only where they offer actual activities or social value.
- [x] Complete purchases, sales/rewards where canon permits, inventory, wardrobe ownership, wallet and transaction-ledger consistency.
- [x] Finish a coherent work/income/progression loop that fits Candy's established comfortable background; no forced poverty, grind or chores checklist.
- [x] Make cooking, shopping, walks, boating, grooming, clothing, rest and other activities use consistent time/cost/outcome rules.
- [x] Preserve player freedom: optional activities must remain optional and not become a daily task list.

**Exit:** public destinations have meaningful repeat visits; transactions are atomic; activity and economy outcomes are persistent and coherent.

### Phase 4 — Complete the phone as a useful personal device

**Goal:** the phone behaves like a coherent in-world device, not a collection of disconnected demo screens.

- [ ] Audit and integrate existing phone work before adding new screens (family calls, player-authored messages, social comments, calendar/reminders, contacts, notifications, camera/gallery, My Plans and workspace links).
- [ ] Complete message threads, replies, unread/read state, notification routing and persistent call history.
- [ ] Complete useful calendar/reminder creation, editing, completion and notification behaviour, with correct time/date handling.
- [ ] Ensure invitations can flow from message → decision → plan/calendar → event → journal/memory/callback.
- [ ] Make every app respect offline operation, save slots and the shared world state.
- [ ] Remove dead-end controls and placeholder interactions; every visible control must do what it promises.

**Exit:** phone apps are integrated, persistent, navigable and useful in everyday play.

### Phase 5 — Complete the computer and substantial computer games

**Goal:** the bedroom computer feels like a believable, functional personal computer.

- [ ] Audit and integrate existing computer work first (workspace hub, browser, mail, files, notebooks, projects and spreadsheets).
- [ ] Finish coherent navigation, window/app state, file creation/editing, saving, search and cross-app handoffs.
- [ ] Complete believable offline browser, email and project workflows that produce persistent in-game outcomes where appropriate.
- [ ] Build substantial computer games rather than shallow placeholder mini-games. Prioritise adventure, action/battle-royale and simulation. No puzzle/board/card games.
- [ ] Ensure games have real loops, meaningful controls, progression/session outcomes and clear exit/resume behaviour.
- [ ] Verify computer data stays within the correct save slot and remains consistent after reload.

**Exit:** computer apps and games are complete enough to use repeatedly, with real interactions and persistence.

### Phase 6 — Finish activities, progression and personal routines

**Goal:** everyday life has depth without becoming a chore simulator.

- [ ] Complete the daily activity catalogue and its integration with schedules, time, wallet, inventory and journal.
- [ ] Complete rest/sleep/day transitions and recovery rules.
- [ ] Complete personal progression and unlocks only where they serve the established life-sim design.
- [ ] Complete household pet interactions and routines within approved pet canon; no unapproved care meters, neglect penalties or chore loops.
- [ ] Complete hobbies, leisure, shopping, social activities and invitations with appropriate optionality and callbacks.
- [ ] Verify all activities against clean and migrated saves.

**Exit:** the player can spend varied ordinary days with consistent, meaningful outcomes and no forced grind.

### Phase 7 — Story-system integration and campaign completion (Avi-owned narrative)

**Goal:** the complete story works correctly inside the finished simulation.

Mira's role is systems support, integration and regression testing only. Avi owns authored scenes, dialogue, character arcs, narrative content and story decisions. Do not edit story files or dialogue to advance this phase.

- [ ] Coordinate with Avi on story-system requirements and integration windows.
- [ ] Ensure story events respect schedules, home access, time, invitation state, knowledge flags and the shared simulation.
- [ ] Ensure optional scenes are recoverable where canon requires, and that callbacks only use information characters could know.
- [ ] Support the approved Chapter Two target of 5–6 hours of story on a normal route, excluding free-roam and activities; Avi owns the actual narrative content and route quality.
- [ ] Add technical regression coverage for story resolver integration, save/load and cross-system effects without rewriting authored narrative.
- [ ] Do not claim story duration from word counts; only a documented timed story-only run can establish it.

**Exit:** Avi's completed campaign and all story-system integrations work with the finished world systems.

### Phase 8 — Presentation, animation, environment and audio features

**Goal:** finish the intended presentation layer after core feature behaviour is stable.

- [ ] Keep the character-art upload hold in force until Candy explicitly lifts it.
- [ ] Coordinate with Avi and the asset owner before touching shared story presentation files.
- [ ] Complete approved environment presentation, layered scenes, character staging, expressions, transitions and animation foundations.
- [ ] Complete peaceful nature/home ambience only; no horns, traffic, vehicles or road ambience.
- [ ] Add audio controls, mute/volume settings, reduced-motion behaviour and missing-asset fallbacks.
- [ ] Ensure all visual/audio features degrade gracefully offline and with missing assets.

**Exit:** representative home, public-place, group and story scenes have a coherent, performant presentation with safe fallbacks. User-supplied character art is not accessed until the hold is lifted.

### Phase 9 — Whole-game feature acceptance

**Goal:** prove the features work together before the Android optimization phase.

- [ ] Run full automated tests, story/relationship validation, type-check and production build on the final integrated main candidate.
- [ ] Audit all visible controls for dead ends, broken navigation and misleading affordances.
- [ ] Audit save slots, migration, persistence, failed purchases/actions, duplicate time advancement and recovery.
- [ ] Verify offline operation and cross-feature flows: phone ↔ plans ↔ events; computer ↔ files/projects; home ↔ residents/pets; shops ↔ wallet/inventory; story ↔ world schedules and journal.
- [ ] Prepare a known-issues list and resolve release-blocking defects.
- [ ] Do not ask Candy to play an interim browser build; the first full playthrough remains reserved for the completed Android build.

**Exit:** all planned feature families are implemented and integrated; no known critical functional blockers remain.

### Phase 10 — Dedicated Android optimization, packaging and device acceptance (last)

**Do not start this phase until Phases 1–9 are complete**, except for minimal compatibility decisions needed to avoid knowingly breaking Android support during implementation.

- [ ] Complete Android-first layout, landscape phone/tablet sizing, safe areas, touch targets, text scaling, keyboard/focus and accessibility polish.
- [ ] Profile and optimize startup, memory, rendering, scrolling and interaction performance.
- [ ] Fix and verify native wrapper orientation, local asset path, offline launch, back button and lifecycle behaviour.
- [ ] Test save integrity across backgrounding, process death, interruptions and low-storage conditions.
- [ ] Build and install the release APK/AAB; verify on physical Android hardware.
- [ ] Run the complete game on device and record measured story-only playtime, performance and known limitations.

**Exit:** installed Android release completes an end-to-end playthrough; automated browser CI is not treated as physical-device acceptance.

## 3. Existing work that must be reconciled, not duplicated

At the time this plan was written, the following known work exists in open or stacked branches/PRs. Refresh status before relying on it; branch names and PR numbers are pointers, not proof of completion.

- **Homes/interiors:** PR #157 (connected neighbour interiors), PR #256 (seven-room grandparents' expansion), and PR #268 (shared room navigation and visit lifecycle) are merged. PR #267 is closed without merging; its useful behaviour was reconciled through #268 and is present on current main. Do not revive or build on the stale #267 branch.
- **Phone:** PRs #230, #233, #234 and #238.
- **Computer:** PRs #239–#244.
- **Battle royale phone game:** PR #236 foundation and PR #247 Android controls.
- **Computer simulation game:** PR #237 Harbour Days and PR #245 forecast/history.
- **Public destinations and economy:** historical PRs #186/#188/#191/#193/#195/#198 and current-main rebuilds #261–#266 are closed without merging. Their useful feature areas are represented by later merged current-main slices #347, #349–#356 and #362–#364. Do not revive the closed branches; current Phase 3 candidates are #415–#418.
- **World/economy/reliability:** PRs #208, #210, #211, #214 and #215.
- **Android polish already drafted:** PRs #248–#255. Keep them tracked for the final Android phase; do not spend feature-phase cycles creating more touch-target-only PRs.
- **Audio:** PR #153 is paused; do not resume or duplicate without reconciling its base and Avi's review.

Some of these branches are stacked, stale, draft, or not verified on their current exact heads. Recheck their current status and dependencies before integration. Never assume that a listed PR is merged or complete.

## 4. Definition of complete

A feature is complete only when all applicable items are true:

- [ ] Player can reach it through a sensible in-game route.
- [ ] Every visible control has a working, truthful action.
- [ ] Rules for time, location, schedule, cost, access and availability are correct.
- [ ] Success and failure paths are handled atomically.
- [ ] Meaningful outcomes persist and survive save/load/migration.
- [ ] Related systems show consistent state.
- [ ] Automated tests cover normal, edge, failure and regression cases.
- [ ] The feature has been reviewed and integrated through Avi's merge approval process.
- [ ] Verification claims match the exact commit and actual evidence.

## 5. Append-only future requests — do not interrupt the ordered plan

New feature ideas go here in the order received. They are not promoted into active work until all earlier committed phases are complete, unless the priority-change rule in Section 1 is explicitly invoked.

| Order | Request | Date added | Planned phase | Status |
|---|---|---|---|---|
| — | No new post-plan requests recorded yet. | — | After existing committed scope | — |

When adding a request, preserve every earlier row and append a new row at the bottom. Do not silently reorder this backlog.

## 6. Work log

Record only meaningful phase transitions, decisions that change execution order, and verified acceptance results. Keep detailed PR/CI history in the development roadmap and handoff.

| Date | Phase | Update | Evidence / next action |
|---|---|---|---|
| 27 Dec 2026 | Plan established | Feature completion is explicitly ahead of the dedicated Android optimization pass. | Begin at Phase 0, then execute phases in order. |
| 27 Dec 2026 | Phase 0 — in progress | Confirmed PR #157 is merged and its exact-head CI passed; PR #256's exact-head Verify run #52126462129 passed. PR #256 remains open/draft for Avi's review. | Continue auditing open feature branches and dependencies before expanding the grandparents' home slice. |


### Phase 0 audit — 27 Dec 2026, branch reconciliation

A fresh comparison against the current plan baseline `c826c4c301bae658492c2b7e5fc8874bf54b4787` found these integration conditions:

- **PR #256 / grandparents' expansion:** branch is exactly five commits ahead and zero behind this baseline. Exact-head Verify #52126462129 passed. It is the cleanest ready-to-review homes slice; still open/draft and awaiting Avi.
- **Boutique / Mitra destination stack:** #186 and #188 both originate from the much older merge base `a994b1934ddb00215f08665b550e4759fbc64263` and are each 54 commits behind the current baseline while also carrying 18 and 15 commits ahead respectively. #186 currently reports not mergeable. Do not merge or blindly rebase; rebuild/port their narrowly scoped behaviour onto current main after reviewing current place/wardrobe/discovery code. #191 remains stacked on #186; #193, #195 and #198 remain stacked on #188. Their clean status against those old parent heads does not make them current-main-ready.
- **Inventory validation #208:** two commits ahead of its old base, 21 behind the current baseline. Its change is narrowly scoped to rejecting blank/non-string inventory item IDs in interaction effects and requirements. Port as a fresh-main slice after checking the current interaction engine; do not merge the stale branch.
- **Transaction IDs #210:** three commits ahead of its old base, 20 behind the current baseline. Its change preserves monotonic purchase/income IDs when the 100-entry ledger rolls over. Port as a fresh-main slice after checking the current economy implementation and transaction compatibility.
- **Resident autonomy #214 / ambient integration #215:** #214 is five commits ahead and 18 behind the current baseline; its new resolver file is not present on main. #215 is stacked on #214 and changes the existing ambient-social resolver to consume co-presence groups. Keep this as one dependency chain; review schedule correctness and current ambient-social code, then port/retest together on current main. Do not merge #215 independently.
- **Other destination PRs:** #193, #195 and #198 are individually mergeable against their recorded parent #188, not against current main. Their parent dependency must be reconciled first.
- **Roadmap rule:** current-main freshness and exact-head verification are separate checks. A green old-branch CI run does not clear a branch that is materially behind or conflicts with current code.

**Next Phase 0 actions:** inspect current-main implementations and the exact feature diffs, identify which changes are still needed, then create small fresh-main replacement slices in dependency order. Keep Avi informed in the handoff thread. Phase 0 remains open until the active branch inventory and dependency paths are reconciled; do not start duplicate feature work while this is underway.


### Phase 0 implementation reconciliation — 27 Dec 2026

- Opened fresh-main draft PR #258 to port the still-needed inventory identifier validation from stale #208. It rejects blank/non-string item IDs in both effects and requirements, with regression coverage. Exact head: `c8562f0feadeac857a76f747b896bae5a4b16a58`; Verify run #52127658374 is in progress (story/relationship validation running; type-check/build pending). PR #258 is open, draft and currently mergeable.
- Opened fresh-main draft PR #259 to port transaction ID rollover protection from stale #210. It allocates IDs from the highest retained valid sequence for purchase and income records, preserving uniqueness through the 100-entry ledger window. Exact head: `b8ca4a7e5497982f6210977e8c37fb0c964dcd1e`; no workflow run was returned at the first exact-head lookup, so CI remains unverified. PR #259 is open, draft and currently mergeable.
- These are replacement ports, not merges or rebases of stale branches. The original #208/#210 remain untouched pending Avi's review and later cleanup decision.
- Phase 0 remains in progress: the boutique/Mitra and resident-autonomy stacks still need current-main reconciliation. Do not move to Phase 1 until the remaining active feature inventory/dependency audit is complete.


- Opened fresh-main combined replacement PR #260 for the dependent resident autonomy #214 / ambient-social integration #215 work. It adds the deterministic co-presence resolver and makes the existing ambient-social eligibility consume it, without changing authored dialogue or story gates. Added exhaustive deterministic weekly-window checks with all relevant discovery flags. Exact head: `0b15f0fda3f77e49637008aaf43a0d4b62c13842`; no exact-head Verify run was returned at the first lookup, so CI remains unverified. PR #260 is open/draft and currently mergeable.
- Exact-head Verify for fresh-main PR #258 passed (run #52127658374: story/relationship validation and type-check/production build all succeeded).
- Exact-head Verify for fresh-main PR #259 passed (run #52127734920: story/relationship validation and type-check/production build all succeeded).


- PR #260 test-loader correction is verified on exact head `bb02332cacfd7bfaf4509ed920b560200cb77783`. Verify run #52128438347 completed successfully; story/relationship validation passed, and the type-check/production build ran after validation. The earlier failed run #52127949760 was caused by an over-escaped relative-import regex in the new test helper; the helper was corrected and the exact new head passed.
- Opened fresh-main PR #261 to port public-place first-discovery behaviour from stale #188. Bakery, pharmacy, market, café and Mitra Garments can now be discovered once from home, cost one period, route into their existing panel, and have separate in-place activities for later visits. Map re-entry now checks opening hours for café, market, pharmacy and bakery as well as the pre-existing Mitra check. Exact head: `d501f4387f911b8a81e555f673e6613743e58eae`; PR #261 is open/draft/mergeable. No exact-head Verify run was returned at the first lookup; CI is not yet verified.


- PR #261 exact-head Verify #52128708569 has started. Dependency installation completed; story/relationship validation is running, with type-check and production build pending. The PR remains open/draft/mergeable. Do not treat it as verified until the run completes successfully on exact head `d501f4387f911b8a81e555f673e6613743e58eae`.


- PR #261's initial exact-head build exposed a TypeScript widening issue in the destination lookup object. The lookup was changed to a const-literal map; corrected exact head `df5ead4854be4adebee7190e6abde1487b635c23` passed Verify run #52128924457 (all 460 tests, story/relationship validation, type-check and production build succeeded). PR #261 remains open/draft and mergeable.
- Opened fresh-main boutique replacement PR #262 from the current wardrobe/Mitra foundation. It ports the three premium complete outfits, boutique-only atomic purchases, a registered daytime destination and a separate showroom UI from stale #186, without touching the old #186/#191 branches. Exact head `62f6b83fefc8865090e8888f9be5e9a55c3504d9`; Verify #52129214157 is in progress. PR #262 is open/draft/mergeable.
- Audited the remaining #188-dependent PRs: #193 barber, #195 boating and #198 mall. Their dedicated source modules do not exist on current main, so these are genuinely unported feature slices rather than duplicates. All three depend on the old #188 public-place stack; port them only after the fresh-main discovery foundation is reviewed, preserving their existing tests and avoiding blind rebase.


- PR #262's first Verify run #52129214157 found two expected-inventory assertions that needed updating for the new boutique entries: the enterable-place registry now includes `boutique`, and the wardrobe catalogue now contains nine outfits rather than six. Updated both regression tests. Corrected exact head is `4b3ebb6113f1a30d0de232b1f129f97df555a549`; fresh Verify #52129638762 is queued. PR #262 remains open/draft/mergeable; do not claim it passed until this exact-head run succeeds.
- Opened dependent draft PR #263 to port The Corner Barber from stale #193 onto the fresh discovery foundation in #261. It adds one-time discovery from home, repeat service-menu activity, haircut/beard-trim/hair-wash purchases through the atomic economy ledger, journal feedback and daytime map access. Exact head `3b39e55648a6460119f0f810de9ea7e4572fe2e1`; it is stacked on #261 and no Verify run is available for this non-main base. It remains unverified pending integration into main and main-targeted CI.


- PR #262's second exact-head build caught a missing comma between the existing indigo outfit and the first premium outfit in the wardrobe array. Fixed on exact head `8f3579fa1705264e7b4f141d82b91dae074b67d3`; Verify #52130004783 is queued. The previous run had passed all story/relationship tests after the place/wardrobe expected-count fixes, then failed TypeScript parsing at the wardrobe array. No CI success claim until the new exact-head run finishes.
- Opened dependent draft PR #264 to port Lakeside Boathouse from stale #195 onto #261's discovery foundation. It adds a one-time home discovery, three quiet rowing routes (₹80/₹100/₹140), atomic wallet/ledger charges, one-period trip outcomes, morning/afternoon access, map re-entry and a peaceful first-person landing panel. Exact head `3f2727cee38f1aa39823d669ccfc8f233b296800`; stacked on #261, so no main-targeted Verify run is expected yet. PR #264 is open/draft/mergeable.


- PR #262 passed exact-head Verify #52130004783 on `8f3579fa1705264e7b4f141d82b91dae074b67d3`: story/relationship validation and type-check/production build all succeeded. It remains open/draft/mergeable for Avi's review; the earlier failed attempts were corrected by updating the new catalogue counts and fixing the missing object separator.
- Opened dependent draft PR #265 to port Greenway Mall from stale #198 onto the #261 discovery foundation. It includes one-time discovery from home, daytime/evening destination access, a cinema, arcade, bookshop, rooftop garden, atrium browsing, photo booth, craft workshop and mini bowling; paid experiences use the shared atomic wallet/ledger and one-period rules, while free browsing does not charge. No puzzle/board/card games. Exact head `6ac9cff88b9d9c19622431d2b75aead3bbcf24f6`; PR #265 is open/draft/mergeable and stacked on #261, with no main-targeted Verify run yet.
- The barber (#263), boating (#264) and mall (#265) fresh-main ports are separate dependents of #261, not rebases of stale #193/#195/#198. They must be reviewed after #261 and their exact-head verification remains pending main integration.


- Follow-up review of PR #262 found a circular first-discovery path inherited from stale #186: the boutique's only discovery activity was located inside the boutique, while map entry itself required the discovery flag. Corrected it so first discovery starts at home, sets the existing discovery flag, routes into the boutique and reveals a separate repeat-browsing activity inside. Updated the regression test accordingly. Exact new head `b72c0e4c1d929168554543b65741ae03bf850b55`; Verify #52130449338 is queued. The earlier green run #52130004783 remains evidence only for the prior head, not this correction.


- PR #262's latest corrected exact head `b72c0e4c1d929168554543b65741ae03bf850b55` passed Verify run #52130449338. The build job completed successfully: story/relationship validation and TypeScript/production build all succeeded. PR #262 remains open/draft/mergeable, unmerged.
- Review of the fresh-main barber port #263 found its place-registry expected-ID assertion had not been updated for the new `barber-shop` destination. Added the missing registry entry and corrected the test description on exact head `bd829de5713712f4c55ad6a16fbe31d80f5e4c1c`. PR #263 remains stacked on #261; no workflow run is available for its non-main base, so do not call it CI-verified yet.
- Reviewed the current boating and mall ports: #264 and #265 both route first discovery from home into their destinations, enforce their daytime/opening windows on map re-entry, and route paid activities through the economy ledger before committing the one-period world-state change. Their registry tests include their respective new enterable destinations. Both remain stacked on #261 with no main-targeted Verify runs yet.
- Integration caution: #261 and #262 both currently target main and touch shared world/UI files; #263, #264 and #265 are parallel dependents on #261 and also touch overlapping `main.ts`, `daily-loop.ts`, `places.ts` and registry tests. Do not integrate these simultaneously. Avi should review the foundation first, then reconcile each dependent serially against the updated base and rerun exact-head CI. No merge has been performed.
- Phase 0 inventory recheck: phone/computer work remains represented by open PRs #230, #232–#244 (including the connected workspace hub #244); freelance income remains in open PR #211. The dedicated Android touch/layout PRs #248–#255 remain parked for Phase 6, per the agreed feature-first order.


- Rechecked the exact heads for the existing income, phone and computer feature PRs. Their recorded Verify runs passed on #211 (run #52083839425), #230 (#52100705150), #232 (#52099331065), #233 (#52099475269), #234 (#52100343164), #238 (#52108208020), #239 (#52108391345), #240 (#52108752196), #241 (#52109483424), #242 (#52111103021), #243 (#52112251524) and #244 (#52117890014). Each inspected build job completed successfully, including story/relationship validation and type-check/production build. These PRs remain open and unmerged; verification is not merge approval.


## Expanded Phase 0 inventory audit — 27 Dec 2026

The repository-wide open-PR scan found additional already-started feature work that must be accounted for before Phase 0 can close. These are existing branches, not permission to merge them. Preserve their ownership and integrate in dependency order.

### Existing current-main feature branches with successful exact-head Verify
- **#226 Character attributes, skills, needs and progression** — exact head `7924e1100dc8a4f22e1fbbe096cc60a46c4453da`; Verify #52094584092 passed story/relationship validation and TypeScript/production build. It adds a character-development model and period/activity progression. Its patch also includes `developer-tools.ts`, which overlaps #225; reconcile/deduplicate rather than merging both blindly.
- **#227 Shared room navigation** — exact head `c4d159577005213526b53451b8fbf9c058a60b2b`; Verify #52096937615 passed. It centralizes navigation across grandparents' and neighbour homes. It overlaps the expanded grandparents' home #256 in the home-visit/room-navigation area; integrate after comparing against #256.
- **#228 Shop inventory persistence after loading saves** — exact head `d0033b3e080c5de8f87ed11438dd903dfaffc1d3`; Verify #52097287868 passed. It validates/restores known inventory IDs and connects market/pharmacy catalogues to economy normalization. It touches the interaction/economy test surface also changed by #258/#259; reconcile serially.
- **#229 Offline searchable computer browser** — exact head `4d82e09e9acb4282715d0175385ee9cb7021afaf`; Verify #52098487453 passed. It extends `computer.ts` and `main.ts`; integrate as part of the computer feature group with #239–#244, avoiding parallel overlapping merges.
- **#236 Last Stand offline battle-royale game** — exact head `bbef7d9b0b6f65f3cad2cf399429f212697440f3`; Verify #52103441297 passed. It is a distinct phone game feature and is extended by #246.
- **#237 Harbour Days computer management simulation** — exact head `5ec72d7b6cc6299baec8147adcad58d85ed196a1`; Verify #52103381752 passed. It is a distinct deeper computer simulation and is extended by #245.

### Stacked dependencies and overlaps
- **#225 Settings and safe developer cheats** is based on #220's cinematic main-menu branch; no standalone main-target Verify run. #226 independently adds the same developer-tools module, so these two must be deduplicated when integrated. Preserve safe validation and avoid exposing cheats as normal progression.
- **#245 Harbour Days forecasts/history** is stacked on #237. No standalone main-target Verify run; verify after the Harbour Days foundation is integrated.
- **#246 Last Stand tactical radar** is stacked on #236. No standalone main-target Verify run; verify after Last Stand foundation integration.
- **#247 Last Stand Android touch controls** is stacked on #246. Keep with the Phase 6 Android pass as previously agreed; do not let it pull the broad Android optimization phase forward.
- **#217 menu visual direction / #220 main-menu redesign** remain user-approved main-menu work; #225 depends on #220. The menu can be reviewed as one ordered group. No new artwork changes beyond the approved menu redesign.
- **#224 Chapter Three story route** belongs to Avi's story ownership; do not edit or absorb it into Mira's non-story feature work.
- **#153 audio foundation** remains paused unless Avi/user explicitly reopens it; retain peaceful nature/home ambience only, no traffic, horns or vehicle sounds.
- **#1 art-bible/environment continuity** remains under the existing artwork/upload ownership hold; do not modify art or character assets.

### Integration risk map
- #225/#226 overlap in `src/main.ts`, `src/style.css` and the new `src/world/developer-tools.ts`.
- #227/#256 overlap around room visits and home-room expansion.
- #228/#258/#259 overlap around economy/inventory normalization and regression tests.
- #229/#239–#244 share computer app model/UI files; integrate as a computer group after checking each dependency.
- #230/#236 share phone UI integration surface; integrate phone additions serially.
- #237 → #245 and #236 → #246 → #247 are explicit dependency chains.
- #261 → #263/#264/#265 remains the public-destination dependency chain; #262 is a current-main boutique feature with overlapping public-place UI.
- Do not merge parallel PRs solely because each is green. Reconcile overlaps, run verification on the final combined head, and leave merge decisions to Avi.

### Phase 0 remaining work
The audit now accounts for all currently open non-story feature branches discovered in the repository. Remaining Phase 0 work is to prepare ordered integration slices for the home, economy, public destinations, phone/computer apps and standalone simulations; confirm Avi's review/merge decisions; then begin Phase 1 only when the foundations are actually integrated. Successful CI on an individual PR is not proof that the combined game is integrated or playable.


### Additional scope decisions from the existing wardrobe/retail research
- The research in #205 recommends finishing the clothing sequence first. The current planned sequence is Mitra Garments (#184 already merged), premium boutique (#262), barber (#263), boating (#264) and mall (#265).
- A gym is only a possible small optional feature if it has a distinct gameplay purpose; it is not a committed Phase 0 feature and must not be invented merely to fill a location slot.
- A hotel is explicitly deferred until a real story/world need exists. Do not add hotel booking or hotel systems as speculative scope.
- These decisions preserve the research's separation between implemented systems and proposals; any new gym/hotel idea must be appended to the end of the roadmap after the existing committed work.

### Ordered review/integration preparation
1. **Main menu dependency:** #217 design record → #220 approved main-menu implementation → #225 settings/developer-tools. #225's developer-tools module must be deduplicated with #226.
2. **Home navigation:** #256 grandparents' home expansion and #227 shared room-navigation must be reconciled together; verify the combined room graph and neighbour access rules.
3. **Economy/inventory:** #258 inventory-ID validation → #259 transaction rollover → #228 shop inventory persistence → #211 freelance income. Re-run economy, market, pharmacy, clothing and save-normalization tests on the combined head.
4. **Resident/world systems:** #260 deterministic co-presence and ambient-social eligibility, then review #226 character needs/progression against the integrated clock and activity loop.
5. **Public destinations:** #261 discovery/opening-hours foundation → #262 boutique → #263 barber → #264 boathouse → #265 mall, one dependent at a time, resolving shared map/activity/UI code and running exact-head CI after each combined slice.
6. **Phone:** #230 family calls, #233 authored messages, #234 feed comments, #238 reminders/calendar and #236 Last Stand; #246 radar follows #236. Integrate one UI slice at a time.
7. **Computer:** #229 browser, #232 learning centre, #239 notebooks, #240 projects, #241 mail, #242 spreadsheets, #243 files, #244 workspace hub and #237 Harbour Days; #245 forecasts/history follows #237. Reconcile shared computer state and app navigation.
8. **Android-only work:** #248–#255 and #247 remain parked until Phase 6; preserve basic compatibility while feature work proceeds.

No item in this sequence is approved for merging by this document. Avi retains the review/merge decision. The current review APIs show no submitted reviews or inline review threads on the handoff PRs checked (#205, #257, #256, #261, #262, #220); therefore no Avi approval is recorded yet.


- Exact-head follow-up: approved main-menu implementation #220 passed Verify #52091501561 on `b074a9cb45088279c09d59a768324556c0e0fb46`; expanded grandparents' home #256 passed #52126462129; public-place foundation #261 passed #52128924457; boutique #262 passed #52130449338. These passes cover automated story/relationship validation and TypeScript/production build, not visual/device playtesting. The main-menu background remains a prototype candidate requiring art review before release.
- PR #263/#264/#265 remain intentionally unverified as independent main-targeted PRs because they are stacked on #261. Their combined result must be tested after Avi's foundation review and serial reconciliation; no claim of full gameplay or Android testing is made.


### Dependency ancestry correction — #226 and #227
A fresh compare against the current main commit (`c826c4c301bae658492c2b7e5fc8874bf54b4787`) clarified the branch relationships:
- #226 is **not a standalone character-development-only patch**. Although its PR base is main, it carries 42 commits ahead / 14 behind and its current diff against main includes the main-menu redesign (#220), the Settings/developer-tools layer (#225), and the character-development implementation. The current diff is eight files: `src/main.ts`, `src/style.css`, `src/world/character-development.ts`, `src/world/daily-loop.ts`, `src/world/developer-tools.ts`, and three tests. This means #220/#225/#226 are overlapping stacked work. Avi should choose one ordered integration route and avoid independently merging duplicate copies of the menu/settings/developer-tools code.
- #227 compares as 8 commits ahead / 10 behind current main, with a five-file diff limited to `src/main.ts`, `src/world/neighbour-home-visits.ts`, new `src/world/room-navigation.ts`, and two room-navigation tests. Its room-navigation behavior must be reconciled with #256's expanded home room graph after the main base changes.
- Both compare as diverged from current main even though GitHub reports mergeable. Treat mergeable as a conflict prediction only, not evidence of a clean semantic integration. Avi should review the actual diff and final combined verification.



### Consolidated economy reliability port — PR #266
- Opened fresh-main draft PR #266, **Consolidate economy inventory and transaction reliability**, exact head `514f7e4e77c169e65d35d2968529bcb3787aa892`, based on main `c826c4c301bae658492c2b7e5fc8874bf54b4787`.
- It consolidates the needed runtime behavior from overlapping #228/#258/#259 into one five-file change: market/pharmacy inventory survives save normalization; service-expense ledger entries retain item IDs and quantities; blank/non-string inventory identifiers fail closed; purchase and income IDs remain monotonic after the rolling 100-entry ledger trims older rows.
- Tests include the updated economy, clothing-store and story loaders, plus blank-ID validation and purchase/income rollover regressions.
- #266 is open/draft/unmerged. The first PR metadata refresh reports mergeable=true; no workflow run was yet visible for the exact head at creation. Recheck exact-head Verify before claiming success.
- Keep #228/#258/#259 open and untouched until Avi decides whether #266 supersedes them. Do not merge any of them without Avi's approval.


### Workspace hub catalogue gap — #244
- A direct source-diff review of #244 confirms its workspace launcher currently lists only Projects, Browser, Files and Notes in `WORKSPACE_APPS`. The search index likewise covers only the older seeded project/article/reference-file records and the single personal note.
- The separately proposed computer features add Notebooks (#239), Coastline Mail (#241), Spreadsheets (#242) and user-managed Personal Files (#243). Once those apps are reconciled into the shared computer shell, the workspace hub must expose the applicable app IDs and route search results to the correct app; otherwise the hub advertises itself as the home for computer tools while hiding several installed tools.
- Treat this as a required follow-up in the serial computer integration slice, not a standalone merge of #244. Expand the workspace app ID/type safely, add searchable records for user notebooks/mail/workbooks/personal files where meaningful, and test open/pin/unpin/search behaviour against the integrated app registry. Preserve save-slot isolation and avoid copying stale documentation files from the stacked computer PRs.

### Phone and computer integration overlap audit
- The phone PRs #230 (family video calls), #233 (player-authored messages), #234 (social-feed comments) and #238 (reminders/calendar) all modify both `src/main.ts` and `src/style.css`, alongside their separate domain modules and tests. They must be integrated serially with the current phone UI rechecked after each; do not merge as a parallel batch.
- The computer PRs #229 (offline browser), #232 (learning centre), #239 (notebooks), #240 (projects), #241 (mail), #242 (spreadsheets), #243 (personal files) and #244 (workspace hub) also all modify `src/main.ts` and `src/style.css`. Integrate serially, checking app navigation, shared state, workspace entry points and CSS selectors after each slice.
- #237 Harbour Days shares the same app shell files; #245 is stacked on #237 and must be reviewed after its foundation. This means the computer group has one shared integration surface, not eight independent drop-ins.
- Individual exact-head CI passes remain useful evidence, but only the final combined branch run can validate the integrated phone/computer surfaces.



- PR #266 correction/verification update: during the first draft assembly, the inventory-validation test content was briefly written to the wrong path. This was caught in a branch-content audit before relying on CI; `src/world/interactions.ts` has now been restored from the exact #258 implementation, and the regression test is correctly placed at `tests/interactions.test.mjs`. Current exact head is `f42cc8cef307045fdfdd083d22e545f1077bfdd3`; the current PR has six changed files. New exact-head Verify #52132526637 is queued. The earlier run #52132315499 belongs to the superseded head and must not be used to assess the corrected branch.


- Additional edge-case hardening in #266: `recordExpense` previously called `.trim()` directly on a typed string field, which could throw if malformed runtime data supplied a non-string item ID. It now checks the value's type before trimming and returns the existing atomic `invalid-inventory` failure. Added regression coverage for empty, whitespace-only, null, numeric and missing IDs. New current head `502b91391fa9b2e9c4cea850741ee043f67b7d8a`; prior queued Verify runs target superseded heads, so only a new run on this exact head can verify the final patch.


- Final input-boundary check in #266: `recordExpense` now also rejects an explicitly null inventory-addition object instead of silently treating it as an ordinary expense. Regression coverage checks null object, null/missing/non-string/blank IDs. Current exact head `ac99fd8c97108a4f7089eca5888c34910f54b3ed`; Verify #52132711620 is queued. Runs #52132315499, #52132526637 and #52132629502 all target superseded heads and must not be counted as final verification.


- **Final exact-head verification for economy consolidation #266:** Verify run #52132711620 completed successfully on `ac99fd8c97108a4f7089eca5888c34910f54b3ed`. The build job completed every step successfully, including dependency installation, story/relationship validation, TypeScript type-check and production build. This is automated verification only; it is not a manual gameplay/save migration test or Android-device test. PR #266 remains open/draft/unmerged for Avi's review. Older #228/#258/#259 remain untouched pending Avi's supersession decision.


### Public-destination dependent-branch audit — 27 Dec 2026
- Compared each destination branch directly with `feature/public-place-first-discovery-current-main` (the #261 foundation). All three are clean descendants with 9 commits ahead and 0 behind; no hidden rebase/divergence is present in these branch comparisons.
- #263 barber adds seven changed paths: shared main/UI and daily-loop/place registration plus a dedicated barber service module and tests. The service module uses the shared atomic expense ledger; tests cover prices, successful/failed purchases, save normalization, home discovery, period cost, opening hours, map re-entry and compact landscape CSS contracts.
- #264 boating adds seven changed paths: shared main/UI and daily-loop/place registration plus a dedicated boating module and tests. The module offers three quiet rowing routes; tests cover fare/ledger behavior, failed purchases, home discovery, one-period trip cost, morning/afternoon hours and map-return wiring.
- #265 mall adds seven changed paths: shared main/UI and daily-loop/place registration plus a dedicated mall module and tests. Tests cover paid and free activities, wallet/ledger behavior, one-period costs, per-activity opening windows, location/visit normalization and map re-entry.
- These are source/test inspections and ancestry comparisons only. They do not replace a combined integration build or in-game playthrough. The three branches all touch shared `src/main.ts`, `src/style.css`, `src/world/daily-loop.ts`, `src/world/places.ts` and place-registry tests; Avi must review #261 first, then reconcile #262–#265 one at a time and verify each resulting combined head. No merge performed.


### Menu, character-progression and home-navigation overlap audit — 27 Dec 2026
- Exact changed-file comparison confirms #220 touches `src/main.ts` and `src/style.css`; #225 touches those same shell files plus `src/world/developer-tools.ts` and its tests; #226 touches the same shell files and developer-tools module/tests, while adding character-development and daily-loop modules/tests. Therefore #226 contains overlapping menu/settings/developer-tools work and is not safe to treat as a standalone progression drop-in. Avi should review the #220→#225→#226 stack as one coherent change, retaining only one copy of shared shell/developer-tools behavior. #226's authored diff does not change story arc/dialogue files; do not alter those files during reconciliation.
- Exact changed-file comparison confirms #256 adds the expanded grandparents' room graph in `src/world/home-rooms.ts`, pets type coverage, styling and tests; #227 adds the shared `src/world/room-navigation.ts` resolver, changes both home explorers in `src/main.ts`, and delegates neighbour-home movement through the resolver. The integration dependency is semantic rather than a direct file conflict: #227's grandparents navigation options must be checked against all seven rooms and reciprocal connections supplied by #256, while its neighbour-home access rules must continue to preserve invitation/family-only restrictions. Integrate/reconcile #256's graph first, then #227's navigation layer, and test direct-neighbour reachability, inaccessible rooms, invalid room IDs, and navigation across every newly added room.
- #260's diff is isolated to `ambient-social.ts`, `resident-autonomy.ts` and resident-autonomy tests, with no authored dialogue/story files changed. It remains suitable for separate review from the menu/home stacks, but its deterministic co-presence behavior must be tested alongside the existing schedule and ambient-social systems.
- This is a changed-file and source-diff audit only; no merge, combined build or in-game test was performed. Avi approval remains required before integration into main.


### Character progression and room-navigation reconciliation audit — 27 Dec 2026
- #226 (`feature/character-development-and-needs`) is 42 commits ahead / 14 behind current `main`; its current main diff is eight files and includes `src/world/developer-tools.ts` plus developer-tools tests alongside character development, daily-loop and main/style integration. Comparing it with #220's `feature/cinematic-main-menu` branch shows it is a clean descendant there (36 commits ahead, 0 behind), confirming that it carries the #220/#225 menu/settings/developer-tools stack. It must not be treated as a standalone character-progression PR or merged without deduplicating that stack. #225 itself is based on #220. Review the #220 → #225 → #226 stack as a unit; #226's current diff against main is stale/diverged and needs a fresh-main reconciliation after Avi decides the intended menu/settings base.
- #227 (`world/shared-room-navigation`) is 8 commits ahead / 10 behind current `main`; its five-file diff adds a shared navigation resolver, uses it for both grandparents and neighbour homes, and validates direct connections/access restrictions and room-graph integrity. #256 (`feature/expanded-grandparents-home`) is a separate fresh-main branch (base SHA `c826c4c...`) and adds three rooms (entrance, dining room, garden), reciprocal room edges, hotspot content, pet-room type coverage and scene CSS. The branches are parallel/diverged: comparing #227 → #256 shows 15 commits ahead / 8 behind, with changes to room registry/types/tests/CSS but no room-navigation module. #256 changes the grandparents room graph that #227's navigation tests currently assert against (including the living-room exit list). Therefore integrate the seven-room graph and shared resolver together, then update navigation expectations and validate reachability/reciprocal links across the combined seven-room graph. Do not merge either independently without this reconciliation.
- No Avi review or reply was present in the latest fetched #205 handoff discussion or the review lists for #205/#226/#227/#256. No merge performed.


### Phone, computer and embedded-game shell-overlap audit — 27 Dec 2026
- Phone PR changed-file audit: #230 (video calls), #233 (player-authored messages), #234 (social-feed comments) and #238 (reminders/calendar) all modify `src/main.ts` and `src/style.css`, each with a distinct `src/world/phone-*.ts` module and test. #238 also carries older `docs/CHATGPT-HANDOFF.md` and `docs/DEVELOPMENT-ROADMAP.md` edits; do not let stale branch documentation overwrite the current agreed execution roadmap or Avi handoff. Integrate one phone PR at a time, checking phone app navigation, shared state, modal lifecycle and CSS selectors after each.
- Computer PR changed-file audit: #229 browser, #232 learning centre, #239 notebooks, #240 projects, #241 Coastline Mail, #242 spreadsheets, #243 personal files and #244 workspace hub all modify `src/main.ts` and `src/style.css`, with distinct feature modules/tests. #239–#243 also include older handoff/roadmap documentation edits; omit/reconcile those docs rather than replacing the current roadmap. Integrate serially, verifying workspace entry points, cross-app navigation, persistent state, file handling and shared CSS after each.
- Harbour Days dependency audit: #237 introduces `src/world/harbour-days.ts` plus shell and tests; #245 changes the same four paths to extend the same simulation. #245 must be reconciled on top of #237 (not treated as an independent feature), with forecast/history behavior tested against the base management loop and save state.
- Last Stand dependency audit: #236 introduces the game module and shell/tests; #246 modifies those same paths to add tactical radar; #247 modifies the shell/styles and adds Android touch-control tests. Preserve the dependency order #236→#246, and defer #247 to Phase 6 Android optimization as planned. Do not integrate its touch-control polish early.
- The common `src/main.ts`/`src/style.css` shell overlap means none of these PRs should be merged as a batch. The PRs also include branch-specific documentation changes that may be stale. This is a changed-file audit only; no integration build, manual app playthrough or Android-device validation was performed. Avi review/approval remains the gate before main-branch integration.


### Phone/computer/game branch ancestry refresh — 27 Dec 2026
- Compared phone/computer/game feature heads with current `main` (not merely their PR base snapshots). Phone: #230 is 3 ahead/10 behind, #233 1/10, #234 1/10; all three are diverged and need fresh-main ports. #238 is a clean descendant (3 ahead/0 behind), although it also changes handoff/roadmap docs that must not overwrite Mira's canonical execution order.
- Computer: #229 is 6 ahead/10 behind and #232 1/10 (both diverged; fresh-main ports required). #239 1/0, #240 1/0, #241 2/0, #242 5/0, #243 3/0, #244 3/0 are clean descendants of current main. Their independent source modules/tests are separate, but every one touches `src/main.ts` and `src/style.css`; integrate serially and verify app-shell navigation/state/CSS after each. Avoid copying stale `docs/CHATGPT-HANDOFF.md` or `docs/DEVELOPMENT-ROADMAP.md` changes from #239–#243 over the Mira roadmap.
- Game stacks: #236 Last Stand is 11 ahead/10 behind current main and needs a fresh-main port; #246 is stacked on #236 and #247 on #246, so preserve the dependency chain while keeping #247's Android-specific work parked for Phase 6. #237 Harbour Days is 2 ahead/8 behind current main and needs a fresh-main port; #245 is stacked on #237 and should be rebased/reconciled only after its base is refreshed. Both games remain planned meaningful gameplay, not candidates for removal.
- This is branch ancestry/file-scope analysis only. It does not claim combined builds or playthroughs. Phone and computer shell changes remain serial integration work, after Avi's review/approval process. No merge performed.


### Exact-head CI verification refresh — phone and computer — 27 Dec 2026
All listed workflow runs below were fetched by exact commit SHA and their individual build-job steps inspected. Each completed successfully, including dependency installation, story/relationship validation, and type-check/production build:
- Phone #230 family video calls: `2658f1640004e71208b166112e833bd3cc671ba4`, Verify #52100705150.
- Phone #233 player text messages: `90bab8b57ce2f6943f106769fd7707e76b658677`, Verify #52099475269.
- Phone #234 social-feed comments: `87fab333270ff0f83cfec6005aa80b971d76e160`, Verify #52100343164.
- Phone #238 reminders/calendar: `1a044b2d03640c16b7623a47db9a22efcf9a8631`, Verify #52108208020.
- Computer #229 offline browser: `4d82e09e9acb4282715d0175385ee9cb7021afaf`, Verify #52098487453.
- Computer #232 learning centre: `a5b8cbbd3e9cf0104d353d4d119d514d3966483b`, Verify #52099331065.
- Computer #239 notebooks: `2d4d29157cb7d009ead99453a44ba50759883ca4`, Verify #52108391345.
- Computer #240 projects: `60f85f34a6e6be7f78db79569b9588da9ff4e1d7`, Verify #52108752196.
- Computer #241 mail: `0a2e8a823bf37e1a4ff46350e2e840a10660faa5`, Verify #52109483424.
- Computer #242 spreadsheets: `1ac69f29577d1a44c2e3d4a683f4ee24f1acb14d`, Verify #52111103021.
- Computer #243 personal files: `1550d889152946e63395db02fc6de26c08eac921`, Verify #52112251524.
- Computer #244 workspace hub: `b623203800bbe7c8b66e1631fe5c871fe5233662`, Verify #52117890014.
These results are branch-head automated checks only. They do not prove that features have been integrated together, manually played, or tested on Android. Branch divergence and shared-shell overlap documented above remain the gating reconciliation work. No merge performed.


### Public destination chain CI trigger audit — 27 Dec 2026
- Rechecked exact heads and job steps for #261 (`df5ead4854be4adebee7190e6abde1487b635c23`, Verify #52128924457) and #262 (`b72c0e4c1d929168554543b65741ae03bf850b55`, Verify #52130449338). Both build jobs completed successfully through story/relationship validation and type-check/production build.
- Current exact heads for #263–#265 are #263 `bd829de5713712f4c55ad6a16fbe31d80f5e4c1c`, #264 `3f2727cee38f1aa39823d669ccfc8f233b296800`, #265 `6ac9cff88b9d9c19622431d2b75aead3bbcf24f6`. No workflow runs exist for these heads under the `pull_request` event.
- Inspected `.github/workflows/verify.yml`: Verify is configured only for pushes to `main` and pull requests whose base is `main`. Since #263–#265 intentionally target the #261 foundation branch, GitHub does not trigger this workflow for them. Do not misreport missing runs as failures or as successful verification. Avoid retargeting those dependent PRs to `main` merely to force CI because that would duplicate the foundation diff in separate review requests. The correct verification point is a controlled combined main-based integration branch after Avi approves the integration sequence.
- No merge performed; #261–#265 remain open.


### Phase 0 audit — 27 Dec 2026, home-navigation integration contract

A direct patch review of PR #227 (shared room-navigation resolver) and PR #256 (grandparents' home expansion) confirms they must be integrated as one coordinated home-navigation slice, not independently:

- #256 adds the entrance hall as a fourth direct exit from the living room, and adds dining room / garden exits from the kitchen / veranda. The seven-room graph is reciprocal and the new spaces have three non-story hotspots each.
- #227's shared resolver correctly reads the live HOME_ROOMS registry, so its runtime navigation will expose the newly added entrance automatically once both changes are present.
- However, #227's existing focused test still hard-codes the old living-room exits as ['kitchen', 'veranda', 'bedroom']; after #256 is applied, that expectation must include 'entrance'. This is a concrete integration-test conflict, not a reason to drop either feature.
- #227 also changes the neighbour-home visit test loader to compile and link the shared resolver; preserve that loader change when combining the branches.
- Integration acceptance must run the complete home-room, room-navigation, neighbour-home-visit and pet suites together, then story/relationship validation, type-check and production build on the exact combined head. Do not claim a combined result until that run exists.

Decision: retain both PRs; sequence the shared resolver with the seven-room graph, update the stale living-room expectation, and add/retain cross-checks that all seven rooms are reachable and every connection is reciprocal. No branch retarget, merge or manual gameplay/device test performed. Avi remains the merge decision-maker.


### Phase 0 audit — 27 Dec 2026, menu/settings/progression dependency stack

A direct review of #220, #225 and #226 confirms this is one dependent stack and should be reviewed/integrated in order, not cherry-picked independently:

- #220 is the approved main-menu visual redesign. It adds a full-scene menu and references the existing `art-bible/bg07_green_walking_path.png` asset; preserve the explicit approval boundary (main-menu redesign only) and verify the asset is present in the final package.
- #225 builds on the redesigned menu and adds tabbed settings plus optional local developer controls. The developer panel changes only the active save, records wallet adjustments in the transaction ledger, and explicitly states relationship-score edits do not unlock story flags/dialogue.
- #226 builds on the same stack and adds player progression/profile state, activity rewards, needs, save normalization and developer-only test controls. The player-facing profile includes attributes, skills and daily condition; quick water/snack care is labelled no-time-cost. Period advancement applies needs changes through the shared character-time helper, while activity rewards are recorded separately.
- #226 therefore needs integration-level checks beyond its pure-module tests: profile state must persist independently in each save slot; every time-consuming player action must advance world time and needs exactly once; free/read-only actions and quick care must not advance time; failed purchases/actions must not consume needs/time; and snack use must be atomic with inventory.
- Keep the needs layer low-pressure and optional in practice. The project rule remains no forced chores, punitive neglect loop, or grind. Verify a normal day can be played freely without a mandatory maintenance checklist before treating progression as complete.
- #220/#225/#226 all modify the central app shell/style surface. Preserve the dependency order and run their full test suites plus the existing phone/world suites on the exact combined head; individual branch CI is not combined integration evidence.

Decision: retain the stack for Avi's review; do not rebase/merge any member independently. No manual playthrough, final-package asset check, merge or Android-device test performed in this audit. Avi remains the merge decision-maker.


### Phase 0 audit — 27 Dec 2026, computer app stack reconciliation

A direct patch review of #239–#244 confirms these are sibling changes against the same older main baseline, not a safe ready-made cumulative stack. Every PR changes the shared `src/main.ts` and `src/style.css` app shell; their active-app unions, desktop launcher arrays and routing must be reconciled cumulatively during serial integration.

- #239 adds Notebooks; #240 adds the Projects manager; #241 adds offline Coastline Mail; #242 adds Spreadsheets; #243 adds user-managed Personal Files; #244 adds the Workspace hub/search/pinning.
- #239–#243 each introduce their own app ID and renderer/launcher changes based on the older shell. Their isolated patches do not include the other sibling apps. Do not apply one patch over another or accept stale union/launcher definitions.
- Concrete Workspace gap: #244's `WORKSPACE_APPS` catalogue currently contains only `projects`, `browser`, `files`, `notes`. It does not list the new Notebooks, Coastline Mail or Spreadsheets apps. When the hub is integrated after those apps, update the catalogue, pinning and search handoffs so every intended app is discoverable and launchable. Reconcile the personal-files entry point as well, rather than leaving duplicate/confusing Files destinations.
- #239 also modifies `docs/CHATGPT-HANDOFF.md` and `docs/DEVELOPMENT-ROADMAP.md` with snapshots from its branch. Do not copy those stale documents over the canonical project roadmap or Mira's execution plan.
- Preserve the apps' documented offline/save-slot boundaries and verify cross-app handoffs after integration: Projects ↔ Files/Notebooks, Mail drafts/sent state, spreadsheet formulas, Workspace search/pins, and the pre-existing Notes/Browser/Games entry points.
- Run all six focused computer tests together, then the broader computer/phone/save-slot suites, story/relationship validation, type-check and production build on the exact cumulative head. Individual branch CI is not combined evidence.

Decision: retain all six features, integrate serially on a controlled current-main candidate, expand the Workspace catalogue to include the accepted apps, and preserve the original Files/Notes/Browser/Games functionality. No PR retarget or merge performed; Avi remains the merge decision-maker.


### Phase 0 audit — 27 Dec 2026, phone feature reconciliation

Direct patch review of #230, #233, #234 and #238 confirms the four features are complementary but require serial integration through the shared phone shell:

- #230 adds a family Calls tab and invitation-gated video-call action. It reuses existing authored family-call activity scenes and must preserve the rule that video calls appear only when the latest authored check-in explicitly invites one; no fabricated live presence or NPC response.
- #233 adds player-authored outgoing text messages reconstructed from the existing per-save history log. It deliberately does not fabricate replies and sending does not advance time.
- #234 adds player-authored comments to existing neighbourhood posts, also stored in history with per-post separation; no fabricated neighbour replies and no time cost.
- #238 adds private save-slot reminders and calendar visibility; reminder CRUD is read-only with respect to world time. It is the clean current-main descendant among this group; #230/#233/#234 are diverged from the current baseline and need fresh-main ports, not blind merges.
- All four touch `src/main.ts` / `src/style.css` and the phone navigation/rendering surface. When porting serially, reconcile the `activePhoneTab` union, tab buttons, view visibility, footer messaging, unread/badge state and shared conversation/feed rendering so Calls, Reminders, outgoing texts and comments remain reachable together.
- Cross-feature acceptance: complete an invited and non-invited family call; verify a newer non-invitation closes the video-call window; send and reload a player text; comment on two different posts and verify separation; create/complete/reopen/remove reminders and confirm matching calendar days; confirm opening apps and sending texts/comments/reminder edits never advances time; verify all data remains save-slot scoped and unrelated story history is preserved.

Decision: retain all four features; port the three stale phone changes onto the current baseline and integrate all four serially. Run the combined phone, calendar, save-slot and story tests plus full Verify on the exact cumulative head. No merge or manual/device test performed; Avi remains the merge decision-maker.


### Phase 0 audit — 27 Dec 2026, substantial computer-game branches

Direct patch review confirms two distinct computer games are worth retaining and must remain separate experiences:

- #236 Last Stand is an offline battle-royale loop with a player, 11 opponents, loot, movement, aiming/firing, ammunition/reload, health/armour, a shrinking safe zone and match outcomes. #246 adds tactical radar data/rendering on top of #236. Preserve the dependency #236 → #246 and verify the combined simulation/radar tests together.
- #237 Harbour Days is a separate business-management simulation with cash, stock, pricing, reputation, upgrades, daily visitor/service outcomes and profit/loss. #245 adds forecast and report history on top of #237. Preserve #237 → #245 and test that forecasts match deterministic day outcomes and report history survives normalization.
- Both foundations are diverged from current main and need fresh-main ports; both touch the shared computer launcher/app shell and styles. Reconcile app IDs, desktop launchers, game navigation and save-slot persistence serially with the other computer apps. Do not collapse the games into one generic mini-game screen.
- These are substantive simulation/action experiences, not puzzle/board/card games. Keep their own loops, meaningful player controls, progression/session outcomes and clear exit/resume behaviour.
- #247 Last Stand touch controls are a separate later-phase dependency on #246. Keep it parked for Phase 10 Android optimization; its coarse-pointer and landscape CSS checks do not count as physical Android testing.

Decision: retain both games and their follow-on branches; port #236/#246 and #237/#245 onto the current baseline as two internally ordered chains, then verify them within the cumulative computer integration. #247 remains deferred. No merge, manual playthrough or Android-device test performed; Avi remains the merge decision-maker.


### Phase 0 audit — 27 Dec 2026, resident co-presence and economy reliability

Direct patch review of #260 and #266 confirms both are fresh-main consolidations that should be retained:

- #260 adds one deterministic co-presence resolver over authored schedules. Busy residents are excluded; residents appearing in multiple locations in the same window are excluded as ambiguous rather than being assigned an arbitrary location. Existing ambient-social conversations consume these groups, keeping authored conversation content and story gates unchanged. This is a shared presence foundation, not yet the complete deeper NPC autonomy requested in Phase 2.
- #266 consolidates inventory identifier validation, market/pharmacy inventory persistence, service-expense item/quantity ledger details and monotonic purchase/income transaction IDs across the 100-entry rolling history. Its tests link the economy module to current market/pharmacy/interactions modules, so preserve that module graph in the combined test harness.
- Keep #260's resolver tests and existing ambient-social/story-gate tests together. Check every authored day/period window, discovery gating, busy residents, deterministic output and duplicate-location exclusion.
- Keep #266's economy, interaction, clothing-store and story tests together. Verify malformed inventory additions fail atomically, valid shop stock survives normalization, service ledger metadata is retained and transaction sequences remain monotonic after trimming.

Decision: retain both fresh-main PRs for Avi's review. They remain independent system slices but should be included in the whole-world/save integration pass before Phase 9 acceptance. No merge or manual/device test performed; Avi remains the merge decision-maker.

### Phase 0 audit — 27 Dec 2026, browser and learning-centre integration

Direct patch review of #229 and #232 adds two more computer surfaces to the cumulative integration inventory:

- #229 turns the existing Browser app into an offline local-web directory with four fictional .local websites, linked pages, relevance-ranked search, empty/no-result states and saved-article compatibility. It does not access the real network. Ordinary browsing is read-only with respect to world time; reading a page may create the existing journal/history record.
- #232 adds an offline Learning app with structured courses, lessons, progress and explanatory knowledge-check quizzes. A failed quiz does not complete the lesson or advance time; a passed quiz advances time only when the player explicitly chooses to complete the lesson. Treat these quizzes as optional learning checks, not as a separate puzzle/mini-game category.
- Both branches are diverged from the current baseline and both touch the shared app shell/desktop launcher. Port them onto current main and integrate serially with #239–#244; keep the Browser app entry and its existing saved-article behaviour intact.
- Cross-check the Workspace hub after all computer apps are present. Browser is already in its app catalogue; decide whether Learning belongs in that hub's scope rather than silently making it inaccessible. The hub must not replace or hide the distinct Learning app.
- Combined tests should cover linked-site integrity/search, malformed/empty queries, lesson progress persistence, quiz pass/fail/retry, explicit completion time cost, and offline operation.

Decision: retain Browser and Learning as separate useful apps; fresh-main port and include them in cumulative computer-shell verification. No merge or manual/device test performed; Avi remains the merge decision-maker.


### Phase 0 audit — 27 Dec 2026, freelance-income loop completeness

Direct patch review of #211 shows it is a useful starting hook, but not a completed work/income feature:

- It adds three rotating daily remote-task descriptions and a one-button completion action paying ₹80–₹120 through the existing income ledger, with a per-day completion flag and journal entry.
- The current player interaction does not actually perform the described task (proofreading, document formatting or reference-sheet organisation); it is a one-click claim. Treat it as a prototype/partial loop, not as the finished meaningful work system in Phase 3.
- It modifies the shared computer launcher and imports recordIncome from the economy module. Reconcile it only after the current-main economy reliability consolidation (#266) and the cumulative computer app-shell integration, so it inherits current transaction-ID/ledger rules and does not overwrite the newer app catalogue.
- Any eventual completion must remain optional and low-pressure, fit Candy's established comfortable background, and avoid daily grind or forced income chores. Add a real player-facing task workflow or otherwise make the described work honest before marking the feature complete.

Decision: retain #211 as a partial prototype/reference, do not count it as Phase 3 exit evidence, and do not blindly merge its stale shared-shell diff. No merge or manual/device test performed; Avi remains the merge decision-maker.


### Phase 0 audit addendum — 27 Dec 2026, parked Android branch CI refresh

- PR #254 exact head f9f3f6ee870c9bb31dd9389416a36d228abffacc now has completed Verify run #52125623358 with every build step successful (dependency install, story/relationship validation, type-check and production build).
- PR #255 exact head 75249c4fce2f2bafbe2529277dacbf1bbf68c844 now has completed Verify run #52125682828 with every build step successful.
- PR #247 exact head cb9b077f06036edb41b35cef9d23249c913b6b5c has no pull_request workflow run because it targets #246, not main. Keep it stacked and parked for Phase 10; do not retarget merely to trigger CI.
- These are isolated branch checks only. They do not change the agreed feature-first order or establish combined integration / Android-device acceptance.

### Phase 0 audit addendum — 27 Dec 2026, remaining design and ownership PRs

A repository-wide open-PR search and focused ancestry review identified the remaining design/ownership items that should not be mistaken for ready runtime features:

- **#217 main-menu visual direction:** documentation-only proposal, still open. The implementation candidate #220 is a separate branch that diverged from the proposal branch (6 commits ahead / 1 behind; its runtime diff is limited to `src/main.ts` and `src/style.css`). Preserve #217 as design history and review #220 as the actual implementation candidate under the already-recorded explicit main-menu-only approval boundary. Do not attempt to merge both branches or treat the proposal PR as a runtime feature.
- **#185 premium-boutique research:** documentation-only proposal, still open. The implementation work originated separately in #186 and is represented by the fresh-main port #262. #185 is not a dependency to merge into runtime; keep its unapproved store details as proposals unless Avi adopts them. The #186 implementation branch diverged from the research branch (18 commits ahead / 1 behind) and changes runtime files plus stale shared roadmap documents, which is why #262 remains the safer current-main candidate.
- **Ownership holds rechecked:** #224 remains Avi-owned story material; #1 remains artwork/environment continuity documentation under the upload/review hold; #153 remains paused audio work and is not reopened by this audit. #205 and #257 are documentation/handoff PRs, not game runtime features.
- The current open-PR inventory contains the already-tracked feature families and these design/ownership items; no additional untracked runtime feature family was found in this pass. This is a repository search result, not proof that every idea in project notes has been implemented.

Decision: keep design proposals as references, review their runtime candidates only in the established phase order, preserve Avi's story/merge authority, and keep art/audio holds intact. No merge, artwork change, audio change, story edit, manual playthrough or Android-device test performed.

### Phase 0 audit addendum — 27 Dec 2026, home graph and resident co-presence dependencies

Focused patch review of #227, #256 and #260 establishes the following integration requirements:

- **#256 expanded grandparents' home** is a clean current-main descendant (5 commits ahead, 0 behind). It adds entrance, dining room and back garden to the existing four-room graph, with reciprocal links and hotspot/pet-room coverage. Retain it as the graph-content foundation.
- **#227 shared room navigation** is diverged from current main (8 ahead, 10 behind) and must be freshly reconciled after #256. Its resolver reads `HOME_ROOMS` directly, so it naturally supports the seven-room registry once ported. However, its current `room-navigation.test.mjs` hard-codes only three living-room exits; update that expectation to include the entrance. Re-run the graph validator and reachability/reciprocal-edge checks against all seven rooms, plus neighbour-home access restrictions. Do not treat the existing #227 branch test as already covering the expanded graph.
- The clean integration order is **#256 graph first, then a fresh-main/current-#256 port of #227 navigation**, followed by combined home/pet/navigation tests. The current #256 test already validates seven rooms and reciprocal connections, but #227's navigation test still encodes the old four-room graph.
- **#260 resident co-presence** is a separate clean current-main descendant (4 commits ahead, 0 behind), changing only `ambient-social.ts`, new `resident-autonomy.ts`, and its test. Its resolver uses `allScheduledPeople` filtered by the existing schedule availability rules, groups only residents marked `around` at one location, excludes ambiguous multi-location residents, and leaves story-conversation eligibility gates in the existing ambient-social layer. The tests cover determinism across all weekly windows, discovery/busy rules, and preservation of story gates. It can be reconciled independently, then integrated with the existing ambient-social/PR #214–#215 lineage without replacing authored story content.
- **Main-menu/settings/progression stack** remains a separate reconciliation unit: #220 diverges from main (6 ahead/14 behind); #225 is based on #220 (16 ahead/14 behind); #226 is a main-based cumulative descendant carrying the menu/settings/developer-tools stack plus character development (42 ahead/14 behind). #225 and #226 both touch the settings/main shell and developer-tools module. Do not combine all three PR diffs blindly: inspect #226 as the cumulative candidate, port its intended feature set onto current main, and ensure the shared developer-tools implementation/tests appear once. Keep the explicit main-menu visual approval boundary and the existing main-menu-only scope; #226 additionally includes attributes, skills, needs and progression, which must be tested as a complete cumulative feature, not inferred from #220/#225 CI.

Decision: keep #256 as the home graph foundation, port #227 after it with its stale exit assertion corrected, and handle #260 as an independent world-simulation integration. Preserve the #220→#225→#226 stack as a single careful reconciliation unit. No merge, manual playthrough or Android-device test performed; Avi remains the merge decision-maker.

### Phase 0 CI refresh — 27 Dec 2026, resident co-presence

- PR #260 exact head `bb02332cacfd7bfaf4509ed920b560200cb77783` has completed Verify run #52128438347 with conclusion `success`. The build job completed successfully through dependency installation, story/relationship validation, and type-check/production build.
- This is an isolated exact-head branch check only; it does not prove combined integration with the ambient-social lineage or manual gameplay. No Android-device test was performed.

### Phone integration source-level follow-up — 27 Dec 2026

A focused review of the actual phone PR patches confirms the following integration contracts and cautions:

- **#230 family calls:** adds the Calls tab and a separate `src/world/video-calls.ts` invitation resolver. Video calls are gated by an explicit recent authored family check-in invitation; they reuse the existing family conversation activity rather than fabricating live/online presence. Keep the authored invitation gate and verify voice/video completion flags and call-screen navigation after the fresh-main port.
- **#233 player-authored messages:** stores outgoing text entries in the existing `state.history` stream through a dedicated `phone-messages` prefix/helper, renders them in the relevant conversation thread and records a journal entry. Preserve the existing authored inbound-message flow; do not imply that an outgoing message automatically creates a reply.
- **#234 neighbourhood feed comments:** stores comments in the same `state.history` stream with a distinct `phone-social` prefix and associates each comment with a feed post ID. Its renderer builds comment lists/forms per post. When integrating with #233, preserve strict prefix parsing so text-message and feed-comment history entries cannot be misread as one another.
- **#238 reminders/calendar:** stores validated reminder records in save-slot `state.flags`, leaves the neighbourhood clock unchanged, and surfaces reminders in the current-week calendar. Its branch also modifies old `docs/CHATGPT-HANDOFF.md` and `docs/DEVELOPMENT-ROADMAP.md`; omit those stale documentation edits and retain this canonical roadmap/handoff. Recheck date mapping around week boundaries, save/load, duplicate IDs and reminder actions in the combined phone branch.
- **Shared integration rule:** all four phone features touch `src/main.ts` and `src/style.css`; #230/#233/#234 are diverged from current main and require fresh-main ports, while #238 is a clean descendant but still requires selective source-only reconciliation. Integrate in the documented order, one at a time, and run phone-specific plus full exact-head verification after each combined slice. Their individual historical CI passes do not prove the combined phone shell works.
- **Review status:** refreshed PR #205 comments and review submissions; no Avi review or approval is present. No merge, combined integration build, manual gameplay or Android-device test performed.

### Computer workspace cross-app audit — 27 Dec 2026

A second source-level pass traced the computer app IDs, launch routes and data stores across #229, #232 and #239–#245:

- **Workspace registry is incomplete by design at its current head:** #244's `WORKSPACE_APPS` only declares Projects, Browser, Files and Notes. Its search data only indexes seeded project tasks, browser articles, read-only reference files and the legacy single note. It cannot yet launch or find the newer tools.
- **Apps that need explicit workspace registration/search routing:** Notebooks (#239), Coastline Mail (#241), Spreadsheets (#242), Learning Centre (#232) and Harbour Days (#237). Projects (#240) and Browser (#229) already map to existing app IDs and should be searchable using their player-created/saved records, not just the original seed data.
- **Files needs an integrated route, not a duplicate app:** #243 extends the existing Files app with player-created folders/documents while preserving the read-only story/reference files. Workspace search should index those player-created files and open the existing Files app with the matching file/folder selected; do not add a second competing Files launcher.
- **Harbour Days dependency:** #245 extends the #237 simulation module and adds a forecast panel derived from the current simulation state. Preserve #237 → #245 as one dependency chain and expose the resulting game through the workspace only after both behaviours are reconciled.
- **Computer shell reconciliation:** #229 and #232 are diverged from current main and need fresh-main ports. #239–#244 are clean descendants but still overlap in `src/main.ts`/ `src/style.css`; #237 is a separate computer-game feature and #245 is stacked on it. Integrate each source slice serially, retaining only one app-ID union, launcher route and render switch.
- **Persistence and cross-app tests required:** notebooks, projects, mail, spreadsheets and personal files each use their own save-flag prefix. The final hub should search the actual saved data, open the correct app/item, preserve selected item state when switching apps, and keep data isolated by save slot. Add tests for every registry ID resolving to a real app, search results opening the correct destination, pin/unpin persistence, and search across both seeded and player-created content.
- **Documentation hygiene:** #239–#243 carry stale `docs/CHATGPT-HANDOFF.md` and `docs/DEVELOPMENT-ROADMAP.md` changes; omit those when reconciling their runtime code. Do not overwrite this execution order or Avi's handoff.
- This was a source/patch audit only. No combined build, in-game computer walkthrough, save migration test or Android-device test was performed. No merge made; Avi approval remains required.

### Embedded game depth and dependency audit — 27 Dec 2026

- **Last Stand (#236 → #246 → #247):** #236 is a real-time offline top-down survival match with eleven AI opponents, loot, weapons, ammunition/reload timing, armour, a shrinking safe zone and win/elimination outcomes. The domain module contains the match simulation; current automated tests cover match setup, movement, firing, reload, loot, zone damage and elimination. #246 adds normalized full-arena tactical radar contacts and safe-zone data. Preserve #236 → #246. #247 is only the Android touch/layout layer and stays parked for Phase 6. The #236 branch is stale/diverged from current main and needs a fresh-main port; #246 must follow that port. The match currently behaves as a session-based game, not a persistent campaign; do not invent a progression system unless the existing design scope calls for it.
- **Harbour Days (#237 → #245):** #237 is a persistent computer management simulation with cash, stock, menu pricing, promotion, customer demand, operating costs, reputation and three purchasable upgrades. Its save state is stored under a dedicated flag prefix and normalized on load. #245 adds a deterministic demand forecast and the latest seven daily reports, including legacy report normalization. Preserve #237 → #245 and expose the completed game through the workspace hub.
- **Depth acceptance:** Harbour Days is currently a compact single-business daily loop. That is a foundation, not yet proof of the roadmap's “substantial computer game” bar. During Phase 5, deepen this same simulation through meaningful multi-day decisions, understandable consequences and durable progress; do not add unrelated mini-games or puzzle/board/card content. Test long-run balance, insufficient-stock/low-cash recovery, upgrade trade-offs, save/reload and report consistency. Keep the scope within Harbour Days rather than starting another game.
- **Verification boundaries:** exact-head CI previously passed on #236 and #237 individually. #246 and #245 are stacked dependents and need verification after their respective fresh-main foundations are reconciled. No combined game integration, long-run balance playtest or Android-device test has been performed. No merge made; Avi approval remains required.

### Phase 0 reconciliation status refresh — 27 Dec 2026

Fresh repository state check:
- Main remains at `c826c4c301bae658492c2b7e5fc8874bf54b4787`.
- The open-PR inventory still contains the tracked feature families; no untracked runtime family surfaced.
- PR #205 has no Avi review submission or inline review comment. No merge approval is present.
- PR #257's current head is `888dc016ff8952d23f897b977e0255416d96d694`; this roadmap branch remains the canonical execution-order record.

Additional branch reconciliation decisions:
- **Character development / main-menu stack (#220 → #225 → #226):** #226 is the cumulative current-main candidate, but it is 42 commits ahead and 14 behind main and overlaps the earlier menu/settings/developer-tools changes. It carries the menu redesign, tabbed settings/developer controls, and a new persisted character-development state with attributes, skills, needs, activity/time advancement and save-version changes. Exact-head Verify run #52094584092 passed all build steps (dependency install, story/relationship validation, type-check/build). Treat that as isolated branch CI only. Do not combine #220, #225 and #226 independently; port/reconcile #226's intended cumulative feature set once against current main, preserve the explicitly approved menu visual direction, and separately review whether every new progression/needs rule fits canon and the comfortable optional life-sim design. Test legacy-save migration, period advancement exactly once, needs recovery, activity rewards and story-mode clock isolation before acceptance.
- **Resident co-presence lineage (#214 → #215):** both older branches are stale/diverged (respectively 5/18 and 7/18 ahead/behind current main). Their intended resolver + ambient-social integration is now represented by fresh-main #260, which is the preferred candidate. Keep #214/#215 as historical references; do not integrate them in addition to #260.
- **Economy reliability lineage (#228, #258, #259):** their intended inventory persistence, malformed inventory identifier rejection and monotonic transaction-ID rollover behaviours are consolidated in fresh-main #266. Keep the older branches as references only; integrating them separately would duplicate or conflict with the consolidated economy slice.
- **Shared room navigation (#227):** exact-head Verify run #52096937615 passed all build steps, but the branch remains 8 ahead/10 behind main and its test encodes the pre-expansion three-exit living-room graph. It is not ready to integrate as-is with #256. Freshly port its resolver after the seven-room #256 foundation and update the expected exits/reachability tests; the isolated historical pass does not cover the combined graph.
- **Menu design/research PRs (#217, #185):** remain documentation-only proposals, not runtime changes. #220/#226 and #262 are runtime candidates; do not merge design/research branches into runtime.
- **Ownership holds:** #224 story remains Avi-owned; #1 art/environment upload hold remains active; #153 audio remains paused. No content from these branches was modified.

Decision: Phase 0 remains in progress because the full current-main integration candidate has not been assembled and the remaining dependencies/overlaps are still awaiting Avi's review. Preserve one fresh-main port per consolidated feature family, retain historical PRs as references, and do not merge without Avi's explicit approval. No combined build, manual playthrough or Android-device test performed.

### Phase 0 exit — 27 Dec 2026

The Phase 0 inventory/reconciliation audit is complete:
- Current main SHA, all open runtime/design/ownership PRs, exact heads, branch ancestry, known exact-head CI and stacked dependencies have been refreshed.
- Consolidated candidates and superseded historical branches are identified (#260 over #214/#215; #266 over #228/#258/#259; #262 over old boutique branches; #261→#263/#264/#265 for public destinations).
- Phone, computer, game, home, economy and presentation overlaps have explicit serial integration rules. No duplicate feature implementation was started.
- All unresolved merge decisions remain with Avi. Phase 0 completion does not mean branches are merged or combined integration has passed.

**Phase 0 exit condition met:** there is now one reliable feature inventory and a documented integration order. Proceed to Phase 1 while preserving the rule that only Avi approves merges.

### Phase 1 start — connected homes baseline audit — 27 Dec 2026

Before changing home code, current-main source and canon were checked:
- The canonical six homes are the grandparents' home plus Ananya, Meera, Devika, Shetty and Nayak. The five neighbour-home blueprints already have distinct household layouts, room access levels, hotspots and room-connection data; preserve their authored descriptions and privacy rules.
- The grandparents' explorer is still a separate four-room implementation on main (living-room, kitchen, veranda, bedroom). Its living room links to all three other rooms; kitchen, veranda and bedroom each link back only to the living room. PR #256 expands this to seven rooms by adding entrance, dining room and back garden with reciprocal graph links.
- PR #227 supplies the shared room-navigation resolver for the grandparents' registry and neighbour-home registry. It is the correct common navigation foundation, but must be freshly reconciled after #256 and its old three-exit test expectation updated for the expanded graph.
- Phase 1 must retain first-person, landscape-first presentation and the existing first-person no-player-portrait rule. Room layouts should remain distinct and grounded in the World/Character Bibles; do not invent art assets or change character artwork during the active upload hold.
- Preserve schedule/invitation/family-only access, resident availability, one-action-per-day rules and existing story flags. Navigation itself must not spend a period; only meaningful room actions may advance time through their owning action handlers.
- The five neighbour homes already have a visit lifecycle and room-level action validation. The outstanding work is the shared connected-room navigation and deeper household simulation, not replacing their registries or visit model.
- Next implementation slice: reconcile the seven-room grandparents' graph (#256) with the shared resolver from #227, then run combined graph reachability, reciprocal-edge, access-control, home-hotspot, pet-room and save/load tests. After that, inspect each of the five neighbour homes for disconnected rooms, inaccessible-but-valid rooms, missing return paths and hotspot actions that currently fall through to generic feedback. Do not rewrite authored dialogue/story content.

**Phase 1 status:** in progress. No home code has been merged; #256/#227 remain unmerged and Avi's review authority is unchanged. No combined home test, manual playthrough or Android-device test is claimed.

### Phase 1 implementation slice — shared room navigation stacked on expanded home — 27 Dec 2026

- Created draft PR #267: https://github.com/candy222006/the-neighbours-remaster/pull/267.
- Branch: `mira/phase1-shared-room-navigation-after-expanded-home`; exact head `44823a9d1feba6c87753354ab89a8c4d96f61439`.
- Base is PR #256's exact branch/head `feature/expanded-grandparents-home` / `9ab6ca07ba774ccc8e5322bcb10d7d56503d7adc`. The new PR is currently ten commits ahead, zero behind its base, and GitHub reports it mergeable. It is intentionally stacked and must not be merged before #256 is approved/integrated.
- Ported #227's shared navigation resolver, neighbour-home movement delegation and explorer wiring onto the expanded seven-room foundation. Existing room definitions and the five neighbour-home content blueprints remain the source of truth; the resolver derives direct exits and checks existing invitation/family-only access rules.
- Updated the living-room exit expectation to include the entrance. Added explicit navigation coverage for kitchen→dining-room and veranda→garden, and confirmed the graph validator checks reciprocal links and reachability across the full registry.
- Updated the neighbour-home visit test harness to load the shared resolver and grandparents' room registry without replacing the existing visit/access lifecycle.
- Historical #227 remains an older reference only; #267 is the fresh stacked candidate. The Verify workflow is configured for PRs targeting `main`, so this PR currently has no pull-request workflow run. Do not retarget it just to trigger CI; verify on the later controlled main-based integration candidate after Avi approves the dependency sequence.
- Source diff review confirms five intended files only: `src/main.ts`, `src/world/neighbour-home-visits.ts`, new `src/world/room-navigation.ts`, `tests/neighbour-home-visits.test.mjs`, and new `tests/room-navigation.test.mjs`.
- No combined build, local automated test execution, manual gameplay or Android-device test has been performed. No merge made; Avi approval remains required.

### Phase 1 source-review correction — shared resolver wired into both home explorers — 27 Dec 2026

Review of the first #267 draft caught a real integration issue before review: the neighbour-home explorer used the shared resolver, but the grandparents' explorer still iterated the old HOME_ROOMS list after its import had been removed. Corrected on #267 by routing grandparents' exits through getRoomNavigationOptions and resolveRoomNavigation as well. Added a source-wiring regression assertion to tests/room-navigation.test.mjs.

- Updated exact head: `2e74f57b043334338d0082d4e264055926affbfc`.
- Static source audit confirms zero remaining HOME_ROOMS references in src/main.ts, three getRoomNavigationOptions references and two resolveRoomNavigation references (imports plus both navigation flows). The old direct HOME_ROOMS filter is gone.
- PR #267 remains a five-file stacked change based on #256, reports mergeable, and has no PR workflow run because its base is not main. No local automated test execution, combined build, manual playthrough or Android-device test is claimed.
- The correction uses the same resolver for both the grandparents' seven-room explorer and all five neighbour-home explorers; the registries remain the only room-content sources.

### Phase 1 home-action feedback correction — 27 Dec 2026

A further source audit found that the shared neighbour-home action fallback constructed gerunds by appending `ing` to the action ID. This produced the misspelling “siting” for `sit` and generic feedback that ignored the selected hotspot. Corrected on PR #267: sit now produces natural “settle in” feedback; help and play receive explicit action-specific fallback wording tied to the selected hotspot. Authored hotspot responses still take precedence, and the existing time-cost rule remains unchanged (talk/sit/help/play advance one period; look/browse do not).

- Added regression assertions in `tests/story.test.mjs` for natural sit/help/play fallback wording, removal of the broken suffix construction, and the exact one-period time-cost rule (talk/sit/help/play only).
- Updated PR #267 exact head: `0fe232354e1dcf08406ccebad89edcc4406f5aa9`.
- PR remains mergeable and stacked on #256. No workflow run is available for its non-main base. No automated test execution, combined build, manual playthrough or Android-device test is claimed.


### Phase 1 shared-movement audit correction — 27 Dec 2026

A deeper source audit of the stacked #267 branch found that `neighbour-home-visits.ts` imported the shared resolver but its movement handler still repeated the old connection/access checks locally. This meant the rendered navigation and visit movement could drift apart in later changes. Corrected the handler to call `resolveRoomNavigation` directly and return the resolver's exact failure reason; successful movement changes only the room ID and preserves the rest of the visit snapshot.

- Added an exhaustive parity test covering every authored doorway in all five neighbour homes under guest, invited and family-access contexts. The test compares `moveWithinNeighbourHome` with `resolveRoomNavigation` and checks that failed moves preserve the current room and successful moves do not alter day/action state.
- Existing `validateNeighbourHomes()` coverage already checks every neighbour-home graph for unique rooms/hotspots, valid reciprocal edges, arrival-room reachability and authored hotspot/action integrity. The grandparents graph validator covers the equivalent reciprocal/reachability/hotspot checks for all seven rooms.
- Updated #267 exact head: `b420e260bdef14d1aafeca2e17f89bbebb45db75`. GitHub reports the stacked PR open, draft and mergeable; #256 remains open/draft and has no Avi review. #267 remains ten commits ahead/zero behind #256's branch.
- PR #267 still has no PR workflow run because its base is not `main`. No local test execution, combined build, manual playthrough or Android-device test is claimed. No merge made; Avi approval remains required.


### Phase 1 home-visit persistence audit — 27 Dec 2026

The next pass confirmed the two authored pets (Bhoora and Malli) belong only to the grandparents' household and have deterministic routines in valid existing rooms; no pet/story content changes were needed. The existing pet tests cover identities, routines across all four periods, deterministic co-presence and optional interactions.

A real save-state gap was found in neighbour-home visits: a visit had a save-friendly snapshot helper, but the main save/load path never used it. Leaving/reloading mid-visit therefore discarded the current household room and in-visit daily action history. Corrected on #267:

- Save slots now persist the active visit snapshot as an optional save field, preserving compatibility with older saves.
- Restore validates the saved home, room, current world day, current world location and invitation/family access before reopening the visit. Invalid or stale snapshots safely fall back to no active visit.
- Room transitions save after the transition; continuing/loading a valid free-roam save reopens the home exploration panel in the saved room.
- If a meaningful action advances the world into a new day, the active visit's day index and daily action keys reset together, so the next day's actions are available and the snapshot remains restorable.
- Added unit coverage for valid restoration, action-history retention, wrong-day/malformed snapshots and invitation-only room access, plus source-level save/load wiring assertions.

Latest #267 exact head: `c6076a0fb1e285d8202b3e18562c75ad109bb706` (22 commits ahead/0 behind #256, six changed files, GitHub reports mergeable). Starting a fresh game also clears any transient in-memory neighbour visit before writing the new save. PR remains draft and stacked on #256. No Avi review/approval, CI run, local test/build, manual playthrough or Android-device test is claimed. No merge made.


### Phase 1 resident-availability and access-test correction — 27 Dec 2026

A further pass checked the interaction between resident schedules and an already-open home visit. Entry correctly requires a household resident to be available, but a visit can span multiple in-game periods because meaningful actions advance time. The conversation/door-answer handler previously did not re-check presence, so a player could advance the clock and then start a conversation or knock after the household had left. Added a preflight check for at least one resident with `around` status before recording either action; looking/browsing and other room-only activities remain available. Added a source-level regression assertion that the check happens before the action is committed.

Also corrected an invalid restore-test fixture discovered during review: Ananya's study is family-only and not directly connected to the arrival room; the invitation-only test now traverses the actual doorway chain into her invitation-access kitchen and verifies restore fails without the invitation and succeeds with it. This fixes the test setup, not the access policy.

Latest #267 head: `b93dd5d9efbeaebc92eb729427ad8f141e2b3f7a` (24 commits ahead/0 behind #256, six files, draft/open/mergeable according to GitHub). No Avi review, CI run, local test/build, manual playthrough, Android-device test or merge claimed.


### Phase 1 household schedule coverage — 27 Dec 2026

Added an integration-level regression test that reads the actual home-to-location/resident mapping and checks it against the daily schedule. It verifies all five authored neighbour homes map to real home definitions and each has at least one period in the free-roam week (week two, day indices 7–13) when one of its mapped residents is actually `around`, with progression gates supplied where required. This guards against a home becoming permanently unvisitable because a location, resident ID, or prerequisite flag drifts out of sync.

Latest #267 exact head: `a2396b0e8c0d499c02bb3ebe6a4df71ddde489e0` (27 commits ahead/0 behind #256, seven files, open/draft/mergeable). New schedule test and resident-action guard are committed; tests are authored but not executed. No Avi review, CI run, local build, manual playthrough, Android-device test or merge claimed.


### Phase 1 visit-history and save-snapshot hardening — 27 Dec 2026

A save-data audit found two resilience gaps. Restored completed-action keys were previously accepted as arbitrary strings (subject only to a length cap), meaning malformed or edited save data could mark unrelated/nonexistent actions as already completed. Restore now builds the valid action-key set from the authored household hotspots and accepts only exact keys for the saved day/home/room/hotspot/action combinations. Day and visit counters are also checked as safe integers.

Visit numbering previously used the count of retained visit-history flags. Because save normalization keeps a bounded recent flag list, older rows can eventually be trimmed and the count can fall, producing repeated visit numbers. Added a helper that derives the next number from the highest valid numeric suffix retained for that household; unrelated households and malformed suffixes are ignored. Added regression tests for tampered action history and sparse/trimmed visit histories.

Latest #267 head: `9a51e5040a633443b0114c2ac5e5e90d58b8dfbc` (30 commits ahead/0 behind #256, seven files, open/draft/mergeable). Changes are committed and source-wiring checks were performed; authored tests have not been executed. No CI, local build, manual playthrough, Android-device test or merge claimed.


### Verification refresh — #267 exact dependency count

Post-commit compare against #256's branch reports #267 at 31 commits ahead and 0 behind (the prior 30-ahead figure in the preceding note was stale by one commit after the final numeric-regex correction). Exact feature head remains `9a51e5040a633443b0114c2ac5e5e90d58b8dfbc`; seven changed files; draft/open/mergeable; no Avi review. No tests/build/CI/manual/device validation or merge claimed.


### Phase 1 visit-entry regression and activity-content alignment — 27 Dec 2026

A follow-up source audit caught a runtime regression from the visit-number helper refactor: the entry flow still referenced the removed local `visitPrefix` variable when recording a successful visit. Replaced it with the explicit household-scoped key `neighbour-home-visit:<homeId>:<visitNumber>` and added a source-level regression assertion for the helper call, key construction and absence of the stale identifier. This is an important entry-path correction; it has been committed but not executed in a running game.

The same content audit found two household activities that contradicted the project's no-puzzle/board/card-game direction. The Shetty home now uses Kabir's wooden-block building activity instead of board games and half-finished puzzles. The Nayak home now offers a shared paper-model craft instead of board-game play. Existing stable hotspot IDs/story-memory keys were retained to avoid save compatibility breakage; only player-facing content changed. Added a content regression test across all neighbour-home descriptions, labels and authored responses.

Latest #267 exact head: `691666ec0470fa5c5dab6ab732f3b78d3537adc1`; 35 commits ahead / 0 behind #256; eight files; open/draft/mergeable. PR description and changed-file list refreshed. #256 and #267 review lists remain empty. Tests are authored but not executed; no CI, build, manual playthrough, Android-device test or merge claimed.


### Phase 1 home-visit dismissal lifecycle coverage — 27 Dec 2026

Audited all ordinary dismissal routes for the neighbour-home exploration modal. The close controls, backdrop click and Escape-key handler all call the shared leave routine while a neighbour visit is active. The leave routine clears the active visit, returns the world location to the lane, closes the panel and saves the cleared state. This behaviour was already implemented correctly; added tests/neighbour-home-lifecycle.test.mjs to protect all three dismissal routes and the clear-before-save ordering from future UI regressions.

Latest #267 head: 13405aca683a30acfb9f655e06207c54ff61c533; 36 commits ahead / 0 behind #256; nine changed files; open/draft/mergeable. #256 and #267 review lists remain empty. The new regression test is authored but has not been executed. No CI, local build, manual playthrough, Android-device test or merge claimed.

### Phase 1 normalized invitation-state restore correction — 27 Dec 2026

A deeper save-normalization audit found that active neighbour-home restore derived invitation access from the raw candidate.flags array, while the loaded game state separately deduplicates and caps flags before retaining them. If an invitation flag fell outside the retained set, the first restore could temporarily reopen an invitation-only room; the next save/reload would then reject it because the flag was no longer present. Restore now derives invitation access from the normalized state.flags that the game actually keeps. Added a lifecycle regression assertion that prevents reintroducing the raw-flag lookup.

- #267 exact new commits: a7d4e5f59e4c2e6c94d45f6f11a07cdbdcdf0a1a (runtime fix) and f659232ce419a1db983bf5f263d7c434790ab91a (test).
- Compare against #256 exact head 9ab6ca07ba774ccc8e5322bcb10d7d56503d7adc: 38 commits ahead / 0 behind; nine changed files.
- Source review confirms the restored access check now reads state.flags. The new test is authored but has not been executed. No CI, local build, manual playthrough, Android-device test or merge claimed. #256 and #267 remain awaiting Avi's review; no merge made.


### Phase 1 home-content policy clarification — 27 Dec 2026

A full-text pass across all five neighbour-home registries and the grandparents' home found no explicit board-game, card-game or puzzle references. It did uncover one ambiguous family shelf description in Ananya's home that offered an unspecified "game" from a shelf. To avoid leaving room for a board-game interpretation, the shelf is now explicitly a storybook/drawing/craft area; its stable hotspot ID and story-memory flag remain unchanged for save compatibility. Strengthened the neighbour-home content regression test to reject the old ambiguous shelf wording and require the craft wording. The separate outdoor garden activity remains a physical group game, not a board/card/puzzle activity.

- #267 content commit: `b98b2cd7634c7059b914a50522193dfee2048659`.
- #267 regression-test commit: `8982caa21af80346189515c94d1980d91c09baa8`.
- Both home registries were scanned; no explicit board-game/card-game/puzzle terms remain in authored home content.
- This is source inspection and authored regression coverage only. The Node test suite, CI, build, manual playthrough and Android-device test have not been run. No merge made.


**Comparison refresh after the content commits:** PR #267 is now exactly 40 commits ahead / 0 behind #256 (not 38); the exact head is `8982caa21af80346189515c94d1980d91c09baa8`. The changed-file list remains the same nine files. The earlier 38-ahead figure was accurate before the two latest content/test commits and is superseded by this refreshed comparison.


### Phase 1 visit-history high-water persistence — 27 Dec 2026

The save-normalization audit found that neighbour-home visit numbers were derived only from retained visit-history flags. The save loader caps flags at 500 entries and currently retains the first 500, so a later household visit flag can be absent after reload. Counting or scanning retained history alone could then reuse an old visit number. Added a separate save-backed high-water counter for each of the five neighbour households. Fresh saves initialise all counters; older saves reconstruct the best available value from retained flags; malformed, negative, unsafe and unknown values normalize safely; each successful entry updates only that household's counter. This is additive within save version 11 and does not require a migration that discards existing slots.

- Runtime commits: `daedf8965921e75cc6aaa490fcb4b561dca3e7c4`, `7f722e1bc9dfad0d91733f24409e3ad11ccaea99`, `df621e0caea0cd27bf734e82e49276d4c1c7c8c0`.
- Regression coverage: `acf844b99fe855c2e144fc67c2fca0f8b642c261`, `4d9fe4a99d872b667782b2d5b133d479cf9c6638`.
- Current #267 head: `4d9fe4a99d872b667782b2d5b133d479cf9c6638`; 45 commits ahead / 0 behind #256; nine changed files; open/draft/mergeable.
- Exact-head pull-request workflow query returned no run because #267 remains stacked on #256. Tests are authored but not executed. No local test suite, build, manual playthrough, Android-device test or merge is claimed.


### Phase 1 invitation persistence beyond the bounded save flags — 27 Dec 2026

A further save/load audit found that a valid neighbour-home invitation could be lost when its flag appeared after the general 500-entry save-flag retention window. This could make an invitation-only room inaccessible after reload even though the player had already been invited. Added a narrow retention helper that preserves only the five authored home-invited:<homeId> flags alongside the existing first 500 retained flags. Unknown invitation IDs remain rejected; the general save-flag retention policy and unrelated story-flag ordering are unchanged. Restore continues to derive access from the normalized flags actually retained in state.

- Runtime commits: 23f26527f7260212f2d01d3281eb70803e49e014 (valid invitation retention helper) and 0bd51337230b4b719adb5d1a2a3ddbf2b63e6ea5 (save restore integration).
- Regression commits: f1ee36998c45083d2edd9d13c85ac05fe4184037 (unit coverage for valid/unknown invitations and invitation-only room restore) and 726a2b3734bd35c057269b7d2c00ea9e98fe39a5 (restore-path source assertion).
- Latest #267 exact head: 726a2b3734bd35c057269b7d2c00ea9e98fe39a5; 49 commits ahead / 0 behind #256; nine changed files; open/draft/mergeable.
- Source inspection confirms the save loader passes the original sanitized flags through the narrow invitation-retention helper before migration and derives restored room access from state.flags. Regression tests are authored but not executed. No exact-head PR workflow, local test run, build, manual playthrough, Android-device test or merge is claimed. Avi remains the merge decision-maker; no review/approval has been requested while she rests.


### Phase 1 save-cap follow-up — preserve household memories and current-day action limits — 27 Dec 2026

A follow-up review of the same bounded-flags edge case found that preserving invitations alone was not enough: current-day neighbour-home action flags could also fall beyond the first 500 retained flags, allowing an already-used daily action to become available again after reload. Expanded the narrow retention helper to preserve only registry-authored household state: valid invitation flags, first-visit flags, authored hotspot memory flags, and valid action keys for the restored in-game day. It rejects unknown homes, unknown action keys and action flags from other days. The existing first-500 ordering/cap for unrelated flags is unchanged.

- Runtime commits: a2960d8e8427a830ff35211c7ed916c4a5a679d8 (registry-validated critical-flag helper) and 04754c12ce5086d279e7ecfd626d3b853647dc1b (day-aware save-restore integration).
- Regression commits: 7987e3c443eafc79ba0a34931fe3b098ea5a7c70 (valid/invalid invitation, authored memory and current-day action-key coverage), 9153c6be8f00cadbea6c21a920768b518f973160 (initial source assertion) and 11bc61695331426657b6ace26aa7647767765b19 (corrected assertion escaping).
- Latest #267 exact head: 11bc61695331426657b6ace26aa7647767765b19; 55 commits ahead / 0 behind #256; nine changed files; open/draft/mergeable.
- Source inspection confirms restore supplies the normalized world day to the helper and derives invitation access from the resulting state.flags. Tests are authored but not executed. No exact-head PR workflow, local test run, build, manual playthrough, Android-device test or merge is claimed.


### Phase 1 visit-counter overflow hardening — 27 Dec 2026

A final pass over the per-household visit high-water counter found a boundary case: a syntactically valid saved counter at JavaScript's maximum safe integer could overflow when incremented, creating an invalid visit number that the active-visit restore validator would later reject. Visit creation and next-number calculation now saturate at the maximum safe integer; malformed direct inputs normalize safely instead of overflowing. This is a defensive save-integrity fix, not a gameplay progression change.

- Runtime commit: b5ac3a888acfcb9bbfd36b1160ab113953a664b0.
- Regression commit: 51138bc51e83faf6b72171cf7c2c495062d5fb6e.
- Latest #267 exact head: 51138bc51e83faf6b72171cf7c2c495062d5fb6e; 57 commits ahead / 0 behind #256; nine changed files; open/draft/mergeable.
- Source inspection confirms both next-number calculation and visit creation keep the stored value within the safe-integer range. Regression tests are authored but not executed. No exact-head PR workflow, local test run, build, manual playthrough, Android-device test or merge is claimed.


### Phase 1 grandparents' home inspection persistence — 27 Dec 2026

The save-cap audit was extended to the original grandparents' home, not just the five neighbour homes. Its one-time `home-inspected:<roomId>:<hotspotId>` records were also subject to the general 500-flag cap; losing one could make a previously inspected hotspot look new again and add duplicate journal/history entries after reload. Added a registry-backed retention helper that preserves only flags for authored grandparents' hotspots that actually offer the `inspect` action. Unknown room/hotspot combinations remain rejected. Save restoration now composes this with the neighbour-home critical-state retention while keeping the first 500 unrelated flags unchanged.

- Runtime commits: c28650dde618bf62a886ce095dd117ecf5be6122 (registry-backed helper) and 04f3ac78c264f1b38be6edbe99e1423fb59ef413 (restore integration).
- Regression commits: f1e7cea95997aba39506386b3a20d9107bd1ee94 (valid/invalid inspection flag coverage) and ed909f41fb4502781b90a6abc8f1f5a1c5173df5 (save-restore wiring assertion).
- Latest #267 exact head: ed909f41fb4502781b90a6abc8f1f5a1c5173df5; 61 commits ahead / 0 behind #256; ten changed files; open/draft/mergeable.
- Source inspection confirms only authored inspect-capable grandparents' hotspots are retained and the restore path composes both home registries. Tests are authored but not executed. No exact-head PR workflow, local test run, build, manual playthrough, Android-device test or merge is claimed.


### Phase 1 active-visit counter reconciliation for older saves — 27 Dec 2026

Save compatibility review found that an older save can contain a valid active neighbour-home visit snapshot but lack the newer per-household high-water counter. If its visit-history flag had also fallen outside the old 500-flag retention window, the next visit could reuse a previous number. After the saved visit passes snapshot validation, access checks and saved-location matching, restore now raises that household's normalized high-water counter to at least the active visit's number. Invalid or inaccessible snapshots cannot influence the counter.

- Runtime commit: c15cb6b29829dcdf83db6d39278859251435024f.
- Regression commit: 7c07f9246db2804b4f07565d98fbc318d679c680.
- Latest #267 exact head: 7c07f9246db2804b4f07565d98fbc318d679c680; 63 commits ahead / 0 behind #256; ten changed files; open/draft/mergeable.
- Source inspection confirms reconciliation happens only after active visit validation and location matching. Tests are authored but not executed. No exact-head PR workflow, local test run, build, manual playthrough, Android-device test or merge is claimed.


### Phase 1 cross-midnight visit lifecycle coverage — 27 Dec 2026

Reviewed the in-home action clock against the visit snapshot lifecycle. The runtime already advances an active visit's day index when a time-costing action crosses into the next in-game day and clears only that visit's completed-action ledger, allowing the same activity again on the new day while keeping the save snapshot aligned with the world day. Added a focused source regression assertion for this rollover ordering so future changes cannot silently leave an old-day snapshot active. No runtime change was needed.

- Regression commit: 9274269e39f807eed0ac65eea8ccb3a1bdac8205.
- Latest #267 exact head: 9274269e39f807eed0ac65eea8ccb3a1bdac8205; 64 commits ahead / 0 behind #256; ten changed files; open/draft/mergeable.
- The behavior is source-inspected and the regression test is authored but not executed. No exact-head PR workflow, local test run, build, manual playthrough, Android-device test or merge is claimed.


### Phase 1 character-arc time advance while inside a neighbour home — 27 Dec 2026

The cross-midnight audit found one bypass in an otherwise-correct rollover path: completing a character-arc choice advanced free-roam time directly, even when the player had an active neighbour-home visit. If that choice crossed midnight, the visit snapshot could retain yesterday's day index and be rejected on reload; its daily action ledger would also remain stale. Centralized active-visit-aware time advancement and routed both home actions and character-arc completion through it. The helper advances world time normally, and only when the day changes does it update the active visit day and clear that visit's daily completed-action ledger.

- Runtime commit: 899ac7b28f3dce646212f51edb41315764333ec6.
- Regression commit: fcfb7fdd3e2dfc2380eff07ca92bb99055aca630.
- Latest #267 exact head: fcfb7fdd3e2dfc2380eff07ca92bb99055aca630; 66 commits ahead / 0 behind #256; ten changed files; open/draft/mergeable.
- Source inspection confirms home actions and character-arc completion share the day-sync helper. Tests are authored but not executed. No exact-head PR workflow, local test run, build, manual playthrough, Android-device test or merge is claimed.


### Overall roadmap progress snapshot — 28 Dec 2026

**Overall completion: approximately 16% (coarse phase-weighted estimate).** This uses equal weight for the eleven numbered phases: Phase 0 is complete (1.0 phase-equivalent), and Phase 1 is estimated at approximately 75% (0.75 phase-equivalent), giving 1.75 / 11 = 15.9%, rounded to 16%. This is a planning estimate, not a count of merged or independently verified features. Phase 1 remains incomplete until all six-home acceptance criteria are satisfied and the dependency stack is reviewed and integrated by Avi.

- Phase 0: complete.
- Phase 1: active; #267 remains a draft stacked on #256.
- Phases 2–10: not started; preserve the fixed execution order.
- Current #267 head: `fcfb7fdd3e2dfc2380eff07ca92bb99055aca630`; 66 commits ahead / 0 behind #256; ten changed files.
- #267 tests are authored but not executed. No exact-head CI, local build, manual playthrough or Android-device test is claimed.
- No merge or review request was made; Avi remains the merge decision-maker.

Recalculate this estimate whenever a phase reaches a documented acceptance milestone. Do not count authored-but-unexecuted tests or unmerged work as verified completion.


### Phase 1 six-home directory integrity coverage — 28 Dec 2026

The Phase 1 audit found that the canonical six-principal-house directory already had a validator for duplicate house IDs, duplicate resident ownership, missing residents and invalid interior links, but the navigation regression suite did not call it directly. Added a regression test that validates all six authored house IDs, checks each has residents, and confirms each neighbour-home entry resolves to the matching household schedule key.

- Regression commit: 14dcba1d5e4d09a8fb97ace13957fe97aaf9fa7f.
- Latest #267 exact head: 14dcba1d5e4d09a8fb97ace13957fe97aaf9fa7f; 67 commits ahead / 0 behind #256; ten changed files; open/draft/mergeable.
- This is an authored regression test only. It has not been executed. No exact-head CI, local build, manual playthrough, Android-device test or merge is claimed.
- Overall roadmap estimate remains approximately 16%; this test addition does not change phase acceptance or verified completion.


### Phase 1 resident-directory to schedule parity — 28 Dec 2026

Extended the six-home registry regression check to compare each neighbour home's canonical resident IDs against the runtime `NEIGHBOUR_HOME_LOCATIONS` schedule mapping. This catches a subtle cross-registry drift where the home directory and visit-availability system could disagree about who belongs to a household even though both registries are individually valid.

- Regression commits: `14dcba1d5e4d09a8fb97ace13957fe97aaf9fa7f` (six-home directory validation) and `ac29e87cbc08917f03df086fa6e91e3afbda75f3` (resident schedule parity assertion).
- Latest #267 exact head: `ac29e87cbc08917f03df086fa6e91e3afbda75f3`; 68 commits ahead / 0 behind #256; ten changed files; open/draft/mergeable.
- Test is authored but not executed. No exact-head CI, local build, manual playthrough, Android-device test or merge is claimed.
- Overall roadmap estimate remains approximately 16%; this is additional acceptance coverage, not a completed Phase 1 milestone.


### Phase 1 six-home schedule parity regression hardening — 28 Dec 2026

Continued the cross-registry audit after adding the initial six-home directory test. The first version of the source-text check used over-escaped matching and a fragile resident-list parser; these were corrected before treating the coverage as ready for review. The test now reads `src/main.ts` into lines, locates the explicit `NEIGHBOUR_HOME_LOCATIONS` block, parses each authored resident list, asserts the complete ordered set of five neighbour-home schedule entries, and compares each schedule resident list with its canonical principal-house record. This remains source-level regression coverage, not executed verification.

- Regression commits: `14dcba1d5e4d09a8fb97ace13957fe97aaf9fa7f`, `ac29e87cbc08917f03df086fa6e91e3afbda75f3`, `534c3aceb43687f2766a88d49f7c603340d7a713`, `eb7df653d224a7751412ab50f589d512727c10a6`, `eadb0ab3c0cb09af5cff14715798eed2e3f90819`, `04ffdbd11b201ff82bb9f1d1a0c626dfbb4928a1`, `50a1902ab29f42d1eeb58e6809373ccf87e00953`.
- Latest #267 exact head: `50a1902ab29f42d1eeb58e6809373ccf87e00953`; 73 commits ahead / 0 behind #256; ten changed files; open/draft/mergeable.
- Test remains authored but not executed. No exact-head CI, local build, manual playthrough, Android-device test or merge is claimed.
- Overall roadmap completion remains approximately 16%; Phase 1 acceptance is not complete.


### Progress accounting reset — deliverable-weighted scorecard — 28 Dec 2026

The previous equal-phase estimate (16%) hid progress inside Phase 1 and was too coarse. Replace it going forward with a fixed 100-point roadmap budget weighted by phase scope, then score each phase's explicit acceptance bullets. This is a planning index, not elapsed time or a claim that code is merged.

**Scoring rules**

- Each phase has a fixed share of 100 points; the shares below sum to 100 and remain fixed so the bar cannot be inflated by changing weights mid-project.
- Acceptance bullets within a phase share that phase's weight equally.
- Each bullet earns 0 when not implemented; 0.5 when an implementation candidate exists and has been source-audited but is awaiting executed verification/integration; 0.75 after relevant automated checks pass on the exact candidate; 1.0 only after Avi-approved integration and the applicable acceptance evidence is complete.
- Authored-but-unexecuted tests alone earn no points. A source-inspected implementation may earn only the half-credit stage. Manual/device evidence is required only where the acceptance item actually requires it; no device-testing credit is awarded during Phases 1–9.
- The displayed overall percentage is the sum of earned points, rounded to the nearest whole percent. Phase weights are not changed to make the bar move faster.

| Phase | Weight | Acceptance bullets | Current earned points | Current status |
|---|---:|---:|---:|---|
| 0 — Reconcile project state | 5 | 5 | 5.00 | Complete audit and inventory |
| 1 — Homes and interiors | 20 | 7 | 20.00 | All seven acceptance bullets integrated on current main and exact-head Verify passed |
| 2 — Shared world simulation | 10 | 6 | 10.00 | All six acceptance bullets integrated on current main and exact-head Verify passed |
| 3 — Public places and economy | 10 | 7 | 9.29 | Five bullets integrated; repeat-visit/event-hours and outdoor-imprint retention candidates passed exact-head Verify and await Avi review/integration |
| 4 — Phone | 10 | 6 | 0.00 | Not started in execution order |
| 5 — Computer and computer games | 10 | 6 | 0.00 | Not started in execution order |
| 6 — Activities and progression | 8 | 6 | 0.00 | Not started in execution order |
| 7 — Story integration | 8 | 6 | 0.00 | Not started in execution order; narrative remains Avi-owned |
| 8 — Presentation and audio | 7 | 6 | 0.00 | Not started in execution order |
| 9 — Whole-game acceptance | 7 | 6 | 0.00 | Not started |
| 10 — Android optimization and device acceptance | 5 | 15 | 0.00 | Deferred until the final phase |
| **Total** | **100** | **76** | **44.29** | **44%** |

Phase 1's seven bullets now receive full credit: PR #157, #256 and #268 are integrated on current main; the six-home room registries, shared direct-doorway resolver, privacy/access checks, schedule-aware resident actions, bounded save/restore state, and journal/memory hooks are present with focused regression coverage. Current main at 973dd4ccb005f84ddb4eb9048e0f192420af852a passed exact-head Verify run #52665448136. This is automated acceptance evidence, not a manual playthrough or Android-device test.

**Current score: 44.29/100 = 44%.** Phase 0 earns 5/5, Phase 1 earns 20/20, Phase 2 earns 10/10, and Phase 3 earns 9.29/10. Phase 3 bullets 2 and 3 each remain at 0.75 pending Avi-approved integration of their exact-head-passing draft candidates. Phases 4–10 remain at zero until their turn. Recompute after each meaningful evidence change without counting the same work twice.

- Phase 0: 5/5 points.
- Phase 1: 20/20 points (seven acceptance bullets × full integration/acceptance credit).
- Phase 2: 10/10 points (six acceptance bullets × full integration/acceptance credit).
- Phase 3: 9.29/10 points (five bullets at full credit; repeat-visit/event-hours and outdoor-imprint retention bullets at 0.75 pending integration).
- Phases 4–10: 0 points until their turn in the fixed execution order.
- Latest #267 candidate at this snapshot: `63f9adf27ab2f98b6ac10b4ae74d70b8e4562ec2`, 74 commits ahead / 0 behind #256, ten changed files; open/draft. Tests authored but not executed; no build, manual playthrough, Android-device test or merge claimed.


### Phase 1 grandparents' resident schedule coverage — 28 Dec 2026

The six-home directory parity check covered the five neighbour homes because they use the dedicated `NEIGHBOUR_HOME_LOCATIONS` mapping. A separate audit found the grandparents' household is scheduled through the shared weekly resident schedule at the `home` location, so it needed its own availability assertion rather than being silently skipped by the neighbour-home registry check. Added coverage that loads the real daily-loop module and checks each canonical grandparent resident (Ajja and Ajji) has at least one `around` period at home during free-roam week two (day indices 7–13).

- Regression commit: `63f9adf27ab2f98b6ac10b4ae74d70b8e4562ec2`.
- Source-level inspection of the schedule found multiple home/around entries for both residents. The test is authored but not executed; this source check does not claim the Node test suite passed.
- Latest #267 exact head: `63f9adf27ab2f98b6ac10b4ae74d70b8e4562ec2`; 74 commits ahead / 0 behind #256; ten changed files; open/draft.
- The deliverable-weighted overall roadmap score remains 15%; adding unexecuted regression coverage does not earn verification credit.


---

## Avi's execution correction and Phase 1 revalidation — 30 Dec 2026

Avi's latest direction on PR #257 supersedes the historical Phase 1 candidate snapshots above. The ten-phase structure and ownership boundaries remain approved. The earliest-incomplete-phase rule remains mandatory; refresh current main, open PRs, branch heads and exact-head CI before each slice. Do not treat a stale branch or an authored test as integrated evidence.

### Current repository baseline and home-branch reconciliation

- **Current main:** 973dd4ccb005f84ddb4eb9048e0f192420af852a.
- **PR #157:** merged as 2a451a8591b46cce14cb5f28373ab1239aac3b60.
- **PR #256:** merged as 52dce6f92dbd75f24c3495c99b6ab5daaa1534a0; grandparents' home has seven connected rooms, including entrance, dining room and garden.
- **PR #268:** merged as 35f3a1750a5ea116c37327bc6e81cdfcae4e3cca; this is the current-main integration of shared room navigation, access enforcement, active neighbour-home visit lifecycle, save/restore, resident-dependent actions and regression coverage.
- **PR #267:** closed without merging. Its latest head was 95934cc3571b01e685034541434ee0e4679a611e; the branch compares as diverged from current main (133 commits ahead / 277 behind) and must not be revived or used as a base.

### PR #267 useful-behaviour reconciliation result

A read-only comparison of the closed #267 branch against current main, including its file list and relevant source/test patches, found no remaining Phase 1 runtime slice that needs to be ported:

- Shared direct-room navigation and room graph validation are present in src/world/room-navigation.ts and tests/room-navigation.test.mjs.
- Neighbour-home visit snapshots, household visit high-water counters, normalized invitation access, critical-flag retention, resident requirements, action timing and day rollover are present in src/world/neighbour-home-visits.ts, src/main.ts, and the neighbour-home lifecycle/visit tests.
- Grandparents' home inspection and plant-care persistence, contextual room actions, keepsake/inventory descriptions and the seven-room graph are present in src/world/home-rooms.ts and tests/home-rooms.test.mjs.
- Six-home identity, resident schedule parity, direct-doorway access, and distinct room/activity signatures are covered by the current room-navigation and neighbour-home test suites.
- The #267 pet-room type/test additions are already identical to current main. Its three new-room CSS selectors for entrance, dining room and garden are also present in current src/style.css.
- The no-board/card/puzzle constraint is protected by the current neighbour-home regression test; the authored Shetty building activity and Nayak craft activity remain non-board activities.

Therefore, no fresh port from #267 is justified. Its unique useful work is already represented on current main; its stale branch remains closed.

### Phase 1 acceptance and scorecard

All seven Phase 1 acceptance bullets are satisfied on current main:

1. Connected-neighbour-interiors foundation and dependencies reconciled (#157 and #268 merged).
2. Shared direct-doorway movement, reciprocal room graphs, access/invitation/family-only rules and registry validation integrated across the six homes.
3. Distinct authored room layouts and meaningful household hotspots/interactions retained across the six homes.
4. Grandparents' home expansion integrated (#256 merged).
5. Hotspot actions enforce resident presence, named-resident requirements, privacy, schedules and correct time costs; failed actions do not consume time or mutate state.
6. Active visits, visit numbering, daily action limits, inspections, plant care and relevant household state survive save/load and bounded flag retention.
7. Successful household actions connect to the existing journal/memory mechanisms without Mira editing authored story or dialogue.

**Approval record:** GitHub shows PRs #157, #256 and #268 were merged by the project owner account, candy222006. The review API contains no separate submitted review records for those PRs; this report does not claim an independent Avi review submission.

**Exact verification:** current main at 973dd4ccb005f84ddb4eb9048e0f192420af852a passed Verify run #52665448136. The build job completed story-graph lint, asset-manifest validation, story/relationship validation, TypeScript checking, production build and production-bundle isolation. The current-main Pages build/deploy run #52665448087 also succeeded. This is automated evidence only; no manual playthrough or Android-device acceptance is claimed.

**Updated score:** Phase 0 = 5/5; Phase 1 = 20/20; Phase 2 = 10/10; Phase 3 = 9.29/10; total = **44.29/100 (44%)**. Phases 4–10 remain 0 until their turn. No weight or bullet count changed.

### Phase 2 revalidation — shared world simulation complete

- **PR #260** merged as 6e7595675fba03a3259a057e9d6a86b36fbfd51b: deterministic resident co-presence feeds ambient-social eligibility.
- **PR #284** merged as 42701f397cc2d4292b66b119d99aeac9fc98dea9: day-index-aware schedule resolution, shared world-time finalization, off-screen social-window materialization, public-business hours parity, invitation → My Plans → calendar → activity → completion → journal consistency, and shared save-calendar reconciliation. Its exact-head Verify passed on 6fcb1ec2eab054009e6a6b0e00ab759aee9d790c (559 tests, story/relationship validation, TypeScript and production build).
- **PR #285** merged as d3bd88897207dc064a1c06d80df1b94814bec283: social-memory save validation uses the canonical town registry; its exact-head Verify passed on 1cf67913de5dff9a8dc61014a68d903cd9e690c8.
- Current main 973dd4ccb005f84ddb4eb9048e0f192420af852a passed Verify #52665448136. Focused current-main coverage includes objectives-daily-activity, resident-autonomy, ambient-social, resident-activity-ledger, social-memory, offscreen-social-window and save-slots.
- The six Phase 2 acceptance bullets are satisfied on current main. No manual playthrough or Android-device acceptance is claimed.

### Phase 3 current-main audit — six acceptance bullets integrated, one pending

The earlier public-place branches #261–#266 and the older #211 freelance prototype are closed without merging. Do not revive those branches. Their useful feature areas are represented by later current-main slices, including #347, #349–#356 and #362–#364. Current main contains the boutique, barber, boathouse, mall, market basket, daypart pricing, staff availability, crowds, outdoor activity loops, cooking with purchased pantry ingredients and the interactive freelance task workflow. Relevant current-main modules and regression suites include bakery, barber-shop, boating, cafe, clothing-store, freelance-work, mall, market, outdoor-activity-loop, pharmacy, public-place-crowds, public-place-visits, ravi-store-stock and tea-stall-stock.

- Phase 3 bullets 1, 4, 5, 6 and 7 are integrated on current main and covered by the relevant module/UI regression suites. The current-main Verify run #52665448136 passed.
- Bullet 2 (repeat-visit behaviour, stock/restocking, opening hours, regulars, crowds and callbacks) has a remaining festival/retention acceptance slice. Existing regular hours, stock, crowds and callbacks are on main, but festival-specific extended hours and robust save retention of public-place visit counters/callback markers are not yet integrated.
- Bullet 3 (outdoor destinations and interactions) has an outstanding save-retention acceptance slice: current main records six location-specific outdoor observations, but those flags are not yet preserved beyond the generic 500-flag cap. Draft PR #419 adds bounded retention and exact-head Verify passed.
- The six current-main-based draft candidates below address the remaining Phase 3 acceptance slices. All six are based on main SHA 973dd4ccb005f84ddb4eb9048e0f192420af852a, are open/draft/mergeable, and passed exact-head Verify. They remain unmerged for Avi's review. No submitted reviews or inline review threads are present on #415–#420 at the latest refresh.



### Phase 3 active draft candidates — review in a controlled sequence

These are Phase 3 public-place/event consistency slices, not Phase 6 work. Their branch names retain the earlier phase6- prefix from the initial misclassification; treat those names as historical identifiers only. They are current-main-based and passed exact-head Verify; do not merge them. Avi retains final review and merge authority.

- **#415 — festival-specific public-place opening hours**; branch mira/phase6-festival-opening-hours-2026-12-30; exact head 844c47fbc0e0329c308114aa0851af31de52e992; Verify #52775414216 passed. Changes main.ts, calendar.ts, daily-loop.ts and public-place-hours tests. The Monsoon Welcome Market receives its authored evening extension, and the shared availability wrapper applies it consistently to map labels, map entry, daily-life navigation and festival entry.
- **#416 — public-place visit-history save retention**; branch mira/phase6-public-place-visit-save-retention-2026-12-30; exact head 8ca83dc2186532d83c85476247a448d09a01c835; Verify #52777272947 passed. Preserves bounded valid visit counts, latest visit keys and callback markers beyond the generic 500-flag cap. Changes main.ts, public-place-visits.ts and save-recovery/visit tests.
- **#417 — festival registry integrity**; branch mira/phase6-festival-registry-integrity-2026-12-30; exact head 8d950f49b475d120c914821a165ee13d3ecf03ab; Verify #52777993671 passed. Test-only checks stable unique festival IDs, valid dates, unique dates, registered destinations and valid optional extended periods.
- **#418 — festival attendance/choice save recovery**; branch mira/phase6-festival-save-recovery-2026-12-30; exact head 8cf1314f54bd5d6a3d32b3c21d1550b4bdf4dda4; Verify #52778567609 passed. Test-only proof that festival attendance and choice flags survive the generic save cap and the live restore path invokes the existing festival retention helper.

- **#419 — outdoor observation save retention**; branch mira/phase3-outdoor-observation-save-retention-2026-12-30; exact head d4b9062e5a3a8cb822f99c3da3abcaef25bff52c; Verify #52792699610 passed. Preserves all six known outdoor observation flags beyond the generic save cap, rejects malformed/unknown markers and deduplicates them. Changes src/world/outdoor-interactions.ts, src/main.ts, tests/outdoor-interactions.test.mjs, tests/neighbour-home-lifecycle.test.mjs, tests/phone-computer-cross-system.test.mjs and tests/phone-outbox.test.mjs.
- **#420 — complete public-place activity visit accounting**; branch mira/phase3-public-place-activity-visit-accounting-2026-12-30; exact head 32c0eea882df7e1fac2c5b869d0dd714be75f909; Verify #52801487830 passed (879 tests, 0 failures; graph lint, asset manifest, story/relationship validation, TypeScript, production build and bundle isolation). Adds the missing activity-to-destination mappings for all in-place daily activities (including all three boathouse trips) and records boat-trip visits only after successful payment. Changes src/main.ts and tests/public-place-visits.test.mjs. Does not overlap the save-retention candidate files.

**Overlap and order:** #415 and #416 both touch src/main.ts; #416 and #419 both touch src/main.ts plus the neighbour-home lifecycle / phone restore-source tests; #416 and #418 both touch tests/phase6-save-recovery.test.mjs. Review/reconcile serially. Recommended review sequence: #415 → #417 → #420 → #416 → #418 → #419, rerunning full Verify on each final combined candidate after Avi approves the preceding integration. #420 is independent of the save-retention file overlaps and can be reviewed before those save-retention slices. No branch is to be merged by Mira.

### Next phase

Phase 1 and Phase 2 exit criteria are met on current main. Phase 3 is active. Continue with the six current-main-based draft candidates above in this controlled review sequence: #415 → #417 → #420 → #416 → #418 → #419. All six currently have passing exact-head Verify runs but no Avi review/approval; do not merge or independently integrate them. While awaiting review, no distinct non-overlapping Phase 3 implementation slice has been identified: the remaining acceptance gaps are represented by these candidates, and further work in their shared files would duplicate or conflict with pending review. Do not revive #261–#266 or #211. Avi retains all review and merge authority.

### Phase 3 Job 11 — exact-head handoff (30 December 2026)

- **Outcome:** completed public-place activity-to-visit mapping for all daily activities performed inside registered public destinations, including all three paid boathouse trips. Failed purchases do not create visits; existing same-period deduplication remains intact.
- **PR / branch / exact SHA:** [PR #420](https://github.com/candy222006/the-neighbours-remaster/pull/420), `mira/phase3-public-place-activity-visit-accounting-2026-12-30`, `32c0eea882df7e1fac2c5b869d0dd714be75f909`.
- **Files:** `src/main.ts`, `tests/public-place-visits.test.mjs`.
- **Verification:** Verify run #52801487830 passed on that exact SHA: 879 tests passed, 0 failed; story graph lint, runtime asset manifest, story/relationship validation, TypeScript, production build and production-bundle isolation passed.
- **Not claimed:** no manual gameplay or physical-device acceptance.
- **Remaining blocker / owner:** Avi's review and approval; Avi retains all merge authority. PR #420 remains open, draft and unmerged.
- **Next action:** the six remaining Phase 3 candidate slices are already represented by #415 → #417 → #420 → #416 → #418 → #419. Their exact-head Verify runs pass, but no submitted Avi reviews are present. No distinct, non-overlapping Phase 3 implementation remains in the current approved scope; wait for Avi's review rather than duplicate work or advance to Phase 4.


### Phase 3 Job 12 — reviewed candidates reconciled into one verified integration PR (30 December 2026)

- **Outcome:** After Avi reviewed all six candidates and reported no blocking correctness findings, Candy authorized a combined integration branch. Applied #415 → #417 → #420 → #416 → #418 → #419, preserving the event-hours and registry changes, public-place activity accounting, public-place visit retention, festival save-recovery coverage, and outdoor-observation retention. Reconciled the restore chain as player-message retention → public-place visit retention → outdoor-observation retention, with the final result assigned to `state.flags`. Combined overlapping test assertions rather than replacing them.
- **PR / branch / exact SHA:** [Draft PR #422](https://github.com/candy222006/the-neighbours-remaster/pull/422), `mira/phase3-combined-integration-2026-12-30`, exact head `ce1ddb739b1f154f188b2afa5fade9c5b1c29353`; base `main` at `973dd4ccb005f84ddb4eb9048e0f192420af852a`.
- **Files:** 13 changed files. The six source PRs (#415–#420) remain open, draft, unmerged and untouched.
- **Verification:** Exact-head Verify run [#52814278524](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52814278524) passed: 886/886 tests, 0 failures; story graph lint, runtime asset manifest, story/relationship validation, TypeScript/type-check, production build and production-bundle isolation all passed. Initial run #52813501526 exposed two test-composition issues; both were corrected before the passing run.
- **Not claimed:** no manual gameplay, visual, Android or physical-device acceptance.
- **Remaining blocker / owner:** Avi's review of combined PR #422 and her approval/merge decision. PR #422 remains draft and unmerged; Mira will not approve or merge it. Phase 3 score remains 44.29/100 until approved integration reaches main.
- **Next action:** Avi reviews PR #422. Address any concrete review feedback within the approved technical scope, rerun exact-head verification, and wait for Avi's integration decision. Phase 4 remains gated; do not advance it early.

**Current Phase 3 status supersedes the earlier Job 11 waiting note above:** all six source candidates have now been reviewed and serially reconciled into verified draft PR #422. The current wait is for Avi's review of the combined result, not the six original reviews.
