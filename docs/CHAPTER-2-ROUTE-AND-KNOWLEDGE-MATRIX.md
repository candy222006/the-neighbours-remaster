> **Current Chapter Two status — 31 December 2026:** Chapter Two is integrated into `main` through PR #423 (squash commit `c9e9a90e8347e937ddd84a511ee54d1db5c8091b`). The former source PR #283 is closed and unmerged because the clean integration candidate superseded its divergent branch; it is not pending. Current `main` is `b6f930cc88cf67b7c0721d78bbf028a47fffd4cf`; exact-head Verify run [#52960502514](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52960502514) passed **1,170/1,170 tests**, story/relationship validation, TypeScript, production build and production-bundle checks. The owner-waived timed story-only playthrough and separate fluent-Kannada sign-off are not blockers and were not performed. Source-level missed-thread/presence coverage is the accepted review basis. Do not claim measured playtime, human playthrough, Android-device testing or APK readiness. See [the current Chapter Two continuity audit](CHAPTER-2-CURRENT-MAINLINE-CONTINUITY-AUDIT-2026-12-31.md). Historical PR/acceptance notes below are retained as dated records and are superseded by this status line where they conflict.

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

## Latest verified Chapter Two checkpoint — 31 December 2026

- Last verified PR #283 runtime/source head: `13216f44ce3b06f8faab2d1afe982a2567edede7`. Verify game [#52873411565](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52873411565) passed on this exact code head: **762/762 tests**, story/relationship validation, TypeScript checking and Vite production build. Main currently points to `973dd4ccb005f84ddb4eb9048e0f192420af852a`; PR #283 and PR #371 remain separate, open, draft and unmerged.
- The route parser reports **72,192 shortest / 72,271 representative / 72,385 longest** player-facing words across 61 required entries and seven major choices under full-attendance/full-cast assumptions. These are editorial selected-path estimates, not measured playtime or a typical-playthrough prediction.
- The eight shared-period pairs requiring a no-time secondary interaction remain protected by source-level regression tests and explicit route-order notes; all sixteen same-date/period groupings have been audited.
- The runtime crosswalk records 61/61 required entries connected. Optional C2-41 is now a separate Shetty-home story activity and does not pre-empt the C2-13 Deepa callback; C2-63 remains unscheduled.
- C2-01 missed-window recovery, presence-gated C2-12 choice responses, private-trial continuity and C2-14 reflection (including prior participation when the later trial is private) are regression-tested. The seven approved major choices remain unchanged.
- PR #283 remains open, draft and unmerged. PR #371 remains separate, open, draft and unmerged. No manual playthrough, native-speaker review, Android test or APK readiness is claimed.

## Earlier Isha callback window verification — 31 December 2026

- The optional Isha print-test callback now resolves on **Saturday morning from world Week Four onward**, after `met-isha` and `isha-arc-3-complete`. The Week Two Saturday-morning window is reserved for C2-60 coursework; the optional print-size callback remains in the later Week Four Saturday window.
- The callback uses Isha's existing Shetty-home availability. It does not create a new schedule, flag, scene, choice or relationship system.
- Updated regression coverage checks the Week Four Saturday window, its real resident presence, one-time completion and integrated resolver order. The shared-space continuation and date-boundary tests now expect the same window.
- Verify game **#52833538914 passed** on exact head `c8fb384b4a60e40f829cc933ca6b1f8a7a5f4774`: **744/744 tests**, story/relationship validation, TypeScript checking and Vite production build. The selected-path parser returned **72,067 / 72,146 / 72,260** shortest/representative/longest under full-attendance/full-cast assumptions. This is an editorial route estimate, not measured playtime.
- PR #283 remains open, draft and unmerged. The runtime-connection inventory is not a manual route-playthrough claim.

---

## Latest runtime crosswalk — Chapter Two scene connections — 31 December 2026

**Optional C2-41 integration:** The Sunday 28 June morning Shetty-home alternative is offered as a separate `c2-41-path-to-stop` story activity, not through the resident-event resolver, so it does not pre-empt the independent C2-13 Deepa callback. It requires both Deepa and Kabir to be naturally present, is mutually exclusive with the C2-28 green-path morning segment, and does not advance time. It recovers only missing first meetings and gives C2-28 afternoon a factual callback without treating Kabir’s model as evidence about the real square. It remains outside the 61-entry required route count.

**C2-01 missed-window recovery:** If the Saturday 20 June opening was not completed, the Saturday 27 June shared-space slot now offers C2-12 directly. The trial text explicitly says Candy missed the first conversation and does not attribute the residents’ independent progress to him. The Candy-only route remains private when no eligible known resident is present.

The following **61 required screenplay entries are connected to runtime** (C2-01, C2-12 and C2-14 use their dedicated story/close handlers rather than ordinary resident-scene modules): **C2-01, C2-12, C2-14, C2-15, C2-16, C2-17, C2-19, C2-20, C2-21, C2-22, C2-23, C2-24, C2-25, C2-26, C2-28, C2-29, C2-32, C2-36, C2-37, C2-42, C2-43, C2-44, C2-45, C2-46, C2-47, C2-48, C2-49, C2-50, C2-51, C2-52, C2-53, C2-54, C2-55, C2-56, C2-57, C2-58, C2-59, C2-60, C2-61, C2-62, C2-64, C2-65, C2-66, C2-67, C2-68, C2-69, C2-70, C2-71, C2-72, C2-73, C2-74, C2-75, C2-76, C2-77, C2-78, C2-79, C2-80, C2-81, C2-82, C2-83 and C2-84**.

This is a runtime-connection inventory, not a claim that all routes have passed playtesting. The dated route rows below remain the canonical scene windows; earlier provisional date notes later in this document are historical and are superseded by the 30 December integration notes.

**C2-79 selected-path correction:** the current Sunday-morning schedule places Nikhil at Corner Café but places none of Ananya, Meera or Devika there. Runtime therefore offers the Nikhil-only café visit; the conditional three-neighbour exchange is not part of the current playable route or count. The screenplay and dated row explicitly forbid adding a one-off presence window or recurring gathering.

**C2-14 close callback reconciliation — 31 December 2026:** Runtime now mirrors the screenplay's attendance-gated memories for C2-28, C2-47, C2-61, C2-57, C2-20, C2-67, C2-65, C2-46 and C2-32. C2-28 and C2-47 each use the one outcome actually recorded; C2-66's close callback distinguishes an attended C2-28 review from a missed review. C2-66 shifts to the evening if C2-28 was missed; C2-66 and C2-71 remain available on Candy-only paths, with resident dialogue only for known residents who are naturally present. Ananya's separate optional design-arc reflection is gated by its existing arc flags and excluded from the mainline count. No new flags, scenes, choices or schedules were added. Exact-head Verify game #52827254259 passed 742/742 tests, story/relationship validation, TypeScript and Vite production build.

**Exact selected-path recount — verified source/test head `fb5fb2e71896ce50b9778aa0dca76227832ac3f4`:** **72,192 shortest / 72,271 representative / 72,385 longest** player-facing words across 61 required entries and seven major choices, under full-attendance/full-cast assumptions. The optional Ananya design-arc close callback is excluded unless its optional arc flags are present; the shortest mainline estimate clears the 72,000-word editorial floor by 192 words. At 240 WPM this is approximately 5 h 01 min / 5 h 01 min / 5 h 02 min. These are selected-path text estimates, not measured runtime or a typical-playthrough prediction.

- C2-15, C2-16, C2-17, C2-19, C2-22, C2-23, C2-24, C2-25, C2-29, C2-32, C2-36 and C2-48 resolve through `getChapterTwoEarlyMainlineEvent`.
- C2-37 resolves through `getChapterTwoTaraMainlineEvent`, after resident arcs and C2-13 callbacks. This preserves the order: unfinished Tara arc first, then the one-shot C2-13 callback, then the separate C2-37 mainline scene. C2-37 does not set `tara-arc-1-complete` and does not replace the optional Tara arc.
- C2-48 and C2-37 share the same first-meeting recovery introduction. `met-tara` is set only if Candy has not already met Tara. C2-37 uses `c2-48-complete` to choose either the attended callback or the brief missed-scene recap, never both.
- C2-17's missed-introduction path sets the existing Meera acquaintance flag. C2-19 requires `met-ananya` and Ananya's scheduled presence.
- C2-22 selects one C2-43 wording callback from the recorded Devika flags. It does not invent a maintenance contact route; Isha is not scheduled at the noticeboard in this window.
- C2-23 is a Candy-only Tuesday-afternoon green-path observation on the deterministic rain day. It records temporary route conditions only and creates no diagnosis, repair, safety or bench decision.
- C2-32 resolves on Sunday 28 June evening at the grandparents' home. Ajja and Ajji are both present on their existing schedules; the scene is a single family conversation with no new chore or relationship effect.
- C2-55 resolves on Wednesday 24 June afternoon at the lake, when Ajja is present on his established schedule. The Wednesday slot avoids the Friday-afternoon Ajja personal-arc event, which otherwise would be suppressed by the earlier Chapter Two mainline resolver. It is presence-gated and does not advance time or add a relationship effect.
- C2-56 resolves Tuesday 16 June evening at Ravi Stores in world week two (15–21 June). It sets only the existing `visited-provision` discovery flag if absent and creates no purchase obligation.
- C2-58 resolves Monday 22 June evening at the Nayak home through Rohan's dedicated mainline event. Its four invitation outcomes remain mutually exclusive; each now carries the complete shared ending, and the scene is gated on Rohan's scheduled presence.
- C2-59 resolves Wednesday 24 June morning at the green path through a dedicated Meera mainline event placed before her optional photo-essay arc. Meera is present on her established schedule; the event sets only `met-meera` if needed and does not invent a client identity, fee or new deadline.
- C2-57 resolves Tuesday 23 June evening at the grandparents' home. It uses only the recorded prologue motivation flag, when present, and does not complete or replace any optional family-call stage.
- C2-67 resolves Sunday 21 June evening at the lake during the already-established Lake Lights Evening. A one-off date-index schedule places Ajja and Ajji there; unavailable neighbours are not spawned. The separate festival activity remains independent. Ajji's optional final arc stage is deferred to the next Sunday evening, when she is back at home.
- C2-61 resolves Wednesday 17 June evening at Meera's home, only after she is already known. Its dedicated scene covers her personal monsoon photo essay; the separate optional home-essay event remains available on later evenings.
- C2-60 resolves Saturday 20 June morning at the Shetty home, before the time-consuming C2-65 market visit. Isha and Deepa are both on their established schedules; the four design-feedback outcomes remain Isha's decision, with no chemistry or academic outcome added.
- C2-49 resolves Thursday 18 June afternoon at the Shetty home with Isha present. Its full private design exercise is non-advancing and does not create a public assignment or grant Isha authority over the trial.
- C2-50 resolves Tuesday 16 June afternoon at the market with Ajji, Ramesh and Leela on their established schedules. It sets only `visited-market` if absent; Ajji's separate plant-exchange arc remains available after the mainline visit.
- C2-52 resolves Wednesday 17 June afternoon at Corner Café with Nikhil on his all-days afternoon schedule. It uses only the existing `visited-cafe` and `cafe-talked-to-nikhil` flags, with conditional first-meeting recovery and no new Nikhil relationship record.
- C2-53 resolves through `getDevikaPersonalWorkBoundaryEvent` on Tuesday 23 June evening at Devika's home. It requires `met-devika` and her scheduled presence, uses the full personal work-boundary screenplay, and creates no relationship effect, client NPC or professional task. The legacy agreement/exception follow-ups remain separate and cannot occupy this Tuesday window.
- C2-16 uses Basavaraj's existing tea-stall presence; no new character relationship record is introduced.
- C2-24 keeps children unnamed; C2-25 does not turn absence into consent; C2-29 requires Ajji's presence; C2-36 does not assign Candy a volunteer or observer role.

C2-54 resolves on Sunday 21 June afternoon at Kavya's Bakery. It uses Kavya's established all-days afternoon presence, sets the existing `visited-bakery` discovery flag and `bakery-talked-to-kavya` conversation flag only when absent, and adds no relationship system, job, purchase obligation or new customer. C2-54 is included in the current 61/61 runtime-connection inventory above. Runtime connection is not a claim of full route playability or manual verification.

Verify game **#3756 passed** on exact head `354b3cf5b1b5814160223334dbe025538095090d`: **635/635 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3756](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52656077354).

---

## C2-15 / C2-17 / C2-19 early-scene runtime integration — 30 December 2026

- **C2-15 — Monday 15 June, morning, grandparents' home:** the event requires Ajja's scheduled presence. It carries Candy's observation and Ajja's own routine without claiming Ajja witnessed the same incident or making him responsible for inspection. The lake-walk invitation remains optional.
- **C2-17 — Wednesday 17 June, morning, green path:** the event requires Meera's scheduled presence. If `met-meera` is absent, the scene uses the first-meeting introduction and records the existing acquaintance flag/memory; otherwise it uses the already-known greeting. The generic Meera first-meeting/arc event is reserved away from this one window so it cannot pre-empt C2-17. If Meera is not present, the scene does not become a Candy-only fallback.
- **C2-19 — Friday 19 June, morning, Ananya's home:** the event requires the existing `met-ananya` flag and Ananya's scheduled presence. If either condition is absent, the private home scene is skipped; no drawing or private work is exposed.
- All three use a single linear continuation control. They add no major player choice, persistent task, schedule or new system.
- Verify game **#3732 passed** on exact source/test head `51c30d9287cc895a0b493cb010bb2005e3c04bd5`: **627/627 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3732](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52653487297).
- This supersedes the previous seven-of-61 runtime inventory: three additional required entries are now connected. The full Chapter Two route remains incomplete and has not been playtested.

---

## C2-20 / C2-62 / C2-78 / C2-84 runtime integration — 30 December 2026

- C2-20, **The road in Kabir's model**, is available at the Shetty home on Wednesday 24 June evening. It requires Kabir and Kiran to be around, introduces either when needed, records their existing meeting flags and closes the superseded Kabir arc-two stage. If missed, a one-time C2-20-missed state suppresses the stale Kabir arc until the C2-78 recovery.
- C2-62, **The house after the last light**, is available at the grandparents' home on Wednesday 24 June night only after C2-20 was attended. It records the book's move from the bag to the drawer and does not consume another time period. If C2-20 was missed, C2-62 is omitted rather than inventing the Kabir visit.
- C2-78, **The stop on a separate card**, is scheduled at the Shetty home on Saturday 27 June afternoon. If C2-20 and the optional earlier introduction were missed, the existing Kabir first-meeting event runs first and preserves the same afternoon window; C2-78 then follows. Its earlier-scene callback appears only when C2-20 was attended. It closes the superseded Kabir arc-two stage on both paths.
- C2-84, **The book on the shelf**, is the final scheduled mainline scene at the grandparents' home on Sunday 28 June night. It reads the C2-62 attended/missed book location and only includes the childhood-book callback when C2-62 completion is recorded. Completion records c2-84-complete and c2-84-book-shelved without advancing time.
- C2-14 appears on Monday 29 June. If C2-80 is eligible, it waits until the Monday-evening reply completes or is marked missed; otherwise it can close Monday morning. C2-80 and C2-84 callbacks are attendance-gated.
- Verify game **#3618 passed** on exact source/test head `e53c3b525437818bda19a4ed191cd604e4e7318c`: **617/617 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3618](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52616230601).
- Verify game **#3620 passed** on documentation head `8a70bedb93d684366b960a5f01f2da97cd7fdc79`: **617/617 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3620](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52616394846).
- Seven of the 61 required mainline entries are now connected to the runtime. The other **54 remain screenplay-only**; this is not full Chapter Two route integration or a timed playthrough.


---

## C2-74 missed-C2-16 dialogue order corrected — 30 December 2026

The missed-C2-16 path now places Shankar's introduction of Basavaraj before Basavaraj's ordinary greeting. The attended-C2-16 path keeps the familiar greeting. Basavaraj still introduces Shankar in the following exchange, so neither first-meeting state invents prior acquaintance or duplicates an introduction. The regression test checks the actual dialogue order, not merely the presence of the lines. No new flag, runtime behaviour, schedule or route is introduced.

---

## C2-83 mainline access separated from the optional Meera arc — 31 December 2026

The combined route audit found that C2-83 was gated on completion of the separate optional Meera photo-essay arc, even though its screenplay follows C2-61's independent personal monsoon-essay conversation. That made a numbered mainline scene depend on optional content and could suppress part of the counted mainline route. C2-83 now requires only `met-meera` and `c2-61-complete`, and the resolver presents it before the optional arc in the Wednesday 24 June evening window. Both interactions are non-time-advancing, so the optional arc remains available immediately after C2-83 or in its later home windows. If C2-61 was missed, C2-83 and its callback remain omitted. Regression tests cover the mainline-first order and optional-arc recovery.

---

## Expanded screenplay route-count checkpoint — 30 December 2026

PR #283 remains **open, draft and unmerged** on `avi/chapter-two-mainline-expansion-1`, based on `main` at `912dd4f2667a7a6112468115667c1c9915576d23`. The latest story/test head is `499f4958caa6a05925ed0a366b5ce750fd48ff5e`; Verify game **#3564 passed on that exact head** with **614/614 tests**, story/relationship validation, TypeScript checking and Vite production build. [Run #3564](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52611448159).

The exact selected-path route output from that run is **71,899 shortest / 71,978 representative / 72,092 longest** player-facing words across 61 required entries and seven major choices, under full-attendance/full-cast assumptions. The shortest path is **101 words below** the 72,000-word editorial floor. This is an editorial route estimate, not measured runtime or a typical-playthrough prediction. Do not pad mechanically.

