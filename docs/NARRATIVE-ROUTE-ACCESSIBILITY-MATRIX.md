> **Current Chapter Two status — 31 December 2026:** Chapter Two is integrated into `main` through PR #423 (squash commit `c9e9a90e8347e937ddd84a511ee54d1db5c8091b`). The former source PR #283 is closed and unmerged because the clean integration candidate superseded its divergent branch; it is not pending. Current `main` is `b6f930cc88cf67b7c0721d78bbf028a47fffd4cf`; exact-head Verify run [#52960502514](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52960502514) passed **1,170/1,170 tests**, story/relationship validation, TypeScript, production build and production-bundle checks. The owner-waived timed story-only playthrough and separate fluent-Kannada sign-off are not blockers and were not performed. Source-level missed-thread/presence coverage is the accepted review basis. Do not claim measured playtime, human playthrough, Android-device testing or APK readiness. See [the current Chapter Two continuity audit](CHAPTER-2-CURRENT-MAINLINE-CONTINUITY-AUDIT-2026-12-31.md). Historical PR/acceptance notes below are retained as dated records and are superseded by this status line where they conflict.

---

# Narrative Route and Knowledge Matrix — Planning Pass

**Status:** Editorial route plan based on current scripts and implemented Chapter Two resolver. Chapters Three–Seven are not runtime implemented; their entries are requirements, not claims about current playability.  
**Purpose:** Protect the central story from optional-scene gating and establish what must be tested when later chapters are implemented.

## Route-wide rules

1. The main story and major character arcs must be understandable in one normal playthrough. Optional scenes may deepen relationships, add context or reward revisits, but must not contain the only explanation of a required event.
2. A missed introduction must not silently become prior knowledge. Recovery scenes should reintroduce the relevant person or topic in a natural way.
3. Choices can change tone, order, preference or outcome, but a later scene must not assume a choice the player did not make.
4. Resident presence and schedule availability are separate from "met" flags. A character must not speak in a scene simply because the player met them earlier if the character is not actually present.
5. No character's unrelated optional activity should block another character's core arc.
6. Family calls and messages are separate from scripted visit scenes. Do not duplicate or auto-complete existing daily check-in stages.
7. Mainline word counts must be measured along a real route, excluding mutually exclusive branches and optional scenes. Aggregate draft word count is not playtime.

## Chapter One — Arrival and first-week introductions

**Integration candidate status — 31 December 2026:** Chapter One is being transplanted onto current `main` after Chapter Two's merge. Original PR #371 remains preserved and unmerged. Its exact-head Verify run #52820848698 passed 947/947 tests and reported 273/273 story scenes reachable; that run does not validate the combined candidate. Exact-head candidate verification is pending. Human timed playthrough and separate Kannada-fluency review are waived acceptance gates, not blockers. No manual playthrough or measured runtime is claimed.

**Choice cadence target:** four major story-choice moments for the consolidated chapter: the Friday/Saturday decision about joining the neighbourhood gathering; the Saturday resident-led contribution; the Saturday group-support response as the work winds down; and the Sunday closing reflection. The Sunday family/solo/home route remains an important activity decision, but is not counted as a major dialogue/story choice. The optional lane WhatsApp invitation remains an explicit social opt-in, not a story gate. Ordinary dialogue topics and routine follow-up questions should flow naturally. The current Chapter One runtime still contains more choice arrays than this editorial target, including optional dialogue and activity routing; the target is not yet implemented. Everyday activity decisions (walks, errands, time at home) remain valid life-simulation agency and are not counted as major story choices.

**Mainline knowledge:**
- Candy arrives at the grandparents' home and learns the immediate household rhythm.
- The first meetings with Ananya, Meera and Devika establish who they are and what Candy knows about them.
- Later callbacks must not assume a conversation that the player missed.

**Recovery:** Week Two recovery paths exist for missed first meetings with Ananya, Meera and Devika. This is not full campaign accessibility certification; later chapter scenes must still gate their knowledge on what Candy actually learned.

### Chapter One → Chapter Two continuity checkpoint — 31 December 2026

The authored week boundary is coherent: Chapter One runs Monday 8–Sunday 14 June 2026 and closes on Sunday night without assigning Candy a new duty; Chapter Two begins Monday 15 June. The Chapter One close explicitly leaves room for more ordinary days, matching Chapter Two's quieter continuation rather than implying a reset or an off-screen event.

The acquaintance handoff is also supported by the current draft sources. Chapter One's Thursday market encounter establishes `met-devika`; Ananya and Meera can be met earlier through optional encounters, and the Saturday gathering names and introduces all three if attended. Chapter Two's shared-space lead resolver selects only a resident whose `met-*` flag exists. When Devika is the only known principal resident, she can lead without the returned-folder detail being invented; the Chapter Two regression test covers that fallback. Private follow-ups continue to require the relevant acquaintance flag. This is a source-and-test audit, not a claim that both draft branches have been integrated or manually played as one build.

**Pacing risk:** The shortest declared path is far below the eight-hour benchmark. Chapter One is an introduction week, not a route-length substitute for the full campaign. Do not pad it with mandatory errands.

