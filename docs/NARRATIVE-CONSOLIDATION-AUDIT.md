## Chapter One screenplay language reconciliation — 29 December 2026

- Reconciled the archival `docs/CHAPTER-1-SCRIPT.md` with the player-facing runtime convention: all **54 remaining Kannada-script dialogue lines** were transliterated into Romanised Kannada while their existing English meaning glosses were retained. The screenplay now contains **zero Kannada Unicode characters**, matching the already-romanised runtime source.
- This is an authoring-document consistency correction only; no runtime scene, choice, flag, route or dialogue wording in `src/story/chapter-1.ts` changed.
- Verify game **#3449 passed on exact head** `e1b5b0ba4d6dcfe240ff25e2fb0fac2784726420`: **910/910 tests**, story/relationship validation, TypeScript and Vite production build. [Run #3449](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52574276275).
- PR #371 remains open, draft and unmerged. This closes the screenplay/runtime script-alphabet mismatch; it does not replace a fluent native-speaker review or timed story-only playthrough.

---

# Latest PR #371 editorial checkpoint — 29 December 2026

- PR #371 remains **open, draft and unmerged** on `avi/chapter-one-dialogue-flow-roman-kannada`. Latest source/test head: `dc794aa50197801016e2430cbf89a839cc5238b5`; later commits on the branch update documentation only.
- Verify game **#3436 passed on the exact source/test head**: **910/910 tests**, story/relationship validation, TypeScript and Vite production build. [Run #3436](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52569288240).
- Runtime inventory: **273 unique scenes**, **76 choice-bearing beats**, **213 options**. The screenplay runtime index contains all 273 scene IDs. Static graph scan: **401 literal destinations, zero unresolved**, every scene has day/period metadata, and no backward calendar transitions.
- Exact selected-path parser output: **23,829 all-branch player-visible words**, **5,887 shortest** and **12,309 longest** flag-valid route words, and **2,291,396,029,688,070,144,000** complete flag-valid routes. These are source-derived counts, not measured playtime.
- The chronological editorial read covers all seven days. Final continuity corrections: Meera's Wednesday personal-photo branch now shows the photograph before Candy reacts and acknowledges the optional second-walk invitation; Devika's Sunday book prompt no longer pre-answers the player's question; the Friday noticeboard note no longer assumes Candy has already met Ananya; Saturday dinner now describes only the parts Candy missed, whether he attended or stayed home.
- Romanised Kannada, speaker attribution, first-person narration, missed introductions, callbacks and scene transitions are covered by the passing suite. A fluent native-speaker review and timed story-only playthrough remain outstanding; no measured playtime or manual Android playability is claimed.
- Chapter Two PR #283 remains open/draft/unmerged at `c011f771c3ce9524c4e9f5d41f9c407c9f64f9fa`; Verify game #3416 passed on that exact head. The cross-chapter Devika prerequisite now correctly points to Chapter One's mandatory Thursday 11 June market-folder introduction.
- Version 1 story scope remains Chapters One and Two only. No Chapter Three, free-roam integration, rebase or merge is authorised during the story gate.

---

## Chapter Three consolidation and schedule reconciliation — 27 December 2026

Chapter Three's master screenplay now contains approximately **17,628 words** by mechanical count. The 13 designated main-story scene sections contain approximately **11,000 words** by the same count. These are all-branch screenplay counts including choice text and stage directions, not a player-facing shortest-route count or playtime result.

### Mainline and companion integrations

- **C3-M01:** integrated into C3-14's first-edit decision and reader feedback about the quiet image.
- **C3-M02:** integrated into C3-11's client feedback and C3-17's practical handoff.
- **C3-M03:** integrated into C3-13's cue revision and C3-20's complete-run stopping point.
- **C3-M04:** integrated into C3-18's proofing and layout-limit decision. The excluded photograph remains in Meera's private archive.
- **C3-X01–X05:** integrated respectively into C3-02, C3-05, C3-03, C3-04 and C3-06.
- **C3-X08:** integrated into C3-14.
- **C3-X10:** integrated into C3-16.
- **C3-V02:** integrated into C3-08. Kiran's drawing-label correction is now part of the same Shetty-home scene as his route decision.
- **C3-V05:** integrated into optional C3-X06, which is now a single schedule-valid Friday-evening Nayak-home scene.
- **C3-U01, C3-U02 and C3-U05:** integrated into C3-17's client-room handoff.
- **C3-U03:** integrated into C3-08.
- **C3-U04:** integrated into C3-V03.
- **Still optional:** C3-X06, C3-X07, C3-X09, C3-V01, C3-V03, C3-V04 and C3-U06. Their windows are aligned to the current resident schedule. These optional scenes do not gate main-story outcomes.

### Schedule and continuity corrections

The provisional windows in `CHAPTER-3-SCRIPT.md` were aligned against `WEEKLY_SCHEDULE` and the four world periods in `src/world/daily-loop.ts`.

- **C3-02:** Wednesday evening at Meera's home.
- **C3-03:** Friday morning at Ananya's home.
- **C3-04:** Thursday evening at Devika's home.
- **C3-05:** Wednesday morning starts at Meera's scheduled green-path window, then uses a story-specific outing to the market. It is a first-meeting recovery if Candy has not met her; the market is not an ambient Meera schedule.
- **C3-06:** Tuesday or Thursday afternoon at the Shetty home, when Isha is scheduled there.
- **C3-07:** Wednesday evening at the Corner Café, where Tara and Rohan share their post-Chapter-Two window.
- **C3-08:** Monday or Friday evening at the Shetty home with Kiran only. Ajja was removed because their regular schedules do not overlap.
- **C3-09:** Monday morning at the green path, during Meera's scheduled walk. It is a second first-meeting recovery opportunity and introduces the publication request without assuming prior contact.
- **C3-10:** Thursday evening at Devika's home. Meera is not physically present; her question arrives in writing if Candy has met her.
- **C3-11:** Tuesday morning at Ananya's home.
- **C3-12:** Friday morning at the green path with Meera. If C3-09 was missed, this scene can recover the first meeting and recap the publication request before the consent decision.
- **C3-13:** Wednesday evening at the Corner Café with Tara and Rohan.
- **C3-14:** Monday evening at Meera's home.
- **C3-17:** Friday morning at Ananya's home.
- **C3-18:** Wednesday evening at Meera's home, avoiding a same-period collision with C3-20.
- **C3-19:** Saturday morning at the Shetty home with Isha.
- **C3-20:** Friday evening at the Nayak home, when Tara and Rohan are both home.
- **C3-15:** Saturday afternoon at the town square. Only Meera and whichever of Ananya or Devika are independently present and already met are included; Isha, Tara and Rohan are not assumed to attend.
- **C3-16:** Sunday evening at the grandparents' veranda. It must not pre-empt an unfinished higher-priority Ajja/Ajji arc; use the first-person closing narration if either is unavailable.
- **Optional C3-X06:** Friday evening in Week Three at the Nayak home.
- **Optional C3-X07:** Sunday afternoon in Week Four at the lake path with Ajja.
- **Optional C3-X09:** Tuesday evening in Week Four at the tea stall with Meera.
- **Optional C3-V01:** Tuesday morning in Week Two at Ananya's home.
- **Optional C3-V03:** Saturday morning in Week Three at the Shetty home with Deepa.
- **Optional C3-V04:** Thursday evening in Week Four at Devika's home.
- **Optional C3-U06:** Sunday morning in Week Four at the Shetty home with Deepa; Kiran is not assumed present.

No runtime schedules, flags, scene keys, resolver behaviour or save data were changed. The chapter remains screenplay-only and needs a later integration pass for exact trigger priority and missed-scene recovery wiring.

---

## Chapter Two companion-scene consolidation — 27 December 2026

Selected companion material has now been integrated into existing mainline scenes or given a schedule-valid alternate route. This avoids adding redundant encounters just to preserve every draft.

- **C2-V05 — The people who leave before the end:** integrated into the closing beat of the existing C2-12 trial in `CHAPTER-2-SCRIPT.md`. The dialogue is conditional on which of Ananya, Devika and Meera are actually present. It explicitly treats early departures as ordinary availability, not opposition or lack of support. No new scene trigger.
- **C2-V01:** the observation that the square has uses beyond the bench informs C2-29's tree-side pause scene.
- **C2-V02:** Isha's newcomer-readable notice concern is folded into C2-22.
- **C2-V03:** Kiran's distinction between a discussion and an actual commitment is folded into C2-21.
- **C2-W01:** the rain/wet-route observation is retained as Candy-only C2-23. The proposed Meera/Kiran conversation was removed because their schedule does not establish that meeting.
- **C2-W02 and C2-W05:** the reversible bench movement and different-hours comparison inform C2-28's independent afternoon segment.
- **C2-W04:** the distinction between a temporary trial and a promise is folded into C2-22.
- **C2-W03:** not repeated in the expansion because the master script already has C2-02 (Deepa's shade/plant perspective) and C2-04 (Ajji's small cutting exchange).
- **C2-N04:** adapted into optional C2-41, the Sunday-morning Shetty-home alternative with Deepa and Kabir.
- **C2-N05:** adapted into C2-32's veranda scene with Ajja and Ajji.
- **C2-N01, C2-N02 and C2-N03:** not promoted as standalone scenes because the current schedule does not place the proposed character pairs together in the stated windows, and their distinct information is already represented through individual scenes or written contributions. C2-V04's Rohan/Kabir exchange is also not forced into an unavailable shared window.

C2-41 remains an optional alternative to C2-28's green-path morning segment, not an extra mandatory stop. The afternoon segment can run after either morning route or if the player misses the morning. No runtime schedule or trigger was changed.

---

## Chapter Two optional Sunday route — 27 December 2026

Added **C2-41 — The road Kabir wants to keep** as an optional Sunday-morning Shetty-home route. Deepa and Kabir are both scheduled at home in that period. It adapts the ninth-pass Deepa/Kabir material into a child-led scene: Deepa asks what Kabir is trying to solve, and Candy can listen, ask questions or leave them to work. The model remains Kabir's project and is not treated as proof about the real square.

C2-41 is an alternative to C2-28's Sunday-morning green-path segment, not an additional mandatory stop. It is not included in the 19,626-word count for the 16 standalone mainline scene units. The afternoon C2-28 segment remains independently triggerable after either morning route or if the player misses the morning entirely. This preserves a meaningful choice of where to spend the morning without requiring two locations in one world period.

No runtime schedule, flag, trigger or save behaviour was changed. Runtime implementation must use separate morning and afternoon triggers for C2-28 and treat C2-41 as the alternate morning branch.

---

## Chapter Two narrative deepening and route reconciliation — 27 December 2026

The Chapter Two mainline expansion has moved beyond the first short structural passes. The current map has 16 standalone scene units and approximately **19,626 screenplay words** by mechanical count. This remains all-branch text, not a shortest-route or playtime measurement.

