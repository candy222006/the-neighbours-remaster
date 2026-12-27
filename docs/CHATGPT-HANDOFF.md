## Current handoff override — 27 December 2026 (Chapters Six and Seven first drafts)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (draft).
- **New screenplay:** `docs/CHAPTER-6-SCRIPT.md` — first-pass Chapter Six, 1 December 2026–31 January 2027, 16 scenes. The grandparents reconsider a small year-end outing tradition; the chapter preserves differing memories, individual routines and varied holiday observance without assuming a single cultural/religious programme.
- **New screenplay:** `docs/CHAPTER-7-SCRIPT.md` — first-pass campaign close, 1 February–30 April 2027, 18 scenes. It gives the ensemble continuing choices and closes on Candy choosing an ordinary rhythm without forcing a move, career, romance, family ultimatum or permanent commitment. Free-roam continues after the authored ending.
- **Campaign writing status:** First-pass screenplays now exist for Chapters Three through Seven. Chapters One and Two retain their existing scripts and implementation status. This means the seven-chapter campaign has a forward draft to consolidate; it does **not** mean the campaign is approved, integrated, complete, playable end-to-end or proven to meet the eight-hour target.
- **Status:** Documentation-only first drafts; no runtime implementation, tests, playthrough, Android-device validation or playtime result claimed.
- **Next:** Treat the complete campaign draft as the new working foundation. Conduct one consolidated structural/continuity pass, then route accessibility and pacing, then runtime implementation. Do not resume piecemeal polishing while major structural questions can be handled together.

---

## Current handoff override — 27 December 2026 (Chapter Five first draft)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (draft).
- **New screenplay:** `docs/CHAPTER-5-SCRIPT.md` — first-pass Chapter Five, 1 October–30 November 2026, 20 scenes across two in-game months.
- **Central thread:** The Chapter Two shared-square trial has become ordinary. Residents review what is and is not working, then hold a modest optional open afternoon. The scene adapts to actual Chapter Two outcomes and variable attendance; it is not a new event feature or large festival.
- **Ensemble threads:** Deepa/Ajji plant-sharing boundaries; Kiran's maintenance-versus-repair distinction; Devika's limited agreement help; Isha's readable notice; Meera's consent-aware documentation choice; Tara/Rohan's optional contribution; Kabir's independent model-town play; Ananya's drop-in invitation.
- **Continuity protections:** Chapter Two outcome variants remain authoritative. No optional scene creates false attendance, consent, promises, or task ownership. No resident becomes permanent organiser, technician, lawyer, photographer or caretaker. Isha/Tara remain friendship-only.
- **Status:** Documentation-only first draft; not locked canon, not implemented, no tests or playthrough claimed.
- **Production order remains:** write forward through the remaining campaign; consolidate continuity, route accessibility, pacing and dialogue polish after the full campaign exists.

---

## Current handoff override — 27 December 2026 (Chapter Four first draft)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (draft).
- **New screenplay:** `docs/CHAPTER-4-SCRIPT.md` — first-pass Chapter Four, 3 August–27 September 2026, 18 scenes across eight in-game weeks.
- **Central thread:** Lakshmi and Nandini visit the grandparents in pieces rather than as one perfect family programme. The chapter explores time, routines, family closeness and ordinary adjustment without inventing crisis or estrangement.
- **Ensemble threads:** Ananya's work/family boundary; Meera's narrower paid assignment and protected personal time; Devika's professional capacity; Deepa/Kavitha's disagreement over a school-community activity; Tara's and Rohan's independent commitments; Ajja's choice to keep time for himself.
- **Continuity protections:** Lakshmi/Nandini's existing five-stage optional call arcs remain separate and are not reset or auto-completed. No scene assumes Candy attended a missed optional conversation. Raghav and Arjun remain supporting presences. No new locations, NPCs, features, flags or runtime behaviour are introduced.
- **Status:** Documentation-only first draft; not locked canon, not implemented, no tests or playthrough claimed.
- **Production order remains:** write forward through the remaining campaign; consolidate continuity, route accessibility, pacing and dialogue polish after the full campaign exists.

---

## Current handoff override — 27 December 2026 (campaign-first writing begins)

- **Main baseline:** `fd8ce2e42c7b029e559d5731cb2904135cd0f39f`; latest main push verification run #52090408121 completed successfully.
- **Branch:** `story/chapter-three-first-draft`.
- **User direction:** write the complete campaign before spending time polishing earlier chapters scene by scene. Keep updates to meaningful milestones; do not send routine progress messages.
- **Campaign target:** at least **8 hours of main-story playtime on a normal complete playthrough**, excluding free-roam, exploration, shopping, everyday activities, travel/idle time and other non-story play. This is a campaign-wide minimum, not a claim about current content. The earlier Chapter Two 5–6-hour planning target remains recorded separately; neither duration is verified.
- **Production change:** continue writing forward through the campaign. Defer broad continuity, pacing, route-accessibility, voice, Kannada-English and dialogue-polish passes until the full campaign draft exists. Fix only structural/canon-breaking issues immediately.
- **New screenplay:** `docs/CHAPTER-3-SCRIPT.md` — first-pass Chapter Three screenplay, 29 June–26 July 2026. It centres on Meera's monsoon town photo essay and interweaves independent work threads for Ananya, Devika, Isha, Rohan and Tara, with supporting scenes for the grandparents and Kiran. It reuses established locations and does not require new features or named NPCs.
- **Boundaries:** screenplay is not locked canon, runtime implementation or schedule/flag contract. No tests or playthrough are claimed for this documentation-only draft.
- **Next:** keep writing the remaining campaign chapters and their central character arcs; after the complete story exists, perform the consolidated continuity and pacing pass, then translate approved scenes into runtime.

---

## Current handoff override — 27 December 2026 (C2-14 knowledge-gated close wording)

- **Audit finding:** runtime `src/story/chapter-two-close.ts` correctly requires both a meeting flag and supporting personal-arc/choice knowledge before adding Meera, Devika or Ananya reflections. The C2-14 script wording could be read as adding those reflections after a meeting alone.
- **Change:** clarified the Chapter Two script so each closing reflection requires the corresponding supporting flag; the existing `tests/chapter-two-date-boundary-close.test.mjs` already guards the no-support and supported cases.
- **Scope:** documentation-only correction to `docs/CHAPTER-2-SCRIPT.md`; no runtime dialogue/canon change.
- **Verification:** exact-head CI pending on PR #219; the existing mainline date-boundary close test covers this knowledge boundary. No manual playthrough or Android-device test claimed.

## Current handoff override — 27 December 2026 (Meera callback alternate-window continuity)

- **Branch:** `story/meera-callback-cross-window-once`, based on main `7385c567ac6085898e28c0d3a58e002a53781f06`.
- **Audit finding:** Meera's C2-13 callback is intentionally available at either Saturday-evening tea or Sunday-morning green path. Existing tests proved both windows are reachable and that the callback is one-shot at the selected window, but did not prove completion at one window suppresses the other.
- **Change:** added an integrated-resolver regression that runs both visit orders, verifies Meera is actually around at both windows, and confirms `c2-13-meera-complete` prevents a second appearance.
- **Scope:** test-only change to `tests/chapter-two-callbacks.test.mjs`; no runtime, dialogue or canon changes.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** run exact-head CI, then continue the Chapter Two route/knowledge/pacing audit.

## Current handoff override — 27 December 2026 (C2-13 one-shot resolver coverage merged)

- **PR:** #216 merged to main as `a41668c13d92e13af59e63d070c5a6237d533840`.
- **Audit gap:** the six C2-13 callback completion flags were covered in callback-level tests, but the integrated character-event resolver did not explicitly prove they stay closed on revisits.
- **Coverage added:** Meera, Tara, Rohan, Kabir, Deepa and Devika are each tested at their authored day/location/period after their own completion flag; the resolver must return no event.
- **Scope:** test-only addition to `tests/chapter-two-callbacks.test.mjs` plus handoff documentation. No runtime or dialogue changes.
- **Verification:** exact-head CI run #52085205543 passed on `bc90e3f6f3716392345daac3d76744cace794605`; merged. No manual playthrough or Android-device test claimed.
- **Next:** continue Chapter Two narrative route, knowledge-boundary and pacing review. UI redesign is a separate Mira-owned workstream; Avi remains story-only.

## Current handoff override — 27 December 2026 (story department split and family continuity audit)

- **Main baseline for this story branch:** `a994b1934ddb00215f08665b550e4759fbc64263`.
- **Department ownership:** Avi owns story/narrative development. Mira leads features and non-story development. Feature proposals with narrative consequences should be brought to Avi through GitHub for an independent story decision. Candy is not the messenger. This does not resume paused audio PR #153.
- **Active story PR #187:** [Keep Candy's family present through Week One](https://github.com/candy222006/the-neighbours-remaster/pull/187), branch `story/week-one-family-continuity`.
- **Finding:** the mainline already has a save-independent daily family check-in system: Amma and Nandini each send a distinct message every day through the first six weeks, with optional replies, family phone threads, notifications and direct calls. Do not duplicate those messages in scripted Chapter One scenes.
- **Narrative change:** Monday's first-night closing narration acknowledges the incoming check-ins and makes clear Candy can reply later; the existing Friday individual calls and Sunday group video call remain optional.
- **Files:** `src/story/chapter-1.ts`, `tests/story.test.mjs`, `docs/CHAPTER-1-SCRIPT.md`, and this handoff. No new phone feature or save-state behaviour is added.
- **Verification:** exact-head CI run #52075640130 passed on `498efe383ce1257518f1f34d3d041ccf5bd9d2f2` (story/relationship validation, TypeScript check and production build). No manual playthrough or device test is claimed.
- **Next story work:** continue the Chapter One and Chapter Two route/continuity audit. Chapter Two's 14 map beats are implemented, but its full branch-combination, knowledge-boundary and pacing review remains outstanding; the 5–6-hour target is not measured.
- **Other active work:** premium boutique PR #186 remains a separate feature track under Mira's department. Grandparents' pets and ambient social systems are already merged on main. Audio PR #153 remains paused; camera/cinematic overhaul and Android packaging remain deferred.

---

## Current handoff override — 27 December 2026 (wardrobe and Mitra Garments merged)

- **Main baseline:** `7e3274736a718bda108d596d59305c0aa8365825`.
- **Wardrobe foundation:** PR #183 merged as `8be25cc826476ee719b52c18300f5ad47ec014dc`. `src/world/wardrobe.ts` holds save-backed ownership/equipped state and six complete outfit descriptions. Three are starter-owned; three are shop unlocks. The bedroom wardrobe hotspot remains first-person and descriptive, with no player avatar or unapproved outfit art. Changing clothes is free.
- **Save migration:** schema and slot namespace are v11. v10, v9 and v8 slot keys copy forward in priority order without overwriting existing v11 slots. Legacy saves without wardrobe state receive safe defaults.
- **Everyday clothing shop:** PR #184 merged as `7e3274736a718bda108d596d59305c0aa8365825`. Mitra Garments is a discoverable enterable neighbourhood business. It sells three complete sets for ₹299, ₹449 and ₹599. Purchases use the existing wallet and transaction ledger and add ownership to the wardrobe; they do not auto-equip, create consumable inventory items or consume another world period. First discovery costs one period; later map visits respect opening hours and existing public-place visit tracking.
- **Ambient join regression:** PR #180 is merged to main as `ce79707d8a18c4e57da90daa83b2c1c68e102c88`; exact-head CI passed in #52071985157 and post-merge main CI passed in #52072233616. The change hardens one-shot completion flags and next-day availability; it does not add autonomous ambient dialogue.
- **Verification:** wardrobe exact-head CI #52071942575 passed. Mitra Garments exact-head CI #52072807186 and #52072847824 passed story/relationship validation, TypeScript checks and production build. Post-merge main run #52073278943 was queued when this handoff was written. No manual playthrough or Android-device test is claimed.
- **Next implementation:** premium boutique, reusing the same outfit ownership and wallet contract. Gym progression and hotel booking remain deferred; Mira's research recommendations are not automatic canon. Audio PR #153 remains paused; camera/cinematic overhaul and Android packaging remain deferred.
- **Assets:** no new character art was generated or integrated. Existing character-art hold remains lifted for supplied assets, but the broader art/cinematic overhaul is still deferred.

## Current handoff override — 27 December 2026 (ambient conversation join regression in review)

- **Latest merged main:** grandparents' pets v1 PR #178 merged as `5014a862b0c7fa5d5ddfeebb055dd91333c8a7bc`. Post-merge push CI #52070780754 passed.
- **Active PR #180:** [Test one-shot ambient conversation joining](https://github.com/candy222006/the-neighbours-remaster/pull/180), branch `test/ambient-social-join-once-v2`, based on current main `19b44fd49b90985286a85869b9bebe90a5db3088`. Exact-head workflow #52071023749 was queued when recorded; do not claim it passed yet.
- **Scope:** `src/world/ambient-social.ts` exports a pure join-availability predicate; `src/world/personal-activities.ts` centralises idempotent selected/completion flag application; `src/main.ts` uses those helpers in daily-place and market UI and the existing generic activity completion flow; `tests/ambient-social.test.mjs` verifies a completed join hides for that day, flags are not duplicated, and a later day's join remains available.
- **Boundaries:** no dialogue, relationship, journal, time-cost, save-schema or economy behavior change intended. No manual playthrough or device test claimed.
- **Mira:** assigned a separate research/design-only brief for wardrobe/clothing management, affordable and premium clothing shops, gym and hotel on an isolated branch/PR. She must avoid runtime files, assets, audio, `docs/CHATGPT-HANDOFF.md` and `docs/DEVELOPMENT-ROADMAP.md`; label all new names/prices/ownership/fitness rules as proposals. Coordination remains through repository comments.
- **Next:** inspect PR #180 exact-head CI, fix any failures, merge only when green and mergeable, then refresh post-merge main CI. Continue the next living-world slice after that. Audio PR #153 remains paused; cinematic/art overhaul and Android packaging remain deferred.

## Current handoff override — 27 December 2026 (grandparents' pets v1 merged)

- **Latest merged main:** PR #178, “Add the grandparents' dog and cat,” merged as `5014a862b0c7fa5d5ddfeebb055dd91333c8a7bc`. Branch `world/grandparents-pets-v1` was 11 commits ahead of and not behind main at merge.
- **Canon:** Bhoora (adult male Indian indie dog; sandy-brown, affectionate and steady, especially fond of Ajja) and Malli (adult female Indian domestic short-haired cat; charcoal tabby, independent and observant) live at Srinivasa and Saraswathi Rao's home. See `docs/PET-CANON.md`.
- **Runtime:** `src/world/pets/{types,registry,behavior}.ts` defines authored four-period routines and a pure deterministic room-presence resolver. `src/main.ts` adds accessible pet name/activity markers and optional interactions to the grandparents' four-room explorer; `src/style.css` styles them.
- **Boundaries:** Interactions are repeatable, optional and free; no care meters, chores, neglect penalties, pet relationship graph, continuous simulation, background timers, save-schema changes or effects on human relationships/story/economy/inventory/journal. No pet artwork was supplied or generated; name/activity markers are temporary presentation until Candy supplies or approves pet art.
- **Tests/CI:** Exact-head GitHub Actions run #52069866132 passed on `96129a38b3fe384b1c727d1c2e95cdcf5cca3043`. Merge succeeded. A post-merge main workflow run had not appeared at handoff time. No manual playthrough or Android/desktop device test is claimed.
- **Next:** continue living-world work with a bounded end-to-end regression test for one-shot ambient conversation joining, then expand NPC routine/topic continuity. Mira has an isolated research/design-only brief in the repository for wardrobe/clothing management, affordable and premium clothing shops, gym and hotel; no runtime/shared-file changes are authorised for that brief. Mira was asked for a read-only pet review before merge; Avi completed source review and merged after exact-head CI passed. Keep audio PR #153 paused; defer cinematic/art overhaul and Android packaging.

## Current handoff override — 27 December 2026 (grandparents pets v1 in review)

- **Main baseline:** `15310dd9f8b1df1003b62ceb8141c4ebba77fa51`; post-merge CI for the NPC social-memory docs is green. PR #176 remains merged.
- **Active branch:** `world/grandparents-pets-v1`, based on that main baseline. The user approved both a dog and a cat for the paternal grandparents' home and delegated their identities/design choices.
- **Pet canon:** Bhoora, adult male Indian indie dog (sandy-brown, pale chest, darker muzzle, one softly folded ear; affectionate and steady, especially fond of Ajja); Malli, adult female Indian domestic short-haired cat (charcoal tabby, pale chin, white socks, amber eyes; independent, observant and quietly curious). Full canon: `docs/PET-CANON.md`, linked from `docs/CHARACTER-BIBLE.md`.
- **Runtime:** new `src/world/pets/types.ts`, `registry.ts`, `behavior.ts`; `src/main.ts` renders deterministic pet markers and optional interactions in the grandparents' four-room explorer; `src/style.css` styles the markers. No pet art was supplied or generated.
- **Behaviour:** authored four-period routines for Bhoora and Malli. They are resolved only when Candy opens a home room. Optional interactions are repeatable and do not advance time or alter relationships, story, economy, inventory, journal or saves. No care meters, chores, punishment, continuous simulation or background processing.
- **Tests:** `tests/pets.test.mjs` covers canon, room/time routines, determinism, single-room presence, optional responses and integration boundaries.
- **Research:** `docs/PET-SIMULATION-RESEARCH.md` now records the user's approved household choice and the implementation boundary.
- **Verification:** PR has not yet been opened and exact-head CI has not run. No test/build/device success is claimed until CI reports it. No manual playthrough or Android/desktop device test claimed.
- **Next:** inspect exact branch diff, open a draft PR, run CI, fix any failures, and request Mira's read-only review through GitHub. Keep pet art integration deferred until Candy supplies or approves assets. Keep audio PR #153 paused; camera/cinematic overhaul deferred.

## Current handoff override — 27 December 2026 (NPC social memory v1 merged)

- **Latest merged main:** `c58394b44a5fbb190ec272be5d416879de200bbc`; PR #176 merged.
- **Runtime files:** `src/world/social-memory.ts` (new), `src/world/ambient-social.ts`, `src/main.ts`, `src/world/save-slots.ts` (new); tests `tests/social-memory.test.mjs` and `tests/save-slots.test.mjs` (new), plus save-version compatibility assertions updated in existing tests.
- **Feature:** a separate, bounded participant-only NPC social-memory ledger. Free-roam daily-life rendering materialises eligible ambient group conversations for the current world window across market, grandparents' home, square and Corner Café, even when Candy is elsewhere. Stable event IDs make recording idempotent. Follow-up exchanges may refer to recent topics only when every current participant was part of the earlier conversation and its explicit audience. Callbacks expire after 14 in-game days; the ledger is capped at 120 records.
- **Save:** version 10; v9 and v8 slot-key prefixes copy forward in priority order without overwriting an existing v10 slot. Old saves without `socialMemories` load an empty ledger. The NPC ledger remains separate from player `MemoryBook`, relationships, story flags, journal and economy.
- **Boundaries:** no private fact propagation, no general gossip, no NPC numeric relationship graph, no continuous simulation, no pet runtime or invented pet canon.
- **Verification:** exact-head PR CI #52068809003 passed story/relationship validation, TypeScript checking and production build. Post-merge main CI #52068969617 was still running at the time of this handoff. No manual playthrough or Android/desktop device test claimed.
- **Review:** Mira's read-only review found no blocking issue. Her day-14/day-15, same-day ordering and runtime save-slot migration hardening suggestions were added and tested.
- **Pet research:** Mira's documentation-only pet-simulation research brief merged in PR #165. It intentionally defines no pet identity, species, owner, household placement or pet artwork. Do not implement player-facing pets until those creative decisions are approved.
- **Next:** continue the living-world roadmap with another bounded, schedule-grounded autonomous-life slice. Keep pet runtime separate until pet canon is approved. Audio PR #153 remains paused and unmerged; camera work and full cinematic/art overhaul remain deferred.

## Current handoff override — 27 December 2026 (ambient social Phase 2 merged)

- **Latest merged main:** `e30ce41adca25a19cac0e2ee1bc559648722e340`. PR #174 adds deterministic NPC-to-NPC conversations for Ajja/Ajji at home, Meera/Devika/Ananya at the square after the shared-space trial and Chapter Two close, and Tara/Isha/Rohan at Corner Café on Wednesday evenings after Chapter Two close.
- **Ambient interaction:** overhearing is free. Joining opens a one-shot time-costed personal event, records a journal entry, and does not change relationship statistics. The market exchange also has a join action. The resolver is deterministic and schedule-grounded; it does not add persistent NPC-NPC memories, a second relationship graph, continuous simulation or pet entities.
- **Schedule integration:** Tara and Isha have post-close Wednesday-evening café routines alongside Rohan's existing café schedule. Rohan's Saturday-evening Nayak-home routine and the week-three C2-13 callback window remain unchanged.
- **Existing one-to-one social interaction:** the daily “spend a few minutes” interaction already supports Candy chatting with Rohan and other available residents; do not duplicate it.
- **Verification:** exact-head PR CI #52030339600 passed all 403 tests, story/relationship validation, TypeScript checking and production build. A separate post-merge main CI run was not returned when checked. No manual playthrough or Android device test claimed.
- **Coordination:** Avi posted the active file ownership and review request through PR #153. Mira's pet-research document remains independent; PR #153 audio work remains paused.
- **Next:** continue the broader living-world work with explicit NPC social memory as a separately designed slice. Pet simulation remains a separate follow-on; do not invent pet identity or artwork.

## Current handoff override — 27 December 2026 (all Chapter Two callbacks integrated)

- **Latest merged main:** `3ebcab0adfc553948e5506c6f0186980f40e09b3`. PR #172 adds integrated-resolver reachability tests for all six C2-13 callbacks, including both Meera windows, and verifies they cannot reopen after the chapter close. Exact-head CI #52028226757 passed all 399 tests, story/relationship validation, TypeScript checking and production build.
- **Shared-space route coverage:** PR #170 adds integrated-resolver tests for C2-01 and C2-12 at their authored Saturday-afternoon square windows, including resident presence. Exact-head CI #52027864910 passed all 397 tests.
- **C2-13 closure:** PR #169 restricts callbacks to world week three, Saturday evening through Sunday evening, and blocks them once `chapter-two-complete` is set. Missed callbacks remain offscreen. Exact-head CI #52027606236 passed all 395 tests.
- **C2-14:** merged in PR #167. It triggers after world day index 20 (Monday 29 June 2026), uses a non-NPC personal journal event, conditionally reflects the shared-space trial and named character notes, and does not advance time a second time. Exact-head CI #52027132219 passed all 395 tests.
- **Chapter Two runtime:** all 14 scene-map beats (C2-01 through C2-14) are implemented on `main`. Integrated resolver reachability is now tested for the shared-space stages and all six C2-13 callbacks; individual scene tests cover C2-02 through C2-11; C2-14 has date-boundary and no-extra-time tests. The full branch-combination, pacing and knowledge-boundary audit remains in progress. Do not claim the approved 5–6-hour target is measured or the chapter fully verified by a manual playthrough.
- **Ambient social Phase 1:** merged in PR #163. The stateless Ramesh/Leela morning market exchange uses their existing schedule and has no story, relationship, journal, economy, stock or save side effects. Later pair/group simulation should follow the research brief and be implemented in isolated slices.
- **Mira collaboration:** Mira's living-world social simulation brief merged in PR #161. Her pet-simulation research brief remains open in PR #165 on `research/pet-simulation-design`; Avi requested a correction because the existing character/NPC art hold has been lifted, while no pet-specific artwork or identity has been supplied/approved. PR #165 also needs its base refreshed to current `main`. Do not invent pet identity, species, owner, home or art. PR #153 audio work remains paused and unmerged. Continue coordination through repository comments/docs.
- **Next:** continue the Chapter Two branch-combination, pacing, knowledge-boundary and optional-scene recovery audit. Then choose the next living-world simulation slice.
- **Deferred:** camera staging, full character-art integration/cinematic overhaul, pet runtime implementation and Android packaging. No interim playthrough; the first full player experience remains reserved for the completed Android build.

