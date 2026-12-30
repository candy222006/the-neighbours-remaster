# Chapter 1 — Full Scene Script (First Pass)

**Project:** THE NEIGHBOURS REMASTER  
**Status:** Draft for review; not locked canon  
**Scope:** Monday–Sunday, first week at the grandparents' home  
**Perspective:** First-person Candy POV  
**Language:** English-led, with frequent, natural Kannada-English code-switching throughout the chapter. Kannada should be heard regularly in family talk, neighbour banter, greetings, teasing, everyday instructions and local conversations—not confined to the tea stall.  
**Production note:** This is a first-pass screenplay and branching reference, not final engine data. Stage directions describe what the player sees or hears; they do not imply a third-person view of Candy.

**Runtime authority (29 December 2026):** The current implementation is `src/story/chapter-1.ts`, with progression rules in `src/story/progression.ts` and route expectations covered by the story tests. This screenplay is not a verbatim export of the runtime. Where dialogue, choices, flags or scene order differ, the runtime is authoritative until the line-by-line reconciliation is complete.

---

## Runtime addition — Tuesday evening (27 December 2026)

The executable Chapter One source now gives Tuesday a short evening transition after either afternoon homecoming route. Candy may help Ajji set the table and stay with the family, sit with Ajja on the veranda, or take quiet time upstairs. Each route is self-contained and converges on Wednesday morning. The quiet option is treated as a valid choice, not a missed scene or relationship penalty. These scenes are a runtime addition; this first-pass screenplay remains a planning reference rather than a verbatim export. See `src/story/chapter-1.ts` and `tests/chapter-one-tuesday-evening.test.mjs`.

## Script conventions

- **[BG]** Background / scene composition.
- **[SFX]** Environmental sound.
- **[PORTRAIT]** Character portrait and expression.
- **[CHOICE]** Player-facing options.
- **[FLAG]** Lightweight continuity state.
- **[CALLBACK]** A later line that depends on an earlier choice.
- Dialogue in quotation marks is spoken aloud. Unquoted first-person lines are Candy's internal narration.
- Choices should change tone, remembered details or later opportunities. They should not all award relationship points.
- If an optional scene is missed, the chapter continues cleanly. No character should behave as though Candy experienced something the player did not see.

## Chapter-level choice map — 28 December 2026

**Editorial target for the consolidated campaign; not a description of the current runtime.** Chapter One should have four central story-choice moments:

