# Phone and Computer — Player-Value Audit

**Date:** 31 December 2026  
**Auditor:** Avi  
**Repository baseline:** `b54a3dc25f44c0615e508400b3d1b3a22e671605`  
**Scope:** Current-main source, system modules, feature tests, product roadmap and the 28 December master-plan snapshot.  
**Status:** Audit and priority correction only. No runtime code, story, art, audio or Android files changed.

## Current status correction — 31 December 2026

This audit's detailed phone/computer inventory below is a dated pre-final-Phase-4 snapshot, not the current implementation ledger. PR #464 has since been merged: Phase 4 is accepted complete within its deliberately narrow authored scope, with one invitation (Ananya's Saturday lane clean-up). The latest Phase 4 baseline remains 1,219/1,219 automated tests and 46/46 desktop/narrow browser tests. Current phone details are recorded in `docs/CHATGPT-HANDOFF.md` and `docs/PHASE-4-REVISED-PHONE-ACCEPTANCE-MATRIX-2026-12-31.md`.

Phase 5 is now active. The first bounded runtime slice is Townline, a computer social website reusing the phone's shared feed/profile/like/read/player-post/comment state. It does not add duplicate social data, remote delivery or automatic NPC replies. This slice is being developed on PR #466 (`avi/phase5-townline-shared-social-clean`); it is not yet merged. The YouTube-like platform still requires a researched, approved local-media plan and remains subject to the asset/audio holds. Last Stand career-record expansion remains deferred.

## Executive decision

The current phone and computer are **functional prototypes with several useful foundations**, not completed everyday-device ecosystems. Automated checks demonstrate that specific state functions and source-wired controls exist. They do not demonstrate that the player experience is complete, satisfying, or consistent with what the app labels promise.

The previous Phase 4 no-code acceptance was too narrow. Its six-area matrix treated authored message threads, fixed reply choices, a local outgoing-message outbox, journal-derived call history and reminder controls as sufficient. It did not require a genuinely useful two-way messaging loop, a social platform, meaningful video-call presentation, broad calendar content or browser/media depth. That acceptance is therefore **withdrawn as a product-completion decision**. The old exact-main CI results remain valid as CI results; they do not prove the missing player-facing behaviour.

**Phase 4 (Phone ecosystem) is reopened and incomplete. Phase 5 (Computer and substantial games) is not ready to proceed.** The proposed Last Stand career-record slice is deferred.

## 1. Evidence standard and limitations

Inspected current `main` at `b54a3dc25f44c0615e508400b3d1b3a22e671605`, including `src/main.ts`, phone/computer world modules, relevant tests, `README.md`, `docs/DEVELOPMENT-ROADMAP.md`, the controlling development plan, the technical handoff and the uploaded 28 December master-plan snapshot.

Key evidence:
- `src/world/phone-outbox.ts`, `phone-calls.ts`, `video-calls.ts`, `phone-reminders.ts`, `objectives.ts`, `objective-content.ts`.
- `src/world/computer.ts`, `computer-workspace.ts`, `computer-web.ts`, `computer-email.ts`, `computer-handoffs.ts`, `computer-notebooks.ts`, `computer-spreadsheets.ts`, `learning.ts`.
- `tests/phone-outbox.test.mjs`, `phone-calls.test.mjs`, `video-calls.test.mjs`, `phone-reminders.test.mjs`, `phone-games-ui.test.mjs`, `computer-web.test.mjs`, `computer-email.test.mjs`, `computer-workspace.test.mjs`, `computer-handoffs.test.mjs`, `computer-notebooks.test.mjs`, `computer-spreadsheets.test.mjs`, `last-stand.test.mjs`, `computer-adventure.test.mjs`, `harbour-days.test.mjs`.

**Not performed or claimed:** no human playthrough, browser E2E session, Android handset test, live network test or real camera/microphone test. The package uses Node's `node --test`; there is no Playwright, Puppeteer or Cypress E2E suite. Many UI tests are source-wiring assertions around `src/main.ts`, paired with pure-module tests. Useful regression coverage is not proof of real interactive UX.

## 2. Phone inventory

The launcher exposes 12 entries: Messages, Private, Calls, Neighbourhood, Contacts, Calendar, Alerts, My Plans, Camera, Gallery, Shared and Games.

### Messages and private conversations

**Implemented foundation**
- Three authored incoming group messages, unlocked by story flags.
- Three neighbour private threads (Ananya, Meera, Devika), each with an authored incoming prompt and fixed reply choices.
- Amma and Akka have authored family check-ins, saved reply choices, read state and an earlier-message archive.
- Read markers, unread indicators, notification routing and save restoration are wired.
- The player can type an outgoing message; it is stored in a bounded, save-slot-backed outbox and journal/history.