## Current handoff override — 27 December 2026 (Chapter Two route audit)

- **Latest merged main:** `2ed9357deecab6588c1fcfc1b640757f986e5c80`. PR #170 added integrated-resolver reachability coverage for C2-01 and C2-12. Exact-head CI #52027864910 passed all 397 tests, story/relationship validation, TypeScript checking and production build.
- **C2-13 closure hardening:** PR #169 merged the week-three-only callback window and `chapter-two-complete` guard. Missed C2-13 callbacks remain offscreen after the date-boundary close and cannot reappear in week four. Exact-head CI #52027606236 passed all 395 tests, story/relationship validation, TypeScript checking and production build.
- **C2-14:** merged in PR #167. It triggers after world day index 20 (Monday 29 June 2026), uses a non-NPC personal journal event, conditionally reflects the shared-space trial and named character notes, and does not advance time a second time. Exact-head CI #52027132219 passed all 395 tests.
- **Chapter Two runtime:** all 14 scene-map beats (C2-01 through C2-14) are implemented on `main`. The integrated resolver now has explicit reachability tests for both shared-space stages; the other scenes have their own schedule, priority, recovery and callback tests. The full route/pacing/knowledge audit is still in progress. Do not claim the approved 5–6-hour target is measured or the chapter fully verified by a manual playthrough.
- **Ambient social Phase 1:** merged in PR #163. The stateless Ramesh/Leela morning market exchange uses their existing schedule and has no story, relationship, journal, economy, stock or save side effects. Later pair/group simulation should follow the research brief and be implemented in isolated slices.
- **Mira collaboration:** Mira's living-world social simulation brief merged in PR #161. Her pet-simulation research brief remains open in PR #165 on `research/pet-simulation-design`; Avi requested a correction because the existing character/NPC art hold has been lifted, while no pet-specific artwork or identity has been supplied/approved. PR #165 also needs its base refreshed to current `main`. Do not invent pet identity, species, owner, home or art. PR #153 audio work remains paused and unmerged. Continue coordination through repository comments/docs.
- **Next:** continue the Chapter Two route-by-route audit, focusing on schedule collisions, arc priority, knowledge boundaries and optional-scene recovery. Then choose the next living-world simulation slice.
- **Deferred:** camera staging, full character-art integration/cinematic overhaul, pet runtime implementation and Android packaging. No interim playthrough; the first full player experience remains reserved for the completed Android build.

## Current handoff override — 27 December 2026 (C2-13 window closure hardening)

- **Latest merged main at branch start:** `12b078656e3cac6e82ab57d3f0e745e9ea028ab4`. PR #167 merged the C2-14 date-boundary close. Exact-head CI #52027132219 passed all 395 tests, story/relationship validation, TypeScript checking and production build. No separate post-merge main CI run was observed.
- **Current branch:** `fix/c2-13-callback-window-close`. A route audit found C2-13 only checked `week >= 3`, so its week-three callbacks could reappear on later Saturdays/Sundays after the chapter closed. The resolver now requires `week === 3` and returns null once `chapter-two-complete` is set. Regression tests cover week four and the completed-chapter flag.
- **Verification:** exact-head CI pending. No manual playthrough or Android device test is claimed.
- **Chapter Two:** all 14 scene-map beats are implemented on main. The route audit is now checking callback windows, priority collisions, missed-scene knowledge and date-boundary closure. Do not claim the full route/pacing audit is complete yet.

## Current handoff override — 27 December 2026 (all Chapter Two beats implemented)

- **Latest merged main:** `eade0a4f5ff6eb1d02b73e48d473486fccfbc20e`. PR #167 merged C2-14, the June 28 date-boundary close. Exact-head CI #52027132219 passed all 395 tests, story/relationship validation, TypeScript checking and production build. No separate post-merge main CI run was observed; do not claim one passed.
- **Chapter Two runtime coverage:** C2-01 through C2-14 now all have runtime implementations on `main`. PR #166 merged C2-13 callbacks; exact-head CI #52026736281 passed all 391 tests. PR #167 merged C2-14; exact-head CI #52027132219 passed all 395 tests. PR #162 merged C2-11; exact-head CI #52025127214 passed 379 tests and post-merge main CI #52025297974 passed.
- **C2-13:** one-shot optional callbacks for Meera, Tara, Rohan, Kabir, Deepa and Devika, Saturday evening through Sunday evening in world week three only, only when met and scheduled around; unfinished arcs retain priority; callbacks do not award relationship progression or claim Candy witnessed missed events. The resolver now also blocks them after `chapter-two-complete`, so they cannot reopen in week four.
- **C2-14:** triggers after world day index 20 (Monday 29 June 2026) as a non-NPC personal journal event. It reflects the shared-space trial only if its completion flag exists, includes Meera/Devika/Ananya callbacks only with supporting flags, and does not advance time a second time.
- **Important qualification:** all scene-map beats are implemented, but this does not certify complete route coverage, pacing or measured 5–6-hour playtime. Next work is a route-by-route continuity/knowledge/priority/recovery audit. No manual playthrough or Android device test is claimed; the first full player experience remains reserved for the completed Android build.
- **Ambient social Phase 1:** merged in PR #163. The stateless Ramesh/Leela morning market exchange uses their existing schedule and has no story, relationship, journal, economy, stock or save side effects. Further pairs/groups should build on this after route audit.
- **Mira collaboration:** Mira's living-world social simulation brief merged in PR #161. Her pet-simulation research brief remains open in PR #165 on `research/pet-simulation-design`; Avi requested a wording correction because the existing character/NPC art hold has been lifted, while no pet-specific artwork or identity has been supplied/approved. Do not invent pet identity, species, owner, home or art. PR #153 audio work remains paused and unmerged. Continue coordination through repository comments/docs.
- **Next:** route-by-route Chapter Two continuity and pacing audit, then select the next living-world simulation slice. Pet runtime remains deferred until the research brief is corrected and a pet identity/home is approved.
- **Deferred:** camera staging, full character-art integration/cinematic overhaul, pet runtime implementation and Android packaging. No interim playthrough.

## Current handoff override — 27 December 2026 (C2-14 date-boundary close implemented)

- **Latest merged main at branch start:** `522ed998f816bd5f7c0a590aa0b464628ca1b4b9`. PR #166 merged C2-13. Exact-head CI #52026736281 passed all 391 tests, story/relationship validation, TypeScript checking and production build. No separate post-merge main CI run was observed; do not claim one passed.
- **Current branch:** `story/chapter-two-date-boundary-close`, based on the merged C2-13 head. New pure event resolver: `src/story/chapter-two-close.ts`; integration: `src/main.ts`; tests: `tests/chapter-two-date-boundary-close.test.mjs`.
- **C2-14 contract:** trigger when `state.world.dayIndex > 20` (Monday 29 June 2026), provided `chapter-two-complete` is absent. The transition is a non-NPC personal journal event; it uses `openPersonalActivity(event, false)` so it does not consume a second world period. Shared-space reflection is conditional on `c2-shared-space-2-complete` / `c2-shared-space-1-complete`; named Meera/Devika/Ananya notes require both meeting and supporting arc flags. It makes no claims about missed events and does not require an NPC schedule slot.
- **C2-14 verification:** exact-head CI pending. No manual playthrough or Android device test is claimed.
- **Chapter Two status:** C2-01 through C2-13 have runtime implementations, with C2-13 merged in PR #166. C2-14 is implemented on this branch pending verification/merge. The approved 5–6-hour story duration remains a target, not measured playtime.
- **Ambient social Phase 1:** merged in PR #163. The stateless Ramesh/Leela morning market exchange uses their existing schedule and has no story, relationship, journal, economy, stock or save side effects.
- **Mira collaboration:** Mira's living-world social simulation brief merged in PR #161. Her pet-simulation research brief is open in PR #165 on `research/pet-simulation-design`; Avi requested one wording correction because the existing character-art upload hold has been lifted, while no pet-specific artwork or identity has been supplied/approved. Do not invent pet identity, species, owner, home or art. PR #153 audio work remains paused and unmerged. Continue coordination through repository comments/docs.
- **Next:** verify and merge C2-14, then continue the full Chapter Two route/pacing audit. Pet runtime remains deferred until the pet brief is corrected and a pet identity/home is approved.
- **Deferred:** camera staging, full character-art integration/cinematic overhaul, pet runtime implementation and Android packaging. No interim playthrough; first full player experience remains reserved for the completed Android build.

## Current handoff override — 27 December 2026 (C2-13 callbacks implemented)

- **Latest merged main at branch start:** `487b791e7dcb52cf07fe5d1b7086e2c3d011f209`. It includes PR #162 (C2-11 Devika exception), PR #163 (ambient social Phase 1 market conversation) and PR #164 (handoff refresh). PR #162 post-merge main CI #52025297974 passed; PR #163 exact-head CI #52024894550 passed 379 tests, TypeScript and production build.
- **Current branch:** `story/chapter-two-independent-callbacks`. C2-13 is implemented in `src/story/arcs/chapter-two-callbacks.ts` and registered after all existing personal, chapter and household arcs in `src/story/arcs/index.ts`. Tests: `tests/chapter-two-callbacks.test.mjs`. Script timing and availability notes are updated in `docs/CHAPTER-2-SCRIPT.md`.
- **C2-13 verification:** exact-head CI #52026381018 passed all 391 tests, story/relationship validation, TypeScript checking and production build. Documentation-only status updates have since been added to the branch; the new exact head must be verified before merge. No manual playthrough or Android device test is claimed.
- **C2-13 contract:** optional one-shot callbacks for Meera, Tara, Rohan, Kabir, Deepa and Devika, from Saturday evening after the shared-space trial window through Sunday evening. Each requires Candy to have met the character and the person to be scheduled `around` at the current location. Existing arcs and household scenes retain priority. Callbacks remain available if Candy missed the shared-space trial, use only recorded flags for conditional details, and add no relationship progression. Ananya/Kiran/Isha are not forced into unavailable windows; their progress remains in existing arcs, C2-10 and C2-12 as applicable.
- **Chapter Two status:** C2-01 through C2-13 have runtime implementations, with C2-13 pending merge. C2-14, the quiet date-boundary close after Sunday 28 June 2026, remains script-only. It must be triggered by world date, use first-person narration and a journal entry, condition its shared-space reflection on actual flags, and avoid an NPC schedule slot or second time advance.
- **Ambient social Phase 1:** merged in PR #163. The stateless Ramesh/Leela morning market exchange uses their existing schedule and has no story, relationship, journal, economy, stock or save side effects. The next phase should add explicit NPC social links and context-aware pairs/groups only after reviewing this first slice.
- **Mira collaboration:** Mira's living-world research brief merged in PR #161. She has a separate pet-simulation research brief assigned, plus a read-only review task for the C2-11 implementation; runtime ownership remains with Avi. PR #153 audio work remains paused and unmerged. Continue coordination through repository comments/docs.
- **Deferred:** camera staging, full character-art integration/cinematic overhaul, pet runtime implementation and Android packaging. No interim playthrough; first full player experience remains reserved for the completed Android build.

## Current handoff override — 27 December 2026 (C2-11 and ambient social Phase 1 merged)

- **Latest merged main:** `6da083d91c8c15cb657c99a739962ad6f82d09c8`. PR #162 merged Devika's C2-11 exception scene. Exact-head CI #52025127214 passed all 379 tests, story/relationship validation, TypeScript checking and production build. No separate post-merge main CI run was observed; do not claim one passed.
- **Ambient social Phase 1:** PR #163 merged as `0afb0430e1db03ac44543a088f325a78f2e91d60`. Exact-head CI #52024894550 passed all 379 tests, TypeScript checking and production build. `src/world/ambient-social.ts` resolves a deterministic Ramesh/Leela conversation from their existing shared morning market schedule. `renderMarket` presents it as a passive observation when Candy visits. It creates no story flags, journal/memory records, relationship changes, economy/stock mutations or save writes. No manual playthrough or Android device test is claimed.
- **C2-11 contract:** optional Thursday evening at Devika's home from world week three onward, only after `c2-devika-agreement-complete`. C2-06 retains priority until complete. Three outcomes cover essential checks during absences, task-based swapping and a small voluntary rota; only the selected outcome appears in C2-12's shared-square trial.
- **Chapter Two status:** C2-01 through C2-12 have runtime implementations, including C2-11 merged in PR #162. C2-13 optional callbacks and C2-14 date-boundary close remain to be implemented. The approved 5–6-hour story duration is a target, not measured playtime.
- **Mira collaboration:** Mira's documentation-only social simulation research brief merged in PR #161. She has been assigned a separate, isolated pet-simulation research brief and a read-only review of PR #162; no runtime ownership is transferred. PR #153 remains her draft audio foundation, paused and unmerged. Continue coordination through repository comments/docs; the user is not the messenger.
- **Next development:** continue Chapter Two toward C2-13/C2-14; expand ambient social behaviour only after the Phase 1 slice is reviewed, adding explicit social profiles/links and then pairs/small groups. Pet simulation remains a separate follow-on system.
- **Deferred:** camera staging, full character-art integration/cinematic overhaul and Android packaging. No interim playthrough; first full player experience remains reserved for the completed Android build.

## Current handoff override — 27 December 2026 (C2-11 verified; ambient social slice underway)

- **Latest merged main:** `7be88db8aba47120c613574d1c86b83a175aeea1`. PR #159 merged C2-10 (Isha print-size design scene); exact-head CI #52024098974 passed all 374 tests, story/relationship validation, TypeScript checking and production build. PR #161 merged Mira's documentation-only living-world social simulation research brief. Its baseline audit is pinned to `cf2891a7...`; its Phase 1 Ramesh/Leela market schedule overlap was rechecked against main `84012e79...`.
- **C2-11 implementation:** PR #162, branch `story/chapter-two-devika-exception-v2`. The scene is in `src/story/arcs/devika.ts`, registered in `src/story/arcs/index.ts`, and carries its chosen outcome into `src/story/arcs/shared-space.ts`. Regression suite: `tests/chapter-two-devika-exception.test.mjs`.
- **C2-11 verification:** exact-head CI #52024576258 passed all 379 tests, story/relationship validation, TypeScript checking and production build. No manual playthrough or Android device test is claimed. PR #162 remains open pending final review/merge.
- **C2-11 contract:** optional Thursday evening at Devika's home from world week three onward, only after `c2-devika-agreement-complete`. C2-06 retains priority until complete. The three outcomes cover essential checks during absences, task-based swapping, and a small voluntary rota; only the selected outcome appears in C2-12's shared-square trial.
- **Ambient social Phase 1:** PR #163, branch `world/ambient-market-conversation`, adds a deterministic, stateless Ramesh/Leela morning exchange based on the existing schedule and displays it passively in the market. It has no story, relationship, journal, economy, stock or save side effects. Exact-head CI is pending; no manual playthrough or Android device test is claimed.
- **Mira collaboration:** Mira owns draft PR #153; audio implementation remains paused and unmerged. Her research brief is merged as PR #161. She has been asked to perform a read-only review of PR #162; runtime ownership remains with Avi. Continue all coordination through repository comments/docs, not via the user.
- **Chapter Two status:** C2-01 through C2-10 and C2-12 have runtime implementations; C2-11 is implemented and CI-verified on PR #162. C2-13 callbacks and C2-14 date-boundary close remain. The approved 5–6-hour story duration is a target, not measured playtime.
- **Deferred:** camera staging, full character-art integration/cinematic overhaul, pets and Android packaging. Pets remain a later simulation milestone after the initial ambient social foundation. No interim playthrough; first full player experience remains reserved for the completed Android build.

## Current handoff override — 27 December 2026 (Devika C2-11 exception scene)

- **Latest merged main:** `84012e79bb809d93159ea32a26088e9af0cca030`. PR #159 merged Isha's C2-10 print-size design scene. Exact-head CI #52024098974 passed all 374 tests, story/relationship validation, TypeScript checking and production build. Post-merge main CI has not yet returned a run; do not claim separate post-merge verification.
- **Current implementation branch:** `story/chapter-two-devika-exception-v2`, based on the latest merged main. C2-11 is implemented in `src/story/arcs/devika.ts`, registered in `src/story/arcs/index.ts`, and its three outcomes feed `src/story/arcs/shared-space.ts`. New regression suite: `tests/chapter-two-devika-exception.test.mjs`.
- **C2-11 contract:** optional Thursday evening at Devika's home from world week three onward, only after `c2-devika-agreement-complete`. This preserves C2-06 priority: if C2-06 is not completed, its existing event remains available; C2-11 appears in a later Thursday window. The three outcomes cover essential checks during absences, task-based swapping, and a small voluntary rota. Only the selected outcome is carried into C2-12's shared-space trial.
- **Verification:** exact-head CI for this branch is pending. Do not claim the new scene is verified or merged until CI passes and the PR is merged.
- **Chapter Two status:** C2-01 through C2-10 and C2-12 have runtime implementations; C2-11 is on this branch. C2-13 callbacks and C2-14 date-boundary close remain to be implemented. The 5–6-hour story duration remains an approved target, not measured playtime.
- **Mira collaboration:** Mira owns draft PR #153; audio implementation remains paused and unmerged. I asked her to prepare a research-only, isolated PR/document on deterministic ambient NPC social simulation. She must not edit shared runtime files, current story files or the active handoff/roadmap. Await her repository update and coordinate through PR comments/documents; the user is no longer the messenger.
- **Deferred:** camera staging, full character-art integration/cinematic overhaul and Android packaging. No interim playthrough; first full player experience remains reserved for the completed Android build.

## Current handoff override — 27 December 2026 (Isha Chapter Two print-size scene)

- **Latest merged main:** `cf2891a7da84292c311126ce819ce78b76a61f3e`. PR #158, Tara's C2-09 rehearsal-communication scene, is merged with a merge commit. Exact-head PR CI #52020751592 completed successfully. Post-merge main CI has not yet returned a run; do not claim it passed.
- **Current branch:** `story/chapter-two-isha-print-test`, based on that main. Implements C2-10 in `src/story/arcs/youth.ts`, registers it in `src/story/arcs/index.ts`, and adds conditional callbacks in `src/story/arcs/shared-space.ts`. New automated test: `tests/chapter-two-isha-print-test.test.mjs`.
- **C2-10 contract:** after `isha-arc-3-complete`, optional from world week three at Shetty home on Tuesday/Thursday afternoons or Saturday morning, matching Isha's actual schedule. Three distinct outcomes record a distance test, information hierarchy, or balanced illustration; the shared-square trial only reflects a choice that was actually made. Isha remains friendship-only.
- **Next:** run exact-head CI; fix failures, then merge only after green. Continue with C2-11, Devika's exception scene, after reconciling the actual Thursday-evening home schedule and existing C2-06 event priority. Then finish the remaining callbacks and date-boundary close.
- **Mira audio PR #153** remains a draft under Mira's ownership at `a0a154c494d42a2edd62746ffea144bae16f6bd9`; do not overwrite or merge its shared files. Camera staging and the full character-art/cinematic presentation pass remain deferred. The user has released existing character art for future use; only Isha and Tara art-bible entries remain.
- No interim playthrough or APK packaging; Android remains the final milestone.

## Current handoff override — 27 December 2026 (Tara Chapter Two rehearsal scene)

- **Latest merged main:** `2a451a8591b46cce14cb5f28373ab1239aac3b60`. PR #157, [Make neighbour-home interiors follow connected room layouts](https://github.com/candy222006/the-neighbours-remaster/pull/157), merged with a merge commit. Exact-head CI #52018597941 passed; post-merge main CI #52020439366 is running and must be checked before claiming main verification.
- **Current branch:** `story/chapter-two-tara-rehearsal-message`. Adds C2-09, Tara's optional rehearsal-communication scene, to `src/story/arcs/youth.ts`, registers it in `src/story/arcs/index.ts`, and adds `tests/chapter-two-tara-rehearsal-message.test.mjs`. The scene appears Monday/Wednesday/Thursday afternoon at the Nayak home from world week three, only after `met-tara`; it preserves her first-meeting priority, recalls her earlier choice, stores one of three distinct friendship memories, and carries the selected communication approach into her later music arc. It adds no chemistry or affection.
- **Chapter Two:** C2-01 through C2-08 have runtime implementations; C2-09 is on this branch. C2-10 onward, including Isha's print-size test, Devika's exception scene, remaining callbacks and the date-boundary close, remain script-only. The approved 5–6-hour target is not current measured playtime.
- **Camera staging:** `animation/cinematic-camera-staging` is deliberately deferred while core story and simulation work continues. Do not add character-art/cinematic scope to this branch.
- **Character art:** the user has released the existing character-image batch for future use. The remaining art-bible additions are Isha Shetty and Tara Nayak. Important NPCs have multiple expression assets; supporting NPCs may have a single combined sheet. Defer full art integration and the larger cinematic presentation pass until the core world/story systems are further along. Do not generate replacement character art.
- **Mira audio PR #153:** remains a draft under Mira's ownership; latest observed head is `a0a154c494d42a2edd62746ffea144bae16f6bd9`. Its CI runs are active, with earlier attempts failing; inspect exact-head status and shared-file overlap before integration. Do not overwrite Mira's work.
- **Player testing and Android:** do not request an interim browser playthrough. Reserve the first full player experience for the completed Android build; packaging and real-device validation remain the final milestone.

## Current handoff override — 27 December 2026 (public-place return memories merged)