1. **Prologue — what Candy is most looking forward to during the extended stay.** This is a motivation lens (unhurried time with Ajja and Ajji, getting to know the neighbourhood as it is now, or experiencing a different everyday rhythm). It must not diagnose his personality or imply a problem at home.
2. **Saturday — which resident-led contribution Candy takes part in.** Choose one of the three distinct tasks (Ananya's saplings, Meera's documentation or Devika's sign-up table). The later contribution/maintenance discussion should flow naturally or be handled through ordinary world interaction, not another sequence of dialogue menus.
3. **Saturday — how Candy supports the group as the work winds down.** One response may shape whether he helps record the rota, listens while residents settle the details, carries the tools or asks a practical follow-up. Preserve the residents' ownership; do not make Candy the organiser.
4. **Sunday evening — what Candy chooses to carry forward from the week.** The closing response frames his current feeling; it must not set a permanent life direction or hide any character arc.

The Friday/Saturday gathering decision remains an explicit opt-in social/activity decision with a fair reconsideration window. It is not counted as a major dialogue/story choice and is not a main-story gate. The Sunday family/solo/home route is likewise an activity decision, not a major dialogue/story choice.

The optional lane WhatsApp invitation remains an explicit opt-in because it is a social commitment. It is not a main-story gate. The two grandparents' deeper house-memory conversations remain optional discoveries and their callbacks must only appear if the relevant conversation was actually seen.

**Dialogue rule:** greetings, routine follow-up questions, ordinary topic changes, and repeated "ask about X" branches should become continuous authored conversation. Do not require Candy to select a response every time someone speaks. Keep ordinary activity and route decisions where they genuinely determine how he spends time (for example, a walk, a shop stop or staying home), but do not disguise those as mandatory story choices. The player must not fear that declining a side conversation will hide the central story.

The four central story-choice moments are implemented: the prologue motivation lens, the Saturday resident-led contribution, the Saturday group-support response as the work winds down, and the Sunday closing reflection. The runtime also retains optional dialogue-topic choices and genuine activity/route decisions; these are not additional central story-choice moments. Continue reviewing routine dialogue menus for low-stakes duplicate prompts, but preserve distinct information, relationship outcomes and player agency. The runtime remains authoritative.

**High-priority menu consolidation — implemented in the current runtime:** the Sunday veranda hub now exposes at most six optional callbacks: three general neighbour callbacks gated by `met-*` flags, one Saturday-community callback gated by `attended-saturday-gathering`, and the two grandparents' house-memory callbacks gated by the exact conversation flags. Each is one-shot and returns to the hub; the three closing responses remain separate. Twelve detailed callbacks are preserved in `docs/CHAPTER-1-DEFERRED-CALLBACK-RESERVE.md` for later ordinary interactions or the People journal. The Saturday task selector now contains only the three actual tasks. Its four non-task follow-ups are also preserved in the reserve document rather than being presented as tasks.

---

**Opening motivation choice:** P01 records one of three reasons Candy is looking forward to the longer stay. It is central story choice #1 in the four-choice Chapter One target, not a fifth choice. It is a light memory lens only; it does not change the route, score a relationship or lock later content. M02 and U04 may acknowledge it naturally.

## Initial state (first-pass illustration)

All flags begin false unless specified otherwise.

```text
stay_motivation = unset
inspected_family_photo = false
met_ananya = false
met_meera = false
met_devika = false
visited_grocery = false
visited_tea_stall = false
stayed_at_tea_stall = false
visited_cafe = false
visited_market = false
visited_green_path = false
noticed_noticeboard = false
helped_at_gathering = false
gathering_contribution = none
sunday_outing = none
memories = []
```

Do not expose these flags to the player. They exist to support authored callbacks.

---



> **Flag note:** The state list above is illustrative first-pass planning, not the exact runtime schema. Do not copy its names or assume it is exhaustive; use the flags and effects in `src/story/chapter-1.ts` and `src/story/progression.ts`.

## Runtime reconciliation index — 29 December 2026

This index maps the first-pass screenplay to the current playable structure. It records important route differences so future edits do not reintroduce continuity errors. It is a navigation aid, **not** a line-by-line replacement of the screenplay below.

**Opening implementation status — updated 29 December 2026:** P01–P03 are now implemented in the new-game runtime. Fresh games begin at `prologue`, continue through `prologue-motivation`, one of three motivation branches, and `prologue-departure`, then enter the existing `arrival` sequence. The road transition described as P04 is folded into the departure text and arrival beat rather than represented by a separate scene key. Exactly one `stay-motivation-*` flag is recorded. Existing saves retain their saved `beatId` (including saves already at `arrival`); they are not reset. The runtime in `src/story/chapter-1.ts` and `src/main.ts` is authoritative; the screenplay below remains a design/reference document, not verbatim runtime dialogue.

| Day | Runtime structure and current behaviour |
|---|---|
| Monday | A fresh game begins with the implemented prologue (`prologue` → `prologue-motivation` → one of three short response branches → `prologue-departure`), then reaches `arrival` in the afternoon. The existing arrival sequence continues through the gate welcome, guest room, kitchen/coffee, veranda conversations and dinner. The two optional family-memory conversations set `asked-ajjas-house-memory` and `asked-ajjis-house-changes`, unlocking their matching Sunday callbacks. Existing saves already at `arrival` continue from their saved scene. The first-pass travel choices, family-photo inspection, distant Ananya cameo and Monday gathering-introduction choice are not current runtime beats. See the detailed crosswalk below. |
| Tuesday | `tuesday-breakfast` offers help, breakfast conversation or leaving a little later; every route still proceeds to the shop. The tea stall is always visited, but Candy may order tea or decline; both choices record the visit, while the regulars' conversation occurs only if he stays. Ananya's garden introduction follows either tea choice, with optional deeper conversation and an opt-in lane WhatsApp invitation. The afternoon homecoming branches to kitchen or veranda. See the detailed crosswalk below. |
| Wednesday | `wednesday-morning` sends Candy along the green path, through the town square and back to the green path, or to ask Ajja for directions. Meera's first encounter occurs on the path and can be accepted, delayed briefly or missed. The evening Meera-specific recap requires `met-meera`; route-neutral walk and quiet responses remain available otherwise. Both branches now converge on one shared bakery conversation; the Meera branch identifies her through Candy's description, while the route-neutral branch does not assume he met her. The later night homecoming uses details shared by the path/square routes and never assumes Candy met Meera. See the detailed crosswalk below. |
| Thursday | `thursday-morning` offers three ways to prepare for the same market errand; every route reaches the market. Reviewing Ajji's list and asking Ajja for directions are optional. The drizzle/awning choice rejoins the shopping route before the Devika folder encounter. The first meeting happens during the market sequence; the later home conversation about returning the folder is optional. Night-time homecoming has its own kitchen/neighbour follow-ups. See the detailed crosswalk below. |
| Friday | `friday-morning` offers reading with Ajja, gardening with Ajji or a solo green-path walk. The optional Ananya introduction is attached to the garden route, not the path. The afternoon noticeboard can be read in detail or glanced at; the evening records accepted/undecided/declined Saturday plans. Night branches to an optional family call or personal time, with distinct Nandini/Amma follow-ups and a route-neutral notebook. See the detailed crosswalk below. |
| Saturday | `saturday-morning` resolves the Friday plan (accepted/undecided/declined), offers a fresh decision or supplies-first route, and always preserves a stay-home choice. The attended route begins at `saturday-arrival` (which records all three principal neighbours as met), moves through a character-led task and a staged ensemble sequence, then branches through contribution/follow-up choices and the tea break. Devika's watering rota is shared as a draft; residents can still confirm or swap days before Monday, so it is not a permanent schedule. The stay-home route has its own domestic morning, afternoon recap and `saturday-home-end`; it never visits the shared corner. Both routes converge on the family dinner and optional garden/neighbour reflections before Sunday. See the detailed crosswalk below for the older S02–S05 material that has been expanded or replaced. |
| Sunday | `sunday-morning` branches to the family lake outing, solo outing or stay-home route. The lake routes can continue to `sunday-lakeside`, detour through optional personal visits, or make the family group call; the home route offers kitchen/radio/rest activities, an optional neighbourhood walk and one shared `sunday-home-call-choice` after any of the three home activities. The Sunday walk's personal visits are available only for neighbours already introduced: each requires its existing `met-*` flag and does not create a first meeting. If Meera's Wednesday introduction was missed, the Saturday gathering introduces her only if Candy attends; otherwise C2-17 or C2-59 provides the later recovery. Ananya's Tuesday and Devika's Thursday introductions are unavoidable on their authored routes. `sunday-evening` is the veranda conversation with flag-gated callbacks, followed by the one-shot `sunday-evening-followup` callback hub and the terminal `sunday-end` night scene. The first-pass U03 passive gate/visual observations, U04 dining-area structure and U05 dusk timing are not literal runtime sequences; see the detailed crosswalk below. |








### Monday scene-by-scene runtime crosswalk — 26 December 2026

The first-pass M01–M05 outline is a compact design sketch. The playable Monday has a longer family arrival sequence, optional household conversations and two distinct veranda conversations.

| First-pass section | Executable runtime | Reconciliation |
|---|---|---|
| M01 — The turn into the lane | `arrival` → `gate` → `grandmother` → `warm-reply` or `tease-reply` → `grandfather` → `road-reply` or `traffic-reply`. | The drive and lane arrival are narrated without a player-facing look/time/ask choice. The first interactive choices begin with how Candy greets Ajji and responds to Ajja's question about the journey. |
| M02 — At the gate | `gate`, `grandmother`, `grandfather` and their reply scenes. | The first-pass welcome is expanded into two short exchanges. Candy can greet Ajji warmly or tease her, then respond to Ajja about the road/traffic. These choices change the tone of the welcome without changing the route. |
| M03 — The guest room | `inside` → `room` → `settle-room` → `arrival-unpack` → `arrival-window`, or `coffee-first` → `arrival-coffee-first` → `arrival-unpack` → `arrival-window`. | The current choice is whether to freshen up before coffee or have coffee first. The room is described through unpacking and noticing its changed details; the first-pass interactive family-photo inspection and `inspected_family_photo` flag are not implemented in this scene. Do not claim Candy inspected or remembered that photograph on Monday. |
| M04 — First look outside | `arrival-kitchen` → help/rest or the optional grandmother-memory branch; `arrival-coffee-chat` → family/town/quiet or the optional grandfather-memory branch; then `veranda-evening` → town-changes/neighbours/quiet. | The first-pass single veranda conversation is split into an afternoon kitchen/coffee sequence and a separate evening veranda choice. The runtime does not introduce Ananya as a visible figure across the road on Monday. The deeper family-memory branches are optional and set `asked-ajjis-house-changes` or `asked-ajjas-house-memory`; the matching Sunday callback options require those flags. |
| M05 — Dinner at home | `dinner` → `dinner-full` or `dinner-more` → `day-end`. | Dinner is an ordinary meal exchange about appetite and household habits. The first-pass question about a residents' activity and `heard_about_gathering` flag are not in the Monday runtime. The Saturday activity is encountered later through the Tuesday passing notice and Friday's interactive noticeboard. |
| End of Monday | `day-end` → Tuesday breakfast. | The runtime closes the day with the house settling and practical care from Ajji, rather than the first-pass generic closing paragraph. The route remains a quiet arrival day; it does not imply Candy has already met neighbours or learned the Saturday plan. |

**Route and continuity guards already present:** `tests/story.test.mjs` checks that the Monday scene graph is reachable and that all Week One transitions remain chronological. The Sunday callback choices in `src/story/chapter-1.ts` require the two Monday family-memory flags, so those specific memories are not surfaced unless the player chose to explore them.

**Remaining reconciliation rule:** The first-pass family-photo inspection, Ananya-at-a-distance cameo and Monday residents' activity discussion are historical design intent, not current Monday runtime. Do not restore them without updating the relevant flags, Sunday callbacks and route tests together.

### Tuesday scene-by-scene runtime crosswalk — 26 December 2026

The first-pass T01–T06 outline has been expanded and two forms of optionality have changed. The current route always completes the short shop errand and visits the tea stall, but Candy can decline a drink and can avoid the regulars' longer exchange.

| First-pass section | Executable runtime | Reconciliation |
|---|---|---|
| T01 — A morning already in progress | `tuesday-breakfast` → `tuesday-breakfast-help`, `tuesday-breakfast-chat` or `tuesday-later` → `tuesday-lane`. | The player can help with the parcel, talk over breakfast or leave a little later. The “later” choice delays departure within the morning; it does not cancel the errand. All routes continue to the provision shop. |
| T02 — The walk to the main road | `tuesday-lane`. | The lane narration mentions the handwritten Saturday notice as passing environmental detail. The first-pass explicit read/keep-walking interaction and `noticed_noticeboard` flag are not present in this runtime beat. The actual interactive noticeboard reading is on Friday at `friday-noticeboard`; do not claim Candy inspected or read it on Tuesday. |
| T03 — The provision shop | `tuesday-shop` → `tuesday-shop-chat` → `tuesday-shop-followup` → `tuesday-tea`. | The shopkeeper recognises Candy from childhood and remembers the family. Candy chooses between two natural replies; the follow-up carries the biscuit-jar memory and the shopkeeper points him towards the tea stall. The first-pass questions about town changes and asking where the tea stall is are not separate runtime choices. |
| T04 — Tea stall | `tuesday-tea` → either `tuesday-regulars` → `tuesday-regulars-chat` → Ananya, or directly to Ananya. | The tea-stall stop is not optional in the current route. Candy can order a less-sweet tea or politely decline; both choices set `visited-tea-stall` because he stopped there. Only ordering leads into the older regulars' conversation and sets the stay/regulars context. Declining skips that exchange. Do not describe the visit as “had tea” or claim Candy heard the regulars if he declined. |
| T05 — Ananya near the gate | `tuesday-ananya` → `tuesday-ananya-open` or `tuesday-ananya-brief` → shared `tuesday-ananya-open` topic menu → optional garden/work/personal conversation → `tuesday-ananya-bye` → `tuesday-ananya-task`. | Ananya is encountered in her garden with a parcel and a small interruption from her day, rather than at the gate with a phone-only greeting. The two introduction replies now converge on one shared follow-up menu; the remembered-introduction route uses `tuesday-ananya-brief` before reaching it. The player may ask about her plants or design work, or let her return to the task. Her lane WhatsApp invitation remains opt-in: only accepting sets `joined-lane-group` and opens `tuesday-ananya-group-joined`. |
| T06 — Back home | `tuesday-end` → `tuesday-homecoming` → `tuesday-homecoming-kitchen` or `tuesday-homecoming-veranda` → Wednesday. | The afternoon homecoming is an added, substantial family scene. Candy can help Ajji sort vegetables or sit with Ajja. The veranda branch lets Ajja tell him about the regulars' long-running road argument; that is Ajja's own local knowledge, not a claim that Candy heard the argument on the declined-tea route. |

**Route and continuity guards already present:** `tests/chapter-one-missed-encounters.test.mjs` checks that both tea choices record the visit, neither grants an Ananya relationship effect, the declined route does not claim Candy heard the regulars, and the lane WhatsApp group requires explicit acceptance. It also checks the accuracy of the tea-stall callback. The source route test confirms all destinations exist and every transition is chronological.

**Remaining reconciliation rule:** The first-pass tea-stall stop is labelled optional, but the current runtime makes the stop itself part of the errand; the choice is whether to order and stay for the regulars. The Tuesday noticeboard is only seen in passing; reserve the actual read-details interaction for Friday.

### Wednesday scene-by-scene runtime crosswalk — 26 December 2026

The first-pass W01–W04 outline places Meera on the veranda and offers a café visit. Neither is the current Wednesday story route. The executable sequence makes the green path the encounter setting and keeps the meeting optional.

| First-pass section | Executable runtime | Reconciliation |
|---|---|---|
| W01 — A sound from outside | `wednesday-morning` → `wednesday-path` or `wednesday-square` (or `wednesday-ask` → path) → `wednesday-meera`. | Meera is not introduced across the road from the grandparents' veranda. The standard first meeting takes place on the green path after the town-route choice. The town-square route deliberately returns to the residential edge and green path before Meera appears; this avoids a location jump. |
| W02 — The day opens up | `wednesday-morning` → path/square exploration → `wednesday-meera`. | The first-pass stay-home/café split is not the current Wednesday chapter structure. The café remains an enterable town destination in the wider game, but it is not a Wednesday story branch. The player instead chooses the green path, town square or asking Ajja for nearby directions. |
| W03 — A small independent beat | `wednesday-meera` → `wednesday-meera-hello`, `wednesday-meera-wait` or `wednesday-meera-missed`. | The first proper encounter is optional. Greeting or waiting leads into Meera's introduction and conversation; choosing to keep walking uses the missed route and does not set `met-meera`. The runtime does not include the first-pass automatic camera-bag departure scene or an Ananya cameo here. |
| Meera's expanded conversation | `wednesday-meera-work` → photography/work follow-ups → optional personal-photo or path-walk scenes → respectful close. | The first-pass three short topic choices have grown into a fuller conversation about client work, personal photography, what she notices and whether Candy should give her space. The personal-photo branch now shows the photograph before Candy reacts to it, and the optional invitation to walk again receives a direct but noncommittal answer. The player's choices shape the depth of the meeting without forcing intimacy or making her miss her work deadline. |
| W04 — Evening at home | `wednesday-afternoon` → `wednesday-evening` → Meera-specific detail, shared-route places recap or quiet response. The two detailed branches converge on `wednesday-evening-bakery` before `wednesday-end`. | The Meera-specific option requires `met-meera`; otherwise Candy can describe the walk or keep the answer general. The bakery invitation is now one shared follow-up instead of repeating the same exchange in both branches. The two recaps use only details shared by the green-path and town-square routes, not watercourse/square details that may not have been seen. |
| Additional night homecoming | `wednesday-homecoming` → optional `wednesday-homecoming-memory` or `wednesday-homecoming-gate` → Thursday. | This later household conversation is an added runtime scene beyond W04. It is grounded in the green strip/path and ordinary home maintenance, and does not imply Candy met Meera if he chose to keep walking. |

**Route and continuity guards already present:** `tests/story.test.mjs` checks that the town-square route returns naturally to the green path before Meera appears. `tests/chapter-one-missed-encounters.test.mjs` checks that the Meera-specific evening recap is hidden when the meeting was missed and that the shared route summary does not claim the watercourse or square was visited. The broader route test confirms all authored scenes remain reachable and every transition stays chronological.

**Remaining reconciliation rule:** The first-pass veranda introduction, Wednesday café branch, automatic camera-bag departure and optional Ananya cameo are not current Wednesday runtime. Do not restore them as extra encounters without reconciling them against Meera's scheduled availability and the missed-meeting recovery rules.

### Thursday scene-by-scene runtime crosswalk — 26 December 2026

The first-pass H01–H05 outline has been restructured. The runtime makes the market errand the day's shared route, while preserving optional preparation, a rain pause, the depth of the Devika conversation and the home follow-ups.

| First-pass section | Executable runtime | Reconciliation |
|---|---|---|
| H01 — An errand into town | `thursday-morning` → `thursday-market`, directly or through `thursday-list` / `thursday-route`. | The current runtime no longer offers the first-pass choice to stay home or go separately later. All three current choices lead to the market; they vary whether Candy leaves immediately, checks Ajji's list or asks Ajja for directions. The screenplay's old stay-home branch is superseded and must not be described as playable. |
| H02 — The market street | `thursday-market` → `thursday-shopping` directly or through `thursday-awning` → `thursday-shopping` → `thursday-market-chat`. | The drizzle pause does not skip the errand. Shopping is completed on both routes before the Devika encounter. The list is already prepared before departure and includes coffee powder, jaggery, mustard seeds and coriander; the smaller jaggery packet is unavailable, and the market conversation explains the mustard-seed stop. |
| H03 — Devika | `thursday-encounter` → `thursday-devika-hello` or `thursday-devika-return` → `thursday-devika-intro` → `thursday-devika-chat`. | The first meeting is now tied to returning Devika's folder after the shopping sequence, not a generic sighting outside a stationery/book shop. Both return approaches lead to the same introduction and record `met-devika`; the deeper work, client-pressure, deadline and boundary conversations are optional branches. The specific folder-return event is remembered separately and should not be fabricated by a later recovery introduction. |
| H04 — The return | `thursday-devika-close` → `thursday-home`. | The runtime's return is the home conversation after the market and first meeting. Candy can tell Saraswathi about the rain/market, mention the folder, or simply hand over the shopping. The folder story is a player choice; do not make the grandparents automatically know about it. |
| H05 — A little context | `thursday-rain-story`, `thursday-devika-story` or `thursday-quiet` → `thursday-end` → `thursday-homecoming` → optional `thursday-homecoming-kitchen` or `thursday-homecoming-neighbour` → Friday. | The first-pass single evening context beat is split between the afternoon response and a later night-time homecoming. The optional kitchen conversation concerns Ajji's dosa-batter routine; the optional neighbour conversation lets Ajja talk about what makes a good neighbour. Both remain ordinary household scenes, not a forced Devika recap. |

**Route and continuity guards already present:** `tests/chapter-one-missed-encounters.test.mjs` checks that the shopping list is prepared before every route to the market and that the rain/awning route completes shopping before the Devika encounter. It also checks that later homecoming does not claim the folder encounter unless Candy chooses to mention it. `tests/story.test.mjs` checks that optional neighbour conversations preserve believable boundaries and that all Week One transitions remain chronological.

**Remaining reconciliation rule:** The first-pass stay-home market route and standalone stationery-shop introduction are not current runtime behaviour. Keep the optionality at the level the runtime actually provides: list/directions, rain pause, depth of the Devika conversation and the home recap.

### Friday scene-by-scene runtime crosswalk — 26 December 2026

The first-pass F01–F04 outline has been expanded and some of its encounter placement has changed. The executable Friday is the authority.

| First-pass section | Executable runtime | Reconciliation |
|---|---|---|
| F01 — A slow morning | `friday-morning` → one of `friday-reading`, `friday-garden` or `friday-path`. | The three morning activities are mutually exclusive. The current reading option is time with Ajja; the garden option is time with Ajji; the walking option is a solo green-path route. The first-pass reading-corner/veranda alternatives are not the current choice labels. |
| F02 — The green path | `friday-path` → `friday-path-pause` → either `friday-path-stay` or `friday-noticeboard`. | The playable path scene is a quiet solo walk with an optional pause. The first-pass Meera/Ananya encounter-selection block is not used on this route; do not spawn either neighbour here. The optional Friday Ananya introduction is instead attached to the garden branch: `friday-garden` → `friday-garden-ananya`, with a choice to ask about her work or let her return to her day. That scene records `met-ananya`. |
| F03 — The notice | `friday-noticeboard` → either `friday-notice-read` → `friday-neighbour-note` → `friday-home`, or a quick-look route directly to `friday-home`. | The noticeboard is an authored afternoon beat with a choice about how closely to read the plan. The current runtime does not use the first-pass optional Srinivasa exchange as a required part of this scene. The notice details and Ananya's plant list appear on the read-details route. |
| F04 — Evening preparation | `friday-home` → `friday-prepare`, `friday-undecided` or `friday-decline` → `friday-end`. | The player records one of `saturday-plan-accepted`, `saturday-plan-undecided` or `saturday-plan-declined`. The accepted route continues through `friday-gloves`; undecided and declined routes keep their own responses. Saturday morning later respects these states while still allowing a change of mind or a supplies-first route. |
| Friday night — family or personal time | `friday-end` → `friday-call-home` or `friday-personal-evening`. | The family route offers a choice among Nandini, Arjun, Amma and Appa. Nandini's call can deepen into the course or sibling-banter/room-tour threads; she is interested in a weekend course but has not enrolled, preserving the later Chapter Two callback where she is still deciding. Amma's call can deepen into her own routine or the guest-room memories. Arjun and Appa have shorter distinct conversations; Arjun's two possible closing responses now receive distinct follow-up replies before Saturday. The personal route offers the notebook or veranda; the notebook uses only household moments available regardless of missed shop and neighbour encounters. All routes continue to Saturday morning. |

**Route and continuity guards already present:** `tests/story.test.mjs` checks that Friday's mutually exclusive morning choices do not create a false shared recap, that the optional Ananya garden introduction records `met-ananya`, and that the notebook remains truthful across missed introductions. It also checks the distinct optional family follow-ups. `tests/chapter-one-missed-encounters.test.mjs` checks the notebook's route-neutral content.

**Remaining reconciliation rule:** The first-pass F02 optional Meera/Ananya encounter picker is superseded. Do not restore it to the Friday path; Meera's first Week One encounter is on Wednesday, while Friday's optional Ananya introduction is reached through the garden activity.

### Saturday scene-by-scene runtime crosswalk — 26 December 2026

The first-pass S01–S05 sequence is an outline, not a literal description of the current playable Saturday. The runtime has two distinct routes that later converge at the grandparents' dinner.

| First-pass section | Executable runtime | Reconciliation |
|---|---|---|
| S01 — Morning at the shared corner | Plan and arrival: `saturday-morning` → one of `saturday-arrival-accepted`, `saturday-arrival-undecided`, `saturday-arrival-reconsidered` or `saturday-supplies` → `saturday-arrival`. | The Friday plan is respected but not binding: Candy can confirm, decide after leaving it open, change his mind after declining, or join after helping Ajji pack. The stay-home option remains available. Entering `saturday-arrival` records `met-ananya`, `met-meera`, `met-devika` and `attended-saturday-gathering`; do not award those flags on the stay-home route. |
| S02 — Choose a task | `saturday-task-choice` contains exactly three options: Ananya's sapling task, Meera's photography task or Devika's sign-up-table task. | The old path-clearing / planting / water-supplies list is not the current choice set. Four non-task follow-ups have been removed from this selector and preserved in `docs/CHAPTER-1-DEFERRED-CALLBACK-RESERVE.md` for later ordinary interactions or the People journal. The selected task records the corresponding Saturday contribution flag, memory and relationship effect. |
| S03 — The neighbours together | `saturday-team` → `saturday-team-ananya` → `saturday-team-meera` → `saturday-team-devika` → `saturday-team-choice`. | The first-pass single ensemble exchange has expanded into a staged sequence. It shows the three neighbours' existing familiarity, different responsibilities and ordinary disagreements without making Candy the centre of every exchange. Optional personal conversations after the initial task return to this shared sequence. |
| Additional contribution / maintenance beat | `saturday-team-choice` → one of `saturday-team-rota`, `saturday-team-listen`, `saturday-team-tools` or `saturday-team-maintenance` and its character-specific response. | These are a second, distinct support-role choice, not a replacement for the initial task. The selected response records its own flag/memory. The Sunday veranda surfaces one general community callback only if Candy attended, rather than a separate prompt for every contribution. |
| S04 — Tea after the work | `saturday-tea` → `saturday-chat` → `saturday-chat-meera` → `saturday-chat-devika`, or `saturday-quiet`. | Tea is an explicit social/quiet choice. The group route has short sequential exchanges; the quiet route lets Candy observe without forcing another conversation. Both proceed to the attended evening close. |
| S05 — After the gathering | Attended: `saturday-end`. Stay-home: `saturday-home` → one of the kitchen/tools/quiet domestic scenes → `saturday-home-later` → one of three grandparents' afternoon recaps → `saturday-home-end`. | The stay-home route is not a shortened version of the shared-corner scene. It does not send Candy outside or imply that he attended. The attended and stay-home routes converge only at `saturday-evening-home`, followed by `saturday-evening-home-reflection` and an optional family-garden or neighbour-contribution follow-up before `sunday-morning`. |
| Family dinner and reflection | `saturday-evening-home` → `saturday-evening-home-reflection` → `saturday-evening-garden` or `saturday-evening-neighbours` → `sunday-morning`. | Ajja and Ajji supply broad details about the morning for either route. The neighbour follow-up asks what each person contributed rather than repeating the setup. Sunday offers one general community callback only if Candy attended; detailed contribution-specific callbacks are deferred for later ordinary interactions or the People journal. |

**Route and continuity guards already present:** `tests/chapter-one-missed-encounters.test.mjs` checks that stay-home routes remain home, the dinner reflection is accurate when Candy missed all three introductions, the task selector contains only the three actual tasks, and the community callback requires attendance. `tests/story.test.mjs` checks Saturday contribution outcomes, route reachability and that all Week One transitions remain chronological.

**Remaining reconciliation rule:** The first-pass S02 task list and compressed S03/S04/S05 sequence are historical design intent. Do not reintroduce path-clearing, a generic water-supplies task, or a single forced all-character tea conversation without first reconciling against the executable graph.

### Sunday scene-by-scene runtime crosswalk — updated 27 December 2026

The first-pass U01–U05 outline remains useful as an intent record, but the playable Sunday is a larger branching sequence. The following mapping is the current implementation authority.

| First-pass section | Executable runtime | Reconciliation |
|---|---|---|
| U01 — Sunday morning | `sunday-morning` | The opening invitation is Saraswathi's, with three explicit choices: go with Srinivasa and Saraswathi, go alone, or stay home. The choice is not stored as a required `sunday_outing` flag; the route itself carries the selection. |
| U02 — The lake or riverside | Family: `sunday-family` → `sunday-family-chat` → one of `sunday-family-changes`, `sunday-family-tea` or `sunday-family-listen` → `sunday-lakeside`. Solo: `sunday-solo` → `sunday-solo-stop` → an optional observation branch → `sunday-lakeside`. | The family route contains a longer conversation about the grandparents' old Sunday routines; the solo route has its own quieter observations. The two routes are distinct before they converge at the lake scene. Do not replace these with one generic outing dialogue. |
| U03 — A familiar return | `sunday-lakeside` → direct evening, `sunday-neighbour-walk`, or `sunday-family-video-call`. The home route begins at `sunday-home`; kitchen, radio and rest activities converge on one shared `sunday-home-call-choice` before the call or evening. | The first-pass description of automatically seeing a neighbour at a gate or noticing their belongings is superseded by an explicit optional afternoon detour. The player may visit Ananya at her garden, Meera at her studio, and Devika at the tea stall. These introductions remain available if the corresponding earlier meeting was missed; the chosen visit records the matching `met-*` flag and memory. Each visit has its own personal follow-up and returns to the Sunday evening conversation. Do not imply that all three are automatically encountered. |
| U04 — The week in conversation | `sunday-evening` and `sunday-evening-followup` share the veranda callback menu. The home-route family-call prompt is shared across its three activity branches, so the same decision is not repeated after each activity. Six optional callbacks are available at most: Ananya, Meera, Devika, the attended Saturday gathering, Ajja's house memory and Ajji's guest-room memory. Each is gated by the relevant meeting/attendance/conversation flag, consumed once and returns to the follow-up hub. The three closing choices remain available and lead through `sunday-close-people`, `sunday-close-quiet` or `sunday-close-town` to `sunday-end`. | The runtime conversation is on the veranda in the evening, not a fixed dining-area recap. The detailed callbacks removed from the hub are preserved in `docs/CHAPTER-1-DEFERRED-CALLBACK-RESERVE.md` for later ordinary interactions or the People journal. The optional family group call remains a separate multi-scene sequence (`sunday-family-video-call` through `sunday-family-call-close`) and returns to `sunday-evening`; it is not a mandatory checklist at dinner. |
| U05 — Closing image | `sunday-end` | The actual terminal scene is timestamped Sunday night and closes Chapter One before daily-life mode unlocks. The first-pass dusk description is a visual-tone reference, not the runtime's exact time or prose. |

**Route and continuity guards already present:** `tests/story.test.mjs` checks the family/solo lake distinction, Sunday personal follow-ups, the three-task Saturday selector, the attendance-gated community callback, Sunday home activities and route accessibility. `tests/chapter-one-sunday-callbacks.test.mjs` checks all six one-shot callbacks, multiple selections before closing and the three persistent closing choices. `tests/chapter-one-missed-encounters.test.mjs` checks all three Sunday first-meeting recovery visits, their recorded meeting flags/memories, and access to the group call from the home, lake and neighbour routes.

**Remaining reconciliation rule:** Do not copy the original U03 gate-visibility bullets or U04 dinner dialogue into runtime as if they were still active. If the screenplay is later rewritten as a clean production script, use the scene map above as the source structure and retain the first-pass paragraphs only as historical design intent.

**Verified runtime metrics (26 December 2026):** 263 authored beats; 23,526 all-branch words; 5,420 shortest-route words; 10,849 longest-route words. These are generated content metrics, not estimated playtime. GitHub Actions run [#51979093350](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51979093350) passed 265 tests, story/relationship validation, TypeScript checking and the production build.

**Seven-day crosswalk audit — historical count:** Monday–Sunday have scene-by-scene route crosswalks. The earlier 26 December reference check counted 264 runtime scene keys; the current source contains 260 after the prologue, callback/menu and Wednesday recap changes. The old count is historical, not a current source count. The Sunday crosswalk now records the one-shot follow-up hub. The crosswalk is a navigation aid, not a playtest or a line-by-line dialogue audit; a fresh scene-by-scene reference reconciliation remains part of the current editorial pass.

**Still outstanding:** The route-level crosswalk does not certify dialogue line by line, stage directions, Kannada-English naturalness, character knowledge, optional-scene pacing or every callback's narrative accuracy. Continue those editorial passes against the current runtime. Do not copy first-pass text into the engine without checking the runtime.

# PROLOGUE — BEFORE THE STAY

**Status:** P01–P03 are implemented in the new-game runtime. The prose in this section is a screenplay reference, not a verbatim copy of the player-facing runtime dialogue; `src/story/chapter-1.ts` is authoritative. Romanised Kannada in the runtime follows `docs/KANNADA-ENGLISH-VOICE-GUIDE.md`. The separate P04 road transition is folded into `prologue-departure` and `arrival`.
**Placement:** Immediately before Monday's existing `arrival` beat.  
**Purpose:** Give the player a reason to care about this arrival before the game asks them to meet the neighbourhood.

### Dramatic premise

The grandparents have invited Candy to stay for a longer stretch than his usual occasional visits. The invitation was discussed in advance; Candy has chosen to accept. His immediate family is supportive, and the arrangement is ordinary and flexible rather than a response to a crisis. Candy is twenty and knows his grandparents, but most of his memories of the house come from shorter visits when he was younger. This time he will share their routines instead of passing through them.

The prologue should make this clear through a small, specific family moment rather than a block of explanatory narration. It must not invent a reason such as being expelled from home, financial difficulty, family conflict, an academic or career break, illness, or a romantic situation. No one is sending Candy away. He is choosing to go.

### Proposed playable beat sequence

| Beat | Dramatic job | Player-facing interaction |
|---|---|---|
| P01 — The plan is real | Establish that the invitation and longer stay were discussed before departure. Convey several weeks / an extended stay without fixing a return date. | One major motivation choice: unhurried time with Ajja and Ajji; getting to know the neighbourhood as it is now; or experiencing a different everyday rhythm. These are motivation lenses, not personality labels. |
| P02 — Family shorthand | Show that Amma and Nandini know about the plan and support it. The interaction should feel like an existing family relationship, not a permission scene. | Flowing family exchange; no additional player prompt or menu. |
| P03 — Leaving | Make departure feel like the beginning of a chosen stay, not a dramatic escape. A practical detail and familiar family remark carry the scene. | No additional choice. The quiet farewell is valid and has no relationship penalty. |
| P04 — The road | Transition into the existing M01 arrival scene. The road and lane observations carry the context that Candy is returning to a familiar place for a different kind of visit. | No extra menu. Let the established sensory arrival breathe. |

### Motivation continuity

Record only the selected motivation if a later scene can pay it off naturally. The choice must not become a hidden personality diagnosis or lock Candy into a single emotional interpretation. It can colour a later first-week reflection, but all three routes must remain compatible with the same events and relationships.

The family interaction should use the established Amma/Nandini relationship voices. Avoid duplicating the daily family check-in messages, direct calls, or multi-week family arcs already present from Day One. If the eventual presentation cannot support an in-person family scene cleanly, use a concise pre-departure message exchange instead; do not invent a new messaging feature or a new character.

### Arrival and first conversation redesign

The current runtime's `arrival` → `gate` → `grandmother` → `grandfather` sequence remains the implementation reference until revised. In the consolidated screenplay, revise its dramatic function as follows:

- **Arrival:** Keep the road, lane, pressure cooker and familiar gate details. Add the contrast between a short childhood visit and arriving to join the household's ordinary weeks.
- **Ajji:** Her welcome should reveal that she has prepared for a longer stay and knows Candy's habits. Care comes through a practical detail, not a generic greeting followed by repeated questions about tiredness or hunger.
- **Ajja:** His first exchange should carry their established dry, affectionate familiarity. Replace the two near-identical traffic answers with choices that lead to genuinely different subjects or remembered details.
- **Guest room:** Show one thoughtful adjustment for a longer stay and one detail that has changed since Candy last spent meaningful time there. Avoid describing the room as if it were a hotel.
- **First afternoon:** Preserve the existing help/rest and kitchen/veranda material where it contributes new information. Remove redundant choices whose only difference is whether coffee or unpacking happens first, unless the choice produces a distinct scene or callback.

### Opening choice quality bar

A choice in the first ten minutes should reveal motivation, memory, curiosity, a boundary, or a relationship dynamic. It should change what the next character says or what Candy learns. Two phrasings that lead to the same generic response are not meaningful branches.

The player is not required to be instantly sociable. Quietness, curiosity, warmth and teasing are all valid ways to arrive; none should be framed as the correct or more rewarding personality.

### Consolidation and implementation boundary

The prologue is now implemented for fresh games. Runtime scene keys are `prologue`, `prologue-motivation`, the three `prologue-motivation-*` response branches and `prologue-departure`; the three choice effects record exactly one `stay-motivation-*` flag before converging on `arrival`. The immediate branch dialogue is the current payoff. No later conditional callback currently reads these motivation flags; the older callback sketch below is a future design note, not an implemented scene. Existing saves retain their saved scene and are not forced back through the prologue.

## Integrated prologue — P01 to P03 — 29 December 2026

**Status:** Integrated into the new-game story entry. Existing saves that already begin at `arrival` are not reset.  
**Time:** Monday 8 June 2026, morning.  
**Location:** Candy's family home, then the road towards the grandparents' town.  
**Characters:** Candy, Amma (Lakshmi), Nandini.  
**Purpose:** Establish why Candy agreed to stay for several weeks and preserve one small motivation memory for later family callbacks. The choice is a framing lens, not a personality diagnosis, relationship score or route gate.

### P01 — The plan is real

The house is already moving through its morning. A bag sits open near the bed. I check the side pocket again. The charger is there, along with the book I keep saying I will read when I have time. This time I have packed for more than a weekend.

The invitation came a few weeks ago. Ajja asked whether I would stay for a longer stretch, not just arrive for a meal and leave again after a couple of days. He and Ajji wanted me around for some ordinary weeks. They had their own routines and did not need me to look after anything. They simply wanted me there. We talked it through at home, and I said yes.

**AMMA:** Your Ajji has cleared a drawer. You can leave some things there instead of keeping everything in your bag.

**CANDY:** She didn't have to do that.

**AMMA:** Gottu. She wanted to. And your Ajja has already told me he is not planning your days for you. So don't arrive thinking you have to make yourself useful every minute.

I smile. That sounds like him: offering freedom while quietly preparing three suggestions for what I should see first.

### P02 — What I am looking forward to

Nandini moves one of her papers so the bag can pass without catching the table. She looks at me.

**NANDINI:** A few weeks is long enough to learn the house again. So what are you actually looking forward to?

**CHOICE — What has been on Candy's mind about the stay?**

1. **Having unhurried time with Ajja and Ajji.**  
   **CANDY:** I want to be there for the ordinary parts. Not just the meal, the stories everyone saves for a visit, and then the goodbye.  
   **AMMA:** They'll like that. Your Ajja may pretend he has no time, but he'll make room for you.  
   **Continuity flag:** `stay-motivation-grandparents`.

2. **Getting to know the neighbourhood as it is now.**  
   **CANDY:** I remember the lane and a few places, but mostly from being driven around when I was younger. I want to see what it is like when I can walk through it myself.  
   **NANDINI:** You'll recognise some things and miss others. Let the place introduce itself properly.  
   **Continuity flag:** `stay-motivation-neighbourhood`.

3. **Experiencing a different everyday rhythm for a while.**  
   **CANDY:** I want to see what a few ordinary weeks feel like somewhere else. I don't want every day of the stay planned before I arrive.  
   **AMMA:** Then don't plan every day. You have time to settle in.  
   **Continuity flag:** `stay-motivation-rhythm`.

The three answers lead to the same departure. They establish what Candy is quietly hoping to find; none is treated as more mature, sociable or rewarding than another. Exactly one flag is recorded.

### P03 — Leaving

Amma checks that the water bottle is upright, then steps back. Nandini stays by the doorway, already half-turned towards the thing she was doing before I interrupted her.

**AMMA:** Message when you reach. Not every ten minutes. Just when you get there.

**CANDY:** I will.

**NANDINI:** Try not to decide what the whole town is like before you've had breakfast there.

**CANDY:** I'll try to wait until lunch.

She laughs. Amma shakes her head, but she is smiling too.

I get into the car. No one is watching as if I am leaving for the last time. The house will carry on with its morning, and I will be back after this stay. The difference is that I am not counting the days until the return journey before the first one has even begun.

The road out of Bengaluru opens ahead of us. The town grows quieter as the car leaves the busier road. I recognise the turn before the driver signals.

**Transition:** Continue into M01 — The turn into the lane. The existing arrival scene and its arrival cutscene remain unchanged.

**Runtime note:** New games begin at `prologue`; the existing `arrival` beat remains the town-entry scene so the established arrival cutscene still plays at the correct moment. Existing saves already at `arrival` continue without replaying the prologue.


# MONDAY — ARRIVAL

## M01 — The turn into the lane

**Time:** Late afternoon.  
**Location:** Town road → residential lane.  
**Characters:** Candy, driver optional (not required to be shown).

[BG] View through the car window. The town road is active without being congested: a bus pulling away, scooters passing a fruit cart, shop fronts beneath awnings. The car turns onto a quieter residential road. Traffic recedes; leaves move overhead.

I remember this road being narrower. Or maybe I was smaller.

The houses appear between trees and compound walls. Some details are familiar, others have changed enough that I cannot match them to the memory straight away. A pressure cooker whistles somewhere behind a gate. A dog barks once and settles.

On the earlier visits, this was the point where I started thinking about the return journey. This time the bag is beside me because I will be waking up here tomorrow, and the day after that, and the day after that.

The car slows outside the grandparents' home.

## M02 — At the gate

**Time:** Late afternoon.  
**Location:** Grandparents' house, front gate.  
**Characters:** Srinivasa, Saraswathi.

[BG] A lived-in family home: shaded veranda, mature plants, a weathered gate and signs of ordinary use. Avoid a luxury-showroom appearance.

The gate opens before I can reach for the latch.

[PORTRAIT: Srinivasa — reserved smile]

**SRINIVASA:** There he is. You brought enough luggage for a season.

[PORTRAIT: Saraswathi — bright, affectionate]

**SARASWATHI:** Ayyo, avananna olage baralu bidi. Baa, olage baa. (Let him come inside first. Come in.)

**CANDY:** It's good to see you both.

**SARASWATHI:** Namgoo khushi kano. Ee sala swalpa dina irtiyalla? (We're happy too. You'll stay for a while this time, won't you?)

**CANDY:** That's the plan.

**SRINIVASA:** Your grandmother has already decided where everything should go.

**SARASWATHI:** I cleared a cupboard. That is not the same as deciding where everything goes.

**SRINIVASA:** It is the beginning.

She gives him a look. He steps aside to let me through the gate.

**CANDY:** I remember this gate being taller.

**SRINIVASA:** You were shorter.

**CANDY:** I was waiting for a more interesting explanation.

**SRINIVASA:** You'll have to stay longer for one.

A small, familiar argument begins and ends without either of them trying to win. I am not being welcomed like a stranger, but they are not pretending I know every part of their current life either.

**[FUTURE CALLBACK SKETCH — NOT IMPLEMENTED IN THE CURRENT RUNTIME]**
- **If `stay-motivation-grandparents` is later used:** Saraswathi could say there is no need to plan every evening with them; sitting together while the house carries on is enough.
- **If `stay-motivation-neighbourhood` is later used:** Srinivasa could say he will point out the main road and the nearest shop, but the rest of the neighbourhood can introduce itself in its own time.
- **If `stay-motivation-rhythm` is later used:** Saraswathi could say the house has its own pace and Candy does not need to learn it all on the first day.

These lines are retained as future callback material only. The current runtime records one motivation flag and pays off the choice in the immediate prologue branch; no later scene currently reads these flags.

**SARASWATHI:** Baa, modalu olage baa. Daariyalli nintukonde maatadabeda. (Come inside first. Don't stand talking in the lane.)

## M03 — The guest room

**Time:** Early evening.  
**Location:** Guest bedroom.  
**Characters:** Saraswathi, Srinivasa briefly.

[BG] A comfortable room with a desk, cupboard and window facing the garden. Clean bedding is ready, but the room does not look preserved like a hotel. A few older objects remain among the practical things.

Saraswathi opens the cupboard. There are empty hangers and a cleared drawer. A laundry basket sits beside it, and the desk has been moved closer to the window.

**SARASWATHI:** I cleared this drawer for you. Use it. Don't keep living out of the bag for three weeks.

**CANDY:** You didn't have to do all that.

**SARASWATHI:** Gottu kano. Maadbeku ansittu, ashte. (I know. I wanted to, that's all.)

She places a bottle of water on the desk and points out the extra blanket. The room has been prepared for someone who will be here long enough to need ordinary space, not just a bed for the night.

**SARASWATHI:** Freshen up. We'll eat later. No need to unpack everything today. The cupboard isn't going anywhere.

She leaves the door partly open.

[INTERACTION — optional object inspection]
- **Old family photograph:** A younger version of the grandparents stands beside Candy's parents at a family gathering. Candy is small enough to be carried.  
  **CANDY:** I recognise the day only because of the shirt I was wearing. I remember almost nothing else.  
  [FLAG] `inspected_family_photo = true`  
  [MEMORY] `memory_family_photo`
- **Desk and window:** The desk has been moved closer to the window. The garden outside is fuller than Candy remembers.  
  **CANDY:** Someone has made room for me without making the room feel like it was waiting untouched.

## M04 — First look outside

**Time:** Early evening.  
**Location:** Front veranda.  
**Characters:** Srinivasa.

[BG] Warm evening light. The lane is quieter now. A scooter passes and a gate clicks shut farther down the road.

Srinivasa sits with a newspaper folded beside him.

**SRINIVASA:** Baa, illi kootko. Horage belaku chennagide. (Come, sit here. The light is nice outside.)

**CANDY:** You still sit here most evenings?

**SRINIVASA:** Most evenings. Unless it rains sideways.

He gestures towards the lane. The tree near the corner has grown over the low wall. The bakery he remembers is gone; another shop has taken its place farther down the road. The school road is busier now, but this stretch still becomes quiet after the evening traffic passes.

**CANDY:** I remember that tree.

**SRINIVASA:** You remember climbing the low wall and getting scolded. The tree was already here.

**CANDY:** I remember being told not to climb it.

**SRINIVASA:** Several times.

He folds the newspaper and tells me the provision shop is still near the main road. There is a tea stall beside the junction. The narrow road behind it is not the road I want if I am walking back here.

**CANDY:** I might have a look around tomorrow.

**SRINIVASA:** Sari. Onde madhyaanadalli idee ooru kalitubidabeku anta horadabeda. (All right. Don't set out thinking you'll learn the whole town in one afternoon.)

He returns to the newspaper. I sit beside him. The silence is comfortable, but it is not the silence of a place I have already learned. I am beginning to notice what I do not know.

## M05 — Dinner at home

**Time:** Night.  
**Location:** Dining area.  
**Characters:** Srinivasa, Saraswathi.

[SFX] Ceiling fan, plates, distant television from another house.

**SARASWATHI:** Innu swalpa haakala? Tago, tago. (Shall I serve you a little more? Go on.)

**CANDY:** There's still food on my plate.

**SARASWATHI:** Then finish that first.

**SRINIVASA:** Avala jote maatadi geloke aagalla. (You can't win an argument with her.)

**SARASWATHI:** You can serve yourself.

**SRINIVASA:** I have. For forty years.

The conversation moves through the ordinary things: the journey, the room, whether the cupboard has enough space, whether I need anything from town. I say I may walk around tomorrow.

**SRINIVASA:** The provision shop is easy to find. There's a tea stall beside the junction. If you reach the old bus stop, you've gone too far.

**SARASWATHI:** And take your phone. Not because you'll get lost. Because your mother will ask me whether you took it.

**CANDY:** She can ask me.

**SARASWATHI:** She will ask me.

Ajja mentions that people have been talking about a small residents' activity on Saturday. It is not a formal event, and nobody is expecting me to attend. If I am interested, I can decide when the day comes.

**SRINIVASA:** People are still discussing what they want to do. You'll hear more if you feel like going.

**CANDY:** All right. I'll see how the week goes.

Nobody treats that as a promise or a refusal. Dinner continues. The house settles slowly afterwards: a tap runs somewhere in the back, a television murmurs behind a closed door, and Ajji puts away the last of the dishes.

I know this house from visits. I know where the veranda is, which room is mine tonight, and how Ajja sounds when he is pretending not to be amused.

Tomorrow I will wake up here. That is a different kind of knowing.

[END DAY]

---

# TUESDAY — FAMILIAR STREETS, UNFAMILIAR FACES

## T01 — A morning already in progress

**Time:** Morning  
**Location:** Grandparents' house, dining area  
**Characters:** Saraswathi, Srinivasa

[BG] Morning light. The house is already awake. Saraswathi is moving between the kitchen and dining area; Srinivasa reads the newspaper.

**Saraswathi:** "Eddiya? Baa, tindi tinnu." (You're up? Come, have breakfast.)

**Candy:** "Looks like it."

**Srinivasa:** "Ivattu soorya pashchimadalli udayisidaaneno." (Looks like the sun rose in the west today.)

**Candy:** "Good morning to you too."

**Saraswathi:** "I need a few things from the shop. If you're going out, you can pick them up."

She names two ordinary items from the pantry. Keep the list short and practical.

**Candy:** "Sure."

**Saraswathi:** "Baredu kodtini. Hasivaadaaga ninna nenapina mele nambike idoke aagalla." (I'll write it down. Can't trust your memory when you're hungry.)

**Srinivasa:** "He gets that from your side."

**Saraswathi:** "Eat your breakfast."

[CHOICE]
1. **Take the shopping list.**  
   [FLAG] grocery_errand = true
2. **Offer to go even without the list.**  
   **Saraswathi:** "I'll write it anyway. I know how this works."
   [FLAG] grocery_errand = true
3. **Say you'll go later.**  
   **Saraswathi:** "All right. No rush. Just tell me before you leave."
   [FLAG] grocery_errand = deferred

## T02 — The walk to the main road

**Time:** Late morning  
**Location:** Residential lane → town-road entrance

[BG] The lane in daylight. A person sweeps a front step. A delivery rider checks an address. The shared corner has a broad tree, a bench and a noticeboard with old paper notices.

Candy passes the noticeboard.

[CHOICE]
1. **Read the noticeboard.**
   - A faded tuition notice, a local blood-donation camp poster and a handwritten note about Saturday's residents' activity.
   - Candy: *Most of it has been here long enough to fade. The handwritten note looks recent.*
   - [FLAG] noticed_noticeboard = true
2. **Keep walking.**
   - Candy: *I'll look properly another time.*

## T03 — The provision shop

**Time:** Late morning  
**Location:** Provision shop  
**Characters:** Shopkeeper, one customer optional

[BG] A modest neighbourhood shop. Shelves are practical and slightly crowded. Crates sit near the entrance. A small fan turns overhead.

**Shopkeeper:** "Yes?"

**Candy:** "I need these, please."

Candy gives the list.

The shopkeeper gathers the items, then looks up.

**Shopkeeper:** "Rao house?"

**Candy:** "Yes. My grandparents are Srinivasa and Saraswathi."

**Shopkeeper:** "Oho, avara mommagana? Chikkavaniddaga illi bartidde alva?" (Oh, their grandson? You used to come here when you were little, right?)

**Candy:** "I think so. I don't remember the shop very well."

**Shopkeeper:** "Aaga biscuit dabbigale ninna kannige beelthiddavu!" (Back then, you only had eyes for the biscuit jars!)

**Candy:** "That sounds believable."

**Shopkeeper:** "Your grandfather still comes on Fridays. He checks the price of everything even when he already knows it."

**Candy:** "That also sounds believable."

[CHOICE]
1. **Ask whether anything nearby has changed.**
   - **Shopkeeper:** "The road has become busier. The old bakery closed. New café opened near the pharmacy. Otherwise, same people, new paint."
   - [FLAG] asked_shopkeeper_about_town = true
2. **Ask where the tea stall is.**
   - **Shopkeeper:** "Just down the junction. You'll hear the kettle before you see the sign."
3. **Keep it brief and pay.**
   - **Shopkeeper:** "Give my regards to your grandmother."

[FLAG] visited_grocery = true  
[MEMORY] memory_shopkeeper_recognised_family

## T04 — Tea stall (optional)

**Time:** Late morning  
**Location:** Tea stall  
**Characters:** Tea-stall owner, Shankar (retired bus conductor), Basavaraj (auto-rickshaw driver)

[BG] A small roadside tea stall with a few stools, a kettle, steel tumblers and a newspaper folded on the counter. Not a tourist café.

[SFX] Kettle hiss, cups touching the counter, passing scooters.

Shankar, a retired bus conductor, and Basavaraj, an auto-rickshaw driver, are talking in Kannada. Their tone is animated but friendly. Shankar's comments tend towards routes and old notices; Basavaraj brings the practical perspective of someone who spends his working day on the road.

**Shankar:** "Avanu matte ade maatu shuru maadiddane."  
*(He's started on the same thing again.)*

**Basavaraj:** "Ninu kelodanne nilisu."  
*(Then stop listening to him.)*

They laugh. The owner notices Candy waiting.

**Tea-stall owner:** "Chaha beka? Sakkare kadimeya, jaastiya?" (Tea? Less sugar or more?)

**Candy:** "Howdu, ondu chaha kodi. Sakkare swalpa kadime." (Yes, one tea please. A little less sugar.)

**Tea-stall owner:** "First time here?"

**Candy:** "I've been in town before. Just haven't been around much recently."

**Tea-stall owner:** "Rao avara maneyavara?" (Are you from the Rao household?)

**Candy:** "Yes."

**Tea-stall owner:** "Then you'll be here again."

**Candy:** "Is that a prediction?"

**Tea-stall owner:** "No. Your grandfather comes here."

The regulars glance over.

**Shankar:** "Srinivasara maneya hudugana?" (The boy from Srinivasa's house?)

**Basavaraj:** "Howdu, haage kaantane." (Yes, looks like him.)

The owner gives a small nod toward them.

**Tea-stall owner:** "They're asking if you're from Srinivasa's house."

**Candy:** "Howdu, avara mommaga nanu." (Yes, I'm their grandson.)

**Shankar:** "Adbhuta. Manege namma namaskaara helappa." (Good. Give our regards to the family.)

**Candy:** "I will."

The tea arrives.

[CHOICE]
1. **Stay for a few minutes.**
   - The regulars drift back into their argument about a local road repair. Candy can listen without being required to join.
   - **Basavaraj:** "Namma kaaladalli ee raste..."  
     *(In our time, this road...)*
   - **Shankar:** "Ninna kaaladalli ellavoo chennagittu ante!"  
     *(According to you, everything was better in your time!)*
   - Candy: *They seem to have had this argument before. Probably many times.*
   - [FLAG] stayed_at_tea_stall = true
2. **Thank the owner and head back.**
   - **Tea-stall owner:** "Raste daatuvaaga hushaaru. Aa tiruvinalli gaadigalu joraagi bartave." (Be careful crossing. Vehicles come fast around that bend.)
   - [FLAG] stayed_at_tea_stall = false

[FLAG] visited_tea_stall = true  
[MEMORY] memory_first_tea_stall

## T05 — Ananya near the gate

**Time:** Early afternoon  
**Location:** Residential lane, near Ananya's house  
**Characters:** Ananya

[BG] A warm, well-kept garden. A few children's things are visible near the veranda, but no children need to appear in this first encounter. Ananya is carrying a small parcel and checking something on her phone.

Candy approaches the gate. Ananya looks up.

[PORTRAIT: Ananya — friendly, slightly occupied]

**Ananya:** "Hi! Ninu Srinivasa uncle avara mommaga alva?" (Hi! You're Srinivasa uncle's grandson, right?)

**Candy:** "Yeah. Candy."

**Ananya:** "Candy?"

**Candy:** "It's what everyone calls me."

**Ananya:** "Nanu Ananya. Sariyaagi parichaya aagirallilla. Hinde omme nodida nenapu—aga ninu tumba chikkavanidde." (I'm Ananya. We haven't properly met. I think I saw you once when you were much younger.)

**Candy:** "That was probably a while ago."

**Ananya:** "A few years, yes. Welcome back."

**Candy:** "Thanks."

She shifts the parcel to her other hand. Her phone lights up.

**Ananya:** "Sorry, swalpa kelasadalli iddini. Ninu aaraamagi hondikolluttiddiya?" (Sorry, I'm in the middle of something. Are you settling in all right?)

[CHOICE]
1. **"Still getting used to the place."**
   - **Ananya:** "That takes a day or two. The lane hasn't changed as much as the town road."
   - **Candy:** "I noticed the road."
   - **Ananya:** "Everyone notices the road. Nobody enjoys it."
2. **"Pretty well. It's nice being here."**
   - **Ananya:** "Good. Your grandparents will be happy to have you around."
3. **"I barely remember the neighbourhood."**
   - **Ananya:** "Then you'll have to look at it properly this time. It's quieter than the main road, at least."

Her phone lights again.

**Ananya:** "Ee phone tagolbeku. Matte sigona, Candy. Chennagiru." (I should take this call. See you around, Candy. Take care.)

**Candy:** "Sure. See you."

She gives a brief wave and goes inside. The interaction ends naturally; do not hold the player in place for a longer conversation.

[FLAG] met_ananya = true  
[MEMORY] memory_first_ananya_meeting

## T06 — Back home

**Time:** Afternoon  
**Location:** Grandparents' house, kitchen/dining area  
**Characters:** Saraswathi

**Saraswathi:** "You found the shop?"

**Candy:** "Yeah. The shopkeeper recognised the family."

**Saraswathi:** "Of course he did. Your grandfather has been going there for years."

**Candy:** "I also stopped at the tea stall."

If visited:
- **Saraswathi:** "The one near the junction?"
- **Candy:** "That's the one."
- **Saraswathi:** "They know everyone there. Your grandfather will ask whether you liked the tea."

If not visited:
- **Saraswathi:** "You can try it another day. No need to do everything at once."

If Ananya met:
- **Saraswathi:** "Did you see Ananya?"
- **Candy:** "I ran into her near the gate."
- **Saraswathi:** "She is usually busy around this time. Her work and the children keep her moving."

**Candy:** "She seemed nice."

**Saraswathi:** "She is. And she has a lot to do."

End on a domestic action rather than another exposition exchange.

**End-of-day narration:**

The lane is easier to recognise on the way back. Not familiar, exactly. Just less anonymous.

[END DAY]

---

# WEDNESDAY — THE PEOPLE BEHIND THE GATES

## W01 — A sound from outside

**Time:** Mid-morning  
**Location:** Grandparents' house, veranda  
**Characters:** Meera

[BG] The veranda opens onto the lane. A soft breeze moves the leaves. Across the road, Meera is setting a camera bag on a low garden wall and checking the light on a small plant.

Candy steps outside. Meera notices him looking.

[PORTRAIT: Meera — curious, easy smile]

**Meera:** "Oh, hosabaru bandiddaralla! Neene na?" (Oh, we have a newcomer! Is that you?)

**Candy:** "Am I that obvious?"

**Meera:** "Only because I haven't seen you around before. I'm Meera."

**Candy:** "Candy."

**Meera:** "Chennagide hesaru. Nenapittukolloke sulabha." (Nice name. Easy to remember.)

**Candy:** "Convenient."

**Meera:** "I live there." She gestures toward her house. "I've seen your grandparents, obviously. I wasn't sure when you'd be coming."

**Candy:** "I've been here before. Just not for long."

**Meera:** "Then the place probably looks both familiar and wrong."

**Candy:** "That's a surprisingly accurate description."

She lifts her camera, checks the screen and lowers it again.

**Meera:** "The light is nice this morning. It won't last."

[CHOICE]
1. **Ask about her camera.**
   - **Candy:** "Do you work as a photographer?"
   - **Meera:** "Freelance. A bit of everything, depending on the month. Portraits, small events, product work. Sometimes I take pictures of plants because they don't reschedule."
   - **Candy:** "Reliable clients."
   - **Meera:** "Very. Terrible at paying, though."
   - [FLAG] meera_topic = photography
2. **Comment on the garden.**
   - **Candy:** "You have a lot of plants."
   - **Meera:** "Gidagalanna tagoltane iddini. Iga swalpa jaastiye aagide ansutte." (I keep buying plants. I think it's getting a bit much.)
   - **Candy:** "You could stop buying them."
   - **Meera:** "That's a very practical suggestion. I won't be following it."
   - [FLAG] meera_topic = garden
3. **Keep it brief.**
   - **Candy:** "Well, nice meeting you."
   - **Meera:** "You too. I'll probably see you around."
   - [FLAG] meera_topic = brief

**Meera:** "I have to send a few things before I head out. See you, Candy."

She returns to her camera. The scene does not turn into an invitation or a prolonged conversation.

[FLAG] met_meera = true  
[MEMORY] memory_first_meera_meeting

## W02 — The day opens up

**Time:** Afternoon  
**Location:** Grandparents' house  
**Characters:** Srinivasa or Saraswathi, depending on availability

The player may choose one of two authored activities.

**Option A — Stay home**
[BG] A quiet room. A ceiling fan. Distant rain clouds gather but do not necessarily break.

Candy: *There isn't much to do. That doesn't mean I have to find something immediately.*

Inspect:
- **Bookshelf:** a mix of old novels, practical reference books and newspapers.
- **Garden:** a small bird hops between pots before flying away.

**Option B — Visit the café**
[BG] A modest café near the town centre. A few tables, simple menu board, daylight through the front windows.

The café owner serves a drink. No major character is forced to appear.

Candy: *It feels new without trying too hard to be impressive.*

Optional brief exchange with staff:
**Staff:** "First time here?"
**Candy:** "Recently, yes."
**Staff:** "We're still fairly new. Let us know if you need anything."

[FLAG] visited_cafe = true

## W03 — A small independent beat

**Time:** Late afternoon  
**Location:** Residential lane  
**Characters:** Meera; Ananya optional, not required

[BG] From the veranda or through a brief establishing shot, Meera leaves with her camera bag. She checks her phone at the gate and walks toward the main road. She is going somewhere for work, not waiting for Candy.

If Candy met her:
- No dialogue required. A small nod is enough if their eyes meet.

If Candy did not meet her:
- Keep the scene as background activity. The first proper conversation can be delayed without breaking continuity.

## W04 — Evening at home

**Time:** Evening  
**Location:** Dining area  
**Characters:** Grandparents

**Srinivasa:** "Found something to do today?"

[CHOICE]
1. **Mention Meera.**
   - If met_meera: **Candy:** "I met Meera across the road. She's a photographer."
   - **Saraswathi:** "Yes, she works from home sometimes. Other days she's out with that camera."
   - **Srinivasa:** "She knows the good places to get photographs. Ask her if you ever need directions to a scenic spot."
2. **Mention the café.**
   - If visited_cafe: **Candy:** "I tried the café near the centre."
   - **Srinivasa:** "The new one?"
   - **Candy:** "I think so."
   - **Srinivasa:** "Then it must be the new one."
3. **Say it was a quiet day.**
   - **Saraswathi:** "Quiet days are useful too."

**End-of-day narration:**

The neighbourhood has started to acquire voices. A gate, a kettle, a camera strap brushing against someone's sleeve. Small things, but they make the place feel occupied.

[END DAY]

---

# THURSDAY — TOWN IN MOTION

## H01 — An errand into town

**Time:** Late morning  
**Location:** Grandparents' house  
**Characters:** Srinivasa

**Srinivasa:** "I'm going toward the market. Do you want to come?"

[CHOICE]
1. **Go with him.**
   - **Candy:** "Sure. I could use a look around."
   - **Srinivasa:** "Then wear something comfortable. We'll walk a little."
   - [FLAG] market_companion = grandfather
2. **Go separately later.**
   - **Candy:** "Maybe I'll go on my own."
   - **Srinivasa:** "All right. Don't buy the entire market."
   - [FLAG] market_companion = alone
3. **Stay home.**
   - **Candy:** "Not today, I think."
   - **Srinivasa:** "Fine. I'll bring back what your grandmother asks for."
   - [FLAG] visited_market = false
   - Skip H02–H04; continue to H05 with a home-based afternoon.

## H02 — The market street

**Time:** Late morning  
**Location:** Market street  
**Characters:** Vendors, shoppers, Srinivasa optional

[BG] Produce baskets, flower strings, household goods, scooters moving slowly through the road. Keep the crowd readable and specific, not a wall of generic NPCs.

Candy: *The market is louder than the residential lane. Not chaotic, exactly. Everyone seems to know where they're going.*

If with Srinivasa:
**Srinivasa:** "Stay on this side. The autos don't always look before turning."

A vendor greets Srinivasa. Their exchange is brief and familiar. Candy is included only when natural.

**Vendor:** "Srinivasa avare, how are you?"
**Srinivasa:** "Still managing."
**Vendor:** "And the family?"
**Srinivasa:** "All well."

## H03 — Devika

**Time:** Midday  
**Location:** Outside a stationery/book shop or practical town business  
**Characters:** Devika

[BG] Devika stands near the shop entrance, putting a document folder into her bag while speaking briefly on her phone. She ends the call before noticing Candy.

[PORTRAIT: Devika — composed, attentive]

**Devika:** "Srinivasa?"

If Candy is with Srinivasa:
**Srinivasa:** "Devika. Good afternoon. This is my grandson, Candy."

If Candy is alone:
**Candy:** "Hello. I'm Candy. I live with Srinivasa and Saraswathi Rao for a while."

**Devika:** "Oh, swaagata. Nanu Devika. Ille naalku mane munde iruttene." (Oh, welcome. I'm Devika. I live a few houses down.)

**Candy:** "Nice to meet you."

**Devika:** "Likewise. Are you settling in?"

[CHOICE]
1. **"I'm still learning the area."**
   - **Devika:** "That is probably the best way to do it. The town is easier to understand on foot than from a car."
2. **"It's been good so far."**
   - **Devika:** "Good. Your grandparents are well known here."
3. **Ask what she does.**
   - **Devika:** "Nanu legal consulting maaduttene. Salahe, documents review—odoke yaarigu aase baradashtu paperwork irutte." (I work in legal consulting: advice, document reviews, and too much paperwork.)
   - **Candy:** "Sounds relaxing."
   - **Devika:** "It is not."

Her phone vibrates with a reminder.

**Devika:** "Nanu iga kelasakke hintirugabeku. Parichayavaagi santoshavaayitu. Matte sigona." (I need to get back to work. It was nice meeting you. See you again.)

**Candy:** "You too."

**Devika:** "Have a good afternoon."

She leaves without a dramatic pause. If Candy tries to continue:
- **Candy:** "Before you go—"
- **Devika:** "I'm sorry, I really do have to get back. Another time, perhaps."
- End scene respectfully.

[FLAG] met_devika = true  
[MEMORY] memory_first_devika_meeting

## H04 — The return

**Time:** Early afternoon  
**Location:** Route back to the residential lane

If with Srinivasa:
**Srinivasa:** "Devika is good at what she does. Busy, though."

**Candy:** "I noticed."

**Srinivasa:** "People have their own days. Best not to take it personally."

If alone:
Candy: *The market noise fades behind me. The residential lane feels almost too quiet by comparison.*

[FLAG] visited_market = true

## H05 — A little context

**Time:** Evening  
**Location:** Grandparents' house  
**Characters:** Saraswathi

**Saraswathi:** "Did you find what you were looking for?"

If met_devika:
**Candy:** "I met Devika near the shops."
**Saraswathi:** "She's often in town for work. Very organised, that one."
**Candy:** "She seemed busy."
**Saraswathi:** "She usually is. But she's kind."

If market skipped:
**Candy:** "I didn't go in the end."
**Saraswathi:** "There's always another day."

[END DAY]

---

# FRIDAY — A LITTLE ROOM TO BREATHE

## F01 — A slow morning

**Time:** Morning  
**Location:** Grandparents' house

[BG] Overcast light. The house is quiet. A newspaper rests on the table; a few plants need watering.

**Saraswathi:** "Nanu hindugade swalpa kelasa nodkond barteeni. Chaha bekidre ide, haakiko." (I'll be at the back for a bit. Tea is there if you want some; help yourself.)

**Candy:** "All right."

The player chooses a small activity:
1. **Sit in the reading corner.**  
   Candy: *I turn a few pages without committing to the book.*
2. **Spend time on the veranda.**  
   Candy: *The lane is quiet enough that I can hear leaves moving against one another.*
3. **Walk toward the green path.**  
   Continue to F02.

## F02 — The green path

**Time:** Late morning or late afternoon, depending on player choice  
**Location:** Green walking path  
**Characters:** Optional neighbour encounter

[BG] A tree-lined footpath near a seasonal watercourse. It should feel like a maintained local walking route, not untouched wilderness. Distant houses remain visible in places.

Candy: *The air is cooler here. The road noise is mostly gone.*

[INTERACTION]
- Look at the watercourse.
- Watch birds in the trees.
- Continue along the path.

Optional encounter selection should depend on availability and avoid guaranteeing a specific character:
- **Meera, if available:** She is taking a few photographs of the light through the trees.
  - **Meera:** "Oorina shaantavaada jaaga hudukikondu bandiddiya ansutte." (Looks like you've found the quiet side of town.)
  - **Candy:** "I was looking for somewhere to walk."
  - **Meera:** "Good choice. The light is better after rain."
  - [CHOICE] Ask what she's photographing / say hello and continue.
- **Ananya, if available:** She is walking briskly while taking a short break from errands.
  - **Ananya:** "Swalpa viraama tagoltiddiya?" (Taking a little break?)
  - **Candy:** "Something like that."
  - **Ananya:** "Good. I keep telling myself I should do this more often."
  - Her phone rings; she excuses herself naturally.
- **No encounter:** Let the path remain quiet. Do not spawn a character merely to fill the scene.

[FLAG] visited_green_path = true  
[MEMORY] memory_green_path

## F03 — The notice

**Time:** Late afternoon  
**Location:** Shared neighbourhood corner  
**Characters:** Optional Srinivasa

[BG] The tree, bench and noticeboard. The newer handwritten note is clearer now.

The notice announces a Saturday morning clean-up and planting activity at the shared green edge and nearby public space, followed by tea. It is organised by residents, not a formal civic campaign.

If Candy reads the notice for the first time:
- Candy: *A few names are written at the bottom. The handwriting changes halfway through.*
- [FLAG] noticed_noticeboard = true

If he already read it:
- Candy: *The paper is still pinned crookedly. Someone has added a time beside the heading.*

Optional line from Srinivasa if present:
**Srinivasa:** "Naale ondashtu jana hogtevi. Doddadenilla—daariyalliro kasa, ona ele swalpa tegeyodu, onderadu gida nedodu, aamele chaha kudidu barodu." (A few of us are going tomorrow. Nothing big: clear some litter and leaves, plant a few things, then have tea.)

**Candy:** "Do you need help?"

**Srinivasa:** "Only if you want to. Nobody is keeping attendance."

[CHOICE]
1. **"I'll come along."**
   - **Srinivasa:** "Olleyadu. Mannu tagidru paravagilla anno batte haakkondu baa." (Good. Wear something you don't mind getting dirty.)
   - [FLAG] saturday_intent = join
2. **"I'll see how I feel."**
   - **Srinivasa:** "Fair enough."
   - [FLAG] saturday_intent = undecided
3. **"I might sit this one out."**
   - **Srinivasa:** "That's all right. There'll be other things."
   - [FLAG] saturday_intent = skip

## F04 — Evening preparation

**Time:** Night  
**Location:** Kitchen / dining area  
**Characters:** Saraswathi

If joining:
**Saraswathi:** "Your grandfather says you might help tomorrow."
**Candy:** "I said I'd come."
**Saraswathi:** "Then I'll put an old towel aside. Don't use the good one."

If undecided:
**Saraswathi:** "If you go, have breakfast first. If you don't, your breakfast will still be here."

If skipping:
**Saraswathi:** "No problem. You can have a quiet morning."

**End-of-day narration:**

Tomorrow has a plan attached to it. A small one. For once, I don't mind that.

[END DAY]

---

# SATURDAY — THE NEIGHBOURHOOD GATHERS

## S01 — Morning at the shared corner

**Time:** Morning  
**Location:** Shared corner and green edge  
**Characters:** Srinivasa, Saraswathi optional, Ananya, Meera, Devika, residents

[BG] Morning light. A few residents have arrived with gloves, small tools, water cans and young plants. The event is modest and practical. Nobody is wearing matching uniforms.

If saturday_intent = skip:
- Candy may still choose to join after seeing the activity, or remain at home. The event must not become mandatory.
- If he stays home, play S05 from a shorter home scene and continue to Sunday.

If joining:
**Srinivasa:** "There you are. I thought you might sleep through it."

**Candy:** "It's not that early."

**Srinivasa:** "For some people, it is."

Saraswathi hands over an old towel or a pair of gloves.

**Saraswathi:** "Idanna haakko. Neeru kudiyodanna mareebeda, ayta?" (Use these. Don't forget to drink water, all right?)

**Candy:** "I will."

**Saraswathi:** "You say that now."

Ananya is helping organise a small pile of supplies. Meera is photographing the activity for the residents' group. Devika is checking a list with another resident.

The three neighbours greet each other naturally before turning to Candy.

**Ananya:** "Bande bittiyalla!" (You made it!)

**Meera:** "Chennaytu. Innondu jote kaigalu sikkidavu." (Good. One more pair of hands.)

**Devika:** "Avanige ishta iddare maatra. Igaruvavarindaloo kelasa aagutte." (Only if he wants to. We have enough people.)

**Candy:** "I can help."

## S02 — Choose a task

[CHOICE]
1. **Help clear the walking path.**
   - A resident shows Candy where fallen branches and leaves need moving.
   - **Resident:** "Just move these to the side. We'll handle the heavier things."
   - [FLAG] gathering_contribution = path
2. **Help with the plants.**
   - Ananya is arranging small plants near the edge.
   - **Ananya:** "Ee gida swalpa hididukoltiya? Nanu mannu haaktini." (Could you hold this plant while I add the soil?)
   - **Candy:** "Like this?"
   - **Ananya:** "Howdu, haage. Mannanna tumba ottabeda." (Yes, just like that. Don't press the soil too hard.)
   - [FLAG] gathering_contribution = planting
3. **Help carry water and supplies.**
   - Meera hands Candy an empty watering can.
   - **Meera:** "Ninage ivattina kelasa neeru hanchodu. Tumba dodda hudde alva!" (Your job today is handing out water. Very prestigious, isn't it?)
   - **Candy:** "I was hoping for something with a title."
   - **Meera:** "Chief Water Officer."
   - [FLAG] gathering_contribution = supplies
4. **Observe first, then decide.**
   - Candy watches the residents coordinate for a short while.
   - Devika notices.
   - **Devika:** "Ninage anukoolavaadaaga seriko. Yaaroo samaya nodta illa." (Join whenever you're comfortable. Nobody is timing you.)
   - Player can then choose one of the three tasks.

[FLAG] helped_at_gathering = true

## S03 — The neighbours together

**Time:** Mid-morning  
**Location:** Same  
**Characters:** Ananya, Meera, Devika, Srinivasa, residents

This scene should show that the neighbours already know one another. Candy is present but not the centre of the conversation.

**Meera:** "I have a photograph from last year where the noticeboard is completely hidden behind that plant."

**Ananya:** "That plant was not there last year."

**Meera:** "Exactly. It grew with ambition."

**Devika:** "Unlike the noticeboard, which has not moved in twenty years."

**Srinivasa:** "It doesn't need to move."

**Meera:** "That's what the noticeboard says."

A shared laugh. Ananya checks the time.

**Ananya:** "I can stay another half-hour. I have to get back after that."

**Devika:** "I have a call at eleven."

**Meera:** "I told my client I'd send the photographs by noon. Which was optimistic of me."

**Ananya:** "You always say that."

**Meera:** "And one day I'll be right."

The exchange establishes familiarity, schedules and individual obligations.

Optional short Candy exchange based on contribution:
- **Path:** **Devika:** "That section is much clearer now. Thank you."
- **Planting:** **Ananya:** "There. That one should settle in nicely."
- **Supplies:** **Meera:** "Chief Water Officer. A successful first assignment."

## S04 — Tea after the work

**Time:** Late morning  
**Location:** Shared corner  
**Characters:** Residents, core neighbours

Tea and simple snacks are set out. People sit or stand in small groups. Do not force every character into one long conversation.

[CHOICE]
1. **Sit near Srinivasa.**
   - **Srinivasa:** "Beligge maadida kelasakke chennagide." (Not bad for a morning's work.)
   - **Candy:** "You make it sound like we built a bridge."
   - **Srinivasa:** "Give us time."
2. **Join Meera's conversation.**
   - **Meera:** "I got a few good pictures. Mostly people pretending they weren't being photographed."
   - **Candy:** "Did it work?"
   - **Meera:** "No. But they looked natural while pretending."
3. **Talk briefly with Devika.**
   - **Devika:** "You seem to have survived your first neighbourhood assignment."
   - **Candy:** "Barely."
   - **Devika:** "You'll recover."
4. **Speak with Ananya.**
   - **Ananya:** "Sahaaya maadiddakke dhanyavaada. Hechchu jana bandare intha kelasa swalpa sulabha aagutte." (Thanks for helping. These things are easier when more people show up.)
   - **Candy:** "It was a small job."
   - **Ananya:** "Small jobs are usually the ones that get left for someone else."

Keep the conversation short and grounded. If a character needs to leave, let her leave.

## S05 — After the gathering

**Time:** Afternoon  
**Location:** Grandparents' house  
**Characters:** Grandparents

If Candy helped:
**Saraswathi:** "Your grandfather says you were useful."

**Candy:** "He said that?"

**Srinivasa:** "Don't make it a habit."

**Saraswathi:** "He means thank you."

**Srinivasa:** "I can say it myself."

If Candy did not attend:
**Saraswathi:** "They finished the work this morning. Your grandfather came back with a list of things he thinks should be done next."

**Candy:** "That sounds like him."

**Srinivasa:** "It was a good morning."

[CALLBACK] If helped_at_gathering:
- The grandparents refer to the chosen task rather than generic praise.

**End-of-day narration:**

By afternoon, the lane looks much the same. A little tidier at the edge. A few new plants. People have gone back to their own plans.

But now I can put some voices to the houses.

[END DAY]

---

# SUNDAY — A PLACE BEGINS TO FEEL FAMILIAR

## U01 — Sunday morning

**Time:** Morning  
**Location:** Grandparents' house  
**Characters:** Srinivasa, Saraswathi

[BG] Soft Sunday morning. Breakfast is unhurried.

**Srinivasa:** "I was thinking of going toward the lake later."

**Saraswathi:** "If the weather stays like this."

**Srinivasa:** "It will."

**Saraswathi:** "You said that yesterday."

**Srinivasa:** "Yesterday was different."

He looks toward Candy.

**Srinivasa:** "Would you like to come?"

[CHOICE]
1. **Go with the grandparents.**
   - [FLAG] sunday_outing = family
2. **Ask if you can go on your own.**
   - **Srinivasa:** "You can. It's not difficult to find, but take the route I show you."
   - [FLAG] sunday_outing = solo
3. **Stay home today.**
   - **Saraswathi:** "That's fine. We'll be back before lunch."
   - [FLAG] sunday_outing = home

A neighbour invitation is not required for the outing. Do not manufacture one merely to create a relationship scene.

## U02 — The lake or riverside

**Time:** Late morning  
**Location:** Lake / riverside path  
**Characters:** Grandparents if selected; otherwise background visitors

[BG] A calm public walking area with water, trees and a few local visitors. The location is beyond the neighbourhood and requires a deliberate trip. It should not feel like an isolated resort.

If with grandparents:
**Saraswathi:** "We used to come here more often."

**Candy:** "I remember coming once."

**Srinivasa:** "You were more interested in the snacks."

**Candy:** "That could still be true."

**Saraswathi:** "At least he's honest."

If solo:
Candy: *The route is easier than I expected. The town opens up a little once the houses give way to trees and water.*

[CHOICE]
1. **Walk along the water.**
2. **Sit for a while and watch the people.**
3. **Take a photograph.**

Each option changes a small memory description, not a relationship score.

[FLAG] visited_lakeside = true if outing taken  
[MEMORY] memory_sunday_outing

## U03 — A familiar return

**Time:** Afternoon  
**Location:** Residential lane

[BG] The same lane from Monday, now with small visual callbacks: the plants from Saturday, the noticeboard, the shop route in the distance.

If met_ananya:
- Ananya is briefly visible at her gate, occupied with family or work. A greeting is enough; do not force a conversation.
If met_meera:
- A camera strap or a few prints are visible near Meera's veranda; she may or may not be present.
If met_devika:
- Devika's car or scooter is absent/present according to the scene schedule; do not imply she is waiting.

Candy: *A week ago, these houses were just houses. Now I know a few names, a few routines, and which corner has the tea stall.*

## U04 — The week in conversation

**Time:** Evening  
**Location:** Dining area  
**Characters:** Srinivasa, Saraswathi

**Saraswathi:** "Haagaadare, modala vaara hegittu? Ooru swalpa parichaya ayta?" (So, how was your first week? Getting to know the town?)

[CHOICE]
1. **"Quiet, in a good way."**
   - **Saraswathi:** "Good. You don't have to fill every day."
2. **"I got to know a few people."**
   - **Srinivasa:** "That's how it happens. One conversation at a time."
3. **"I still have a lot to explore."**
   - **Saraswathi:** "Then you'll have something to do next week."
4. **"I liked spending time here."**
   - **Srinivasa:** "Good. The house is not going anywhere."

[CALLBACKS]
- If visited_tea_stall: Saraswathi asks whether the tea was any good.
- If met_meera: Srinivasa mentions seeing Meera leave with her camera.
- If met_devika: Saraswathi asks whether Devika was as busy as usual.
- If helped_at_gathering: Srinivasa makes one dry reference to the morning's work.
- If inspected_family_photo: Saraswathi mentions that the photograph was taken at a family gathering years ago, only if Candy asks.

Keep callbacks to one or two per playthrough. Do not turn dinner into a checklist of everything the player did.

[FUTURE CALLBACK PROPOSAL — NOT CURRENT RUNTIME: show at most one short line from the selected P01 motivation only if a later scene has a natural place for it. This is not a new menu or additional choice. Do not assume the callback appears in the current build.]
- If stay_motivation = grandparents: **Saraswathi:** "Ee sala namma jote saamanya dinagalannoo kaleyoke aytu. Ade chennagide." (This time we got to share the ordinary days too. That's what is nice.)
- If stay_motivation = neighbourhood: **Srinivasa:** "You know more than the road now. You know where the shops are, and when the lane gets busy."
- If stay_motivation = rhythm: **Saraswathi:** "You didn't have to decide what every day was for before it began."

**Saraswathi:** "Illi aaraamagi iru. Eno aatura illa." (Take it easy here. There's no hurry.)

**Candy:** "I know."

A comfortable pause.

## U05 — Closing image

**Time:** Dusk  
**Location:** Front veranda / residential lane

[BG] Dusk settles over the lane. The shared tree is dark against the last light. A scooter passes and disappears around the bend. Someone closes a gate. The new plants from Saturday are small and almost easy to miss.

Candy: *Nothing extraordinary happened this week.*

*I arrived. I found the shop. I met a few people. I learned which sounds belong to this house and which come from the street.*

*It doesn't feel like a place I know completely.*

*But it doesn't feel like a place I'm only visiting anymore.*

[END CHAPTER 1]

**Next-chapter hook — choose one based on future chapter direction, not a random cliffhanger:**
- A message from family asking how the stay is going.
- A practical request from a neighbour that creates a new reason to visit a location.
- A town event appearing on the calendar.
- Candy deciding to explore a different part of town.

No urgent mystery, emergency or forced romance is required.

---

# Continuity and branch handling

## Character availability

| Character | Typical availability in this chapter | Avoid |
|---|---|---|
| Srinivasa | Morning, veranda/evening, errands, Saturday activity | Having him escort Candy everywhere |
| Saraswathi | Morning household routine, errands, afternoon/evening | Turning every scene into food or instructions |
| Ananya | Short windows around home/work/family tasks; Saturday activity | Treating every sighting as a long private conversation |
| Meera | Variable; camera/editing/work activity, occasional free windows | Making her permanently available or instantly intimate |
| Devika | Work-dependent; short town encounter, Saturday activity | Making her cold, rude or available on demand |

## Missed-scene rules

- Missing the tea stall does not prevent Candy from learning its location later.
- Missing Ananya on Tuesday delays the first conversation; a later natural introduction can occur, but do not replay the same scene word-for-word.
- Meera's first encounter can happen Wednesday or be delayed to another appropriate daytime moment.
- Devika's market encounter is optional if the market is skipped. She can still be introduced at the Saturday gathering with a shorter introduction.
- Missing the green path removes only that optional encounter and its memory.
- Skipping Saturday does not cause social punishment. Candy can hear about the activity afterward.
- Sunday outing is optional; the chapter closes either way.

## Relationship guidance

Do not assign numerical increases to every line. Suggested effects, only when implemented:
- A considerate response to a character's time can support respect.
- Remembering a detail in a later conversation can support familiarity.
- Helping at the gathering can create a shared memory with residents who witnessed it.
- A brief friendly exchange should not create an affection or chemistry spike.
- Declining an activity politely should not reduce trust or affection.

## Kannada dialogue standard — important production rule

Kannada is a regular part of the spoken world, not a rare garnish. The target is frequent, natural Kannada-English code-switching across the entire chapter:

- Grandparents and family should naturally mix Kannada into ordinary conversation, affectionate instructions, teasing, mild complaints and household talk.
- Neighbours should use Kannada phrases and short clauses where they would plausibly do so, while retaining their distinct voices. Ananya's warmth, Meera's playful spontaneity and Devika's measured precision should remain recognisable.
- Candy should also use Kannada naturally when replying to locals and family. Do not make him speak unnaturally formal textbook Kannada or force Kannada into every sentence.
- Shopkeepers, vendors, tea-stall regulars and residents can use more Kannada than the central cast, especially among people who already know one another.
- Use Kannada in greetings, reactions, fillers and everyday expressions (for example: `Ayyo`, `Howda`, `Sari`, `paravagilla`, `svalpa`, `baa`, `nodona`, `enappa`, `ayta?`) as well as complete short sentences.
- Avoid the opposite mistake: do not turn every character into the same voice or make every line bilingual. Code-switching should reflect relationship, age, context and comfort.
- English remains the main reading language. For less obvious Kannada lines, convey meaning through the reply, action or occasional concise parenthetical gloss. Do not translate every familiar phrase; let the player absorb recurring expressions.
- Write all player-facing Kannada in readable Roman letters. Do not leave Kannada Unicode in the authored runtime source; follow `docs/KANNADA-ENGLISH-VOICE-GUIDE.md`. Internal linguistic notes may use Kannada script only when strictly necessary.
- Have a fluent Kannada speaker review spelling, colloquial register, dialect fit and naturalness before voice recording or final release. These lines are a stronger direction pass, not a claim that every expression is final.

**Frequency target:** In ordinary family/local conversations, Kannada should appear in most exchanges, often as a phrase or clause within an English sentence. Across a full chapter, the player should hear Kannada repeatedly on every day, not only at the tea stall or community event.

## Production checklist

- [ ] Review the full script for voice and pacing.
- [ ] Confirm Saturday event and lake/riverside setting.
- [ ] Confirm exact town layout and walking distances before background production.
- [ ] Add names and small identities for recurring shop/tea-stall residents only when needed.
- [ ] Review Kannada with a fluent speaker.
- [ ] Convert scenes to structured game data only after script approval.
- [ ] Test all optional-scene and missed-scene paths.
- [ ] Ensure no branch requires a relationship score to continue the chapter.


---

## Runtime story expansion addendum — 25 December 2026

The first-pass screenplay above has been expanded in the executable scene graph. The following additions are now part of the Week One draft. They are optional where noted and use the existing scene, choice, flag and relationship-effect model; no new gameplay systems or save fields are required.

### Monday — More of the family home

- The first veranda conversation can branch into Srinivasa's memories of the house and family life.
- The weekday shop, market, green path and square scenes now contain more ordinary resident interactions, local routines and sensory details.
- Saraswathi can explain the small practical changes she has made to the house and guest room.
- These are ordinary memories, not a dramatic family-history reveal. Both grandparents remember the past with affection while acknowledging that the house and people have changed.

### Tuesday — Ananya beyond the introduction

- Candy can ask about Ananya's garden, interior-design work or the routines she protects for herself.
- Her work is framed around how people actually use a home, not simply how a room photographs.
- Her family life appears through ordinary interruptions and practical compromises. Her marriage and children remain real parts of her life, not obstacles or props.

### Wednesday — Meera beyond the camera

- Meera can discuss the difference between client work and photographs she takes for herself.
- Optional branches let Candy see a personal photograph or walk a short stretch of the green path with her.
- The emphasis is on her visual curiosity and independent creative life, not instant intimacy.

### Thursday — Devika's boundaries

- Devika can explain how she protects the line between professional availability and private time.
- Candy can respect that boundary or let her return to her day.
- Her composure is not treated as coldness, and her private history is not used as an exposition shortcut.

### Friday — Candy's own evening and family contact

- Candy may call Nandini, Arjun, Lakshmi or Raghav, with distinct conversations rather than one generic family message.
- The alternative is a quiet personal evening: writing down moments from the week or sitting with the grandparents and listening to the radio.
- The family call is optional; declining it does not imply conflict or neglect.

### Saturday — The neighbours as a group

- Each of the three neighbours receives a personal follow-up after the chosen contribution.
- The shared work now includes a discussion about maintenance, realistic commitments, consent in photography and designing a space people can actually use.
- The player can respond through Ananya's practical design perspective, Meera's documentary perspective or Devika's shared-responsibility perspective.

### Sunday — Personal connections and family

- The player can take an unhurried walk and visit Ananya, Meera or Devika if the earlier relationship flags permit it.
- A separate optional group call brings Nandini, Arjun, Lakshmi and Raghav into the first week together.
- Each neighbour's Sunday visit can branch into a second personal conversation, with choices that return to the shared closing scene.
- These scenes return naturally to the Sunday closing conversation; they do not create a separate ending.


### Additional family and homecoming scenes — 26 December 2026

- Friday's individual video calls with Nandini and Lakshmi now have fuller follow-up scenes. Nandini's course conversation can branch into her reasons for wanting a project of her own or a practical first step; her lighter sibling-banter route also has its own room-tour scene.
- Lakshmi's call can continue into her evening walks and friendship with a neighbour, or into a closer look at the guest room and its small family memories.
- Tuesday, Wednesday and Thursday now return to the grandparents' home with distinct conversations about local routines, Meera's photography, the old walking path, small household repairs, cooking and what makes a considerate neighbour.
- Saturday's gathering now has a family dinner follow-up, with separate routes into the grandparents' garden memories or their observations of Ananya, Meera and Devika.
- These additions remain ordinary, character-led moments. They do not create a crisis or turn the family into exposition devices.

### Continuity and presentation corrections

- Ananya's Week Three and Week Four dialogue no longer contains double-escaped newline sequences that could display as literal `\\n` text.
- Ananya's final Week Five scene now offers different choices for strained outcomes. A player who crossed a boundary is not offered an intimate tea invitation as though the relationship were warm.
- The new branches preserve the existing save structure. They use existing flags and relationship effects only.

### Playtime target and current estimate

The target remains **2–3 hours for a normal first playthrough of Week One**, with **5–6 hours** for a player who explores thoroughly, follows optional conversations and revisits branches.

The current executable scene graph contains approximately **23,170 authored scene words across all branches**. Automated route analysis measures the longest first-playthrough path at approximately **12,144 words**, including the selected choice labels but not interface time or free exploration. At 100 words per minute, that route represents about two hours of reading; at 150 words per minute, about 81 minutes. Scene transitions, character schedules, optional interactions and player pacing add time, but the actual 2–3 hour duration remains unverified until a representative playthrough is timed. The 5–6 hour exploration target is still a stretch goal, not a measured result.

**Executable scene source:** `src/story/chapter-1.ts`  
**Status:** Expanded draft; not yet playtested or locked.


### Reproducible source audit — 26 December 2026

A route-measurement test was added to the project test suite in PR #41 and passed GitHub Actions run [51865834704](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865834704). Its explicit counting definition is: all beat text, all choice labels and all choice responses; route lengths follow the executable graph's `next` and choice destinations.

- 258 story beats.
- 23,302 words across all branches.
- 5,486 words on the shortest complete route.
- 10,283 words on the longest complete route.

This replaces the earlier approximate 23,170 / 12,144 note as the current reproducible measurement. The earlier values are retained above as historical estimates. The audit excludes exploration copy, interface time and free-roam activity. At 150 words per minute, the longest graph route is about 69 minutes of reading; this is not a measured playthrough duration. Chapter One remains the seven-day opening, not the full campaign.

### Everyday family presence from the opening day — 26 December 2026

The immediate-family relationship is active from Monday, 8 June, not introduced as a new recurring thread in Week Two.

- Amma and Nandini are available in Candy's phone contacts from the opening scene.
- A distinct incoming private message from each arrives for every in-game day across the first six weeks. Chapter One therefore has daily family presence from Monday through Sunday even when the player chooses not to open the phone.
- The messages are authored as ongoing conversations, not repeated “have you eaten?” prompts. Amma shares her own routines and thoughts alongside natural maternal check-ins; Nandini's messages preserve an affectionate older-sister voice with teasing, curiosity and shared memories.
- Each message can be answered in the private chat, and each family conversation offers a direct call action. Calls made from the phone during Chapter One are optional and do not advance or overwrite the chapter's authored story clock.
- The existing Friday individual video calls and Sunday group video call remain meaningful, authored scenes. The Week Two–Six multi-stage arcs remain optional deeper stories layered over the daily relationship; they are not the first time Candy hears from either character.
- Daily messages and replies are saved in the phone history and journal. They do not grant automatic relationship-stat increases.


## Chapter One cast and narrative-weight audit — 26 December 2026

A source audit of the executable Week One scene graph finds **10 named characters including Candy** (9 named supporting characters), plus **3 unnamed speaking roles** used for neighbourhood texture. Narration is not counted as a person. This is the Chapter One cast—not the full campaign roster. The Shetty and Nayak household residents introduced in later story material are not counted as Chapter One characters.

| Character | Chapter One importance | Role in the first week |
|---|---|---|
| Candy | Protagonist — central | First-person viewpoint; every scene and choice is experienced through him. |
| Srinivasa Rao (Ajja) | High — household co-lead | Daily home presence, family history, local knowledge and the first sense of belonging. |
| Saraswathi Rao (Ajji) | High — household co-lead | Daily home presence, practical routines, warmth, household changes and her own perspective. |
| Ananya Rao | Major — neighbour lead | First substantial neighbour relationship; garden, design, family life and the Saturday community activity. |
| Meera Iyer | Major — neighbour lead | Creative/photography thread, personal interests, privacy and the green-path encounters. |
| Devika Menon | Major — neighbour lead | Community organisation, professional boundaries, practical help and her own quieter interests. |
| Lakshmi Rao (Amma) | Major supporting family presence | Friday video call and personal conversation, plus daily phone contact from Day One across the longer opening campaign. |
| Nandini Rao (Akka) | Major supporting family presence | Friday video call, course/creative thread, affectionate sibling banter and daily phone contact from Day One. |
| Raghav Rao (Appa) | Supporting family role | Appears in the family call/group-call context; establishes the wider family without a parallel first-week arc. |
| Arjun Rao | Supporting family role | Appears in the family call context and sibling exchanges; supports the family texture without a parallel first-week arc. |
| Shopkeeper | Minor recurring local role | Recognises the grandparents' family and gives the town a lived-in social memory. |
| Tea-stall owner | Minor local role | Grounds the tea stall as a regular neighbourhood place. |
| Older tea-stall regular (one speaking role) | Minor atmospheric role | Brief Kannada conversation and local ambience; not a developed character arc. |

**How to read the importance labels:** “Major” means a distinct relationship/story thread in the opening week; “high” means a continuing household anchor; “supporting” means meaningful family presence but less first-week scene time; “minor” means local colour rather than a developed personal storyline. The labels describe Chapter One's current authored emphasis, not anyone's worth or their importance in later chapters. Amma and Nandini's later multi-week arcs deepen relationships already present from Day One; they do not retroactively make them Week Two introductions.

The source-level count is based on distinct speaker values in src/story/chapter-1.ts, excluding Narration: 13 human speaker roles, of which 10 are named (including Candy) and 3 are role labels. Optional phone content and later-week arcs deepen this cast but do not change the first-week count above.


## Editorial completion pass — 26 December 2026

The Chapter One voice pass is being applied directly to the executable seven-day story, not treated as a screenplay-only exercise. The first change removes routine parenthetical English translations where the Kannada meaning is already carried by the action, reply or surrounding context. Sixteen glosses remain for moments where a player may need practical or choice-critical clarity. No story beats, choice destinations, relationship effects, flags or save data are changed by this pass.

The production rule is now explicit: English remains the main reading language, while Kannada is heard naturally in family and neighbourhood conversation every day. Do not satisfy a frequency target by sprinkling isolated words into otherwise unnatural sentences. Keep speaker-specific rhythm, and leave final native-register validation for a fluent Kannada review during release preparation.

**Player playthrough policy:** the user has asked to reserve their first playthrough for the completed Android build. Do not request interim browser playtests or treat them as a blocker for writing completion. Continue automated story validation, TypeScript checks and production builds during development. The final APK/device acceptance pass is a separate release milestone.

**Current editorial source:** src/story/chapter-1.ts  
**Current voice regression guard:** tests/chapter-one-voice.test.mjs  
**Status:** focused character-specific voice passes for Srinivasa, Saraswathi, Ananya, Meera and Devika are merged. Week Six integrated recovery checks now cover principal neighbours, younger residents, grandparents and both family-call arcs; principal-neighbour outcome matrices are regression-tested. Full line-by-line Week One continuity, pacing and route-specific callback knowledge review remains active, followed by Chapter Two script/runtime reconciliation.


## Missed first-meeting recovery — 26 December 2026

A source audit found that the Sunday personal visits for Ananya and Meera were hidden unless Candy had already met them on their earlier scheduled day. That made substantial personal scenes unavailable after an ordinary missed encounter, contrary to the relationship-led single-playthrough promise.

The recovery pass changes that:
- The Saturday shared gathering records the three core neighbours as encountered when Candy attends; all three are visibly present in the opening scene.
- Sunday personal visits for Ananya, Meera and Devika remain available even if their earlier first encounter was missed. Entering the visit records the appropriate meeting flag and memory.
- The Sunday Ananya/Meera scenes use opening dialogue that works as either a first proper conversation or a continuation.
- Devika's later arc can begin after a genuine later meeting, including the Sunday visit or Saturday gathering, rather than requiring only the Thursday folder-return event.
- This does not manufacture the Thursday folder memory or unlock callbacks that depend on that specific event.

Automated coverage verifies the Sunday options with an empty flag set, the Saturday meeting flags, and the later Meera/Devika arc entry conditions. Further recovery review remains active for a player who skips both the Saturday gathering and all Sunday visits; later scheduled first-meeting opportunities must remain available in the wider campaign.


### Sunday route-access correction

The Sunday neighbour detour is now reachable after either the family lake outing or the solo lake outing, not only after choosing to stay home. The player can head home directly or take the lane detour before returning. The home route retains its own direct walk option. This keeps the optional visits discoverable without forcing Candy to abandon the chosen Sunday morning activity.

The Saturday gathering's short greetings now explicitly establish a first encounter with each of Ananya, Meera and Devika when the player attends. A player who skips both the Saturday gathering and the optional Sunday visits still needs a later scheduled first-meeting recovery; that remains part of the wider missed-arc audit.


### Later first-meeting recovery

The wider missed-encounter audit now adds a second safety net: if Candy skips the Saturday gathering and every Sunday neighbour visit, the first scheduled Week Two arc slot becomes a proper first introduction instead of silently withholding the arc. Ananya's recovery is Tuesday morning at her home, Meera's is Monday morning on the green path, and Devika's is Wednesday evening at the tea stall. Each recovery scene contains the core first-stage subject matter and marks the character as met, so later stages remain available without replaying a first-week scene. These are recovery variants, not extra mandatory scenes for players who already met the character.


### Complete first-week scene time metadata

The 28 opening and early Tuesday beats that previously lacked day/period metadata now carry explicit Monday or Tuesday timestamps. All 258 executable Week One beats have a valid day and one of the four daily-world periods. The earlier descriptive label “Late Morning” is normalized to the world-clock period “Morning” so scheduled NPC presence, scene headers, journal dates and save summaries use the same time vocabulary. The Beat type now rejects unsupported period strings, and an automated regression test covers every scene.


## Historical route audit — 26 December 2026

After the Sunday neighbourhood-detour recovery was added, the executable Chapter One graph reports:

- **258 story beats**
- **23,090 words across all branches**
- **5,332 words on the shortest complete route**
- **10,503 words on the longest complete route**
- **186,580,018,987,794,432,000 complete routes**

The audit was printed by the automated route-metrics test in CI run 51936025971. The 140-word increase in all-branch content and 409-word increase in the longest route come from making the Sunday personal-visit path reachable after either lake outing. These remain authored-content measurements, not measured playtime. At 150 words per minute, the longest route is roughly 70 minutes of reading; free-roam activity, phone interactions, scene transitions and player pacing are additional and remain unmeasured. Do not inflate the chapter to chase a duration target.


## Historical route audit — 26 December 2026 (Sunday family-call access)

After the Sunday family group call was made reachable from lake, neighbourhood-walk and personal-neighbour routes, the automated source audit reports:

- **258 story beats**
- **23,175 words across all branches**
- **5,357 words on the shortest complete route**
- **10,880 words on the longest complete route**
- **249,389,134,290,616,320,000 complete routes**

These figures were printed by the route-metrics test in CI run 51939728526. Relative to the previous audit, the 85-word all-branch increase and 377-word longest-route increase come from the additional Sunday call choices and the ability to combine an outing/personal visit with the family group call. These are authored-content measurements, not measured playtime. At 150 words per minute, the longest route is about 73 minutes of reading; exploration, interactions, travel, transitions and player pacing are additional and unmeasured.


## Historical route audit — 26 December 2026 (Sunday home-call access)

After adding the family group-call option after the Sunday kitchen, radio and rest activities, the automated source audit reports:

- **258 story beats**
- **23,229 words across all branches**
- **5,357 words on the shortest complete route**
- **10,880 words on the longest complete route**
- **254,931,115,052,630,016,000 complete routes**

These figures were printed by the route-metrics test in CI run 51940093763. The 54-word all-branch increase and larger route count reflect the additional Sunday call choices after home activities. The shortest and longest route word counts are unchanged. These remain authored-content measurements, not measured playtime.


## Historical route audit — 26 December 2026 (Saturday homecoming readability pass)

The Saturday evening family conversation was tightened from one 410-word block into two sequential beats of 159 and 164 words. The edit removes repeated explanation while preserving the stay-home/attended continuity, both optional follow-up choices and all relationship outcomes. The Devika folder-return line was also corrected to retain Candy's first-person perspective.

The automated route-metrics test in CI run 51942678716 reports:

- **259 story beats**
- **23,142 words across all branches**
- **5,270 words on the shortest complete route**
- **10,793 words on the longest complete route**
- **254,931,115,052,630,016,000 complete routes**

Compared with the previous audit, the added sequential beat increases the beat count by one, while the tightened prose reduces all-branch and complete-route text by 87 words. The complete route count is unchanged. These are authored-content measurements, not measured playtime.


## Historical route audit — 26 December 2026 (missed-introduction continuity pass)

The Saturday evening neighbour reflection now remains accurate even when Candy has missed all three first introductions: his impressions are explicitly grounded in what Ajja and Ajji describe, and the optional follow-up asks them what each neighbour contributed. The scene remains optional and preserves the existing choices and outcomes.

The automated route-metrics test in CI run 51943503266 reports:

- **259 story beats**
- **23,130 words across all branches**
- **5,272 words on the shortest complete route**
- **10,781 words on the longest complete route**
- **254,931,115,052,630,016,000 complete routes**

The all-branch total is 12 words lower than the previous audit after the revised family-led description. The shortest route increases by two words and the longest decreases by twelve; the complete route count is unchanged. These are authored-content measurements, not measured playtime.

## Latest reproducible route audit — 27 December 2026 (current main)

The current executable Chapter One source was measured by the automated route-metrics test in GitHub Actions run [#51991119844](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51991119844), on merged main commit `1ae7c1332e13299a7041d33bd0374d3c0c0f0b1d`. The reproducible output is:

- **263 story beats**
- **23,433 words across all branches**
- **5,415 words on the shortest complete route**
- **10,865 words on the longest complete route**
- **764,793,345,157,890,048,000 complete routes**

These are current source-derived authoring metrics, not measured playtime. They supersede the earlier 259-beat audit immediately above, which predates the latest Chapter One additions. The merge of PR #131 changed route regression coverage and handoff documentation only; it did not alter runtime story content. The test suite on this main commit passed 282 tests, story/relationship validation, TypeScript checking and production build. This is automated verification, not a manual playthrough.



## Runtime continuity addition — 27 December 2026

The in-world phone already provides distinct daily check-ins from Amma and Nandini from Day One through the first six weeks. Those messages have character-specific prompts and optional replies, with family chats, contacts, notifications and direct calls available from the start. Chapter One's Monday closing narration now acknowledges the two incoming family check-ins without reproducing their content in the screenplay. The Friday individual calls and Sunday group video call remain optional; the daily phone system carries the ordinary contact on days when Candy does not call.

The executable story source is `src/story/chapter-1.ts`. The daily message system and its six-week coverage are implemented in `src/story/family-checkins.ts` and tested in `tests/family-checkins.test.mjs`. The Monday narrative acknowledgement is covered in `tests/story.test.mjs`.


## Runtime editorial correction — 29 December 2026

The current Chapter One runtime remains `src/story/chapter-1.ts`; this screenplay is a planning reference, not a verbatim runtime export. The runtime correction branch `avi/chapter-one-dialogue-flow-roman-kannada` makes the following player-facing changes:

- Kannada is written only in Roman letters. No Kannada Unicode characters remain in the Chapter One runtime source.
- Spellings favour immediate readability (for example, `Howdu`, `tumba`, `nanu`, `ninu`, `hogbeku`) rather than academic-looking doubled vowels.
- Three low-stakes neighbour-response menus were rewritten as concise first-person narrated exchanges. Their selected responses remain visible in the scene, and each beat advances through the ordinary **CONTINUE** action without hiding a dialogue line.
- Meaningful choices and actual activity decisions remain interactive. The four central story-choice target remains the editorial authority; routine topic prompts are not to be counted as central choices.
- Regression tests were updated for Romanised Kannada, missed-scene dialogue and the continue-only beats. The last recorded CI run before these corrections failed four tests; the corrections have not yet received a new exact-head CI run. Do not claim verification until a fresh run passes.

This pass does not claim to have completed the full Chapter One continuity, pacing, choice-accessibility or runtime reconciliation audit. Those remain open release gates.


## Exact-head verification correction — 29 December 2026

The earlier status note above is superseded by the completed GitHub Actions run. Verify game run [#52381852989](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52381852989) completed successfully on the Chapter One code/test head `5f13ac40fdde3e756390554cfd1d9b40d900c211`. The job completed all of the following successfully:

- Story and relationship validation.
- Full automated test command.
- TypeScript checking.
- Vite production build.

The exact-head result confirms that the Romanised Kannada assertions, missed-encounter expectations, visible-response safeguards and existing regression suite pass together on that code commit. It does **not** close the broader editorial release gates: full chronology/knowledge audit, route accessibility, choice-cadence review, prose repetition and runtime-to-screenplay reconciliation remain in progress. No manual playthrough or measured playtime is claimed. PR #371 remains open, draft and unmerged while the complete Chapter One audit continues.


## Choice-collapse correction — 29 December 2026

The initial 25-beat collapse was too broad: several no-effect choices still led to distinct dialogue, information or activity branches. Those alternatives are meaningful even when they do not change relationship stats. They have been restored as interactive choices.

The three rewritten beats are `saturday-ananya-personal`, `saturday-meera-personal` and `saturday-devika-personal`. Each now contains its chosen first-person response in visible narration and uses the existing next-beat CONTINUE action. The temporary `autoChoice` mechanism was removed from the story type and renderer so no authored response can be silently hidden. Regression coverage checks that the selected response remains visible and no choice menu is shown.

This correction supersedes the earlier 25-beat scope. The graph tests now follow the choices the player actually sees rather than counting hidden alternatives as playable routes.


## Romanised Kannada readability pass — 29 December 2026

A conservative spelling pass now uses the agreed familiar forms consistently across the runtime: `howdu`, `nod-` forms, `hog-` forms, `hel-` forms and simpler everyday spellings where the longer transliteration was unnecessarily academic. English loanwords inside Kannada sentences retain normal English spelling (for example, `traffic`, `room`, `camera`, `photo`, `brand`, `paper`, `notice` and `bakery`). Proper names use their established English spellings. The voice test guards representative examples and rejects the most distracting phonetic English spellings. This is a readability standard, not a claim of formal linguistic transliteration.


## Visible-response correction — 29 December 2026

The three remaining low-stakes response beats no longer use a hidden automatic-choice field. Each is authored as a first-person narrated exchange containing the chosen Candy response, then advances through the standard CONTINUE button. This preserves the dialogue instead of silently dropping the response label. The renderer and Beat type no longer contain the temporary `autoChoice` mechanism.


## Current implementation checkpoint — 29 December 2026

The temporary `autoChoice` implementation has been removed completely. The three low-stakes Saturday neighbour exchanges are now authored as first-person narrated scenes containing Candy's chosen response, then advance via the existing CONTINUE button. The player no longer loses the response line behind a generic button. Route graph tests now use only player-visible options, simulate positive and negative story flags, apply entry flags, and follow the renderer's next-beat fallback only when no eligible choice is available.

Latest code/test head: `6dc6b1d9b16663cfb3dfef4baeef51dc62940a78`. The earlier Verify run #52381852989 passed on `5f13ac40fdde3e756390554cfd1d9b40d900c211`; no fresh Actions run has been observed for the later visible-response and flag-aware route changes. Latest-head verification remains pending.


A final small consistency pass aligned several recurring forms with the guide's familiar spoken spellings (`neevu`, `chennagittu`, `hagidre`, `hogu`, `ideya`, `ade`). Character dialect remains intact; this is not a formal transliteration scheme.


The earlier conservative spelling pass completed 109 word-level replacements. A follow-on normalization pass simplified remaining high-friction forms (`ii` to `ee`, `aaytu` to `aytu`, `aaytaa` to `ayta`, `hoogoona` to `hogona`, `beeda` to `beda`, `saasive` to `sasive`, and `kaanuttide` to `kanstide`) and restored standard English spelling for loanwords such as `gloves`, `biscuit`, `sorry` and `Hi`. A regression test rejects the old forms. The current exact-head CI remains pending.


## Choice-cadence consolidation — 29 December 2026

The current runtime now matches the updated high-priority screenplay direction: the Saturday task selector has three genuine tasks, and the Sunday veranda hub has six earned callbacks rather than seventeen separate prompts. The four non-task Saturday follow-ups and twelve detailed Sunday callbacks are preserved in `docs/CHAPTER-1-DEFERRED-CALLBACK-RESERVE.md` for later ordinary interactions or the People journal. The live callback hub retains only the three general neighbour callbacks, one attended-community callback and two grandparents' memory callbacks; all are one-shot and knowledge-gated.

## Latest Chapter One editorial pass — 29 December 2026 (Wednesday route de-duplication)

The Wednesday evening Meera-specific and route-neutral recaps now converge on one shared `wednesday-evening-bakery` beat. The bakery description and invitation are no longer duplicated in both branches. The Meera route identifies her through Candy's description before Srinivasa responds; the route-neutral branch ends without leaving an unanswered question. The route crosswalk and missed-encounter regression test reflect this structure. Friday's Nandini course conversation now keeps her at the consideration stage rather than claiming she has enrolled; this preserves the later C2-57 continuity where she is still exploring the idea. Arjun's Friday call now answers both possible closing responses in separate short scenes. The Sunday-night closing narration now makes clear that Chapter One ends after the first week of a longer stay, not at Candy's departure. The quiet Saturday garden-memory route also no longer promises an unimplemented Sunday morning tour; the scene ends on a concrete detail about Ajji checking the surviving plants. The attended Saturday rota scene now explicitly identifies the mistaken Tuesday entry beside Ananya's name before she corrects it to Wednesday, matching her earlier availability and school-pickup constraint.

Pre-consolidation snapshot (29 December 2026, before the latest choice-cadence, speaker-attribution and tea-stall edits): an independent source-only calculation using the same visible-choice, positive/negative flag, entry-flag, choice-effect and fallback rules as the route-metrics test reported:

- **262 story beats**, all reachable from the prologue.
- **23,618 words across all visible branches.**
- **5,978 words on the shortest flag-valid route.**
- **12,043 words on the longest flag-valid route.**
- **27,261,005,131,377,819,648,000** complete flag-valid graph routes.
- No unresolved declared destinations, backward day/period transitions, Kannada Unicode characters or exact repeated long sentences were found by the independent source scan.

These are static source measurements, not a fresh test run, manual playthrough or measured playtime. Latest-head CI remains pending. The full character-specific Romanised Kannada voice pass and representative-route editorial read-through remain open.

## Duplicate-destination dialogue consolidation — 29 December 2026

Five low-stakes dialogue menus have been consolidated because every option in each menu led to the same next scene and offered no distinct outcome. The Tuesday shopkeeper exchange, Wednesday Meera greeting, Thursday Devika folder-return response, Thursday Devika introduction reply and Friday Appa call now carry the response in the visible scene text and continue directly. The original conversational information remains present.

The Devika introduction's former two options both awarded the same additional familiarity point and led to the same scene. That point has been moved into each preceding folder-return route: both routes now award two familiarity points in total, while preserving their distinct trust-versus-respect difference. No meaningful activity choice, route, flag or relationship outcome was removed.

Regression tests cover the visible responses, unchanged destinations and Devika's preserved relationship totals. The previous static route metrics above predate this pass and must be recalculated from the current source before being quoted as current. Exact-head CI is still pending; this is an editorial/source change, not a verified test result.

## Romanised Kannada loanword and proper-name cleanup — 29 December 2026

The final source scan found three remaining English loanwords written phonetically inside Kannada dialogue. They now use their normal English spellings: `tension`, `file` and `phone`. The shopkeeper's family-name reference now uses canonical `Rao`, and Devika's surname is consistently `Menon`, matching the character bible. Voice regression tests reject the old phonetic forms and assert the canonical names.

A source-only check after the four speaker-attributed reply beats found 266 Chapter One scene keys, no unresolved `next` destinations, no Kannada Unicode characters and none of the known disallowed spellings. The four new Candy response beats are inserted into existing routes. This is a static scan only; it is not an executed test suite or proof that every flag-gated callback is reachable. Exact-head Actions verification remains pending.

## Romanised spelling regression correction — 29 December 2026

The voice test contained a contradictory assertion: it rejected the guide-approved spelling `aytu` while also requiring `aytu` to appear in player-facing text. The banned-form list now rejects `aaytu` and permits `aytu`, matching the voice guide. A source scan confirms that no banned form remains in the Chapter One runtime. The test change has not yet been executed in CI.

## Speaker attribution after choice consolidation — 29 December 2026

The Meera greeting, both Devika introduction exchanges and the Friday Appa call use separate Candy-speaker response beats. The Tuesday shopkeeper directions also have their own Shopkeeper-speaker beat after Candy's reply. NPC dialogue remains attributed to the NPC, and Candy's continuous replies are displayed as Candy rather than embedded under another character's speaker label. These five added speaker-attributed beats increase the runtime scene-key count from 262 to 267; each sits on an existing route and has explicit day/period metadata. Regression tests check the speakers, response text and destination chains.

## Tea-stall regulars voice pass — 29 December 2026

The two recurring tea-stall locals are now identified in Chapter One as **Shankar**, a retired bus conductor, and **Basavaraj**, an auto-rickshaw driver. Their exchanges are presented as Candy's first-person observation, with Shankar's route/notice-board memory and Basavaraj's passenger/traffic perspective kept distinct. The generic `Regular 1` speaker labels have been removed. A voice regression test guards both names and their work-grounded distinction.

## Tea-stall route continuity — 29 December 2026

The first tea-stall scene no longer says Candy leaves before the follow-up conversation occurs. He takes his first sip while Shankar and Basavaraj continue their exchange, then finishes the tea and heads towards Ananya's garden at the end of the follow-up beat. A regression test guards the order and destination.

## Tuesday shop-to-tea route verification — 29 December 2026

A route regression now checks the full Tuesday chain: Ravi Stores → Candy's reply → Shopkeeper directions → shop follow-up → tea-stall choice → Shankar/Basavaraj exchange when tea is ordered → Ananya's garden. Declining tea still joins Ananya directly. The test also checks the speaker-specific response beats and both route destinations.

## Saturday group speaker-attribution pass — 29 December 2026

The Saturday work-site conversations that contain several neighbours speaking now use Candy's first-person narration instead of displaying one neighbour as the speaker for the entire exchange. This covers the Ananya/Meera planting discussion, Meera/Devika photo review, watering-list conversation, rota correction, tool carry, tea-time group chat and Meera's maintenance follow-up. A regression test checks the narration speaker and first-person point of view for all seven beats.

## Family-scene speaker attribution — 29 December 2026

The Saturday evening family conversations and Sunday lakeside family exchanges now use Candy's first-person narration where Ajja, Ajji and other family members share the dialogue. This prevents a single family member's speaker label from appearing over a multi-person exchange. Seven family group beats are covered by a regression test alongside the seven Saturday neighbourhood group beats.

## Saturday evening metadata safeguard — 29 December 2026

The Saturday evening family scenes retain their original living-room background, Saturday/EVENING clock metadata and Sunday handoffs after the multi-speaker narration rewrite. A regression test now checks all four scenes, the home-to-reflection transition, both optional reflection destinations and their Sunday return.

## Thursday market continuity — 29 December 2026

The mustard-seed shop directions are now given once: the first shopkeeper beat points Candy to the next shop, and the follow-up conversation refers back to those directions rather than pointing it out again. A regression test protects the sequence and the return to the Devika encounter.

## Saturday rota narration preservation — 29 December 2026

The multi-speaker narration rewrite retains Devika's original practical follow-up: she photographs the corrected rota, sends it as a draft to the residents' group, and invites day swaps before Monday. Existing regression tests continue to guard the provisional status and the Wednesday correction.

## Remaining same-destination choices — 29 December 2026

A fresh source scan finds only three menus with multiple choices sharing a destination: the Sunday Ananya, Meera and Devika personal follow-ups. These are intentional and remain interactive because their options produce distinct familiarity/trust versus respect outcomes. No other duplicate-destination dialogue menus remain.

## Current Chapter One source-level word count — 29 December 2026

The latest independent source calculation at code/test checkpoint `1366d06fadbffb45603a678267653554bb696cb2` reports **23,294 all-branch player-visible words**, **5,722 words on the shortest flag-valid route (91 beats)** and **11,804 words on the longest flag-valid route (158 beats)**. The attended anchor route contains 110 beats and 8,129 player-visible words. The graph contains 2,771,278,344,478,457,856,000 complete flag-valid routes. These are static source measurements using the same visible-choice, flag, entry-flag, choice-effect and fallback rules as the route-metrics test; they are not executed test output or measured playtime. The older 23,866 / 9,338 figures are superseded.


## Route-metric verification correction — 29 December 2026

The latest available Verify attempt (#52383926022) reached the automated suite but the `tests/story.test.mjs` process exhausted Node's 4 GB heap inside the Chapter One flag-aware route-metric test. 741 other tests completed before that test file terminated with SIGABRT. This was a test-analysis memory failure; it was not a failing story assertion. The route-metric memoization now retains only flags that can affect choices reachable from the current scene, so expired one-shot flags no longer distinguish equivalent route states. Fix commit: `c5ff978dbf2d02a0cc3d2764ee034b4c2922da9b`. The documentation/handoff update followed in `4bb6f087037ce99a97bec650e8b67a08b22e15bd`. No Actions run exists for the corrected head yet, so selected-path counts, tests, typecheck and build remain unverified at the current head. Do not reuse the stale route metrics earlier in this document as current figures.


## Runtime editorial correction — Tuesday dialogue attribution (29 December 2026)

The Tuesday breakfast, shopkeeper follow-up and shopkeeper-directions beats now use first-person narration where the text contains Candy's actions or several speakers. Ananya's Tuesday introduction, brief introduction, garden/WhatsApp invitation and goodbye remain character-led beats but contain only lines she could actually say. This corrects a presentation mismatch: the runtime displays a named speaker's portrait and name above the entire text, so third-person stage directions must not be placed in a character's speaking panel. The runtime is authoritative; tests in `tests/chapter-one-voice.test.mjs` protect this rule for the corrected Tuesday scenes.


## Runtime editorial correction — Wednesday dialogue attribution (29 December 2026)

The first Meera encounter and Wednesday evening family conversation have been cleaned up so the character portrait/name is shown only when the named character is actually speaking. Candy's answer is now direct dialogue; Meera's work and brief follow-up beats remain direct dialogue; action-heavy photo discussions and multi-speaker evening exchanges use first-person narration. The invitation, missed-encounter route, chemistry/familiarity/respect choices and all onward destinations are preserved. Regression coverage is in `tests/chapter-one-voice.test.mjs`.


## Runtime editorial correction — Thursday dialogue attribution (29 December 2026)

The Thursday shopping and first Devika encounter have been revised so named-character panels contain spoken lines only. Ajji's list, Ajja's directions, the shopkeeper exchange, and the return-home conversation now use first-person narration where Candy's actions or multiple speakers are present. Devika's greetings, thanks, introduction and brief follow-up remain her direct dialogue. The two distinct folder-return approaches and their familiarity/trust versus familiarity/respect outcomes are unchanged.


## Runtime editorial correction — Friday and Saturday dialogue attribution (29 December 2026)

Friday's reading and garden beats and Saturday's gathering/home-route exchanges now distinguish spoken dialogue from Candy's first-person actions. Named character panels remain for direct replies; scenes with several speakers, physical actions and Candy's responses use narration. The Saturday task selector and all three contribution routes remain unchanged, as do the opt-in gathering and reconsideration routes.


## Runtime editorial correction — prologue and grandparents dialogue attribution (29 December 2026)

The prologue motivation prompt now displays only Nandini's spoken question. The multi-speaker motivation response, neighbourhood conversation, dinner exchanges and grandparents' house-memory scenes use first-person narration where appropriate. Direct Ajja/Ajji replies remain character-led. The motivation flags, memory callbacks and route destinations are unchanged.


## Runtime editorial correction — Sunday family and optional neighbour scenes (29 December 2026)

Sunday's family outing, home activities, relationship callbacks, optional neighbour visits, family call and personal-topic follow-ups now use first-person narration when Candy's actions or multiple speakers are part of the beat. Short direct replies remain character-led. The optional Ananya, Meera and Devika visits and all their existing choices and callback destinations are preserved.


## Parenthetical translation cleanup — 29 December 2026

Removed five parenthetical English translations from player-facing Romanised Kannada in the Wednesday route directions, Friday neighbourhood notice, Saturday Ananya and Devika task exchanges, and Sunday veranda close. Where clarity mattered, the English meaning now appears as natural first-person context or narration rather than a bracketed gloss. The regression in `tests/chapter-one-voice.test.mjs` checks that those beats contain no parenthetical translation and retain the contextual explanation. This is an editorial/source change; exact-head tests and build remain pending.


## Route-metric memoisation correction — 29 December 2026

A follow-up inspection found that the reachable-gate-flag helper introduced for the route-count memory optimisation was defined and tested, but neither route-counting function actually used it when constructing memoisation keys. Both functions still keyed on every historical gate flag, so the earlier optimisation claim was incomplete. The two route counters now use a shared `routeMemoKey` helper that retains only flags capable of affecting a choice reachable from the current beat. Regression assertions verify that a live Saturday plan flag distinguishes Saturday route states, while the same stale flag no longer distinguishes terminal Sunday states. Commit: `a0bb95c82a3b9cf381c3d0e83997fd1816734730`. This is a source/test correction only; exact-head execution, route metrics, typecheck and production build remain unverified until a workflow runs successfully.


## Character-presentation attribution cleanup — 29 December 2026

The existing character-presentation regression requires a portrait/expression cue to point only at a beat whose speaker is a named character. The latest dialogue-attribution pass had changed nine previously character-led beats to Candy POV narration, but their old character presentation entries remained. Removed those stale cues from `src/story/presentation.ts` for `dinner-full`, `dinner-more`, `wednesday-meera-photo`, `wednesday-meera-close`, `saturday-ananya`, `saturday-meera`, `saturday-devika`, `saturday-chat` and `sunday-close-people`. These beats now correctly use the renderer's narration presentation rather than a mismatched character portrait. Commit: `3624089ee5babee90ed11fb31b84eca372ad8f9b`. This is a source correction; exact-head test/build execution remains pending.


## Final dialogue-attribution and route-metric pass — 29 December 2026

- A fresh speaker/action scan found nine remaining mixed beats whose named-character panel contained Candy's actions, third-person stage directions or multiple speakers: arrival-kitchen, arrival-coffee-chat, arrival-family-chat, arrival-town-chat, wednesday-ask, thursday-market-chat, friday-garden-ananya, friday-ananya-work and tuesday-evening-veranda.
- Preserved direct character moments by splitting the opening Saraswathi, Srinivasa and Wednesday directions exchanges into character-led dialogue followed by first-person narration beats. The other six mixed exchanges now use narration while retaining their quoted dialogue, choices, effects and destinations.
- Added regression coverage for all nine corrections, the three new narration beats, and the unchanged choice destinations.
- The source contains 270 unique beats, all reachable through flag-valid routes. Static graph traversal finds no unresolved destinations; all beats retain day/period metadata. The updated flag-aware source calculation reports 23,290 all-branch words, a 5,720-word / 91-beat shortest route, an 11,800-word / 158-beat longest route and 2,771,278,344,478,457,856,000 complete flag-valid routes.
- A source-only chronology scan found no backward day/period transitions. The Friday personal-veranda beat respects the earlier Saturday-plan conversation. Wednesday's evening recap is now route-neutral after either the green-path or town-square route; Wednesday homecoming no longer repeats earlier road-learning details and now reflects the town's morning rhythm. Ananya's first response no longer repeats her self-introduction. Meera's shared close no longer assumes Candy introduced himself; only the branch where he does so acknowledges his name, and the first-meeting exchange no longer repeats the stay-duration question or stacks multiple farewells. Nandini's course conversation separates her initial interest, specific hesitation, reasons for wanting the course and the later one-session advice choice; she remains unenrolled. The shopkeeper clarifies Candy's Kannada naturally rather than relying on a literal English gloss. Sunday's opening reflection asks a distinct question instead of restating the Kannada question in English. Saturday's shared dinner text works whether Candy attended the gathering or stayed home, and both Ajja replies are explicitly attributed. The Sunday callback hub uses neutral narration after all six callbacks; Candy's Sunday family narration uses his familiar name for Ajji; the Sunday closing lines avoid literal English glosses. All 208 Narration beats pass a quote-aware first-person scan: no second-person address or narrator-name violations remain outside direct dialogue. The regression helper excludes straight, curly and single-quoted dialogue correctly. The attended anchor route contains 110 beats and 8,129 words, covering all three principal introductions, Nandini's course conversation, Saturday's gathering/task and Sunday's family lake outing. Thirteen focused source assertions pass; these are not a substitute for automated tests. A fresh speaker scan found no remaining mixed action/dialogue beats; the remaining first-person Ananya routine scene is direct character speech.
- Three further mixed speaker-panel beats were corrected after the nine-beat pass: `arrival-help`, `arrival-rest` and `friday-gloves` now use first-person narration because they combine character dialogue with Candy's actions or observations. The two arrival lines are explicitly quoted inside the narration so the first-person voice regression can distinguish dialogue from narrator address. Regression coverage was added in `tests/chapter-one-voice.test.mjs`.
- The Friday noticeboard's quick-read route no longer says Candy read the notice twice. The optional detailed branch carries the extra event description and Ananya's plant list; its follow-up now uses the correct `afternoon-lane` background rather than the morning palette. Regression coverage checks the route's read-depth distinction and time-of-day presentation.
- The current source contains 270 unique beats, all reachable through valid flag states; no duplicate IDs, unresolved destinations, missing day/period metadata, cycles or backward calendar transitions. A quote-aware scan of all 208 Narration beats finds no second-person address or narrator-name violations outside direct dialogue. No mixed action/dialogue beats remain under named-character speakers. No Kannada Unicode, flagged Romanised spellings or parenthetical English glosses remain.
- Current static route metrics: 23,294 all-branch words; 5,722 words / 91 beats on the shortest route; 11,804 words / 158 beats on the longest route; 2,771,278,344,478,457,856,000 complete flag-valid routes. The 110-beat attended anchor route contains 8,129 words. These are source calculations, not executed tests or measured playtime.
- Latest source/test checkpoint: `1366d06fadbffb45603a678267653554bb696cb2`. No `pull_request` or `push` Actions run is attached to this exact head. Automated tests, typecheck and production build remain unverified; do not treat static checks as CI.


## Exact-head runtime node register — 29 December 2026

The day-by-day crosswalk above explains the main route and major branch behaviour. This supplement closes its remaining ID-level gaps: every runtime key that was not explicitly named in the earlier crosswalk is listed below with its authored day, period, presentation speaker and direct destination (where the beat has a single `next`; choice-led beats show an em dash). The register is generated from `src/story/chapter-1.ts` at PR head `1ea5a59b2f1c0e7d8af9258e6ee690c3a87bffe4`; it is a navigation index, not a substitute for reading dialogue or checking choice flags. Together with the explicit IDs in the crosswalk above, it covers all 270 unique runtime scene keys.

### Monday — additional executable nodes

| Runtime ID | Period | Presentation | Direct destination |
|---|---|---|---|
| `prologue-motivation-grandparents` | MORNING | Narration | prologue-departure |
| `prologue-motivation-neighbourhood` | MORNING | Narration | prologue-departure |
| `prologue-motivation-rhythm` | MORNING | Narration | prologue-departure |
| `arrival-kitchen-offer` | AFTERNOON | Narration | arrival-help |
| `arrival-coffee-question` | AFTERNOON | Narration | arrival-family-chat |
| `arrival-family-chat` | AFTERNOON | Narration | veranda-evening |
| `arrival-town-chat` | AFTERNOON | Narration | veranda-evening |
| `arrival-quiet-chat` | AFTERNOON | Narration | veranda-evening |
| `town-changes` | EVENING | Narration | dinner |
| `neighbours` | EVENING | Narration | dinner |
| `quiet-evening` | EVENING | Narration | dinner |
| `arrival-grandfather-memory` | AFTERNOON | Narration | arrival-grandfather-house |
| `arrival-grandfather-house` | AFTERNOON | Narration | veranda-evening |
| `arrival-grandfather-family` | AFTERNOON | Srinivasa | veranda-evening |
| `arrival-grandmother-memory` | AFTERNOON | Narration | arrival-grandmother-routine |
| `arrival-grandmother-routine` | AFTERNOON | Narration | veranda-evening |
| `arrival-grandmother-help` | AFTERNOON | Saraswathi | veranda-evening |

### Tuesday — additional executable nodes

| Runtime ID | Period | Presentation | Direct destination |
|---|---|---|---|
| `tuesday-shopkeeper-directions` | MORNING | Narration | tuesday-shop-followup |
| `tuesday-ananya-garden-chat` | MORNING | Narration | tuesday-ananya-personal-life |
| `tuesday-ananya-work-chat` | MORNING | Narration | tuesday-ananya-personal-life |
| `tuesday-ananya-personal-life` | MORNING | Narration | tuesday-ananya-bye |
| `tuesday-evening` | EVENING | Narration | tuesday-evening-table |
| `tuesday-evening-table` | EVENING | Narration | wednesday-morning |
| `tuesday-evening-veranda` | EVENING | Narration | wednesday-morning |
| `tuesday-evening-quiet` | EVENING | Narration | wednesday-morning |

### Wednesday — additional executable nodes

| Runtime ID | Period | Presentation | Direct destination |
|---|---|---|---|
| `wednesday-path-detail` | MORNING | Narration | wednesday-meera |
| `wednesday-square-detail` | MORNING | Narration | wednesday-square-return |
| `wednesday-square-return` | MORNING | Narration | wednesday-meera |
| `wednesday-meera-photo-followup` | MORNING | Narration | wednesday-meera-client-work |
| `wednesday-meera-client-work` | MORNING | Narration | wednesday-meera-personal-work or wednesday-meera-close |
| `wednesday-meera-photo-eye` | MORNING | Narration | wednesday-meera-personal-photo, wednesday-meera-path-walk or wednesday-meera-close |
| `wednesday-meera-give-space` | MORNING | Narration | wednesday-meera-close |
| `wednesday-meera-brief-followup` | MORNING | Meera | wednesday-meera-close |
| `wednesday-meera-close-extra` | MORNING | Narration | wednesday-afternoon |
| `wednesday-evening-detail` | EVENING | Narration | wednesday-tell-meera |
| `wednesday-evening-places` | EVENING | Narration | wednesday-evening-bakery |
| `wednesday-evening-quiet-extra` | EVENING | Saraswathi | wednesday-quiet |
| `wednesday-ask-followup` | MORNING | Narration | wednesday-path |
| `wednesday-meera-response` | MORNING | Candy | wednesday-meera-work |
| `wednesday-meera-intro` | MORNING | Meera | wednesday-meera-photo |
| `wednesday-meera-brief` | MORNING | Meera | wednesday-meera-brief-followup |
| `wednesday-tell-meera` | EVENING | Narration | wednesday-evening-bakery |
| `wednesday-quiet` | EVENING | Saraswathi | wednesday-end |
| `wednesday-meera-personal-work` | MORNING | Narration | wednesday-meera-personal-photo or wednesday-meera-path-walk |
| `wednesday-meera-personal-photo` | MORNING | Narration | wednesday-meera-photo-reaction or wednesday-meera-close |
| `wednesday-meera-photo-reaction` | MORNING | Narration | wednesday-meera-path-walk |
| `wednesday-meera-path-walk` | MORNING | Narration | wednesday-meera-close-extra or wednesday-meera-close |

### Thursday — additional executable nodes

| Runtime ID | Period | Presentation | Direct destination |
|---|---|---|---|
| `thursday-devika-response` | MORNING | Candy | thursday-devika-intro |
| `thursday-devika-intro-response` | MORNING | Candy | thursday-devika-chat |
| `thursday-devika-help` | MORNING | Devika | thursday-devika-close |
| `thursday-devika-work` | MORNING | Devika | thursday-devika-plain-language |
| `thursday-devika-plain-language` | MORNING | Narration | thursday-devika-close |
| `thursday-devika-client-pressure` | MORNING | Narration | thursday-devika-close |
| `thursday-devika-deadline` | MORNING | Narration | thursday-devika-close |
| `thursday-devika-boundaries` | MORNING | Narration | thursday-devika-personal |
| `thursday-devika-personal` | MORNING | Narration | thursday-devika-close |

### Friday — additional executable nodes

| Runtime ID | Period | Presentation | Direct destination |
|---|---|---|---|
| `friday-ananya-work` | MORNING | Narration | friday-noticeboard |
| `friday-call-nandini` | NIGHT | Narration | friday-nandini-course |
| `friday-nandini-course` | NIGHT | Narration | friday-nandini-course-talk |
| `friday-nandini-banter` | NIGHT | Narration | friday-nandini-room-tour |
| `friday-call-arjun` | NIGHT | Narration | friday-call-arjun-settled |
| `friday-call-arjun-settled` | NIGHT | Narration | saturday-morning |
| `friday-call-arjun-busy` | NIGHT | Narration | saturday-morning |
| `friday-call-amma` | NIGHT | Narration | friday-amma-her-day |
| `friday-amma-her-day` | NIGHT | Narration | friday-amma-walk |
| `friday-amma-room` | NIGHT | Narration | friday-amma-room-detail |
| `friday-call-appa` | NIGHT | Narration | friday-call-appa-response |
| `friday-call-appa-response` | NIGHT | Narration | saturday-morning |
| `friday-personal-notebook` | NIGHT | Narration | saturday-morning |
| `friday-personal-veranda` | NIGHT | Narration | saturday-morning |
| `friday-nandini-course-talk` | NIGHT | Narration | friday-nandini-course-interest |
| `friday-nandini-course-interest` | NIGHT | Narration | saturday-morning |
| `friday-nandini-course-plan` | NIGHT | Narration | saturday-morning |
| `friday-nandini-room-tour` | NIGHT | Narration | saturday-morning |
| `friday-amma-walk` | NIGHT | Narration | saturday-morning |
| `friday-amma-room-detail` | NIGHT | Narration | saturday-morning |

### Saturday — additional executable nodes

| Runtime ID | Period | Presentation | Direct destination |
|---|---|---|---|
| `saturday-home-kitchen` | MORNING | Narration | saturday-home-later |
| `saturday-home-tools` | MORNING | Narration | saturday-home-later |
| `saturday-home-quiet` | MORNING | Narration | saturday-home-later |
| `saturday-home-return-work` | AFTERNOON | Narration | saturday-home-end |
| `saturday-home-return-people` | AFTERNOON | Narration | saturday-home-end |
| `saturday-home-return-quiet` | AFTERNOON | Narration | saturday-home-end |
| `saturday-team-maintenance-ananya` | MORNING | Narration | saturday-tea |
| `saturday-team-maintenance-meera` | MORNING | Narration | saturday-tea |
| `saturday-team-maintenance-devika` | MORNING | Narration | saturday-tea |

### Sunday — additional executable nodes

| Runtime ID | Period | Presentation | Direct destination |
|---|---|---|---|
| `sunday-home-kitchen` | AFTERNOON | Narration | sunday-home-call-choice |
| `sunday-home-radio` | AFTERNOON | Narration | sunday-home-call-choice |
| `sunday-home-rest` | AFTERNOON | Narration | sunday-home-call-choice |
| `sunday-home-call-choice` | AFTERNOON | Narration | sunday-family-video-call or sunday-evening |
| `sunday-community-callback` | EVENING | Narration | sunday-evening-followup |
| `sunday-relationship-ananya` | EVENING | Narration | sunday-evening-followup |
| `sunday-relationship-meera` | EVENING | Narration | sunday-evening-followup |
| `sunday-relationship-devika` | EVENING | Narration | sunday-evening-followup |
| `sunday-solo-reeds` | MORNING | Narration | sunday-lakeside |
| `sunday-solo-walkers` | MORNING | Narration | sunday-lakeside |
| `sunday-solo-quiet` | MORNING | Narration | sunday-lakeside |
| `sunday-ananya-personal` | AFTERNOON | Narration | sunday-evening |
| `sunday-meera-personal` | AFTERNOON | Narration | sunday-evening |
| `sunday-devika-personal` | AFTERNOON | Narration | sunday-evening |
| `sunday-family-call-nandini` | AFTERNOON | Narration | sunday-family-call-arjun |
| `sunday-family-call-arjun` | AFTERNOON | Narration | sunday-family-call-amma |
| `sunday-family-call-amma` | AFTERNOON | Narration | sunday-family-call-appa |
| `sunday-family-call-appa` | AFTERNOON | Narration | sunday-family-call-close |
| `sunday-grandfather-memory-callback` | EVENING | Narration | sunday-evening-followup |
| `sunday-grandmother-memory-callback` | EVENING | Narration | sunday-evening-followup |
| `sunday-ananya-hobby` | AFTERNOON | Narration | sunday-ananya-routine-detail |
| `sunday-meera-private-archive` | AFTERNOON | Narration | sunday-meera-photo-detail |
| `sunday-devika-reading` | AFTERNOON | Narration | sunday-devika-reading-detail |
| `sunday-ananya-routine-detail` | AFTERNOON | Ananya | sunday-evening-followup |
| `sunday-ananya-work-detail` | AFTERNOON | Narration | sunday-evening-followup |
| `sunday-meera-photo-detail` | AFTERNOON | Narration | sunday-evening-followup |
| `sunday-meera-print-detail` | AFTERNOON | Narration | sunday-evening-followup |
| `sunday-devika-reading-detail` | AFTERNOON | Narration | sunday-evening-followup |
| `sunday-devika-free-day` | AFTERNOON | Narration | sunday-evening-followup |

## Route-test cost reduction — 29 December 2026

The previous Verify attempt exhausted Node's 4 GB heap inside `tests/story.test.mjs` after 741 other tests had completed. A review of the current test file found two independent full traversals of the same flag-aware Chapter One route graph: one measured the longest route, and the later metrics test measured shortest/longest routes and route count. The redundant traversal has been removed. The remaining metrics test retains the stronger all-branch content floor (>19,000 words), the >10,000-word longest-route floor, the >3,000-word shortest-route floor, and the meaningful-route-count assertion. This reduces duplicated route-state allocation; it is a code/test optimisation, **not** evidence that the suite now passes.

- Test commit: `d06a2cab3c2d74eb6bb2d3f76d584dab90c357bb`.
- No Actions run is attached to this exact commit yet. Full automated tests, TypeScript checking and production build remain unverified.
- The remaining story acceptance work is still the final screenplay/runtime reconciliation and exact-head verification. Do not mark Chapter One complete until those gates pass.

## Source and screenplay crosswalk integrity refresh — 29 December 2026

A fresh static comparison of the current Chapter One runtime and this screenplay reference found:

- 270 unique runtime scene keys; every scene key is named in the runtime reconciliation index.
- 403 literal `next` destinations; zero destinations point to a missing scene.
- All 270 scenes carry valid day and period metadata.
- All 270 scenes are reachable from `prologue` in the authored source graph; no orphan scene was found.
- No source-graph edge moves backwards in the Monday–Sunday / morning–night calendar order.
- No exact repeated player-facing sentence of nine or more words was found by a normalized source scan.
- No TODO/FIXME/TBD or placeholder-text marker was found in the Chapter One runtime source.

These are static source/document checks, not executed automated tests, a manual playthrough or a measured runtime. The final acceptance gate remains exact-head automated verification, TypeScript checking and production build, followed by resolution of the PR's divergence from `main` at the controlled integration stage.

## Sunday closing-scene staging correction — 29 December 2026

The terminal `sunday-end` narration describes the living room (the fan, sink, folded newspaper and armrest) but its scene metadata still selected the veranda background. The scene now uses `living-room`; its Sunday/NIGHT timing and prose are unchanged. Added a regression check for the location staging and the concrete indoor details.

- Runtime source commit: `d633c2fb4ac379bf7c085989b98954371fdd3302`.
- Regression commit: `80075bac69640d5343a3dc72a0c822fd93be706b`.
- Exact-head automated execution remains pending; the correction is source-reviewed but not yet CI-verified.

## Final narration and language safeguard refresh — 29 December 2026

A fresh source-level rerun of the existing voice safeguards on the current runtime found 208 Narration beats and zero unquoted second-person or narrator-name violations. All seven days contain Romanised Kannada in direct character dialogue, and none of the guide's flagged Romanised spellings were found. This confirms the source currently matches the static voice rules; it does not replace a fluent native-speaker review during release preparation or an executed test run.

- Runtime source under review: `d633c2fb4ac379bf7c085989b98954371fdd3302`.
- Voice regression source: `80075bac69640d5343a3dc72a0c822fd93be706b`.
- Exact-head CI remains pending.

## Monday coffee-first route completion — 29 December 2026

The guest-room choice labelled “modalu coffee, amele room!” previously acknowledged the player's preference but advanced directly to the guest-room scene without showing the coffee. It now routes through `arrival-coffee-first`, a short first-person beat that shows Ajji serving the cup and Candy finishing it before he takes his bag upstairs. The freshen-up-first route remains unchanged. The Monday runtime crosswalk above now records both sequences.

- Runtime source commit: `e20fd324b9d41575882e1e7ab05323d03aaefa20`.
- Regression commit: `5684bf7235a1548f9e38f873b27dbfd6b56a0e1c`.
- Exact-head automated execution remains pending.

## Latest Chapter One route and staging audit — 29 December 2026

Two small Monday arrival issues were corrected during the final route read:

- `settle-room`, `arrival-unpack` and `arrival-window` now use the bedroom background because they take place in Candy's guest room; the prose and destinations are unchanged.
- The “coffee first” choice now passes through `arrival-coffee-first`, showing Ajji serving the coffee and Candy finishing it before he takes his bag upstairs. The freshen-up-first route is unchanged. The Monday runtime crosswalk records both sequences.
- `sunday-end` uses the living-room background, matching the indoor details in its closing narration.

Fresh static checks on the resulting runtime source:

- 271 unique scene keys and 404 literal `next` destinations; zero unresolved destinations.
- All 271 scenes have a speaker, player-facing text, background, day and period; all are reachable from `prologue` in the source graph.
- No backward day/period transitions or exact repeated player-facing sentences of nine or more words.
- 209 Narration beats; zero unquoted second-person or narrator-name violations.
- Romanised Kannada appears in direct character dialogue on all seven days; no flagged spellings from the voice guide were found.

These remain static source checks, not executed automated tests, a manual playthrough or measured playtime. The previous source-derived route word counts predate the new coffee-first beat and must be recalculated from the exact final source/test head before being quoted again. Exact-head automated tests, TypeScript checking and production build remain unverified.

- Guest-room background source: `0ca126b1b2130b1c024a0082ff15a5335898837d`.
- Guest-room regression: `dd7dd75df00c2af25e18136718c0ea5ce9ded3dd`.
- Coffee-first route source: `e20fd324b9d41575882e1e7ab05323d03aaefa20`.
- Coffee-first regression: `5684bf7235a1548f9e38f873b27dbfd6b56a0e1c`.

## Additional room-staging reconciliation — 29 December 2026

The Friday personal-time and family-call scenes that visibly show Candy's guest room now use the `bedroom` background: `friday-personal-evening`, `friday-personal-notebook`, `friday-amma-room` and `friday-amma-room-detail`. The Sunday stay-home rest scene `sunday-home-rest` also now uses `bedroom`, matching its upstairs-room, fan and curtain description. Added regression assertions for the Friday and Sunday staging. A follow-up heuristic scan found no other clear bedroom/veranda mismatch; the remaining guest-room references are spoken or remembered while the characters are in the living room or on the veranda.

- Friday source: `1da78ceaec844d627c49bfd9e3e44c1c2c94a880`; Friday regression: `d3641276d4481d069de7df7923bc1e906241f3e7`.
- Sunday source: `435d06d7b7e6adca59391ccbd1b29bf352a227b3`; Sunday regression: `95868a46c1af3dbd60dcc9552a6203a1f66eb2de`.
- These remain source-reviewed changes, not CI-verified results.

## Recalculated Chapter One route metrics — 29 December 2026

The route metrics were recalculated after adding the coffee-first arrival beat, using the same flag-aware memoisation and whitespace word-count rules as the consolidated route-metrics test:

- All player-visible branch text and choice labels/responses: **23,349 words**.
- Shortest flag-valid complete route: **5,758 words**.
- Longest flag-valid complete route: **11,824 words**.
- Complete flag-valid route count: **2,771,278,344,478,457,856,000**.
- Memoized route states visited: **1,928**.

The route count matches the previously recorded source metric; the word totals reflect the additional coffee-first scene. These are source-derived metrics, not CI output or measured playtime. The existing tests retain thresholds of 19,000 all-branch words, 10,000 longest-route words and 3,000 shortest-route words. Exact-head execution is still pending.

## Deferred visual-background handoff — 29 December 2026

A check against the current `main` renderer confirms that `src/main.ts` applies the beat's background as the `.scene-<background>` class and imports only `src/style.css` for the scene presentation. The current stylesheet has dedicated scene classes for the established backgrounds but does not define `.scene-arrival`, `.scene-market-street` or `.scene-meera-studio`. Those beats therefore fall back to the generic scene-art treatment rather than receiving a dedicated environment design.

This is a known visual-integration dependency, not a reason to falsify the story's locations by changing their background IDs. Per the project execution order, keep environment-art production and renderer integration parked until both Version 1 chapters pass their story gates. Avi owns the eventual bespoke environment art; the technical integration can then be handed to Mira with the approved asset package and acceptance criteria.

## Missed-introduction and Sunday visit gate correction — 29 December 2026

The final missed-encounter review found that some recovery paths could set a neighbour's meeting flag without clearly establishing how Candy learned her name, and the Sunday “someone I know” walk offered named visits even when the relevant introduction had never happened. The following corrections are now in the runtime:

- Friday's optional garden route introduces Ananya by having Ajji greet her by name before Candy speaks with her.
- Saturday's gathering arrival has Ajja point out and name Ananya, Meera and Devika as he explains what each is doing. Candy recognises the faces he met earlier and can place the others.
- Sunday's optional visits to Ananya, Meera and Devika now require their respective `met-*` flags. They are follow-up visits, not first-meeting shortcuts. If a neighbour was missed throughout Week One, the established Week Two recovery event remains the first proper introduction.
- Regression tests cover the Friday introduction, Saturday's three-name recovery and Sunday visit gating.

Updated flag-aware route metrics after these corrections:

- All player-visible branch text and choice labels/responses: **23,380 words**.
- Shortest complete route: **5,758 words**.
- Longest complete route: **11,855 words**.
- Complete flag-valid route count: **2,771,105,551,496,626,176,000**.
- Memoized route states: **1,928**.

These remain source-derived calculations, not measured playtime or CI results. The exact-head automated test, TypeScript and production-build gates remain unverified.

- Friday/Saturday introduction source: `6c6b4abeb605cb442b7d195af2593985859366e7`; clarification: `2a09a905005b3aa2901258242f893b186a5028d9`.
- Introduction regression: `21bb9ae15b5078f8943ab25705d1ba23f1a8c3b1`.
- Sunday visit gate source: `994e704adf00ff04e522ecffbaf99f389a84e5d1`; regression: `c85d76740cd0ce1888c108fdf566cd9a5c98556c`.

## Flag-valid route closure check — 29 December 2026

A stateful traversal of the current source graph, applying each beat's `enterFlags`, choice `requiresFlag`/`requiresNotFlag` gates and choice flag effects, reached **all 271 of 271** scene definitions. No scene is unreachable under valid player-state conditions. Every complete valid route terminates at the intended `sunday-end` scene; no alternate dead-end terminal or cycle was found. The traversal visited 1,928 memoized route states. This is a source-level graph check, not execution of the repository test suite.
<!-- Verification trigger -->
