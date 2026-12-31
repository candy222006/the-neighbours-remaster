> **Live status — 31 December 2026 (Phase 5 active):** Phase 4 is accepted complete within its current authored scope. The objective catalogue intentionally remains at one invitation: Ananya's Saturday lane clean-up; Meera's open-ended walk and Devika's book pickup remain character moments, not scheduled commitments. Phase 4 baseline Main Verify #53008109044 and Pages deploy #53008109109 passed after PR #463. Townline PR #466 is merged to main as `442733e5c2047703deaa9df17c6b19135bb76a0a`; post-merge Main Verify #53016326039 and Pages deploy #53016326264 both passed. The active asset-upload hold and Phase 8 audio hold remain in force. No media assets or video player are integrated.

> **Live execution status — 31 December 2026:** Townline is the fifth offline Harbour Web site and reuses the phone's existing save-backed social feed, eight resident profiles, likes, read markers, player-local updates and comments. It does not add photos, video playback, remote delivery or automatic NPC replies. PR #467 is the next bounded research-only slice: it documents the shared photo/video content architecture, local native playback recommendation, provenance requirements and acceptance gates. No player-facing media shell will ship without approved playable media. Last Stand career-record expansion remains deferred.

## Phase 6 — preserve the chosen lane clean-up contribution (28 December 2026)

PR #396, [Reflect selected lane clean-up contribution on revisits](https://github.com/candy222006/the-neighbours-remaster/pull/396), closes a narrow consequence gap in the existing Ananya-led Saturday clean-up. Both existing choices already persist their own flags, but the later lane description only showed the generic completed clean-up state. The lane now also reflects whether the player helped clear branches and leaves or organised gloves, bags and water. The two memories remain distinct and lane-specific. No new activity, flag, save field, authored dialogue or asset was added. Regression coverage verifies both outcomes and cross-location isolation. Exact-head Verify is required before merge; no manual gameplay or Android-device test is claimed.

## Phase 6 — personal walking memory feedback (28 December 2026)

PR #395, [Reflect personal walking memories in later place descriptions](https://github.com/candy222006/the-neighbours-remaster/pull/395), adds the missing follow-through for the existing **walk-lane**, **green-walk** and **lake-walk** personal activity choices. Their saved choice flags now change the matching later town-place description: the neighbourhood lane, green path or lakeside. Each choice is location-specific, and unrelated location descriptions remain unchanged. This complements the separate lane-loop, Green Path, town-square and lakeside activity imprints; it does not add activities, flags, save fields or authored dialogue. Automated regression coverage checks every existing walking choice and cross-location isolation. Exact-head Verify is required before merge; no manual gameplay or Android-device test is claimed.

## Phase 2 — grandparents' home household presence (28 December 2026)

PR #333, [Show household availability in grandparents' home](https://github.com/candy222006/the-neighbours-remaster/pull/333), merged to `main` as `3de7ac8b23b0360239bd31645cc1f356b33577e3`. Exact-head Verify run [#52301364501](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52301364501) passed on `13c40bd2936403b56ddef743115fa80ca7b12581`: dependency installation, story/relationship validation, TypeScript checking and production build all succeeded. The grandparents' home explorer now uses the existing schedule resolver to show household members present in the current period as AVAILABLE or BUSY, with an explicit empty state when nobody is scheduled. The panel is rebuilt on each render and intentionally shows no authored activity descriptions. Regression coverage extends the existing schedule-aware home interaction test. No authored story/dialogue, relationship effects, save flags/schema, dependencies, assets, audio or Android packaging changes. No manual gameplay or Android-device test is claimed.

## Phase 2 — grandparents' home inspection memory feedback (28 December 2026)

PR #332, [Show remembered objects in grandparents' home](https://github.com/candy222006/the-neighbours-remaster/pull/332), merged to main as `922fc3edea8b8f03dadc719240505bf094d84bf3`. Exact-head Verify run [#52300589913](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52300589913) passed on `1e3112f4c855cc0cd5340371254b872276b95497`, including dependency installation, story/relationship validation, TypeScript checking and production build. Inspected objects in the grandparents' home now display **REMEMBERED** in the room hotspot list and selected hotspot heading, derived from the existing save-backed `home-inspected:` flag. Accessible labels explain the remembered state. The wardrobe's separate outfit interaction remains excluded because it does not create an inspection flag. Regression coverage checks both the existing flag creation and visible feedback. No authored story/dialogue, save schema, dependency, asset, audio or Android packaging changes. No manual gameplay or Android-device test is claimed.

## Phase 2 — neighbour-home action availability feedback (28 December 2026)

PR #331, [Disable unavailable neighbour-home actions](https://github.com/candy222006/the-neighbours-remaster/pull/331), merged to `main` as `44f3a4adf8e083dba131d963eb131fc19ca58065`. Exact-head Verify run [#52299394442](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52299394442) passed on `0f139fa76696fa6f2f5003cc9177fb217bb27d3b`, including dependency installation, story/relationship validation, TypeScript checking and production build. Neighbour-home hotspot actions that require any household member, or a specific named resident, are now disabled when the required resident is unavailable. The action label shows **UNAVAILABLE**, with a short explanatory title; existing action-engine validation remains authoritative when clicked. Regression coverage checks both the UI feedback and named-resident availability helper. No authored story/dialogue, save schema, dependency, asset, audio or Android packaging changes. No manual gameplay or Android-device test is claimed.

## Phase 2 — schedule-aware household presence (28 December 2026)

PR #330, [Show current household presence in neighbour homes](https://github.com/candy222006/the-neighbours-remaster/pull/330), merged to `main` as `8c5b5ac243dd26ec3a365535268962ae25ed8e3e`. Exact-head Verify run [#52298691674](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52298691674) passed on `6f2d0320398cace840e8c34dcd759455810b05d9`, including dependency installation, story/relationship validation, TypeScript checking and production build. The neighbour-home explorer now displays household members scheduled at that home in the current period, distinguishing AVAILABLE from BUSY and showing an empty state when nobody is scheduled. It reuses existing schedule data and does not expose authored activity descriptions or change story moments, dialogue or interaction gating. No save schema, dependency, asset, audio or Android packaging changes. No manual gameplay or Android-device test is claimed.

## Phase 2 — persistent neighbour-home memories (28 December 2026)

PR #329, [Show persistent memories in neighbour-home rooms](https://github.com/candy222006/the-neighbours-remaster/pull/329), merged to `main` as `8ec8bece6a0a3a095d1900c379f8145cc9faad8f`. Exact-head Verify run #52298037936 for head `0f76b2af5b2aa2cf00fca855572cadecfeeb21bb` passed dependency installation, story/relationship validation, TypeScript checking and production build. Neighbour-home hotspots now show a **REMEMBERED** marker after their existing persistent `home-memory:` flag is earned. The marker is derived from the existing retained story flag, so it remains visible on later visits and after save restoration; daily interaction limits remain independent. Regression coverage checks the visible marker, flag creation and critical-flag restoration. No new authored dialogue/story content, save schema, dependency, assets, audio or Android packaging was introduced. No manual gameplay or Android-device test is claimed.

Completed by PR #329: existing player-caused memories are now visibly recognised in neighbour-home room navigation. This is a persistence/feedback improvement, not completion of household callbacks or all home interactions.

## Phase 2 — schedule-aware everyday conversations at grandparents' home (28 December 2026)

PR #328, [Add schedule-aware everyday conversations at grandparents' home](https://github.com/candy222006/the-neighbours-remaster/pull/328), merged to `main` as `06eb73617cd606f8bfc4aaf6acb0689052b2f179`. Exact-head Verify run #52297360754 for head `115672f4c3cb468cb913d9fb8b613650d2169c83` passed dependency installation, story/relationship validation, TypeScript checking and production build. The grandparents' home explorer now exposes the existing Ajja and Ajji everyday social exchanges when each grandparent is actually scheduled as present at home. An eligible story moment retains priority for its speaker; the other available grandparent can still offer an ordinary catch-up. Existing daily-social flags prevent repeat conversations in the same period, and the interaction reuses existing dialogue, journal/history recording and shared world-time advancement. The home explorer refreshes after a conversation so the next period's resident availability is reflected. Regression tests cover schedule-gated availability, existing dialogue reuse, daily-social/time behaviour and explorer refresh. No new dialogue/story content, relationship effect, save schema, dependency, artwork, audio or Android packaging was introduced. No manual gameplay or Android-device test is claimed.

Completed by PR #328: everyday grandparent conversations are now available from the home explorer using existing authored exchanges and schedule state. Persistent room changes/keepsakes and further room-specific actions remain separate unfinished Phase 2 work.

## Phase 6 — Old Junction tea stall daily stock (28 December 2026)

PR #326, [Add daily stock to the Old Junction tea stall](https://github.com/candy222006/the-neighbours-remaster/pull/326), merged to `main` as `00c3d4e91f4ffc9f8176ed42c22204434e57308e`. Exact-head Verify run #52294394759 passed dependency installation, story/relationship validation, TypeScript checking and production build. The existing ginger tea, filter coffee and onion bajji items now receive deterministic, slightly varying daily batches, tracked independently. Remaining quantities are shown on the existing menu; depleted items display **SOLD OUT TODAY** and are disabled. Purchases recheck stock at click time and commit the stock flag only after the existing wallet expense succeeds. Stock restocks on the next in-game day, and current-day flags survive the general save-flag cap. Existing prices, menu, regulars, seating and purchase time semantics remain unchanged. The exact-head regression run passed after updating a source-level save-restoration assertion to include the newly retained tea-stall flags. No story/dialogue, save-schema migration, dependency, external service, audio, artwork or animation was introduced. No manual gameplay or Android-device test is claimed.

Completed by PR #326: daily stock and sold-out handling now cover the Old Junction tea stall as well as the other public shops. Continue the remaining living-world/everyday-life roadmap in order; do not repeat shop-stock work.

## Phase 6 — Ravi Stores daily stock (28 December 2026)

PR #325, [Add daily stock and sold-out handling to Ravi Stores](https://github.com/candy222006/the-neighbours-remaster/pull/325), merged to `main` as `fa2b683f1dc82885fdc66b813062cb3b88fabd69`. Exact-head Verify run #52292493823 passed dependency installation, story/relationship validation, TypeScript checking and production build. The six existing catalogue items receive deterministic daily allowances of 2–6 units; the selected item's remaining stock is displayed, depleted items show **SOLD OUT TODAY**, and purchases recheck stock at click time. Stock is committed only after the existing wallet/inventory transaction succeeds, persists per item and world day, and refreshes on the next in-game day. Current-day stock flags survive the general save-flag cap. Existing prices, catalogue, purchase ledger, wallet and no-time-cost purchase behaviour remain unchanged. No story/dialogue, new items, save-schema migration, dependency, external service, audio, artwork or animation was introduced. No manual gameplay or Android-device test is claimed.

Completed by PR #325: daily stock and sold-out handling are implemented for Ravi Stores. Continue the remaining living-world/everyday-life roadmap in order; avoid repeating already-completed shop-stock work and select the next distinct, meaningful slice.

## Phase 6 — overnight sleep and day transition (28 December 2026)

PR #324, [Add overnight sleep and day transition to bedroom](https://github.com/candy222006/the-neighbours-remaster/pull/324), merged to `main` as `84114444f27fd9fbade2bfa17df73f46105759ab`. Exact-head Verify run #52290281113 passed all 692 automated tests, story/relationship validation, TypeScript checking and production build. Candy can choose **Sleep Until Morning** from his bedroom in the evening or at night. Evening sleep advances through night to the next morning; night sleep advances directly to morning. Each skipped period goes through the shared visit-aware time-advance helper, preserving day/week rollover, ambient social-memory windows and schedule-driven presence. Candy remains in his bedroom after waking. The night is recorded once in journal/history with a day-scoped source ID. Existing one-period daytime rest remains unchanged. No stamina/energy meter, forced bedtime, penalty, new save-schema, story/dialogue, dependency, service, audio, artwork or animation was introduced. No manual gameplay or Android-device test is claimed.

Completed by PR #324: overnight sleep now advances the shared world consistently. Broader household routines and other everyday activities remain planned; do not turn sleep or personal routines into mandatory checklist objectives.

## Phase 6 — optional private routine (28 December 2026)