The screenplay has **63 top-level headings**: 61 required entries plus optional C2-41 and C2-63. The route matrix has **63 dated rows**: 61 required entries plus the C2-28 morning alternative and C2-41 alternate; C2-63 remains optional and unscheduled. Canonical V1 chronology is Monday 15 June–Sunday 28 June 2026, with C2-14 closing Monday 29 June.

The C2-74 missed-C2-16 first-meeting recovery is author-only and excluded from the selected-path count. When Candy missed C2-16, Shankar introduces Basavaraj before Basavaraj's ordinary greeting; the already-met path retains the familiar greeting. The regression test checks this order without adding player-facing words or runtime flags.

Chapter One PR #371 remains open, draft and unmerged at source/test head `67168c7da5e9e7a153323d3d16562f8e05f15cf8`; Verify game **#3452 passed** on that exact head. No timed story-only playthrough, manual playtest, Android-device test, runtime integration or APK build is claimed. No rebase or merge, Chapter Three or gameplay integration during this story pass.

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

## C2-84 book-location and chapter-duration correction — 29 December 2026

C2-84's final continuity note now states the two valid retrieval states: drawer if C2-62 was attended, bag if missed; both paths place the book on the shelf. Regression assertions cover the states. The chapter opening and C2-14 close now consistently identify the approved two-week span.

An earlier exact-head parser result was 71,904 shortest / 71,983 representative / 72,097 longest; it is superseded by the later C2-74 recovery cleanup and Verify #3549 result in the latest checkpoint above. The current count is a selected-path editorial estimate, not measured runtime.

---

## Chapter Two chronology and verification gate — 29 December 2026

The V1 screenplay chronology is Monday 15 June–Sunday 28 June 2026, with the date-boundary close on Monday 29 June. The 61 required scene windows are being reconciled inside that fixed boundary.

Route-count regexes and regression assertions were corrected. Earlier 72,110 / 72,161 / 72,312 counts belong to older parser/screenplay hashes and are historical only. The current exact-head count is recorded in the 30 December verification checkpoint above; no measured runtime is claimed.

---

## C2-14 screenplay cleanup — 29 December 2026

Removed the author-only route-count/history tail from the player-facing screenplay. Historical verification is maintained in the route inventory. Corrected isolated exact-source parser result remains **72,110 shortest / 72,161 representative / 72,312 longest**. Node suite/CI not yet executed; no timed playthrough claimed.

---

## C2-70 Kavitha notebook progression — 29 December 2026

Kavitha's field notebook now includes a visible correction and an example of choosing to sketch a plant rather than remove a scarce specimen. This develops her personal curiosity and honest treatment of uncertainty outside the classroom. Added a regression assertion; +256 player-facing words.

Corrected isolated exact-source parser result: **72,110 shortest / 72,161 representative / 72,312 longest**. Node suite and CI not yet executed; no timed playthrough claimed.

---

## Route counter correction — 29 December 2026

The counter's attendance/missed-scene regexes were double-escaped and have been corrected. A regression test now guards the intended `\d` and `\s` tokens. Selected-path totals remain unverified until the corrected parser and Node suite execute on the exact head.

---

## C2-84 Ajji drawer remark gate — 29 December 2026

If Candy attended C2-62, Ajji may say the book had been taking up space in the drawer. If he missed C2-62 and the book remained in the bag, use the bag-neutral "Now you'll know where to find it" line. Full-attendance route count unchanged.

---

## C2-71 single-resident outcome — 29 December 2026

When exactly one eligible resident is present, that person reports the matched C2-28 outcome as an agreement already reached through ordinary conversations. Do not stage the disagreement, passerby exchange or lines/actions from a second resident. The observation sentence remains neutral across attendance states.

Arithmetic route estimate after the latest +1-word player-facing change: **72,040 / 72,091 / 72,242**; not a fresh parser run.

---

## C2-71 attendance contract — 29 December 2026

Eligible participants: Ananya, Meera, Devika and Deepa, only if already known and naturally present. Two or more use the full group review; exactly one reports the already-reached temporary decision without implying another resident is present; none means Candy-only observation with no claimed knowledge of the residents' decision. The final exit/reflection follows the same presence state.

Attendance instructions are author-only and excluded from player-facing route count. The full-attendance tokenizer delta is −7 words; arithmetic estimate **72,039 / 72,090 / 72,241**, not a fresh parser run.

---

## C2-71 attendance contract — 29 December 2026

Eligible participants: Ananya, Meera, Devika and Deepa, only if already known and naturally present. Two or more use the full group review; exactly one reports the already-reached temporary decision without implying another resident is present; none means Candy-only observation with no claimed knowledge of the residents' decision. The final exit/reflection must follow the same presence state.

---

## C2-62/C2-84 book-state chain — 29 December 2026

C2-62 moves the book from bag to drawer after the family conversation. C2-84 retrieves it from the drawer if C2-62 was attended, or from the bag if missed, then moves it onto the shelf. The charger remains on the bedside table. C2-14's callback is origin-neutral.

The current arithmetic selected-route estimate is **72,046 / 72,097 / 72,248** after a +10-word player-facing tokenizer delta; not a fresh parser run.

---

## C2-14 date-boundary sequence and attendance-neutral callbacks — 29 December 2026

C2-84 is Sunday 28 June night. C2-14 follows after the date changes to Monday 29 June as the date-boundary close, so its C2-84 callback is chronologically valid. The C2-65 market callback and C2-79 café callback now describe only the visit itself; they do not imply Isha/Tara or Ananya/Meera/Devika were present when their scenes' optional attendance gates were not met. No new flag or attendance assumption is introduced.

---

## C2-79 Ananya paper-bridge knowledge gate — 29 December 2026

If Candy attended C2-46 or C2-77, retain the existing callback to the children's bridge project. If he missed both, Ananya introduces the school project before mentioning the road extension. No earlier knowledge is assumed; no player task is created.

---

## C2-77 C2-46 knowledge gate — 29 December 2026

If Candy attended C2-46, retain the existing bridge callback. If he missed it, Ananya introduces the children's paper-bridge school project and Candy asks what they are testing; do not assume he heard the earlier call. This author-only variation does not affect the selected-path count.

---

## C2-84 physical-state continuity — 29 December 2026

C2-62 leaves the book in Candy's bag and the charger on the bedside table. C2-84 now preserves those states and makes the visible action bag-to-shelf; the missed-C2-62 fallback uses the same current state. No offscreen drawer move is assumed.

---

## C2-79 Nikhil greeting gate — 29 December 2026

If Candy attended C2-52, Nikhil recognises him and uses the familiar "Same table?" greeting. If C2-52 was missed, Nikhil introduces himself as the café owner and offers the window table. No persistent route flag is created.

---

## Chapter Two schedule/callback audit — 29 December 2026

All 61 required route entries have distinct date/period windows. The only planned overlap is optional C2-41 as an alternative to C2-28's Sunday-morning segment. C2-28's morning and afternoon segments are separate visits. All twenty-one C2-64–C2-84 entries have attendance-gated callbacks in C2-14; C2-71 additionally requires an eligible resident-led evening check-in.

The late first-meeting recovery corrections are recorded in C2-21, C2-74, C2-76, C2-78, C2-79, C2-80 and C2-81. These blocks are author-only and excluded by the route counter. Exact-head Verify #3234 reports 26 first-meeting recovery blocks / 1,533 words excluded from the full-attendance count.

---

## Late Chapter Two first-meeting recovery corrections — 29 December 2026

The late-scene recovery chain now covers Kiran at C2-21 and C2-80, Sandeep at C2-81, Nikhil at C2-79 and Kabir at C2-78. Kiran uses existing `met-kiran-shetty`; Kabir uses existing `met-kabir`; Sandeep's first meeting is recorded in the existing resident acquaintance record; Nikhil's introduction is local to C2-79 and creates no persistent route flag. Known residents do not receive duplicate introductions.

Historical checkpoint only: the then-current author-only recovery exclusions were counted as 23 blocks / 1,331 words, with an arithmetic estimate of 72,036 / 72,087 / 72,238. This is superseded by the exact-head #3229 parser result above (26 blocks / 1,533 words; 72,352 / 72,403 / 72,554).

---

## C2-78 acquaintance recovery — 29 December 2026

If Candy has not met Kabir after C2-20, the existing `kabir-first-meeting` event runs first in C2-78's Saturday-afternoon window. C2-41 occurs the following morning and is not a prerequisite. If C2-20 and C2-78 are both missed, optional C2-41 can introduce Kabir on Sunday. Known residents receive no duplicate introduction.

---

## Current selected-route estimate after late-scene polish — 29 December 2026

Historical arithmetic checkpoint: the 61-entry route structure and seven major choices were unchanged after C2-71/C2-84 common-prose edits. The 72,036 / 72,087 / 72,238 figures were a differential estimate and are superseded by the exact-head #3229 parser result at the top of this document.

That historical differential estimate was not an exact-head parser execution. The exact #3229 result and its assumptions are recorded at the top of this document. Do not use the older 36-word margin as the current route margin.

---



## Exact selected-route recount — 28 December 2026

The route counter now covers **61 required Chapter Two screenplay entries**, including the twenty-one new scenes C2-64–C2-84. It selects one branch at each of the seven major choices and matches C2-66/C2-71 follow-through outcomes to the same C2-28 choice selected earlier. Full-attendance callback paragraphs are included; author-only recovery/fallback text and conditional markers are excluded.

- **Shortest:** 72,319 words — approximately **5 h 1 min** at 240 WPM.
- **Representative:** 72,370 words — approximately **5 h 2 min**.
- **Longest:** 72,521 words — approximately **5 h 2 min**.
- The shortest route clears the approved 72,000-word lower bound by **319 words**. The 5-hour minimum is met; the route remains below the 6-hour upper end.
- Exclusions: 18 first-meeting recovery blocks / 1,037 author-only words; one C2-12 household-memory catalogue / 40 words; the C2-22 Candy-only presence fallback / 340 words; optional C2-04/C2-13/C2-41/C2-63 and C2-28 morning. Seven major choices remain.
- This is a selected-path word-count estimate under full-attendance/full-cast assumptions, not measured runtime or proof that all screenplay entries are integrated into the current Android build. The exact committed counter logic was evaluated against the exact screenplay snapshot; GitHub CI and the Node test suite have not been run.

The screenplay's date boundary is Monday 29 June, after Sunday 28 June. Runtime date-boundary integration remains with Mira for the later systems-integration phase; Avi has not modified Mira-owned runtime files.


## Exact selected-route recount — 28 December 2026

The route counter now includes all **60 required Chapter Two screenplay entries** and matches C2-66/C2-71's four follow-through outcomes to the same C2-28 choice selected earlier. It strips first-meeting recovery blocks, author-only fallback instructions and conditional markers, and counts the full-attendance version of named resident appearances.

- **Shortest:** 68,385 words
- **Representative:** 68,436 words
- **Longest:** 68,587 words
- At 240 WPM: approximately **4 h 45 min** on the shortest route.
- The shortest route remains **3,615 words below** the approved 72,000-word lower target (5 hours at 240 WPM). The 5–6-hour Chapter Two target is therefore not yet met.
- Exclusions: 18 first-meeting recovery blocks / 1,037 author-only words; one C2-12 household-memory catalogue / 40 words; the C2-22 Candy-only presence fallback / 340 words; optional C2-04/C2-13/C2-41/C2-63 and C2-28 morning. Seven major choices remain.
- This is a selected-path word-count estimate under full-attendance/full-cast assumptions, not measured runtime or proof that the new screenplay entries are integrated into the current Android build. No CI or Node test run is claimed.

Superseded chronology note (29 December): the screenplay no longer closes on Monday 6 July. V1 is two weeks, ending Sunday 28 June, with C2-14 on Monday 29 June. Runtime date-boundary integration remains unmerged.
# Chapter Two — Route and Knowledge Matrix

**Status:** Editorial route specification; screenplay-only additions are not runtime content.  
**Campaign window:** Monday 15 June–Sunday 28 June 2026 (two weeks), with C2-14 closing on Monday 29 June.  
**Purpose:** Separate the intended main story from optional encounters, alternative routes, and facts Candy is not entitled to know.

This document reconciles the current Chapter Two master screenplay with the existing runtime status and scene map. It is not an implementation contract for flags or resolver code. The runtime remains authoritative for what is currently playable.

## 1. Route layers

### Existing runtime anchors

| Scene | Current status | Route treatment |
|---|---|---|
| C2-01 — A place people use differently | Implemented shared-space opening | Main story anchor. Only residents already met and actually around may appear. |
| C2-12 — A week on the ground | Implemented shared-space trial | Main story anchor after the opening route. Preserve all four outcomes; do not imply a trial result if the player missed it. |
| C2-14 — The next week begins | Date-boundary close | Main story close on Monday 29 June. If C2-80 is eligible, wait for its evening completion or missed marker; otherwise close in the morning. C2-28 and C2-47 outcome memories appear only for the attended choice; C2-61, C2-57, C2-20, C2-67, C2-65, C2-46 and C2-32 memories require their own completion flags. All other personal callbacks remain attendance-gated, and the close adds no time advance. |

### Existing optional runtime encounters

C2-02, C2-03, C2-04, C2-05, C2-06, C2-07, C2-08, C2-09, C2-10, C2-11 and C2-13 remain optional runtime content. They may add relationship texture and personal memories, but they do not gate the central Chapter Two close.

- C2-04 is the Ajji plant-sharing conversation. It is optional, despite an earlier screenplay label calling it a main-story anchor. The master scene map now corrects that label.
- C2-13 is the optional callback window for Meera, Tara, Rohan, Kabir, Deepa and Devika. It is not required exposition. Its Saturday/Sunday window must not pre-empt C2-37 (Tara, Saturday evening) or C2-32 (grandparents, Sunday evening); keep the callbacks lower priority or omit them when the mainline scene occupies the period.
- Earlier short versions of C2-02/C2-03/C2-05–C2-11 must not be scheduled as duplicate encounters when their longer screenplay material is later integrated. Preserve their distinct memories only when the player actually saw the optional runtime scene.

### Runtime counterparts and numbered-scene crosswalk — updated 30 December 2026

The free-roam character resolver returns the first available event in its priority order; it does not play every eligible event as a chapter sequence. This table distinguishes direct numbered-mainline integrations from optional authored arc counterparts and thematic parallels. A related optional event is not proof that the numbered screenplay scene is integrated; rows marked dedicated mainline are direct scene connections.

| Screenplay topic | Current runtime event | Actual runtime availability | Editorial treatment |
|---|---|---|---|
| C2-04 — Ajji's cuttings | `c2-ajji-cuttings` | Grandparents' home, Tuesday/Wednesday/Friday evenings, from world week 2; one-shot until complete. | Existing optional plant-sharing beat. Keep optional; do not add a duplicate mandatory visit. |
| C2-17 — A photograph can wait | `c2-17-meera-photograph-can-wait` | Green path, Wednesday 17 June morning (week 2); requires Meera's scheduled presence. If `met-meera` is absent, the first-meeting recovery sets the existing acquaintance flag before the conversation; if Meera is not present, skip the scene and retain C2-59 as the next public first-meeting recovery. | Dedicated numbered mainline scene. The separate optional `meera-arc-path` remains distinct and retains its own knowledge and consent state; it is not a substitute for C2-17. |
| C2-21 — The work that cannot be promised | `c2-21-kiran-report-boundary` | Shetty home, Friday 26 June evening (week 3); requires Kiran's scheduled presence. | Dedicated mainline report-boundary scene; one C2-44 callback or neutral missed-scene fallback, with first-meeting recovery only if still needed. It does not claim an inspection or repair. |
| C2-28 — Two hours, two different squares | `c2-28-morning-quiet-view` / `c2-28-busy-square-observation` | Sunday 28 June: morning green path (no time advance; Meera if scheduled) and afternoon town square (separate trigger). | Dedicated mainline integration with safe resume, exact C2-17 first-meeting recovery, the unnamed passer-by exchange and four distinct reversible outcomes. No formal contact route or monitoring duty is created. |
| C2-26 — A game without a host | `c2-26-rohan-game-without-host` | Nayak home, Thursday 25 June evening (week 3); requires Rohan's scheduled presence. | Dedicated mainline scene using the full screenplay, exact C2-58 first-meeting recovery, one matching callback or missed-scene recap, and a single continuation. It records the shared game without making Candy a regular player. |
| C2-32 — The hour when nobody stops | `c2-32-grandparents-evening` | Grandparents' home, Sunday 28 June evening (week 3); Ajja and Ajji are both on their existing home schedules. | Dedicated mainline family scene; one continuation, no new furniture system, player chore or relationship progression. |
| C2-42 — Deepa's shade perspective | `c2-deepa-shade` | Shetty home, any morning from week 2, until completed. | Existing optional runtime counterpart. The screenplay's Monday date is not a hard runtime appointment. |
| C2-42 — The shade changes before the day does | `c2-42-deepa-shade-and-privacy` | Shetty home, Monday 22 June morning (week 3); requires Deepa's scheduled presence. | Dedicated mainline scene with first-meeting recovery if needed. Preserves school-drawing privacy and realistic plant-care boundaries; the legacy `c2-deepa-shade` event is suppressed after completion. |
| C2-43 — Devika's agreement wording | `c2-devika-agreement` | Devika's home, Tuesday or Thursday evening from week 2; requires `met-devika`. | Existing optional runtime counterpart. Do not schedule it if Devika has not been introduced. |
| C2-43 — What an agreement can actually promise | `c2-43-devika-agreement-boundary` | Devika's home, Thursday 18 June evening (week 2); requires `met-devika` and her scheduled presence. | Dedicated four-outcome mainline scene. The wording stays voluntary and does not assign repairs, money collection or coordinator authority; the earlier C2-06/C2-11 source scenes remain consolidated here. |
| C2-44 — Kiran's professional boundary | `c2-44-kiran-professional-boundary` | Shetty home, Monday 22 June evening (week 3); requires Kiran's scheduled presence. | Dedicated mainline scene with first-meeting recovery if needed. The legacy `c2-kiran-repair` remains optional only when the numbered Kiran scenes are missed; it is suppressed after C2-44, C2-20 or C2-21 completes. |
| C2-45 — The time they can actually give | `c2-45-nayak-availability` | Nayak home, Sunday 21 June morning (week 2); Kavitha and Sandeep are both on their existing home schedules. | Dedicated mainline scene. First-meeting recovery checks existing familiarity records and writes ordinary memories only; no new resident route flag, meeting promise or volunteer duty. |
| C2-46 — A room that has to be lived in | `c2-46-ananya-room-followup` | Ananya's home, Tuesday 23 June morning (week 3); Ananya is present even for first-meeting recovery. | Dedicated follow-up with a C2-51 callback or neutral brief recap if missed; reuses the exact Chapter One Ananya introduction if still needed. The client remains unnamed and Candy is not made an assistant or client. |
| C2-47 — The photograph that stays in the folder | `c2-47-meera-photo-consent` | Green path, Friday 26 June morning (week 3); Meera present, with first-meeting recovery if needed. | Dedicated four-choice consent scene. C2-17 callback or missed recap appears before the choice; C2-49 callback or missed fallback appears after it. A missed scene defaults to private-folder privacy and sets `meera-arc-2-complete` without implying consent or resident approval. |
| C2-51 — The sample in the daylight | `c2-51-ananya-market-brief` | Morning market, Thursday 18 June morning (week 2); Ananya is present for the scene and first-meeting recovery. | Dedicated mainline conversation; reuses the exact Chapter One Ananya introduction if needed. The client remains unnamed and Candy receives no design task or contract. |
| C2-53 — The question that can wait until morning | `c2-53-devika-work-boundary` | Devika's home, Tuesday 23 June evening (week 3); requires `met-devika` and her scheduled presence. | Dedicated mainline personal work-boundary scene, separate from C2-43's shared-space wording. The legacy agreement/exception events remain separate optional follow-ups, not substitutes for C2-53. |
| Optional Isha print test | `c2-isha-print-test` | Shetty home, Saturday morning from week 4; requires `isha-arc-3-complete`. | Separate optional follow-up after the week-three C2-60 coursework conversation; it does not replace or count as C2-60. The later window avoids competing with C2-60 for Isha's Saturday-morning availability. |
| C2-61 — Meera's independent monsoon essay | `c2-61-meera-personal-photo-essay` | Meera's home, Wednesday 17 June evening (week 2); requires `met-meera` and Meera's scheduled presence, following C2-17's casual invitation. | Dedicated numbered mainline personal project. It is distinct from the existing optional `c2-meera-photo-essay` arc. C2-83 requires only C2-61 completion and is resolved before the optional arc in the Wednesday 24 June evening window; the optional arc remains available afterwards because neither interaction advances time. If C2-61 is missed, C2-83 is omitted. |