- **C2-15:** Expanded Ajja's response to Candy's limited observation. Ajja shares his own preference for the bench while acknowledging that his morning routine is only one view of the square.
- **C2-16:** Expanded Basavaraj's route conversation into practical, contextual advice. He distinguishes destination from the needs of a particular journey; his receipt sketch is optional and does not gate access.
- **C2-17:** Expanded Meera's photography scene around consent, context and the limits of an image. The scene supports the existing missed-first-meeting recovery and avoids silently losing her mainline arc if Candy missed the Chapter One introduction.
- **C2-18:** Removed as a separate encounter and integrated into C2-22. Devika's wording distinction is delivered as a written note, avoiding an unscheduled Tuesday-evening appearance at Devika's home.
- **C2-19:** Expanded Ananya's two-view drawing scene. Her professional recommendation is explicit but remains distinct from the residents' decision; a missed introduction uses the drawings without invented dialogue.
- **C2-20:** Expanded Kabir's model-town scene. Kiran asks questions but does not touch or take over the model. Corrected the order so Kiran's real-world caveat occurs before he leaves; the later exchange is between Candy and Kabir.
- **C2-21:** Expanded Kiran's boundary between an observed concern, a report and a professional inspection. The paving concern remains unresolved; no repair, inspection or safety claim is invented.
- **C2-22:** Expanded Isha's notice-design scene and folded in Devika's written note. The notice avoids inventing a contact channel, review date, maintenance rota or responsibility.
- **C2-23:** Rewritten as a Candy-only Tuesday-afternoon rain observation. Ajja and Meera were removed because their schedule does not establish a conversation in that window. The scene does not diagnose drainage or create a repair task.
- **C2-24:** Expanded the after-school square observation while keeping children and passers-by unnamed and avoiding treating one child's behaviour as a collective opinion.
- **C2-25:** Expanded Kavitha and Sandeep's noticeboard note. Their absence is neither consent nor opposition; no new meeting, group chat or coordinator is created.
- **C2-26:** Expanded Rohan's low-pressure game/conversation scene. Declining the game does not block the friendship beat; Rohan is not made the permanent host.
- **C2-28:** Split into two independent Sunday segments. The morning green-path view completes within the morning period; the afternoon square view is independently triggerable and has a truthful recap if the morning segment was missed. Runtime must implement separate triggers and must never hold a scene open across a period advance.
- **C2-29:** Expanded Candy's evening observation of people pausing beneath the tree without using the bench. It does not create a new seat or designated waiting area.
- **C2-36:** Expanded the pre-trial scene as Candy's ordinary use of the square, not an assigned inspection.
- **C2-37:** Expanded Tara's post-trial rehearsal conversation. Her creative decision remains hers and her group's; she is not made responsible for the shared-space trial.

The current standalone scene list is C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37. Integrated IDs are C2-18 into C2-22; C2-27 into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; and C2-40 into the existing C2-14 close.

The Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing authored words at 240 wpm. The 19,626-word mechanical count includes all branch text and stage directions; it does not prove the route target. The campaign's eight-hour normal-playthrough target remains unmet until the shortest complete route is counted after integration.

No runtime schedules, flags, scene keys, resolver behaviour or save data were changed. This remains narrative-document work only.

---

## Chapter Two schedule-aware character integration — 27 December 2026

The Chapter Two route map has been revised again after comparing candidate scenes with the actual resident schedule.

- **C2-15–C2-19:** Ajja's observation is now discussed at home during his Monday-morning routine; Basavaraj is the Tuesday-morning tea-stall regular; Meera is on the green path Wednesday morning; Devika is at home Tuesday evening; Ananya presents the two layout options at home Friday morning.
- **C2-20:** Kabir's model-town arc is now a mainline scene on Wednesday evening at the Shetty home, when both Kabir and Kiran are scheduled there. Kiran asks questions but does not take over the project.
- **C2-21:** Kiran's practical-report boundary is Friday evening at the Shetty home. Devika's concern about wording is present as a written note; she is not falsely shown attending.
- **C2-22:** Isha's notice test is Thursday afternoon at the Shetty home. The notice's limits are integrated; no second sign-design encounter is scheduled.
- **C2-23–C2-25:** rain observation is Tuesday afternoon; the after-school/carrying-things observation is Wednesday afternoon; Kavitha and Sandeep's availability note plus Devika's revised wording appear on the existing noticeboard Monday afternoon, without a new communication system.
- **C2-26–C2-29:** Rohan's unstructured game scene is Thursday evening at the Nayak home; Ananya's design presentation remains Friday morning; the quiet/occupied square observations remain Candy-only where no named resident is scheduled; C2-28 uses Meera's Sunday-morning green-path availability and Candy's later afternoon observation.
- **C2-32:** the Sunday-evening quiet scene now includes Ajja and Ajji's small household disagreement about a movable seat, based on the ninth-pass companion material. It remains an ordinary family detail, not a new system.
- **C2-36–C2-37:** Candy's pre-trial observation is Friday afternoon; Tara's post-rehearsal conversation and decision to stop revising alone are integrated into Saturday evening's first-trial aftermath.
- **Merged references:** C2-27 into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into C2-14.
- **Count check:** the 17 standalone scene sections contain approximately **10,039 screenplay words** by mechanical count. This is all-branch draft text, not a shortest-route count. It is far below the approved 5–6-hour Chapter Two target (72,000–86,400 player-facing words at 240 wpm). Earlier higher estimates included repeated explanations that have now been removed.
- **C2-28 caution:** the Sunday morning/afternoon sequence crosses two world periods. It needs a split trigger and safe resume behaviour before implementation; a player must not be forced to remain at one location across a time advance.

No runtime schedules, flags, scene keys, resolver behaviour or save data were changed. This was a narrative-document audit only.

---

## Chapter Two schedule reconciliation — 27 December 2026

The screenplay candidate map was checked against the live world model's four periods (`MORNING`, `AFTERNOON`, `EVENING`, `NIGHT`) and resident windows in `src/world/daily-loop.ts`.

- **Ajja:** C2-15 now uses his Monday-morning home routine; C2-32 uses his Sunday-evening veranda routine.
- **Basavaraj:** C2-16 is Tuesday morning at the tea stall; Shankar was removed from that window because he is not scheduled there.
- **Meera:** C2-17 is Wednesday morning on the green path; C2-28 may include her Sunday-morning green-path presence, then continues as Candy's afternoon observation.
- **Devika:** C2-18 is Tuesday evening at home. C2-35's final notice wording is folded into the Monday-afternoon noticeboard scene C2-25 rather than creating a second unscheduled Devika meeting.
- **Ananya:** C2-19 is Friday morning at her home/garden, when she is scheduled between client calls. C2-34's two-option recommendation is integrated into that scene.
- **Deepa:** C2-20 is Saturday morning at the Shetty home. Kabir is not placed there because his current Saturday availability is afternoon; his independent model-building arc remains separate.
- **Kiran:** C2-21 is Wednesday evening at the Shetty home. C2-33's disagreement is integrated as Devika's written wording note; Devika is not falsely shown attending the same scene.
- **Isha:** C2-22 is Thursday afternoon at the Shetty home. C2-31's point about the limits of a notice is integrated there.
- **Rohan and Tara:** C2-26 is Thursday evening at the Nayak home; C2-27 is Friday afternoon at the Nayak home; C2-37 is Saturday evening at the square, matching their current windows.
- **Candy-only / written beats:** C2-23, C2-24, C2-25, C2-29 and C2-36 do not force an unavailable named character into the scene. C2-25 uses a note on the existing noticeboard, not a new group chat or administrator.
- **Merged route units:** C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into C2-14. These are cross-references, not extra triggers.
- **C2-28 caution:** the Sunday morning/afternoon sequence crosses two world periods. It needs a split trigger and safe resume behaviour before implementation; a player must not be forced to remain at one location across a time advance.

The 18 standalone scene sections currently total approximately **10,323 screenplay words** by mechanical count. This is far below the approved 5–6-hour Chapter Two route target. The earlier 45,753-word estimate was inflated by repeated explanatory blocks; those have been removed. The target must be reached through new meaningful character and story material, not padding.

No runtime schedules, flags, scene keys, resolver behaviour or save data were changed. This was a narrative-document audit only.

---

## Editorial consolidation update — 27 December 2026

The Chapter Two candidate scenes C2-15–C2-39 have now received a first structural repetition pass.

- **C2-15–C2-17:** one bounded square observation with Ajja; one tea-stall route conversation; one Meera photography/consent decision.
- **C2-18–C2-24:** one practical wording test with Devika; one entrance-view design test with Ananya; one child-led model scene with Kabir and Deepa; one bounded report about the paving concern; one Isha notice test; one weather observation; one after-school view of the square.
- **C2-25–C2-27:** Kavitha and Sandeep's availability is treated as a real scheduling constraint, not consent; Rohan gets an unstructured friendship moment; Tara makes a rehearsal decision that remains hers and the group's.
- **C2-28–C2-34:** the two-hour comparison, shaded-edge observation, carrying-things route, notice/conversation boundary, Ajja's quiet evening, Devika/Kiran's bounded disagreement and Ananya's recommendation are each kept to a distinct dramatic job.
- **C2-35–C2-39:** separate notice from any future agreement; establish limited trial questions; record one modest first result; observe the busy-hour route; choose one limited revision or wait.
- **C2-40:** converted from a second ending into an integration note. Only route-accurate reflection may be folded into existing C2-14.
- **Count check:** the 25 standalone Chapter Two scene sections now contain approximately **15,763 words** by mechanical count; including the C2-40 integration note gives approximately 16,267. This is all-branch screenplay text, not a shortest-route count. It is far below the approved 5–6-hour Chapter Two target (72,000–86,400 player-facing words at 240 wpm).
- **Editorial finding:** the earlier 45,753-word estimate was inflated by repeated explanatory passages. Those repetitions have been removed rather than treated as story duration. The remaining gap must be filled with distinct character developments and meaningful interactions, not padding.

This is a screenplay-only structural pass. The new scenes remain unimplemented, their schedule windows and cast fallbacks remain provisional, and no playtime verification has occurred.

---

## Editorial consolidation update — 27 December 2026

The first three Chapter Two mainline candidates have received a structural repetition pass.

- **C2-15 — The hour before the square fills:** narrowed to one observed incident involving the bench and a person carrying shopping bags. Ajja acknowledges that his own morning use is only one perspective. Candy may report the observation with appropriate uncertainty, support checking the space at a busier hour, decline to judge, or ask about Ajja's attachment to the bench. Removed repeated conversations that restated the same lesson about observation, familiarity and independent routines.
- **C2-16 — The route people take:** now centres on one tea-stall exchange about choosing routes according to the traveller's actual needs. Shankar and Basavaraj remain schedule-dependent alternatives. Removed repeated road-closure explanations, repeated notice-writing advice that belongs to later scenes, and multiple endings that restated the same point about familiarity.
- **C2-17 — A photograph can wait:** now has one clear decision about documenting the physical layout without using a photograph to imply consent or public agreement. It preserves Meera's agency and the missed-introduction fallback, while removing repeated debates about framing, sequencing and captioning that belong to her later photo-essay arc.
- **Count check:** the 26-scene Chapter Two expansion now contains approximately **41,945 words within its scene sections** by a mechanical word count. This is still all-branch screenplay text, not a shortest-route count or proof of the approved 5–6-hour Chapter Two target.
- **Next editorial test:** apply the same review to C2-18–C2-40: each scene must have a distinct dramatic turn, not repeat a previous scene's conclusion, and must advance an independent character or the shared-space thread in a way the player can actually experience. Keep the main route coherent if optional conversations are missed.

This is a screenplay-only editorial pass. No runtime implementation or playtime verification has occurred.

---

## Editorial consolidation update — 27 December 2026

The first two Chapter Two mainline candidates have received a structural repetition pass.