## Chapter Two — The Shape of Ordinary Days

**Current state:** Chapter Two has **61 required screenplay entries connected to runtime**, seven major player-facing dialogue choices, a dated route map and dedicated resolver/regression coverage. Chapter Two is integrated into `main` via PR #423 (squash commit `c9e9a90e8347e937ddd84a511ee54d1db5c8091b`). Runtime connection and automated validation are not proof that every route has passed a manual playthrough or accessibility certification.

### Duration and route measurement

The approved target is **5–6 hours of player-facing main authored story** (72,000–86,400 words at 240 WPM), excluding optional scenes, free-roam, travel and everyday activities. The latest selected-path parser reports **72,067 shortest / 72,146 representative / 72,260 longest** words across the 61 required entries and seven major choices, under full-attendance/full-cast assumptions. The shortest estimate clears the editorial floor by 67 words. These are editorial path estimates, not measured runtime or a typical-playthrough prediction. The separate optional Meera photo-essay prerequisite prose is not included in the 61-entry count. A timed story-only playthrough remains outstanding.

The current runtime crosswalk is recorded in `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md`. It establishes that all 61 required entries are connected; it does not certify that every combination of missed scenes, attendance states and choice outcomes has been played manually.

### Mainline spine and choice contract

1. Residents reveal different uses and priorities for the shared square and green path.
2. Candy learns the difference between a shared expectation and an assigned duty.
3. Residents try a limited, reversible arrangement that remains theirs to manage.
4. The arrangement is reviewed through the outcomes actually selected and the conversations Candy actually attended.
5. The chapter closes without making Candy the permanent organiser, caretaker or decision-maker.

There are exactly **seven major player-facing dialogue choices**: C2-01, C2-12, C2-28, C2-43, C2-47, C2-58 and C2-60. C2-62 is a required family midpoint but adds no choice. Ordinary dialogue variations and routine activity decisions are not additional major prompts. Optional attendance remains the player's freedom, not a hidden mainline gate.

### Knowledge, attendance and missed-scene recovery

- **First meetings:** C2-17 can introduce Meera on the green path; if missed, C2-59 is the next public recovery, then C2-47 provides another recovery opportunity. The optional C2-28 morning is a later fallback. C2-61's private Meera-home visit is skipped if Candy has not met her. Ananya's private-home scenes require the existing `met-ananya` flag; if Candy has not met her, the established first-meeting recovery retains priority. Devika's C2-43 agreement scene requires `met-devika`; Chapter One's mandatory market encounter establishes that acquaintance on the current route.
- **Professional and personal knowledge:** C2-46 and C2-77 distinguish an attended callback from a first-context explanation when the earlier client/children's bridge conversation was missed. C2-83 requires `met-meera`, attendance of C2-61 and Meera's scheduled presence. It does not require the separate optional Meera photo-essay arc; if C2-61 was missed, C2-83 is omitted rather than inventing prior knowledge.
- **Choice outcomes:** C2-28's review and C2-71's later reflection use only the outcome Candy actually selected and the people naturally present. If C2-28 was missed, the later route retains the C2-12 temporary arrangement and does not assign a retrospective resident decision. Candy-only paths do not claim he witnessed private resident discussion.
- **Attendance and presence:** C2-60/C2-71/C2-79 and the other ensemble scenes gate named dialogue on both acquaintance and actual scheduled presence. C2-79's café visit and closing reflection remain available with Nikhil alone; the named-neighbour exchange appears only when Ananya, Meera and Devika are all known and naturally present.
- **Closing memories:** C2-14 uses attendance-gated memories. It must not attribute a decision, conversation, visit or relationship outcome to Candy when the corresponding scene was missed.

### Chronology and same-period ordering

Chapter Two covers Monday 15 June through Sunday 28 June 2026. C2-84 is the final scheduled scene on Sunday 28 June night; C2-14 is the date-boundary close on Monday 29 June. The screenplay calendar and route/knowledge matrix now share the same visit order for the audited same-period groupings. Non-time-advancing secondary interactions must happen before a time-consuming scene in the same period. The Wednesday 24 June afternoon sequence is C2-55 → C2-69 → C2-24. C2-83 resolves before the separate optional Meera photo-essay continuation in the Wednesday 24 June evening window. C2-83 is non-time-advancing, and the optional arc remains available afterwards; C2-20 also remains available in that period.