PR #321, [Add optional private routine and recovery progression](https://github.com/candy222006/the-neighbours-remaster/pull/321), merged to `main` as `d6061e3686e4b86cc81b2d45699ae7429f3ef21c`. Exact-head Verify run #52289462250 passed all 689 automated tests, story/relationship validation, TypeScript checking and production build. Candy can optionally open Private Time from the bed in his own bedroom. The save-backed routine records the last completed in-game period, total sessions and rolling seven-/thirty-day frequency, derives a fictional non-medical readiness estimate over eight in-game periods, and tracks gradual familiarity levels. It is not gated by readiness and creates no abstinence penalty or required schedule. The interaction is absent from the phone/computer, involves no NPCs, and adds no journal/history entry or animation. Completion advances the shared world clock exactly once. The record uses a bounded versioned flag preserved beyond the general 500-flag cap; no save-schema, story/dialogue, dependency or external-service change was introduced. No manual gameplay or Android-device test is claimed.

Completed by PR #321: the optional private routine is implemented and merged. Next planned personal-routine work remains separate from this feature; sleep/rest and day-transition improvements are still outstanding and should be implemented as their own coherent slice, without turning ordinary activities into mandatory objectives.

## Computer systems — offline Learning Centre (28 December 2026)

PR #319, [Add an offline Learning Centre to the computer](https://github.com/candy222006/the-neighbours-remaster/pull/319), merged to `main` as `f40d2803dd733d39c05da3c821858eaf90a939af`. Exact-head Verify run #52288188754 passed dependency installation, story/relationship validation, TypeScript checking and production build. The Learning Centre adds Everyday Digital Confidence and Photography Foundations courses with lessons, explanatory quizzes, retryable answers and saved progress. It is available from the computer and WORKSPACE; course and lesson search results route to the matching content. Lesson completion records computer history and a personal journal entry and advances world time through the shared visit-aware advancement helper. Known lesson/course completion flags are preserved through save restoration beyond the general 500-flag window. The feature is fully offline, with no new dependency, external service, story/dialogue or save-schema change. No manual gameplay or Android-device test is claimed.

Completed by PR #319: the Learning Centre is implemented, integrated and merged. Next, perform one bounded Phase 5 completion reconciliation against the live execution-order source and current computer implementation; select the next actual roadmap deliverable only if one remains. Do not repeat completed app audits or create placeholder features.

## Computer systems — offline local-web browser (28 December 2026)

PR #317, [Add a navigable offline local-web browser to the computer](https://github.com/candy222006/the-neighbours-remaster/pull/317), merged to `main` as `8afb082107373aa5b3e3e1b1911c49a8d3dd8a57`. Exact-head Verify run #52286668982 passed story/relationship validation, TypeScript checking and production build. Harbour Web now provides four curated fictional local websites across community information, coastal nature, practical learning and photography, with nine linked pages, related-page navigation and keyword search across page content. Reading a page records computer history and a personal journal entry and advances the shared world clock once; repeat visits remain free. Valid read markers are preserved through save restoration beyond the general flag-retention window. The browser is fully offline and uses no external URLs, network requests or new dependencies. No story/dialogue, artwork, audio or save-schema change was introduced. No manual gameplay or Android-device test is claimed.

Completed by PR #317: the computer browser now has navigable local websites and content search alongside the existing saved-reading collection. Next, reconcile the remaining Phase 5 computer checklist against the execution draft and roadmap before selecting the next meaningful slice; preserve the no-placeholder-app rule and keep adult-content ideas deferred to the final roadmap stage.

## Computer systems — Last Stand offline survival arena (28 December 2026)

PR #316, [Add Last Stand offline survival arena to the computer](https://github.com/candy222006/the-neighbours-remaster/pull/316), merged to `main` as `4e8a1ef8f26f5888fadb02314a5156b18091b190`. Exact-head Verify run #52285817552 passed. Last Stand is available through the computer Arcade app and connected WORKSPACE catalogue, with a real-time offline survival arena, desktop keyboard/mouse controls, touch controls, tactical radar, combat, loot, reloads, shrinking safe zone and match results. Completed matches are recorded in existing history and the personal journal without advancing neighbourhood time. Regression coverage includes simulation, elimination attribution, radar and UI/control lifecycle. No story/dialogue, artwork, audio, external service, dependency or save-schema change was introduced. No manual gameplay or Android-device test is claimed.

Completed by PR #316: the Last Stand computer Arcade experience is implemented and integrated. Next, reconcile the remaining Phase 5 computer checklist against the execution draft and roadmap before selecting another meaningful slice; preserve the existing no-placeholder-app rule and keep adult-content ideas deferred to the final roadmap stage.

## Computer systems — organised files and phone/computer handoffs (28 December 2026)

PR #315, [Add organised computer files and two-way phone handoffs](https://github.com/candy222006/the-neighbours-remaster/pull/315), merged to `main` as `1a9fc5533d3a70df377056916f6a980b60a281df`. Exact-head Verify run #52283558493 passed dependency installation, story/relationship validation, TypeScript checking and production build. Personal computer documents can now be assigned to folders, filtered, moved, and managed through folder rename/delete; deleting a folder safely returns its files to Unfiled. The phone Shared app accepts computer-to-phone document handoffs and creates phone-to-computer notes; the computer Files app can import incoming notes into the personal file collection. Handoffs are local to the save, bounded, and preserved through save restoration. No authored story files, NPC communication, network service, save-schema change or dependency was added. No manual gameplay or Android-device test is claimed.

## Computer systems — private offline email client (28 December 2026)

PR #314, [Add a private offline email client to the computer](https://github.com/candy222006/the-neighbours-remaster/pull/314), merged to `main` as `6a35cbe928bca212271c3004f38d43f831b4d0be`. Exact-head Verify run #52282174345 passed dependency installation, story/relationship validation, TypeScript checking and production build. The computer now includes a local mailbox with Inbox, Starred, Sent, Drafts, Archive and Trash; read/unread state, starring, archive/trash/restore/permanent delete, replies and editable drafts. Workspace search opens the exact matching message. Mail is offline/local: sending stores a copy in Sent and does not contact real addresses or NPCs. Mailbox state is protected through save restoration with a bounded payload; oversized saves are rejected atomically. No new dependency, save-schema change, story/dialogue or authored NPC communication was added. No manual gameplay or Android-device test is claimed.

Completed by PR #315: personal file-folder organization and two-way phone/computer handoffs are implemented with regression coverage. Next, continue the remaining Phase 5 computer checklist in roadmap order; only add media or game experiences when they have meaningful interactions and persistence. Keep adult-content ideas deferred to the final roadmap stage.

## Computer systems — Harbour Days and connected workspace (28 December 2026)

PR #310, [Add Harbour Days management simulation to the current computer](https://github.com/candy222006/the-neighbours-remaster/pull/310), merged to `main` as `a673c47f551ac7bc44d5c4f0812260a9b1e13d5a`. Exact-head Verify run #52277082982 passed the automated test/build workflow, including story and relationship validation, type-checking and production build. Harbour Days adds a deterministic daily café-management loop with pricing, supplies, promotions, upgrades, customer demand, forecast, reputation, ledger and seven daily reports. Its save-backed state is retained through save restoration with an explicit payload limit; business funds/upgrades remain separate from the neighbourhood wallet and world clock. No story/dialogue, save-schema change, external dependency, manual gameplay or Android-device test was added.

PR #311, [Add a connected workspace hub to the current computer](https://github.com/candy222006/the-neighbours-remaster/pull/311), merged to `main` as `744148eb69146e547c3e88eab40b04e37f873d6e`. Exact-head Verify run #52278456976 passed all workflow steps: dependency installation, story/relationship validation, type-checking and production build. The WORKSPACE app consolidates shortcuts to existing Projects, Work, Browser, Files, Notes and Harbour Days apps; searches unlocked tasks, offline articles, authored files and player-created documents/notes; supports save-backed app pins; and surfaces recent computer activity. It reuses existing app state and save flags, with no new save schema, external service, dependency, story/dialogue or authored content. No manual gameplay or Android-device test is claimed.

PR #312, [Connect workspace search to Projects and Work task state](https://github.com/candy222006/the-neighbours-remaster/pull/312), merged to `main` as `9323f54b5fd548966ec6bddc9f01c890d3f3c85e`. Exact-head Verify run #52279495724 passed story/relationship validation, TypeScript checking and production build. Workspace search now includes unlocked Projects tasks and the current daily paid Work task, routes each result to its exact task, and preserves valid project completion and current-day freelance completion state through save restoration. Completion, payment, world time, journal and recent activity continue to use their existing task flows. No new app, save schema, dependency, story/dialogue or manual/device testing was added.

PR #313, [Add persistent Notebooks and Spreadsheets to the computer](https://github.com/candy222006/the-neighbours-remaster/pull/313), merged to `main` as `24631da894816a69b2808f356483da2b070c7ab1`. Exact-head Verify run #52281040886 passed all 641 automated tests, story/relationship validation, TypeScript checking and production build. The computer now has a Notebooks app for up to 12 private long-form notebooks, separate from quick Notes, and a Spreadsheets app for up to 10 saved workbooks with an 8×12 grid, editable cells, arithmetic/cell-reference formulas and SUM, AVERAGE, MIN, MAX and COUNT. Both apps are available from the desktop and WORKSPACE, can be pinned, and are searchable; workspace results open the exact notebook or workbook. Each collection uses a bounded UTF-8-safe save payload explicitly retained through save restoration. Formula evaluation uses a restricted parser and never executes arbitrary JavaScript. No save-schema change, dependency, story/dialogue, manual gameplay or Android-device test was added.

Completed by PR #315: personal file-folder organization and two-way phone/computer handoffs are implemented with regression coverage. Next, continue the remaining Phase 5 computer checklist in roadmap order; only add media or game experiences when they have meaningful interactions and persistence. Keep adult-content ideas deferred to the final roadmap stage.

## Phase 4 — player-created computer files (28 December 2026)

PR #303, [Add editable personal documents to the computer file manager](https://github.com/candy222006/the-neighbours-remaster/pull/303), merged to `main` as `daa520d5b84dc596e05b8c818066a652edc864ff`. Exact-head Verify run #52212854915 passed all 596 automated tests, story/relationship validation, TypeScript checking and production build. The Files app now lists authored story documents alongside up to eight player-created private documents, with previews and create/edit/rename/delete actions. Documents use one UTF-8-safe save-backed payload and survive the general flag-count/length retention limits. Contents are not copied into the journal. No save-version bump, external dependency, manual gameplay or Android-device test was added.

## Phase 4 — phone navigation acceptance and computer notebook (28 December 2026)

PR #299, [Open phone notifications and contacts at their exact item](https://github.com/candy222006/the-neighbours-remaster/pull/299), merged to `main` as `6c4c5c98a9c3370ae7e5d1ea9ec907ccc2e718f1`. Exact-head Verify run #52210493933 passed all 590 automated tests, story/relationship validation, TypeScript checking and production build. Group/private/family/feed/reminder alerts route to their saved target; reminder alerts select the corresponding calendar day; contact cards open the matching private conversation. No manual gameplay or Android-device test is claimed.

PR #300, [Preserve unrelated phone alerts when opening a specific item](https://github.com/candy222006/the-neighbours-remaster/pull/300), merged to `main` as `3d22a248b1b4f44d0ab28678764c011aab9d5bcc`. Exact-head Verify run #52210899821 passed all 591 automated tests, story/relationship validation, TypeScript checking and production build. Opening one notification now marks only its target message, private thread/family check-in or neighbourhood post as read/seen; opening the full app list retains its existing bulk-read behaviour. Older family check-ins expand their archive before focus. Read state remains in existing save-backed collections. No manual gameplay or Android-device test is claimed.

Together, PRs #299 and #300 complete the phone navigation/read-state integration acceptance slice. The automated coverage verifies destination targeting, selected-item read/seen changes and reminder calendar routing; device-level interaction remains untested.

PR #301, [Add multiple persistent personal notes to the in-world computer](https://github.com/candy222006/the-neighbours-remaster/pull/301), merged to `main` as `76d1542eda7e4f5cdf6e353bff0bb96c38982bb8`. Exact-head Verify run #52212099074 passed all 594 automated tests, story/relationship validation, TypeScript checking and production build. The computer Notes app now supports up to eight titled private notes with create/edit/delete and previews. Notes are saved together in a UTF-8-safe payload, preserve Unicode and long text through save restoration, and migrate the former single-note flag. Note contents are not copied into the journal. No save-version bump, new dependency, manual gameplay or Android-device test was added.

## Phase 4 — complete immediate-family Calls coverage (28 December 2026)