- **C2-15 — The hour before the square fills:** narrowed to one observed incident involving the bench and a person carrying shopping bags. Ajja acknowledges that his own morning use is only one perspective. Candy may report the observation with appropriate uncertainty, support checking the space at a busier hour, decline to judge, or ask about Ajja's attachment to the bench. Removed repeated second/third conversations that restated the same lesson about observation, familiarity and independent routines.
- **C2-16 — The route people take:** now centres on one tea-stall exchange about choosing routes according to the traveller's actual needs. Shankar and Basavaraj remain schedule-dependent alternatives. Removed repeated road-closure explanations, repeated “clear notice” advice that belongs to later Isha/Devika scenes, and multiple endings that restated the same point about familiarity.
- **Count check:** the 26-scene Chapter Two expansion now contains approximately 43,311 words within its scene sections by a mechanical word count. This is still all-branch screenplay text, not a shortest-route count or proof of the approved 5–6-hour Chapter Two target.
- **Next editorial test:** apply the same review to C2-17–C2-40: each scene must have a distinct dramatic turn, not repeat a previous scene's conclusion, and must advance an independent character or the shared-space thread in a way the player can actually experience. Keep the main route coherent if optional conversations are missed.

This is a screenplay-only editorial pass. No runtime implementation or playtime verification has occurred.

---

# Narrative Consolidation Audit — First Pass

**Date:** 27 December 2026  
**Status:** Initial audit after first-draft benchmark. Not a final route certification.  
**Scope:** Chapter scripts, companion screenplay drafts, mainline expansion candidates, current Chapter Two runtime resolver and existing Chapter One route metrics.  
**Runtime changes:** None. This document does not implement scenes, flags, schedules, resolver changes or save-data changes.

## 1. First-draft inventory and count

The aggregate first-draft benchmark was exceeded in an earlier consistent recount (at least **118,261 working story-body words**). Subsequent mainline expansions have added more master-script content, but a full aggregate recount has not yet been rerun. The measure includes dialogue (including bold speaker lines), choice text and stage directions; it excludes headings, metadata and integration-note sections. It is not a clean player-facing dialogue count and does not establish normal-route playtime.

The draft set currently contains:

- Seven master chapter scripts.
- Forty-one companion/expansion files containing **294 additional scenes**.
- One `CAMPAIGN-MAINLINE-EXPANSION-DRAFT.md` containing **17 distinct mainline candidate scenes** and extended dialogue branches. These are replacement/expansion candidates, not 32 additional scenes; repeated subheadings in that document expand existing candidate scenes.
- Approximately **152,888 raw document words** across the seven master scripts, companion drafts and mainline expansion draft.

### Chapter inventory

| Chapter | Master-script scenes/beats | Companion scenes | Companion files | Runtime status |
|---|---:|---:|---:|---|
| One | 264 runtime beats | — | — | Implemented; route crosswalks completed |
| Two | 14 anchor scenes | 15 | 3 | Implemented; resolver and tests exist |
| Three | 20 | 57 | 8 | Screenplay draft only |
| Four | 20 | 68 | 9 | Screenplay draft only |
| Five | 20 | 58 | 8 | Screenplay draft only |
| Six | 16 | 45 | 6 | Screenplay draft only |
| Seven | 18 | 51 | 7 | Screenplay draft only |
| **Total** | **372 master beats/scenes** | **294** | **41** | Chapters Three–Seven not implemented |

The companion total is large enough that integration must be selective. Scene volume is not a reason to retain repetitive or inaccessible material.

## Chapter Two mainline expansion — 27 December 2026

A new `docs/CHAPTER-2-MAINLINE-EXPANSION.md` contains 26 provisional mainline scene candidates (C2-15–C2-40), approximately **45,753 scene-body words** across dialogue, stage directions, choice branches and provisional metadata. This is an all-branch draft count, not player-facing route length. It is additional material not included in the earlier aggregate first-draft recount. The approved 5–6-hour normal-route target remains unmet; the scenes are not implemented and their windows/fallbacks remain provisional.

## 2. Identity and continuity corrections

The preliminary scene-ID inventory found two collisions between passes. Both have been corrected in the draft branch:

- Chapter Four sixth-pass IDs changed from `C4-SX01`–`C4-SX08` to `C4-U01`–`C4-U08`, avoiding collisions with Chapter Four second-pass `C4-SX` scenes.
- Chapter Six sixth-pass IDs changed from `C6-T01`–`C6-T06` to `C6-U01`–`C6-U06`, avoiding collisions with Chapter Six third-pass `C6-T` scenes.

These are documentation-only changes. No runtime scene keys were changed. A final cross-document key audit is still required before any scene is integrated.

## 3. Redundancy clusters to consolidate

### Chapter Two — the shared-space trial

The three companion packs add 15 scenes around the square, the bench, the route, planting, resident-to-resident exchanges, weather and responsibility. Several repeat the same conclusion: keep the walking route clear, leave furniture flexible, do not create a rota, and distinguish noticing a problem from being responsible for repairing it.

**Consolidation direction:** retain one coherent progression:
1. Residents identify competing uses.
2. The trial tests a reversible arrangement.
3. Residents review what actually happened, including different hours and weather.
4. They make a modest decision while keeping the arrangement adjustable.
5. A small number of optional resident conversations add genuinely new perspectives.

Do not schedule multiple versions of the same bench/route review. The mainline candidates `C2-M01` and `C2-M02` should expand or replace equivalent parts of C2-12/C2-14 only if they add distinct consequences.

### Chapter Three — Meera's essay and Ananya's room

Ananya's room redesign appears in several passes: early plan, competing layouts, client use, feedback, chair placement and revision. The same practical issue is revisited in multiple optional scenes. Kiran's drawing-label correction and Deepa's sentence-order revision also recur in closely related forms.

Meera's photo essay has a useful natural progression—brief, observation, consent, selection, outside feedback, revision and submission—but multiple passes revisit captions, crops, excluded images and whether a photograph belongs in the sequence.

**Consolidation direction:**
- Ananya: one escalating client-room arc—initial plan, real use, feedback, practical revision, handoff.
- Kiran: one clear drawing-review scene with a concrete correction, not repeated versions of "check the label twice."
- Deepa: one communication revision that changes how the reader understands the request.
- Meera: preserve distinct stages of the essay. Merge repeated caption/crop conversations into the final sequence and submission beats. The excluded photograph can remain a meaningful personal archive detail, not a second version of the same decision.

The mainline candidates `C3-M01`–`C3-M04` should be reconciled against C3-09, C3-12 and C3-14 rather than appended as extra mandatory visits.

### Chapter Four — Nandini's project and the family visit

Nandini's course-project thread is repeated across early companion scenes, the eighth/ninth passes and the mainline expansion draft. Many versions ask her to explain the work, revise a paragraph, receive family feedback or decide what comes next. The family visit also has several quiet-afternoon, flexible-meal and non-obligation scenes with overlapping emotional purpose.

**Consolidation direction:** keep one clear Nandini progression—work in progress, explanation to someone outside the project, useful family feedback, her own next step. Do not make every family conversation another project review. Preserve the visit's relaxed structure, but choose the strongest one or two scenes that show the family can share time without requiring everyone to follow the same plan.

The mainline candidates `C4-M01` and `C4-M02` should expand existing C4-15/C4-17/C4-18 material where appropriate, not create a second family dinner or a second farewell.

### Chapter Five — the open afternoon and Kabir's model town

The shared-space thread repeats several ideas: no permanent rota, maintenance is not a neighbour's automatic job, a good afternoon does not require a recurring event, and the space should remain flexible. Kabir's model-town project also appears in multiple passes, often returning to the same road/bridge/open-space question.

**Consolidation direction:**
- Shared square: one review of the trial, one open afternoon, one meaningful disagreement, one clear responsibility boundary and a concise follow-through.
- Kabir: build, test, show, hear feedback, decide which suggestion to keep. His model remains child-led; do not turn every conversation into another explanation of the same road.
- Keep Meera's decision not to photograph as a valid outcome, but avoid repeating the same consent explanation in every scene.

The mainline candidates `C5-M01`–`C5-M04` should be merged with C5-14 through C5-20 where they add new consequences, not stacked as another event or review.

### Chapter Six — the grandparents' outing

The old route, two memories of the same tradition, the decision about whether to go, the outing and the reflection afterward recur across several passes and the mainline expansion draft. The pet scenes are distinct tonal material, but the Chapter Six sixth-pass ID collision has now been corrected.

**Consolidation direction:** preserve one complete arc: competing memories, a choice that belongs to both grandparents, the outing they actually choose, and a short reflection that lets the tradition change. Do not schedule multiple scenes that each re-decide the route or re-explain that next year can be different. Keep Bhoora and Malli moments only where they add a new lived-in detail rather than repeat an existing pet beat.

### Chapter Seven — campaign close

Several late scenes repeat a similar emotional function: a quiet afternoon, an invitation that can be declined, a conversation without a conclusion, or reassurance that nothing needs to be decided. The tone is appropriate, but too many versions flatten the ending.

**Consolidation direction:** select a small number of distinct closing beats:
- one scene showing a character's independent continuation;
- one scene showing Candy's own agency without a career, education, romance, family or move-out ultimatum;
- one ending that opens naturally into free-roam.

The mainline candidate `C7-M01` should be reconciled with C7-18, not added as another final conversation. Keep the ending warm and open, but avoid repeating the same "you do not need to decide today" message.

## 4. Route accessibility and implementation status

### Chapter One

Chapter One currently has **270 runtime scene keys**. The latest source-only checks find no duplicate IDs, unresolved destinations, missing day/period metadata, backward calendar transitions, Kannada Unicode, known disallowed Romanised/loanword spellings or mixed action/dialogue beats attributed to named-character panels. Five duplicate-destination reply menus remain consolidated; the three Sunday personal follow-up menus stay interactive because their outcomes differ. The two tea-stall regulars remain individually identified as Shankar and Basavaraj. The Tuesday shop-to-tea route retains its full-chain regression, and the Saturday attendance/task/recap paths remain distinct.

The latest independent flag-aware source calculation at checkpoint `1366d06fadbffb45603a678267653554bb696cb2` reports **23,294 all-branch player-visible words**, **5,722 words across 91 beats on the shortest flag-valid route**, **11,804 words across 158 beats on the longest route**, and **2,771,278,344,478,457,856,000 complete flag-valid routes**. The shortest route declines tea, misses Meera's first proper meeting, stays home during Saturday's gathering, receives the recap from Ajja and Ajji, and chooses a quiet Sunday close. The 110-beat attended anchor route has been read end-to-end and contains 8,129 words. Recent corrections remove Ananya's repeated self-introduction; make Meera's shared close route-neutral and streamline her first-meeting farewells; separate Nandini's initial course hesitation from the later one-session advice choice; make Wednesday's evening recap accurate after either the green-path or town-square route; replace repeated road-learning reflections with a distinct morning-rhythm response; let the shopkeeper clarify Candy's Kannada naturally; and remove a repeated English gloss from Sunday's opening reflection. Saturday dinner remains route-neutral with explicit Ajja attribution. The arrival-help, arrival-rest and Friday glove-preparation beats now use narration rather than mismatched named-character panels. The Friday notice quick-read and detailed branches are now distinct in pacing, and the detailed follow-up uses an afternoon background. A quote-aware scan of all 208 Narration beats finds no second-person address or narrator-name violations outside direct dialogue. No mixed action/dialogue beats remain under named-character speakers. Exact-head CI has not run, so no current automated test, typecheck or production-build pass is claimed. Chapter One is an introduction week, not an eight-hour route.

