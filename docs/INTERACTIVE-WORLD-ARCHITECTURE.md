# Interactive World Architecture

Status: production specification for the next implementation stages. This document distinguishes the current implementation from the intended shared architecture.

## Player experience contract

The player is Candy, seen in first person. The game is a 2D illustrated life simulation with visual-novel storytelling. The world is navigated through connected spaces, illustrated scenes and contextual interactions. It is not a 3D free-roam game and should not imitate one with fake movement controls.

The core loop is:

1. **Arrive somewhere** — through a map, doorway, travel action, message or story transition.
2. **Read the place** — understand where Candy is, what time it is, who is present and what has changed.
3. **Choose what to engage with** — inspect objects, use facilities, talk to people, browse, buy, sit, work or leave.
4. **See consequences** — time, money, inventory, relationships, memories, flags, journal, messages and availability update through shared rules.
5. **Return later** — the place and people remember relevant changes.

A location is not considered interactive merely because it has a background, a map pin or an ENTER button.

## Current implementation inventory

| Area | Current state | Gap to intended experience |
|---|---|---|
| Story presentation | Playable dialogue/choice shell, expanded Week One and first integrated arrival cinematic | Needs more scene staging, social cutscenes, full playtesting and later chapter content |
| World time | Four periods per day, authored NPC schedules, weather/calendar and travel | Needs unified room/place travel and stronger persistent simulation |
| Map and places | Typed shared registry with home, lane, public spaces, Ravi Stores, tea stall, bakery, pharmacy and interactive open-air market | Needs more destinations and shared room/place interaction rules |
| Ravi Stores | Enterable shop, products, shopkeeper and purchases; purchase validation/effects use the shared atomic interaction engine with the economy ledger preserved | Needs deeper repeat visits, stock behavior and richer interaction coverage |
| Tea stall | Enterable stall, menu, owner/regular interactions and purchases; wallet/order validation uses the shared atomic interaction engine | Needs richer repeat visits, seating/service states and shared interaction definitions for non-purchase actions |
| Bakery | Enterable bakery, scheduled baker, menu, wallet-checked order through the shared atomic interaction engine, time advance and collection | Needs eat-in/take-away choices, seating, stock and customer variation |
| Pharmacy | Enterable pharmacy, scheduled pharmacist, everyday essentials, general product questions and bag purchases; wallet and inventory changes are atomic through the shared interaction engine | Needs stock/availability and richer repeat-visit interactions |
| Morning market | Two scheduled vendors, produce/spice stalls, fresh-today dialogue and bag purchases; wallet and inventory changes are atomic through the shared interaction engine | Needs bargaining, variable stock, crowd simulation and freshness changes over time |
| Home | Grandparents’ four-room explorer; canonical six-house directory; five authored neighbour-home interiors; tested visit/access lifecycle; neighbour homes connected to map/daily-life UI and schedule-backed visit entry; bedroom bed supports one-period rest, evening/night Sleep Until Morning through shared visit-aware time advancement (PR #324), and optional Private Time with save-backed last-session, rolling frequency, fictional readiness and gradual familiarity (PR #321) | Character-specific youth story moments are available inside the home explorer; broader household routines, deeper persistence, final art and connected-doorway navigation remain outstanding |
| Personal routines | Optional, non-graphic Private Time available only from Candy’s bedroom; save-backed last session, rolling seven-/thirty-day counts, fictional eight-period readiness estimate and gradual familiarity levels; optional evening/night Sleep Until Morning advances each skipped period through the shared world clock and records one day-scoped journal/history entry; no forced schedule or abstinence penalty | Broader ordinary routines and household continuity remain planned; no energy/stamina system is introduced |
| Phone | App shell with group and private neighbour/family messages, saved replies/read state, neighbourhood feed and reactions, contacts, notifications, calendar with editable personal reminders, gallery, a dedicated family Calls app/history for Amma, Appa, Akka and Arjun, invitation-gated illustrated video-call scenes, reusable in-call presentation, responsive ten-app home launcher and state-derived unread/due indicators for Messages, Private, Neighbourhood, Calendar and Alerts; notification deep-links target exact messages, threads, posts and reminders, contact cards open exact conversations, and opening one alert changes only its target read/seen state | Phone navigation/read-state integration acceptance is complete; broader authored voice/video-call experiences remain Avi-owned |
| Computer | In-world desktop with WORKSPACE linking Projects, Work, Browser, Files, quick Notes, long-form Notebooks, Spreadsheets, Harbour Days, Email, Last Stand Arcade and Learning Centre; workspace search routes to unlocked tasks, offline articles, authored/player-created files and notes, notebooks, workbook content, local email, courses and lessons; Browser includes Harbour Web's four existing local websites and nine pages; PR #466 (unmerged) adds Townline, a fifth website exposing the phone's shared neighbourhood social feed; the proposed Townline view reuses the same published resident posts, eight text-only profiles, likes, read markers, player-local posts and comments as the phone, with no duplicate feed state or fabricated NPC replies; save-backed app pins and recent activity; Projects/Work search opens exact tasks and preserves valid completion state; Harbour Days provides a deterministic café-management loop; private files support folders and local two-way phone/computer document and note handoffs; private files, notes, notebooks, spreadsheets, mailbox, handoffs, browser reading markers and learning progress use bounded/preserved save state; spreadsheet formulas use a restricted evaluator; Email supports local-only mail and drafts; Last Stand is an offline survival arena with desktop and touch controls, tactical radar, combat, loot, shrinking safe zone and match history; Learning Centre provides two beginner courses, lessons, retryable quizzes and persistent progress | Phase 5 is active. Current bounded slice in PR #466 (unmerged): Townline, a shared computer social website using the phone's existing save-backed social model. The Last Stand career-record slice remains deferred. Next, deepen the offline web ecosystem and research the YouTube-like media experience without placeholder playback or violating the asset/audio holds. Do not add placeholder apps or advance to Phase 6 until Phase 5 is accepted; authored NPC communication remains Avi-owned; adult-content ideas remain deferred to the final roadmap stage |
| Interaction engine | Pure atomic contextual-action engine with requirements, costs, effects and repeat policies | Existing location screens are not all migrated; generic hotspot/place model remains outstanding |
| Animation/cutscenes | Deterministic timeline engine and playback controller; first skippable arrival cinematic is integrated | Needs character movement, expression choreography, social cutscenes, ambient layers and audio |
| Android | Browser/Vite foundation | Native wrapper, real-device testing and release package remain pending |

**Implementation boundary:** the shared interaction engine and cutscene player are real, tested modules. The interaction engine now handles purchase/order wallet effects across Ravi Stores and the shared expense flows for tea stall, café, bakery, market and pharmacy; market/pharmacy inventory effects are atomic too. Other action types and personal-device actions remain bespoke. The home explorer, phone, computer, bakery and pharmacy are first playable versions with deliberate gaps listed above.

## Shared domain model

The following is the target model. Implement it incrementally; do not duplicate a second source of truth beside existing save/world/economy modules.

### Place and room

A Place is a destination such as the grandparents' house, Ravi Stores, the old junction tea stall or bakery. A Room is a navigable subspace inside a place, such as the bedroom or kitchen.

Each place/room needs:
- Stable ID and display name.
- Parent place or room relationship.
- Scene/background presentation key.
- Entry requirements and availability rules.
- Opening hours or schedule where relevant.
- Ordered exits and destination IDs.
- Hotspots/objects available in that context.
- People who may be present, resolved from the shared schedule.
- Ambient presentation and optional audio cues.
- Persisted state only for meaningful changes (avoid storing derived values).

### Hotspot and action

A hotspot represents an object, fixture, person or area in the current room. It contains a stable ID, label, accessible description, position/region, and one or more contextual actions.

Actions should be declarative data resolved by a small, testable action engine. Initial action vocabulary:
- inspect: show authored detail; normally no time cost.
- talk: open a conversation or social interaction.
- use: operate an object or facility.
- take: add an available item to inventory.
- buy: purchase an available product through economy validation.
- sit: use a seat/rest point and apply relevant time/state changes.
- enter / exit: move through a doorway or threshold.
- open / close: change a persistent or temporary object state.
- browse: open a catalogue or shelf view.
- order / collect: model a service loop such as bakery ordering.
- call / message: open a device interaction with a recipient.

An action definition may specify:
- Availability predicates (time period, day, story flag, relationship, stock, person present, object state).
- Costs (time, money, item quantity).
- Effects (wallet/inventory, flags, relationship dimensions, memories, journal, messages, object state).
- Follow-up actions or a result narrative.
- Repeat policy (repeatable, once, cooldown or state-dependent).

The engine must validate all requirements before applying any effect. A failed action must not partially charge money, advance time or set flags.

### Shared state and persistence

Reuse the existing WorldState, EconomyState, relationship book, story flags, journal and save migration. New state should be added only where it cannot be derived from those sources.

Potential persistent domains:
- placeState: object states, discovered details, service/order states and meaningful location changes.
- deviceState: read messages, threads, posts, notifications and app-specific progress.
- roomState: only player-caused persistent changes (for example, a moved object or selected room arrangement).

All persistent additions require:
- A save version bump and migration from every supported previous version.
- Normalization of malformed/missing values.
- Deterministic tests for fresh save, old save, corrupted partial fields, save/load and repeated action.
- No storage of derived NPC presence or current availability when it can be recomputed.

## Location experience patterns

### Home
Connected room navigation should be spatially legible: doorway/room transitions, clear back/exit affordance and persistent room identity. Hotspots are tied to the room, not globally visible.

Bedroom is a hub rather than a menu. The desk opens the computer, the phone is a device, the bed supports one-period rest, optional evening/night sleep until morning and the optional private routine, wardrobe and keepsakes support inspection/customisation, and the window reflects time/weather. Sleep advances each skipped period through the shared visit-aware time helper, so day/week rollover and schedule-driven presence remain consistent. Private Time is a bedroom-only, non-graphic, save-backed personal routine; its readiness estimate is a fictional game mechanic, not a real-world health measure. It has no mandatory cadence or abstinence penalty and does not involve NPCs or create journal/history entries. These actions share time and save state.

Neighbour homes are described by the five-entry `NEIGHBOUR_HOMES` content registry. `PRINCIPAL_HOUSES` is the canonical six-house directory: it includes the grandparents’ existing home (whose room content remains in `home-rooms.ts`) and the five neighbour households. The visit lifecycle is integrated into the town map and daily-life explorer: entry is schedule-gated, invitation rooms unlock through an authored household conversation, family-only rooms remain private, and room/hotspot actions use the shared visit snapshot and per-day limits. The grandparents’ four-room explorer remains a separate implementation. The outstanding home work is connected-room navigation and deeper household simulation, not basic neighbour-home entry.

### Shops and service places
Each shop uses the same interaction engine but owns its own service content:
- Ravi Stores: existing shelf/counter experience; improve browsing, repeat visits, stock/availability and shopkeeper memory.
- Tea stall: existing ordering and regulars; add table/seat choices, wait/collect flow, repeat visit callbacks and crowd variation.
- Bakery: browse baked goods, ask staff, order, wait, collect, sit/eat or take away; order and payment must be persistent and validated.
- Pharmacy: browse ordinary permitted essentials, ask the pharmacist general product information, check availability and purchase. Do not turn it into a medical diagnosis system.
- Market: multiple vendors/stalls, seasonal goods, comparisons and household errands.

Each destination needs a distinctive activity loop, staff/regulars and at least one reason to revisit. Reuse systems, not generic copy-paste interiors.

## Device experience patterns

### Phone
The phone should have a home screen and a consistent app shell. Apps open as in-world screens and return to the home screen without losing state.

First functional app set:
1. Messages — private neighbour threads and group conversations, plus family Amma/Akka check-in threads with saved replies, read state and an earlier-message archive, are implemented.
2. Neighbourhood feed — authored posts and persistent reactions are implemented; richer comments/time-based updates remain outstanding.
3. Contacts — discovered neighbours and all four immediate family members are listed; Amma/Akka route to their existing private threads and all four family members route to the existing Calls actions.
4. Gallery — saved in-game photo memories are implemented.
5. Calls — the dedicated phone Calls app offers direct calls to Amma, Appa, Akka and Arjun with persisted newest-first history (PRs #292, #294 and #295); broader authored voice/video-call experiences remain outstanding.
6. Calendar — in-game dates, authored events, weather, schedule information and editable player reminders are implemented.
7. Notifications — the notification centre and routes into relevant apps are implemented.

Do not create decorative empty icons for apps that have no interactions. Share message/event sources with the world and story rather than duplicating their content.

### Computer
The computer is opened from the bedroom desk and uses a desktop/window model. Initial applications:
- Project/workspace with saved task progress.
- Browser/research with curated offline pages and links.
- Files/documents/notes.
- Media/game activities where they have actual content and consequences.

Phone and computer should share relevant fictional accounts/content only when that makes narrative sense.

## Character presence and social interaction

The schedule is the source of truth for who is where. Scene rendering, map presence, room encounters and phone availability must all query the same schedule and story conditions.

A social interaction can:
- Start a dialogue/arc.
- Record a memory.
- Change relationship dimensions or flags.
- Trigger a message/call later.
- Unlock or close a future action.
- Consume time when appropriate.

Do not reduce every conversation to relationship points. Most ordinary conversations should be allowed to be ordinary; state changes should be authored when meaningful. Isha, Kabir, Rohan, Tara, Ajja and Ajji now have character-specific everyday social exchanges in `src/world/social-dialogue.ts`, selected deterministically by day/period and including callbacks after completed story stages. These exchanges use the existing time-costing social interaction and People journal; they do not replace the larger optional arcs. The four younger Shetty/Nayak residents have independent, optional multi-stage story arcs in `src/story/arcs/youth.ts`. Their story moments resolve through the same schedule as other residents, and home-based moments open from the neighbour-home explorer. Their memories and familiarity/trust/respect are persisted with the existing relationship book; Isha and Tara remain friendship-only, and Kabir's interactions remain age-appropriate.

## Animation and cutscene model

Use a timeline of deterministic steps rather than hand-coded timeout chains scattered across the app. Step types may include:
- Set background/ambience.
- Add/remove/show/hide character.
- Change character pose/expression.
- Move/fade/scale a scene layer.
- Camera framing/zoom.
- Show authored line or caption.
- Wait for duration or user input.

The timeline has a defined final state. Skip applies that final state and all intended story effects exactly once. Completing naturally must produce the same state. Save/load should never capture a half-applied sequence as if it were complete.

Ambient loops (rain, leaves, steam, subtle light) are separate from story progression and must respect reduced-motion and performance settings.

## UX and accessibility rules

- Touch targets are comfortably tappable; do not rely on hover.
- Every modal/screen has a clear close/back path.
- Focus order and labels are meaningful.
- Text scaling must not clip dialogue or action labels.
- State changes have visible feedback and accessible announcements where appropriate.
- Reduced-motion and mute settings apply consistently.
- Empty, locked, unavailable and error states explain why an action cannot currently be taken.
- Keep navigation consistent across map, rooms, shops, devices and dialogue.

## Vertical-slice definition

Before multiplying locations and apps, prove the shared architecture with a complete, replayable loop:

1. Start at home and enter Candy's bedroom.
2. Inspect and use several objects.
3. Open the computer and complete a saved personal task.
4. Leave home and travel to an existing destination.
5. Enter a shop/stall, browse, speak to staff and complete a purchase/service.
6. Meet an NPC whose presence is schedule-driven.
7. Use the phone to review a message and reply.
8. Return home; verify time, wallet, inventory, messages, relationship/memory and journal continuity.
9. Save, reload and repeat; no duplicated purchases, lost messages or inconsistent location state.
10. Verify a cutscene can be watched or skipped with identical final state.

Only after this passes should new destinations and app surfaces be added at scale.