PR #295, [Complete the phone Calls app for immediate family](https://github.com/candy222006/the-neighbours-remaster/pull/295), is merged to `main` as `b19f16acd245e479e187cd98c7caad995f0c8703`. Exact-head Verify run #52206952834 passed story/relationship validation, TypeScript checking and production build. The Calls app now offers Amma, Appa, Akka and Arjun and includes all four in newest-first call history. It reuses existing family-call activity choices and save-backed journal entries; no new narrative/dialogue or save-schema changes were introduced. No manual gameplay or Android-device test is claimed.

PR #296, [Add invitation-gated family video-call scenes and call presentation](https://github.com/candy222006/the-neighbours-remaster/pull/296), is merged to `main` as `5d6cb530d9b704f5cff1893660d5dedc52c4dc75`. Exact-head Verify run #52207892998 passed all 587 automated tests, story/relationship validation, TypeScript checking and production build. The Calls app now offers invitation-gated illustrated video-call actions for Amma and Akka, a reusable in-call presentation for all four family contacts, and newest-first history entries for completed video-call scenes. Eligibility uses only the latest authored family check-in; a newer non-invitation closes the earlier window, and vague mentions of someone planning to call do not qualify. The presentation clearly identifies itself as a story scene, not a live camera/microphone connection. Existing authored prompts/replies and save-backed flags are reused; no story files, save schema, audio, artwork or external media are changed. No manual gameplay or Android-device test is claimed.

PR #297, [Add a phone home screen and app launcher](https://github.com/candy222006/the-neighbours-remaster/pull/297), is merged to `main` as `90ff33bf86ce01ad82b3915b8aaa1ff55489cb83`. Exact-head Verify run #52208405087 passed all 588 automated tests, story/relationship validation, TypeScript checking and production build. The phone now opens to a responsive home screen with a launcher for all ten existing apps, a persistent HOME tab and day/period display sourced from the shared world clock. Opening from the top bar or bedroom hotspot starts at HOME; app tiles and tabs route to existing views without introducing duplicate state. No manual gameplay or Android-device test is claimed.

PR #298, [Add state-derived indicators to phone app launcher](https://github.com/candy222006/the-neighbours-remaster/pull/298), is merged to `main` as `a1354e1d94bfd05cef7c01ccfb4bf8c829a608da`. Exact-head Verify run #52209674207 passed all automated tests, story/relationship validation, TypeScript checking and production build. Messages, Private, Neighbourhood, Calendar and Alerts now show state-derived unread/due counts; the top-level PHONE badge uses the same helper. Counts are recalculated from existing state, with no duplicate persisted counters or save-schema changes. No manual gameplay or Android-device test is claimed. New authored social/call content remains Avi-owned.

Phone navigation/read-state integration acceptance is complete through PRs #299–#300 above. Player-created file management is now integrated through PR #303. The remaining computer items (email/messaging, media and richer project/cross-device experiences) should be added only when they have meaningful interactions and, where authored messages or scenes are involved, Avi-owned content is available. Keep the next work in roadmap order and avoid filler apps.

## Phase 4 — complete immediate-family call coverage merged (28 December 2026)

PR #294, [Extend the Calls app to the whole immediate family](https://github.com/candy222006/the-neighbours-remaster/pull/294), is merged to `main` as `f78a9220ca2a9fe8d243a28c2fd122cb3adb45de`. Exact-head Verify run #52206617645 passed all 582 tests, story/relationship validation, TypeScript checking and production build. The Calls app now offers direct calls to Amma, Appa, Akka and Arjun and includes completed calls with all four in newest-first history. It reuses the existing family-call activity and authored responses; Amma/Akka retain their existing check-in replies and family-arc follow-ups. No new story scenes/dialogue, save-schema changes or device tests were added. Broader authored voice/video-call experiences remain the next Calls-system gap.

## Phase 4 — editable private calendar reminders merged (28 December 2026)

PR #293, [Add editable personal reminders to the phone calendar](https://github.com/candy222006/the-neighbours-remaster/pull/293), is merged to `main` as `b1c38c4d734777fcc5e20870d593f8e81463bfe7`. Exact-head Verify run #52206182064 passed all 582 tests, story/relationship validation, TypeScript checking and production build. The phone calendar now supports private player-created reminders with an in-game date and optional period, edit/delete/complete/reopen actions, selected-day display, due notifications and badge counts. Reminder records reuse save-backed flags, are explicitly preserved through save restoration and do not change the save schema. The system allows up to 20 active and 100 retained reminders, scheduled from today through 90 in-game days. It follows the active story date/period or free-roam clock and does not alter NPC schedules, story, relationships, economy or time. No manual gameplay or Android-device test is claimed.

## Phase 4 — dedicated family Calls app merged (28 December 2026)

PR #292, [Add a dedicated family Calls app and call history](https://github.com/candy222006/the-neighbours-remaster/pull/292), is merged to `main` as `ee7bc6aaa43bf2c994a6725a0bbc00ce52c02104`. Exact-head Verify run #52204726928 passed story/relationship validation, TypeScript checks and production build. The phone now has a dedicated Calls tab with direct calls to Amma and Akka and newest-first history derived from existing persisted journal entries; no duplicate call-history save state or schema change was introduced. Existing family call flows are reused; broader authored voice/video-call experiences remain outstanding. No manual gameplay or Android-device test is claimed.

The family-specific message threads were confirmed already implemented in the Private Messages view: daily Amma/Akka check-ins, saved reply choices, read state and an earlier-message archive. The Phase 4 checklist has been reconciled. PR #293 completes editable private reminders and actionable player-created calendar entries. Next: complete the remaining broader authored voice/video-call experiences and richer call presentation, reusing the existing family call flow and leaving new narrative/dialogue to Avi.

## Wardrobe and everyday clothing shop — 27 December 2026

PR #183, “Add a persistent first-person wardrobe,” merged to `main` as `8be25cc826476ee719b52c18300f5ad47ec014dc`. The bedroom wardrobe hotspot opens a first-person panel backed by a dedicated save domain. Three complete starter outfits are owned at the start; three additional complete sets can be unlocked through Mitra Garments. Equipping owned clothes is free and does not advance time or change relationships/story. Save schema v11 migrates v10/v9/v8 slots safely and preserves existing v11 slots.

PR #184, “Add Mitra Garments affordable clothing shop,” merged as `7e3274736a718bda108d596d59305c0aa8365825`. The new enterable neighbourhood shop is open morning through evening and closed at night. Its complete outfit sets cost ₹299, ₹449 and ₹599. Purchases atomically charge the existing wallet/transaction ledger and add wardrobe ownership; they do not auto-equip clothes, pollute consumable inventory or spend another world period. The first discovery costs one period; map returns use existing business-hours and visit-count rules.

Exact-head CI passed on wardrobe run #52071942575 and clothing-shop runs #52072807186 and #52072847824. Post-merge main verification run #52073278943 was queued when this entry was written. No manual playthrough or Android-device test is claimed.

Mira's neighbourhood expansion research merged in PR #179. It recommends a premium boutique as the next clothing-system slice, reusing the same purchase/ownership contract. Gym progression should be deferred; the hotel should begin only as a modest lobby/reception if it earns a meaningful revisit purpose. These remain design recommendations, not approved canon.

## Living-world — grandparents' household pets v1 merged (27 December 2026)

PR #178, “Add the grandparents' dog and cat,” is merged to `main` as `5014a862b0c7fa5d5ddfeebb055dd91333c8a7bc`. The approved household pets are **Bhoora**, an affectionate adult male Indian indie dog, and **Malli**, an independent adult female Indian domestic short-haired cat. Canon is recorded in `docs/PET-CANON.md` and linked from the character bible.

The first runtime slice adds a separate pet domain with authored four-period routines and a deterministic room-presence resolver. In the grandparents' four-room explorer, pet name/activity markers are accessible buttons with brief optional interactions. Interactions are repeatable and free; they do not mutate human relationships, story, economy, inventory, journal or saves. There are no care meters, chores, neglect penalties, pet relationship graph, continuous simulation or background timers. No pet artwork was supplied or generated; integrate only art Candy supplies or explicitly approves.

Exact-head CI run #52069866132 passed on `96129a38b3fe384b1c727d1c2e95cdcf5cca3043`. The merge succeeded; a separate post-merge main workflow run had not appeared when this entry was written. No manual playthrough or Android/desktop device test is claimed.

## Living-world — ambient conversation join regression (PR #180 in review)

PR #180 extracts the ambient join-availability rule and personal-activity completion-flag application into pure helpers used by the existing UI/activity flow. Its regression test completes a square conversation join, verifies the completion and choice flags are idempotent, confirms the same day's join becomes unavailable, and confirms a later day's conversation remains joinable. Exact-head CI was queued when recorded. This is testability hardening, not a change to dialogue, relationships, journal, time costs, saves or economy.

## Living-world — NPC social memory v1 merged (27 December 2026)

PR #176, “Add participant-only NPC social memories,” is merged to `main` as `c58394b44a5fbb190ec272be5d416879de200bbc`. The separate ledger records stable ambient conversation events and the NPC participants who know that they shared the topic. Free-roam daily-life rendering materialises eligible conversations for the current world window across market, grandparents' home, square and Corner Café, including groups Candy is not currently visiting. Follow-up exchanges can refer to a recent shared topic only when every current participant was included in the prior event's audience. Records expire from callback consideration after 14 in-game days and the retained ledger is capped at 120 records. Save version 10 migrates v9/v8 slot keys, preserving current slots and preferring v9 before v8; older saves without the ledger load an empty state. No private fact propagation, global gossip, NPC numeric relationship graph, Candy relationship effects or pet runtime is included. Mira's read-only review found no blocker; exact-head CI #52068809003 passed all story/relationship validation, TypeScript checking and production build. Post-merge main CI #52068969617 was running when recorded. No manual playthrough or device test is claimed.

## Chapter Two — Isha print-size design scene (27 December 2026)

C2-10, “Print it at the size people will read,” is implemented on `story/chapter-two-isha-print-test`. It becomes available from world week three after `isha-arc-3-complete`, using only Isha's existing Shetty-home schedule: Tuesday/Thursday afternoon or Saturday morning. Three choices capture a distance test, information hierarchy, or preserving the illustration while making room for essential details. Each stores a distinct friendship memory; no chemistry or affection is added. The selected approach is reflected conditionally in the later shared-square trial. Automated coverage checks schedule presence, arc priority, recovery, choice outcomes, relationship boundaries and callbacks. Exact-head verification is pending.

## Chapter Two — Devika's exception scene (27 December 2026)

C2-11, “Someone wants an exception,” is merged to `main` in PR #162. It is available at Devika's home on Thursday evenings from world week three onward, after the existing C2-06 agreement scene has been completed. Its three choices distinguish essential checks, task-based swapping, and a small voluntary rota; only the selected outcome is carried into the later shared-square trial. Automated tests cover schedule presence, C2-06 priority, recovery, choice memories, friendship boundaries and the callback. Exact-head CI #52025127214 passed all 379 tests, story/relationship validation, TypeScript checking and production build.

## Chapter Two — Isha print-size design scene merged (27 December 2026)

C2-10, “Print it at the size people will read,” is merged to `main` in PR #159. Exact-head CI #52024098974 passed all 374 tests, TypeScript checking and production build. The scene follows Isha's established Tuesday/Thursday-afternoon and Saturday-morning schedule and carries one selected design-process outcome into the shared-square trial without adding romance progression.

## Ambient social simulation — Phase 1 market encounter (27 December 2026)

PR #163, “Add a deterministic ambient market conversation,” is merged to `main` as `0afb0430e1db03ac44543a088f325a78f2e91d60`. The new pure resolver in `src/world/ambient-social.ts` reuses the existing schedule and selects a stable Ramesh/Leela exchange for their shared morning market window. The market panel presents it as a passive observation when Candy visits. It creates no story flags, memories, journal entries, relationship changes, economy/stock changes or save writes. Exact-head CI #52024894550 passed all 379 tests, TypeScript checking and production build. No manual playthrough or Android device test is claimed.

Phase 1 was the first vertical slice. Phase 2 is implemented and merged in PR #174: deterministic NPC-to-NPC conversations for Ajja/Ajji at home, Meera/Devika/Ananya at the square after the shared-space trial and Chapter Two close, and Tara/Isha/Rohan at Corner Café on Wednesday evenings after the close. Overhearing is free; joining is an optional time-costed personal event with a journal entry and no automatic relationship-stat changes. The existing “spend a few minutes” interaction already supports Candy's everyday one-to-one conversations with Rohan and other available residents, so this slice does not duplicate it. The resolver remains stateless and schedule-grounded; persistent NPC social memories and broader social profiles remain future phases. Pet simulation remains a separate follow-on system. Exact-head CI #52030339600 passed all 403 tests, story/relationship validation, TypeScript checking and production build. A separate post-merge main CI run was not returned when checked.