Additional thematic parallels remain separate from the numbered mainline: `c2-kabir-bridge` is a week-3-or-later Saturday-afternoon Shetty-home event; `c2-rohan-game-night` is a separate week-3-or-later Monday/Thursday-evening Nayak-home event and is not the now-integrated C2-26 scene; `c2-tara-rehearsal-message` remains a week-3-or-later Monday/Wednesday/Thursday-afternoon Nayak-home event; and `c2-deepa-shade` remains an optional fallback only if C2-42 is missed. C2-44 and C2-21 now own their numbered Kiran windows; the legacy `c2-kiran-repair` is suppressed after any of those mainline scenes completes.

### Screenplay-only mainline candidates

No required numbered mainline entries remain unconnected to dedicated runtime scenes. This is a source-inventory milestone only; route accessibility and full chapter verification remain separate gates. Some topics already have optional runtime arc counterparts under different event IDs and availability windows; see the crosswalk below. A related runtime event does not mean the screenplay scene has been integrated verbatim or become mandatory. Their date windows are intended production anchors, not proof that a player can currently encounter the numbered scene.

C2-41 is an optional Sunday-morning Shetty-home alternative to C2-28's green-path morning segment. It follows C2-78's Saturday bus-stop-card scene and advances Kabir's model from the loose stop to a pedestrian path from the second building. If C2-78 was missed, he explains the card without claiming Candy saw it; if C2-20 was missed, he briefly recaps the road bend. It remains optional and does not displace C2-28 afternoon.

### Shared-period follow-through timing

Nine pairs of required scenes share a calendar period at different locations. The secondary interaction in each pair is non-advancing, allowing the player to visit both locations before the period ends; where necessary, the secondary scene was changed to no-time. The paired primary scene keeps its normal time cost. **For a route that attends both, complete the no-time secondary scene first, then travel to and complete the primary scene.** The primary scene consumes the period; reversing the order means the secondary scene is no longer available.

