## Latest Chapter Two runtime integration checkpoint — 30 December 2026 (all required entries connected)

**C2-84 retrieval-state correction:** the drawer/bag alternatives now share neutral description of the items around the book, so the missed-C2-62 route no longer refers to a drawer Candy never used. Runtime and screenplay retain the complete reflective ending. Regression coverage checks both attendance paths and runtime parity. The route-matrix tests now target the current 61/61 connection inventory instead of the obsolete 30-remaining checkpoint.

**C2-66/C2-71 screenplay-parity update:** the two shared-space follow-through events now use the full authored scene paragraphs, with C2-28 outcome selection, C2-66 attendance memory, and the screenplay's two-resident / one-resident / no-resident paths applied at runtime. Resident-specific dialogue is filtered by both prior acquaintance and actual presence; Kiran is not added to C2-71's cast. Writer-only instructions and alternative branches are not shown to the player.

**The runtime integration ledger is now 61/61 required screenplay entries connected.** This supersedes the older 44/61 checkpoint and its “17 remaining” statement below. The screenplay contains 63 top-level headings: 61 required entries plus optional C2-41 and C2-63. C2-28 morning is an alternate segment, not an additional required entry.

The final late-chapter integrations now include:

- C2-64, C2-66, C2-68, C2-69, C2-70, C2-71, C2-72, C2-73, C2-74 and C2-75, preserving their authored dates, resident-presence gates and existing character/event priorities.
- C2-76 Sahana's first pharmacy conversation and C2-77 Ananya's family follow-through, with existing discovery/acquaintance state and no purchase, tutoring or child-care duty.
- C2-79 the Corner Café pause. The current Sunday-morning schedule places Nikhil there but none of Ananya, Meera or Devika, so the reachable route is Nikhil-only; the conditional group dialogue is excluded from the selected-path count rather than prompting new schedules; C2-80 Kiran's report reply only after the higher-priority household prerequisite; C2-81 Sandeep's delivery conversation using his existing acquaintance record; C2-82 the Sunday-night grandparents' pause; and C2-83 Meera's private photo-essay follow-through.
- C2-82 does not advance the night period, and C2-84 is gated behind its completion so the family scene precedes the final book-on-shelf scene. C2-14 then closes the chapter after the world date moves beyond Sunday 28 June, on Monday 29 June.

The route-count test asserts all 61 required entries and the seven approved major choices. “Runtime-connected” means an event or dedicated story handler is wired into the runtime; it does **not** by itself certify every route as playable. Verify game run #4119 was pending on source/test head `8718194599290c3229c5aa721e323907351e6123` when this checkpoint was prepared. The latest documentation-only refresh does not change runtime code or tests; its exact-head verification remains separate.

**Still outstanding:** successful exact-head CI, final continuity/accessibility review, and a timed story-only playthrough. No manual playthrough, Android-device test or APK build is claimed. PR #283 remains open, draft and unmerged. Chapter Three and gameplay integration remain out of scope.

---

## Latest Chapter Two runtime integration checkpoint — 30 December 2026

This pass connects twenty-seven additional required screenplay entries to runtime:

- **C2-15** — Ajja's scheduled morning observation at the grandparents' home.
- **C2-16** — Basavaraj's Tuesday tea-stall conversation, gated by his existing schedule; no relationship-system entry was added for him.
- **C2-17** — Meera's Wednesday green-path scene, with a first-meeting recovery path and the existing acquaintance flag.
- **C2-19** — Ananya's Friday home scene, gated by both `met-ananya` and her actual scheduled presence.
- **C2-22** — the noticeboard draft, with exactly one C2-43 wording callback selected from recorded flags; no contact route is invented. Isha is not scheduled at the board in this window, so the Candy-only version is used.
- **C2-23** — the Tuesday-afternoon rain observation on the green path. It is Candy-only, follows the deterministic rain day, and records no diagnosis, repair, safety assessment or bench decision.
- **C2-24** — the after-school square observation; children remain unnamed and do not become spokespeople for the layout.
- **C2-25** — Kavitha and Sandeep's note is recorded as neither approval nor opposition; no new reporting channel or volunteer duty is created.
- **C2-26** — Rohan's full no-host game scene, with the exact C2-58 first-meeting recovery, one matching invitation callback or missed-scene recap, and no extra low-stakes player choice.
- **C2-28** — both separate Sunday segments: the no-time-cost quiet morning view and the independent afternoon square scene with the four preserved major outcomes. The afternoon includes the unnamed passer-by exchange without creating a contact route or monitoring duty.
- **C2-29** — Ajji's evening conversation, gated by her existing home presence.
- **C2-32** — the Sunday-evening grandparents' veranda scene, available only in their shared scheduled home window. It preserves their independent voices and creates no new chore or relationship progression.
- **C2-36** — the pre-trial visit keeps Candy an ordinary user, not an organiser or assigned observer.
- **C2-37** — Tara's post-trial conversation is a separate mainline event after resident-arc and C2-13 callback priority. It uses one C2-48 callback path; if C2-48 was missed, Tara gives a brief recap. The optional Tara arc remains separate and reachable afterward.
- **C2-48** — Tara's Friday-evening rehearsal conversation, with a first-meeting recovery path that sets `met-tara` only when needed. Rohan is not assumed to be present.
- **C2-53** — Devika's Tuesday-evening personal work-boundary scene, using the screenplay's full dialogue and first-person narration. It is separate from C2-43's shared-space wording; the legacy agreement prompt is excluded from this window.
- **C2-54** — Kavya's Sunday-afternoon bakery scene, using her established presence. The visit records `visited-bakery` and `bakery-talked-to-kavya` only when absent; it adds no job, purchase obligation or stock-management system.
- **C2-56** — Ravi's Tuesday-evening provision-store scene. Ravi recognises Candy through the grandparents' long-standing connection; the visit sets the existing `visited-provision` discovery flag only when absent and creates no errand or purchase.
- **C2-65** — the established Monsoon Welcome Market on Saturday morning. It remains a Candy-only public gathering; Ramesh is familiar only after C2-50, and the story visit sets the existing `visited-market` discovery flag if needed. No purchase or festival-completion task is added.

The early resolver handles C2-15/16/17/19/21/22/23/24/25/29/32/36/42/44/45/46/48/51; C2-28 resolves through `getC228MainlineEvent` as separate morning and afternoon triggers; C2-37 remains after resident arcs and the C2-13 callback. C2-26 resolves through `getRohanChapterTwoEvent` with the full screenplay, exact C2-58 first-meeting recovery, one matching callback or missed-scene recap, and a single continuation. C2-53 resolves through `getDevikaPersonalWorkBoundaryEvent` before the legacy Devika agreement event. C2-32 requires Ajja and Ajji's existing shared evening presence; C2-53 requires Devika's scheduled presence and `met-devika`. No extra low-stakes player choice, client NPC, professional task or forced romance progression was introduced.

The previous ledger count of seven connected required entries is superseded by this pass: **44 of 61** are now recorded as runtime-connected, with **17** still requiring integration. This is not a claim that Chapter Two is complete or fully playable.

Verify game **#3756 passed** on exact head `354b3cf5b1b5814160223334dbe025538095090d`: **635/635 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3756](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52656077354).

No Android-device playthrough or APK build is claimed. PR #283 remains open, draft and unmerged; PR #371 remains separate and untouched.

---

## Early Chapter Two runtime integration checkpoint — 30 December 2026

- Connected **C2-15**, **C2-17** and **C2-19** to scheduled runtime events in `src/story/arcs/chapter-two-early-mainline.ts`.
- C2-15 is available at the grandparents' home on Monday 15 June morning when Ajja is present. It preserves his own limited view of the square and does not turn his optional lake-walk invitation into a task.
- C2-17 is available on the green path on Wednesday 17 June morning when Meera is present. The missed-introduction path introduces her and records `met-meera`; the known path uses the familiar greeting. The generic Meera recovery/arc event is suppressed only in this reserved window so it cannot replace the authored mainline scene.
- C2-19 is available at Ananya's home on Friday 19 June morning only when `met-ananya` is already present and Ananya is actually around. It is not exposed as a Candy-only fallback.
- These are linear scene continuations, not three new player-facing choices. The existing resident-arc priority order is preserved.
- Verify game **#3732 passed** on exact source/test head `51c30d9287cc895a0b493cb010bb2005e3c04bd5`: **627/627 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3732](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52653487297).
- The previous ledger recorded seven required entries as runtime-connected; this pass adds three more, bringing that recorded count to **10 of 61**. The remaining **51** still require integration. Chapter Two is not yet fully runtime-integrated or playtested.

---

## Latest Chapter Two runtime integration checkpoint — 30 December 2026

- C2-20, C2-62, C2-78 and C2-84 are now connected to runtime. C2-20's missed-window route is recovered through the existing first-meeting event before C2-78 in the same Saturday afternoon; C2-62 is gated on C2-20 and provides the book-location state used by C2-84. C2-14 follows C2-84 or the final-night window if C2-84 was missed.
- Verify game **#3618 passed** on exact source/test head `e53c3b525437818bda19a4ed191cd604e4e7318c`: **617/617 tests**, story/relationship validation, TypeScript and Vite production build passed. [Run #3618](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52616230601).
- Verify game **#3620 passed** on documentation head `8a70bedb93d684366b960a5f01f2da97cd7fdc79`: **617/617 tests**, story/relationship validation, TypeScript and Vite production build passed. [Run #3620](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52616394846).
- Seven of the 61 required mainline entries are runtime-connected; the other **54 remain screenplay-only**. The full Chapter Two route is not yet integrated or playtested.

---

## C2-74 missed-C2-16 dialogue order corrected — 30 December 2026

The missed-C2-16 path now places Shankar's introduction of Basavaraj before Basavaraj's ordinary greeting. The attended-C2-16 path keeps the familiar greeting. Basavaraj still introduces Shankar in the following exchange, so neither first-meeting state invents prior acquaintance or duplicates an introduction. The regression test checks the actual dialogue order, not merely the presence of the lines. No new flag, runtime behaviour, schedule or route is introduced.

---

## C2-83 missed-C2-61 fallback removed — 30 December 2026

C2-83 is available only after Candy has met Meera and completed C2-61's existing photo-essay introduction (`met-meera` and `c2-meera-photo-essay-complete`). The earlier missed-C2-61 branch inside C2-83 was unreachable under that gate and contradicted the explicit availability rule. It has been removed. If C2-61 is missed, omit C2-83 and its C2-14 callback; Chapter Three may introduce Meera's current project without claiming Candy saw the June prints. No new flag or runtime behaviour is introduced.

---

## Earlier Chapter Two verification checkpoint — 30 December 2026

PR #283 remains **open, draft and unmerged** on `avi/chapter-two-mainline-expansion-1`, based on `main` at `912dd4f2667a7a6112468115667c1c9915576d23`. The latest story/test head is `499f4958caa6a05925ed0a366b5ce750fd48ff5e`; Verify game **#3564 passed on that exact head** with **614/614 tests**, story/relationship validation, TypeScript checking and Vite production build. [Run #3564](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52611448159).

The exact selected-path route output from that run is **71,899 shortest / 71,978 representative / 72,092 longest** player-facing words across 61 required entries and seven major choices, under full-attendance/full-cast assumptions. The shortest path is **101 words below** the 72,000-word editorial floor. This is an editorial route estimate, not measured runtime or a typical-playthrough prediction. Do not pad mechanically.

The screenplay has **63 top-level headings**: 61 required entries plus optional C2-41 and C2-63. The route matrix has **63 dated rows**: 61 required entries plus the C2-28 morning alternative and C2-41 alternate; C2-63 remains optional and unscheduled. Canonical chronology is Monday 15 June–Monday 29 June 2026.

The C2-74 missed-C2-16 first-meeting recovery is author-only and excluded from the selected-path count. When Candy missed C2-16, Shankar introduces Basavaraj before Basavaraj's ordinary greeting; the already-met path retains the familiar greeting. The regression test checks this order without adding player-facing words or runtime flags.

Chapter One PR #371 remains open, draft and unmerged at source/test head `67168c7da5e9e7a153323d3d16562f8e05f15cf8`; Verify game **#3452 passed** on that exact head. No timed story-only playthrough, manual playtest, Android-device test, runtime integration or APK build is claimed. No rebase or merge, Chapter Three or gameplay integration during this story pass.

---

---

## Chapter Two chronological route reconciliation — 29 December 2026

A fresh comparison of the current screenplay headings and dated route matrix confirms 63 screenplay headings: 61 required entries plus optional C2-41 and C2-63. The route matrix has 63 dated rows: 61 required entries plus the optional C2-28 morning observation and C2-41 alternate; C2-63 remains optional and unscheduled. The latest story/parser/test source head `5c50f6f1309aa105d4c9d1ed650e0f6ac44fd24f` passed Verify game #3492 with **613/613 tests**, story/relationship validation, TypeScript and Vite production build. The selected-path parser reports **71,868 / 71,941 / 72,061** (shortest/representative/longest) under full-attendance/full-cast assumptions and seven major choices; the shortest is 132 words below the 72,000-word editorial floor. A later documentation-only head `12dcceccf251e107f4d45c068943017cf8d0263e` passed Verify game #3495 with the same 613/613 tests and production build. This is not measured runtime. C2-37 is set at the town square in the screenplay and the route matrix now matches it. C2-46 remains Ananya's client-room follow-through from C2-51, not a shared-square scene. The earlier “62 mainline visit rows” wording was inaccurate and is corrected below.

---

## C2-28 agency and route-map reconciliation — 29 December 2026

- C2-28 now gives Candy a clear, informal way to pass one observation to the residents through the unnamed local user already present. The comment is one neighbour's view; residents compare it with their own notes and choose the next step. C2-66/C2-71/C2-14 preserve attended/missed knowledge. No new named NPC, formal contact route, ongoing duty or runtime state was added.
- Reconciled the 63-row route matrix against the canonical screenplay chronology: **61 required entries plus two optional/alternate rows** (C2-28 morning and C2-41 alternate) match the screenplay's intended order. C2-63 remains optional and unscheduled. Corrected eight stale date/time entries and moved C2-14 to Monday 6 July, later morning. Added a regression comparison.
- C2-43 retains the `met-devika` gate. Chapter One's mandatory Thursday 11 June 2026 market-folder encounter introduces Devika and sets the flag; both folder-return choices converge on `thursday-devika-intro`. The former Wednesday 17 June tea-stall fallback was not present in the current Chapter One runtime and has been removed from the C2-43 scene and C2-06 summary. The C2-28 question matches its four recommendation options.
- The later exact-head Verify #3229 passed on `94cb9ed5e3e6ade5e8b4d0b7dfb9ba61b1c8f99d`: **582/582 tests**, story/relationship validation, TypeScript and Vite production build. Route count remains **72,352 shortest / 72,403 representative / 72,554 longest**. This is a selected-path editorial estimate, not measured playtime. Non-blocking bundle-size and Node/punycode deprecation warnings remain.
- Feature-branch pushes trigger the verification workflow. Chapter Two remains the only active story scope; no runtime integration, APK work or later-chapter work began.

---

## C2-14 two-week closing language — 29 December 2026

Corrected the final reflection's remaining singular-week references. The close now says the two weeks are not unfinished merely because some decisions remain open, and the acknowledgement label refers to letting the three weeks settle. The old-game reflection now refers to the stay rather than “this week.” Added route-count test assertions. No choice, route, flag, schedule or runtime event changed.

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

## C2-84 physical-state note and three-week wording — 29 December 2026

Aligned C2-84's closing continuity note with both actual retrieval paths: drawer after attending C2-62, bag if C2-62 was missed; both lead to the shelf. Added assertions for the note. Removed remaining stale two-week references from the Chapter Two opening and C2-14 closing reflection, and expanded the chronology regression test.

This earlier checkpoint's route count was pending; the newer C2-28 agency and route-map reconciliation at the top records the exact-head result.

---

## Chapter Two chronology and verification correction — 29 December 2026

Corrected the master screenplay metadata to the actual authored span, Monday 15 June–Monday 6 July 2026 (three weeks), replacing the stale 15–28 June/two-week description. Added a regression assertion.

The route counter's attendance regexes and their regression test are now corrected. Earlier 72,110 / 72,161 / 72,312 totals were produced against older parser and screenplay hashes and are historical only. No current-head exact route count is claimed; Node tests, story validation and CI remain pending.

---

## C2-14 screenplay cleanup and exact route recount — 29 December 2026

Removed 695 words of author-only route-count and historical verification notes from the screenplay after the closing continuity note. These records belong in the route inventory, not the player-facing script. The corrected parser was executed against the cleaned exact screenplay and returned **72,110 shortest / 72,161 representative / 72,312 longest**. The route count is unchanged because the removed tail was already inside the C2-14 continuity exclusion. Isolated V8 execution only; Node tests/CI remain unrun.

---

## C2-70 Kavitha field-notebook character beat — 29 December 2026

Added a 256-word player-facing beat to Kavitha's personal field notebook. She keeps an earlier mistaken plant label visible rather than hiding the correction, explains why a question mark is more honest than an unsupported identification, and describes sketching a plant when taking a specimen would be inappropriate. This deepens her as a curious person outside her teaching and family roles without turning the scene into a lesson or task. Added a regression assertion.

The corrected route counter was executed in isolated V8 against the exact screenplay/parser source: **72,110 shortest / 72,161 representative / 72,312 longest**. Full-attendance/full-cast editorial route estimate; not a timed playthrough. Node tests and CI remain unrun.

---

## Route counter regex correction — 29 December 2026

Source inspection found double-escaped digit and whitespace tokens in the attendance/missed-scene filtering expressions of `scripts/count-chapter-two-route.mjs`. Corrected the patterns and added a regression test for the exact source escapes.

All current route totals and the five-hour completion claim are withdrawn until the corrected counter and test suite execute on the exact head. No route count or runtime is currently verified.

---

## C2-84 Ajji dialogue attendance gate — 29 December 2026

The book's physical location already varied correctly in C2-84: drawer if C2-62 was attended, bag if missed. Ajji's next line still referred unconditionally to the drawer. It now uses the drawer remark only on the attended-C2-62 path; if C2-62 was missed, she uses a location-neutral line. Added a regression assertion. The full-attendance dialogue is unchanged after the parser strips the attendance prefix, so no selected-path word-count delta.

---

## C2-71 single-resident outcome clarification — 29 December 2026

Refined the one-resident variation: the matching C2-28 outcome is reported by the present neighbour as a decision already reached through ordinary resident conversations, not staged as a live group exchange. The variation explicitly omits the disagreement, passerby exchange and both lines from the resident who preferred the original bench position. The player-facing observation sentence is now neutral enough to work whether one or several eligible residents are present.

Added regression assertions for the report-only treatment and omitted second-resident lines. This common player-facing wording adds **1 word** relative to the preceding C2-71 edit. Updated arithmetic route estimate: **72,040 / 72,091 / 72,242**. Not a fresh parser run, Node/CI result or measured playthrough.

---

## C2-71 resident-presence gate — 29 December 2026

Corrected the final shared-square scene so the player-facing version matches the residents actually available. The eligible group is explicitly Ananya, Meera, Devika and Deepa, each only if already known and naturally present. Two or more present residents use the existing full discussion. Exactly one present resident reports the limited decision already reached through ordinary conversations; the disagreement and all lines/actions implying a second resident are omitted. With no eligible resident, Candy sees only the visible temporary arrangement and does not claim to know the decision.

The ending now distinguishes one-resident and no-resident paths. Attendance instructions were moved into the author-only continuity note rather than left in player-facing prose. Added a regression assertion that checks the three attendance states and keeps the instructions out of the counted scene text.

The full-attendance player-facing tokenizer delta is **−7 words**. Updated arithmetic selected-path estimate: **72,039 / 72,090 / 72,241**. This applies the delta to the previous arithmetic estimate; it is not a fresh parser run, Node/CI result or measured playthrough.

---

## C2-71 resident-presence gate — 29 December 2026

Corrected the final shared-square scene so the player-facing scene matches the residents actually available. The eligible group is explicitly Ananya, Meera, Devika and Deepa, each only if already known and naturally present. Two or more present residents use the existing full discussion. Exactly one present resident reports the limited decision already reached through ordinary conversations; the disagreement and all lines/actions implying a second resident are omitted. With no eligible resident, Candy sees only the visible temporary arrangement and does not claim to know the decision.

The scene ending now also distinguishes one-resident and no-resident paths. Added a regression assertion. The full-attendance parser route is unchanged because its three-resident group path remains intact; no selected-path word-count delta. Node/CI remains pending.

---

## C2-62/C2-84 book-state continuity — 29 December 2026

Resolved the full book-location chain rather than forcing one state across missed-scene paths. C2-62 now explicitly moves the book from the bag into the drawer after the family conversation. In C2-84, the neutral "where I left it" wording supports both states: drawer if C2-62 was attended, bag if it was missed. The book moves onto the shelf in either path. The charger remains on the bedside table. C2-14's callback now refers to moving the book onto the shelf, not specifically from the drawer.

Added a regression test for both attendance states. The player-facing tokenizer delta from this correction is **+10 words**; applying it to the previous 72,036 / 72,087 / 72,238 arithmetic estimate gives **72,046 / 72,097 / 72,248**. This remains an arithmetic update, not a fresh parser run or measured runtime.

---

## C2-14 date-boundary ordering — 29 December 2026

Clarified that C2-14 occurs after the world moves beyond Sunday 28 June, on Monday 29 June, after the final-night scene C2-84. This preserves the date-boundary close while making the C2-84 attendance-gated book callback chronologically possible. Added a regression assertion; no selected-path word-count change.

---

## C2-79 Ananya paper-bridge knowledge gate — 29 December 2026

Extended the C2-79 continuity fallback: if Candy missed both C2-46 and C2-77, Ananya introduces the children's paper-bridge school project before mentioning its road extension. The familiar "another engineering project" question remains for players who attended either earlier scene. Added a regression assertion for the missed-both path.

Author-only variation; no selected-path word-count change or new child identity/task.

---

## C2-77 missed-scene context recovery — 29 December 2026

Added an explicit C2-46-missed variation to Ananya's paper-bridge scene. If Candy attended C2-46, the familiar "has the bridge survived?" question remains. If he missed it, Ananya introduces the children's school project and Candy asks what they are testing; the earlier offscreen call is not assumed. Added a regression assertion for the alternate exchange.

The variation is author-only continuity guidance; selected-path word totals do not change. No new scene, child identity, task or schedule.

---

## C2-84 book-location continuity correction — 29 December 2026

Corrected the final book payoff to match C2-62's established state. At the midpoint the book remains in Candy's bag; C2-84 now finds it there and moves it to the shelf. The charger remains on the bedside table as established in C2-62. The missed-C2-62 fallback now also describes the bag-to-shelf action. No new offscreen move into the drawer is assumed.

Added a regression assertion for the bag-to-shelf continuity. Token count is unchanged; the route estimate remains unchanged. Node/CI execution remains pending.

---

## C2-79 Nikhil first-meeting dialogue — 29 December 2026

Made the C2-79 missed-C2-52 recovery executable as authored dialogue: Nikhil introduces himself as the café owner and asks whether Candy would like the window table. The familiar "Same table?" greeting remains exclusive to the route where Candy attended C2-52. No persistent route flag is created. Added a regression assertion for the exact introduction line; test execution remains pending.

No selected-path count change; the recovery is author-only.

---

## Chapter-order schedule and callback audit — 29 December 2026

Checked all 63 screenplay headings against their provisional date windows. All 61 required entries are present in the route counter. No required scenes collide in the same date/period. The only shared window is intentional: optional C2-41 is an alternative to C2-28's Sunday-morning green-path segment; C2-28's morning and afternoon segments remain separate.

Confirmed that all twenty-one new third-week entries C2-64–C2-84 have attendance-gated closing callbacks in C2-14. C2-71's callback additionally requires that Candy heard an eligible resident-led review. The seven major choice groups and the matched C2-28/C2-66/C2-71 outcome remain unchanged.

The late first-meeting recovery audit added four blocks in C2-21, C2-79, C2-80 and C2-81, in addition to C2-78's recovery from the previous pass. These five blocks are author-only and excluded by the route parser. The aggregate recovery-exclusion total has not been re-run on the current head and should not be quoted.

---

## Late Chapter Two missed-acquaintance recovery audit — 29 December 2026

Extended the recovery audit to the third-week scenes and found four further gaps:

- **C2-21:** Kiran now introduces himself if Candy missed both C2-44 and C2-20; the existing `met-kiran-shetty` flag and first-meeting memory are set.
- **C2-80:** Kiran can still be introduced if Candy also missed C2-21; the same existing acquaintance state is used.
- **C2-81:** Sandeep introduces himself if C2-45 was missed, using the existing resident acquaintance record rather than a new route flag.
- **C2-79:** Nikhil's familiar "Same table?" greeting is used only if C2-52 was attended. Otherwise he introduces himself as the café owner; no persistent route flag is created.

Together with the earlier C2-78 Kabir recovery, this closes the remaining late-chapter first-meeting gaps found in the pass. Added regression assertions to `tests/chapter-two-route-count.test.mjs`; Node/CI execution remains pending.

The four new author-only recovery blocks add **232 excluded words**. Total exclusions: **23 blocks / 1,331 words**. Selected-path estimate remains **72,036 / 72,087 / 72,238** because these recovery blocks are excluded. No new scene, route flag, choice, schedule or system.

---

## C2-78 Kabir first-meeting recovery — 29 December 2026

Added a first-meeting recovery to C2-78 for the route where Candy missed both C2-20 and optional C2-41. Kabir now introduces himself naturally before showing the movable bus-stop card and sets the existing `met-kabir` flag/first-meeting memory. If either earlier scene was attended, the introduction is omitted. No new flag or route is created.

The parser excludes this author-only recovery block, so selected-path word totals do not change. Recovery exclusions increase to **19 blocks / 1,099 words**.

---

## Late Chapter Two closing-scene polish — 29 December 2026