## Chapter Two — independent resident callbacks (27 December 2026)

C2-13, “What people did while you were elsewhere,” is merged to `main` in PR #166. Six optional one-shot callbacks (Meera, Tara, Rohan, Kabir, Deepa and Devika) are available only when the resident is scheduled `around` at the current location, Candy has met them, and no higher-priority unfinished arc is due. The window runs from Saturday evening after the shared-space trial through Sunday evening in world week three only, matching actual schedules rather than forcing the full cast into one gathering. Missed callbacks remain offscreen and are not reopened after the date-boundary close. PR #169 adds the week-three-only and `chapter-two-complete` guard; exact-head CI #52027606236 passed all 395 tests. PR #172 adds integrated-resolver reachability tests for all six callbacks, including both Meera windows, and confirms they cannot reopen after closure; exact-head CI #52028226757 passed all 399 tests. The callbacks are independent of Candy completing the trial, use only recorded choice flags for conditional details, and add no relationship progression.

## Chapter Two — date-boundary close

C2-14, “The week turns over,” is merged to `main` in PR #167. It triggers after world day index 20 (Monday 29 June 2026), uses a non-NPC personal journal event, reflects the shared-space trial only when its completion flag exists, adds named callbacks only when supporting meeting/arc flags exist, and does not advance time a second time. Exact-head CI #52027132219 passed all 395 tests, story/relationship validation, TypeScript checking and production build.

## Chapter Two route audit — shared-space resolver (27 December 2026)

PR #170 adds integrated-resolver tests proving C2-01 and C2-12 are reachable at their authored Saturday-afternoon square windows, with the scheduled residents actually present. This closes a coverage gap: earlier tests exercised the shared-space module directly and checked resolver ordering statically, but did not prove both stages were returned by the integrated `getCharacterArcEvent` path. Exact-head CI #52027864910 passed all 397 tests, story/relationship validation, TypeScript checking and production build. The wider route, priority, knowledge-boundary and pacing audit remains in progress.

## Chapter Two route audit — integrated C2-13 callback coverage (27 December 2026)

PR #172 adds integrated-resolver reachability tests for all six C2-13 callbacks, checks each resident's authored schedule presence, covers both Meera windows, and verifies the completed-chapter guard in week three and week four. Exact-head CI #52028226757 passed all 399 tests, story/relationship validation, TypeScript checking and production build. This closes the callback integration-coverage gap; branch-combination, pacing, knowledge-boundary and manual playthrough audits remain outstanding.

# Development Roadmap

## Chapter Two — Tara rehearsal communication (27 December 2026)

C2-09, “The message after rehearsal,” is implemented on `story/chapter-two-tara-rehearsal-message`. The optional scene uses Tara's existing weekday-afternoon Nayak-home schedule (Monday, Wednesday or Thursday) from world week three onward, after her first meeting. It reflects her first-meeting choice, gives the player three distinct ways to help her communicate a rehearsal change, stores friendship-only memories, and carries the selected approach into her later music arc. Automated coverage checks schedule availability, recovery, first-meeting priority, integrated resolver priority, relationship boundaries and the later callback. Branch verification is pending.


## Connected neighbour-home interiors — 27 December 2026

Implementation is in progress on the branch `world/connected-neighbour-interiors`. All six principal homes now have explicit room connections: the grandparents' four-room home and the five neighbour-home floor plans. The room navigator shows only rooms directly reachable from the current room; movement cannot teleport across a house. Invitation and family-only access checks remain independent from physical connectivity. Registry validation and automated tests cover missing links, one-way links, disconnected rooms, locked rooms and non-adjacent movement. This is a navigation foundation only: final illustrated interiors, the first reusable animated doorway transition is now implemented with a reduced-motion path. More expressive room staging, time-aware household activity and richer environmental interactions remain outstanding. The first exact-head CI exposed a missing kitchen room in Devika's floor plan; that room has now been authored. The final exact-head CI run #52018349585 passed all 364 tests, story/relationship validation, TypeScript checking and production build. PR #157 remains open pending merge.

## Doorway transition slice — 27 December 2026

The connected-interior branch now includes a reusable two-beat doorway transition for both the grandparents' home and the five neighbour homes. The outgoing room fades/slides away, the destination room is rendered only after that transition, and the incoming room settles into place. Reduced-motion users receive an immediate room change. A second overlapping transition cancels the first safely. Devika's floor plan now includes the invitation-only kitchen already described by the dining-area layout. These are branch changes pending full verification, not merged main features.

## Cinematic camera staging — 27 December 2026

A dependent branch `animation/cinematic-camera-staging` extends the deterministic cutscene timeline with camera position/zoom steps. The Ananya first-meeting scene now has an establishing push-in, a closer framing during her approach, an expression change and a gentle pull-back. The cutscene player's Skip path still resolves to the exact authored final state. New reducer/player tests cover camera timing and skip. This branch is not merged and its CI is pending.

## Orientation decision — 26 December 2026

**Canonical target: landscape (horizontal) on Android.** The earlier portrait-friendly wording in `AGENTS.md`, `README.md` and `docs/GAME-DESIGN.md` contradicted the user's intended design and is superseded. The current DOM/CSS presentation already uses a full-screen scene with a horizontally arranged navigation bar and bottom dialogue panel, but it has not yet been certified on landscape Android devices. A focused short-height landscape CSS pass is implemented in `src/style.css` and guarded by `tests/ui-orientation.test.mjs`; Android device verification remains outstanding. Android orientation locking belongs to the final Android wrapper/package milestone; do not claim it is configured until a native manifest or wrapper setting exists and is verified.


This roadmap describes the complete intended scope of THE NEIGHBOURS: an offline-capable, landscape-first, first-person 2D life simulation with visual-novel storytelling. The player should feel present in a lived-in neighbourhood: moving between places, exploring rooms, using personal devices, meeting people in context and seeing the world respond.

This document was audited against the current `main` branch on 27 December 2026 (baseline `d4e6516c1a3c174bb3036dfe829faf28495c5e8a`). Statuses describe code that exists in the repository; they do not imply a full playtest or real-device verification. Per the user's direction, do not request an interim browser playthrough; reserve the first full player experience for the completed Android build.
## Latest progress update — 27 December 2026 (public-place return visits merged)

PR #156, [Add persistent public-place return visits and vendor callbacks](https://github.com/candy222006/the-neighbours-remaster/pull/156), is merged as `12b3fbe725f4ea48f2321ddcf4df46bf5b221d5e`. Exact-head CI #52013376215 passed all tests, story/relationship validation, TypeScript checking and production build; post-merge main CI #52014055451 is still running. The new `src/world/public-place-visits.ts` system records compact save-backed visits by public business, deduplicated within each in-game day/period. Daily activity and map entry both record visits, and map travel synchronises the free-roam location. Contextual one-shot return conversations now exist for Ravi, Ramesh, Leela, Kavya, Sahana and Nikhil, with history/journal records and distinct Kannada-English vendor voice. Tests cover persistence, deduplication, callback consumption, map entry and voice integration.

Mira's audio foundation remains on draft PR #153 and is not merged. Its branch is based on older main and GitHub currently reports it as not mergeable after the public-place work; preserve Mira's ownership and reconcile the shared files before any merge.

Next: route-by-route Chapter One continuity, knowledge-ownership and voice audit, while keeping Chapter Two's approved 5–6-hour story target active. Asset-upload hold and Android-packaging deferral remain in force.


## Previous public-place update — 27 December 2026 (opening hours)

PR #154, [Add recurring regulars and time-costed conversations to Old Junction tea stall](https://github.com/candy222006/the-neighbours-remaster/pull/154), is merged as `d32fb4d82cf70be2e1dfdc200d0f18aaaff42f14`. Exact-head CI #52011108346 passed all 346 tests, story/relationship validation, TypeScript checking and production build; post-merge main CI #52011333531 passed. Shankar and Basavaraj have selective weekly routines and distinct Kannada-English conversations; free-roam chats consume a period and persist in history/journal.

PR #155, [Show public business opening hours across the town map](https://github.com/candy222006/the-neighbours-remaster/pull/155), is merged as `d4e6516c1a3c174bb3036dfe829faf28495c5e8a`. Exact-head CI #52011951378 passed all tests, story/relationship validation, TypeScript checking and production build. Post-merge main CI #52012199784 is running. Public-business hours derive from existing daily activity periods; the map and free-roam place list show open/closed status, and closed businesses cannot be entered from the map. The market closes earlier than the other shops. The first free-roam visit to Ravi Stores is remembered for map re-entry.

The next public-place slice is persistent repeat-visit memory and contextual vendor/owner callbacks. Mira's audio foundation remains on draft PR #153 and must be reconciled after the shared `src/main.ts` and project-document changes in PR #155.


## Previous public-place update — 27 December 2026 (market, bakery and tea stall)

PR #154, [Add recurring regulars and time-costed conversations to Old Junction tea stall](https://github.com/candy222006/the-neighbours-remaster/pull/154), is merged as `d32fb4d82cf70be2e1dfdc200d0f18aaaff42f14`. Exact-head CI #52011108346 passed all 346 tests, story/relationship validation, TypeScript checking and production build; post-merge main CI #52011333531 passed. Shankar and Basavaraj now have selective weekly routines and distinct Kannada-English conversations; free-roam chats consume a period and persist in history/journal.

PR #155, [Show public business opening hours across the town map](https://github.com/candy222006/the-neighbours-remaster/pull/155), is in progress on `world/public-place-opening-hours`. It derives business opening status from existing daily activity windows, labels businesses as open/closed in the free-roam place list and town map, and prevents entering a closed business from the map. The market closes earlier than the other businesses. Exact-head verification is pending.

PR #150, [Add daily stock and restocking to the morning market](https://github.com/candy222006/the-neighbours-remaster/pull/150), is merged as `c4eda06c385a4a6e3cdc916511b2812c0ab24fd4`. Exact-head CI #52007567960 and post-merge main CI #52008928079 passed. Six market products now have separate save-backed daily stock, sold-out UI and purchase-time checks; stock commits only after successful payment.

PR #152, [Add daily fresh-batch stock to Kavya’s Bakery](https://github.com/candy222006/the-neighbours-remaster/pull/152), is merged as `b4a737eb60feddff10f5c9123c193f5232f4c8b2`. Exact-head CI #52009285588 and post-merge main CI #52009835730 passed. Baked goods have save-backed daily batches; filter coffee remains made to order. The existing order-and-collect flow is preserved.

The next public-place slice is in progress on `world/tea-stall-regulars`. It adds Shankar, a retired bus conductor, and Basavaraj, an auto-rickshaw driver, as schedule-driven supporting regulars at Old Junction tea stall. The live tea-stall panel shows who is present at the current in-game time; free-roam conversations use the existing time-cost, history and journal systems. Their dialogue is distinct and Kannada-English. This is a branch change until CI and review are complete.

The project-wide source review and ordered execution plan is documented in [PROJECT-REWIND-AND-PROGRESS-PLAN.md](PROJECT-REWIND-AND-PROGRESS-PLAN.md). All 14 Chapter Two scene-map beats (C2-01 through C2-14) now have runtime implementations on `main`. Complete route coverage, pacing and the full Android playthrough remain unverified and are the next acceptance work. The 5–6-hour duration is a future acceptance target, not current playtime.

The Sunday veranda callback hub now allows multiple earned optional callbacks before the player chooses one of the three chapter-closing options. All 17 callback choices are one-shot, return to the follow-up hub, and disappear after selection; other eligible callbacks remain available. This fixes the previous behaviour where most callbacks ended the chapter immediately.

PR #147, [Make neighbour-home interactions meaningful and persistent](https://github.com/candy222006/the-neighbours-remaster/pull/147), is merged as `b79a0d00592e7ca4e95fb65e5063fbecbdb7cd9d`. Exact-head CI #52006209128 and post-merge main CI #52006445087 passed. PR #148, [Record neighbour-home interaction milestone](https://github.com/candy222006/the-neighbours-remaster/pull/148), is also merged; exact-head CI #52006681840 and post-merge main CI #52006876407 passed.

