> **Current Chapter Two status — 31 December 2026:** Chapter Two is integrated into `main` through PR #423 (squash commit `c9e9a90e8347e937ddd84a511ee54d1db5c8091b`). The former source PR #283 is closed and unmerged because the clean integration candidate superseded its divergent branch; it is not pending. Current `main` is `b6f930cc88cf67b7c0721d78bbf028a47fffd4cf`; exact-head Verify run [#52960502514](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52960502514) passed **1,170/1,170 tests**, story/relationship validation, TypeScript, production build and production-bundle checks. The owner-waived timed story-only playthrough and separate fluent-Kannada sign-off are not blockers and were not performed. Source-level missed-thread/presence coverage is the accepted review basis. Do not claim measured playtime, human playthrough, Android-device testing or APK readiness. See [the current Chapter Two continuity audit](CHAPTER-2-CURRENT-MAINLINE-CONTINUITY-AUDIT-2026-12-31.md). Historical PR/acceptance notes below are retained as dated records and are superseded by this status line where they conflict.

---

## Chapter One + Chapter Two integration checkpoint — 31 December 2026

- Chapter Two is merged into current `main` via PR #423, squash commit `c9e9a90e8347e937ddd84a511ee54d1db5c8091b`.
- Chapter One source/test work is being transplanted from PR #371 onto the post-Chapter-Two mainline using a clean integration candidate. Original PR #371 is preserved; its divergent history is not merged or rebased.
- The Chapter One source branch's exact-head Verify run #52820848698 passed. The integration candidate still requires its own exact-head verification; the old run does not validate the combined tree.
- Human timed playthrough and separate Kannada-fluency review have been waived as acceptance gates. Neither is claimed as performed. No Android device test, APK build or measured runtime is claimed.

---

## Calendar-base and route-count cross-check — 31 December 2026

The apparent C2-69 Week 3 Wednesday versus 24 June date difference is not a defect: `WORLD_START_DATE` is Monday 8 June 2026, so Week 3 Wednesday is 24 June. C2-69's runtime gate and route-matrix date agree. The dated screenplay progression and route matrix contain 62 and 63 rows respectively (61 required entries plus the C2-28 segment split; the matrix additionally includes optional C2-41), and every weekday label matches the 2026 calendar.

The latest selected-path parser reports **72,024 shortest / 72,103 representative / 72,217 longest** words under full-attendance/full-cast assumptions. This is an editorial estimate only. Exact source/test head `7ceaca259dafef7e05e7fb3846f369b5cc29fc04` passed Verify game #52928171805; documentation checkpoint `6a69dbe5032bad3d86ca27a008ebaa37e465489f` passed Verify game #52929454199, both with 765/765 tests, story/relationship validation, TypeScript and production build.

## Independent route, knowledge and client-room cross-check — 31 December 2026