### Chapter Two

Chapter Two has 14 implemented anchor scenes and an established resolver. Current schedule and priority facts:

- Personal character arcs are resolved before shared-space scenes; shared-space scenes are resolved before the Chapter Two callback layer.
- The shared-space opening and trial use the Saturday-afternoon town-square window. The lead selection is Ananya, then Meera, then Devika, based on the relevant meeting flags.
- C2-13 callbacks are one-shot and use schedule/presence checks. Tara is available Saturday evening at the square; Rohan Saturday evening at the Nayak home; Kabir Saturday evening at the Shetty home; Meera has alternate tea-stall/green-path windows; Deepa Sunday morning at the Shetty home; Devika Sunday evening at the tea stall.
- The Kabir Saturday-evening household arc has priority over the Shetty-home callback; the callback becomes available after that arc is complete on the same period re-render.
- The production scene map was reconciled to current runtime windows in PR #222. Devika's exception follow-up was bridged in PR #223. Shared-space resident dialogue and callback priority/one-shot behaviour have dedicated tests.

The Chapter Two companion scenes and mainline candidates are not implemented. They must not be treated as currently playable or used to claim a 5–6-hour route. A proper route matrix still needs to measure which anchor scenes and choices can coexist in one playthrough.

### Chapters Three–Seven

These chapters are screenplay drafts only. They have no runtime scene keys, flags, schedule entries, resolver order, save-data representation or missed-scene recovery implementation. Their broad campaign windows do not establish exact availability. Therefore:

- no normal-route word count can yet be certified;
- no schedule-collision claim can be made;
- no character-arc accessibility guarantee can be made;
- no normal-route playtime can be claimed.

The later implementation plan must give each major arc a reachable mainline path that does not depend on completing unrelated optional scenes. Missed introductions and missed knowledge must have deliberate recovery paths. Optional scenes can deepen or vary an arc, but must not hold information required to understand the main story hostage.

## 5. Campaign chronology

The current chapter dates are:

- Chapter One: 8–14 June 2026.
- Chapter Two: 15–28 June 2026.
- Chapter Three: 29 June–26 July 2026.
- Chapter Four: 3 August–27 September 2026.
- Chapter Five: 1 October–30 November 2026.
- Chapter Six: 1 December 2026–31 January 2027.
- Chapter Seven: 1 February–30 April 2027.

Two gaps need an explicit editorial decision:
- 27 July–2 August 2026.
- 28–30 September 2026.

They may remain ordinary free-roam intervals, but the master scripts should say so deliberately rather than leaving the reader to infer whether a chapter transition or story event is missing.

## 6. Pacing conclusions and limits

The 115,200-word benchmark is a first-draft content target derived from the user's 240-words-per-minute calculation. Reaching it does **not** prove that a normal playthrough contains eight hours of authored story.

The current aggregate includes mutually exclusive choices, optional scenes, stage directions and candidate expansions. A normal route can contain only one branch at a time. Before making any playtime claim, the project needs:

1. A route matrix for each chapter, identifying mandatory scenes, mutually exclusive branches, optional scenes and recovery paths.
2. A dialogue-only word count for the shortest plausible normal route, excluding stage directions, metadata and mutually exclusive alternatives.
3. A chapter-by-chapter pacing pass that checks scene density, repeated emotional beats, long gaps and abrupt transitions.
4. Implementation and resolver tests for every accepted scene.
5. A measured playthrough on the final Android build, excluding free-roam, exploration and everyday simulation as the user specified.

The current scripts are not ready for a claim of eight hours of normal-route story. The draft benchmark is met; route duration remains unverified.

## 7. Recommended consolidation order

1. Freeze the first-draft count and stop adding scenes solely to increase the number.
2. Build a canonical scene inventory with unique IDs and mark each companion scene as: integrate, merge into existing scene, retain as optional, rewrite, or cut.
3. Resolve repeated character beats chapter by chapter, starting with Chapter Three's Ananya/Meera threads, Chapter Four's Nandini project, Chapter Five's shared-space/Kabir threads, Chapter Six's outing, and Chapter Seven's repeated closure beats.
4. Reconcile Chapter Two candidate scenes against its 14 runtime anchors and existing resolver/tests.
5. Fill or explicitly designate the two calendar gaps.
6. Create a route/knowledge matrix for Chapters Two–Seven before assigning exact schedules and flags.
7. Only after this editorial pass, implement accepted scenes and add schedule, collision, one-shot, knowledge and missed-scene tests.
8. Measure normal-route dialogue volume and playtime after the final Android build is ready.

## 8. Verification boundary

This is an initial editorial and route-architecture audit, not a complete line-by-line dialogue audit or playtest. It uses the current master scripts, companion inventories, Chapter Two resolver/source and existing Chapter One structural metrics. No new runtime behaviour has been tested. The latest exact-head CI result must be checked separately; this document makes no claim that the current PR head has passed CI.


## 9. Consolidation progress — 27 December 2026

The first selective integration pass has begun in the master screenplay drafts:

- **Chapter Three:** C3-M02's real-use/chair feedback is absorbed into C3-11; C3-M03's rehearsal recording/cue correction is absorbed into C3-13; C3-M01's outside-reader feedback is folded into C3-14. C3-M04 is not retained as a separate scene because its excluded-image decision duplicates C3-12/C3-14.
- **Chapter Four:** C4-M01's plain-language project explanation is absorbed into C4-15. C4-M02/M03's separate departure timing and flexible final evening are absorbed into C4-17; do not create another family dinner or farewell.
- **Chapter Five:** C5-M03's fixed-duty disagreement is absorbed into C5-14. C5-M01/M04's responsibility and open-afternoon follow-through are absorbed into C5-20. C5-M02's Kabir model-town feedback remains a possible optional beat only if it adds a distinct decision beyond existing Kabir scenes.
- **Chapter Two:** C2-M01/M02 are rejected as separate scenes. C2-12 already contains the reversible trial, player outcome and resident exchange; C2-14 already contains the outcome-aware close and missed-trial fallback.
- **Chapter Six:** C6-M01 duplicates C6-11/C6-12/C6-13 and is not added. C6-M02 overlaps existing pet beats and remains on hold.
- **Chapter Seven:** C7-M01/C7-M03 duplicate C7-18's player-agency close; C7-M02 duplicates C7-15's invitation-that-can-be-declined scene. None is added as a separate scene.

These edits change screenplay documentation only. They do not add runtime scene keys, flags, schedules, resolver behaviour or save data. The mainline expansion document retains the source wording as an editorial reference and records which parts must not be scheduled twice.


## 10. Main-story screenplay inventory and route-count status — 27 December 2026

The following mechanical counts are useful for comparing authored scale. They are **not** a clean player-facing shortest-route count: choice branches and stage directions are included, and screenplay designation still needs reconciliation against runtime optionality and route recovery.

| Chapter | Current screenplay scene-body estimate | Basis |
|---|---:|---|
| One | **5,993 shortest declared path; 13,576 longest declared path** | 274-beat structural graph audit after prologue integration; longest path remains theoretical because positive-flag eligibility is not simulated |
| Two | **48,181** | 38 screenplay-designated main-story units, including C2-14 close; excludes 12 optional/alternate sections. This is not a runtime mandatory-route count. |
| Three | 11,019 | 13 designated anchors/closes, including Ananya's room handoff, Meera's publication proof, Isha's usable design proof and Tara/Rohan's full run |
| Four | 11,395 | 13 designated anchors/closes, including the family visit, Meera's bounded paid assignment, Deepa/Kavitha's school planning and Nandini's project |
| Five | 6,439 | 10 designated anchors/closes, including the trial review, Kabir's model, open-afternoon preparation/attendance/pack-down, resident review and chapter close |
| Six | 5,429 | 10 designated anchors/closes, including Ananya/Devika/Meera continuations, both grandparents' memories, the conditional outing and its follow-up |
| Seven | 6,626 | 13 designated anchors/closes, including the core neighbour continuations, the schedule-valid shared-square scene, Candy's final afternoon and separate evening close |

**Chapter Two inventory correction:** the previous 21,100-word figure counted only the earlier 16 expansion units plus C2-01, C2-12 and C2-14. It became stale after C2-42–C2-56 were integrated into the master screenplay. The current mechanical count is **43,894 words across 34 screenplay-designated main-story units**. C2-04 is now explicitly optional, matching its runtime status. C2-28's morning segment is missable and C2-41 is an optional alternative; the afternoon C2-28 segment remains independently available. The new C2-42–C2-56 scenes are screenplay-only and their route/trigger status is not implemented. The 34-unit count must not be treated as 34 mandatory runtime scenes.

The previous aggregate estimate of 67,423–74,931 words is **obsolete** because it used the stale Chapter Two count. A replacement aggregate is deliberately withheld until the scene-level route matrix distinguishes mandatory scenes, alternatives, optional scenes, recovery paths and mutually exclusive choices across all seven chapters.

Chapter Two's **5–6-hour player-facing target** remains unmet. Its 43,894-word screenplay inventory includes branches and stage directions; the shortest coherent player-facing route is necessarily smaller. The overall eight-hour normal-playthrough target also remains unmet and unverified. The earlier 115,200-word first-draft benchmark is a separate aggregate drafting measure, not proof of route duration.

**Next work priority:** verify the Chapter Two route matrix against the actual runtime selector and resolver, mark mutually exclusive morning/afternoon routes, identify mandatory story progression and recovery scenes, and count only the actual shortest coherent player-facing route. Then update the all-chapter route total. Do not promote optional scenes or add filler to chase a timer.

**Counting boundary:** mechanical scene-body counts include choice text, stage directions and conditional branches within each designated scene. They are useful for comparing authored scale, not a substitute for route resolver simulation or an actual timed playthrough.

## 11. Cross-chapter chronology and manuscript-order correction — 27 December 2026

### Confirmed campaign sequence

| Chapter | Authored window | Boundary |
|---|---|---|
| One | 8–14 June 2026 | Chapter Two begins 15 June, the next day |
| Two | 15–28 June 2026 | Chapter Three begins 29 June, the next day |
| Three | 29 June–26 July 2026 | Chapter Four begins 3 August |
| Four | 3 August–27 September 2026 | Chapter Five begins 1 October |
| Five | 1 October–30 November 2026 | Chapter Six begins 1 December |
| Six | 1 December 2026–31 January 2027 | Chapter Seven begins 1 February |
| Seven | 1 February–30 April 2027 | Current authored campaign closes 30 April |

Two open-calendar intervals are intentional and are stated in the chapter manuscripts:
- **27 July–2 August 2026**, between Chapters Three and Four.
- **28–30 September 2026**, between Chapters Four and Five.

These are ordinary free-roam intervals, not missing mandatory scenes. Chapter Five's first main-story anchor is 3 October even though its campaign window begins 1 October; 1–2 October remain ordinary days. Chapter Six's first main-story anchor is 3 December even though its campaign window begins 1 December; 1–2 December remain ordinary days. The boundary notes do not add authored playtime.

### Definite manuscript-order corrections

The following scene sections were reordered to follow their stated calendar windows. Scene IDs and all scene text were preserved.

