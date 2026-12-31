## Latest verified Chapter Two checkpoint — 31 December 2026

- Last verified runtime/source head: `13216f44ce3b06f8faab2d1afe982a2567edede7`; current documentation head before the acceptance protocol: `5d06844fc5eb8b86820082a4502dae7fbadf95fa`. Verify game [#52873895239](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52873895239) passed on that exact documentation head: **762/762 tests**, story/relationship validation, TypeScript checking and Vite production build.
- The selected-path parser reports **72,192 shortest / 72,271 representative / 72,385 longest** across 61 required entries and seven major choices under full-attendance/full-cast assumptions. At 240 WPM this is approximately 5 h 01 min for the shortest route, an editorial estimate within the Chapter Two 5–6-hour planning band, not measured playtime.
- All sixteen same-date/period groupings have been audited; the eight shared-period follow-throughs that must not consume the period have source-level regression coverage. The 63 dated route rows are checked against screenplay date/weekday metadata.
- The runtime crosswalk records 61/61 required entries connected. This does not establish manual route playability, exhaustive accessibility or measured runtime.
- The timed normal-route playthrough, missed-thread human checks and fluent native-speaker Romanized Kannada review remain outstanding. The reproducible protocol is in [docs/CHAPTER-2-PLAYTHROUGH-ACCEPTANCE.md](CHAPTER-2-PLAYTHROUGH-ACCEPTANCE.md).
- PR #283 remains open, draft and unmerged. No merge/rebase, manual playthrough, Android test or APK readiness is claimed.

---

## Latest Chapter Two story verification — 31 December 2026

PR #283 remains **open, draft and unmerged** on `avi/chapter-two-mainline-expansion-1`, exact source/test head `c8fb384b4a60e40f829cc933ca6b1f8a7a5f4774`. Verify game **#52833538914 passed** with **744/744 tests**, story/relationship validation, TypeScript checking and Vite production build.

The selected-path parser in that exact run reports **72,067 shortest / 72,146 representative / 72,260 longest** player-facing words across 61 required entries and seven major choices under full-attendance/full-cast assumptions. The shortest clears the 72,000-word editorial floor by 67 words. These are selected-path text estimates, not measured runtime or a typical-playthrough prediction.

The Isha optional print-test callback is scheduled Saturday morning from world Week Four onward, after her existing arc reaches stage three. The Week Three Saturday-morning window remains C2-60 coursework. The change adds no new scene, choice, flag or schedule.

Chapter One PR #371 remains **open, draft and unmerged** at `e6fc9cb2418ca01695a6c26951c9fb94d1cba0e5`; Verify game **#52820848698 passed** on that exact head with **947/947 tests**, story-graph lint, asset-manifest validation, story/relationship validation, TypeScript, production build and production-bundle tooling check.

No timed story-only playthrough, fluent native-speaker review, Android-device test or APK build is claimed. No merge/rebase, Chapter Three, gameplay integration or environment-asset work is authorised by this checkpoint.

---

## Latest Chapter Two verification checkpoint — 30 December 2026

PR #283 remains **open, draft and unmerged** on `avi/chapter-two-mainline-expansion-1`, source/test head `e82ce7458e00e5ff427023b97326e9193a48ffcc`. Verify game **#52803258334 passed** on that exact head: **730/730 tests**, story/relationship validation, TypeScript checking and Vite production build.

The latest selected-path output is **72,078 shortest / 72,157 representative / 72,271 longest** player-facing words across 61 required entries and seven major choices, under full-attendance/full-cast assumptions. The shortest clears the 72,000-word editorial floor by 78 words. At 240 WPM this is approximately five hours of selected screenplay text; it is not a timed playthrough or typical-route prediction.

The screenplay has **63 top-level headings**: 61 required entries plus optional C2-41 and C2-63. Canonical chronology is Monday 15 June–Sunday 28 June 2026, with C2-14 closing on Monday 29 June. The current crosswalk lists all 61 required entries as runtime-connected; this is not proof that all routes have been manually played.

Six existing scenes (C2-23, C2-49, C2-73, C2-78, C2-79 and C2-80) were deepened without adding new scenes, major choices, flags, schedules or systems. The route-count test protects the 72,000–86,400-word editorial range.

Chapter One PR #371 remains open, draft and unmerged at source/test head `7cfd4c18a1096bdd556bff64a4e8459b5af8163d`; Verify game **#52651613199 passed** with **928/928 tests**, **273/273 scenes reachable**, TypeScript/build and production-bundle checks.

Main is at `973dd4ccb005f84ddb4eb9048e0f192420af852a`. PR #283 is 259 commits behind main and divergent; PR #371 is 11 commits behind main and clean. No merge/rebase has been performed. After #371 is merged by the repository owner, merge current main into #283 with a normal merge commit preserving both chapters, then verify again.

No timed story-only playthrough, fluent native-speaker review, Android-device test or APK build is claimed. Chapter Three and free-roam/gameplay integration remain deferred until the two-chapter story gates pass.

---


---
---
---

---

## C2-71 named-resident presence audit — 29 December 2026

Removed unguarded character-specific references from the shared-square conclusion. The paving report, noticeboard-cover boundary and passerby exchange are now described without assuming Ananya, Meera or Devika is present; the eligible resident dialogue remains individually gated. The group-decision path and one-/zero-resident fallbacks remain governed by the existing continuity rules. Updated the regression test to check the neutral wording and absence of unearned named-character dialogue.

---

## C2-79 natural co-presence gate — 29 December 2026

The Corner Café social exchange now plays only when Ananya, Meera and Devika are each already known and naturally present. If any is unknown or unavailable, the named-neighbour exchange is omitted rather than forcing an incomplete gathering or showing dialogue for an unacquainted character. Nikhil/Candy's café visit and a neutral closing remain. Added a regression assertion.

---

## C2-76 Sahana first-meeting clarity — 29 December 2026

Sahana now introduces herself by name in her first mainline pharmacy conversation: "Good morning. I'm Sahana. Looking for something?" The prior greeting assumed Candy knew her despite no earlier authored introduction. Added a regression assertion; no new flag, route or medical system is created.

---

## C2-74 Basavaraj missed-scene recovery — 29 December 2026

Fixed a first-meeting gap in the Old Junction tea-stall scene. If Candy missed C2-16, Shankar now introduces Basavaraj before the conversation; Basavaraj gives his name without a new persistent flag, then uses the ordinary greeting. Players who attended C2-16 retain the familiar greeting. Added a regression assertion. No new route or task is created.

---

## C2-72 Arjun callback alignment — 29 December 2026

Adjusted Candy's reference to Arjun's Chapter One advice: he now remembers Arjun telling him to enjoy the slower pace while he has it, rather than claiming Arjun gave the same specific advice about replacing an old game. Added a regression assertion. This ties the callback to the actual Week One family conversation.

---

## C2-84 book-state note and chronology language — 29 December 2026

Aligned C2-84's final continuity note with the two physical retrieval paths: drawer if C2-62 was attended, bag if missed; in either path the book moves to the shelf. Added regression assertions for both paths. Also corrected the final C2-14 reflection from "two weeks nearby" to "three weeks nearby" and removed the last stale two-week phrasing from the chapter opening. The screenplay now consistently describes the 15 June–6 July span as three weeks.

The route totals from the earlier parser/screenplay hashes remain historical only; current exact-head execution is still pending. Node tests/CI remain unrun.

---

# Current Chapter Two verification status — 29 December 2026

PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`. Chapter Two has **61 required screenplay entries**. Its actual authored chronology runs from Monday 15 June through Monday 6 July 2026: **three weeks**, not the two-week duration still present in older handoff prose. The master screenplay header now reflects the full window, and a regression assertion guards it.

The route counter's digit/whitespace regular expressions were corrected, and the regression test was repaired to assert the literal source patterns correctly. The previously recorded **72,110 / 72,161 / 72,312** counts came from an earlier parser/screenplay pair (`03913d1...` / `b952ce8...`). They are now **historical only**: subsequent parser, test and screenplay changes mean they must not be presented as the current exact-head result. No new exact current-head count is claimed in this checkpoint.

The current test source includes guards for the attendance regexes and three-week metadata. Node tests and GitHub CI have **not** been executed on the current head. The isolated V8 count documented below belongs to its historical source hashes, not the current head. No timed playthrough is claimed.

Next verification gate: run `node --test tests/chapter-two-route-count.test.mjs`, run the repository's story/relationship validation, and execute the route counter against the exact current screenplay before updating any route totals. The editorial full-attendance route model is not a substitute for a timed story-only playthrough.

---

## Historical exact-head route-count checkpoint — 29 December 2026


---

---

---

## Historical exact-head Chapter Two route verification — 28 December 2026 (C2-45 trim; superseded)

Verify game #2863 passed on screenplay head `30a97290f12775ac4fde173c0bc35e4a924b1fad`: story/relationship validation, **717/717 tests**, TypeScript checking and Vite production build succeeded. Exact parser output: **54,900 shortest / 54,961 representative / 55,088 longest** player-facing words across 40 required entries and seven major choices. Full-attendance/full-cast selected-path estimate, not measured runtime. The shortest path is 17,100 words below the 72,000-word lower target. Do not treat this as measured playtime or pad the screenplay to hit a number.


The C2-78, C2-21, C2-80 and C2-81 recoveries plus the C2-79 Nikhil introduction are excluded from the selected route; no route word-count change.

## Historical exact-head route verification — 28 December 2026 (before C2-45 trim; superseded)

Verify game #2861 passed on `48afa569927b5cc494a0f2702b983477b6e85077`: story/relationship validation, **712/712 tests**, TypeScript checking and Vite production build succeeded. Parser output: **55,165 shortest / 55,226 representative / 55,353 longest** player-facing words across 40 required entries and seven major choices. Full-attendance/full-cast selected-path estimate, not measured runtime. This head includes C2-21's repetition trim but predates the C2-45 trim at `30a97290f12775ac4fde173c0bc35e4a924b1fad`. Verify game #2863 is pending/running for that later head; do not treat these figures as current after C2-45.


Late first-meeting recovery now covers Kabir, Kiran, Sandeep and Nikhil. The route-count test has regression assertions for these paths; execution remains pending. The aggregate recovery-exclusion count is not freshly verified.

## Historical exact-head Chapter Two verification refresh — 28 December 2026 (superseded)

PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`, at head `063415132518285fb932f88fd5ec8378949b6ae8`. Verify game **#2855** passed on that exact head: story/relationship validation, **712/712 tests**, TypeScript checking and Vite production build succeeded. The build emits a non-fatal large-chunk warning. This does not establish manual playability, Android-device compatibility, APK readiness or measured runtime.

The exact-head route parser reports **55,506 shortest / 55,567 representative / 55,694 longest** player-facing words across 40 required entries and seven major choices. It assumes full attendance and full cast, and uses the established matched-choice/callback model. These are selected-path estimates, not typical-playthrough totals or measured runtime. The shortest route remains **16,494 words below** the 72,000-word minimum of the approved 72,000–86,400 target. Do not pad to close the gap.

The latest C2-54/C2-56/C2-57/C2-58 editorial trims are included in this count. Chapter Two remains the only active narrative chapter. No Chapter Three work, systems review, merge or rebase is authorised during this pass.


Schedule audit: all 61 required entries have distinct date/period windows, with C2-41 intentionally replacing C2-28's morning segment. All 21 third-week entries have attendance-gated C2-14 callbacks; C2-71 also requires an eligible resident-led review.

# Full Campaign Route Inventory — First Diagnostic Pass

**Date:** 28 December 2026  
**Status:** Diagnostic inventory; not a verified playthrough route or runtime certification.  
**Owner:** Avi — creative direction and narrative.  
**Purpose:** Establish the honest size of the current mainline, separate aggregate draft volume from what one player can read, and identify the next expansion work without padding.

## Historical Chapter Two status — 28 December 2026 (40-entry baseline, superseded)

This status block supersedes the historical Chapter Two estimates retained later in this document. PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`. The latest screenplay content corrects C2-46's Ananya client-room continuity, grounds Deepa's school-administrator role in C2-42, adds situational Kannada-English code-switching across the chapter and gives Isha and Tara a brief friendship check-in in C2-60. C2-62's Candy/Ajja science exchange and the consolidated C2-48 Tara rehearsal scene remain in the current content. The seven major choices and all existing presence/knowledge gates remain unchanged. No new NPC, location, choice, flag, schedule, task, system or Candy responsibility was added.

Verify game run **#2793** passed on story-content PR head `9a60de1262f648c23d4660d0c6dce6f9b61a7395`, with route-counter/parser commit `218242223a6b0fec0584be1aba7cabe40f6b2da7`: story/relationship validation, **703/703 tests**, TypeScript and Vite production build passed. The corrected counter reports **56,865 shortest / 56,926 representative / 57,053 longest player-facing words** across 40 required mainline entries and seven major choices. It jointly matches C2-01/C2-12, C2-12/C2-14, C2-28/C2-14, C2-43/C2-22, C2-47/C2-14 and C2-58/C2-26 choice/callback paths; C2-60 is independent. It assumes all three eligible residents are known/present at C2-01/C2-12, so Ananya leads both, and includes one C2-57 prologue-motivation callback when the flag exists. It excludes C2-04/C2-13/C2-41/C2-63, C2-28 morning, C2-12's author-facing household-memory catalogue, first-meeting recovery alternatives, author/continuity notes and non-player-facing branch labels. The representative figure is the lower median-length branch per matched choice group, not a typical route. The shortest path remains **15,135 words below** the 72,000-word minimum. The raw screenplay file contains **83,992 words** across 42 top-level C2 sections, including all branches, optional material and author-facing text; this is not a route count. Chapter Two remains the only active chapter; do not start Chapter Three before its story gates are met.

## 1. Targets that govern the work

- **Whole authored campaign:** at least **8 hours** of meaningful mainline story.
- **Calculation basis:** 240 authored story words per minute; 8 × 60 × 240 = **115,200 words**.
- **Chapter Two:** separately approved target of **5–6 hours** of player-facing main authored story, or **72,000–86,400 words** at the same calculation rate.
- Optional scenes, free-roam, travel, everyday activities, time spent considering choices and replay-only branches do not close the mainline target.
- A scene-body inventory is not a route. Mutually exclusive choice responses, conditional recovery text, metadata, continuity notes and stage directions must be separated before a final duration claim.

## 2. Current source-derived inventory

| Chapter | Current source evidence | What it measures | Route status |
|---|---|---|---|
| One — A Place to Stay | 264 beats; 23,654 all-branch words; 5,415 shortest declared path; 12,923 longest declared path | Executable Chapter One transition graph. Positive `requiresFlag` eligibility is not fully simulated by the structural graph metric. | Best current route metric, but still not proof every selectable player route has been simulated. |
| Two — The Shape of Ordinary Days | 61 required screenplay entries; 71,868 / 71,941 / 72,061 shortest / representative / longest selected-path estimates. | Full-attendance/full-cast selected path with seven major choices and jointly matched callbacks; excludes optional scenes, recovery paragraphs and author-facing material. | The shortest path is 132 words below the 72,000-word editorial floor; not measured playtime. |
| Three — Beyond the Residential Lane | 16 designated main-story anchors; approximately 12,495 scene-body words. | All-branch screenplay body across designated anchors. | Not a shortest route; no runtime keys/resolver. |
| Four — What We Make Room For | 13 designated main-story anchors; approximately 5,605 scene-body words. | All-branch screenplay body across designated anchors. | Not a shortest route; no runtime keys/resolver. |
| Five — The Work Between Us | 8 designated main-story anchors; approximately 3,710 scene-body words. | All-branch screenplay body across designated anchors. | Not a shortest route; no runtime keys/resolver. |
| Six — A Season of Returning | 11 designated main-story anchors; approximately 4,403 scene-body words. | All-branch screenplay body across designated anchors. | Not a shortest route; no runtime keys/resolver. |
| Seven — The Lives We Continue | 12 designated main-story anchors; approximately 5,495 scene-body words. | All-branch screenplay body across designated anchors. | Not a shortest route; no runtime keys/resolver. |

The Chapter Three–Seven anchor inventories sum to approximately **31,708 scene-body words**. At 240 words per minute that is about **132 minutes of document-body text**, but it includes mutually exclusive branches and stage directions, so it is not 132 minutes on one player's route.

No current whole-campaign route total is published here. The older mixed-basis diagnostic combined Chapter One's shortest declared path, a now-stale Chapter Two estimate and all-branch scene-body counts for Chapters Three–Seven. It was never a coherent player route and should not be used as a duration claim. A new campaign total must wait until each chapter has a current, comparable selected-path calculation.

## 3. Chapter Two is the largest immediate content gap

Chapter Two remains the active narrative priority. Its 61 required mainline entries contain exclusive branches, conditional callbacks, recovery text and author-facing notes. The current selected-path estimate is 71,868 / 71,941 / 72,061 words under full-attendance/full-cast assumptions; the shortest is 132 words below the 72,000-word editorial floor. This is not measured runtime.

The approved target remains **72,000–86,400 player-facing words**. The current shortest route is approximately 5 h 1 min at 240 WPM, within the approved 5–6-hour window. It is a selected-path estimate, not a typical route or measured runtime. Keep using the same seven-choice route model and full-attendance/full-cast assumptions for subsequent comparisons.

Do not solve this by promoting optional scenes, inserting daily chores, repeating the shared-square debate, or making Candy attend every resident's private activity.

## 4. Narrative expansion priorities

The expansion should strengthen distinct, already-established progressions rather than add disconnected errands.

1. **Shared-space arc:** retain the reversible trial and its outcome-aware close, but stop repeating the same no-rota/no-permanent-duty explanation. Future scenes should show the square being used in different ways and residents making small decisions without Candy as organiser.
2. **Meera:** deepen the photo essay's actual editorial journey — selection, consent, sequencing, outside response and what she chooses not to publish. Keep it distinct from her separate freelance-scope decisions.
3. **Ananya:** give her room/design work a complete client-facing progression: brief, observation, competing practical needs, feedback, adaptation and handoff. The client and household remain decision-makers.
4. **Devika:** let the agreement's wording and exceptions develop through a concrete, bounded resident situation, not repeated abstract explanations or a legal crisis.
5. **Isha and Tara:** preserve their separate college/creative work and group decisions. Candy may give feedback but never becomes their editor or group leader.
6. **Rohan and Kabir:** give their friendship and child-led project distinct progression, without turning Rohan into a host/technician or Kabir's model into a lesson about the real square.
7. **Family and grandparents:** keep Lakshmi, Nandini, Ajja and Ajji present as independent people with their own routines. Do not duplicate optional call stages or manufacture a family emergency.

The normal route should carry the central story and the major arcs. Optional discoveries may deepen or personalise it, but they must not be hidden prerequisites.

## 5. Route-counting method required before a duration claim

For every chapter:

- List the canonical scene keys/sections and classify each as mandatory, conditional mainline, optional, alternate route, or recovery.
- Identify the actual entry and terminal conditions.
- Model each major choice and mutually exclusive response branch.
- Track positive and negative flag requirements; do not count a branch that cannot coexist with another selected outcome.
- Include missed-introduction recovery only when the normal route can actually require it.
- Count player-visible narration and dialogue separately from stage directions, labels, author notes, metadata and continuity rules.
- Report shortest coherent route, representative route and longest coherent route separately.
- For implemented chapters, validate against resolver priority and automated route tests. For screenplay-only chapters, label the result provisional.
- Do not convert words to measured playtime until the final Android build has a timed playthrough.

## 6. Immediate next work

**Classification completed:** the current master screenplay has 63 top-level C2 section headings: 61 required mainline entries and two optional screenplay sections (C2-41 and C2-63). C2-28's morning segment is an optional alternate within a required scene. Older legacy runtime events remain implementation reconciliation material and must not be double-counted beside their consolidated screenplay versions.

**Next narrative target:** complete a fresh parser-based Chapter Two route calculation including C2-61. Distinguish mandatory scenes, conditional mainline anchors, miss/recovery paths, mutually exclusive choice text, stage directions and author notes. Then expand the shortest coherent route where a distinct character or campaign progression is genuinely missing.

**Separate creative-production responsibility:** Avi owns environment-art direction and production, including the neighbourhood's visual identity, reusable location backgrounds, time/weather variants, foreground layers and scene-specific environmental storytelling. The environment asset inventory/production pass follows the route classification and must be tracked explicitly; it is not transferred to Mira. Do not inspect or alter uploaded artwork while the repository's asset hold remains active.

**Current role boundary:** Candy is project owner/final authority. Avi is creative director with creative control over overall game direction, narrative, world presentation and environment art. Mira owns feature/system implementation. Do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Chapter Two scene-map reconciliation — 28 December 2026

The 51 `C2-*` section headings in `docs/CHAPTER-2-SCRIPT.md` are not 51 independent route stops. Their correct editorial classification is:

- **39 designated mainline units:** C2-01, C2-12, C2-14 and 36 additional mainline sections from C2-15–C2-61.
- **3 genuinely optional/alternate sections:** C2-04, C2-13 and C2-41 (C2-41 is an alternative to C2-28's optional morning segment).
- **9 retired source sections integrated into newer mainline scenes:** C2-02, C2-03 and C2-05–C2-11. Their material is consolidated into C2-42, C2-44, C2-17, C2-43, C2-20, C2-26, C2-37 and C2-22. C2-06 and C2-11 both feed C2-43.

This corrects the earlier loose description of the 12 non-mainline sections as “optional/alternate”: nine are integrated source material, not independent optional scenes. The current runtime still contains separate optional events for C2-02, C2-03 and C2-05–C2-11, while the expanded screenplay has consolidated their material into mainline sections. That implementation divergence must be reconciled during the later Chapter Two runtime integration. Until then, do not count the legacy optional runtime encounters as part of the 38-unit mainline route and do not double-schedule them beside their consolidated screenplay versions.


## Chapter Two expansion addition — C2-61 — 28 December 2026

Added **C2-61 — The town between showers** on Wednesday 17 June evening at Meera's home, after her Wednesday-morning green-path introduction and before the next chapter. It seeds Meera's independent monsoon photo essay through her private contact sheets and working question about how the town resumes ordinary life after rain. It is separate from the shared-square documentation (C2-17/C2-47) and the freelance-scope decision (C2-59). No player choice, client, publication, consent status or final title is created.

C3-02 now has a conditional callback: if Candy saw C2-61, Meera retains the working note and may remember his observation; if he missed it, she introduces the project without inventing shared knowledge. This adds 1,272 authored scene-body words. The scene is screenplay-only; its later runtime integration must use Meera's Wednesday-evening home availability and must not duplicate the legacy optional C2-05 event. The Chapter Two route estimate has not yet been recalculated to include this conditional scene.


## Chapter Two count reconciliation — 28 December 2026

A fresh parser counted the 39 designated mainline scene sections using the next C2 scene heading (or the chapter's numbered continuity-ledger heading) as the boundary. It counted **48,146 section words** across those sections, including dialogue, narration, choice branches, metadata and continuity notes. This supersedes the previous approximate 48,146 / 49,453 estimates, which used a different section-counting basis. The 1,272-word C2-61 scene is included. This is still an all-branch screenplay inventory, not a player-facing route count. The parser's scene-level counts identify several short anchors (C2-29, C2-23, C2-36, C2-25 and C2-21) for editorial review, but short scenes should only be expanded where a distinct character or story progression is missing.


## Provisional Chapter Two route estimate after C2-61 — 28 December 2026

The earlier mechanical pass was 22,593 shortest / 27,115 average / 39,788 longest. C2-61 adds 1,272 section words and has no player choice, so a provisional additive estimate is 23,865 / 28,387 / 41,060 respectively (about 1 h 39 min / 1 h 58 min / 2 h 51 min at 240 wpm). This simply adds the full C2-61 section to the old totals; it is not a fresh route-parser run and may count author-facing notes or miss/recovery text. The next pass must recalculate the branches and route eligibility rather than rely on this addition.


## First-pass Chapter Two route parser — 28 December 2026

The current text parser recognises the seven declared player-facing choice moments, selects one option per choice, excludes blocks labelled `FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT`, counts only C2-28's afternoon mainline segment and uses C2-14's completed-C2-12 close. It returns **24,405 shortest / 25,280 average / 27,799 longest** section words (approximately 1 h 42 min / 1 h 45 min / 1 h 56 min at 240 wpm).

The result still includes unresolved conditional dialogue/recovery text and some stage directions. It is not a verified route or player-facing word count. The previous estimates are superseded. C2-48/C2-37 and C2-59/C2-53 were also corrected so ordinary dialogue variations no longer hide extra player choices or transfer NPC decisions to Candy.


## Chapter Two refined route-text estimate — 28 December 2026

The previous 24,405 / 25,280 / 27,799 parser figures are superseded because the parser mishandled numbered choice lists and conditional dialogue. The revised parser selects one branch at each of the seven major choices, one non-menu dialogue variation per marked variation block, and the appropriate preceding-scene callbacks across all 39 designated mainline units. It excludes optional C2-04, C2-13, C2-41 and the optional C2-28 morning segment; it includes the completed shared-space thread and C2-14 close. The C2-28 afternoon segment has gained 566 words.

Current estimates: **37,397 shortest / 37,770 representative / 38,140 longest** route-text words, or approximately **2 h 36 min / 2 h 37 min / 2 h 39 min** at 240 wpm. These are screenplay estimates, not measured playtime; the rendered-text boundary and runtime scene availability are not yet fully verified. The 5–6-hour Chapter Two target remains unmet by at least 34,603 words on the shortest path.


## Latest Chapter Two route update — 28 December 2026

The refined route baseline increased by 697 words after C2-36 gained a 301-word Candy/passers-by exchange and C2-48 gained a 396-word Tara rehearsal-process beat. Current selected-branch estimates are **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). The full-section inventory is now **49,388 words** across 39 designated mainline units, including all branches and author-facing material. This remains a text estimate, not a runtime route or timed playthrough; the 72,000-word minimum is still 32,667 words above the shortest path.


## Latest Chapter Two route update — 28 December 2026 (C2-23)

C2-23 gained 136 words through a brief rainy-route exchange: Candy answers an unnamed passer-by honestly that he cannot assess the wet surface and identifies only the visibly drier alternative. This preserves the scene's observation-versus-diagnosis boundary.

Current selected-branch route-text estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **49,524 words** across 39 designated mainline units, including all branches and author-facing text. The shortest estimate remains 33,770 words below the 72,000-word minimum. These are screenplay estimates, not measured playtime.


## Latest Chapter Two route update — 28 December 2026 (C2-29)

C2-29 gained 192 words showing two unnamed passers-by using the tree-side shade for brief pauses without taking the bench. This deepens the scene's distinct observation without creating a designated waiting area or new NPC relationship.

Current selected-branch route-text estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **50,571 words** across 39 designated mainline units, including all branches and author-facing text. The shortest estimate remains 32,667 words below the 72,000-word minimum. These are screenplay estimates, not measured playtime.


## Chapter Two corrected full-attendance content sweep — 28 December 2026

The previous 24,405 / 25,280 / 27,799 first-pass estimate was undercounted: the parser stopped at the first writer-only variation block in some scenes and skipped later player-facing narration/dialogue. A corrected parser now returns **38,576 shortest / 38,760 representative / 38,832 longest words** across all 39 designated mainline screenplay units (about **2 h 41 min / 2 h 42 min / 2 h 42 min** at 240 wpm).

This is a **full-attendance content sweep**, not a mandatory or typical route. It assumes the player attends all 39 designated mainline scenes, includes both C2-28 periods, selects one branch at each of seven major choices, and uses one conditional callback path per state. It excludes author/continuity notes, first-meeting recovery alternatives on the already-introduced path, all `FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT` blocks, genuinely optional C2-04/C2-13/C2-41, and legacy source sections already integrated into mainline scenes. It assumes the full authored cast is available for C2-01/C2-12; the actual runtime presence gates may shorten those scenes. Missing a designated mainline scene also shortens the player's experience, while its later recap preserves continuity.

The 5–6-hour Chapter Two content target is still unmet by approximately **33,400–47,800 words**. Do not claim the chapter is five or six hours, and do not relabel optional scenes as mandatory to inflate the number. The next expansion must deepen distinct resident/family arcs and new consequences rather than repeat the shared-square discussion.

**Next writing target:** expand Meera's independent photo-essay progression from the C2-61 seed, then deepen Ananya's client-room follow-through without merging it with her shared-square layout work. Continue the family and younger-resident arcs where a distinct character decision is still missing. Re-run this same full-attendance parser after each meaningful batch.


## Latest Chapter Two route update — 28 December 2026 (C2-25 and C2-57)

C2-25 gained 44 words by showing the exact self-contained note Kavitha and Sandeep pinned beside the trial notice. C2-57 gained 575 words to show Nandini's own room-corner/course thinking and Amma's independent evening walk and friendship, without turning either into Candy's project.

Current selected-branch route-text estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **50,571 words**. The shortest estimate remains 32,667 words below the 72,000-word minimum. These are screenplay estimates, not measured playtime.


## Latest Chapter Two route update — 28 December 2026 (C2-60)

C2-60 gained 222 words for Isha's own visual-design tests at thumbnail and doorway scale. Its second implied question to Candy was removed, leaving the one declared major choice and Isha's own final decision intact.

Current selected-branch route-text estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **50,571 words**. The shortest estimate remains 32,667 words below the 72,000-word minimum. These are screenplay estimates, not measured playtime.


## Latest Chapter Two count override — 28 December 2026

After the latest story expansions, the corrected full-attendance parser returns **40,061 shortest / 40,245 representative / 40,317 longest words** across all 39 designated mainline units (approximately **2 h 47 min / 2 h 48 min / 2 h 48 min** at 240 wpm). This assumes all mainline scenes are visited, both C2-28 periods are attended, one option is selected at each of seven major choices, one matching conditional callback is used, and the full authored cast is available at C2-01/C2-12. It excludes writer-only variations, first-meeting recovery alternatives, author/continuity notes, optional C2-04/C2-13/C2-41 and integrated legacy source sections. It is not a mandatory/typical route or measured playtime.

This supersedes the 38,576 / 38,760 / 38,832 estimate. The 5–6-hour content target remains unmet by approximately **31,955–46,099 words**. Latest expansions: C2-19, C2-26, C2-45, C2-48, C2-51, C2-57, C2-59, C2-60 and C2-61. Next, deepen Devika's work-boundary arc (C2-53) and Deepa's plant/routine arc (C2-42) only where a distinct personal consequence can be added; do not pad scenes or repeat the square debate.


## C2-53 branch correction and C2-42 review — 28 December 2026

C2-53's four non-menu dialogue variations now all converge on Devika's independent decision to acknowledge the message and review the document tomorrow; no variation creates a hidden player choice or changes the outcome. C2-42 was reviewed and does not need further expansion: Deepa's school-work perspective and her boundary around plant care already form a distinct personal consequence.

The five-word net addition to C2-53 updates the selected-branch route estimates to **39,333 / 39,657 / 40,012** and the full-section inventory to **50,571 words**. The 72,000-word minimum remains 32,667 words above the shortest estimate.


## Latest Chapter Two selected-path estimate — 28 December 2026

A fresh parser selects one non-menu dialogue variation from each of 28 `FLOWING DIALOGUE VARIATIONS` blocks, one option at each of seven major choices, and one valid attended callback per conditional block. It includes all 39 designated mainline units, C2-28 afternoon only, and excludes first-meeting recoveries, author/continuity notes, everyday-activity outcomes, optional C2-04/C2-13/C2-41 and integrated legacy sections. Current result: **40,710 shortest / 41,016 representative / 41,252 longest words** (approximately **2 h 50 min / 2 h 51 min / 2 h 52 min** at 240 wpm).

This is a full scheduled-mainline selected-path estimate, not a guaranteed or typical route; it assumes all 39 scenes are attended and the full cast is available at C2-01/C2-12. It supersedes 40,061 (which used a different incomplete method) and the older 39,333/39,657/40,012 baseline. The 5–6-hour normal-playthrough target remains at least 31,290–45,148 words away, with a larger gap if scenes are missed.

**Next narrative task:** audit and improve the Chapter One prologue/intro so the reason Candy came to his grandparents' home is clear, specific and emotionally grounded before the campaign's first generic-feeling conversation. Then return to mainline expansion; don't pad C2-53 or C2-42, which are already complete enough.


## Latest Chapter Two narrative batch — 28 December 2026

The current branch adds personal continuity in C2-46 (Ananya and Candy discuss his own room without creating a design task), C2-26 (Candy and Rohan compare gaming habits without a new shared routine), and C2-14 (a sibling text exchange with Arjun). It also removes the neutral-Ananya fallback from C2-01/C2-12: named residents must be both previously met and actually present, and Candy-only choices cannot create resident outcomes. The seven major choices remain unchanged. The selected-path count remains unclaimed until a fresh independent parser is run against this exact screenplay and the result is editorially checked.


## C2-23 narrative refinement — 28 December 2026

C2-23 has been revised for a more natural Candy-only post-rain encounter. Repeated diagnostic caveats are reduced; the passer-by's practical question, Candy's limited answer, the changing weather and his decision not to photograph the moment now carry the scene. No new route flag or player-facing choice is added. No current route-length figure is claimed; a fresh independent parser remains required after the editorial batch.


## C2-12 attendance continuity correction — 28 December 2026

The C2-12 resident-presence rule now covers opening descriptions, pair exchanges and all resident-led discussion, not just lead selection. Named residents must be both known to Candy and actually present; household-memory callbacks do not place them physically in the scene. A no-eligible-resident path remains Candy-only and cannot alter resident actions. No route count is changed or claimed by this continuity correction.

## C2-12 lead-priority clarification — 28 December 2026

Lead selection is explicitly Ananya, then Meera, then Devika among previously met residents who are actually present. The no-eligible-resident path omits resident-present narration and dialogue, preserving the private-only outcome.

## C2-01 full-scene presence correction — 28 December 2026

The C2-01 presence rule now gates individual descriptions and group conversation as well as the lead. If no eligible resident is both known and present, resident-present narration and dialogue are omitted and the choice cannot affect resident outcomes.

## C2-12 temporary-trial wording boundary — 28 December 2026

The latest C2-12 wording distinguishes residents' willingness to continue observing a temporary arrangement from any professional safety assessment. No resident's decision is treated as a safety certification, repair approval or permanent layout decision. This is a narrative clarification only; it adds no route content, choice, flag or time.

## C2-01/C2-12 individual-response presence-gating follow-through — 28 December 2026

The final scene-level presence pass now gates each named resident's response and action throughout C2-01 and C2-12, including major-choice replies, post-choice dialogue and all four C2-12 outcome summaries. The rule is individual: each named resident must be both known to Candy and actually present. One resident's attendance cannot justify another resident's dialogue or work. When nobody eligible is present, both scenes remain Candy-only, and no resident agreement or action is inferred. The seven major choices and their existing meanings are unchanged.

## C2-12 final dialogue gate — 28 December 2026

The final dialogue scan added explicit met-and-present conditions to two remaining Meera/Devika lines in C2-12. Each named resident's speech is individually gated; a preceding character's conditional action cannot carry over to the next speaker. No route or choice changed.

## C2-14 witnessed-outcome correction — 28 December 2026

The date-boundary reflection now distinguishes a resident-led C2-12 outcome Candy heard from a private Candy-only observation or a missed trial. It no longer implies that the bench had already moved or that passing had been proven easier after the clear-path choice. The remembered details describe only the temporary next step actually chosen by the residents. No route or choice is added.



## C2-01 to C2-12 knowledge continuity — 28 December 2026

C2-12 now distinguishes a resident-led C2-01 conversation from a Candy-only observation. Only a point Candy actually shared with an eligible resident may be carried forward into the later discussion. If C2-01 was Candy-only or missed, the temporary trial and residents' notes at C2-12 are independent resident developments, not a response to Candy's private choice. This is a knowledge-continuity correction only; no major choice, outcome, flag, schedule, character or runtime implementation is added. No current selected-path word count or playtime is claimed.


## C2-12 schedule protection — 28 December 2026

The optional C2-07 / `c2-kabir-bridge` Shetty-home callback shares a Saturday-afternoon availability window with the C2-12 mainline square review in week three. The mainline C2-12 period takes priority; the optional callback remains missable and must not suppress or displace the trial. Do not move the mainline scene or force a second visit without a separately verified schedule window.


## C2-48 route and story-quality update — 28 December 2026

The latest editorial pass consolidated C2-48 after finding that the rehearsal problem and Tara's decision were explained twice. The scene now uses one listener test, one clear rehearsal question and a distinct moment of Tara's competitive humour. C2-37 remains the later payoff showing what the group actually heard and tried. No additional choice, scene, schedule or system was introduced. The route recount above includes this consolidation.


## Current route-count verification — 28 December 2026

Verify game run #2681 passed the route-counter test, all 690 tests, TypeScript and the production build on PR head `cb858ee2083dc9a4aab7bdcedbdece762091ad8e`. The current selected-path totals are **55,461 / 55,516 / 55,600** shortest / representative / longest. This does not establish a timed runtime or typical playthrough.


## Kabir first-meeting / optional callback distinction — 28 December 2026

The earlier Saturday-afternoon Kabir first meeting is separate from C2-07. If it is missed, required C2-20 supplies the introduction. If C2-20 is also missed, the existing `kabir-first-meeting` recovery runs before C2-78 on Saturday 27 June; if that visit is missed too, optional C2-41 can introduce Kabir on Sunday morning. C2-07 / `c2-kabir-bridge` is a separate legacy optional week-three callback and must not suppress C2-12's Saturday 27 June afternoon square review.


## C2-84 player-facing book retrieval — 29 December 2026

The C2-84 body now contains separate attendance-conditioned retrieval paragraphs: drawer after attended C2-62, bag after missed C2-62. Both paths move the book to the shelf. Removed the author-only explanation that previously carried the bag/drawer distinction without staging the actual player-facing location. The existing route structure and seven major choices are unchanged; exact-head parser output is pending.


## C2-43 plant-watering / maintenance scope — 30 December 2026

C2-43's exception discussion now refers specifically to a possible future voluntary maintenance arrangement. It distinguishes this from Chapter One's provisional plant-watering sheet, which covers volunteered watering days only and does not assign repairs or wider square upkeep. No route or choice changes.


## Public-place meeting-state matrix alignment — 30 December 2026

The route matrix now uses `cafe-talked-to-nikhil` rather than `visited-cafe` for Nikhil's introduction. It also states that Sahana always introduces herself because `visited-pharmacy` is only location discovery and the current game has no separate Sahana conversation handler/meeting flag. Regression assertions protect both corrections. No screenplay/runtime changes, new flags, route or choice changes; latest exact-head verification is pending.