- Exact source/test head `7ceaca259dafef7e05e7fb3846f369b5cc29fc04` passed Verify game [#52928171805](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52928171805): **765/765 tests**, story/relationship validation, TypeScript checks and Vite production build. Documentation checkpoint `d0ba3ed0ff35d16e236d995ccec184810aafcdcf` passed [#52928830181](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52928830181) with the same **765/765** result and successful validation/build.
- Rechecked C2-46 against its complete screenplay section, runtime event and first-meeting tests. It remains Ananya's client-room follow-through, separate from C2-19's shared-square drawings. The C2-51 attended callback and neutral missed-scene recap are distinct; the exact existing Ananya introduction is gated by `met-ananya`. The client remains unnamed, and Candy is neither assistant nor client.
- Rechecked the C2-46 knowledge chain: C2-77 introduces the children's paper bridge if C2-46 was missed and uses the familiar callback if attended. C2-79 uses the bridge callback only when Candy has the relevant earlier knowledge; if both earlier scenes were missed, it introduces the project without assuming he heard the family call. The full neighbour exchange requires all three women to be known and naturally present; the current scheduled café route remains Candy and Nikhil only.
- C2-14's C2-46 and C2-77 memories remain gated by their own completion flags. No callback assigns knowledge from a missed scene.
- Independently counted the dated progression tables: **62 screenplay rows** (61 required entries plus the split C2-28 morning/afternoon segments) and **63 route-matrix rows** (the same route plus optional C2-41). Every weekday label matches the 2026 calendar. C2-63 remains archived and unscheduled.
- C2-74 and C2-46 share Tuesday 23 June morning at different locations; the documented order is the non-advancing tea-stall conversation first, then C2-46, which retains its normal time cost. The period-collision coverage protects this sequence.
- This pass found no story or runtime defect requiring a change. No scene, dialogue, choice, flag, schedule or presence window was altered. Human timed playthrough, manual missed-thread execution and native-speaker Romanized Kannada sign-off remain outstanding.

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

## Major-choice cadence adjustment — C2-58 moved to Monday 22 June — 31 December 2026

The chronological audit found C2-01 and C2-58 scheduled on consecutive periods of Saturday 20 June, creating an unnecessary back-to-back major-choice cluster. C2-58 now resolves Monday 22 June evening at the Nayak home, where Rohan is already scheduled to be present. The move spaces the invitation decision away from C2-01 and leaves three days before C2-26's Thursday follow-up. C2-58 now shares Monday 22 June evening with C2-44: complete the non-advancing Nayak-home visit first, then the time-consuming Shetty-home scene. It adds no resident schedule, scene, choice, flag or time cost. C2-58 remains a no-time interaction and retains its first-meeting recovery; the integrated resolver gives it priority over Rohan's legacy first-meeting event in the same Monday-evening window. A missed C2-58 no longer falls through to that legacy introduction before C2-26, which remains the next mainline recovery opportunity. Regression coverage checks the new date, Rohan's actual presence, the retired Saturday slot, all four mutually exclusive outcomes and resolver priority.

---

## Chapter Two chronological structure and Ananya client-room audit — 31 December 2026

- Audited the screenplay's top-level scene inventory against the dated route matrix at exact branch head `ff9f60092dec772c789fdcfd7341f71543afe294`. The screenplay contains **63 unique C2 section headings**: 61 required mainline entries plus optional C2-41 and unscheduled C2-63. The route matrix carries the chronological visit order; the screenplay's section storage order is not itself chronological. No duplicate top-level scene IDs were found.
- Reconciled Ananya's client-room sequence: C2-51 (Thursday 18 June, market) introduces the client's quieter-room brief; C2-46 (Tuesday 23 June, Ananya's home) tests the reversible chair/furniture adjustment; C2-77 (Friday 26 June) follows the separate offscreen paper-bridge family thread; C2-79 (Sunday 28 June) uses the bridge callback only when Candy attended C2-46 or C2-77, otherwise introducing the project; C2-14 (Monday 29 June) recalls the client-room visit only when C2-46 was attended.
- C2-46 remains distinct from C2-19's shared-square drawings. Its tested missed-C2-51 path is an explicit first-meeting recovery: Ananya introduces herself, supplies the client context, and sets the existing `met-ananya` flag. This is not a new relationship route or flag. C2-77 remains gated by the existing `met-ananya` flag and Ananya's actual presence.
- C2-79's Ananya/Meera/Devika exchange remains excluded: none of the three is scheduled at Corner Café in the Sunday-morning window. The current playable scene is Nikhil-only; no one-off presence window is to be added.
- Re-ran the committed selected-path counter through the exact-head CI test: **72,067 shortest / 72,146 representative / 72,260 longest** across 61 required entries and seven major choices. The parser's documented full-attendance/full-cast assumptions apply; representative is a lower-median branch selection, not a typical route. These are editorial text counts, not measured playtime.
- A fresh raw screenplay inventory using Unicode letter/number tokens with internal apostrophe/hyphen joins returns **108,696 tokens across the 63 section headings and surrounding author material**. This includes branches, optional sections, speaker labels, directions and continuity notes; it is not player-facing route length. It supersedes older raw-file inventory figures in historical notes, including 82,478, and the 71,957 figure in the 28 December handoff snapshot.
- Exact-head Verify game [#52843543272](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52843543272) passed on `ff9f60092dec772c789fdcfd7341f71543afe294`: **750/750 tests**, story/relationship validation, TypeScript checking and Vite production build.
- This is a structural chronology/continuity audit, not a complete line-by-line dialogue polish, timed story-only playthrough, manual playtest or combined Chapter One/Two runtime verification.

---

## Chapter Two close callbacks and schedule reconciliation — 31 December 2026

- PR #283's verified source/test head is 099476753cdee9134233f6628985bf3a31dd356a. Verify game #52829547182 passed with **743/743 tests**, story/relationship validation, TypeScript checking and Vite production build.
- Added a final-night route regression: if C2-82 is missed, C2-84 correctly remains unavailable because it follows that family pause, but C2-14 still closes Chapter Two on Monday. This verifies the optional final-night chain cannot strand the chapter. Exact-head CI passed; no runtime behavior changed.
- Restored C2-14's attendance-gated runtime memories for C2-28, C2-47, C2-61, C2-57, C2-20, C2-67, C2-65, C2-46 and C2-32 using existing completion/outcome flags. C2-28 and C2-47 use only the selected outcome. C2-66's close callback distinguishes an attended C2-28 review from a missed review and never assigns an outcome Candy did not witness.
- C2-66's missed-C2-28 path shifts to the Sunday-evening window; its attended-C2-28 path remains Sunday afternoon. C2-66 and C2-71 are available on Candy-only paths. Resident dialogue is conditional on already-known residents being naturally present; no one-off resident-presence window is required.
- The C2-32 veranda-seat callback is represented in the screenplay and guarded by its existing c2-32-complete flag. Ananya's generic design reflection is explicitly gated by her existing optional design-arc flags and excluded from the required-mainline route counter.
- Exact selected-path estimate: **72,067 shortest / 72,146 representative / 72,260 longest** across 61 required entries and seven major choices. The optional Ananya design-arc callback is excluded; the shortest clears the 72,000-word editorial floor by 67 words. Full-attendance/full-cast editorial estimate, not measured playtime.
- C2-79 remains Nikhil-only on the current Sunday-morning schedule. The three-neighbour exchange is unreachable and excluded from the count; the screenplay and matrix forbid adding a one-off café presence window.
- No new scene, flag, choice, schedule, task or gameplay system was added.

---

## C2-79 café attendance reconciled with the live schedule — 31 December 2026

The final Chapter Two schedule comparison found that the dated matrix row still described a one-off Corner Café presence window for Ananya, Meera and Devika, while the current schedule audit and runtime contain no such window. The current Sunday-morning playable scene is Candy's visit with Nikhil; the three-neighbour exchange is unreachable on the current schedule and remains excluded from the selected-path count. The screenplay now says explicitly not to add a one-off presence window or recurring gathering, and the route matrix row now names Candy and Nikhil only. Added a regression test requiring the screenplay and matrix to agree. No runtime code, NPC schedule, route, flag, choice or gameplay system changed.

---

## Latest Chapter Two story and verification checkpoint — 30 December 2026

- PR #283 remains **open, draft and unmerged** on `avi/chapter-two-mainline-expansion-1`, source/test head `e82ce7458e00e5ff427023b97326e9193a48ffcc`. Verify game run **#52803258334 passed** on that exact head: **730/730 tests**, story/relationship validation, TypeScript checking and Vite production build.
- The current route crosswalk records **61/61 required Chapter Two screenplay entries connected to runtime**. C2-41 and C2-63 remain optional; C2-28 morning remains an alternate segment. Runtime connection does not prove a complete manual playthrough.
- Exact selected-path output: **72,078 shortest / 72,157 representative / 72,271 longest** player-facing words across 61 required entries and seven major choices, under full-attendance/full-cast assumptions. The shortest clears the 72,000-word lower editorial floor by 78 words. These are text estimates, not measured playtime.
- The latest prose pass deepened C2-23, C2-49, C2-73, C2-78, C2-79 and C2-80 without adding scenes, major choices, flags, schedules or gameplay systems. Regression coverage protects the new beats and the five-hour route floor.
- Chapter One PR #371 remains open/draft/unmerged at source/test head `7cfd4c18a1096bdd556bff64a4e8459b5af8163d`. Verify game run **#52651613199 passed** with **928/928 tests**, a **273/273 reachable-scene graph**, TypeScript/build and production-bundle checks.
- Remaining story gates: combined continuity review across both chapters, a timed story-only playthrough, and fluent native-speaker review of the Romanised Kannada. No Android-device test or APK build is claimed.
- Main is at `973dd4ccb005f84ddb4eb9048e0f192420af852a`; PR #283 is 259 commits behind main and remains divergent. PR #371 is 11 commits behind main and remains clean. Do not merge/rebase either PR during this pass. After #371 is merged by the repository owner, bring current main into #283 with a normal merge commit, preserving both chapters, then rerun verification.

---


## C2-74 missed-C2-16 dialogue order corrected — 30 December 2026

The missed-C2-16 path now places Shankar's introduction of Basavaraj before Basavaraj's ordinary greeting. The attended-C2-16 path keeps the familiar greeting. Basavaraj still introduces Shankar in the following exchange, so neither first-meeting state invents prior acquaintance or duplicates an introduction. The regression test checks the actual dialogue order, not merely the presence of the lines. No new flag, runtime behaviour, schedule or route is introduced.

---

## C2-83 missed-C2-61 fallback removed — 30 December 2026

C2-83 is available only after Candy has met Meera and completed C2-61's existing photo-essay introduction (`met-meera` and `c2-meera-photo-essay-complete`). The earlier missed-C2-61 branch inside C2-83 was unreachable under that gate and contradicted the explicit availability rule. It has been removed. If C2-61 is missed, omit C2-83 and its C2-14 callback; Chapter Three may introduce Meera's current project without claiming Candy saw the June prints. No new flag or runtime behaviour is introduced.

---

## Earlier Chapter Two screenplay verification checkpoint — 30 December 2026

PR #283 remains **open, draft and unmerged** on `avi/chapter-two-mainline-expansion-1`, based on `main` at `912dd4f2667a7a6112468115667c1c9915576d23`. The latest story/test head is `499f4958caa6a05925ed0a366b5ce750fd48ff5e`; Verify game **#3564 passed on that exact head** with **614/614 tests**, story/relationship validation, TypeScript checking and Vite production build. [Run #3564](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52611448159).

The exact selected-path route output from that run is **71,899 shortest / 71,978 representative / 72,092 longest** player-facing words across 61 required entries and seven major choices, under full-attendance/full-cast assumptions. The shortest path is **101 words below** the 72,000-word editorial floor. This is an editorial route estimate, not measured runtime or a typical-playthrough prediction. Do not pad mechanically.

The screenplay has **63 top-level headings**: 61 required entries plus optional C2-41 and C2-63. The route matrix has **63 dated rows**: 61 required entries plus the C2-28 morning alternative and C2-41 alternate; C2-63 remains optional and unscheduled. Canonical chronology is Monday 15 June–Monday 6 July 2026.

The C2-74 missed-C2-16 first-meeting recovery is author-only and excluded from the selected-path count. When Candy missed C2-16, Shankar introduces Basavaraj before Basavaraj's ordinary greeting; the already-met path retains the familiar greeting. The regression test checks this order without adding player-facing words or runtime flags.

Chapter One PR #371 remains open, draft and unmerged at source/test head `67168c7da5e9e7a153323d3d16562f8e05f15cf8`; Verify game **#3452 passed** on that exact head. No timed story-only playthrough, manual playtest, Android-device test, runtime integration or APK build is claimed. No rebase or merge, Chapter Three or gameplay integration during this story pass.

---

---
---
---

---

## Chapter Two runtime integration checkpoint — 30 December 2026

- C2-20, C2-62, C2-78 and C2-84 are now connected to the runtime, with C2-14's final date-boundary close and attendance-gated book callback. C2-20 requires Kabir and Kiran to be present and introduces either when needed; its missed window is tracked and recovers through the existing first-meeting event before C2-78 in the same afternoon.
- C2-62 is gated on C2-20 completion and records the book's move from the bag to the drawer. C2-84 uses that state to preserve the attended/missed callback. C2-14 follows C2-84 when attended or the final morning window when missed.
- Verify game **#3618 passed** on source/test head `e53c3b525437818bda19a4ed191cd604e4e7318c`: **617/617 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3618](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52616230601).
- Verify game **#3620 passed** on documentation head `8a70bedb93d684366b960a5f01f2da97cd7fdc79`: **617/617 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3620](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52616394846).
- Seven of the 61 required mainline entries are connected to runtime; the other **54 remain screenplay-only**. This does not establish complete Chapter Two runtime coverage, manual playability or measured playtime. PR #283 remains open/draft/unmerged.


---

## Chapter Two exact-head audit checkpoint — 29 December 2026

- PR #283 remains open, draft and unmerged. Latest source/test head is `4e9a4f16c2fb07139931c433e8d1df15ef02be94`; subsequent branch commits update documentation only. Verify game **#3437 passed**: **608/608 tests**, story/relationship validation, TypeScript checking and Vite production build. [Run #3437](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52569531535).
- Exact selected-path output: **71,815 shortest / 71,888 representative / 72,008 longest** player-facing words across 61 required entries and seven major choices under full-attendance/full-cast assumptions. The shortest path is 185 words below the nominal 72,000-word floor; do not pad mechanically. This is an editorial estimate, not measured playtime.
- Structure: 63 screenplay headings (61 required plus optional C2-41/C2-63); 63 dated route rows (61 required plus the C2-28 morning alternative and C2-41 alternate). C2-63 remains optional and unscheduled. Chronology: Monday 15 June–Monday 6 July 2026.
- The chronological editorial read across all 61 required entries is complete. The C2-14 closing-callback audit corrected two unearned optional-attendance implications. The cross-chapter Devika prerequisite now accurately points to Chapter One's mandatory Thursday 11 June 2026 market-folder introduction, which sets `met-devika`; C2-43's Thursday 18 June visit remains gated by that flag. The former Wednesday 17 June tea-stall fallback reference was stale and has been removed.
- Chapter One PR #371's source/test head `dc794aa50197801016e2430cbf89a839cc5238b5` passed Verify game #3436 (**910/910 tests**); its latest documentation-only head `4701f2797c9c31aa6b05796cbfb86d5915d479cd` passed Verify game #3440.
- No timed story-only playthrough, runtime integration, Android-device test or APK build is claimed. PR remains open/draft/unmerged; no merge/rebase, Chapter Three or gameplay integration. Scene-to-runtime counterpart and resolver-collision work remains deferred until both chapter story gates pass.

---

## C2-14 three-week closing language — 29 December 2026

Corrected the final reflection's remaining singular-week references. The close now says the three weeks are not unfinished merely because some decisions remain open, and the acknowledgement label refers to letting the three weeks settle. The old-game reflection now refers to the stay rather than “this week.” Added route-count test assertions. No choice, route, flag, schedule or runtime event changed.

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

## C2-84 physical-state continuity and duration language — 29 December 2026

The last C2-84 continuity note now matches its body: drawer when C2-62 was attended, bag when missed, shelf in either path. The regression test checks both retrieval states. Corrected the last two-week references so the opening and C2-14 close consistently describe the three-week 15 June–6 July chronology.

Current exact-head route count is pending execution; older totals remain historical only.

---

## Chapter Two chronology and route-count status — 29 December 2026

The chapter's actual scene chronology spans Monday 15 June–Monday 6 July 2026, three weeks. Corrected the master screenplay header and added a regression assertion; older two-week descriptions are stale.

The attendance regexes in the route counter and their test assertions have been corrected. The previously recorded 72,110 / 72,161 / 72,312 figures are tied to older parser/screenplay hashes and must be treated as historical, not current exact-head counts. Node tests, story validation and CI have not been run on the current head.

---

## C2-14 screenplay cleanliness and route-count verification — 29 December 2026

Removed the 695-word author-only route-count/history tail from the screenplay after the final continuity note; retained verification records in the route inventory. Re-ran the corrected parser logic against the cleaned exact screenplay: **72,110 / 72,161 / 72,312** shortest/representative/longest. The selected-path count did not change because the removed text was already excluded by the C2-14 continuity boundary. Node tests/CI remain pending; no timed playthrough claimed.

---

## C2-70 Kavitha character progression — 29 December 2026

Expanded Kavitha's field-notebook scene by 256 player-facing words. The added exchange shows her retaining a corrected label, recording uncertainty and choosing to sketch a scarce plant rather than remove it. The beat gives her an individual practice and a small imperfection; it does not turn her hobby into a player task or classroom lesson. Added a regression assertion.

Corrected exact-head route counter output: **72,110 / 72,161 / 72,312** shortest/representative/longest, executed in isolated V8. This is a full-attendance/full-cast editorial count, not measured runtime. Node tests/CI remain pending.

---

## Route-count tooling integrity — 29 December 2026

Found over-escaped digit/whitespace patterns in the selected-path counter's attendance/missed-scene filters. Corrected the regex source and added a regression assertion. Until the corrected parser and Node suite run on the exact head, prior current totals are not treated as verified and the five-hour minimum is not claimed.

---

## C2-84 Ajji dialogue branch-state correction — 29 December 2026

Found one remaining physical-state mismatch after the book bag/drawer correction: Ajji's line about the book taking up drawer space played even when C2-62 was missed and the book remained in the bag. Added an attended-C2-62 version and a bag-neutral missed-scene version. Regression assertion added; full-attendance player-facing route count unchanged.

---

## C2-71 one-resident report refinement — 29 December 2026

Clarified that the one-resident path reports the already-reached C2-28 outcome rather than recreating a group discussion with an absent second resident. The disagreement, passerby exchange and both original-position resident lines are omitted. The observation sentence is neutral across attendance states.

Regression assertions now guard those omissions. Player-facing tokenizer delta from the preceding edit: **+1 word**; current arithmetic estimate **72,040 / 72,091 / 72,242**. No fresh parser/Node/CI run or measured playthrough.

---

## C2-71 attendance-state audit — 29 December 2026

The final trial review previously treated "at least one eligible resident" as permission to stage a multi-resident discussion, disagreement and departure. That was inconsistent when only one eligible neighbour was available. C2-71 now defines the eligible set (Ananya, Meera, Devika, Deepa) and distinguishes:
- two or more present: retain the full group review and disagreement;
- exactly one present: that resident reports the already-reached temporary decision; omit the disagreement, passerby-group exchange and all actions implying another resident is present;
- none present: Candy-only observation, with no claim about the residents' decision.

The final reflection and exit beat now respect the same presence state. Attendance instructions sit in the author-only continuity note, not in counted player-facing prose. Added a regression assertion. Full-attendance player-facing delta: **−7 words**; arithmetic route estimate becomes **72,039 / 72,090 / 72,241**. No fresh parser, Node/CI or playthrough is claimed.

---

## C2-71 resident-presence continuity — 29 December 2026

The final trial review previously treated "at least one eligible resident" as permission to stage a multi-resident discussion, disagreement and departure. That was inconsistent when only one eligible neighbour was available. C2-71 now defines the eligible set (Ananya, Meera, Devika, Deepa) and distinguishes:
- two or more present: retain the group review and disagreement;
- exactly one present: that resident reports the already-reached limited decision; omit all second-person exchanges and group actions;
- none present: Candy-only observation, with no claim about the residents' decision.

The final reflection and exit beat are now attendance-safe too. Added a static regression test. Full-attendance route words are unchanged; no parser or Node/CI run claimed.

---

## C2-62/C2-84 book-state continuity — 29 December 2026

Made the book's physical progression explicit. C2-62 moves it from the bag to the drawer after the family conversation. C2-84 now uses neutral retrieval wording and a conditional continuity note: drawer if C2-62 was attended, bag if missed; both paths move the book to the shelf. The charger stays on the bedside table. C2-14's callback no longer assumes a drawer origin.

Added a regression test for both attendance states. Player-facing tokenizer delta: **+10 words**. Updated arithmetic route estimate: **72,046 / 72,097 / 72,248**; no fresh parser run or runtime measurement.

---

## C2-14 closing chronology — 29 December 2026

C2-14 now explicitly takes place later on Monday 6 July, after C2-84's morning book scene. This removes ambiguity about whether the closing callback can know the outcome of C2-84. Added a static assertion; no route count change.

---

## C2-79 Ananya bridge callback gate — 29 December 2026

C2-79's café conversation also assumed Candy knew about the children's bridge project. Added a fallback for players who missed both C2-46 and C2-77: Ananya introduces the paper-bridge school project before discussing the road extension. If either earlier scene was attended, the existing callback remains. The children remain unnamed and the conversation does not make Candy a helper.

Added a regression assertion. No selected-path count change.

---

## C2-77 paper-bridge knowledge gate — 29 December 2026

C2-77 previously opened with Candy asking whether the paper bridge had survived, which assumed he heard the offscreen C2-46 call. Added a missed-scene alternative: Ananya explains the children's school project and Candy asks what they are testing. The attended path retains the existing callback. The children remain unnamed and Candy remains a guest, not a helper or supervisor.

Added a regression assertion. No selected-path word-count change.

---

## C2-84 book-location continuity correction — 29 December 2026

Found a physical-state mismatch: C2-62 explicitly leaves the book in Candy's bag and the charger on the bedside table, while C2-84 had it in the drawer and the charger in the drawer. Corrected C2-84 to move the book from bag to shelf and retain the charger at the bedside table. The missed-C2-62 fallback now uses the same bag state, with no implied offscreen unpacking.

Added a regression assertion. No token-count or selected-route change; tests remain unrun.

---

## C2-79 Nikhil introduction wording — 29 December 2026

Specified the exact Nikhil introduction for players who missed C2-52. The "Same table?" familiarity line is now limited to the attended-C2-52 path. This avoids implying an unearned acquaintance while keeping Nikhil's introduction local to this encounter. Added a static regression assertion; no Node/CI run is claimed.

No selected-path count change.

---

## Chapter-order schedule and callback audit — 29 December 2026

Reviewed all 63 screenplay headings against their provisional windows. The 61 required entries have no same-period collisions. The only shared slot is intentional: optional C2-41 is an alternative to C2-28's Sunday-morning green-path segment; C2-28 morning and afternoon are separate visits.

All twenty-one new third-week scenes C2-64–C2-84 have attendance-gated callbacks in C2-14; C2-71 additionally requires that Candy heard an eligible resident-led review. The seven major choices and matched C2-28/C2-66/C2-71 outcomes remain intact.

Four additional first-meeting recoveries were added at C2-21, C2-79, C2-80 and C2-81, alongside C2-78's earlier recovery. These author-only blocks are excluded by the parser. The aggregate exclusion total has not been re-run on this head.

---

## Late Chapter Two missed-acquaintance recovery audit — 29 December 2026

Found and corrected four late-chapter first-meeting gaps. C2-21 introduces Kiran if both C2-44 and C2-20 were missed; C2-80 can recover Kiran if C2-21 was also missed; C2-81 introduces Sandeep if C2-45 was missed; and C2-79 no longer assumes Nikhil recognises Candy when C2-52 was missed. Existing acquaintance state is reused where it exists; no new persistent route flags are created for Sandeep or Nikhil.

Added regression assertions for these paths and the earlier C2-78 Kabir recovery. The new recovery text is author-only and excluded from route totals. Recovery exclusions now total **23 blocks / 1,331 words**; selected-path arithmetic estimate is unchanged at **72,036 / 72,087 / 72,238**. No Node or CI run is claimed.

---

## C2-78 Kabir first-meeting recovery — 29 December 2026

Found a missed-acquaintance gap: if Candy missed both C2-20 and optional C2-41, C2-78 showed Kabir's model without explicitly introducing him or setting the existing acquaintance memory. Added a brief first-meeting recovery using existing `met-kabir`; it is omitted if either earlier scene was attended. The model progression and player-facing selected route are unchanged.

The author-only recovery is excluded by the route counter. Recovery exclusions now total 19 blocks / 1,099 words.

---

## Late Chapter Two closing-scene polish — 29 December 2026

C2-71 had two rounds of explanation repeating the same Ananya/Meera/Devika positions and the same Deepa/Kiran boundaries. Removed the duplicated authorial passages while preserving the resident disagreement, the selected C2-28 outcome, the passerby's notice question and the limited resident decision. C2-84's post-action reflection repeated the same point about the book not deciding Candy's length of stay; condensed two paragraphs while retaining the emotional payoff and family exchange.

Added natural Kannada-English code-switching in C2-72, C2-73, C2-75 and C2-81 (`Sari`, `Ayyo`, `Swalpa wait`) to better align the third-week dialogue with the voice guide.

Net common-prose change: **−283 words** under the committed parser tokenizer. Updated arithmetic estimate: **72,036 shortest / 72,087 representative / 72,238 longest**. This applies the tokenizer delta to the previous exact parser baseline; it is not a fresh parser run or measured runtime. CI/Node execution remains pending.

---



## Chapter Two route target reached — 28 December 2026

The story-only route counter now covers 61 required entries, with C2-66/C2-71 matched to the selected C2-28 outcome. Current selected-path output: **72,319 shortest / 72,370 representative / 72,521 longest**. At 240 WPM the shortest is approximately 5 h 1 min, clearing the 72,000-word lower bound by 319 words. This is not measured runtime; full-attendance/full-cast assumptions apply. The Node test and CI have not been run. The new test expectation requires at least 72,000 words and all twenty-one new entries.


## Route-count parser expanded to 60 required scenes — 28 December 2026

Updated the story-only route counter and its test expectations to include C2-64–C2-83. C2-66 and C2-71 now select the same one of four outcomes as C2-28, rather than counting all mutually exclusive follow-through paragraphs. Attendance-gated callback headings and conditional full-attendance prefixes are handled by the parser.

Current selected-path output: **68,385 shortest / 68,436 representative / 68,587 longest** across 60 required entries and seven major choices. Shortest is approximately 4 h 45 min at 240 WPM and remains 3,615 words below the 72,000-word lower target. Full-attendance/full-cast estimate, not measured runtime. CI/Node test execution remains pending.


## C2-83 Meera photo-essay pause — 28 December 2026

Added a distinct personal-project beat: Meera chooses to keep the monsoon essay private and unfinished for now, not from fear of feedback but because she wants more time to notice what belongs in it. The scene preserves her authorship and does not create a publication plan, client delivery or romance milestone. C2-61 knowledge is gated and C2-14 callback is attendance-gated.


## C2-81–C2-82 closing character beats — 28 December 2026

C2-81 gives Sandeep a distinct professional moment based on responsible schedule adjustment, not another route tutorial. C2-82 provides a quiet family pause with Ajja and Ajji without promising a visit or ending the stay. Neither creates a player task, duty or new system; both C2-14 callbacks are attendance-gated.


## C2-79 Corner Café social encounter — 28 December 2026

Added a low-pressure public-place interaction among the adult neighbours. It gives them a moment outside their professional roles and the shared-space project, while preserving individual schedules and boundaries. Attendance is gated; no new relationship milestone, invitation, recurring gathering or project is created.


## C2-76–C2-80 — Sahana, Ananya, Kabir and Kiran follow-through — 28 December 2026

Added Sahana's first mainline pharmacy conversation, a family follow-up to Ananya's paper-bridge call, Kabir's movable bus-stop card and Kiran's limited acknowledgement of the paving report. These are distinct from the earlier scenes: no medical quest or purchase, no child-care duty, no adult takeover of Kabir's model, and no invented inspection/repair. All closing callbacks require attendance. C2-80 was moved to Saturday afternoon to avoid a period collision with C2-78.


## C2-72–C2-75 family and local-life scenes — 28 December 2026

Added a one-time father-son call in C2-72, a follow-up to Nandini's independent course evaluation in C2-73, a tea-stall conversation introducing the established Shankar in C2-74, and a quiet shared breakfast with Ajji in C2-75. These scenes widen family and town texture without creating new duties, tasks, systems or forced relationship milestones. C2-14 callbacks are attendance-gated.


## C2-68–C2-71 third-week follow-through — 28 December 2026

Added four distinct third-week beats. C2-68 advances Isha's independent college composition from C2-60 without making Candy her editor. C2-69 completes Tara's rehearsal progression by showing her group keep a shared transition that incorporates another member's useful change. C2-70 reveals Kavitha's private field notebook and interest in biology beyond teaching, distinct from C2-45's family scheduling. C2-71 gives the shared-space trial a modest resident-led conclusion after another week, retaining the current provisional arrangement without creating a permanent decision, committee or duty.

First-meeting recovery and attendance gates are explicit where needed. If no eligible resident is present at C2-71, the player receives only a Candy-only observation and no resident decision. C2-14 callbacks require actual attendance. Exact parser/CI pending.


## C2-67 Lake Lights Evening and C2-57 reschedule — 28 December 2026

Added a screenplay scene for the existing Lake Lights Evening on Sunday 21 June. It is a quiet lakeside outing with Ajja and Ajji; neighbour appearances are acquaintance/presence-gated. Lamps remain away from the water and the path stays clear. The event is already canon in the calendar and is distinct from C2-55's ordinary lake walk. No new festival or system.

Moved C2-57's family call to Tuesday 30 June evening to make room for the established event. The call's content is unchanged; no family visit is promised and Nandini's course decision remains hers. C2-14's C2-67 callback is attendance-gated.


## C2-65 market scene and C2-66 trial follow-through — 28 December 2026

Added C2-65 at the established Monsoon Welcome Market on Saturday 20 June morning. It gives the market a festival atmosphere distinct from C2-50's ordinary market outing. Isha and Tara's friendship is visible only when both are known and present; no romance is implied. The scene does not replace the existing festival activity or add a system.

Added C2-66 on Monday 29 June afternoon as the first ordinary follow-through to C2-28. It selects exactly one of the four existing C2-28 outcomes and shows its limited, reversible first use. If C2-28 was missed, the scene shows only the current visible state. No second major choice, permanent layout, repair, monitoring duty or new flag is created.

C2-14 includes attendance-gated callbacks for both scenes. Exact parser and CI remain pending.


## C2-64 — The lane without lights and third-week boundary — 28 December 2026

Added a one-off evening power-cut scene on Monday 29 June. It uses Candy, Ajja and Ajji as the guaranteed cast, with neighbours appearing only when already known and naturally present. The outage is brief and ordinary: households use rechargeable lamps, exchange a few remarks across verandas and return to their evenings when power returns. Kabir's shadow bus provides an attendance-gated continuity touchpoint to C2-20. The scene does not create an emergency, repair task, recurring event, relationship flag or group obligation.

Moved C2-14's date boundary to Monday 6 July after Sunday 5 July, extending Chapter Two's campaign window to three weeks. C2-14 now includes a C2-64 callback only when Candy attended the scene. This is a structural expansion to make room for aftermath and lived neighbourhood texture, not a claim that the 5–6-hour duration target is met. Exact selected-path recount and CI are pending.
## C2-14 Kabir model callback — 28 December 2026

Added an attendance-gated callback for C2-20: Candy remembers Kabir leaving the bus-stop question open, with the model still his to change. If C2-20 was missed, the callback is omitted; it does not claim the optional C2-41 resolution or a final design.

No new flag or scene. Added 62 full-attendance tokens; route figures are arithmetic updates, not a fresh parser run.

---

## C2-14 closing reflection knowledge safety — 28 December 2026

Removed unconditional references to Ajja's lake walk, Ajji's market decisions and shopkeepers' familiarity, since those specific observations depend on scenes Candy may have missed. Replaced them with a general reflection that does not claim he witnessed those details. The explicit attendance-gated callbacks remain.

No new route or flag. Net −19 tokens; route figures are arithmetic updates, not a fresh parser run.

---

## C2-14 Nandini course knowledge gate — 28 December 2026

The closing summary no longer assumes Candy knows about Nandini's course if he missed C2-57. A new attendance-gated callback preserves the actual state from the call: she was comparing the course with her available time and had not enrolled. It does not invent a later decision.

No new flag or event. Net 66-token full-attendance change; route figures are arithmetic updates, not a fresh parser run.

---

## C2-14 Meera photo-essay callback — 28 December 2026

Added a closing callback to *Between showers*, gated by actual attendance at C2-61. Candy may remember Meera's provisional title only if he saw the photo-essay work; it remains her title and no publication is implied. The callback is omitted if C2-61 was missed.

No new choice, route or flag. Added 54 full-attendance tokens; route figures are arithmetic updates, not a fresh parser run.

---

## Full first-meeting and missed-scene recovery audit — 28 December 2026

Rechecked first-meeting recovery and later knowledge gates across the required scenes and optional C2-41. Meera's C2-17/C2-59/C2-47/C2-28 recovery chain and C2-61 home-visit gate are consistent; Kiran's C2-44 → C2-20 recovery is consistent; Isha/Deepa have C2-60 recovery; Rohan/Tara have C2-26/C2-37 recovery; Kavitha/Sandeep's C2-45 introduction is not falsely assumed by C2-25's public note. C2-41 now recovers Deepa/Kabir if C2-42/C2-20 were missed. No other unsupported introduction or knowledge claim was found.

No new flags or routes.

---

## C2-61 title knowledge gate — 28 December 2026

The provisional *Between showers* title is now explicitly attendance-gated for any later callback: only a Candy who attended C2-61 may be assumed to know it. If he missed the visit, Meera must introduce it as new rather than imply he saw the prints. No Chapter Three scene was edited.

---

## C2-41 missed-introduction recovery — 28 December 2026

The optional C2-41 Shetty-home route now introduces Deepa and/or Kabir only if Candy has not met them, using their existing `met-deepa-shetty` and `met-kabir` flags and first-meeting memories. If C2-42 or C2-20 was missed, the scene remains self-contained without inventing prior knowledge. Known residents do not repeat introductions.

No new flag or route. C2-41 remains optional and excluded from selected-path word totals.

---

## Meera first-meeting recovery flag consistency — 28 December 2026

C2-47 and C2-28 now explicitly reference the existing `met-meera` flag and first-meeting memory, consistent with C2-17/C2-59. No new flag or duplicate introduction. No selected-path word-count change because the recovery text is excluded.

---

## C2-20 Kabir model progression — 28 December 2026

Added a short setup for the unresolved bus-stop question: Kabir tests two possible positions and realises the bus's turning space and the place where people wait are separate questions. Kiran asks rather than decides. This strengthens the mandatory model beat and creates a clear progression into optional C2-41 without making C2-41 mandatory or duplicating its later decision.

No new choice, NPC, location, schedule, flag, task or system. Added 134 common tokens; route figures are arithmetic updates, not a fresh parser run.

---

## C2-61 Meera photo-essay progression — 28 December 2026

Integrated a distinct part of archived C2-63 into C2-61: Meera tests the bus-shelter print in two sequence positions, records that the prints were taken on different days, and adopts *Between showers* as a provisional working title. This advances her editorial process without taking authorship away from her or implying publication. C2-63 is now source-only and not a separate Chapter Two visit; its useful selection/title beat is already in C2-61.

No new scene, schedule, choice, NPC, flag or system. Added 150 common tokens; current route figures are arithmetic updates, not a fresh parser run.

---

## C2-01 three-resident group texture — 28 December 2026

Added a brief, all-three-known-and-present moment before the existing pair dialogue: wind catches Ananya's sketchbook, Meera steadies the page, Devika holds her folder, and the three share a small joke. This shows their easy familiarity without starting the shared-space discussion early or changing its choice/presence rules. Candy shares the laugh but is not asked to decide anything.

No new choice, route, cast member, location, schedule or flag. Added 136 tokens to the full-attendance path under the committed tokenizer; current route figures are arithmetic updates, not a fresh parser execution.

---

## C2-45 Kavitha personal facet — 28 December 2026

Added a brief moment in which Kavitha opens a private notebook of pressed leaves and short observations she began keeping before she became a teacher. Sandeep remembers helping her keep one leaf flat on a walk home. The exchange shows a personal interest and a small shared memory without turning the scene into another lesson or making the notebook a school resource. It remains distinct from Deepa's plant-care and school-permission material.

No new choice, NPC, location, schedule, flag, task or system. The addition is common player-facing prose. Exact parser delta: 273 tokens under the committed tokenizer; route figures below are arithmetic updates, not a fresh parser run.

---

## Recheck of deferred companion candidates — 28 December 2026

Re-read C2-V04, C2-N01, C2-N03 and C2-W05 against the current mainline and main-branch schedule. V04's Rohan/Kabir interaction has no verified shared presence window; N01 repeats the Ananya/Devika wording progression; N03 lacks a shared Kiran/Rohan path window and repeats the observation theme; W05 places Rohan and Tara at different locations in the Saturday-evening schedule and restates the different-hours square premise.

No candidate is safe to promote into the required route without inventing a schedule or duplicating the master screenplay. No screenplay changes.

---

## Shetty and Nayak adult-household progression audit — 28 December 2026

Cross-checked C2-42, C2-44, C2-45, C2-20, C2-21, C2-25 and C2-60.

Kiran's C2-44 professional boundary is applied to a specific report in C2-21; C2-20's question-led support for Kabir remains a separate parenting moment. Deepa's C2-42 school-permission and conditional plant-care boundaries remain distinct from her non-designer feedback to Isha in C2-60. Kavitha and Sandeep's C2-45 availability discussion is the source of the exact note later shown in C2-25; their absence is not recast as consent or opposition, and Tara's transport preference is not decided for her.

The related school/plant details do not collapse into one repeated lesson: Deepa protects classroom authorship and permission, while Kavitha adjusts her biology teaching in response to a student's observation. The children’s work is not used as a public vote.

No new prose was warranted. No screenplay, schedule, route, choice or flag changed. This is an editorial continuity finding, not runtime verification.

---

## Mainline chronology and resident-availability audit — 28 December 2026

Compared the 40 required screenplay entries against `src/world/daily-loop.ts` on the current main head `c9f2d021b12c2bac2d4a476654a45d1b0b026df0`. The scheduled named-resident scenes align with their authored day/period/location windows, including the Ananya, Meera, Devika, Shetty and Nayak household beats, Ajja's lake walk, Ajji's market visit, Tara's post-rehearsal square stop and the two Saturday-afternoon shared-square anchors. Café, market and bakery scenes also fall within their existing owner/vendor presence windows.

C2-28's morning and afternoon are separate segments; the afternoon can run if the morning is missed. C2-62 is an authored family-at-home night coda while the grandparents wind down; it does not claim they are available for a free-roam visit during their busy night period.

No date/period/location correction was justified. This audit does not establish that screenplay-only entries are integrated into runtime, and it does not change or review the system schedule itself.

---

## Seven-choice payoff and recovery-chain audit — 28 December 2026

Reviewed the current master screenplay's major choices and downstream callbacks, including the shared-square resident-presence rules, Devika's wording note, Meera's editorial decision, Rohan's invitation memory and Isha's knowledge gate.

The route pairings remain internally consistent:
- C2-01/C2-12 carry forward only resident-heard information; C2-14 distinguishes a resident-led outcome from Candy-only or missed attendance.
- C2-28's four afternoon outcomes map to the four C2-14 callbacks; its optional morning segment is independent.
- C2-43's four wording choices map to one corresponding C2-22 written-note treatment. A missed C2-43 does not create a private Candy/Devika conversation.
- C2-47's four print decisions map to one C2-14 memory each. No branch turns a passer-by's presence into consent.
- C2-58's four invitation choices map to one C2-26 update each. The unsent branch stays unsent and no group event or hosting duty is implied.
- C2-60's noticeboard callback requires an actual conversation with Isha, not merely Candy's presence at or reading of the notice.
- Meera's C2-17 → C2-59 → C2-47 public recovery sequence and C2-61 home-visit gate do not claim an introduction or visit that Candy missed.

No screenplay edit was justified by this pass. The route/knowledge rules remain unchanged. This is an editorial consistency result, not proof of runtime integration, test success or the approved 5–6-hour duration.

---

## C2-16 / C2-52 / C2-54 / C2-56 town-texture audit — 28 December 2026

A full read found no missing interaction that would justify further prose. Basavaraj's route examples and Candy's directions exercise are distinct; Nikhil's table handover and sweet-tea feedback already show practical hospitality; Kavya's batch decision and rain interruption form a complete bakery sequence; Ravi's family recognition and stockout exchange establish the store relationship without creating a false childhood friendship. No additional generic customer exchanges were added. No screenplay/runtime changes; exact-head parser and CI remain pending.

---

## C2-32 / C2-50 / C2-60 expansion audit — 28 December 2026

Reviewed the complete current screenplay sections and their adjacent callbacks. No new prose was justified:

- C2-32's household seat adjustment, Ajja/Ajji's differing travel memories and radio exchange are distinct from C2-62's Candy-specific childhood book memory.
- C2-50 gives Ajji an independent market outing through concrete purchasing decisions and established vendor relationships; further exchanges would repeat the same point.
- C2-60 completes Isha's personal design beat without conflating it with C2-49's prototype or C2-22's public notice. Deepa and Candy provide feedback without taking authorship; the Tara message remains a friendship callback.

No screenplay or runtime changes. Chapter Two's selected-path length target remains unmet; the audit deliberately avoids padding. Exact-head parser and CI verification remain pending.

---

## C2-62 family-midpoint memory beat — 28 December 2026

Added a brief shared childhood memory after Candy puts his book in the drawer. Ajji remembers that he used to bring a book on visits but leave it packed until the last evening; Ajja remembers Candy telling him the ending on the way home. The memory gives the present-day act of unpacking one small, personal echo without turning the grandparents' reassurance into another explanation. It preserves the scene's central boundary: Candy can settle into the house at his own pace without promising to stay or becoming responsible for the household.

No new character, location, choice, flag, schedule, task, system, relationship gate or recurring obligation. The science-video exchange and its established character-interest continuity remain unchanged. Exact-head parser and CI verification are pending.

---

## C2-45 second repetition correction — 28 December 2026

A fresh read of the live C2-45 text found that the lesson adjustment was still paraphrased twice: Kavitha had already explained how the student's observation changed the class discussion, then a later exchange restated that same point. Removed the repeated Sandeep observation and reply. Kept the distinct, concrete teaching decision: Kavitha moves the student's photograph ahead of the textbook diagram and leaves the question open for the class to challenge the example. This is a consolidation, not a new lesson beat or a change to the scene's outcome.

No choice, character, schedule, location, flag, route prerequisite or Candy responsibility changed. Exact-head verification and selected-path recount are pending for screenplay commit `7d9c90d31c828d6b8a729d2a50d85a602052fefe`.

---

## Current Chapter Two verification checkpoint — 28 December 2026

The current screenplay/parser head `d1cfb1e454dc57a50cce4d3661ccc465fe656336` passed Verify game **#2902**: story/relationship validation, **725/725 tests**, TypeScript checking and Vite production build all passed. The selected-path parser reports **54,076 shortest / 54,137 representative / 54,264 longest** player-facing words across 40 required entries and seven major choices, under full-attendance/full-cast assumptions. It excludes 15 first-meeting recovery blocks / 866 author-only words, one household-memory catalogue / 40 author-only words, the Candy-only C2-22 presence fallback, C2-28 morning, C2-41/C2-63 and author/continuity material. The shortest route is 17,924 words below the 72,000-word lower target; this is a script estimate, not a timed playthrough.

The latest narrative batch corrected C2-22's noticeboard access and added an Isha-unknown/absent Candy-only fallback; corrected C2-37's trial recap and kept Tara's rehearsal choice within her own group; clarified the C2-32 seat test; removed the duplicated C2-50 market question and reconciled Leela's brief working exchange with the schedule; and consolidated C2-15/C2-16 repeated observation/route advice. The route matrix and longform campaign status have been refreshed. Subsequent commits after `d1cfb1e` are documentation-only; verify the exact current branch head before claiming its latest workflow has passed.

## C2-15 / C2-16 observation and route-advice consolidation — 28 December 2026

C2-15's malformed speaker label was corrected to Candy narration, the second retelling of the same bench-and-cyclist observation was shortened, and the repeated question about whether Ajja would move the bench alone was reframed as what he would tell someone asking him to decide. The childhood lake-walk memory and Ajja's own limited perspective remain.

C2-16's second explanation of how to ask for directions repeated Basavaraj's earlier examples and questions. It was removed; the practical advice now moves from Candy's preference for a familiar route to one landmark and one daylight return walk, before Candy tests how to explain the route to the grandparents' house. Basavaraj's established auto-driver role and receipt sketch remain.

## C2-32 veranda seat adjustment — 28 December 2026

Clarified the physical sequence in the grandparents' veranda scene. Ajji now tests the passage with the tray before Candy moves the light seat, so her caution about repeatedly shifting furniture no longer contradicts the later adjustment. The seat remains a temporary household arrangement, not a new chore or permanent furniture decision.

## C2-37 trial-knowledge and Tara-ownership correction — 28 December 2026

C2-37's recap now matches the trial evidence in C2-12: the path looked clear while the bench was empty, but a person carrying a bag had to slow and wait once the bench was occupied. The earlier wording implied an additional empty-bench pass that was not actually described in the trial scene. Tara's follow-through now stays within her own music group: she chooses another full rehearsal to test the transition, rather than advising the neighbourhood residents what to do with their layout. Her creative progression and the parallel between rehearsal and shared-space observation remain; she does not become part of the residents' decision.

## C2-50 market dialogue repetition — 28 December 2026

Removed a duplicated question asking whether Candy wanted anything from the market. Ajji's offer remains once, followed by Candy's answer and the existing small-quantity purchase conversation. No errand or household duty is created.

## C2-22 noticeboard access and Isha-presence fallback — 28 December 2026

C2-22 was reconciled with the route matrix: its scene is now at the existing town-square noticeboard, not inside the Shetty home. The draft is available to a player who has not met Isha. Isha's dialogue and design collaboration are used only when Candy has already met her and she is actually present to check the proof. The Candy-only route reads the public notice without inventing a home visit, personal introduction, explanation from Isha or knowledge of the draft's authorship.

The noticeboard version keeps the existing Devika wording boundary and C2-43 attended-only callback. The fallback does not create a contact channel, maintenance duty, new choice, flag, location or schedule. The selected-path parser now counts the Isha-present full-attendance route and explicitly excludes the Candy-only fallback; its test checks that exclusion.

## C2-45 exact-head verification — 28 December 2026

Verify game #2863 passed on screenplay head `30a97290f12775ac4fde173c0bc35e4a924b1fad`: **717/717 tests**, story/relationship validation, TypeScript checking and Vite production build succeeded. Route parser: **54,900 shortest / 54,961 representative / 55,088 longest** across 40 required entries and seven major choices. This is a selected-path estimate, not measured runtime. The 72,000–86,400 target remains unmet; shortest is 17,100 words below the lower bound. Do not pad to close the gap.

---

## C2-45 editorial pass — 28 December 2026

C2-45 was reviewed for repetition. The second extended explanation of Kavitha's classroom approach repeated the earlier exchange about observing the student's plant example, changing the lesson question and allowing students to disagree. It was shortened to a brief exchange: Kavitha changes the order of two examples; Sandeep notices that the lesson has shifted because a student noticed something; she replies that a small adjustment can be enough. This preserves their warm domestic chemistry and distinct professional perspectives without repeating the teaching explanation.

The scene's other functions remain intact: Sandeep's safe delivery decision and realistic work constraints; the unresolved Tara pickup arrangement; Kavitha's classroom work; their independent availability boundaries; and the note later seen in C2-25. No route, choice, flag, cast member, schedule, location or Candy responsibility changed.

Verify game #2863 is running on exact screenplay head `30a97290f12775ac4fde173c0bc35e4a924b1fad`. The last confirmed parser count (55,165 / 55,226 / 55,353) predates this trim.

---

## C2-21 repetition and character-specificity pass — 28 December 2026

C2-21 was reviewed against Kiran's earlier C2-44 introduction. The later scene retains its specific paving-photo report, the distinction between visible evidence and an unverified cause, and Kiran's refusal to accept an undefined repair obligation. Repeated explanations that had restated C2-44's professional-boundary lesson were removed. A shorter, distinct consultancy example now shows how a measured drawing can still fail to answer how a room is used in practice. This keeps Kiran's expertise concrete without adding a new named client, location, job system, task or Candy responsibility.

Exact-head Verify game #2859 was queued/running on screenplay commit `c012f62b5b2711d58cbc5ac1551b5c0923746435` at the time of this note. The route count must be refreshed from that exact-head run before it is published. The previous confirmed count (55,506 / 55,567 / 55,694) predates this trim.

---

## Chapter Two editorial continuity pass — 28 December 2026 (C2-54 / C2-56 / C2-57 / C2-58)

- C2-54 was shortened by removing three repeated explanatory passages. Kavya's practical choice, customer boundary and weather-responsive dough check remain.
- C2-56's second stockout/customer-request example was removed because it repeated the earlier example. Ravi's family recognition and personal memory exchange remain.
- C2-57's time reference was corrected from one week to nearly two weeks, matching the June 8 arrival and June 21 call.
- C2-58's repeated hosting-anxiety explanation was removed after the same point had already been made in the preceding exchange.
- No choices, route flags, windows, cast or runtime contracts changed. Exact-head CI and the route parser are pending; no new count is recorded here.

---

## Chapter Two editorial continuity pass — 28 December 2026

Latest screenplay checkpoint: `952d3226200535b600fdf783beca1e71a231c079`, PR #283. Verify game run **#2847** passed: story/relationship validation, **711/711 tests**, TypeScript checking and Vite production build all succeeded. The build's large-chunk warning is non-fatal.

The exact parser reports **56,187 shortest / 56,248 representative / 56,375 longest** player-facing words across 40 required entries and seven major choices. It excludes 15 first-meeting recovery blocks / 866 author-only words and one household-memory catalogue / 40 author-only words. At 240 WPM the shortest estimate is about 3 h 54 min, **15,813 words below** the 72,000-word lower target. This is a selected-path screenplay estimate under full-attendance/full-cast assumptions, not measured runtime or proof of full runtime integration. Raw screenplay inventory: **83,391 words across 42 top-level sections**, including all branches and author-facing material.

### Edits in this pass
- C2-23: removed a duplicated second ending from the rainy-path observation; the scene remains Candy-only.
- C2-42: removed the earlier, repeated explanation of the student drawings while retaining the later, more detailed discussion of what the drawings can and cannot establish.
- C2-37: made the rehearsal payoff more concrete. Tara's group tests the longer and shorter transitions in context and discovers that each works under different musical conditions. The group keeps a flexible working version; Tara and her group retain authorship.
- C2-15 and C2-32: refined Ajja's dialogue to sound more ordinary and specific, in line with the character voice guide.
- Previous verified corrections remain: C2-45's repeated lesson-photo explanation was trimmed; C2-57's premature duplicated call ending was removed.

No major choice, scene window, cast member, location, flag, schedule, system or Candy responsibility changed. Chapter Two remains the only active story chapter; no Chapter Three or systems work was started. No runtime integration, Android build, APK, device test or timed playthrough is claimed.

---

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
| Two | **Current mechanical scene-body total not claimed** | 40 screenplay-designated main-story units after C2-62 and mainline dialogue consolidation; the screenplay has received further edits since the last inventory. Historical totals are archived, not current. |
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
- This is deliberately separate from Ananya's shared-square layout work in C2-19 and the client-room progression from C2-51 to C2-46. No new client identity, location, system or choice is created.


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
- **C2-59:** the scene's professional decision remains Meera's and the original delivery remains intact. This pass adds the client's brief confirmation that the original set should proceed as agreed; the additional angles remain undecided and unbooked. This gives the boundary a concrete outcome without fixing a new client identity, fee, deadline or contract, and without changing the scene's separation from the shared-space record or C2-61's monsoon essay.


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


## Chapter Two differential route update — 28 December 2026

The prior 48,181-word mechanical scene-body estimate is superseded. After C2-62 and the five-scene unbranched expansion batch, then replacing 28 mainline writer-only response-variation blocks with continuous dialogue, the provisional mechanical scene-body estimate is **47,827 words across 40 screenplay-designated main-story units**. This figure is derived from the previous inventory plus the new scene/body additions and the net change from the variation consolidation; it is not a direct independent recount.

The selected-path differential recount, using the prior parser's seven major choices and callback rules, is **45,416 shortest / 45,493 representative / 45,509 longest words** (about 3 h 09 min / 3 h 10 min / 3 h 10 min at 240 wpm). It assumes all 40 mainline units are attended and the full authored cast is available at C2-01/C2-12. Optional C2-04/C2-13/C2-41, author/continuity notes and legacy recovery alternatives are excluded. This is not a mandatory or typical route, a fresh parser run or measured playtime.

The approved 5–6-hour Chapter Two target remains unmet by approximately **26,584 words** at the shortest differential estimate. The overall eight-hour normal-playthrough target remains unverified. A fresh automated route parser and end-to-end editorial read are still required.


## Chapter Two narrative and selected-path recount update — 28 December 2026

The latest narrative pass adds **5,515 words** to the previous differential route baseline. The updated estimate is **50,931 shortest / 51,008 representative / 51,024 longest words** (approximately **3 h 32 min / 3 h 33 min / 3 h 33 min** at 240 words per minute).

The additions deepen the existing mainline scenes for Ananya (C2-51), Meera (C2-59), Tara (C2-37), Deepa (C2-42), Devika (C2-53), Rohan (C2-58 and C2-26), Ravi (C2-56), and the shared-space trial (canonical C2-12). They do not add player-facing choices, NPCs, locations, schedules, jobs, chores or new systems. The trial expansion is located in the canonical runtime-anchor screenplay section, not the legacy source scene.

This remains a **differential recount**, not an independent fresh parser run or measured playtime. It adds the selected-path body-word delta to the previous 45,416 / 45,493 / 45,509 baseline, preserving the prior seven-choice and callback assumptions. The 40 required screenplay route entries are counted; optional C2-04/C2-13/C2-41, author/continuity notes and legacy recovery alternatives are excluded. The 72,000-word minimum remains about **NaN words** above the shortest estimate. Chapter Two is not complete. Continue with distinct character and family progression, then run an independent route parser and an end-to-end editorial read.


## Chapter Two route-count status — 28 December 2026

The previous 50,931 / 51,008 / 51,024 differential estimate is **withdrawn**. The latest editorial cleanup removed repeated passages from the Meera and Rohan scenes, so the earlier additive calculation is no longer reliable. No replacement route-length number is claimed here. The next count must be produced by an independent parser against the current unified screenplay, selecting one branch at each of the seven major choices, excluding optional/alternate entries and author/continuity notes, and counting only the intended C2-28 afternoon segment. The Chapter Two draft remains in progress; its approved target is 72,000–86,400 player-facing words. Do not use raw document size or optional scenes to claim the target has been met.


## C2-59 client-response addition and route-status correction — 28 December 2026

C2-59 now includes the client's bounded reply: the original delivery proceeds on the agreed terms, while the additional angles remain undecided and no second visit or new commission is booked. This is a concrete consequence of Meera's independent scope decision, not a new contract, fee, deadline, player choice or relationship gate. The route matrix and long-form campaign summary have been updated to match. The campaign route inventory now explicitly treats earlier Chapter Two parser totals as historical; no current selected-path word count or playtime is claimed pending a fresh parser pass against the current screenplay.


## C2-62 protagonist-interest addition — 28 December 2026

The close of C2-62 now briefly shows Candy returning to his room, watching a saved science explainer about gravity assists, getting absorbed in the diagram, and choosing to stop at a natural break. Ajja's brief doorway exchange is affectionate and non-intrusive. This grounds Candy's established interest in science and his tendency to lose track of time in something he actually does, rather than leaving the chapter focused almost entirely on neighbours' projects. It creates no new player choice, activity system, sleep mechanic, household duty or recurring schedule. The route matrix and long-form campaign description have been aligned; current word-count totals remain unclaimed pending a fresh parser pass.


## C2-46 personal-rapport addition — 28 December 2026

After the client-room discussion has reached its natural pause, Ananya asks whether Candy has been thinking about his own room. He mentions that he moves his laptop between the desk and bed and has not settled where everything belongs. Ananya does not offer a design service or prescribe a layout; she suggests he use the room through ordinary evenings before deciding. Their exchange lets her professional insight surface as a personal, lightly teasing conversation, and gives Candy a moment of his own beyond observing the neighbours' projects. It creates no new task, system, client work, relationship gate or required follow-up. The route matrix now records this distinction.


## C2-26 Candy/Rohan shared gaming beat — 28 December 2026

C2-26 now includes a short exchange about Candy having stopped a mobile game he had played for years, recognising that he missed the familiar routine more than the game itself. Rohan relates this to his own tendency to browse a game library without committing to a session. They compare preferences without turning the conversation into a recommendation list or an obligation to play together. This gives their friendship a more reciprocal personal connection and reflects Candy's established gaming history without naming a commercial title or adding a game system, new flag, schedule or required future visit. The route matrix now records the shared-interest beat.


## C2-01/C2-12 presence-gated lead correction — 28 December 2026

The screenplay's earlier neutral-Ananya fallback conflicted with the chapter's attendance rule. Both shared-space anchors now choose a lead only from residents Candy has already met who are actually present. If no eligible resident is present, the scene remains Candy-only; the existing major choice records Candy's private perspective and does not imply he communicated it or changed the residents' next step. Resident dialogue, paired exchanges and post-choice outcomes are omitted on that path. C2-14 now distinguishes a completed Candy-only C2-12 observation from a resident-led discussion, so it cannot claim Candy heard a decision he did not witness. The seven major choice moments remain unchanged.


## C2-14 Arjun sibling-message addition — 28 December 2026

The date-boundary close now includes a short text exchange with Arjun about Candy having stopped a familiar mobile game. Arjun teases him, then gives a simple, non-prescriptive response: Candy does not need to replace the old habit immediately. This brings Candy's older brother into the chapter naturally, supports their established easygoing relationship, and ties the gaming thread back to C2-26 without making Arjun physically present, promising a family visit, or creating a new activity, schedule or obligation. The exchange does not consume another daily period or change the date-boundary structure.


## C2-57 family-call consolidation — 28 December 2026

The family call was tightened to avoid repeating the same reassurance that Candy does not need to report every ordinary day. Amma's invitation to share occasional updates now appears once, while the scene retains its distinct material: Nandini's independent course decision, Amma's own unplanned walk and conversation, and the family's open-ended possibility of a later visit. No visit date, recurring call schedule, player task or new choice is created.


## C2-23 rainy-route scene refinement — 28 December 2026

The rainy-route scene was revised to replace repeated safety/diagnosis caveats with a more natural sequence: a passer-by asks about the water, Candy identifies only the visibly drier route, and the scene follows the weather and ordinary movement around the square. Candy chooses not to turn the moment into a photograph or report. The scene remains Candy-only and creates no technical conclusion, repair, resident agreement or player duty.


## C2-12 resident-presence continuity correction — 28 December 2026

A follow-through audit found that C2-12's lead rule was correct but some opening descriptions and paired exchanges still implicitly placed Ananya, Meera or Devika in the square when they might not be eligible. The scene now gates each resident description and paired exchange on both acquaintance and actual presence, and explicitly keeps household-memory callbacks separate from current attendance. All resident-led discussion and outcomes are omitted when no eligible resident is present; Candy's private choice remains private. No new choice, flag, scene or attendance requirement is added.

## C2-12 lead-priority clarification — 28 December 2026

The scene now states its lead priority explicitly (Ananya, then Meera, then Devika) while retaining the met-and-present eligibility rule. The no-eligible-resident path omits resident-present narration as well as dialogue; it cannot inherit a group discussion or outcome.

## C2-01 full-scene presence correction — 28 December 2026

The C2-01 audit found that its lead rule was correct but some opening descriptions still implied that known residents were physically present. The scene now gates each individual description and all group dialogue on actual presence as well as acquaintance. A no-eligible-resident route omits resident-present narration and remains Candy-only.

## C2-12 trial-language boundary — 28 December 2026

A final wording check found that the phrase "Nobody raises an urgent safety concern" could be read as an informal safety clearance, despite the chapter's repeated distinction between ordinary observation and qualified inspection. C2-12 now records only that no resident asks to stop the temporary trial outright. It explicitly does not claim a safety assessment or professional check. The residents' willingness to continue observing is not treated as certification, repair approval or a permanent decision. No choice, flag, schedule or character outcome changes.

## C2-01/C2-12 response and outcome presence-gating follow-through — 28 December 2026

A second full-scene read found resident-specific dialogue and actions that remained outside the earlier opening/lead presence gates. C2-01 now applies the met-and-present rule to each named response in its major-choice outcomes and to each resident's post-choice action. C2-12 now applies the same rule to its mid-scene named observations, dialogue, note-taking and every character-specific action in all four choice outcomes. The shared outcome summaries also condition each resident's contribution individually. A resident who is absent or not yet known cannot speak, act, or be credited with work in that scene. Generic resident-led narration remains available only when at least one eligible resident is present; the no-eligible-resident path remains entirely Candy-only. Seven major choices and all existing outcome meanings are unchanged.

## C2-12 final named-dialogue follow-through — 28 December 2026

The final dialogue scan found two resident lines immediately following individually gated observations but lacking their own explicit gate. Both are now conditioned on the speaker being known to Candy and actually present. Every named C2-01/C2-12 line and action in the current screenplay is covered by the resident-by-resident rule; pair exchanges require both participants. No story outcome or choice changed.

## C2-14 witnessed-outcome memory correction — 28 December 2026

C2-14's square reflection now keeps each remembered next step inside the outcome Candy actually witnessed. A clear-path choice recalls the residents' intention to examine the route with the bench occupied, not an already completed improvement. The shaded-seat and compare-both outcomes are described as temporary review directions. A private C2-12 observation cannot be mistaken for a resident decision, and missing C2-12 gives Candy no knowledge of the residents' next step. This corrects a possible knowledge leak without changing any choice or resident outcome.



## C2-01 to C2-12 cross-scene knowledge correction — 28 December 2026

The C2-12 opening previously said that the first conversation shaped the later resident discussion based on Candy's C2-01 choice, without distinguishing a resident-led conversation from the Candy-only path. That could let an internal choice made with no eligible resident present influence what the residents later remembered or recorded. The screenplay now carries C2-01's point forward only when an eligible resident was present and actually heard Candy. If C2-01 was Candy-only or missed, the C2-12 trial and notes are explicitly independent resident developments; Candy can observe them but cannot treat them as a response to his private choice. The seven major choices, scene order and resident outcomes are unchanged. No new flag, NPC, schedule or runtime behavior is proposed; the route/knowledge matrix and campaign inventory record the same boundary.


## C2-12 optional-scene collision note — 28 December 2026

The route audit confirms that the optional `c2-kabir-bridge` / legacy C2-07 Shetty-home callback is available on Saturday afternoons from week three onward, overlapping the C2-12 mainline square review on Saturday 27 June afternoon. C2-12 must retain the period; the optional callback cannot displace or suppress it. Keep the callback missable unless a separate schedule-valid window is verified. This is a production/scheduling constraint, not a new scene, move, runtime change or mandatory second visit.


## C2-37 Tara collaborative-authorship expansion — 28 December 2026

Added a distinct beat to Tara's post-trial conversation: she recognises that the group can reveal musical possibilities she cannot hear alone, and that a first version is a clear starting point rather than a finished answer. She keeps responsibility for communicating the idea clearly while listening to how the others play it. This deepens her existing collaboration arc without introducing new named NPCs, a new rehearsal event, a player choice, flag, schedule, system or Candy obligation. Tara and Isha remain friendship-only.


## C2-24 child-led play expansion — 28 December 2026

Added a short, child-led moment in which a younger child asks to join an existing game at a slower pace. The children negotiate a walking version while keeping their disagreement about the rules and scoring. The addition gives the after-school scene a distinct social beat beyond observing movement through the square. It does not turn the children into a representative group, ask them to decide the layout, name an NPC, add a persistent relationship/flag, or create a Candy task. Existing schedule and story boundaries remain intact.


## Route-count checkpoint — 28 December 2026

The exact-head Verify #2614 passed on `c425391b46972dc06173694b22ca9ebc481ee516`. Parser totals are 54,793 shortest / 54,831 representative / 54,916 longest player-facing words under full-attendance/full-cast selected-path assumptions. This is a route estimate, not runtime evidence. The lower target remains 72,000 words, leaving 17,207 words on the shortest path. Further additions should deepen distinct existing character/family arcs rather than repeat established beats or introduce new obligations.


## C2-54 Kavya craft expansion — 28 December 2026

C2-54 now distinguishes Kavya's judgement as a baker from the already-established batch-size and customer-promise decisions. She checks the centre and underside of a bake, notices how the oven's retained heat changes the finish, and recalls keeping a tray for household use rather than selling a result she did not consider right. The point is craft judgement, not perfection or a new menu item. No new product, customer identity, business system, schedule, player task or Candy responsibility is introduced. Exact-head verification is pending on screenplay commit `dc3ba7732e9d9946c4c355a708eff513c6243d88` (Verify #2619).


## C2-54 craft expansion and route verification — 28 December 2026

C2-54 adds a distinct craft beat to Kavya's existing bakery scene: she checks the centre and underside of a bake, notices the oven's retained heat, and recalls keeping a tray for household use when the texture was not right. This complements, rather than repeats, her existing decisions about batch size, timing and customer promises. No product, named customer, business system, schedule, player task or Candy responsibility is added.

Verify #2619 passed on exact screenplay commit `dc3ba7732e9d9946c4c355a708eff513c6243d88`. Its route parser reports **55,159 shortest / 55,197 representative / 55,282 longest** player-facing words under full-attendance/full-cast selected-path assumptions. The shortest route remains 16,841 words below the 72,000-word minimum. Verify #2622 passed on the later documentation head `337a60b45e1f0398b4366b8ecac45a4064aa8e09`; story/relationship validation and type-check/build both passed. This is not runtime evidence.


## C2-48 rehearsal-scene consolidation — 28 December 2026

A full read of C2-48 found that the rehearsal problem, the group's different listening priorities and Tara's decision to bring both versions were each explained twice. The scene is now one continuous progression: Candy briefly tests the recordings as an outside listener; Tara recognises that she had been treating feedback as a competition; and she chooses one clear question for the next rehearsal. This restores pace while retaining Tara's creative ownership, her competitive spark and the later C2-37 payoff. No player choice, flag, cast member, location, schedule or system was added. The earlier 396-word expansion note is superseded; the current route count must be recalculated from the revised screenplay.


## Chapter Two route recount after C2-48 consolidation — 28 December 2026

A fresh application of the current selected-path counter to the consolidated master screenplay gives **55,375 shortest / 55,413 representative / 55,498 longest words** across 40 required entries and seven major choices. It includes C2-62 and the revised C2-48, counts C2-28 afternoon only, and excludes C2-41/C2-63, first-meeting recovery alternatives, author/continuity notes and everyday-activity outcomes. The full-attendance/full-cast assumptions remain; these are selected-path text estimates, not a typical route or measured runtime. The shortest estimate remains 16,625 words below the 72,000-word lower target.


## Chapter Two choice-payoff callbacks — 28 December 2026

C2-43 now has an attended-only callback in C2-22. Isha's notice reflects the exact wording emphasis Candy and Devika selected: exception visibility, separating the temporary trial from future maintenance, concise but complete wording, or a task-based idea kept strictly for a possible later discussion. If C2-43 was missed, the notice remains self-contained.

C2-47 now has an attended-only callback in C2-14. Candy's closing reflection follows Meera's actual response to the third print: private retention, a tested but rejected crop, a natural-opportunity-only permission question, or waiting on the sequence while retaining the possibility of a smaller selection. If C2-47 was missed, no specific decision is attributed to Meera.

These are payoff and continuity improvements to two of the seven existing major choices. They add no new choice, flag, NPC, location, schedule, consent status, publication commitment or Candy responsibility. The route counter and its test now select each callback using the matching C2-43/C2-47 branch index; the selected-path count must be refreshed against the exact current screenplay.


## Chapter Two first-meeting recovery audit — 28 December 2026

A chapter-order check against the existing household first-meeting events found four screenplay scenes where a player could miss the optional/earlier introduction and then reach the mainline scene without a natural recovery. C2-20 now introduces Kabir if C2-07 was missed and Kiran if C2-44 was missed; C2-42 introduces Deepa using the existing `met-deepa-shetty` memory; C2-44 introduces Kiran using the existing `met-kiran-shetty` memory; C2-45 introduces only the unfamiliar Nayak parent(s). C2-58 does not count as an introduction to Kavitha or Sandeep because they are not present there.

The route counter now skips the complete conditional first-meeting recovery paragraph, rather than removing only its label and accidentally counting the recovery dialogue as if it appeared on a full-attendance route. No new choice, NPC, location, route flag or gameplay system was added.


## Kabir first-meeting / C2-07 bridge correction — 28 December 2026

The schedule audit corrected a misleading label in the recovery matrix: C2-07 / `c2-kabir-bridge` is a later optional callback available from week three onward, after Kabir's first meeting. It is not the first meeting. The earlier Saturday-afternoon first-meeting event is separate; if missed, the required C2-20 screenplay scene introduces Kabir. C2-20 must remain reachable as a mainline recovery, while C2-07 remains optional and must not suppress C2-12's Saturday 27 June afternoon review.


## Verified Chapter Two route count — 28 December 2026

Verify game run **#2681** passed on screenplay/parser commit `2f4a831ea95f8ed1fd7352cd915cd1b4f8c7523e`. The route counter reports **55,461 shortest / 55,516 representative / 55,600 longest** player-facing words across 40 required entries and seven major choices. The count includes C2-62, the consolidated C2-48 scene and the attended-only C2-28/C2-43/C2-47 callbacks; it excludes C2-41/C2-63, complete first-meeting recovery paragraphs, author/continuity notes and everyday-activity outcomes. Full attendance/full cast are assumed. This is not a typical route or measured runtime. The shortest path remains 16,539 words below the 72,000-word minimum.


## C2-60 mother-daughter progression — 28 December 2026

C2-60 now includes Deepa, who is scheduled at Shetty home on Saturday morning. She gives Isha a non-designer first impression of the independent coursework and then leaves the decision with Isha. This replaces the unnamed classmate preview message with an existing household relationship and gives Deepa a second, family-facing dimension beyond C2-42. If C2-42 was missed, C2-60 can supply Deepa's first-meeting recovery using the existing `met-deepa-shetty` memory. No new NPC, choice, flag, deadline or academic outcome is introduced.


## Deepa's school-administrator role — C2-42 — 28 December 2026

C2-42 now grounds Deepa's school work in her established role as a school administrator rather than implying that she is the classroom teacher. The student drawings come from a teacher-led classroom exercise and reach Deepa through the school office. She checks the permission sheet before allowing any work to be used outside the class, and the parent notice can proceed without the image while permission is confirmed. Deepa's square perspective remains her own observation; the children's drawings are neither a public survey nor a vote. No new named NPC, school location, event or task is created.


## Chapter Two local voice and Isha–Tara friendship pass — 28 December 2026

A light Kannada-English code-switching pass adds short, situational phrases across the fourteen-day chapter, with speakers varying naturally rather than using a fixed catchphrase. The phrases remain inside existing dialogue and do not change meaning, choices or relationship state.

C2-60 now includes a brief text exchange between Isha and Tara about their separate creative work: Isha is testing the visual pause in her college page, while Tara is trying not to fill every pause in her music arrangement. It shows their established friendship without making them collaborators on a new project, adding a schedule, creating a task or introducing romance. Isha retains ownership of her coursework.


## Latest Chapter Two selected-path recount — 28 December 2026

Verify game run **#2770** passed on PR head `cb858ee2083dc9a4aab7bdcedbdece762091ad8e`: story/relationship validation, **703/703 tests**, TypeScript and Vite production build passed. The corrected route counter reports **55,757 shortest / 55,811 representative / 55,918 longest player-facing words** across 40 required mainline entries and seven major choices. A separate hand-written recount independently matched all three totals. The counter jointly matches C2-01/C2-12, C2-12/C2-14, C2-28/C2-14, C2-43/C2-22, C2-47/C2-14 and C2-58/C2-26 choice/callback paths; C2-60 is independent. It assumes all three eligible residents are known/present at C2-01/C2-12, so Ananya leads both, and includes one C2-57 prologue-motivation callback when its flag exists. It excludes C2-04/C2-13/C2-41/C2-63, C2-28 morning, the C2-12 author-facing household-memory catalogue, first-meeting recovery alternatives, author/continuity notes and non-player-facing branch labels. The parser audit confirms **14 first-meeting recovery blocks / 795 author-only words** and **one household-memory catalogue / 40 author-only words** excluded. The representative figure is the lower median-length branch per matched choice group, not a typical route. The shortest path remains **16,243 words below** the 72,000-word minimum.

The raw screenplay file contains **82,478 words across 42 top-level C2 sections**, including all branches, optional material and author-facing text; it is not a route count. The latest narrative pass corrected C2-46's client-room continuity, grounded Deepa's school-administrator role in C2-42, added situational Kannada-English code-switching across the chapter, and showed Isha and Tara's established friendship in C2-60. The seven major choices, existing route gates and resident ownership remain unchanged. Chapter Two is still the only active chapter; do not start Chapter Three.

## Chapter Two — resident dialogue, family texture and scene consolidation — 28 December 2026

- **C2-01:** The post-choice resident discussion now gives Ananya, Meera and Devika distinct practical follow-through: sketch comparison, observation of the occupied route and wording that keeps a temporary trial separate from a decision. Every named action and line is gated by the resident being known to Candy and actually present. The sketchbook reference was corrected after the expansion.
- **C2-12:** The four existing major-choice outcomes now carry more specific resident-owned next steps: checking the occupied route, retaining shade while keeping the path clear, comparing both layouts from consistent viewpoints, or allowing residents to continue without Candy's input. Devika's additional wording note is also presence-gated. No extra choice or permanent layout decision is introduced.
- **C2-19:** Added a brief family-life detail: Ananya's husband's work-travel return time changes, so the household keeps weekend plans flexible rather than promising the children a fixed arrangement. Candy is not asked to solve or organise anything.
- **C2-45:** Added a small Nayak-family scheduling exchange after Tara asks about a lift following her next rehearsal. Kavitha and Sandeep check what their own work allows and leave the final transport preference open to Tara; no fixed promise or new recurring schedule is created.
- **C2-51:** Removed a repeated second round of questions about the client's room, preferred sample and whether colour can create space. The scene retains the original brief, practical diagnosis and next-visit purpose without restating the same lesson.
- **C2-54:** Added a monsoon interruption at Kavya's bakery. She adjusts the dough's timing based on what she observes, keeps the entrance clear and does not promise a customer an exact wait or weather outcome. This is a craft-and-customer moment, not a stock system or player task.
- No new named NPC, location, player choice, flag, schedule, job, chore, system or Candy responsibility was added. The seven major choices and existing route/knowledge gates remain unchanged. Exact-head verification for the latest screenplay edits is pending.

## Meera first-meeting recovery chain — 28 December 2026

C2-17 remains the first public recovery for Meera. If Candy misses it and remains unfamiliar with her, C2-61's Wednesday-evening home visit is skipped rather than implying an unearned invitation or prior relationship. C2-59 now supplies the next public-path recovery on Wednesday 24 June, using the existing `met-meera` flag and first-meeting memory. If C2-59 is also missed, C2-47 retains the next recovery, followed by the optional C2-28 morning as a later fallback. If Candy has already met Meera, C2-61 remains available on its established home schedule. No new NPC, route flag, location or scene is introduced.

## Meera's C2-17 invitation to the personal photo essay — 28 December 2026

C2-17 now ends with a casual invitation for Candy to stop by Meera's home later that evening and see the separate personal monsoon photo essay she is sorting. This establishes a natural reason for the C2-61 home visit without merging the essay with the shared-square record or freelance client work. The invitation is open, not an appointment or a player obligation. If Candy has not met Meera, C2-61 remains skipped; C2-59 is the next public recovery. No new flag or scene is added.

## Verified Chapter Two selected-path count after Meera invitation — 28 December 2026

Verify game run **#2808** passed on route-bearing screenplay commit `b40ef022132485af84f9d2ae258ce4d4c973d1b1`: story/relationship validation passed, **707/707 tests passed**, TypeScript check passed and Vite production build passed. The route counter reports **56,951 shortest / 57,012 representative / 57,139 longest player-facing words** across 40 required mainline entries and seven major choices. It excludes **15 first-meeting recovery blocks / 866 author-only words** and **one household-memory catalogue / 40 author-only words**. The full-attendance/full-cast selected-path estimate is not a typical route or measured runtime. At 240 WPM, the shortest estimate is about **3 h 57 min**, still **15,049 words below** the 72,000-word minimum. The raw screenplay file contains **84,181 words across 42 top-level C2 sections**, including branches, optional material and author-facing text; it is not a route count. The count includes C2-17's new personal-photo-essay invitation and is the latest verified player-facing route estimate.


## C2-42 and C2-57 repetition pass — 28 December 2026

- C2-42's early child-drawing example and first consent explanation repeated the later, fuller account of the classroom exercise. Removed the early duplicate; retained the detailed discussion of the children's different ideas about waiting, play and open space, plus Deepa's clear permission boundary.
- Removed one repeated sentence in C2-42 that restated Deepa's boundary around offering a plant without accepting ongoing maintenance.
- C2-57 repeated the cupboard/fan exchange after already having completed it earlier in the same call. Removed the second version and its repeated call-stage housekeeping; the first exchange and the later emotional conversation about missing family remain.
- C2-46 was checked against the current scene, route matrix and consolidation audit: it is Ananya's client-room follow-through from C2-51, followed by a brief personal exchange about Candy's own room. It is not a shared-square scene and creates no design task or flag. No relabelling was needed in the current matrix/audit references.
- No choice, scene window, cast member, location, flag, schedule, system or Candy responsibility changed. Route recount and exact-head verification are pending.


## C2-54 bakery-craft repetition pass — 28 December 2026

- Removed a second general explanation of Kavya's sales notes and uncertain demand; the earlier customer interaction and smaller-batch decision already establish that point.
- Combined two descriptions of the same bun inspection into one action beat while retaining Kavya's own quality check and the line about the next batch needing slightly less time.
- Removed a repeated explanation of how the timer cannot determine dough readiness; retained the rain-specific observation, the one-change-at-a-time principle and the customer's choice to wait or leave.
- Removed a second summary of the smaller-batch decision before the rain interruption. The scene still contains its four distinct beats: demand uncertainty, a customer boundary, baking judgement and a monsoon adjustment.
- No choice, scene window, cast, location, flag, schedule, system or Candy responsibility changed. Recount and exact-head verification remain pending.


## C2-46 Ananya client-room repetition pass — 28 December 2026

- Removed 356 characters of repeated explanation about client requests, diagnosis and the need to test a furniture arrangement before ordering replacements.
- Preserved Ananya's concrete room-use diagnosis, two reversible layouts, the client's independent adjustment, the newly noticed lighting issue and the distinction between Ananya's professional work and Candy's brief personal reflection about his own room.
- No choice, cast, location, scene window, flag, schedule, system or Candy responsibility changed. Exact-head verification and route recount are pending.


## C2-46 to C2-14 client-room callback — 28 December 2026

- Added a conditional closing callback for players who attended Ananya's C2-46 client-room follow-up. Candy remembers the client's own reversible chair adjustment, the improved route and the unresolved lighting question without implying the room or commission is finished.
- The callback appears only when the corresponding scene-attendance state is recorded. It does not imply Candy attended C2-46 on a missed route, and it preserves the client's ownership of the room and Ananya's professional boundary.
- Updated the route matrix's C2-14 close note. No new choice, flag, schedule, NPC, location, task or system was introduced; runtime integration remains subject to the existing scene-attendance callback model.


## C2-42 plant/garden repetition trim — 28 December 2026

- Removed a repeated question-and-answer about whether the square needs a garden. Deepa had already explained that more plants could narrow the route and create care obligations; the later passage now moves directly into her distinct point about caring for plants at home versus offering one to a shared space.
- Preserved her conditional offer, the children's waiting/play distinction, and the school permission boundary. No new plant donation, maintenance promise or resident responsibility is implied.
- No choice, cast, location, schedule, flag, task or system changed. Exact-head verification and route recount are pending.


## C2-59 freelance-scope repetition pass — 28 December 2026

- Removed 1,165 characters of repeated explanation after the client accepted Meera's original delivery plan. The scene now establishes the scope distinction once, preserves her concern about losing future work, and moves into the separate personal-photography thread without restating the same fee/time boundary.
- Preserved the original delivery, the client's reply, Meera's ownership of the decision and the distinction between commissioned photography and her personal monsoon essay.
- No choice, cast, location, scene window, flag, schedule, system or Candy responsibility changed. Screenplay commit: `064cb407c6623b13315dda71213c93ba57d29f98`. Exact-head verification and route recount are pending.


## C2-21 evidence-summary trim — 28 December 2026

- Removed 279 characters of repeated description of the paving photograph and the already-stated limit of what it can establish. Also removed a duplicate phone-down transition before Kiran's distinct consultancy example.
- Preserved the actual report, Kiran's boundary, the consultancy example and the callback to C2-44. No story, route, choice, flag, schedule, cast or runtime contract changed.
- Screenplay commit: `be728f3714f10808c30553c4fe3c6a87a5fd7ac3`. The immediately preceding exact-head validation passed at `62b74c2`; the new edit awaits its own exact-head check and route recount.


## C2-57 family-call consolidation — 28 December 2026

- Removed 598 characters of repeated explanation around Nandini's course decision and the family-home responsibility boundary. Her independent decision process, sample-lesson check, and Amma's explicit reassurance that Candy is not expected to take charge of the grandparents' house remain.
- Preserved the family call's emotional progression, the small household memories, Nandini's independent plans, and Candy's ability to say he misses home without ending his stay.
- No choice, cast, location, schedule, flag, route or runtime contract changed. Screenplay commit: `10f79ddf0aeb2ad049841048880db8decce6e172`. Exact-head validation pending.


## C2-46 second repetition trim — 28 December 2026

- Removed a further 729 characters of repeated room-diagnosis explanation: the same chair/lamp obstruction, the client's initial "crowded" description, and the reversible-layout sketch were already established in C2-51 or restated elsewhere in C2-46.
- Preserved the new development: the client independently tries the chair adjustment, the route improves, the lamp/corner becomes a separate lighting question, and Ananya leaves the next decision with the people who use the room. The later personal exchange about Candy's own room remains intact.
- No choice, cast, location, scene window, flag, schedule, system or Candy responsibility changed. Screenplay commit: `8f0d660e7c57bf9935f477a97cb28e8943a1f696`. Exact-head verification and route recount pending.


## C2-52 Corner Café repetition trim — 28 December 2026

- Removed 794 characters of repeated summary after Nikhil's sweet-tea exchange and repeated explanation of how he gives quiet customers space. The dialogue and observed behaviour now carry those points without a second narrator explanation.
- Preserved the customer's choice not to request a remake, Nikhil's clarification of sweetness versus strength, his refusal to promise an unstated preference, the window-table sequence and Candy's first-visit familiarity beat.
- No choice, cast, location, scene window, flag, schedule, system or Candy responsibility changed. Screenplay commit: `ac448279ce967fa003bd27c6dc518ff6f176e8b6`. Exact-head verification and route recount pending.


## C2-63 optional-scene window correction — 28 December 2026

- Replaced the unsuitable Friday 26 June evening candidate, which competes with C2-21's one-event evening period, with Monday 22 June evening at Meera's home. The date is inside her established Monday/Wednesday/Friday home schedule and has no required mainline scene in that period.
- The scene remains optional and screenplay-only. It may use the slot only when Meera's higher-priority existing arc and legacy C2-05 counterpart do not occupy it; otherwise it is skipped rather than displacing established content. No runtime event, schedule, flag or route-count inclusion was added.
- Screenplay commit: `5ebe5a595d9f2f1df88caf78c6be624868c1c627`. Exact-head verification and route recount pending.


## C2-29 repeated-observation consolidation — 28 December 2026

- Removed 1,047 characters that repeated the same point about the tree-side shade, people pausing without using the bench, and the low wall as an alternative stopping place.
- Preserved the distinct encounter at the tree, Candy shifting his own viewpoint to test the route, the drawing-versus-lived-use observation, his habitual phone-checking pause, and the uncertainty about whether the bench should move.
- This is the chronological follow-through after C2-15, not an expansion: it adds no new character, event, choice, location, schedule, flag or task. Screenplay commit: `387b1dfee7cde075fab347c3aee7a7bea4de7eb2`. Exact-head verification and route recount pending.


## C2-25 absence/consent repetition consolidation — 28 December 2026

- Consolidated 1,240 characters of repeated explanation around Kavitha and Sandeep's absence from the discussion. Their note itself already says it is neither approval nor opposition; the scene now states the implication once and moves on to the passer-by's practical questions.
- Preserved the blank review-date status, unsettled contact route, absence of a coordinator, ordinary neighbour-to-neighbour follow-up, and Candy's boundary against becoming the trial's messenger.
- No choice, cast, location, schedule, flag, route or system changed. Screenplay commit: `47808a7d1569e791ea1b930387e690ed910d776e`. Exact-head verification and route recount pending.


## C2-63 schedule correction — no valid Chapter Two slot — 28 December 2026

- Corrected the earlier Monday 22 June suggestion after the full chronological schedule check exposed C2-44 at Shetty home in that same evening period. The other Monday/Wednesday/Friday Meera-home evenings are also occupied by required mainline scenes: C2-29 (15 June), C2-61 (17 June), C2-48 (19 June), C2-20 (24 June) and C2-21 (26 June).
- C2-63 therefore has no approved Chapter Two window. It remains optional, screenplay-only, unscheduled and excluded from the 40-entry route count until a genuinely free future period is identified. Do not displace a mainline scene, higher-priority Meera arc or legacy C2-05.
- No runtime event, schedule, flag or route gate changed. Screenplay commit: `1f8bad82388f56cb712ba92d4bf13b42f6ee4941`; route-matrix commit: `7f918f0da0ff5226e1834985de406c942a63b545`. Exact-head verification and route recount pending.


## Batch verification — 28 December 2026

Verify game **#2943 passed** on screenplay commit `47808a7d1569e791ea1b930387e690ed910d776e`: story/relationship validation, **732/732 tests**, TypeScript and Vite production build passed. Parser output: **52,859 / 52,920 / 53,047** shortest/representative/longest across 40 required entries and seven major choices; exclusions are 15 first-meeting recovery blocks / 866 words, one household-memory catalogue / 40 words, and the C2-22 presence fallback / 340 words. Optional C2-41/C2-63 and author/continuity text are excluded. The later C2-63 schedule wording correction is optional-only and does not affect this count; Verify #2947 on the latest handoff head remains in progress.

Total repetition removed in this batch: **3,810 characters** across C2-29 (1,047), C2-25 (1,240), C2-46 (729) and C2-52 (794). No player choice, cast, location, schedule, flag, task or system was added. C2-63 remains optional and unscheduled because all remaining Meera home evenings are occupied by required mainline scenes.


## C2-23 / C2-24 weather and after-school repetition pass — 28 December 2026

- Consolidated **2,340 characters** across two adjacent scenes. C2-23 now avoids restating the passer-by's choice after it has happened and trims the second explanation of why a photograph cannot preserve the lived moment; it keeps the rain/wet-route observation, ordinary exchange, changing water, distinction between layout and drainage diagnosis, and Candy's decision not to turn every observation into evidence.
- C2-24 now removes a redundant beat between the children's first route adjustment and the smaller child's arrival, combines two overlapping reflections on the game, and replaces repeated bench/parcel/shoelace observations with a short continuation of the smaller child's walking-pace participation. The children retain their disagreement, agency and imperfect compromise; no child is made a representative or asked to decide the layout.
- No choice, cast, location, schedule, flag, task, route gate or system changed. Screenplay commits: `cea1311df30e15a3bff8b2cc646dd936e5ee1f38` and `f1cdd8d9e06c22479b97ede677f4b300f5afef85`. Exact-head verification and route recount pending.

## Consolidated repetition total — current editorial batch

- C2-29: 1,047 characters.
- C2-25: 1,240 characters.
- C2-46: 729 characters.
- C2-52: 794 characters.
- C2-23 / C2-24: 2,340 characters.
- **Total: 6,150 characters** removed from six scenes, without changing route structure or adding new gameplay obligations.


## C2-26 Rohan scene consolidation — 28 December 2026

- Removed **994 characters** of repeated reflection about not organising another group night and the relationship between gaming routines and obligation.
- Preserved the four C2-58 conditional callbacks, Rohan's invitation history, the short competitive and co-operative play beats, his choice to let Candy learn without hovering, his independent interest in a slower solo game, Candy's reflection that he misses routine more than the mobile game, and the low-pressure invitation at the door.
- No new event, choice, relationship milestone, schedule, flag or task. Screenplay commit: `4816d6abf2121f82cec4d2015d71a338ef35da53`. Exact-head verification and route recount pending.

## Consolidated repetition total — current editorial batch

- C2-29: 1,047 characters; C2-25: 1,240; C2-46: 729; C2-52: 794; C2-23/C2-24: 2,340; C2-26: 994.
- **Total: 7,144 characters** removed across seven scenes.


## C2-36 / C2-37 Friday-to-Saturday continuity pass — 28 December 2026

- C2-36: removed **1,641 characters** of repeated explanations around a passer-by's comment, the limitations of an empty drawing, and the trial not being a performance/report. Preserved the passer-by's shade/route concern, Candy's own sit/stand/bag test, the distinction between a reference mark and a fixed bench position, and the low-pressure intention to notice the next day's use without accepting responsibility.
- C2-37: removed **650 characters** of repeated framing around Tara not advising the residents, the emotional difficulty of accepting a group edit, and the decision to wait for the next rehearsal before privately revising again. Preserved her specific musical transition experiment, both C2-48 callback paths, the collaborative arrangement, her ownership of the next rehearsal and the boundary between her music group and the neighbourhood trial.
- No choices, cast, locations, schedules, flags, route gates, tasks or systems changed. Screenplay commits: `329a1d8b121b995de9fb265f60cda4823dce41ec` and `5cce8343d96d027f8126507f2e37eafbe029c5c8`. Exact-head verification and route recount pending.

## Consolidated repetition total — current editorial batch

- C2-29: 1,047; C2-25: 1,240; C2-46: 729; C2-52: 794; C2-23/C2-24: 2,340; C2-26: 994; C2-36: 1,641; C2-37: 650.
- **Total: 9,435 characters** removed across nine scenes.


## Sunday 28 June: C2-28 / C2-32 consolidation — 28 December 2026

- C2-28: removed **1,251 characters** of duplicate busy-hour observations. Kept the independent morning/afternoon segments, Meera-present and Candy-only variants, missed-morning recovery, noticeboard context, the passer-by's shade-versus-clear-route perspective, the umbrella/child use of the open patch, all four major choice outcomes and the drainage/maintenance boundary. Repeated opposing-direction pass and recap paragraphs were removed where the same evidence was already established.
- C2-32: removed **1,431 net characters** while preserving the seat/tray interaction, Ajja/Ajji's comfortable disagreement, Candy's welcome without family-time obligation, their distinct recollections of the bus journey, their different travel preferences, and the warm radio ending. Consolidation retained the dialogue beats as separate speaker turns.
- No player choices, cast, locations, schedules, route gates, flags, tasks or systems changed. Screenplay commits: `5edb1a7b001cae2b8011822691d8ba636bf71f95`, `b70ab0cf1e77460523a1e0e34576fcf54e0b779f`, and dialogue-format correction `e9b188236c4b956740addaaf0622f4608d27cd54`. Exact-head verification and route recount pending.

## Consolidated repetition total — current editorial batch

- C2-29: 1,047; C2-25: 1,240; C2-46: 729; C2-52: 794; C2-23/C2-24: 2,340; C2-26: 994; C2-36: 1,641; C2-37: 650; C2-28: 1,251; C2-32: 1,431.
- **Total: 12,117 characters** removed across eleven scenes/scene entries.


## Latest route-bearing verification — 28 December 2026

- Verify game **#2962 passed** on commit `ebf2bee28fee0b5dbecc5db9e26ce1da5d23ede6`, which includes screenplay head `e9b188236c4b956740addaaf0622f4608d27cd54`: story/relationship validation, **736/736 tests**, TypeScript and Vite production build passed.
- Route parser: **51,823 shortest / 51,884 representative / 52,011 longest** across 40 required entries and seven major choices. Exclusions: 15 first-meeting recovery blocks / 866 words; one household-memory catalogue / 40 words; C2-22 presence fallback / 340 words; optional C2-41/C2-63 and author/continuity text. Full-attendance/full-cast selected-path estimate, not measured playtime. At 240 WPM the shortest is about 3 h 36 min, still 20,177 words below the 72,000-word lower target.
- Repetition consolidated across eleven scenes/entries: **12,117 characters**. The route structure and seven major choices are unchanged.


## C2-14 closing reflection audit — 28 December 2026

- Tightened the opening date-boundary paragraph by removing a repeated statement that the neighbourhood had not changed overnight; the concrete two-week observations remain.
- Consolidated the two closing reflections that separately stated that conversations need not become lessons and that unresolved matters do not make the week unfinished. The scene still preserves the independent continuation of the square, bakery, Ajja's walks, Nandini's course, Meera's photography and Devika's work.
- Replaced the final repeated calendar/date transition with a quieter house-and-morning beat before Arjun's message. The sibling exchange and its personal payoff remain unchanged.
- Preserved all C2-12 and C2-28 outcome callbacks, the C2-47 consent-choice callback, the C2-46 Ananya client-room callback, all attendance/knowledge conditions, the single closing acknowledgement and the no-relationship-award boundary.
- No new choice, cast, location, schedule, flag, task, system or Candy responsibility. Screenplay commit: `bc876a44043adaa83b9dd68a76e79417b40f3eb5`. Exact-head verification and route recount are pending; the previous 51,823 / 51,884 / 52,011 count is not current after this edit.


## C2-53 Devika personal-evening expansion — 28 December 2026

- Added a short, character-led exchange around Devika's paperback and her preference for reading without turning leisure into another deadline. The beat follows her decision to stop reviewing the client's draft and gives her evening a distinct personal texture beyond the existing balcony-plant exchange.
- Preserved Devika's dry humour, her independent decision to acknowledge the client and review the document the next morning, and Candy's role as a guest. The client remains unnamed; no new work obligation, backstory, choice, flag, relationship milestone or schedule was introduced.
- Screenplay commit: `8faa98c944b2173285a924b080ae467c563c7bf8`. Exact-head verification and route recount are pending.


## C2-26 Rohan independent-interest expansion — 28 December 2026

- Added a short shared viewing/play beat around the slower solo game Rohan had already kept separate from group-night options. The new interaction shows what he enjoys about optional exploration and a game he can return to at his own pace, rather than repeating the earlier hosting-anxiety discussion.
- Preserved the existing C2-58 invitation callbacks, shared competitive/co-operative rounds, Rohan's low-pressure invitation and Candy's later reflection about routine. No game title, new NPC, group event, schedule, choice, flag or recurring play obligation was added.
- Screenplay commit: `75875bf27dbcec8378641b4aeb70cebbd4865a83`. Exact-head verification and route recount are pending.


## C2-48 Tara's personal connection to music — 28 December 2026

- Added a distinct personal beat after Tara writes the one question she wants the group to test. She briefly returns to the musical phrase itself and explains that she joined because she enjoys playing with others, not only correcting an arrangement.
- This adds a positive side to her competitive perfectionism without repeating C2-37's later account of the group's actual transition test. Tara still owns the next rehearsal; no final arrangement, group attendance, new choice, flag or schedule is established.
- Screenplay commit: `3eff89c727e1c653e68ce1f9ddc3a95db6dbb519`. Exact-head verification and route recount are pending.


## Selected-path estimate after C2-14 / C2-53 / C2-26 / C2-48 prose changes — 28 December 2026

The verified #2962 baseline was 51,823 / 51,884 / 52,011 shortest/representative/longest. The four subsequent screenplay edits changed only common player-facing prose; no branch groups, selected choices, callbacks or route gates changed. Using the parser's exact Unicode word-token pattern, the net delta is +758 words, yielding **52,581 / 52,642 / 52,769**. Shortest remains **19,419 words below** the 72,000-word floor. This arithmetic update is not an exact-head CI run or measured playtime; a full workflow run remains pending.


## C2-46 and C2-29 character-led additions — 28 December 2026

- C2-46: Added a brief offscreen exchange with one of Ananya's children about the already-established school-model bridge. This gives Ananya a domestic moment distinct from her client work.
- C2-29: Added a short return-home beat in which Candy follows a technology question on his laptop and loses track of time. This makes his established computer/technology interests visible in his own daily life rather than only through dialogue about them.
- Neither addition creates a new NPC, choice, flag, schedule, activity system or Candy responsibility. Both are player-facing common prose.
- Exact parser-token deltas: C2-46 +81 words; C2-29 +114 words. Combined with the prior +758-word arithmetic update, the estimated route is 52,776 / 52,837 / 52,964. This arithmetic estimate is not a fresh parser run or measured playtime. Exact-head CI is pending on screenplay commit `d586f45d9fe455ea6e0788818d88575a8818100a`.


## C2-46 continuity and callback-gate audit — 28 December 2026

- Rechecked the complete C2-46 scene against its timeline entry, character-arc note and C2-14 close. C2-46 is Ananya's client-room follow-through from C2-51, not a shared-square design scene. The same scene includes a brief offscreen call about one child's paper-bridge school project and then the personal exchange about Candy's own room.
- The C2-14 client-room memory is now explicitly marked as an attendance-gated callback: display only when Candy attended C2-46; omit it on missed-scene routes. This aligns the screenplay with the route matrix and prevents the close from implying knowledge Candy did not acquire.
- No new named NPC, route flag, choice, schedule, location, system, professional obligation or romance milestone is created. The callback uses the existing scene-attendance state; no new state is required.
- The route-count script's author-marker list was updated so the author-only gate is excluded from player-facing word totals while the callback prose remains countable on the full-attendance route. A fresh parser execution is still required before publishing any updated route count.


## C2-29 cast and location reconciliation — 28 December 2026

The C2-29 square observation remains Candy-only. Its return-home coda now includes Ajji in the grandparents' home, so the screenplay cast note and route matrix explicitly distinguish the two portions. The matrix no longer lists the entire C2-29 entry as a Candy-only observation. A regression assertion checks that this distinction remains visible in the screenplay and matrix.


## C2-16 route conversation consolidation — 28 December 2026

- Tightened Basavaraj's Tuesday-morning tea-stall scene by removing repeated explanations of the same route-choice principle while preserving both contrasting customer needs, his practical driving perspective, Candy's attempt to give directions to the grandparents' house, and the optional receipt sketch.
- Kept the scene's outcome non-gating: the keepsake is optional and no destination is unlocked or blocked. Basavaraj remains available only in the established Tuesday-morning window.
- No cast, location, choice, schedule, flag, task, system or route prerequisite changed. Exact-head tests and route recount are pending.


## C2-20 Kabir model-town repetition consolidation — 28 December 2026

- Consolidated repeated attempts and explanations around the bus turn, open patch and model-versus-real-road distinction.
- Preserved the distinct story progression: Kabir tests the bus with the tree and bend, introduces a paper pedestrian, protects room for both movement and walking, distinguishes a deliberately blank patch from an unfinished road, and leaves a possible new building unattached.
- Kiran continues to ask questions without taking over; Kabir retains full ownership. First-meeting recovery for Kabir/Kiran and the Wednesday-evening window remain unchanged.
- No choice, cast, location, schedule, flag, task, system, route gate or real-world safety conclusion was added. Exact-head tests and route recount pending.


## C2-26 transition repetition trim — 28 December 2026

Removed the immediately repeated statement that Candy and Rohan do not turn the evening into another group-night plan. The preceding sentence already carries that beat. The solo-game exploration, Candy's reflection on leaving a habitual mobile game, the invitation boundary and the optional future play remain unchanged. No route, choice, cast, schedule, flag, task or system changed. Exact-head verification and route recount pending.


## C2-22 notice-design repetition consolidation — 28 December 2026

- Consolidated the Isha-present design iteration: retained the initial reader-distance diagnosis, Candy's two useful observations, Isha's revision of the route line and unresolved contact wording, the two-size comparison and her reasoned choice of the larger version.
- Removed repeated explanations of the same visibility/contact-route boundary. Preserved Isha's ownership, Devika's written wording contribution, the Candy-only fallback and the rule that no contact route, review date, rota or repair duty may be invented.
- No choice, cast, location, schedule, flag, task, system or route gate changed. Exact-head verification and route recount pending.


## C2-55 lake-walk repetition consolidation — 28 December 2026

- Tightened the Friday lake-walk scene while preserving Ajja's independent routine, the casual recognition of familiar walkers, the woman he knows only through repeated path encounters, Candy's place as an invited companion, the uneven-path observation boundary and the bird/water pause.
- Reduced repeated statements of the same idea: familiar walkers need not become close friends, meetings are not promised, and Ajja's walk remains worthwhile without company. His warmth and independence remain visible through action and dialogue rather than repeated explanation.
- No new character, location, schedule, task, flag, obligation, choice or system. No change to the established Monday/Wednesday/Friday and occasional Sunday walk pattern.
- Screenplay commit: `f0c597fa846ccf3a764d72890cc503f273200325`. Exact-head CI/parser verification pending.


## C2-49 prototype-design consolidation — 28 December 2026

- Consolidated Isha's early prototype progression so C2-49 establishes the design question and one clear test from the doorway, while C2-22 remains the later application to the actual notice.
- Preserved the three information blocks, the *Still being decided* heading, Isha's explanation of visual hierarchy, her refusal to assume the residents' assignment, Candy's unprimed-reader feedback, and the final reminder to test with someone who has not seen the draft.
- Removed repeated rounds of asking what should be noticed first and restating the same temporary/contact uncertainty. No new choice, assignment, cast, location, schedule, flag, task or system. Exact-head CI/parser verification pending.


## C2-44 professional-boundary consolidation — 28 December 2026

- Re-read the complete Kiran scene against C2-21. Removed 2,931 characters of repeated explanation of the same observation/inspection/repair boundary while preserving the actual progression: the site-plan example, the water-direction mark that does not identify a source, the client's repeated request for cosmetic confirmation, Kiran deleting an unsupported “probably” reply, his carefully scoped response, and Candy's statement that he has no confident square observation to report.
- Kept Kiran's professional autonomy, the first-meeting recovery, the no-investigation/no-monitoring boundary for Candy, ordinary use of the square, and C2-21 as the later distinct application. No new cast, location, choice, schedule, flag, task, system or responsibility.
- Screenplay commit: `92860070dc27d39b1168a8ef9e2b02b7bc62cf46`. Exact-head parser and CI verification are pending; previous route counts are not current.


## C2-19 Ananya drawing/trial consolidation — 28 December 2026

- Removed 3,995 characters of repeated explanation around the same drawing-versus-lived-use distinction and the trial's purpose. Preserved the domestic table/children context and shifting family travel plan; both approach views and their distinct first impressions; Ananya's explicit recommendation and shade trade-off; her client-room analogy; the tracing-paper test; the two practical questions; and the instruction not to stage or repeat people's movements.
- Kept Ananya's authorship of her recommendation, the residents' decision authority, the absent/unknown Ananya fallback and the boundary that Candy does not carry or defend her proposal. No new choice, cast, location, schedule, flag, task, system or responsibility.
- Screenplay commit: `ced1d97adad0f1e6c4b8e1f4d898d508cb6a5766`. Exact-head parser and CI verification pending.


## C2-61 photo-essay sequencing consolidation — 28 December 2026

- Removed 866 characters of repeated sequence reshuffling and repeated reassurance that the personal project has no client/deadline/public obligation. Preserved the actual creative progression: the town-after-rain subject, Meera's distinction between square documentation and personal work, the bus-shelter/footbridge contrast, the loose sequence, the rejected tea-stall image, the non-chronological/no-causation boundary, Candy's observation that a gap can be intentional, and Meera's unresolved but self-directed next step.
- Meera retains full authorship of the images, title and sequence. Candy's comment remains an observation, not a design decision. No new choice, cast, location, schedule, flag, task, system or obligation.
- Screenplay commit: `258847b7aa41824fc615eb9a18be257b7a598854`. Exact-head parser and CI verification pending.


## Exact route recount and companion-material audit — 28 December 2026

Executed the committed route counter against the exact current screenplay blob `7de9b46a4c8c487ea4b6e72009f8a28559fedfb3` at branch head `454957d21cb41a22c33c985a9c54394478bad4a6` (parser blob `1a0c98f28079fd69c97838475079480ca1067690`). Result: **49,239 shortest / 49,300 representative / 49,427 longest** across 40 required entries and seven major choices. The shortest path remains **22,761 words below** the 72,000-word lower target. Full-attendance/full-cast selected-path estimate only; not measured playtime or runtime integration. No push or pull_request workflow run exists for that screenplay head.

The parser's route assumptions and exclusions are recorded in the mainline expansion plan and handoff. Previous arithmetic estimates are superseded. The full read of C2-15, C2-17, C2-37 and C2-53 found no missing distinct beat that justified adding prose. Companion candidates C2-M01–M05, C2-W01–W05, C2-N01–N05 and C2-V01–V05 were compared with the current master scenes and schedule; they remain held/optional because they duplicate existing progression, lack a valid shared-presence window, or introduce an unapproved process. No screenplay, route, choice, cast, schedule, flag, task or system changed in this audit.


## Three-week chronology map reconciliation — 29 December 2026

The Chapter Two playable-order map was stale: it placed C2-57 on Sunday 21 June and closed the chapter after Sunday 28 June, while the actual screenplay schedules C2-57 for Tuesday 30 June and continues through Monday 6 July. The scene itself was correct; the map was not. There is no C2-57/C2-67 collision: C2-67 remains Sunday 21 June evening for Lake Lights Evening.

The map now includes C2-65 (20 June morning), C2-67 (21 June evening), all third-week scenes C2-64 and C2-66 through C2-84 in their authored windows, C2-57 on 30 June evening, and C2-14 after C2-84 on 6 July. The obsolete C2-14 first-draft outline is explicitly labelled historical and superseded. The old 16-scene expansion paragraph now points to the current 61-entry screenplay and distinguishes screenplay content from runtime triggers.

Added regression coverage: Chapter Two playable-order map matches the full three-week screenplay chronology. The exact committed route-counter source was executed in isolated V8 against screenplay blob 895ce096ad84ffd39c3c50aa0736bcdcd02b97a5 and parser blob 4d1823751fe5b95c40c0681098b1a6af5009aa7e: 72,233 shortest / 72,284 representative / 72,435 longest across 61 required entries and seven major choices. This is a full-attendance/full-cast selected-path editorial estimate, not measured playtime or proof of runtime integration. Exclusions: 24 first-meeting recovery blocks / 1,393 words, one household-memory catalogue / 40 words, and the C2-22 Candy-only fallback / 340 words; optional C2-04/C2-13/C2-41/C2-63, C2-28 morning and author/continuity text are excluded.

The new regression test has been added but the Node test runner, story/relationship validation, TypeScript check, Vite build and GitHub Actions have not been run on the current head. No timed playthrough is claimed. Chapter Two only; no runtime/system changes, Chapter Three, Mira systems review, merge/rebase or APK work.


## C2-57 date-relative dialogue correction — 29 December 2026

After reconciling the playable-order map, a second stale detail became visible: Nandini's line still said Candy had been there "nearly two weeks", although C2-57 is Tuesday 30 June and the chapter begins Monday 15 June. Changed it to "just over two weeks" and added a regression assertion. Exact-source route parser rerun against screenplay blob 56dbd3837809f14bca5ebc06e003455518d99f6e and parser blob 4d1823751fe5b95c40c0681098b1a6af5009aa7e: **72,234 shortest / 72,285 representative / 72,436 longest**. The one-word increase is the only player-facing route-count delta from the previous exact-source run. Isolated V8 execution only; Node tests, story validation, typecheck, build, CI and timed playthrough remain unrun.


## Third-week schedule and priority reconciliation — 29 December 2026

A follow-up audit against the live Chapter Two character-event windows found several third-week screenplay scenes assigned to occupied or unavailable periods. The screenplay now respects the established schedules and priorities:
- C2-69 is Wednesday 1 July afternoon at Nayak home, matching Tara's established weekday-afternoon home window and existing Chapter Two rehearsal-message availability.
- C2-83 is Wednesday 1 July evening at Meera's home, within her Monday/Wednesday/Friday-evening home window. It is gated on the existing `met-meera` and `c2-meera-photo-essay-complete` flags; if the first-meeting/photo-essay event is pending, that event takes priority and C2-83 plus its closing callback are omitted.
- C2-68 remains Saturday 4 July afternoon, after Isha's existing Saturday-morning print-test window; its first-meeting recovery is retained.
- C2-75 moves to Monday 29 June morning, clear of Ajja's Thursday-morning home event. C2-82 moves to Sunday 5 July night, after Ajji's existing Sunday-evening home event.
- C2-80 moves to Monday 29 June evening, within Kiran's Monday/Wednesday/Friday home window, and is available only after the existing `c2-kiran-repair-complete` event. If that higher-priority event remains pending, it runs first and C2-80 plus its closing callback are omitted.
- C2-64 moves to Wednesday 1 July night; C2-72 moves to Thursday 2 July evening; C2-77 remains Thursday afternoon; C2-81 and C2-78 remain Friday morning/afternoon; C2-70/C2-68/C2-73 occupy Saturday morning/afternoon/evening; C2-79/C2-71/C2-82 occupy Sunday morning/afternoon/night.

The route-counter author-note filter now excludes every `**Continuity...:**` heading, including the newly used `Continuity and availability` label. Before this fix, those author-only gates were incorrectly counted as player-facing prose. Exact-source parser rerun in isolated V8 against screenplay blob `b40eca548e07b8f1ae62fc39240796b841e682a6` and parser blob `7015a35831fe7a62a896585996c822946033cf78`: **72,234 shortest / 72,285 representative / 72,436 longest** across 61 required entries and seven major choices. The 21 third-week windows match their scene headers; all 21 have attendance-gated C2-14 callbacks. This remains a full-attendance selected-path estimate, not measured playtime or proof of runtime integration.

Regression tests now cover the corrected chronology, date-relative family dialogue, third-week availability gates and continuity-heading exclusions. They have been added but not run with Node. No GitHub Actions runs exist for the current head; story validation, typecheck, build and timed playthrough remain unverified. Chapter Two only; no runtime/system edits, Chapter Three, Mira systems review, merge/rebase or APK work.


## C2-77 acquaintance gate — 29 December 2026

The final third-week first-meeting pass found that C2-77 was a private Ananya home visit without an explicit acquaintance prerequisite. Added the existing `met-ananya` gate: if Candy has not met her, her established first-meeting recovery keeps priority and C2-77 plus its C2-14 callback are omitted. If he has met her but missed C2-46, the existing two-line paper-bridge context recovery remains available. No new flag or introduction was added.

Exact-source route parser rerun after this author-only continuity change remains **72,234 / 72,285 / 72,436** across 61 required entries. Isolated V8 only; Node test runner, GitHub CI, typecheck, build, story validation and timed playthrough remain unrun.


## C2-46 closing callback guard and regression alignment — 29 December 2026

- A close read found the C2-46 attendance-gate heading stranded near the start of C2-14, while the client-room memory paragraph sat at the end of the closing scene. Moved the author-only gate directly above the paragraph it protects. No player-facing story prose, route, flag, schedule or choice changed.
- Strengthened the C2-46 regression assertion to require immediate gate-to-paragraph adjacency. Reworked Chapter Two scene extraction in the test file to match exact level-two scene headings and stop at the next level-two heading. This avoids matching historical level-three headings and avoids assuming numerical scene order equals authored document order.
- Updated stale assertions to match the current screenplay's Nikhil missed-encounter wording, Ananya's C2-77 acquaintance-gated bridge recovery, C2-71's single-resident fallback, and C2-84's conditional Ajji dialogue. These were test expectation defects; no story prose was rewritten to satisfy them.
- Executed the committed route-counter logic in isolated V8 against screenplay blob `32fdb9b9626cab179e62f8bb899a44f9d1e830f5` and parser blob `7015a35831fe7a62a896585996c822946033cf78`: **72,237 shortest / 72,288 representative / 72,439 longest** across 61 required entries and seven major choices. This is a full-attendance selected-path editorial estimate, not measured runtime or proof of runtime integration.
- Static source audit: 63 screenplay scene headings (61 required plus optional C2-41 and C2-63); all 61 required entries have window/location/cast/mainline-role metadata and appear in the playable-order map; all 21 third-week entries C2-64–C2-84 have one C2-14 attendance callback; C2-64 has independent neighbour-presence gates; C2-71 retains two-resident, one-resident and no-resident paths; C2-79 does not force an unacquainted or partial neighbour gathering.
- Executed all 25 Chapter Two route-test assertion bodies in a custom in-memory harness against the exact screenplay, parser, matrix and test contents: **25/25 passed**. The route-counter subprocess result was supplied from the independently executed exact parser. This was not a Node test-runner invocation, `npm test`, build or GitHub Actions run. Those official verification gates remain outstanding.
- Source checkpoint before this documentation update: branch `avi/chapter-two-mainline-expansion-1`, commit `673bf33e2380d1c4f340a51411c5c62b3abc9a48`; PR #283 remains open, draft, unmerged and based on `main`. No merge/rebase, Chapter Three, Mira systems review, gameplay integration or APK work.


## Public-place discovery and first-meeting continuity — 29 December 2026

A route-accessibility pass compared the Chapter Two business scenes with the existing free-roam discovery flags in `src/main.ts` and `src/world/daily-loop.ts`. The screenplay previously treated several public-place visits as if the player had already completed optional discovery activities. This is now explicit and safe:

- C2-50 and C2-65 set existing `visited-market` if absent.
- C2-52 and C2-79 set existing `visited-cafe` if absent. Nikhil's introduction is gated by existing `cafe-talked-to-nikhil`, not café discovery; visiting without speaking to him does not imply they have met.
- C2-54 sets existing `visited-bakery` if absent. If `bakery-talked-to-kavya` is absent, Kavya introduces herself and the conversation sets that existing flag.
- C2-56 sets existing `visited-provision` if absent.
- C2-76 sets existing `visited-pharmacy` if absent. Sahana always introduces herself because no separate conversation handler or meeting flag exists; pharmacy discovery does not imply they have met.

All referenced flags already exist in the current game. No new flag or system was introduced, and none of the optional first-discovery errands becomes mandatory. The story scene itself counts as the discovery and keeps the map destination accessible. Chapter One's required tea-stall stop already sets `visited-tea-stall` on both choices, so C2-74 does not need another discovery path.

C2-79's two mutually exclusive Nikhil greetings were moved into the author-only first-meeting block; the player-facing text no longer contains both alternatives. Latest route counter: **72,222 shortest / 72,273 representative / 72,424 longest**. This supersedes the earlier 72,237/72,288/72,439 checkpoint, which still counted those author-only condition lines as player-facing text. The current count is based on 61 required entries and seven major choices; it remains an editorial selected-path estimate.

The custom in-memory harness now passes **26/26** Chapter Two test assertion bodies. Its route-counter subprocess result was supplied from the independently executed exact parser; this is not an actual Node test-runner invocation. `npm test`, CI, build and timed playthrough remain unverified.


## Kavitha acquaintance-record correction — 29 December 2026

The first-meeting audit found C2-70 was instructing integration to set `met-kavitha-nayak`, which is not an existing game flag. C2-70 now records the first meeting in the existing `kavitha-nayak` resident-acquaintance record, consistent with C2-45's handling of both Nayak parents. No new flag is created. A regression test protects this rule.

Latest route count remains **72,222 / 72,273 / 72,424** (shortest/representative/longest). Custom in-memory assertion harness: **27/27 passed**. Official Node test runner, CI and build remain unverified.


## Conversation-state refinement — 29 December 2026

The free-roam handler audit showed `talkToNikhil` sets the existing `cafe-talked-to-nikhil` flag. C2-52/C2-79 now gate Nikhil's first introduction on that flag, not the weaker `visited-cafe` discovery flag. Both scenes set `visited-cafe` if absent and set `cafe-talked-to-nikhil` after their conversation.

The current game has no separate Sahana conversation handler or meeting flag. C2-76 therefore always lets Sahana introduce herself; `visited-pharmacy` only records location discovery and cannot suppress her introduction. Kavya remains gated by the existing `bakery-talked-to-kavya` conversation flag. No new meeting flags are created.

The updated in-memory harness remains **27/27**, including a regression assertion that discovering the pharmacy does not imply Candy has met Sahana. Route counts remain **72,222 / 72,273 / 72,424**. Official Node tests, CI and build remain unverified.


## C2-60 Deepa identity correction — 29 December 2026

Corrected the missed-C2-42 recovery line: Deepa now introduces herself as Deepa before identifying herself as Isha and Kabir's mother. This removes a first-meeting identity error without changing the scene's purpose, relationship state, attendance gate or route. Added a regression test for the exact line.


## C2-12 single-resident and C2-16 first-meeting continuity — 29 December 2026

- The older level-three C2-01 and C2-12 runtime-source drafts are now explicitly marked as superseded by the expanded mainline C2-01/C2-12 sections later in the screenplay. They retain their historical source text but are not separate route visits or duplicate runtime events.
- C2-12 now works when exactly one eligible resident is present: the present lead carries the observation, no second resident or group agreement is invented, and the four outcomes remain resident-led and reversible. A regression test protects the single-resident wording.
- C2-16 now gives Basavaraj a clear spoken introduction before the route conversation. C2-74's existing Shankar-led first-meeting recovery remains for players who missed C2-16; no new persistent flag is added. A regression test protects both sides.
- Exact-head Verify game **#3248 passed** on `3318560e927dd5cbb82a4b1d7081ce587921401a`: **584/584 tests**, story/relationship validation, TypeScript checking and Vite production build all succeeded.
- The route-counter assertions passed in CI, but no new exact shortest/representative/longest route figure is published in this checkpoint; do not repeat the previous count as a fresh recount. These are editorial estimates, not measured playtime.
- PR #283 remains open, draft and unmerged. No rebase, merge, runtime integration or APK work. Continue the Chapter Two-only story and continuity audit; do not start Chapter Three.


## C2-01/C2-66 resident-presence audit and exact-head verification — 29 December 2026

- **C2-01 opening:** The canonical expanded scene now has distinct multi-resident, exactly-one-resident and Candy-only paths. A single available neighbour speaks only from their own observation; absent neighbours are not implied to have compared views, spoken or agreed. The three major-choice outcomes remain unchanged and the private Candy-only path does not set a resident agreement.
- **C2-66 follow-through:** The full discussion is limited to two or more named residents who are already known and actually present. The one-resident path uses only that person's own observation; the no-resident path remains Candy-only. Every named speaker's dialogue is gated by actual presence, including Kiran and Deepa.
- Regression tests cover both single-resident cases and the C2-66 no-resident fallback.
- Exact-head Verify game **#3258 passed** on `d089253a84d9d2c52d551806ae612d53dfadab20`: **586/586 tests**, story/relationship validation, TypeScript checking and Vite production build all succeeded.
- Fresh full-attendance Chapter Two route-parser output on that exact head: **72,793 shortest / 72,832 representative / 72,979 longest player-facing words** across 61 required entries and seven major choices. At 240 WPM, the shortest estimate is about **5 h 03 min**. This is a selected-path editorial estimate, not measured playtime or proof of runtime integration. The representative path remains a lower-median branch selection, not a typical-playthrough estimate.
- PR #283 remains open, draft and unmerged. No rebase, merge, runtime integration or APK work. Chapter Two story/continuity/route-accessibility review continues; Chapter Three remains out of scope.


## C2-60 / C2-71 / C2-79 continuity audit — 29 December 2026

- Closed an optional-presence mismatch in C2-60: Deepa's entrance and contribution are now explicitly gated, while Isha's player choice remains available without Deepa.
- Replaced C2-71's implicit author-only attendance instruction with three explicit player-facing paths. A single resident reports the existing decision in their own voice; no resident means no invented decision or dialogue. C2-28 outcome prose no longer states that residents agree on every path.
- Aligned C2-79's prose with its full-trio attendance rule so a missing or unacquainted neighbour does not produce an accidental partial gathering.
- Regression coverage protects these conditions. Exact-head Verify game #3284 passed on `b2d56cda551c32d182cea53e351ceede3906484e`: **591/591 tests**, story/relationship validation, TypeScript and production build.
- Route parser: **73,245 shortest / 73,305 representative / 73,440 longest** across 61 required entries and seven major choices. Selected-path editorial estimates, not measured runtime. No new flags, scenes, systems or responsibilities.


## Full-attendance route parser audit and C2-46 chronology check — 29 December 2026

- The earlier full-attendance parser included mutually exclusive attendance variants in C2-01, C2-60, C2-66 and C2-71. The parser now explicitly selects the group/full-attendance path for C2-01 and C2-71, the resident-present path for C2-12, Deepa-present for C2-60, and two-or-more-known-residents for C2-66. Single-resident and Candy-only alternatives are excluded from this one-route estimate rather than counted as extra prose.
- Corrected selected-path count on exact head `f4f2f9cc636079ccd6d3143d79d14d2d37f03652`: **72,091 shortest / 72,151 representative / 72,286 longest** across 61 required entries and seven major choices. Verify game #3287 passed with **592/592 tests**, story/relationship validation, TypeScript and production build. The count is an editorial route estimate, not measured runtime.
- C2-46 was rechecked chronologically against C2-51, C2-77, C2-79 and C2-14. C2-51 seeds Ananya's client-room brief; C2-46 follows with the reversible chair adjustment, unresolved lighting question, offscreen paper-bridge call and separate personal exchange about Candy's room. C2-77 has an acquaintance gate and a missed-C2-46 knowledge recovery. C2-79 has a missed-both-C2-46-and-C2-77 recovery. C2-14's client-room memory appears only when C2-46 was attended. The route matrix and screenplay consistently keep this client-room arc separate from C2-19's shared-square drawings.
- No story scene, choice, flag, schedule or route was added in this audit. Chapter Two remains the only active chapter.


## Chapter Two chronology and schedule regression — 29 December 2026

- Compared all 61 required scene dates with their route-matrix entries and verified the weekday against the 2026 calendar. All dates, weekdays and row matches are consistent; the 63 matrix rows include the two independently reachable C2-28 segments and the C2-41 alternate.
- C2-46's professional progression was checked against C2-51, its later family follow-through in C2-77, the missed-scene context in C2-79 and its attendance-gated C2-14 callback. No knowledge leak or duplicate square-design arc was found.
- Added an automated route-matrix/screenplay/calendar regression test. Verify game #3289 passed on exact head `d4789c5bcab9a7eaffa162b1faa6518bf4790433`: **593/593 tests**, story/relationship validation, TypeScript and Vite production build succeeded.
- No date or story-text changes were needed in this pass. Chapter Two remains the only active story chapter.


## C2-80 conditional route prerequisite — 29 December 2026

- Confirmed that `c2-kiran-repair-complete` is set by the existing Kiran household event, not by C2-44 or C2-21. The event remains recoverable on valid Monday/Wednesday/Friday-evening Shetty-home windows.
- C2-80 does not suppress that event: if it is pending at C2-80's scheduled window, the household event takes priority and C2-80 plus its C2-14 callback are omitted.
- The full-attendance route parser now documents that C2-80 is counted only when the prerequisite event completed in an earlier valid window. The route matrix row and regression test match this rule.
- Verify game #3291 passed on exact head `332c88d6b55d7ff8912d6bc67887c14fc264205a`: **594/594 tests**, story/relationship validation, TypeScript and production build.


## Final full-attendance route count — 29 December 2026

- Final audited route count: **71,709 shortest / 71,782 representative / 71,902 longest** across 61 required entries and seven major choices. This replaces the earlier provisional 72,091 and 71,733 figures after removing all identified mutually exclusive attendance paths and remaining author-only attendance labels.
- Explicit assumptions: maximum attendance in C2-66/C2-71 group paths; Chapter One and earlier Chapter Two acquaintance flags already established; first-meeting recovery alternatives excluded; C2-83 only after C2-61 photo-essay completion; C2-80 only after the separate `c2-kiran-repair-complete` household event.
- The shortest path is 291 words below the nominal 72,000-word floor (about 4 h 59 min at 240 WPM). No filler was added to hit the threshold; the count remains an editorial estimate, not measured runtime.
- Verify game #3299 passed on exact head `c3d828127752d372870b9e11f9544fb20b664686`: **597/597 tests**, story/relationship validation, TypeScript and production build.

## Cast metadata consistency — 29 December 2026

- The chronological scene pass found that C2-23 and C2-36 each contain a brief exchange with an unnamed passer-by, while their cast notes described Candy as alone. The cast notes now identify Candy and the brief unnamed passer-by, while preserving that no named resident is required.
- Added a regression test covering both scenes and their passer-by dialogue.
- Exact-head Verify game **#3302 passed** on `0356c7a9ac584e6234416177fcb184f427b31298`: **598/598 tests**, story/relationship validation, TypeScript checking and Vite production build succeeded.
- Full-attendance selected-path count remains **71,709 shortest / 71,782 representative / 71,902 longest** across 61 required entries and seven major choices. The 291-word shortfall from the 72,000-word editorial floor remains disclosed; no padding was added. This is an editorial estimate, not measured playtime.
- No scene, choice, character, schedule, flag, location or system was added. PR #283 remains open, draft and unmerged.


## C2-01 / C2-12 resident-attendance wording audit — 29 December 2026

The final screenplay read found that the shared-space opening and trial still contained a few named actions/dialogue that could be read as unconditional despite their general attendance rules. C2-01 now explicitly gates Meera's photography contribution and Devika's notice-wording contribution, removes the unconditional Ananya attribution from the closing bench exchange, and makes the one-resident/no-resident comparison rule explicit. C2-12 now states that each resident's actions and dialogue require actual presence and prior acquaintance; absent viewpoints are not reassigned, one-resident paths remain self-contained, and no-resident paths contain no resident decision or unsupported Kiran handoff. Regression assertions were added for both scenes. These are screenplay/authoring corrections only; no route, choice, flag, schedule, runtime or word-count change is intended. Exact-head CI is pending.


## C2-25 pre-trial chronology correction — 29 December 2026

The Monday 22 June noticeboard scene was describing the temporary trial as already active, even though the main trial scene C2-12 is scheduled for Saturday 27 June and C2-01 explicitly leaves it at the proposal/discussion stage. C2-25 now consistently describes the trial as proposed and not yet started; the signed note, notice wording, passer-by exchange and closing narration no longer imply that the marked route or bench arrangement is already in use. Added a regression assertion tying the pre-trial wording to the later C2-12 date. No route, choice, flag, schedule or runtime change. Exact-head CI remains pending.


## C2-22 planned-trial notice chronology — 29 December 2026

The Thursday 25 June noticeboard scene also described the shared-space trial as already underway, two days before C2-12's Saturday 27 June trial. The notice now labels it as a proposed trial planned for 27 June, describes the marked route as something the trial will test, and keeps the Isha-present and Candy-only readings in future/planned tense. Added a regression assertion. No route, choice, flag, schedule or runtime change. Exact-head CI remains pending.


## C2-36 day-before-trial tense correction — 29 December 2026

The Friday 26 June preparation scene now consistently states that the residents will try the temporary arrangement the following day, Saturday 27 June. The notice, passer-by exchange and Candy's understanding no longer imply that the trial is already underway. Added a regression assertion. No route, choice, flag, schedule or runtime change. Exact-head CI remains pending.


## Canonical-scene attendance regression follow-up — 29 December 2026

Verify game #3322 failed in the story-validation step: 603 tests ran, 600 passed and three new assertions failed. The failures exposed a test-targeting mistake: the C2-01 and C2-12 attendance notes had been added to legacy draft sections, while the test helper selected the expanded canonical scenes later in the screenplay. The C2-36 test also expected a sentence variant that the canonical scene did not use. The canonical expanded C2-01 and C2-12 scenes now carry explicit attendance gates, and the tests assert against those canonical sections; the C2-36 assertion now matches its authored wording. Exact-head Verify game #3324 is queued on the corrected test head; no pass is claimed until it completes. No route, choice, flag, schedule or runtime change.


## C2-36 canonical wording assertion correction — 29 December 2026

Verify game #3326 failed during story validation: **602/603 tests passed**. The only failure was the C2-36 day-before-trial regression assertion. The canonical screenplay already says, “I say the residents are trying a temporary arrangement tomorrow.” The assertion had omitted the opening “I say”, so it was checking wording the scene did not contain. Updated the assertion to match the authored sentence; the scene itself was not changed. Exact-head verification on the correction commit is pending. No route, choice, flag, schedule, runtime or word-count change.


## C2-66 individual-resident attendance correction — 29 December 2026

- The final scene-by-scene review found that C2-66's early follow-through exchange included Ananya, Meera and Devika dialogue before the explicit two-or-more-resident group gate. A single-resident or Candy-only route could therefore imply that an absent resident had spoken.
- Rewrote that passage so each named contribution is individually gated by the resident being already known and actually present. Removed two repeated lines; the measured response remains available to whichever resident or residents are present. The existing full-group, single-resident and Candy-only paths remain distinct.
- Added regression assertions for all three individual dialogue gates and for removal of the unconditional group attribution.
- No choice, scene, flag, schedule, runtime event, resident decision or player responsibility was added. The change is screenplay/test-only; route count is expected to remain unchanged but must be refreshed after exact-head verification.
- Latest screenplay/test commits: `f827ebee956a029a9fe9af0b0acdbef42296d5b9` and `b78da24ee8a5ca0ad12b2ba495b9f4e47ec394aa`. Exact-head Verify game is pending; do not claim a pass until it completes.


## C2-78 Friday-afternoon schedule correction — 29 December 2026

- The schedule pass found that C2-78 (Friday 3 July afternoon) placed Kiran in the Shetty home, although his established home window is Monday/Wednesday/Friday evenings. The scene did not have a presence gate for that appearance.
- Removed Kiran from the scene and kept the model-town continuation self-contained between Kabir and Candy. Kabir now tests the bus from the opposite direction himself and decides where to leave the model. No event, character, route, choice or schedule was added or moved.
- Added a regression test that checks the authored Friday-afternoon window and confirms Kiran is not inserted into the scene.
- Screenplay commit: `215e66e13680e4f42111b8c2dbf7bd3c34ba1050`; test commit: `ecbc0f2938d04098c3aa2d256dbf710e024fc07b`. Exact-head CI is pending.


## C2-68 Isha schedule and prerequisite correction — 29 December 2026

- Compared the screenplay and route matrix against the live Isha event resolver and weekly resident schedule. C2-68 was dated Saturday 4 July afternoon, but Isha's existing Shetty-home availability and `c2-isha-print-test` event use Saturday morning (as well as Tuesday/Thursday afternoons for recovery). The afternoon screenplay slot was unreachable.
- Moved the authored C2-68 window and chronology row to Saturday 4 July morning. Removed an impossible first-meeting fallback: the existing event requires `met-isha` and `isha-arc-3-complete`, so the scene cannot truthfully introduce an unknown Isha. The scene is now explicitly conditional on those existing prerequisites and does not displace an unfinished Isha arc.
- Added regression coverage for the Saturday-morning window, prerequisites and absence of the contradictory first-meeting/afternoon wording. No new flag, schedule entry, event, choice or character system was added.
- Screenplay commit: `91e7b230aabeff2c54c96ff7492e70bbfa2823fd`; route-matrix commit: `a94f5810a5265805bee4557873d8b0e9004dca2a`; test commit: `9543cc5e9a6ea65f5b095b0392272fd73328f13e`. Exact-head CI is pending.


## C2-77 Ananya home-window correction — 29 December 2026

- The live weekly schedule places Ananya at her home on Tuesday/Friday mornings, at the market on weekday afternoons, and at the square on Saturday. C2-77 was Thursday 2 July afternoon at her home, so its authored visit was not reachable in the scheduled presence model.
- Moved C2-77 to Friday 3 July morning, when Ananya is scheduled at home. The route matrix and chronology regression row were updated; C2-81 remains at the separate Nayak home in the same morning period.
- Added a regression assertion for the revised window. No scene content, character, choice, flag or schedule entry was added or changed.
- Screenplay commit: `3ef4c044fb5c1705794395a1621b6c0032fac971`; matrix commit: `d9aa28644e9585a9d94b556808f4a34a8f83e197`; test commit: `ce1d3df76815c338cc12ddfa4e2cf26ce9df00bc`. Exact-head CI is pending.


## C2-81 Sandeep home-window correction — 29 December 2026

- The live weekly schedule places Sandeep at the Nayak home on weekday evenings, not Friday morning. C2-81's Friday 3 July morning window was therefore not reachable as authored.
- Moved C2-81 to Friday 3 July evening. C2-77 remains Friday morning at Ananya's home and C2-78 remains Friday afternoon at the Shetty home, so the three scenes now align with their respective residents' availability.
- Updated the route matrix and chronology regression test; no scene content, character, choice, flag or schedule entry was added.
- Screenplay commit: `19bf090317bb340ed04cf3f2c723cb6eba264b1f`; matrix commit: `99d0350ca176c50e2b09e44ff6e69c010cac120c`; test commit: `598cef8da56e941d8d1ee34f28d9a0dca272ac51`. Exact-head CI is pending.


## Remaining one-off resident-presence windows — 29 December 2026

- The schedule audit distinguishes ordinary recurring availability from one-off authored story presence. Four scenes require explicit date-bound presence support when the later integration phase begins: C2-66 (eligible Ananya/Meera/Devika at the square, Monday 29 June afternoon), C2-71 (eligible residents at the square, Sunday 5 July afternoon), C2-74 (Shankar at Old Junction tea stall, Tuesday 30 June morning) and C2-79 (Ananya/Meera/Devika at Corner Café, Sunday 5 July morning).
- These are not recurring weekly routines and must not be silently treated as if the current weekly schedule already supplies them. Keep each scene's acquaintance/attendance gates; if a required person is not present in the eventual one-off window, use the authored fallback.
- No daily-loop schedule integration was started during the story-only pass. The one-off presence entries are deliberately deferred until both Chapter One and Chapter Two pass their story gates, consistent with the no-gameplay-integration boundary.
- The ordinary schedule mismatches found in C2-68, C2-77, C2-78 and C2-81 have been corrected in the screenplay/route matrix to their existing resident windows. C2-68 is Saturday morning; C2-77 Friday morning; C2-78 Saturday afternoon; C2-81 Friday evening.


## Corrected third-week chronology regression assertions — 29 December 2026

- Verify runs #3340 and #3345 exposed stale chronology assertions after the C2-68, C2-77 and C2-81 window corrections. The authored scenes and route-matrix rows had been updated, but the screenplay's own consolidated progression table and the third-week test still contained the former windows.
- Synchronized the screenplay progression table, route-matrix chronology order and regression expectations: C2-77 Friday 3 July morning; C2-78 Friday afternoon; C2-81 Friday evening; C2-68 Saturday 4 July morning. Removed the obsolete C2-68 first-meeting expectation and asserted its actual prerequisites.
- This was a documentation/test synchronization failure, not a new story-source defect. Latest test commit: `e330fcd14c2e096cb4c2d3744488049419f31861`. Exact-head verification remains pending.


## C2-78 Kabir Saturday-afternoon window correction — 29 December 2026

- The live weekly schedule places Kabir at Shetty home on Saturday afternoons, not Friday afternoons. C2-78's Friday 3 July slot was therefore unreachable for the authored Kabir visit.
- Moved C2-78 to Saturday 4 July afternoon, after the Saturday-morning C2-68/C2-70 entries and before C2-73 in the evening. The screenplay progression table, route matrix and chronology regression list are synchronized.
- Added/updated the C2-78 regression assertion for the Saturday-afternoon window. No character, choice, flag, schedule entry or activity was added.
- Screenplay commits: `dad04bb8bd3d9a3bd04bd55711d7c4998b732c13` and `222f658b71539f0d92e4899a8fb7e2a603e9af67`; matrix commit: `ae2804a5503266681b84ef4870a5a5011123b673`; test commit: `01c96c1e512065b0c8e686bfe82f69e0077c6ad4`. Exact-head CI is pending.


## One-off resident-presence window inventory update — 29 December 2026

C2-69 has since moved to Wednesday 1 July afternoon at Nayak home, matching Tara's existing weekday-afternoon window and the Chapter Two rehearsal-message event. It is no longer a one-off presence requirement. The deferred one-off presence inventory is C2-66, C2-71, C2-74 and C2-79; no recurring weekly schedule was changed.


## C2-78 final chronology ordering and C2-81 test assertion — 29 December 2026

- The first C2-78 Saturday-window verification attempt exposed two stale test/documentation details: the screenplay progression table still placed the Saturday-afternoon row before Friday evening, and the C2-81 schedule test expected a broader location label than the actual authored `Nayak home, dining area`.
- Reordered the screenplay progression table to match the route matrix (Friday C2-77 morning, C2-81 evening; Saturday C2-70/C2-68 morning, C2-78 afternoon, C2-73 evening) and corrected the C2-81 location assertion. The authored scenes themselves were not changed by this cleanup.
- Screenplay chronology commit: `121e07ef04f54d85af2ff6f88869157414b74b01`; test commit: `46fdd8de9e67227966cee89d0fe1ec754abc38ff`. Exact-head CI is pending.


## C2-68 distinct-window correction — 29 December 2026

- The schedule alignment revealed that C2-68 and C2-70 both occupied Saturday 4 July morning at separate homes. Although both locations are individually valid, the overlap made the required-route sequence ambiguous.
- Moved C2-68 to Thursday 2 July afternoon, another valid Isha Shetty-home window supported by the existing print-test event resolver. It now follows C2-60 and precedes the Thursday-evening C2-72 family call. C2-70 remains Saturday morning, so the two required scenes no longer share a period.
- Preserved the existing `met-isha` and `isha-arc-3-complete` prerequisites and the no-first-meeting fallback rule. Updated screenplay progression, route matrix and regression assertions.
- Screenplay commit: `b3387df832ee8f226e0f518fe6a49a629404a32d`; progression commit: `40be7a67e8d32252625477461084a6873c7e0d8a`; matrix commit: `9726b320ed144a1073948ce8574304c9d9483f6a`; test commit: `155a0b01d3ed2f30494e56ea060a9b3e153c2420`. Exact-head CI is pending.


## C2-78 Kabir first-meeting priority correction — 29 December 2026

- The existing Kabir event resolver gives `kabir-first-meeting` priority when `met-kabir` is absent, then exposes C2-78 once that event sets the existing acquaintance flag in the same Saturday-afternoon window. The screenplay's previous embedded first-meeting recovery could duplicate the introduction and did not reflect the resolver order.
- Replaced the duplicate introduction block with an explicit priority note: first meeting runs first if both C2-20 and optional C2-41 were missed; C2-78 follows once `met-kabir` exists. No new flag or event was created.
- Updated the route matrix and added regression assertions for the priority handoff and absence of the duplicate recovery block.
- Screenplay commit: `57109f986946c6cfd12e542cbe25322a46488366`; matrix commit: `531783b7ea9b57b450abc7956e0bbe722c8fb677`; test commit: `087b3ef76fba59c838a5dfd24e4f23ee42a5570f`. Exact-head CI is pending.


## C2-69 Tara first-meeting priority correction — 29 December 2026

- The existing Tara first-meeting event is the authority for setting `met-tara`; the Chapter Two follow-through must not recreate that introduction inside its own scene. If `met-tara` is absent, the first-meeting event runs first in the same Wednesday-afternoon window; once it sets the flag, C2-69 follows. If the flag remains absent, omit C2-69 and its C2-14 callback.
- C2-69 now uses Wednesday 1 July afternoon, matching Tara's established Nayak-home window. The existing first-meeting event runs first in that same window if needed; C2-69 follows only after `met-tara` is set.
- Screenplay commit: `4e6752a23f1894ede519a10b960c3c6054277b5f`; matrix commit: `eff2ed49f35d92800cd310f8c88f25f4aa9c3900`; test commit: `f795b9282c1a2ef033c2895b3c4b5c87947ebeee`. Exact-head CI is pending.


## C2-69 Wednesday-window first-meeting handoff — 29 December 2026

- Moved C2-69 from Tuesday 30 June night to Wednesday 1 July afternoon, matching Tara's established Nayak-home schedule and the existing Chapter Two rehearsal-message resolver. This removes the one-off night exception.
- If `met-tara` is absent, the existing `tara-first-meeting` event runs first in that same Wednesday-afternoon window; once it sets the flag, C2-69 follows without repeating the introduction. If the flag is still absent, omit the follow-through and its C2-14 callback.
- Updated the screenplay progression, route matrix and tests, including the late first-meeting priority regression. The one-off presence inventory no longer includes C2-69.
- Latest screenplay commit: `3e2fd20ea0c3fc70be65058087f02b856bacd4a1`; progression commit: `85e2ab4a9c2197c5b661318df6866d8f6b8d69e1`; matrix commit: `1b055d55c2d3eadadcaf7edcaa59bb46d0e562ea`; test commits: `49099e54a34933bfe1d7b8c150f6b25690859fc2`, `a0f58badd75bda857cd6ebcce9479a3400cfc345`, and `7414e90ee0281f2a637f2a6f43069e57e7b80305`. Exact-head CI is pending.


## Exact-head verification and selected-path count — 29 December 2026

- Verify game #3403 passed on exact branch head `afc371dfbf715d5b845dd3dd454614ac38942845`: 607/607 tests, story/relationship validation, TypeScript and production build all passed. Run: https://github.com/candy222006/the-neighbours-remaster/actions/runs/52564440130
- Selected-path parser output from the corresponding screenplay/test head `7414e90ee0281f2a637f2a6f43069e57e7b80305`: 71,808 shortest / 71,881 representative / 72,001 longest words under the documented full-attendance assumptions. This remains an editorial route estimate, not measured runtime. The shortest path is 192 words below the nominal 72,000-word floor; do not pad mechanically—only add material if the final scene review finds a genuine gap.
- Screenplay/route chronology remains synchronized at 62 dated rows and 62 unique time windows (excluding optional C2-41). Timed story-only playthrough remains outstanding; no measured chapter playtime or final completion claim is made.


## C2-14 optional-attendance callback correction — 29 December 2026

- The Monsoon Welcome Market callback now recalls the market's general atmosphere rather than assuming Isha and Tara were present; their exchange in C2-65 is conditional on both being known and naturally present.
- The Corner Café callback now recalls Candy's visit and Nikhil's low-pressure hospitality without claiming that the optional Ananya/Meera/Devika gathering occurred. Their full exchange remains gated on all three being known and naturally present in C2-79.
- Added a regression test for both closing callbacks. No new flags, routes, choices or attendance assumptions; no runtime behavior changed.
- Screenplay commit: `c1aa35440213c51325e0f6edb115555b105e9028`; test commit: `5a3306f06c503ff985b3bca7677ff93e87e93d91`; route-matrix commit: `289adc6ad853b2a19c803ab5166e323fd4185b6e`. Verify game **#3413 passed** on the resulting documentation head `9519a70cbd0de8135f1272894a2bd904e32ecd3c` with **608/608 tests**, story/relationship validation, TypeScript and production build.
 

## C2-84 player-facing retrieval correction — 29 December 2026

The previous neutral-retrieval paragraph still described the missed-C2-62 book as being in the bag only in author-facing prose, while the player-facing body and drawer detail implied a drawer origin. Split the retrieval into separate attended/missed paragraphs, removed the author-only explanation from the scene body, and made the shelf-access sentence valid for either origin. Regression coverage now asserts both explicit retrieval states and absence of the old instruction text. No new scene, choice, flag, schedule or responsibility was added.


## C2-43 Devika introduction prerequisite — 29 December 2026

The final chronological reread found one stale fallback sentence still embedded in C2-43 even though the route matrix and earlier handoff notes had already been corrected. Replaced it with the actual Chapter One prerequisite: the mandatory Thursday 11 June 2026 market-folder encounter, where both folder-return choices converge on `thursday-devika-intro` and set `met-devika`. C2-43 remains gated by that existing flag; no tea-stall fallback, new scene, flag or route is introduced. Added a regression assertion that checks the Chapter One runtime entry and rejects the obsolete fallback wording.


## C2-06 summary consistency — 29 December 2026

The high-level screenplay summary also contained an obsolete note describing the tea stall as a Devika first-meeting recovery. Updated it to match Chapter One's mandatory Thursday 11 June market-folder introduction and the existing `met-devika` flag. Regression coverage now rejects both the stale C2-43 scene fallback and the stale C2-06 summary wording.


## C2-66 neutral opening across all C2-28 outcomes — 30 December 2026

The C2-66 opening no longer claims that the square visibly changed or that Candy knows a review happened. This keeps the opening accurate when the residents chose to wait without making a physical or notice change, and when Candy missed C2-28. The selected outcome remains described only in its matching conditional path; no choice, route, flag, schedule or runtime behavior changed. A regression test protects the neutral opening.


## C2-71 outcome-neutral opening — 30 December 2026

The C2-71 opening now describes only facts that hold across all four C2-28 outcomes. It no longer implies that the notice was replaced or the bench shifted when the selected path may have made no physical or notice change. The later conditional outcome block remains the source of route-specific state. Added a regression assertion. No choice, route, flag, schedule or runtime behavior changed.

## C2-66 opening correction verification — 30 December 2026

The neutral C2-66 opening and its regression test passed Verify game **#3477** on exact screenplay/test/matrix head c0ef511974647f3d506fa471f5598e783b495ca1: **610/610 tests**, story/relationship validation, TypeScript checking and Vite production build succeeded. The exact selected-path parser reports **71,835 shortest / 71,908 representative / 72,028 longest** words. These are full-attendance editorial route estimates, not measured runtime. The subsequent audit and handoff changes are documentation-only.


## C2-66 / C2-71 outcome-neutral openings — exact-head verification — 30 December 2026

- C2-66's opening no longer asserts a visible change or tells Candy that a review occurred; this remains accurate when residents chose to wait and when Candy missed C2-28.
- C2-71's opening now describes only state shared by all four C2-28 outcomes. It no longer implies the notice was replaced or the bench shifted on paths where no physical or notice change was selected.
- Regression coverage protects both openings. No choice, route, flag, schedule, runtime event or character responsibility changed.
- Verify game **#3480 passed** on exact branch head `62ff634a634c4fca10ba2aec9c9349174fcbe8fd`: **611/611 tests**, story/relationship validation, TypeScript checking and Vite production build succeeded. [Run #3480](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52589792103).
- Exact selected-path parser output: **71,836 shortest / 71,909 representative / 72,029 longest** across 61 required entries and seven major choices under full-attendance/full-cast assumptions. This is an editorial route estimate, not measured playtime or a typical-route prediction.


## C2-66 / C2-71 missed-review and outcome coherence — 30 December 2026

- C2-66's follow-through discussion is now neutral across the four C2-28 outcomes. Bench-move details remain only in the matching branch; general resident discussion no longer assumes a moved bench.
- If Candy missed C2-28, C2-66 shows the original C2-12 temporary arrangement and asks present residents about current use, without inventing a prior choice or review. If no eligible resident is present, it remains Candy-only.
- C2-71 uses one of the four C2-28 outcomes only when Candy attended C2-28. The missed-review route has no C2-28 outcome; resident-present paths report the continuing temporary arrangement, while Candy-only makes no claim about a resident decision.
- No player choice, route flag, schedule, runtime event, character responsibility or major-choice count changed. Added regression coverage for the attended/missed distinction and the alternate outcomes.
- Verify game **#3487 passed** on screenplay/test/parser head `a954e8aa4ea1af90fc35dc8a1bc72ad7b60a1711`: **612/612 tests**, story/relationship validation, TypeScript checking and Vite production build succeeded. [Run #3487](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52593688950).
- Exact selected-path parser output: **71,854 shortest / 71,927 representative / 72,047 longest** across 61 required entries and seven major choices under full-attendance/full-cast assumptions. Editorial estimate only, not measured playtime.
- The subsequent mainline-role clarification and route-matrix/audit/handoff synchronization passed Verify game **#3488** on exact branch head `411efc14b52abda2e85147025fca43ace1efe03e`: **612/612 tests**, story/relationship validation, TypeScript checking and Vite production build succeeded. [Run #3488](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52594247563).


## C2-84 attendance-gated closing callback — 30 December 2026

C2-14's book-on-shelf reflection is now explicitly conditional on Candy having attended C2-84. The date-boundary transition still occurs after Sunday 5 July and does not require the player to visit every optional or scheduled scene; if C2-84 was missed, the closing narration no longer claims the book was moved. Added a regression assertion and synchronized the route matrix, audit and handoff. No choice, flag, schedule, runtime event, relationship or chapter-close timing changed.


## C2-14 C2-66 callback knowledge gates — 30 December 2026

The C2-66 closing callback now distinguishes whether Candy attended C2-28 and whether eligible residents were present at C2-66. If he attended C2-28, it recalls the visible limited next step without claiming resident dialogue when nobody was present. If he missed C2-28, it recalls only the original temporary arrangement and any current conversation actually heard; it does not invent a missed decision. The C2-84 book-shelf callback is also gated on C2-84 attendance. Regression coverage protects both conditions. No chapter-close timing, player choice, route flag, schedule or runtime event changed.


Verify game **#3492 passed** on exact branch head `5c50f6f1309aa105d4c9d1ed650e0f6ac44fd24f`: **613/613 tests**, story/relationship validation, TypeScript checking and Vite production build succeeded. [Run #3492](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52596295892). The selected-path parser reports **71,868 shortest / 71,941 representative / 72,061 longest** under full-attendance/full-cast assumptions; these are editorial word counts, not measured playtime.


## C2-43 plant-watering / maintenance distinction — 30 December 2026

The final cross-chapter pass found that C2-43's phrase 'not an existing rota' could appear to contradict Chapter One's provisional plant-watering sheet. The screenplay now states that the earlier sheet covers volunteered watering days only and is separate from a general maintenance rota, repairs or wider upkeep of the square. C2-43's exception question concerns only a possible future voluntary maintenance arrangement. Added regression coverage against the Chapter One runtime source. No choice, route, flag, schedule or character responsibility changed.


## Public-place meeting-state matrix alignment — 30 December 2026

A follow-up audit found that the earlier public-place summary still described Nikhil's introduction as depending on `visited-cafe` and Sahana's introduction as depending on `visited-pharmacy`. Those are location-discovery flags, not reliable proof of a conversation. The route matrix now matches the screenplay and current conversation-state contract: Nikhil uses `cafe-talked-to-nikhil`; Sahana always introduces herself because the current game has no separate Sahana conversation handler or meeting flag. Added regression assertions that guard the matrix against both stale statements. No screenplay, runtime, route, flag, schedule, choice or selected-path word count changed.

## Current owner decision — acceptance gates updated (31 December 2026)

The project owner has explicitly waived the human timed story-only playthrough and the separate fluent-Kannada sign-off as Chapter Two acceptance requirements. These are **not outstanding blockers** and must not be used to hold Chapter Two completion or the next project step.

The accepted basis for Chapter Two story review is the source-level continuity/route audit and automated validation. The exact documentation-head Verify run [#52930456658](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52930456658) passed; the preceding source/test checkpoint passed **765/765 tests**, story/relationship validation, TypeScript checks and the Vite production build.

This waiver does not convert unperformed manual checks into completed tests. Do not claim a measured 5–6-hour playtime, human playthrough, native-speaker Kannada review, Android-device test, deployment or APK readiness. Preserve those distinctions in future status reports.