- Mon 22 Jun morning: C2-75 (Ajji's breakfast) does not advance time; C2-42 retains its normal cost.
- Mon 22 Jun evening: C2-58 (Rohan's invitation) does not advance time; visit the Nayak home first, then C2-44 at the Shetty home, which retains its normal cost.
- Tue 23 Jun morning: C2-74 (Shankar's tea-stall conversation) does not advance time; C2-46 retains its normal cost.
- Wed 24 Jun evening: C2-83 (Meera's folder follow-through) resolves first after attended C2-61 and does not advance time. The separate optional `c2-meera-photo-essay` scene remains available immediately afterwards in the same window or on a later scheduled evening; C2-20 retains its normal time cost at the Shetty home afterwards.
- Thu 25 Jun afternoon: C2-68 (Isha's composition follow-through) does not advance time; C2-22 retains its normal cost.
- Thu 25 Jun evening: C2-72 (Appa's phone call) does not advance time; C2-26 retains its normal cost.
- Fri 26 Jun morning: C2-77 (Ananya's paper-bridge follow-through) does not advance time; C2-47 retains its normal cost.
- Sat 27 Jun afternoon: C2-78 (Kabir's stop-card follow-through) does not advance time; C2-12 retains its normal cost.
- Sat 27 Jun evening: C2-73 (Nandini's sample-lesson call) does not advance time; C2-37 retains its normal cost.

These are event-level time-cost adjustments only. Dates, periods, locations, character-presence gates, story text, and the seven approved major choices remain unchanged.

The other required scenes that share a calendar period were checked against their existing time costs and prerequisite order. They do not require further timing changes:

- Wed 24 Jun afternoon: C2-55 and C2-69 are no-time interactions; complete both before C2-24, which keeps its normal time cost. If Tara is not yet known, her first-meeting recovery is also non-advancing in this Wednesday window and must precede C2-69.
- Fri 26 Jun evening: C2-81 is non-advancing and can precede C2-21.
- Tue 23 Jun evening: C2-57 is non-advancing and can precede C2-53.
- Wed 24 Jun morning: C2-59 is non-advancing and can precede C2-76.
- Sat 27 Jun morning: C2-60 is non-advancing and can precede C2-70.
- Wed 24 Jun night: C2-62 and C2-64 are both non-advancing; C2-62 remains gated on the attended C2-20 scene.
- Sun 28 Jun evening: C2-32 and C2-71 are both non-advancing; C2-71 follows C2-32's completion or missed marker.
- Sun 28 Jun night: C2-82 and C2-84 are both non-advancing; C2-84 follows C2-82.
- Wed 24 Jun evening at Meera's home: the existing optional `c2-meera-photo-essay` scene is also non-advancing. It can be completed immediately before C2-83 in the same window, after C2-61 was attended; C2-20 remains available at the Shetty home afterwards.

Across all seventeen same-period groupings, the full-attendance route therefore has a valid order without changing a date or schedule. The route parser remains an editorial selected-path counter, not a runtime simulator or proof of a completed playthrough.

## 2. Intended main-story sequence

| Date / period | Scene | Location / cast | Route and story purpose |
|---|---|---|---|
| Mon 15 Jun, morning | C2-15 | Ajja; home / square observation | Establish that one observation is not the whole story. |
| Mon 15 Jun, evening | C2-29 | Square edge, then grandparents' home; Candy and Ajji in the return-home coda | The square observation remains independent; the home coda gives Candy and Ajji a brief exchange about his technology curiosity. |
| Tue 16 Jun, morning | C2-16 | Old Junction tea stall; Basavaraj | Practical route knowledge shaped by the traveller's needs. |
| Tue 16 Jun, afternoon | C2-50 | Morning market; Ajji, Ramesh, Leela | Family familiarity and Ajji's independent market routine. |
| Tue 16 Jun, evening | C2-56 | Ravi Stores; Ravi | Ravi recognises Candy through the grandparents' long-standing connection. |
| Wed 17 Jun, morning | C2-17 | Green path; Meera | First-meeting recovery or established photography conversation; consent and context. Meera casually invites Candy to view her separate personal photo essay at home later that evening. |
| Wed 17 Jun, afternoon | C2-52 | Corner Café; Nikhil | First unhurried café visit; the café has its own rhythm. |
| Wed 17 Jun, evening | C2-61 | Meera's home; Meera | Independent monsoon photo-essay seed, following C2-17's casual invitation; only if Meera has already been introduced. Skip the home visit if she is still unknown. |
| Thu 18 Jun, morning | C2-51 | Morning market; Ananya | Ananya tests samples against a room's actual use; the same Chapter One first-meeting line is used if needed. |
| Thu 18 Jun, afternoon | C2-49 | Isha's design work | Introduce the page/proof before the later notice test. |
| Thu 18 Jun, evening | C2-43 | Devika's home; Devika | Plain-language agreement limits; no general maintenance rota or assumed consent. |
| Fri 19 Jun, morning | C2-19 | Ananya's home; Ananya | Two viable layout options and a clear professional recommendation, alongside the household's flexible plans around her husband's changing work travel. |
| Fri 19 Jun, evening | C2-48 | Nayak home; Tara | Tara tests how an outside listener hears the transition, keeps her competitive spark, and decides to take one precise question to rehearsal. |
| Sat 20 Jun, morning | C2-60 | Shetty home; Isha and Deepa | Non-advancing coursework conversation; Deepa offers a non-designer first impression and Isha retains the design decision. Complete before leaving for the market. |
| Sat 20 Jun, morning | C2-65 | Morning market; Candy, vendors and visitors | Established Monsoon Welcome Market; distinct from the ordinary Tuesday market visit. The time-consuming market visit follows the no-time C2-60 home scene. |
| Sat 20 Jun, afternoon | C2-01 | Town square; eligible met residents | Existing shared-space opening anchor. |
| Sun 21 Jun, morning | C2-45 | Nayak home; Kavitha and Sandeep | Family availability and a written note; they check whether either can collect Tara after rehearsal without promising before checking work or her preference. |
| Sun 21 Jun, afternoon | C2-54 | Kavya's Bakery; Kavya | Small-batch craft decision through a monsoon shower; she reads the dough and customer wait without promising an exact time. |
| Sun 21 Jun, evening | C2-67 | Lakeside gathering area; Candy, Ajja, Ajji; neighbours only if known and present | Established Lake Lights Evening; quiet family outing and public gathering, separate from the ordinary C2-55 lake walk. |
| Mon 22 Jun, morning | C2-75 | Grandparents' kitchen; Candy and Ajji | Quiet shared breakfast, not a chore or cooking tutorial. |
| Mon 22 Jun, morning | C2-42 | Shetty home; Deepa | Her school-administrator perspective on student work and permission, alongside shade and children's use; no maintenance duty. |
| Mon 22 Jun, afternoon | C2-25 | Noticeboard; Candy | Written update carries Devika's revised wording and the availability note; absence is not consent. |
| Mon 22 Jun, evening | C2-58 | Nayak home; Rohan | Earlier choice about a future group invitation; C2-26 later shows a more relaxed game with Candy. |
| Mon 22 Jun, evening | C2-44 | Shetty home; Kiran | Distinguish observation, report and professional inspection. |

| Tue 23 Jun, morning | C2-74 | Old Junction tea stall; Candy, Basavaraj and Shankar | Shankar's retired-conductor perspective; requires a one-off Shankar tea-stall presence window, not a recurring schedule. |
| Tue 23 Jun, morning | C2-46 | Ananya's home; Ananya | Follow through on the client's room-use problem; an offscreen family call about a paper-bridge school project briefly interrupts, then a personal exchange lets Candy reflect on his own unsettled room without turning it into a design task. |
| Tue 23 Jun, afternoon | C2-23 | Rain-affected route; Candy | Weather observation only; no repair diagnosis or emergency. |
| Tue 23 Jun, evening | C2-57 | Grandparents' home; Lakshmi and Nandini by phone | Mainline family conversation about the longer stay; distinct from optional multi-stage calls, no visit date promised. |
| Tue 23 Jun, evening | C2-53 | Devika's home; Devika | Protect work quality and personal time. |
| Wed 24 Jun, morning | C2-59 | Green path; Meera | If needed, first-meeting recovery in a public setting; then Meera separates the added visit/edit request from the agreed set. The client confirms the original delivery, while extra images remain unbooked. |
| Wed 24 Jun, morning | C2-76 | Sahana Pharmacy; Candy and Sahana | First mainline interaction with the scheduled pharmacist; general product-label clarity and privacy, no purchase required. |
| Wed 24 Jun, afternoon | C2-55 | Lake path; Ajja | Candy joins an established walk without creating an obligation. |
| Wed 24 Jun, afternoon | C2-69 | Nayak home; Tara and Candy, after `met-tara` | Follow-through in Tara's established weekday-afternoon home window; her first-meeting event has priority and C2-69 is omitted if `met-tara` is still absent. |
| Wed 24 Jun, afternoon | C2-24 | Corner / after-school space | Show shared everyday use without forcing a named resident into the scene. |
| Wed 24 Jun, evening | C2-83 | Meera's home; Candy and Meera | Meera chooses to keep her personal photo essay private and unfinished for now; no publication or romance milestone. |
| Wed 24 Jun, evening | C2-20 | Shetty home; Kabir, Kiran | Kabir tests his own model; Kiran asks questions but does not take over. |
| Wed 24 Jun, night | C2-62 | Grandparents' home; Candy, Ajja and Ajji | Quiet family midpoint; Candy's own science/computer interests appear alongside the grandparents' independent routines, without creating a task or attendance obligation. |
| Wed 24 Jun, night | C2-64 | Grandparents' veranda and lane; Candy, Ajja, Ajji; known neighbours only when naturally present | Brief neighbourhood power cut creates an ordinary shared moment across verandas. No emergency, new duty or recurring event. |
| Thu 25 Jun, afternoon | C2-68 | Shetty home; Isha and Candy, after `isha-arc-3-complete` | Conditional mainline follow-through in Isha's existing Thursday-afternoon window; she chooses the composition version she wants to continue. |
| Thu 25 Jun, afternoon | C2-22 | Noticeboard; Candy alone | Test whether a newcomer can understand the proposed trial and its unresolved details. No Isha presence is scheduled at the board; Devika's selected wording emphasis remains in the written note. |
| Thu 25 Jun, evening | C2-72 | Grandparents' home; Candy and Raghav by phone | One-time father-son call, warm and independent of C2-57. |
| Thu 25 Jun, evening | C2-26 | Nayak home; Rohan | Friendship develops through a shared game and an honest exchange about gaming habits, without a hosting duty or pressure to replace an old routine. |
| Fri 26 Jun, morning | C2-77 | Ananya's home; Candy and Ananya; children offscreen | Paper-bridge family follow-up from C2-46; Candy remains a guest. |
| Fri 26 Jun, morning | C2-47 | Green path; Meera | Truthful editorial selection; no unconsented passer-by is used. |
| Fri 26 Jun, afternoon | C2-36 | Shared-space area; Candy | Approach the trial as an ordinary user, not an organiser. |
| Fri 26 Jun, evening | C2-81 | Nayak home; Sandeep and Candy | Sandeep adjusts a delayed delivery schedule responsibly; no unsafe pressure or player task. |
| Fri 26 Jun, evening | C2-21 | Shetty home; Kiran | Distinguish an observation from a professional inspection or promise. |

| Sat 27 Jun, morning | C2-70 | Nayak home, veranda; Kavitha and Candy | Kavitha's personal field notebook reveals her interest in biology outside teaching and family logistics. |
| Sat 27 Jun, afternoon | C2-78 | Shetty home; Candy and Kabir | Kabir's detachable bus-stop card advances his own model without an adult deciding for him. |
| Sat 27 Jun, afternoon | C2-12 | Town square; eligible met residents | Existing trial anchor; retain four distinct participation outcomes. |
| Sat 27 Jun, evening | C2-73 | Candy's room/veranda; Candy and Nandini by phone | Nandini tests the course sample and chooses to compare another course before deciding. |
| Sat 27 Jun, evening | C2-37 | Town square; Tara and Candy, after rehearsal | A modest post-rehearsal reflection; Tara chooses when to stop revising. |
| Sun 28 Jun, morning | C2-28 morning segment | Green path; Meera where available | Optional quiet-view route. It may be missed without blocking the afternoon segment. |
| Sun 28 Jun, morning | C2-79 | Corner Café; Candy and Nikhil. Ananya, Meera and Devika are not scheduled there. | Current playable route is a Nikhil-only café visit; the conditional three-neighbour exchange is excluded from the current route and word count. Do not add a one-off presence window. |
| Sun 28 Jun, morning (alternate) | C2-41 | Shetty home; Deepa and Kabir | Optional household alternative to C2-28 morning; not an extra mandatory stop. |
| Sun 28 Jun, afternoon | C2-28 afternoon segment | Square; Candy and an unnamed local user already present | Candy offers one observation in response to the user's question; the user passes it to residents informally, who make their own decision. Runs even if the morning was missed. |
| Sun 28 Jun, afternoon (evening if C2-28 missed) | C2-66 | Town square; Candy; eligible known residents only if naturally present | First ordinary follow-through to the temporary trial. If Candy attended C2-28, show the selected limited next step; if he missed it, retain the C2-12 temporary arrangement without inventing an outcome. The scene remains available on the Candy-only path; resident dialogue appears only for already-known residents who are actually present. No special presence window or recurring meeting is required. |
| Sun 28 Jun, evening | C2-32 | Grandparents' veranda; Ajja and Ajji | Ordinary household close; preserve both grandparents' independent routines. |
| Sun 28 Jun, evening | C2-71 | Town square; Candy; eligible known residents only if naturally present | Evening check-in after the first follow-through; no permanent decision. Use one of the four C2-28 outcomes only if Candy attended that review; if he missed it, resident-present paths describe the current temporary arrangement without assigning an outcome, while Candy-only remains visible-state only. The scene is available without residents; their dialogue is conditional on natural presence. No special presence window or recurring meeting is required. |
| Sun 28 Jun, night | C2-82 | Grandparents' veranda; Candy, Ajja and Ajji | Quiet family pause before the date boundary; no farewell or stay-length decision. |
| Sun 28 Jun, night | C2-84 | Candy's room; Candy, Ajja and Ajji nearby | Candy moves the book from drawer to shelf; a small personal follow-through, not a stay-length decision. |
| Mon 29 Jun, evening | C2-80 | Shetty home; Candy and Kiran | Follow-up to C2-21's Friday 26 June report, or to the earlier Kiran repair/boundary thread if C2-21 was missed. When eligible, C2-14 waits until C2-80 completes or is marked missed after the evening window. |
| Mon 29 Jun, date boundary | C2-14 | First-person date-boundary transition | Close after C2-84 and any eligible C2-80 Monday-evening reply; C2-80, C2-84 and C2-66 callbacks are attendance-gated and use only recorded knowledge. |

**Row-count note:** The 63 dated rows represent 61 required scene IDs plus two optional/alternate entries: the C2-28 morning observation segment and the C2-41 alternate. C2-28 afternoon is the required mainline segment.

**C2-04 optional window:** prefer Wednesday 17 June evening at the grandparents' home. Tuesday 16 June evening is already assigned to C2-56 and Friday 19 June evening to C2-48; those windows should not be displaced. Keep the plant-sharing scene optional; do not count it as a mandatory main-story scene.

## 3. Knowledge and authorship invariants

- **Shared-space attendance:** C2-01 and C2-12 include only residents who are actually around and whom Candy has already met. Lead priority is Ananya, then Meera, then Devika, but only among eligible present residents; there is no neutral Ananya fallback. If none are eligible, each anchor remains a Candy-only observation. Its major choice records Candy's private perspective and cannot set a resident agreement or alter the residents' next step. A scene outline is not permission to spawn a character.
- **Cross-scene knowledge:** C2-12 may carry forward Candy's C2-01 choice only when C2-01 was a resident-led conversation and an eligible resident actually heard him. If C2-01 was Candy-only or missed, his private choice cannot explain the residents' later trial arrangement, notes or decisions; those must stand as resident-led developments independent of Candy.
- **C2-28 input:** the unnamed local user asks for Candy's observation and agrees to pass it along informally. The four-option choice is a recommendation, not a decision. C2-66 and C2-71 show the residents' own assessment and selected next step. If C2-28 is missed, do not attribute Candy's view or a relayed comment.
- **Devika introduction prerequisite:** C2-43 remains gated by `met-devika`. Chapter One's mandatory Thursday 11 June 2026 market-folder encounter in PR #371 introduces Devika: both folder-return choices converge on `thursday-devika-intro`, whose entry sets `met-devika`. This precedes C2-43's Thursday 18 June evening home visit by one week. There is no Wednesday 17 June tea-stall fallback in the current Chapter One runtime; if a future route change makes the market encounter missable, keep C2-43 gated until a valid introduction rather than inventing prior knowledge.
- **Participation:** listening, observing, helping briefly and declining to take responsibility remain valid approaches. Candy does not become the organiser or the person who must solve the square.
- **Meera:** consent belongs to the photographed person and Meera. A private contact sheet, unshared conversation or unconsented portrait cannot become public knowledge or public material.
- **Devika:** draft wording is not public until she or the residents actually share it. Her professional explanation is not legal authority over the residents.
- **Kiran:** noticing a possible maintenance issue is not a completed inspection, repair or safety certification.
- **Plant care versus maintenance:** Chapter One's provisional watering sheet covers only volunteered plant-watering days. It does not create a public maintenance rota, assign repairs or establish permanent responsibility for the shared square.
- **Kabir:** the model town remains his project. It is not evidence about the real square and adults do not take over its design.
- **Isha and Tara:** their work remains theirs; Candy may offer feedback but does not become designer, group leader or romantic partner.
- **Rohan:** a game-night or equipment conversation does not make him the permanent host or technical support person.
- **Family:** Lakshmi and Nandini callbacks use only the actual completed call-stage flags. Daily messages are not duplicated by scripted scenes.
- **Missed encounters:** absence is not rejection. No later line may claim Candy attended, heard or saw an optional scene he missed.
- **C2-62 family midpoint:** it requires no optional neighbour encounter or prior flag. Ajja and Ajji's welcome is not conditional on Candy helping, attending every routine or providing a daily report. Its closing laptop/science-video beat reflects Candy's established interests and personal rhythm; it does not create a new activity system or sleep mechanic.

## 4. Resolver and schedule constraints

The current character-event resolver checks existing personal arcs and character-specific Chapter Two events before shared-space, household and callback events. It returns the **first non-null event** for the current location/window; it does not queue every eligible event for the player. New screenplay scenes must not be integrated by suppressing an unfinished higher-priority arc. The current resolver order in `src/story/arcs/index.ts` is:

1. Ananya's existing arc.
2. Meera's existing and Chapter Two arcs.
3. Devika's existing, Chapter Two and exception arcs.
4. Youth arcs, then Isha, Tara, Kabir and Rohan Chapter Two arcs.
5. Grandparent arcs and Ajji's Chapter Two arc.
6. Shared-space arc.
7. Shetty-household arc.
8. Chapter Two callback events.

The date/location anchors in Section 2 were checked against the master screenplay's current scene map. They still require a complete resolver-priority pass before runtime implementation. Where a scene shares a window with an existing arc, move it to another valid window or retain it as a written/conditional contribution; do not force two people to appear together.

## 5. Route-length boundary

The current screenplay contains **63 top-level scene headings**: 61 required mainline entries and two optional sections (C2-41 and C2-63). The dated route matrix contains 63 rows: 61 required entries plus the optional C2-28 morning segment and C2-41 alternate. C2-63 remains optional and unscheduled.

The exact-head selected-path parser reports **72,192 shortest / 72,271 representative / 72,385 longest** player-facing words across the 61 required entries and seven major choices, under full-attendance/full-cast assumptions. The shortest route clears the 72,000-word editorial floor by **192 words**. At 240 WPM these text estimates are approximately 5 h 01 min / 5 h 01 min / 5 h 02 min. The representative value is the lower median-length branch per matched choice group, not a prediction of a typical playthrough.

The parser jointly matches C2-01 with its C2-12 carry-forward; C2-12 choice/outcome with the C2-14 reflection; C2-28 choice/outcome with its C2-14 callback; C2-43 with the C2-22 wording callback; C2-47 with its C2-14 callback; and C2-58 with the C2-26 invitation callback. It selects one branch at each of the seven approved major choices and assumes the relevant named residents are known and naturally present where the full-attendance route requires them.

The selected-path count excludes author-only first-meeting recovery and attendance instructions, optional C2-04/C2-13/C2-41/C2-63 content, the alternate C2-28 morning segment, and the separate optional Meera photo-essay arc prose, which is not a C2-83 prerequisite. These are editorial route-text estimates, not measured runtime, a typical-playthrough prediction, or proof that every route has been manually played.

Exact-head Verify game **#52839310695** passed on source/test head `e8cc60b14068dd0b2ad4607e975eeb4c028d532b`: **750/750 tests**, story/relationship validation, TypeScript checking and Vite production build. The production build retains a non-blocking large-chunk warning. No timed story-only playthrough, Android-device test or APK build is claimed.

## 6. Next editorial pass

1. **Completed:** The 61 required entries and 63 dated rows have been checked for date/weekday agreement and screenplay/matrix order parity. All sixteen same-date/period groupings were audited. Eight pairs required source-level non-time corrections; the route documents now list the no-time interactions before their time-consuming counterparts. Regression tests protect both chronology parity and the twelve explicit same-period ordering constraints.
2. **Completed:** The seven approved major choices, their matched callbacks, first-meeting recovery paths, resident-knowledge boundaries and C2-14 attendance-gated memories have been checked against the screenplay and runtime source. The 61/61 crosswalk is a source-integration inventory, not a manual-playability claim.
3. **Completed:** The selected-path parser was reconciled with the 61-entry route and current choice outcomes. Preserve the current estimate; do not pad the story mechanically or treat the word count as measured runtime.
4. **Remaining story gates:** combined route/accessibility review across missed and full-attendance paths; a timed story-only playthrough; and fluent native-speaker review of Romanised Kannada. Static tests cannot replace these editorial/player checks.
5. Preserve the shared-square outcomes and resident ownership; Candy must not become the organiser or acquire unearned duties.
6. Keep Chapter Two as the only active story scope. Do not begin Chapter Three, additional gameplay integration, environment-art work or APK work before the story gates for Chapters One and Two pass and the project owner lifts the hold.

**Historical checkpoint note:** Sections below this point retain dated implementation/history notes. When they conflict with this current route-length boundary or the latest verification checkpoint at the top of this document, the current checkpoint and the canonical dated route rows in Section 2 take precedence.

## 7. Schedule verification — 27 December 2026

The scene windows were checked against the current resident schedule in `src/world/daily-loop.ts`. The following named-character windows are consistent:

- C2-15: Ajja is at the grandparents' home Monday morning.
- C2-16: Basavaraj is at the Old Junction tea stall Tuesday morning.
- C2-17 and C2-59: Meera is scheduled at the green path on Wednesday mornings. C2-17 is Wednesday 17 June; C2-59 is Wednesday 24 June. They are separate weeks and separate story beats.
- C2-19: Ananya is at home Friday morning.
- C2-20: Kabir and Kiran are both scheduled at the Shetty home Wednesday evening.
- C2-49: Isha is at the Shetty home Thursday afternoon. C2-22 is at the existing square noticeboard; Isha speaks only if Candy has met her and she is present to check the draft, otherwise the public notice is read alone.
- C2-26: Rohan is at the Nayak home Thursday evening.
- C2-37: Tara is at the square Saturday evening after rehearsal.
- C2-42: Deepa is at the Shetty home Monday morning.
- C2-43: Devika is at home Thursday evening.
- C2-44 and C2-21: Kiran is at the Shetty home Monday and Friday evenings respectively.
- C2-45: Kavitha and Sandeep are both at the Nayak home Sunday morning; Rohan is not assumed present.
- C2-46: Ananya is at home Tuesday morning. The client-room follow-through includes a short offscreen family call about one child's paper-bridge school project, then a brief personal exchange about Candy's own room: he has not settled where to keep his laptop, and Ananya encourages him to use the space before deciding how to arrange it. The family detail introduces no named child or new schedule. This is not a client consultation or a new room-customisation task; it gives Ananya a glimpse of family life and Candy and Ananya a personal point of connection.
- C2-47: Meera is at the green path Friday morning.
- C2-48: Tara is at the Nayak home Friday evening.
- C2-50: Ajji and Ramesh are available at the market Tuesday afternoon. Leela is busy packing the last bundles, so her contribution remains a short working exchange about smaller bundles rather than a prolonged conversation.
- C2-51: Ananya is at the market Thursday morning.
- C2-52: Nikhil is serving customers at Corner Café Wednesday afternoon.
- C2-54: Kavya is at the bakery Sunday afternoon.
- C2-55: Ajja's lake walk is scheduled Wednesday 24 June afternoon, preserving his established Monday/Wednesday/Friday lake routine while leaving the Friday-afternoon personal-arc event available.
- C2-56: Ravi Stores is available for a visit Tuesday evening. C2-57 is an evening phone call with Lakshmi and Nandini; it has no local character-schedule dependency.
- C2-01 and C2-12: the integrated arc resolver derives the residents actually `around` at the square from the date-specific world schedule. Lead priority, individual observations and pair exchanges require both `met-*` and actual presence. Known-but-absent residents are omitted; if no known resident is around, the scene is Candy-only and the choice remains private.
- C2-28 morning: Meera is at the green path Sunday morning. C2-41 alternate: Deepa and Kabir are at the Shetty home Sunday morning. C2-32: Ajja and Ajji are at home Sunday evening.
- C2-04: Ajji is at home during the selected Tuesday, Wednesday or Friday evening optional window.

C2-57 is a phone conversation with Lakshmi and Nandini; neither needs to be physically present in the neighbourhood. C2-59 is a Meera scene on the green path Wednesday morning. C2-60 is Isha and scheduled Deepa at the Shetty home Saturday morning. C2-58 is at the Nayak home on Monday evening, when Rohan is already scheduled to be there. It does not set any of the optional multi-stage family-call flags. The Candy-only observation scenes C2-23, C2-24, C2-25 and C2-36 do not require a named resident to be present. C2-29's square observation is Candy-only, but its return-home coda includes Ajji.

**Resolver caution:** schedule presence is not the same as event availability. `getCharacterArcEvent` returns the first matching event in a fixed priority chain, so the eventual integration must test every mainline scene against higher-priority personal arcs. In particular, combined-cast screenplay scenes must not assume that two independent character events can both win the same resolver slot. Move or combine events deliberately rather than suppressing an unfinished character arc.


## 8. Optional-scene collision decisions

- **C2-04:** Wednesday 17 June evening is the preferred optional window. The other advertised evenings collide with mainline story visits: C2-56 at Ravi Stores on Tuesday 16 June and C2-48 with Tara on Friday 19 June. The optional plant scene must not displace either mainline encounter.
- **C2-13:** optional callbacks may not take the Saturday 27 June evening slot from C2-37 or the Sunday 28 June evening slot from C2-32. If no separate free period is available, the callback is simply missed. No character should be pulled away from a mainline scene to deliver optional exposition.
- **C2-07 / `c2-kabir-bridge`:** the optional Shetty-home callback is available on Saturday afternoons from week three onward, which overlaps C2-12's Saturday 27 June afternoon square review. It must not win that period or suppress the mainline trial. Keep it optional and allow it to be missed unless a separate, schedule-valid window is verified; do not move C2-12 or force a second visit.


## 9. Duplicate-beat correction — Kabir's model

C2-20 remains the mainline scene in which Kabir tests the road bend with Kiran's questions. C2-78, on Saturday 27 June, advances to the loose bus-stop card and its visibility from both directions. C2-41 follows on Sunday 28 June and is a genuinely later optional step: Kabir tests how a pedestrian path reaches the waiting place without crossing the bus's turning space. If C2-78 was missed, he explains the loose card without claiming Candy saw the earlier scene. If C2-20 was missed, he gives a brief road-bend recovery. The optional route therefore adds a distinct child-led access test instead of repeating the stop-placement decision.


## 10. Preliminary route-path estimate — explicit choices only

A mechanical pass selected one branch per explicit player-choice block across the 39 screenplay-designated main-story units. It includes C2-01 and C2-12's numbered player choices, assumes the completed C2-12 path for C2-14, and counts only C2-28's afternoon mainline segment. It excludes C2-04, C2-13, C2-41 and the optional C2-28 morning segment.

| Route selection | Approx. words | At 240 words/min |
|---|---:|---:|
| Shortest selected-branch route-text estimate | 39,333 | 2 h 44 min |
| Representative selected-branch route-text estimate | 39,657 | 2 h 45 min |
| Longest selected-branch route-text estimate | 40,012 | 2 h 47 min |

The three figures above add C2-61's full 1,272 section words to the earlier mechanical pass. They are a provisional additive update, not a rerun of the branch parser. These are **not verified route counts or playtest times**. The mechanical pass counts scene directions and some conditional recovery text; it does not yet resolve every first-meeting variant, every conditional paragraph or runtime resolver collision. Because some mutually exclusive conditional text remains in the common count, the estimate may overstate what one player actually reads. It is useful as a warning, not as a final duration claim.

The approved Chapter Two target is 5–6 hours (72,000–86,400 player-facing words at 240 words/min). Even the longest selected-branch route-text estimate is far below it. The route therefore needs substantial meaningful expansion. Do not attempt to close this gap by forcing optional scenes into the route, stretching short connective observations or repeating the same explanation. Expand distinct character progression, consequential decisions and scenes that change what the player understands or what a resident chooses to do.


## 11. Family-arc access — C2-57

C2-57 is a one-time mainline call with Lakshmi and Nandini on Tuesday 30 June evening, moved to make room for the established Lake Lights Evening on Sunday 21 June. It makes the family relationship accessible in a normal playthrough without requiring the player to discover optional call stages. It is not one of the existing multi-stage optional call arcs and must not set their flags. The call discusses how the longer stay feels, gives Amma and Nandini room to share their own week, and leaves any later family visit as a possibility rather than a promise. It does not duplicate daily check-in messages or require Appa to join.


## 12. Rohan's two-step friendship progression

C2-58 (Monday 22 June evening) introduces Rohan's choice about whether and how to send a future group-game invitation. It records one mutually exclusive narrative memory: `r2-invite-one-game`, `r2-invite-delegate`, `r2-invite-open-time` or `r2-invite-unsent`. C2-26 (Thursday 25 June evening) is now a continuous, menu-free scene: Candy and Rohan share a short game, then talk about enjoying company without managing every pause. It uses only the matching callback if C2-58 was seen; if missed, C2-26 stands alone. Neither scene creates a fixed weekly event, attendance obligation or permanent hosting role.


## 13. Meera's independent freelance-work decision and recovery — C2-59

C2-59 is a Wednesday-morning green-path scene about Meera responding to a client who has requested extra angles beyond the agreed freelance scope. It also supplies the next public first-meeting recovery if Candy missed C2-17 and still has not met Meera; it uses the existing `met-meera` flag and first-meeting memory, with no new route flag. Meera explains that the added work requires another visit, separate editing and a realistic estimate; the client confirms the original delivery while leaving the extra images undecided and unbooked. It is separate from the shared-space photo record and its consent rules. Candy may listen or offer a reaction, but Meera owns the professional decision. No new client identity, fee, deadline or contract is fixed. If C2-17 was missed and C2-59 is also missed, C2-47 retains the next public recovery; C2-28 morning remains a later optional fallback.


## 14. Isha's independent coursework — C2-60

C2-60 follows C2-22 but is not another notice-design scene. Isha returns to her own visual-communication coursework and tests how a page reads from a distance. Deepa is also scheduled at Shetty home on Saturday morning; she offers a non-designer reading of the page and a brief mother-daughter exchange, but Isha owns the design and final submission. If Candy missed C2-42, C2-60 can supply Deepa's first-meeting recovery. If C2-22 was seen, Isha may carry forward the lesson about first impressions; the assignments remain separate. Kabir is not present because his schedule does not place him at home in that window.


## C2-61 — Meera's independent monsoon photo essay

C2-61 occurs Wednesday 17 June evening at Meera's home, within her established Monday/Wednesday/Friday home availability. C2-17 now gives Candy a casual invitation to view the separate personal photo essay later that evening. The home visit is available only after Candy has met Meera; if C2-17 was missed and she remains unknown, skip the visit and use C2-59 as the next public first-meeting recovery. If C2-59 is also missed, C2-47 retains another recovery, with the optional C2-28 morning as a later fallback. If Candy has met Meera but misses C2-61, C3-02 introduces the developing project without claiming he saw the June contact sheets. If seen, C3-02 may recall the working note and Candy's observation. C2-61 is distinct from the shared-square photo record and C2-59 freelance negotiation. During runtime integration, reconcile this mainline screenplay anchor with the older optional C2-05 Meera event in the same evening-home availability; do not schedule duplicate Meera scenes in one period.

## C2-63 — Optional Meera photo-essay continuation

C2-63 remains screenplay-only and excluded from the 61-entry mainline route count. It has **no approved Chapter Two window**: Meera's Monday/Wednesday/Friday home evenings have no free slot in the chapter. Required mainline scenes occupy 15–26 June: C2-29 (15 June), C2-61 (17 June), C2-48 (19 June), C2-44 (22 June), C2-20 (24 June) and C2-21 (26 June). The final-week windows are occupied by C2-44 (Monday 22 June), C2-83 or its higher-priority Meera prerequisite event (Wednesday 24 June), and C2-81 (Friday 26 June). C2-80 (Monday 29 June, final close-day window) follows C2-21's Friday report and precedes C2-14 (Monday 29 June, date-boundary close). If C2-80 is eligible, C2-14 waits for completion or the missed-scene marker; if no prerequisite exists, C2-14 may close Monday morning. Keep C2-63 unscheduled; do not displace a mainline scene, prerequisite event, higher-priority Meera arc or legacy C2-05.


## Ananya client-room continuity bridge — C2-51 to C3-03 — 28 December 2026

C2-51 and C3-03 are now explicitly the same client-room project. C2-51 remains the initial market conversation about the client's request for a quieter room and Ananya's decision to observe its actual use before choosing samples or a layout. C3-03 now explains that the brief became more specific after she observed the room during a busier period and heard from another household member. If Candy saw C2-51, the sample-card conversation is a shared memory; if missed, C3-03 introduces the brief without claiming prior discussion. C3-11 and C3-17 continue the same project through the client's decision and practical handoff. This client-room progression remains separate from the shared-square drawings in C2-19; C2-46 is the next step in the client-room project.


## Chapter Two fresh section-count note — 28 December 2026

A fresh section-boundary parser counts **48,146 words** across the 39 designated mainline screenplay sections, including C2-61. This includes mutually exclusive choice branches, narration, stage directions, metadata and continuity notes; it is not a player-facing route count. The additive 23,865 shortest estimate includes C2-61's full section text, but the branch parser still must be rerun with its conditional availability and missed-scene recovery logic.


## First-pass parser result after choice-cadence corrections — 28 December 2026

A fresh text parser now recognises all seven declared player-facing choice moments (C2-01, C2-12, C2-28, C2-43, C2-47, C2-58 and C2-60), selects the shortest/average/longest option at each, excludes the blocks explicitly labelled `FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT`, counts only C2-28's afternoon mainline segment, and uses C2-14's completed-C2-12 closing path. It returns **24,405 shortest / 25,280 average / 27,799 longest** section words (about 1 h 42 min / 1 h 45 min / 1 h 56 min at 240 wpm).

This is still a **first-pass estimate, not a verified route**. It continues to count unresolved conditional dialogue/recovery text and some stage directions, and it does not yet model every first-meeting state or every flag-specific callback. The previous 22,593/27,115/39,788 and 23,865/28,387/41,060 estimates are superseded by this more consistent choice-only pass, but must not be advertised as measured playtime.

### Choice-cadence corrections

- C2-48 no longer makes Tara's rehearsal decision depend on Candy's unselected conversational response. Tara independently brings both versions to rehearsal; C2-37 reports the actual group comparison and has an attended/missed recap.
- C2-59 no longer branches Meera's professional decision according to an implied Candy menu. She separates the extra angles from the agreed set; the client confirms the original delivery, while no extra visit or commission is booked.
- C2-53 explicitly keeps Devika's work-boundary decision hers; Candy's conversational response creates no hidden player choice or professional obligation.
- The chapter remains at seven major player-facing choices. Ordinary dialogue variations are not additional menus.


## Refined Chapter Two route-text estimate — 28 December 2026

The earlier 24,405 / 25,280 / 27,799 first-pass figures were not reliable: the parser mishandled numbered choice lists and treated some conditional blocks inconsistently. They are superseded.

A revised section parser now models all 39 designated mainline screenplay units in chronological order. It excludes the optional C2-04, C2-13 and C2-41 scenes and the optional C2-28 morning segment; includes the completed C2-12 path and C2-14 transition; selects one branch at each of the seven major player-facing choice moments; selects one response from each `FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT` block; and resolves the written callbacks using preceding mainline scenes (C2-17, C2-19, C2-22, C2-26, C2-37, C2-47 and C2-60). It also selects one coherent outcome for C2-28. The C2-28 afternoon segment was expanded by 566 words and is counted; its optional morning segment is not.

| Route-text path | Words | At 240 wpm |
|---|---:|---:|
| Shortest selected-branch path | 39,333 | 2 h 44 min |
| Representative selected-branch path | 39,657 | 2 h 45 min |
| Longest selected-branch path | 40,012 | 2 h 47 min |

**Assumptions and limits:** all three core shared-space residents are introduced and available for the two shared-space anchors; the route experiences all 39 designated units; the scene-specific first-meeting and callback states follow the prior mainline introductions; and one non-menu dialogue variation is selected per scene where such variations exist. This is a script-text estimate, not a runtime simulation or timed playthrough. The screenplay does not consistently distinguish rendered narration from every action-style sentence, so the count should not be presented as an exact player-visible word total. It excludes free-roam, travel, ordinary simulation and optional discoveries.

The 72,000-word minimum is still **32,667 words above the shortest estimate**. The 5–6-hour target remains unmet. Do not close the gap by promoting optional scenes, padding observations or repeating the shared-space explanation. Expand distinct character progression and consequential mainline interactions.


## Latest route-count adjustment after C2-36 and C2-48 — 28 December 2026

The refined parser baseline is increased by **697 words** from two unbranched mainline additions: 301 words in C2-36 (Candy's short noticeboard exchange before the trial) and 396 words in C2-48 (Tara's fuller explanation of how the transition sounds alone versus with the group). The parser's selected-choice and selected-dialogue-variation branches are unchanged.

| Route-text path | Words | At 240 wpm |
|---|---:|---:|
| Shortest | **39,333** | **2 h 44 min** |
| Representative | **39,657** | **2 h 45 min** |
| Longest | **40,012** | **2 h 47 min** |

The 50,571 full-section inventory remains an all-branch count including metadata and continuity notes. The shortest selected-branch route-text estimate remains 32,667 words below the 72,000-word minimum. These remain script estimates, not runtime or timed-playthrough results.


## Latest route-count adjustment after C2-23 — 28 December 2026

C2-23 gained a 136-word rainy-route exchange. An unnamed passer-by asks whether the shallow water is deep; Candy admits he cannot assess it and points only to what appears drier. The passer-by chooses the wider approach. No safety judgement, repair diagnosis, report duty or persistent flag is created.

The selected-branch route estimate therefore increases to **39,333 shortest / 39,657 representative / 40,012 longest** words (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). The full-section inventory is now **50,571 words**. The 72,000-word minimum remains **32,667 words above** the shortest estimate.


## Latest route-count adjustment after C2-29 — 28 December 2026

C2-29 gained 192 words of quiet, ordinary interaction: two unnamed passers-by briefly share the tree-side shade without needing the bench. This develops the scene's distinct point that a public place can support short pauses as well as sitting, without adding a designated waiting area or new NPC relationship.

Current selected-branch route estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **50,571 words**. The 72,000-word minimum remains **32,667 words above** the shortest estimate. These remain screenplay estimates, not runtime or timed-playthrough results.


## Full-attendance route and missed-scene audit — 28 December 2026

### Current content sweep

**Historical full-cast content sweep (superseded):** the earlier 38,576 / 38,760 / 38,832-word calculation included both C2-28 periods and excluded all writer-only `FLOWING DIALOGUE VARIATIONS`. It used a different route basis and is not the current selected-branch estimate. The current estimate is documented below and supersedes that earlier calculation.

### Attended / missed knowledge contract

| Scene / dependency | If attended or state exists | If missed / state absent |
|---|---|---|
| C2-01 / C2-12 resident presence | Include only residents whose met/presence conditions are valid; use only their dialogue. | No absent resident speaks or is credited with a view. A Candy-only observation remains possible where authored. |
| C2-14 shared-space close | Use the completed C2-12 branch and the attended C2-28/C2-47 outcome callbacks only when Candy saw those scenes. The C2-66 callback requires C2-66 attendance and branches on whether C2-28 was attended and whether eligible residents were present. Include the C2-84 book-shelf callback only if its attendance flag is present, and the C2-80 paving-report callback only if C2-80 was attended. | Use no specific C2-28 or C2-47 outcome if either scene was missed; if C2-66 was attended after missing C2-28, recall only the continuing temporary arrangement and any current conversation actually heard. Omit the C2-84 shelf callback if C2-84 was missed. |
| C2-20 Kabir and Kiran | If the earlier Saturday-afternoon Kabir first meeting was completed, skip his introduction; if it was missed, C2-20 supplies it. C2-07 is a later optional bridge, not the first meeting. Kiran's C2-44 introduction is reused only if still needed. | No earlier Kabir/Kiran conversation is implied; their brief introductions occur before the model discussion. Runtime integration must keep this required recovery reachable when the earlier first meeting was missed. |
| C2-42 Deepa | If the optional Deepa first meeting was completed, use the already-known greeting; otherwise C2-42 supplies the introduction and sets the existing `met-deepa-shetty` memory. | The mainline scene remains understandable without the optional meeting; no prior conversation is invented. |
| C2-44 Kiran | If Kiran is not yet known, C2-44 supplies the introduction and sets the existing `met-kiran-shetty` memory. | C2-20 can still introduce Kiran if C2-44 was missed; C2-21 uses its neutral surface/cause explanation. |
| C2-45 Kavitha and Sandeep | Introduce only whichever Nayak parent Candy has not met; the scene is the first mainline contact with them. | No prior parent conversation is assumed from C2-58, where other household members are not present. |
| C2-17 / C2-59 / C2-47 / C2-28 Meera introduction | C2-17 supplies the first recovery; C2-59 is the next public recovery if C2-17 was missed. C2-47 and the optional C2-28 morning retain later recovery opportunities. Play the already-known greeting only once. | If Meera is still unknown, skip the C2-61 home visit. Do not imply Candy entered her home before meeting her. |
| C2-47 Meera consent | If C2-17 was seen, use its one-line consent-method callback. | Use the concise method recap; if Meera is still unknown, C2-47 supplies the first-meeting recovery. |
| C2-58 / C2-26 Rohan | C2-58 introduces Rohan if needed; C2-26 uses only the one callback matching the selected invitation outcome. | If C2-58 was missed, C2-26 omits the invitation callback and reuses the Rohan introduction only if still needed. No second group gathering is invented. |
| C2-48 / C2-37 Tara | C2-48 introduces Tara if needed; C2-37 uses the attended callback. | C2-37 reuses the C2-48 introduction if still needed and gives a short recap of the rehearsal decision. |
| C2-49 / C2-60 Isha | C2-49 introduces Isha if needed; C2-60 reuses it. C2-22 callback is used only if Isha actually spoke with Candy. | C2-60 supplies the first-meeting recovery; reading a notice while Isha was absent does not create shared knowledge. |
| C2-42 / C2-60 Deepa | C2-42 introduces Deepa if needed; C2-60 supplies a second recovery if C2-42 was missed and Deepa is present at home. | Use the familiar greeting if she is already known; do not repeat the introduction. |
| C2-21 / C2-44 Kiran | C2-44 introduces Kiran if needed; C2-21 uses the earlier boundary callback. | If C2-44 was missed, C2-21 uses the one-sentence surface/cause distinction and does not claim prior discussion. |
| C2-28 morning / afternoon | Full content sweep may include both independent visits; afternoon uses the selected C2-28 outcome. | If morning was missed but afternoon is attended, use the neutral noticeboard recap. If afternoon is missed, set no C2-28 outcome or memory. |
| C2-61 / C3-02 Meera essay | C2-61 seeds the personal monsoon essay; later callbacks may recall it. | If C2-61 is missed, C3-02 introduces Meera's current project without claiming Candy saw the June prints. |
| C2-19 Ananya | Run only when Ananya is already met and present. | If she is unknown or absent, skip the private home visit and keep her drawings private; preserve the existing first-meeting recovery. |
| C2-22 Isha / C2-43 Devika | Isha's dialogue is available only if she is already introduced and present. If C2-43 was attended, Devika's selected wording emphasis is carried into the note. | Candy may read the notice alone; this does not set `met-isha` or a shared-conversation memory. If C2-43 was missed, the notice remains self-contained. |
| Prologue motivation / C2-57 | Use only the single `stay-motivation-*` flag recorded by the new-game prologue, and render its matching one-line family callback. | If the flag is absent on an existing save, omit the callback. Never infer a motivation from later actions. |

C2-26, C2-37, C2-47 and C2-60 callbacks are mutually exclusive blocks. Never render both the attended and missed variants. The ordinary activity variations in C2-50/C2-52/C2-54/C2-56 remain simulation interactions, not extra major dialogue choices.

### Editorial changes in this pass

- Added exact Rohan invitation callbacks and first-meeting recovery at C2-58/C2-26.
- Added Tara first-meeting recovery at C2-48 and a single attended/missed callback at C2-37.
- Added Isha first-meeting recovery at C2-49/C2-60 and corrected C2-60 so a notice read without Isha does not become a shared memory.
- Added Meera's first-meeting/consent recovery at C2-47 and explicit C2-17/C2-49 callback alternatives.
- Clarified C2-21's C2-44 recap, C2-28's single selected outcome and C2-14's C2-12 completion state.
- Removed the hidden second activity branch from C2-58 and the minor response-dependent prompt from C2-60.
- Expanded C2-26, C2-48, C2-45, C2-57, C2-59 and C2-60 with continuous character material, not additional choice menus.


## Latest route-count adjustment after C2-25 and C2-57 — 28 December 2026

Two unbranched additions increased the selected-branch baseline by **619 words**: C2-25 now displays Kavitha and Sandeep's exact self-contained availability note (44 words), and C2-57 adds 575 words showing Nandini's independent room-corner/course thinking and Amma's own evening walk and friendship. Neither addition creates a new choice, promise, schedule flag or obligation.

Current selected-branch route-text estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **50,571 words**. The 72,000-word minimum remains **32,667 words above** the shortest estimate. These remain screenplay estimates, not runtime or timed-playthrough results.


## Latest route-count adjustment after C2-60 — 28 December 2026

C2-60 gained 222 words showing Isha's own design-testing process: she checks the page at thumbnail size, separates the visual shape from the heading and records two tests for her next revision. The final implied question asking Candy to choose a memorable version was removed; C2-60 retains its single declared major choice, and Isha owns the final design decision.

Current selected-branch route-text estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **50,571 words**. The 72,000-word minimum remains **32,667 words above** the shortest estimate. These remain screenplay estimates, not runtime or timed-playthrough results.


## Latest Chapter Two content count — 28 December 2026

The corrected full-attendance content sweep is now **40,045 / 40,229 / 40,301 words** (shortest / representative / longest choice-text combinations), about **2 h 47 min / 2 h 48 min / 2 h 48 min** at 240 wpm. This includes all 39 designated mainline units, both C2-28 periods, one branch at each of seven major choices and one applicable callback path. It assumes all mainline scenes are attended and the full authored cast is present at C2-01/C2-12; it excludes writer-only flowing-dialogue variations, first-meeting recovery alternatives, author/continuity notes, optional C2-04/C2-13/C2-41 and integrated legacy material. It is a content sweep, not a guaranteed route.

This supersedes the earlier 38,576 / 38,760 / 38,832 count. The 5–6-hour target remains short by approximately **31,955–46,099 words**. Recent expansions: C2-19, C2-26, C2-45, C2-48, C2-51, C2-57, C2-59, C2-60 and C2-61. Their additions deepen household life, professional agency, creative process and family connection without adding major menus.


## C2-53 hidden-outcome correction and C2-42 review — 28 December 2026

C2-53's four writer-only dialogue variations previously implied different actions (send an acknowledgment, defer without acknowledging, answer partially or say nothing), while its continuity contract required Devika to independently acknowledge the message and review the document the next morning. The variations now converge on that same decision; Candy's conversational response changes tone only. C2-42 was reviewed against its mainline role: Deepa's school-folder observations, her own plant-care limits and her refusal to assume public-space maintenance already provide a distinct personal consequence. No additional expansion is warranted there; adding more would risk repeating the square's shade discussion.

The C2-53 variation block increased by five total manuscript words. Updated selected-branch route estimates: **39,333 shortest / 39,657 representative / 40,012 longest** (about **2 h 44 min / 2 h 45 min / 2 h 47 min** at 240 wpm). Full-section inventory: **50,571 words**. The 72,000-word minimum remains **32,667 words above** the shortest estimate.


## Latest selected-path parser correction — 28 December 2026

The current parser now selects one response from each of 28 non-menu flowing-dialogue variation blocks, one branch at each of seven major choices, and one valid attended callback per conditional block. It includes all 39 designated mainline units, C2-28 afternoon only, and excludes first-meeting recovery alternatives, author/continuity notes, everyday-activity outcomes, optional C2-04/C2-13/C2-41 and integrated legacy material. The result is **40,710 shortest / 41,016 representative / 41,252 longest words** (about **2 h 50 min / 2 h 51 min / 2 h 52 min** at 240 wpm).

This is the full scheduled-mainline selected-path estimate, not a mandatory/typical route or measured playtime. It assumes all 39 scenes are attended and full cast availability at C2-01/C2-12. It supersedes the 40,045 alternative count (which excluded every flowing variation and included optional C2-28 morning) and the older 39,333/39,657/40,012 baseline. The 5–6-hour normal-playthrough target remains unmet by at least **31,290–45,148 words**; missed scenes make the true requirement larger.

C2-53 and C2-42 were reviewed against their existing character arcs. Both already have a distinct decision and consequence; further expansion would pad rather than deepen them. Keep their current versions.


## C2-62 and resident-scene expansion batch — 28 December 2026

The scene map now contains **42 rows: 40 required normal-route entries plus two optional/alternate rows** (C2-28 morning and C2-41 alternate). C2-61 now has a dedicated required runtime event; the separate optional Meera photo-essay arc remains available on later home evenings. C2-62 is a required, self-contained family midpoint on Wednesday 24 June night, after C2-20; it adds no player choice and requires no optional scene. Five existing mainline scenes (C2-43, C2-47, C2-55, C2-58 and C2-60) also gained 1,635 words of unbranched character-led material.

The full-section inventory increases by 3,417 words to **53,988** across the counted screenplay material; this is not a player-route length. The prior selected-path parser result predates this batch and the later dialogue consolidation, so no current shortest/representative/longest estimate is claimed here. The next route audit must count the 40 required route entries, choose one branch at each major decision, and exclude the three optional/alternate entries. The 72,000-word minimum remains unverified and must not be closed with optional encounters, chores or repeated shared-square explanations.


## Writer-only dialogue variation consolidation — 28 December 2026

C2-15, C2-16, C2-17, C2-19 and C2-29 no longer contain writer-only response menus; their material has been rewritten as one continuous, non-prompt conversation or first-person passage. The chapter still has seven major player-facing choices. The selected-path estimates in the preceding C2-62 expansion note are now superseded because the route parser previously selected one response from each variation block. Recalculate the current route against the revised script before quoting a new estimate. Twenty-three mainline variation blocks remain; optional-scene variants are not part of the normal-route target.


## Mainline dialogue-variation consolidation complete — 28 December 2026

All 28 writer-only variation blocks included in the normal-route audit have been consolidated into continuous prose/dialogue across the mainline scenes. Two remaining blocks belong only to optional scenes C2-04 and C2-41 and remain outside the normal-route word target. No routine conversational variant is a player prompt; the chapter still has seven major choices.

The additive route estimate recorded above is superseded. Recalculate the 40-entry normal route from the current unified screenplay, counting one branch at each major choice, excluding the three optional/alternate entries and continuity/author notes, and including only the intended C2-28 afternoon segment.


## Differential route-length update — 28 December 2026

After adding C2-62 and 1,635 words of unbranched scene deepening, the 28 mainline writer-only variation blocks were replaced by continuous dialogue. Using the previous selected-path parser's seven-choice and callback rules, the route was recalculated differentially: the new unified text was compared with the old route's shortest, representative and longest selected responses. This yields **45,416 shortest / 45,493 representative / 45,509 longest words** (approximately **3 h 09 min / 3 h 10 min / 3 h 10 min** at 240 wpm).

This is a differential recount from the prior 40,710 / 41,016 / 41,252 baseline, not an independent fresh parser run. It assumes all 40 mainline units are attended, the full authored cast is available at C2-01/C2-12, one branch is selected at each of the seven major choices, one valid callback path is used, and only the C2-28 afternoon segment is counted. It excludes optional C2-04/C2-13/C2-41, author/continuity notes and legacy recovery alternatives. It is not a mandatory or typical route, and it does not establish actual playtime.

The approved Chapter Two target remains **72,000–86,400 player-facing words**. The current differential shortest estimate is therefore about **26,584 words below the 72,000-word minimum**. Do not close the gap by promoting optional scenes, counting free-roam activities as authored story, or repeating the shared-square explanation. Continue with distinct resident/family progression and then run an independent parser plus an end-to-end editorial route read.


## Chapter Two route-count status — 28 December 2026

The previous 50,931 / 51,008 / 51,024 differential estimate is **withdrawn**. The latest editorial cleanup removed repeated passages from the Meera and Rohan scenes, so the earlier additive calculation is no longer reliable. No replacement route-length number is claimed here. The next count must be produced by an independent parser against the current unified screenplay, selecting one branch at each of the seven major choices, excluding optional/alternate entries and author/continuity notes, and counting only the intended C2-28 afternoon segment. The Chapter Two draft remains in progress; its approved target is 72,000–86,400 player-facing words. Do not use raw document size or optional scenes to claim the target has been met.


## C2-57 family-call refinement — 28 December 2026

The mainline call keeps its family-specific progression while removing a repeated explanation that Candy need not provide daily reports. Amma's occasional-update preference is stated once; Nandini's course decision and Amma's independent evening walk remain separate personal beats. The possible later visit remains tentative, with no date or planning obligation. No choice count or route gate changes.


## C2-23 rainy-route scene refinement — 28 December 2026

C2-23 now gives the Candy-only post-rain observation a more lived-in progression: a passer-by asks about the shallow water, Candy offers only the visible drier route, and he notices the changing atmosphere without turning the moment into a diagnosis or report. The repeated disclaimers have been reduced, and Candy chooses not to photograph the scene simply to turn every observation into evidence. The outcome remains a temporary personal observation; no resident dialogue, safety claim, drainage fault, repair or bench decision is created.


## C2-12 resident-presence correction — 28 December 2026

C2-12 now gates its opening resident observations, all three paired exchanges and every resident-led discussion beat on the relevant characters being both previously known to Candy and actually present. Household-memory callbacks remain references to prior conversations, not proof of physical attendance. If no eligible resident is present, the scene stays Candy-only from its opening through its close; the private choice cannot change a resident action or imply that Candy heard a decision. The seven-choice map and existing outcomes are unchanged.

## C2-12 lead-priority clarification — 28 December 2026

The C2-12 lead priority is explicitly Ananya, then Meera, then Devika, but only among residents Candy has already met who are actually present. Pair exchanges still require both residents to be known and present. The no-eligible-resident path omits all resident-present narration and remains Candy-only.

## C2-01 full-scene presence correction — 28 December 2026

The C2-01 presence gate now covers individual resident descriptions and the opening group conversation as well as lead selection and paired dialogue. Each named resident must be both known to Candy and actually present. If no eligible resident is present, all resident-present narration and dialogue are omitted and the choice remains Candy's private perspective.

## C2-12 temporary-trial wording boundary — 28 December 2026

C2-12's resident discussion records whether anyone asks to pause the temporary trial; it must not imply that residents have performed a safety assessment or professionally checked the layout. Continued observation is not a safety certification, repair approval or permanent decision. Keep the separate qualified-inspection boundary in Kiran's scenes intact.

## C2-01/C2-12 individual-response presence gate — 28 December 2026

The met-and-present condition applies to every resident-specific line and action, not merely the scene lead, opening description or paired exchanges. In C2-01 it covers the named choice responses and post-choice actions. In C2-12 it covers the mid-scene dialogue, named observations, note-taking and each resident-specific action within all four choice outcomes. If a resident is not known or not present, omit that resident's contribution rather than allowing another resident to inherit it. Generic group discussion is only valid when at least one eligible resident is present; the no-eligible-resident route remains Candy-only. No choice, route flag, outcome meaning or schedule is added.

## C2-12 final named-dialogue correction — 28 December 2026

Two remaining C2-12 lines by Meera and Devika now carry their own explicit met-and-present conditions. A conditional paragraph does not implicitly authorise a following speaker; each named line must independently satisfy the presence rule. This closes the remaining dialogue-level gap without changing route meaning.

## C2-14 C2-12 outcome-memory boundary — 28 December 2026

C2-14 may recall the C2-12 outcome only when Candy actually attended the resident-led trial with an eligible resident present. The clear-path outcome means residents chose to examine the route with the bench occupied; it does not prove the layout was already changed or safer. The shaded-seat and compare-both outcomes remain temporary review directions. A Candy-only private choice changes no resident action. If C2-12 was missed, Candy cannot know which next step the residents chose.



## C2-37 Tara collaborative-authorship expansion — 28 December 2026

C2-37 now gives Tara a further personal reflection on hearing her arrangement played by the group. Other players' timing and phrasing reveal possibilities that were not present in her solo recording; she keeps ownership of the arrangement while treating the first version as something the group can respond to, not a finished answer. The scene remains in its existing Saturday-evening slot and creates no new choice, schedule, group-member identity, flag or player responsibility. The route matrix's seven-choice structure and callback contract are unchanged.


## C2-24 child-led play expansion — 28 December 2026

C2-24 now includes a small interaction in which another child wants to join the existing game but prefers a walking pace. The children argue over whether that still counts as a race, try a slower version, and retain some disagreement about scoring. The moment shows children negotiating their own play without turning them into adult spokespeople for the square. No child is named, no persistent relationship or opinion is recorded, and no layout decision is attributed to them. The scene's mainline window, Candy-only perspective and continuity constraints remain unchanged.


## Route-count verification checkpoint — 28 December 2026

Verify game #2614 passed on branch head `c425391b46972dc06173694b22ca9ebc481ee516`. The parser reports 54,793 / 54,831 / 54,916 words (shortest / representative / longest) under full-attendance/full-cast selected-path assumptions. This confirms the seven-choice and 40-required-entry route count, not a measured playtime or typical playthrough. Optional C2-41/C2-63 and the C2-28 morning segment remain excluded. No route gates or outcomes were changed by this count.


## C2-54 Kavya craft expansion — 28 December 2026

Kavya's scene now includes a small craft-focused beat about checking the centre and underside of a bake and adjusting to the oven's retained heat. It remains within the existing Sunday-afternoon bakery visit and has no effect on route knowledge, choices, flags or schedules. No new product or business system is introduced. Verify #2619 on screenplay commit `dc3ba7732e9d9946c4c355a708eff513c6243d88` is pending.


## Latest route-count verification — 28 December 2026 (Verify #2619)

Verify game #2619 passed on screenplay commit `dc3ba7732e9d9946c4c355a708eff513c6243d88`. The route parser reports **55,159 shortest / 55,197 representative / 55,282 longest** player-facing words under full-attendance/full-cast selected-path assumptions. The C2-54 Kavya craft addition is included. The parser still covers 40 required mainline entries and seven major choices, excludes optional C2-41/C2-63 and the C2-28 morning segment, and includes the known-Isha state at C2-22. These are selected-path estimates, not a typical playthrough or measured runtime.

The shortest path remains **16,841 words below** the 72,000-word lower target. No timed story-only playthrough has been performed; no runtime claim is made. Exact-head Verify #2622 also passed on the later documentation head `337a60b45e1f0398b4366b8ecac45a4064aa8e09`, including story/relationship validation and type-check/build.


## C2-48 rehearsal-scene consolidation — 28 December 2026

C2-48 has been consolidated after a line-by-line read found that the same rehearsal problem and the same decision were being explained twice. The scene now moves once through Tara's two recordings, a brief listener test with Candy, her recognition that she was treating feedback as a competition, and her decision to bring both versions to rehearsal with one specific question. This keeps her authorship and independent decision intact while giving her a little more of the quick-witted, competitive personality established in the character bible. C2-37 remains the later report of what the group actually heard and tried. No new choice, flag, character, location, schedule, rehearsal outcome or Candy obligation is added. The earlier 396-word C2-48 expansion note above is historical and is superseded by this consolidation.


## Current selected-path route recount — 28 December 2026 (after C2-48 consolidation)

The current route-counter rules were freshly applied to the master screenplay after the C2-48 duplicate-beat consolidation. The result is **55,375 shortest / 55,413 representative / 55,498 longest player-facing words** across the 40 required screenplay entries. The calculation selects one branch at each of the seven major choices, pairs the C2-28 and C2-12 outcomes, carries only the matching C2-58 callback, uses one attended callback per conditional state, counts C2-28 afternoon only, and excludes C2-41/C2-63, first-meeting recoveries, author/continuity notes and everyday-activity outcomes.

This is a **full-attendance/full-cast selected-path estimate**, not a mandatory or typical route and not measured runtime. It assumes all 40 required scenes are attended and all three eligible shared-space residents are known and present at C2-01/C2-12. At 240 words per minute the estimate is approximately 3 h 51 min. The shortest path remains **16,625 words below** the approved 72,000-word lower target. The 5–6-hour target remains unmet; no playtime claim is made.


## C2-43 and C2-47 choice continuity — 28 December 2026

Two existing major choices now receive explicit, attended-only callbacks without adding choices or persistent systems:

- **C2-43 → C2-22:** Isha's late-arrival notice carries the specific wording emphasis Candy and Devika discussed: visible unavailability exceptions, separation of the temporary trial from future maintenance, concise wording that retains the repair boundary, or a task-based idea clearly marked as future-only. If Candy missed C2-43, the notice remains self-contained and no shared conversation is invented.
- **C2-47 → C2-14:** Candy's closing reflection recalls Meera's actual response to the third print: keep it private, test and reject a crop, leave permission open only for a natural future encounter, or hold the sequence while preserving the possibility of a smaller honest selection. If Candy missed C2-47, no specific decision is attributed to Meera.

The route counter now pairs each callback with the corresponding selected choice index. The callbacks preserve NPC ownership of the decisions and do not create new flags, scenes, consent status, publication commitments or player responsibilities. The earlier selected-path total above predates these two callback blocks and is superseded by the next exact parser run.


## New-household first-meeting recovery audit — 28 December 2026

The chapter-order audit found that the mandatory screenplay scenes C2-20, C2-42, C2-44 and C2-45 could be reached without their optional/earlier first meetings, but their current drafts did not all supply a natural introduction. The screenplay now covers those gaps:

- C2-20 introduces Kabir if the earlier Saturday-afternoon first-meeting event was missed and introduces Kiran only if C2-44 was missed.
- C2-42 introduces Deepa if her optional first meeting was missed, using the existing `met-deepa-shetty` memory.
- C2-44 introduces Kiran if he is not already known, using the existing `met-kiran-shetty` memory.
- C2-45 introduces only the unfamiliar Nayak parent(s); it does not imply that Rohan introduced them during C2-58.

The route counter now excludes the conditional first-meeting recovery paragraphs from selected-path totals. These are continuity fallbacks, not extra mandatory story beats. No new NPC, location, choice, route flag or system is introduced.


## Kabir first-meeting versus optional bridge clarification — 28 December 2026

C2-07 / `c2-kabir-bridge` is a **later optional callback available from week three onward**, after Kabir's first meeting. It is not his first-meeting event. The earlier Saturday-afternoon first meeting is a separate event; if Candy misses it, the required C2-20 screenplay scene supplies the first introduction. C2-20 must remain reachable as the mainline recovery even when that earlier first-meeting event was missed. C2-07 remains optional and must never suppress or replace C2-12's Saturday 27 June afternoon square review.


## Verified selected-path recount after continuity and callback pass — 28 December 2026

The current route counter passed in Verify game run **#2681** on screenplay/parser commit `2f4a831ea95f8ed1fd7352cd915cd1b4f8c7523e`. The output is **55,461 shortest / 55,516 representative / 55,600 longest player-facing words** across 40 required screenplay entries and seven major choices.

This count includes the C2-62 family midpoint, the consolidated C2-48 rehearsal scene, and the attended-only C2-28, C2-43 and C2-47 choice callbacks. It selects one branch at each of the seven major choices, pairs the C2-28 and C2-12 outcomes, carries the C2-58 invitation outcome into C2-26, and counts C2-28 afternoon only. It excludes optional C2-41/C2-63, the complete conditional first-meeting recovery paragraphs, author/continuity notes and everyday-activity outcomes.

The route estimate assumes full attendance and full cast availability at the shared-space anchors. It is a selected-path text estimate, not a typical route or measured runtime. At 240 words per minute it is approximately **3 h 51 min**. The shortest path remains **16,539 words below** the approved 72,000-word lower target. The 5–6-hour Chapter Two target remains unmet; no playtime claim is made.


## C2-60 household continuity addition — 28 December 2026

C2-60 now includes Deepa, who is scheduled at Shetty home on Saturday morning. She gives Isha a non-designer first impression of the coursework and leaves the design decision entirely with her daughter. If C2-42 was missed, C2-60 can introduce Deepa using the existing `met-deepa-shetty` memory. This replaces the unnamed classmate's preview message with an existing household relationship; no new NPC, choice, flag, deadline or academic outcome is created.


## Latest selected-path recount — 28 December 2026

Verify game **#2943 passed** on screenplay commit `47808a7d1569e791ea1b930387e690ed910d776e`: **52,859 shortest / 52,920 representative / 53,047 longest** player-facing words across 40 required entries and seven major choices. The parser excludes 15 first-meeting recovery blocks / 866 author-only words, one household-memory catalogue / 40 words, the C2-22 presence fallback / 340 words, optional C2-41/C2-63 and author/continuity material. It assumes full attendance/full cast and known Isha at C2-22; this is a selected-path estimate, not measured playtime. At 240 WPM the shortest is about 3 h 40 min and remains 19,141 words below the 72,000-word lower target. The later C2-63 schedule correction changes only an excluded optional scene; exact-head Verify #2947 is pending.

The same batch removed 3,810 characters of repetition from C2-29, C2-25, C2-46 and C2-52. C2-63 has no approved Chapter Two window: every remaining Monday/Wednesday/Friday Meera-home evening is occupied by a required mainline scene. It remains optional, screenplay-only and unscheduled.


## Latest selected-path recount — 28 December 2026

Verify game **#2962 passed** on commit `ebf2bee28fee0b5dbecc5db9e26ce1da5d23ede6`, including screenplay head `e9b188236c4b956740addaaf0622f4608d27cd54`: **736/736 tests**, story/relationship validation, TypeScript and Vite build passed. Current parser result: **51,823 shortest / 51,884 representative / 52,011 longest** across 40 required entries and seven major choices. Exclusions: 15 first-meeting recovery blocks / 866 words, one household-memory catalogue / 40 words, C2-22 presence fallback / 340 words, optional C2-41/C2-63 and author/continuity text. Isha-spoke-at-C2-22 path. Full-attendance/full-cast selected-path estimate, not measured runtime; at 240 WPM shortest is about 3 h 36 min and remains 20,177 words below the 72,000-word lower target.


## Third-week expansion — 28 December 2026

The campaign window now runs Monday 15 June–Sunday 5 July 2026, with C2-14 closing on Monday 6 July. This extension is intended to give the shared-space trial a real aftermath rather than ending immediately after the Sunday review.

- **C2-65 — The market under the awnings:** Saturday 20 June morning at the established Monsoon Welcome Market. This is a festival scene, not a new event or system. It is distinct from C2-50's ordinary Tuesday market visit. Ramesh is familiar only if Candy attended C2-50; Isha/Tara appear together only if both are already known and naturally present. Their exchange remains friendship-only. C2-14 recalls the market only if Candy attended C2-65.
- **C2-66 — The first follow-through:** Monday 29 June afternoon at the square. Select exactly one outcome from C2-28: small reversible bench move, notice visibility improvement, open patch deliberately left unassigned, or no change while waiting. If C2-28 was missed, show only the current visible state without claiming Candy knows the earlier choice. The scene is the first ordinary use of that limited step, not a second major choice or a permanent decision. Residents appear only when already known and present. C2-14 recalls the visit only if Candy attended C2-66.
- **C2-64 — The lane without lights:** Monday 29 June evening at the grandparents' veranda and lane. A brief power cut provides a one-off ensemble glimpse. It is not an emergency or recurring event. The C2-20 model callback is gated by actual attendance.

Do not let C2-65's festival replace the existing festival activity, and do not convert C2-66 into a daily monitoring obligation. The remaining third-week scenes must deepen consequences and character lives without adding filler or duplicating prior beats.


## Established festival scenes and third-week continuity — 28 December 2026

- **C2-67 — A lake full of small lights:** Sunday 21 June evening at the lakeside gathering area, using the existing Lake Lights Evening. The scene is a quiet outing with Ajja and Ajji; neighbours appear only when already known and naturally present. Lamps remain set back from the water and the walking path stays clear. This is distinct from C2-55's ordinary lake walk. C2-14 recalls the outing only if Candy attended C2-67.
- **C2-57 — A call that isn't a report:** moved from Sunday 21 June evening to Tuesday 30 June evening, making room for the established Lake Lights Evening. Its content remains a family call, not an event or task. Amma and Nandini retain independent plans; the course decision remains Nandini's.

Both festival scenes use existing calendar events and do not invent a new festival or replace the existing festival activities. The third-week sequence now has C2-66 as the first follow-through to C2-28, C2-64 as a one-off neighbourhood power cut, and C2-57 as a later family check-in.


## Third-week character follow-through and final review — 28 December 2026

- **C2-68 — The version she sent:** Thursday 2 July afternoon at the Shetty home, in Isha's established availability window and after her existing arc prerequisite. It follows through on her own visual composition from C2-60; if C2-60 was missed, she supplies only enough context to make the current work understandable. Her design and submission remain hers; no grade, deadline or portfolio decision is invented.
- **C2-69 — The version the group kept:** Wednesday 1 July afternoon at the Nayak home, during Tara's established weekday-afternoon home window. Tara reports the group's next rehearsal result, keeping the part she wanted while accepting a useful shared change. It completes her C2-48/C2-37 arc without making Candy the judge or fixing a final performance; only after `met-tara` is set by the existing first-meeting event.
- **C2-70 — The names in the notebook:** Saturday 4 July morning at the Nayak home. Kavitha's personal field notebook gives her a life beyond family scheduling and teaching logistics. If C2-45 was missed, she uses the existing first-meeting recovery and met-kavitha-nayak memory. No new collection mechanic or school task.
- **C2-71 — What the trial leaves behind:** Sunday 5 July afternoon at the square. Residents check in after the first follow-through, keeping the temporary arrangement proportionate and reversible. Only known, present residents speak; if none are eligible, Candy sees the visible state but does not learn the residents' decision. The current arrangement remains provisional, with no new major choice, committee or maintenance duty.

C2-14 now closes Monday 6 July. Its callbacks for C2-68/C2-69/C2-70 require actual attendance; the C2-71 callback additionally requires Candy to have heard an eligible resident-led review.


## Family and supporting-local scenes — 28 December 2026

- **C2-72 — A call from Appa:** Thursday 2 July evening, Candy and Raghav by phone. A separate father-son conversation; Appa misses Candy but does not ask him to shorten the visit or promise a date. No daily-contact duty.
- **C2-73 — The sample lesson:** Saturday 4 July evening, Candy and Nandini by phone. Nandini has tried the course sample but has not enrolled; she will compare one more course and decide based on her actual schedule. If C2-57 was missed, she gives the context naturally.
- **C2-74 — The people who wait:** Tuesday 30 June morning at Old Junction tea stall. Shankar is introduced as the retired bus conductor; Basavaraj is familiar only if C2-16 was attended. Their conversation is about waiting and public space, not a directions tutorial.
- **C2-75 — The spoon in the kitchen:** Thursday 2 July morning with Ajji. A one-off shared breakfast; Candy is company, not a helper or caretaker. No chore or cooking system.

C2-14 has attendance-gated callbacks for all four scenes. These are story memories only; they do not create daily calls, tasks, route flags or household duties.


## C2-76–C2-80 — pharmacy, household and report follow-through — 28 December 2026

- **C2-76 — The label in small print:** Wednesday 1 July morning at Sahana Pharmacy. A first mainline conversation with the scheduled pharmacist; it shows patient product-label explanations and respect for customer privacy. Candy need not buy anything. No diagnosis, treatment advice or new service system.
- **C2-77 — The bridge that stayed up:** Friday 3 July morning at Ananya's home. A follow-up to the paper-bridge school project mentioned in C2-46. Her children remain unnamed/offscreen; Candy is a guest, not a helper or tutor.
- **C2-78 — The stop on a separate card:** Saturday 4 July afternoon at Shetty home, when Kabir is scheduled to work on his model. He makes the bus stop movable so he can test it without changing the whole model. Candy asks a question but does not decide. This remains Kabir's own project, not evidence about the real square.
- **C2-80 — The reply to the report:** Saturday 4 July afternoon at Shetty home. Kiran receives acknowledgement that the paving concern was passed to the responsible channel. No inspection, cause, repair or timeline is claimed; Kiran does not become the coordinator.

C2-14 has attendance-gated callbacks for each scene. No new task, system, purchase requirement, professional duty or family responsibility is created.


## C2-79 — Corner Café social moment — 28 December 2026

Added a Sunday 5 July morning encounter at Corner Café where Ananya, Meera and Devika may each appear only if already known and naturally present. They share a casual conversation about their own unfinished plans, not the shared-square trial. It is not a scheduled meeting, group project, romance milestone or recurring gathering. Meera's envelope remains private. C2-14 recalls the scene only if Candy attended it.


## C2-81–C2-82 — final professional and family beats — 28 December 2026

- **C2-81 — The route he won't rush:** Friday 3 July evening at the Nayak home, during Sandeep's established home window. He adjusts a delayed delivery window rather than pressuring a driver to make up time. He gives the customer an honest update and leaves the route with his team. No accident, unsafe sequence, customer identity or player task.
- **C2-82 — The evening that stays ordinary:** Sunday 5 July evening at the grandparents' veranda. Candy, Ajja and Ajji share a quiet family moment before the date boundary. It is not a farewell and does not determine how long Candy stays. Their independent routines continue.

C2-14 has attendance-gated callbacks for both scenes. These close small character threads without adding obligations or promises.


## C2-83 — Meera's private photo-essay pause — 28 December 2026

Added C2-83 on Thursday 2 July evening. Meera reviews the personal monsoon sequence and chooses to keep it private and unfinished while she continues noticing what belongs in it. If C2-61 was missed, she introduces the essay and working title as new; if attended, the title remains provisional and hers. Candy is not an editor or client. C2-14 recalls this only if Candy attended C2-83.


## Three-week chronology map reconciliation — 29 December 2026

The Chapter Two playable-order map was stale: it placed C2-57 on Sunday 21 June and closed the chapter after Sunday 28 June, while the actual screenplay schedules C2-57 for Tuesday 30 June and continues through Monday 6 July. The scene itself was correct; the map was not. There is no C2-57/C2-67 collision: C2-67 remains Sunday 21 June evening for Lake Lights Evening.

The map now includes C2-65 (20 June morning), C2-67 (21 June evening), all third-week scenes C2-64 and C2-66 through C2-84 in their authored windows, C2-57 on 30 June evening, and C2-14 after C2-84 on 6 July. The obsolete C2-14 first-draft outline is explicitly labelled historical and superseded. The old 16-scene expansion paragraph now points to the current 61-entry screenplay and distinguishes screenplay content from runtime triggers.

Added regression coverage: Chapter Two playable-order map matches the full three-week screenplay chronology. The exact committed route-counter source was executed in isolated V8 against screenplay blob 895ce096ad84ffd39c3c50aa0736bcdcd02b97a5 and parser blob 4d1823751fe5b95c40c0681098b1a6af5009aa7e: 72,233 shortest / 72,284 representative / 72,435 longest across 61 required entries and seven major choices. This is a full-attendance/full-cast selected-path editorial estimate, not measured playtime or proof of runtime integration. Exclusions: 24 first-meeting recovery blocks / 1,393 words, one household-memory catalogue / 40 words, and the C2-22 Candy-only fallback / 340 words; optional C2-04/C2-13/C2-41/C2-63, C2-28 morning and author/continuity text are excluded.

The new regression test has been added but the Node test runner, story/relationship validation, TypeScript check, Vite build and GitHub Actions have not been run on the current head. No timed playthrough is claimed. Chapter Two only; no runtime/system changes, Chapter Three, Mira systems review, merge/rebase or APK work.


## C2-57 date-relative dialogue correction — 29 December 2026

After reconciling the playable-order map, a second stale detail became visible: Nandini's line now says Candy has been there "just over a week", matching C2-57 on Tuesday 23 June and the Monday 15 June chapter opening. and added a regression assertion. Exact-source route parser rerun against screenplay blob 56dbd3837809f14bca5ebc06e003455518d99f6e and parser blob 4d1823751fe5b95c40c0681098b1a6af5009aa7e: **72,234 shortest / 72,285 representative / 72,436 longest**. The one-word increase is the only player-facing route-count delta from the previous exact-source run. Isolated V8 execution only; Node tests, story validation, typecheck, build, CI and timed playthrough remain unrun.


## Third-week schedule and priority reconciliation — 29 December 2026

A follow-up audit against the live Chapter Two character-event windows found several third-week screenplay scenes assigned to occupied or unavailable periods. The screenplay now respects the established schedules and priorities:
- C2-69 uses Wednesday 1 July afternoon at Nayak home, matching Tara's established weekday-afternoon home window and the existing Chapter Two rehearsal-message event. It requires `met-tara`; the existing first-meeting event takes priority in the same window, then C2-69 may follow. C2-57 remains Tuesday evening, so the family call is separate.
- C2-83 is Wednesday 1 July evening at Meera's home, within her Monday/Wednesday/Friday-evening home window. It is gated on the existing `met-meera` and `c2-meera-photo-essay-complete` flags; if the first-meeting/photo-essay event is pending, that event takes priority and C2-83 plus its closing callback are omitted.
- C2-68 now uses Thursday 2 July afternoon, matching Isha's existing Shetty-home availability and requiring `met-isha` plus `isha-arc-3-complete`; the impossible first-meeting fallback is removed.
- C2-75 moves to Monday 29 June morning, clear of Ajja's Thursday-morning home event. C2-82 moves to Sunday 5 July night, after Ajji's existing Sunday-evening home event.
- C2-80 is scheduled Monday 29 June evening, after C2-21's Friday report. If the player has an earlier Kiran prerequisite but missed C2-21, Kiran supplies the report context. The C2-14 close waits for C2-80 completion or its missed marker when eligible.
- C2-64 remains Wednesday 1 July night; C2-68 uses Thursday 2 July afternoon, when Isha is scheduled at Shetty home, followed by C2-72 in the evening; C2-77 uses Friday 3 July morning, when Ananya is scheduled at home; C2-81 uses Friday evening, when Sandeep is scheduled at the Nayak home; C2-70 remains Saturday morning, C2-78 uses Saturday afternoon when Kabir is scheduled, and C2-73 remains Saturday evening; C2-79/C2-71/C2-82 remain Sunday morning/afternoon/night.

The route-counter author-note filter now excludes every `**Continuity...:**` heading, including the newly used `Continuity and availability` label. Before this fix, those author-only gates were incorrectly counted as player-facing prose. Exact-source parser rerun in isolated V8 against screenplay blob `b40eca548e07b8f1ae62fc39240796b841e682a6` and parser blob `7015a35831fe7a62a896585996c822946033cf78`: **72,234 shortest / 72,285 representative / 72,436 longest** across 61 required entries and seven major choices. The 21 third-week windows match their scene headers; all 21 have attendance-gated C2-14 callbacks. This remains a full-attendance selected-path estimate, not measured playtime or proof of runtime integration.

Regression tests now cover the corrected chronology, date-relative family dialogue, third-week availability gates and continuity-heading exclusions. They have been added but not run with Node. No GitHub Actions runs exist for the current head; story validation, typecheck, build and timed playthrough remain unverified. Chapter Two only; no runtime/system edits, Chapter Three, Mira systems review, merge/rebase or APK work.


## C2-77 acquaintance gate — 29 December 2026

The final third-week first-meeting pass found that C2-77 was a private Ananya home visit without an explicit acquaintance prerequisite. Added the existing `met-ananya` gate: if Candy has not met her, her established first-meeting recovery keeps priority and C2-77 plus its C2-14 callback are omitted. If he has met her but missed C2-46, the existing two-line paper-bridge context recovery remains available. No new flag or introduction was added.

Exact-source route parser rerun after this author-only continuity change remains **72,234 / 72,285 / 72,436** across 61 required entries. Isolated V8 only; Node test runner, GitHub CI, typecheck, build, story validation and timed playthrough remain unrun.


## Public-place discovery and first-meeting continuity — 29 December 2026

The mainline scenes now count as real visits to the existing public destinations instead of assuming the player completed optional first-discovery activities beforehand:

- **C2-50 and C2-65 — market:** set existing `visited-market` if absent.
- **C2-52 and C2-79 — Corner Café:** set existing `visited-cafe` if absent. Nikhil's introduction uses the existing `cafe-talked-to-nikhil` conversation flag, not `visited-cafe`; both scenes set that conversation flag after speaking with him.
- **C2-54 — Kavya's Bakery:** set existing `visited-bakery` if absent. If `bakery-talked-to-kavya` is absent, Kavya introduces herself and the conversation sets that existing flag. No new meeting flag.
- **C2-56 — Ravi Stores:** set existing `visited-provision` if absent.
- **C2-76 — Sahana Pharmacy:** set existing `visited-pharmacy` if absent. There is no separate Sahana conversation handler or meeting flag, so she always introduces herself; location discovery does not imply they have met.

These are existing flags already used by the current game; no new system, flag family or mandatory free-roam errand is created. The screenplay's mainline visit itself satisfies discovery and keeps the existing map destination accessible. C2-74's tea-stall discovery remains covered by Chapter One's mandatory tea-stall stop, whose both choices set `visited-tea-stall`.

The C2-79 first-meeting instructions are author-only and no longer sit as conditional prose in the player-facing scene. Latest exact parser count after this correction: **72,222 shortest / 72,273 representative / 72,424 longest**, across 61 required entries and seven major choices. The route count is a selected-path estimate, not measured playtime. A custom in-memory harness passed 26/26 Chapter Two test assertion bodies; actual Node tests, CI, build and timed playthrough remain outstanding.


## Kavitha first-meeting record correction — 29 December 2026

C2-70 previously named a `met-kavitha-nayak` flag that does not exist in the current game. This was corrected to use Kavitha's existing `kavitha-nayak` resident-acquaintance record, matching C2-45's first-meeting handling for Kavitha and Sandeep. No new `met-*` flag or persistent route flag is created. The regression test asserts the existing record is used and the nonexistent flag is not set.

Exact route counter remains **72,222 shortest / 72,273 representative / 72,424 longest**. Custom in-memory harness now passes **27/27** Chapter Two test assertion bodies. This remains separate from the still-unrun Node test runner, CI and build.


## Conversation-state refinement — 29 December 2026

A final check of the live free-roam handlers refined the first-meeting conditions:

- `talkToNikhil` sets the existing `cafe-talked-to-nikhil` flag. C2-52 and C2-79 now use that conversation flag—not `visited-cafe`—to decide whether Nikhil introduces himself. Both scenes still set `visited-cafe` if absent and set `cafe-talked-to-nikhil` after the conversation. Visiting the café without speaking to him no longer counts as having met him.
- There is no separate Sahana conversation handler/flag in the current game. C2-76 always lets Sahana introduce herself; `visited-pharmacy` is only a location-discovery flag and is set if absent. The script no longer treats discovering the pharmacy as proof that Candy has met her.
- Kavya continues to use the existing `bakery-talked-to-kavya` conversation flag. No new meeting flags are introduced.

Route count remains **72,222 / 72,273 / 72,424**. The in-memory regression harness remains at **27/27** after adding an assertion that pharmacy discovery cannot suppress Sahana's introduction. Actual Node tests, CI and build remain outstanding.


## C2-60 Deepa first-meeting recovery clarification — 29 December 2026

Corrected the missed-C2-42 path so Deepa introduces herself by her own name before joining Isha's coursework conversation: “I'm Deepa, Isha and Kabir's mother.” The previous wording incorrectly identified her only by her relationship to the children. The existing `met-deepa-shetty` flag and first-meeting memory remain unchanged; no new route, scene, schedule or flag was added. Regression coverage asserts the exact introduction.


## C2-60 / C2-71 / C2-79 attendance and knowledge gates — 29 December 2026

- C2-60's Deepa first-meeting recovery sets the existing `met-deepa-shetty` flag and first-meeting memory only if Deepa is actually present. If absent, omit her entrance, tray, dialogue and recovery; Isha's own scene and player choice continue without claiming Deepa saw the work.
- C2-71 uses three mutually exclusive presence paths: two-or-more known/present residents (full discussion), exactly one known/present resident (one named resident reports the already-reached temporary decision), or no eligible resident (Candy-only observation). C2-28 outcome descriptions remain visible-state descriptions. The C2-28 observation callback is not used on the no-resident path.
- C2-79's named exchange requires Ananya, Meera and Devika all to be already known and naturally present. If any one is unknown or unavailable, omit the entire named-neighbour exchange rather than staging a partial group. The café discovery and Nikhil conversation use their existing `visited-cafe` and `cafe-talked-to-nikhil` flags independently.
- No new persistent flags or route gates were introduced.
- Verify game #3284 passed on exact head `b2d56cda551c32d182cea53e351ceede3906484e`: **591/591 tests**, story/relationship validation, TypeScript and production build passed. Corrected full-attendance parser: **72,091 / 72,151 / 72,286** (shortest/representative/longest), 61 required entries and seven major choices. Mutually exclusive attendance variants are excluded; this is not measured playtime.


## Schedule regression verification — 29 December 2026

- Added a regression test that compares every dated route-matrix row with its screenplay scene metadata and the 2026 calendar weekday.
- All **63 dated matrix rows** match their corresponding scene dates and correct weekdays; all **61 required entries** have parseable matching metadata. C2-28's morning and afternoon segments share the same Sunday date, while C2-41 remains the optional alternate.
- Verify game **#3289 passed** on exact head `d4789c5bcab9a7eaffa162b1faa6518bf4790433`: **593/593 tests**, story/relationship validation, TypeScript and Vite production build succeeded.
- No scene dates or schedule windows needed changing. This is a regression guard for future chronology edits.


## C2-80 prerequisite verification — 29 December 2026

- The existing Kiran household arc event `c2-kiran-repair` owns the `c2-kiran-repair-complete` flag and is scheduled at actual Monday/Wednesday/Friday-evening Shetty-home windows. C2-80 must not suppress it.
- The full-attendance route includes C2-80 when one of `c2-kiran-repair-complete`, `c2-44-complete`, `c2-20-complete` or `c2-21-complete` is present. Those prerequisites either complete or supersede the legacy repair event. If none is present, the legacy event retains priority and C2-80 plus its C2-14 callback are omitted.
- The route matrix, parser assumptions and regression test now state this condition explicitly. Verify game #3291 passed on exact head `332c88d6b55d7ff8912d6bc67887c14fc264205a`: **594/594 tests**, story/relationship validation, TypeScript and production build succeeded.


## Final route-count qualification — 29 December 2026

- The final audited count is **71,709 shortest / 71,782 representative / 71,902 longest** across 61 required entries and seven major choices. The earlier 72,091 and 71,733 estimates are superseded by the final author-label and attendance-path cleanup.
- The count is a maximum full-attendance model: all eligible named speakers in the C2-66/C2-71 group paths are assumed known and naturally present; Chapter One/earlier Chapter Two acquaintance flags are already established; first-meeting recovery alternatives are excluded; C2-83 is included only after C2-61 completes; the separate optional Meera photo-essay arc is not a prerequisite; C2-80 is included only after the separate Kiran household event completes.
- The shortest path is 291 words below the nominal 72,000-word editorial floor, or approximately 4 h 59 min at 240 WPM. No filler has been added to hit a round target. This is not a measured runtime or Android playthrough.
- Verify game **#3299 passed** on exact head `c3d828127752d372870b9e11f9544fb20b664686`: **597/597 tests**, story/relationship validation, TypeScript and production build succeeded.


## C2-84 player-facing retrieval correction — 29 December 2026

The book's location is now explicit in the scene itself: if Candy attended C2-62, he retrieves it from the drawer where he put it after the family conversation; if he missed C2-62, he retrieves it from the bag where he left it after arriving. The two alternatives are separate attendance-conditioned paragraphs, not an author-facing explanation. Both paths move the book onto the shelf. The later shelf-access line is neutral to the book's origin. The existing seven major choices and route structure are unchanged.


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


## C2-66 / C2-71 missed-review route verification — 30 December 2026

The route rows now distinguish an attended C2-28 outcome from a missed review. C2-66 keeps the C2-12 temporary arrangement when C2-28 was missed and does not assign a retrospective outcome; C2-71 uses one of the four outcomes only when Candy attended C2-28. Resident-present paths can describe the current arrangement, while Candy-only paths do not invent resident decisions. Verify game **#3488 passed** on exact branch head `411efc14b52abda2e85147025fca43ace1efe03e`: **612/612 tests**, story/relationship validation, TypeScript and production build passed. The selected-path parser remains **71,854 / 71,927 / 72,047** (shortest/representative/longest), under full-attendance/full-cast assumptions; not measured playtime.


Verify game **#3492 passed** on exact branch head `5c50f6f1309aa105d4c9d1ed650e0f6ac44fd24f`: **613/613 tests**, story/relationship validation, TypeScript checking and Vite production build succeeded. [Run #3492](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52596295892). The selected-path parser reports **71,868 shortest / 71,941 representative / 72,061 longest** under full-attendance/full-cast assumptions; these are editorial word counts, not measured playtime.


## C2-43 plant-watering / maintenance distinction — 30 December 2026

C2-43 now explicitly distinguishes Chapter One's limited plant-watering sheet from a general maintenance rota for the square. The earlier sheet covers volunteered watering days only; it does not assign repairs or wider upkeep. C2-43's exception discussion concerns a possible future voluntary maintenance arrangement. No choice, route, flag, schedule or character responsibility changes.


## C2-28 → C2-66 → C2-32 → C2-71 runtime sequence — 30 December 2026

C2-28's afternoon segment now preserves the afternoon window so the C2-66 first follow-through can run immediately afterwards. C2-66 consumes the afternoon on the attended path; if C2-28 was missed, a neutral C2-66 recovery is available in the evening without consuming that period. The missed path never assigns one of the four C2-28 outcomes.

C2-32 is now a separate Sunday-evening family scene at the grandparents' home and requires Ajja and Ajji to be naturally present. It follows C2-66 and does not consume the evening, allowing the player to visit the square for C2-71 afterwards. Ajji's existing Sunday-evening arc close is also non-time-consuming so it does not block the authored family beat. C2-71 follows C2-32, remains outcome-aware and uses only already-known residents who are naturally present; with no eligible resident, Candy receives only the Candy-observation path and no invented decision. C2-32 and C2-71 do not add a player choice, schedule or responsibility.

Missed-scene flags preserve the order without forcing attendance: C2-66, C2-32 and C2-71 can be recorded as missed when their windows pass. C2-14 callbacks use only the scenes Candy actually attended. Regression tests cover attended and missed paths, resident presence, and the evening time window.


## C2-66 first-person knowledge boundary — 30 December 2026

The C2-66 Candy-only path now distinguishes the observation Candy offered during C2-28 from any resident discussion he did not witness. The visible selected outcome remains available when C2-28 was attended, but the narration no longer claims to know how residents weighed Candy's comment or what they privately decided. Resident dialogue is added only when an already-known resident is naturally present. Added a regression assertion.


## C2-64 and C2-68 runtime integration — 30 December 2026

- **C2-64 — The lane without lights** is available Wednesday 24 June at the grandparents' home, with Ajja and Ajji present. The power cut remains a one-off atmospheric event; no emergency, recurring outage, neighbour task or new system is introduced. Named neighbours are omitted when nobody is naturally outside.
- **C2-68 — The version she sent** is available Thursday 25 June afternoon at Shetty home only when Candy has met Isha, her existing three-stage arc is complete and Isha is naturally present. It is a linear follow-through with no new player choice; Isha owns the composition decision.
- Both scenes set attendance flags for the existing C2-14 close. Missed windows are recorded only when the relevant scene prerequisites exist. Added schedule, presence, prerequisite and main-integration regression coverage.


## C2-72 Appa call runtime integration — 30 December 2026

C2-72 is now a one-time personal activity at the grandparents' home on Thursday 25 June evening. It is a direct call with Raghav, separate from C2-57's conversation with Amma and Nandini and separate from the existing Lakshmi/Nandini phone-call arc. It creates no visit date, daily-contact obligation or family task. The C2-14 callback is attendance-gated.


## C2-70 Kavitha notebook runtime integration — 30 December 2026

C2-70 is now a Saturday-morning Nayak-home character scene. It requires Kavitha to be naturally present. If Candy has not met her, she introduces herself and the scene records familiarity in the existing `kavitha-nayak` relationship record; if C2-45 already established familiarity, the introduction is omitted. No new `met-*` flag or hobby/collection system is created. The scene has one continuation, and its C2-14 callback is attendance-gated.


## C2-73 Nandini sample-lesson follow-up runtime integration — 30 December 2026

C2-73 is available as a one-time Saturday 27 June evening story moment at the grandparents' home. It is a direct call with Nandini and does not depend on her physical schedule or on the optional multi-stage family-call arc. The event consumes the evening, can be missed after the window, and contributes to the C2-14 close only when attended. Nandini compares one more course before deciding; no enrolment, payment or visit date is created.


## C2-74 Shankar tea-stall conversation runtime integration — 30 December 2026

C2-74 is available Tuesday 23 June morning at the Old Junction tea stall when Basavaraj and Shankar are both present. Shankar receives a one-day schedule exception for this authored conversation; his recurring schedule otherwise remains unchanged. If C2-16 was missed, Shankar introduces Basavaraj before Basavaraj's ordinary greeting. If C2-16 was attended, that introduction is omitted. The scene creates no new acquaintance flag or transport task and is recalled by C2-14 only when attended.


## C2-69 Tara rehearsal follow-through runtime integration — 30 December 2026

C2-69 now follows Tara's existing first-meeting event in the Wednesday 24 June afternoon Nayak-home window. If Candy has not met Tara, `tara-first-meeting` retains priority and does not consume this one period; once it records `met-tara`, C2-69 appears immediately. The numbered follow-through also leaves the period open, allowing the separate optional rehearsal-message arc to remain accessible afterward. If the window closes before C2-69 is attended, its C2-14 callback is omitted. No new introduction, major choice, rehearsal schedule or permanent arrangement is created.


## C2-75 Ajji's kitchen breakfast runtime integration — 30 December 2026

C2-75 is available Monday 22 June morning at the grandparents' home when Ajji is naturally present. It is a one-off personal story moment with a single continuation; Ajja is not required to be present. The scene consumes the morning, can be marked missed after that window, and is recalled by C2-14 only when attended. It creates no chore, cooking system, inventory item or relationship milestone.


## C2-76 Sahana pharmacy conversation runtime integration — 30 December 2026

C2-76 is available Wednesday 24 June morning at Sahana Pharmacy when the existing pharmacist schedule places Sahana there. It is Candy's first mainline conversation with her regardless of prior location discovery. Completing it sets the existing `visited-pharmacy` flag and the C2-76 completion flag; it creates no new Sahana relationship flag, purchase or medical task. The scene is missed after the morning window and contributes to C2-14 only when attended.

## C2-77 Ananya family-life follow-through runtime integration — 30 December 2026

C2-77 is available Friday 26 June morning at Ananya's home only when the existing `met-ananya` flag and her scheduled presence are both true. If C2-46 was missed, the opening bridge callback is replaced with the screenplay's first-context version; if Candy attended C2-46, the familiar callback remains. If Ananya is not yet known or present, the scene is omitted rather than forcing a home visit. It is a one-off neighbour visit, not a child-care, tutoring or building task.


## C2-80 Kiran's paving-report reply runtime integration — 30 December 2026

C2-80 is available Monday 29 June evening only after one of `c2-kiran-repair-complete`, `c2-44-complete`, `c2-20-complete` or `c2-21-complete`. These prerequisites either complete or supersede the legacy Kiran repair event, so C2-80 does not suppress a still-pending household scene. C2-21 attendance controls whether Kiran refers to the known photograph or supplies the minimal report context. The C2-14 close waits for C2-80 completion or its missed marker when eligible. The report is acknowledged only; no inspection, cause, repair or deadline is invented.

## C2-81 Sandeep's delivery-route conversation runtime integration — 30 December 2026

C2-81 is available Friday 26 June evening at the Nayak home when Sandeep's existing schedule places him there, even though he is marked busy. The direct story button checks his actual presence and does not advance the period, so it does not suppress Rohan's separate home availability. If Candy has not met Sandeep through C2-45, the scene introduces him and records the first-meeting memory in the existing relationship record; no new acquaintance or romance flag is created.

## C2-83 Meera's private photo-essay follow-through runtime integration — 30 December 2026

C2-83 requires `met-meera`, attendance of the separate personal monsoon-essay scene C2-61 (`c2-61-complete`), and Meera's scheduled Wednesday-evening home presence. It does not require completion of the separate optional `c2-meera-photo-essay` arc. The resolver presents C2-83 first in the Wednesday 24 June evening window; because it does not advance time, the optional arc remains available immediately afterwards or on a later home evening. If C2-61 was missed, C2-83 and its C2-14 callback are omitted. The scene creates no publication milestone or editorial role for Candy.


## C2-79 Corner Café social pause runtime integration — 30 December 2026

C2-79 is available Sunday 28 June morning at Corner Café while Nikhil is already scheduled behind the counter. The café visit and closing reflection remain available with Nikhil alone; the Ananya/Meera/Devika exchange appears only if all three are already known and naturally present. The earlier paper-bridge callback is replaced only when both C2-46 and C2-77 were missed. Completion sets the existing `visited-cafe` and `cafe-talked-to-nikhil` flags alongside `c2-79-complete`; no new Nikhil-specific flag or recurring gathering is created.

## C2-82 Sunday-night family pause and C2-84 sequence — 30 December 2026

C2-82 is available only at the grandparents' home during the Sunday-night period, after the ordinary Sunday-evening household window, and only while both Ajja and Ajji are scheduled there. It does not advance time. Its Lake Lights callback is attendance-gated. C2-84 is now gated behind `c2-82-complete`, ensuring the veranda conversation precedes the final book-on-shelf scene in the same night. If C2-82 is missed by leaving the night period, C2-84 is not offered later as though the sequence occurred.

## Current owner decision — acceptance gates updated (31 December 2026)

The project owner has explicitly waived the human timed story-only playthrough and the separate fluent-Kannada sign-off as Chapter Two acceptance requirements. These are **not outstanding blockers** and must not be used to hold Chapter Two completion or the next project step.

The accepted basis for Chapter Two story review is the source-level continuity/route audit and automated validation. The exact documentation-head Verify run [#52930456658](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52930456658) passed; the preceding source/test checkpoint passed **765/765 tests**, story/relationship validation, TypeScript checks and the Vite production build.

This waiver does not convert unperformed manual checks into completed tests. Do not claim a measured 5–6-hour playtime, human playthrough, native-speaker Kannada review, Android-device test, deployment or APK readiness. Preserve those distinctions in future status reports.