The five neighbour homes now contain 24 accessible authored hotspot outcomes with unique persistent `home-memory:` flags. Action responses appear in the room detail panel with a polite live announcement. Knocking at a front door and talking with the household grant invitation access; private family-only rooms remain inaccessible.

PR #26 (Ananya home) is closed as superseded: current main already contains Ananya's enterable home in the shared registry, with seven rooms and the generic visit/room system. PR #1 remains a draft and must be selectively reconciled; its image-inspection and character-art notes are not current approvals under the active asset-upload hold. The existing route-metrics regression test now provides the current Chapter One graph metrics.

The original life-simulation priorities remain central: complete six enterable homes and connected interiors, unify place/room/time/schedule/persistence foundations, deepen public spaces and ordinary activities, and make NPC lives more autonomous. Continue Chapter Two toward its approved duration without displacing those shared-world foundations.

Asset-upload hold remains active. Android packaging remains the final milestone; do not request an interim browser playthrough.

## Previous editorial update — 26 December 2026 (principal arc recovery complete)

Merged PR #128 verifies every authored stage of Ananya, Meera and Devika's principal-neighbour arcs through the integrated resolver in Week Six, using low relationship stats and marking the other two principal arcs complete. Exact PR-head CI #51987388382 and post-merge main CI #51987499586 both passed 279 tests, story/relationship validation, TypeScript checking and production build.

Outcome regression coverage now includes every Ananya final-outcome condition, all five Meera endings and all four Devika endings. PR #125 verifies Week Six catch-up for all five stages of both family-call arcs; PR #124 verifies integrated youth/grandparent stage reachability and fixes the Tara/Rohan Nayak-home priority collision; PR #123 fixes Ananya's final-stage completion flag mismatch.

The Week One campaign accessibility work now has strong coverage for missed-stage recovery and final outcomes, but it is not a proof of every combinatorial route or the entire later campaign. Next focus is a line-by-line Week One continuity and pacing pass, especially optional-scene callbacks and Candy's route-specific knowledge, followed by Chapter Two script/runtime reconciliation. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Srinivasa dialogue voice pass)

Open PR #117 makes a focused Week One voice adjustment in `src/story/chapter-1.ts`: repeated polished aphorisms in Srinivasa's Monday, Tuesday, Wednesday, Thursday, Saturday and Sunday dialogue are replaced with more specific, conversational observations about the lane, tea stalls, household repairs, mangoes and the watering rota. Stronger family-memory lines remain. A regression test in `tests/chapter-one-voice.test.mjs` guards the new lines and the old repeated maxims. No scene order, choices, flags, schedules, relationships or save data changed. PR #117 is open and awaiting CI. PR #116 completed the Monday–Sunday screenplay crosswalk; exact PR-head and post-merge main CI passed 265 tests. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (seven-day screenplay crosswalk complete)

Merged PRs #109–#115 now provide a scene-by-scene route crosswalk for Monday through Sunday in `docs/CHAPTER-1-SCRIPT.md`. A static reference audit checked the crosswalks against all 263 current runtime scene keys and flag definitions; no unresolved scene/flag references were found. This is documentation-reference validation, not line-by-line dialogue certification or playtesting.