**Actual limitation**
- Outgoing player text is displayed as the player's own saved message. It is not delivered into a character response system, does not create an NPC reply and does not change story/relationship state.
- The composer explicitly says no automatic reply or story effect is created. The group composer says neighbours reply only when an authored story message arrives.
- Tests explicitly protect this no-reply behaviour. The three neighbour threads are one-shot authored exchanges, not ongoing conversations.

**Assessment:** fixed authored replies work as story interactions. The free-text composer is a local outbox/note, not two-way messaging. The feature does not yet meet the ordinary expectation created by a Messages app.

### Neighbourhood feed

- Exactly three authored posts (Ananya, Meera, Devika), each unlocked by a story flag.
- Likes toggle a saved flag.
- Comments are stored as player-authored outbox entries attached to the original post.
- No player-created posts, author replies, comment threads, profiles, feed refresh, follow/subscription system or ongoing social content loop.

**Assessment:** a small story-unlocked neighbourhood feed, not a social-media platform.

### Calls and video calls

- Calls lists all four immediate family members and derives recent history from completed journal entries.
- Call actions open authored personal-activity/story interactions with fixed choices; they are not live voice connections or a developed in-call loop.
- Video-call actions are available only for Amma and Akka when the latest authored check-in explicitly invites one.
- The implementation describes the result as an illustrated video-call scene and explicitly states there is no live camera/microphone connection.

**Assessment:** useful story-call foundations, but Calls is mostly a launcher for authored scenes plus journal history. The video-call label promises more than the interaction delivers. Design it honestly; do not imply real device AV.

### Calendar, plans and alerts

- Calendar shows the current in-game week's authored resident/place rhythm, scheduled plans and reminders.
- Personal reminders can be created, edited, completed, reopened and deleted, with due-alert handling.
- The current objective catalogue contains one authored invitation: Ananya's Saturday lane clean-up.
- Alerts derive counts/targets from messages, private threads, feed, reminders and plans.

**Assessment:** reminder mechanics are useful; authored commitments/events are very thin. My Plans can feel empty because it has one actual invitation. A robust reminder helper is not a rich calendar ecosystem.

### Camera, Gallery, Shared and Games

- Camera saves a record of the current illustrated scene/place; Gallery renders saved scene memories. This is a photo-memory feature, not actual camera capture or an editable photo library.
- Shared transfers bounded private documents/notes between phone and computer within the active save.
- Games exposes Last Stand, Tidebound Trail and Harbour Days. These are real game implementations with their own simulation/progression; their quality and depth still need separate acceptance.

**Phone conclusion:** the app shell, family check-ins, reminders, notifications, scene memories, local cross-device handoff and game access are valid foundations. The major missing experience is a genuinely useful communication/social layer: two-way messaging, a living social feed and richer authored calls. A dedicated social-media app is absent.

## 3. Computer inventory

The bedroom computer opens to an icon-grid desktop. Selecting an app replaces the main content view; the user returns through a Back control. It is not yet a rich simulated operating environment with multiple windows, taskbar, background app state or a broader everyday web/media culture.

Desktop entries: Workspace, Projects, Work, Browser, Files, Notes, Notebooks, Spreadsheets, Email, Harbour Days, Arcade and Learning, plus a separate Games personal-activity entry.

### Browser and websites
- Harbour Web contains four fictional local websites and nine linked static pages.
- Search is local keyword search across authored page content; related-page navigation and reading-history markers exist.
- The browser is offline and makes no external network requests.
- No social-media website, creator platform, video website, streaming player, YouTube-like service or general web content exists.

**Assessment:** a curated offline reading library presented inside a browser, not a computer where the player can spend time browsing the web. Candy explicitly requested a real in-world social-media experience and a YouTube-like video platform/site. These are approved directions, not implemented features.

### Email
- Three generic system/onboarding emails; inbox, sent, drafts, archive, trash, starring, read state and local reply/compose flows.
- Sending saves a copy in Sent. The UI explicitly says nothing is delivered outside the device.
- Tests confirm the starter inbox contains no narrative/NPC messages.

**Assessment:** local mailbox mechanics work, but email is not an NPC communication channel.

### Projects and Work
- Projects offers three predefined tasks. Completing one marks it finished, records history/journal and advances time; it does not produce a substantive deliverable.
- Work presents a daily remote task with predefined steps. The player marks steps complete; submission pays a fixed amount. It does not simulate actual work or create a meaningful player-produced result.

**Assessment:** checklists wrapped in computer-app presentation. They need real interaction and outputs, or should be reduced/hidden until such loops exist.