- **Chapter Three:** C3-18 (Wednesday evening) now precedes C3-17 (Friday morning); C3-20 (Friday evening) now precedes C3-19 (Saturday morning).
- **Chapter Four:** C4-15 (Wednesday of Week Six) now precedes C4-14 (Thursday); C4-20 (Monday of Week Seven) now precedes C4-16 (Sunday of Week Seven).
- **Chapter Six:** C6-02 (3 December) now precedes optional C6-01 (7 December).
- **Chapter Seven:** optional C7-11 (7 March) now precedes C7-10 (12 March).

### Pacing intervals to inspect next

- Chapter Six: after C6-13 on 30 December, C6-14 is optional on 7 January and the next main-story anchor C6-15 is 29 January.
- Chapter Seven: after C7-12 on 17 March, the next main-story anchor C7-14 is 19 April. C7-13 is an optional family message with no fixed date.

These are pacing questions, not automatic defects. The next route pass must decide whether each interval feels like a deliberate breathing space or needs a distinct main-story beat. Do not fill it with repetitive check-ins or calendar padding.

### Additional story consolidation

- **Chapter Four C4-15:** removed duplicated project-explanation and repeated-choice beats. The scene now progresses once from Nandini's edited summary, through Candy's optional reader response, to a separate sibling conversation. Her project remains hers and is not treated as finished or approved.
- The scene remains a screenplay draft; no runtime, schedule, flag or relationship implementation was changed.

### Scope and verification

This was a screenplay-order, chapter-boundary and structural de-duplication pass only. No scene IDs, runtime triggers, schedules, flags, relationship effects, save data, features or gameplay code changed. Dialogue polish remains deferred. The route-level total must be recalculated after scene accessibility is classified.

## Chapter Two route classification update — 27 December 2026

The new `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md` separates the existing runtime anchors, optional runtime encounters, screenplay-only mainline candidates, and the Sunday morning alternate. It records the intended 15–28 June sequence and the knowledge boundaries that must survive later integration.

One classification correction is applied to the master script: **C2-04 is optional**, matching its existing runtime status. The former "main-story family beat" label was incorrect. The Chapter Two inventory is therefore **34 screenplay-designated main-story units / approximately 43,894 scene-body words**, with 12 optional or alternate sections among 46 total scene sections. C2-28's morning segment is missable; C2-41 remains an optional alternative; C2-28's afternoon segment is independently available. This remains an inventory, not a route-level count.


## Chapter Two schedule verification addendum — 27 December 2026

The Chapter Two mainline scene windows were checked against `src/world/daily-loop.ts`. Two manuscript mismatches were corrected: C2-17 now uses Wednesday 17 June morning, when Meera is scheduled at the green path; C2-55 now describes Ajja's Friday-afternoon lake walk and afternoon light. Leela's Tuesday-afternoon market appearance in C2-50 remains a brief greeting because her schedule marks her busy packing. Other named-character windows in the route matrix align with the current schedule. The first-match resolver priority still requires later collision tests; presence alone does not prove an event can win its slot.


## Chapter Two duplicate-beat correction — Kabir's model

Rewrote optional C2-41 as a bus-stop/access follow-up to C2-20's road-turn test. It no longer repeats the narrow-road/open-patch problem. If C2-20 was missed, C2-41 includes only a short state recovery; if seen, the optional scene advances Kabir's model by one separate decision. This keeps the Sunday alternate route distinct without making it mandatory.


## Chapter Two editorial de-duplication — Meera's photo sequence

C2-17 now establishes the photographic method, fixed viewpoint and consent boundary only. The caption and final editorial selection have been left for C2-47, which is the later scene where Meera decides what belongs in the working selection. This removes repeated caption-choice material from the earlier scene while preserving the progression from first observation to later editorial decision.


## Chapter Two editorial de-duplication — Kiran's report

C2-44 remains the general explanation of Kiran's professional boundary. C2-21 is now a focused follow-through on one reported uneven paving stone: it records only what the photograph shows, identifies who must arrange the next assessment, and does not repeat the earlier introductory explanation. No repair or inspection is implied.


## Chapter Two preliminary route-length estimate — 27 December 2026

A mechanical explicit-choice pass across the 38 screenplay-designated main-story units gives approximately 22,593 words on the shortest explicit-choice branches, 27,115 at average branch length and 39,788 on the longest explicit-choice branches. At 240 words per minute, that is roughly 1 h 34 min, 1 h 53 min and 2 h 46 min respectively. The pass assumes the completed C2-12 route for C2-14, counts only C2-28's afternoon segment and excludes C2-04, C2-13, C2-41 and the optional C2-28 morning segment.

This is a diagnostic estimate, not a verified route count: it still includes some conditional recovery text and stage directions, and does not simulate runtime availability. It may overstate a real player's path. Even its longest explicit-choice estimate is well below the approved 5–6-hour Chapter Two target (72,000–86,400 player-facing words). More meaningful mandatory progression is required; do not pad or relabel optional scenes.


## Chapter Two mainline family access — C2-57

Added C2-57 as a one-time mandatory family conversation with Lakshmi and Nandini. It is distinct from the optional multi-stage family calls and does not set their flags. The call allows both family members to share their own week, reflects on the longer stay without turning it into a status report, and does not promise a later visit date.


## Chapter Two — Rohan's friendship progression

Added C2-58 as a Saturday-evening mainline scene at the Nayak home. It gives Rohan an earlier decision about a future group invitation; C2-26 later follows with a smaller, unhosted game with Candy. C2-26 can acknowledge C2-58 if seen but remains understandable if it was missed. No weekly event or hosting obligation is created.


## Rohan invitation callback detail

C2-58 now records one mutually exclusive invitation approach (`r2-invite-one-game`, `r2-invite-delegate`, `r2-invite-open-time`, or `r2-invite-unsent`). C2-26 uses only the matching short callback and does not imply the group has met again. If C2-58 was missed, no invitation memory is invented.


## Chapter Two — Meera's independent freelance work

Added C2-59 on Wednesday 24 June morning. It shows Meera negotiating the scope of an unrelated freelance assignment, while keeping the neighbourhood photo record and its consent rules separate. The professional decision remains hers; no client, fee or future contract is fixed.


## Cross-chapter Meera callback — C2-59 to C4-04

C2-59 establishes a small earlier freelance-scope negotiation in June. C4-04 now acknowledges that experience conditionally: if Candy saw C2-59, Meera remembers learning to separate the original agreement from added requests. The August enquiry in C4-04 is a different client and a new contract, not a continuation of the June job. If C2-59 was missed, C4-04 gives no false shared memory and stands on its own.


## Chapter Two — Isha's independent coursework

Added C2-60 on Saturday 27 June morning. Isha returns to her own visual-communication coursework after the neighbourhood notice work, testing the page's visual hierarchy without turning Candy into her editor. The scene is schedule-valid for Isha; Kabir is not present.


## Cross-chapter Isha coursework progression — C2-60 to C3-06 to C3-19

C2-60 introduces Isha's own college design page and its first distance/readability test. C3-06 now explicitly continues the same project with a printed proof that looked fine on a phone but fails at actual reading distance. C3-19 resolves the project with a usable proof and group feedback. C2-22 remains optional neighbourhood-notice design and is not a prerequisite. Isha retains ownership; Candy is a sounding board, not the designer.


## Chapter Four choice-cadence correction — 28 December 2026

- **C4-08 — A room for one afternoon:** removed the implied three-option response list and rewrote the beat as continuous first-person conversation. The scene now lets Lakshmi and Ajji compare their cooking notes, establish that quiet time together is still meaningful, and leave the possibility of an outing open without asking Candy to select a dialogue menu.
- The chapter's declared three major player-facing choice moments remain C4-04, C4-17 and C4-19. C4-08 is not a fourth major choice and no relationship flag or new runtime behaviour is proposed.
- The revision also removes an unsupported detail about Nandini's ratings beside cooking experiments; the notebook belongs to Lakshmi and the scene stays within established family knowledge.
- **Scope:** screenplay-only change on the open story PR branch. No runtime scene key, resolver, schedule, save data or feature changed.


## Chapter Five choice-cadence check — 28 December 2026

- Compared the chapter's declared two-choice map against every explicit `**CHOICE**` marker in `docs/CHAPTER-5-SCRIPT.md`.
- The screenplay contains exactly the two mapped player-facing choice points: C5-11 (“The afternoon is not a stage”) and C5-14 (“A disagreement that stays small”). No additional explicit dialogue-choice marker was found.
- Both choice points preserve resident ownership: Candy's participation does not create a duty, and his response to the disagreement does not appoint a coordinator or create a rota.
- **Result:** no screenplay edit required for the explicit choice-marker count. This is a text audit only; it does not certify route reachability, schedule validity, word count or runtime implementation.


## Chapter Six choice-cadence correction — 28 December 2026

- **Finding:** the chapter map declared C6-12 as Candy's one attendance decision, but the screenplay also contained a second conditional prompt asking where he spent the pause after joining. This made the outing contain two decisions despite the three-choice chapter contract.
- **Change:** consolidated C6-12 into one player-facing decision at the grandparents' home: join Ajja and Ajji, or let them enjoy the outing together. The joined branch has no second pause/location menu. The stay-home branch remains first-person and does not pretend Candy witnessed the outing; he learns only what the grandparents choose to share after returning.
- **Weather/comfort:** if the outing is unsuitable, it is postponed without penalty and C6-13 must not report an outing that did not occur.
- **Choice map:** Chapter Six remains at three major choice moments: C6-07, C6-11 and C6-12. This is a screenplay-only correction; no runtime flags or implementation are claimed.


## Chapter Seven choice-cadence check — 28 December 2026