Current reproducible structural graph metrics (from `tests/story.test.mjs`, exact-head CI #52005138396): 264 beats, all reachable; 23,654 all-branch words; 5,415 shortest declared-path words; 12,923 longest declared-path words; 110,917,061,754,494,913,147,486,416,928,768 declared graph paths. The metric respects one-shot negative flags but does not resolve positive `requiresFlag` eligibility, so the longest path and graph count are structural upper bounds, not necessarily selectable player routes. A separate conservative floor test counts 23,266 scene-text tokens and a 17,856-word path with every visible choice label using a different tokenizer. These are diagnostics, not playtime. The route-level screenplay reconciliation is complete. Remaining Week One work is the line-by-line dialogue/stage-direction pass, character-specific voice and Kannada-English review, optional-scene pacing, callback/knowledge continuity, and broader campaign accessibility audit. The first player experience remains reserved for the completed Android build; no interim playtest is required. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Monday screenplay/runtime reconciliation)

Open PR #115 adds an M01–M05 crosswalk in `docs/CHAPTER-1-SCRIPT.md`, checked against the current Monday runtime. It documents the expanded gate welcome, room/coffee choice, optional family-memory conversations, afternoon/evening veranda scenes and dinner close. It marks the first-pass family-photo inspection, distant Ananya cameo and Monday gathering-introduction choice as absent from runtime, and records the two Monday memory flags used by Sunday callbacks. Documentation-only; no runtime or test changes. Existing scene reachability and chronology coverage was reviewed in `tests/story.test.mjs`. PR #115 is open and awaiting CI/merge. PR #114's Tuesday crosswalk is merged; exact PR-head and post-merge main CI passed. After Monday is merged, perform a seven-day consistency pass across scene IDs, superseded choices and callback flags. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Tuesday screenplay/runtime reconciliation)

Open PR #114 adds a T01–T06 crosswalk in `docs/CHAPTER-1-SCRIPT.md`, checked against the current Tuesday runtime. It documents the breakfast/delayed-departure routes, passing noticeboard mention, shopkeeper recognition, mandatory tea-stall stop with optional drink/regulars, Ananya's garden introduction and optional depth, opt-in lane group, and afternoon homecoming. It corrects first-pass mismatches around noticeboard inspection, tea-stall optionality and shopkeeper choices. Documentation-only; no runtime or test changes. Existing tea-stall, regulars and WhatsApp acceptance coverage was reviewed in `tests/chapter-one-missed-encounters.test.mjs`. PR #114 is open and awaiting CI/merge. PR #113's Wednesday crosswalk is merged; exact PR-head CI passed. Continue with Monday screenplay reconciliation, then review the full seven-day crosswalk for consistency. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Wednesday screenplay/runtime reconciliation)

Open PR #113 adds a W01–W04 crosswalk in `docs/CHAPTER-1-SCRIPT.md`, checked against the executable Wednesday route. It documents the green-path/town-square/directions choices, optional Meera introduction and missed route, deeper conversation, flag-gated evening recap and later homecoming. It marks the first-pass veranda introduction, Wednesday café branch, automatic camera-bag departure and Ananya cameo as superseded by runtime. Documentation-only; no runtime or test changes. Existing route and continuity coverage was reviewed in `tests/story.test.mjs` and `tests/chapter-one-missed-encounters.test.mjs`. PR #113 is open and awaiting CI/merge. PR #112's Thursday crosswalk is merged; exact PR-head CI passed and post-merge main CI is still being checked. Continue with Tuesday screenplay reconciliation, then Monday. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Thursday screenplay/runtime reconciliation)

Open PR #112 adds an H01–H05 crosswalk in `docs/CHAPTER-1-SCRIPT.md`, checked against the current Thursday runtime. It documents the market-preparation routes, rain pause, shopping-before-Devika continuity, folder-return introduction, optional conversation depth and later home follow-ups. It marks the first-pass stay-home market branch and standalone stationery-shop introduction as superseded by runtime. Documentation-only; no runtime or test changes. Existing Thursday route and chronology coverage was reviewed in `tests/chapter-one-missed-encounters.test.mjs` and `tests/story.test.mjs`. PR #112 is open and awaiting CI/merge. PR #111's Friday crosswalk is merged; exact PR-head CI passed. Continue with Wednesday screenplay reconciliation, then Tuesday and Monday. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Friday screenplay/runtime reconciliation)

Open PR #111 adds a scene-by-scene F01–F04 crosswalk in `docs/CHAPTER-1-SCRIPT.md`, checked against the executable Friday routes. It records the mutually exclusive morning activities, the quiet solo path, Ananya's optional garden introduction, the noticeboard read/quick-look split, Saturday-plan flags, and Friday-night family/personal branches. It corrects the first-pass script's stale Meera/Ananya encounter picker on the green path. Documentation-only; no runtime or test changes. Existing Friday route, notebook and family-call coverage was reviewed in `tests/story.test.mjs` and `tests/chapter-one-missed-encounters.test.mjs`. PR #111 is open and awaiting CI/merge. PR #110's Saturday crosswalk is merged; exact PR-head CI passed. Continue with Thursday screenplay reconciliation, then Wednesday through Monday. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Saturday screenplay/runtime reconciliation)

Open PR #110 adds a scene-by-scene S01–S05 crosswalk in `docs/CHAPTER-1-SCRIPT.md`, checked against the current executable Saturday routes. It records the Friday-plan resolution, attended and stay-home paths, character-led tasks, staged ensemble sequence, contribution callbacks, tea/quiet choice and shared dinner. It marks the first-pass task list and compressed gathering scenes as superseded by runtime. Documentation-only; no runtime or test changes. Existing route, contribution and chronology coverage was reviewed in `tests/story.test.mjs` and `tests/chapter-one-missed-encounters.test.mjs`. PR #110 is open and awaiting CI/merge. PR #109's Sunday crosswalk is merged; exact PR-head CI passed. Continue with Friday screenplay reconciliation, then Thursday through Monday. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Sunday screenplay/runtime reconciliation)

Open PR #109 adds a scene-by-scene U01–U05 crosswalk in `docs/CHAPTER-1-SCRIPT.md`, checked against the current executable Sunday route graph. It records the family/solo/home branches, optional neighbour visits (including missed-introduction recovery), family group-call insertion points, flag-gated evening callbacks and terminal Sunday-night close. It also labels the first-pass passive gate-visibility, dining-area and dusk descriptions as superseded by runtime rather than silently treating the first-pass script as current. Documentation-only; no runtime, test, save-data or artwork changes. Existing Sunday route, callback and chronology coverage was reviewed in `tests/story.test.mjs` and `tests/chapter-one-missed-encounters.test.mjs`. PR #109 is open and awaiting CI/merge. Continue with Saturday screenplay reconciliation, then Friday and earlier days. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Week Two recovery progression verification)

Merged PR #107 (`5d7260af0c96523a3e3d37467d631ac99fe53b75`) extends the missed-introduction tests beyond first-scene availability. The real Ananya, Meera and Devika arc selectors are verified to advance from their Week Two recovery into their next authored stages (Ananya's Week Two square-design stage, Meera's consent stage and Devika's market-agreement stage), and not replay the completed recovery at its original time/location. GitHub Actions run #51974813141 passed on exact PR head `b0e08aa8aea9dc001ebdb71e32f7789dbb663f22`. Test-only change; runtime story and save behaviour are unchanged. This closes a narrow progression-test gap, not full campaign accessibility certification. Continue the Week One optional-scene/route audit and screenplay reconciliation. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Week Two missed-introduction recovery verification)

Merged PR #106 (`dc3f1b0b8ee36d3f000251c3f844c822328f0e3c`) adds executable regression coverage for the real Ananya, Meera and Devika arc selectors. With all Week One meeting flags absent, each offers a first-meeting recovery in its authored Week Two time/location window; all responses record the appropriate meeting flag and complete the introductory stage. Additional assertions confirm these recovery scenes are not offered during Week One. The test helper resolves the relative TypeScript import graph for Ananya's modular arc. GitHub Actions run #51973870997 passed on exact PR head `7b6de0e54d83dad73a2c9fd5192030bcfb3e13f2` (story/relationship validation, TypeScript and production build). Test-only change; runtime behaviour is unchanged. This verifies the three principal first-meeting recoveries, not full campaign accessibility. Continue Week One continuity/optional-scene review and screenplay reconciliation. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Week One Ananya/Devika voice touch-up)

Merged PR #105 (`7f84c034a9656f5a67f837988a18f25f1bf1e942`) adds a natural Kannada-English phrase to Ananya's Friday personal-time conversation and a concise Kannada reply to Devika's Saturday watering-rota exchange. These were two identified English-only spoken scenes. Regression assertions in `tests/chapter-one-voice.test.mjs` cover both exact beats. GitHub Actions run #51973105492 passed on exact PR head `22e7a2188a2582ef143f815bb1a1c08606edc35e` (story/relationship validation, TypeScript and production build). Only dialogue and tests changed; story structure and state are unchanged. Continue chronological Week One review, optional-scene recovery/route continuity and screenplay reconciliation. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (complete Amma and Nandini family-arc voice pass)

Merged PR #104 (`76f61d778a48634b958c719dbfa20c4685f84af7`) completes the Kannada-English voice pass across all ten existing Lakshmi/Amma and Nandini multi-week family-call stages in Weeks Two–Six. The six Week Four–Six additions cover Amma's friendship, home-memory and personal-rhythm conversations, and Nandini's busy-week, finished-project and next-step conversations. Regression coverage in `tests/family-arcs.test.mjs` checks all ten stages for Kannada in authored event text or meaningful choice responses. GitHub Actions run #51972131620 passed on exact PR head `7a94aab8b243f8b7573bbd04e8714d4908407fba` (story/relationship validation, TypeScript and production build). Only dialogue and tests changed; stage order, schedules, choices, flags, relationship effects, save data and progression rules are unchanged. The voice guide now includes a dedicated Lakshmi/Amma direction. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Amma and Nandini family-arc voice pass)

Merged PR #103 (`80ab4d3613b43d8ccc709905a1d7975d246e81ad`) adds four contextual Kannada-English moments to the existing Week Two–Three Lakshmi/Amma and Nandini arcs. The additions cover Amma's evening walk and cooking conversations, and Nandini's design-course and room-project conversations. Regression coverage in `tests/family-arcs.test.mjs` checks the actual authored responses for Kannada code points. GitHub Actions run #51971196632 passed on exact PR head `9712fb6d29e9cf3b510958f2fab7bcd55350d296` (story/relationship validation, TypeScript and production build). Only dialogue and tests changed; story stages, schedules, choices, flags, relationship effects and save data are unchanged. Continue reviewing the remaining family-arc stages for natural, character-specific Kannada-English code-switching. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (Devika extended Kannada-English voice pass)

Merged PR #102 (`2aeb6e9ba21914de5ccb6b47093240fb03f79fba`) adds restrained Kannada-English code-switching to four existing Week One conversations: Devika's Thursday work-boundary and personal-time branches, Saturday community rota exchange, and Sunday tea-stall visit. Regression coverage checks all four scenes and phrase-level anchors. GitHub Actions run #51970768175 passed story/relationship validation, TypeScript checking and the production build on the exact PR head. No scene availability, choices, flags, relationship effects, save data, beat count or authored-word metrics changed. Continue the Week One voice pass across other neighbour and household conversations, then complete optional-scene/missed-encounter review and screenplay reconciliation. Asset-upload hold and Android-packaging deferral remain in force.

## Previous editorial update — 26 December 2026 (grandparent recurring-story voice pass)

Merged PR #101 (`672f4c811c88f580d72bff6b0453dfe3e5114b49`) adds contextual Kannada-English speech to all eight recurring Ajja/Ajji story scenes and adds regression coverage for spoken Kannada and distinct voice anchors. GitHub Actions run #51969847174 passed story/relationship validation, TypeScript checking and the production build on the exact PR head. No story gates, relationship effects, save data, beat counts or authored-word metrics changed. The recurring grandparent arc voice pass is complete; continue the Week One voice review across neighbour and household conversations, then finish optional-scene/missed-encounter review and screenplay reconciliation. Asset-upload hold and Android-packaging deferral remain in force.

## Status language

- [x] First version implemented and covered by repository tests where applicable.
- [~] A real first version exists, but meaningful parts of the intended experience remain incomplete or have not been fully validated.
- [ ] Not implemented or still outstanding.
- Asset production and integration remain on hold. Do not inspect, modify, replace, generate or integrate user-uploaded artwork until the user confirms the upload batch is complete and lifts the hold.
- Android packaging is the final milestone. Do not spend current development time building APKs or validating release packaging.

## Verified current baseline

### Core game and persistence
- [x] Vite + TypeScript application foundation, browser test surface, typecheck and production build scripts.
- [x] First-person Candy POV and chapter/story data separation.
- [x] Title screen, branching dialogue, choices, history, settings, save slots, continue and autosave.
- [x] Relationship dimensions, story flags, memories and authored consequences.
- [x] Five save slots and save migration paths; current save schema is version 9.
- [x] Week One story expansion and free-roam transition.
- [~] Week One editorial finish active. The runtime story contains 264 beats. The current structural graph audit reports 23,654 all-branch words, 5,415 shortest declared-path words and 12,923 longest declared-path words; positive `requiresFlag` eligibility is not simulated, so the longest path is a theoretical upper bound. PRs #109–#115 completed Monday–Sunday scene-by-scene route crosswalks in `docs/CHAPTER-1-SCRIPT.md`; the crosswalks were checked against all 264 current runtime scene keys, with no unresolved scene/flag references. Exact-head CI passed for all seven documentation PRs; PR #115 exact-head run #51979093350 passed 265 tests, story/relationship validation, TypeScript checking and production build. The crosswalk is a route-level reconciliation, not a full dialogue/stage-direction audit or playtest. Remaining: line-by-line narrative read-through, character-specific voice and Kannada-English review, optional-scene pacing, callback/knowledge continuity and full campaign accessibility review. The user's first playthrough remains reserved for the completed Android build; playtesting is not a writing-phase gate.

### World and activities
- [x] Daily-life loop with four day periods, authored NPC schedules, weather/calendar and travel between registered destinations.
- [x] Shared typed registry for town destinations and background mapping.
- [x] Persistent wallet, inventory and transaction ledger.
- [x] First version of daily activities and personal activity events, including computer time, gaming, cooking, family calls, walks and festival activities.
- [~] Daily activities and personal/festival events are implemented; a first typed objective model and one complete invitation-to-activity loop now connect a private message, My Plans, acceptance/decline/undecided responses, a time-gated neighbourhood activity, journal record and persistent outcome flags. Broader objective categories, calendar surfacing, additional invitation patterns and later callbacks remain outstanding.

### Destinations
- [x] Enterable Ravi Stores and Old Junction tea stall.
- [x] Enterable Kavya’s Bakery with scheduled baker, product menu, wallet-checked ordering, time advance and persistent collection.
- [x] Enterable Sahana Pharmacy with scheduled pharmacist, general product information, wallet-checked purchases and bag inventory updates.
- [x] Interactive morning market with scheduled vendors, produce/spice products, dialogue and persistent purchases.
- [x] Enterable Corner Café with owner interaction, menu, wallet-checked orders, preparation/collection, seating choices and time/journal outcomes.
- [~] Destinations have working first-version loops; richer stock, crowds, opening hours, repeat-visit variation and more public spaces remain outstanding.

### Home and devices
- [~] Home explorer with living room, kitchen, veranda and Candy’s bedroom; touch hotspots, object descriptions, journal discoveries and time-advancing actions. Connected-room navigation, more rooms and deeper household simulation remain outstanding.
- [x] Canonical six-house directory: the grandparents’ existing home plus the Ananya, Devika, Meera, Shetty and Nayak homes. The grandparents’ interior remains in `home-rooms.ts`; the five neighbour interiors are in `neighbour-homes.ts`.
- [x] Five named neighbour-home content blueprints replace the three generic placeholders. Ananya has her established seven-room layout; Meera, Devika, Shetty and Nayak now have distinct authored room/access/hotspot foundations.
- [x] Tested neighbour-home visit lifecycle with guest, invitation and family-only room access, per-day action limits, visit snapshots and explicit unknown-home rejection.
- [~] The five neighbour-home registries and visit lifecycle are wired into the town map and daily-life explorer. Residents have period-based home schedules; visits require an available resident, invitation rooms unlock through a household conversation, family-only rooms remain private, and repeat hotspot actions are limited per in-game day. PR #34 added optional first meetings and multi-stage arcs for all four younger Shetty/Nayak residents; PR #36 added their ordinary social exchanges and callbacks. Deeper later-week callbacks and connected-room navigation remain outstanding; full playtesting is deferred until the completed Android build.
- [~] Phone with group messages, private neighbour threads, neighbourhood feed, contacts, calendar, notification centre, camera, gallery and the first My Plans commitment view. Amma and Nandini now have daily authored private messages from Day One through Week Six, always-available family contacts, saved replies, unread notifications and direct call actions; the existing multi-stage Week Two–Six family arcs remain layered on top. A dedicated call-history screen, editable reminders and broader utility features remain outstanding.
- [~] Bedroom computer desktop with project tasks, offline browser articles, local files, games entry point and editable persistent Notes app. Email, richer file management, multiple notebooks and more substantial game/media activities remain outstanding.

### Character stories
- [~] Ananya, Meera and Devika have established character-specific arcs; the first independent multi-stage arcs for Isha, Kabir, Rohan and Tara are now integrated into the same optional story-event system. Each has a first meeting and three follow-up moments, with schedule gating, persistent memories/flags and friendship-appropriate relationship effects. Broader later-week development remains outstanding; full playtesting is deferred until the completed Android build.
- [~] Expand Srinivasa and Saraswathi's independent recurring stories beyond Week One: first optional multi-stage arcs now cover Ajja's relationship with retirement, neighbourhood responsibility and walking, and Ajji's gardening, plant exchange and personal space. Further later-week callbacks remain outstanding; full playtesting is deferred until the completed Android build.
- [~] Lakshmi and Nandini have distinct five-stage optional family-call arcs across Weeks Two–Six, layered over daily authored private messages and direct call access from Day One through Week Six. Their stories cover Lakshmi's own routines, walking friendship, cooking and family-home memories, and Nandini's weekend course, creative project and sustainable use of personal time. Raghav and Arjun remain supporting roles. Automated coverage exists for the daily-message data and phone integration; later callbacks remain outstanding, while full playtesting is deferred until the completed Android build.

### Presentation and content
- [x] Deterministic cutscene state engine and skippable playback controller.
- [x] First integrated arrival cinematic with captions, ambient presentation, camera drift, Skip/Escape and reduced-motion handling.
- [~] Character portrait/expression data, natural blinking, entrance motion and staged cutscene foundations exist; reusable multi-character scene staging and richer animation remain outstanding.
- [ ] Final end-to-end playthrough from clean and migrated saves on the completed Android build.
- [ ] Audio implementation and audiovisual polish.
- [ ] Asset integration (explicitly on hold until the user finishes uploading and lifts the hold).

### Android
- [~] An Android WebView wrapper foundation exists on the separate `android/webview-wrapper` branch. It is not considered merged into `main`, device-tested or release-ready.
- [ ] Android packaging and release validation remain the final milestone, after game systems, story and approved assets are complete; reserve the user's first full playthrough for this final build.

## Phase 1 — Interaction and world architecture

**Goal:** make places, rooms and actions behave consistently instead of relying on one-off screens.

- [x] Centralise town destinations in a typed location registry with access classification and background lookup.
- [x] Add a pure contextual-action engine with requirements, costs, effects, repeat policies and atomic validation tests.
- [~] Use room-specific hotspots and actions in the home explorer.
- [~] Purchase/order runtime migration: Ravi Stores purchases and the shared `recordExpense` path now use the atomic interaction engine. The engine handles wallet validation and effects for tea-stall, café, bakery, market and pharmacy purchases; market/pharmacy inventory additions are applied atomically with payment, while the economy module retains transaction history. Non-purchase interactions and personal-device actions remain to be migrated selectively.
- [ ] Define a general place/room/scene model with stable IDs, parent-child relationships, exits, entry requirements and presentation keys.
- [ ] Make map, travel, scene presentation, NPC presence and place availability consume one source of truth.
- [ ] Add common interaction feedback and accessibility behavior across every location.
- [ ] Add save/load and migration tests for persistent interaction outcomes.

**Acceptance:** places can be entered, explored, interacted with, exited and revisited without bespoke duplicated state logic. Failed actions never partially charge money, advance time or apply effects.

## Phase 2 — Home and personal spaces

**Goal:** make the grandparents’ house feel like a place Candy actually lives in.

- [~] First room explorer: living room, kitchen, veranda and Candy’s bedroom.
- [~] First object interactions: family photograph, radio, window, kitchen shelf, kettle, counter, veranda chair, jasmine plant, desk, bed, phone and wardrobe.
- [ ] Expand the house to include entrance, dining area, garden and other useful spaces.
- [ ] Replace the current room navigation with clear connected-room/doorway movement while preserving touch accessibility.
- [ ] Add meaningful interactions with Ajja and Ajji inside rooms based on their schedules and activities.
- [ ] Add persistent room changes, keepsakes and room customisation where appropriate.
- [x] Bedroom desk opens the in-world computer; bedroom phone opens the phone interface.
- [ ] Expand rest/sleep behavior and connect it to day transitions and household continuity.
- [ ] Add more room-specific actions, objects and time-sensitive details.

**Acceptance:** the player can move room-to-room, inspect and use multiple objects, encounter household members and return later to see meaningful persistent changes.

## Phase 3 — Neighbourhood and enterable destinations

**Goal:** every major destination should offer a believable activity loop, not just a decorative background and an ENTER button.

- [x] Ravi Stores — shelves, products, shopkeeper interaction and purchase flow.
- [x] Old Junction tea stall — menu, owner/regular interactions, ordering and seating interaction.
- [x] Kavya’s Bakery — product browsing, staff interaction, purchase, waiting/time advance and collection.
- [x] Sahana Pharmacy — everyday essentials, pharmacist questions, wallet-checked purchases and inventory updates.
- [x] Morning market — interactive stalls, scheduled vendors, dialogue and bag purchases.
- [x] The Corner Café — enterable destination, menu, owner dialogue, wallet-checked ordering, collection, seating and persistent outcomes.
- [x] Improve bakery with eat-in/take-away choices, seating, customer presence, stock and repeat-visit callbacks.
- [x] Improve pharmacy with stock/availability, useful everyday product interactions and repeat visits.
- [x] Improve café with fuller customer activity, opening/closing variation, stock and repeat-visit callbacks.
- [x] Open-area navigation and contextual outdoor activity loops: PR #327 makes the neighbourhood lane, Green Path, town square and lakeside directly reachable from the free-roam map using zero-time travel. Main now includes repeatable, choice-led activity loops for the Green Path, town square, lakeside and neighbourhood lane, contextualized by daypart/weather and scheduled residents where appropriate (PR #350 and #363 plus the existing square/lakeside integrations). One-time environmental observations remain available across the public outdoor locations.
- [~] Make opening hours, stock, prices, crowd levels and NPC presence respond to day and time. Opening hours, daily stock, crowd levels and staff availability respond to shared world state across implemented shops; the market now has deterministic ±₹1 pricing by day and period (PR #364). Other catalogues retain stable prices.
- [x] Ensure each destination has a distinct activity loop, staff/regulars and a reason to revisit; the outdoor locations now have contextual repeatable loops and the shops have stock, order, seating, vendor or return-visit systems as appropriate.

**Acceptance:** each released destination has multiple meaningful actions, persistent outcomes, time-aware availability and a reason to return.

## Phase 4 — Phone and computer ecosystems

**Goal:** devices are interactive places within the game, not static menus or narrative placeholders.

### Phone
- [x] App navigation shell and core phone views, including contextual notification/contact destinations and item-scoped read/seen state (PRs #299–#300).
- [x] Neighbourhood group messages with persistent read state.
- [x] Private neighbour threads with authored reply choices and saved history/journal outcomes.
- [x] Neighbourhood feed with story-unlocked posts and persistent reactions.
- [x] Contacts unlocked through encounters.
- [x] Calendar with in-game dates, authored events, weather and NPC schedule information.
- [x] Notification centre with unread message/feed indicators and routes into relevant apps.
- [x] State-derived unread/due badges on the phone launcher for Messages, Private, Neighbourhood, Calendar and Alerts, sharing the same source counts as the global PHONE badge (PR #298; no duplicate persisted state).
- [x] Camera view that captures the current authored scene context as an in-game photo-memory record.
- [x] Gallery that restores saved in-game photo moments across sessions.
- [x] Family message threads and persistent private conversation history (daily Amma/Akka check-ins, saved reply choices, read state and earlier-message archive are integrated in the Private Messages view).
- [~] Dedicated family Calls app and persisted call history (PR #292); direct calls and newest-first history now cover Amma, Appa, Akka and Arjun (PR #294 merged 28 December 2026). Broader authored voice/video-call experiences remain outstanding.
- [x] Editable private reminders and actionable player-created calendar entries (PR #293; save-backed, editable, completable and surfaced as due notifications).
- [ ] More utility apps and media features only when they have meaningful interactions.
- [x] Keep message, event and contact availability consistent with story/world progression for the existing phone flows: Contacts now lists all four immediate family members, routes Amma/Akka to their existing private threads and all four family contacts to their existing call actions; neighbour contacts retain their unlocked private-chat routes. Notification targets for messages, posts and reminders continue to open their exact saved items.

### Computer
- [x] In-world desktop opened from Candy’s bedroom.
- [x] Projects workspace with saved task completion.
- [x] Offline browser with authored reference articles and read-state progression.
- [x] Local files with story-unlocked documents plus up to eight player-created private documents with previews and create/edit/rename/delete (PR #303).
- [x] Games entry point reuses the current gaming activity flow.
- [x] Private Notes app with up to eight titled notes, create/edit/delete, previews, Unicode-safe save persistence and legacy single-note migration (PR #301).
- [x] Advanced folder organization and a connected personal-project workspace: WORKSPACE task search/routing and persistent pins (PRs #311–#312), personal file folders and two-way phone/computer handoffs (PR #315).
- [x] Offline email with drafts, replies, mailbox management and workspace search (PR #314); substantial computer activities include Harbour Days management simulation (PR #310), Last Stand survival arena (PR #316) and the Learning Centre (PR #319).
- [~] Additional game activities are implemented through Last Stand (PR #316). A media player remains deferred while audio is paused and no approved media assets are available; do not create a hollow player.
- [x] Share relevant player-created content between computer and phone through local document/note handoffs (PR #315); authored fictional NPC communication remains Avi-owned.

**Acceptance:** device activity can be entered and exited, state persists, content evolves over time, and important messages/events/files can be revisited.

## Phase 5 — objective lifecycle save retention (28 December 2026)

PR #304, [Preserve objective lifecycle state through save restoration](https://github.com/candy222006/the-neighbours-remaster/pull/304), merged to `main` as `53696fcccaa7e5734bf33be1d18e17eafc18eb01`. Exact-head Verify run #52213515493 passed all 600 automated tests, story/relationship validation, TypeScript checking and production build. Explicit accepted/declined/completed/missed objective flags, plus the associated prerequisite, blocker and completion flags declared by objective definitions, now survive save restoration beyond the general 500-flag cap. My Plans continues to derive status from restored flags. No save-version bump or new objective content was added. No manual gameplay or Android-device test is claimed.

## Phase 5 — invitation calendar and activity edge-case acceptance (28 December 2026)

PR #306, [Harden invitation calendar and repeat-activity edge cases](https://github.com/candy222006/the-neighbours-remaster/pull/306), merged to `main` as `dd23971e2fc5f8d2c2b9d0026ae730b6d7f83aa4`. Exact-head Verify run #52215142735 passed all 606 automated tests, story/relationship validation, TypeScript checking and production build. The calendar now uses one shared day/status resolver for scheduled objectives. Regression coverage confirms correct-day visibility, no display for declined/missed invitations, continued visibility for completed plans after expiry, and prevention of declined/completed/expired activity attempts. Completion conditions now take precedence over expiry so a completed invitation cannot later turn into a missed one. No new authored objective content, save-version bump, manual gameplay or Android-device test was added.

## Phase 5 — daily, personal and festival outcome retention (28 December 2026)

PR #305, [Preserve daily, personal and festival activity outcomes in saves](https://github.com/candy222006/the-neighbours-remaster/pull/305), merged to `main` as `ea33ebf45f4617fc85ce36cd33c962e6a7bc052c`. Exact-head Verify run #52214271842 passed all 603 automated tests, story/relationship validation, TypeScript checking and production build. Save restoration now retains flags referenced by daily activity and resident-schedule availability definitions, known personal activity choice/completion outcomes, and festival choice/year-specific completion outcomes beyond the general 500-flag cap. This builds on PR #304's objective lifecycle/prerequisite/completion retention. No save-version bump, new activity content, manual gameplay or Android-device test was added.

## Phase 5 — Activity, invitation and objective tracking

**Goal:** unify the existing daily, personal and festival activity systems into a natural way to remember commitments and longer-running goals, without turning the game into a generic RPG checklist.

### Existing foundation
- [x] Daily activity definitions and period/location availability.
- [x] Personal activity events with player choices and persistent outcome flags.
- [x] Festival activity events with authored choices and completion flags.
- [x] Story progression, journal entries, messages, calendar events and relationship memories already provide connected sources of narrative state.
- [x] Typed objective definitions and lifecycle support with stable IDs, availability requirements, acceptance requirements, completion conditions and expiry.
- [x] First end-to-end neighbourhood invitation: Ananya's private phone message → accept/decline/leave undecided → My Plans → Saturday lane activity unlocked only on acceptance → journal and persistent outcome flags.
- [x] The first invitation handles active, declined, completed and missed states without requiring a new save-schema version.
- [x] The accepted lane clean-up is limited to its authored in-game date; Ananya’s presence moves to the lane only for that accepted event and returns to her ordinary schedule if declined.

### Work still required
- [x] Audit daily activity/schedule gates, personal activity choices/completion flags and festival choices/year-specific completion flags; preserve their existing definitions through save restoration beyond the general flag cap (PR #305).
- [~] The current model has one authored neighbourhood invitation. Expand carefully to story objectives, personal plans and optional discoveries only when each has a natural diegetic source and distinct purpose.
- [x] Distinguish a commitment/invitation from an activity that is merely available. Do not turn every free-roam action into a tracked task.
- [x] Connect the first invitation to its private phone message and a restrained player-facing My Plans view.
- [~] Surface the accepted invitation's scheduled date in the main calendar, including a day marker, selected-day detail and upcoming-plan list; broader deadlines and calendar surfacing for other objective types remain outstanding.
- [~] Connect the first objective to its existing activity flag and journal outcome; broader relationship, economy, inventory and world-state consequences remain to be authored where appropriate.
- [x] Keep the journal as a record of what happened and My Plans as a view of open commitments.
- [~] The first invitation supports acceptance, decline, undecided, completion and missed outcomes; broader expiry/edge-case coverage and callbacks still need testing.
- [x] Add tests for the first invitation's definition, gating, lifecycle and UI integration.
- [x] Preserve objective lifecycle flags and their declared prerequisite/blocker/completion flags through save restoration beyond the general 500-flag cap, without a save-version bump (PR #304); add broader migration coverage as new objective types are introduced.
- [ ] Add more authored examples demonstrating message/invitation → plan → visit/interaction → consequence → later callback.

**Design rules**
1. Activities should emerge from people’s lives: messages, conversations, plans, household routines and discoveries.
2. Do not show a marker for every possible interaction.
3. Do not require the player to complete every optional activity.
4. A journal memory and an objective are different things: one records the past; the other helps the player remember an open commitment.
5. Prefer authored, character-specific consequences over generic rewards and repetitive fetch tasks.

**Acceptance:** a player can receive an optional invitation, understand when and where it matters, accept/decline or miss it, complete the associated interaction and later see a believable consequence. Existing daily/personal/festival activities continue to work and no parallel duplicate state is introduced.

**Phase 5 technical acceptance:** the first invitation's lifecycle, save persistence, calendar surfacing and activity repeat/expiry behaviour are now covered. Further expansion to more story objectives, personal plans and optional discoveries is a narrative/content handoff to Avi; do not invent filler objectives. The next technical phase can begin with a bounded Phase 6 world-state consistency audit.

## Phase 6 — public-business navigation and opening-hour consistency (28 December 2026)

PR #307, [Prevent daily place navigation into closed businesses](https://github.com/candy222006/the-neighbours-remaster/pull/307), merged to `main` as `163d8489c7d61d3d725e458a3d05b6ffc9a0e7f4`. Exact-head Verify run #52215824321 passed all 607 automated tests, story/relationship validation, TypeScript checking and production build. The daily-life place selector now disables closed businesses and rechecks the current period before travel. The town-map routes for the tea stall and Ravi Stores now apply the same opening-hour guard already used by the other public businesses. Homes and open-air destinations remain navigable when business-hours status is not applicable. No travel-time cost or save-schema change was introduced. No manual gameplay or Android-device test is claimed.

## Phase 6 — Living-world simulation and continuity

**Goal:** make the same world state apply consistently across the map, people, rooms, devices and activities.

- [~] Shared daily periods, travel, authored NPC schedules, weather/calendar and location presence; public-business opening hours are now consistent across daily-place and map navigation (PR #307).
- [x] Apply the same public-business availability rule to daily-place and map navigation, including tea stall and Ravi Stores (PR #307).
- [ ] Further unify time, room/place availability, travel, schedules and event scheduling.
- [x] Make NPCs perform authored activities independently of the player’s current scene (PR #365: bounded, save-backed off-screen resident activity ledger).
- [~] Add contextual encounters, recurring routines and revisits with memory (schedule-grounded encounters, public-place return callbacks, participant-only social memories and off-screen routine context are implemented; broader cross-system feedback remains).
- [~] Connect devices, shops, household spaces, journal, economy, activity commitments and story progression (public resident routine context carries into journal encounters via PR #366; accepted scheduled commitments appear in the phone calendar via PR #367; household presence/actions are room-specific across all six homes via PR #368; calendar and My Plans destinations open on the town map via PRs #369–370; lane clean-up completion changes the later world description via PR #372; kitchen cooking choices change later room feedback via PR #373; bedroom computer/gaming routine feedback via PR #374; Green Path, town-square and lakeside choices leave visible place-description imprints via PR #375; recent plant care is reflected in matching home-room descriptions in progress on PR #376).
- [ ] Ensure consequences are visible later through dialogue, availability, messages, inventory, journal or world state.
- [ ] Add robust save migration and recovery tests for every new persistent system.
- [x] Audit time advancement so an activity, travel, wait or event changes the day consistently and never double-advances it. The 28 December 2026 source audit found one raw clock-advance assignment, inside `advanceWorldTimeWithinNeighbourHomeVisit()`, which immediately runs `finalizeWorldTimeAdvance()` to synchronize active home visits and materialize off-screen social memories. Daily activities return one already-advanced state and finalize it once; paid boat trips do not assign that state unless payment succeeds. Other time-costed actions (home interactions, sleep, social visits, computer work/learning/reading, personal activities, character arcs, café/bakery orders and seating, and waiting) use the shared helper. Travel remains deliberately zero-time through `travelToPlace()`, with regression coverage confirming day/week/period preservation. Existing tests cover daily activity single-step/rejection, day/week rollover, travel, home visits, sleep and off-screen social recording. No concrete inconsistency was found, so no gameplay code change or duplicate test was added.

**Acceptance:** the same day and world state are respected across map, rooms, scenes, devices, shops, schedules, story and save/load.

## Phase 7 — Character presentation, animation and cutscenes

**Goal:** scenes feel directed and alive while remaining deterministic, skippable and performant. This phase is dependent on the user's asset-upload hold being lifted before any asset inspection or integration.

- [x] Deterministic cutscene timeline state reducer.
- [x] Skippable playback controller; natural completion and Skip resolve to the same final state.
- [x] First integrated arrival cinematic with captions, ambience, camera drift, Skip/Escape and reduced-motion handling.
- [~] Character portrait/expression data, natural blinking and entrance motion foundations.
- [ ] Reusable character staging: identity, expression, pose, position, layering and entrance/exit.
- [ ] Expression and pose changes triggered by dialogue, context and character state.
- [ ] Subtle idle animation: blinking, breathing, posture shifts and contextual gestures where approved assets support them.
- [ ] Scene staging for multiple characters and foreground/background layers.
- [ ] Character movement and camera/framing choreography in representative social cutscenes.
- [ ] Ambient animation for rain, wind, steam, foliage, lighting and time-of-day changes.
- [ ] Audio system for music, ambience, dialogue cues and UI feedback, with volume controls and missing-asset handling.
- [ ] Reduced-motion and mute settings applied consistently.

**Acceptance:** an arrival sequence and representative social scene work end-to-end, can be skipped safely, and remain smooth at target mobile sizes.

## Phase 8 — Story, content and balance

**Goal:** validate the authored experience before expanding the amount of content.

- [x] Merge the long-form campaign architecture proposal (PR #41); it defines the future campaign direction without claiming later chapters are playable.
- [~] Draft Chapter Two, “The Shape of Ordinary Days,” in `docs/CHAPTER-2-SCRIPT.md`. The two-week script remains a production draft; full route integration and remaining scene-collision audits are outstanding, while the date-boundary close is merged; full route continuity and pacing audits remain outstanding.
- [x] Audit the proposed Chapter Two scene windows against live resident schedules and current arc priority; the script records confirmed slots, collisions and recovery requirements.
- [x] Add Kiran, Deepa, Sandeep and Kavitha to the shared character/relationship/memory registry, People directory and version-nine save normalisation (PR #44).
- [x] Implement the first tested Chapter Two shared-space slice through the existing character-arc system (PR #135 merged; exact-head and post-merge CI passed).
- [x] Implement optional Shetty-household scenes C2-02 (Deepa) and C2-03 (Kiran) through their real morning/evening schedule windows (PR #136 merged; exact-head and post-merge CI passed).
- [x] Implement C2-04, Ajji's optional veranda contribution, without overriding her existing plant arc (PR #137 merged; exact-head and post-merge CI passed).
- [x] Implement C2-05, Meera's optional photo-essay sequence decision, adapting to her earlier photography/consent arc (PR #138 merged; exact-head and post-merge CI passed).
- [x] Implement C2-06, Devika's optional plain-language agreement and repair the folder-return schedule lock so alternate first-meeting routes can reach her later arc (PR #139 merged; exact-head and post-merge CI passed).
- [x] Implement C2-07, Kabir's child-led model-town scene with forward/reverse callbacks (PR #140 merged; exact-head and post-merge CI passed).
- [~] Implement C2-08, Rohan's second game-night conversation, adapting to the first game-night arc and carrying the new choices into later Rohan and shared-square scenes.

- [~] Week One story expansion is merged; final seven-day editorial, continuity, character-voice and route-outcome polish is active.
- [x] Complete first-meeting recovery for Ananya, Meera and Devika: Saturday/Sunday Week One introductions remain available, and Week Two scheduled fallbacks cover a player who skips every Week One encounter. Contextual event callbacks remain conditional only when the referenced event did not happen.
- [ ] Correct continuity, pacing and callback issues found through source review and automated validation; do not add filler to chase a word-count target.
- [ ] Ensure free-roam activities and optional encounters do not contradict the authored Week One timeline.
- [ ] Expand later weeks in response to working systems and character arcs.
- [~] Preserve equal narrative importance across Ananya, Meera and Devika, the grandparents and the younger residents; the first four youth arcs are integrated, while later chapters and deeper callbacks remain outstanding.
- [~] Review natural Kannada-English code-switching, character voice and localization consistency; first 33-scene dialogue pass is applied, with native-register review still required.

## Phase 9 — Art integration and audiovisual polish

**Goal:** integrate the user's approved art as a coherent visual production pipeline, not as a collection of static slideshow images.

- [x] Resume asset work: Candy lifted the asset-upload hold on 31 Dec 2026; currently supplied visual inputs are character references only. Follow `docs/ART-ASSET-PRODUCTION-PLAN.md` and audit existing art before producing new assets.
- [ ] Audit and catalogue existing references/candidates by character, location, background, pose, expression, outfit and intended use; keep candidate and approved statuses distinct.
- [ ] Validate character identity consistency, scale, camera perspective and scene continuity against approved references.
- [ ] Establish reusable character presentation with expression, pose, outfit and scene-state selection.
- [ ] Use layered environments, foreground elements, parallax and ambient motion where the supplied artwork supports them.
- [ ] Ensure outfit changes follow authored time, location, schedule and event context rather than random swaps.
- [ ] Replace temporary scene compositions and CSS environment placeholders with approved art.
- [ ] Ensure every hotspot aligns with the environment and has clear touch feedback.
- [ ] Add sound and visual effects with performance budgets and fallback behavior.
- [ ] Review typography, hierarchy, spacing, transitions, empty states and error states across every screen.

## Phase 10 — Android delivery and release validation (last)

**Goal:** package and verify the finished game only after the browser game, content and approved assets are complete. The user's first full playthrough is reserved for the completed Android build.

- [~] WebView wrapper foundation exists on the separate `android/webview-wrapper` branch; keep it separate from current game-system work.
- [ ] Reconcile the wrapper with the final `main` branch when packaging begins.
- [ ] Verify offline launch, local asset loading, back-button behavior, safe areas, orientation and persistent saves.
- [ ] Test interruptions: backgrounding, app termination, low storage and interrupted saves.
- [ ] Check touch target sizes, text scaling, contrast, reduced motion and accessibility labels.
- [ ] Profile startup, memory, animation and scene transitions on a real Android device.
- [ ] Produce a release APK/AAB and verify installation and a complete playthrough on device.
- [ ] Record known limitations; do not mark release-ready based only on browser build or CI.

## Working rules

1. Build shared systems before multiplying content that depends on them.
2. A feature is not complete because a button or mock screen exists; its interaction, persistence and consequences must work.
3. Do not sacrifice the broader life-simulation vision to make a narrow milestone look finished.
4. Do not claim real-device performance, playtime or Android readiness without direct verification.
5. Keep story, simulation, UI and content data separated where practical.
6. Keep the project offline-capable and asset-agnostic until approved assets are ready.
7. Finish a coherent vertical slice, test it, then expand it. Prefer a few rich systems over many hollow menus.
8. Android packaging is explicitly last; do not build an APK during the current game-development phases.
9. Preserve user-uploaded assets and maintain explicit provenance/approval records; generated or sourced candidates require user approval before runtime integration.


### Everyday character interaction
- [~] Character-specific daily social dialogue and story callbacks now exist for Isha, Kabir, Rohan, Tara, Ajja and Ajji. The interaction reuses the existing time-costing social action and People journal. More varied exchanges remain outstanding; defer the user's first in-game playthrough until the completed Android build.


## Relationship-led narrative policy — 26 December 2026

- [x] Relationship thresholds no longer hide dialogue choices. Familiarity, trust, chemistry, affection and respect shape reactions and outcomes rather than choice availability.
- [x] Relationship effects continue to update stats, memories and story flags; character-specific endings can vary without removing the underlying story event.
- [x] Contextual flag gates remain for callbacks that require a prior event to have happened; these are distinct from relationship gates.
- [ ] Continue auditing character arcs so missed scheduled encounters return at sensible later opportunities and no substantial arc is permanently lost through an ordinary choice.
- [ ] Add outcome-matrix tests for every major arc, including low, mixed and high relationship states, and verify that each state reaches a complete authored ending.

Design acceptance: a normal single playthrough should expose the complete substantial story. Different choices should create different relationship histories and scene texture, not force the player to replay the game to meet its characters.


### Asset production — 1 January 2027
- [x] Asset-upload hold lifted by Candy on 31 Dec 2026; character reference images are the only currently supplied visual inputs.
- [ ] Audit repository Art Bible, existing character references, older environment concepts and runtime manifest.
- [ ] Create a location-by-location environment gap inventory, preserving environment-first priority and beginning with the grandparents' house and connected spaces.
- [ ] Use selective no-cost generation and individually rights-checked free assets; no paid subscription or fixed free quota is assumed.
- [ ] Keep all new candidates review-only until Candy approves them; only approved, optimised assets may enter runtime `public/`.
- [ ] Defer expanded character/social-photo production until the environment foundation is coherent; keep video as a separate tool/rights workstream.


## Visual-novel interaction and touch UX — 1 January 2027

The interaction contract is `docs/VISUAL-NOVEL-INTERACTION-SPEC.md`. It adapts Ren'Py quality-of-life patterns and touch gestures to the existing Vite/TypeScript implementation; it does not authorize a Ren'Py engine migration.

- [ ] Audit current runtime behaviour against the spec before implementing; preserve existing save slots, migrations, read-text tracking, phone state, map presence and navigation.
- [ ] Keep the gameplay surface minimal and artwork/dialogue-led. Phone and Map remain separate in-world entry points. No persistent numerical personal-stat HUD or feature-name toolbar.
- [ ] Put player stats in distinct phone apps (Profile, Relationships, Needs, Body, Inventory, Journal, Messages/Calls, Calendar); developer/cheat controls stay inside the phone and only expose implemented mechanics.
- [ ] Deliver the complete VN quality-of-life family: save/load/autosave/quick-save, history, stepwise rollback with ordinary-tap replay of the rolled-back sequence (no separate roll-forward control), auto-forward, safe skip, preferences, pause/quick menu, screenshot support and hide/reveal UI.
- [ ] Implement configurable directional swipe and long-press gestures with conflict guards for choices, text inputs, scroll containers, hotspots, modals and destructive actions. Provide non-gesture alternatives and a Settings guide.
- [ ] Ensure hide-interface always leaves a reachable reveal affordance; settings expose supported features while the gameplay HUD stays icon-only.
- [ ] Verify desktop and narrow-landscape browser behaviour; perform physical Realme P4 Pro/WebView acceptance only when the Android wrapper exists.

Implementation status: design documented; no runtime gesture implementation is claimed by this documentation change.


**Rollback clarification (1 January 2027):** the player can step back to earlier dialogue they tapped past; normal dialogue tap then replays the existing sequence from that point until catching up. Do not add a separate Roll-forward button or gesture. Preserve state and prevent duplicate one-time side effects during replay.