Tightened C2-71 and C2-84 after reviewing the late chapter's emotional and shared-space payoffs.

- **C2-71:** Removed duplicate explanatory passages that repeated the same positions already expressed by Ananya, Meera and Devika in direct dialogue, and repeated Deepa/Kiran's earlier boundaries. Preserved the selected C2-28 outcome, the resident disagreement, the passerby's practical notice question, and the residents' limited decision to retain the temporary arrangement.
- **C2-84:** Condensed repeated reflections after Candy moves the book to the shelf. Preserved the physical action, the Ajja/Ajji exchange, the C2-62 attendance-gated childhood memory and the distinction between making room for a book and deciding how long to stay.
- Restored natural Kannada-English code-switching in C2-72, C2-73, C2-75 and C2-81 (`Sari`, `Ayyo`, `Swalpa wait`). These are character-appropriate conversational phrases, not a quota-driven insert.

Screenplay commit: `ec7ed1ca937edb6763ebf03baf316f073bfae011`. Net common-prose change under the committed parser's Unicode tokenizer: **−283 words**. The previous exact parser baseline was 72,319 / 72,370 / 72,521; applying the verified common-prose delta gives an arithmetic estimate of **72,036 / 72,087 / 72,238**. This is not a fresh parser execution. The shortest estimate remains 36 words above the 72,000 floor; no measured playtime or new CI result is claimed.

---



## 61-entry route recount — 28 December 2026

The Chapter Two counter now includes **61 required entries**, including C2-64–C2-84. C2-66 and C2-71 select the same C2-28 outcome branch as the original Sunday review, so the four follow-through alternatives are not double-counted. Full-attendance callbacks are counted; recovery blocks, author-only fallbacks and conditional markers are excluded.

Exact route-counter output against the current screenplay snapshot:
- Shortest **72,319** words
- Representative **72,370** words
- Longest **72,521** words

At 240 WPM, the shortest route is approximately **5 h 1 min**. The approved 72,000-word / 5-hour lower bound is met by 319 words; the route is still below the 6-hour upper end. This is a full-attendance/full-cast selected-path estimate, not a measured playthrough. No GitHub CI or Node test run is claimed. The route-count test now guards the 72,000-word floor and asserts all twenty-one added scenes are included.



## Exact 60-entry route recount — 28 December 2026

The Chapter Two route counter was expanded from 40 to **60 required entries**. It now includes all twenty new third-week scenes, strips the new attendance-gated callback headings and full-attendance condition prefixes, and matches the C2-66/C2-71 follow-through outcomes to the same C2-28 choice selected earlier.

Exact route-counter output against the current screenplay snapshot:
- Shortest **68,385** words
- Representative **68,436** words
- Longest **68,587** words

At 240 WPM, the shortest is approximately **4 h 45 min**, leaving **3,615 words** to reach the approved 72,000-word lower bound. The 5–6-hour target is not yet met. No padding will be added simply to satisfy the number; the remaining expansion must come from genuine character, family, neighbourhood or shared-space progression. This is a full-attendance/full-cast selected-path estimate, not a measured playthrough. CI/Node tests have not been run on this head.



## C2-83 — The folder she closes — 28 December 2026

Added a personal Meera scene on Thursday 25 June evening. She reviews the monsoon photo essay, keeps the wider frame she prefers and chooses not to publish yet because she wants more time to understand the sequence. The title remains provisional and Meera-owned. If C2-61 was missed, she introduces the essay as new. This is not a romance milestone, client delivery or request for Candy to edit the work. C2-14 callback is attendance-gated.


## C2-81–C2-82 — Sandeep and grandparents' closing beats — 28 December 2026

Added C2-81 to show Sandeep's logistics judgement through a routine weather delay: he adjusts the delivery window and gives an honest update rather than pressuring a driver. Added C2-82 as a quiet Sunday evening with Ajja and Ajji, making the two-week stay feel emotionally complete without turning it into a farewell or forcing Candy to decide how long he will remain. Both callbacks in C2-14 are attendance-gated.


## C2-79 — A table between errands — 28 December 2026

Added a casual Sunday-morning Corner Café encounter where Ananya, Meera and Devika may appear only when already known and naturally present. They speak about their own lives and unfinished plans, not the square or a new shared project. Each leaves independently; no meeting, romance milestone or recurring gathering is created. C2-14's callback is attendance-gated.


## C2-76–C2-80 — supporting destination, family and report follow-through — 28 December 2026

Added four more distinct beats:

- **C2-76:** Sahana's first mainline interaction at the existing pharmacy. Her character is established through careful product-label explanations and customer privacy, without turning the scene into medical advice or a required purchase.
- **C2-77:** Ananya's children continue the paper-bridge project introduced in C2-46. Ananya lets them experiment; Candy remains a guest and does not become a helper or tutor.
- **C2-78:** Kabir makes his bus stop a separate movable card, advancing the model-town question without adult takeover or a claim about the real square.
- **C2-80:** Kiran receives an acknowledgement that the paving report reached the responsible channel. No assessment, repair or safety conclusion is invented, and Kiran does not become a coordinator.

The four scenes add supporting-local, family, child-led and professional-boundary progression. C2-14 callbacks are attendance-gated. No new gameplay system or player duty.


## C2-72–C2-75 — family and supporting-local expansion — 28 December 2026

Added four distinct scenes to give the third week more than a shared-space aftermath:

- **C2-72:** Candy and Raghav have a direct father-son phone call. Raghav is warm and practical, has his own work, and does not pressure Candy to return or promise a visit.
- **C2-73:** Nandini follows through on the sample lesson she said she would inspect in C2-57. She has not enrolled and chooses to compare one more course before deciding; her schedule and decision remain her own.
- **C2-74:** Shankar, the established retired bus conductor and tea-stall regular, appears with Basavaraj. Their different perspectives show the town's public spaces as places where people wait as well as travel. This is not another route-directions lesson.
- **C2-75:** Candy shares breakfast with Ajji. The moment is about ordinary company, not a chore, tutorial or caretaking role.

C2-14 now includes attendance-gated callbacks for each scene. No new system, daily-contact obligation, task, family visit date or recurring household duty is created.


## C2-68–C2-71 — third-week character and trial closure — 28 December 2026

Added four scenes that move distinct arcs forward rather than extending the same conversations:

- **C2-68 — Isha:** a follow-up to her personal college composition. She tests the revised page with a classmate and chooses the version she wants to continue; Candy does not edit or approve it.
- **C2-69 — Tara:** a follow-up to the next music-group rehearsal. The group keeps a shared transition that retains Tara's original idea while incorporating another member's useful change. Her competitive spark remains; she learns to share authorship.
- **C2-70 — Kavitha:** a personal field notebook of pressed leaves and observations, distinct from C2-45's family scheduling and her professional teaching. It reveals an interest she keeps for herself without creating a new system or task.
- **C2-71 — Shared-space close:** residents review the limited C2-28 outcome after another week. The review is presence/acquaintance-gated; if Candy has no eligible resident to hear, he does not learn the decision. The arrangement remains provisional and no new major choice, committee or duty is created.

C2-14 has attendance-gated callbacks for these scenes. The two-week campaign now closes after Sunday 28 June. Exact parser and CI are still pending; no selected-path total is claimed.


## C2-67 — Lake Lights Evening and C2-57 schedule move — 28 December 2026

Added **C2-67 — A lake full of small lights** to Sunday 21 June evening, using the established Lake Lights Evening already defined in the calendar. Candy visits with Ajja and Ajji; known neighbours may appear only when naturally present. The scene keeps the lamps away from the water and the walking path clear, and gives the lake a public gathering atmosphere distinct from C2-55's ordinary walk. No new festival, task, flag or system is created.

Moved C2-57's family call from Sunday 21 June evening to Tuesday 23 June evening so it no longer competes with the established lake event. The call's content and Nandini's independent course decision remain unchanged. C2-14 now has an attendance-gated C2-67 callback.

Screenplay commits: `3ce717331208e56595591dcbd36925d44bdb73a3` and `d7a69ef4c41d713b559264050e5e1f54f2b25795`. Exact parser/CI pending; no selected-path count is claimed.


## C2-65 and C2-66 — market life and the first trial follow-through — 28 December 2026

**C2-65 — The market under the awnings** was added to Saturday 20 June morning, using the established Monsoon Welcome Market already present in the calendar. The scene is distinct from C2-50's ordinary Tuesday market visit: seasonal stalls, handmade goods, longer browsing and a glimpse of Isha/Tara's friendship when both are known and present. It does not invent a festival or replace the existing festival activity.

**C2-66 — The first follow-through** was added to Sunday 28 June afternoon. It carries forward exactly one C2-28 outcome and shows its first ordinary use: the small bench adjustment, the improved notice position, the deliberately open patch, or the decision to wait. If C2-28 was missed, the scene gives only the current visible state. It does not make the player responsible for monitoring the square or turn the temporary action into a final decision.

C2-14 now has attendance-gated callbacks for C2-65 and C2-66, as well as C2-64. The selected-path parser and CI have not yet been run at the new head; no updated route total is claimed.


## Chapter Two third-week expansion — 28 December 2026

The first structural expansion moves the date-boundary close from Monday 29 June to Monday 6 July, extending the Chapter Two campaign window through Sunday 5 July. The reason is narrative, not arithmetic: the two-week draft ended immediately after the shared-space trial, leaving no room for a meaningful aftermath or for the neighbourhood to feel like a lived-in place beyond the trial itself.

### C2-64 — The lane without lights