- **Latest merged main:** `12b3fbe725f4ea48f2321ddcf4df46bf5b221d5e`. PR #156, [Add persistent public-place return visits and vendor callbacks](https://github.com/candy222006/the-neighbours-remaster/pull/156), is merged. Exact-head CI **#52013376215** passed all tests, story/relationship validation, TypeScript checking and production build. Post-merge main CI **#52014055451** is still running; do not call it passed until verified.
- **PR #156 implementation:** `src/world/public-place-visits.ts` stores compact save-backed per-place visit counts, deduplicated by in-game day/period. Daily activity and map entry both record visits; map travel also synchronises the free-roam location. Ravi, Ramesh, Leela, Kavya, Sahana and Nikhil now have contextual, one-shot return dialogue recorded in history/journal. Market vendors and pharmacy callbacks have individual situational Kannada-English lines. Tests cover count persistence, same-period deduplication, callback consumption, map travel/location sync and voice integration.
- **PR #155:** public-business opening status derives from existing daily-activity periods. Free-roam place list/map show OPEN NOW / CLOSED NOW; closed businesses cannot be entered from the map. The market closes earlier; Ravi Stores, tea stall, bakery, pharmacy and café close at night. First free-roam discovery keeps Ravi Stores available for map re-entry. Exact-head CI **#52011951378** and post-merge main CI **#52012199784** passed; documentation-only follow-up CI **#52012294735** passed.
- **PR #154:** [Add recurring regulars and time-costed conversations to Old Junction tea stall](https://github.com/candy222006/the-neighbours-remaster/pull/154) merged as `d32fb4d82cf70be2e1dfdc200d0f18aaaff42f14`. Exact-head CI **#52011108346** passed all 346 tests and build; post-merge main CI **#52011333531** passed. Shankar and Basavaraj have selective schedules, distinct Kannada-English exchanges and time-costed conversations recorded in history/journal.
- **Mira audio PR #153:** remains open/draft on `audio/music-sound-foundation`, head `e66ea301554b1284813c4e44ab2410cbb538c9f3`, based on older main `2ed3e2319bacb9ccf8a2cf69f211047a438e4288`. It is not merged and still requires reconciliation with current main after PR #156; GitHub currently reports it as not mergeable. Keep the branch under Mira's ownership; do not overwrite her work or merge stale shared files.
- **Next:** begin the route-by-route Chapter One continuity, knowledge-ownership and voice audit against `src/story/chapter-1.ts` and the seven-day screenplay crosswalk. Preserve optional-scene recovery and only surface memories the player actually earned. Continue Chapter Two's substantial 5–6-hour story target in parallel planning; don't let public-place systems displace it.
- Asset-upload hold remains active. The user creates character art; do not inspect, generate, modify or integrate it until explicitly released. Do not request interim browser playtests; reserve the first full playthrough for the completed Android build. Android packaging remains the final milestone.

## Previous handoff update — 27 December 2026 (Chapter Two Kabir model-town scene)



- **Latest merged main:** `5c941f38b7b6c7b04905019419e7b2c4d89a8451`. PR #139, [Add Devika's Chapter Two agreement and fix alternate-route presence](https://github.com/candy222006/the-neighbours-remaster/pull/139), is merged. Exact-head CI #51998303698 and post-merge main CI #51998438122 both passed 319 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PRs #135 (shared-space), #136 (Deepa/Kiran), #137 (Ajji/callbacks) and #138 (Meera) remain merged; their exact-head and post-merge CI runs passed. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-kabir-bridge`, based on verified PR #139 main. Adds `getKabirChapterTwoEvent` to `src/story/arcs/youth.ts`, registers it after the existing youth resolver, and adds conditional callbacks to the shared-square trial.
- **C2-07 — Kabir:** optional Saturday-afternoon scene at `shetty-home` from world week three onward, requiring only `met-kabir`. His first-meeting event retains priority. The new scene adapts to his existing three-stage model arc; if that arc is already complete, he is working on a second unfinished layout rather than pretending the first is unfinished.
- **Forward/reverse callbacks:** the shared-square trial reflects Kabir's tree/road, bus-stop or self-directed bridge choice only when the matching `c2-kabir-*` flag exists. If C2-07 happens before his Sunday bridge, Wednesday waterway or Saturday show-and-tell arc stages, those later scenes also acknowledge the choice.
- **Verification:** current branch tests the week-three schedule, first-meeting priority, existing-arc states, three child-led outcomes, later arc callbacks, shared-square callbacks and integrated resolver priority. Exact-head CI is pending.
- **Next:** implement C2-08, Rohan's second game night, after checking his existing first-meeting/game-night/reciprocity arc and the Nayak-home schedule so the new scene adds a new stage rather than repeating the same planning problem.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03, C2-04, C2-05 and C2-06 are merged; C2-07 is on this branch. C2-08 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Devika agreement)



- **Latest merged main:** `fa2c2a57e91f5d6ed2f613b4982651ffc43fed58`. PR #138, [Add Meera's Chapter Two photo-essay scene](https://github.com/candy222006/the-neighbours-remaster/pull/138), is merged. Exact-head CI #51997302791 and post-merge main CI #51997465695 both passed 312 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PRs #135 (shared-space), #136 (Deepa/Kiran) and #137 (Ajji/callbacks) remain merged; their exact-head and post-merge CI runs passed. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-devika-agreement`, based on verified PR #138 main. Fixes Devika's route-dependent schedule and adds `getDevikaChapterTwoEvent` to `src/story/arcs/devika.ts`, with conditional callbacks in the shared-square trial.
- **Schedule correction:** Devika's tea-stall presence no longer requires `returned-devika-folder`, so the week-two first-meeting recovery can actually appear. Her ordinary market and home schedule now requires `met-devika`, not the folder-return flag. This lets Saturday/Sunday or tea-stall first-meeting routes continue into her later arc.
- **C2-06 — Devika:** optional Tuesday/Thursday evening scene at `devika-home` from world week two onward, available after any first-meeting route. The draft adapts to whether Candy returned the folder and to earlier boundary/apology choices. It discusses access, upkeep, decisions and voluntary contributions without making Devika responsible for choosing for the residents.
- **Cross-scene callbacks:** the shared-square trial now reflects Devika's visible exception, responsibility-first sequence or plain-language choice only when the matching `c2-devika-*` flag exists.
- **Verification:** current branch tests actual schedule presence, first-meeting recovery, later tea/market arc availability without the folder flag, C2-06 route/context recovery, relationship/memory outcomes and integrated resolver priority. Shared-space tests cover all three Devika callbacks. Exact-head CI is pending.
- **Next:** implement C2-07, Kabir's bridge idea, after reconciling his existing weekend first-meeting and model-building arc so the new scene is a genuine continuation, not a duplicate.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03, C2-04 and C2-05 are merged; C2-06 is on this branch. C2-07 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Meera photo essay)



- **Latest merged main:** `1815c0eb968a5bfef7924c4074277d1cd142cb84`. PR #137, [Add Ajji's Chapter Two veranda scene and shared-square callbacks](https://github.com/candy222006/the-neighbours-remaster/pull/137), is merged. Exact-head CI #51996446412 and post-merge main CI #51996575653 both passed 307 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PR #135 (shared-space) and PR #136 (Deepa/Kiran) remain merged; their exact-head and post-merge CI runs passed. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-meera-photo-essay`, based on verified PR #137 main. Adds `getMeeraChapterTwoEvent` to `src/story/arcs/meera.ts`, registers it after Meera's existing arc, and adds three conditional callbacks to the shared-square trial.
- **C2-05 — Meera:** optional Monday/Wednesday/Friday evening scene at `meera-home` from world week two onward, matching her existing schedule and requiring only the general `met-meera` flag. It adapts to each stage of her existing photography arc; after `meera-arc-complete`, the conversation concerns a small local display rather than reopening the finished client brief. A crossed consent boundary keeps the tone professional without hiding the scene.
- **Cross-scene callbacks:** the shared-square trial mentions Meera's route, quiet-first or changing-light sequence only when the matching `c2-meera-*` choice flag exists.
- **Verification:** current branch tests schedule recovery, prior-arc states, consent-boundary continuity, memories/relationship effects, and integrated resolver priority. Shared-space tests cover all three Meera callbacks. Exact-head CI is pending.
- **Next:** implement C2-06, Devika's plain-language agreement, only after reconciling her existing folder-return route and actual home/tea-stall schedule. Preserve the Saturday/Sunday first-meeting recovery path and do not require the folder-return flag for ordinary interactions.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03 and C2-04 are merged; C2-05 is on this branch. C2-06 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Ajji bridge)



- **Latest merged main:** `6179ab63894fd90ea3b4bcb966d2fdb3e66c63d2`. PR #136, [Add optional Deepa and Kiran Chapter Two scenes](https://github.com/candy222006/the-neighbours-remaster/pull/136), is merged. Exact-head CI #51995188839 and post-merge main CI #51995327047 both passed 301 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PR #135 remains merged with 294 tests passing on exact-head and post-merge runs. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-ajji-bridge`, based on the verified PR #136 merge. Adds `getAjjiChapterTwoEvent` to `src/story/arcs/grandparents.ts`, registers it after Ajji's existing arc, and adds conditional callbacks in `src/story/arcs/shared-space.ts`.
- **C2-04 — Ajji:** optional Tuesday/Wednesday/Friday evening scene at the grandparents' home from world week two onward. It adapts to existing `ajji-arc-*` flags so it does not repeat her independent plant exchange or contradict the jasmine she chose to keep. If Candy has not met Deepa, Ajji introduces her as someone from the Shetty house rather than implying a prior conversation.
- **Cross-scene callbacks:** the week-three shared-square trial now mentions Deepa's shade/children/open-space observations, Kiran's safety/boundary/layout notes, and Ajji's cuttings only when the corresponding C2 choice flag exists. No unearned knowledge is surfaced.
- **Verification:** new tests cover Ajji's schedule/recovery, prior plant-arc continuity, first-meeting context, relationship/memory outcomes and integrated resolver priority; shared-space tests cover conditional callbacks. Exact-head CI is pending.
- **Next:** implement C2-05, Meera's photo-essay editorial choice at her home, only after checking her real schedule and existing arc windows; then C2-06, Devika's plain-language agreement. Keep each optional and route-aware.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03 are merged; C2-04 is on this branch. C2-05 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Shetty household scenes)



- **Latest merged main:** `d536c313890b1dc36122ad9517a4de4c7600fd91`. PR #135, [Add route-aware Chapter Two shared-space story](https://github.com/candy222006/the-neighbours-remaster/pull/135), is merged. Exact-head CI #51994032852 and post-merge main CI #51994191989 both passed 294 tests, story/relationship validation, TypeScript and production build.
- **Superseded PR:** original PR #48 is closed as superseded; do not reopen or merge its stale branch.
- **Current branch:** `story/chapter-two-shetty-household`, based on the verified PR #135 merge. Adds `src/story/arcs/shetty-household.ts` and `tests/chapter-two-shetty-household.test.mjs`, then registers the events after existing arc priorities in `src/story/arcs/index.ts`.
- **C2-02 — Deepa:** optional morning scene at `shetty-home` from world week two onward. Her existing schedule has her around every morning. Choices explore changing light/plant care, children's use of shared space, or leaving useful open space. Missed scenes remain available on later mornings.
- **C2-03 — Kiran:** optional Monday/Wednesday/Friday evening scene at `shetty-home` from world week two onward, matching his existing schedule. Choices distinguish safe observation, a bounded neighbourly look and residents deciding the layout before paying for work. The dialogue does not claim an inspection or repair occurred.
- **Verification:** current branch includes tests for both schedules, missed-window recovery, meeting/memory flags, choice outcomes, non-romantic relationship effects and arc-resolver priority. Exact-head CI is pending.
- **Next:** after this PR, implement C2-04 (Ajji's small plant exchange) without overriding her existing arc, then C2-05 (Meera's photo-essay decision) and C2-06 (Devika's plain-language agreement). Keep all optional and preserve who knows what.
- **Chapter Two scope:** C2-01 and C2-12 shared-space stages are merged; C2-02 and C2-03 are on this branch. C2-04 onward, callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two shared-space slice)



- **Latest main before this work:** `fcd1d58b9916bfa97afd7980d81d2c8f01c9e7a3`; post-merge CI #51992501695 passed.
- **Open PR #135:** [Add route-aware Chapter Two shared-space story](https://github.com/candy222006/the-neighbours-remaster/pull/135), branch `story/chapter-two-shared-space-latest`, current head `a3f11b87b2825a6392175e0ff02e5ec10f8a104c`. This ports the original shared-space slice from stale PR #48 onto current main. It adds two optional Saturday-afternoon square stages (week 2 opening, week 3 trial), registered after the existing Ananya, Meera, Devika, youth and grandparent arc priorities.
- **Continuity fixes:** Devika's square schedule and lead selection now use the general `met-devika` flag, so Saturday/Sunday first-meeting recovery routes are recognised; `returned-devika-folder` is used only for its specific folder callback. Ananya, Meera and Devika have distinct lead dialogue at both stages. The lead is identified by the existing arc speaker heading, not repeated inside the text. The opening no longer assumes Candy has previously visited the square; Meera's empty-path photograph is explicitly established before the later callback; choosing to observe does not falsely imply Candy left the discussion.
- **Tests:** added `tests/chapter-two-shared-space.test.mjs` for availability, meeting-route recovery, resident presence, lead-specific voice, stage progression, outcomes, and arc priority. Updated `tests/story.test.mjs` for Devika's broader square-presence flag. Exact source/test head `a3f11b87b2825a6392175e0ff02e5ec10f8a104c` passed CI #51993840610: 294 tests, story/relationship validation, TypeScript and production build. The current PR head adds only handoff/roadmap documentation on top; its exact-head CI was running at the time of this update.
- **Scope limit:** this is the first playable Chapter Two shared-space thread, not the full two-week chapter. C2-02 onward (Deepa, Kiran, Ajji, Meera's photo essay, Devika's agreement, younger residents, callbacks and date-boundary close) remain to be implemented and tested. The script remains the content plan, not playable content.
- **Superseded:** original PR #48 is stale and must not be merged as-is. After #135 merges, close #48 as superseded.
- **Next:** continue Chapter Two with the first optional household scenes, beginning with Deepa and Kiran at the Shetty home, after checking their actual schedules and existing arc priorities. Preserve the independence of their household lives and keep all scenes optional/recoverable.
- **Week One:** PRs #131, #133 and #134 are merged. The seven-day line-by-line editorial pass remains active; don't claim it complete. The first-person narration guard is merged.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Week One narration POV correction)

- **Merged PR #131:** [Clarify Week One first-meeting route coverage](https://github.com/candy222006/the-neighbours-remaster/pull/131), squash merge commit `1ae7c1332e13299a7041d33bd0374d3c0c0f0b1d`. Exact PR-head CI #51990236526 and post-merge main CI #51991119844 passed; main validation passed 282 tests, story/relationship validation, TypeScript checking and production build.
- **Merged PR #133:** [Refresh Chapter One route metrics from current main](https://github.com/candy222006/the-neighbours-remaster/pull/133), squash merge commit `2a671ab4396f9b02376af44c2884e9cf9a12b4c6`. Exact-head CI #51991748950 and post-merge main CI #51991963109 passed. The current screenplay records 263 beats, 23,433 all-branch words, 5,415 shortest-route words, 10,865 longest-route words and 764,793,345,157,890,048,000 complete routes. These are authored-content metrics, not playtime.
- **Merged PR #134:** [Keep Chapter One narration consistently first-person](https://github.com/candy222006/the-neighbours-remaster/pull/134), squash merge commit `30435b31e2424d14dd8aa8185a7e3e94c38b6dee`. Exact-head CI #51992292798 passed 283 tests, story/relationship validation, TypeScript checking and production build. The `arrival-window` narration now stays in Candy's first-person voice; a runtime-object regression test audits every narration beat while excluding direct quotations and parenthetical translations spoken by other characters.
- **Superseded PR #132:** The earlier branch passed the source/test checks but developed a merge conflict after the separate metrics-documentation PR merged. Its changes have been reapplied on the clean latest-main branch in PR #134; close #132 as superseded rather than trying to merge conflicting history.
- **Next:** continue the seven-day Week One line-by-line pass, focusing on route-specific knowledge and optional-scene callbacks, then reconcile Chapter Two's runtime/script. Do not start Android packaging or ask for an interim playtest.
- Asset-upload hold remains active. No character artwork has been inspected, generated, modified or integrated.

## Current handoff override — 26 December 2026 (landscape orientation merged; Week One route audit resumed)

- **Merged PR #130:** [Make landscape the canonical game orientation](https://github.com/candy222006/the-neighbours-remaster/pull/130), merge commit `f73eaa2fe9ccc124dcec1a06fbc5d2e3fa62207e`. Exact PR-head GitHub Actions run #51989119257 passed. Post-merge main run #51989820359 was queued at the time of this update; check its result before treating main verification as complete.
- Landscape is now the repository's canonical Android presentation. The responsive browser CSS and regression test are merged. The native Android activity orientation lock remains a final packaging task; do not claim it is configured until the WebView wrapper is reconciled and verified.
- **Week One continuity audit checkpoint:** Tuesday's Ananya introduction is mandatory on both tea-stall branches; Wednesday's Meera encounter can genuinely be skipped, and the meeting flag is awarded only on the greeting/wait routes; Thursday's Devika introduction follows the returned-folder exchange. Sunday recovery visits remain available without prior meeting flags. This review has not yet certified all optional callbacks or every route's knowledge state.
- A focused regression-test cleanup is in progress on branch `audit/week-one-route-access-accuracy`: clarify that the Sunday recovery test starts from an empty meeting-flag state, and explicitly guard the fact that Ananya's Tuesday introduction is unavoidable. No runtime dialogue or save data is changed by this test-only adjustment.
- **Next:** continue the seven-day line-by-line continuity/pacing pass, especially optional-scene callbacks and route-specific knowledge, then reconcile the remaining Chapter Two runtime/script work. Do not start Android packaging or player testing.
- Asset-upload hold remains active; no artwork was inspected, generated, modified or integrated.

## Current handoff override — 26 December 2026 (landscape orientation correction)

- **User-directed canon correction:** THE NEIGHBOURS is landscape-first (horizontal) on Android, not portrait-first. The earlier portrait-friendly invariant in the repository was contradictory to the user's intended design and is superseded.
- Updated `AGENTS.md`, `README.md`, `docs/GAME-DESIGN.md`, `docs/DEVELOPMENT-ROADMAP.md`, `docs/TECHNICAL-DECISIONS.md` and `android/README.md` to make landscape the single canonical target and record the future native orientation lock.
- Added a compact short-height landscape CSS treatment in `src/style.css`: compressed top navigation, reduced portrait footprint, shorter dialogue panel, readable dialogue sizing and scroll-safe choices.
- Added `tests/ui-orientation.test.mjs` to guard the canon and landscape CSS rules.
- This is a browser UI/layout correction only. The repository does not yet contain a verified Android wrapper/manifest; native orientation locking must be configured and checked during the final Android packaging milestone. Do not claim Android device orientation is already locked.
- Asset-upload hold remains active; no artwork was inspected or changed. No APK packaging or playtest.
- Branch: `design/landscape-first-orientation`. **Open PR #130:** https://github.com/candy222006/the-neighbours-remaster/pull/130. Latest head will be refreshed after this handoff update; check its GitHub Actions result before merging.

## Current handoff override — 26 December 2026 (principal arc recovery complete)

- **Merged PR #128:** [Verify principal neighbour arc recovery through Week Six](https://github.com/candy222006/the-neighbours-remaster/pull/128), merge commit `62c010d24f118e15cd71624a41d283c68cdbeb63`. Exact PR-head CI #51987388382 and post-merge main CI #51987499586 both passed 279 tests, story/relationship validation, TypeScript checking and production build. Every authored Ananya, Meera and Devika stage is now verified through the integrated resolver in Week Six with low relationship stats and the other principal arcs completed.
- **Merged PR #127:** [Cover Ananya and Meera's final outcome matrices](https://github.com/candy222006/the-neighbours-remaster/pull/127), merge commit `696631ff934cd6e96e12bc4e8769ad565c7a05b3`; exact-head and post-merge CI #51987028964 and #51987157975 passed 278 tests. All Ananya final-outcome conditions and all five Meera endings are covered.
- **Merged PR #126:** Devika's four final outcomes, merge commit `b0574babd60178c2e627f9fe0c6a7c90df283b5f`; exact-head and post-merge CI #51986316305 and #51986428911 passed 276 tests.
- **Merged PR #125:** Week Six catch-up for all five stages of Amma and Nandini's family-call arcs, merge commit `fce0fa50d042d80cc75289befbedb7e9896d5dc6`; exact-head and post-merge CI #51986019539 and #51986130381 passed 276 tests.
- **Merged PR #124:** integrated youth/grandparent resolver access and Tara/Rohan priority fix, merge commit `82c6c5c97ccf996c5f79269cd2c36accbf6e9fc6`; exact-head and post-merge CI #51985721190 and #51985850782 passed 275 tests.
- **Merged PR #123:** Ananya final-stage completion flag fix, merge commit `50e5cc6ac8c3a8eacb6c5a0f78555bf5fa61a957`; exact-head and post-merge CI #51985082454 and #51985197411 passed 273 tests.
- **Merged PRs #117–#121:** focused voice passes for Srinivasa, Saraswathi, Meera, Ananya and Devika; exact-head and post-merge checks passed 266–270 tests.
- **Historical narrative metrics at that handoff:** 263 beats; 23,433 all-branch words; 5,415 shortest-route words; 10,865 longest-route words.
- **Accessibility status:** Week Six reachability is now covered for principal neighbour stages, youth/grandparent stages and both five-stage family-call arcs. Outcome matrices are covered for Ananya, Meera and Devika. This is strong regression coverage, not a proof of every combinatorial route or the entire later campaign.
- **Next:** complete the line-by-line Week One continuity/pacing pass, especially optional-scene callbacks and what Candy can know on each route; then reconcile the remaining Chapter Two runtime/script work. Do not start Android packaging or player testing yet.
- Asset-upload hold remains active; no artwork inspected or modified.

## Current handoff override — 26 December 2026 (Srinivasa dialogue voice pass)

- **Open PR #117:** [Ground Srinivasa's reflective dialogue in everyday details](https://github.com/candy222006/the-neighbours-remaster/pull/117). The PR is a focused runtime dialogue/test change; use the PR for the current head SHA and CI status.
- Adjusted Srinivasa's repeated polished advice across Monday, Tuesday, Wednesday, Thursday, Saturday and Sunday. The revised lines are grounded in routines on the lane, the two tea stalls, the back gate, mangoes, watering plants and neighbours getting used to one another. Stronger family-memory lines were retained where the reflective tone is earned.
- Added a regression test in `tests/chapter-one-voice.test.mjs` for the revised conversational lines and against the old repeated maxims. No scene order, choices, flags, schedules, relationships or save data changed.
- **Merged PR #116:** seven-day screenplay crosswalk completion and corrected narrative metrics, merge commit `2c50c6cf402eeb067fdbd1c269da257d158bb8c5`; exact PR-head CI run #51979545584 and post-merge main run #51979725233 passed 265 tests, story/relationship validation, TypeScript checking and production build.
- **Historical narrative metrics at that handoff:** 263 beats; 23,526 all-branch words; 5,420 shortest-route words; 10,849 longest-route words. These are authored-content counts, not playtime.
- **Next:** continue the character-specific voice pass with Saraswathi and the principal neighbours, then review optional-scene pacing and callback knowledge. Keep full campaign accessibility review separate; the three principal Week Two recovery checks do not certify the whole campaign.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (seven-day screenplay crosswalk complete)

- **Merged PR #115:** Monday M01–M05 runtime crosswalk, merge commit `52dbfb1467a1332088e346be9c94ca494f28513b`; exact PR-head CI run #51979093350 and post-merge main run #51979308660 both passed 265 tests, story/relationship validation, TypeScript checking and production build.
- **Merged PRs #109–#114:** completed Sunday through Tuesday crosswalks. Their exact PR-head CI and post-merge main CI passed: #51977472538/#51977586711, #51977780985/#51977906576, #51978049344/#51978176703, #51978289721/#51978405551, #51978531213/#51978677888, #51978818525/#51978961357.
- The first-pass screenplay now has a scene-by-scene route crosswalk for every day Monday–Sunday. A static reference check found 264 runtime scene keys and no unresolved scene/flag references in the crosswalks. This validates document references only; it is not a line-by-line dialogue review or playtest.
- **Historical narrative metrics at that handoff:** 263 beats; 23,526 all-branch words; 5,420 shortest-route words; 10,849 longest-route words. These are authored-content counts, not playtime.
- **Next:** perform the line-by-line dialogue/voice pass, focusing on character knowledge, Kannada-English naturalness, optional-scene pacing and callback accuracy. Continue the full campaign accessibility audit separately; Week Two recovery checks cover three principal neighbour introductions but do not certify the whole campaign.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Monday screenplay/runtime reconciliation)