Sixteen shared-period groupings were audited. Eight pairs needed source-level no-time corrections; the remaining groupings already had safe time costs and prerequisite order. Regression tests protect the relevant time costs, resolver sequence and documented calendar order. The exact-head workflow for documentation commit `a4cfb6ecb1a75a2b317f3df0b662b29e5c2b66ec` passed in [Verify game #52843124819](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52843124819): 750/750 tests, story/relationship validation, TypeScript checking and Vite production build.

### Boundaries and remaining acceptance gates

- The square's arrangement remains reversible. Do not create a permanent rota, caretaker, repair job or organiser role for Candy.
- Residents retain ownership of their professional work, household decisions, photography consent and creative projects. Candy may observe or offer a response; he does not become their manager, technician, editor, tutor or representative.
- Optional scenes may deepen a relationship or project but must not contain the only explanation needed to understand a required mainline event.
- Missed scenes must be omitted or receive a concise, truthful context recovery. Never play a callback as though Candy attended something he missed.
- Keep the seven-choice contract; do not turn routine conversation variants into extra menus.
- Remaining acceptance gates are a combined route/accessibility review, a timed story-only playthrough, and fluent native-speaker review of Romanised Kannada. No Android-device test or APK readiness is claimed.

## Chapter Three — The town opens out
**Current state:** Twenty master-script scenes. Sixteen are now main-story anchors (C3-01, C3-02, C3-03, C3-06, C3-07, C3-09, C3-11, C3-12, C3-13, C3-14, C3-15, C3-16, C3-17, C3-18, C3-19 and C3-20); four optional scenes remain. Companion drafts add 57 scenes across eight files. No Chapter Three runtime scene keys, flags, schedules or resolver entries exist.


### Mainline spine
- Meera's monsoon photo essay moves from observation and brief through consent, selection, outside feedback and submission.
- Ananya's client-room work moves from a plan to real use, feedback and practical handoff; Isha's design proof and Tara/Rohan's rehearsal each reach a practical next step.
- Meera's publication proof is checked before sharing; Devika's professional boundary, Kiran's work and Deepa's communication thread continue independently.
- Tara and Rohan's rehearsal thread resolves through creative feedback, not a relationship crisis.
- The chapter expands the town beyond the residential lane without turning Candy into the manager of other people's work.

### Required knowledge and recovery
- Meera's essay now begins in mainline C3-02; if a first-meeting recovery is required, use the established C3-05/C3-09 paths without claiming Candy attended the missed scene.
- Consent decisions must be based on what Meera actually asked and learned; do not assume an image is approved because Candy saw it.
- Ananya's room-design progression begins in mainline C3-03, reaches one consequential Candy response in C3-11, and completes its handoff in C3-17. C3-11 records one of three framing memories (route-first, flexibility-first or trade-off-first); C3-17 uses only the matching callback, or a neutral recap if C3-11 was missed. The client's final layout remains their decision. Candy must not become the designer or the client's representative.
- Kiran and Deepa's professional work remains theirs; do not assign Candy technical or school-administration tasks.

### Consolidation and pacing
Merge the repeated Ananya room revisions into one progression. Merge repeated Kiran drawing corrections and Deepa sentence edits. Preserve distinct stages of Meera's essay; do not schedule multiple scenes that ask the same caption/crop question. Keep the submission outcome in the mainline so the essay does not remain an endless optional project.

## Chapter Four — What we make room for
**Current state:** Twenty master-script scenes. Thirteen are now main-story anchors, including Lakshmi's walk, Nandini's project, Meera's narrowed paid assignment and Deepa/Kavitha's school-planning progression. Seven optional scenes remain. Companion drafts add 68 scenes across nine files. No runtime implementation exists.


### Mainline spine
- The family visit is arranged in pieces and adapts to actual availability.
- Lakshmi and Nandini remain independent people with their own plans.
- Ananya's professional boundary, Nandini's course project and the residents' separate work threads continue without becoming a single family programme.
- Lakshmi's independent walking routine and Nandini's project explanation are mainline. Meera's narrowed paid assignment and Deepa/Kavitha's school-community proposal continue alongside the visit. The visit ends without a forced reunion, crisis or permanent family decision.

### Required knowledge and recovery
- Do not assume Lakshmi or Nandini completed an optional call before appearing in a visit scene.
- Do not make the family visit contingent on the player completing every optional call or project conversation.
- Nandini's project must retain its established subject and context. Do not invent an institution, grade, deadline or future career choice.
- If Candy missed an earlier project conversation, Nandini can explain the current state without claiming they discussed it before.

### Consolidation and pacing
Merge Nandini's repeated project explanations into one clear progression: work in progress, explanation, useful feedback, self-directed next step. Choose one strong scene for the family visit's flexible schedule and one for its closing. Avoid repeated "quiet afternoon" scenes that deliver the same message.

## Chapter Five — The work between us
**Current state:** Twenty master-script scenes. Eight main-story anchors now cover the planning, open afternoon, variable attendance, responsibility disagreement and attended/missed aftermath. Twelve optional scenes remain. Companion drafts add 58 scenes across eight files. No runtime implementation exists.


### Mainline spine
- The Chapter Two shared-space trial has become ordinary use.
- Residents review the arrangement, hold a modest open afternoon, discuss the difference between welcome and permanent duty, and reflect on the event whether Candy attended or not.
- Deepa's plants, Kiran's maintenance boundary, Devika's wording, Meera's photography, Ananya's layout, Tara/Rohan's contribution and Kabir's model-town project retain distinct purposes.
- The event adapts to actual Chapter Two outcomes and actual attendance.

### Required knowledge and recovery
- Never assume Candy attended the open afternoon if he did not.
- Do not claim that a resident agreed to a responsibility unless the relevant conversation and choice occurred.
- The event must not create a permanent rota, caretaker, technician, lawyer, photographer or organiser.
- Kabir's model remains child-led; adult feedback cannot become ownership.
- Meera's photography must respect actual consent state. Not taking a photograph is a valid outcome.

### Consolidation and pacing
Reduce repeated "no rota/maintenance is not repair" scenes to one clear explanation and one meaningful application. Consolidate Kabir's model-town thread into build, test, show, feedback and choice. The open afternoon is one event, not a sequence of repeated planning meetings.

## Chapter Six — A season of returning
**Current state:** Sixteen master-script scenes. Eleven main-story anchors now cover Ananya, Devika, Meera, both grandparents' perspectives, the outing and its aftermath. Five optional scenes remain. Companion drafts add 45 scenes across six files. No runtime implementation exists.


### Mainline spine
- Seasonal routines change without assuming one shared holiday or observance.
- Ajja and Ajji remember the old outing differently.
- They choose an outing that fits their present preferences, take it, and decide what they want to keep. Ananya, Devika and Meera each have a separate seasonal continuation.
- Devika, Nandini, Rohan and other residents continue their own plans.

### Required knowledge and recovery
- The outing is the grandparents' decision. Candy may accompany them but does not organise or compel it.
- Do not imply Lakshmi or Nandini joined unless their actual visit/call state supports it.
- Do not assume every character celebrates the same holiday.
- Pet scenes with Bhoora and Malli must not become chore tasks or duplicate existing pet moments.

### Consolidation and pacing
Keep one progression from two memories to a shared decision, the outing itself and a short after-reflection. Merge repeated route-choice and "next year can be different" scenes. Retain pet moments only where they add distinct character or atmosphere.

## Chapter Seven — The lives we continue
**Current state:** Eighteen master-script scenes. Twelve main-story anchors now give the core neighbour ensemble distinct continuations across the chapter's weeks; six optional scenes remain. Companion drafts add 51 scenes across seven files. No runtime implementation exists.


### Mainline spine
- Ananya, Meera, Isha, Rohan, Tara, Deepa, Kiran and the grandparents receive distinct continuations across separate weeks; the main route does not gather the whole cast for a roll call.
- Candy can choose an ordinary next rhythm without being forced into a career, education, romance, family or move-out ultimatum.
- The campaign ends as an authored story while free-roam continues.

### Required knowledge and recovery
- A final scene may reference only relationships and conversations the player actually experienced.
- No optional scene should contain the only explanation of a character's ending.
- Do not create permanent meeting schedules or relationship gates from a casual invitation.
- The final free-roam transition must preserve the player's ability to continue ordinary activities.

### Consolidation and pacing
Choose a small number of distinct closing scenes. Avoid repeating the same emotional function through several versions of a quiet afternoon, a declined invitation or a conversation that does not need a conclusion. The mainline candidate `C7-M01` can expand C7-18 if useful; it should not create another mandatory finale.

## Current mandatory-route estimate — expanded ensemble pass

The previous stateful route totals of **32,471 / 39,979 words** are superseded by subsequent screenplay promotions and revisions and must not be used as current duration estimates. Chapter Two's earlier 1,446-word route subtotal is also stale. The current Chapter Three all-branch scene-body count is listed below, but a fresh consolidated path audit is still required for the full campaign. Chapters Three–Seven currently contribute the following rough designated-mainline document counts:

- Chapter Three: 12,495 words across 16 designated main-story scene sections in the current screenplay, including stage directions and mutually exclusive choice branches. This is an all-branch document count, not a shortest-path route count or verified playtime.
- Chapter Four: 5,605 words / 13 main-story anchors.
- Chapter Five: 3,710 words / 8 main-story anchors.
- Chapter Six: 4,403 words / 11 main-story anchors.
- Chapter Seven: 5,495 words / 12 main-story anchors.

At 240 words per minute, the estimated mainline is approximately **135–167 minutes**. This remains an upper estimate because mandatory scene counts include stage directions and mutually exclusive choice branches. It is not a verified playtime result.

These figures include mutually exclusive choice branches, stage directions and scene framing; they are not a player-facing route count. The old aggregate duration estimate is retired until a fresh stateful path audit is completed. The eight-hour normal-route target remains unmet. The next pass must add substantial, distinct mainline progression rather than simply relabel optional scenes or use filler. The route needs a stronger authored middle and more developed character arcs, while optional discoveries remain optional.

## Cross-chapter acceptance gates

Before runtime implementation:
- Every scene has one unique key and one canonical home in a master chapter script.
- Every scene's availability and knowledge requirements are explicit.
- Major arcs have a reachable mainline path without unrelated optional flags.
- Missed introductions and missed knowledge have deliberate recovery.
- Choices are outcome-aware; later scenes never assume a mutually exclusive branch.
- Schedule collisions and same-period re-render priorities are tested.
- Companion scenes are integrated only when they add new information, consequence, character texture or replay value.
- Route word counts are calculated from one actual path, not the aggregate of every branch.

After implementation:
- Add deterministic offline resolver tests for schedule, presence, one-shot and priority behaviour.
- Add route tests for the shortest plausible normal path and important outcome combinations.
- Measure player-facing dialogue separately from stage directions and optional branches.
- Validate playtime on the final Android build; no current draft count substitutes for that measurement.


## Dialogue-choice cadence audit — 28 December 2026

The consolidated screenplay direction for Chapters Three–Seven now limits the intended player-facing dialogue choices to a small set of consequential moments: Chapter Three (3), Chapter Four (3), Chapter Five (2), Chapter Six (3) and Chapter Seven (4). Each chapter script has an authoritative choice map identifying those moments. Other first-draft response variants are explicitly marked as flowing dialogue material and must not be implemented as menus.

This is a screenplay-level interaction contract, not a claim that Chapters Three–Seven are runtime implemented. During the later integration pass, verify that the selected choices have clear consequences and that ordinary dialogue advances without a prompt. Optional attendance remains a free-roam/time decision rather than an extra dialogue menu. Chapter One has received an initial runtime interaction-density pass: the three low-stakes Saturday neighbour exchanges now flow through CONTINUE, while 22 distinct-content alternatives were restored after the broader conversion proved too destructive. Chapter One still retains optional topic/discovery and activity menus; this is not a claim that all ordinary dialogue prompts have been removed. Chapter Two still needs a matching interaction-density audit against its current runtime/story material.


### Chapter Two choice cadence — 28 December 2026

The screenplay-level Chapter Two choice map keeps seven consequential moments: the two existing shared-space anchors C2-01 and C2-12, plus C2-28, C2-43, C2-47, C2-58 and C2-60. The first two use the legacy PLAYER CHOICES format; the remaining five use CHOICE markers. Secondary prompt-style follow-ups in C2-22, C2-43, C2-44, C2-46, C2-47 and C2-49 have been rewritten as continuous dialogue. Remaining FLOWING DIALOGUE VARIATIONS are author-only alternatives, not player prompts.

The Chapter Two choice map keeps seven consequential moments: C2-01 and C2-12 are the two shared-space anchor choices, with five additional screenplay choice moments at C2-28, C2-43, C2-47, C2-58 and C2-60. The script expresses the first two with its existing PLAYER CHOICES format and the other five with CHOICE markers. Ordinary conversation variants are not additional player prompts. This is a screenplay target, not a claim that all seven are implemented in the current runtime.



## Dialogue-choice cadence and ordinary conversation — 28 December 2026

The consolidated campaign target is **4 / 7 / 3 / 3 / 2 / 3 / 4 major story-choice moments** across Chapters One through Seven. These are story/dialogue decisions, not ordinary life-simulation activity choices. The two-week Chapter Two carries seven distinct moments; standard chapters stay within two to four.

- **Chapter Two:** seven major moments remain (C2-01, C2-12, C2-28, C2-43, C2-47, C2-58, C2-60). Secondary prompt-like follow-ups in C2-22, C2-43, C2-44, C2-46, C2-47 and C2-49 were converted into continuous authored dialogue. The remaining 31 FLOWING DIALOGUE VARIATIONS labels are author-only response material, not player prompts. C2-26's game/talk/leave behaviour is an ordinary optional activity, not another story-choice moment.
- **Chapter Three:** exactly three player-facing choice moments (C3-09, C3-11, C3-12). All ordinary dialogue variations were converted into continuous scenes; no remaining Candy-can-ask menu prompts or FLOWING labels remain. C3-11's one selected framing memory is recalled conditionally in C3-17.
- **Chapter Four:** three player-facing moments remain (C4-04, C4-17, C4-19). Routine prompts in C4-01, C4-07, C4-15, C4-18 and C4-20, plus follow-up variations after C4-04 and C4-17, were converted into continuous dialogue.
- **Chapter Five:** two player-facing moments remain. Follow-up prompts in C5-14, C5-17, C5-20 and C5-21 were converted into continuous dialogue. C5-13's choice of where to spend time during the gathering remains ordinary activity freedom, not a story-dialogue menu.
- **Chapter Six:** three player-facing moments remain. Follow-up prompts in C6-04, C6-05, C6-06, C6-07 and C6-11 were converted into continuous dialogue.
- **Chapter Seven:** four player-facing moments remain. Follow-up prompts in C7-09, C7-10, C7-12 and C7-15 were converted into continuous dialogue. C7-15's invitation is handled as an ordinary optional encounter; staying or leaving does not create a relationship gate.
- **Chapter One:** the four-choice editorial target is documented in the screenplay, but the existing runtime still has additional dialogue/activity choice arrays. Its later narrative/runtime consolidation must turn routine dialogue prompts into flowing conversation while preserving genuine activity freedom and all missed-scene safeguards.

All remaining FLOWING DIALOGUE VARIATIONS labels in Chapters Two and Four through Seven are author-only alternatives. They must be folded into authored conversation by the integration pass and must never be rendered as player-choice menus. The central story and major character arcs remain accessible on a normal playthrough; optional discoveries may add detail but do not gate mainline comprehension.


## Cross-chapter correction and full-campaign route inventory — 28 December 2026

- C7-17's square-state observation is now conditional on the actual Chapter Two trial and Chapter Five review outcomes. It no longer assumes a lasting layout change when the residents may have chosen to keep the existing arrangement. See `docs/NARRATIVE-CONSOLIDATION-AUDIT.md` and the C7-17 continuity note.
- The first full-campaign diagnostic inventory is now in `docs/CAMPAIGN-ROUTE-INVENTORY.md`. It separates Chapter One's executable graph metric, Chapter Two's preliminary screenplay route estimate, and Chapters Three–Seven's all-branch designated-anchor inventories. These bases must not be added together and called a measured route.
- The inventory confirms that Chapter Two's current 22,593-word preliminary shortest explicit-choice estimate is well below its approved 72,000–86,400-word player-facing target. Its 48,146-word designated scene-body inventory is itself all-branch text with stage directions, not a normal route.
- **Next route task:** classify the 38 Chapter Two designated main-story units against the 14 implemented anchor scenes and the C2-15–C2-61 additions; identify mandatory progression, recovery, duplicate material and optional branches before expanding the shortest coherent route. Do not use free-roam or chores to close the gap.


## Chapter Two scene-map reconciliation — 28 December 2026

The 51 manuscript section headings are classified as **38 mainline units**, **3 genuinely optional/alternate sections** (C2-04, C2-13, C2-41), and **9 retired source sections** (C2-02, C2-03, C2-05–C2-11) whose material is integrated into newer mainline scenes. The runtime still exposes those nine older encounters as optional events. The screenplay now records their intended consolidated destinations; the later integration pass must decide how to retire or retain the old optional versions without double-counting or duplicate scheduling. See `docs/CAMPAIGN-ROUTE-INVENTORY.md` for the full mapping.


## Chapter Two expansion update — C2-61 — 28 December 2026

C2-61, “The town between showers,” is now a screenplay-only mainline anchor at Meera's home on Wednesday 17 June evening. It introduces her independent monsoon photo essay and does not repeat the square's practical photo record or her freelance work. C3-02 conditionally recalls the working note only if Candy saw C2-61; otherwise the project is introduced without a false shared memory. The mainline screenplay inventory is now approximately 48,146 scene-body words across 39 designated units. The preliminary shortest explicit-choice estimate remains stale until this new conditional scene and its recovery path are included in a fresh route calculation.


## Chapter Two fresh section-count note — 28 December 2026

The approximate 49,453-word figure is superseded by a fresh parser count of **48,146 section words across 39 designated mainline screenplay sections**, including C2-61. The count includes all authored branches, stage directions, metadata and continuity notes; it is not a player route. The previous 22,593 shortest explicit-choice estimate predates C2-61 and remains provisional until route accessibility and missed-scene recovery are modelled.


## Provisional route estimate after C2-61 — 28 December 2026

Adding C2-61's full 1,272 section words to the earlier Chapter Two explicit-choice pass gives a provisional 23,865 shortest / 28,387 average / 41,060 longest estimate. This is an additive approximation only, not a rerun of route branches or a player-facing word count. The next parser pass must model conditional availability and missed-scene recovery.


## Chapter Two first-pass parser and choice-cadence audit — 28 December 2026

The seven declared major player-facing choices remain C2-01, C2-12, C2-28, C2-43, C2-47, C2-58 and C2-60. The first parser pass selects one branch per choice, excludes non-prompt flowing-dialogue variation blocks, counts only C2-28's afternoon mainline segment and uses C2-14's completed-C2-12 close. It returns 24,405 shortest / 25,280 average / 27,799 longest section words. It still includes unresolved conditional/recovery text and stage directions; do not treat it as a verified route or playtime.

C2-48/C2-37 now let Tara independently choose to bring both versions to rehearsal; C2-59 leaves Meera's scope decision to her; C2-53 leaves Devika's professional boundary to her. These scenes no longer create hidden player-choice branches.


## Chapter Two route-parser correction and C2-28 expansion — 28 December 2026

- **Parser correction:** the earlier 24,405 / 25,280 / 27,799 estimate is superseded. That pass mishandled numbered choice lists and conditional sections. The revised parser follows all 39 designated mainline units, excludes optional C2-04/C2-13/C2-41 and C2-28's optional morning segment, chooses one branch at each of the seven major choices, selects one response per non-menu flowing-dialogue variation, and resolves callbacks from prior mainline scenes.
- **Current selected-branch route-text estimate:** 37,397 shortest / 37,770 representative / 38,140 longest (about 2 h 36 min / 2 h 37 min / 2 h 39 min at 240 wpm). It assumes the full 39-unit route and all three core shared-space residents available at C2-01/C2-12. This is not a runtime simulation or timed playthrough; rendered narration is not perfectly separable from action-style prose in the screenplay.
- **C2-28 expansion:** added 566 words to the afternoon busy-view segment. The added beat lets Candy read the temporary notice, observe different ordinary uses of the open patch and understand why a clear route, a usable seat and an unassigned open area are separate questions. No extra choice, named NPC, responsibility or permanent layout decision was introduced.
- **Duration gap:** the 72,000-word Chapter Two minimum remains 34,603 words above the shortest estimate. Continue distinct mainline development; do not pad or promote optional scenes.


## Latest Chapter Two route update — 28 December 2026

Two unbranched mainline additions increased the refined route baseline by 697 words: C2-36 gained a 301-word noticeboard encounter that keeps Candy an ordinary passer-by, and C2-48 gained a 396-word rehearsal-process beat that deepens Tara's distinction between listening alone and playing with the group. Current selected-branch route-text estimates are **38,094 shortest / 38,467 representative / 38,837 longest** (about **2 h 39 min / 2 h 40 min / 2 h 42 min** at 240 wpm). The full screenplay-section inventory is **49,388 words** across 39 designated mainline units, including all branches and author-facing text.

The 72,000-word Chapter Two minimum remains **33,906 words above the shortest estimate**. These are screenplay estimates, not runtime simulation or timed playthrough results. Continue meaningful mainline development; do not count optional content or add repetitive filler.


## Latest Chapter Two route update — 28 December 2026 (C2-23)

C2-23 gained a 136-word rainy-route exchange. An unnamed passer-by asks whether the shallow water is deep; Candy does not guess or assess safety and points only to the visibly drier alternative. The passer-by chooses the wider approach. No diagnosis, repair duty or persistent flag is created.

Current selected-branch route-text estimates: **38,230 shortest / 38,603 representative / 38,973 longest** (about **2 h 39 min / 2 h 41 min / 2 h 42 min** at 240 wpm). Full-section inventory: **49,524 words** across 39 designated mainline units. The 72,000-word minimum remains **33,770 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Latest Chapter Two route update — 28 December 2026 (C2-29)

C2-29 gained 192 words showing two unnamed passers-by using the tree-side shade for brief pauses without taking the bench. This adds a distinct everyday use of the square without a new named character, designated waiting area or persistent flag.

Current selected-branch route-text estimates: **38,422 shortest / 38,795 representative / 39,165 longest** (about **2 h 40 min / 2 h 42 min / 2 h 43 min** at 240 wpm). Full-section inventory: **49,716 words** across 39 designated mainline units. The 72,000-word minimum remains **33,578 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Chapter Two corrected full-attendance content and knowledge audit — 28 December 2026

The corrected Chapter Two parser returns **38,576 / 38,760 / 38,832 words** for shortest / representative / longest choice-text combinations across all 39 designated mainline scene units (about 2 h 41 min / 2 h 42 min / 2 h 42 min at 240 wpm). This is not a mandatory route or measured playtime. It assumes every designated mainline scene is attended, includes both C2-28 periods, chooses one of seven major-choice branches and one valid callback path per state, and uses the full authored cast at C2-01/C2-12. It excludes writer-only dialogue variations, first-meeting recovery alternatives, author notes, continuity notes, C2-04/C2-13/C2-41 and integrated legacy material. Missed scenes and cast-presence gates make a real route shorter.

The updated Chapter Two knowledge paths are recorded in `CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md`. The essential guards are: Meera's first meeting can recover at C2-17, C2-28 or C2-47; Rohan at C2-58 or C2-26; Tara at C2-48 or C2-37; Isha at C2-49 or C2-60. C2-47's consent callback, C2-26's Rohan invitation callback, C2-37's Tara rehearsal callback and C2-60's Isha noticeboard callback each select exactly one attended/missed path. C2-60 requires an actual conversation with Isha in C2-22, not merely reading the notice while she is absent. C2-61 remains missable and C3-02 must introduce Meera's essay without false shared memory when it is missed. C2-14 reflects whether C2-12 was completed, not whether Candy missed the entire shared-space thread.

Chapter Two's 5–6-hour content target remains unmet. Continue mainline expansion through distinct character arcs; do not use optional attendance or exploration to disguise the gap.


## Latest Chapter Two route update — 28 December 2026 (C2-25 and C2-57)

C2-25 gained 44 words by displaying Kavitha and Sandeep's exact self-contained availability note. C2-57 gained 575 words showing Nandini's own room-corner/course thinking and Amma's independent evening walk and friendship. These additions do not create new choices, promises, schedules or Candy responsibilities.

Current selected-branch route-text estimates: **39,041 shortest / 39,414 representative / 39,784 longest** (about **2 h 46 min / 2 h 44 min / 2 h 46 min** at 240 wpm). Full-section inventory: **50,335 words** across 39 designated mainline units. The 72,000-word minimum remains **32,959 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Latest Chapter Two route update — 28 December 2026 (C2-60)

C2-60 gained 222 words showing Isha's own visual-design tests at thumbnail and doorway scale. The implied second question asking Candy to select a version was removed; the scene retains one major choice and Isha's own design authority.

Current selected-branch route-text estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **50,571 words** across 39 designated mainline units. The 72,000-word minimum remains **32,667 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Latest Chapter Two route-content update — 28 December 2026

The corrected full-attendance parser now returns **40,045 / 40,229 / 40,301 words** (about **2 h 47 min / 2 h 48 min / 2 h 48 min**) across the 39 designated mainline units. It assumes all scenes attended, both C2-28 periods visited, one branch at each of seven major choices, one valid callback per state, and full cast availability for C2-01/C2-12. It excludes writer-only flowing variations, first-meeting recovery alternatives, author/continuity notes, optional C2-04/C2-13/C2-41 and integrated legacy material. It is not a mandatory route or measured playtime. This supersedes 38,576 / 38,760 / 38,832.

The remaining 5–6-hour target gap is approximately **31,955–46,099 words**. Recent story expansions are recorded in the Chapter Two script and route matrix; they add household texture and character-specific progression without increasing the seven-choice contract. Continue mainline expansion only where a new decision, relationship shift or consequence exists.


## Latest Chapter Two selected-path parser — 28 December 2026

The current parser returns **40,710 / 41,016 / 41,252 words** (shortest / representative / longest), about **2 h 50 min / 2 h 51 min / 2 h 52 min** at 240 wpm. It selects one of 28 non-menu flowing-dialogue variations, one branch at each of seven major choices and one attended callback per state; includes all 39 mainline units and C2-28 afternoon only; excludes first-meeting recovery alternatives, author/continuity notes, everyday-activity outcomes, optional C2-04/C2-13/C2-41 and integrated legacy material. It assumes every designated mainline scene is attended and full cast availability at C2-01/C2-12. This is not measured playtime or a guaranteed normal route.

This supersedes the 40,045 alternative count and the older 39,333/39,657/40,012 baseline. The 5–6-hour normal-playthrough target remains at least 31,290–45,148 words away relative to the full scheduled-mainline path; missed scenes increase the gap.


## Chapter One route-metric verification correction — 29 December 2026

The previous route-metric test process exhausted Node's 4 GB heap in `tests/story.test.mjs` during Verify run #52383926022. 741 other tests completed; the test file then terminated with SIGABRT. The test memoization was corrected to retain only gate flags relevant to choices reachable from each current beat (`c5ff978dbf2d02a0cc3d2764ee034b4c2922da9b`). This addresses equivalent-state growth from historical one-shot flags. The correction has not yet received exact-head Actions verification. The 267-beat source scan remains static evidence only; shortest/representative/longest flag-valid route counts must be regenerated after the corrected test runs successfully.


**Final dialogue-attribution and attendance-continuity pass — 29 December 2026:** Nine mixed character-panel beats were corrected. Three exchanges were split to preserve clean character-led lines followed by Candy-POV narration; six action/multi-speaker beats now use narration. Regression coverage protects their original destinations and choice outcomes. The attended-route review corrected Ananya's Saturday welcome and supplies transition; removed her repeated self-introduction; made Meera's shared close route-neutral while preserving her name acknowledgment only on the introduction branch; removed the repeated stay-duration exchange and excess farewells; separated Nandini's course hesitation from the later one-session advice choice; made Wednesday's evening recap accurate after either morning route and removed repeated homecoming road-learning; clarified the shopkeeper's Kannada response naturally; removed a redundant English restatement from Sunday's opening reflection; and kept Saturday dinner route-neutral with explicit Ajja attribution. A 110-beat, 8,127-word attended anchor route was read end-to-end. The current source-only recount is 270 beats, 23,290 all-branch words, 5,720 shortest-route words and 11,800 longest-route words. A quote-aware scan of all 205 Narration beats finds no second-person address or narrator-name violations outside direct dialogue. Thirteen focused source assertions pass. Exact-head automated verification is still pending.


## Chapter One final chronological and route audit — 29 December 2026

- The chronological editorial read covers all seven days. Corrections include Meera's Wednesday photo-response and second-walk continuity, Devika's Sunday reading prompt, the Friday noticeboard's route-neutral resident reference, and Saturday dinner's route-neutral recap across attended and stay-home paths.
- Latest source/test head `dc794aa50197801016e2430cbf89a839cc5238b5` passed Verify game **#3436**: **910/910 tests**, story/relationship validation, TypeScript and Vite production build. [Run #3436](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52569288240).
- Exact source-derived route metrics: **273 scenes**, **23,829 all-branch player-visible words**, **5,887 shortest** and **12,309 longest** flag-valid path words, and **2,291,396,029,688,070,144,000** complete flag-valid routes. These are parser outputs, not measured playtime. At 240 words per minute, the shortest and longest text paths are approximately 24.5 and 51.3 minutes respectively.
- Static route audit: **401 literal destinations, zero unresolved**; all 273 runtime scene IDs appear in the screenplay crosswalk; every scene has explicit day/period metadata; no backward calendar transitions.
- Choice inventory remains **76 choice-bearing beats / 213 options**. The new Meera response beat adds no choice and preserves the existing meaningful relationship effect and callback flags.
- The eight-hour full-campaign ambition remains a separate pacing concern. Do not pad Chapter One or force optional encounters to inflate its duration; it is an introduction week. Reassess meaningful main-story length across both chapters at the final campaign gate.
- A fluent native-speaker review and timed story-only playthrough remain outstanding. No measured runtime or manual Android playability is claimed.