Added a one-off Monday 29 June evening scene around a brief neighbourhood power cut. Candy, Ajja and Ajji remain the guaranteed cast; neighbours appear only if already known and naturally present outside their homes. Small independent details (Kabir's shadow bus, families using rechargeable lamps, a book being put aside, Meera choosing not to photograph the moment) create an ensemble glimpse without turning the outage into an emergency or a new recurring event. The scene has no major choice, task, flag, relationship change, repair duty or simulation feature.

- Screenplay commit: `14346715bee555550cdd6d445a4cec7a79043322`; callback/date-boundary commit: `d90e96804fa89f6deafef60808df3baa739b6a55`.
- Added **1,584** scene tokens, plus an attendance-gated closing callback. This is new prose, not a verified selected-path count. Exact-head parser and CI remain pending.
- C2-14 now closes after Sunday 5 July; its callback for the power-cut scene appears only if Candy attended C2-64.

The remaining third-week material must earn its place through consequences of the C2-28 next-step choice, new character decisions or distinct everyday-life interactions. Do not fill every calendar period, create a festival that is not scheduled in canon, or turn the square into a permanent committee project. The 72,000-word selected-path floor remains unmet; no updated route total is claimed until the exact parser is executed and audited.
## C2-14 Kabir model closing callback — 28 December 2026

Added a C2-20-attendance-gated closing callback. If Candy saw Kabir's Wednesday model scene, he remembers that Kabir left the bus-stop question open: the bus's turning space and the place where people wait are separate questions, and the model remains Kabir's to change. If C2-20 was missed, the callback is omitted. This pays off the new C2-20 setup without claiming Kabir reached a final design.

- Screenplay commit: `80b9fe74f465c02be642273c19dfc80b60b5fa38`.
- Added **62 tokens** to the full-attendance path under the committed parser tokenizer. Arithmetic route estimate: **50,095 / 50,156 / 50,283** shortest/representative/longest. Shortest remains **21,905 words** below 72,000. Not a fresh parser execution or measured runtime.

---

## C2-14 closing reflection knowledge-safety correction — 28 December 2026

Removed unconditional named observations about Ajja's lake walk, Ajji's market choices and shopkeepers' familiarity from the closing reflection. Those details depended on specific scenes and could overstate what Candy knew if he missed them. Replaced them with a general reflection about residents' independent routines and work continuing beyond a conversation. Explicit choice and attendance-gated callbacks elsewhere in C2-14 remain intact.

- Screenplay commit: `f7baf6bce1928d39a91e48652e4afbaf7ebd9b66`.
- Net change: **−19 tokens** under the committed tokenizer. Arithmetic route estimate: **50,033 / 50,094 / 50,221** shortest/representative/longest. Shortest remains **21,967 words** below the 72,000-word floor. Not a fresh parser execution or measured runtime.

---

## C2-14 Nandini course callback and knowledge gate — 28 December 2026

Replaced the unconditional closing statement that Nandini would keep thinking about her course with a neutral line about her making her own decisions. Added a C2-57-attendance-gated callback: if Candy took the family call, he remembers that Nandini was comparing the course with her actual available time and had not enrolled; he does not assume she has since decided. This preserves her autonomy and avoids claiming Candy knows about the course if he missed the call.

- Screenplay commit: `05402268e2ba12a6983f89e06f25e3a1479452bc`.
- Net common-prose delta: **66 tokens** under the committed parser tokenizer. Arithmetic route estimate: **50,052 / 50,113 / 50,240** shortest/representative/longest. Shortest remains **21,948 words** below the 72,000-word floor. Not a fresh parser execution or measured runtime.

---

## C2-14 Meera photo-essay closing callback — 28 December 2026

Added a C2-61-attendance-gated closing reflection in C2-14. Candy may remember *Between showers* only if he visited Meera during the personal photo-essay scene; the title remains provisional and Meera's own, with no implied publication or promise to Candy. If C2-61 was missed, the paragraph is omitted.

- Screenplay commit: `bbdd1b7c86e35ffab24f8285a2bae16779e8c8d4`.
- Added **54 tokens** to the full-attendance path under the committed parser tokenizer. Arithmetic route estimate: **49,986 / 50,047 / 50,174** shortest/representative/longest. Shortest remains **22,014 words** below the 72,000-word floor. Not a fresh parser execution or measured runtime.

---

## Full first-meeting and missed-scene recovery audit — 28 December 2026

Rechecked the first-meeting/recovery chain across the required scenes and the optional C2-41 route. The chains now remain self-contained: Meera can be introduced at C2-17, recovered at C2-59/C2-47/C2-28, and her home visit C2-61 is skipped until she is known; Kiran can be recovered in C2-20 after missed C2-44; Isha and Deepa have C2-60 recovery; Rohan and Tara have C2-26/C2-37 recovery; Kavitha/Sandeep's C2-45 introduction is not falsely assumed by the public note in C2-25. C2-41 now introduces Deepa/Kabir only if C2-42/C2-20 were missed.

C2-47/C2-28 Meera recovery text explicitly uses the existing `met-meera` flag. No new flags or introductions were added. The audit found no further unsupported acquaintance or knowledge claims.

---

## C2-61 provisional-title knowledge gate — 28 December 2026

Updated C2-61's cross-chapter continuity note after integrating *Between showers* as Meera's provisional working title. If Candy attended C2-61, a later reference may recall that title, while preserving its provisional status and Meera's authorship. If he missed C2-61, a later scene must not assume he saw the prints or knows the title. No Chapter Three screenplay work was started.

---

## C2-41 optional Shetty-route first-meeting recovery — 28 December 2026

Added explicit first-meeting recovery for Deepa and Kabir to the optional Sunday-morning Shetty-home route. If C2-42 or C2-20 was missed, the unfamiliar resident introduces themself and the existing `met-deepa-shetty` / `met-kabir` flag plus first-meeting memory is set only for that person. Known residents do not repeat their introduction. This keeps the optional route self-contained without implying Candy attended either earlier scene.

C2-41 remains optional and excluded from the normal-route word target. No new flag, cast, schedule, choice or system.

---

## Meera first-meeting recovery flag consistency — 28 December 2026

Clarified the C2-47 and C2-28 Meera recovery text to name the existing `met-meera` flag and first-meeting memory explicitly, matching C2-17 and C2-59. No new flag or introduction was created. This is an authoring-clarity correction; the parser excludes the recovery blocks, so selected-route word totals do not change.

---

## C2-20 Kabir's unresolved bus-stop question — 28 December 2026

Added a short child-led setup after Kabir asks whether his model needs a bus stop. He tests a blank card in two positions, discovers that the bus's turning space and a person's waiting space are separate questions, and leaves the placement undecided. Kiran asks a question but does not solve the model. This gives C2-41's optional Sunday-morning bus-stop scene a clearer progression from the mandatory Wednesday model beat without importing the optional scene into the normal route.

- Screenplay commit: `eb732bb2aac6362de7228edb71185e2b1b5c0f08`.
- Added **134 common tokens** under the committed parser tokenizer. Arithmetic route estimate: **49,932 / 49,993 / 50,120** shortest/representative/longest. Shortest remains **22,068 words** below the 72,000-word floor. Not a fresh parser execution or measured runtime.
- No new choice, cast, location, schedule, flag, task or system.

---

## C2-61 Meera photo-essay editorial progression — 28 December 2026

Selectively integrated the strongest distinct beat from the archived C2-63 continuation into the existing C2-61 home visit. Meera tests the bus-shelter print in two positions, recognises that it works as a visible pause rather than a conclusion, checks that the photographs were taken on different days, and writes *Between showers* as a provisional working title. The sequence remains her own and is not presented as a chronological record or a finished publication.

C2-63 is now explicitly archived source material, not a separate Chapter Two encounter. Its sequencing/title beat is integrated; do not schedule a second Meera home visit without a new window and duplication review.

- Screenplay commit: `d23aadfc1718558f4d64d372c1468cb571aa2073`.
- Added **150 tokens** of common player-facing prose under the committed parser tokenizer. Arithmetic route estimate: **49,798 / 49,859 / 49,986** shortest/representative/longest. Shortest remains **22,202 words** below the 72,000-word floor. This is a tokenizer-based arithmetic update, not a fresh parser execution or measured runtime.

---

## C2-01 shared-character texture — 28 December 2026

Added a short, presence-gated group moment for the route where Ananya, Meera and Devika are all already known to Candy and present. A gust catches Ananya's sketchbook; Meera steadies the page and Devika holds her folder down. Their brief joke gives the three a natural moment of familiarity before the shared-space discussion. It does not pre-empt C2-01's first actual conversation about the square, add a new decision, or assign Candy a role.

- Screenplay commit: `f61abf0d1f6999c15335585361e0b0ffb4834cd3`.
- Common prose adds **136 tokens** under the committed parser's exact Unicode tokenizer when the all-three-known/present condition is met. Arithmetic route estimate becomes **49,648 / 49,709 / 49,836** shortest/representative/longest, from the previous 49,512 / 49,573 / 49,700 baseline. Shortest remains **22,352 words** below the 72,000-word floor. This is a common-prose arithmetic delta, not a fresh parser run or measured runtime.
- No new scene, choice, NPC, location, schedule, flag, task or system.

---

## C2-45 Kavitha's private field notebook — 28 December 2026

Added a short, concrete personal beat after Kavitha adjusts the next day's biology lesson. She keeps a small notebook of pressed leaves and brief observations that predates her teaching career. Sandeep remembers helping her keep one leaf flat on the way home; their exchange gives the marriage a small shared memory without turning the scene romantic or changing its family boundaries. Kavitha explains that the notebook is personal, not a school register or a collection she must complete.

This adds a facet beyond her classroom role while remaining distinct from Deepa's plant care and school-administration boundaries. It does not create a new hobby system, task, schedule, NPC, route flag or player choice.

- Screenplay commit: `8b949bc6225523cf6f52b737f7841797668f93ef`.
- The inserted common prose adds **273 tokens** under the committed parser's exact Unicode word-token pattern. The previous exact parser baseline was 49,239 / 49,300 / 49,427; arithmetic update is **49,512 / 49,573 / 49,700** shortest/representative/longest. This is a common-prose delta, not a fresh parser execution or measured runtime. Shortest remains **22,488 words** below the 72,000-word floor.
- Exact-head CI and full parser execution remain pending.

---

## Recheck of remaining companion candidates — 28 December 2026

Re-opened four previously deferred companion scenes against the current master screenplay and the latest main-branch schedule:

- **C2-V04 — Rohan and Kabir's model conversation:** the child-led question about explaining the route is distinct in isolation, but its proposed Nayak-home window has no verified shared Rohan/Kabir presence. C2-20 already gives Kabir a Wednesday-evening model progression with Kiran; C2-41 is the separate Sunday-morning Deepa/Kabir alternative. Do not add Rohan by changing the schedule or move the scene into an unrelated visit.
- **C2-N01 — Ananya and Devika's wording disagreement:** repeats the existing proposal/legibility exchange already carried by C2-01/C2-12 and Devika's C2-43 → C2-22 wording path. No additional mainline beat.
- **C2-N03 — Kiran and Rohan on the green path:** the two residents do not share a verified Week Three path window. The scene also restates the square-use/observation boundary already represented by the mainline. Keep it as optional source material, not a scheduled encounter.
- **C2-W05 — Rohan and Tara at the square:** their authored Saturday-evening locations differ (Rohan at Nayak home, Tara at the square); the other candidate evening does not provide a shared location either. Its different-hours observation repeats the existing trial thread.

**Decision:** none can be promoted without creating an unsupported presence window or duplicating existing progression. The current master screenplay remains the source of truth. No screenplay change.

---

## Shetty and Nayak adult-household progression audit — 28 December 2026

Reviewed the current full scenes for Kiran, Deepa, Kavitha and Sandeep against their later callbacks and each other's roles.

- **Kiran — C2-44 / C2-20 / C2-21:** C2-44 establishes his professional evidence boundary through a separate site-plan/client example. C2-20 uses him in a different capacity: a parent asking questions while Kabir owns the model. C2-21 then applies the earlier boundary to one specific paving report, with a short recovery if C2-44 was missed. Kiran is not made the neighbourhood inspector or repair provider.
- **Deepa — C2-42 / C2-60:** C2-42 grounds her school-administrator role in permission and careful handling of classroom work, while her plant offer remains conditional and creates no care duty. C2-60 later gives Isha a separate mother-daughter exchange: Deepa reports what she sees as a non-designer and leaves authorship and the final decision with Isha.
- **Kavitha and Sandeep — C2-45 / C2-25:** C2-45 shows their independent work constraints and the way they check Tara's transport preference before promising a lift. Their written note is the same note later seen at C2-25; it records absence and availability, not approval, opposition or an exception from a rota.
- The school/plant material in C2-42 and Kavitha's biology lesson in C2-45 have distinct functions: Deepa's school-office permission boundary versus Kavitha's classroom observation and teaching adjustment. Neither scene claims the children's drawings are a vote on the square.

**Decision:** these scenes already contain distinct adult roles, household relationships and consequences. No extra dialogue was added. No scene, schedule, choice, flag or relationship gate changed.

---

## Mainline chronology and resident-availability audit — 28 December 2026

Compared all 40 required screenplay entries and their date/period/location/cast notes against the current `main` schedule source, `src/world/daily-loop.ts` at main head `c9f2d021b12c2bac2d4a476654a45d1b0b026df0` (file blob `3c2251f3ca820b4c228ce4b013359fd44861afed`).

The named-resident windows line up with the authored schedule: Ajja's Monday-morning home and Friday-afternoon lake windows; Ajji's Tuesday-afternoon market window; Basavaraj Tuesday morning; Ananya's Thursday market, Friday home and Tuesday home windows; Meera's Wednesday/Friday/Sunday morning green-path windows and Wednesday home evening; Devika's Tuesday/Thursday home evenings; Kiran's Monday/Friday evenings; Deepa's morning availability; Isha's Thursday afternoon and Saturday morning; Kabir's Wednesday evening; Kavitha/Sandeep Sunday morning; Rohan's Saturday/Thursday evenings; and Tara's Friday home and Saturday post-rehearsal square windows. Nikhil, Ramesh, Leela and Kavya are also present during the café, market and bakery periods used by their scenes.

The two shared-square anchors remain aligned with the Saturday-afternoon availability of the eligible Ananya/Meera/Devika residents. The Sunday C2-28 morning/afternoon split does not hold a scene open across a period change. C2-62 is a family-at-home night coda: Ajja and Ajji are physically home and winding down, not presented as available for a free-roam visit or as being somewhere their schedule excludes.

**Decision:** no schedule-window or chronology correction was warranted. This is a screenplay-to-schedule audit only; it does not authorise changing the schedule/system implementation or treating screenplay-only scenes as runtime-integrated. No screenplay changes.

---

## Seven-choice payoff and recovery-chain audit — 28 December 2026

A second pass checked the seven major choices against their later callbacks and the relevant first-meeting/knowledge recovery paths. This was a continuity audit, not a prose-expansion pass.

- **C2-01 → C2-12 → C2-14:** the opening choice is carried forward only when an eligible resident-led conversation actually occurred. A Candy-only opening or missed scene does not become resident knowledge; C2-12's four outcomes and the closing reflection remain distinct.
- **C2-28 → C2-14:** the Sunday afternoon choice has four matched closing callbacks. The morning segment remains optional and does not gate the afternoon review.
- **C2-43 → C2-22:** each of the four wording priorities has one corresponding written-note outcome. If C2-43 was missed, the notice remains independently understandable and does not invent a prior conversation with Devika.
- **C2-47 → C2-14:** each of the four editorial choices has one matching memory. The passer-by image remains private; the permission possibility is not treated as consent or a promise to find the person.
- **C2-58 → C2-26:** the four invitation memories map one-to-one to four short update lines. They do not imply that the group met, that an invitation was sent when it was left unsent, or that a recurring event exists.
- **C2-60's C2-22 callback:** Isha refers to the noticeboard exchange only when Candy and Isha actually spoke. Merely reading the notice does not create shared knowledge.
- **Meera's recovery chain:** C2-17, C2-59 and C2-47 provide successive public introductions; C2-61 is skipped while Meera remains unknown. Each recovery is self-contained and does not replay an introduction after the meeting flag exists.

**Decision:** no contradictory choice/callback pairing or unsupported knowledge claim was found in these audited paths. No screenplay change was warranted. The selected-path duration target remains unmet; this audit does not certify runtime or full runtime integration. Chapter Two only; no systems or Chapter Three work.

---

## C2-16 / C2-52 / C2-54 / C2-56 town-texture audit — 28 December 2026

Reviewed the full scenes after the earlier consolidation passes. They already contain four distinct kinds of lived town interaction, so no additional customer or passer-by material was added:

- **C2-16 — Basavaraj:** two customers have different route constraints; Candy's own directions exercise gives him a personal learning moment; Basavaraj's work rhythm and optional receipt sketch keep the exchange grounded. Another route example would repeat the scene's point.
- **C2-52 — Nikhil:** the window-table handover, the customer's tea-sweetness feedback and Nikhil's measured response establish hospitality through specific behaviour. The scene already shows him respecting quiet customers and not promising to remember unstated preferences. No further café customer exchange is needed.
- **C2-54 — Kavya:** the small-batch decision, oven judgement and rain interruption form a complete bakery work sequence. Candy remains a customer; no shop-management task or promise is added.
- **C2-56 — Ravi:** his recognition of Candy through the grandparents, the stockout exchange and the changing store layout establish familiarity without inventing a close childhood friendship or turning the visit into an errand.

**Decision:** defer further expansion in these four scenes. This closes the current town-texture candidate pass, not the Chapter Two duration target. The selected-path count remains unverified at the current screenplay head and the approved lower target remains unmet. No screenplay, route, choice, cast, schedule, flag, task or system changed.

---

## C2-32 / C2-50 / C2-60 full-scene expansion audit — 28 December 2026

A close read of three remaining household scenes found distinct player-facing progression already in place. No prose was added merely to increase the route count.

- **C2-32 — The hour when nobody stops:** the temporary seat adjustment is a lived household interaction, not a miniature version of the public-square trial. Ajja and Ajji's remembered bus journey is an affectionate disagreement in which each remembers different practical details; their shared travel preferences and the radio exchange add present-day familiarity. It does not duplicate C2-62's newly added book memory, which concerns Candy's childhood habit and his present decision to unpack. Another general exchange about belonging or another travel memory would be repetitive.
- **C2-50 — The list Ajji already knows:** Ajji's market judgement is expressed through concrete choices about quantity, freshness, price and what the household can use. Ramesh and Leela have distinct vendor interactions, and the scene gives Ajji an independent outing rather than assigning Candy an errand. More customer exchanges or another explanation of her practical judgement would dilute the existing progression.
- **C2-60 — A page that belongs to her:** Isha's personal rain-composition assignment is distinct from her prototype in C2-49 and the actual public notice in C2-22. Deepa's response offers observation without taking authorship; Candy's four responses do not decide the submission; Isha's exchange with Tara gives the friendship a small, natural callback. The scrap-sheet revision and her decision to leave it unresolved provide a complete creative beat. Another explanation of design ownership or visual hierarchy would repeat it.

**Decision:** defer further expansion in these three scenes. This is a scope/duplication decision, not a claim that Chapter Two has met its approved duration. The selected-path word target remains unmet and exact-head parser/CI verification remains pending. Continue to the next candidate only where a genuinely missing interaction or character progression can be identified. No screenplay, choice, route gate, cast, location, schedule, flag, task or system changed.

---

# Chapter Two — Mainline Expansion (First Draft)

## C2-62 — Family memory as a small progression beat (28 December 2026)

The family midpoint now connects Candy's present act of putting a book in the drawer to an ordinary childhood habit Ajji and Ajja remember: he used to bring a book on visits, leave it packed until the final evening, and tell Ajja the ending on the way home. This adds a specific shared memory rather than another abstract reassurance about belonging. It does not imply that Candy has decided to extend his stay, and it does not change the grandparents' independent routines. No new choice or runtime contract.

---

## Consolidation status — 27 December 2026

The 16 standalone mainline scenes in this file have been copied into **Section 3A of `docs/CHAPTER-2-SCRIPT.md`**. The master screenplay now also includes C2-42–C2-56 as additional mainline resident continuations, promotes the existing C2-04 family beat, expands the existing C2-01/C2-12 anchors, and gives C2-37 a conditional callback to C2-48. C2-02, C2-03, C2-05, C2-06, C2-07, C2-08, C2-09, C2-10 and C2-11 are source beats folded into their longer mainline counterparts; do not schedule them separately. The master screenplay is the narrative source of truth; edit it rather than this source draft to avoid divergent copies. C2-41 remains an optional alternate morning route and is also included in the master under the optional alternate-route subsection. The architecture table below is retained as a planning record. These scenes are not implemented in runtime.

**Duration remains unmet:** the integrated Chapter Two mainline scene-body count is approximately 45,849 words across 35 mainline scene units, including choice branches and stage directions. The target is 72,000–86,400 player-facing authored words on a normal route. Continue expanding meaningful progression; do not treat integration as proof of the 5–6-hour target.

---


**Status:** Active narrative draft; provisional, not locked canon and not implemented.  
**Campaign window:** 15–28 June 2026.  
**Purpose:** Build the user's approved **5–6 hours of main authored story** for Chapter Two, excluding free-roam, travel, everyday activities and optional side encounters.  
**Relationship to the master script:** New mainline scenes are numbered C2-15 onward so existing runtime scene keys remain untouched. These are screenplay proposals only. Their final windows, locations, resolver priority and recovery rules must be reconciled with the actual schedule before implementation.

## Duration contract

At the agreed reading benchmark of 240 words per minute, 5–6 hours means **72,000–86,400 player-facing authored words on a normal route**. This is a route target, not an aggregate-document target. Stage directions, mutually exclusive branches, optional scenes and free-roam do not count toward it.

The expansion began with twenty-five provisional scene candidates, but schedule and continuity review has consolidated the current map to **16 standalone mainline scene units** (C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37) plus the three existing anchors C2-01, C2-12 and C2-14. C2-18 is integrated into C2-22; C2-27, C2-30, C2-31, C2-33, C2-34, C2-35, C2-38 and C2-39 are integrated into other units; C2-40 is an integration note for C2-14. The 16 current standalone sections contain approximately **19,626 screenplay words** by mechanical count. With three existing anchors and sixteen new scene units, the route would still need to average roughly 3,800 player-facing words per encounter to reach the minimum target. These drafts are still shorter than finished scene-length writing. Expand them through distinct character interactions, evolving consequences and real choices—not by repeating the same bench discussion. Each encounter must move a different part of the residents' understanding, a character's independent arc, or the player's knowledge of the town.

This is an ambitious production target. It is not yet achieved, measured or playtested. A later route audit must count the shortest complete path, not the sum of all scene branches.

## Narrative decision

The shared-space story is not a neighbourhood committee plot. It is a practical question with several layers: **how can a place remain useful to people who use it differently, at different times, without quietly making the same few people responsible for everyone else?**

The residents discover that they have been discussing the square as if it were one place with one purpose. In practice, the square and green path are a sequence of different experiences: a shaded stop, a through-route, a place where children turn around, a place where someone waits, a place that becomes slippery after rain, and a place that can feel exposed when the light changes. The story progresses through observation, interpretation, testing, disagreement, revision and a decision that remains reversible.

Candy is not appointed organiser, designer, lawyer, photographer, caretaker or mediator. He may contribute a bounded observation, disagree, listen, or leave. The residents' work continues when he is absent. His choices affect which details people remember and how they speak with him, not whether the neighbourhood can function.

The ensemble arcs are parallel, not decorative:
- Ananya learns to separate a clean drawing from a layout that works for actual people.
- Meera distinguishes documentation from proof of consent or agreement.
- Devika makes the difference between a voluntary arrangement and an enforceable obligation understandable.
- Deepa brings the perspective of families and children without becoming the square's caretaker.
- Kiran distinguishes observable concerns from work that requires a qualified inspection.
- Isha tests whether information can be understood by someone who was not part of the discussion.
- Kabir's model town remains a child's independent project, not an adult planning tool.
- Rohan and Tara retain their own social and creative lives; neither becomes the event's default entertainment.
- Ajja and Ajji contribute experience and preference without being made responsible for the residents' decisions.
- Lakshmi and Nandini's established family-call arcs remain separate and optional. Their daily check-ins are not duplicated here.

## Mainline architecture — provisional encounter map

The route below is arranged chronologically. The windows are editorial proposals, not verified runtime availability. C2-01 and C2-12 retain their existing runtime windows; all new scenes require a later schedule and resolver audit.

| Date / window | Mainline scene | Dramatic work |
|---|---|---|
| Mon 15 Jun, morning | C2-15 — The hour before the square fills | Candy observes one specific moment, then discusses its limits with Ajja at home during his actual morning routine. |
| Mon 15 Jun, evening | C2-29 — The edge of the shade | Candy notices a brief pause beneath the tree without turning it into another Ananya design conversation. |
| Tue 16 Jun, morning | C2-16 — The route people take | Basavaraj explains route choices according to the traveller's actual needs. |
| Wed 17 Jun, morning | C2-17 — A photograph can wait | Meera's first-meeting recovery or an established conversation frames the limits of photography and consent; no missed introduction is silently lost. |
| Fri 19 Jun, morning | C2-19 — The drawing from the entrance | Ananya presents two viable layout options and states her recommendation with its trade-off; a missed introduction uses the drawings without invented dialogue. |
| Sat 20 Jun, afternoon | C2-01 — A place people use differently | Existing opening anchor; preserve current route variants and presence rules. |
| Mon 22 Jun, afternoon | C2-25 — The message for people who are busy | A noticeboard update includes Devika's revised wording and Kavitha/Sandeep's note; absence is not treated as consent. |
| Tue 23 Jun, afternoon | C2-23 — The rain changes the route | Candy-only weather observation; no technical diagnosis or repair emergency. |
| Wed 24 Jun, afternoon | C2-24 — The corner after school | Children, people carrying things and passers-by share the same space; no named NPC is forced into the encounter. |
| Wed 24 Jun, evening | C2-20 — The road in Kabir's model | Kabir tests his own design with questions from Kiran, who does not take over the project. |
| Thu 25 Jun, afternoon | C2-22 — A notice for someone arriving late | Isha tests whether a newcomer can understand the current state; Devika's wording boundary is integrated as a written note. |
| Thu 25 Jun, evening | C2-26 — A game without a host | Rohan's friendship develops through reciprocal, unstructured time. |
| Fri 26 Jun, afternoon | C2-36 — The day before the trial | Candy approaches the trial as an ordinary user, not an organiser or assigned observer. |
| Fri 26 Jun, evening | C2-21 — The work that cannot be promised | Kiran separates an observation, a report and a professional inspection; Devika's wording concern is not a second meeting. |
| Sat 27 Jun, afternoon | C2-12 — A week on the ground | Existing trial anchor; retain all four participation outcomes. |
| Sat 27 Jun, evening | C2-37 — The hour after the first try | Tara and Candy discuss one modest observation after rehearsal and Tara's decision to stop revising alone. |
| Sun 28 Jun, morning | C2-28 — Quiet-view segment, or optional C2-41 — The road Kabir wants to keep | The green-path route may include Meera; the Shetty-home alternative gives Deepa and Kabir a child-led household scene. Both complete within the morning period. |
| Sun 28 Jun, afternoon | C2-28 — Busy-view segment | Candy's independent square visit can run even if the morning segment was missed; a noticeboard note supplies a truthful recap. |
| Sun 28 Jun, evening | C2-32 — The hour when nobody stops | Ajja and Ajji share an ordinary quiet evening with Candy on the veranda. |
| After Sun 28 Jun | C2-14 — The square after the conversation | Existing date-boundary close; absorb only route-accurate reflection from C2-40. |

**Optional alternate route:** C2-41 is a Sunday-morning Shetty-home scene with Deepa and Kabir. It is an alternative to the green-path morning segment of C2-28, not an extra mandatory stop and not included in the 19,626-word standalone mainline count. The Sunday-afternoon C2-28 segment remains independently available after either morning choice.

**Integrated candidates — not separate encounters:** C2-18 is folded into C2-22; C2-27 into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into C2-14. These IDs remain cross-references only and must not create extra schedule triggers.

### Companion-material consolidation

- **Seventh pass:** C2-V01's point about the square having uses beyond the bench is reflected in C2-29's informal-pause observation. C2-V02's newcomer-readable notice point is folded into C2-22. C2-V03's distinction between what was discussed and what was actually agreed is folded into C2-21's report boundary. C2-V05's post-trial reflection about people leaving when they need to is now a conditional closing beat inside the existing C2-12 trial, not a new encounter.
- **Eighth pass:** C2-W01's rain observation is retained in C2-23 as Candy-only; its proposed Meera/Kiran conversation was removed because their schedules do not establish that meeting. C2-W02's reversible bench movement is folded into C2-28. C2-W04's distinction between a trial and a promise is folded into C2-22. C2-W05's different-hours comparison is folded into C2-28. C2-W03's plant-timetable beat is not repeated here because the master script already has C2-02 and C2-04 for Deepa's shade/plant perspective and Ajji's cutting exchange.
- **Ninth pass:** C2-N04 is adapted into optional C2-41, using Deepa and Kabir's shared Sunday-morning Shetty-home window. C2-N05 is adapted into C2-32's ordinary veranda disagreement. C2-N01's Ananya/Devika wording exchange, C2-N02's Meera/Isha page comparison and C2-N03's Kiran/Rohan path exchange are not scheduled as standalone encounters: the current resident schedule does not place those pairs together in the proposed windows, and their distinct information is already covered by individual scenes or written contributions. C2-V04's Rohan/Kabir conversation is likewise not forced into a time when both are unavailable together.
- These decisions are selective integrations, not a requirement to preserve every companion scene. Material that repeats an existing arc, invents co-presence or gives Candy a new responsibility stays out of the mainline.

The schedule now maps each standalone scene to the existing four-period loop and to characters who are actually available in that window. Some encounters deliberately use Candy-only observations or written notes rather than forcing an unavailable resident into the scene. C2-28 is drafted as two independent period segments; runtime must use separate triggers and must allow the afternoon segment to run even if the morning segment was missed. No scene should displace an established personal arc or family check-in.

## Scene-writing and route rules

1. Every mainline encounter needs a complete opening, meaningful interaction, player choice and aftermath. A scene is not long enough merely because it contains a long monologue.
2. Mainline information must be recoverable if an earlier optional conversation was missed. Use a concise, truthful recap; never invent a prior Candy conversation.
3. No relationship threshold may hide a mainline scene or choice. Relationship state changes tone and remembered detail, not access to the campaign.
4. The three core neighbours must not all be forced into every scene. Use the available resident or a self-contained fallback; do not fabricate attendance.
5. The player must be able to disagree, remain quiet or leave without the story treating that as a failure.
6. No resident becomes a permanent organiser, repair service, legal adviser, photographer, caretaker or unpaid administrator.
7. The final arrangement remains modest, reversible where appropriate and owned by the residents. No crisis, villain, public humiliation or "save the neighbourhood" twist is introduced.
8. The story must distinguish a normal route from optional depth. The shortest coherent route is the duration benchmark.
9. Existing runtime scenes and flags remain authoritative until a separate implementation pass. This document creates no runtime keys or save data.

---

## C2-15 — The hour before the square fills

**Provisional window:** Monday 15 June, morning.  
**Location:** Grandparents' home, with Candy's short walk through the nearby lane as the observation.  
**Cast:** Ajja; Candy.  
**Mainline role:** Give Candy a first observation of the square and let Ajja respond from his actual morning routine without pretending he witnessed the same moment. The scene establishes that familiarity is not the same as knowing every person's experience, and gives Candy a choice about how he handles an incomplete observation.

I leave the house after breakfast, when the lane has started to wake properly but the heat has not settled over it yet. A scooter passes the gate. Somewhere behind one of the compound walls, a pressure cooker releases a short hiss. The square is quiet enough that I can hear the leaves moving above the bench.

The bench is mostly in shade. From where I stand, the path beside it looks wide enough for someone to pass without slowing down. The open patch near the low wall is empty. A paper cup has been left near the base of the tree, and a thin line of water from somebody's watering can darkens the edge of the paving.

I sit for a minute, not because I need the bench but because I want to see what the place looks like when nobody is using it. It is easy to understand why someone would choose this spot. The shade reaches the seat before it reaches the path. From here, you can see the lane without sitting directly in it.

A little later, a woman comes through carrying two full shopping bags. A cyclist has stopped near the bend to check his phone. Neither seems to notice the other at first. The woman slows, shifts one bag to her other hand and takes the narrow strip beside the bench. The bag brushes the edge. She turns her shoulder slightly, gets through, and continues towards the lane.

Nothing dramatic happens. Nobody argues. The cyclist moves on a moment later. The square becomes quiet again.

I cannot tell whether the woman found the detour irritating, whether she takes that route every day, or whether the cyclist happened to stop in an awkward place. I do not know if the bench made the path difficult or if the timing did. By the time I leave, the paper cup is still there and the shade has moved a little.

At home, Ajja is in his usual chair with the newspaper open. His reading glasses sit low on his nose. He has not been to the square this morning; he is keeping an eye on the lane from the veranda between pages.

He folds the paper when I mention what I saw.

**AJJA:** You saw one person having to change direction?

I say yes. I describe the shopping bags, the cyclist and the narrow space beside the bench. I tell him the path looked wide when I first arrived.

**AJJA:** And then it wasn't wide enough for the two of them at the same time.

He says it back slowly, not as a correction but to make sure he has understood. He asks whether the woman had to stop completely.

I say she slowed down, moved a bag and went around.

**AJJA:** All right. That is more useful than saying she couldn't pass. She did pass. She also had to adjust.

He asks if I think the bench should move.

I look through the open doorway towards the lane. I have not thought far enough ahead to know.

**AJJA:** I use it sometimes after my walk. I like being able to sit where I can see the lane. But I don't want my morning convenience to become everybody else's rule.

He says that he usually sees the square before it fills. He goes out when the air is cooler and returns before the school traffic becomes busy. The people who use the square later may have a different experience. He does not want to speak for them, and he does not want me to turn one observation into a verdict.

**AJJA:** If you had seen the same thing three mornings in a row, that would be three observations. Still not a final answer, but at least you would know it wasn't only one awkward moment.

He taps the folded newspaper against his knee.

**AJJA:** People are very good at remembering the moment that proves what they already like.

I ask whether he does that too.

**AJJA:** Of course. I like that bench. If I see somebody sitting comfortably on it, I remember that. If somebody has to move around it, I might decide they were in a hurry. That is why I should be careful when I talk about it.

There is no grand confession in the way he says it. He is still going to use the bench. He is also willing to admit that his routine only tells him one part of the story.

He asks whether I remember the square from my earlier visits. I remember the tree and the bench, but not much else. When I was younger, he used to take me around the neighbourhood and point out places before I could get bored. The visits were short. There was always another thing to see before we went home.

**AJJA:** I probably showed you the same route every time.

I say I remember him pointing out the lake.

**AJJA:** The lake was easy. You liked watching the birds. The square was mostly a place we passed on the way there.

He smiles at the memory, then looks back at the newspaper.

**AJJA:** You were here for a few days at a time. I showed you what I knew. You didn't have to learn how people used the place when you weren't here.

The longer stay changes that. It does not mean Candy has become a local authority. It means he has time to notice that the same place can belong to different routines, none of which are visible all at once.

**CHOICE — What do you want to do with the observation?**

- **Tell him exactly what happened, without adding a conclusion.**  
  **CANDY:** She had to turn sideways when the cyclist stopped near the bend. I don't know if it happens often.  
  **AJJA:** That's a useful thing to tell the residents. They can decide whether they need to look again.  
  Ajja says that if someone asks him about the bench, he will describe his own use of it rather than arguing that the current position works for everyone. The two accounts can sit beside each other without one cancelling the other.

- **Ask whether he would miss the bench if it moved.**  
  **CANDY:** You use it after your walk. Would you be disappointed if it changed position?  
  **AJJA:** A little. I would find another place to sit. I can like it here and still listen to someone who needs more room.  
  He considers where he might sit instead. The low wall is too exposed in the afternoon, but the lake has another shaded stretch. He has not decided that he wants the bench moved; he is simply separating his preference from a demand.

- **Suggest checking the same spot at a busier hour.**  
  **CANDY:** It looked fine when I first passed. Maybe the same spot feels different later.  
  **AJJA:** Then we should not decide from the quiet hour alone.  
  He says the square is busier after school, but he does not promise to go and inspect it. He has his own routine and does not need to turn it into a duty. If he happens to pass later, he may notice. Someone else may have a better view of that hour.

- **Say you would rather not offer an opinion yet.**  
  **CANDY:** I have only seen a small part of the day.  
  **AJJA:** That's all right. You can live here without becoming the person who has an answer for every corner.  
  Ajja says there is no deadline for Candy to have an opinion. Listening to the residents later may give him a clearer picture, or he may decide that the question is theirs to settle.

Whichever answer I give, Ajja does not turn it into an assignment. He does not ask me to inspect the square again, take measurements or report back. If a resident asks him what he thinks, he will say that he likes the bench where it is in the morning. He will not claim that his routine is the only one that matters.

He folds the newspaper again and asks whether I want to walk with him another day. He usually takes the lake route on Monday, Wednesday, Friday and Sunday afternoons. He says I can join him if I feel like it; he will not wait at the door if I have other plans.

**AJJA:** We can walk without discussing the square, you know.

I say that sounds possible.

**AJJA:** Good. I was beginning to think every conversation this week would be about that bench.

He returns to his paper. I leave him to it and step into the veranda. The lane has grown louder. A delivery scooter pauses outside a gate; somebody calls from one house to another. The square is no longer visible from here, but I can still picture the woman adjusting the bags to get past the cyclist.

The observation remains small. It has not become a complaint, a measurement or a decision. It gives the residents a reason to look again, and gives me a first glimpse of how differently a familiar place can be experienced.

**Continuity and consequence:** Preserve the chosen response as a light narrative callback, not a gate on later scenes. Ajja's stated preference for the bench remains true regardless of Candy's choice. No branch should imply that Ajja witnessed the morning incident or that he has agreed to inspect the square. His optional lake walk is an invitation, not a mandatory follow-up.


## C2-16 — The route people take

**Provisional window:** Tuesday 16 June, morning.  
**Location:** Old Junction tea stall.  
**Cast:** Basavaraj, who is present between his morning trips.  
**Mainline role:** Let Candy discover that a route is chosen for a person's actual needs, not simply because it is shorter. Basavaraj's practical knowledge should feel earned through repeated trips, not like a generic directions tutorial.

The tea stall is already busy when I arrive. The kettle makes a low, steady sound behind the counter. A newspaper is folded beside a steel tumbler, and somebody has left a helmet on the empty chair near the wall.

Basavaraj's auto is parked where it will not block the entrance. He is standing beside it with a glass of tea, checking the road between sips. He has the look of someone who is taking a break without quite stopping work.

A customer approaches with a cloth bag and asks whether it is quicker to reach the morning market by the main road or by the narrower lane behind the shops. Basavaraj does not answer immediately.

**BASAVARAJ:** What time do you need to reach?

The customer says there is no fixed time, but they would rather not get caught in the school traffic.

**BASAVARAJ:** Are you walking, or do you need an auto?

The customer says they are going by auto and will be carrying vegetables back.

Basavaraj points towards the main road.

**BASAVARAJ:** Then take this way. The lane can save a few minutes when it is clear, but the turn behind the shops gets crowded. Coming back with bags, you may prefer the wider road.

The customer asks whether the main road is not slower.

**BASAVARAJ:** Sometimes. But slower is not always difficult. You can get down closer to the entrance, and you won't have to manage the bags through that narrow turn.

The customer thanks him and leaves with a clear answer. Basavaraj has not declared one route universally better. He has asked what the person needs and adjusted the recommendation.

I order tea and mention that I am still learning the neighbourhood. I can recognise the turn towards the grandparents' lane, the tea stall and the green path, but I do not always know which route makes sense for a particular errand.

**BASAVARAJ:** That's normal. Knowing the name of a road and knowing how to use it are different things.

He takes a folded receipt from his pocket and uses the blank back to sketch two lines. He does not draw a full map. There is the main road, the narrow lane, the market entrance and the turn where the shops begin.

**BASAVARAJ:** This is enough to understand the choice. The main road is wider. The lane is shorter. But the lane is not useful for every trip.

He adds a small mark beside the market entrance.

**BASAVARAJ:** If you are walking with nothing in your hands, the lane may be comfortable. If you have two bags, you may want the wider approach. If it is raining, you may prefer the road where you know the surface. If you are in a hurry, traffic can change the answer again.

I look at the rough drawing. It is more useful than the map app on my phone because it shows the part of the journey he is talking about. It also leaves out most of the town.

I ask whether he always takes the same route when he drives.

**BASAVARAJ:** No. I have regular routes, but I don't repeat them blindly. A school trip, a market trip and someone carrying a parcel are three different journeys.

He says the school run is often predictable until one small thing changes: a parent is late, a vehicle is parked badly, or a child has forgotten something and needs to go back. The market trips are different because people may want to stop near one shop and then walk to another. A route that saves time for the first stop can make the second one awkward.

**BASAVARAJ:** If I ask only, "Where are you going?" I know the destination. If I ask, "What do you need to do when you get there?" I know a little more.

He is not presenting this as a rule for everyone. He is explaining how he thinks about his work. The customer who left a moment ago needed room for the return journey, not the fastest arrival.

A scooter passes the stall and turns towards the lane. Basavaraj watches it go.

**BASAVARAJ:** That person may be going to the market too. They may be carrying nothing. Same destination, different trip.

I mention that I have sometimes followed somebody else through the neighbourhood rather than choosing my own way. When I am alone, I hesitate at turns because I am not sure whether the road comes out where I expect.

He asks whether I remember the route back after following someone.

I say usually, but not always.

**BASAVARAJ:** Then next time, look at one landmark on the way. Not ten. One. A shop sign, a turn, a compound wall. If you remember every detail, you will forget the route before you reach home.

He smiles slightly.

**BASAVARAJ:** And if you are not sure, ask. Nobody is giving marks for knowing every lane.

**CHOICE — What matters most when you choose a route?**

- **Ask how to choose when you do not know the area.**  
  **CANDY:** If I don't know the roads, what should I tell someone when I ask for directions?  
  **BASAVARAJ:** Tell them what matters. Are you carrying something? Do you want the easiest turn? Do you need to reach a particular entrance? Asking only for the shortest way leaves out the important part.  
  He turns the receipt over and writes three small reminders: *destination, what you're carrying, what you want to avoid*. It is not a formal checklist. It is just a way to remember what to mention.

- **Say you usually prefer the route that feels familiar.**  
  **CANDY:** I think I would take a road I recognise, even if it is a little longer.  
  **BASAVARAJ:** That's sensible. A known turn can make a journey feel simpler. Just learn one alternative before you need it.  
  He points out the landmark at the lane entrance and the wider turn near the market. He says knowing an alternative does not mean abandoning the route that feels comfortable.

- **Say you would rather take the longer route if it is less crowded.**  
  **CANDY:** I don't mind spending a few extra minutes if I don't have to squeeze through traffic.  
  **BASAVARAJ:** That can be a good trade. But a quiet road is not automatically easier at every hour. Walk it once in daylight. Then you know what you are choosing.  
  He mentions that a road can feel peaceful in the morning and become busy when deliveries arrive. He does not tell me to avoid it; he says to learn its rhythm before relying on it.

- **Admit that you have been following other people rather than choosing your own way.**  
  **CANDY:** Most of the time I just follow whoever seems to know where they're going.  
  Basavaraj does not tease me. **BASAVARAJ:** Following someone once can teach you a route. Making the return journey deliberately is how it becomes familiar. There is no shame in asking for directions.  
  He says that when he was learning the town, he also remembered roads by the places where he had to slow down, not only by street names.

He folds the receipt and offers it to me if I want it. I can keep it, leave it on the table or hand it back. He does not insist that I take it. If I keep it, it becomes a small reminder of the two routes; if I leave it, he tucks it into his pocket with the other scraps he uses for quick notes.

The conversation moves away from directions. Basavaraj asks whether I have found a place in town where I like to pause. I mention the tea stall, or say I have not decided yet. He says the tea is good when the kettle has just been filled, but the stall gets noisy once the school traffic passes. He prefers the quieter stretch before the next rush.

A customer comes to the counter and asks for a tea parcel. Basavaraj turns to help. I finish my drink without feeling that I have to keep the conversation going.

As I leave, the road divides around a parked delivery vehicle. One person waits; another takes the wider side. Neither route is universally right. They make a small adjustment and continue.

The town is beginning to feel less like a map I have to memorise and more like a set of places connected by reasons. I do not know every road yet. I know a little more about how to choose one.

**Continuity and consequence:** The chosen response may be recalled if Candy later asks for directions, but it must not unlock or block destinations. Basavaraj's receipt sketch is an optional keepsake, not a required inventory item. Basavaraj is present only in the Tuesday-morning tea-stall window; do not reuse this conversation as proof that he is available at another time.


## C2-17 — A photograph can wait

**Provisional window:** Wednesday 17 June, morning.  
**Location:** Green path, where Meera is scheduled to look for local details and natural light.  
**Cast:** Meera when the first-meeting recovery or an earlier introduction makes her present; otherwise Candy alone.  
**Mainline role:** Establish what a photograph can document, what it cannot prove, and why consent is separate from support for the shared-space trial. Keep the scene reachable if Candy missed Meera's first Chapter One introduction.

The green path is cooler than the lane. The trees hold the morning shade close to the ground, and the narrow water channel carries a thin line of rainwater from somewhere further uphill. A bicycle leans against the wall near the bend. Someone has tied a small strip of cloth around a branch that hangs low over the path.

I notice a camera before I notice the person holding it.

Meera stands just beyond the tree's shade with the camera lowered in one hand. The lens cap is still on. She has chosen a place where she can see the bench and most of the walking path without standing in anyone's way. She is looking at the space, not through the viewfinder.

If Candy has already met her, she recognises him with an easy smile.

**MEERA:** You came back to the green path. Either you like the shade or you're beginning to suspect this is where the interesting things happen.

If this is their first meeting because the earlier introduction was missed, she introduces herself without pretending they have spoken before.

**MEERA:** I'm Meera. I take photographs for work, mostly freelance. You're staying with Srinivasa uncle, right? I have seen you around, but we haven't properly met.

She does not assume Candy knows her or owes her a conversation. She gestures towards the path.

**MEERA:** I was going to take a photograph of the layout. I haven't decided whether I should.

She turns the camera screen towards me. Two pictures are visible. The first is an empty view of the bench and path, taken earlier in the morning. The second includes a person crossing near the edge of the frame. The person's face is not clear, but their presence changes the feeling of the image.

**MEERA:** The first one shows where things were. The second one looks more like the place actually feels when people are here. But I don't know whether that person would want to become part of my picture.

She is not asking whether the person supports the trial. Those are different questions. Someone might agree with the temporary arrangement and still not want to be photographed. Someone might agree to be photographed and still dislike the bench position.

Meera turns the camera off.

**MEERA:** I don't want the picture to answer a question nobody asked the person in it.

I ask whether she could simply photograph the space when it is empty.

**MEERA:** Yes. But then I have to be careful about the caption. An empty square at three in the afternoon doesn't mean nobody uses it. It means I took the picture at three in the afternoon when nobody happened to be in that part of the frame.

She says she has been asked to make a small photographic record of the shared-space trial. It is not a formal report and it is not a vote. The residents want to remember how the space looked at different times, especially if they adjust the bench or the open patch. Meera has offered to take a few pictures because she already carries a camera and knows how to make a consistent record.

**MEERA:** I can show where the bench was. I can show the shade. I can show whether the path is clear from this angle. I cannot show that everyone agrees with the arrangement.

She wants the photographs to help her remember what the place looked like during the trial, not to become evidence that the residents have reached a unanimous decision.

I ask whether she has a favourite frame.

She scrolls back to the second photograph. The person is almost out of the frame. The image is visually stronger, but it also makes the path look busier than it was for most of the morning.

**MEERA:** This one has more life in it. But I don't want to use somebody's ordinary morning as decoration just because the composition works.

She says she could crop the person out, but that would change the amount of space visible near the bend. If she keeps the full frame, she needs to consider whether the person is identifiable to themselves or someone who knows them. If she waits for an empty moment, she needs to record that the image is an empty-moment view.

**MEERA:** Sometimes the honest answer is that I haven't got the photograph yet.

A cyclist passes, followed by two people walking in the opposite direction. Meera waits until they have gone before checking the view again. She does not ask them to repeat the walk or move aside for the camera.

**MEERA:** I can take another one from the same place. If the bench moves, the difference will be visible. If it doesn't, that is useful to know too.

**CHOICE — What would you suggest?**

- **Recommend a fixed viewpoint and a clear date-and-time note.**  
  **CANDY:** If you take the same view again later, people can compare the layout without guessing when the picture was made.  
  **MEERA:** That gives the photographs a fair purpose. They can show what changed, not tell people what to think about it.  
  She writes the camera position and time in her notebook. She keeps the frame wide enough to show the walking route, even if the bench is not the most attractive part of the composition.

- **Suggest asking before including anyone recognisable.**  
  **CANDY:** If someone is part of the picture, they should be able to say no without having to explain why.  
  **MEERA:** Yes. And agreeing to the photograph can't be treated as agreeing with the trial. I'll keep those questions separate.  
  She marks the second photograph as private for now. If she wants to use a recognisable person later, she will explain where the image may appear and ask directly. A casual smile or a lack of objection will not count as permission.

- **Say the camera can stay away from the discussion.**  
  **CANDY:** The residents can decide what they think without needing a photograph of every moment.  
  **MEERA:** True. I can document the physical arrangement without recording the conversation. I don't need to turn every discussion into a picture.  
  She decides to take only the empty layout frame today. The residents can speak for themselves; the camera does not need to sit between them.

- **Ask whether the second photograph is worth keeping if the person cannot be identified.**  
  Meera studies it again. **MEERA:** Maybe for my private notes. If I share it, I still need to think about whether the person would recognise themselves and whether the image suggests something I cannot know. I don't have to use every photograph I take.  
  She keeps the image in her private working folder, without marking it for the final set. It may help her remember the morning, but it will not be used to make a claim about how people feel.

She makes a short note beside the two images: the time, the weather and the camera position. The note is more useful than a dramatic caption. She marks the second image as private for now and keeps the first as a record of the physical layout.

I ask whether she is disappointed not to have a more interesting photograph.

**MEERA:** Not really. A photograph doesn't have to be dramatic to be useful. And I would rather have one honest picture than a beautiful one that claims too much.

Then, with a small grin, she adds:

**MEERA:** Besides, I have clients who pay me to make things look beautiful. I don't need to turn every corner of town into an advertisement.

The conversation moves briefly to her work. She says freelance photography means some weeks are full and some are oddly quiet. She has a client deadline later in the week, so she cannot spend the whole morning waiting for the perfect light. She checks the time, but does not rush away as if Candy has interrupted her. She has chosen to pause; she can also choose when to leave.

If Candy asks what she is photographing beyond the square, she mentions ordinary details along the green path: a repaired section of wall, the way water gathers at the base of a tree, the different colours of the same leaves after rain. She does not offer a grand explanation of the town. She likes that the camera lets her notice something without needing to make it important.

If Candy asks whether she wants help finding locations, she says he can point out a place if he happens to notice one, but she does not need a guide. If he says nothing more, she is equally comfortable. The scene should not assign Candy a photography task or turn his local knowledge into a resource she depends on.

Before she puts the camera away, Meera checks the path once more. A person approaches from the far end. She steps aside, giving them room to pass without having to move around her.

**MEERA:** There. That's also part of the picture, even if I don't take it.

She lets the person continue. The camera stays lowered.

If Meera is not present because Candy has not yet reached the appropriate recovery encounter, the scene remains a self-contained first-person observation. Candy notices the difference between an empty view of the square and a view that includes someone passing through. He can understand that neither image reveals what the person thinks. The scene must not attribute Meera's words to an unseen character or set met-meera without an actual encounter. The first-meeting recovery remains available on the next eligible green-path window.

The moment ends without a photograph being treated as a vote. The space remains in use, and the question of where the bench belongs stays with the residents.

**Continuity and consequence:** Preserve the selected approach as a light callback in Meera's later photo-essay conversation. It does not determine whether the residents accept the shared-space trial. If the first-meeting recovery fires here, it must be the actual introduction and set met-meera; do not run a second introduction in the same visit. If Meera is already known, skip introductory dialogue. No photograph should imply consent, unanimous support or a conclusion the image cannot establish.


## C2-18 — A sentence that sounds like an order

**Status:** Integrated into C2-22. Do not schedule as a separate encounter.

Devika's wording test is carried into Isha's notice-design scene as a short written note. It preserves the distinction between a voluntary request, a reporting channel and an obligation to perform maintenance. Devika is not placed at the Shetty home during a period when she is not scheduled to be there, and Candy does not receive legal advice from an unscheduled meeting.


## C2-19 — The drawing from the entrance

**Provisional window:** Friday 19 June, morning.  
**Location:** Ananya's home and garden, where she is scheduled for a break between client calls.  
**Cast:** Ananya, if already introduced; otherwise Candy examines the two-view drawing without an attributed conversation.  
**Mainline role:** Let Ananya present two viable options with visible trade-offs, then test whether the drawing helps a person arriving from either approach understand the space. Show her professional confidence without making her preference a decision the residents must accept.

Ananya has two sheets on the table. Neither is marked as final. One keeps the bench closer to the tree, where the shade reaches it earlier. The other moves it farther from the walking line, but leaves the seat exposed for part of the afternoon.

A pencil lies across the first page. There are small measurements beside the bench, a note about the tree's shadow and two arrows showing the directions people usually approach from. Ananya has drawn the same square twice, but the drawings do not feel like copies. The first is seen from the residential entrance. The second is seen from the green path.

**ANANYA:** I could make either one look convincing if I only showed you the drawing.

She places them side by side.

**ANANYA:** I used to draw the layout from the view that made the room—or the place—look balanced. But a person doesn't arrive from a drawing. They arrive from somewhere.

She asks me to look at the entrance view first. The bench is visible, the noticeboard is easy to find, and the walking line looks clear. Then she turns to the green-path view. The tree and bench overlap. The route seems narrower, even though the measurements on the page have not changed.

**ANANYA:** Same place. Different first impression.

I look again. From the entrance, the open patch seems generous. From the green path, the bench appears closer to the turn. The drawing has not changed the square. It has changed what I notice first.

Ananya says she has been working on interior spaces for clients long enough to know how easy it is to make a room look calm in a plan. A chair can be moved three centimetres on paper. A person carrying a laundry basket cannot always move three centimetres sideways in real life. A doorway may be wide enough according to a measurement and still feel awkward when two people meet at it.

**ANANYA:** A drawing is useful because it lets you test an idea before you move anything. It becomes a problem when people start treating the drawing as if it has already tested the idea for them.

She points to the bench. The shaded position is comfortable for someone sitting there. The farther position leaves more room for people walking through, but the seat loses some shade later in the day. Neither option is absurd. Neither solves every use at once.

I ask which of the two bench positions she prefers.

**ANANYA:** I have a preference. I think the route should remain comfortable when the bench is occupied, even if that means the seat loses some shade later in the day. But I don't want the residents to mistake my preference for a guarantee.

She points to two questions beneath the sketches:

- Can someone pass comfortably while the bench is occupied?
- Is there still a useful place to pause when the shade moves?

The trial should help answer those questions through ordinary use. Nobody needs to stage a demonstration. She wants to see the bench used at the hours when people actually pass through, not ask someone to carry a bag back and forth for the sake of a photograph.

A phone vibrates on the table. Ananya glances at the screen and turns it face down.

**ANANYA:** I have about twenty minutes before my next call. Enough time to show you this, not enough time to redesign the whole square.

She says one of her clients recently asked her to make a room feel larger without removing any furniture. She had to explain that the room could feel less crowded, but the furniture still occupied the same physical space. They ended up changing the route through the room instead of changing the number of things in it.

**ANANYA:** People sometimes ask for more space when what they really need is a better way through the space they have.

She pauses, then looks at the drawings.

**ANANYA:** That's not automatically the answer here. The square isn't a living room. People aren't in it for the same reasons or for the same length of time. I just don't want to assume that moving one object solves every problem.

I ask whether she would be disappointed if the residents chose the option she likes less.

**ANANYA:** I would have an opinion. I don't have to win.

She says that a professional recommendation should be clear enough for people to question. If she hides her preference, the residents may think both options have exactly the same advantages. If she presents her preference as the only sensible choice, they may feel the decision has already been made.

**CHOICE — How should Ananya present the two options?**

- **Ask her to state her recommendation clearly.**  
  **CANDY:** If you think one option works better, you should say so. They can still disagree.  
  **ANANYA:** I prefer the option that gives the route more room. I'll explain the loss of shade rather than hide it.  
  She writes *Ananya's recommendation* beside the second drawing, then adds one sentence about the trade-off. The preference is visible, but it is not disguised as a measurement or a decision made by everyone.

- **Ask her to present both options before giving her preference.**  
  **CANDY:** Maybe they should see what each one changes before hearing which one you like.  
  **ANANYA:** That's fair. I'll explain the advantages and the compromises first. If they ask what I recommend, I'll answer honestly.  
  She moves the two sheets apart and writes a short comparison beneath each. The residents can look at the options without having to agree with her before they understand them.

- **Suggest waiting until the trial has been observed.**  
  **CANDY:** The drawings can show what might happen, but the trial should tell them what actually happens.  
  **ANANYA:** Yes. I don't want to pretend a drawing can replace an afternoon in the square.  
  She keeps both sheets provisional. The measurements remain useful, but the next version will be informed by the residents' observations rather than by another round of speculative adjustments.

- **Say neither drawing should be treated as the answer.**  
  **CANDY:** They are ways to compare the choices, not a final layout.  
  **ANANYA:** Exactly. A neat drawing can make an unfinished decision look finished.  
  She writes *proposal only* at the bottom of both pages. The drawings can guide the conversation without becoming a promise.

Ananya asks me to stand near the doorway and look at the two sheets once more. From this angle, the second drawing is easier to understand. She says that is why she wanted the entrance view included. Someone arriving from the green path should not have to guess what the layout looks like from the other side.

She gathers the pages and places them in a clear sleeve. She will bring them to the residents when the next review happens, but she will not ask Candy to carry them around or explain them on her behalf.

**ANANYA:** If someone disagrees with the drawing, I want them to tell me what they actually need from the space. Not just which line they dislike.

Her phone vibrates again. She checks the message, replies with a short note and closes the sketchbook.

**ANANYA:** That's my twenty minutes gone. Very efficient. I managed to discuss a bench and avoid finishing my client work.

She says it lightly, without making Candy feel he has kept her from something important. She has chosen to take the break. Now she is returning to her own day.

If Ananya is absent because Candy has not yet met her, the two drawings can be presented as alternatives with their stated trade-offs. Candy can compare the entrance and green-path views and identify which details remain uncertain. No personal recommendation is attributed to Ananya, and no meeting flag is set. Her first-meeting recovery remains available through the appropriate Chapter One route.

The drawings stay in their sleeve. They are ready to be tested, not ready to be obeyed.

**Continuity and consequence:** The chosen presentation style may be recalled when the residents review the trial. It must not determine which layout they choose. Ananya's professional preference remains distinct from the residents' decision, and Candy is never made the person who delivers or defends her proposal.


## C2-20 — The road in Kabir's model

**Provisional window:** Wednesday 24 June, evening.  
**Location:** Shetty home, where Kabir and Kiran are both scheduled to be present.  
**Cast:** Kabir and Kiran; Deepa is not assumed to be present.  
**Mainline role:** Give Kabir's model-town arc a mainline step while letting Kiran offer questions rather than taking ownership of the child's project. The model should reveal Kabir's own priorities, not become a miniature version of the adults' shared-space discussion.

Kabir has arranged cardboard pieces across the floor. A folded rectangle is a road. A small paper bus keeps getting stuck beside a tree made from a scrap of green card. Two buildings sit at the far end, close enough that the road has to turn sharply between them.

The model is not neat in the way a finished school display might be. There are pencil marks where something used to stand, a strip of tape holding one corner together and a small pile of spare pieces beside Kabir's knee. He has left an open patch near the tree. It is not labelled. When I ask what it is for, he says he has not decided yet.

**KABIR:** This is the road. The bus comes here. It has to turn.

He pushes the bus along the folded cardboard. Its front edge catches against the tree. He tries again, turning the bus more sharply. One wheel slips off the road.

Kiran is nearby, finishing a short note on his phone. He looks over when the bus gets stuck again.

**KIRAN:** Where is it trying to go?

Kabir points to two places on the model. He explains that the road reaches one, but the turn towards the other is too narrow. If he makes the road wider, the tree and the open patch will have to move.

Kiran crouches beside the model, but does not touch it.

**KIRAN:** What do you want the road to do?

**KABIR:** Let the bus turn. And people should still be able to walk there.

**KIRAN:** Does the bus need the whole width, or is the turn itself the problem?

Kabir thinks about it. He moves the tree. The bus gets through, but the open patch becomes smaller. He moves the tree back and tries a different angle.

**KIRAN:** You changed two things at once. Now you don't know which one helped.

Kabir looks at the model, then moves the tree back to its first position. He changes only the bend. The bus still catches at the corner.

I ask whether he wants Kiran to help him draw the road.

**KABIR:** I can draw it. I want to know if it makes sense.

Kiran says he can ask questions, but Kabir is the person building the model. He will not choose the layout for him. He asks Kabir whether the bus is meant to represent a large vehicle or simply the bus he imagines travelling through his town.

**KABIR:** A normal bus. Not a giant one.

**KIRAN:** Then test it with the bus you have. You don't need to make the road wide enough for something you haven't put in the model.

Kabir considers that. He uses a ruler to check the narrowest point, then compares it with the width of the paper bus. He does not announce a measurement. He just looks at the two and decides to shift the bend a little.

**CHOICE — What do you pay attention to?**

- **Ask Kabir which part of the model he most wants to keep.**  
  Kabir points to the open patch. He wants the bus to turn without taking away the place where he can add something later.  
  **CANDY:** Then maybe the road has to fit around that, not take it over.  
  **KABIR:** Yes. I don't want everything to become road.  
  He keeps the tree where it is and works on the bend instead.

- **Ask Kiran what he notices about the route.**  
  Kiran says the turn is the tight point. He can identify what he sees, but the best arrangement depends on what Kabir wants the model to do. He suggests testing one change at a time so Kabir can tell what helped.  
  Kabir moves the road strip slightly and tries the bus again. It catches less, though it still needs a careful turn.

- **Suggest widening the road and moving the tree.**  
  Kabir tests it. The bus turns more easily, but the open patch almost disappears and the model looks less like the town he imagined.  
  **KABIR:** It works for the bus, but I don't like the whole thing now.  
  He restores the tree and tries a smaller change. The suggestion was possible, but it was not the choice he wanted.

- **Leave them to work it out.**  
  Kiran returns to his note. Kabir keeps testing the turn, changing one piece at a time. He moves the road, pushes the bus through, then shifts the tree back when he sees that the open patch is too small. Nobody treats his quiet concentration as a problem to solve.

Kabir moves the tree by a small amount and redraws the bend. The bus passes through. The open patch is smaller than before, but it is still there.

**KABIR:** It works now. I might change it again later.

Kiran looks at the route without touching it.

**KIRAN:** That's a useful version. Not a final answer. A version you can test.

I ask whether he would make the same choice in a real place.

**KIRAN:** A model can show a question. A real path has people, weather and surfaces that cardboard can't copy. I wouldn't treat one as proof of the other. But it can help you notice what you need to ask.

He says that a drawing or model is useful when it helps people explain what they are trying to do. It becomes misleading when someone forgets what has been left out. Kabir's model has one bus, one tree and a few buildings. A real town has people arriving from different directions, carrying different things, at different times. The model cannot represent all of that, and it does not have to.

Kiran checks the time and returns to his work. Before he leaves the room, he tells Kabir that the route is clear enough for someone else to understand what he is testing. He does not call it finished or offer to redraw it.

When Kiran has gone, Kabir looks at the bus again. He picks it up and holds it above the road, checking the turn from a slightly different angle.

**KABIR:** Do you think it's good?

The question is not really about the cardboard. He wants to know whether the idea makes sense before he changes it again.

**CHOICE — How do you answer him?**

- **Tell him the route is easier to understand now.**  
  **CANDY:** I can see where the bus is going now. The turn makes more sense.  
  Kabir smiles and puts the bus beside the road. He decides to keep this version for the moment.

- **Ask him to explain the route without pointing at the model.**  
  He tries. He gets stuck once, then explains where the road turns and why the open patch matters.  
  **KABIR:** I should add one small label. Not too many.  
  He finds a scrap of paper and writes the name of the road in careful letters.

- **Say the model belongs to him, so he can change it when he wants.**  
  **CANDY:** You don't have to defend every version. You can change it if you think of something better.  
  Kabir nods. He seems relieved that he does not have to keep the current arrangement just because it finally works.

- **Suggest leaving it overnight before changing anything else.**  
  **CANDY:** Maybe look at it again tomorrow before you move anything.  
  **KABIR:** I might notice something.  
  He puts the spare pieces in a small pile but leaves the model where it is.

He asks whether I think the town needs a bigger bus stop. I say I have not seen enough of his model to know. He says he has not decided where the bus should stop either. It can wait.

The model remains Kabir's. Kiran has not become its co-owner, and Candy has not been asked to settle the design. The scene gives Kabir a visible step in his own project while preserving the difference between a child's model and a real shared space.

**Continuity and consequence:** Preserve the selected response as a light callback to Kabir's model-building, not as a score or adult approval. Kabir's choices remain his. Kiran can offer questions during this scheduled Wednesday-evening visit, but do not make him the model's designer or use this scene to claim that a cardboard layout validates a real-world path.


## C2-21 — The work that cannot be promised

**Provisional window:** Friday 26 June, evening.  
**Location:** Shetty home, where Kiran is scheduled to be available.  
**Cast:** Kiran; Devika's written wording note may be present, but Devika is not physically in the scene.  
**Mainline role:** Apply the boundary between noticing a concern and taking responsibility for it to one concrete report. This is not a second introductory lecture about maintenance.

Kiran has returned from a site visit. His work bag is beside the chair, and a rolled drawing is tucked under one arm. He has changed out of his outdoor shoes but has not yet put his phone away. A photograph is open on the screen.

It shows one paving stone near the edge of the square. The angle is close enough to show that the surface is uneven, but it does not show what lies beneath it.

**KIRAN:** Someone sent this because the stone looks loose. That's useful. It tells me where they noticed something. It doesn't tell me what caused it.

He turns the phone towards me, then puts it down.

**KIRAN:** If I say, "I'll have a look," someone may repeat that as, "Kiran checked it." Those are not the same thing.

He is not irritated with the person who sent the photograph. They noticed something and passed it on. The difficulty begins when a casual offer becomes a promise that nobody actually made.

I ask whether he can tell from the image if the stone is dangerous.

**KIRAN:** No. I can say it looks uneven in this photograph. I cannot certify that it is safe or unsafe from this angle.

He enlarges the image, then returns it to its original size. The close view reveals the edge of the stone, but it removes the surrounding paving from sight. He says that is one reason a photograph can be useful and incomplete at the same time. It records what the camera saw, not everything that matters.

He explains that a useful report should give the location, what was observed and when it happened. A photograph can help, but it cannot replace an inspection. The person responsible for the property or a qualified professional can decide what assessment is needed. Residents should not keep stepping on the stone to test it, and nobody should attempt an improvised repair.

I ask whether the person who sent the photograph should have done anything else.

**KIRAN:** No. They noticed something and reported it. That's enough for their part. We shouldn't turn a person who spotted a problem into the person responsible for solving it.

He says this happens in his work too. Someone points out a crack, a damp patch or a door that no longer closes properly. Sometimes the cause is simple. Sometimes the visible symptom is not where the actual problem begins. He cannot tell someone to ignore it, but he also cannot announce a diagnosis before he has the right information.

**KIRAN:** The difficult part is that people want a clear answer immediately. "Is it safe?" "Will it be fixed?" I understand why they ask. But a confident guess can cause more trouble than saying what we don't know.

A message arrives on his phone. Kiran checks it, then puts the device face down. He needs to finish a work note before dinner. He is willing to help the residents describe what they saw, but he will not let his professional role become an unspoken maintenance arrangement.

I ask whether he could simply go to the square and look at the stone himself.

He considers the question rather than dismissing it.

**KIRAN:** I could look at it as a neighbour. I could tell you whether I can see an obvious problem. But if I do that, I need to be clear about what I have and haven't done. A quick look isn't a professional inspection, and it doesn't transfer responsibility to me.

He says he does not want to make himself unavailable to the people around him. He also does not want them relying on an assurance he never intended to give. Those two things can exist together: he can be helpful and still set a boundary.

**CHOICE — What should happen with the report?**

- **Ask what information should accompany it.**  
  **CANDY:** What would make the report useful without asking the person to investigate it?  
  **KIRAN:** The exact location, a clear description and the time it was noticed are enough to begin. A photograph can help. The person receiving the report decides what else is needed.  
  He adds a short note beneath the image: the paving stone is uneven near the edge of the square; noticed this afternoon. He does not add a cause or a safety judgement.

- **Suggest asking Kiran to confirm whether the stone is safe.**  
  **CANDY:** People might feel better if someone who understands this work tells them whether it is safe.  
  Kiran says he understands the wish for reassurance, but he declines to give that assurance from a photograph or a quick look. He can explain what is visible, but a safety assessment needs the proper inspection.  
  **KIRAN:** I would rather disappoint someone with an honest limit than reassure them with something I haven't checked.  
  He leaves the status as a reported concern.

- **Say the residents should keep people away from the spot until it is checked.**  
  Kiran agrees that nobody should be encouraged to step on a surface that appears loose. He adds that the warning should be limited to the specific spot; the whole path should not be described as unsafe without evidence.  
  He suggests a simple temporary note if the person responsible for the area considers it appropriate. He does not create a barrier or claim that the route has been closed.

- **Say the report should be sent without naming anyone as responsible for following it through.**  
  Kiran agrees. The report needs a destination, but the person who noticed the problem does not automatically become its manager.  
  **KIRAN:** A concern needs a next step. It doesn't need an accidental volunteer.  
  He keeps the note factual and leaves the follow-up to the proper person.

He saves the photograph with the short description attached. He does not mark it "inspected" or "repaired." The status remains what it is: a concern has been reported and needs the appropriate follow-up.

**KIRAN:** That's the honest version. We know where the concern is. We don't know the cause yet.

I ask whether this means he will never help with something in the neighbourhood.

**KIRAN:** I can offer practical information when I have it. I can tell someone what I noticed. I can help them understand what kind of person or process might be needed. What I won't do is let a neighbour mistake a friendly conversation for professional approval.

He rolls the drawing from his site visit more tightly and puts it back in his bag. The workday is still in his head, but he is beginning to leave it there.

**KIRAN:** There is a difference between being willing to help and agreeing to be responsible for the result. People should be able to offer the first without accidentally promising the second.

He asks whether I have had dinner. I say not yet. He tells me Deepa usually keeps something aside if he is late, but he will check before assuming. He has not turned the whole evening into a discussion about the square. The report is one small part of a day that continues around it.

If Kiran is absent, the scene uses the report and its wording as a self-contained example. It must not claim Candy spoke with him, that he inspected the stone, or that any repair has been scheduled.

The photograph remains on the phone. The concern has a next step, but nobody has promised work they are not authorised or prepared to do.

**Continuity and consequence:** Keep the report status factual and unresolved until a later scene or system confirms a real inspection. The selected response may affect how Candy describes the concern later, but it cannot set a repair-complete flag, create a volunteer duty or imply that Kiran has accepted responsibility.


## C2-22 — A notice for someone arriving late

**Provisional window:** Thursday 25 June, afternoon.  
**Location:** Shetty home, where Isha is scheduled to be available.  
**Cast:** Isha, if already introduced; otherwise the player can read the printed notice without an invented conversation.  
**Mainline role:** Test whether someone who missed every earlier discussion can understand the current state without being given a false contact route or a history lesson. Integrate Devika's wording boundary as a written note, not an unscheduled appearance.

Isha has a draft notice on the table. It has a large heading, a simple diagram and three short lines:

*Shared square — temporary layout trial.*

- The bench may be moved during the trial.
- Keep the marked walking route clear.
- No permanent arrangement has been decided.

Beside the draft is a short note from Devika. Isha says Devika sent it earlier so the wording can be checked while the layout is still easy to change. It contains two versions of one sentence.

*Residents will keep the square clear and make sure the shared area is maintained.*

*Please keep the marked walking route clear. If you notice a maintenance concern, report it through the usual channel. No resident is expected to carry out repairs.*

The first sentence sounds reasonable until I try to explain what it asks me to do. Does it mean not leaving things in the walking route? Does it mean every household has to take a turn? Does it mean someone who notices a loose paving stone is expected to repair it?

Isha reads Devika's note aloud: the person who wrote a sentence may mean one thing, while the person arriving late can read three others into it. The notice should not turn a small request into an open-ended duty. It should explain what people can do, where a concern goes if a channel has been agreed, and what nobody has promised to do.

**ISHA:** I can make the page clearer. I can't make the residents responsible for something they never agreed to.

She turns the notice towards me.

**ISHA:** Read it as if you have never heard anyone talk about the square.

I understand that something temporary is happening. I do not know where the marked route begins, who decided to move the bench, or how long the trial will last. I also do not know where I should take a concern if I have one.

Isha watches me scan the page.

**ISHA:** That's useful. The people who wrote it know the background. The person arriving late doesn't.

She points to the diagram. It shows the bench and the route, but the arrow is small. The word *trial* is large enough to notice, though the review date is missing. She has left a blank line where a contact method might go, but the residents have not agreed who, if anyone, should receive comments.

The note from Devika makes another problem visible. A sentence can look friendly and still assign work. The notice must not imply that every resident has accepted a maintenance rota, or that reporting a concern means following it until it is fixed.

Isha asks what I notice first when I stand a few steps back. The heading is easy to read. The diagram is not. The small print is crowded at the bottom, where the review date and contact line are supposed to go.

**ISHA:** I keep looking at it from here, where I know what it says. I need to see it from where somebody actually reads it.

She takes the page to the doorway and holds it at about eye level. From there, the diagram loses detail. The route line is too thin, and the words beneath the heading look like one block.

She explains that visual communication is not only making a page attractive. It is deciding what a person sees first, what they can understand quickly and what they might mistake for something else. A large heading can make a notice look official even when it is only describing a temporary trial. A decorative border can make a page feel finished before the information is ready.

**ISHA:** If I make it look too final, people may think the decision is final. The design can accidentally say something the words don't.

She asks which missing detail would make the notice hardest to use. She also asks whether the wording should say that residents will maintain the square, or whether it should stay with the smaller request about keeping the route clear.

**CHOICE — What should the notice explain first?**

- **Make the physical change easier to understand.**  
  **CANDY:** Someone should be able to tell where the bench is during the trial and which part of the path needs to stay clear.  
  **ISHA:** Then the diagram needs a clearer route line. The words can stay short.  
  She thickens the route line and removes one unnecessary arrow. The bench is drawn in its temporary position, with a small note that it may be adjusted during the trial.

- **Make the temporary status and review point more visible.**  
  **CANDY:** If it is a trial, people should know when the residents will look at it again.  
  **ISHA:** I can leave a clear space for the date until the residents confirm it. I won't make one up to fill the page.  
  She moves the word *temporary* closer to the heading and gives the review date its own line. The space remains blank until the residents agree on the date.

- **Make it clear that the contact method is not settled yet.**  
  **CANDY:** It is better to say that than point people towards someone who never agreed to collect messages.  
  **ISHA:** Exactly. The design should show a real next step, not decorate an assumption.  
  She removes the empty contact box and replaces it with a short line saying that the residents are still deciding how to receive comments. She does not invent a phone number, group chat or coordinator.

- **Keep the page simple and let people ask questions in person.**  
  **CANDY:** A notice can't explain every part of the discussion.  
  **ISHA:** True. But it still has to explain enough that asking a question feels possible.  
  She keeps the three short points and adds one plain sentence that says the arrangement is temporary. She does not add a long explanation of how the residents reached the decision.

Isha revises the layout. She makes the route diagram larger, keeps the word *temporary* beside the heading, and leaves the review date visibly marked as awaiting confirmation. She removes a decorative border that was taking attention away from the information.

She also replaces the broad maintenance sentence with the narrower request to keep the walking route clear. Devika's note stays beside the draft: a report is not a repair promise, and a temporary arrangement is not a permanent duty. The contact line remains blank until the residents decide whether there is a real channel to name.

I ask whether she is happy with it now.

**ISHA:** I'm happier with the reading order. The content still has questions. That's not a design failure.

She explains that she could make the page look polished in another hour, but polishing the wrong information would only make it harder to change later. She is learning to separate a layout that is ready to be reviewed from a layout that is ready to publish.

If Isha is already known, she says she has been trying to make the notice readable from the entrance without turning it into a warning. If Candy has not met her, the draft can still be read as a self-contained notice. The scene must not claim that Isha personally explained it or set a meeting flag unless the actual introduction occurs.

She saves the draft for the residents to review. She does not send it as a final notice or claim the contact method has been settled. Devika can check the wording later; the residents still own the decision about how they want to receive comments.

**ISHA:** The page should help someone understand where things stand. It doesn't have to pretend every question has an answer.

The person arriving late has not been asked to catch up on every conversation. They can understand that a temporary layout is being tested, what the visible change is, and which details are still awaiting a decision.

**Continuity and consequence:** The selected design priority may be recalled in later visual-material scenes, but it does not create a new notice system or assign Isha responsibility for public communication. Devika's wording remains a written contribution, not a meeting. Do not invent a contact channel, review date, rota or repair obligation.


## C2-23 — The rain changes the route

**Provisional window:** Tuesday 23 June, afternoon, after the day's rain.  
**Location:** Green path and the approach to the square.  
**Cast:** Candy alone; no named resident is required.  
**Mainline role:** Let weather reveal a practical difference while keeping a wet-surface observation separate from a technical diagnosis or the bench decision.

The rain has stopped, but the path is still dark with water. Drops fall from the leaves at uneven intervals. Near the bend, a shallow stream crosses the edge of the paving and disappears into the soil beside the green strip.

I stop before reaching it. The wet patch is not especially wide, but it changes the route. The dry strip on the other side is narrow, and a person coming from the opposite direction would have to choose where to pass.

A cyclist slows near the bend, looks at the water and takes the wider turn. A little later, someone walking with a folded umbrella waits beneath the tree until a scooter has passed on the road. Nobody seems surprised. They make small adjustments and continue.

I stay on the dry side. There is no reason to test the wet surface by walking through it. From here I can see where the water gathers, but not where it comes from. It may have run down from the path, spilled from somewhere nearby or collected because the soil is already saturated. I cannot tell.

The bench is a little farther along. Its legs are dry, though the ground around the tree is damp. The rain has changed how much of the square is comfortable to use, but it has not told me whether the bench should move.

I think about the drawings Ananya showed me. A dry plan can show the width of a route and the position of a bench. It cannot show exactly how water will travel after a particular shower. The photograph Meera considered taking could record the wet patch, but it could not explain its cause. A single observation can be useful without being a complete answer.

**CHOICE — What do you take from the moment?**

- **Record the wet patch as a separate observation.**  
  I make a note of the location, the time and the fact that it rained earlier. I do not write that the drainage is faulty or that the paving is unsafe. The note describes what I can actually see.

- **Treat the wet route as a reason to avoid crossing it for now.**  
  I take the wider dry approach and leave the wet section alone. The route is still usable, but I do not need to prove that by stepping through the water.

- **Remember that the trial should be observed in more than one kind of weather.**  
  A dry afternoon cannot tell the residents everything about a rainy one. At the same time, one shower is not a complete picture. I keep the weather in mind without turning this afternoon into a final verdict.

- **Choose not to comment.**  
  I watch the water move towards the soil and take the road back rather than crossing the damp section. Not every observation needs to become a report.

I look at the wet patch once more before leaving. It has begun to shrink at the edges, though water still runs along the shallow groove. The path will probably look different by evening. That does not mean the observation was useless; it means the conditions have changed.

At the entrance to the square, the bench is still where it was. Someone has left enough room to pass, but I cannot tell whether the same would be true if two people approached from opposite directions while the ground was wet.

The rain has changed the route for this hour. It has not delivered a verdict on the whole design. I leave the question separate from the bench discussion and continue towards home.

**Continuity and consequence:** This is a Candy-only observation. Do not insert Ajja, Meera or another named resident into the scene; their schedules do not establish a conversation here. The selected response may be recalled as Candy's own observation, but it cannot set a drainage fault, safety assessment, repair or bench-move decision. Any later technical follow-up must come from an appropriate source.


## C2-24 — The corner after school

**Provisional window:** Wednesday 24 June, afternoon.  
**Location:** Town square and the approach from the market street.  
**Cast:** Candy; children and other passers-by remain unnamed background figures.  
**Mainline role:** Observe how children, people carrying things and people passing through share the same space, without treating any of them as a single representative group.

The square sounds different after school. Several conversations overlap. A child is explaining something with both hands; another is trying to balance a bottle on the low wall. A school bag rests beside the bench while its owner ties a shoelace. A pair of younger children are moving between the tree and the open patch, making up rules as they go. The rules change every few minutes.

I am coming back from the market street. The air is still damp from yesterday's rain, but the path has dried in most places. I slow down near the entrance because the square is busier than it was in the morning.

A child steps away from the bench to let someone carrying a parcel pass. Another moves towards the wall, leaving the middle open. The children are not following a plan. They are making small adjustments as they play and move around one another.

The person with the parcel slows near the tree, shifts the bag to the other hand and takes the wider turn. Nobody complains. The movement is ordinary, but I notice how much space it takes when both hands are occupied.

A second person comes through from the green path. They wait while the children finish crossing the open patch, then continue towards the lane. The children move back to their game without being asked. Nobody has claimed the whole square. Nobody is using it in exactly the same way.

I remember being here on earlier visits, though the memory is mostly of being taken somewhere else. Ajja would point out the tree, then the lake, then a shop he thought I might like. I had not paid much attention to how long people stayed in the square or what they did after school. I was a visitor being shown the neighbourhood. The children here are not visiting. They are using a familiar place in the middle of an ordinary day.

A school bag is moved from the bench to the low wall. Someone sits for a minute, then gets up when a friend calls. The bench is not occupied for long, but it matters while it is being used. The open patch is not formally a play area, but it gives the children room to turn without running into the people walking through.

A child near the wall glances at the bench and asks another child whether it is going to move. The other shrugs. I realise I do not know the answer either. The trial is temporary, and the residents have not decided on a permanent arrangement. I cannot promise that the bench will stay where it is. I cannot promise that the open patch will remain exactly as it looks now.

That uncertainty feels different when I am standing here watching people use the space. On paper, the choices are a pair of drawings. Here, each choice is also somebody's pause, somebody's route home, a game that stops and starts, a person carrying something awkwardly.

The square is shared by people whose needs change from one minute to the next. A child may want room to turn. Someone carrying groceries may need a wider passage. A person sitting on the bench may want shade without feeling in the way. Someone passing through may not want to stop at all.

**CHOICE — What do you pay attention to?**

- **Notice where someone has to turn sideways or change direction.**  
  I watch the route near the bench rather than the whole square. One person passes easily; another waits until the open patch clears. I keep the observation specific. I do not decide that the bench is always in the wrong place.

- **Notice whether a person can pause while carrying something.**  
  I pay attention to the space beside the bench and the turn near the tree. The person with the parcel had to change hands, but they did not ask anyone to move. I remember the moment without turning it into a complaint on their behalf.

- **Keep the open patch available rather than assigning it a fixed purpose.**  
  I watch the children use it, then leave it when they move towards the wall. The space can support a game, a pause or a route without becoming a designated play area. I do not assume every child wants to use it in the same way.

- **Accept that the square cannot accommodate every use at once.**  
  I notice the moments when someone waits. The aim cannot be to make every person move through the square at the same time without adjusting. It can be to keep the trade-offs fair and avoid making one group's routine invisible.

I stay a little longer. The children change their game again. One of them sits on the bench to retie a shoelace, then rejoins the others. A person walks through the square without stopping. The parcel carrier is already out of sight.

The bench is used for a few minutes, then left empty. The open patch is briefly crowded, then clear. Nothing has been settled by the afternoon, but I have seen more than one version of the place.

The square does not need one perfect purpose. It needs enough room for people to use it without asking permission for every small thing, and enough honesty to admit when the space makes an ordinary action awkward.

I continue towards the lane. I do not take a photograph or write a report. I simply carry the afternoon with me as another part of the picture the residents are trying to understand.

**Continuity and consequence:** The scene must not ask a child to decide the layout or present one child's behaviour as the opinion of all children. Any spoken question from an unnamed child is incidental and must not become a named relationship, task or persistent character flag. Candy's chosen observation is a perspective callback only; it does not appoint him to monitor the square.


## C2-25 — The message for people who are busy

**Provisional window:** Monday 22 June, afternoon.  
**Location:** Town square noticeboard.  
**Cast:** No face-to-face appearance; a short note signed by Kavitha and Sandeep is pinned to the existing board.  
**Mainline role:** Make their availability constraint visible without inventing a new meeting, group chat or contact system. Show that a shared decision needs a way to remain understandable to people who cannot attend every conversation.

The noticeboard has collected another layer of paper. A faded tuition notice curls at one corner. Someone has pinned a lost-key message beneath a small advertisement for a tailoring service. The temporary-trial notice is near the middle, where it can be seen from the path without covering the older announcements.

I stop because there is a handwritten note beneath it. It is dated and signed by Kavitha and Sandeep.

They explain that they could not attend the recent discussion because their evening routines did not line up with the meeting time. They do not ask the residents to stop the trial. They also do not want their absence counted as agreement.

The note is short, but I read it twice. It says they would like the current arrangement to remain easy to understand when they pass through. If they notice a specific problem, they will raise it in the ordinary way they speak with neighbours. They are not volunteering to collect comments from other households or to maintain the noticeboard.

The wording is careful without sounding formal. They are not asking for a separate meeting or demanding that the trial wait for them. They are simply making sure nobody mistakes silence for approval.

The notice above it carries Devika's revised temporary-trial wording. The responsibility boundary is visible in the main text, and the page does not pretend that a permanent arrangement has been approved. It says what is being tested and keeps any later discussion about expenses or maintenance separate from the current trial.

I look from one page to the other. The notice explains the arrangement. The handwritten note explains a limit on what the residents can assume about the people who were not in the room.

It occurs to me that a meeting can be useful and still be a poor record of what everyone thinks. People have work, family routines, errands and reasons to be somewhere else. If only the people who attend are counted, the decision may look more settled than it is.

The note does not say Kavitha and Sandeep oppose the trial. It does not say they support every part of it. It gives the residents a more accurate description: they know what is being tried, they can use the space, and they have not agreed to anything beyond that.

**CHOICE — How do you read the note?**

- **Treat it as a reminder that absence is not consent.**  
  I understand that the residents can continue the temporary trial without claiming everyone has approved it. The note does not undo the work already done; it prevents the work from being described too confidently.

- **Treat it as a request for clearer information.**  
  I notice that the notice should explain what is currently being tested, not require people to reconstruct the earlier discussion. Someone arriving late should be able to understand the present arrangement without needing a full account of every conversation.

- **Wonder whether the residents should arrange another meeting.**  
  I consider it, then look at the note again. It does not ask for another meeting. A different time might help some people and exclude others. The residents can keep the information visible and let people raise concerns when they naturally meet.

- **Leave the note where it is and continue on.**  
  The message has been seen. I do not need to become its messenger or organise a response. The residents can decide what to do with the information.

I read the notice once more. It still has a blank review-date space. Nobody has filled it in merely to make the page look complete. The contact line is also limited to what has actually been agreed; there is no new coordinator, group chat or promise that someone will always be available.

The note remains pinned beside the trial notice. It does not create a new process. It simply makes clear that people can have their own schedules and still care about what happens in a shared place.

As I leave the square, I think about the difference between being included in a conversation and being expected to attend one. The residents may need to speak again, but the next conversation does not have to be the only way to understand what has happened so far.

**Continuity and consequence:** Kavitha and Sandeep's note is a written contribution, not a meeting or a request for Candy to respond. Their absence must not be recorded as agreement or opposition. Do not create a group chat, new contact channel, coordinator, meeting obligation or volunteer duty from this scene.


## C2-26 — A game without a host

**Provisional window:** Thursday 25 June, evening.  
**Location:** Nayak home, where Rohan is scheduled to be around.  
**Cast:** Rohan; other family members only if naturally present.  
**Mainline role:** Let Candy and Rohan share an activity without making Rohan responsible for hosting or Candy responsible for accepting every invitation. Establish a friendship that can include play, conversation or an ordinary quiet evening.

Rohan has a controller beside him, but the screen is paused. He is scrolling through a list of games without choosing one. A glass of water sits near the edge of the table, and a second controller is still in its charging dock.

**ROHAN:** I keep making plans that need a spreadsheet.

I ask what happened to the game night.

**ROHAN:** Nothing happened. That's the problem. I planned it so carefully that I spent the whole evening checking whether everyone was having fun.

He puts the phone down and leans back.

**ROHAN:** I had a list of games, a time for each one, a backup in case somebody didn't like the first one. I even thought about snacks. Then two people arrived late, one person wanted to leave early, and I started trying to rearrange everything while we were supposed to be playing.

He says the people were fine. He enjoyed seeing them. What he did not enjoy was feeling responsible for every pause. If someone looked at their phone, he wondered whether they were bored. If a round ended early, he rushed to choose the next thing. By the time everyone left, he was too tired to play anything himself.

**ROHAN:** I want people to feel welcome. I don't want to be the person managing their evening.

He asks whether I feel like playing now. It is not a group event. There is no list, no start time to announce and no expectation that the evening has to become a regular plan.

If Candy accepts, Rohan scrolls through the games again. He skips the one he had chosen for the group because it takes too long to explain. He picks something with short rounds and simple controls.

**ROHAN:** This one is easier. We can stop whenever.

He explains the controls without assuming I know them. The first round starts before he has finished explaining one of the buttons. I press the wrong one, and the character on screen walks straight into an obstacle.

Rohan laughs, but he does not pause the game to explain every detail.

**ROHAN:** That's one way to test the wall.

I ask him to show me the control again. He does, once, then lets me try. The next round goes better. We do not win, but I understand what the game is asking us to do.

If Candy declines, Rohan accepts it and returns to browsing. He does not make the refusal into a problem or ask for a reason. The conversation still has room to continue; the friendship is not measured by whether I accept every invitation.

Rohan says he likes games that let people talk while they play. He does not mind competition, but he dislikes games where one person has to keep explaining what everyone else should do. He says he sometimes chooses the easiest game in a group because he wants people to stay comfortable, then realises he has not chosen anything he personally wanted to play.

**ROHAN:** It's strange. I invite people because I want to spend time with them, then I spend the whole time checking whether the plan is working.

He looks at the paused screen.

**ROHAN:** Maybe I should stop making the plan the main event.

**CHOICE — What kind of evening would you prefer?**

- **Ask Rohan to choose the game.**  
  **CANDY:** Pick something you actually want to play. I can learn it.  
  He chooses a game he has been meaning to try rather than the one he thinks will suit the largest group. He admits that he sometimes hides his own preference behind the word *everyone*. The first round is a little confusing, but he seems more interested in playing it.

- **Suggest taking turns choosing.**  
  **CANDY:** We can choose one each time. No need to plan the whole evening now.  
  He likes the idea, but says it should stay casual. The next choice can be made when they feel like playing again. He does not open a note or create a schedule.

- **Ask whether he misses the group nights.**  
  **CANDY:** Do you miss having everyone around, even if the planning got tiring?  
  He says he does. The problem was not the people; it was the feeling that every pause was his responsibility to fill. He would like another group evening sometime, but not one that needs him to manage everybody's mood.

- **Say you would rather just talk tonight.**  
  **CANDY:** I'm not really in the mood to play. We can just sit for a bit.  
  Rohan sets the controller aside. The conversation drifts to a game he used to play and a friend who keeps recommending difficult titles. He says he has not tried the latest recommendation because he does not want to turn a hobby into homework.

If we play, the first round ends without either of us insisting on another. Rohan asks whether I want a rematch. I can say yes, suggest another game, or leave it there. He accepts the answer without trying to rescue the evening.

If we only talk, the silence between topics is not treated as a failure. Rohan checks one message, puts the phone down and asks whether I have found anything in town that I like doing more than once. I mention a place or say I am still figuring it out. He says that is enough for now; a routine can appear slowly.

**ROHAN:** I want people to feel welcome. I don't want them to feel trapped.

He saves the game and puts the controller down. There is no promise to meet on a fixed evening. He does not ask me to become a regular player or help organise the next group night. The friendship has room for another game, another conversation or a quiet night when neither of us feels like arranging anything.

As I leave, he calls after me to remember that the second controller is still charged if I ever feel like another round. He says it as an invitation, not an appointment.

**Continuity and consequence:** Accepting the game may create a small shared-activity memory, but declining must still preserve the relationship scene and its narrative progression. Do not turn this into a scheduled weekly event, make Rohan a permanent host or require Candy to manage the group. Tara and Isha are not present in this Thursday-evening encounter; their rehearsal/catch-up material remains in its separate schedule-valid scenes.


## C2-28 — Two hours, two different squares

**Provisional window:** Sunday 28 June, with two independent segments: morning on the green path, then afternoon at the town square if the player visits.  
**Location:** Green path in the morning; town square in the afternoon.  
**Cast:** Meera may be present on the green path if her first-meeting recovery or prior introduction makes her available; the afternoon observation is Candy's.  
**Mainline role:** Bring the trial observations together across two different periods and choose one limited next step. This absorbs the busy-hour and revision candidates C2-38 and C2-39. The two segments must use separate triggers and safe resume behaviour; never hold one scene open across a world-period advance.

### Morning segment — The quiet view

The morning begins on the green path. The trees are still holding the cooler air from the night, and the square is quiet beyond them. If Meera is present, she is checking the light near the trees, but she has not lifted her camera. She asks whether I want to walk towards the square.

If this is Candy's first proper meeting with Meera because the earlier introduction was missed, the existing first-meeting recovery is used here. It sets the meeting flag and gives her the same agency and introduction as the Chapter One recovery. Do not run a second introduction after it. If Meera is already known, skip the introductory exchange and let the conversation begin with the photographs. If she is unavailable, Candy makes the walk alone.

The first visit is quiet. The bench is mostly in shade, and the path is clear. From the entrance, the noticeboard is easy to see. The route looks comfortable.

If Meera is with me, she asks what a photograph would leave out if she recorded the square now.

I say it would not show how the place feels when people are there.

**MEERA:** Exactly. An empty view can show the layout. It cannot tell us whether the layout works when people use it.

She keeps the camera down. We look at the bench from the green-path side. The tree and the seat line up differently from this angle. The route is still open, but the approach feels narrower than it did from the entrance.

Meera says she can record the physical arrangement later, but she does not want to use a photograph as a substitute for watching how people move. She also does not want the camera to turn an ordinary passer-by into evidence for a decision they never agreed to.

I ask whether she thinks the residents should choose the bench position today.

**MEERA:** They can choose a next step. They don't have to pretend it answers every question.

If Meera is not present, I make the same comparison on my own. The square looks clear from the entrance. From the green path, the tree and bench overlap. Neither view is false, but each leaves something out.

I leave the path before the day gets busy. The morning segment ends here. The game does not keep me in the location or advance time automatically. I can go home, visit another place or spend the rest of the morning however I like.

### Afternoon segment — The busy view

If I visit the town square later that afternoon, the scene begins independently. It does not assume I stayed on the green path or followed Meera. The square is busier now. A person is reading the noticeboard. Someone else is waiting near the tree. Two people approach from opposite directions and slow down as they reach the bench.

The temporary arrangement has not stopped them passing. It has made one of them step closer to the edge than they expected. A person turns back to retrieve something left beside the bench, and the route changes again.

I remember the morning view if I saw it. If I did not, I can still understand the afternoon on its own: the path is open, but the turn is tighter when two people approach at once.

The bench has shifted a little from where it began. Someone has moved it to make room for a bag, then left it in a position that still keeps the route open. Nobody has called a meeting to correct it. The adjustment is small, and the space is still usable.

The residents' notes are short. One describes the route near the occupied bench. Another records that the notice was easy to see from the entrance but harder to read from the green-path side. A third says the open patch remained useful after the afternoon became busy.

The notes do not say that everyone agrees. They describe what happened. The residents have learned that the bench can move a little without becoming a new rule, provided the walking route remains clear. The exact position is still adjustable; the point is not to freeze the square in a diagram.

If I did not see the morning view, the noticeboard note gives me the basic comparison: the entrance view was clear, while the green-path approach made the bench look closer to the route. It does not pretend I witnessed it myself.

**CHOICE — What should the residents try next?**

- **Move the bench slightly and observe the route again.**  
  The adjustment is reversible. It gives the residents a clear comparison without claiming the new position is final. The seat may lose a little shade, but the path has more room near the turn.

- **Keep the bench where it is and improve the notice from the green-path side.**  
  That may solve an information problem without changing the physical arrangement. The two questions should not be confused. The notice can be made easier to see while the bench remains in its current position.

- **Leave the open patch untouched and record that as an intentional choice.**  
  Not adding furniture is not the same as forgetting the space. The open area remains available for passing, pausing or play. Nobody is asked to give it a permanent purpose.

- **Make no further change until the residents have more observations.**  
  Waiting is also a decision. The current arrangement remains temporary, and nobody is assigned to monitor it. The residents can continue using the space without treating every small movement as a new test.

If Candy chooses not to contribute, the residents still review the notes and agree on a limited next step. The scene does not make Candy the organiser or the person responsible for collecting observations.

The next step is written in plain language. It is a note of what the residents intend to try, not a permanent instruction. The surface concern remains separate and still needs the appropriate inspection route. The trial has not solved drainage or created a maintenance duty.

The residents settle on a modest arrangement: keep a clear route, preserve a usable place to sit, and leave the exact bench position open to small adjustments. The open patch remains free rather than being assigned a permanent purpose. The notice describes the temporary arrangement without promising that nobody will ever need to move the bench again.

If Candy supported the clear route as the first priority, the note records that priority plainly while keeping the seat usable. If he supported the shaded place, the note records the need to preserve a comfortable seat without blocking the route. If he chose to wait, the exact position remains provisional for another short period. If he declined to contribute, the residents still make the same practical decision from the observations they have.

The two periods have not produced one perfect answer. They have given the residents something more useful: a shared description of what changes between a quiet hour and a busy one, and a modest arrangement they can use tomorrow without appointing anyone to supervise it.

**Safe resume and continuity rules:**
- Morning and afternoon are separate scene triggers. The morning segment completes within the morning period; it never waits for the afternoon.
- The player may take the green-path morning segment or the optional Shetty-home C2-41 route with Deepa and Kabir. Do not require both in the same period.
- The afternoon segment can run after either morning route or if the morning was missed. If the morning segment was missed, the noticeboard note supplies a neutral summary without claiming Candy witnessed it.
- If Meera is unavailable, the morning remains a Candy-only comparison. Do not spawn her outside her scheduled window.
- The selected afternoon choice is the resident's provisional next step, not a permanent layout flag or a repair status.
- C2-38 and C2-39 are absorbed here. They must not create extra encounters or repeat the same bench discussion.


## C2-29 — The edge of the shade

**Provisional window:** Monday 15 June, evening.  
**Location:** Town square, from the tree side.  
**Cast:** Candy; no named resident is required.  
**Mainline role:** Notice that people sometimes pause without using the bench. Keep this distinct from the route-width and time-of-day comparisons.

The sun is lower now. The shade has moved away from most of the bench and fallen across a strip of paving near the tree. The air is cooler, though the stone still holds some of the day's warmth.

A person stands beneath the tree to finish a phone call, then moves on. Someone else pauses to adjust a bag before continuing along the path. Neither uses the bench. They are not staying long enough to need a seat; they only need somewhere to stop for a moment without standing in the middle of the route.

I had been thinking of the bench as the obvious place to pause. The people beneath the tree make me reconsider that. A little shade, a view of the road or a moment to wait for someone can be enough. A person does not always need a seat.

I stand near the tree and look towards the entrance. The bench is visible, but the path feels narrower because the tree and the seat line up. I move a little to the side. The route opens. From that position, the shaded strip is still available without making the walking line feel like a place where people have to queue.

The person who stopped beneath the tree has already moved on. The square has not been rearranged, but I have noticed a use that would be easy to miss if I only looked at the furniture.

I think about how a drawing might show a bench, a path and a tree as separate objects. It might not show the person who stops for twenty seconds, or the person who waits for someone without wanting to sit. Those moments are not dramatic enough to become a formal activity, but they are still part of how a public place works.

**CHOICE — What should remain possible here?**

- **Keep the shaded edge available rather than adding another seat.**  
  The open area can be useful without being assigned a permanent function. People can pause there without being forced into the walking line. The square does not need another object to justify the space.

- **Consider moving the bench slightly so the tree-side space feels less crowded.**  
  It may help one approach, but the other side still needs to be checked. This is an option, not a decision. A small movement could also change where the shade falls on the seat.

- **Make room for a brief pause as well as a place to sit.**  
  The design should not make every person who stops feel as though they are obstructing someone else. A person waiting for a call to connect or adjusting a bag should be able to step aside without needing a designated waiting area.

- **Accept that the square is too small to accommodate every use.**  
  The aim is not to promise everything, but to understand the trade-offs before the residents settle on an arrangement. A place can be useful without being perfect for every person at every hour.

I remain beneath the tree for another minute. The shade moves slowly across the paving. A person approaches the bench, looks at it, then chooses the low wall instead. The bench is not the only place to stop, and the low wall is not always the best one. The square offers a few possibilities, each with its own limits.

I leave without deciding what should be moved. The open edge can remain useful without being assigned a permanent purpose. The residents may later decide to keep it clear, adjust the bench or leave the arrangement as it is. I do not need to turn one quiet evening into a final recommendation.

**Continuity and consequence:** This is a Candy-only observation. It must not create a new seat, a designated waiting area or a new NPC encounter. The selected perspective may be recalled in later scenes, but it does not determine the residents' final arrangement.


## C2-32 — The hour when nobody stops

**Provisional window:** Sunday 28 June, evening.  
**Location:** Grandparents' veranda.  
**Cast:** Candy, Ajja and Ajji, both at home during the evening.  
**Mainline role:** Give Candy a quiet family moment and show Ajja and Ajji disagreeing comfortably about a small household detail without turning every difference into a lesson.

The square is nearly empty when I pass it on the way home. The bench is unoccupied. The tree moves slightly in the evening air. Nothing looks wrong. There simply isn't anyone there at that moment.

At home, Ajja is on the veranda with the radio playing softly. Ajji is moving a small seat away from the doorway. It is one of the light wooden ones that can be carried with one hand. Ajja looks up from his chair.

**AJJA:** I thought we were keeping it there.

**AJJI:** We were. It keeps getting in the way when someone carries something through.

**AJJA:** It is easy enough to move.

**AJJI:** Then it is easy enough to put back.

They both pause. Ajja says he likes having the seat near the doorway because he can sit there after his walk. Ajji says she likes the passage clear, especially when she has a tray or a bag in her hands. Neither is angry. They are describing two ordinary uses of the same space.

I ask whether they want me to move it.

Ajji says I can if I want, but she does not want to make it my job. Ajja says it is not heavy. They look at each other, then at the seat.

**CHOICE — What do you do with the disagreement?**

- **Offer to move it to the side for tonight.**  
  Ajji thanks me. Ajja says he can bring it back tomorrow if he wants it near the doorway. The arrangement remains temporary. Ajji reminds him not to leave it halfway across the passage again.

- **Ask which position they prefer.**  
  **AJJA:** I like it here.  
  **AJJI:** I like the other place.  
  **AJJA:** Then we have identified the disagreement.  
  They leave it where Ajji has moved it for now. Ajja says he can sit in the other chair for one evening without filing a complaint.

- **Suggest trying the other position for a few days.**  
  Ajji says a few days is reasonable, not a permanent experiment. Ajja agrees that he can sit somewhere else in the meantime. She says they can move it back if the new position becomes inconvenient.

- **Say you don't mind either way.**  
  **AJJA:** Good. It isn't your decision to make.  
  Ajji smiles and returns to what she was doing. They continue the discussion themselves, quietly and without needing me to settle it.

The seat is left beside the veranda wall. Ajja turns the radio down when I sit nearby, but does not switch it off.

After a while, he asks whether I expected the square to be busier.

I say I had imagined people would be there most evenings.

**AJJA:** Some evenings, yes. Not every evening.

He says he likes having somewhere nearby where he can sit for a few minutes without needing to make plans with anyone. Sometimes he wants to talk. Sometimes he wants to watch the lane and go home. He does not expect the square to provide company every time he visits.

I ask whether he minds when someone he knows walks past without stopping.

**AJJA:** Not at all. They may have somewhere to be. I may have nothing to say. We can still be neighbours.

He remembers that when I was younger, the visits were short. He used to point out things along the walk because there was always another place to show me before I went home. Now I am staying longer. He does not need to fill every quiet moment with a tour or an explanation.

**AJJA:** You don't have to make a visit out of every evening.

Before she sits, Ajji carries a tray through the doorway. The seat is out of the way now, but Ajja has shifted it just enough that he can sit without blocking the passage. Ajji checks the space as she walks past and gives a small nod. The compromise is not perfect, but it works for both of them tonight.

She puts the tray down and asks whether I have eaten enough. I say yes. She looks at the plate anyway, as if the answer is only one piece of evidence.

**AJJI:** You say yes very quickly.

**CANDY:** I did eat.

**AJJI:** I didn't ask whether you ate. I asked whether it was enough.

Ajja looks over the rim of his cup.

**AJJA:** This is a more difficult question than the bench.

Ajji tells him not to encourage me. She moves the tray closer and sits down for a few minutes. The conversation drifts to a small repair in the kitchen and whether the fan in the back room is making a new sound. Ajja says he will look at it tomorrow. Ajji says he can look, but she does not want him taking the cover off unless he has the right screwdriver.

**AJJA:** I have the right screwdriver.

**AJJI:** You have several screwdrivers. That is not the same thing.

He gives me a look that suggests this is an old argument. I ask whether they always disagree about small things.

**AJJA:** Only the important ones.

**AJJI:** He means the things I notice before he does.

Ajja laughs and leaves the radio playing. The disagreement is not resolved by one of them winning. The seat is where it works tonight. Tomorrow they may move it again.

Ajja asks whether the house feels different now that I am staying longer.

I say I am still getting used to the ordinary parts of it. When I visited as a child, there was always a plan: a meal, a place to go, someone to see. Now there are hours in between.

**AJJA:** That's the part you didn't get to see before.

He says the house has its own routines, but I do not have to adopt all of them. I can join him for a walk, stay in my room, or sit on the veranda without needing a reason. He does not want the longer stay to become a schedule of things I am expected to do.

I ask whether he had imagined I would spend more time with him.

**AJJA:** I hoped we would. I didn't imagine we had to fill every hour.

Ajji hears him from the doorway.

**AJJI:** Good. Because I am not cooking for a tour group every day.

Ajja laughs. I do too. She leaves the tray and returns inside.

The radio continues at a low volume. Ajji finishes her work and sits for a few minutes. The three of us share the veranda without needing to keep a conversation going.

The small seat has not been permanently assigned to one place. Nobody has been given a new task. The evening ends with the ordinary comfort of a family that can disagree, adjust and leave one thing undecided.

**Continuity and consequence:** The seat's position is a temporary household detail, not a new furniture system or player chore. The conversation about the longer stay should reinforce that Candy is welcome without making family time an obligation. Ajja and Ajji remain affectionate and comfortable disagreeing; neither needs to become a source of constant wisdom or exposition.


## C2-36 — The day before the trial

**Provisional window:** Friday 26 June, afternoon.  
**Location:** Town square.  
**Cast:** Candy alone; no resident is required.  
**Mainline role:** Let Candy approach the trial as an ordinary user, not as an organiser or assigned observer. Bring the different kinds of information together without making him responsible for the result.

The square looks almost unchanged. The bench is still where it was earlier in the week. The noticeboard has a cleaner sheet, but the old pinholes remain around its edges. A temporary mark sits beside the bench, faint enough that someone could miss it if they were not looking.

I stop near the entrance and read the notice. It says the layout is being tried, not finalised. The walking route should remain clear. The bench may be adjusted. The review date is still waiting to be confirmed.

The page is easier to read than the first version. I can understand what is happening without knowing every conversation that led to it. I still do not know what the residents will decide afterwards, and the notice does not pretend otherwise.

I walk through the space as I normally would. The path is clear. From the entrance, the notice is easy to see. From the green-path side, I have to turn slightly to read it. I stop beside the bench, then walk around it with enough distance to avoid brushing the edge.

I sit for a moment. The shade is comfortable. From the seat, I can see the lane and the entrance. When I stand, the route looks narrower than it did while I was sitting. I try the approach from the other side. It is not difficult, but I notice that I naturally move closer to the tree.

The drawings Ananya showed me come back to mind. They made the trade-off visible, but they could not tell me how it would feel to sit here and then stand up while someone else was passing. The photographs Meera considered taking could preserve a view, but they could not tell anyone what a person in the frame thought. The notice can explain the trial, but it cannot make every question disappear.

I look at the temporary mark beside the bench. It is only a reference. It does not mean that every movement away from it is a mistake. Someone may need to shift the bench slightly to make room for a bag or to sit in a different patch of shade. The useful question is whether the route remains clear and whether the place still works for the people using it.

The trial is meant to show what happens when people use the space. It is not a performance, and nobody is waiting for me to arrive with a report.

**CHOICE — What will you keep in mind tomorrow?**

- **Notice how the route feels when the bench is occupied.**  
  I keep the question in mind without planning to count people or monitor the square. If I happen to pass through while someone is sitting there, I can notice whether the route remains comfortable.

- **Notice the shade at a different hour.**  
  The bench may feel useful at one time and exposed at another. I do not need to measure the shade or photograph it; I can simply remember that a seat has more than one kind of use.

- **Leave the question open.**  
  The trial may reveal something the residents have not thought to ask. I do not need to decide in advance which result would count as success.

- **Decide not to make the trial your responsibility.**  
  The residents can observe the place while I go about my own day. I can use the square without turning every visit into an inspection.

I walk towards the green path and look back once. The square is still a place where someone can sit, wait, cross or pause. Tomorrow may change how the residents understand it, but it does not have to become a special event.

I do not promise myself that I will attend the trial for a certain amount of time. I do not volunteer to record anything. If I pass through, I will use the place as I normally would. If I do not, the residents can still learn from the people who are there.

Tomorrow is not a launch, a performance or a vote. It is an ordinary day on which the residents will pay attention to a place they already use.

**Continuity and consequence:** This is a Candy-only preparation beat. It must not set attendance, observation or volunteer flags. The selected intention is a light callback, not a task tracker. The Saturday trial proceeds whether Candy attends or not.


## C2-37 — The hour after the first try

**Provisional window:** Saturday 27 June, evening, after C2-12.  
**Location:** Town square.  
**Cast:** Tara, who is scheduled to be taking a break after music-group rehearsal; no other group member is assumed present.  
**Mainline role:** Give the first trial a specific, modest result and let Tara's own creative perspective enter naturally without making her part of the residents' decision.

The square is quieter now. The chalk is faint in one place where shoes have crossed it. The bench has shifted a little from where it began, not enough to make the layout unrecognisable, but enough to show that people have adjusted it while using the space.

Tara is sitting near the edge of the square with her bag beside her. She has come from rehearsal and is taking a few minutes before heading home. A folded sheet of music sticks out of the side pocket. She is rubbing a small mark from her thumb, probably ink or pencil.

**TARA:** I saw the bench was in a different place when I came through earlier. Is that part of the trial?

I explain that the residents are trying a temporary arrangement. The first day has not produced a final answer. One person passed comfortably when the bench was empty, but another had to slow down when it was occupied.

Tara looks towards the path.

**TARA:** So it worked, but not in exactly the same way for everyone.

I say that is about right.

She watches someone cross the square, then looks back at me.

**TARA:** That's a useful difference. If you only ask whether people got through, the answer is yes. If you ask whether they had to change what they were doing, you get a little more information.

She tells me the group had a similar moment during rehearsal. They tried a transition that sounded fine when one person played it alone, then felt crowded when everyone joined in. Nobody had made a mistake. The arrangement simply needed another look.

**TARA:** You only find that out when people actually use it.

She is not offering to advise the residents. She is recognising the difference between an idea on paper and something shared by several people.

I ask whether the rehearsal went badly.

**TARA:** No. It went fine. That's why it was annoying. It was almost right, which means you can spend ages changing tiny things that nobody else notices.

She says one part of the arrangement keeps pulling her attention. When she plays it alone, the transition feels smooth. When the group comes in, she has to choose between holding her part steady and listening for the others. She has recorded a few versions on her phone, but the more she compares them alone, the harder it becomes to tell which one works.

**TARA:** I can keep adjusting it forever if I don't stop myself.

She is not asking me to judge the music. She is trying to decide when another revision is useful and when she is simply repeating the same question.

**CHOICE — How do you respond to the first trial?**

- **Share the specific moment when the occupied bench narrowed the route.**  
  Tara says that is more useful than calling the whole trial a success or failure. One moment can show where the next observation should happen without claiming the entire arrangement is wrong.

- **Say the residents should move the bench back immediately.**  
  Tara asks whether one moment is enough to settle it. She does not insist on an answer. She says a first rehearsal would not normally make her rewrite the whole arrangement; she would check whether the same problem appeared again.

- **Say the first attempt was useful even though it was imperfect.**  
  Tara agrees. A first version can reveal what needs another try. She says it is easier to improve something once everyone has experienced it than to keep guessing from the page.

- **Say you would rather not judge it.**  
  Tara accepts that. The residents can continue observing without Candy having to take a side. She says sometimes the most useful thing a person can do is not pretend to know more than they do.

Tara takes her phone from her bag. She has a short recording from rehearsal, only a few seconds long. She plays it quietly enough that it does not take over the square.

**TARA:** I kept changing this transition after everyone left. It sounded fine when I played it alone, but I couldn't tell whether it worked with the rest.

She says the group has a version everyone understands now. It is not perfect, but if she keeps sending a new version every day, nobody will know which one they are meant to rehearse. She is deciding whether to leave it alone until they can hear it together.

**CHOICE — What would you suggest about the recording?**

- **Tell her to keep the current version until the group hears it together.**  
  Tara agrees. One shared reference is better than several private revisions. She saves the recording with a clear date and closes the file.

- **Ask whether she still likes the transition.**  
  She listens once more. **TARA:** Yes. I just don't know if it's the best version yet. That can wait until we hear it in context.

- **Suggest sending both versions with a short explanation.**  
  Tara considers it, then decides not to create another round of messages. The group can compare them during rehearsal, when everyone can hear the sequence. She does not want to make the others choose between recordings without the rest of the arrangement.

- **Say it may be time to stop for today.**  
  She smiles. **TARA:** You sound like someone who has heard me play the same eight seconds too many times. She closes the recording.

She adjusts the strap on her bag and stands.

**TARA:** We kept our rehearsal version for now. We'll hear it again with everyone next time. No point changing it five times before we know what the group needs.

She says goodnight and heads home. The residents have one real observation to compare with the drawings. Tara has her own unfinished work to return to. Neither has to turn a first attempt into a final answer tonight.

I look once more at the square. The bench is not exactly where it started. The route is still open. The chalk mark is fading. Tomorrow, people may move the bench again for reasons that have nothing to do with the trial. That will not automatically mean the arrangement has failed.

Tara's recording is saved. The residents' observation is still one observation. Both can be useful without becoming a verdict.

**Continuity and consequence:** Tara's rehearsal decision belongs to her and her group. The scene must not make her responsible for the square or imply that her music-group members attended the trial. The selected response can be recalled in a later rehearsal conversation, but no permanent rehearsal version or neighbourhood decision is locked by Candy's advice.



## C2-41 — The road Kabir wants to keep

**Provisional window:** Sunday 28 June, morning; alternative to the green-path morning segment of C2-28.  
**Location:** Shetty home.  
**Cast:** Deepa and Kabir, both scheduled at home during the morning.  
**Route role:** Optional household route for players who spend the morning with the Shetty family instead of visiting Meera on the green path. It feeds the afternoon C2-28 review with a child-led perspective but is not an additional mandatory encounter.

Kabir is on the floor with his cardboard town spread around him. The bus has a new road to follow. It is wider than the old one, but the turn near the open patch is still narrow.

Deepa is nearby, sorting a few things on the veranda table. She glances over when Kabir pushes the bus along the road and stops it at the same corner.

**DEEPA:** You changed the road again.

**KABIR:** The old one didn't work.

**DEEPA:** Which part didn't work?

Kabir points to two small pieces he has placed near the edge. He explains that one route was too narrow and the other went around the whole model. The new road reaches the second building, but it takes space away from the open patch.

**DEEPA:** Which people couldn't get to the other side?

Kabir points to the bus first, then to two little figures he has made from folded paper.

**KABIR:** The bus. And these people.

Deepa asks whether the road needs to be wider or simply easier to find. Kabir says both might help. He moves one piece and tries the route again.

**DEEPA:** You changed the road before deciding what was wrong with it.

**KABIR:** I know what was wrong. It was too small.

Deepa smiles. She does not tell him he is wrong. She asks him to show her where the bus is meant to turn. She follows the route with her finger, then points out a turn he has not connected.

Kabir looks at it, takes a narrow strip of cardboard and adds a short line. The bus reaches the second building without crossing the open patch. It is not a perfect turn, but the route makes more sense.

I ask whether the road is finished.

**KABIR:** No. I still have to decide where the bus stops.

Deepa asks whether he wants the bus stop near the building or near the open patch. Kabir says he wants it close enough for the paper people to reach the other side without crossing the whole model.

**DEEPA:** Then the road isn't the only thing you're deciding.

Kabir nods. He moves one of the folded figures and tests the route again.

Deepa tells me that Kabir has been working on the model in short bursts. Some days he changes one small thing; other days he leaves it alone. She has learned not to ask whether it is finished every time she sees it. If she asks too often, he starts explaining what he has not done instead of showing her what he has made.

**DEEPA:** He knows what he wants to build. He doesn't always know how to explain it before he has tried.

She says this is true of children at school too. An adult may hear an incomplete explanation and rush to supply the missing part. Sometimes the better question is to ask the child to show what they mean. That does not mean every idea is automatically right. It means the person making it should have a chance to explain the problem in their own words.

**CHOICE — How do you join their conversation?**

- **Ask Kabir to show the route from the beginning.**  
  Kabir explains it carefully. He demonstrates where the old road failed, then shows how the new turn reaches the second building. He is pleased that he can explain the change without Deepa having to fill in the gaps.

- **Ask Deepa what she noticed.**  
  **DEEPA:** It works for the route he wanted. He should decide whether it works for the rest of his town.  
  She says she can see why the road is wider, but she does not know what Kabir plans to build next. She leaves the next choice with him.

- **Suggest moving the bus stop closer to the building.**  
  Kabir tries it. The paper figures reach the building more easily, but the bus now blocks the narrow turn. He moves the stop back and says he will think about it.

- **Leave them to work.**  
  Deepa asks another question, and Kabir returns to the model with a new idea. The conversation continues without Candy needing to become part of it.

Kabir moves the bus stop to a small open space beside the road. It is not where he first imagined it, but he says it works for now. Deepa does not praise the model as finished. She asks what he wants to add next.

**KABIR:** Maybe a bridge. But not today.

Deepa accepts that. She says he can leave the pieces where they are as long as they are not in the way of the people using the room. Kabir gathers the loose scraps into a box but leaves the model itself on the floor.

I ask whether the model is meant to look like the real town.

**KABIR:** A little. But I can change things.

Deepa says that is the point of making a model. It can borrow ideas from a real place without having to copy every part of it. Kabir's town can have a bridge where he wants one, a road that turns differently and an open patch that belongs to nobody in particular.

The scene ends with Kabir deciding what he wants to build next, not with an adult approving his layout. If the player takes this route instead of C2-28's morning green-path segment, the afternoon review remains available and can include a neutral note that the residents have heard a child's perspective on keeping an open patch useful. It must not claim Kabir's model proves anything about the real square.

**Continuity and consequence:** This is an alternative Sunday-morning household scene, not an extra mandatory stop. Deepa and Kabir are both scheduled at the Shetty home. Kabir remains the author of his model; Deepa's role is to ask questions and give him room to explain. The scene may set a light Kabir/Deepa memory, but it cannot determine the residents' bench decision or turn the model into a design tool for the square.



## Current master-script selected-path reference — 28 December 2026

This document remains source material; `docs/CHAPTER-2-SCRIPT.md` is the current master screenplay. The latest parser of the master script returns 40,710 shortest / 41,016 representative / 41,252 longest words across all 39 designated mainline units, selecting one non-menu dialogue variation from each of 28 variation blocks, one option at each of seven major choices and one attended callback per state. It excludes optional scenes, first-meeting recoveries, author notes and everyday-activity outcomes. The count is a full scheduled-mainline selected path, not measured playtime or a guarantee of a normal route. Do not treat the older 45,849 full-section inventory in this draft as a player-facing route count.


## Current master-script route-count checkpoint — 28 December 2026

The older 40,710 / 41,016 / 41,252 figures in this planning document are superseded by the reproducible parser on the current master screenplay. Exact-head Verify #2614 reported **54,793 shortest / 54,831 representative / 54,916 longest** player-facing words under full-attendance/full-cast selected-path assumptions, including the C2-37 Tara and C2-24 child-led square expansions. These are not typical-playthrough totals or measured runtime. The shortest route remains 17,207 words below the 72,000-word lower target. The later C2-54 Kavya craft expansion is not yet included; Verify #2619 is pending on screenplay commit `dc3ba7732e9d9946c4c355a708eff513c6243d88`.


## Current master-script route-count checkpoint — 28 December 2026 (after C2-48 consolidation)

The earlier checkpoint above is superseded by a fresh selected-path recount against the current master screenplay. The current totals are **55,375 shortest / 55,413 representative / 55,498 longest words** across 40 required mainline entries and seven major choices. C2-28 afternoon only is counted; C2-41 and C2-63, first-meeting recoveries, author/continuity notes and everyday-activity outcomes are excluded. The count includes the C2-62 family midpoint and the consolidated C2-48 rehearsal scene.

This assumes full attendance and full cast availability at C2-01/C2-12. It is a selected-path script estimate, not a mandatory/typical route or measured runtime. The 72,000-word minimum remains 16,625 words above the shortest path. No five-to-six-hour duration claim is supported.


## Chapter Two continuity and choice-payoff pass — 28 December 2026

The full screenplay audit added conditional first-meeting recovery to C2-20 (Kabir, plus Kiran if C2-44 was missed), C2-42 (Deepa), C2-44 (Kiran) and C2-45 (the unfamiliar Nayak parent or parents). Existing acquaintance records are reused; no new route flag or romance route is created. The route parser excludes the full conditional recovery paragraphs from its selected-path estimate.

Choice payoff was strengthened without adding prompts: C2-43's selected wording emphasis carries into C2-22; C2-28's selected Sunday-review outcome carries into C2-14; C2-47's selected third-print outcome carries into C2-14. Each callback is selected by the matching choice index and is omitted if the originating scene was missed. The seven major choices remain the Chapter Two limit.

C2-48 was consolidated to remove repeated rehearsal explanation while preserving Tara's independent decision and C2-37 payoff. C2-42 received no further story expansion; only its missed-first-meeting recovery was added. No new NPC, location, schedule, task, system or Candy responsibility was introduced.


## Verified route-count checkpoint after continuity audit — 28 December 2026

The current route counter passed Verify game run **#2681** on screenplay/parser commit `2f4a831ea95f8ed1fd7352cd915cd1b4f8c7523e`. Exact selected-path output: **55,461 shortest / 55,516 representative / 55,600 longest** across 40 required mainline entries and seven major choices. This includes the C2-62 midpoint, consolidated C2-48, and attended-only C2-28/C2-43/C2-47 callbacks. It excludes C2-41/C2-63, full first-meeting recovery paragraphs, author/continuity notes and everyday-activity outcomes. Full attendance/full cast are assumed; the shortest path is 16,539 words below the 72,000-word lower target. This is not measured playtime.


## Kabir first-meeting distinction — 28 December 2026

C2-07 / `c2-kabir-bridge` is not Kabir's first meeting; it is a later optional week-three callback. If the earlier Saturday-afternoon first meeting is missed, required C2-20 supplies the introduction. The optional C2-07 callback must not suppress C2-12's Saturday 27 June afternoon review.


## C2-60 household progression — 28 December 2026

Deepa is scheduled at Shetty home on Saturday morning with Isha. C2-60 now includes a brief mother-daughter exchange in which Deepa gives a non-designer first impression of Isha's independent coursework and leaves the final decision to Isha. The unnamed classmate preview message was replaced by this existing household relationship. C2-60 also supplies Deepa's first-meeting recovery if C2-42 was missed, using the existing `met-deepa-shetty` memory. No new NPC, choice, flag, deadline or academic outcome was added.


## Chapter Two continuity and local-voice pass — 28 December 2026

- Corrected the C2-46 scene-index label and C2-51 continuity note: C2-46 is Ananya's client-room follow-up and personal exchange with Candy, not a shared-square drawing or resident-trial scene. The chronological progression is C2-51 to C2-46.
- Grounded Deepa's established school-administrator role in C2-42. The student drawings originate in a teacher-led classroom exercise and reach her through the school office; she checks permission before any use outside class. The drawings remain prompts for questions, not a public survey or vote.
- Added a light, situational Kannada-English code-switching pass across the fourteen-day chapter in line with the current voice guide. Phrases are character-specific and conversational, not a fixed quota or repeated catchphrase.
- C2-60 now includes a brief message between Isha and Tara about their separate creative work. It shows their existing friendship without making them collaborators, adding a shared project or introducing romance. Isha retains ownership of her coursework.
- The seven major choices and existing route/presence/knowledge gates remain unchanged. No new NPC, location, schedule, task, system, persistent route flag or Candy responsibility was added.


## Latest Chapter Two selected-path recount — 28 December 2026

Verify game run **#2770** passed on PR head `cb858ee2083dc9a4aab7bdcedbdece762091ad8e`: story/relationship validation, **703/703 tests**, TypeScript and Vite production build passed. The corrected route counter reports **55,757 shortest / 55,811 representative / 55,918 longest player-facing words** across 40 required mainline entries and seven major choices. A separate hand-written recount independently matched all three totals. The counter jointly matches C2-01/C2-12, C2-12/C2-14, C2-28/C2-14, C2-43/C2-22, C2-47/C2-14 and C2-58/C2-26 choice/callback paths; C2-60 is independent. It assumes all three eligible residents are known/present at C2-01/C2-12, so Ananya leads both, and includes one C2-57 prologue-motivation callback when its flag exists. It excludes C2-04/C2-13/C2-41/C2-63, C2-28 morning, the C2-12 author-facing household-memory catalogue, first-meeting recovery alternatives, author/continuity notes and non-player-facing branch labels. The parser audit confirms **14 first-meeting recovery blocks / 795 author-only words** and **one household-memory catalogue / 40 author-only words** excluded. The representative figure is the lower median-length branch per matched choice group, not a typical route. The shortest path remains **16,243 words below** the 72,000-word minimum.

The raw screenplay file contains **82,478 words across 42 top-level C2 sections**, including all branches, optional material and author-facing text; it is not a route count. The latest narrative pass corrected C2-46's client-room continuity, grounded Deepa's school-administrator role in C2-42, added situational Kannada-English code-switching across the chapter, and showed Isha and Tara's established friendship in C2-60. The seven major choices, existing route gates and resident ownership remain unchanged. Chapter Two is still the only active chapter; do not start Chapter Three.


## Current selected-path recount and editorial batch — 28 December 2026

Verify game **#2943 passed** on screenplay commit `47808a7d1569e791ea1b930387e690ed910d776e`: story/relationship validation passed, **732/732 tests passed**, TypeScript checking and Vite production build succeeded. The route parser reports **52,859 shortest / 52,920 representative / 53,047 longest** player-facing words across 40 required entries and seven major choices. It excludes 15 first-meeting recovery blocks / 866 author-only words, one household-memory catalogue / 40 words and the C2-22 presence fallback / 340 words; optional C2-41/C2-63 and author/continuity material are not in the selected route. Full-attendance/full-cast assumptions apply; the representative figure is the lower median branch per matched choice group. This is a selected-path text estimate, not a typical playthrough or measured runtime. At 240 WPM the shortest estimate is about **3 h 40 min**, still **19,141 words below** the 72,000-word lower target. The 5–6-hour target remains unmet.

The verified editorial batch removed **3,810 characters** of repeated narration/explanation across C2-29 (1,047), C2-25 (1,240), C2-46 (729) and C2-52 (794), preserving each scene's distinct action and character progression. C2-63 is now correctly unscheduled: every remaining Monday/Wednesday/Friday Meera-home evening is occupied by a required mainline scene. It remains optional, screenplay-only and excluded from the route count.

The subsequent C2-63 no-slot correction is on screenplay commit `1f8bad82388f56cb712ba92d4bf13b42f6ee4941` and route-matrix commit `7f918f0da0ff5226e1834985de406c942a63b545`. Verify game **#2947** is running on the later handoff head `a566813002593e05f4a5a6d55d14854ebb39c05c`; do not claim that latest exact-head pass until it completes. The route count above is from #2943 before the optional-only C2-63 schedule wording correction; that correction is excluded from route totals.


## Chronological editorial checkpoint — 28 December 2026

- C2-23 and C2-24 received a 2,340-character repetition/continuity polish. Preserved the rainy route observation and drainage uncertainty; the children's game, disagreement and smaller child's walking-pace participation. No route structure, choices, cast, schedules, flags or systems changed.
- Six-scene repetition consolidation total is now **6,150 characters** (C2-29, C2-25, C2-46, C2-52, C2-23 and C2-24). Latest screenplay commit: `f1cdd8d9e06c22479b97ede677f4b300f5afef85`. Exact-head verification and route recount pending.


## Chronological editorial checkpoint — C2-26 — 28 December 2026

- C2-26 tightened by 994 characters, consolidating repeated hosting/routine reflections while preserving Rohan's route callbacks, the shared game beats, Candy's mobile-game reflection and the low-pressure invitation.
- Seven-scene repetition consolidation total: **7,144 characters**. Latest screenplay commit: `4816d6abf2121f82cec4d2015d71a338ef35da53`; exact-head verification and route recount pending.


## Chronological editorial checkpoint — C2-36 / C2-37 — 28 December 2026

- C2-36 tightened by 1,641 characters, retaining Candy's lived sit/stand/bag test and his boundary against becoming the trial's reporter.
- C2-37 tightened by 650 characters, retaining Tara's specific rehearsal experiment, both C2-48 callback paths, and her ownership of the next rehearsal.
- Nine-scene repetition consolidation total: **9,435 characters**. Latest screenplay commit: `5cce8343d96d027f8126507f2e37eafbe029c5c8`; exact-head verification and route recount pending.


## Latest route-bearing verification — 28 December 2026

- Verify game **#2962 passed** on commit `ebf2bee28fee0b5dbecc5db9e26ce1da5d23ede6`, including screenplay head `e9b188236c4b956740addaaf0622f4608d27cd54`: **736/736 tests**, story/relationship validation, TypeScript and Vite build passed.
- Route parser: **51,823 / 51,884 / 52,011** shortest/representative/longest across 40 required entries and seven major choices. Excludes 15 first-meeting recovery blocks / 866 words, one household-memory catalogue / 40 words, C2-22 presence fallback / 340 words, optional C2-41/C2-63 and author/continuity material. Selected-path estimate, not measured playtime. Shortest remains 20,177 words below the 72,000-word lower target.
- Eleven-scene repetition consolidation: **12,117 characters**. Chapter Three remains untouched.


## Next mainline expansion phase — after C2-14 closing audit — 28 December 2026

The C2-14 close has now received a repetition/continuity pass. The next task is not to inflate every scene uniformly. The current verified selected-path baseline before the C2-14 trim was 51,823 / 51,884 / 52,011 words; the 72,000-word shortest-path floor remains unmet. Recount after the new edit before treating any number as current.

### Expansion principles

- Add only player-facing material that changes a relationship, reveals a new facet of an established character, advances an existing independent arc, or gives a meaningful lived experience of the town.
- Prefer new action and interaction over additional narrator summaries. Do not repeat the shared-square debate, the same professional-boundary explanation, or the same "not a finished decision" caveat.
- Keep the existing 40 required screenplay entries, seven major choices, scene windows, acquaintance/presence gates and callback rules intact unless a continuity audit proves a correction is necessary.
- Do not add NPCs, locations, schedule periods, tasks, chores, systems, new romance routes or new major choices to solve the length gap. Optional C2-41/C2-63 remain excluded from the shortest-route target.
- For each expanded scene, make the new material survive the shortest selected path. Do not count mutually exclusive alternatives twice or rely on optional attendance to reach the target.
- Keep route branches comparably substantial where possible; a long preferred branch must not conceal a much shorter valid branch.
- Keep all adult-romance content within already established adult routes and their approved chronology. Chapter Two's current Deepa/Kavitha scenes remain non-romantic; no intimacy is to be inserted into household/family scenes.

### Candidate expansion order

1. **C2-48 / C2-37 — Tara's rehearsal arc:** add a distinct practical rehearsal problem and a clearer emotional progression from private perfectionism to asking the group one useful question. Do not repeat the existing two-recording discussion or decide the group's final arrangement for them.
2. **C2-53 — Devika outside work:** deepen her personal evening and dry humour through a new, concrete interaction that is not another legal-boundary explanation. Keep Candy a guest, not a confidant-by-default, adviser or caretaker.
3. **C2-59 / C2-61 — Meera's three separate work modes:** clarify the difference between commissioned work, shared-space documentation and her personal photo essay through distinct actions, not another consent lecture or repeated client-scope explanation. Preserve her ownership of the photographs and the right to leave the essay unfinished.
4. **C2-51 / C2-46 — Ananya's design progression:** add a concrete client-use test or consequence that moves beyond the already established chair/route/lamp diagnosis. Keep her family responsibilities and professional boundaries present without turning Candy into a client or assistant.
5. **C2-26 / C2-58 — Rohan's friendship:** enrich the shared activity with a specific reciprocal moment and show his independent interests without creating a recurring game-night obligation or a new group event.
6. **C2-55 / C2-62 / C2-32 — Ajja, Ajji and family life:** add ordinary, character-specific moments that show their lives continuing independently; avoid turning Ajja into a source of polished maxims or repeating the existing travel-memory and gravity exchanges.
7. **C2-42 / C2-45 / C2-60 — Shetty and Nayak household depth:** use Deepa's school-administrator perspective, Kavitha's teaching and Sandeep's work only where a fresh, concrete detail advances their own lives. Keep Isha and Tara friendship-only and Kabir age-appropriate.
8. **C2-16 / C2-52 / C2-54 / C2-56 — town texture:** add distinct lived encounters only where a scene currently needs a missing interaction; do not add more generic customer exchanges or repeat shopkeeper hospitality.

This is an editorial sequence, not a word quota per scene. Each candidate must pass a duplication check against the full master screenplay before prose is added. Recount the shortest route after each coherent batch. If the shortest path remains below target, continue only where a real character/story gap remains; never pad to a number.

### Immediate next scene

C2-48 was compared line by line with C2-37. Both already use the longer/shorter transition test and Tara's decision to stop revising alone; adding another private rehearsal explanation would repeat the established progression. Defer C2-48 unless a genuinely new group or personal beat is found.

C2-53 is the first expansion in this phase. A short personal-reading beat has been added after Devika closes her work for the night. It is intentionally modest: the next expansion should add a different kind of interaction, not another explanation of her professional boundaries. Continue with C2-59/C2-61 and C2-51/C2-46 only after checking their current full text for duplication. No Chapter Three or systems work begins during this phase.


### Completed expansion beats in this phase

- **C2-53:** Added Devika's paperback/reading exchange after she closes the client work. It gives her a private evening detail and dry humour without repeating the legal-boundary material.
- **C2-26:** Added Rohan's brief exploration of a slower solo game he already owns. The beat shows his independent taste and comfort with optional discovery, distinct from the shared group-game rounds and hosting thread.

Both additions are player-facing mainline prose and are intended to count on the selected path. Their exact parser contribution is pending; do not estimate it from raw word counts.

- **C2-48:** Added a short personal music beat after Tara frames her rehearsal question. It shows why she enjoys playing with the group and gives the scene a positive note distinct from C2-37's later report of what the group actually tested. The transition mechanics and next-rehearsal ownership remain unchanged.


## Updated route-length checkpoint after first expansion beats — 28 December 2026

The last verified parser baseline was 51,823 / 51,884 / 52,011. C2-14, C2-53, C2-26 and C2-48 then received common-prose edits only; no branch selection or route gate changed. Applying the parser's exact Unicode token pattern to those text deltas gives **52,581 shortest / 52,642 representative / 52,769 longest**, a net increase of 758 words. At 240 WPM, the shortest estimate is about 3 h 39 min, still 19,419 words below the 72,000-word lower target. This is an arithmetic update from the verified baseline, not a full exact-head workflow run or measured runtime.


## Second expansion audit — Meera and Ananya work scenes — 28 December 2026

A full-scene comparison was completed for C2-59, C2-61, C2-51 and C2-46 before adding more prose.

- **C2-59 — Meera's commissioned work:** already has a concrete client scope change, Meera's written separation of the agreed delivery from the extra request, the client's acceptance, and her distinction between commissioned work and personal photographs. A further explanation of scope, estimates, editing time or the personal essay would repeat material already present. No expansion added.
- **C2-61 — Meera's personal monsoon essay:** already establishes the project as self-directed, develops the sequence through the road, shelter, shutters and drying chairs, uses the gap as a deliberate pause, and leaves the title and final selection open. Further talk about not needing a client, not forcing a finished project, or keeping the photographs private would repeat the scene's existing beats. No expansion added.
- **C2-51 — Ananya's client brief:** already moves from the client's vague description to specific use-pattern questions, sample-card uncertainty, the chair route and the decision to observe the room at the family's actual busy hour. A second explanation of diagnosing a room or avoiding unnecessary purchases would repeat the established point. No expansion added.
- **C2-46 — Ananya's client follow-through and personal exchange:** already shows the client's independent chair adjustment, the remaining lighting question, Ananya's refusal to declare the project finished, and a separate conversation about Candy's own room. Another furniture test or another explanation of client ownership would duplicate the existing progression. No expansion added.

This is a deliberate **defer**, not a claim that the four scenes are complete in every editorial respect. They currently contain enough distinct action and character progression that the next words should not be added there merely to increase the route count. The next candidate must contribute a new relationship beat, personal choice or lived interaction not already represented in these scenes. No branch, route, choice, schedule, flag, cast member or system changed in this audit.


## C2-46 — Ananya's family life enters the room — 28 December 2026

After the full-scene audit, C2-46 received one distinct domestic beat rather than another client-design explanation. During the existing phone call, one of Ananya's children asks about the paper-bridge school project. Ananya tells them to leave it where it is until she gets home, jokes that yesterday it was a waterfall and today it has become structural engineering, and ends the call. This uses the already established children's science-model thread without naming or adding a character.

The beat gives Ananya a glimpse of her family life in the middle of a professional visit and lets her humour appear outside client work. It does not turn Candy into a helper, introduce a romantic milestone, add a choice or flag, or change her household schedule. The scene's client outcome and personal-room exchange remain intact.

Screenplay commit: `c5724f8a8d74785e01ff26d33332f8f97bd89ce6`. Exact-head parser and CI verification are pending; no updated route count is claimed.


## C2-29 — Candy's own evening — 28 December 2026

C2-29 now continues briefly after Candy leaves the square. At home he opens his laptop to look up a question about low-light phone cameras, follows the explanation into sensor size, exposure and image processing, then realises more time has passed than he intended. The beat reflects the established Candy canon: technology/science curiosity, computer use and the tendency to follow an interesting question without turning it into a task or productivity goal.

This is a new player-facing character beat, not another square observation. It gives Candy a small piece of ordinary life alongside the residents' arcs and makes his later C2-46 remark about moving his laptop between desk and bed feel more grounded. No new activity system, task, flag, schedule or choice is introduced.

Screenplay commit: `d586f45d9fe455ea6e0788818d88575a8818100a`. The addition is +114 parser-token words. Combined with the C2-46 Ananya family beat (+81), the arithmetic selected-path estimate from the previous +758 baseline becomes **52,776 / 52,837 / 52,964** shortest/representative/longest. This is not a fresh parser run or measured runtime; exact-head verification remains pending.


## C2-46 attendance-gate correction — 28 December 2026

A full continuity check found that the C2-14 closing prose already phrased the client-room memory conditionally, but the screenplay did not explicitly label it as an attendance-gated callback. Added an author-facing gate immediately above the callback paragraph and updated the route-count script to exclude the gate text while retaining the callback in the full-attendance route. This preserves the existing C2-46 → C2-14 memory only for players who attended the client-room follow-up.

The route matrix now also records C2-46's brief offscreen family call about one child's school model, in addition to the client-room follow-through and Candy's personal-room exchange. The client-room arc remains distinct from the shared-square design work in C2-19. No new character, choice, flag, schedule, task, system or romance milestone was added.


## C2-29 cast/location note — 28 December 2026

The square observation remains Candy-only; Ajji appears in the return-home coda at the grandparents' home. The screenplay metadata and route matrix now make that distinction explicit. A test guards the two-part cast/location description.


## C2-16 editorial pass — 28 December 2026

Basavaraj's Tuesday-morning scene was consolidated to avoid repeatedly explaining that route choice depends on the passenger's actual needs. Both customer examples remain because they show different constraints; Candy's own directions exercise and the optional receipt sketch remain the scene's personal progression. No route gate or destination dependency was added. Exact-head verification and route recount are pending.


## C2-20 editorial consolidation — 28 December 2026

C2-20 was tightened by removing repeated demonstrations of the same bus-turn problem and repeated explanations of the open patch. The scene still has a clear child-led progression: test the bend, consider the pedestrian, protect both uses, distinguish a deliberately blank space from an unfinished road, and leave a possible building unattached. Kiran remains a question-asking adult, not a co-designer. No route or runtime contract changed. Exact-head verification and route recount are pending.


## C2-26 final transition trim — 28 December 2026

Removed a back-to-back duplicate saying the evening would not become another group-night plan. The preceding sentence already establishes that boundary. The personal solo-game beat and Candy's gaming reflection remain intact. No runtime contract changed; exact-head verification and route recount are pending.


## C2-22 notice-design consolidation — 28 December 2026

The Isha-present route was tightened by removing repeated explanations of the notice's legibility and undecided contact route. The scene retains a concrete sequence: diagnose from the reader's position, identify the route line and blank contact box, revise the page, compare two print sizes and choose the larger version for the trial. Isha's authorship and the Candy-only fallback remain intact. No new public communication process or duty is implied. Exact-head verification and route recount remain pending.


## C2-55 lake-walk consolidation — 28 December 2026

C2-55 was tightened to reduce repeated explanations of Ajja's casual familiarity with other walkers and his independence from scheduled companionship. The scene retains the woman he knows through repeated encounters, their natural conversation, the uneven-path observation boundary, the bird/water pause and Candy's optional companionship. No new obligation, recurring meeting or route gate was added. Exact-head verification and route recount remain pending.


## C2-49 / C2-22 design progression — 28 December 2026

C2-49 was tightened to establish Isha's prototype thinking without duplicating C2-22's later real-notice test. It retains the three information blocks, the *Still being decided* hierarchy experiment, her ownership boundary, Candy's unprimed-reader feedback and the doorway test. C2-22 remains the practical application using the residents' actual wording. No design assignment or public-notice authority is created. Exact-head verification and route recount remain pending.


## C2-44 — Kiran's professional boundary consolidation — 28 December 2026

C2-44 was compared with its later payoff in C2-21. The original scene repeatedly explained that an observation is not an inspection, that a photograph cannot establish a cause, and that a neighbour must not become an informal inspector. The revision removes those repeated formulations while keeping the distinct actions and progression: Kiran's site-plan example, the water-direction arrow, the client's repeated request for reassurance, his deletion of an unsupported “probably” answer, the precise reply he sends, and Candy's own boundary about not having observed anything confidently at the square. C2-21 remains the later applied example involving the paving concern. No new route or responsibility was introduced.


## C2-19 — Ananya's two-view drawing and lived-use test — 28 December 2026

C2-19 was consolidated after a full read. The earlier version explained several times that a drawing cannot settle a real-use question and that the trial should not be staged. The revised scene retains the actual progression: Ananya's lived-in family table and shifting weekend plan; the two approach views and their different first impressions; her stated preference and shade trade-off; a distinct client-room analogy; the tracing-paper movement test; the two practical questions; and her instruction not to ask residents to repeat movements for the drawing. Her recommendation remains clearly hers, the residents retain the decision, and Candy is not made its courier or defender. The absent/unknown Ananya fallback remains intact. No new route or responsibility was added.


## C2-61 — Meera's personal photo essay consolidation — 28 December 2026

The second expansion audit found C2-61's personal project progression already distinct from the shared-square record and freelance work. A later close read identified repeated sequence reshuffling and repeated assurances that the project had no client, deadline or public obligation. Removed 866 characters while preserving the actual progression: the town-after-rain subject, the different kinds of waiting in two prints, the loose sequence, a photograph deliberately kept aside, the non-chronological/no-causation boundary, Candy's observation that a gap can be intentional, and Meera's decision to keep looking without promising a finished product. Meera retains authorship; Candy does not choose the images, title or sequence. No new route or responsibility.


## Exact selected-path recount and companion-candidate audit — 28 December 2026

The repository's committed `scripts/count-chapter-two-route.mjs` was executed against the exact current master screenplay at branch head `454957d21cb41a22c33c985a9c54394478bad4a6`. The parser blob was `1a0c98f28079fd69c97838475079480ca1067690`; the screenplay blob was `7de9b46a4c8c487ea4b6e72009f8a28559fedfb3`.

- **49,239 shortest / 49,300 representative / 49,427 longest** player-facing words across 40 required screenplay entries and seven major choices.
- The shortest path is **22,761 words below** the 72,000-word lower target (about 3 h 25 min at 240 WPM). This is a selected-path screenplay estimate under full-attendance/full-cast assumptions, not measured runtime or proof of runtime integration.
- The parser selects matched branches and callbacks for C2-01/C2-12, C2-28/C2-14, C2-43/C2-22, C2-47/C2-14 and C2-58/C2-26; it selects one branch at C2-60. It assumes Ananya is the lead at C2-01/C2-12, all 40 required scenes are attended, and the C2-22 Isha-present route is used. It excludes 15 first-meeting recovery blocks / 865 words, one C2-12 household-memory catalogue / 40 words, the C2-22 Candy-only fallback / 340 words, optional C2-04/C2-13/C2-41/C2-63, C2-28 morning, and author/continuity text.
- The older arithmetic estimates are superseded. No GitHub Actions run is associated with the screenplay head for push or pull_request; no CI/build/test claim is made for this recount.

A companion-material audit found no candidate safe to promote as a new mandatory encounter without repeating existing beats or inventing a schedule/route dependency:

- **C2-M01–M05:** retain the recorded dispositions. M01 lacks a valid five-resident window and overlaps C2-28/C2-14; M02/M03 repeat C2-29/C2-28; M04 repeats C2-22/Devika's wording; M05 adds an ungrounded exception procedure.
- **C2-W01–W05 (eighth-pass):** W01 repeats the rain/route and professional-boundary material in C2-23/C2-21; W02 repeats the bench adjustment and close in C2-28/C2-14; W03 repeats Deepa/Ajji planting material in C2-42/C2-04; W04 repeats Devika's agreement/work-boundary material in C2-43/C2-53; W05 has no established shared Rohan/Tara window and restates the different-hours square premise.
- **C2-N01–N05 (ninth-pass):** N01 duplicates the notice wording arc; N02 is already selectively represented by the C2-49/C2-47 design connection; N03 has no confirmed Kiran/Rohan shared window; N04 duplicates the optional C2-41 Deepa/Kabir model conversation; N05 duplicates C2-32's household disagreement.
- **C2-V01–V05 (seventh-pass):** V01 repeats the square-use progression; V02 repeats Isha's notice/design progression; V03 repeats the observation/commitment boundary; V04 overlaps Kabir's model and Rohan's existing arc; V05 repeats the C2-12/C2-14 closing reflection.

The full reread of C2-15, C2-17, C2-37 and C2-53 also found their existing character progression distinct and sufficient for their current purpose; no prose was added. This closes the current companion-candidate audit, not the duration target. Continue searching for genuinely new character decisions, relationships or consequences rather than promoting duplicate material or padding scenes.


## Three-week chronology map reconciliation — 29 December 2026

Superseded 29 December chronology note: C2-57 is Tuesday 23 June and the V1 chapter closes after Sunday 28 June, with C2-14 on Monday 29 June. The scene itself was correct; the map was not. There is no C2-57/C2-67 collision: C2-67 remains Sunday 21 June evening for Lake Lights Evening.

The current map includes C2-65 (20 June morning), C2-67 (21 June evening), all remaining C2-64 and C2-66 through C2-84 entries within the two-week window, C2-57 on 23 June evening, and C2-14 after C2-84 on 29 June. The obsolete C2-14 first-draft outline is explicitly labelled historical and superseded. The old 16-scene expansion paragraph now points to the current 61-entry screenplay and distinguishes screenplay content from runtime triggers.

Added regression coverage: Chapter Two playable-order map matches the full three-week screenplay chronology. The exact committed route-counter source was executed in isolated V8 against screenplay blob 895ce096ad84ffd39c3c50aa0736bcdcd02b97a5 and parser blob 4d1823751fe5b95c40c0681098b1a6af5009aa7e: 72,233 shortest / 72,284 representative / 72,435 longest across 61 required entries and seven major choices. This is a full-attendance/full-cast selected-path editorial estimate, not measured playtime or proof of runtime integration. Exclusions: 24 first-meeting recovery blocks / 1,393 words, one household-memory catalogue / 40 words, and the C2-22 Candy-only fallback / 340 words; optional C2-04/C2-13/C2-41/C2-63, C2-28 morning and author/continuity text are excluded.

The new regression test has been added but the Node test runner, story/relationship validation, TypeScript check, Vite build and GitHub Actions have not been run on the current head. No timed playthrough is claimed. Chapter Two only; no runtime/system changes, Chapter Three, Mira systems review, merge/rebase or APK work.


## C2-57 date-relative dialogue correction — 29 December 2026

After reconciling the playable-order map, a second stale detail became visible: Nandini's line still said Candy had been there "nearly two weeks", although C2-57 is Tuesday 30 June and the chapter begins Monday 15 June. Changed it to "just over two weeks" and added a regression assertion. Exact-source route parser rerun against screenplay blob 56dbd3837809f14bca5ebc06e003455518d99f6e and parser blob 4d1823751fe5b95c40c0681098b1a6af5009aa7e: **72,234 shortest / 72,285 representative / 72,436 longest**. The one-word increase is the only player-facing route-count delta from the previous exact-source run. Isolated V8 execution only; Node tests, story validation, typecheck, build, CI and timed playthrough remain unrun.


## Third-week schedule and priority reconciliation — 29 December 2026

A follow-up audit against the live Chapter Two character-event windows found several third-week screenplay scenes assigned to occupied or unavailable periods. The screenplay now respects the established schedules and priorities:
- C2-69 is Tuesday 30 June night at Nayak home, after Tara's Tuesday-evening café window and outside her Monday/Wednesday/Thursday-afternoon Chapter Two message windows. C2-57 remains Tuesday evening, so the two do not collide.
- C2-83 is Wednesday 24 June evening at Meera's home, within her Monday/Wednesday/Friday-evening home window. It is gated on the existing `met-meera` and `c2-meera-photo-essay-complete` flags; if the first-meeting/photo-essay event is pending, that event takes priority and C2-83 plus its closing callback are omitted.
- C2-68 remains Saturday 27 June afternoon, after Isha's existing Saturday-morning print-test window; its first-meeting recovery is retained.
- C2-75 is scheduled Monday 22 June morning, clear of Ajja's Thursday-morning home event. C2-82 is scheduled Sunday 28 June night, after Ajji's existing Sunday-evening home event.
- C2-80 moves to Monday 29 June evening, within Kiran's Monday/Wednesday/Friday home window, and is available only after the existing `c2-kiran-repair-complete` event. If that higher-priority event remains pending, it runs first and C2-80 plus its closing callback are omitted.
- C2-64 moves to Wednesday 1 July night; C2-72 moves to Thursday 2 July evening; C2-77 remains Thursday afternoon; C2-81 and C2-78 remain Friday morning/afternoon; C2-70/C2-68/C2-73 occupy Saturday morning/afternoon/evening; C2-79/C2-71/C2-82 occupy Sunday morning/afternoon/night.

The route-counter author-note filter now excludes every `**Continuity...:**` heading, including the newly used `Continuity and availability` label. Before this fix, those author-only gates were incorrectly counted as player-facing prose. Exact-source parser rerun in isolated V8 against screenplay blob `b40eca548e07b8f1ae62fc39240796b841e682a6` and parser blob `7015a35831fe7a62a896585996c822946033cf78`: **72,234 shortest / 72,285 representative / 72,436 longest** across 61 required entries and seven major choices. The 21 third-week windows match their scene headers; all 21 have attendance-gated C2-14 callbacks. This remains a full-attendance selected-path estimate, not measured playtime or proof of runtime integration.

Regression tests now cover the corrected chronology, date-relative family dialogue, third-week availability gates and continuity-heading exclusions. They have been added but not run with Node. No GitHub Actions runs exist for the current head; story validation, typecheck, build and timed playthrough remain unverified. Chapter Two only; no runtime/system edits, Chapter Three, Mira systems review, merge/rebase or APK work.


## C2-77 acquaintance gate — 29 December 2026

The final third-week first-meeting pass found that C2-77 was a private Ananya home visit without an explicit acquaintance prerequisite. Added the existing `met-ananya` gate: if Candy has not met her, her established first-meeting recovery keeps priority and C2-77 plus its C2-14 callback are omitted. If he has met her but missed C2-46, the existing two-line paper-bridge context recovery remains available. No new flag or introduction was added.

Exact-source route parser rerun after this author-only continuity change remains **72,234 / 72,285 / 72,436** across 61 required entries. Isolated V8 only; Node test runner, GitHub CI, typecheck, build, story validation and timed playthrough remain unrun.


## Exact route recount and callback-gate verification — 29 December 2026

The committed route counter was executed in isolated V8 against the current screenplay blob `32fdb9b9626cab179e62f8bb899a44f9d1e830f5` and parser blob `7015a35831fe7a62a896585996c822946033cf78` at source checkpoint `673bf33e2380d1c4f340a51411c5c62b3abc9a48`:

- **72,237 shortest / 72,288 representative / 72,439 longest** across 61 required entries and seven major choices. The shortest selected path clears the 72,000-word five-hour editorial floor by 237 words at 240 WPM. It remains a screenplay estimate, not measured playtime or proof that all entries are integrated into runtime.
- The 61 required entries are distinct from optional C2-41 and C2-63. All required entries have provisional windows, locations, cast and mainline roles, and all 61 appear in the playable-order map.
- All 21 third-week scenes C2-64–C2-84 have one attendance-gated C2-14 callback. C2-64 independently gates each neighbour's presence; C2-71 supports two-resident, one-resident and no-resident outcomes; C2-79 does not force a partial or unacquainted neighbour gathering.
- Corrected C2-14's C2-46 client-room callback gate so it sits immediately above the memory paragraph. Updated regression extraction to identify exact level-two scene headings instead of relying on numeric scene order or matching historical subheadings. Stale expectations were aligned with current Nikhil, Ananya, resident-review and Ajji wording; no player-facing story prose was rewritten.
- A custom in-memory harness executed all 25 Chapter Two route-test assertion bodies against the exact source files: **25/25 passed**. The subprocess result in the first test was supplied from the independently executed parser. This is not an actual Node test-runner invocation; `npm test`, build, CI and timed playthrough remain unverified.

Continue the Chapter Two-only quality and route-accessibility pass. Do not begin Chapter Three or gameplay integration until Chapter Two passes its official verification gates.


## Public-place discovery continuity correction — 29 December 2026

The Chapter Two mainline now treats its own visits to existing public places as discovery, so optional first-discovery activities are not prerequisites for story access or later map access:

- C2-50/C2-65: existing `visited-market`.
- C2-52/C2-79: existing `visited-cafe` records location discovery; Nikhil's first introduction is gated by `cafe-talked-to-nikhil`, the actual conversation flag. A café visit alone does not imply Candy has met him.
- C2-54: existing `visited-bakery` plus `bakery-talked-to-kavya`; conditional introduction when the conversation flag is absent.
- C2-56: existing `visited-provision`.
- C2-76: existing `visited-pharmacy` records location discovery only. Sahana always introduces herself because the current game has no separate conversation handler or meeting flag.

These flags are already present in the game; no new flags or systems are added. Chapter One already sets `visited-tea-stall` through both tea-stall choices, so C2-74 inherits that existing continuity.

The author-only C2-79 greeting alternatives were removed from player-facing text. The exact route counter now returns **72,222 / 72,273 / 72,424** (shortest/representative/longest) across 61 required entries and seven major choices. This supersedes the previous 72,237 / 72,288 / 72,439 estimate, which included conditional author instructions in the count. The shortest path clears the 72,000-word editorial floor by 222 words at 240 WPM; it is not measured playtime.

Custom in-memory harness: **26/26** test assertion bodies passed. Official Node tests, GitHub Actions, build and timed playthrough remain outstanding. Continue Chapter Two-only story quality and route-accessibility review.


## C2-70 first-meeting data-model correction — 29 December 2026

C2-70 no longer instructs the game to set a nonexistent `met-kavitha-nayak` flag. Kavitha's first-meeting memory uses her existing `kavitha-nayak` resident-acquaintance record, matching C2-45's handling for the Nayak parents. No new persistent route flag is introduced. A regression assertion protects the rule.

The exact route count remains **72,222 shortest / 72,273 representative / 72,424 longest**. The custom in-memory Chapter Two assertion harness now passes **27/27**; this is not an actual Node test-runner invocation, CI run or build.


## Final business first-meeting state refinement — 29 December 2026

- The current `talkToNikhil` handler sets existing `cafe-talked-to-nikhil`. C2-52 and C2-79 use that flag for Nikhil's first introduction; `visited-cafe` remains a separate discovery flag. Both scenes set the discovery flag if absent and set the conversation flag after the interaction.
- No Sahana conversation handler/meeting flag exists in the current game. C2-76 always introduces her; `visited-pharmacy` only records discovery and does not suppress the introduction.
- Kavya uses existing `bakery-talked-to-kavya`. No new meeting flags are added.

Custom in-memory harness: **27/27**. Route estimate unchanged at **72,222 / 72,273 / 72,424**. Official Node test runner, CI and build remain outstanding.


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


## C2-60 / C2-71 / C2-79 attendance-path closure — 29 December 2026

- **C2-60:** Deepa's entrance, first-meeting recovery and feedback now occur only on the path where she is actually present. Isha's choice remains available whether Deepa is present or absent; the absent path does not claim Deepa saw or commented on the coursework.
- **C2-71:** The ending now has explicit group (two or more eligible residents), single-resident and Candy-only paths. The single-resident path has named dialogue for Ananya, Meera, Devika or Deepa; the no-resident path observes only the visible arrangement and does not claim Candy heard a decision. The C2-28 observation callback is restricted to resident-present paths, and the four C2-28 outcome descriptions state visible changes rather than unconditional group decisions.
- **C2-79:** The all-three-known-and-present gate now matches the player-facing exchange. If any one of Ananya, Meera or Devika is unknown or unavailable, the named-neighbour exchange is omitted; the café visit and Nikhil exchange remain. No partial or unacquainted gathering is implied.
- No new scene, major choice, resident, location, flag, schedule, system, romance milestone or Candy responsibility was added.
- Exact-head Verify game **#3284 passed** on `b2d56cda551c32d182cea53e351ceede3906484e`: story/relationship validation, **591/591 tests**, TypeScript checking and Vite production build all succeeded. The existing large-bundle warning is non-fatal.
- Exact route parser: **73,245 shortest / 73,305 representative / 73,440 longest** player-facing words across 61 required entries and seven major choices. These are full-attendance selected-path editorial estimates, not measured playtime.
- PR #283 remains open, draft and unmerged. No rebase, merge, gameplay integration, Chapter Three or APK work.


## Schedule/chronology regression gate — 29 December 2026

The route matrix's 63 dated rows were compared with each screenplay scene's own provisional-window/setting metadata and the 2026 calendar. All 63 rows match; all 61 required entries have matching scene dates and correct weekdays. Added an automated regression test for this comparison. Exact-head Verify game #3289 passed on `d4789c5bcab9a7eaffa162b1faa6518bf4790433` with **593/593 tests**, story/relationship validation, TypeScript and production build. No schedule correction was required.


## C2-80 conditional availability audit — 29 December 2026

The full-attendance route model now records C2-80's existing prerequisite: `c2-kiran-repair-complete` must be set by the separate Kiran household event in an earlier valid Shetty-home window. If that event is still pending, it takes priority and C2-80 plus its C2-14 callback are omitted. The route matrix and parser assumptions now match the screenplay. Verify game #3291 passed on exact head `332c88d6b55d7ff8912d6bc67887c14fc264205a` with **594/594 tests** and a successful production build.


## Final full-attendance count and qualifications — 29 December 2026

The audited route count is **71,709 / 71,782 / 71,902** (shortest/representative/longest). It assumes all 61 required entries are attended, all eligible speakers are present on the C2-66/C2-71 group paths, relevant acquaintance flags are already set, C2-83 follows completion of C2-61, and C2-80 follows the separate Kiran household event. The shortest path is 291 words below the nominal 72,000-word floor (about 4 h 59 min at 240 WPM); no filler was added. Exact-head Verify #3298 passed with **596/596 tests** and a successful production build. This is an editorial word-count estimate, not measured playtime.


### C2-43 plant-watering / maintenance distinction — 30 December 2026

C2-43 now distinguishes the limited plant-watering sheet established in Chapter One from a general maintenance rota for the shared square. The plant sheet covers volunteered watering days only; it does not assign repairs or wider upkeep. The exception question concerns a possible future voluntary maintenance arrangement. The seven-choice structure and all route outcomes remain unchanged.


## C2-55 runtime connection — 30 December 2026

C2-55 now uses Wednesday 24 June afternoon at the lake. The original Friday slot collided with Ajja's existing Friday-afternoon lake-arc stage because the Chapter Two mainline resolver has priority over the grandparent arc. Wednesday preserves Ajja's established lake-walk schedule while leaving the Friday arc slot untouched. The runtime event is presence-gated, non-time-advancing, and uses the screenplay dialogue without adding a new player choice, relationship gain, task or recurring obligation.


## C2-55 runtime connection — 30 December 2026

C2-55 is connected at Wednesday 24 June afternoon, when Ajja is present at the lake on his established schedule. The original Friday afternoon slot was unsafe: getCharacterArcEvent resolves the Chapter Two mainline event before the grandparents' arc, so C2-55 would have hidden Ajja's existing Friday-afternoon arc stage. Moving C2-55 to Wednesday preserves that arc. The event is presence-gated, does not advance time, and adds no relationship effect or recurring obligation. C2-56 remains aligned to world week two, because the world calendar begins Monday 8 June and Chapter Two's Tuesday 16 June is world week two.


## C2-58 / C2-59 / C2-60 runtime completion — 30 December 2026

C2-58 now carries the complete shared conversation after each of its four mutually exclusive invitation choices, and it is gated on Rohan's scheduled presence. C2-60 is gated on Isha's scheduled presence; Deepa's existing Saturday-morning schedule supplies the established mother-daughter exchange and first-meeting recovery. C2-59 is connected at Wednesday 24 June morning through a dedicated Meera mainline event. It is resolved before the optional Meera photo-essay arc so the required freelance-scope scene cannot be hidden by an unfinished optional stage. Its only first-meeting effect is the existing met-meera memory; no client identity, fee, deadline or additional work obligation is invented. The connected-entry ledger is now 38 of 61, with 23 remaining; this is not a claim of full route verification or manual playability.


## C2-61 runtime connection — 30 December 2026

C2-61 now resolves as its own Wednesday 17 June evening visit at Meera's home, only after the existing met-meera flag is present. It carries the full personal monsoon photo-essay conversation from the screenplay and does not assume Candy attended C2-17; prior familiarity is enough. The dedicated event is resolved before the separate optional home photo-essay event, which remains available on a later home evening. C2-61 creates no new relationship effect, client task, publication obligation or additional player choice. The connected-entry ledger is now 39 of 61, with 22 remaining; no full-route or device-playthrough claim is made.


## C2-49 / C2-50 / C2-52 runtime connection — 30 December 2026

C2-49 is now explicitly non-time-advancing and regression-tested against Isha's Thursday-afternoon Shetty-home schedule. C2-50 is connected as Ajji's Tuesday-afternoon shared market outing, sets only the existing market-discovery flag if absent, and leaves Ajji's optional plant-exchange arc available after the mainline scene. C2-52 is connected at Corner Café on Wednesday afternoon, uses Nikhil's established schedule and conditionally sets only the existing café discovery/conversation flags. No extra shopping duty, purchase obligation, table ownership, customer roster or Nikhil-specific relationship system is created. The ledger now records 42 of 61 required entries connected, with 19 remaining.


## C2-67 runtime connection — 30 December 2026

C2-67 now resolves Sunday 21 June evening at the lake. The one-off schedule places Ajja and Ajji at the established Lake Lights Evening without adding a new festival mechanic or marking the separate festival activity complete. Conditional appearances for Meera, Kavitha/Sandeep and Rohan/Tara are omitted because their current schedules do not place them at the lake in that window. Ajji's optional fourth arc stage is deferred to Sunday evening from Week Three onward, when she is back at home; it remains intact and tested. The connected-entry ledger is now 43 of 61, with 18 remaining.


## C2-57 runtime connection — 30 December 2026

C2-57 has been repositioned to Tuesday 23 June evening, keeping it inside the approved 15–28 June chapter window. The dialogue now reflects a little over a week in town, rather than two weeks. Its motivation callback reads only the existing prologue flags (`stay-motivation-grandparents`, `stay-motivation-neighbourhood` or `stay-motivation-rhythm`); absent flags produce no inferred callback. The scene sets no optional family-call stage, creates no visit plan and does not assume Appa joins. The mainline call is prioritised before Ajji's separate optional home conversation, which remains available afterwards. The ledger now records 44 of 61 required entries connected, with 17 remaining.


## Two-week date reconciliation — 30 December 2026

The 61 required Chapter Two screenplay entries remain in scope; the date boundary is not extended. The 17 previously late-dated entries have been moved into the 15–28 June window, with C2-84 on Sunday 28 June night and C2-14 closing after the date changes to Monday 29 June. C2-57 remains Tuesday 23 June evening, C2-67 remains Sunday 21 June evening, and C2-78 is moved to Saturday 27 June afternoon. The remaining 17 entries still require runtime connection; this schedule correction does not count them as implemented.


## V1 two-week chronology correction — 30 December 2026

The prior third-week extension was not approved for Version 1 and is superseded. The canonical campaign window is Monday 15 June through Sunday 28 June 2026; C2-14 closes on Monday 29 June. The current screenplay and route matrix have been corrected to that boundary. C2-57 is Tuesday 23 June evening, with Nandini's line "just over a week"; C2-66 is Sunday 28 June afternoon; C2-75 and C2-80 remain Monday 22 June; C2-78 is Saturday 27 June afternoon; C2-84 is Sunday 28 June night. Historical expansion notes above must not be treated as current schedule or scope.


## C2-71 two-week follow-through correction — 30 December 2026

C2-71 remains Sunday 28 June evening, immediately after C2-66's first follow-through. Its role is now a brief resident check-in on the first ordinary use, not a review after another week. The temporary arrangement remains provisional, no permanent decision is made, and resident attendance remains gated. References to an additional week in older expansion notes are superseded.


## C2-64 and C2-68 runtime integration — 30 December 2026

C2-64 now plays as a non-time-consuming Wednesday-night scene at the grandparents' home, requiring Ajja and Ajji to be present. The current schedule has no named neighbours naturally outside on that night, so the runtime uses the Candy/Ajja/Ajji path and does not summon residents from their homes.

C2-68 now plays Thursday afternoon at Shetty home only when Isha is already known, her existing three-stage arc is complete and she is naturally present. It preserves the authored classmate-feedback sequence and leaves the composition decision with Isha. Both scenes add attendance-gated C2-14 callbacks; no new choice, schedule, character or gameplay system is introduced.


## C2-72 Appa call runtime integration — 30 December 2026

The one-time Thursday-evening call with Raghav is now available at the grandparents' home. It does not route through the Lakshmi/Nandini family-call handler, does not join C2-57 and makes no promise about a visit date. Attendance and missed-window flags protect the C2-14 callback without adding a recurring contact system.


## C2-70 Kavitha notebook runtime integration — 30 December 2026

The Saturday-morning field-notebook scene is now connected through the normal character-arc resolver and requires Kavitha's existing home presence. A missed first meeting is recovered through the existing `kavitha-nayak` familiarity record; if she is already known, no duplicate introduction is shown. No new acquaintance flag, collection mechanic or player task is added.


## C2-73 Nandini sample-lesson follow-up runtime integration — 30 December 2026

The full screenplay is connected as a Saturday-evening home story moment. It remains separate from the optional family-call arc, uses one continuation, consumes the evening, records a missed window after the evening closes, and supplies an attendance-only C2-14 callback. The course decision stays with Nandini; no task or enrolment is imposed on Candy.


## C2-74 Shankar tea-stall conversation runtime integration — 30 December 2026

The full C2-74 conversation is connected as a Tuesday-morning tea-stall story moment. It requires the existing Basavaraj and Shankar schedule records; Shankar's only schedule adjustment is a single-day exception for this date. The missed-C2-16 introduction is ordered before Basavaraj's ordinary greeting, while attended players receive no duplicate introduction. The scene is one-time, has no player task or new acquaintance system, and supplies an attendance-only C2-14 callback.