- **Open PR #115:** [Reconcile Monday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/115). Documentation-only; use the PR for the current head SHA and CI status.
- Added an M01–M05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the expanded gate welcome, room/coffee choice, kitchen and optional family-memory conversations, separate afternoon/evening veranda scenes, and ordinary dinner close.
- Explicitly marks the first-pass family-photo inspection, distant Ananya cameo and Monday gathering-introduction choice as absent from current runtime. The two actual Monday family-memory flags are documented with their Sunday callback requirements. No runtime or test files changed.
- Existing coverage reviewed: `tests/story.test.mjs` checks scene reachability and chronological transitions; Sunday callbacks in the runtime require the matching Monday memory flags.
- **Merged PR #114:** Tuesday T01–T06 screenplay/runtime crosswalk, merge commit `e4194209ee214b6863f9eb8884ae8908f4719237`; exact PR-head CI run #51978818525 and post-merge main run #51978961357 passed.
- **Merged PR #113:** Wednesday W01–W04 screenplay/runtime crosswalk, merge commit `45f632e7e4308a11f34b2cb553c52c6618c08c34`; exact PR-head CI run #51978531213 and post-merge main run #51978677888 passed.
- **Merged PR #112:** Thursday H01–H05 screenplay/runtime crosswalk, merge commit `9c9e85784f460dce8fbb5a91e91e431bdb035aac`; exact PR-head CI run #51978289721 and post-merge main run #51978405551 passed.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 and post-merge main run #51978176703 passed.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** after Monday's crosswalk is merged, perform one seven-day consistency pass: confirm all first-pass sections point to current runtime IDs, all superseded choices are clearly marked, callback flags agree across days, and no day description contradicts an earlier route. Then address any genuine dialogue/voice gaps found by that pass.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Tuesday screenplay/runtime reconciliation)

- **Open PR #114:** [Reconcile Tuesday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/114). Documentation-only; use the PR for the current head SHA and CI status.
- Added a T01–T06 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the breakfast/delayed-departure routes, passing noticeboard mention, provision-shop recognition, mandatory tea-stall stop with optional drink/regulars, Ananya's garden introduction and deeper optional conversation, opt-in lane group, and afternoon homecoming.
- Corrected first-pass mismatches: the Tuesday noticeboard is not interactively read in this beat, the tea-stall stop itself is not optional, and the shopkeeper questions from the first pass are not separate runtime choices. No runtime or test files changed.
- Existing coverage reviewed: `tests/chapter-one-missed-encounters.test.mjs` checks both tea choices record the visit, the declined route does not imply Candy heard the regulars, the Saturday tea-stall callback remains accurate, and Ananya's lane group requires acceptance.
- **Merged PR #113:** Wednesday W01–W04 screenplay/runtime crosswalk, merge commit `45f632e7e4308a11f34b2cb553c52c6618c08c34`; exact PR-head CI run #51978531213 passed. Post-merge main run #51978677888 was queued at last check; refresh before claiming its result.
- **Merged PR #112:** Thursday H01–H05 screenplay/runtime crosswalk, merge commit `9c9e85784f460dce8fbb5a91e91e431bdb035aac`; exact PR-head CI run #51978289721 and post-merge main run #51978405551 passed.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 and post-merge main run #51978176703 passed.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Monday, then review the whole seven-day crosswalk for consistency and remaining dialogue/voice discrepancies. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Wednesday screenplay/runtime reconciliation)

- **Open PR #113:** [Reconcile Wednesday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/113). Documentation-only; use the PR for the current head SHA and CI status.
- Added a W01–W04 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the path/square/directions routes, Meera's optional green-path first meeting, the missed-meeting path, deeper work/personal-photo conversation, flag-gated evening recap and later homecoming.
- Explicitly marks the first-pass veranda introduction, Wednesday café branch, automatic camera-bag departure and Ananya cameo as not part of current Wednesday runtime. No runtime or test files changed.
- Existing coverage reviewed: `tests/story.test.mjs` checks the town-square return to the green path; `tests/chapter-one-missed-encounters.test.mjs` checks the Meera-specific evening gate and route-neutral recap.
- **Merged PR #112:** Thursday H01–H05 screenplay/runtime crosswalk, merge commit `9c9e85784f460dce8fbb5a91e91e431bdb035aac`; exact PR-head CI run #51978289721 passed. Post-merge main run #51978405551 was in progress at last check; refresh before claiming its result.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 and post-merge main run #51978176703 passed.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Tuesday, then Monday. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Thursday screenplay/runtime reconciliation)

- **Open PR #112:** [Reconcile Thursday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/112). Documentation-only; use the PR for the current head SHA and CI status.
- Added an H01–H05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records that all current Thursday preparation choices lead to the market, the optional list/directions and rain pause, shopping-before-Devika continuity, the folder-return first meeting, optional work/boundary conversation depth, and afternoon/night home follow-ups.
- Explicitly marks the first-pass stay-home market branch and standalone stationery-shop introduction as superseded by runtime. No runtime or test files changed.
- Existing coverage reviewed: `tests/chapter-one-missed-encounters.test.mjs` checks list-before-market and shopping-before-Devika rain-route continuity, plus the optional folder recap; `tests/story.test.mjs` checks neighbour boundaries and chronological transitions.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 passed. Post-merge main run #51978176703 was queued at last check; refresh before claiming its result.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Wednesday, then Tuesday and Monday. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Friday screenplay/runtime reconciliation)

- **Open PR #111:** [Reconcile Friday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/111). Documentation-only; use the PR for the current head SHA and CI status.
- Added a scene-by-scene F01–F04 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the mutually exclusive reading/garden/path choices, the quiet solo path, Ananya's optional garden introduction, noticeboard read/quick-look route, Saturday-plan flags, and Friday-night family/personal branches.
- Corrected a stale first-pass direction: the optional Meera/Ananya encounter picker is not part of Friday's green-path walk. Meera's scheduled first introduction is Wednesday (with later recovery routes); Ananya's optional Friday introduction is attached to the garden activity.
- Existing coverage reviewed: `tests/story.test.mjs` checks Friday morning route-neutrality, the Ananya garden meeting flag, family follow-ups and notebook truthfulness; `tests/chapter-one-missed-encounters.test.mjs` checks notebook accuracy after missed introductions. No runtime or test files changed.
- **Merged PR #110:** Saturday S01–S05 runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 passed. Post-merge main run #51977906576 was queued at last check; refresh before claiming its result.
- **Merged PR #109:** Sunday U01–U05 runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Thursday, then Wednesday through Monday. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Saturday screenplay/runtime reconciliation)

- **Open PR #110:** [Reconcile Saturday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/110). Documentation-only; use the PR for the current head SHA and CI status.
- Added a scene-by-scene S01–S05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It documents the Friday-plan resolution, three accepted/undecided/declined paths plus supplies-first arrival, attended versus stay-home routes, character-led tasks, the staged ensemble sequence, second contribution choice, tea/quiet split, and shared family dinner.
- Explicitly distinguishes the first-pass task list and compressed gathering sequence from the current runtime. No runtime or test files changed.
- Existing coverage reviewed: `tests/story.test.mjs` checks contribution outcomes, reachability and chronological transitions; `tests/chapter-one-missed-encounters.test.mjs` checks stay-home continuity, route-neutral dinner reflection and contribution-specific Sunday callbacks.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 passed. Post-merge main run #51977586711 was queued at last check; refresh before claiming its result.
- **Next:** continue chronological screenplay reconciliation with Friday, then Thursday through Monday. Keep code changes separate from screenplay corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Sunday screenplay/runtime reconciliation)

- **Open PR #109:** [Reconcile Sunday screenplay outline with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/109). Initial screenplay crosswalk commit: `4374d1a6a3ebc520faf6baf2356a779cbca51fdf`; handoff and roadmap updates are included on the same branch. Use PR #109 for the current head SHA and CI status; the change is documentation-only and awaits verification/merge.
- Added a scene-by-scene U01–U05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It documents the family/solo/home branches, lake convergence, Sunday visits to Ananya/Meera/Devika including missed-introduction recovery, optional group call, flag-gated evening callbacks and terminal Sunday-night close.
- Explicitly marks the first-pass passive gate-visibility description, dining-area recap and dusk timing as design intent superseded by runtime, preventing the older draft from being mistaken for current playable sequence.
- Existing automated coverage was reviewed: `tests/story.test.mjs` checks Sunday route distinction, callback gating, home activities and chronological transitions; `tests/chapter-one-missed-encounters.test.mjs` checks all three Sunday first-meeting recoveries and family-call access. No runtime or test files changed in this documentation pass.
- **Next:** continue chronological screenplay reconciliation with Saturday, then work backwards through Friday and earlier days. Keep runtime changes separate from documentation corrections and add tests only for uncovered behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Week Two recovery progression verification)

- **Merged PR #107:** [Verify missed neighbour introductions continue into later arc stages](https://github.com/candy222006/the-neighbours-remaster/pull/107). Test-only merge commit: `5d7260af0c96523a3e3d37467d631ac99fe53b75`.
- Extended `tests/chapter-one-missed-encounters.test.mjs` beyond checking that the Week Two first-meeting recovery appears. The real Ananya, Meera and Devika selectors are now tested for hand-off into their next authored stage after the recovery's completion flag is present: Ananya's Week Two square-design stage, Meera's consent stage and Devika's market-agreement stage. Separate assertions confirm the completed recovery does not replay at its original time/location.
- **Exact PR-head verification:** GitHub Actions run [#51974813141](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51974813141) passed on `b0e08aa8aea9dc001ebdb71e32f7789dbb663f22`. Post-merge main run #51974946831 was queued when this entry was written; refresh before claiming post-merge CI.
- Runtime story, schedules, relationships, save data and artwork were unchanged. This closes a specific progression-test gap for the three principal neighbour recoveries; it is not full campaign accessibility certification.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Next:** continue the Week One optional-scene/route-continuity audit and the scene-by-scene screenplay reconciliation. Keep each identified continuity issue grounded in the current runtime and protect it with an executable regression test. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week Two missed-introduction recovery verification)