- Compared the chapter's declared four-choice map against every explicit `**CHOICE**` marker in `docs/CHAPTER-7-SCRIPT.md`.
- Exactly four markers are present and match the map: C7-07 (Rohan's invitation), C7-12 (Candy's own plan alongside the grandparents' separate routines), C7-18 (the open afternoon) and C7-19 (one closing reflection).
- The remaining scene prompts are explicitly labelled flowing dialogue variations, not player-facing menus. The ending remains open and does not force a career, education, move-out, permanent-stay or romantic decision.
- **Result:** no screenplay edit required for the explicit choice-marker count. This text audit does not certify route accessibility, schedule validity, route length or runtime implementation.


## Cross-chapter route and knowledge audit — 28 December 2026 (Chapters Four–Seven)

**Scope:** compared the current route/knowledge matrix with the Chapter Four–Seven master scripts, chapter windows, declared choice maps, missed-scene recovery notes and cross-chapter callback statements. This is an editorial screenplay audit; Chapters Three–Seven remain unimplemented in runtime.

### Confirmed continuity protections

- **Chapter Four:** C4-04/C4-12/C4-20 form a recoverable Meera assignment progression; C4-12 recaps the enquiry if C4-04 was missed. C4-13/C4-19 keep Deepa and Kavitha in separate schedule-valid homes and carry their discussion by message rather than invented co-presence. C4-15 stands without an optional family call. C4-18 limits specific Nandini knowledge to what Candy actually saw or was told.
- **Chapter Five:** C5-01 re-establishes the actual Chapter Two trial outcome rather than requiring optional callbacks. C5-07 does not require Kabir to have attended the open afternoon. C5-17 has an attended/missed aftermath. C5-20 does not claim Candy knows the C5-21 review outcome unless he attended or received it through an established conversation. Deepa/Kiran agreements, Meera's consent and optional contributions remain conditional.
- **Chapter Six:** the grandparents' outing progresses from separate memories to a shared decision, conditional attendance and an outcome check. C6-13/C6-16 distinguish an outing that occurred from a weather postponement and restrict later detail to what Candy heard. Lakshmi/Nandini call memories remain flag-specific.
- **Chapter Seven:** character continuations use conditional prior outcomes for Ananya's room project, Meera's shared photographs and Isha's proof; the final shared-afternoon cast is presence- and introduction-gated; the final afternoon is local to its scene; the ending does not force a life decision or claim every optional arc was completed.

### Concrete issue found and corrected

- **C7-17 — The last shared afternoon:** its opening previously asserted that one small change from the Chapter Five arrangement had remained and another had disappeared. That was not safe across all Chapter Two trial outcomes and the Chapter Five review's reversible-improvement versus keep-and-observe possibilities.
- **Correction:** the scene now describes the current square neutrally by default and permits a retained physical change only when the actual Chapter Five outcome supports it. If residents kept the existing arrangement, the scene reflects that instead. If the review outcome is unknown to Candy, he does not claim to remember it; present observation or a resident's current explanation is the knowledge source.
- **No new canon, flags or runtime behaviour** are asserted. The later integration pass must map the conditional wording to the actual Chapter Two and Chapter Five outcome state.

### Remaining acceptance gates

- This pass found no additional definite cross-chapter false prerequisite in the reviewed Chapters Four–Seven text. That is not runtime route certification: Chapters Three–Seven have no runtime scene keys/resolvers yet, and Chapter Two's implementation still needs a full end-to-end route test.
- Next, perform the full-campaign route inventory and shortest coherent path calculation using mandatory scenes, conditional branches, missed-scene recovery, and mutually exclusive outcomes. Count player-facing dialogue separately from stage directions. Do not convert the eight-hour target into a claim until the route itself supports it.


## Full-campaign route inventory — 28 December 2026

Created `docs/CAMPAIGN-ROUTE-INVENTORY.md` to keep the chapter metrics and their definitions together. The diagnostic keeps Chapter One's structural graph metric, Chapter Two's preliminary explicit-choice route estimate, and Chapters Three–Seven's designated-anchor body counts separate. It does not claim an eight-hour route or measured playtime. The former 135–167-minute Chapter Three–Seven estimate is retired; the current listed anchor body counts sum to 31,708 words (about 132 minutes at 240 wpm before removing branches/stage directions). The mixed-basis diagnostic across chapters is 59,716 words, not a coherent route. Chapter Two's approved 5–6-hour route remains the largest immediate gap.


## Chapter Two mainline expansion — C2-61 — 28 December 2026

- Added **C2-61 — The town between showers** to `docs/CHAPTER-2-SCRIPT.md`, Wednesday 17 June evening at Meera's home. It seeds her independent monsoon photo essay through private contact sheets and a working question about how the town resumes ordinary life after rain.
- The scene is separate from C2-17/C2-47's shared-square documentation and C2-59's freelance-scope decision. Candy offers one observation but does not choose the images, title or sequence. There is no new player-facing choice, client, publication or consent flag.
- Updated C3-02 with a conditional callback: if C2-61 was experienced, Meera retains the working note and may remember Candy's observation; if missed, she introduces the project without inventing shared knowledge.
- C2-61 adds 1,272 scene-body words. The approximate Chapter Two designated mainline inventory is now 48,146 words across 39 units; the previous 22,593 shortest explicit-choice estimate is stale until route parsing includes the new conditional scene.
- Updated the Chapter Two route/knowledge matrix, full campaign route inventory and long-form campaign record. Runtime implementation is not changed; the later integration must reconcile the new Meera-home anchor with the older optional C2-05 event in the same Wednesday-evening availability.


## Ananya client-room cross-chapter bridge — C2-51 to C3-03 — 28 December 2026

- Clarified C2-51's ending: Ananya will observe the room during its busier period before recommending a layout; the sample cards are only one part of an incomplete brief.
- C3-03 now explicitly continues the same client-room project. The client's initial request for a quieter room becomes a more specific flexible-room brief after Ananya observes actual use and hears from another household member.
- If Candy saw C2-51, the sample-card conversation is a shared memory; if missed, C3-03 introduces the brief without inventing prior discussion. C3-11 and C3-17 continue the project through the client decision and handoff.
- This is deliberately separate from Ananya's shared-square layout work in C2-19/C2-46. No new client identity, location, system or choice is created.


## Chapter Two count correction — 28 December 2026

The earlier 49,453-word estimate was an additive approximation and is superseded. A fresh section-boundary parser counts 48,146 words across the 39 designated mainline screenplay sections, including C2-61. This includes all branches and author-facing metadata/continuity text; it is not a player-facing route. The 22,593-word shortest explicit-choice estimate remains provisional because it predates C2-61 and does not model its conditional availability.


## Chapter Two hidden-choice and route-parser pass — 28 December 2026

- **C2-48 / C2-37:** removed the implicit branch in which Tara's rehearsal decision depended on Candy's unselected conversational response. Tara independently brings both versions to rehearsal; C2-37 now reports the group's actual comparison and includes a clean recap if C2-48 was missed.
- **C2-59:** removed the implied menu that made Meera's freelance-scope decision depend on which suggestion Candy happened to make. Meera independently declines the additional work on the requested deadline while preserving the original delivery.
- **C2-53:** clarified that Devika independently acknowledges the client message and reviews it tomorrow; Candy's response changes conversational tone only and creates no hidden player choice or professional obligation.
- **Choice count:** the chapter remains at seven major player-facing choices: C2-01, C2-12, C2-28, C2-43, C2-47, C2-58 and C2-60. Ordinary dialogue variations remain non-menu material.
- **First-pass route parser:** recognises those seven choices, selects one option per choice, excludes explicit non-prompt variation blocks, counts only C2-28 afternoon and uses C2-14's completed-C2-12 close. Result: 24,405 shortest / 25,280 average / 27,799 longest section words. Unresolved conditional/recovery text and stage directions remain, so this is not a verified route or player-facing count.


## Refined Chapter Two route estimate and C2-28 expansion — 28 December 2026

The earlier 24,405 / 25,280 / 27,799 estimate is superseded. A revised parser now selects one branch at each of the seven major player-facing choices, one non-menu dialogue variation per marked block, and the appropriate callbacks from preceding mainline scenes. It counts all 39 designated mainline units, the completed C2-12/C2-14 path, and C2-28's expanded afternoon segment; it excludes optional C2-04, C2-13, C2-41 and C2-28's optional morning segment.

**Current route-text estimates:** 37,397 shortest / 37,770 representative / 38,140 longest (about 2 h 36 min / 2 h 37 min / 2 h 39 min at 240 wpm). These assume all three core shared-space residents are introduced and available at C2-01/C2-12 and the full 39-unit mainline is experienced. They are not runtime or timed-playthrough results, and action-style prose cannot yet be perfectly separated from rendered narration. The approved 72,000-word minimum remains 34,603 words above the shortest estimate.


## Latest Chapter Two route update — 28 December 2026

Two unbranched mainline additions increased the refined route baseline by 697 words: C2-36 gained a 301-word noticeboard encounter that keeps Candy an ordinary passer-by, and C2-48 gained a 396-word rehearsal-process beat that deepens Tara's distinction between listening alone and playing with the group. Current selected-branch route-text estimates are **38,094 shortest / 38,467 representative / 38,837 longest** (about **2 h 39 min / 2 h 40 min / 2 h 42 min** at 240 wpm). The full screenplay-section inventory is **49,388 words** across 39 designated mainline units, including all branches and author-facing text.

The 72,000-word Chapter Two minimum remains **33,906 words above the shortest estimate**. These are screenplay estimates, not runtime simulation or timed playthrough results. Continue meaningful mainline development; do not count optional content or add repetitive filler.


## Latest Chapter Two route update — 28 December 2026 (C2-23)

C2-23 gained a 136-word rainy-route exchange. An unnamed passer-by asks whether the shallow water is deep; Candy does not guess or assess safety and points only to the visibly drier alternative. The passer-by chooses the wider approach. No diagnosis, repair duty or persistent flag is created.

Current selected-branch route-text estimates: **38,230 shortest / 38,603 representative / 38,973 longest** (about **2 h 39 min / 2 h 41 min / 2 h 42 min** at 240 wpm). Full-section inventory: **49,524 words** across 39 designated mainline units. The 72,000-word minimum remains **33,770 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Latest Chapter Two route update — 28 December 2026 (C2-29)

C2-29 gained 192 words showing two unnamed passers-by using the tree-side shade for brief pauses without taking the bench. This adds a distinct everyday use of the square without a new named character, designated waiting area or persistent flag.

Current selected-branch route-text estimates: **38,422 shortest / 38,795 representative / 39,165 longest** (about **2 h 40 min / 2 h 42 min / 2 h 43 min** at 240 wpm). Full-section inventory: **49,716 words** across 39 designated mainline units. The 72,000-word minimum remains **33,578 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Chapter Two full-attendance parser and missed-scene audit — 28 December 2026

### Corrected content count

The first parser result (24,405 / 25,280 / 27,799) was undercounted because it skipped all material after the first writer-only flowing-dialogue block in several scenes. A corrected section parser now counts **38,576 shortest / 38,760 representative / 38,832 longest words** across the 39 designated mainline units (approximately 2 h 41 min / 2 h 42 min / 2 h 42 min at 240 wpm). It selects one branch at each of seven major choices and one valid callback path, includes both C2-28 segments, and excludes author/continuity notes, first-meeting recovery alternatives, writer-only flowing-dialogue variations, optional C2-04/C2-13/C2-41 and integrated legacy source material.

This is a full-attendance content sweep, not a mandatory/typical route or a verified playtime. It assumes all 39 mainline scenes are visited and the full authored cast is present for C2-01/C2-12. Actual play can be shorter due to missed scenes and cast-presence gates. Chapter Two remains well below its 5–6-hour target; the approximate remaining gap is 33,400–47,800 words. Do not inflate the count by promoting duplicated optional material or repeating the shared-square debate.

### Attended/missed continuity corrections

- C2-14 now uses “did not complete C2-12” rather than implying the player missed the entire shared-space thread.
- C2-17 introduces Meera if earlier introduction was missed; C2-28 reuses that first-meeting exchange; C2-47 supplies a final recovery if Meera is still unknown and uses exactly one C2-17 consent recap.
- C2-58 introduces Rohan if needed; C2-26 reuses that introduction and uses only one of the four matching invitation callbacks. The callback reports the invitation decision, not a new group gathering.
- C2-48 introduces Tara if needed; C2-37 reuses the introduction and selects one attended/missed rehearsal recap.
- C2-49 introduces Isha if needed; C2-60 reuses that introduction. Its C2-22 memory callback only runs if Isha actually spoke with Candy, not if he merely read the notice while she was absent.
- C2-21 now has one C2-44 callback or a short missed-scene recap. C2-28's four outcome paragraphs are mutually exclusive and now match the actual four choices; the former reference to “supporting the shaded place” was removed because it was not a C2-28 option.
- C2-58's second implied activity choice was removed; C2-60's minor response-dependent follow-up was consolidated into continuous dialogue. The seven-choice map remains unchanged.
- C2-01/C2-12 explicitly gate dialogue by resident presence. C2-19's absent-Ananya path remains a Candy-only drawing observation with no meeting flag.
- C2-26, C2-48, C2-45, C2-57, C2-59 and C2-60 received content expansions while preserving continuous dialogue and resident agency.

### Next acceptance gate

Continue expanding the actual mainline story through Meera's independent photo essay and Ananya's client-room progression, then revisit the remaining short scenes only where a distinct character decision, relationship change or consequence is missing. Recalculate with the same parser after each batch. Keep environment-art production on Avi's creative-director worklist; do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Latest Chapter Two route update — 28 December 2026 (C2-25 and C2-57)

C2-25 gained 44 words by displaying Kavitha and Sandeep's exact self-contained availability note. C2-57 gained 575 words showing Nandini's own room-corner/course thinking and Amma's independent evening walk and friendship. These additions do not create new choices, promises, schedules or Candy responsibilities.

Current selected-branch route-text estimates: **39,041 shortest / 39,414 representative / 39,784 longest** (about **2 h 46 min / 2 h 44 min / 2 h 46 min** at 240 wpm). Full-section inventory: **50,335 words** across 39 designated mainline units. The 72,000-word minimum remains **32,959 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Latest Chapter Two route update — 28 December 2026 (C2-60)

C2-60 gained 222 words showing Isha's own visual-design tests at thumbnail and doorway scale. The implied second question asking Candy to select a version was removed; the scene retains one major choice and Isha's own design authority.

Current selected-branch route-text estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **50,571 words** across 39 designated mainline units. The 72,000-word minimum remains **32,667 words above** the shortest estimate. These are screenplay estimates, not runtime or timed-playthrough results.


## Latest Chapter Two count and story expansion override — 28 December 2026

The corrected full-attendance parser now returns **40,045 / 40,229 / 40,301 words** (shortest / representative / longest), about **2 h 47 min / 2 h 48 min / 2 h 48 min** at 240 wpm. This assumes all 39 mainline scenes are attended, both C2-28 periods are visited, one branch at each of seven major choices is selected, one conditional callback is used and the full authored cast is available for C2-01/C2-12. It excludes writer-only flowing variations, first-meeting recovery alternatives, author/continuity notes, optional C2-04/C2-13/C2-41 and integrated legacy material. It is not a mandatory route or measured playtime. This supersedes 38,576 / 38,760 / 38,832.

The latest content additions are C2-19 (Ananya's home/family rhythm), C2-26 (cooperative play and Rohan's friendship), C2-45 (Kavitha/Sandeep work and family boundaries), C2-48 (Tara's musical reasoning), C2-51 (Ananya's sample/light evaluation), C2-57 (family call), C2-59 (Meera's work boundary), C2-60 (Isha's design test) and C2-61 (Meera's first sequence decision). The chapter remains 31,955–46,099 words short of the 5–6-hour target. Next: expand C2-53 and C2-42 only where distinct character consequences are missing.


## C2-53 hidden-outcome correction; C2-42 expansion decision — 28 December 2026

- **C2-53:** aligned all four writer-only dialogue variations with the continuity contract. Devika independently sends a short acknowledgment and reviews the actual question the next morning in every variation; Candy's response changes tone only. This removes a hidden outcome branch.
- **C2-42:** reviewed for distinct personal consequence. Deepa's own school-work observations, her plant-care boundaries and her refusal to assume public-space maintenance already give the scene a clear arc. No expansion was added because more shade/plant explanation would repeat the square discussion.
- **Route update:** C2-53's variation block increased by five net manuscript words. Current selected-branch route text is 39,333 shortest / 39,657 representative / 40,012 longest; full-section inventory is 50,571 words. This is a screenplay estimate, not runtime verification.


## C2-59 and C2-53 review — 28 December 2026

- **C2-53:** corrected the four non-menu dialogue variations so each converges on Devika's independent decision to acknowledge the message and review the actual question tomorrow. Candy's response changes tone only; no hidden choice or outcome flag is implied.
- **C2-42:** reviewed and left unchanged. Deepa's school-folder perspective, her distinction between private plant care and public-space maintenance, and her refusal to promise daily care already provide a distinct personal consequence. More material would repeat the shade/plant discussion.
- **C2-59:** reviewed and left unchanged for now. Meera's professional decision is explicit, the original delivery remains intact, extra work requires a separate scope and realistic timeline, and she returns to a personal photograph unrelated to the shared-space record or C2-61's monsoon essay. Additional expansion would currently repeat the same boundary rather than add a new consequence.


## Latest Chapter Two selected-path parser and expansion review — 28 December 2026

A fresh parser selects one non-menu variation from each of 28 flowing-dialogue blocks, one branch at each of seven major choices and one attended callback per conditional state. It counts all 39 designated mainline units, C2-28 afternoon only, and excludes first-meeting recoveries, author/continuity notes, everyday-activity outcomes, optional C2-04/C2-13/C2-41 and integrated legacy sections. Result: **40,710 shortest / 41,016 representative / 41,252 longest words** (about 2 h 50 min / 2 h 51 min / 2 h 52 min at 240 wpm).

This is a full scheduled-mainline selected-path estimate, not a guaranteed/typical route or measured playtime. It assumes all 39 scenes are attended and full cast availability at C2-01/C2-12. It supersedes the 40,045 alternate count and the older 39,333/39,657/40,012 baseline. The 5–6-hour normal-playthrough target remains at least 31,290–45,148 words away; missed scenes increase the required content.

C2-53 and C2-42 were reviewed and intentionally left unchanged: their current scenes already express distinct personal decisions and consequences. The next priority is the Chapter One prologue/intro issue raised in prior playthrough feedback, followed by further mainline expansion where genuine character progression is missing.


## C2-54 decision independence and C2-55 schedule correction — 28 December 2026

- **C2-54:** Kavya's decision to prepare a smaller second batch is now stated in the mainline scene without requiring Candy to ask an optional follow-up. The decision remains based on the bakery's own afternoon demand and waste considerations; Candy's purchase does not determine it. The selected-branch route adds 60 words on the shortest path and 16 on representative/longer paths; the full-section manuscript increases by 9 words.
- **C2-55:** corrected the continuity note from a morning lake-walk schedule to the established Monday/Wednesday/Friday afternoon routine (with Sunday when the week allows), matching the scene window and its own dialogue. No schedule change is created.


## Chapter One prologue and arrival screenplay pass — 28 December 2026

Added a complete P01–P04 screenplay draft explaining why Candy is staying with his paternal grandparents for several weeks: they invited him, he accepted willingly, and his immediate family supports the plan. The one opening motivation anchor distinguishes time with grandparents, curiosity about the current neighbourhood and a different everyday rhythm without changing route or personality. Revised M01–M05 to remove low-information early menus and establish the longer stay through family-specific dialogue, a room prepared for weeks, and an unhurried first evening. The four central Chapter One choices remain unchanged. This is screenplay-only; runtime still begins at `arrival`, and no flags, scenes or tests were changed. Dialogue polish remains deferred.


## Prologue motivation callback verification — 28 December 2026

Verified the new P02 motivation anchor against Chapter One U04/U05 and Chapter Two–Seven scripts. It is acknowledged once at M02 gate through one conditional family response; U04/U05 do not assume or repeat the selected motivation, and Chapters Two–Seven have no dependency on it. The P04/M01 road transition is now non-duplicative. No additional choice, flag or runtime prerequisite is introduced. This remains screenplay-only.


## Chapter Two resident-to-resident candidate disposition — 28 December 2026

Reviewed C2-N01 through C2-N05 in the ninth-pass source. C2-N01 duplicates the existing Ananya/Devika wording progression; C2-N02 is not schedule-grounded; C2-N03 is a useful but optional Kiran/Rohan path encounter with no verified shared availability window; C2-N04 is a Week Three follow-up to Kabir's C2-20 model scene; C2-N05 is a small grandparents' household preference without a new mainline consequence. All five remain optional source material and are not promoted into Chapter Two's normal route. This avoids schedule invention, duplicate shared-space discussion and artificial duration inflation.


## Chapter One prologue first-draft — 28 December 2026

P01–P03 are now drafted in docs/CHAPTER-1-SCRIPT.md, with P04 transitioning into M01. The agreed extended stay is established as a voluntary invitation from Ajja/Ajji; Candy's motivation choice is now central choice #1 of Chapter One's four-choice target. P02/P03 add no extra menus. M02 and U04 carry motivation callbacks. The executable runtime still begins at arrival; no runtime implementation or tests changed. Dialogue polish and final Kannada proofreading remain deferred until the campaign is stitched.


## Kiran professional-boundary scene refinement — 28 December 2026

C2-44 now demonstrates Kiran applying his own professional standard in a concrete moment: a client asks for a remote assurance based on a photograph, Kiran catches and deletes his own speculative wording, then sends a bounded reply distinguishing visible evidence from an inspection. This gives the scene an action and a small internal correction rather than relying only on explanation. It preserves the later C2-21 application to the reported paving concern. Removed a duplicated sentence about the first useful question. No new choice, character, client identity, appointment, repair, promise, flag or runtime behavior was introduced. This is screenplay-only; selected-route parser not rerun.


## Ananya client-arc continuity decision — 28 December 2026

The handoff question about a possible follow-through after C2-51 was checked against the current Chapter Three master script. The follow-through already exists: C3-03 continues the same client-room brief and introduces the second household user's needs; C3-11 carries Ananya's recommendation into a consequential presentation choice; C3-17 completes the client handoff after actual use and feedback. C2-51 therefore remains the correct seed scene. Do not add another Chapter Two client follow-up: it would duplicate C3-03 or prematurely resolve information that belongs to the next chapter. The continuity path already has a missed-C2-51 recap in C3-03.

## Chapter One choice-count clarification — 28 December 2026

The prologue motivation is **central story choice 1 of the four-choice Chapter One editorial target**, not a fifth choice. The remaining three are Saturday contribution, Saturday support response and Sunday closing reflection. Earlier notes saying the four existing choices remained unchanged were imprecise; they refer to the four-choice target after the prologue was included. The prologue motivation remains a framing lens, not a personality diagnosis or route gate.


## Chapter One current runtime and continuity update — 29 December 2026

The Chapter One route audit has been refreshed against the current branch. New games enter the implemented prologue, choose one motivation lens and then reach the existing Monday-afternoon arrival. Existing saves keep their saved scene. The current runtime contains 260 beats; the source-derived flag-aware scan finds all 260 reachable, no missing destinations, and no backward calendar transitions. Current word counts are 23,412 across all player-visible branches, 5,978 on the shortest route and 12,036 on the longest. These counts are not CI results or measured playtime. The Wednesday Meera-specific and route-neutral recaps now converge on one shared bakery conversation, removing duplicated bakery exposition and an unanswered question. The shared Wednesday end-of-day summary no longer assumes the optional square route. The Tuesday Ananya greeting now supplies Candy's name in both replies; the Friday Appa choice matches the preceding conversation; and Sunday's close explicitly ends the first week, not Candy's extended stay. The Saturday garden-memory scene no longer offers an unimplemented Sunday-morning tour.

The four central Chapter One story choices are now defined as the prologue motivation lens, Saturday resident-led contribution, Saturday group-support response and Sunday closing reflection. The Friday/Saturday gathering decision and Sunday family/solo/home decision remain activity/attendance choices. The broad 25-beat dialogue-menu conversion was reversed because 22 alternatives contained distinct information or player agency; those choices remain interactive. Three low-stakes Saturday neighbour exchanges remain flowing CONTINUE scenes.

Continuity corrections in this pass remove an unimplemented next-day gate-repair promise, remove a next-day dosa-batter commitment that had no corresponding activity, and clarify that Devika's watering rota is a draft pending confirmation of days. The Sunday community callback is earned only by attending Saturday and does not assume the optional Tuesday tea-stall conversation. Devika's rota is shared as a draft with swaps open through Monday. The Wednesday gate and Thursday batter scenes no longer promise unimplemented next-day activities. The prologue motivation callback sketch in the screenplay is future material only; the current runtime records the selected flag and pays it off in the immediate branch.

The shortest flag-valid route (89 beats, 5,978 words) has received its first full sequential read-through. It declines the tea stall, misses Meera's first encounter, stays home on Saturday and chooses a quiet Sunday. The pass found and corrected four continuity mismatches; a final re-read after those local edits remains due. The next editorial read-through should use a representative attended route. The Romanised Kannada normalization pass is guarded by spelling tests, the word-boundary regex in the voice test is corrected, and the runtime source scan finds no Kannada Unicode. Exact-head CI remains pending because the latest PR head has no Actions run. This update is a source/editorial audit, not a manual Android playthrough.


## Chapter One route-metric test reliability — 29 December 2026

The latest available Chapter One Verify attempt (#52383926022) failed when `tests/story.test.mjs` exhausted Node's 4 GB heap during the flag-aware route-metric calculation. The test process terminated with SIGABRT after 741 other tests had completed. The failure was in the audit's state-space/memoization approach, not a story assertion. Memoization now keys each beat only by flags that can affect choices reachable from that beat (`c5ff978dbf2d02a0cc3d2764ee034b4c2922da9b`). Exact-head verification is still pending; no new route metrics or test/build pass are claimed.


## Chapter One speaker/narration attribution pass — 29 December 2026

The live VN renderer displays a named speaker's portrait and name above the full beat text. A beat containing Candy's actions, several speakers, or third-person stage directions therefore must not be attributed to a single character as though that character were speaking the whole paragraph. The current editorial pass has corrected this mismatch across the prologue and grandparents' opening scenes, Tuesday and Wednesday introductions/follow-ups, Thursday market and Devika scenes, Friday/Saturday family and gathering beats, and Sunday family/neighbour callbacks. Named speakers are retained for direct dialogue-only beats; mixed exchanges use first-person narration with spoken lines attributed in context. Route destinations, meaningful choices, relationship effects, callback flags and missed-encounter recovery were preserved. Regression coverage was added in `tests/chapter-one-voice.test.mjs`. Exact-head CI remains pending; no compile or test pass is claimed.



## Monday veranda duplicate-branch correction — 29 December 2026

A focused editorial comparison found that the Monday evening choices “Ask what has changed in the neighbourhood” and “Ask about the people living nearby” led to two verbatim-identical narration scenes. The second branch now explores how neighbours help one another in practical, low-pressure ways and how newcomers become part of the lane, while the first retains the broader introduction to the area's changes and households. Both remain optional, converge on dinner and preserve the player's original choice. A regression test asserts that the branches are distinct and retain their intended subjects. Source commit: `c254a9d2eba37e1e0dacd0c326d720f938d59c78`; test commit: `370b200b6d8026874606c13bbe6fe2ba89c053ef`.

The latest static inventory at code/test checkpoint `1366d06fadbffb45603a678267653554bb696cb2` finds 270 unique scene keys, all reachable through valid flag states; no unresolved destinations, duplicate IDs, orphan scenes, missing day/period metadata, cycles or backward day/period transitions; no Kannada Unicode, flagged Romanised spellings or parenthetical English glosses; and no remaining mixed action/dialogue beats under named-character speakers. All seven days contain Romanised Kannada in authored dialogue. A quote-aware scan of all 208 narration beats finds no second-person address or narrator-name violations outside direct dialogue. Five duplicate-destination reply menus are consolidated; three Sunday personal follow-up menus remain distinct and interactive. Fresh source-only metrics are 23,294 all-branch words, 5,722 shortest-route words and 11,804 longest-route words; the attended anchor is 110 beats / 8,129 words. The flag-aware traversal memoizes 1,927 relevant states. No Actions workflow is attached to this exact head; the new regression and full suite, typecheck and production build remain unverified.


## Friday family-call branch differentiation — 29 December 2026

A focused read-through of all four Friday call routes found that Arjun's two responses overlapped: the “settling in” response repeated his work/deadline and household-cupboard update from the separate “what have you been busy with?” response. The settled-in branch now stays with Candy's slower routine and Arjun's reassurance that a longer stay need not become a checklist; the busy branch retains the concrete work/deadline and cupboard update. Both still end the call and continue to Saturday morning. A regression checks the distinct subjects and unchanged destinations. Source commit: `a09496173acba42d14823241f439104442f08c96`; test commit: `e7a1a58518379d36e8eb61defd9bea1098440f0b`.

The rest of the Friday family-call chain was checked for first-session/course continuity, route endings and speaker attribution. Nandini's course remains undecided; no enrolment or attendance is assumed. Amma's two branches retain separate conversations about her evening walk and the familiar guest room; Appa's call retains its distinct practical check-in. This is an editorial/source review, not a test or build result.

## Chapter One final source checkpoint — 29 December 2026

This addendum supersedes earlier Chapter One scene-count and route-word-count snapshots in this audit. The current runtime source contains 271 unique scenes and 404 literal `next` destinations, with no unresolved destinations, no source-graph orphans and no backward day/period transitions. All 271 scenes have speaker, text, background, day and period metadata.

The current flag-aware route calculation reports 23,349 all-branch player-visible words, a 5,758-word shortest route, an 11,824-word longest route and 2,771,278,344,478,457,856,000 complete flag-valid routes. The route metric uses 1,928 memoized states. These are source-derived calculations, not measured playtime or CI results.

The latest editorial corrections include the Monday coffee-first scene, bedroom staging for guest-room beats on Monday and Friday, bedroom staging for Sunday's upstairs rest, and living-room staging for the Sunday night close. Regression tests were added for these route and presentation details. The current source-level narration scan finds 209 Narration beats with no unquoted second-person or narrator-name violations; Romanised Kannada is present in direct dialogue on all seven days.

Exact-head automated tests, TypeScript checking and production build remain unverified because no Actions run or combined status check is attached to the latest PR head. The branch also remains divergent from `main`; do not force integration while Chapter One/Two story acceptance is in progress. Dedicated visual classes for `arrival`, `market-street` and `meera-studio` remain a deferred post-story art/renderer integration dependency.

## Chapter One missed-introduction correction — 29 December 2026

The Friday garden route now has Ajji identify Ananya by name; the Saturday gathering arrival has Ajja identify Ananya, Meera and Devika as he points out their work. Sunday's optional visits to those three neighbours now require the corresponding `met-*` flag, so the “someone I know” route cannot invent a first meeting. Players who miss a principal introduction throughout Week One continue to receive the dedicated Week Two recovery event. Added regressions for the Friday and Saturday name introductions and Sunday visit gating.

The updated source-derived metrics are 23,380 all-branch player-visible words, 5,758 words on the shortest flag-valid route, 11,855 on the longest and 2,771,105,551,496,626,176,000 complete flag-valid routes (1,928 memoized route states). These figures supersede the prior Chapter One metric addendum above. Exact-head automated tests, TypeScript and production build remain unverified.

The latest stateful route-closure pass applies `enterFlags`, choice flag effects and both positive/negative choice gates. It reaches all 271 of 271 scene definitions, finds no unreachable scene, cycle or alternate dead-end terminal, and confirms that every complete valid route ends at `sunday-end`. This source-level traversal visits 1,928 memoized states; automated test execution is still pending.


## Chapter One choice cadence, language and effect audit — 29 December 2026

PR #371's user-directed editorial pass consolidates the two Tuesday Ananya follow-up menus into one shared menu and the three Sunday stay-home family-call prompts into one shared decision after the kitchen, radio or rest scene. Meera's question about disagreeing with a client is now answered in the client-work scene itself; the redundant option that previously led to a personal-print scene has been removed. The shared Sunday decision retains the four existing family-call memories. The current source inventory is 272 scenes, 76 choice beats and 213 options; the prior checkpoint was 271 scenes, 79 choice beats and 221 options.

The choice-effect audit found no lost later-content effect: both Ananya introduction replies still set met-ananya and retain their +1/+2 familiarity distinction; Devika's folder-return routes still grant +2 familiarity with distinct trust-versus-respect outcomes; the three Saturday task choices still award their character-specific contribution flags and memories; both Tuesday tea outcomes still set visited-tea-stall; and Sunday neighbour visits remain gated by the corresponding met-* flags rather than re-awarding first-meeting flags. The Saturday tea-stall follow-up and other deferred callbacks remain explicitly reserved, not silently deleted from the design record. No save schema or persistence files changed.

The language pass keeps English primary beside key Romanised Kannada instructions and questions, preserves the established Romanised spellings, and reduces source occurrences of the word without from 58 to 28 by replacing repetitive constructions with direct first-person narration. The remaining uses are retained where they express a precise action, boundary or contrast. These are source-level edits; exact-head tests, TypeScript, production build and GitHub Actions remain pending until verification runs on the resulting commit.


## Verification correction — 29 December 2026

The first exact-head Verify run after the editorial commit (run 3204 on 3e390327cf3d1c5532a298ab8e8a8b7d5f089865) executed the full test command: 907 tests, 901 passed and 6 failed. The failures were regressions in assertions that still expected the old Sunday home-call menus, the old Ananya speaker treatment, the old Meera client-work option count, and the old wording retained by two editorial rewrites. The source/test corrections are committed in 0e3621f2a9bdcfdce3f3fe83792d2394f0cda8ea. Type-check/build were skipped because story validation failed. Superseded by exact-head Verify run #3208, which passed all 907 tests, TypeScript checking and the production build.

The current inventory assertion now checks 272 scenes and 76 choice-bearing beats. The runtime option total is 213, confirmed by the passing test inventory assertion. The language count is now 28 occurrences of the word without; two remaining uses were deliberately restored because they preserve a precise sentence meaning and an existing test contract.


## Runtime inventory correction — 29 December 2026

Verify run 3206 on 874025077530d62d623fc7fa8edeae34764cb83d executed 907 tests: 906 passed and one failed solely because the new inventory regression expected 197 options while the runtime object contains 213. The runtime inventory is 76 choice-bearing beats and 213 options. The earlier baseline is therefore 79 choice-bearing beats and 221 options (a reduction of three choice beats and eight options), with scene definitions increasing from 271 to 272 because of the shared Sunday at-home decision scene. The test expectation and this record are corrected; a fresh exact-head Verify run is required. Type-check/build were skipped on run 3206 because of the single assertion failure.


The choice inventory regression now expects the runtime-verified 76 choice-bearing beats and 213 options. Exact-head verification on this correction is pending; do not mark the chapter complete until all tests, type-checking and production build pass on the same head.


## Final exact-head verification — 29 December 2026

Verify run #3208 on source/test head e5b23a251e671f90a97f16e7904b99f37f3f6bb7 completed successfully. The full suite reported 907 tests, 907 passed and 0 failed. The story/relationship validation step passed, followed by TypeScript checking and the production Vite build. Vite emitted a non-blocking warning that the main JavaScript chunk is approximately 996 kB after minification, above its 500 kB advisory threshold. The source inventory is 272 scenes, 76 choice-bearing beats and 213 options; the prior checkpoint was 271 scenes, 79 choice-bearing beats and 221 options. The source uses the word without 28 times, down from 58. No save schema or persistence code changed. PR #371 remains open and draft; it has not been merged or rebased.