### Files, Notes, Notebooks and Spreadsheets
- Files includes authored documents and a limited player-created document/folder system.
- Notes supports up to eight private notes; Notebooks supports up to twelve longer entries.
- Spreadsheets supports a small grid and basic arithmetic/range functions.
- These are genuine local editing/persistence tools, but gameplay purpose is limited and Notes/Notebooks overlap.

**Assessment:** keep useful personal tools, but connect them to meaningful projects, research, budgeting or saved web content. Consider consolidating overlap.

### Learning and games
- Learning contains two offline courses (Everyday Digital Confidence and Photography Foundations), lessons and quizzes.
- Harbour Days is a save-backed café-management simulation with pricing, supplies, upgrades and daily reports.
- Last Stand is a real-time offline survival arena.
- Tidebound Trail is a four-stage coastal adventure with unlocks/clears/best-time progression.

**Assessment:** Harbour Days, Last Stand and Tidebound are actual playable experiences, not placeholders. Learning is real authored content but finite. Game depth/replayability still needs player-value acceptance; career statistics are not the most urgent gap.

**Computer conclusion:** useful productivity foundations and three substantial activity/game experiences exist, but browser/media/social content and NPC communication are conspicuously absent. The computer should become somewhere the player can spend optional time discovering content, interacting with the town's digital life and returning to ongoing activities—not merely opening utility panels.

## 4. Broader project reality check

- **Story:** Chapters One and Two are integrated. That is not a claim of a complete campaign or timed human playthrough.
- **World clock/schedules:** four in-game periods, authored availability windows, weather and deterministic event timing exist. This is not continuous real-time simulation or fully autonomous NPC life.
- **Map/exploration:** current `src/world/places.ts` has 21 registered destinations. The map is a destination directory, not seamless open-world movement. The 2D first-person model uses registered destinations, room navigation and contextual hotspots.
- **Homes:** current main now correctly registers exactly six principal houses: the grandparents' home plus Ananya, Meera, Devika, Shetty and Nayak homes. The five neighbour homes have authored multi-room registries, connected door graphs, guest/invitation/family-only access and time-costed hotspot actions. The older 28 December master-plan warning about generic placeholder homes is stale; current `tests/neighbour-homes.test.mjs` confirms the five real neighbour households and six-house directory. However, `renderNeighbourHomeExploration()` currently hides `#home-room-art` for neighbour-home visits and presents textual room descriptions and hotspot lists. The content/navigation foundation is real, but this is not yet a visually complete set of explorable interiors. The grandparents' explorer has seven registered rooms and its own hotspot system.
- **Public places:** several shops/services and outdoor destinations have real first-version loops (purchase/service actions, wallet checks, opening windows, scheduled staff, visit counts and some return callbacks). The roadmap itself classifies these as first-version loops, not full business simulations; stock/crowd variation, deeper repeat visits and broader public-space activity remain incomplete.
- **NPC schedules/autonomy:** authored schedules, deterministic co-presence, availability checks and a bounded off-screen resident-activity ledger exist. This is schedule-driven simulation, not independently acting or generative NPC AI.
- **Economy:** wallet, inventory, transactions, shopping and several business loops exist. A complete player job/salary/recurring-income loop does not; the remote-work system is a small daily authored checklist with a fixed payout.
- **Social simulation:** authored schedules, presence, ambient social windows and memory foundations exist. They do not amount to unrestricted emergent NPC conversation or a continuously simulated town.
- **Objectives:** a typed lifecycle exists, but the authored objective catalogue currently contains one invitation. The data model is broader than the content.
- **Presentation:** the arrival cinematic and portrait/entrance-motion foundations exist. Reusable multi-character staging, expressive animation and broad cinematic variety remain future work.
- **Audio/media:** a complete game-wide audio system is not integrated; audio PR #153 remains parked for Phase 8. The browser has no video/media platform.
- **Android:** no finished installable release APK or physical-device acceptance is claimed. PR #414 is a planning build, not the final Test APK gate.
- **Artwork:** the asset-upload hold remains active. This audit does not inspect, generate, source or integrate held artwork.

The README correctly calls the experience a story-driven prototype rather than a finished life simulator. Future status reports should keep that level of honesty.

## 5. Revised product-value acceptance rule

A feature is not complete merely because its screen, button, data type, save flag, authored test or local state mutation exists.

Every app/system must pass:
1. **Purpose:** What enjoyable or useful player activity does this make possible?
2. **Complete loop:** Can the player enter, do something substantive, receive a coherent response/result and leave?
3. **Believability:** Does it behave like the thing it claims to be? A local outbox is not a two-way chat; an illustrated call scene is not live video; a static article list is not a full browser.
4. **World connection:** Does content evolve from character/world state where appropriate, without fabricated omniscient behaviour?
5. **Persistence:** Are meaningful outcomes saved/restored in the correct save slot?
6. **Repeat value:** Is there a reason to return, without forced grind or filler?
7. **Truthful limits:** Are offline, authored-scene, no-network and no-device-AV limits clear?
8. **Verification:** Are pure logic tests, UI interaction tests and browser/device acceptance distinguished honestly?

