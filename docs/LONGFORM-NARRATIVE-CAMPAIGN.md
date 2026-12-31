> **Current Chapter Two status — 31 December 2026:** Chapter Two is integrated into `main` through PR #423 (squash commit `c9e9a90e8347e937ddd84a511ee54d1db5c8091b`). The former source PR #283 is closed and unmerged because the clean integration candidate superseded its divergent branch; it is not pending. Current `main` is `b6f930cc88cf67b7c0721d78bbf028a47fffd4cf`; exact-head Verify run [#52960502514](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52960502514) passed **1,170/1,170 tests**, story/relationship validation, TypeScript, production build and production-bundle checks. The owner-waived timed story-only playthrough and separate fluent-Kannada sign-off are not blockers and were not performed. Source-level missed-thread/presence coverage is the accepted review basis. Do not claim measured playtime, human playthrough, Android-device testing or APK readiness. See [the current Chapter Two continuity audit](CHAPTER-2-CURRENT-MAINLINE-CONTINUITY-AUDIT-2026-12-31.md). Historical PR/acceptance notes below are retained as dated records and are superseded by this status line where they conflict.

---

## Latest exact-head Chapter Two verification — 31 December 2026

- Runtime/source and test head: `7ceaca259dafef7e05e7fb3846f369b5cc29fc04`. Verify game [#52928171805](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52928171805) passed **765/765 tests**, story/relationship validation, TypeScript checks and the Vite production build.
- Documentation-only checkpoint head: `9735431afaa2dbefdf699c5f4545608dd2f58db9`. Verify game [#52928504110](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52928504110) also passed **765/765 tests**, story/relationship validation, TypeScript checks and the Vite production build.
- Selected-path parser: **72,024 shortest / 72,103 representative / 72,217 longest** player-facing words across 61 required entries and seven approved major choices, under full-attendance/full-cast assumptions. These are editorial estimates, not measured playtime or a typical-route prediction; at 240 WPM they are approximately 5 h 00 min / 5 h 00 min / 5 h 01 min.
- C2-60 now sits on Saturday 20 June morning, before the time-consuming C2-65 market visit; C2-68 remains Thursday 25 June after C2-60. C2-22 is Candy-only, and its screenplay/runtime now include the full notice-reading, temporary-trial, bench-use and responsibility-boundary reflection.
- The screenplay progression table and route matrix agree. **61/61** required entries remain connected, and the seven approved major choices are unchanged. No new characters, scenes, choices, flags or presence windows were added.
- Human timed story-only playthrough, missed-thread manual checks and native-speaker Romanized Kannada sign-off remain outstanding. No measured 5–6-hour runtime, Android-device test or APK readiness is claimed. PR #283 remains draft and unmerged.

---

## C2-60 / C2-68 chronology and C2-22 presence correction — 31 December 2026

- The line-by-line audit found C2-68 on Thursday 25 June even though its screenplay and runtime text follow the three-print coursework first introduced in C2-60 on Saturday 27 June. This was a real date-order contradiction.
- C2-60 now uses Isha and Deepa's already-established Saturday-morning presence on **20 June** (Week Two). It remains a non-time interaction and is ordered before the time-consuming C2-65 market visit in the same morning window. C2-68 remains Thursday 25 June, after C2-60, in Isha's existing Thursday-afternoon Shetty-home window. No new presence window or event was created.
- C2-60's earlier design-page callback now references C2-49, which actually precedes it. The impossible future C2-22 callback was removed.
- C2-22 is now explicitly Candy-only in the screenplay, matching its current runtime event and the existing schedule. The unscheduled Isha-present alternative was removed; no one-off Isha presence at the noticeboard was invented.
- The route counter and regression tests now model the actual Candy-only C2-22 route and protect the C2-60-before-C2-65 same-period order. The seven approved major choices remain unchanged.

---

## Source and documentation verification checkpoint — 31 December 2026

- Runtime/source and test head: `3861842f51ef65c85261bff5e2f18761e7c3fa05`; Verify game [#52924588346](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52924588346) passed with **765/765 tests**, story/relationship validation, TypeScript checks and production build.
- Documentation checkpoint `17ea75197a5d5ee2379c22c2a895d795a5a77768` also passed [#52925036231](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52925036231) with **765/765 tests** and successful validation/build.
- The route counter reports **72,192 shortest / 72,271 representative / 72,385 longest** player-facing words across the 61 required entries and seven approved major choices, under full-attendance/full-cast assumptions. These are editorial estimates, not measured playtime.
- The build emits a non-blocking large JavaScript chunk warning (approximately 1.29 MB minified).
- PR #283 remains open, draft and unmerged. Human timed playthrough, missed-thread manual checks and native-speaker Romanized Kannada review remain outstanding.

---

## Follow-up chronology and verification audit — 31 December 2026

- Documentation checkpoint `17ea75197a5d5ee2379c22c2a895d795a5a77768` passed GitHub Actions Verify game [#52925036231](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52925036231): **765/765 tests**, story/relationship validation, TypeScript checks and production build all passed.
- A separate crosswalk of the screenplay's provisional windows against the dated route matrix found **63/63 dated route rows mapped to a screenplay section**, with matching calendar dates and weekdays. The 63 rows represent 61 required entries, the two independent C2-28 segments, and optional C2-41. C2-63 remains intentionally archived and unscheduled.
- C2-28's green-path morning and town-square afternoon remain independent segments; C2-41 is the optional Shetty-home morning alternative. C2-66's missed-C2-28 evening recovery is preserved, and no resident presence window was added.
- The dated route's same-period ordering and time-cost checks remain covered by `tests/chapter-two-period-collision-time-costs.test.mjs`; date-boundary tests preserve C2-84 on Sunday night and wait for eligible C2-80 before C2-14.
- This was a documentation and consistency audit only. No scene, dialogue, choice, route flag, schedule or runtime behavior was changed. Human timed playthrough, missed-thread manual checks and native-speaker Kannada sign-off remain outstanding.

---

## Latest overall Chapter Two story status — 30 December 2026

The current route crosswalk records **61/61 required screenplay entries connected to runtime**. The 63 top-level screenplay sections comprise 61 required entries and two optional sections (C2-41 and C2-63). The Nikhil-only C2-79 café visit is the valid Sunday-morning route; the three-neighbour exchange remains unavailable under the established schedules and is excluded from the selected-path count.

The latest prose pass deepened six existing moments—C2-23, C2-49, C2-73, C2-78, C2-79 and C2-80—without adding scenes, major choices, flags, schedules or gameplay systems. The route counter now reports **72,078 shortest / 72,157 representative / 72,271 longest** player-facing words across the 61 required entries and seven major choices, under full-attendance/full-cast assumptions. The shortest clears the 72,000-word editorial floor by 78 words (approximately five hours at 240 WPM). This is an editorial selected-path estimate, not measured playtime or a typical-playthrough prediction.

PR #283 remains open, draft and unmerged at source/test head `e82ce7458e00e5ff427023b97326e9193a48ffcc`. Verify game **#52803258334 passed** on that exact head with **730/730 tests**, story/relationship validation, TypeScript checking and Vite production build. Chapter One PR #371 remains open, draft and unmerged at head `7cfd4c18a1096bdd556bff64a4e8459b5af8163d`; Verify game **#52651613199 passed** with **928/928 tests** and **273/273 scenes reachable**.

The remaining gates are combined two-chapter continuity/route review, timed story-only playtesting, and fluent native-speaker review of Romanised Kannada. No timed playthrough, Android-device test or APK build is claimed. Do not start Chapter Three or free-roam/gameplay integration until both chapter story gates pass. Do not rebase or merge either PR; after #371 is merged, merge current main into #283 with a normal merge commit preserving both chapters.

---


## Current Chapter Two runtime integration update — 30 December 2026

The early mainline scenes C2-15, C2-17 and C2-19 are now connected to scheduled runtime events. C2-15 requires Ajja at the grandparents' home; C2-17 requires Meera on the green path and preserves the missed-first-meeting route; C2-19 requires Candy to have already met Ananya and requires her scheduled presence at home. Each is a linear continuation rather than an added player-facing choice. The generic Meera arc is reserved away from C2-17's exact window so the dedicated scene is not pre-empted.

Verify game **#3732 passed** on exact source/test head `51c30d9287cc895a0b493cb010bb2005e3c04bd5`: **627/627 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3732](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52653487297).

The previous runtime inventory of seven required entries is superseded by this pass's three additional connections. The branch ledger now records ten of 61 required entries as connected; 51 still need integration. Chapter Two remains incomplete and is not claimed to be fully playable. No timed playthrough, Android-device test or APK build is claimed. PR #283 remains open, draft and unmerged.

---

## Current Chapter Two status override — 30 December 2026

This entry supersedes earlier PR-head, route-count and verification snapshots below. PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`. Source/test head `e53c3b525437818bda19a4ed191cd604e4e7318c` passed Verify game #3618 with **617/617 tests**, story/relationship validation, TypeScript checking and Vite production build; documentation head `8a70bedb93d684366b960a5f01f2da97cd7fdc79` passed Verify game #3620 with the same **617/617** checks. The exact full-attendance selected-path count remains **71,899 shortest / 71,978 representative / 72,092 longest** player-facing words across 61 required entries and seven major choices. The shortest is 101 words below the 72,000-word editorial floor; do not pad mechanically. The final C2-63 no-slot audit lists all nine occupied Monday/Wednesday/Friday evening windows and has a regression guard. This is an editorial estimate, not measured playtime. The C2-43/C2-06 Devika introduction prerequisite points to Chapter One's mandatory Thursday 11 June 2026 market-folder encounter, which sets `met-devika`; the stale tea-stall fallback has been removed. The route matrix's C2-37 location matches the screenplay's town-square setting. C2-20, C2-62, C2-78 and C2-84 are now connected to runtime, with C2-14's close correctly gated; the other **54 required entries remain screenplay-only**. No full 61-entry route integration, timed playthrough, Android-device test or APK readiness is claimed. Chapter Two only; no merge, rebase, Chapter Three or Mira systems work.

---

## Chapter Two editorial status — 28 December 2026 (C2-45 second repetition correction)

A further read of C2-45 found one remaining duplicate paraphrase of Kavitha's student-observation/lesson-adjustment exchange. It was consolidated to the concrete decision to move the student's photograph ahead of the textbook diagram and leave room for the class to question the example. No new scene, choice, schedule, character or runtime contract was added. Screenplay commit `7d9c90d31c828d6b8a729d2a50d85a602052fefe` requires exact-head verification and a fresh route count. The earlier #2902 count is not current after this edit.

# THE NEIGHBOURS — Long-form Narrative Campaign Architecture

## Campaign-wide writing directive — 27 December 2026 (first-draft benchmark met; normal route still expanding)

The user's first-draft writing benchmark is **at least 115,200 authored story words**, calculated as 8 hours × 60 minutes × 240 words per minute. An earlier consistent working recount exceeded this benchmark at 118,261 story-body words. The latest mainline additions and consolidation edits have not yet been included in a fresh aggregate recount.

The separate eight-hour normal-playthrough target remains unmet. The previous route estimates of 32,471 / 39,979 words are obsolete because Chapter Two and Chapters Three–Seven have since been expanded. A new route-level total must not be published until the scene inventory distinguishes mandatory scenes, mutually exclusive branches, optional scenes, recovery routes, and stage directions.

Current screenplay inventory estimates are recorded in `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`. They are document-body counts, not dialogue-only route counts or verified playtime. Do not close the gap by relabelling optional scenes, using repetitive padding, or counting free-roam and everyday activities.

Chapters Three–Seven remain screenplay-only and have no runtime scene keys, schedules, flags or resolver integration. Continue writing and selective consolidation, then build the runtime route/knowledge specifications. Do not claim normal-route playtime until route content is measured and playtested.

## Chapter Two mainline expansion status — 28 December 2026

**Current status override — 30 December 2026:** PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`. Source/test head `e53c3b525437818bda19a4ed191cd604e4e7318c` passed Verify #3618 with 617/617 tests, story/relationship validation, TypeScript and Vite production build; documentation head `8a70bedb93d684366b960a5f01f2da97cd7fdc79` passed Verify #3620 with the same 617/617 checks. The 61-entry, seven-choice selected-path parser reports **71,899 shortest / 71,978 representative / 72,092 longest** words under full-attendance/full-cast assumptions; shortest is 101 words below the 72,000-word editorial floor. Do not pad mechanically. This is an editorial estimate, not measured playtime. C2-20, C2-62, C2-78 and C2-84 are now runtime-connected; C2-14 follows C2-84 or its missed morning window. Seven of 61 required entries are connected; the other **54 remain screenplay-only**. The C2-43/C2-06 Devika prerequisite points to Chapter One's mandatory Thursday 11 June 2026 market-folder introduction and existing `met-devika` flag. The C2-37 route-matrix location matches the screenplay's town-square setting. Final full-route integration and timed story-only playthrough remain outstanding. No rebase/merge, Chapter Three, unrelated gameplay integration or APK work.


The user-approved Chapter Two target remains **5–6 hours of main authored story on a normal playthrough**, excluding free-roam, travel, everyday activities and optional encounters. At 240 words per minute, that is 72,000–86,400 player-facing words on the shortest coherent route.

The current Chapter Two master screenplay contains **63 top-level scene sections**: **61 required entries** in the selected-route counter and two optional sections, C2-41 and C2-63. The Sunday-morning C2-28 observation is an optional/alternate segment within a required scene and is excluded from the required route; the afternoon segment remains independently reachable. C2-04 and C2-13 are legacy optional exclusions retained by the parser but are not current top-level scene headings. The route matrix contains 63 dated rows: the 61 required entries plus the optional C2-28 morning and the C2-41 alternate; C2-63 remains optional and unscheduled. This is an editorial screenplay route model, not proof that all 61 entries are integrated into runtime. C2-20, C2-62, C2-78 and C2-84 are now connected to runtime with explicit scheduling, resolver priority and missed-scene handling. The other 54 required entries still need controlled runtime integration; screenplay coverage must not be mistaken for a fully playable 61-entry route. Earlier scene-body and selected-path totals are historical. The latest audited full-attendance selected-path count is **71,899 / 71,978 / 72,092** (shortest/representative/longest) on the current story/parser/test source head; Verify game #3618 passed with 617/617 tests, story/relationship validation, TypeScript and production build. The later documentation-only head passed Verify game #3620 with 617/617 tests. The route matrix documents assumptions. The full-attendance count includes C2-80 only when its existing Kiran household prerequisite has already completed. This is an editorial word-count estimate, not measured runtime. C2-57 is a one-time mainline family call with Lakshmi and Nandini; C2-58 adds Rohan's earlier invitation decision before C2-26, which includes a reciprocal exchange about gaming habits; C2-59 shows Meera separating a client's additional-angle request from the original freelance delivery; C2-60 gives Isha independent coursework; C2-46 is Ananya's client-room follow-through from C2-51, followed by a family beat and a personal exchange about Candy's room—not a shared-square scene; C2-62 grounds Candy's science interests; and C2-14 includes a sibling-message callback with Arjun. C2-01 and C2-12 gate named resident dialogue on prior acquaintance and actual presence, with Candy-only private choices when no eligible resident is there. C2-22 is a required Candy-only noticeboard scene; the current runtime and resident schedule do not place Isha at the board. C2-60 now occurs Saturday 20 June morning, after C2-49 and before C2-68's Thursday 25 June follow-up; C2-60 is non-advancing and precedes the C2-65 market visit in the same morning window. C2-41 and C2-63 remain optional. See `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md` for route and knowledge classification.

The approved 72,000–86,400-word target refers to player-facing main authored story on the shortest coherent route. It remains unverified. Continue deepening distinct central progression, then classify every scene against the actual route and recovery logic. Do not promote optional encounters merely to increase the count.

---

## 1. The ambition

THE NEIGHBOURS should become a long-running life story about a young man spending meaningful time in a neighbourhood that already has a life of its own. The player should eventually know the difference between the sound of a particular gate, the hour a shopkeeper takes his tea, which neighbour leaves the veranda light on, who is likely to be at the market after rain, and which conversations are better left for another day.

The campaign is allowed to be large. A substantial eventual experience can support dozens of hours, with a very long tail of optional stories and revisits. But length is earned through changing circumstances, distinct character decisions, new places, and consequences that remain visible. It is not earned by repeating the same greeting with a different adjective, multiplying fetch tasks, or making every character available for a conversation every day.

The intended shape is:

- **A complete main campaign** with a satisfying emotional and practical through-line.
- **Character-led chapters** in which every central resident has goals that continue when Candy is elsewhere.
- **Interwoven stories** where characters affect one another directly, rather than every arc being a private conversation with Candy.
- **A persistent everyday layer** that allows the player to spend time freely without being forced to complete every optional scene.
- **A substantial optional layer** of personal projects, family calls, local events, revisits and small discoveries.
- **Consequences with memory:** the world should reflect what happened, what Candy declined, what a character chose independently, and what remains unresolved.

This is a direction for the full game, not a claim that the current build already contains this amount of content.

## 2. The campaign's emotional spine

Candy arrives at his paternal grandparents' home with a familiar address and an incomplete picture of the people who live around it. The first week establishes that the neighbourhood is neither frozen in his childhood nor waiting for him to give it purpose.

The long-form emotional movement is:

1. **Recognition:** familiar people and places are not quite as remembered.
2. **Familiarity:** repeated ordinary encounters reveal habits, humour and boundaries.
3. **Participation:** Candy becomes someone who can contribute without becoming the centre of every event.
4. **Interdependence:** residents make plans with one another; Candy sometimes helps, sometimes listens, sometimes misses things.
5. **Change:** people make decisions that alter their routines, work, homes or relationships.
6. **Belonging without ownership:** Candy feels at home while understanding that the neighbourhood belongs to the people who have built their lives there.

The story should never imply that Candy rescues the residents from ordinary adulthood. He is not the only competent person in town. He can be helpful, observant, funny, mistaken, busy, quiet or absent. Other characters solve problems, disagree, apologise, change their minds and make plans without waiting for him.

The external stakes remain human-scale. A deadline, a family visit, a public-space decision, a creative project, a disagreement about a shared responsibility, a missed bus, a rainy afternoon or an unexpected invitation can carry a chapter when the people involved matter.

## 3. Proposed campaign structure

The chapter names and dates below are working titles. Dates are planning anchors that must be checked against the current calendar, festival definitions, character schedules and any already-authored events before implementation.

| Chapter | Working title | Proposed span | Dramatic centre |
|---|---|---|---|
| 1 | A Place to Stay | 8–14 June 2026 | Arrival, first encounters and the first neighbourhood gathering |
| 2 | The Shape of Ordinary Days | 15–28 June 2026 | Routines become familiar; residents begin involving one another in small plans |
| 3 | Beyond the Residential Lane | July 2026 | The town opens outward through work, errands, creative projects and new regular places |
| 4 | What We Make Room For | August–September 2026 | Family, responsibility, changing schedules and the limits of being available |
| 5 | The Work Between Us | October–November 2026 | Shared spaces, local identity, community decisions and independent ambitions |
| 6 | A Season of Returning | December 2026–January 2027 | Homecoming, holidays, memory, choices about the coming year |
| 7 | The Lives We Continue | February–April 2027 | Longer consequences, new routines, unfinished plans and a changed sense of home |

The first chapter remains the existing seven-day arrival story. It should be completed and reviewed on its own terms. Chapters Two onward are separate authored content and should not be inserted into the Chapter One route merely to make the opening longer.

A chapter does not need to cover every day in its date range with a mandatory scene. A chapter may have a small number of authored anchor events, optional character scenes, and stretches of ordinary free-roam time. The player should be able to miss optional scenes without the campaign collapsing.

## User-approved Chapter Two scope — 27 December 2026

The user has approved retaining Chapter Two as part of THE NEIGHBOURS, with a firm completion requirement: **5–6 hours of story content on a normal playthrough, excluding everyday activities and free-roam time**. This approval covers Chapter Two's inclusion and duration target; it does not automatically lock every proposed scene, character beat, title, date or outcome in this proposal. Established canon and the current source remain authoritative.

The duration must be achieved through the central authored story and meaningful character-led scenes, not by counting optional activities, travel, shopping, repeated dialogue, idle time or the combined word count of mutually exclusive branches. Use route-level word counts as diagnostics, then verify the target with a documented timed story-only playthrough. The chapter must remain coherent if ordinary optional encounters are missed; its essential emotional and plot progression cannot depend on perfect choices or exhaustive side-scene completion.

The currently merged C2-01 through C2-08 material is a meaningful starting foundation, but it is **not** 5–6 hours of story and must not be represented as such. Expand the chapter substantially before declaring it complete. Chapter Two should deepen the original neighbourhood life-simulation vision rather than displace it.

---

## 4. Chapter Two — The Shape of Ordinary Days

**Proposed span:** Monday 15 June to Sunday 28 June 2026.  
**Status:** First planning pass; no new dates or scenes are locked.

### Chapter promise

The first week introduced names and places. The second chapter asks what happens when Candy starts recognising people before they introduce themselves, notices when a routine has changed, and becomes part of plans that were already forming.

The chapter should feel less like a sequence of first meetings and more like two weeks of life. Some days are uneventful. A person may be seen without a conversation. A conversation may end because someone has work to do. A plan may change because of rain. The player should have room to decide which relationships and activities deserve attention.

### Central thread: a shared place that needs a better routine

The neighbourhood's shared corner and green path are used by different residents for different reasons: walking, taking photographs, passing through with children, tending plants, meeting briefly after work and leaving notices. Small practical disagreements emerge around upkeep and use. Nobody is malicious; the problem is that people have different assumptions about who is responsible and what "keeping it tidy" actually means.

This is not a crisis or a villain plot. It is a modest, recurring thread that lets characters reveal their priorities and work with one another. The solution should be a negotiated routine, not Candy taking charge of the neighbourhood.

Possible scenes:

- Ajja notices that the path is being used more often but does not want to turn every walk into an inspection.
- Devika explains the difference between a clear agreement and a rule that nobody has actually accepted.
- Deepa has practical thoughts about plants and the way children use the corner.
- Kiran notices a small physical maintenance issue and distinguishes a simple repair from work that needs a proper professional.
- Meera wants to document how people use the space but checks what residents are comfortable having photographed.
- Ananya has a design opinion, but her time is split between work and family; she cannot become the default organiser.
- Rohan and Isha contribute from their own interests, not as assistants assigned by their parents.
- Candy can help with one bounded task, listen to a disagreement, suggest a useful question, or leave the residents to work it out.

The shared-place thread should branch on the player's style of participation. The branch changes who trusts the process, what detail gets remembered and which later conversation feels natural. It must not make one choice the only morally acceptable route.

### Ananya — a home with people moving through it

Ananya's home should become more than a destination to inspect. Its rooms reveal a household in motion: children's things are moved, a work sample is temporarily spread across the dining table, a plant needs attention, and a room looks different depending on whether the children are home.

Her story is not "Candy enters the house and becomes important to the family." It is about Ananya managing overlapping roles and deciding which parts of her home and time she wants to share with a neighbour.

Possible progression:

1. A short invitation to see a design sample, offered when she genuinely has time.
2. A visit where the workroom is in use and the player can ask about the design process or simply avoid interrupting.
3. A later visit where a family routine changes the available space; the scene acknowledges that Candy is a guest.
4. An ordinary garden conversation about a decision she has made for herself, not a request for rescue.
5. A callback where Ananya remembers whether Candy listened, offered practical feedback or respected her deadline.

The children should have distinct presences and should not be treated as props. Their dialogue and access must remain age-appropriate. The story should not imply that Candy is entitled to private family moments simply because he has been welcomed into the home.

### Meera — the photo essay becomes a real piece of work

Meera's photography thread should move beyond talking about photographs. The player sees the work change: contact sheets, a revised sequence, a client note, a location revisited under different light, a print that does not work, and a final selection.

Her central question is how to make a piece of work that feels honest while meeting a brief and respecting the people in the frame.

Possible progression:

1. Meera shares the intention behind the photo essay and asks what the sequence communicates.
2. She revisits a location after rain; the same place looks different and she notices what the first visit missed.
3. A client asks for a more obvious image. Meera considers the commercial request without automatically rejecting it or surrendering her judgement.
4. She checks consent and context with a person who appears in a photograph.
5. She makes the final edit herself. Candy's choices affect what she remembers discussing, not who gets authorship.

Meera should have scenes with other residents too. Her camera is a reason to notice the town, not a permanent excuse to make every character pose for Candy.


C2-47's decision about the third print now receives an attended-only reflection in C2-14. The callback follows the selected consent/editorial outcome and never implies that the passer-by consented or that Meera published the image.
### Devika — clarity without control

Devika's shared-space agreement thread should test how she handles competing expectations while preserving her professional boundaries. She is a legal consultant, but she is not the neighbourhood's free lawyer and should not be summoned to solve every disagreement.

Possible progression:

1. She identifies which decisions residents can make and which details need a qualified contractor or formal approval.
2. She prepares a plain-language explanation that keeps the trade-offs visible.
3. A resident challenges a clause or asks for an exception.
4. Devika has to decide how much unpaid time she is willing to give the matter.
5. The residents make the decision; Devika records what they agreed and what remains outside the agreement.

The player can support clarity, ask a useful question, or decline to weigh in. A choice to disagree with Devika should not automatically make her hostile. She values reasoned disagreement more than unearned agreement.


The current Chapter Two route carries Devika's C2-43 wording choice into Isha's C2-22 late-arrival notice. The notice reflects the chosen emphasis without turning Devika into a coordinator or implying that any maintenance arrangement has been agreed.
### Isha — a design that has to work for real people

Isha's existing studio project should have a later consequence. A design is not finished when the class group approves it; it must work at its actual size and for the people who need the information.

Possible progression includes a revised proof, feedback from someone outside her class, a disagreement about whether to keep a visual flourish, and a final explanation of why she made the choices she did. Candy can be a test reader, not her designer or project manager.

### Kabir — the model town grows beyond the first idea

Kabir's cardboard town should remain a child's project. He may change the bridge, add a bus stop, decide the waterway needs a different route, or become more interested in naming the places than finishing the model. His attention can move naturally. Adults should not force the project into a lesson about perseverance every time he appears.

### Rohan — hosting is not the same as managing everyone

Rohan's game-night idea can lead to a second gathering with a different group dynamic. The focus is not winning a tournament. It is learning how to make an evening enjoyable without taking responsibility for every person's mood. Candy and Rohan can become more familiar through shared play, a technical fix, music discussion or a relaxed conversation after others leave.

### Tara — ambition and collaboration

Tara's music-group thread should show the aftermath of rehearsal, not only the performance. She has to communicate a change, accept that another member has a useful idea, and decide what kind of contribution she wants to make. In C2-48 she tests two versions with Candy as an outside listener, catches herself treating feedback as a competition, and takes one precise question to the group rather than asking them to approve a finished answer. C2-37 shows what the group actually hears and tries. Candy can be supportive or honestly unconvinced; she should not need his approval to continue.

### Ajja and Ajji — lives that are not only family service

Ajja's neighbourhood observations should occasionally lead him to decide not to intervene. He can choose a shorter walk, leave a repair to the right person, or keep an afternoon free. Ajji's plant exchange should become a small network of mutual interest in which she is allowed to keep some plants for herself. Their scenes should sometimes involve one another, but neither should exist only to explain the other's arc.

### Lakshmi and Nandini — family at a distance

The existing five-stage optional call arcs across Weeks Two–Six remain the foundation. Chapter Two should not replace their established stages. Later callbacks may refer to a cooking experiment, a walk, a course session or a room-corner project only if the relevant stage was actually completed. Missed calls should remain recoverable according to the existing design.

### Chapter Two ending

The shared-space thread reaches its authored payoff through the opening conversation, the reversible trial, the post-trial observations and the outcome-aware date-boundary close. It does not need a second full-cast gathering.

The final in-world evening is C2-32 at the grandparents' veranda. Candy sees Ajja and Ajji disagree comfortably about an ordinary household detail, and the conversation turns to the difference between a short childhood visit and having enough time to share unplanned hours. The square can be quiet when Candy passes it; the neighbourhood does not need to stage a crowd to prove that the trial mattered.

C2-14 then closes the chapter after Sunday 28 June through first-person reflection and the journal transition. It must use only what Candy actually saw or heard. If he missed the opening or trial, the close acknowledges that the neighbourhood carried on without him rather than inventing attendance or consensus.

This ending keeps the campaign's emotional payoff modest and earned: Candy recognises more of the routines around him, while the residents continue making their own decisions. There is no grand festival, forced farewell, full-cast roll call or declaration that Candy belongs to everyone.

## 5. Extended screenplay material — first-draft expansion

The following companion screenplay files add substantial scene material to the corresponding chapter drafts. They are draft content to integrate during the later consolidated pass, not implemented runtime scenes:

- `docs/CHAPTER-3-EXTENDED-SCENES.md` — ten additional scenes deepening Meera's photo-essay thread and the Ananya, Devika, Isha, Tara, Rohan and Ajja ensemble.
- `docs/CHAPTER-4-EXTENDED-SCENES.md` — eight additional scenes expanding Lakshmi and Nandini's visit, household autonomy, and the independent work/life threads.
- `docs/CHAPTER-5-EXTENDED-SCENES.md` — eight additional scenes deepening the shared-space aftermath while preserving Chapter Two outcome variants.
- `docs/CHAPTER-6-EXTENDED-SCENES.md` — ten additional scenes about memory, varied calendars, rest and the grandparents' flexible tradition.
- `docs/CHAPTER-7-EXTENDED-SCENES.md` — sixteen additional scenes giving the long campaign ending more accumulated character change and Candy-focused closure.

These are not locked canon, not implemented, and their schedule windows remain provisional. They should be integrated with the master chapter scripts after the full first-draft writing target is reached.

Additional second first-draft sequences:
- `docs/CHAPTER-3-SECOND-PASS-STORY-DRAFT.md` — eleven additional scenes continuing Meera's photo-essay decision, consent and commercial negotiation, alongside Ananya, Devika, Deepa, Rohan and Tara.
- `docs/CHAPTER-4-SECOND-PASS-STORY-DRAFT.md` — twelve additional scenes expanding Lakshmi and Nandini's visit, the grandparents' independent routines, and the ensemble's competing commitments.
- `docs/CHAPTER-5-SECOND-PASS-STORY-DRAFT.md` — eight additional scenes on the shared-space arrangement, Kabir's model town, Kiran's maintenance judgement, and resident use without forced participation.

## 5. Chapters Three to Seven — campaign direction

These are story engines and character trajectories, not finished scripts. They should be refined only after Chapter Two's systems and pacing are playable.

### Chapter Three — Beyond the Residential Lane

**Purpose:** Expand the town through believable routines rather than a sudden map dump.

- Meera's work takes her to different parts of town; the player may accompany one outing, but other shoots happen off-screen.
- Devika has a professional deadline that makes her less available. Her arc explores what she chooses to take on and what she refuses.
- Ananya has a client project with a practical constraint. Her work should be visible through process and decisions, not a generic success montage.
- Isha has a new brief that forces her to explain a design to people who do not share her visual vocabulary.
- Rohan and Candy can discover a shared interest or disagree about a game, music or technology without the disagreement becoming a friendship crisis.
- Tara's music group has to decide how to divide rehearsal time and creative responsibility.
- The grandparents introduce one or two town places through their own reasons for going there.
- New locations should be added only when they support recurring activities and can be made distinct. Do not add empty map pins just to make the town look large.

The chapter's central question: how much of a town can you know through the places you visit, and how much through the people who move between them?

### Chapter Four — What We Make Room For

**Purpose:** Explore family obligations, changing routines and boundaries.

- A family visit or practical family plan gives Candy a reason to compare the grandparents' home with the household he knows in Bengaluru.
- Lakshmi and Nandini's call arcs continue on their established paths.
- Ananya balances a work commitment and a family plan; the player sees that a missed meeting is not a personal rejection.
- Meera has to decide whether to accept work that pays well but leaves little room for the kind of photography she values.
- Devika faces a professional situation where saying no is the responsible choice.
- Deepa and Kavitha can disagree about how much time a community activity should demand from families.
- The younger residents' lives move forward independently: college, coursework, friends, rehearsals and ordinary changes of interest.
- Ajja and Ajji make a decision about how they want to spend their time, without Candy being asked to solve it.

The chapter should include quiet scenes in which Candy is not the person with the answer. Listening is a valid choice, but it should not be the only good choice.

### Chapter Five — The Work Between Us

**Purpose:** Let community life become more complex as the cast knows one another better.

- The shared-space thread returns in a new form: maintenance, access, a local event or a practical improvement.
- Devika's earlier work may influence the process, but residents must not treat her as permanently responsible.
- Kiran's professional knowledge can clarify what is safe or practical; he should not be reduced to a repair button.
- Deepa's gardening interest can connect households through plant choices and maintenance, while preserving her own time.
- Meera may document a community event with clear consent and a purpose agreed by participants.
- Ananya's design experience can be useful without making her the automatic creative director.
- Isha and Tara may collaborate on a visual/music event, but their goals and friendship boundaries remain distinct.
- Rohan may help with equipment or logistics, while learning not to accept every task.
- Candy's role depends on earlier choices: he may be asked to help, invited to attend, or simply informed afterwards.

The chapter's conflict should come from different reasonable priorities, not a villainous neighbour or a contrived betrayal.

### Chapter Six — A Season of Returning

**Purpose:** Use the holiday period to explore memory, family and chosen routines.

- Christmas and New Year events should reflect the existing calendar and local setting without treating every celebration as a mandatory spectacle.
- The grandparents may remember different versions of a family tradition.
- Lakshmi's and Nandini's completed call stages can shape a later family conversation, but no one should recap every choice.
- Ananya's family has its own holiday rhythm. Candy may be included in one moment and absent from another.
- Meera's work may bring her to a familiar place at an unfamiliar hour.
- Devika can choose a genuinely restful day.
- The younger residents' plans should feel age-appropriate and independent.
- A small personal choice—where to spend an evening, what to keep, whom to call, whether to attend an event—can carry more weight than a large scripted gathering.

### Chapter Seven — The Lives We Continue

**Purpose:** Show long-term consequences without pretending that every relationship reaches a final state.

- Characters revisit earlier goals and decide which ones still matter.
- Some projects are completed; others are abandoned or changed without being treated as failures.
- A character may become less available because work, study or family life has changed.
- The neighbourhood's shared routines reflect the decisions residents made together.
- Candy can choose what he wants his own ordinary week to look like.
- The ending should leave room for continued free-roam and future chapters. It should feel like a life continuing, not a checklist reaching 100%.

## 6. Ensemble design: no decorative residents

Every central character needs four things:

1. **A private objective** that exists whether Candy is present or not.
2. **A recurring activity** that can be observed in more than one place or period.
3. **At least one relationship with another NPC** that is not mediated by Candy.
4. **A meaningful change or reaffirmation** that results from their own decisions.

| Character | Long-term engine | Cross-character connections |
|---|---|---|
| Ananya | Design work, household rhythms, boundaries around time and hospitality | Her children, Meera's visual work, Devika's practical advice, Deepa's garden interests |
| Meera | Photography projects, client work, artistic judgement and consent | Ananya's design eye, Isha's visual communication, local shopkeepers and residents |
| Devika | Professional responsibility, clear agreements and sustainable boundaries | Kiran's practical knowledge, residents' differing needs, Ananya's community involvement |
| Isha | Visual communication, authorship and learning to defend design decisions | Meera's photography, Tara's music event, classmates outside the neighbourhood |
| Kabir | Curiosity, building, play and changing interests | Grandparents, parents, other children and Candy as an older neighbour |
| Rohan | Friendship, games, music and learning to host without over-managing | Candy, Tara, college friends and other residents |
| Tara | Music, collaboration, confidence and accountability | Rohan, Isha, college friends and her parents |
| Srinivasa (Ajja) | Retirement, neighbourhood observation, usefulness and choosing when not to intervene | Saraswathi, Kiran, long-time residents and walking acquaintances |
| Saraswathi (Ajji) | Gardening, plant exchange, personal space and changing household routines | Lakshmi, Deepa, market vendors and neighbours |
| Lakshmi (Amma) | Walking friendship, cooking experiments and an independent everyday rhythm | Her unnamed walking companion, Nandini and the grandparents |
| Nandini | Weekend course, creative project and sustainable personal time | Lakshmi, Candy and her own friends/classmates |
| Kiran | Civil engineering consultancy, practical judgement and family time | Devika, residents, Deepa and local tradespeople |
| Deepa | School administration, gardening and noticing who is included | Saraswathi, Kavitha, children and other parents |
| Sandeep | Logistics work, practical problem-solving and respecting other people's time | Kiran, Kavitha, Rohan and local business contacts |
| Kavitha | Teaching, biology, nature and patient but firm responsibility | Deepa, Saraswathi, Tara and students outside the neighbourhood |

This table is a direction for story development, not a demand that every character receive identical word counts. Importance comes from specificity, consequence and presence—not equal page totals.

## 7. Relationship and continuity rules

- A character's trust is not a reward for agreeing with them. Respectful disagreement can strengthen a relationship.
- Chemistry and affection are not substitutes for familiarity, trust or respect.
- Isha and Tara remain friendship-only in the current build. Do not add romance flags, flirtation or implied romantic promises.
- Rohan and Candy's friendship develops through repeated reciprocal activity. Do not label them best friends before the scenes earn it.
- Ananya's marriage and children remain part of her real life. Her storyline must not erase them or imply instant romantic interest.
- Meera's work belongs to her. Candy may contribute an observation, but does not become her manager, client or artistic authority.
- Devika is not an always-available legal adviser. Her professional boundaries matter.
- Lakshmi and Nandini's established five-stage arcs remain optional and recoverable after missed calls.
- Raghav and Arjun remain supporting family presences unless a later approved plan explicitly changes scope.
- The grandparents have independent interests and can disagree with Candy or one another.
- A missed scene is a missed opportunity, not proof that a character has become angry or that the player has failed.
- Do not use one generic callback line to summarise multiple scenes. Use the one memory that is relevant to the current conversation.
- Do not reveal private information from one character's conversation to another unless the story establishes that it was shared.

### Memory budget

Persistent flags should represent meaningful facts, not every line spoken. Prefer a small number of named memories that can support multiple later scenes. A story author should be able to answer:

- What exactly happened?
- Who knows about it?
- Who remembers it?
- Can the character plausibly refer to it here?
- Does the callback change the scene, or is it only a recap?

If the answer is merely "the player clicked an option", the flag probably does not deserve long-term persistence.

## 8. Playtime: ambitious, honest and earned

The eventual campaign may support a long experience, but estimates must be based on measured route content and actual playtests.

A provisional planning envelope—not a promise—is:

- **Main campaign route:** approximately 25–40 hours once several substantial chapters, their essential connective scenes and required world interactions exist.
- **Main route plus optional character arcs and town activities:** approximately 40–65 hours.
- **Thorough exploration, alternate branches and replay:** potentially 60–100 hours over multiple playthroughs.

These ranges are goals for future production, not measurements of the current build. The first release may be much shorter. Do not add filler to meet a number.

For every chapter, record separately:

- Total authored words across mutually exclusive branches.
- Longest complete route.
- Shortest complete route.
- Representative route with ordinary optional scenes.
- Number of optional scenes actually reachable in that chapter.
- Estimated reading time at a stated words-per-minute rate.
- Measured playtest duration, including exploration and UI time.
- Number of scenes repeated on replay versus scenes that genuinely change.

Never describe the sum of all branch text as the amount one player experiences. Never use optional content that most players cannot reasonably discover to disguise a thin main route.

## 9. Production order and acceptance gates

### Gate A — finish and verify Chapter One

- Reconcile the narrative tracker with the current executable scene graph.
- Play a representative route from a clean save.
- Play a meaningful alternate route, including declining the Saturday gathering.
- Verify optional character arcs, journal records and save/load behaviour.
- Record actual duration and pacing problems.
- Keep Chapter One's seven-day boundary intact.

### Gate B — make Chapter Two's foundations real

- Confirm that the existing daily event system can schedule the proposed scenes without collisions.
- Confirm that the shared-space thread can record only the outcomes later scenes genuinely need.
- Give each scene an availability window and a clean missed-scene path.
- Keep family-call progression separate from physical NPC presence.
- Expand Ananya's home only after the open home PR has been reviewed, reconciled with current main and verified. Do not assume an open PR is merged.
- Do not begin artwork inspection or integration until the asset-upload hold is explicitly lifted.

### Gate C — implement a complete chapter slice

A chapter is not complete because its story file contains many paragraphs. It must include:

- A coherent opening and closing.
- At least one meaningful choice with a visible later consequence.
- Optional scenes that can be missed safely.
- Distinct character availability and independent activity.
- Journal and memory behaviour where appropriate.
- Save/load and regression tests for new persistent outcomes.
- A route audit for reachability, dead ends and contradictory callbacks.
- A manual playthrough before playtime claims are made.

### Gate D — expand the world only when it earns its place

A new location needs a distinct reason to revisit, a believable schedule, meaningful actions and story connections. A new character needs an independent life and at least one relationship outside Candy. A new system must reduce duplication or unlock meaningful play; it should not exist solely to support a feature list.

## 10. Immediate next writing and implementation sequence

1. Complete the Chapter One audit and correct the conflicting narrative-length measurements in the tracker.
2. Review and reconcile open PR #26 for Ananya's home; it is not part of main at the time this proposal was created.
3. Finish the outstanding manual checks for the existing Lakshmi/Nandini call arcs and their missed-week behaviour.
4. Write Chapter Two's scene outline in playable order, including optionality, schedules, memory ownership and outcomes.
5. Write the Chapter Two script before implementing its full scene graph.
6. Implement one cross-character thread and one independent scene for each of the major character groups; test them before multiplying content.
7. Continue with the next chapter only after the current chapter has a satisfying route and verified continuity.

---

## 11. Non-goals

This plan does not authorise:

- A sudden mystery, crime plot, villain or emergency as a shortcut to drama.
- A rigid personality for Candy or choices that force him to be extroverted.
- Romance routes for Isha or Tara.
- Instant best-friend status for Rohan.
- Making Ananya's family disappear from her story.
- Making Meera's photography, Devika's legal work or the younger residents' projects revolve around Candy.
- Turning the grandparents into exposition machines or domestic service.
- Adding new homes, businesses or landmarks without a recurring gameplay and narrative purpose.
- Claiming 30–100 hours are already implemented.
- Inspecting, generating, reviewing or integrating uploaded artwork while the asset hold remains active.
- Starting Android packaging before the final milestone.

**Production principle:** Make the neighbourhood feel larger by making its existing people and places more interconnected—not by filling the map with empty content.


## Player-choice cadence — 28 December 2026

The authored campaign should offer only a few important dialogue choices in each chapter, generally two to four, with a longer multi-week chapter allowed five to seven when they serve distinct central arcs. Ordinary conversations are continuous scenes, not repeated menus. A choice remains interactive only when Candy's response carries a meaningful stance, boundary, commitment or consequence; greetings, small talk, routine questions and scene-to-scene acknowledgements should flow without requiring input. Optional attendance is handled through the player's normal freedom to spend time and visit places. The chapter-level choice maps in Chapters Three–Seven are authoritative for the consolidation pass. The remaining first-draft response variants must be rewritten into natural dialogue rather than surfaced as prompts. The purpose is to let players experience the full central story without feeling they must constantly stop and choose a line.


## Full-campaign route diagnostic — 28 December 2026

The earlier **135–167 minute** estimate for Chapters Three–Seven is retired as a duration statement. The current source inventory lists approximately 12,495 + 5,605 + 3,710 + 4,403 + 5,495 = **31,708 scene-body words** across their designated main-story anchors. At 240 words per minute this is approximately 132 minutes of document-body text, but it includes mutually exclusive branches and stage directions; it is not a shortest route or player-facing dialogue total.

Chapter One's current structural shortest declared path is 5,415 words (264-beat graph; positive flag eligibility is not fully simulated). Chapter Two's previous explicit-choice pass estimated 22,593 words on the shortest branch, 27,115 average and 39,788 longest; it includes conditional recovery text/stage directions and is not a runtime route simulation. Chapter Two's designated main-story screenplay inventory is approximately 48,146 scene-body words across 39 units, still below its approved 72,000–86,400 player-facing-word target even before removing mutually exclusive branches.

The mixed-basis sum of Chapter One shortest + Chapter Two preliminary shortest + all Chapter Three–Seven designated anchor body words is approximately 59,716 words (about 4 h 10 min at 240 wpm). This is **not a coherent route** and must not be advertised as playtime; it only demonstrates that the current authored material has not established the eight-hour normal-route target. See `docs/CAMPAIGN-ROUTE-INVENTORY.md` for the method, caveats and next expansion priorities.

The classification is complete. The next step is a fresh parser-based Chapter Two shortest-route calculation including C2-61, then targeted expansion where the shortest coherent route is thin. Optional encounters and everyday activities remain excluded from the duration target.


## Chapter Two mainline expansion — C2-61 — 28 December 2026

Added C2-61, **“The town between showers,”** as a Wednesday-evening Meera-home scene after C2-17. It seeds Meera's self-directed monsoon photo essay with a distinct personal-project beat, separate from the shared-square documentation and her freelance work. C3-02 conditionally recalls the scene only when Candy experienced it; the missed-scene path remains self-contained. The addition contributes 1,272 authored scene-body words and is included in the fresh 48,146-word section count across 39 designated mainline units. The earlier 22,593-word shortest explicit-choice estimate has not been recalculated; do not add this scene mechanically to a route until its availability and miss/recovery logic are modelled.


## Chapter Two count reconciliation — 28 December 2026

The approximate 49,453-word figure in the earlier C2-61 update was an additive estimate and is superseded. A fresh section-boundary parser now counts **48,146 section words** across the 39 designated mainline screenplay sections, including dialogue, narration, choice branches, metadata and continuity notes. C2-61's 1,272 words are included. This remains an all-branch manuscript count, not a route or player-facing word count. The earlier 22,593 shortest explicit-choice estimate predates C2-61 and remains provisional until the new conditional scene and missed-scene route are modelled.


## Provisional Chapter Two route estimate after C2-61 — 28 December 2026

The previous explicit-choice pass was 22,593 shortest / 27,115 average / 39,788 longest. Adding C2-61's full 1,272 section words gives a provisional additive estimate of 23,865 / 28,387 / 41,060 (about 1 h 39 min / 1 h 58 min / 2 h 51 min at 240 wpm). This is not a fresh branch-parser run; the full section includes author-facing continuity text, and C2-61's conditional availability/missed-scene path still needs modelling. Do not use it as a verified route or playtime claim.


## Chapter Two first-pass route parser — 28 December 2026

The earlier additive estimate is superseded. The current parser recognises the seven declared player-facing choice moments, selects one option per choice, excludes non-prompt flowing-dialogue variation blocks, counts only C2-28's afternoon mainline segment and uses C2-14's completed-C2-12 close. It returns **24,405 shortest / 25,280 average / 27,799 longest** section words (about 1 h 42 min / 1 h 45 min / 1 h 56 min at 240 wpm). This remains provisional because unresolved conditional/recovery text and stage directions are still included; it is not a verified route or measured playtime.

The seven major choices remain C2-01, C2-12, C2-28, C2-43, C2-47, C2-58 and C2-60. C2-48 now leaves Tara's rehearsal decision to Tara, C2-59 leaves Meera's scope decision to Meera, and C2-53 leaves Devika's work boundary to Devika. No extra player menus are introduced.


## Chapter Two refined selected-branch route estimate — 28 December 2026

The earlier 24,405 / 25,280 / 27,799 figures are superseded; that first parser mishandled numbered choice lists and some conditional blocks. The revised parser follows all 39 designated mainline units, excludes optional C2-04/C2-13/C2-41 and C2-28's optional morning segment, chooses one branch at each of the seven major choices, selects one response per non-menu flowing-dialogue variation, and resolves the documented callbacks from preceding mainline scenes. It counts the newly expanded C2-28 afternoon segment (566 added words).

- Shortest selected-branch route text: **37,397 words** (~2 h 36 min at 240 wpm).
- Representative selected-branch route text: **37,770 words** (~2 h 37 min).
- Longest selected-branch route text: **38,140 words** (~2 h 39 min).

This is a script-text estimate, not a runtime route simulation or timed playthrough. It assumes all three core residents are introduced/available at C2-01 and C2-12 and that the full 39-unit mainline is experienced. The screenplay does not yet separate every rendered line from action-style prose, so do not call it an exact player-visible word count. The 72,000-word minimum remains 34,603 words above the shortest estimate.


## Latest Chapter Two route update — 28 December 2026

Two unbranched mainline additions increased the refined route baseline by 697 words: C2-36 gained a 301-word noticeboard encounter that keeps Candy an ordinary passer-by, and C2-48 gained a 396-word rehearsal-process beat that deepens Tara's distinction between listening alone and playing with the group. Current selected-branch route-text estimates are **38,094 shortest / 38,467 representative / 38,837 longest** (about **2 h 39 min / 2 h 40 min / 2 h 42 min** at 240 wpm). The full screenplay-section inventory is **49,388 words** across 39 designated mainline units, including all branches and author-facing text.

The 72,000-word Chapter Two minimum remains **33,906 words above the shortest estimate**. These are screenplay estimates, not runtime simulation or timed playthrough results. Continue meaningful mainline development; do not count optional content or add repetitive filler.


## Latest Chapter Two route update — 28 December 2026 (C2-23)

C2-23 gained a 136-word rainy-route exchange. An unnamed passer-by asks whether the shallow water is deep; Candy does not guess or assess safety and points only to the visibly drier alternative. The passer-by chooses the wider approach. No diagnosis, repair duty or persistent flag is created.

Current selected-branch route-text estimates: **38,230 shortest / 38,603 representative / 38,973 longest** (about **2 h 39 min / 2 h 41 min / 2 h 42 min** at 240 wpm). Full-section inventory: **49,524 words** across 39 designated mainline units. The 72,000-word minimum remains **33,770 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Latest Chapter Two route update — 28 December 2026 (C2-29)

C2-29 gained 192 words showing two unnamed passers-by using the tree-side shade for brief pauses without taking the bench. This adds a distinct everyday use of the square without a new named character, designated waiting area or persistent flag.

Current selected-branch route-text estimates: **38,422 shortest / 38,795 representative / 39,165 longest** (about **2 h 40 min / 2 h 42 min / 2 h 43 min** at 240 wpm). Full-section inventory: **49,716 words** across 39 designated mainline units. The 72,000-word minimum remains **33,578 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Chapter Two corrected full-attendance content sweep — 28 December 2026

The corrected screenplay parser counts **38,576 shortest / 38,760 representative / 38,832 longest words** across the 39 designated mainline scene units, about **2 h 41 min / 2 h 42 min / 2 h 42 min** at 240 wpm. This assumes all 39 scenes are attended, both C2-28 periods are visited, one branch is selected at each of seven major choices, one valid callback path is used for each state and the full authored cast is available for C2-01/C2-12. It excludes author and continuity notes, first-meeting recovery alternatives, writer-only flowing-dialogue variations, optional C2-04/C2-13/C2-41 and integrated legacy source sections.

This is a full-attendance content sweep, not a mandatory or typical player route and not measured playtime. Missed scenes and runtime cast-presence rules can shorten it. The Chapter Two 5–6-hour target remains unmet by approximately 33,400–47,800 words. Expansion should deepen the distinct resident and family arcs already promised in this architecture; it must not pad the shared-square thread with repeated meetings or turn optional encounters into compulsory stops.


## Latest Chapter Two route update — 28 December 2026 (C2-25 and C2-57)

C2-25 gained 44 words by displaying Kavitha and Sandeep's exact self-contained availability note. C2-57 gained 575 words showing Nandini's own room-corner/course thinking and Amma's independent evening walk and friendship. These additions do not create new choices, promises, schedules or Candy responsibilities.

Current selected-branch route-text estimates: **39,041 shortest / 39,414 representative / 39,784 longest** (about **2 h 46 min / 2 h 44 min / 2 h 46 min** at 240 wpm). Full-section inventory: **50,335 words** across 39 designated mainline units. The 72,000-word minimum remains **32,959 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Latest Chapter Two route update — 28 December 2026 (C2-60)

C2-60 gained 222 words showing Isha's own visual-design tests at thumbnail and doorway scale. The implied second question asking Candy to select a version was removed; the scene retains one major choice and Isha's own design authority.

Current selected-branch route-text estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **50,571 words** across 39 designated mainline units. The 72,000-word minimum remains **32,667 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Latest Chapter Two content sweep — 28 December 2026

The current corrected full-attendance screenplay count is **40,045 shortest / 40,229 representative / 40,301 longest words** (approximately 2 h 47 min / 2 h 48 min / 2 h 48 min at 240 wpm). It assumes all 39 designated mainline scenes are visited, both C2-28 periods are attended, one branch is chosen at each of seven major choices, one applicable callback is selected and the full authored cast is available at C2-01/C2-12. It excludes writer-only variations, author/continuity notes, first-meeting recovery alternatives, optional C2-04/C2-13/C2-41 and integrated legacy material. It is not a mandatory or typical route. The 5–6-hour Chapter Two target remains unmet by approximately 31,955–46,099 words.

Recent expansions deepen Ananya's home and client work, Meera's photo essay and freelance boundaries, Rohan's friendship, Tara's music, Isha's design work, the family call and the Nayak parents' independent routines. Future additions must preserve character agency and avoid padding the shared-square thread.


## Chapter Two latest selected-path estimate — 28 December 2026

The updated selected-path parser counts **40,710 shortest / 41,016 representative / 41,252 longest words** (approximately 2 h 50 min / 2 h 51 min / 2 h 52 min at 240 wpm). It includes all 39 designated mainline units, C2-28 afternoon only, one response from each of 28 non-menu flowing-dialogue variation blocks, one option at each of seven major choices and one attended callback per state. It excludes first-meeting recovery alternatives, author/continuity notes, everyday-activity outcomes, optional C2-04/C2-13/C2-41 and integrated legacy material.

This is a full scheduled-mainline selected path, not a mandatory or typical route and not measured playtime. It assumes all 39 scenes are attended and full cast availability at C2-01/C2-12. The 5–6-hour normal-playthrough target remains at least 31,290–45,148 words away, with additional content needed to protect against missed scenes.


## Chapter Two mainline expansion batch one — 28 December 2026

Five existing mainline scenes gained **1,635 words** of unbranched character-led material: C2-43 (Devika's distinction between a clear route and a no-stopping rule), C2-47 (Meera's caption and editorial limits), C2-55 (Ajja's independent lake-walk acquaintances), C2-58 (Rohan's memory of a previous game night) and C2-60 (Isha's use of feedback without surrendering authorship). No new player-facing choices were added.

A mainline family midpoint, **C2-62 — “The house after the last light,”** takes place Wednesday 24 June night after C2-20. Candy returns to his grandparents' home and has a quiet conversation with Ajja and Ajji about belonging without being expected to report on the day, entertain the household or take on duties. Its closing beat shows Candy settling into his own room, opening a long science video about gravity assists and getting absorbed in a subject he enjoys; Ajja's brief doorway exchange is warm but does not turn the moment into a lesson. It requires no optional neighbour encounter and creates no new schedule, task, activity system or sleep mechanic.

The scene map now contains **42 rows: 40 required normal-route entries plus two optional/alternate rows** (C2-28 morning and C2-41 alternate). C2-61 is a required screenplay scene even though its current runtime counterpart is optional. The full-section count rises by 3,417 words from 50,571 to **53,988** across the counted screenplay material; this is not a player-route length. The prior selected-path parser result predates this batch and the later dialogue consolidation; no current route-length estimate is claimed. Recalculate the 40-entry normal route before quoting a current count. Continue expanding distinct character progression and family life without promoting optional scenes or repeating the shared-square explanation.


## Chapter Two dialogue-variation editorial pass — 28 December 2026

Five writer-only variation blocks were consolidated into continuous dialogue/narration in C2-15, C2-16, C2-17, C2-19 and C2-29. The scenes now carry one coherent Candy response without prompting the player to choose routine conversational phrasing. The seven major Chapter Two choices are unchanged. The previous additive selected-path estimate (43,993 / 44,299 / 44,535) is superseded because it predates this consolidation; a fresh route parser must recalculate the revised mainline. Twenty-three mainline variation blocks remain to be folded into natural dialogue, with optional-scene variants kept outside the route target.


## Chapter Two mainline dialogue consolidation complete — 28 December 2026

The 28 writer-only variation blocks on the normal mainline route have been converted into continuous dialogue or first-person narration across the Chapter Two scenes. The five remaining variation blocks belong only to optional/legacy scenes C2-04, C2-41 and C2-61. The chapter remains at seven major player-facing choices; routine conversation no longer asks the player to choose among small phrasings or ordinary responses.

The previous additive route estimate (43,993 / 44,299 / 44,535) is superseded because it was calculated before this consolidation. Recalculate the 37-anchor normal route from the current script, choosing one branch at each of the seven major decisions and excluding the three optional/alternate entries, legacy recovery variants and author/continuity notes. The route target remains open until that calculation and an editorial playthrough are complete.


## Chapter Two differential route-length update — 28 December 2026

After adding C2-62 and 1,635 words of unbranched scene deepening, the 28 mainline writer-only variation blocks were replaced by continuous dialogue. Using the previous selected-path parser's seven-choice and callback rules, the route was recalculated differentially: the new unified text was compared with the old route's shortest, representative and longest selected responses. This yields **45,416 shortest / 45,493 representative / 45,509 longest words** (approximately **3 h 09 min / 3 h 10 min / 3 h 10 min** at 240 wpm).

This is a differential recount from the prior 40,710 / 41,016 / 41,252 baseline, not an independent fresh parser run. It assumes all 40 mainline units are attended, the full authored cast is available at C2-01/C2-12, one branch is selected at each of the seven major choices, one valid callback path is used, and only the C2-28 afternoon segment is counted. It excludes optional C2-04/C2-13/C2-41, author/continuity notes and legacy recovery alternatives. It is not a mandatory or typical route, and it does not establish actual playtime.

The approved Chapter Two target remains **72,000–86,400 player-facing words**. The current differential shortest estimate is therefore about **26,584 words below the 72,000-word minimum**. Do not close the gap by promoting optional scenes, counting free-roam activities as authored story, or repeating the shared-square explanation. Continue with distinct resident/family progression and then run an independent parser plus an end-to-end editorial route read.


## Chapter Two route-count status — 28 December 2026

The previous 50,931 / 51,008 / 51,024 differential estimate is **withdrawn**. The latest editorial cleanup removed repeated passages from the Meera and Rohan scenes, so the earlier additive calculation is no longer reliable. No replacement route-length number is claimed here. The next count must be produced by an independent parser against the current unified screenplay, selecting one branch at each of the seven major choices, excluding optional/alternate entries and author/continuity notes, and counting only the intended C2-28 afternoon segment. The Chapter Two draft remains in progress; its approved target is 72,000–86,400 player-facing words. Do not use raw document size or optional scenes to claim the target has been met.


## Chapter Two protagonist and attendance continuity update — 28 December 2026

This batch deepens Candy's own life and his personal connections without adding systems or duties: C2-46 lets him talk with Ananya about using his own room before deciding how to arrange it; C2-26 gives him and Rohan a reciprocal exchange about gaming habits after Candy stopped a long-running mobile game; C2-14 includes a brief teasing text exchange with his older brother Arjun. C2-01 and C2-12 no longer insert Ananya as a neutral lead when she has not been met or is absent. Both anchors now use only residents who are already known and actually present; when none qualify, Candy's choice is private and cannot be recorded as a resident recommendation. C2-14 preserves that distinction. The seven major choices are unchanged. The current branch head and exact-head CI status are recorded in the PR; no current route-length or playtime claim is made.


## Chapter Two protagonist, sibling and presence-gating batch — 28 December 2026

C2-46 now gives Ananya and Candy a brief personal exchange about Candy's own room and his preference to use it before deciding how to arrange it. C2-26 adds a reciprocal conversation between Candy and Rohan about gaming habits, without turning it into a shared schedule. C2-14 brings Arjun into the close through a short sibling text exchange about Candy stopping a familiar mobile game. The shared-space anchors C2-01 and C2-12 now use only residents Candy has met who are actually present; no neutral lead is inserted, and Candy-only choices do not change resident outcomes. The seven major choices remain unchanged. The current route estimate is unclaimed until an independent parser and route read are completed.


## Chapter Two rainy-route character refinement — 28 December 2026

C2-23 now gives Candy a more natural, self-directed encounter after rain. He answers a passer-by honestly about the visible route, notices how the weather changes the square's use, and decides not to turn the moment into a photograph or report. This adds atmosphere and a small personal choice without inventing a named resident, technical diagnosis, safety assessment, repair or new system.


## Chapter Two C2-12 attendance continuity correction — 28 December 2026

The C2-12 presence audit now applies to the entire scene, not only the lead selection. Opening observations and pair dialogue require each named resident to be both known to Candy and actually present. Earlier household contributions may appear only as memory callbacks and do not imply current attendance. When no eligible lead is present, the full scene remains Candy-only, with no resident discussion or changed outcome.

## C2-12 lead-priority clarification — 28 December 2026

Lead selection is explicitly Ananya, then Meera, then Devika among residents Candy has met who are actually present. Paired dialogue requires both residents to be known and present. If none qualify, resident-present narration is omitted and the scene remains Candy-only.

## C2-01 full-scene presence correction — 28 December 2026

The C2-01 met-and-present rule now applies to the opening resident descriptions and group conversation, not only the lead and pair dialogue. When no eligible resident is present, all resident-present narration and dialogue are omitted and Candy's choice stays private.

## Secondary adult-content expansion — 28 December 2026

**User-approved roster update:** Deepa Shetty (43) and Kavitha Nayak (45) join the adult-content roster as secondary characters. The primary adult routes remain Meera Iyer (28), Ananya Rao (34) and Devika Menon (34). Deepa and Kavitha are not to receive the same route length, number of scenes, visual-CG volume or intimate-scene frequency as the primary three; their content is deliberately smaller and more selective.

**Relationship premise:** Deepa and Kavitha remain married in the established household canon. Their secondary routes are adult extramarital relationships with Candy, not a retcon that removes Kiran or Sandeep from the families. The story must treat the emotional and practical consequences honestly rather than pretending the marriages do not exist. No intimacy is assumed from flirtation, familiarity, a private conversation or a relationship flag. Every adult encounter requires clear mutual interest and a fresh, explicit player choice.

**Character differentiation:**
- **Deepa:** Her route must grow from her own identity beyond parenting and household work—her school-administration work, curiosity, gardening and thoughtful way of seeing people. Do not use Isha or Kabir as sexual framing, leverage or scene setup. Her smaller route should feel warmer and more spontaneous than Meera's, but not careless or impulsive.
- **Kavitha:** Her route must grow from her teaching, scientific curiosity, dry humour and the contrast between her measured classroom manner and private personality. Do not use Rohan or Tara as sexual framing, leverage or scene setup. Her smaller route should feel composed and deliberate, with her own agency at the centre.

**Scene and production gates:** These routes do not begin in Chapter Two. Chapter Two remains the current writing priority and should preserve the existing non-romantic family/work scenes for both households. Establish any future attraction only after the relevant independent character arcs have earned it; then write a distinct adult transition, an explicit opt-in, a meaningful stop/defer alternative, and an aftermath that acknowledges the relationship's consequences. Keep all participants adult, alert, willing and able to stop. No intoxication, coercion, professional dependence, financial leverage or pressure. Friendship-only and declined-intimacy paths remain coherent and unpunished. Do not add route flags, CG assets or runtime scenes until the later chapter's screenplay and route logic are approved.


## Chapter Two selected-path recount after C2-48 consolidation — 28 December 2026

The current master screenplay now returns **55,375 shortest / 55,413 representative / 55,498 longest player-facing words** across 40 required screenplay entries under the seven-choice route model. This includes the C2-62 family midpoint and the consolidated C2-48 rehearsal scene. It excludes C2-41/C2-63, first-meeting recovery alternatives, author/continuity notes and everyday-activity outcomes, and counts only C2-28's afternoon segment.

These are full-attendance/full-cast selected-path estimates, not a mandatory or typical playthrough and not measured runtime. At the agreed 240 words per minute they represent about 3 h 51 min of selected screenplay text. The approved 72,000–86,400-word Chapter Two target remains unmet by 16,625 words at the shortest estimate. Continue only where a distinct character or story progression is genuinely missing; do not pad or promote optional scenes.


## Chapter Two continuity audit — first meetings and choice payoffs — 28 December 2026

The full chapter-order audit has added missed-first-meeting recovery to C2-20 (Kabir, and Kiran if C2-44 was missed), C2-42 (Deepa), C2-44 (Kiran) and C2-45 (the unfamiliar Nayak parent or parents). The recovery dialogue is conditional and does not become an extra mandatory story beat. Existing resident acquaintance records are reused; no new route flags are introduced.

Three existing major choices now have proportionate later payoffs: C2-43's wording emphasis is carried into Isha's C2-22 notice, C2-28's selected next step is remembered in C2-14, and C2-47's third-print decision is remembered in C2-14. These callbacks render only when Candy attended the relevant scene. C2-48 remains consolidated, with C2-37 as the later rehearsal outcome. The seven-choice ceiling and all character ownership boundaries remain unchanged.


## Verified Chapter Two selected-path count — 28 December 2026

Verify game run **#2681** passed on screenplay/parser commit `2f4a831ea95f8ed1fd7352cd915cd1b4f8c7523e`. The current route counter reports **55,461 shortest / 55,516 representative / 55,600 longest player-facing words** across 40 required entries and seven major choices. The count includes C2-62, consolidated C2-48 and the attended-only C2-28/C2-43/C2-47 callbacks. It excludes C2-41/C2-63, complete conditional first-meeting recovery paragraphs, author/continuity notes and everyday-activity outcomes.

This assumes full attendance and full cast availability at the shared-space anchors. It is a selected-path estimate, not a typical playthrough or measured runtime. At 240 WPM it is about 3 h 51 min; the shortest path remains 16,539 words below the 72,000-word minimum. No five-to-six-hour duration claim is supported.


## Kabir continuity note — 28 December 2026

Kabir's earlier Saturday-afternoon first-meeting event is separate from C2-07. If that first meeting is missed, the required C2-20 scene supplies the introduction. C2-07 / `c2-kabir-bridge` is a later optional callback from week three onward, and must not suppress the C2-12 Saturday-afternoon square review.


## Shetty household — C2-60 mother-daughter beat — 28 December 2026

Deepa is scheduled at Shetty home on Saturday morning, alongside Isha. C2-60 now uses that valid overlap for a small mother-daughter moment: Deepa offers a non-designer reading of Isha's independent coursework, then leaves the design decision with Isha. The scene also supplies a first-meeting recovery if C2-42 was missed. This adds household life without turning Deepa into Isha's editor or creating a new route flag.


## Deepa's school-administrator grounding — 28 December 2026

C2-42 now distinguishes Deepa's role from that of the classroom teacher. The student drawings originate in a teacher-led exercise and come through the school office; Deepa checks the permission sheet before any use outside the class. The parent notice can proceed without the image while permission is confirmed. The drawings remain a prompt for a better question, not a public consultation or a vote on the square.


## Chapter Two local voice and friendship texture — 28 December 2026

The screenplay now uses light, situational Kannada-English code-switching across the fourteen-day chapter, following the established voice guide without turning phrases into a quota or catchphrase list. C2-60 also gives Isha and Tara a short, ordinary message exchange about their separate creative work. It reinforces their established friendship while keeping their projects independent and their current-build relationship strictly friendship-only.


## Latest Chapter Two selected-path recount — 28 December 2026

Verify game run **#2770** passed on PR head `cb858ee2083dc9a4aab7bdcedbdece762091ad8e`: story/relationship validation, **703/703 tests**, TypeScript and Vite production build passed. The corrected route counter reports **55,757 shortest / 55,811 representative / 55,918 longest player-facing words** across 40 required mainline entries and seven major choices. A separate hand-written recount independently matched all three totals. The counter jointly matches C2-01/C2-12, C2-12/C2-14, C2-28/C2-14, C2-43/C2-22, C2-47/C2-14 and C2-58/C2-26 choice/callback paths; C2-60 is independent. It assumes all three eligible residents are known/present at C2-01/C2-12, so Ananya leads both, and includes one C2-57 prologue-motivation callback when its flag exists. It excludes C2-04/C2-13/C2-41/C2-63, C2-28 morning, the C2-12 author-facing household-memory catalogue, first-meeting recovery alternatives, author/continuity notes and non-player-facing branch labels. The parser audit confirms **14 first-meeting recovery blocks / 795 author-only words** and **one household-memory catalogue / 40 author-only words** excluded. The representative figure is the lower median-length branch per matched choice group, not a typical route. The shortest path remains **16,243 words below** the 72,000-word minimum.

The raw screenplay file contains **82,478 words across 42 top-level C2 sections**, including all branches, optional material and author-facing text; it is not a route count. The latest narrative pass corrected C2-46's client-room continuity, grounded Deepa's school-administrator role in C2-42, added situational Kannada-English code-switching across the chapter, and showed Isha and Tara's established friendship in C2-60. The seven major choices, existing route gates and resident ownership remain unchanged. Chapter Two is still the only active chapter; do not start Chapter Three.


## C2-59 editorial checkpoint — 28 December 2026

C2-59's repeated explanation of Meera's freelance-scope boundary was consolidated by 1,165 characters. The client response and original delivery remain, along with Meera's concern about future work and the distinction between commissioned photography and her personal monsoon essay. This is a repetition trim, not new story content. Latest screenplay commit: `064cb407c6623b13315dda71213c93ba57d29f98`. Exact-head verification and route recount are pending; do not reuse the preceding 54,052 / 54,113 / 54,240 count.


## C2-21 editorial checkpoint — 28 December 2026

Verify #2920 passed on `62b74c2`: 732/732 tests, story/relationship validation, TypeScript and Vite production build. Route parser at that head: 53,709 shortest / 53,770 representative / 53,897 longest. A subsequent C2-21 trim removed 279 characters of repeated photo-evidence summary and duplicate transition, preserving Kiran's report boundary and distinct consultancy example. Latest screenplay commit `be728f3714f10808c30553c4fe3c6a87a5fd7ac3` still needs exact-head verification and recount.


## C2-57 family-call checkpoint — 28 December 2026

Consolidated 598 characters of repeated course-decision and house-responsibility explanation. Nandini still owns her course decision; Amma's reassurance that Candy need not take charge of the grandparents' house remains. The call's emotional progression and independent family lives are preserved. Latest screenplay commit: `10f79ddf0aeb2ad049841048880db8decce6e172`; exact-head validation and route recount pending.


### C2-43 plant-watering / maintenance continuity — 30 December 2026

Clarified that Chapter One's provisional watering sheet covers volunteered plant-watering days only. It is separate from the general maintenance rota that residents have not agreed to in C2-43, and it does not assign repairs or wider upkeep of the square. C2-43's exception discussion concerns a possible future voluntary maintenance arrangement. Regression coverage added; no choice, route, flag or schedule changed.


## Chapter Two current route and continuity verification — 31 December 2026

The latest exact selected-path parser reports **72,024 shortest / 72,103 representative / 72,217 longest player-facing words** across the 61 required mainline entries and seven approved major choices. The shortest selected path clears the approved 72,000-word editorial floor by 24 words. This is a reproducible full-attendance/full-cast editorial estimate, not a measured playthrough, typical-route prediction or guarantee of five hours of play. The route counter excludes C2-04, C2-13, C2-41, C2-63 and the optional C2-28 morning segment; it selects one branch per major choice and excludes author-only recovery/continuity material.

Exact source/test head `7ceaca259dafef7e05e7fb3846f369b5cc29fc04` passed Verify game [#52928171805](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52928171805) with **765/765 tests**, story/relationship validation, TypeScript checks and Vite production build. The documentation-only checkpoint `6a69dbe5032bad3d86ca27a008ebaa37e465489f` passed [#52929454199](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52929454199) with the same full validation/build result.

The dated screenplay progression and route matrix were independently checked: 62 dated screenplay rows (61 required entries plus C2-28's morning/afternoon split) and 63 route-matrix rows (the same route plus optional C2-41); all weekday labels match the calendar. The world calendar starts Monday 8 June, so its Week 3 Wednesday is 24 June; C2-69's Week 3 Wednesday runtime gate therefore matches the dated route rather than falling after the chapter close. C2-63 remains archived and unscheduled.

C2-46 remains Ananya's client-room follow-through, separate from C2-19's shared-square drawings. The C2-46/C2-51/C2-77/C2-79 knowledge chain, missed-scene recovery and C2-14 attendance-gated memories were rechecked. The scheduled C2-79 visit remains Candy and Nikhil only; its optional three-neighbour exchange is excluded from the selected-path count because those neighbours are not scheduled at the café in that window. C2-74's non-time-advancing tea-stall conversation precedes time-costing C2-46 in their shared Tuesday-morning period.

No story/runtime defect was found in this cross-check, and no scene, dialogue, choice, flag, schedule or presence window was changed. The seven major choices remain unchanged. Human timed story-only playthrough, manual missed-thread execution and fluent Karnataka Kannada sign-off remain outstanding; no measured runtime, Android-device test or APK readiness is claimed. Chapter Three remains out of scope until Chapter Two passes its human acceptance gates.

## Current owner decision — acceptance gates updated (31 December 2026)

The project owner has explicitly waived the human timed story-only playthrough and the separate fluent-Kannada sign-off as Chapter Two acceptance requirements. These are **not outstanding blockers** and must not be used to hold Chapter Two completion or the next project step.

The accepted basis for Chapter Two story review is the source-level continuity/route audit and automated validation. The exact documentation-head Verify run [#52930456658](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52930456658) passed; the preceding source/test checkpoint passed **765/765 tests**, story/relationship validation, TypeScript checks and the Vite production build.

This waiver does not convert unperformed manual checks into completed tests. Do not claim a measured 5–6-hour playtime, human playthrough, native-speaker Kannada review, Android-device test, deployment or APK readiness. Preserve those distinctions in future status reports.