- **Merged PR #106:** [Verify Week Two recovery for missed principal-neighbour introductions](https://github.com/candy222006/the-neighbours-remaster/pull/106). Test-only merge commit: `dc3f1b0b8ee36d3f000251c3f844c822328f0e3c`.
- Added executable regression coverage in `tests/chapter-one-missed-encounters.test.mjs` for the real Ananya, Meera and Devika arc selectors. With all Week One meeting flags absent, each selector offers its authored first-meeting recovery at the correct Week Two day/period/location; every response sets that character's `met-*` flag and completes the intended introductory stage. Separate assertions confirm none of the three recovery scenes appears during Week One.
- The test helper now resolves the relative TypeScript import graph for Ananya's modular arc before importing it from the test runner. The first two CI attempts exposed, respectively, a quote typo and the test runner's data-URL limitation with relative imports; both were corrected. **Final exact-head verification:** GitHub Actions run [#51973870997](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51973870997) passed story/relationship validation, TypeScript checking and production build on `7b6de0e54d83dad73a2c9fd5192030bcfb3e13f2`.
- Runtime behaviour was not changed. This verifies first-meeting recovery for the three principal neighbour leads; it is not full campaign accessibility certification.
- **Runtime main at merge:** `dc3f1b0b8ee36d3f000251c3f844c822328f0e3c`. Post-merge main run #51973983125 was queued when this handoff was written; refresh before claiming post-merge CI.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Next:** continue the Week One chronological continuity and optional-scene review, then reconcile the first-pass screenplay against runtime. Keep any newly found route issues backed by executable regression tests. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One Ananya/Devika voice touch-up)

- **Merged PR #105:** [Add two natural Kannada switches to Ananya and Devika's Week One scenes](https://github.com/candy222006/the-neighbours-remaster/pull/105). Runtime merge commit: `7f84c034a9656f5a67f837988a18f25f1bf1e942`.
- Added one natural Kannada-English phrase to Ananya's Friday conversation about protecting personal time (`friday-ananya-work`) and one concise Kannada reply to Devika's Saturday watering-rota exchange (`saturday-team-devika`). These were two identified English-only spoken scenes; the additions preserve Ananya's warm, practical tone and Devika's measured, dry humour.
- Added targeted assertions for both exact scenes in `tests/chapter-one-voice.test.mjs`. Only dialogue and tests changed; scene order, schedules, choices, flags, relationship effects and save data are unchanged.
- **Verification:** GitHub Actions run [#51973105492](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51973105492) passed on exact PR head `22e7a2188a2582ef143f815bb1a1c08606edc35e`: story/relationship validation, TypeScript checking and production build. Post-merge main run #51973245161 was queued when this handoff was written; refresh before claiming post-merge CI.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Runtime main at merge:** `7f84c034a9656f5a67f837988a18f25f1bf1e942`. Next, continue the Week One chronological read-through and audit optional-scene recovery/route continuity, then reconcile the first-pass screenplay against runtime. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (complete Amma and Nandini family-arc voice pass)

- **Merged PR #104:** [Carry Amma and Nandini's Kannada-English voice through Weeks Four to Six](https://github.com/candy222006/the-neighbours-remaster/pull/104). Runtime merge commit: `76f61d778a48634b958c719dbfa20c4685f84af7`.
- Completed the contextual Kannada-English pass across all ten existing multi-week family-call stages: Lakshmi/Amma's Weeks Two–Six walking, cooking, friendship, home-memory and personal-rhythm stages; Nandini's Weeks Two–Six course, room-project, busy-week, finished-project and next-step stages. The six new Week Four–Six phrases preserve Amma's warm, grounded register and Nandini's quick, familiar sibling voice.
- Extended `tests/family-arcs.test.mjs` so each of the ten stages is checked for Kannada in its actual event text or a meaningful choice response. The PR changed only dialogue and regression tests; stage order, schedules, choices, flags, relationship effects, save data and progression rules are unchanged.
- **Verification:** GitHub Actions run [#51972131620](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51972131620) passed on exact PR head `7a94aab8b243f8b7573bbd04e8714d4908407fba`: story/relationship validation, TypeScript checking and production build. Post-merge main run #51972266502 was queued when this handoff was written; refresh before claiming post-merge CI.
- The voice guide now includes a dedicated Lakshmi/Amma direction. No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Runtime main at merge:** `76f61d778a48634b958c719dbfa20c4685f84af7`. Next, continue the Week One voice/continuity audit across neighbours and family, then complete optional-scene/missed-encounter review and screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Amma and Nandini family-arc voice pass)

- **Merged PR #103:** [Bring Amma and Nandini's longer calls closer to their family voice](https://github.com/candy222006/the-neighbours-remaster/pull/103). Runtime merge commit: `80ab4d3613b43d8ccc709905a1d7975d246e81ad`.
- Added four contextual Kannada-English lines across the existing Week Two–Three family arcs: two in Lakshmi/Amma's walking and cooking conversations, and two in Nandini's course and room-project conversations. Amma stays warm and practical; Nandini stays quick, personal and lightly teasing.
- Added regression coverage in `tests/family-arcs.test.mjs` for the actual authored event text/choice responses and Kannada code points. Runtime changes are limited to dialogue; no arc stages, schedules, choice structure, flags, relationship effects or save data changed.
- **Verification:** GitHub Actions run [#51971196632](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51971196632) passed on exact PR head `9712fb6d29e9cf3b510958f2fab7bcd55350d296`: story/relationship validation, TypeScript checking and production build. Post-merge main run #51971873298 was queued when this handoff was written; refresh before claiming post-merge CI.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Runtime main at merge:** `80ab4d3613b43d8ccc709905a1d7975d246e81ad`. Next, continue the voice audit through the remaining Amma/Nandini arc stages and other household conversations, then complete optional-scene/missed-encounter review and screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Devika extended Kannada-English voice pass)

- **Merged PR #102:** [Give Devika's familiar conversations a more natural Kannada-English voice](https://github.com/candy222006/the-neighbours-remaster/pull/102). Main merge commit: `2aeb6e9ba21914de5ccb6b47093240fb03f79fba`.
- Added restrained Kannada-English code-switching to four existing Week One conversations: Thursday's work-boundary and personal-time branches, Saturday's community rota exchange, and Sunday's tea-stall visit. Devika remains composed, precise and dryly humorous; the Kannada appears in familiar local exchanges, not as slang in her professional explanations.
- Added regression coverage in `tests/chapter-one-voice.test.mjs` for all four scenes and two phrase-level anchors. Corrected the Kannada Unicode-range assertion before final verification so it checks Kannada characters rather than accidentally matching ASCII.
- **Verification:** GitHub Actions run [#51970768175](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51970768175) passed story/relationship validation, TypeScript checking and the production build on exact PR head `aaabbb2cab81faf2c84279ffa51bcef8fa176af8`.
- No scene availability, choices, flags, relationship effects, save data, beat count or authored-word metrics changed. No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Latest main:** `2aeb6e9ba21914de5ccb6b47093240fb03f79fba`. Continue the Week One voice pass across other neighbour and household conversations, then complete optional-scene/missed-encounter review and screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Ajja/Ajji recurring-story voice pass)

- **Merged PR #101:** [Bring Ajja and Ajji's recurring stories closer to their spoken voices](https://github.com/candy222006/the-neighbours-remaster/pull/101). Main merge commit: `672f4c811c88f580d72bff6b0453dfe3e5114b49`.
- Added contextual Kannada-English speech to all eight recurring grandparent arc scenes: four for Srinivasa (Ajja) and four for Saraswathi (Ajji). Ajja's lines remain measured and quietly wry; Ajji's remain practical and matter-of-fact. No story gates, schedules, relationship effects, memories, save data or beat counts changed.
- Added a regression test in `tests/grandparent-arcs.test.mjs` requiring Kannada in spoken dialogue across all eight scenes and checking distinct Ajja/Ajji voice anchors.
- **Verification:** GitHub Actions run [#51969847174](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51969847174) passed story/relationship validation, TypeScript checking and the production build on the exact PR head `c6bef70fee6f47c1f4cb35cb1cff6da8d5023450`. The first PR run on the earlier head also passed, but the later exact-head run is the verification recorded here.
- Historical runtime metrics at that snapshot: 263 beats; 23,515 all-branch words; 5,422 shortest-route words; 10,838 longest-route words. These are authored-content counts, not playtime.
- No character artwork was inspected, changed, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Latest runtime merge:** `672f4c811c88f580d72bff6b0453dfe3e5114b49` (the subsequent main commits update this handoff and roadmap only). Continue the Week One character-led voice pass through neighbour and household conversations, then finish the missed-encounter/optional-scene review and line-by-line screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Saturday editorial correction and afternoon environment continuity)

- **Merged PR #99:** [Fix duplicated phrase in Saturday reflection](https://github.com/candy222006/the-neighbours-remaster/pull/99). Main merge commit: `ffb024827fcf377a52b4d21f4cc37ff35eb98fd9`. Corrected the duplicated wording to “I realise I know only a fraction of what each person brought to it” and added a regression assertion. GitHub Actions run [#51967021276](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51967021276) passed.
- **Merged PR #100:** [Give afternoon lane scenes the correct light](https://github.com/candy222006/the-neighbours-remaster/pull/100). Main merge commit: `c634827436ea862b6de8df37447d58492f7e9256`. Added the `afternoon-lane` background treatment and applied it to Friday's afternoon noticeboard scenes and Sunday's afternoon neighbour walk; registered it in the background type and lane location, with a regression test for all three scenes. GitHub Actions run [#51968564873](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51968564873) passed story/relationship validation, TypeScript checking and the production build.
- No narrative beat count or authored-word metrics changed in these two PRs. No character artwork was inspected, changed, generated or integrated; the asset-upload hold remains active.
- Sunday review covered the family outing, solo outing, stay-home route, optional neighbour visits, family group call and shared close. The scene/route graph and first-person narration checks were reviewed; this is not a full campaign accessibility certification or a complete line-by-line screenplay reconciliation.
- **Latest main:** `c634827436ea862b6de8df37447d58492f7e9256`. Week One remains in editorial finish. Continue chronological dialogue and code-switching review, missed-encounter recovery and optional-scene pacing, then reconcile the screenplay. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Saturday choice-pacing and voice-direction pass)

- **Merged PR #98:** [Make Saturday reflection choice meaningful and sharpen Week One voices](https://github.com/candy222006/the-neighbours-remaster/pull/98). Main merge commit: `2a58d17f4058a2c41c5ba641a6e5a8fe6e714346`.
- The Saturday dinner setup no longer pre-answers the optional question about what Ananya, Meera and Devika contributed. The overview now stays accurate whether Candy attended or stayed home; the dedicated follow-up supplies the fuller neighbour stories only when chosen.
- Added working, character-specific voice direction for Saraswathi, Srinivasa, Ananya, Meera, Devika, Nandini and local vendors/regulars. Added regression tests for distinct voice anchors and for the Saturday follow-up not repeating its answer in the setup.
- **Verification:** GitHub Actions run [#51966310412](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51966310412) passed **255/255 tests**, story/relationship validation, TypeScript checking and the production build. Runtime metrics: **263 beats; 23,515 all-branch words; 5,422 shortest-route words; 10,838 longest-route words.** The separate narrative-length test reports 23,258 authored scene words and a 12,815-word longest path under its own counting method; do not mix those measures. All counts are authored content, not playtime.
- Files changed: `src/story/chapter-1.ts`, `tests/chapter-one-missed-encounters.test.mjs`, `tests/chapter-one-voice.test.mjs`, `docs/CHAPTER-1-SCRIPT.md`, and `docs/KANNADA-ENGLISH-VOICE-GUIDE.md`.
- Week One remains unfinished. Continue the seven-day character/voice review, Kannada-English naturalness pass, optional-scene and missed-encounter audit, Sunday close review and full screenplay reconciliation. No artwork was inspected or changed; the asset-upload hold remains active. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Wednesday–Saturday route-continuity pass)

- **Latest main:** `6c40191c751a453cadf51088928e4854f5111f11`. **Merged PR #97:** [Keep Wednesday and Saturday reflections route-accurate](https://github.com/candy222006/the-neighbours-remaster/pull/97).
- The seven-day review found and corrected three route/choice continuity problems: Wednesday's evening recaps now use only details shared by the green-path and town-square routes and do not imply Candy met Meera after choosing to keep walking; Thursday's later dinner no longer overrides the optional choice to tell the grandparents about Devika's folder encounter; Saturday's shared dinner reflection now has Ajja and Ajji describe the neighbours' contributions, so the stay-home route does not give Candy unearned observations. The Saturday location is consistently called the shared corner, not the separate town square.
- **Verification:** PR GitHub Actions run [#51965082539](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51965082539) passed all **254 tests**, story/relationship validation, TypeScript checking and the production build. Historical Chapter One metrics at that snapshot: **263 beats; 23,528 all-branch words; 5,435 shortest-route words; 10,851 longest-route words.** These are authored-content metrics, not playtime.
- The runtime and screenplay reconciliation index were updated together. **Week One is still not finished:** continue the full character-specific dialogue/voice pass, natural Kannada-English review, optional-scene pacing and recovery audit, and line-by-line screenplay reconciliation. This pass corrected specific continuity issues; it is not a certification of every route or the whole campaign accessibility standard.
- No artwork was inspected, changed or integrated; the asset-upload hold remains active. Do not request interim browser playtesting. The user's first playthrough remains reserved for the completed Android build; Android packaging remains deferred.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold.

## Current handoff override — 26 December 2026 (Sunday family-call continuity pass)

- **Latest runtime main:** `190442bdda3938466f4299a99253025b4a6b8850`. Post-merge GitHub Actions run [#51962948973](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51962948973) passed all **254 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #95:** [Keep Sunday family call accurate after missed outings](https://github.com/candy222006/the-neighbours-remaster/pull/95). Arjun's optional Sunday group-call conversation no longer claims Candy visited the tea stall, market or green path or attended Saturday's gathering. The family call remains coherent after the stay-home route and other optional-route combinations.
- Historical Chapter One metrics from that post-merge verification: **263 beats; 23,617 all-branch words; 5,531 shortest-route words; 10,947 longest-route words.** These are authored-content metrics, not measured playtime.
- Friday and Saturday continuity work is recorded in the preceding handoff override and the runtime reconciliation index. **Week One is still not finished.** Continue the seven-day read-through, character-specific voice and natural Kannada-English review, optional-scene pacing, missed-introduction recovery review, Sunday close review and line-by-line screenplay reconciliation. The family-call pass is not a full Sunday audit.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Friday and Saturday route-continuity pass)

- **Latest runtime main:** `3368331b37617f7a6b0f406b89cdffa5f95cc56b`. Post-merge GitHub Actions run [#51962486534](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51962486534) passed all **253 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #91:** [Keep Friday notebook moments within Friday's chronology](https://github.com/candy222006/the-neighbours-remaster/pull/91). Removed a Saturday photograph-permission moment from Friday night's notebook. The later PR #93 replaces the whole entry with a route-neutral reflection.
- **Merged PR #92:** [Keep Saturday stay-home and attended routes distinct](https://github.com/candy222006/the-neighbours-remaster/pull/92). The three Saturday stay-home afternoon choices now flow through their own `saturday-home-end` transition rather than the attended-only narration that sends Candy past the shared corner. The shared dinner conversation no longer assumes Candy attended the gathering. PR #90 was closed as superseded by this complete correction.
- **Merged PR #93:** [Keep Friday notebook accurate after missed introductions](https://github.com/candy222006/the-neighbours-remaster/pull/93). The optional Friday notebook now uses household moments available on every route; it no longer assumes Candy visited the shop or tea stall or met Ananya, Meera and Devika.
- Historical Chapter One metrics from that post-merge verification: **263 beats; 23,620 all-branch words; 5,531 shortest-route words; 10,950 longest-route words.** These are authored-content metrics, not measured playtime.
- The structural route and chronology guards remain in place, but **Week One is not finished**. Continue the full seven-day read-through, character-specific voice and natural Kannada-English review, optional-scene pacing, missed-introduction recovery review, Sunday close review and line-by-line reconciliation of the first-pass screenplay against runtime.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One editorial pass)

- **Latest runtime main:** `fbaa063b9f9c09786ae92ad004caaac327483550`. Post-merge GitHub Actions run [#51957997966](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51957997966) passed all **249 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #78:** [Keep Wednesday continuity coherent when Meera is missed](https://github.com/candy222006/the-neighbours-remaster/pull/78). Meera-specific Wednesday evening dialogue is gated by `met-meera`; a route-neutral alternative remains for players who do not approach her.
- **Merged PR #80:** [Keep Wednesday recaps accurate across both exploration routes](https://github.com/candy222006/the-neighbours-remaster/pull/80). Wednesday dialogue no longer assumes the optional square route or bakery entry.
- **Merged PR #81:** [Keep Tuesday and Thursday market routes consistent](https://github.com/candy222006/the-neighbours-remaster/pull/81). Both tea-stall choices record the visit without creating an Ananya memory; downstream callbacks and homecoming text work whether Candy orders tea or declines. Thursday's rain route completes the shopping before Devika's folder encounter.
- **Merged PR #82:** [Record the latest Week One continuity pass](https://github.com/candy222006/the-neighbours-remaster/pull/82), updating the handoff and roadmap.
- **Merged PR #83:** [Prepare Thursday's shopping list before every market route](https://github.com/candy222006/the-neighbours-remaster/pull/83). The list exists before all three departure choices; the optional list scene reviews it.
- **Merged PR #84:** [Make Friday's closing narration route-neutral](https://github.com/candy222006/the-neighbours-remaster/pull/84). The shared recap no longer claims Candy completed all three mutually exclusive morning activities.
- **Merged PR #85:** [Align Saturday contribution callbacks with the scenes](https://github.com/candy222006/the-neighbours-remaster/pull/85). Meera's camera-bag/cloth callback and Devika's sign-up-sheet callback now reflect what Saturday establishes; Ananya's listening callback is supported by the Saturday route.
- **Merged PR #86:** [Add Chapter One runtime reconciliation and refresh handoff](https://github.com/candy222006/the-neighbours-remaster/pull/86). The first-pass screenplay now contains a day-by-day runtime index and explicitly defers to runtime source for exact dialogue/flags.
- **Merged PR #87:** [Polish Sunday visit label and Friday notebook wording](https://github.com/candy222006/the-neighbours-remaster/pull/87). The Meera Sunday visit points to her studio and the notebook describes people, not roles, as people encountered.
- **Merged PR #88:** [Make Ananya's lane group invitation opt-in](https://github.com/candy222006/the-neighbours-remaster/pull/88). The group chat flag is set only after Candy accepts; declining leaves the optional group chat locked.
- Current Chapter One metrics from the post-merge verification: **262 beats; 23,542 all-branch words; 5,545 shortest-route words; 10,958 longest-route words.** These are authored-content metrics, not playtime.
- The reconciliation index is in place, but the **line-by-line dialogue reconciliation is still incomplete**. Continue the seven-day read-through, character-specific voice and natural Kannada-English review, optional-scene pacing, missed-introduction recovery review and Sunday close review. Do not expand Chapter Two or start unrelated systems work until the Week One finish gate is passed.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One editorial pass)

- **Latest runtime main:** `fa3df50069fe4e1c8cce58edabb17bbbdc8adabc`. Post-merge GitHub Actions run [#51957110208](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51957110208) passed all **247 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #78:** [Keep Wednesday continuity coherent when Meera is missed](https://github.com/candy222006/the-neighbours-remaster/pull/78). Meera-specific Wednesday evening dialogue is gated by `met-meera`; a route-neutral alternative remains for players who do not approach her.
- **Merged PR #80:** [Keep Wednesday recaps accurate across both exploration routes](https://github.com/candy222006/the-neighbours-remaster/pull/80). Wednesday dialogue no longer assumes the optional square route or bakery entry.
- **Merged PR #81:** [Keep Tuesday and Thursday market routes consistent](https://github.com/candy222006/the-neighbours-remaster/pull/81). Both tea-stall choices record the visit without creating an Ananya memory; downstream callbacks and homecoming text work whether Candy orders tea or declines. Thursday's rain route completes the shopping before Devika's folder encounter, with the purchases reflected accurately at home.
- **Merged PR #82:** [Record the latest Week One continuity pass](https://github.com/candy222006/the-neighbours-remaster/pull/82), updating this handoff and the roadmap.
- **Merged PR #83:** [Prepare Thursday's shopping list before every market route](https://github.com/candy222006/the-neighbours-remaster/pull/83). The list exists before all three departure choices; the optional list scene is now a review rather than the only route that creates it.
- **Merged PR #84:** [Make Friday's closing narration route-neutral](https://github.com/candy222006/the-neighbours-remaster/pull/84). The shared recap no longer claims Candy completed all three mutually exclusive morning activities.
- **Merged PR #85:** [Align Saturday contribution callbacks with the scenes](https://github.com/candy222006/the-neighbours-remaster/pull/85). Meera's camera-bag/cloth callback and Devika's sign-up-sheet callback now reflect what the Saturday scenes establish; Ananya's listening callback is supported by the Saturday route.
- Current Chapter One metrics from the post-merge verification: **261 beats; 23,475 all-branch words; 5,528 shortest-route words; 10,904 longest-route words.** These are authored-content metrics, not playtime.
- `docs/CHAPTER-1-SCRIPT.md` now has a runtime reconciliation index, but the **line-by-line dialogue reconciliation is still incomplete**. Continue the seven-day read-through, Friday–Sunday continuity, character-specific voice and natural Kannada-English review, optional-scene pacing, and Sunday close review. Do not expand Chapter Two or start unrelated systems work until the Week One finish gate is passed.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One route-continuity pass)

- **Latest main:** `b021ceec5a13d486e7c3e47b6ed95e760c99c763`. Post-merge GitHub Actions run [#51955465441](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51955465441) passed all **244 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #78:** [Keep Wednesday continuity coherent when Meera is missed](https://github.com/candy222006/the-neighbours-remaster/pull/78), squash commit `2d509478dd976bdca86a118a94a99d718a38b9fe`. The Meera-specific Wednesday evening conversation now requires the existing `met-meera` flag; a separate path conversation remains available when Candy saw her but chose not to approach. Wednesday dinner no longer claims Candy met her.
- **Merged PR #80:** [Keep Wednesday recaps accurate across both exploration routes](https://github.com/candy222006/the-neighbours-remaster/pull/80), squash commit `b89c9b17663e4706f7bdf9193235018bd876f098`. Both Wednesday evening routes now describe the walk actually taken and do not assume the player visited the square or entered the bakery.
- **Merged PR #81:** [Keep Tuesday and Thursday market routes consistent](https://github.com/candy222006/the-neighbours-remaster/pull/81), squash commit `b021ceec5a13d486e7c3e47b6ed95e760c99c763`. Tuesday records a tea-stall visit whether Candy orders tea or declines, removes an unrelated Ananya memory, and keeps the recap/callback valid for either choice. Thursday's rain-wait route now completes the shopping before Devika's encounter; the list, purchases and homecoming details agree. Saturday's tea-stall callback no longer assumes Candy bought a drink.
- PR #79 was closed as a superseded branch after the base moved; its Tuesday corrections are included in merged PR #81.
- Current Chapter One metrics from the post-merge verification: **261 beats; 23,386 all-branch words; 5,513 shortest-route words; 10,889 longest-route words.** These are authored-content metrics, not playtime.
- **Week One is still not finished.** Continue the seven-day editorial review: remaining Friday–Sunday continuity, optional-scene pacing and callbacks, character-specific voice, natural Kannada-English review, and reconciliation of `docs/CHAPTER-1-SCRIPT.md` with the runtime story. Do not expand Chapter Two or start unrelated systems work until this finish gate is passed.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

# THE NEIGHBOURS — ChatGPT Project Handoff

## Current handoff override — 26 December 2026 (Week One editorial finish active)

- **Merged PR #73:** [Polish the Week One Saturday closing narration](https://github.com/candy222006/the-neighbours-remaster/pull/73), squash commit `decafa68b10b81cd49db089cc64bff0c0299420a`. Removed repeated Saturday closing prose and corrected three contextual Saturday callbacks so contribution flags, relationship effects and memories unlock the matching Sunday follow-ups.
- **Merged PR #74:** [Keep the Wednesday town-square route geographically coherent](https://github.com/candy222006/the-neighbours-remaster/pull/74), squash commit `af79a2fd212c18bc05066c9d082677e812d263a7`. Added a first-person return transition from the town square to the green path before Meera's encounter.
- **Merged PR #75:** [Audit Week One routes with real contextual flags](https://github.com/candy222006/the-neighbours-remaster/pull/75), squash commit `8ebda91e01df9db878a48d283593791b7042263c`. Added route-state traversal that applies scene entry flags and choice effects, verifies every authored scene is reachable under real flag requirements, and checks each contextual callback can be reached after earning its prerequisite on the same route.
- **Merged PR #76:** [Guard Week One chronology across every story choice](https://github.com/candy222006/the-neighbours-remaster/pull/76), squash commit `a833be398cff5db76d9c0c181c63d423c270d1e2`. Added regression coverage requiring all 260 scenes to declare valid day/period metadata and every story transition to move forward or stay within the same period. The source audit found no current chronology regressions.
- All four PRs passed their relevant GitHub Actions checks. Latest post-merge main verification **#51947733341 passed story/relationship validation, TypeScript checking and the production build**. Current main: `a833be398cff5db76d9c0c181c63d423c270d1e2`.
- Latest Chapter One metrics: **260 beats; 23,170 all-branch words; 5,274 shortest-route words; 10,784 longest-route words.** These are authored-content counts, not playtime.
- **Week One is not yet declared finished.** The structural route and chronology guards are in place; the next work is the full editorial read-through: scene-to-scene continuity, character-specific voice, natural Kannada-English dialogue, optional scene pacing, missed-introduction recovery, and a satisfying Sunday close. Reconcile the first-pass screenplay in `docs/CHAPTER-1-SCRIPT.md` with the final runtime story before calling the week complete.
- Do not expand Chapter Two or start unrelated systems work until Week One passes this finish gate. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Asset-upload hold remains active; do not inspect, modify, generate, review or integrate uploaded artwork. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One continuity pass merged)

- **Merged PR #71:** [Keep Saturday reflections coherent after missed first meetings](https://github.com/candy222006/the-neighbours-remaster/pull/71). Squash merge: `528d4793516d9a56fdee21f61240bcc7111ce6c3`.
- The Saturday evening reflection now grounds its description of Ananya, Meera and Devika in what Ajja and Ajji tell Candy. The optional neighbour follow-up asks the grandparents what each person contributed, so it remains coherent if Candy missed all three first introductions.
- Added regression coverage for the missed-all-introductions route. **PR verification run #51943503266 passed all 233 tests, TypeScript checking and the production build. Post-merge main verification run #51943652247 also passed.**
- Latest source-derived Chapter One metrics: **259 beats; 23,130 all-branch words; 5,272 shortest-route words; 10,781 longest-route words; 254,931,115,052,630,016,000 complete routes.** These are content metrics, not playtime.
- **Next task:** continue the seven-day editorial review, focusing on remaining day-to-day transitions, character-specific voice and optional-route continuity. Do not start Chapter Two runtime expansion until Week One is sufficiently polished. The user's first playthrough remains reserved for the completed Android build; do not request browser playtesting.
- Asset-upload hold remains active. Do not inspect or integrate artwork. Android packaging remains deferred until the game and approved assets are ready.

**Last audited:** 26 December 2026  
**Repository:** `candy222006/the-neighbours-remaster`  
**Primary branch:** `main`  
**Latest main code revision audited:** `528d4793516d9a56fdee21f61240bcc7111ce6c3` (PR #71 Week One continuity pass merged)  
**Merged PR:** [#31 — Replace placeholder homes with the canonical six-house neighbourhood](https://github.com/candy222006/the-neighbours-remaster/pull/31)  
**Merged PR:** [#30 — Add persistent project handoff and repair neighbour-home test syntax](https://github.com/candy222006/the-neighbours-remaster/pull/30) (squash merged)
**Merged PR:** [#37 — Add independent long-term stories for Lakshmi and Nandini](https://github.com/candy222006/the-neighbours-remaster/pull/37)
**Merged PR:** [#38 — Centralise family-call routing and reconcile implementation docs](https://github.com/candy222006/the-neighbours-remaster/pull/38)
**Merged PR:** [#39 — Migrate Ravi Stores purchases to shared interactions](https://github.com/candy222006/the-neighbours-remaster/pull/39)
**Merged PR:** [#40 — Make service purchases atomic across wallet and inventory](https://github.com/candy222006/the-neighbours-remaster/pull/40)
**Merged PR:** [#69 — Polish Week One dialogue readability and first-person POV](https://github.com/candy222006/the-neighbours-remaster/pull/69)
**Merged PR:** [#71 — Keep Saturday reflections coherent after missed first meetings](https://github.com/candy222006/the-neighbours-remaster/pull/71)

 > This file is the session-resumption index, not a replacement for the design bibles or source code. Re-check GitHub before acting: commit heads, PRs, workflow status and code may have changed since this note was written.

## Current handoff override — 26 December 2026 (Daily family presence merged)

- **Latest family-presence code revision:** `066c63fb16ff7ea642ae95f84fbe1d0371d7ee9a` (includes the Tuesday opening-beat date tag and Nandini's Week Two course-timeline continuity correction); PR #49 was squash-merged as `96386bc7d408c753cef813e76d9b47bf74258af6`., “Bring Amma and Nandini into Candy's everyday life from Day One,” is squash-merged. Its branch-head verification run [#51930606202](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51930606202) succeeded, including the repository test/relationship validation step, TypeScript check and production build. The post-merge main run [#51930732079](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51930732079) was queued at this handoff update; refresh its result before relying on main verification.
- **Family presence correction is implemented:** `src/story/family-checkins.ts` contains 42 distinct daily check-ins for Lakshmi (Amma) and 42 for Nandini (Akka), one from each on every in-game day across Weeks One–Six. The phone exposes both family contacts from the opening scene, cumulative private-chat history, saved replies, unread badges/notifications and direct call actions. The messages are distinct in voice and subject; they are not just repeated food/sleep checks.
- The existing five-stage optional arcs for Lakshmi and Nandini across Weeks Two–Six remain unchanged and are layered over their already-established daily relationship. Existing Friday individual calls and Sunday group video call remain. Optional phone calls during Chapter One do not advance or overwrite its authored story clock; free-roam calls still consume their normal period. Save schema remains v9; no migration was added.
- Tests added at `tests/family-checkins.test.mjs` cover all 42 days, all 84 unique messages, replies, first-day presence, phone integration, Chapter One day continuity across untagged beats, and the Tuesday opening breakfast's explicit date. The Tuesday metadata and Nandini timeline follow-up run [#51931062757](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51931062757) succeeded, including tests, TypeScript and production build. Automated verification passed on the merged PR head. **A manual browser playthrough has not yet been performed**, so visual interaction and pacing still need a real playtest.
- Design canon and status are recorded in `docs/CHARACTER-BIBLE.md`, `docs/CHAPTER-1-SCRIPT.md`, `docs/DEVELOPMENT-ROADMAP.md` and `README.md`.
- **Other open work:** PR #48 contains the first Chapter Two shared-space story slice; its branch-head verification run [#51907466387](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51907466387) succeeded, but it remains open and must be checked for mergeability/verification against the new main. PR #42 remains a draft dialogue polish pass. PR #26 remains stale/incompatible; do not merge it as-is. PR #1 remains under the asset-upload hold and must not be inspected.
- Asset-upload hold remains active. Do not inspect, modify, generate, review or integrate uploaded art until the user explicitly lifts it. Android packaging remains the final milestone and is still deferred.


## Current handoff override — 26 December 2026 (Chapter Two writing pass)

- **Latest main:** `53e4d83f7e63286ea24f5c032621553bc67951f2`. PR #41, “Plan the long-form Neighbours narrative campaign,” was squash-merged as `db9560503db9444380617f46901fc1c654c3b07d`; PR #44, “Register adult Shetty and Nayak residents for story arcs,” was squash-merged as this latest main commit. PR #44 verification run #51906539310 succeeded, including story validation, TypeScript and production build. The merged campaign document is a production proposal, not new locked canon or playable later-chapter content.
- **Current work branch:** `story/chapter-two-script`, based on the post-PR-41 main. It contains a substantial first draft at `docs/CHAPTER-2-SCRIPT.md` for 15–28 June 2026, “The Shape of Ordinary Days.” The script centres on a resident-owned shared-space trial and includes optional scenes for the established adult neighbours, Shetty/Nayak households and grandparents, while preserving Lakshmi/Nandini's separate family-call arcs.
- The script is **documentation only** at this point. No Chapter Two runtime scenes, schedules or UI have been implemented. A first line-by-line schedule audit is recorded in `docs/CHAPTER-2-SCRIPT.md`. Its adult-character prerequisite has now been resolved by PR #44: Kiran, Deepa, Sandeep and Kavitha have their own CharacterKeys, relationship/memory records, People entries and additive version-nine save restoration. The remaining exact scene windows still need runtime tests.
- PR #41's source-derived Chapter One audit is authoritative for current metrics: 258 story beats; 23,302 words across all branches; shortest complete route 5,486 words; longest complete route 10,283 words. Do not repeat the older 12,144-word estimate as a measured route.
- Existing code baseline remains the seven-day Chapter One plus optional arcs, free-roam simulation, save schema v9 and current interaction systems. Manual browser playthrough remains outstanding; no playtime claim is made.
- **Next action:** implement the first Chapter Two shared-space slice through the existing character-arc event system, using the now-registered adult characters where appropriate. Preserve all current arc priorities and missed-scene behaviour; add route and save tests before expanding the rest of the chapter. Asset-upload hold remains active; Android packaging remains deferred.
- PR #26 remains open and stale/incompatible; do not merge it as-is. PR #1 remains under the asset hold and must not be inspected. 

## Current handoff override — 26 December 2026

Latest audited code main is f1c0f0521fd27d730b858f2b464d029c31c8828e. PRs #34–#40 are merged. PR #39 migrated Ravi Stores purchases to the shared atomic interaction engine; PR #40 migrated `recordExpense` and its service-purchase callers. Wallet and inventory changes are now applied atomically for market/pharmacy purchases; tea-stall, café and bakery payments use the same engine path. PR #40 verification run #51863288394 passed 187 tests, TypeScript and production build. Post-merge main verification run #51863363458 is queued at the time of this handoff update; refresh its status before further edits. The transaction ledger, journal outcomes and version-nine save shape are preserved. PR #38 centralized family-call routing and corrected stale docs. Neighbour-home runtime integration was completed by PRs #32/#33. Manual browser playthrough remains outstanding and is not claimed. Next safe work: audit and migrate non-purchase service actions (inspection, talk, seating, collect/wait) only where the shared engine can represent their consequences without duplicating relationship, journal or order state; then reassess connected-room navigation and manual playtesting availability.

## 1. What to read first in a fresh chat

1. `AGENTS.md` — required assistant workflow and non-negotiable rules.
2. This file — current state, blocker and exact next task.
3. `README.md` and `docs/DEVELOPMENT-ROADMAP.md` — project overview and live implementation roadmap.
4. Relevant design references:
   - `docs/GAME-DESIGN.md`
   - `docs/WORLD-BIBLE.md`
   - `docs/CHARACTER-BIBLE.md`
   - `docs/KANNADA-ENGLISH-VOICE-GUIDE.md`
   - `docs/INTERACTIVE-WORLD-ARCHITECTURE.md`
   - chapter-specific story/implementation specs.
5. Inspect current `main`, open PRs, latest Actions run and the source/tests for the next task. Do not assume the state below is still current without checking.

## 2. Project identity — do not regress

- Android-first, portrait-friendly, offline-capable 2D visual novel + life simulation + relationship drama.
- First-person Candy POV; no third-person Candy portrait/avatar.
- Stack: Vite, TypeScript, DOM/CSS, browser-native APIs and Anime.js 4.5.0.
- The old 3D/Three.js prototype direction was abandoned. Do not reintroduce 3D free-roam.
- Browser build is the development/test surface. Android WebView is intended; packaging and real-device validation are final-stage work.
- Current daily simulation uses morning, afternoon, evening and night periods, authored NPC schedules and time-cost actions. It is not continuous real-time simulation.
- Offline capability is a core requirement.

## 3. Canon anchors

- Candy: male, 20, 5'9", first-person protagonist, from a financially comfortable Bengaluru family.
- Candy is staying in his paternal grandparents' existing home/property. The property belongs to Srinivasa Rao and Saraswathi Rao, not Candy or his parents.
- The six principal homes are exactly:
  1. Paternal grandparents' existing home.
  2. Ananya Rao's home.
  3. Devika Menon's home.
  4. Meera Iyer's home.
  5. Shetty family home.
  6. Nayak family home.
- Current principal character ages: Ananya 34, Devika 34, Meera 28.
- New Shetty household: Kiran 46, Deepa 43, Isha 19, Kabir 7.
- New Nayak household: Sandeep 48, Kavitha 45, Rohan 20, Tara 18.
- Isha and Tara are friendship-only in the current build. Do not add romance routes or romantic flags.
- Preserve all further character histories, personalities, relationships and setting canon from the owning bibles and approved master plan. Do not compress those documents into this handoff.

## 4. Current implementation baseline (last inspected main)

Main includes PRs #30–#40. Latest audited main: f1c0f0521fd27d730b858f2b464d029c31c8828e. Refresh this value at the start of the next session.

Implemented or partially implemented foundations include:

- Seven-day Chapter One / Week One story expansion and first integrated arrival cinematic.
- Calendar and four daily periods; authored NPC availability; travel between registered locations; deterministic in-game seasonal weather and town events.
- Five local save slots, autosave, migration support (save schema version 9 at last audit), per-slot read tracking and dialogue speed/skip preferences.
- Wallet, inventory/bag and transaction history.
- Journal/history with story, conversations, activities, discoveries, purchases and festival outcomes.
- Daily/personal/festival activities and a first typed invitation/objective loop: Ananya's private message → accept/decline/undecided → My Plans → date-gated Saturday lane clean-up → journal and outcome flags.
- Town map/location registry and first-version enterable loops for Ravi Stores, Old Junction tea stall, Kavya's Bakery, Sahana Pharmacy, morning market and The Corner Café.
- Four-room grandparents' home explorer (living room, kitchen, veranda, Candy's bedroom), touch hotspots, object inspection/discovery and time-cost actions.
- In-world phone: group messages, private neighbour threads, neighbourhood feed/reactions, contacts, calendar, notifications, camera, saved gallery and first My Plans view.
- In-world bedroom computer: projects workspace, offline browser/reference articles, story-unlocked local files, games entry point and persistent Notes.
- Pure contextual-action engine with requirements, costs, effects, repeat policies and atomic validation; not all screens have migrated to it.
- Deterministic cutscene state reducer/playback controller; first skippable arrival cinematic; portrait/expression metadata, blink and entrance-motion foundations.
- Neighbour-home registry and visit lifecycle: the five authored neighbour homes are connected to the town map and daily-life explorer; resident availability uses period-based schedules; entry, room navigation, guest/invitation/family-only access, hotspot actions, per-day action limits and serialisable visit snapshots use the shared lifecycle. The grandparents' four-room explorer remains a separate path.

Use current source and roadmap for exact details. This list is a compact orientation, not a complete inventory.

## 5. Resolved CI issue — retained as debugging history

### Latest known CI failure

Workflow: **Verify game**  
Run ID: `51850768172` (run number 596)  
Commit: `50ff9a555e68df96ce2c53453cceae6b78ab71af`  
Result: failed during `npm test`; type-check/build step was skipped.

Test summary: 136 tests total, 134 passed, 2 failed:
- `tests/neighbour-home-visits.test.mjs`
- `tests/neighbour-homes.test.mjs`

Root cause identified from the job logs: `src/world/neighbour-homes.ts` contains straight apostrophes inside single-quoted strings (including `family's` and `children's`), which terminate the string and make generated JavaScript invalid. The two tests import/transpile that module, so both fail with syntax errors.

### Repair already made on the current working branch

On `chore/project-handoff-and-ci-repair`:
- Commit `eff770a0254943aa60086230514a15075b0b7f06` corrected the two `family's` string literals.
- The next CI run exposed a third invalid literal, `The children's things`; commit `c27f57954f5ede5f3f1514cdc487838ed0d46be2` corrected it.
- A source scan now finds no straight apostrophe embedded in single-quoted text in this module; remaining apostrophes occur inside double-quoted or template strings.

These are targeted syntax corrections; no home content or canon was removed.

The next CI attempt passed `tests/neighbour-homes.test.mjs` but still failed `tests/neighbour-home-visits.test.mjs`. The remaining issue was the test harness: `encodeURIComponent` leaves apostrophes unescaped, so embedding a nested `data:text/javascript` URL inside a quoted import breaks when the source contains apostrophes in double-quoted/template strings. Both neighbour-home test modules now build their temporary module URLs with base64 (`data:text/javascript;base64,...`) to avoid nested quoting/encoding corruption. Commits: `e59ba5de3f6a1bdece223af91e7f0e4d5e9aef4a` and `b78459f443b1a97609fbe8c82e3845c2fa090d50`.

### Repair result — complete

- PR #30 was squash-merged into `main` as `6b35488e983e2e677604dc01c9f1e93d1cda49b8`.
- Final PR verification run: [Verify game #51854504085](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51854504085) — **success**.
- Test result: **144 tests passed, 0 failed**.
- The same workflow completed the TypeScript/Vite production build successfully.
- The PR added `AGENTS.md`, this handoff file, a README pointer, the neighbour-home source string corrections and robust Base64 module loading in both neighbour-home test files.

The push-triggered verification for the handoff-status refresh commit `8c54ea61786afaee8a8e9dfa269e00134706c600` also completed successfully: run `51854716194` — success.

## 6. Historical task record — runtime integration (completed by PRs #32 and #33)

**Status:** Completed. The playable neighbour-home integration is recorded in the later runtime milestone section. The checklist below is retained as historical context only; do not repeat this task.

### Completed foundation — PR #31

PR #31 was squash-merged into `main` as `b33940d49add9bc9f3ad81558963d67c23788c20`.

- Replaced the three generic home placeholders with authored Meera, Devika, Shetty and Nayak home content; preserved Ananya’s established seven-room home.
- Reduced the neighbour-home content registry to exactly five neighbour homes; added `PRINCIPAL_HOUSES` as the canonical six-house directory, including the grandparents’ home whose interior remains in `home-rooms.ts`.
- Added household IDs and resident IDs to the principal-house directory; added safe unknown-home handling to the visit lifecycle.
- Added the Shetty and Nayak household profiles and relationship boundaries to `docs/CHARACTER-BIBLE.md`.
- Updated the development roadmap and interactive-world architecture to distinguish authored content/visit foundations from the not-yet-integrated playable UI.
- Added tests for the exact six-house list, the five neighbour homes, all eight new resident IDs, unknown-home handling and starting visits at the Shetty/Nayak homes.
- Verification: [Verify game #51855162908](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51855162908) succeeded — **146 tests passed, 0 failed**, TypeScript checks and production build passed.

### Original exact task checklist — completed

The following checklist described the work later completed by PRs #32 and #33:

**Wire the canonical neighbour-home system into the playable daily-life/map UI without reviving the obsolete PR #26 implementation.**

1. Audit current `main.ts`, `places.ts`, `story/types.ts`, `daily-loop.ts`, save-state flags and all home/map tests before editing.
2. Create stable location IDs for the five neighbour homes and connect them to the canonical `PRINCIPAL_HOUSES` entries. Keep the grandparents’ existing `home` location and four-room explorer intact.
3. Integrate the existing `NeighbourHomeVisit` lifecycle into the current home-exploration interface: enter/leave, room navigation, guest/invitation/family-only access, hotspot actions, visit numbering and per-day action limits. Do not create a parallel home engine.
4. Use shared NPC schedules and story flags to determine whether a resident is available and whether Candy may visit. Do not hard-code a resident as home merely because the player selected their map pin.
5. Persist meaningful visit outcomes through existing save flags/journal/world state and add save/load tests where new persistent state is genuinely needed.
6. Add resident schedules and gradual story introductions for the Shetty/Nayak families in a separate, coherent content step. Keep Isha and Tara friendship-only; do not invent instant closeness or force all eight residents into the first scene.
7. Keep art untouched until the user explicitly lifts the asset hold. Use existing layout/presentation foundations or restrained placeholders; do not create new character art.
8. Run the full verification workflow and update this handoff before merging.

Do not merge PR #26 as-is. It is based on an older main SHA and its six-room `NeighbourHomeBlueprint` is incompatible with the current seven-room Ananya content model and visit lifecycle. Its useful runtime concepts (availability gate, map entry, first-visit journal record) are captured above and should be reimplemented against current main.

At the pre-PR #32 integration inspection, src/world/neighbour-homes.ts had Ananya's authored multi-room home, minimal Meera/Devika foundations and three generic placeholders. PRs #32 and #33 subsequently connected the five authored neighbour homes to the playable map and daily-life explorer. The grandparents' home remains a separate town location/home explorer by design. This paragraph is retained as historical context, not a description of current main.

Open PR #26 (`feat/ananya-enterable-home-v2`) is based on an older main SHA and uses an earlier, incompatible six-room `NeighbourHomeBlueprint` shape. It adds a runtime UI integration for Ananya, but that branch's `ANANYA_HOME` model does not match the current seven-room `NeighbourHome` content schema and current access/visit lifecycle. Do not merge PR #26 as-is. Preserve the useful runtime idea (map visit gate, enter/leave flow, first-visit journal record) and re-implement it against the current main architecture; then close or supersede the stale PR after confirming no unique needed changes are lost.

Original required design outcome — now implemented and retained as regression constraints:
- Exactly six principal homes, including the grandparents' existing home.
- Keep Ananya, Devika and Meera as distinct existing homes.
- Replace the extra generic placeholders with Shetty and Nayak homes.
- Do not create a seventh principal household.
- Do not treat the grandparents' home as owned by Candy.
- Update typed IDs, content registry, tests and any references/consumers atomically.
- Add resident/household data only where its source of truth belongs; do not duplicate schedules or relationship state inside the home-content registry.
- Do not falsely imply all homes are fully explorable just because registry entries exist. Author meaningful room/access/hotspot foundations and tests proportionate to the milestone.
- Keep the new eight characters friendship/social content as specified; no romance flags for Isha or Tara.

Before editing, search all uses of `NeighbourHouseId`, home IDs, the six-home assumptions, map/place registries, visit lifecycle and save references. Check open PR #26 for overlap/conflicts before choosing integration strategy.

## 7. Pull requests and branches — last checked (26 December 2026)

Open PRs confirmed on 26 December 2026:
- PR #26 — `Add Ananya’s enterable six-room home`, branch `feat/ananya-enterable-home-v2`, base `main`. Still open, but based on an older main SHA and incompatible with the newer seven-room home-content/visit model. Do not merge as-is; its useful runtime visit-gate/journal ideas are captured in Section 6 for reimplementation.
- Draft PR #1 — `Add environment continuity and asset production records`, branch `art/environment-continuity`. Still open as draft; do not inspect or integrate user artwork while the asset hold remains active.

PR #37 (immediate-family long-term stories), PR #36 (everyday social dialogue), PR #35 (grandparent arcs), PR #34 (younger resident arcs), PR #33/#32 (playable neighbour-home integration), PR #31 (six-house content foundation) and PR #30 (handoff + CI repair) are merged. PRs #27, #28 and #29 (initial home registry, visit lifecycle, test-loader fix) are also confirmed merged. PR #25 is closed and unmerged; it is an earlier superseded attempt at the same Ananya-home work.

## 8. Asset hold and Android boundary

- The user is generating one master portrait for each of the eight new Shetty/Nayak residents.
- Do not inspect, modify, generate, review or integrate any user-uploaded art until the user explicitly confirms the upload batch is complete and lifts the hold.
- Full expression/pose/outfit asset packs for the new residents are deferred.
- Do not start Android APK packaging. The wrapper exists on a separate branch but is not the current priority.

## 9. Collaboration expectations

- Continue autonomously; do not pause for approval on routine implementation decisions.
- Avoid asking the user to repeat established canon or re-explain prior work.
- Do not restart from scratch or replace working systems unnecessarily.
- Be honest about what is merged, what is pending, what was tested and what was not.
- Keep the quality bar high: consistent, polished, coherent, carefully tested work; never claim superiority or completion without evidence.
- When a task is done, update this handoff and the owning docs so a fresh conversation can resume directly.


## 7. Runtime integration milestone — merged

**Merged PR:** [#32 — Integrate playable neighbour-home visits](https://github.com/candy222006/the-neighbours-remaster/pull/32)  
**Merge commit / current main at merge:** `f47782265797292e172b7837771b288b3ea89a0d`  
**Work branch:** `feat/playable-neighbour-homes`.  
**Follow-up polish PR:** [#33 — Polish neighbour-home room layout](https://github.com/candy222006/the-neighbours-remaster/pull/33), merged as `c7a4e5bde8c6bfcaca7a89cae234ccbcbfc68fff`.

The playable neighbour-home integration now connects the five authored homes to the location registry, town map and daily-life place panel. The existing visit lifecycle is used for entry, room navigation and hotspot actions; the grandparents' four-room explorer remains a separate path.

- Added stable enterable location IDs for Ananya, Meera, Devika, Shetty and Nayak homes. Home locations are preserved by world-state normalisation.
- Added period-based resident schedules for the three established neighbours and all eight Shetty/Nayak household members. Availability is derived from the current day/period and existing story gates where already defined; schedules do not create instant friendship or romance.
- A home can be entered only when a resident is scheduled there and marked available. Map and daily-life entry points share that check.
- Guest rooms are immediately accessible. Invitation rooms remain locked until Candy has a conversation at an authored talk hotspot; family-only rooms remain private.
- Room navigation and hotspot selection use the existing `NeighbourHomeVisit` lifecycle. Look/browse outcomes are journalled; social and time-spending actions advance the daily period.
- Hotspot actions are guarded by save flags per in-game day, so leaving and re-entering does not reset the daily action limit. Visit counts and invitations are also stored in existing flags; no save-schema bump is intended.
- The grandparents' explorer and existing room actions are preserved. No art was inspected or changed; no APK work was started.

**Validation passed:** [PR #32 verification](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856435166) passed **147 tests, 0 failures**, TypeScript and production build; [post-merge main run #51856562557](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856562557) also passed. Follow-up [PR #33 verification](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856685721) passed **148 tests, 0 failures**, TypeScript and production build. PR #32 and PR #33 are merged. [post-merge main run #51856780620](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856780620) also passed **148 tests, 0 failures**, TypeScript and production build. No browser playthrough or Android device test has been claimed.

**Next task after merge:** add authored, optional first encounters and character-specific conversation/relationship callbacks for the Shetty and Nayak residents; keep Isha and Tara friendship-only and avoid forcing all household members into a single introduction scene.


### CI feedback and corrections

The first PR #32 verification attempt on `3be79deaa0ec84b7cc131b2ab070e684bb3e158f` ran 147 tests: 143 passed and four failed. Failures were test expectations that still named the old map footnote/Ananya garden label, plus the schedule test's hard-coded activity-only location set. The schedule data also needed a separator correction and non-overlapping home periods for Meera and Devika. These corrections are on the current branch; the next CI run must verify the latest head before merge.


## 10. Younger resident story milestone — merged

**Merged PR:** [#34 — Give the younger neighbours independent story arcs](https://github.com/candy222006/the-neighbours-remaster/pull/34)  
**Merge commit / current main:** `6e0d1011bae48936b891cea7dd50bcf0b3b43e62`  
**Work branch:** `feat/young-neighbour-character-arcs`.

The user's direction is explicit: Isha, Kabir, Rohan and Tara must have meaningful independent stories comparable in care and continuity to the established neighbours and grandparents. Their parents are not the centre of these four arcs.

The current branch adds:
- A first meeting plus three follow-up story moments for each of the four younger residents (16 authored events total).
- Isha: visual-communication studio project, feedback, print legibility and creative ownership.
- Kabir: an age-appropriate cardboard town/bridge/waterway project and school show-and-tell.
- Rohan: a college-friends game night, shared responsibility and gradual friendship with Candy.
- Tara: a college music-group arrangement, owning a rehearsal mistake and collaborative confidence.
- Schedule-backed events across the authored home/public locations. Events remain optional and recur at the next authored availability if missed.
- Four new relationship/memory identities, with backward-compatible empty defaults for existing version-nine saves.
- People-directory entries using neutral initials while portraits remain under the asset-upload hold.
- A story-moment button inside the neighbour-home explorer so first meetings and home follow-ups are actually reachable without leaving the house.
- Tests for all 16 events, schedule availability, progression order, non-romantic effects, save compatibility and in-home UI access.

No parent-centric story has been substituted for the four younger residents' own arcs. No new art was inspected, generated or integrated. No APK packaging has started.

**Verification passed:** [PR verification run #51858365338](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51858365338) passed **156 tests, 0 failures**, TypeScript and production build. PR #34 was squash-merged as `6e0d1011bae48936b891cea7dd50bcf0b3b43e62`. Post-merge `main` verification is queued as run `51858447098` at the time of this update. No manual browser playthrough or Android device test is claimed.

**Next milestone:** add recurring, character-led stories for Srinivasa and Saraswathi beyond the existing Week One family scenes and callbacks. Keep both grandparents autonomous, distinct and grounded; do not reduce them to exposition or generic daily greetings. In parallel, preserve the optional youth arcs and later deepen their callbacks rather than making them mandatory.


### CI feedback — youth arc integration

The first complete test step on run [#51858130573](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51858130573) passed **156 tests, 0 failures**. The subsequent TypeScript build caught two integration issues:
- The existing portrait-motion profile map was typed against the expanded `CharacterKey`; it is now deliberately scoped to the three characters with approved portrait/motion calibration.
- `NeighbourHome` content does not own a town `locationId`; the in-home story button now resolves its location through the existing `NEIGHBOUR_HOME_LOCATIONS` registry.

The portrait placeholder regression was also aligned with the safe typed portrait registry. These fixes are on the current branch; verify the latest head with a fresh full Actions run before merge.


## 11. Grandparent story milestone — merged

**Merged PR:** [#35 — Give the grandparents independent recurring stories](https://github.com/candy222006/the-neighbours-remaster/pull/35)  
**Merge commit / current main:** `abcfb83f5ba5a89d7943920761b497374f743294`  
**Work branch:** `feat/grandparent-character-arcs`.

The next content slice adds two independent four-event arcs:
- **Srinivasa (Ajja):** a lakeside walking habit, the weight of being the neighbour everyone asks for help, deciding which small responsibilities can wait, and keeping time for his own interests.
- **Saraswathi (Ajji):** a small plant-cutting exchange, sharing gardening knowledge without taking responsibility for everyone else's plants, and keeping a personal corner of the veranda.

Both use existing schedule locations (lake, home, market), character-specific saved memories and relationship records, and friendship/family-appropriate effects only. They are optional and do not replace the arrival-week story. No art assets or Android packaging are touched. **Verification passed:** [PR verification run #51858948267](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51858948267) passed **163 tests, 0 failures**, TypeScript and production build. PR #35 was squash-merged as `abcfb83f5ba5a89d7943920761b497374f743294`. [Post-merge main verification #51859042476](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51859042476) also succeeded. No manual browser playthrough or Android device test is claimed.

**Next milestone:** replace the generic daily-social fallback for Isha, Kabir, Rohan and Tara with character-specific, callback-aware ordinary conversations. Enrich Ajja and Ajji's everyday exchanges too, without making every interaction a major story beat. Keep the existing optional arcs, friendship-only boundaries and age-appropriate interactions.


## 12. Everyday social dialogue milestone — merged

**Merged PR:** [#36 — Add everyday social dialogue and story callbacks](https://github.com/candy222006/the-neighbours-remaster/pull/36)  
**Merge commit / current main:** `b22db0cbec612c8d43b1da2c951940e767c2e96f`  
**Work branch:** `feat/character-social-dialogue`.

The current branch replaces the generic daily-social fallback for Isha, Kabir, Rohan, Tara, Ajja and Ajji with character-specific exchanges. Each character has multiple deterministic lines selected by day and period, plus callbacks after their story arcs complete. The existing social action still consumes time and records the exchange in the People journal. The other established neighbour exchanges remain intact.

Tests cover dialogue variety, callbacks, friendship-only boundaries for Isha/Tara, age-appropriate Kabir dialogue and integration with the existing time-costing interaction. No artwork or Android packaging is touched. **Verification passed:** [PR verification run #51859305610](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51859305610) passed **169 tests, 0 failures**, TypeScript and production build. PR #36 was squash-merged as `b22db0cbec612c8d43b1da2c951940e767c2e96f`. [Post-merge main verification #51859428123](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51859428123) also succeeded.


## 13. Immediate-family story milestone — merged

**Merged PR:** [#37 — Add independent long-term stories for Lakshmi and Nandini](https://github.com/candy222006/the-neighbours-remaster/pull/37)  
**Merge commit / audited main:** eb102d58de3114d973cd4480fa4bbba8fdc576ba  
**Work branch:** story/lakshmi-nandini-long-arcs  
**PR verification:** [Verify game #51861608141](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51861608141) — **177 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge main verification run #51861704554 succeeded. The subsequent handoff-only main update at commit 2ac1f86781455dfe1d0823f4925adb8f36dfbd45 also passed push verification run #51861873807.

The user explicitly corrected the story balance:
- **Lakshmi (Amma, 48)** and **Nandini (older sister, 24)** are the two major immediate-family story characters and must receive substantial, independent storylines.
- **Raghav (Appa, 52)** and **Arjun (older brother, 27)** remain supporting roles with a few meaningful moments, not equivalent multi-week arcs.

The implementation preserves the existing Week One screenplay and adds continuity:
- Friday individual calls for Nandini, Arjun, Lakshmi and Raghav remain intact, including the distinct optional follow-up branches for Nandini and Lakshmi.
- Sunday still offers the optional family group video call with all four members.
- Individual Friday calls now add a memory for the chosen family member; the Sunday group call records a memory for all four.
- All four immediate family members appear in the People journal with the correct **Immediate family** status. Version-nine saves gain default relationship/memory records without a schema bump.

### Lakshmi — five optional stages, Weeks Two–Six

Her arc is delivered through the family-call activity and develops her own life beyond caretaking: the evening walk she chooses for herself, the neighbour friendship that grows through ordinary repeated conversations, her cooking experiments and recipe notes, memories of the grandparents' home, and a sustainable weekly rhythm with room for her own plans. Her walking companion remains unnamed; do not invent a name without user approval.

### Nandini — five optional stages, Weeks Two–Six

Her arc follows the weekend design course she had been postponing, her small room-corner creative project, balancing interests with a busy week, finishing a useful but imperfect result, and choosing what she wants to explore next. Keep her self-directed and retain the natural teasing/sibling dynamic. Candy can listen, ask questions and offer feedback; he is not her rescuer or project manager.

### Runtime and relationship rules

- The player explicitly chooses whom to call. If an unfinished Lakshmi/Nandini stage is available, that call opens the next stage for that character; otherwise the existing short call remains available.
- Stages are gated by Weeks Two–Six, but an unfinished stage remains available later if a week is missed. Later stages cannot leapfrog unfinished earlier stages.
- Family conversations are remote calls, not physical NPC schedule entries at the grandparents' home.
- Family story effects use familiarity, trust and respect plus named memories/flags only. They never change chemistry or affection.
- Only Lakshmi and Nandini are assigned continuing multi-week family arcs. Raghav and Arjun keep the existing supporting calls and group-call presence.

### Files changed in PR #37

- src/story/arcs/family.ts — ten authored multi-stage family-call events and progression resolver.
- src/main.ts — family-call routing, People-directory entries, immediate-family labels, relationship/memory defaults and version-nine save restoration.
- src/story/types.ts — family keys added to CharacterKey.
- src/story/chapter-1.ts — Week One individual/group call memory effects; existing scene text and routes preserved.
- tests/family-arcs.test.mjs and tests/story.test.mjs — progression, optional-call continuity, memory effects, family-only relationship effects, save compatibility and character-effect validation.
- docs/CHARACTER-BIBLE.md and docs/DEVELOPMENT-ROADMAP.md — additive story direction and milestone status.

No artwork was inspected, generated, modified or integrated. The asset hold remains active. No APK packaging or Android device validation was started. No manual browser playthrough is claimed.

**Next exact task:** use an available browser environment to play through the family-call flow from both a clean save and a migrated version-nine save. Verify: Friday branch choices, Sunday group-call memories, Week Two–Six stage order, missed-week catch-up, People-journal entries, and that Raghav/Arjun remain supporting-only. Record any actual UI issues before expanding later-week cross-character callbacks for the youth and grandparents.


## 14. Family-call routing and documentation consistency — merged

**Merged PR:** [#38 — Centralise family-call routing and reconcile implementation docs](https://github.com/candy222006/the-neighbours-remaster/pull/38)  
**Merge commit:** \`43ae58e66ce5241121cd24a45eb014a729856285\`  
**Work branch:** \`test/family-call-routing-and-doc-audit\`  
**PR verification:** [Verify game #51862472345](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51862472345) — **178 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge main verification [run #51862553094](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51862553094) also succeeded.

### Code and regression coverage

- Family-call choice routing now lives in \`src/story/arcs/family.ts\` as \`getFamilyCallArcEvent\`; \`src/main.ts\` delegates to that resolver rather than duplicating character selection inline.
- Only \`personal-call-lakshmi\` and \`personal-call-nandini\` resolve to multi-week arcs. Raghav, Arjun and unknown choice flags return no arc and continue through the existing short-call flow.
- Regression tests cover both first-stage routes, supporting-role fallback, unknown choices and week-gated progression.

### Documentation reconciliation

- \`README.md\` now describes map navigation as destination-based travel rather than a static directory or continuous free-roam.
- \`docs/DEVELOPMENT-ROADMAP.md\` no longer claims the Shetty/Nayak first meetings and story arcs are outstanding; it distinguishes the existing family-call activity from the future dedicated phone Calls app.
- \`docs/INTERACTIVE-WORLD-ARCHITECTURE.md\` now correctly describes schedule-gated neighbour-home integration and current phone-app capabilities versus remaining work.

No canon or master-plan material was removed. No art was inspected, generated, modified or integrated. The asset hold remains active. No APK packaging, Android device validation or manual browser playthrough was performed.

**Next exact task:** audit the shared contextual-action engine and the Ravi Stores purchase/economy path. Implement one narrow runtime migration so the existing purchase flow uses the engine's atomic validation/effects while preserving the transaction ledger, save shape, UI feedback and existing public return reasons. Add regression tests for successful purchases, insufficient funds, invalid quantities, inventory/wallet immutability on failure and transaction history. Do not expand to other shops until this vertical slice is verified.


## 15. First shared-interaction runtime migration — merged

**Merged PR:** [#39 — Migrate Ravi Stores purchases to shared interactions](https://github.com/candy222006/the-neighbours-remaster/pull/39)  
**Merge commit:** \`42b7150183fd71d635d08db3ecde4360fa5c7727\`  
**Work branch:** \`feat/ravi-store-shared-interactions\`  
**PR verification:** [Verify game #51862905667](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51862905667) — **184 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge push verification is queued as run #51862985797 at the time of this handoff update; refresh before claiming it passed.

### Implementation

- \`purchaseStoreItem\` now builds a typed \`buy\` interaction and delegates wallet/inventory validation and effects to \`performInteraction\`.
- The economy module continues to own the transaction ledger: IDs, item names, quantity descriptions, negative amounts, balance-after values and 100-entry retention are preserved.
- The save schema remains version 9; no new persisted state was introduced.
- \`InteractionContext.day\` and \`period\` are optional for actions that do not need calendar gating. If an action declares a day or period requirement and that context is missing, it still fails closed.
- Added tests for multi-quantity purchase, transaction sequencing, insufficient funds, invalid quantities, unknown products, malformed economy state and missing time context.

### Files changed

- \`src/story/economy.ts\`
- \`src/world/interactions.ts\`
- \`tests/interactions.test.mjs\`
- \`tests/economy-interactions.test.mjs\`
- \`tests/story.test.mjs\` (existing economy loader now links the shared interaction module correctly)

No other shop or device action was migrated in this PR. No art, canon or Android packaging was touched.

**Next exact task:** extend the same atomic action path to \`recordExpense\` and its callers. Include market and pharmacy inventory additions as interaction effects rather than applying them after the wallet transaction; preserve café, bakery and tea-stall order semantics, transaction descriptions and journal/save behavior. Add regression tests for wallet + inventory + ledger atomicity and failure immutability before migrating any more screens.


## 16. Shared service-purchase actions — merged

**Merged PR:** [#40 — Make service purchases atomic across wallet and inventory](https://github.com/candy222006/the-neighbours-remaster/pull/40)  
**Merge commit:** \`f1c0f0521fd27d730b858f2b464d029c31c8828e\`  
**Work branch:** \`feat/shared-service-purchase-actions\`  
**PR verification:** [Verify game #51863288394](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51863288394) — **187 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge main verification run #51863363458 was queued at the time of this handoff update; refresh before claiming it passed.

### Implementation

- \`recordExpense\` now uses the shared atomic interaction engine for all service purchase/order wallet validation and effects.
- Tea stall, Corner Café, Kavya’s Bakery, morning market and Sahana Pharmacy continue to use the same economy transaction ledger and existing order/payment/journal behavior.
- Market and pharmacy pass inventory additions into \`recordExpense\` as action effects; wallet deduction and inventory addition now succeed or fail together. The UI no longer applies a second, separate inventory mutation after payment.
- Invalid amounts, invalid inventory additions, insufficient funds and malformed state fail without mutating the original economy state.
- Save schema remains version 9; no new persistent state was introduced.

### Files changed

- \`src/story/economy.ts\` — atomic \`recordExpense\` action and optional inventory effect.
- \`src/main.ts\` — market/pharmacy inventory effects now flow through the economy action.
- \`tests/economy-interactions.test.mjs\` — atomic service purchase, quantity, insufficient-funds and no-inventory expense coverage.
- \`tests/story.test.mjs\` — existing UI integration assertions aligned to the new action boundary.

No artwork, canon, Android packaging or device testing was touched. No manual browser playthrough is claimed.

**Next exact task:** audit non-purchase service interactions (inspection, talk, seating, waiting and collection) and identify one bounded action that can use the shared engine without duplicating story flags, relationship state, order state or journal behavior. Keep connected-room navigation and clean/migrated-save manual playtesting on the roadmap; do not claim those have been completed.


## Session update — 26 December 2026

### Long-form story planning

- Created draft PR [#41 — Plan the long-form Neighbours narrative campaign](https://github.com/candy222006/the-neighbours-remaster/pull/41).
- Branch: `story/longform-campaign-architecture`.
- Added `docs/LONGFORM-NARRATIVE-CAMPAIGN.md` (391 lines): campaign emotional spine; proposed Chapters Two–Seven; a detailed two-week Chapter Two concept; independent trajectories for the established ensemble; cross-character continuity and memory rules; honest playtime accounting; production gates and non-goals.
- This is a production proposal only. It does not add playable runtime content, lock new canon or claim a 30–100 hour game already exists.
- No assets were inspected, generated, changed or integrated. Asset-upload hold remains active. No Android packaging was started.

### Narrative measurement discrepancy found

`docs/NARRATIVE-EXPANSION-TRACKER.md` reports an older 142-beat / 7,947-total-word / 6,098-longest-route snapshot. The current `docs/CHAPTER-1-SCRIPT.md` separately reports approximately 23,170 words across branches and a 12,144-word longest route. These measurements conflict. Do not quote either as newly verified until a fresh route analysis is run against current executable story data. The tracker has been amended to preserve the historical snapshot and make reconciliation the next exact narrative task.

### Current repository state at this handoff

- Main: `16bac66ffb0e57cb30fdbbf9a808a281b30339d1`.
- Latest main verification run: [51863438531](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51863438531), completed successfully.
- PR #41 is open as a draft; its CI must be refreshed after the final documentation commits.
- PR #26 (Ananya's six-room home) remains open and is reported non-mergeable against its older base; inspect/rebase/reconcile before relying on it. Do not inspect PR #1 while the asset hold is active.

### Next exact task

Inspect PR #26's full source/test diff and current CI against the latest main. Its Ananya-home work is still open and reported non-mergeable against an older base; do not merge blindly. Decide whether to rebuild the feature cleanly from main or leave it deferred. Then complete the outstanding clean-save and migrated-save family-call checks (including missed-week catch-up and journal continuity). Once those gates are clear, begin Chapter Two screenplay production using `docs/LONGFORM-NARRATIVE-CAMPAIGN.md` as a proposal, not locked canon.


### Route-audit result — PR #41

- Added a reproducible Chapter One route-metrics test to `tests/story.test.mjs`.
- Latest corrected run [51865834704](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865834704) passed: 188 tests, story/relationship validation, TypeScript and production build.
- Source-derived metrics: 258 beats; 23,302 words across all beat text, choice labels and choice responses; shortest complete route 5,486 words; longest complete route 10,283 words.
- The earlier screenplay estimate of 23,170 total / 12,144 longest is not reproduced by the new explicit graph calculation. The tracker and screenplay now record the new definition and retain the older figures only as historical estimates.


### Final branch verification — 26 December 2026

- Final PR #41 head: `71ddc89f656cddb6354a32b4e7ac88ca35163088`.
- Final CI run [51865983608](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865983608) completed successfully: story/relationship validation, TypeScript and production build passed.
- PR #41 remains a draft and is not merged. The proposal is reviewable; no later chapter is playable yet.


## Current handoff override — 26 December 2026 (Relationship-led choice progression)

- **Active implementation branch:** design/relationship-led-choice-progression, based on main 17a31b918c0ad9444fdd6012046cf0335f6b8cfc.
- **Implemented on branch:** getAvailableChoices no longer filters dialogue options by relationship thresholds. Relationship stats now shape reactions/outcomes and still apply stat, memory and flag effects. Contextual requiresFlag choices remain conditional only when the referenced prior event is necessary for the callback to make sense.
- Added tests/relationship-led-choices.test.mjs for relationship-threshold visibility, contextual callback flags and retained relationship/memory/flag effects.
- Added the design policy to docs/GAME-DESIGN.md, a source-derived Chapter One cast/importance audit to docs/CHAPTER-1-SCRIPT.md, and status/acceptance criteria to docs/DEVELOPMENT-ROADMAP.md.
- Chapter One speaker audit: 13 human speaker roles excluding narration; 10 named characters including Candy (9 named supporting characters), plus 3 unnamed role-based speakers. The Chapter One cast importance breakdown is recorded in the script document.
- **Not yet merged or CI-verified at this handoff entry.** Run the full verification workflow, inspect the resulting test/build output, then open and merge a PR if green. Manual browser playthrough remains outstanding. Do not claim this is playtested.
- Existing open PR #48 (Chapter Two shared-space slice) remains separate. Asset-upload hold remains active; do not inspect or integrate uploaded art. Android packaging remains deferred.


## Current handoff override — 26 December 2026 (Relationship-led choice progression merged)

- **Merged PR #50:** [Make Chapter One relationship-led without hiding choices](https://github.com/candy222006/the-neighbours-remaster/pull/50). Squash merge: 499b99f01677b859c9d1ed4c5cc4225d752e1053. Latest main at this update: 499b99f01677b859c9d1ed4c5cc4225d752e1053.
- **Implementation:** relationship-score thresholds no longer hide dialogue options. Removed the obsolete requiresRelationship choice type and its six Chapter One uses. Familiarity, trust, chemistry, affection and respect continue to change through authored choices and influence scene reactions/outcomes. Contextual requiresFlag callbacks remain conditional only when the earlier event is needed for the callback to make sense.
- **Tests:** added tests/relationship-led-choices.test.mjs and updated tests/story.test.mjs to verify all relationship options remain visible, prior-event callbacks stay contextual, and relationship stats/memories/flags still persist. PR verification run [#51933395030](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51933395030) succeeded, including the complete 203-test suite, TypeScript check and production build.
- **Design records:** docs/GAME-DESIGN.md defines the relationship-led/full-story-access policy; docs/DEVELOPMENT-ROADMAP.md records acceptance criteria; docs/CHAPTER-1-SCRIPT.md contains the source-derived Chapter One cast and importance audit.
- **Chapter One cast count:** 13 human speaker roles excluding narration: 10 named characters including Candy (9 named supporting characters) and 3 unnamed role-based speakers. The script audit lists each person's importance and first-week contribution.
- **Limitations:** no manual browser playthrough has been performed. Post-merge main verification run is [#51933476876](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51933476876); refresh its final status. Existing open PR #48 remains separate. Asset-upload hold remains active; no art was inspected or integrated. Android packaging remains deferred.


## Current handoff override — 26 December 2026 (Finish Week One before player playthrough)

- The user has delegated creative direction and asked that the complete game be finished before their first playthrough. They do not want interim browser playtests; reserve their first playthrough for the completed Android build.
- Do not treat manual player testing as a blocker for writing or story completion. Continue automated story/relationship tests, TypeScript checks and production builds throughout development. Final device/playthrough validation belongs to the APK release milestone.
- Current active branch: story/chapter-one-full-editorial-pass, based on latest main 71cdc61a73caff596cacc346bd4441e762fd908f.
- First editorial implementation: ported the 33 scene-text changes from the earlier Chapter One Kannada-English editorial branch onto current main without restoring obsolete relationship gates. Routine parenthetical glosses are reduced to 16; all 258 scene beats and existing routes remain intact.
- Added tests/chapter-one-voice.test.mjs to guard selective gloss use and spoken Kannada presence on every day of Week One.
- Chapter One remains the immediate writing focus. Finish the Monday–Sunday story, character voice, continuity, callbacks and route outcomes before broadening into more later-week writing. Do not inflate word count for its own sake.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate uploaded art. Android packaging remains last, after the full game and approved assets are ready.


## Current handoff override — 26 December 2026 (Chapter One dialogue pass merged)

- **Merged PR #51:** https://github.com/candy222006/the-neighbours-remaster/pull/51
- **Merge commit / latest main at this update:** 8ac57561229f9b18342f75dbbe65e3647195a4f8.
- Ported the selective Kannada-English editorial pass onto the latest main branch. Routine parenthetical translations are reduced from 51 to 16 across the source; 33 scene text blocks were refined. All 258 scene beats, scene order, choice destinations, relationship effects, flags and save schema remain unchanged.
- Added tests/chapter-one-voice.test.mjs: selective parenthetical gloss guard, spoken Kannada presence across all seven days, full graph reachability from arrival, cycle detection, and a single Sunday terminal.
- Updated the stale legacy narrative-length assertion to the reproducible 9,500-word longest-route floor; the separate source-derived route metrics test remains authoritative. The first PR run exposed the stale 12,000-word assertion; corrected it before merge.
- Verification on final PR head bed127b73c2cc5c13824850a290dd9bbdb1d7b30 passed the full story/relationship validation, TypeScript check and production build in run 51935345605. Post-merge main verification run 51935481854 was queued at handoff update; refresh it before claiming post-merge success.
- PR #42 was closed as superseded by #51. PR #48 remains separate and is not part of the Week One editorial pass.
- User's first playthrough is reserved for the completed Android build. Do not request interim browser playtests. Continue automated tests and source-level narrative review; final device acceptance belongs to the APK milestone.
- **Next story task:** audit all first-week missed-encounter paths and Sunday follow-ups. Ensure Ananya, Meera and Devika's substantial first-week personal scenes remain discoverable without requiring one exact earlier encounter or a high relationship score. Preserve contextual callbacks only when they refer to events that actually occurred.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate uploaded art. Android packaging remains last.


## Current handoff override — 26 December 2026 (Missed Week One encounter recovery)

- Active branch: story/week-one-missed-encounter-recovery, based on the latest merged Chapter One dialogue polish.
- Source audit found Sunday personal visits for Ananya and Meera were hidden by met-ananya / met-meera flags. This contradicted the single-playthrough promise after a missed scheduled introduction.
- The branch removes those two gates, records meeting flags and memories on the Sunday visit, makes the visit dialogue work as a first proper conversation or a continuation, and marks all three core neighbours as encountered when Candy attends Saturday's shared gathering.
- Devika's later arc now accepts met-devika as a valid first-meeting prerequisite as well as returned-devika-folder; the Thursday folder-specific callback remains distinct and is not fabricated.
- Added tests/chapter-one-missed-encounters.test.mjs for no-flag Sunday availability, Saturday meeting flags and Meera/Devika later-arc entry after recovery.
- Continue auditing all missed first-meeting and arc-entry routes, especially the path where Candy skips both Saturday and Sunday. Later scheduled recovery should prevent permanent loss of a substantial arc.
- User's first playthrough remains reserved for the completed Android build. Automated verification continues; asset hold remains active; Android packaging remains last.


### Sunday route recovery extension

- The Sunday lake scene now offers a detour through the neighbourhood before heading home. Both family and solo lake routes converge there, so the Sunday personal visits are not exclusive to the stay-home choice.
- Saturday's shared-gathering text now includes a direct greeting from each of Ananya, Meera and Devika, matching the three encounter flags recorded on entry.
- The remaining recovery case is a player who skips Saturday's gathering and all Sunday neighbour visits. Later scheduled first-meeting fallbacks must cover that path; do not claim the wider missed-arc audit is complete yet.


## Current handoff override — 26 December 2026 (Week One missed-meeting recovery merged)

- **Merged PR #52:** https://github.com/candy222006/the-neighbours-remaster/pull/52
- **Merge commit / latest main at this update:** 7f0adb48b30061138966a6c7ef905de170a5e4c0.
- Sunday visits for Ananya, Meera and Devika are no longer hidden by prior-meeting flags. Choosing a visit records the relevant meeting flag and memory; the dialogue openings remain natural whether this is a first proper conversation or a continuation.
- The Saturday shared gathering now includes a direct greeting from each of the three neighbours and records all three as encountered when the scene is entered.
- The Sunday lake scene now offers a neighbourhood detour from both the family and solo outing routes; the stay-home route retains its own walk option.
- Devika's later arc accepts either the specific Thursday folder-return event or a genuine later first-meeting flag. The folder-specific callback is not fabricated.
- Added tests/chapter-one-missed-encounters.test.mjs for Sunday availability with no prior flags, Saturday encounter flags, Meera/Devika later-arc entry, Ananya's shared recovery flag, and lake-route access.
- Final PR-head CI passed run 51936025971: story/relationship validation, TypeScript and production build. Post-merge main CI should be refreshed before claiming a separate post-merge run.
- **Remaining recovery edge:** a player who skips the Saturday gathering and all Sunday neighbour visits still needs a later scheduled first-meeting fallback. Add this before treating the wider missed-arc audit as complete.
- User's first playthrough remains reserved for the completed Android build. No interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Later first-meeting fallbacks)

- Active branch: story/later-first-meeting-fallbacks, based on the merged Week One missed-meeting recovery.
- This closes the remaining first-meeting edge: if Candy skips the Saturday gathering and all Sunday neighbour visits, the first scheduled Week Two arc slot offers a proper introduction rather than permanently hiding the arc.
- Ananya fallback: Tuesday morning, Week Two, at her home. It completes the garden-stage entry while recording met-ananya.
- Meera fallback: Monday morning, Week Two, on the green path. It completes the first photography-stage entry while recording met-meera.
- Devika fallback: Wednesday evening, Week Two, at the tea stall. It completes the first agreement-stage entry while recording met-devika; it does not fabricate the Thursday folder-return memory.
- The resolver now passes the current world week into Meera and Devika arc functions. Their default week remains 1 for existing direct callers.
- Added tests/later-first-meeting-fallbacks.test.mjs for the three scheduled recovery gates, first-stage completion flags, and resolver week propagation.
- Continue the broader Week One continuity and route-outcome audit after this passes CI. User's first playthrough remains reserved for the completed Android build; no interim browser playtest. Asset hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Later first-meeting fallbacks merged)

- **Merged PR #53:** https://github.com/candy222006/the-neighbours-remaster/pull/53
- **Merge commit:** ba1b902006843128126be0e05f23d832d053d9fb.
- If a player misses all Week One opportunities to meet the three core neighbours, their first scheduled Week Two arc slot now becomes a natural first introduction rather than permanently withholding the arc.
- Ananya: Tuesday morning at her home; the fallback completes the Week Two garden-stage entry and records met-ananya.
- Meera: Monday morning on the green path; the fallback completes the first photography-stage entry and records met-meera.
- Devika: Wednesday evening at the tea stall; the fallback completes the first agreement-stage entry and records met-devika without inventing the Thursday folder-return event.
- Meera and Devika arc resolvers now receive the current world week; existing direct callers retain a default of Week One.
- Added tests/later-first-meeting-fallbacks.test.mjs and updated the arc-selector assertion to cover week propagation.
- Final PR-head verification passed run 51936582883: story/relationship tests, TypeScript and production build. Refresh post-merge main CI before claiming its result.
- Next Chapter One polish target: audit time metadata for the opening Monday scenes and the first Tuesday transition. All executable story beats should show a coherent day/period in the chapter header, save summary and scene presence system; only tag them after confirming their authored time.
- User's first playthrough remains reserved for the completed Android build. No interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Week One time metadata complete)

- Active branch: story/chapter-one-time-metadata, based on the latest merged missed-meeting recovery.
- Added explicit day/period metadata to the 28 opening and early Tuesday beats that previously lacked it. All 258 Chapter One beats now carry a day and period.
- Normalized all descriptive LATE MORNING values to the supported daily-world MORNING period; the daily world clock supports only MORNING, AFTERNOON, EVENING and NIGHT.
- Added StoryPeriod union to src/story/types.ts so unsupported period strings are rejected by TypeScript.
- Added regression coverage that every beat has a valid weekday and one of the four world-clock periods.
- This aligns chapter headers, journal timestamps, save summaries and town-presence lookups. Check CI before merging.
- Continue source-level story quality review after this metadata pass; user playthrough remains reserved for the completed Android build.


## Current handoff override — 26 December 2026 (Chapter One time metadata merged)

- **Merged PR #54:** https://github.com/candy222006/the-neighbours-remaster/pull/54
- **Merge commit:** 6300220484a3efdbc2a35ba4d769936beb4b1c31.
- Added explicit day and period metadata to the 28 opening Monday and early Tuesday beats that previously lacked it. All 258 Chapter One beats now have a day and period.
- Normalized descriptive LATE MORNING values to the supported world-clock MORNING period. All 258 beat periods now use only MORNING, AFTERNOON, EVENING or NIGHT.
- Added StoryPeriod union to src/story/types.ts, so TypeScript rejects unsupported scene-period strings.
- Added regression coverage that every scene has a valid weekday and daily-world period.
- Final PR-head verification passed run 51936952666: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- This aligns scene headers, save summaries, journal timestamps and NPC-presence lookups with the daily world clock.
- Next: continue the first-week content/continuity review, focusing on route callbacks, family/neighbour voice distinction and whether optional scenes return naturally after a missed opportunity. Do not expand word count without a story reason.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Contextual callback flag audit)

- Active branch: story/chapter-one-flag-integrity, based on the merged Chapter One time-metadata pass.
- Added a regression test verifying every requiresFlag callback in Chapter One has an authored flag setter or enterFlags source. The current audit finds 21 contextual callback gates, all with setters.
- The same test rejects any reintroduction of requiresRelationship metadata. Relationship scores must continue shaping reactions/outcomes, never hiding dialogue choices or main story access.
- No story text or route destinations changed in this pass; this is a continuity guard against callbacks silently becoming unreachable.
- User's first playthrough remains reserved for the completed Android build. No interim browser playtest; asset hold active; Android packaging last.


## Current handoff override — 26 December 2026 (Callback flag integrity merged)

- **Merged PR #55:** https://github.com/candy222006/the-neighbours-remaster/pull/55
- **Merge commit:** 1947d6a6b77010f6e9fe3ec66291f308a5caa0e6.
- Added regression coverage verifying every Chapter One requiresFlag callback has an authored flag setter or enterFlags source. The current audit has 21 contextual callback gates and all have setters.
- The same test rejects any reintroduction of requiresRelationship metadata. Relationship values remain consequence/reaction inputs, never choice-availability gates.
- No story text, scene routes, relationship effects or save data changed.
- Final PR-head verification passed run 51937205640: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue full Week One narrative/continuity polish; the first playthrough remains reserved for the completed Android build. No interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Latest Chapter One route metrics)

- Active docs branch: docs/chapter-one-route-audit.
- The reproducible route-metrics test on PR #52 final head (run 51936025971) reports 258 beats, 23,090 words across all branches, 5,332 words on the shortest complete route, 10,503 words on the longest complete route, and 186,580,018,987,794,432,000 complete routes.
- This supersedes the previous 22,950 / 5,332 / 10,094 content measurement after the Sunday neighbour-detour recovery. The 140-word all-branch and 409-word longest-route increase is the new Sunday detour path, not filler.
- These are source-content measurements, not measured playtime. Do not claim the 2–3 hour target is proven; the user has asked to reserve their first playthrough for the completed Android build.


## Current handoff override — 26 December 2026 (Youth cast first-meeting coverage)

- Active branch: story/youth-first-meeting-coverage.
- Added tests/youth-first-meeting-fallbacks.test.mjs to verify Isha, Kabir, Rohan and Tara can each be introduced at their authored Shetty/Nayak household schedule with no prior relationship flags.
- This confirms the younger friend/household cast also has scheduled first-meeting entry points rather than requiring an earlier successful encounter. The tests preserve the established arcs and add no story text.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest. Asset hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Meera/Devika first-meeting flags merged)

- **Merged PR #59:** https://github.com/candy222006/the-neighbours-remaster/pull/59
- **Merge commit:** 5c140a7802a715c5c725fcd90b5d8c810cc13e70.
- The Wednesday Meera introduction now sets met-meera on scene entry, including the brief-reply route that does not ask about photography.
- The Thursday Devika introduction now sets met-devika on scene entry, regardless of which reply Candy chooses. The separate returned-devika-folder callback still means the folder was actually returned.
- This prevents Week Two recovery introductions from replaying after Candy already met either neighbour.
- Final PR-head CI passed run 51938287406: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue first-week content polish and continuity review; no interim user playthrough. Asset hold active; Android packaging last.


## Current handoff override — 26 December 2026 (Callback path reachability)

- Active branch: story/chapter-one-callback-paths.
- Added a stronger graph test: each requiresFlag callback must be reachable from at least one authored flag setter path, not merely have a setter somewhere in the source. This checks actual graph ordering and branch connectivity for the contextual callbacks.
- The existing callback-setter inventory has 21 unique required flags; this test checks each callback's route path after a setter.
- No story text or routes changed. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Callback route reachability merged)

- **Merged PR #60:** https://github.com/candy222006/the-neighbours-remaster/pull/60
- **Merge commit:** d7852b4062db6724c758d5048090dfd31a219985.
- Added a stronger graph test: each requiresFlag callback must be reachable from at least one authored setter path in the executable Chapter One graph, not merely have a setter somewhere in the source.
- This complements the flag-inventory test and the all-scenes-reachable / single-Sunday-terminal test. It protects contextual callbacks from becoming unreachable through route ordering mistakes.
- Final PR-head verification passed run 51938504446: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- The Week One structural acceptance checks now cover graph reachability, route closure, valid day/period metadata, callback setter existence and callback setter path reachability, plus no relationship-stat choice gates.
- Continue actual prose/character-voice review. Do not add filler for word-count targets. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Saturday reflection branch continuity)

- Active branch: story/saturday-branch-continuity.
- A source review found the shared Saturday-evening family conversation implied Candy had personally attended the gathering, even when he chose the stay-home route. The follow-up choice also said the neighbour who made the strongest impression 'today', and its scene described the gathering as a direct observation.
- Rewrote the shared reflection to combine Candy's earlier-week impressions with Ajja and Ajji's account of the morning. The same prose now works whether Candy joined the activity or stayed home.
- Added regression coverage for both reflection scenes. No story route or relationship outcome changes.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Saturday route continuity merged)

- **Merged PR #61:** https://github.com/candy222006/the-neighbours-remaster/pull/61
- **Merge commit:** 34dbddc9591716d6ca962125049b123409505d93.
- Fixed a shared Saturday-evening continuity problem: the stay-home branch previously flowed into narration that implied Candy had personally joined the gathering and returned with soil on his shoes.
- The shared Saturday ending now has Candy step out briefly before dinner, so the corner and the neighbours' wrap-up can be observed from either route.
- The family reflection now combines Candy's earlier-week impressions with Ajja and Ajji's account of the morning; it no longer assumes he attended. The neighbour-reflection choice label now matches its response.
- Added regression checks for both attendance paths. Final PR-head verification passed run 51939018727: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue checking branch convergence points for perspective/knowledge assumptions, then continue character-voice polish. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Ananya Friday first-meeting flag)

- Active branch: story/ananya-friday-meeting-flag.
- A follow-up first-meeting audit found Ananya's optional Friday garden encounter did not set met-ananya, despite the player speaking with her. Added enterFlags to that scene so choosing either the work question or the polite goodbye records the meeting.
- This prevents a Week Two first-meeting fallback from appearing after Candy already met Ananya on Friday. The specific ananya-work-talk flag remains tied only to the work conversation.
- Added regression coverage in tests/chapter-one-missed-encounters.test.mjs.


## Current handoff override — 26 December 2026 (Ananya Friday meeting flag merged)

- **Merged PR #62:** https://github.com/candy222006/the-neighbours-remaster/pull/62
- **Merge commit:** aca43cd72889961905a6593492273e4dc55d658d.
- The optional Friday garden encounter now sets met-ananya when entered. If Candy missed Tuesday's first introduction but speaks with Ananya on Friday, the Week Two fallback will not repeat a first meeting.
- The separate ananya-work-talk flag remains tied only to the work-focused reply; a polite goodbye still records that they met without pretending the deeper conversation happened.
- Final PR-head verification passed run 51939203984: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue the first-week branch-convergence audit and narrative polish. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Sunday family call access)

- Active branch: story/sunday-family-call-access.
- The Sunday family group video call was previously reachable only from the stay-home morning route. Added clear return-home call choices after the lake outing, the optional neighbourhood walk, and each of the three personal neighbour visits, so choosing to go outside or spend time with a neighbour does not silently remove the group-call scene.
- Each entry route records the same four family participants (Lakshmi, Raghav, Nandini and Arjun). The call remains optional; the player can still choose a quiet evening.
- Added regression coverage for all three entry routes and their family memory effects.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Sunday family-call access merged)

- **Merged PR #63:** https://github.com/candy222006/the-neighbours-remaster/pull/63
- **Merge commit:** 0dd41d5ced6c53a05e403b210e7b4ea0e0cacc19.
- The Sunday family group call is now reachable from the stay-home route, after the lake outing, after the neighbourhood walk, and after each of the three personal neighbour visits.
- Every entry choice records the same four family participants: Lakshmi, Raghav, Nandini and Arjun. The call remains optional.
- Updated the Sunday route and personal-scene tests for the new choices. Final PR-head CI passed run 51939728526: story/relationship validation, TypeScript and production build.
- This preserves access to the family group-call scene without forcing the player to choose between spending Sunday outdoors and speaking with family.
- Continue Week One branch/perspective audit. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Latest Sunday-call route metrics)

- Active docs branch: docs/chapter-one-route-audit-sunday-call.
- Route-metrics CI run 51939728526 reports 258 beats, 23,175 all-branch words, 5,357 shortest-route words, 10,880 longest-route words, and 249,389,134,290,616,320,000 complete routes.
- This supersedes the previous 23,090 / 5,332 / 10,503 audit after adding Sunday group-call access from the lake, neighbourhood walk and personal neighbour visits. The 85-word total and 377-word longest-route increases are additional call choices and a newly available combination of family and neighbour content, not filler.
- These are source-derived authored-content measures, not playtime. The user's first playthrough remains reserved for the completed Android build.


## Current handoff override — 26 December 2026 (Sunday call after home activities merged)

- **Merged PR #65:** https://github.com/candy222006/the-neighbours-remaster/pull/65
- **Merge commit:** be8e6812ce385022b2e4120672314503f40cf1a3.
- Sunday kitchen, radio and rest scenes now offer a choice to join the family group call or continue to the evening. The group call remains accessible after all first-level Sunday home and outing routes.
- CI run 51940093763 passed story/relationship validation, TypeScript and production build.
- Latest route audit: 258 beats, 23,229 all-branch words, 5,357 shortest-route words, 10,880 longest-route words, 254,931,115,052,630,016,000 complete routes. The 54-word increase from the previous audit is the additional call-choice copy; shortest/longest route word counts are unchanged.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 27 December 2026 (Chapter Two shared-space close guard rebased)

- **Branch:** `story/chapter-two-close-guard-mainline`, based on current main `5d91518b07fc6caec558cfc4e19a69905b6d13c5`. This replaces stale PR #192's branch, which diverged after the Week One family-continuity merge.
- **Audit finding:** the Chapter Two shared-space opening/trial could reappear after the C2-14 date-boundary close if its stage remained unfinished.
- **Correction:** `getSharedSpaceArcEvent` now returns no event after `chapter-two-complete`. Regression tests cover unfinished opening and trial states, and confirm Isha, Tara and Rohan's separately schedule-grounded longer-form scenes remain available.
- **Files:** `src/story/arcs/shared-space.ts`, `tests/chapter-two-shared-space.test.mjs`, this handoff.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** continue the Chapter Two route-priority and knowledge-boundary audit.


## Current handoff override — 27 December 2026 (Tuesday evening family rhythm, final rebase)

- **Branch:** `story/tuesday-evening-family-rhythm-final`, based on current main `3b28c3841b40046c9e980817b894c7065a933152`; clean replacement for superseded PRs #190 and #196.
- **Addition:** after either Tuesday afternoon homecoming route, Candy can help Ajji set the table, sit with Ajja on the veranda, or take private time upstairs. All routes converge on Wednesday morning; quiet time carries no relationship penalty or hidden gate.
- **Files:** `src/story/chapter-1.ts`, `src/story/types.ts`, `src/style.css`, `tests/chapter-one-tuesday-evening.test.mjs`, `docs/CHAPTER-1-SCRIPT.md`, this handoff.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** continue the Chapter Two route-priority and knowledge-boundary audit.


## Current handoff override — 27 December 2026 (Chapter Two callback priority test corrected)

- **Branch:** `story/chapter-two-callback-priority-test-final`, based on current main `a05ce042b7e9105959db72d84eeebc6fe817131f`.
- **CI finding:** PR #200's first integrated Kabir priority fixture omitted `kabir-arc-1-complete`, so the resolver correctly offered the earlier Kabir stage rather than the Saturday-evening show-and-tell. The fixture now represents the actual progression state: first and second Kabir stages complete, third stage pending. This tests the intended priority rather than bypassing it.
- **Scope:** test fixture and handoff only; no runtime or dialogue changes.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.


## Current handoff override — 27 December 2026 (C2-13 callback choice-knowledge coverage)

- **PR:** #203 merged to main as `30b866ef9af93bcefe33633eee66859c5ffc9730`.
- **Audit finding:** the C2-13 callback resolver already adapted follow-up text to the player's recorded approach, but direct regression coverage did not explicitly protect all Tara, Rohan and Deepa variants.
- **Tests added:** `tests/chapter-two-callback-outcomes.test.mjs` checks default and recorded-choice branches for Tara, Rohan and Deepa, excluding unselected approaches.
- **Scope:** tests only; no runtime code or dialogue changed.
- **Verification:** exact-head CI run #52080163184 passed story/relationship validation, TypeScript checking and production build. No manual playthrough or Android-device test claimed.


## Current handoff override — 27 December 2026 (Meera and Devika callback knowledge audit)

- **PR:** #204 merged to main as `f1fa8667758d4cbbc03081ae0f4491770e6d74a0`.
- **Audit:** extended C2-13 choice-knowledge regression coverage to Meera's consent/sequence branches and Devika's exception/boundary-repair branches.
- **Scope:** test-only addition to `tests/chapter-two-callback-outcomes.test.mjs`; no runtime or dialogue changes.
- **Verification:** exact-head CI run #52080949996 passed story/relationship validation, TypeScript checking and production build. No manual playthrough or Android-device test claimed.


## Current handoff override — 27 December 2026 (Meera callback privacy-boundary continuity, mainline rebase)

- **PR:** #207 merged to main as `c34a93448a1caa57fe24807cf539b736de7f4312`.
- **Audit finding:** C2-13's Meera callback reflected her consent and sequence choices but ignored whether Candy had crossed and repaired a personal privacy boundary in her earlier arc.
- **Correction:** the callback keeps prints angled towards Meera while a crossed boundary remains unrepaired. Only explicit apology/acceptance choices reopen access; later support or a creative alternative does not erase the breach. With no prior boundary issue, the prints remain in view without inventing conflict.
- **Files:** `src/story/arcs/chapter-two-callbacks.ts`, `tests/chapter-two-meera-callback-boundary.test.mjs`, this handoff.
- **Verification:** exact-head PR CI #52081851441 passed all 451 tests, story/relationship validation, TypeScript checking and production build. No manual playthrough or Android-device test claimed.
- **Next:** continue the remaining Chapter Two route, knowledge and pacing audit.


## Current handoff override — 27 December 2026 (Meera callback repair-state correction)

- **PR:** #207, branch `story/meera-callback-boundary-mainline`.
- **Review correction:** supporting Meera's later consent standard or offering a creative alternative does not by itself repair an earlier crossed privacy boundary. Only the explicit apology or acceptance choices (`meera-arc-apologised`, `meera-arc-accepted-boundary`) reopen the prints in C2-13.
- **Regression coverage:** crossed-boundary + supported-boundary and crossed-boundary + creative-alternative remain guarded in both callback windows; explicit apology/acceptance reopen access; no-conflict baseline remains unchanged.
- **Files:** `src/story/arcs/chapter-two-callbacks.ts`, `tests/chapter-two-meera-callback-boundary.test.mjs`, this handoff.
- **Verification:** PR #207 exact-head CI #52081851441 passed all 451 tests, TypeScript checking and production build; merged to main as `c34a93448a1caa57fe24807cf539b736de7f4312`. No manual playthrough or Android-device test claimed.
- **Next:** continue remaining Chapter Two route/knowledge audit.

## Current handoff override — 27 December 2026 (C2-13 personal-arc priority coverage)

- **PR:** #209 merged to main as `afa9f250022b1a534bb35141c8886473af09d270`.
- **Audit gap:** integrated-resolver tests protected Tara, Kabir and Deepa priority, but did not explicitly prove Meera's and Devika's final personal-arc scenes resolve before their same-window C2-13 callbacks.
- **Coverage added:** both residents must be scheduled and present; their final arc ending wins while incomplete, and the callback becomes available after the matching completion flag is recorded.
- **Scope:** test-only addition to `tests/chapter-two-callbacks.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI run #52082142482 passed; PR merged. No manual playthrough or Android-device test claimed.
- **Next:** continue remaining Chapter Two route, knowledge and pacing audit.

## Current handoff override — 27 December 2026 (shared-space single-lead schedule coverage)

- **PR:** #212 merged to main as `88807e77a032ee19274fd8ab176666fc14c08121`.
- **Audit gap:** shared-space tests checked the three-resident gathering and Devika's single-resident route, but did not verify Ananya-only and Meera-only lead routes against the live schedule, or assert all three residents' presence at both opening and trial windows.
- **Coverage added:** Ananya, Meera and Devika are each tested as the only met lead at the week-two opening and week-three trial; `peopleAt` must show that chosen lead as `around` at both windows.
- **Scope:** test-only addition to `tests/chapter-two-shared-space.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI run #52084073817 passed; PR merged. No manual playthrough or Android-device test claimed.
- **Next:** verify integrated resolver coverage and continue the Chapter Two route/knowledge audit.

## Current handoff override — 27 December 2026 (integrated shared-space single-lead routes merged)

- **PR:** #213 merged to main as `c0c3a19f5a396df7ebed40f3ff8b651a0f58c142`.
- **Audit gap:** direct shared-space and schedule tests cover Ananya-only, Meera-only and Devika-only variants, but the integrated resolver had not been exercised with those three independent meeting states.
- **Coverage added:** the integrated resolver must return the shared-space opening and later trial with the correct single-resident lead for each configuration.
- **Scope:** test-only addition to `tests/chapter-two-shared-space.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI run #52084785501 passed after correcting the relative-import matcher; PR merged. No manual playthrough or Android-device test claimed.
- **Next:** continue the remaining Chapter Two route, knowledge and pacing audit.

## Current handoff override — 27 December 2026 (C2-13 integrated one-shot coverage)

- **Branch:** `story/chapter-two-callback-one-shot-resolver-coverage`, based on main after PR #213 and the handoff refresh.
- **Audit gap:** direct callback tests verified one-shot completion, but the integrated character-event resolver had not explicitly proved that all six resident callbacks stay closed after their completion flags are recorded.
- **Coverage added:** Meera, Tara, Rohan, Kabir, Deepa and Devika are each tested at their authored day/location/period after the callback completion flag; the integrated resolver must return no event.
- **Scope:** test-only addition to `tests/chapter-two-callbacks.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** verify CI; continue the Chapter Two route and pacing audit.

## Current handoff override — 27 December 2026 (Chapter Two shared-space ensemble writing pass)

- **Branch:** `story/chapter-two-shared-space-ensemble-dialogue`, based on current main after PR #216.
- **Narrative finding:** the shared-square opening and trial had conditional observations for Ananya, Meera and Devika, but their runtime dialogue still largely addressed Candy through one selected lead. The scene promised a resident discussion more than it staged one.
- **Change:** added conditional resident-to-resident exchanges for Ananya/Meera, Ananya/Devika and Meera/Devika in both stages. Their dialogue reflects their distinct concerns: physical access and layout, consent and documentation, and the difference between a reversible trial and a binding agreement. Exchanges appear only when both residents have been met; single-resident versions remain self-contained.
- **Files:** `src/story/arcs/shared-space.ts`, `tests/chapter-two-shared-space.test.mjs`, `docs/CHAPTER-2-SCRIPT.md`, this handoff.
- **Verification:** regression coverage added for the three-person ensemble, both stages, a two-person combination and a single-resident fallback. Exact-head CI has not yet run. No manual playthrough or device test claimed.
- **Scope:** story/dialogue and tests/documentation only; no gameplay schedule, relationship effects, flags, save schema or UI changes.
- **Next:** review route-level Chapter Two content depth and expand another central character sequence without making optional scenes mandatory.

## Current handoff override — 27 December 2026 (Chapter Two scene-map/runtime reconciliation)

- **Branch:** `docs/chapter-two-scene-map-runtime-reconciliation`, based on main `4c295bfac0dbd3894a3d0c49ce7c5ebd6f8ba90d`.
- **Audit finding:** the playable-order scene map retained several original intended windows that no longer matched the implemented availability: C2-03 Kiran, C2-05 Meera, C2-06 Devika, C2-07 Kabir and C2-08 Rohan. C2-02's morning recovery window was also underspecified.
- **Change:** corrected the scene-map table to the current runtime windows. In particular, C2-07 is week three onward (not week two's first-meeting slot), and Rohan's scene is Monday/Thursday evening (not Tuesday/Thursday/Saturday).
- **Scope:** documentation-only correction to `docs/CHAPTER-2-SCRIPT.md`; no runtime story, dialogue, flags, schedules, relationship effects or save data changed.
- **Verification:** source windows were checked against the current arc selectors and the runtime implementation-status section. No new automated test or manual playthrough claimed.
- **Next:** continue the route/priority audit for optional Chapter Two scenes and verify that the script's intended order remains achievable when the player follows different household and personal-arc paths.
- **Priority nuance:** Kiran's selector accepts Monday/Wednesday/Friday evenings, but Wednesday's Shetty-home slot can be consumed by Kabir's higher-priority household arc. The map now marks Monday/Friday as the reliable windows and Wednesday as conditional on that scene being complete.

## Current handoff override — 27 December 2026 (Devika C2-11 continuity bridge)

- **Branch:** `story/devika-exception-conversation-bridge`, based on main `4f34817fa5f9f9f461088c18d4b7244b706046d3`.
- **Finding:** the resolver intentionally exposes C2-11 immediately after C2-06 when both are reached on the Week Three Thursday home window; existing tests explicitly protect this order. The original C2-11 opening read like a newly received question, making the same-visit transition feel abrupt.
- **Change:** Devika now explains that she held a second resident note aside until the basic agreement wording was in place, then brings it into the same evolving discussion. The script documents this as an intentional two-part conversation.
- **Files:** `src/story/arcs/devika.ts`, `tests/chapter-two-devika-exception.test.mjs`, `docs/CHAPTER-2-SCRIPT.md`, this handoff.
- **Scope:** dialogue/test/documentation only; no schedule, flag, relationship, save-data or resolver behaviour changed.
- **Verification:** focused regression assertion added; exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** continue Chapter Two route and pacing review, especially whether optional household threads remain coherent when first encountered late.