Prefer a few deep, connected apps over many shallow ones. Remove, merge, rename or defer an app if it cannot offer a worthwhile loop.

## 6. Revised work priorities

### Priority A — finish the Phone ecosystem (Phase 4 remains active)

1. Replace the local-outbox-as-messaging expectation with a coherent authored two-way conversation model. Player messages must reach the intended character simulation and produce a valid context-aware response or a clear pending/unavailable state. Preserve offline operation; do not fabricate instant replies or relationship effects.
2. Build the phone's actual social experience from the current three-post feed: persistent content, character profiles/identity, post/reply/comment interactions, player-created content where appropriate, meaningful notifications and story/world-aware updates.
3. Deepen calls into character-led interactions with believable entry, answer, conversation, hang-up, time and history behaviour. Video calls must be authored visual call scenes, not live camera/microphone claims.
4. Expand meaningful calendar/plan content and keep invitations, decisions, events, reminders, map destinations and journal outcomes connected.
5. Reassess camera/gallery and other utilities for player value and truthful labels.
6. Add tests for actual UI state transitions and message/call/plan loops, not only source-string wiring.

Avi owns authored NPC messages, replies, posts, profiles, call dialogue and narrative consequences. Mira owns technical app, state, routing, persistence and tests. Coordinate through PR #257; Candy does not need to relay routine messages.

### Priority B — build a worthwhile Computer ecosystem (Phase 5, after Phase 4 acceptance)

1. Expand the browser from four sites/nine static pages into a believable offline web experience with meaningful fictional sites and search.
2. Add the requested in-world social-media platform, sharing social state with the phone rather than duplicating unrelated feeds.
3. Add the requested YouTube-like video platform/site with channels/creators, browse/search/discovery, watch history/progress and saved/liked content. Real playback requires an approved local-media plan and must respect the artwork/media hold and staged audio architecture; do not ship an empty player shell.
4. Connect NPC/world email only where authored incoming messages and response loops exist; distinguish drafts/local sent copies from delivered in-world mail.
5. Replace checkbox-only Projects/Work with substantive interactions and outputs. Connect files, notes and spreadsheets to useful player projects, budgets or research; consolidate overlap if appropriate.
6. Keep Harbour Days, Last Stand and Tidebound as existing games; deepen/polish based on evidence rather than adding arbitrary games.
7. Research whether a richer desktop/window/taskbar environment materially improves immersion before adding framework complexity.

### Deferred
- Last Stand career-record slice from the 31 December Phase 5 brief is **deferred**, not rejected. Revisit after higher-value phone/computer loops are accepted.
- Do not add generic productivity apps, puzzle/board/card games, arbitrary XP/meter systems or placeholder media screens.
- Do not start Android packaging/device acceptance during core development.
- Keep the asset-upload hold active.

## 7. Research and implementation gates

This audit is not blanket research approval for implementation. Each substantial phone/computer task needs its own pre-implementation brief under `docs/RESEARCH-LED-DEVELOPMENT-PROTOCOL.md`, including mature/adult-VN references, inspected open-source implementations and verified licences, technology comparison, adopt/adapt/reject decisions and tests.

The immediate next deliverable is a **revised Phase 4 phone acceptance matrix** whose criteria measure actual player-facing loops. Only after it passes should Phase 5 computer work begin. The next Phase 5 task should be selected from the revised computer priorities, not automatically inherited from the paused career-record proposal.

## 8. Source anchors

- `src/main.ts`: phone and computer rendering, navigation and interaction wiring.
- `src/world/phone-outbox.ts`: bounded player-authored outgoing message records; no NPC delivery/response engine.
- `src/world/video-calls.ts`: latest-authored-check-in invitation gate.
- `src/world/phone-calls.ts`: journal-derived completed family-call history.
- `src/world/objective-content.ts`: one authored invitation.
- `src/world/computer-web.ts`: four local websites/nine pages.
- `src/world/computer-email.ts`: local offline mailbox persistence.
- `src/world/computer-workspace.ts`: eleven app shortcuts in the workspace catalogue.
- `src/world/learning.ts`: two authored offline courses.
- `tests/phone-outbox.test.mjs`: explicit no-automatic-NPC-reply expectations.
- `tests/video-calls.test.mjs`: invitation-gating rules.
- `tests/computer-email.test.mjs`: three-message non-narrative starter inbox.
- `package.json`: Node `node --test` suite; no browser E2E framework configured.
