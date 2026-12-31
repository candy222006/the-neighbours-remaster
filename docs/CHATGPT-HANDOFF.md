## Latest Chapter Two story checkpoint — 31 December 2026

- Last verified runtime/source head: `13216f44ce3b06f8faab2d1afe982a2567edede7`; current documentation head before this acceptance protocol: `5d06844fc5eb8b86820082a4502dae7fbadf95fa`. Verify game [#52873895239](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52873895239) passed on that exact documentation head with **762/762 tests**, story/relationship validation, TypeScript checking and Vite production build. Main remains `973dd4ccb005f84ddb4eb9048e0f192420af852a`; PR #283 and PR #371 remain separate, open, draft and unmerged. No merge or rebase was performed.
- All **61 required Chapter Two screenplay entries are connected to runtime**. The two optional top-level entries are C2-41 (now a separate no-time Shetty-home story activity) and C2-63 (archived and unscheduled). C2-28 morning remains an alternative to C2-41, not an additional required scene.
- C2-41 requires Deepa and Kabir to be actually present, recovers only missing first meetings, and is offered separately from the C2-13 Deepa callback so it does not take priority away from that callback.
- C2-01/C2-12 now preserve actual acquaintance and presence for every resident line. If C2-01 is missed, C2-12 remains reachable in its later scheduled window with an honest resident-led recap. Candy-only trial paths distinguish an earlier private visit, an earlier resident-led conversation, and a missed opening; C2-14's close preserves that history.
- The seven approved major choice moments remain unchanged. No new major prompt, schedule, forced chore, resident duty or relationship gate was added.
- Canonical V1 chronology is Monday 15 June–Sunday 28 June 2026, with C2-14 closing Monday 29 June. Exact selected-path parser output: **72,192 shortest / 72,271 representative / 72,385 longest** player-facing words across 61 required entries and seven major choices under full-attendance/full-cast assumptions (about 5 h 01 min at 240 WPM). This meets the screenplay's 5–6-hour text-planning band as an estimate only; it is not measured playtime or a typical-playthrough prediction. The full campaign's separate ambition remains at least eight hours of meaningful main authored story.
- PR #283 remains open, draft and unmerged. PR #371 remains separate, open, draft and unmerged. No merge/rebase, manual playthrough, native-speaker review, Android-device test or APK readiness is claimed.
- Source-level route audit: all 61 required entries have runtime connections; all 63 dated route rows are checked against screenplay date/weekday metadata; all sixteen same-date/period groupings and the eight non-advancing follow-throughs have regression coverage; the seven major choice/callback paths and missed-thread/presence boundaries are covered by automated tests. This is not manual route certification.
- A reproducible human acceptance protocol is now in [docs/CHAPTER-2-PLAYTHROUGH-ACCEPTANCE.md](CHAPTER-2-PLAYTHROUGH-ACCEPTANCE.md). Remaining external gates are a timed normal-route playthrough plus missed-thread checks, and fluent native-speaker Romanized Kannada sign-off. These cannot be honestly self-certified from source inspection or CI. Chapter Three, new free-roam systems, environment art, audio and Android packaging remain parked until those gates pass.

---

## Previous combined story audit checkpoint — 31 December 2026 (superseded by the checkpoint above)

- PR #283 remains **open, draft and unmerged** at exact source/test head `c8fb384b4a60e40f829cc933ca6b1f8a7a5f4774`. Verify game **#52833538914 passed**: **744/744 tests**, story/relationship validation, TypeScript checking and Vite production build. The selected-path parser in that run reports **72,067 shortest / 72,146 representative / 72,260 longest** player-facing words across 61 required entries and seven major choices, under full-attendance/full-cast assumptions. These are editorial estimates, not measured playtime.
- Isha's optional print-test callback now uses her existing **Saturday-morning window from world Week Four onward**, after `isha-arc-3-complete`. It no longer competes with the existing Week Three coursework scene or Isha's own arc. The dedicated callback test, shared-space follow-through test and date-boundary regression were aligned with the new window. No new scene, choice, flag or schedule was added.
- PR #371 remains **open, draft and unmerged** at `e6fc9cb2418ca01695a6c26951c9fb94d1cba0e5`. Verify game **#52820848698 passed** on that exact head: **947/947 tests**, runtime story-graph lint, asset-manifest validation, story/relationship validation, TypeScript, production build and production-bundle tooling check.
- The current combined first-meeting review confirms the Chapter One pattern: Ananya's Tuesday and Devika's Thursday introductions are unavoidable; Meera's Wednesday introduction can be missed. Chapter Two's tested recovery routes include Meera C2-17/C2-59/C2-47; Ananya C2-51/C2-46; Tara C2-48/C2-37; Isha C2-49/C2-60; Rohan C2-58/C2-26; Kabir C2-20/C2-78; Kiran C2-44/C2-21/C2-80; and Basavaraj C2-16/C2-74. The relevant source and regression tests were inspected; this is not yet a complete route-accessibility certification.
- The 61/61 Chapter Two runtime-connection inventory remains distinct from manual playability. The combined route audit, timed story-only playthrough, fluent native-speaker review and Android-device test remain outstanding. No manual playthrough or measured playtime is claimed.
- Preserve the integration order: do not merge/rebase either PR. Wait for the repository owner to merge PR #371; only then merge current main into PR #283 with a normal two-parent merge commit, preserving both chapters, and run fresh verification. Keep Chapter Three, free-roam/gameplay integration, environment assets, audio and APK work parked until the two-chapter story gates pass.

---

## Previous combined story route-accessibility checkpoint — 31 December 2026 (historical)

- PR #283 remains **open, draft and unmerged**. Verified source/test head: 099476753cdee9134233f6628985bf3a31dd356a. Verify game **#52829547182 passed** with **743/743 tests**, story/relationship validation, TypeScript checking and Vite production build. Later matrix/audit/handoff refreshes are documentation-only.
- Final-night regression: when C2-82 is missed, C2-84 remains unavailable as its dependent scene, but C2-14 still closes Chapter Two on Monday. Guarded by `tests/chapter-two-date-boundary-close.test.mjs`; no runtime change.
- PR #371 remains **open, draft and unmerged** at e6fc9cb2418ca01695a6c26951c9fb94d1cba0e5. Verify game **#52820848698 passed** on that exact head: **947/947 tests**, 273/273 story scenes reachable, asset-manifest validation, story/relationship validation, TypeScript, production build and production-bundle tooling check.
- Chapter One's authored route makes Ananya's Tuesday and Devika's Thursday first meetings unavoidable; Meera's Wednesday introduction can be declined. The Sunday walk does not introduce anyone: its personal visits require existing acquaintance flags. The Saturday gathering records all three as met only if Candy attends; the stay-home route awards none of those flags.
- Meera's Chapter Two recovery chain is C2-17 first, C2-59 as the next public recovery, C2-47 if both earlier meetings were missed, and optional C2-28 morning as a later fallback. C2-61 requires met-meera; C2-83 additionally requires C2-61 attendance and completion of the separate optional Meera photo-essay arc. C2-19 requires met-ananya; C2-43 requires met-devika.
- Calendar-presence regressions verify Meera is actually present for C2-17 on Wednesday 17 June morning and Ananya for C2-19 on Friday 19 June morning. C2-43 has an integrated resolver/calendar-presence test.
- Other recovery chains checked against runtime and tests: Tara C2-48/C2-37; Isha C2-49/C2-60; Rohan C2-58/C2-26; Kabir C2-20/C2-78; Kiran C2-44/C2-21/C2-80; Basavaraj C2-16/C2-74.
- C2-14's runtime close includes attended callbacks for C2-28, C2-47, C2-61, C2-57, C2-20, C2-67, C2-65, C2-46 and C2-32, using existing completion/outcome flags. C2-28/C2-47 use only the recorded outcome. C2-66 has separate attended-C2-28 and missed-C2-28 memories; its missed-C2-28 follow-through shifts to Sunday evening.
- C2-66 and C2-71 remain available on Candy-only paths. Resident dialogue appears only when already-known residents are naturally present; no special presence window or recurring meeting is required.
- C2-79's current playable route is Candy with Nikhil at Corner Café. Ananya, Meera and Devika are not scheduled there on Sunday morning; their conditional exchange is unreachable and excluded from the count. No one-off café gathering was added.
- **61/61 required Chapter Two screenplay entries are connected to runtime.** The Romanised Kannada guard remains active across 63 screenplay entries (61 required plus optional C2-41/C2-63). Exact selected-path count on verified head 6261cb5f382de4cb9b6a938e40d8d5c212d17af7: **72,067 / 72,146 / 72,260** shortest/representative/longest across 61 required entries and seven major choices. The shortest clears the 72,000-word editorial floor by 67 words. These are full-attendance/full-cast editorial estimates, not measured playtime or a typical-route prediction.
- This work does **not** constitute a full manual route playthrough. Remaining gates: complete the wider combined route-accessibility review, conduct a timed story-only playthrough, and obtain fluent native-speaker review of Romanised Kannada. No Android-device test or APK build is claimed.
- Do not rebase or merge either story PR. Wait for the repository owner to merge PR #371; only then merge current main into PR #283 with a normal two-parent merge commit preserving both chapters, followed by fresh verification.
- Do not begin Chapter Three or free-roam/gameplay integration until both chapters pass their story gates.

## C2-74 missed-C2-16 dialogue order corrected — 30 December 2026

The missed-C2-16 path now places Shankar's introduction of Basavaraj before Basavaraj's ordinary greeting. The attended-C2-16 path keeps the familiar greeting. Basavaraj still introduces Shankar in the following exchange, so neither first-meeting state invents prior acquaintance or duplicates an introduction. The regression test checks the actual dialogue order, not merely the presence of the lines. No new flag, runtime behaviour, schedule or route is introduced.

---

## C2-83 missed-C2-61 fallback removed — 30 December 2026

C2-83 is available only after Candy has met Meera and completed C2-61's existing photo-essay introduction (`met-meera` and `c2-meera-photo-essay-complete`). The earlier missed-C2-61 branch inside C2-83 was unreachable under that gate and contradicted the explicit availability rule. It has been removed. If C2-61 is missed, omit C2-83 and its C2-14 callback; Chapter Three may introduce Meera's current project without claiming Candy saw the June prints. No new flag or runtime behaviour is introduced.

---

## Previous Chapter Two verification checkpoint — 30 December 2026 (historical)

PR #283 remains **open, draft and unmerged** on `avi/chapter-two-mainline-expansion-1`, based on `main` at `912dd4f2667a7a6112468115667c1c9915576d23`. The latest story/test head is `499f4958caa6a05925ed0a366b5ce750fd48ff5e`; Verify game **#3564 passed on that exact head** with **614/614 tests**, story/relationship validation, TypeScript checking and Vite production build. [Run #3564](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52611448159).

The exact selected-path route output from that run is **71,899 shortest / 71,978 representative / 72,092 longest** player-facing words across 61 required entries and seven major choices, under full-attendance/full-cast assumptions. The shortest path is **101 words below** the 72,000-word editorial floor. This is an editorial route estimate, not measured runtime or a typical-playthrough prediction. Do not pad mechanically.

The screenplay has **63 top-level headings**: 61 required entries plus optional C2-41 and C2-63. The route matrix has **63 dated rows**: 61 required entries plus the C2-28 morning alternative and C2-41 alternate; C2-63 remains optional and unscheduled. Canonical chronology is Monday 15 June–Monday 6 July 2026.

The C2-74 missed-C2-16 first-meeting recovery is author-only and excluded from the selected-path count. When Candy missed C2-16, Shankar introduces Basavaraj before Basavaraj's ordinary greeting; the already-met path retains the familiar greeting. The regression test checks this order without adding player-facing words or runtime flags.

Chapter One PR #371 remains open, draft and unmerged at source/test head `67168c7da5e9e7a153323d3d16562f8e05f15cf8`; Verify game **#3452 passed** on that exact head. No timed story-only playthrough, manual playtest, Android-device test, runtime integration or APK build is claimed. No rebase or merge, Chapter Three or gameplay integration during this story pass.

---
---

---

## Chapter Two final-scene runtime integration — 30 December 2026

- Added C2-84, **The book on the shelf**, to the daily-life runtime at the grandparents' home on Monday 6 July morning. The scene uses the existing C2-62 attendance state to retrieve the book from the drawer or bag and only includes the childhood-book callback when C2-62 was completed.
- C2-84 records `c2-84-complete` and `c2-84-book-shelved` without advancing time. If it is missed, the event is no longer offered after the morning period.
- Corrected C2-14's runtime close to follow C2-84 when attended or to appear after the final morning window when missed. Its C2-84 callback is attendance-gated. The current world period is passed to the close resolver to prevent the transition appearing before the final scene.
- Latest source/test head `2a1646a4c5aa2a3e146ab1e663f969d6905ed744` passed Verify game **#3589**: **615/615 tests**, story/relationship validation, TypeScript checking and Vite production build. [Run #3589](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52614272198).
- Documentation head `02221d6538843ed8bef2fcbcb93f6e0de6bfeea3` passed Verify game **#3590**: **615/615 tests**, story/relationship validation, TypeScript checking and Vite production build. [Run #3590](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52614441008).
- This is a final-scene/close integration only. The other **57 required Chapter Two mainline entries remain screenplay-only** and still need controlled runtime integration. Do not describe the full 61-entry chapter as playable or complete. The full timed playthrough remains outstanding.

---

## Current Chapter Two execution checkpoint — 29 December 2026

- PR #283 remains **open, draft and unmerged**; latest source/test head is `4e9a4f16c2fb07139931c433e8d1df15ef02be94`, and subsequent branch commits update documentation only. Base `main` is `912dd4f2667a7a6112468115667c1c9915576d23`. GitHub reports the branch is diverged; do not rebase or merge during story completion.
- Verify game **#3437 passed on that exact head**: **608/608 tests**, story/relationship validation, TypeScript and Vite production build. [Run #3437](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52569531535).
- Exact selected-path parser output: **71,815 / 71,888 / 72,008** shortest/representative/longest player-facing words, 61 required entries and seven major choices, full-attendance/full-cast assumptions. Shortest is 185 words below the nominal 72,000-word editorial floor. Do not pad mechanically. The representative path is a lower-median branch selection, not a typical-playthrough prediction. This is not measured playtime.
- Structure: 63 screenplay headings = 61 required + optional C2-41/C2-63. 63 dated matrix rows = 61 required + C2-28 morning alternative/C2-41 alternate; C2-63 remains unscheduled. Chronology is Monday 15 June–Monday 6 July 2026.
- The chronological editorial read across all 61 required entries is complete. The closing callback audit corrected two optional-attendance implications in C2-14. The cross-chapter Devika prerequisite is now accurately documented: Chapter One's mandatory Thursday 11 June 2026 market-folder encounter sets `met-devika`; C2-43's Thursday 18 June home visit remains gated by that flag. The former reference to a Wednesday 17 June tea-stall fallback was stale and has been removed.
- Chapter One PR #371 remains open/draft/unmerged. Its latest source/test head `dc794aa50197801016e2430cbf89a839cc5238b5` passed Verify game #3436 (**910/910 tests**); the latest documentation-only head `4701f2797c9c31aa6b05796cbfb86d5915d479cd` passed Verify game #3440.
- Timed story-only playthrough remains outstanding. No runtime integration, Android-device test, APK, Chapter Three, merge or rebase.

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

## Latest continuation — 29 December 2026 (C2-84 and three-week consistency)

- C2-84's final continuity note now agrees with the body: retrieve the book from the drawer if C2-62 was attended, or the bag if missed; move it to the shelf either way. Regression assertions cover both states.
- Removed remaining stale two-week wording from the opening and C2-14 closing reflection. Chapter Two consistently spans Monday 15 June–Monday 6 July 2026.
- Added a test for the three-week opening and closing language.
- The older 72,110 / 72,161 / 72,312 totals remain historical because the parser and screenplay changed afterward. Current exact-head count, Node tests and CI are still pending.

---

# Current Chapter Two handoff — 29 December 2026

- Work remains limited to Chapter Two on PR #283; the PR is open, draft and unmerged. Do not begin Chapter Three, runtime systems, or Mira-owned feature review.
- The master screenplay's chronology is Monday 15 June–Monday 6 July 2026, a **three-week** slice. The opening metadata was corrected and guarded by a regression assertion; older two-week wording in historical notes should not override the screenplay.
- The route counter's digit/whitespace regexes and their source-pattern regression test have been corrected. The previously recorded 72,110 / 72,161 / 72,312 figures belong to older exact source hashes and are historical only. **Do not quote them as current** until the exact current parser and screenplay are executed together.
- Current-head Node tests, story/relationship validation and GitHub CI remain unrun. No exact current-head selected-route total or measured runtime is claimed.
- Next: run the test suite and story validation on the exact PR head, execute the route counter on that same head, reconcile its exclusions and selected branches, then continue the character-progression pass. Preserve the one-chapter-at-a-time boundary.

---

# Historical checkpoint — previous isolated route-count run


# Latest execution checkpoint — 29 December 2026 (corrected Chapter Two count + Kavitha progression)

- Corrected the over-escaped digit/whitespace regexes in `scripts/count-chapter-two-route.mjs`; added a regression test that checks the exact source escapes.
- Executed the exact committed parser logic in an isolated JavaScript runtime against the exact screenplay text. Selected-path counts: **72,110 shortest / 72,161 representative / 72,312 longest**. At 240 WPM, shortest is approximately **5 h 0 min**. This is an editorial full-attendance/full-cast route estimate, not a measured playthrough.
- Assumptions: all 61 required entries attended; all three eligible residents known/present at C2-01/C2-12 with Ananya leading; one branch at each of seven major choices; linked callbacks matched. Exclusions: 23 first-meeting recovery blocks / 1,342 words, C2-12 household-memory catalogue / 40 words, C2-22 Candy-only fallback / 340 words, optional C2-04/C2-13/C2-41/C2-63 and C2-28 morning. Representative is the lower median branch, not a typical-playthrough prediction.
- Added **256 player-facing words** to C2-70: Kavitha's notebook now preserves a corrected plant label, explains why she records uncertainty, and shows her sketching rather than collecting a scarce specimen. Added a regression assertion.
- Parser blob: `03913d1da3d82a88c50924bf9de9197efaed0450`; screenplay blob counted: `359e9fc5e90d3352ec5b097ebc3f555768b39d59`; test blob: `42fc374269f717b217dc9881b03c0e470a43de36`.
- The route counter was executed in isolated V8 using the exact repository source and screenplay. **Node test suite and GitHub CI have not been executed**; no timed playthrough is claimed.
- Next gate: execute `node --test tests/chapter-two-route-count.test.mjs` and the project story/relationship validation on the exact head, then continue the full chapter quality pass.

---

# Latest execution checkpoint — 29 December 2026 (route counter regex correction)

- Found over-escaped `\\d` and `\\s` patterns in `scripts/count-chapter-two-route.mjs`. Corrected the digit and whitespace expressions used by attendance/missed-scene filters.
- Added a regression test that checks the exact regex source escapes.
- Parser commit: `0544abbcccb03c69c4b68ef383a6f8da0dd5482b`; test commit: `6af43dc22942b6f5d08e9ba91dc3b028c809c6a4`.
- **Withdraw all current selected-path totals and the five-hour completion claim** until the corrected parser and Node test suite run on the exact current head. No Node/CI execution or timed playthrough is claimed.
- Next gate: execute `node scripts/count-chapter-two-route.mjs` and `node --test tests/chapter-two-route-count.test.mjs`; audit per-scene counts/exclusions and reconcile C2-14's closing acknowledgement.

---

# Latest execution checkpoint — 29 December 2026 (C2-84 Ajji dialogue gate)

- C2-84 now gates Ajji's drawer remark on C2-62 attendance. If C2-62 was missed and the book remained in the bag, she instead says, "Good. Now you'll know where to find it."
- Added a regression assertion for both versions. The attended path's dialogue is unchanged after the route parser removes the attendance prefix; no selected-path word-count delta.
- Screenplay commit: `57c30ef2bfcb538ff466963c291aff76989e0f33`; test commit: `03b3dc8e94757945c3570020ea055e281cd0165c`.
- Current arithmetic estimate remains **72,040 / 72,091 / 72,242**; not a fresh parser run or measured playthrough.

---

# Latest execution checkpoint — 29 December 2026 (C2-71 single-resident report refinement)

- Refined the one-resident C2-71 path: the present neighbour reports the already-reached C2-28 outcome; the disagreement, passerby exchange and both lines from the resident who preferred the original bench position are omitted.
- Neutralised the opening observation sentence so it works for one or multiple residents.
- Added regression assertions for the report-only treatment and omitted second-resident lines.
- Latest screenplay commit: `1ce929db834565026903b9cb87c033086eddf729`; latest test commit: `1e3c4551a83a5b904e817c4a7d048a2e827cbf11`.
- Player-facing tokenizer delta from the preceding edit: **+1 word**. Updated arithmetic selected-path estimate: **72,040 / 72,091 / 72,242**. This is an arithmetic update from the exact 61-entry baseline and prior common-prose deltas, not a fresh parser run, Node/CI result or measured playthrough.

---

# Latest execution checkpoint — 29 December 2026 (C2-71 resident-presence gate)

- C2-71 defines eligible participants as Ananya, Meera, Devika and Deepa, only when already known and naturally present.
- Two or more eligible residents retain the existing group discussion. Exactly one resident reports the already-reached temporary decision; all disagreement, passerby-group exchanges and actions implying a second resident are omitted. With no eligible resident, Candy observes only the visible state and does not claim to know the decision.
- The closing lines handle single-resident and no-resident paths without inventing a group departure or knowledge. Attendance instructions are author-only and excluded from counted player-facing prose.
- Added a regression assertion in `tests/chapter-two-route-count.test.mjs`.
- Latest screenplay commit: `515d58014cc768eed50ef08a3d74a36900a94283`; latest test commit: `2fbc7403dcf860fd447e6f482661162872d42065`.
- Full-attendance player-facing tokenizer delta: **−7 words**. Updated arithmetic selected-path estimate: **72,039 / 72,090 / 72,241**, derived from the exact 61-entry baseline and subsequent tokenizer deltas; not a fresh parser run, Node/CI result or measured playthrough.
- The screenplay's old 40-entry word-count notes are now explicitly historical and superseded by the 61-entry recount.
- Chapter Two only; no Chapter Three, systems review, merge/rebase or APK work.

---


# Latest execution checkpoint — 29 December 2026 (C2-62/C2-84 book-state chain)

- C2-62 now explicitly moves the book from Candy's bag into the drawer after the family conversation.
- C2-84 uses neutral "where I left it" wording: drawer if C2-62 was attended, bag if missed. The book moves onto the shelf in either path; the charger remains on the bedside table.
- C2-14's C2-84 callback now says the book moved onto the shelf, without assuming a drawer origin.
- Added a regression test for both attendance states.
- Screenplay commit: `2b22318f78c68aa5e85d60656733cdf9697cb805`; test commit: `7325e7628c57e8addfce36d59ceea64d42989c57`.
- Player-facing tokenizer delta: **+10 words**. Current selected-path arithmetic estimate: **72,046 / 72,097 / 72,248**, derived from the prior exact parser baseline and subsequent common-prose deltas. Not a fresh parser run, Node/CI result or measured playthrough.

---

# Latest execution checkpoint — 29 December 2026 (C2-14 closing chronology)

- Clarified C2-14's window as later Monday 6 July morning, after C2-84. The date-boundary scene can now correctly include its attendance-gated C2-84 callback.
- Added a regression assertion for the ordering. No selected-path word-count change; Node/CI remains pending.
- Screenplay commit: `8aaee51cf7fa4db89e938103794c258e39df0fb6`; test commit: `4af43325bf2a903df4ee61dcb7d11c9aa8466bba`.

---

# Latest execution checkpoint — 29 December 2026 (C2-79 Ananya callback gate)

- C2-79 now handles players who missed both C2-46 and C2-77: Ananya introduces the children's paper-bridge school project before mentioning the road extension. The familiar callback is retained if either earlier scene was attended.
- Added a regression assertion for the missed-both path. No selected-path word-count change.
- Screenplay commit: `6d3d805f64df853b05d3f44a67088904d63bd50f`; test commit: `c4749beb5aaf7ce5a819dbb5006cebf241cfb227`. Node/CI execution remains pending.

---

# Latest execution checkpoint — 29 December 2026 (C2-77 missed-scene recovery)

- C2-77 now has an explicit C2-46-missed variation: Ananya introduces the children's paper-bridge school project and Candy asks what they are testing. The familiar "has the bridge survived?" question is retained only if Candy attended C2-46.
- Added a regression assertion for the alternate exchange. The guidance is author-only; no selected-path count change.
- Screenplay commit: `46f193fe01cc59f1f4da415550831d79ae8d7af8`; test commit: `203ae2de9ac06dfa1c1c8afc5aeceb5229c25394`. No Node/CI run claimed.

---

# Latest execution checkpoint — 29 December 2026 (C2-84 book continuity)

- Corrected C2-84's physical state to match C2-62: the book remains in Candy's bag until he moves it to the shelf; the charger remains on the bedside table. The missed-C2-62 fallback also uses the bag-to-shelf action.
- Added a regression assertion in `tests/chapter-two-route-count.test.mjs`. No selected-path word-count change. Node/CI execution remains pending.
- Screenplay commit: `8679c9035ad940a24e48c8d05fe39b38a02b07bd`; test commit: `a769cb2a788060028f1b9b977395ca9514298102`.

---

# Latest execution checkpoint — 29 December 2026 (Nikhil C2-79 greeting)

- C2-79 now has an explicit first-meeting line for players who missed C2-52: Nikhil introduces himself as the café owner and offers the window table. The familiar "Same table?" greeting remains attendance-gated.
- Added a regression assertion for the exact line in `tests/chapter-two-route-count.test.mjs`; no Node/CI run claimed.
- No persistent flag or selected-path count change.

---

# Latest execution checkpoint — 29 December 2026 (Chapter Two chronology and callback audit)

- Checked all 63 screenplay headings against their date windows. The 61 required entries have no same-period collisions. The only overlap is intentional: optional C2-41 replaces C2-28's Sunday-morning green-path segment; C2-28 morning and afternoon are separate segments.
- Confirmed all 21 new scenes C2-64–C2-84 have attendance-gated callbacks in C2-14. C2-71 additionally requires that Candy heard an eligible resident-led review. Seven major choices and matched C2-28/C2-66/C2-71 outcomes remain unchanged.
- Closed late first-meeting gaps: C2-21/C2-80 Kiran, C2-81 Sandeep, C2-79 Nikhil, and C2-78 Kabir from the previous pass. No new persistent route flags for Nikhil or Sandeep.
- Added regression assertions in `tests/chapter-two-route-count.test.mjs`; not run in Node or CI.
- Screenplay commit: `38bc72d533af22a4f632da1d63937e0528a8912c`; test commit: `ebaf796e957a4892c49876c954c2a2b9de0d6f3c`.
- The five new author-only recovery blocks are excluded by the parser; the aggregate recovery-exclusion total has not been re-run on this head. Do not quote the previous 18-block/1,037-word figure as current.
- Current selected-path arithmetic estimate remains **72,036 / 72,087 / 72,238**, applying the −283 common-prose delta to the prior exact 72,319 / 72,370 / 72,521 parser baseline. This is not a fresh parser run, Node/CI result or measured playthrough.
- Continue Chapter Two only. No Chapter Three, Mira systems review, merge/rebase or APK work.

---

# Latest execution checkpoint — 29 December 2026 (late Chapter Two acquaintance recovery)

- Added first-meeting recovery to C2-21 and C2-80 for Kiran, using existing `met-kiran-shetty` and first-meeting memory. C2-21 recovers him if C2-44/C2-20 were missed; C2-80 recovers him if C2-21 was missed as well.
- Added C2-81 recovery for Sandeep if C2-45 was missed, using the existing resident acquaintance record; no new persistent route flag.
- Corrected C2-79's Nikhil greeting: the familiar "Same table?" exchange now requires C2-52 attendance; otherwise Nikhil introduces himself as the café owner without a persistent route flag.
- C2-78 Kabir recovery was added in the previous checkpoint if C2-20 and optional C2-41 were both missed, using existing `met-kabir`.
- Screenplay commit: `38bc72d533af22a4f632da1d63937e0528a8912c`; test commit: `ebaf796e957a4892c49876c954c2a2b9de0d6f3c`. Added regression assertions in `tests/chapter-two-route-count.test.mjs`.
- Four new recovery blocks add **232 author-only words**; total first-meeting exclusions are now **23 blocks / 1,331 words**. Selected-path arithmetic estimate remains **72,036 / 72,087 / 72,238**. No fresh parser run, Node test-runner invocation, CI result or measured playthrough is claimed.
- Continue Chapter Two continuity/progression audit only. No Chapter Three, Mira systems review, merge/rebase or APK work.

---

# Latest execution checkpoint — 29 December 2026 (C2-78 Kabir recovery)

- Added first-meeting recovery to C2-78 if Candy missed both C2-20 and optional C2-41. Kabir introduces himself before showing the movable bus-stop card and sets the existing `met-kabir` flag/first-meeting memory. If either earlier scene was attended, omit the introduction.
- Screenplay commit: `6a8f887604b951cf8073421e3978207b006dba42`; screenplay blob: `d4287a370bb82b71a2d811e87ff3210c2fdf8400`.
- No new flag, scene, choice or route. The author-only recovery is excluded from selected-path word totals; recovery exclusions rise to **19 blocks / 1,099 words**. Current arithmetic route estimate remains **72,036 / 72,087 / 72,238** after the earlier −283 common-prose edit; no fresh parser run or CI result is claimed.
- Continue Chapter Two's full continuity/progression audit. No Chapter Three, Mira systems review, merge/rebase or APK work.

---

# Latest execution checkpoint — 29 December 2026 (late Chapter Two polish)

- Tightened C2-71 by removing repeated explanatory passages while preserving the resident disagreement, the selected C2-28 outcome, the passerby's notice question and the final limited decision.
- Tightened C2-84's repeated post-action reflections while preserving the book-on-shelf action, Ajja/Ajji exchange and C2-62 attendance-gated childhood memory.
- Added natural Kannada-English code-switching in C2-72, C2-73, C2-75 and C2-81: `Sari`, `Ayyo`, `Swalpa wait`.
- Screenplay commit: `ec7ed1ca937edb6763ebf03baf316f073bfae011`; screenplay blob: `1bbee31ac0cb9e52b9edd005e1a2734c5cb6e987`.
- Net common-prose change: **−283 words** under the committed parser tokenizer. Previous exact parser baseline: 72,319 / 72,370 / 72,521. Arithmetic estimate after this edit: **72,036 / 72,087 / 72,238**. Not a fresh parser execution; no new CI/Node run or measured playthrough is claimed.
- All 61 required entries, seven major choices, existing branch matches and route gates remain unchanged. No new scenes, flags, schedules, systems or duties.
- Continue Chapter Two's chapter-order continuity/progression pass. No Chapter Three, Mira systems review, merge/rebase or APK work.

---

# Latest execution checkpoint — 28 December 2026 (61-entry Chapter Two route target)

- Added C2-84, **“The book on the shelf”** (Monday 6 July morning), a personal follow-through to C2-62 that does not decide how long Candy stays.
- Chapter Two now has **61 required screenplay entries**, including C2-64–C2-84. C2-66 and C2-71 are branch-matched to the selected C2-28 outcome. The route-count test now asserts all 21 added entries and a 72,000-word shortest-path floor.
- Exact route-counter output against screenplay head `d38108ab1b8ad4c1c0282e66f0d10a00f8abf7d8`: **72,319 shortest / 72,370 representative / 72,521 longest**. At 240 WPM: shortest ≈5 h 1 min. The 5-hour lower bound is met by 319 words; 6-hour upper end not reached.
- Exclusions: 18 first-meeting recovery blocks / 1,037 words; one household-memory catalogue / 40 words; C2-22 Candy-only fallback / 340 words; optional C2-04/C2-13/C2-41/C2-63 and C2-28 morning.
- Exact committed route-counter logic was evaluated against the exact screenplay snapshot. No GitHub CI or Node test run is claimed; test execution remains pending.
- Screenplay date boundary is Monday 6 July. Runtime date-boundary integration remains Mira-owned for later integration; no Mira-owned runtime files were changed.
- Continue Chapter Two only. Next: full chapter-order continuity/progression pass, then exact test/CI verification if available. No merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (60-entry route recount)

- Route counter expanded from 40 to **60 required Chapter Two scenes**, including C2-64–C2-83. Test expectation updated to 60 entries and >65,000 shortest-path words; parser checks now assert C2-66/C2-71 matched outcomes and full-attendance conditional-prefix handling.
- C2-66 and C2-71 each select the same C2-28 outcome branch as the original Sunday review; the route counter no longer counts all four alternatives in those follow-through scenes.
- Exact route-counter output against current screenplay snapshot: **68,385 shortest / 68,436 representative / 68,587 longest**. Shortest ≈4 h 45 min at 240 WPM, still **3,615 words below** the 72,000-word lower target. Full-attendance/full-cast selected-path estimate, not measured playtime.
- Exclusions: 18 first-meeting recovery blocks / 1,037 words; one household-memory catalogue / 40 words; C2-22 Candy-only fallback / 340 words; optional C2-04/C2-13/C2-41/C2-63 and C2-28 morning.
- This exact script logic was evaluated against the exact screenplay snapshot; no GitHub CI or Node test run is claimed. CI/parser-test verification remains pending.
- Story date boundary is Monday 6 July. Runtime date-boundary integration remains Mira-owned for the later integration phase; no Mira-owned runtime files were changed.
- Continue Chapter Two only. Remaining gap must be closed through meaningful story progression, not repetitive filler. No merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (C2-83 Meera photo-essay pause)

- Added C2-83, **“The folder she closes”** (Thursday 2 July evening). Meera keeps the monsoon photo essay private and unfinished for now; the title remains provisional and hers. Candy is not an editor or client, and this is not a romance milestone.
- If C2-61 was missed, Meera introduces the essay as new. C2-14 callback requires attendance at C2-83.
- Moved C2-72 Appa call to Wednesday 1 July evening to avoid a time collision. Screenplay commits: `26d4b2e566074db7dd4bf305735bcb470717c000`, `2f41e667c6131bd2d73dbec83aa2f1904cae7b5e`.
- Exact-head parser/CI pending; no selected-path total claimed. Continue Chapter Two only.

---

# Latest execution checkpoint — 28 December 2026 (C2-81–C2-82)

- Added C2-81, **“The route he won't rush”** (Sandeep's responsible adjustment to a weather-delayed delivery), and C2-82, **“The evening that stays ordinary”** (a quiet Sunday evening with Ajja and Ajji, not a farewell).
- C2-14 has attendance-gated callbacks. No unsafe driving, customer identity, player task, family promise or stay-length decision.
- Screenplay commits: `44f3ed3160c19c48d62380755bd2706c85dcaddf`, `432c1d22f25267a7e2f03cc8e40205f3dbde91ce`, `887c85a95aa12008f731fd22e5e1a6552c305feb`.
- Exact-head parser/CI pending; no selected-path count claimed. Continue Chapter Two only.

---

# Latest execution checkpoint — 28 December 2026 (C2-79 Corner Café)

- Added C2-79, **“A table between errands”** (Sunday 5 July morning): a casual Corner Café encounter where Ananya, Meera and Devika may appear only if already known and naturally present. They discuss their own lives, not the square project; no meeting or recurring gathering is created.
- C2-14 has an attendance-gated callback. Screenplay commits: `4ea44f43cace5be24595f160d48fee316426f854` and `76a2169d982ed93f692e18bee76fc5b6b74ec30d`.
- No romance milestone, new invitation, shared project or relationship obligation. Exact-head parser/CI pending.

---

# Latest execution checkpoint — 28 December 2026 (C2-76–C2-80)

- Added C2-76 (Sahana Pharmacy first mainline conversation), C2-77 (Ananya's paper-bridge family follow-up), C2-78 (Kabir's movable bus-stop card) and C2-80 (Kiran's paving-report acknowledgement).
- C2-80 moved to Saturday 4 July afternoon to avoid colliding with C2-78 on Friday afternoon. C2-14 callbacks are attendance-gated.
- No required purchase, medical advice, new task/system, child-care duty, adult takeover of Kabir's model, or invented inspection/repair result.
- Screenplay commits: `fd182227a6e76f3a5b77b29dd556cf0ad0fda8b5`, `7938e2760fc4f2222395fc9c429eea73a6e35086`, `a1ee14a632007376a10277241e89a2bebd2cafd9`, `53af1fcf64d34aca56dc727d16d3ab2964de6f46`, `b4ad0f80dedf4466ae07de791d9feaeb172b138c`.
- Exact-head parser/CI pending; no selected-path count claimed. Continue Chapter Two only.

---

# Latest execution checkpoint — 28 December 2026 (C2-72–C2-75 family and local-life scenes)

- Added C2-72 (Candy/Raghav phone call), C2-73 (Nandini's sample-lesson decision), C2-74 (Shankar and Basavaraj at Old Junction) and C2-75 (Candy and Ajji sharing breakfast).
- C2-72 is separate from C2-57; C2-73 follows Nandini's stated plan but does not make her enrol. C2-74 introduces the established retired bus conductor Shankar without inventing a new route system. C2-75 is company, not a chore.
- C2-14 has attendance-gated callbacks for all four. No daily-contact obligation, family visit date, task, recurring duty or new system.
- Screenplay commits: `8ef2e8c585e5f0b285b5ac114e623fcabbdc043b`, `72eea7fa0d403f283ebd046b97ec8950b4881909`, `494636cd7ee8e6b52092c9ba0001c03543cf1902`, `39f98ec7452a188ca354a28c04f6e1d0fc303578`, `f354f5a8d07133efb16abd11937ca2bb891311c4`.
- Exact-head parser and CI pending. Continue Chapter Two only.

---

# Latest execution checkpoint — 28 December 2026 (C2-68–C2-71 third-week follow-through)

- Added C2-68 (Isha's independent college composition follow-up), C2-69 (Tara's next rehearsal result), C2-70 (Kavitha's private biology field notebook) and C2-71 (resident-led final review of the temporary square arrangement).
- C2-68/69/70 advance distinct character arcs; C2-71 gives the shared-space story a modest provisional conclusion. Candy is not made editor, judge, organiser or caretaker. No new major choice, system, task or recurring duty.
- C2-71 uses the C2-28 outcome and requires an eligible known/present resident for the player to hear the resident decision. Without one, it is Candy-only. C2-14 callbacks are attendance-gated.
- Screenplay commit: `ab4a558ee9918569e5c55c1f77370e08eb8e47eb`; continuity-gate/closing callback commit: `f433f396ecd3337abcb6f8effdfe9503c83e88fb`.
- C2-57 moved to Tuesday 30 June evening to make room for C2-67 Lake Lights Evening. Campaign close remains Monday 6 July after Sunday 5 July.
- Exact-head parser/CI remain pending; no new selected-path total claimed. Continue Chapter Two only.

---

# Latest execution checkpoint — 28 December 2026 (C2-67 Lake Lights Evening)

- Added C2-67, **“A lake full of small lights”** (Sunday 21 June evening), using the existing Lake Lights Evening. Candy visits with Ajja and Ajji; neighbours appear only if known and naturally present. Lamps stay away from the water and the path remains clear. It is distinct from C2-55's ordinary lake walk.
- Moved C2-57's family call from Sunday 21 June evening to Tuesday 30 June evening. The call's content and Nandini's autonomy remain unchanged.
- C2-14 now has an attendance-gated C2-67 callback. Screenplay commits: `3ce717331208e56595591dcbd36925d44bdb73a3` and `d7a69ef4c41d713b559264050e5e1f54f2b25795`.
- No exact-head parser or CI result yet; no new selected-path total claimed. Continue Chapter Two's third-week expansion, then perform the exact route recount and continuity pass.

---

# Latest execution checkpoint — 28 December 2026 (C2-65 market and C2-66 follow-through)

- Added C2-65, **“The market under the awnings”** (Saturday 20 June morning), using the existing Monsoon Welcome Market. It is distinct from C2-50's ordinary market visit. Isha/Tara's brief exchange is friendship-only and appears only if both are known and present.
- Added C2-66, **“The first follow-through”** (Monday 29 June afternoon), carrying exactly one C2-28 outcome into its first ordinary use. It preserves the provisional status and has a neutral state if C2-28 was missed. No second major choice or monitoring duty.
- C2-14 now has attendance-gated callbacks for C2-65 and C2-66. C2-64 remains the Monday 29 June evening one-off power-cut scene.
- Screenplay commits: `a7075846900e9250b5acab55e0a7ce4222325ebd` and `cbc8da49d80765c6b42bb825a42d41323354accc`. Added approximately 2,025 scene tokens plus short conditional callbacks; no exact-head parser or CI result yet.
- Continue the third-week expansion with meaningful aftermath and independent character progression. Chapter Two only; no merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (Chapter Two third-week expansion begins)

- Extended Chapter Two's campaign window from 15–28 June to 15 June–5 July 2026. C2-14 now closes on Monday 6 July after the third week, rather than immediately after the two-week shared-space trial.
- Added C2-64, **“The lane without lights”** (Monday 29 June evening): a brief neighbourhood power cut creates a small, ordinary shared moment across verandas. Candy, Ajja and Ajji are guaranteed; neighbours appear only when known and naturally present. No emergency, recurring event, new system, task, flag or relationship change.
- Screenplay commit: `14346715bee555550cdd6d445a4cec7a79043322`; callback/date-boundary commit: `d90e96804fa89f6deafef60808df3baa739b6a55`. C2-14's power-cut memory is attendance-gated.
- Added 1,584 scene tokens plus a short conditional callback. No exact-head parser or CI result yet; do not publish a new selected-path total.
- Continue Chapter Two only. Build the remaining third-week scenes around real aftermath from C2-28, new character decisions and independent neighbourhood life; avoid filler and duplicate companion material. Do not merge/rebase or review Mira's systems.

---

# Latest execution checkpoint — 28 December 2026 (C2-14 Kabir callback)

- Added a C2-20-attendance-gated closing callback: Candy remembers Kabir leaving the bus-stop question open, with the model still his to change. If C2-20 was missed, omit the callback; do not claim a final design or optional C2-41 outcome.
- Screenplay head: `80b9fe74f465c02be642273c19dfc80b60b5fa38`; screenplay blob: `3e61e9388e9387cf31e252b6cf1d868afe52e952`.
- Added **62** full-attendance tokens under the committed tokenizer. Arithmetic route estimate: **50,095 / 50,156 / 50,283**; shortest is 21,905 below 72,000. Not a fresh parser run or measured runtime.
- Continue Chapter Two only; no merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (C2-14 closing knowledge safety)

- Removed unconditional specific observations about Ajja's lake walk, Ajji's market decisions and shopkeepers' familiarity from C2-14; these could claim knowledge from scenes Candy missed. Replaced them with a general reflection. Explicit attendance-gated callbacks remain.
- Screenplay head: `f7baf6bce1928d39a91e48652e4afbaf7ebd9b66`; screenplay blob: `dfdc07710dae58bc7b8c43924973a3fe0272743a`.
- Net **−19 tokens** under the committed parser tokenizer. Arithmetic route estimate: **50,033 / 50,094 / 50,221**; shortest is 21,967 below 72,000. Not a fresh parser run or measured runtime.
- Continue Chapter Two only; no merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (C2-14 Nandini callback)

- Changed the unconditional Nandini course reference to a neutral statement about her own decisions. Added a C2-57-attendance-gated callback: she was comparing the course with her available time and had not enrolled; no later decision is assumed.
- Screenplay head: `05402268e2ba12a6983f89e06f25e3a1479452bc`; screenplay blob: `a781abda9d60659bac971974dd29d7165244b7d0`.
- Net **66-token** common-prose delta under the committed parser tokenizer. Arithmetic route estimate: **50,052 / 50,113 / 50,240**; shortest is 21,948 below 72,000. Not a fresh parser run or measured runtime.
- Continue Chapter Two only; no merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (C2-14 Meera callback)

- Added a C2-61-attendance-gated closing callback in C2-14 for Meera's provisional title *Between showers*. It remains her work; no publication or promise is implied. If C2-61 was missed, the callback is omitted.
- Screenplay head: `bbdd1b7c86e35ffab24f8285a2bae16779e8c8d4`; screenplay blob: `e3a583c3264c027dfb9d7c4899c1744e990a24a6`.
- Added **54** tokens to the full-attendance path under the committed parser tokenizer. Arithmetic route estimate: **49,986 / 50,047 / 50,174**; shortest is 22,014 below 72,000. Not a fresh parser run or measured runtime.
- Continue Chapter Two only; no merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (full first-meeting recovery audit)

- Rechecked first-meeting recovery and later knowledge gates across required scenes and optional C2-41. Meera, Kiran, Isha, Deepa, Rohan, Tara, Kavitha and Sandeep recovery paths are internally consistent. C2-41 now introduces Deepa/Kabir only if their earlier C2-42/C2-20 scenes were missed.
- C2-47/C2-28 Meera recovery explicitly uses existing `met-meera`; no new flags or introductions.
- No further unsupported acquaintance or knowledge claim found. No route count change from recovery text.
- Continue Chapter Two only; no merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (Meera title knowledge gate)

- Updated C2-61's cross-chapter continuity note: *Between showers* is a provisional Meera-owned title. A later callback may assume Candy knows it only if he attended C2-61; otherwise it must be introduced as new. No Chapter Three screenplay work was started.
- Screenplay commit: `33ead96756058bc435f362fb4958c80cb4702380`. No selected-path word-count change; continuity note is excluded.
- Continue Chapter Two only; no merge/rebase or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (C2-41 recovery)

- Added missed-introduction recovery for Deepa and Kabir in optional C2-41. If C2-42 or C2-20 was missed, the unfamiliar resident introduces themself and uses existing `met-deepa-shetty` / `met-kabir` flags and first-meeting memories. Known residents do not repeat introductions.
- Screenplay commit: `4977bb9877a795ced46faa0cc86e03955979f38a`. C2-41 remains optional and excluded from the route word target; no selected-path count change.
- Continue Chapter Two only; no merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (Meera recovery flag consistency)

- Clarified C2-47 and C2-28 to name the existing `met-meera` flag and first-meeting memory explicitly, matching C2-17 and C2-59. No new flag or repeated introduction.
- Screenplay commit: `56fc1c1254e4bf52deb6b0c61718a6f0780d4469`. Recovery text is excluded by the route parser; no selected-path count change.
- Continue Chapter Two only. No merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (C2-20 Kabir model progression)

- Added a child-led setup in C2-20: Kabir tests two possible bus-stop positions and realises the bus turning space and waiting space are separate questions. Kiran asks rather than decides. Optional C2-41 can now follow from this unresolved question without becoming mandatory.
- Screenplay head: `eb732bb2aac6362de7228edb71185e2b1b5c0f08`; screenplay blob: `acc9e5d3788d404b570e4b1f835be35366eb6c57`.
- Added **134** common tokens under the committed parser tokenizer. Arithmetic route estimate: **49,932 / 49,993 / 50,120**; shortest is 22,068 below 72,000. Not a fresh parser run or measured runtime.
- Continue Chapter Two only; no merge/rebase, Chapter Three or Mira systems review. Exact-head parser/CI verification pending.

---

# Latest execution checkpoint — 28 December 2026 (C2-61 Meera photo-essay progression)

- Integrated a distinct editorial step from archived C2-63 into C2-61: Meera tests the bus-shelter print's position, records the different capture dates, and writes *Between showers* as a provisional working title. She retains full authorship; no publication or client deliverable is implied.
- C2-63 is now archived source-only, not a separate Chapter Two visit. Do not schedule it without a new window/duplication review.
- Screenplay head: `d23aadfc1718558f4d64d372c1468cb571aa2073`; screenplay blob: `fc1d846c2cbba9c2171be5dc11e787f2a6bcc239`.
- Added **150** common tokens under the committed parser tokenizer. Arithmetic route estimate: **49,798 / 49,859 / 49,986**; shortest is 22,202 below 72,000. Not a fresh parser run or measured runtime.
- Continue Chapter Two only; no merge/rebase, Chapter Three or Mira systems review. Exact-head parser/CI verification pending.

---

# Latest execution checkpoint — 28 December 2026 (C2-01 group texture)

- Added a short presence-gated group beat to C2-01 for the route where Ananya, Meera and Devika are all known/present: a gust catches Ananya's sketchbook; Meera and Devika help keep it open; the three share a small joke. It does not begin the square discussion, add a choice or assign Candy responsibility.
- Screenplay head: `f61abf0d1f6999c15335585361e0b0ffb4834cd3`; screenplay blob: `a5cee68057da834ca8996832f0889fcecda4eb40`.
- Added **136** tokens under the committed parser tokenizer. Arithmetic route estimate: **49,648 / 49,709 / 49,836**; shortest is 22,352 below 72,000. Not a fresh parser run or measured runtime.
- Continue Chapter Two only; no merge/rebase, Chapter Three or Mira systems review. Exact-head parser/CI verification remains pending.

---

# Latest execution checkpoint — 28 December 2026 (C2-45 Kavitha personal facet)

- Added a short personal beat to C2-45: Kavitha's private notebook of pressed leaves, begun before her teaching career, and a small shared memory with Sandeep. This distinguishes her personal curiosity from classroom work and Deepa's plant-care/administration arc.
- Screenplay head: `8b949bc6225523cf6f52b737f7841797668f93ef`; screenplay blob: `757ce09a7b15880aa1c25a18bb84f34b69487f9e`.
- Added **273** player-facing tokens using the committed parser's Unicode tokenizer. Last exact parser baseline: 49,239 / 49,300 / 49,427. Arithmetic updated estimate: **49,512 / 49,573 / 49,700**; shortest remains 22,488 below the 72,000 lower target. Not a fresh parser execution or measured runtime.
- Exact-head CI/parser verification pending. No route, choice, cast, location, schedule, flag, task or system changed.
- Continue Chapter Two only; no merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (deferred companion-candidate recheck)

- Re-read C2-V04, C2-N01, C2-N03 and C2-W05 against the master screenplay and current main schedule. V04 lacks a verified Rohan/Kabir shared window; N01 repeats Ananya/Devika wording; N03 lacks a shared Kiran/Rohan window and repeats existing observation material; W05's Rohan/Tara presence is not co-located in its proposed evening.
- No candidate was promoted; no screenplay change. Updated expansion plan and narrative audit.
- Continue Chapter Two only. PR #283 remains draft/open/unmerged; no merge/rebase, Chapter Three or Mira systems review.

---

# Latest execution checkpoint — 28 December 2026 (Shetty and Nayak household progression audit)

- Re-read C2-42, C2-44, C2-45, C2-20, C2-21, C2-25 and C2-60 as connected adult/household arcs.
- Kiran's C2-44 boundary pays off in C2-21; his C2-20 support for Kabir remains a separate parenting role. Deepa's school permission/conditional plant-care boundaries in C2-42 remain distinct from her non-designer feedback to Isha in C2-60. Kavitha and Sandeep's availability note in C2-45 is the same note later seen in C2-25, without implying approval/opposition or a rota.
- No new dialogue was warranted. Updated expansion plan and narrative audit; no screenplay or runtime changes.
- PR #283 remains open/draft/unmerged; latest branch head before this documentation batch was `429c8c334d339d1f3ae4ab388083dc097ce51edc`. No PR comments; no exact-head workflow run. No tests/build or measured runtime claimed.
- Continue Chapter Two character-progression and chronology audit only; no Chapter Three, Mira systems review, merge/rebase or APK work.

---

# Latest execution checkpoint — 28 December 2026 (mainline chronology and schedule audit)

- Compared all 40 required Chapter Two screenplay entries against `src/world/daily-loop.ts` on current main `c9f2d021b12c2bac2d4a476654a45d1b0b026df0` (blob `3c2251f3ca820b4c228ce4b013359fd44861afed`). Named-resident story windows align with the authored day/period/location schedule; the shared-square Saturday-afternoon anchors align with the eligible residents' presence.
- Confirmed C2-28 morning and afternoon remain independent segments. C2-62 is a family-at-home night coda, not a claim that the grandparents are available for a free-roam visit during their wind-down period.
- No schedule or screenplay correction was warranted. Updated expansion plan and narrative audit. No system/schedule implementation files changed.
- PR #283 remains open/draft/unmerged, with `mergeable: false`; current head before this documentation batch was `73ca4cedc25ebb8449d06a44504287c38a3c5498`. No PR comments. No exact-head push or pull_request workflow run; no test/build or measured-runtime claim.
- Continue Chapter Two character-progression/chronology audit. No Chapter Three, Mira systems review, merge/rebase or APK work.

---

# Latest execution checkpoint — 28 December 2026 (seven-choice payoff and recovery-chain audit)

- Refreshed PR #283 and its branch before continuing. PR is open, draft, unmerged and currently reports `mergeable: false`; branch `avi/chapter-two-mainline-expansion-1` is at `54acdd36eeb048729d5a0cda4c5b369f246fa2b1`. No PR comments were returned.
- Re-read the current master screenplay's seven major choices and matched callbacks: C2-01/C2-12/C2-14, C2-28/C2-14, C2-43/C2-22, C2-47/C2-14, C2-58/C2-26, plus C2-60's actual-Isha-conversation gate.
- Checked Meera's C2-17 → C2-59 → C2-47 first-meeting recovery chain and C2-61's met-Meera home-visit gate. No unsupported meeting, consent, invitation or attendance claim was found.
- No screenplay change was warranted. Updated the expansion plan and narrative audit with the specific checks and defer rationale.
- No GitHub Actions runs are associated with the current head for `push` or `pull_request`. No test/build pass or measured runtime is claimed. The previous selected-path estimate is not refreshed by this documentation-only audit.
- Chapter Two only. Continue with the remaining character-progression and chronology audit; no Chapter Three, Mira systems review, merge/rebase or APK work.

---

# Latest execution checkpoint — 28 December 2026 (town-texture audit)

- Continued the Chapter Two full-scene audit on PR #283 after refreshing the branch. The previous head was `c4aef34d0ef487ee39b03fea40da0731905eb908`; PR remained open/draft/unmerged with no comments or exact-head workflow runs.
- Audited C2-16, C2-52, C2-54 and C2-56 in full. No new prose was warranted: the existing Basavaraj route exercise, Nikhil café exchange, Kavya bakery sequence and Ravi family/store recognition each have distinct concrete progression. Avoided adding generic customer interactions.
- Updated the expansion plan, narrative audit and handoff. No screenplay or runtime changes.
- Selected-path recount and exact-head CI remain pending. No current route count, runtime or test pass is claimed.
- Chapter Two only; no Chapter Three, Mira systems review, merge/rebase or APK work.

---

# Latest execution checkpoint — 28 December 2026 (C2-32 / C2-50 / C2-60 audit)

- Refreshed PR #283 before continuing. It remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`; pre-audit head `2e33b71895c8988ebe2c43a8ba578d755eeccbb7`. No PR comments or exact-head workflow runs were present.
- Audited C2-32, C2-50 and C2-60 against adjacent family/character material. No new screenplay prose was warranted: C2-32's household disagreement and travel memory are distinct from C2-62's book memory; C2-50 already gives Ajji a specific independent market outing; C2-60 already has a complete Isha-owned coursework progression and friendship callback with Tara.
- Updated the expansion plan and narrative audit with the defer rationale. No screenplay, route, choice, cast, schedule, flag, task or system changed.
- Selected-path recount remains pending on the current screenplay head. No route count, runtime, CI or test pass is claimed.
- Continue Chapter Two only; no Chapter Three, Mira systems review, merge/rebase or APK work.

---

# Latest execution checkpoint — 28 December 2026 (C2-62 family midpoint)

- Refreshed PR #283 before editing. It remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`; the pre-edit head was `0d2294c8fc9c68b7142c6b40021188fd619d4321`. No PR comments or exact-head workflow runs were present at that head.
- Added a short, specific childhood memory to C2-62: Ajji remembers Candy bringing books on visits but leaving them packed until the final evening; Ajja remembers Candy telling him the ending on the way home. The memory gives the present act of putting the book in the drawer a personal echo without changing the scene's no-obligation boundary.
- Updated the master screenplay, narrative consolidation audit and Chapter Two expansion record. No new choice, character, location, schedule, flag, task, system, relationship gate or recurring obligation.
- Exact-head parser, CI and selected-path recount remain pending. Do not reuse the previous arithmetic estimate as a current verified count. No runtime integration or timed playthrough is claimed.
- Continue Chapter Two only. No Chapter Three, Mira systems review, merge/rebase or APK work.

---

# Latest execution checkpoint — 28 December 2026 (Chapter Two first expansion batch)

- PR #283 remains open, draft and unmerged; branch `avi/chapter-two-mainline-expansion-1`. Refresh the live head/CI before exact-head claims; do not merge or rebase during the active story pass.
- Screenplay changes: C2-14 closing-reflection consolidation; C2-53 Devika's personal-reading exchange; C2-26 Rohan's independent solo-game exploration; C2-48 Tara's personal connection to playing music. No new major choice, NPC, location, schedule, flag, system or recurring obligation.
- C2-48 was compared against C2-37 and only the non-duplicative personal-music beat was added; the later rehearsal outcome remains in C2-37.
- The verified #2962 baseline was 51,823 / 51,884 / 52,011. The four prose-only edits net +758 words under the parser's exact Unicode token pattern, producing **52,581 / 52,642 / 52,769**. Shortest remains 19,419 words below the 72,000-word floor. This is an arithmetic update; no exact-head CI run or measured runtime is claimed.
- Screenplay, narrative audit, expansion plan, handoff and PR description have been refreshed. Chapter Two only; no Chapter Three, systems work, Mira coordination unless she communicates first, merge/rebase or APK packaging.

---

# Latest execution checkpoint — 28 December 2026 (C2-14 close and three character-led additions)

- Live PR #283 is **open, draft and unmerged**. Exact current branch head: `d449c1ce8d631bf46cf9e624cb79bfff761e606e`; branch `avi/chapter-two-mainline-expansion-1`; base SHA `912dd4f2667a7a6112468115667c1c9915576d23`. PR metadata reports `mergeable: false`. Do not merge or rebase during the Chapter Two story pass.
- Latest observed main head: `2d2a2bc2700d62041da6393455eeccf5aa521b9d`. The branch was 526 commits ahead and 0 behind main at the latest compare; this does not remove the mergeable=false state or authorise integration.
- C2-14 closing reflection was tightened without changing its seven existing callback/knowledge paths or the single closing acknowledgement.
- C2-53 gained Devika's personal-reading exchange after she closes work; C2-26 gained Rohan's independent solo-game exploration; C2-48 gained Tara's personal connection to playing music. C2-48 was compared with C2-37 first; repeated transition-test material was deliberately not added.
- Screenplay edits: `bc876a44043adaa83b9dd68a76e79417b40f3eb5` (C2-14), `8faa98c944b2173285a924b080ae467c563c7bf8` (C2-53), `75875bf27dbcec8378641b4aeb70cebbd4865a83` (C2-26), `3eff89c727e1c653e68ce1f9ddc3a95db6dbb519` (C2-48), followed by route-status documentation commit `d449c1ce8d631bf46cf9e624cb79bfff761e606e`.
- Narrative audit, expansion plan, screenplay route-status note and PR description were refreshed. The last verified selected-path result (51,823 / 51,884 / 52,011) is historical; no updated route count or exact-head CI pass is claimed for the new edits. Latest visible Verify game run remains #2962 on older commit `ebf2bee28fee0b5dbecc5db9e26ce1da5d23ede6`.
- Continue Chapter Two only. No Chapter Three, gameplay systems, Mira review/coordination unless she communicates first, merge/rebase or APK packaging.

---

# Latest execution checkpoint — 28 December 2026 (C2-48 Tara expansion)

- PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`; refresh exact head/CI before claims. No merge or rebase during the active Chapter Two pass.
- C2-14 received a closing-reflection consolidation. C2-53 gained Devika's personal-reading exchange after she closes work. C2-26 gained Rohan's independent solo-game exploration beat. Their screenplay commits are recorded below in earlier checkpoints.
- C2-48 now includes a short personal music beat: Tara remembers that she enjoys playing with the group, not only perfecting the transition. This is distinct from C2-37's later group-test outcome. Tara still owns the next rehearsal and no final arrangement is locked. Screenplay commit: `3eff89c727e1c653e68ce1f9ddc3a95db6dbb519`.
- The narrative audit and expansion plan record the new beat. Exact-head route recount/CI are pending; the previous 51,823 / 51,884 / 52,011 count is stale.
- Continue Chapter Two only. No Chapter Three, gameplay systems, Mira review/coordination unless she communicates first, merge/rebase or APK packaging.

---

# Latest execution checkpoint — 28 December 2026 (C2-26 Rohan expansion)

- PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`. Refresh live head and workflow state before making exact-head claims; do not merge/rebase during this story pass.
- C2-14 closing-reflection audit is recorded; screenplay commit `bc876a44043adaa83b9dd68a76e79417b40f3eb5`.
- C2-48 was compared against C2-37 and deferred because both already use the same rehearsal-transition test and Tara's decision to stop revising alone.
- C2-53 now has a personal-reading beat after Devika closes her work; screenplay commit `8faa98c944b2173285a924b080ae467c563c7bf8`.
- C2-26 now has a distinct solo-game exploration beat showing Rohan's independent gaming taste and his preference for optional discovery. It does not create a new game title, group event or recurring play obligation. Screenplay commit `75875bf27dbcec8378641b4aeb70cebbd4865a83`.
- Narrative audit and expansion plan record both additions. Exact-head route recount/CI are pending; the previous 51,823 / 51,884 / 52,011 parser count is stale.
- Continue Chapter Two only. No Chapter Three, gameplay systems, Mira review/coordination unless she communicates first, merge/rebase or APK packaging.

---

# Latest execution checkpoint — 28 December 2026 (C2-53 Devika personal-evening expansion)

- PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`; refresh live head and CI before making status claims. Do not merge or rebase during the active Chapter Two story pass.
- C2-14 received a light closing-reflection consolidation. The screenplay commit is `bc876a44043adaa83b9dd68a76e79417b40f3eb5`; audit recorded in `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`.
- Compared C2-48 against C2-37 before expansion. Both already use the same longer/shorter rehearsal-transition test and Tara's decision to stop revising alone, so C2-48 is deferred rather than padded.
- Expanded C2-53 with a brief, character-specific reading exchange after Devika closes her work for the night. It adds personal texture and dry humour without another legal-boundary explanation. Screenplay commit: `8faa98c944b2173285a924b080ae467c563c7bf8`.
- The expansion plan and narrative audit were updated. Exact-head route recount and CI verification are pending; the earlier 51,823 / 51,884 / 52,011 count is stale after C2-14/C2-53 edits.
- Continue Chapter Two only. No Chapter Three, systems work, Mira review/coordination unless she communicates first, merge/rebase or APK packaging.

---

# Latest execution checkpoint — 28 December 2026 (C2-14 closing audit)

- Refreshed PR #283: open, draft, unmerged; branch `avi/chapter-two-mainline-expansion-1`; live head before this checkpoint was `c12404a43966962f48c1319b03132ce9ecdc6afb`; base SHA `912dd4f2667a7a6112468115667c1c9915576d23`. Main was observed at `2d2a2bc2700d62041da6393455eeccf5aa521b9d`; the branch is 526 commits ahead and 0 behind main. PR metadata still reports `mergeable: false`. Do not merge or rebase during the active story pass.
- C2-14 closing reflection received a light editorial consolidation. Removed a repeated date-transition statement, combined two overlapping reflections about unresolved matters and ordinary conversations, and gave the house/morning beat a cleaner lead-in to Arjun's existing message. Preserved every existing choice callback, knowledge/attendance condition, the single close acknowledgement and the no-relationship-award boundary.
- Screenplay commit: `bc876a44043adaa83b9dd68a76e79417b40f3eb5`. Narrative audit and expansion plan were updated in subsequent documentation commits. Exact-head verification and route recount are pending; do not reuse the previous 51,823 / 51,884 / 52,011 count as current.
- The next narrative pass is an expansion audit, not a padding pass. Candidate order and duplication safeguards are recorded in `docs/CHAPTER-2-MAINLINE-EXPANSION.md`. Compare C2-48 against C2-37 first; if it duplicates the rehearsal transition already written, move to C2-53. Then deepen Meera, Ananya, Rohan, family and household arcs only where new action or relationship progression is genuinely missing.
- Continue Chapter Two only. No Chapter Three, gameplay systems, Mira review/coordination unless she communicates first, merge/rebase or APK packaging.

---

# Latest execution checkpoint — 28 December 2026 (C2-45 repeated lesson beat removed)

- Live PR #283 remains **open, draft and unmerged**. The live branch before this editorial correction was `ec54b50b293b0c2df2fb83aa3bfce90b2f18f5d8`; latest `main` observed was `7b2cb480edafb9b82431925b237b6232f1d4891d`. Verify the post-edit branch head and its workflow before claiming exact-head verification.
- Verify game **#2910 passed** on the pre-edit documentation head `ec54b50b293b0c2df2fb83aa3bfce90b2f18f5d8`: story/relationship validation, TypeScript checking and Vite production build passed. It does not verify the new C2-45 screenplay edit.
- C2-45 had a second, redundant paraphrase of the student-observation/lesson-adjustment exchange after the scene had already established it. The repeat was consolidated into one concrete action: Kavitha moves the student's photograph ahead of the textbook diagram and leaves room for the class to question the example. The repeated Sandeep restatement was removed.
- No character decision, choice, cast, schedule, location, route flag or runtime contract changed. No new content was added to inflate the route. The route parser must be rerun on the exact new screenplay head; do not reuse the #2902 count as current.
- Continue **Chapter Two only**. No Chapter Three, systems work, Mira review/coordination unless she communicates first, merge or rebase.

---

# Latest execution checkpoint — 28 December 2026 (C2-22 / C2-37 / C2-32 / C2-50 / C2-15 / C2-16)

- Live PR #283 remains **open, draft and unmerged** on `avi/chapter-two-mainline-expansion-1`. Verify the live branch head at resume; this handoff records the screenplay/parser verification commit below and the documentation-only refreshes that followed. Latest main observed: `7b2cb480edafb9b82431925b237b6232f1d4891d`. PR base SHA remains `912dd4f2667a7a6112468115667c1c9915576d23`; do not merge or rebase while the Chapter Two story pass is active.
- Verify game **#2902 passed** on exact screenplay/parser head `d1cfb1e454dc57a50cce4d3661ccc465fe656336`: story/relationship validation, **725/725 tests**, TypeScript checking and Vite production build all passed. The subsequent branch commits `4a5599e`, `cfcfbc2` and `af39911` are documentation-only refreshes; verify the latest docs-head workflow before calling the entire current branch green.
- Exact selected-path count from #2902: **54,076 shortest / 54,137 representative / 54,264 longest** player-facing words across 40 required entries and seven major choices, assuming full attendance/full cast. Parser exclusions: 15 first-meeting recovery blocks / 866 author-only words; one household-memory catalogue / 40 author-only words; Candy-only C2-22 presence fallback; C2-28 morning; optional C2-41/C2-63; author/continuity material. At 240 WPM the shortest estimate is about **3 h 45 min**, still **17,924 words below** the 72,000-word lower target. This is not measured runtime; the approved 5–6-hour target remains unmet.
- Narrative changes in this pass:
  - C2-22 now occurs at the existing square noticeboard. Isha's dialogue is conditional on Candy having met her and her being present; otherwise a self-contained Candy-only notice reading is used. The route parser counts the Isha-present full-attendance version and excludes the fallback.
  - C2-37's recap now matches C2-12's actual trial observation; Tara's rehearsal decision remains within her own music group.
  - C2-32's veranda seat move now follows Ajji testing the passage with the tray.
  - C2-50 removes a duplicated market question; the route matrix now describes Leela's short working exchange accurately.
  - C2-15 fixes a malformed speaker label and trims a repeated bench observation/decision question. C2-16 removes repeated route advice while preserving Basavaraj's established auto-driver role and Candy's directions practice.
- Updated together: screenplay, route/knowledge matrix, narrative consolidation audit, longform campaign status, PR description and this handoff. No new choice, NPC, principal home, location, schedule, job, chore, gameplay system or romance route was introduced. No Mira-owned files were changed.
- No manual playthrough, Android-device test, APK build, runtime integration or verified Chapter Two duration is claimed. Continue **Chapter Two only**, one chapter at a time; do not start Chapter Three, review Mira's systems, coordinate with Mira unless she communicates first, or begin APK work.

---

# Latest execution checkpoint — 28 December 2026 (C2-42 trim verified)

- Refreshed live repository state: PR #283 remains **open, draft and unmerged** on `avi/chapter-two-mainline-expansion-1`. Exact current branch head: `cca2f0af291c89ee334ce4137d47ae3a30cbba36`. Current main observed: `a315fc5e243ecaeea32eea1581203457756fbdf2`. Do not merge or rebase during the Chapter Two story pass.
- **Verify game #2883 passed on the exact current branch head** `cca2f0af291c89ee334ce4137d47ae3a30cbba36`: story/relationship validation passed, TypeScript checking and Vite production build succeeded. The run also executed the Chapter Two route-counter test.
- Exact route-counter output from #2883: **54,297 shortest / 54,358 representative / 54,485 longest** player-facing words across 40 required entries and seven major choices. These are full-attendance/full-cast selected-path estimates, not measured runtime. The shortest route is **17,703 words below** the 72,000-word lower target. Do not pad to close the gap; continue the chapter-order narrative, continuity and repetition audit, then expand only where a real character/story gap exists.
- The route counter excludes optional C2-41/C2-63 and C2-28 morning, author/continuity text and first-meeting recovery alternatives; it jointly selects the existing choice/callback branches. No timed story-only playthrough, manual playtest, Android-device test or APK build is claimed.
- Latest screenplay change remains C2-42's garden-question repetition trim; the screenplay head is `a84d105656d12e0a57a5c335b5132392afb90a87`. Latest handoff/docs refresh is the branch head above. No gameplay code or Mira-owned systems were changed.
- Continue **Chapter Two only**, one chapter at a time. Preserve the seven major choices, resident-presence/knowledge gates, current chronology and C2-14 close. Do not start Chapter Three, review Mira's systems, coordinate with Mira unless she communicates first, or begin APK work.

---

# Latest execution checkpoint — 28 December 2026 (C2-42 repetition trim)

- Added the C2-46 attended-only client-room callback to C2-14 and updated the route matrix. Then removed a repeated garden question/answer in C2-42; Deepa's plant-care boundary, conditional offer, children's classroom insight and permission boundary remain intact.
- Screenplay commits: C2-46 callback `fbad56b92168bf553d9b59b7e920f2f0f28b0c40`; latest C2-42 trim `a84d105656d12e0a57a5c335b5132392afb90a87`.
- Verify #2879 was queued for the C2-46 callback head. The new C2-42 edit requires a fresh exact-head run; do not claim either pending commit verified until its run completes.
- Previous exact parser count remains 54,267 / 54,328 / 54,455 from the earlier screenplay head. Recount on the latest exact-head run.
- Chapter Two only. No new choice, cast, location, schedule, flag, task or system; no Chapter Three or Mira systems work.


# Latest execution checkpoint — 28 December 2026 (C2-46 closing callback)

- Verify #2876 passed on screenplay commit `bb57a0e7189fce5e5a2a035df42561a78443e4e4`; Verify #2877 passed on the following documentation head. The run on the latest callback edit is pending.
- Added a conditional C2-46 callback to C2-14: only a player who attended Ananya's client-room follow-up remembers the client's chair adjustment, the improved route and the remaining lighting question. It does not claim the room project is finished.
- Updated the route matrix to reflect the attended-only callback. No choice, flag, schedule, cast, location, task or system was added.
- Latest screenplay commit: `fbad56b92168bf553d9b59b7e920f2f0f28b0c40`. The preceding exact-head route estimate was 54,267 / 54,328 / 54,455; refresh it after verification rather than reusing it as the new count.
- Continue Chapter Two only. Do not start Chapter Three, review systems, coordinate with Mira unless she communicates first, or merge/rebase PR #283.


# Latest execution handoff — 28 December 2026 (C2-46 Ananya editorial pass)

- PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`.
- C2-46 was tightened by removing 356 characters of repeated explanation around diagnosing a client's room and testing a reversible furniture arrangement. The client's original concern, Ananya's two practical options, the client's independent trial, the newly noticed lighting issue, and the separate low-pressure exchange about Candy's own room remain.
- No choice, cast, location, scene window, flag, schedule, system or Candy responsibility changed.
- Screenplay commit: `bb57a0e7189fce5e5a2a035df42561a78443e4e4`. Verify game #2874 passed on the immediately preceding head `2a052061781faf8ceb6297b5411c396dd61f9b57`; this new screenplay commit requires its own exact-head verification. Do not reuse the preceding pass as evidence for this edit.
- Route parser has not yet been refreshed for this screenplay commit. Do not publish a new route count until exact-head verification completes.
- Continue Chapter Two only. Preserve seven major choices, presence/knowledge gates and current scene windows. Do not start Chapter Three, review systems, coordinate with Mira unless she communicates first, or merge/rebase PR #283.


# Latest execution checkpoint — 28 December 2026 (C2-54 bakery-craft trim)

- **PR #283** remains open, draft and unmerged. Continue Chapter Two only. Latest screenplay commit: `9c024f99da755d515eb71c27e85791659607b8ce`; refresh the PR head before relying on the final branch SHA.
- C2-54 was reviewed for repeated explanations after the earlier monsoon/batch-size trim. Removed a redundant summary of demand uncertainty, combined the duplicate bun-inspection description, removed a second explanation of the timer/dough boundary, and removed a repeated smaller-batch summary before the rain interruption. The four distinct beats remain: demand uncertainty, customer promise boundary, baking judgement and monsoon adjustment.
- Earlier in this pass, C2-42's repeated early child-drawing/consent explanation and repeated plant-boundary sentence were removed; C2-57's duplicated cupboard/fan exchange was removed. C2-46 was checked and remains correctly labelled as Ananya's client-room follow-through plus a personal Candy exchange.
- No choices, scene windows, cast, locations, flags, schedules, systems or Candy responsibilities changed. **Fresh route count and exact-head CI are pending**. Do not publish a new count or claim verification until the latest branch head has a completed successful run.
- Do not start Chapter Three, review Mira's systems, coordinate with Mira unless she communicates first, merge or rebase, or begin APK work.

---

# Latest execution checkpoint — 28 December 2026 (C2-42 / C2-57 repetition pass)

- **PR #283** remains open, draft and unmerged. Branch: `avi/chapter-two-mainline-expansion-1`. Latest screenplay commit: `f84a8690c0383555e8d54e5ef88db3995c140930`; latest branch head at this checkpoint is the audit-doc follow-up commit (refresh PR metadata before relying on the exact SHA).
- Rechecked the current Chapter Two screenplay and found a duplicated early explanation in C2-42: the initial child-drawing example and consent explanation repeated the later, fuller classroom discussion. Removed the early duplicate while preserving the detailed discussion and Deepa's permission boundary. Also removed one repeated plant-maintenance boundary sentence.
- C2-57 repeated the cupboard/fan exchange after it had already happened earlier in the same call. Removed the second exchange and its repeated call-stage housekeeping; the first exchange and later emotional conversation about missing family remain.
- Rechecked C2-46 against the screenplay, route matrix and consolidation audit. It correctly represents Ananya's client-room follow-through from C2-51 plus a brief personal conversation about Candy's own room; it is not a shared-square scene. No route-matrix relabelling was needed.
- No choices, scene windows, cast, locations, flags, schedules, systems or Candy responsibilities changed. **Fresh route count and exact-head CI are pending**; do not quote an updated count or claim this edit is verified until the latest branch head has a completed successful run.
- Continue Chapter Two only. Do not start Chapter Three, review Mira's systems, coordinate with Mira unless she communicates first, merge or rebase, or start APK work.

---

# Latest execution handoff — 28 December 2026 (C2-45 exact-head verification)

- **PR #283** remains open, draft and unmerged. Current branch head at this checkpoint: `554cc2ebfd28356cb15eea92da225d222c4582a1`; latest screenplay head: `30a97290f12775ac4fde173c0bc35e4a924b1fad`.
- **Verify game #2863 passed** on the exact screenplay head `30a97290f12775ac4fde173c0bc35e4a924b1fad`: story/relationship validation passed, **717/717 tests passed**, TypeScript checking and Vite production build succeeded.
- Fresh route parser output from #2863: **54,900 shortest / 54,961 representative / 55,088 longest** player-facing words across 40 required entries and seven major choices. Full-attendance/full-cast selected-path estimates, not measured runtime. The shortest path is **17,100 words below** the 72,000-word minimum target. Do not pad merely to close the gap.
- C2-45's repeated teaching explanation was trimmed by 1,430 characters. Its delivery decision, Tara pickup uncertainty, Kavitha's classroom detail, couple chemistry and note source for C2-25 remain.
- **Verify game #2864** is running on the latest documentation-only head `554cc2ebfd28356cb15eea92da225d222c4582a1`. #2863 is the exact screenplay verification; #2864 must complete before claiming the latest documentation head is green.
- Chapter Two only. Keep the seven major choices, continuity/presence gates, cast and scene windows intact. Do not start Chapter Three, review systems, coordinate with Mira unless she communicates first, or merge/rebase.

---

# Latest execution handoff — 28 December 2026 (C2-45 Nayak scene pass)

- **PR #283** remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`. Latest screenplay head: `30a97290f12775ac4fde173c0bc35e4a924b1fad`.
- **Verify game #2859** passed on `c012f62b5b2711d58cbc5ac1551b5c0923746435`; **712/712 tests passed**, story/relationship validation passed, TypeScript checking and Vite production build succeeded.
- **Verify game #2861** passed on documentation head `48afa569927b5cc494a0f2702b983477b6e85077`; it independently reports the same **712/712** passing test suite and successful type-check/build.
- Exact route parser output from #2861: **55,165 shortest / 55,226 representative / 55,353 longest** player-facing words across 40 required entries and seven major choices. This count includes the C2-21 edit but predates the C2-45 trim in `30a9729`. It is a full-attendance/full-cast selected-path estimate, not measured runtime.
- C2-45 was shortened by 1,430 characters: removed a repeated second explanation of Kavitha's teaching approach and retained a concise moment between Kavitha and Sandeep showing their different perspectives. The delivery decision, Tara pickup uncertainty, lesson example, availability boundary and note source for C2-25 remain.
- **Verify game #2863** is running on exact screenplay head `30a97290f12775ac4fde173c0bc35e4a924b1fad`. Refresh the route count from that run and do not claim pass until complete.
- Chapter Two only. Keep all seven major choices, continuity/presence gates, cast and scene windows unchanged. Do not start Chapter Three, review systems, coordinate with Mira unless she communicates first, or merge/rebase.

---

# Latest execution handoff — 28 December 2026 (Kiran C2-21 editorial pass)

- **PR #283** remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`. Latest screenplay commit: `c012f62b5b2711d58cbc5ac1551b5c0923746435`.
- C2-21 was tightened after comparing it with C2-44. The later scene now keeps the specific paving-photo report, Kiran's response boundary and one distinct consultancy example about a measured doorway clearance that did not reflect how people used the room. Repeated explanations about what a photograph can prove and how a neighbour's request can become an assumed repair promise were removed.
- **Verify game #2859** was queued/running on exact screenplay commit `c012f62b5b2711d58cbc5ac1551b5c0923746435` at this checkpoint. Do not claim it passed until the run completes. Refresh the route parser from that exact-head run before publishing a new count.
- The last confirmed parser output remains **55,506 / 55,567 / 55,694** from the preceding screenplay head `063415132518285fb932f88fd5ec8378949b6ae8`; it does not include the C2-21 trim. The 72,000–86,400 target remains unmet.
- Chapter Two only. No choice, cast, location, scene window, flag, schedule, system or Candy responsibility changed. Do not start Chapter Three, review systems, coordinate with Mira unless she communicates first, or merge/rebase.

---

# Latest execution handoff — 28 December 2026 (exact-head verification refresh)

- **PR #283** remains open, draft and unmerged. Branch: `avi/chapter-two-mainline-expansion-1`. Exact current head: `063415132518285fb932f88fd5ec8378949b6ae8`; current `main`: `dce537c9825da631275ce800a52ef2ce2f6fca5b`. Do not merge or rebase during the Chapter Two story pass.
- **Verify game #2855** completed successfully on the exact current head. Story and relationship validation passed; **712/712 tests passed**; TypeScript checking and the Vite production build succeeded. The build retains a non-fatal large-chunk warning. This is CI evidence only, not a manual playthrough, Android-device test or APK verification.
- **Fresh Chapter Two route parser output from that exact head:** **55,506 shortest / 55,567 representative / 55,694 longest** player-facing words across 40 required entries and seven major choices. Full-attendance/full-cast selected-path estimates; not typical-playthrough totals or measured runtime. The representative path uses the lower median-length branch in each matched choice group.
- **Target gap:** shortest route is **16,494 words below** the approved 72,000-word minimum (72,000–86,400 target). This is a diagnostic gap, not a quota to pad. No 5–6 hour runtime claim; no timed story-only playthrough exists.
- **Latest narrative pass:** C2-54, C2-56, C2-57 and C2-58 repetition/continuity trims are included. No choices, scene windows, cast, locations, flags, schedules, systems or Candy responsibilities changed.
- **Next:** continue Chapter Two only, one chapter at a time. Keep the seven major choices, presence/knowledge gates, optional-scene status and character ownership intact. Do not start Chapter Three, review systems, coordinate with Mira unless she communicates first, merge/rebase, or claim runtime/APK validation.

---

# Latest execution handoff — 28 December 2026

## Latest continuation checkpoint — 28 December 2026 (C2-54 / C2-56 / C2-57 / C2-58 editorial pass)

- **Current screenplay head:** `063c5c83cbf92a6d2a5bf3497fa1960c314bb4ca` on `avi/chapter-two-mainline-expansion-1`, PR #283 (open, draft, unmerged).
- C2-54 was trimmed to remove repeated explanations of batch sizing, customer promises and baking-quality checks while retaining Kavya's smaller-batch decision, her boundary around holding fresh buns, and the rain/dough adjustment.
- C2-56 was tightened by removing a second customer-stockout example that repeated the earlier out-of-stock/alternative explanation. Ravi's first customer exchange, his long familiarity with the grandparents, and the personal childhood-memory payoff remain.
- C2-57's family-call timeline was corrected: Nandini now says Candy has been in town nearly two weeks, consistent with the 8 June arrival and the Sunday 21 June call.
- C2-58 was tightened by removing a repeated explanation of Rohan interpreting an early departure as a judgement of his hosting. The four invitation outcomes, Candy's own disclosure about joining conversations, and Rohan's choice to keep the invitation low-pressure remain.
- The route parser and full verification workflow have not yet completed on the current screenplay head. Do not record a new route count or claim the latest edits passed until an exact-head run completes.
- Current `main` at the latest check: `dce537c9825da631275ce800a52ef2ce2f6fca5b`. PR base remains `912dd4f2667a7a6112468115667c1c9915576d23`; branch divergence is **402 ahead / 134 behind**. Do not merge or rebase during the Chapter Two story pass.
- Scope remains Chapter Two only. No new choice, scene window, cast member, location, flag, schedule, system or Candy responsibility was added. No Chapter Three, systems work or Mira coordination.

## Latest continuation checkpoint — 28 December 2026

- Live PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`. Latest verified screenplay head: `952d3226200535b600fdf783beca1e71a231c079`.
- Verify game run **#2847** passed on exact screenplay commit `952d3226200535b600fdf783beca1e71a231c079`: story/relationship validation passed; **711/711 tests passed**; TypeScript checking and the Vite production build succeeded. The build still reports a non-fatal large-chunk warning.
- Exact Chapter Two route parser output on that commit: **56,187 shortest / 56,248 representative / 56,375 longest** player-facing words across 40 required entries and seven major choices. At 240 WPM, shortest is about **3 h 54 min**, still **15,813 words below** the approved 72,000-word lower target. These are full-attendance/full-cast selected-path estimates, not measured runtime or proof that all screenplay entries are implemented in the game.
- Parser exclusions: **15 first-meeting recovery blocks / 866 author-only words** and **one household-memory catalogue / 40 author-only words**. Representative is the lower median-length branch for each matched choice group, not a typical route.
- The current screenplay contains **83,391 raw words across 42 top-level C2 sections**, including mutually exclusive branches, optional material and author-facing text. This is not a route count.
- C2-23's duplicated second ending and C2-42's repeated early explanation of the student drawings were removed. The later, fuller C2-42 drawing discussion remains.
- C2-37's rehearsal payoff was revised to show the group actually testing the longer and shorter transitions, hearing why each works in a different context, and keeping a flexible working version. Tara retains ownership with her group; no new choice or final arrangement was added.
- C2-15 and C2-32 received small Ajja voice refinements to replace overly polished aphorisms with more ordinary, specific speech. Earlier C2-45 and C2-57 repetition/continuity corrections remain in the verified branch.
- No story choice, scene window, cast member, location, flag, schedule, system or Candy responsibility was added or removed in this latest pass.

## Current authority and scope

- Repository source of truth: `candy222006/the-neighbours-remaster`.
- Active PR #283, “Deepen Chapter Two's family and resident arcs”, remains open, draft and unmerged. Branch: `avi/chapter-two-mainline-expansion-1`. Latest verified screenplay head: `952d3226200535b600fdf783beca1e71a231c079`; base: `912dd4f2667a7a6112468115667c1c9915576d23`.
- Current `main` at this check: `9951fdac31c68ac6cb6fde23c6cbc15daaa9e117`. The story branch is **401 commits ahead and 133 behind**. Do not merge or rebase during the story pass; reconcile divergence only after Chapter Two is complete.
- Chapter Two is the only active story chapter. Do not start Chapter Three, review systems or coordinate with Mira unless she communicates first.
- Candy does not want interim builds or playtests; he will play when the game is complete and the APK is being compiled.

## Narrative priorities

Continue the chronological Chapter Two voice and continuity audit. Expand only genuine gaps in character progression, relationships or consequential events; do not pad repeated themes. Preserve all seven major choices, first-meeting recovery, knowledge ownership, schedule/presence gates, resident ownership of decisions and the C2-14 close. The 72,000–86,400 player-facing-word target remains unmet. No measured runtime or timed story-only playthrough exists.

## Current handoff override — 28 December 2026 (C2-62 family midpoint deepening)

- **Latest screenplay commit:** `0e699b8f00580a126b83a89927c64cbc18a4df99` on `avi/chapter-two-mainline-expansion-1`, PR #283.
- Added a short, natural exchange to C2-62: Ajja asks Candy about the science video, follows the basic idea of a gravity assist, and leaves with a question to ask another day. This gives Ajja curiosity and a small shared point of connection without turning him into an exposition device or making Candy responsible for teaching him.
- No new NPC, location, choice, flag, schedule, task, system or Candy responsibility. Existing family scene window and cast unchanged.
- The latest confirmed exact-head CI remains Verify game #52288160489 on the preceding screenplay head `2d9db8e38bf6ba48b3499df3e9b3ab9200db5690`: all steps passed, including story/relationship validation, **677/677 tests**, TypeScript and Vite production build. This is not yet verification of the new C2-62 commit.
- The exact parser output on that preceding head was **55,697 shortest / 55,735 representative / 55,820 longest**. Full-attendance/full-cast selected-path estimates, not typical playthrough or measured runtime. The C2-62 addition is not included. The 72,000–86,400 target remains unmet.
- **Next:** continue Chapter Two only; refresh exact-head CI and parser after the latest commit. No Chapter Three, systems work, Mira coordination, merge or rebase.

---

## Current handoff override — 28 December 2026 (C2-52 verification refreshed)

- **PR #283** remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`. Exact head: `d7009e9aa1409d920f8710bd3eaa02964cd80475`.
- Exact-head GitHub Actions **Verify game #52287677625** completed successfully on that head. Story and relationship validation passed; **677/677 tests passed**; TypeScript type-check and Vite production build succeeded. The build emitted the existing large-chunk warning; it did not fail.
- The exact-head route parser reports **55,550 shortest / 55,588 representative / 55,673 longest** player-facing words under its full-attendance/full-cast assumptions across 40 required screenplay entries and seven major choices. These are selected-path estimates, not typical-playthrough totals or measured runtime. The shortest estimate is **16,450 words below** the approved 72,000-word lower target. The 72,000–86,400 target remains unmet; no 5–6 hour runtime claim.
- This verified head includes the C2-52 Nikhil customer-feedback exchange. No new named NPC, location, choice, flag, schedule, task, system, customer roster or Candy responsibility was added.
- **Next:** continue substantive Chapter Two-only story work, prioritising distinct character/family progression rather than padding. Keep the seven major choices and all existing knowledge/presence gates intact. Do not start Chapter Three, work on systems, initiate Mira coordination, merge or rebase. Re-run exact-head verification and the parser after the next screenplay change.

---

## Current handoff override — 28 December 2026 (C2-52 Nikhil scene deepening)

- **Latest story commit:** `aec17dc0ac66796d392c770c83b4f387d2e36e40` on `avi/chapter-two-mainline-expansion-1`, PR #283 (open, draft, unmerged).
- Added a short customer-feedback exchange inside existing scene C2-52. Nikhil responds to a customer's comment about sweetness by checking what they mean and offering a practical adjustment, rather than becoming defensive or promising to remember an unstated preference. This gives his quiet hospitality a concrete action beat.
- No new named NPC, location, choice, flag, schedule, task, system, customer roster or Candy responsibility. Existing scene window and cast are unchanged.
- Exact-head CI has **not** appeared for this commit. The previous confirmed run #2628 passed on the prior screenplay head `e20071124ebcd252d40bc780cc9ae1817853fadb`; its 55,306 / 55,344 / 55,429 route totals are now historical and must not be presented as the current count.
- **Next:** continue meaningful Chapter Two-only narrative work. Refresh the route counter and obtain exact-head verification before recording a new count or claiming the latest work is green. Do not start Chapter Three, merge/rebase, work on systems, or initiate Mira coordination.

## Current handoff override — 28 December 2026 (campaign-wide sparse-choice consolidation)

- **User direction:** only a few consequential story choices per chapter; ordinary conversations should not repeatedly interrupt the story with response menus, and missing an optional conversation must not hide mainline content.
- **Choice cadence target:** Chapters One–Seven = **4 / 7 / 3 / 3 / 2 / 3 / 4** major story/dialogue moments. Chapter Two is the longer two-week chapter. Ordinary activity choices (where to go, whether to attend, what to do with free time) remain life-simulation agency and are not counted as major dialogue choices.
- **Chapter One:** added the four-choice editorial map: gathering participation, resident-led task, group-support response, closing reflection. The Sunday family/solo/home route remains an activity decision. Flagged the oversized Sunday callback hub (up to seventeen optional callbacks) for later conversion into a small number of earned, naturally surfaced details rather than a large menu. The existing Chapter One runtime still contains many extra choice arrays; no runtime source was changed in this pass.
- **Chapter Two:** seven major moments remain: C2-01, C2-12, C2-28, C2-43, C2-47, C2-58, C2-60. Secondary prompt-like dialogue in C2-22, C2-43, C2-44, C2-46, C2-47 and C2-49 was converted into continuous authored conversation. Remaining FLOWING DIALOGUE VARIATIONS labels are author-only alternatives, never player prompts. C2-26's game/talk/leave is optional activity flow, not another major story choice.
- **Chapter Three:** exactly three player-facing choice moments (C3-09, C3-11, C3-12). All routine dialogue variants were rewritten as continuous scenes. C3-11 stores one framing memory and C3-17 uses only its matching conditional callback. Sixteen designated main-story sections total approximately **12,493 all-branch scene-body words**, including mutually exclusive branches and stage directions; this is not a route count or verified playtime.
- **Chapter Four:** three major choices remain. Ordinary prompts in C4-01, C4-07, C4-15, C4-18 and C4-20, plus post-choice variants in C4-04 and C4-17, were converted into continuous dialogue.
- **Chapter Five:** two major choices remain. Secondary prompts in C5-14, C5-17, C5-20 and C5-21 were converted; C5-13's choice of where to spend time is ordinary gathering/activity freedom.
- **Chapter Six:** three major choices remain. Secondary prompts in C6-04, C6-05, C6-06, C6-07 and C6-11 were converted.
- **Chapter Seven:** four major choices remain. Secondary prompts in C7-09, C7-10, C7-12 and C7-15 were converted. The C7-15 invitation is an optional encounter, not a relationship gate.
- **Writer-only variants:** remaining FLOWING DIALOGUE VARIATIONS labels in Chapters Two and Four–Seven must be folded into authored conversation during integration; they must never render as player-choice menus.
- **Updated story/design files:** docs/CHAPTER-1-SCRIPT.md, docs/CHAPTER-2-SCRIPT.md, docs/CHAPTER-3-SCRIPT.md, docs/CHAPTER-4-SCRIPT.md, docs/CHAPTER-5-SCRIPT.md, docs/CHAPTER-6-SCRIPT.md, docs/CHAPTER-7-SCRIPT.md, docs/GAME-DESIGN.md, docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md and this handoff. Latest content commit before this handoff update: ba2daeb6e35f65a25301545978b38dfffb357fcc.
- **Repository state:** PR #224 remains the active open draft and is unmerged. Do not merge until the exact current head has a completed green verification run.
- **Scope:** narrative/design documentation only. No gameplay systems, runtime choice resolver, save behaviour, assets, tests, Android build, APK, device test or playthrough changed/performed. Chapter One's runtime remains to be consolidated later; do not claim the campaign-wide target is already implemented in the game.
- **Next:** resume meaningful mainline expansion and the consolidated stateful route audit. Do not review Mira's feature/system work until Candy explicitly asks after story completion.


## Current handoff override — 28 December 2026 (Chapter One and campaign-wide choice cadence)

- **User-facing goal:** a handful of meaningful story choices per chapter, not a menu in every conversation and not a fear that one missed side conversation hides the central story.
- **Campaign cadence target:** Chapter One 4; Chapter Two 7; Chapter Three 3; Chapter Four 3; Chapter Five 2; Chapter Six 3; Chapter Seven 4 major story-choice moments. Chapter Two's longer two-week structure justifies the higher count. These numbers exclude ordinary life-simulation activity choices such as going for a walk, choosing to stay home or deciding whether to attend an outing.
- **Chapter One editorial map:** four major moments are (1) the Friday/Saturday decision about joining the neighbourhood gathering, with one fair Saturday reconsideration; (2) choosing one resident-led Saturday contribution; (3) choosing how to support the group as the work winds down; and (4) the Sunday closing reflection. The Sunday family/solo/home route remains an activity decision, not a major dialogue choice. The lane WhatsApp invitation remains a separate explicit opt-in; the grandparents' deeper memory conversations remain optional discoveries.
- **Chapter One runtime status:** the current executable src/story/chapter-1.ts still contains many more choice arrays, including optional conversation topics and activity routing. This pass changes only the screenplay/design target; no Chapter One runtime data, choice resolver or tests were changed. A later narrative/runtime consolidation must turn routine dialogue menus into continuous conversation while preserving meaningful activity freedom and all route/recovery safeguards.
- **Chapter Three current count:** 16 designated main-story scene sections, approximately 12,495 all-branch scene-body words including mutually exclusive branches and stage directions. This is not a shortest-path count or verified playtime.
- **Updated files:** docs/CHAPTER-1-SCRIPT.md, docs/GAME-DESIGN.md, docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md and this handoff.
- **Scope:** narrative design and screenplay documentation only. No runtime code, tests, features, save behaviour, assets, Android build, APK, device test or playthrough changed/performed.
- **Next:** continue the same choice-density and dialogue-flow consolidation across the remaining chapters, then perform the full stateful route audit and mainline expansion. Do not review Mira's systems/features until Candy explicitly asks after story completion.


## Current handoff override — 28 December 2026 (Chapter Three sparse-choice and dialogue-flow pass)

- **User direction:** Keep only a few consequential dialogue choices per chapter. Ordinary conversations should flow without repeatedly opening a choice menu; the player should not feel they must inspect every conversation to avoid missing the central story.
- **Chapter Three choice map:** exactly three player-facing dialogue-choice moments remain: C3-09 (Meera's paid-use request), C3-11 (Candy's perspective on how Ananya frames the room-design trade-off), and C3-12 (Meera's consent boundary). All other first-draft response variants across the chapter have been converted into continuous dialogue or ordinary scene flow. A screenplay audit found exactly three CHOICE markers and no remaining FLOWING DIALOGUE VARIATIONS labels or 'Candy can ask' menu prompts.
- **C3-11 / C3-17 continuity:** C3-11 now records one of three narrative memories: c3-ananya-route-first, c3-ananya-flexibility-first or c3-ananya-tradeoff-first. C3-17 uses only the matching explanatory callback; if C3-11 was missed, it uses a neutral recap. Candy influences the framing of the explanation, not the client's decision or Ananya's professional ownership.
- **Chapter Three scenes:** C3-13 was consolidated into one continuous rehearsal progression: availability changes, one specific cue is identified and sent for testing; C3-20 carries the later full run. C3-17 was rewritten as a flowing handoff payoff. Ordinary dialogue variants in C3-01, C3-04–C3-06, C3-08, C3-10, C3-13, C3-15, C3-16, C3-19 and C3-20 no longer appear as menu-like screenplay blocks.
- **Chapter cadence audit:** Chapter Two has seven major moments (two existing PLAYER CHOICES anchors C2-01/C2-12 plus five additional CHOICE markers C2-28/C2-43/C2-47/C2-58/C2-60); Chapter Three 3; Chapter Four 3; Chapter Five 2; Chapter Six 3; Chapter Seven 4. This is the screenplay target, not proof of runtime implementation outside the already implemented Chapter Two foundation.
- **Route count correction:** Chapter Three now has 16 designated main-story anchors and approximately 12,542 all-branch scene-body words by mechanical section count. This includes mutually exclusive branches and stage directions, not a shortest-path count or verified playtime. Earlier campaign route totals in the matrix are retired pending a fresh consolidated path audit; the eight-hour normal-playthrough target remains unmet.
- **Files changed in this pass:** docs/CHAPTER-3-SCRIPT.md; docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md; this handoff.
- **Scope:** story screenplay and narrative documentation only. No runtime choice resolver, flags, schedule, save behaviour, feature, asset, tests, Android build, APK, device test or playthrough was changed/performed by this pass.
- **Next:** continue the same sparse-choice audit through remaining screenplay material, then resume mainline expansion and the full consolidated route audit. Do not start reviewing Mira's feature/system work until Candy explicitly asks after story completion.


## Current handoff override — 28 December 2026 (Chapter Two choice-map correction)

- Corrected the Chapter Two choice count to **seven**, not five: existing implemented anchors C2-01 and C2-12, plus screenplay anchors C2-28, C2-43, C2-47, C2-58 and C2-60.
- C2-01 and C2-12 remain the two core shared-space decisions already implemented in the current story foundation. The other five are the intended additional consequential moments for the screenplay consolidation pass.
- Updated docs/CHAPTER-2-SCRIPT.md and docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md. No runtime code changed.
- Chapter Two remains a longer two-week chapter; seven major choices are still sparse relative to its full scene count. Optional ordinary conversations are not intended to create additional menus after the later story pass.


## Current handoff override — 28 December 2026 (grandparents' evening scene flows without a menu)

- **C2-32 — The hour when nobody stops:** converted the seat-position exchange into a single natural sequence. Ajja and Ajji make a small temporary adjustment themselves; Candy is not asked to choose or mediate. The scene then continues into the existing longer-stay family conversation.
- This preserves the household's comfortable disagreement and the rule that Candy is not assigned a chore or made responsible for resolving it.
- **C2-26 — A game without a host** also remains a continuous, menu-free encounter after its rewrite. C2-58 retains the meaningful invitation decision and conditional callback.
- **Updated:** docs/CHAPTER-2-SCRIPT.md. No runtime keys, flags, schedules, resolver logic or save behaviour changed.
- **Next:** continue the chapter-by-chapter dialogue-flow conversion and meaningful mainline expansion. The 5–6-hour Chapter Two target and eight-hour campaign route remain unmet.


## Current handoff override — 28 December 2026 (Rohan scene converted to continuous dialogue)

- **C2-26 — A game without a host:** rewritten as one continuous, menu-free encounter. Candy and Rohan play a short round, talk about group hosting and responsibility, and leave the friendship open to another game or conversation without a scheduled commitment.
- The four C2-58 invitation outcomes remain mutually exclusive and are used only as one conditional callback. If C2-58 was missed, C2-26 remains self-contained. No new flag, runtime key, system or schedule was added.
- Updated docs/CHAPTER-2-SCRIPT.md and the Rohan continuity entry in docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md.
- **Choice cadence remains:** Chapter Two 5; Chapter Three 3; Chapter Four 3; Chapter Five 2; Chapter Six 3; Chapter Seven 4. The remaining first-draft response variants are not player prompts and will be converted to flowing dialogue as consolidation proceeds.
- **Next:** continue the mandatory route expansion and convert the highest-value ordinary scenes from branching response variants into natural dialogue. The Chapter Two 5–6-hour target and whole-campaign eight-hour normal-playthrough target remain unmet.
- **Scope:** narrative screenplay/documentation only. No runtime implementation, automated tests, Android build, APK, device test or playthrough was performed in this turn.


## Current handoff override — 28 December 2026 (Chapter Two dialogue-choice consolidation)

- **Chapter Two choice map:** five intended player-facing moments remain: C2-28 (reversible shared-space next step), C2-43 (Devika's agreement boundary), C2-47 (Meera's consent decision), C2-58 (Rohan's invitation approach), and C2-60 (Isha's design perspective).
- **All other provisional Chapter Two CHOICE blocks** are now labelled as flowing-dialogue variations, not player prompts. This applies to the first-draft screenplay and is a target for the later consolidated screenplay/runtime pass; it does not claim the current partial runtime already follows the new cadence.
- **Updated files:** docs/CHAPTER-2-SCRIPT.md and docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md.
- **Next:** continue the mainline route expansion and integration. The 5–6-hour Chapter Two target and eight-hour normal-playthrough campaign target remain unmet. Chapter One's current runtime/story interaction density still needs its own audit.
- **Scope:** narrative documentation only; no runtime choice resolver or save behaviour changed.


## Current handoff override — 28 December 2026 (chapter choice cadence and final-chapter consolidation)

- **Branch:** story/chapter-three-first-draft; PR #224 remains the active narrative PR.
- **Creative direction clarified by Candy:** only a few important dialogue choices per chapter. Ordinary conversations should flow without repeated response menus; the player should not fear missing central story because they chose one answer.
- **Authoritative choice map:** Chapter Three 3 moments (C3-09, C3-11, C3-12); Chapter Four 3 (C4-04, C4-17, C4-19); Chapter Five 2 (C5-11, C5-14); Chapter Six 3 (C6-07, C6-11, C6-12); Chapter Seven 4 (C7-07, C7-12, C7-18, C7-19). Other draft choice blocks in those scripts are now labelled as flowing-dialogue variations, not player prompts. Chapter Three's two C3-11 draft prompts are consolidated to one intended decision.
- **Chapter Seven correction:** C7-18 owns the final open-afternoon choice. C7-19 is now an evening-only campaign close with one reflective choice; it no longer repeats C7-18's afternoon menu.
- **Design docs updated:** docs/GAME-DESIGN.md, docs/LONGFORM-NARRATIVE-CAMPAIGN.md, docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md, and docs/CHAPTER-3-SCRIPT.md through docs/CHAPTER-7-SCRIPT.md.
- **Scope:** screenplay and design documentation only. No runtime scene keys, flags, resolver logic, save data, features or assets changed. This is not a claim that Chapters Three–Seven are playable.
- **Next:** continue consolidating and meaningfully expanding the mandatory mainline route; Chapter Two's 5–6-hour target and the full campaign's eight-hour normal-playthrough target remain unmet. Later audit Chapters One and Two for the same low-friction choice philosophy.
- **Verification:** check exact-head GitHub Actions after the documentation updates. No Android build, APK, device test or manual playthrough is claimed.


## Current handoff override — 27 December 2026 (Chapter Two continuation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged). Chapter Two screenplay/source updates in this continuation end at commit `4415e436d2483c3c367de4a78b990218e7f4cbe1`.
- **Chapter Two master screenplay:** `docs/CHAPTER-2-SCRIPT.md` now contains **29 designated mainline scene units** totalling approximately **45,849 screenplay words** by mechanical section count. This includes mutually exclusive choice branches, stage directions and scene framing; it is not a player-facing shortest-route count or proof of playtime.
- **New Chapter Two mainline material:** C2-42–C2-56 are integrated into the master and chronological map. C2-42 deepens Deepa's child-centred perspective; C2-43 clarifies Devika's walking-route wording; C2-44 establishes Kiran's evidence/professional-boundary distinction; C2-45 records Kavitha and Sandeep's actual availability without treating absence as consent; C2-46 advances Ananya's layout comparison; C2-47 gives Meera an editorial consent/caption decision and a conditional resident-to-resident exchange with Isha; C2-48 introduces Tara's rehearsal-feedback process; C2-49 introduces Isha's design approach; C2-50 gives Candy and Ajji a shared morning-market outing with the established vendors Ramesh and Leela; C2-51 advances Ananya's independent client-work process; C2-52 gives Candy a first unhurried visit to Corner Café with Nikhil; C2-53 shows Devika's independent work-boundary decisions; C2-54 introduces Kavya's bakery rhythm and small-batch choice; C2-55 lets Candy join Ajja's existing lake-walk routine; C2-56 reconnects Candy with Ravi Stores through the grandparents' long-standing relationship. C2-01/C2-12 and the Ajja/Ajji beats C2-32/C2-37 were also expanded.
- **Continuity repair:** C2-37 now follows the earlier C2-48 recording decision instead of acting as though Tara's first choice never happened. C2-22 and C2-25 carry Devika's narrower route wording consistently. A schedule audit corrected five windows against `WEEKLY_SCHEDULE`: C2-50 is Tuesday 16 June afternoon (Ajji's market slot); C2-48 is Friday 19 June evening (Tara's home window); C2-55 is Friday 19 June afternoon (Ajja's lake walk); C2-42 is Monday 22 June morning (Deepa at Shetty home); and C2-46 is Tuesday 23 June morning (Ananya at home). Leela is busy at the market in the afternoon, so her greeting in C2-50 is brief while Ramesh carries the produce exchange. Meera and Isha's resident-to-resident design/photography exchange from C2-N02 is integrated conditionally into C2-47, without forcing Isha into Meera's morning schedule.
- **Chapter Two duration remains unmet:** the approved target is 5–6 hours of player-facing main authored story (72,000–86,400 words at 240 wpm). The current 38,556 figure is all-branch screenplay text and must not be treated as route duration. Continue adding meaningful mainline progression and later perform a route-by-route count; do not pad with errands, free-roam or optional content.
- **Scope:** narrative screenplay/documentation only. These new C2-42–C2-50 additions are not runtime-implemented by this work. No tests, build, browser playthrough or Android-device validation is claimed.
- **Next:** continue selective Chapter Two story integration and meaningful mainline expansion, then audit route accessibility and chronology before dialogue polish. Do not line-polish dialogue yet.

---

## Current handoff override — 27 December 2026 (Chapter Seven consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged). Latest narrative commit before this handoff update: `4cb6c490de33153664cda5ca7456924e418ada04`.
- **Chapter Seven master screenplay:** `docs/CHAPTER-7-SCRIPT.md` now has 19 numbered scenes. Thirteen designated main-story anchors contain approximately **6,626 screenplay words** by mechanical count, including choice branches and stage directions. This is not a player-facing shortest-route count or playtime proof.
- **Mainline work:** C7-01 is an ordinary-house opening; C7-02 Ananya's room/project continuation is conditional on the actual earlier outcome; C7-03 Meera's new photo folder continues her work without forcing publication; C7-05 Isha's new direction carries the completed/unfinished prior-project branch; C7-07 Rohan's availability and game-night hosting boundary are integrated; C7-08 Tara's music arrangement and larger-role decision remain hers; C7-09 Deepa's garden boundary and C7-10 Kiran's work-life boundary continue independently; C7-12 lets Candy choose between Ajja's walk, Ajji's garden or his own plan.
- **Final-week integration:** C7-14 incorporates C7-M01's non-binding next-afternoon choice; optional C7-15 incorporates C7-M02 as Rohan's single Wednesday-evening café invitation; C7-16 is an optional familiar-place callback; C7-17 is a Saturday-afternoon square convergence with Ananya, Meera and Devika only (or Candy-only fallback); new C7-18 is the final-afternoon player choice; C7-19 is the separate evening close and incorporates C7-M03 plus the house-continuation/no-ultimatum material.
- **Companion integrations:** C7-X01 into C7-01; X02 conditionally into C7-02; X03 into C7-03; X06 into C7-07; X07 into C7-08; X08 conditionally into C7-05; X09 into C7-17; X12/X13/X16 into C7-18/C7-19; X15 into C7-16. X04, X05, X10, X11 and X14 remain optional or unintegrated as documented in `docs/CHAPTER-7-EXTENDED-SCENES.md`.
- **Schedule/chronology:** C7-01 Mon 1 Feb morning at grandparents; C7-02 Thu 4 Feb evening at Ananya's; C7-03 Mon 8 Feb evening at Meera's; C7-04 Thu 11 Feb evening optional at Devika's; C7-05 Sat 20 Feb morning at Shetty home; C7-06 Sat 20 Feb afternoon optional at Shetty home; C7-07 Tue 23 Feb evening at Nayak home; C7-08 Wed 24 Feb afternoon at Nayak home; C7-09 Thu 4 Mar morning at Shetty home; C7-10 Fri 12 Mar evening at Shetty home; C7-11 Sun 7 Mar morning optional at Nayak home (Sandeep's around window); C7-12 Wed 17 Mar morning at grandparents; C7-14 Mon 19 Apr morning at grandparents; C7-15 Wed 21 Apr evening at Corner Café (Rohan); C7-16 Thu 22 Apr optional familiar place; C7-17 Sat 24 Apr afternoon at square (Ananya/Meera/Devika); C7-18 Fri 30 Apr afternoon player-selected; C7-19 Fri 30 Apr evening at grandparents.
- **Continuity:** No full-cast farewell, forced career/education/romance/move-out/permanent-stay decision, universal character-arc completion or permanent neighbourhood routine. C7-17 never forces Deepa, Kiran, Isha, Tara, Rohan, Sandeep or the grandparents into the square. C7-18 afternoon and C7-19 evening are separate scenes; no scene crosses a world-period advance.
- **Scope:** Screenplay/documentation only. No runtime scene keys, flags, schedule code, save data, assets or gameplay features changed. No tests/build/playthrough/Android-device validation is claimed.
- **Verification:** Recheck exact-head Actions after this handoff commit. PR #224 remains draft/unmerged; do not merge without exact-head CI green.
- **Next:** Run a cross-chapter chronology, knowledge, schedule and route-accessibility audit across Chapters One–Seven. Recalculate the shortest complete main-story path, identify the remaining duration gap, and expand only genuine central progression. Dialogue polish remains deferred until the stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Six consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged). Latest narrative commit before this handoff update: `46b99ea1efc745604d893784c1e90ae4a61853ab`.
- **Chapter Six master screenplay:** `docs/CHAPTER-6-SCRIPT.md` now has 16 numbered scenes. Ten designated main-story anchors contain approximately **5,429 screenplay words** by mechanical count, including choice branches and stage directions. This is not a player-facing shortest-route count or playtime proof.
- **Mainline work:** C6-05 uses an old photograph to introduce Ajji's memory of the preparation and workload behind the old outing; C6-06 preserves Ajja's different memory; C6-07 gives them a joint conversation and decision. C6-11 is the shared route decision; C6-12 is a conditional, weather-sensitive outing; C6-13 is a self-contained follow-up whether Candy attended or stayed home; C6-15 deepens Meera's personal photography thread; C6-16 is now a main-story close.
- **Selective integrations:** C6-X01 is folded into C6-05; C6-X05 into C6-15. C6-M01 is consolidated into C6-11/C6-12; C6-M02 (“The route is not the memory”) into C6-13. C6-X07 is redundant with C6-05–C6-07; C6-X09 is covered by C6-11–C6-13; C6-X10 is covered by C6-16. Other extended scenes remain optional. The duplicate C6-M02 ID for Bhoora's separate pet-walk candidate is corrected to **C6-PET-01** and remains optional, not a new pet-care task.
- **Schedule/chronology:** C6-02 is Thu 3 Dec (Ananya home evening); C6-04 Thu 10 Dec (Devika home evening); C6-05 Fri 18 Dec and C6-06 Sun 20 Dec at grandparents' home; C6-07 Tue 22 Dec at grandparents' home; C6-11 Mon 28 Dec evening; C6-12 Tue 29 Dec morning if weather permits; C6-13 Wed 30 Dec or the morning after a weather-postponed outing; C6-15 Fri 29 Jan at Meera's home; C6-16 Sun 31 Jan night. Optional C6-03 uses Meera's Wednesday-morning window; C6-14 uses Devika's Thursday-evening home window.
- **Continuity rules:** The outing is not a recurring schedule or a test of Candy's attendance. Weather postponement is a valid outcome. No universal holiday observance is assumed. The grandparents' memories remain distinct; Meera's private-person photography choice remains hers. Existing Lakshmi/Nandini family-call stages are not reset or auto-completed.
- **Scope:** Screenplay/documentation only. No runtime scene keys, flags, schedule code, save data, assets or gameplay features changed. No tests/build/playthrough/Android-device validation is claimed.
- **Verification:** Recheck exact-head Actions after this handoff commit. PR #224 remains draft/unmerged; do not merge without exact-head CI green.
- **Next:** Continue Chapter Seven consolidation, then build the cross-chapter chronology/knowledge/accessibility matrix and measure the shortest coherent campaign route. Dialogue polish remains deferred until all chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Five consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged). Latest narrative commit before this handoff update: `5c6c96feb472d412d940fa94b8fd51f04261a9a3`.
- **Chapter Five master screenplay:** `docs/CHAPTER-5-SCRIPT.md` now has 21 numbered scene sections (C5-01–C5-21, with C5-18–20 retaining their original IDs). The 10 designated main-story anchors contain approximately **6,435 screenplay words** by mechanical count. This includes choice branches and stage directions; it is not a player-facing shortest-route count or playtime proof.
- **Mainline work:** Expanded C5-01 into an outcome-aware review that preserves all four Chapter Two trial outcomes; C5-07 now carries Kabir's feedback/unfinished-model decision as a main-story beat; C5-11–C5-14 establish the event boundaries, preparation, variable attendance and responsibility disagreement; C5-16 now has one closing choice and returns props/responsibility to their owners; C5-17 retains a self-contained attended/missed aftermath; new C5-21 consolidates the post-event resident review and the decision to try one reversible change or add nothing; C5-20 is the 30 November main-story close.
- **Companion integrations:** C5-X04 is folded into C5-05 (readable invitation without implied volunteer duty); C5-X05 into C5-06 (photographic consent and the option to participate without documenting); C5-M02 into C5-07 (Kabir's model remains child-led); C5-M01 and C5-M04 are consolidated into C5-21. C5-M03 is not promoted because its fixed-duty question duplicates C5-14. C5-X07 is source material for C5-13, not a second event trigger. C5-X01, X02, X03, X06 and X08 remain optional/unintegrated as recorded in `docs/CHAPTER-5-EXTENDED-SCENES.md`.
- **Schedule reconciliation:** C5-01 uses Saturday afternoon 3 October with the square's Ananya/Meera/Devika window; C5-05 uses Isha's Tuesday-afternoon home window; C5-06 moved to Meera's Wednesday-evening home window; C5-07 uses Kabir's Saturday-afternoon Shetty-home window; C5-11 uses the Saturday-morning 24 October square window shared by Ananya/Meera/Devika; C5-12–16 are a story-specific event-presence override with variable attendance; C5-21 uses the Saturday-morning 14 November square window shared by Ananya/Meera/Devika; C5-20 closes Monday 30 November at the grandparents' home. Deepa and Kiran are not invented as co-present in C5-21; their earlier contributions are referenced only when established.
- **Creative/continuity rules:** No permanent rota, caretaker, committee, repair promise, recurring event, blanket photo consent or automatic volunteer role. Candy is not made the event organiser. The Chapter Two trial outcome is preserved; the open afternoon is small and optional. Missed scenes do not create false knowledge or commitments.
- **Scope:** Screenplay and narrative-documentation changes only. No runtime keys, flags, resolver behaviour, schedule code, save data, assets or gameplay features changed. No tests/build/playthrough/Android-device validation is claimed for this documentation-only pass.
- **Verification:** Exact-head Actions was queued on `9baf80e140cfc53576a8c737dcc17b65509eb94d` before the final C5-20 and handoff commits; check the new exact head after this update. PR #224 was open, draft and mergeable at the last inspection. Do not merge without exact-head CI green.
- **Next:** Continue the same consolidation through Chapters Six and Seven, then build the consolidated chronology/knowledge/accessibility matrix and measure the shortest coherent campaign route. Dialogue polish remains deferred until the stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two and Three consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `c9aa933e2e94e63e696ccdf20bf5db24793f0b81`.
- **Chapter Two mainline map:** **16 standalone schedule-aware scene units**: C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **19,626 screenplay words** by mechanical count. This is all-branch screenplay text, not a player-facing shortest-route count.
- **Chapter Two optional alternate:** C2-41 — The road Kabir wants to keep — is an optional Sunday-morning Shetty-home route with Deepa and Kabir, in place of C2-28's green-path morning segment. It is not an extra mandatory stop and is not included in the 19,626-word count. C2-28's afternoon segment remains independently available after either morning route or if the morning was missed.
- **Chapter Two companion integration:** C2-V05's post-trial departure reflection is now a conditional closing beat inside existing C2-12, not a new encounter. C2-V01 feeds C2-29; C2-V02 into C2-22; C2-V03 into C2-21. C2-W01's rain observation is retained as Candy-only C2-23; C2-W02 and C2-W05 feed C2-28; C2-W04 feeds C2-22; C2-N04 feeds optional C2-41; C2-N05 feeds C2-32. Redundant or schedule-invalid pair scenes are explicitly not promoted.
- **Chapter Three master screenplay:** approximately **17,628 total screenplay words**, with **13 designated main-story scene sections containing 11,000 words** by mechanical count. These include all branch text and stage directions, not a player-facing shortest-route count.
- **Chapter Three mainline candidate integration:** C3-M01 into C3-14; C3-M02 into C3-11 and C3-17; C3-M03 into C3-13 and C3-20; C3-M04 into C3-18. They are replacements/expansions, not extra encounters.
- **Chapter Three extended-scene integration:** C3-X01–X05 are folded into C3-02, C3-05, C3-03, C3-04 and C3-06; C3-X08 into C3-14; C3-X10 into C3-16. C3-V02 is integrated into C3-08. C3-V05 is integrated into optional C3-X06. C3-U01, C3-U02 and C3-U05 are integrated into C3-17; C3-U03 into C3-08; C3-U04 into C3-V03.
- **Chapter Three schedule reconciliation:** checked against `WEEKLY_SCHEDULE` and the four world periods in `src/world/daily-loop.ts`. C3-05 begins at Meera's Wednesday-morning green-path window and then uses a story-specific market outing; C3-09 and C3-12 are Monday/Friday morning green-path recovery opportunities. C3-08 is Kiran-only at the Shetty home; C3-10 uses Meera's written question rather than inventing a Thursday-evening meeting. Tara/Rohan scenes use their Wednesday-evening café and Friday-evening home windows. C3-15 is a Saturday-afternoon square sharing with only scheduled residents. C3-16 uses Sunday evening family presence only if it does not pre-empt a higher-priority grandparent arc.
- **Optional Chapter Three material:** C3-X06 (Friday evening Week Three, Nayak home), C3-X07 (Sunday afternoon Week Four, lake path with Ajja), C3-X09 (Tuesday evening Week Four, tea stall with Meera), C3-V01 (Tuesday morning Week Two, Ananya home), C3-V03 (Saturday morning Week Three, Deepa at Shetty home), C3-V04 (Thursday evening Week Four, Devika home), and C3-U06 (Sunday morning Week Four, Deepa at Shetty home). These do not gate main-story outcomes.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing authored words at 240 wpm. Chapter Two's 19,626 words include branches and stage directions and remain far below that target. Chapter Three's 11,000 main-story section words are also an all-branch count. The aggregate first-draft benchmark was previously exceeded, but that does not prove the campaign's normal-route duration. Continue meaningful mainline expansion without padding or duplicating scenes.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations have truthful fallbacks. Kabir's model remains child-led; Kiran offers questions, not ownership. Tara's rehearsal choices remain hers and her group's. Meera controls her photography and consent decisions. Ananya owns her professional recommendation and handoff.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue selective consolidation and meaningful mainline expansion across Chapters Four–Seven, then count the shortest complete campaign route and integrate the consolidated material into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two companion consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `5f818b11c26e2553589d289402797916071b1ff0`.
- **Chapter Two mainline map:** **16 standalone schedule-aware scene units**: C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **19,626 screenplay words** by mechanical count. This is all-branch screenplay text, not a player-facing shortest-route count.
- **Optional alternate:** C2-41 — The road Kabir wants to keep — is an optional Sunday-morning Shetty-home route with Deepa and Kabir, in place of C2-28's green-path morning segment. It is not an extra mandatory stop and is not included in the 19,626-word count. C2-28's afternoon segment remains independently available after either morning route or if the morning was missed.
- **Companion material selectively integrated:** C2-V05's post-trial departure reflection is now a conditional closing beat inside existing C2-12, not a new encounter. C2-V01 feeds C2-29; C2-V02 into C2-22; C2-V03 into C2-21. C2-W01's rain observation is retained as Candy-only C2-23; C2-W02 and C2-W05 feed C2-28; C2-W04 feeds C2-22; C2-N04 feeds optional C2-41; C2-N05 feeds C2-32. Redundant or schedule-invalid pair scenes are explicitly not promoted.
- **Deepened scenes:** C2-15 (Ajja and a limited observation); C2-16 (Basavaraj's route advice); C2-17 (Meera's photographic ethics and missed-introduction recovery); C2-19 (Ananya's two-view drawing and trade-offs); C2-20 (Kabir's model-town problem, with Kiran asking questions but not taking ownership); C2-21 (Kiran's professional boundary around an uninspected paving concern); C2-22 (Isha's notice design, with Devika's written wording boundary); C2-23 (Candy-only rain observation); C2-24 (after-school use of the square); C2-25 (Kavitha and Sandeep's written note); C2-26 (Rohan's low-pressure friendship scene); C2-28 (quiet and busy views); C2-29 (informal pauses under the tree); C2-32 (grandparents' household rhythm); C2-36 (Candy's pre-trial perspective); C2-37 (Tara's rehearsal decision after the first trial).
- **Integrated cross-references:** C2-18 is folded into C2-22; C2-27 into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into the existing C2-14 close. These IDs must not create extra encounters or triggers.
- **Schedule reconciliation:** checked against `WORLD_PERIODS` and `WEEKLY_SCHEDULE` in `src/world/daily-loop.ts`. C2-23 is Candy-only; do not add Ajja or Meera to Tuesday afternoon. C2-18 no longer creates a Tuesday-evening Devika encounter. C2-20 has Kabir and Kiran together Wednesday evening; C2-21 uses Kiran Friday evening; C2-22 uses Isha Thursday afternoon with Devika's note in writing; C2-26 uses Rohan Thursday evening; C2-37 uses Tara Saturday evening; C2-41 uses Deepa and Kabir Sunday morning at the Shetty home.
- **C2-28 split:** Sunday morning green-path and afternoon square observations are independent segments. The optional C2-41 Shetty-home route replaces the morning green-path visit for players choosing that location. The afternoon can run after either route or if the morning was missed. Runtime must use separate triggers; never keep a scene open across a world-period advance.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing authored words at 240 wpm. The current 16 scene sections remain far below that target; their 19,626 words include branching and stage direction. The aggregate first-draft benchmark was previously exceeded, but that does not prove the campaign's normal-route duration. Continue deepening distinct character and story progression without padding or repeating the same bench discussion.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations have truthful fallbacks. Kabir's model remains child-led; Kiran offers questions, not ownership. Tara's rehearsal choice remains hers and her group's. Rohan's invitation remains low-pressure.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue deepening the remaining structural scenes and selectively integrate distinct companion material; then count the shortest complete route and integrate the consolidated material into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two narrative deepening)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `4815becbd2d0372ee433798ddf9dac25e53337cd`.
- **Chapter Two mainline map:** **16 standalone schedule-aware scene units**: C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **19,626 screenplay words** by mechanical count. This is all-branch screenplay text, not a player-facing shortest-route count.
- **Optional alternate:** C2-41 — The road Kabir wants to keep — is an optional Sunday-morning Shetty-home route with Deepa and Kabir, in place of C2-28's green-path morning segment. It is not an extra mandatory stop and is not included in the 19,626-word count. C2-28's afternoon segment remains independently available after either morning route or if the morning was missed.
- **Newly deepened scenes:** C2-15 (Ajja and a limited observation); C2-16 (Basavaraj's route advice); C2-17 (Meera's photographic ethics and missed-introduction recovery); C2-19 (Ananya's two-view drawing and trade-offs); C2-20 (Kabir's model-town problem, with Kiran asking questions but not taking ownership); C2-21 (Kiran's professional boundary around an uninspected paving concern); C2-22 (Isha's notice design, with Devika's written wording boundary); C2-23 (Candy-only rain observation); C2-24 (after-school use of the square); C2-25 (Kavitha and Sandeep's written note); C2-26 (Rohan's low-pressure friendship scene); C2-28 (quiet and busy views); C2-29 (informal pauses under the tree); C2-32 (grandparents' household rhythm); C2-36 (Candy's pre-trial perspective); C2-37 (Tara's rehearsal decision after the first trial).
- **Integrated cross-references:** C2-18 is folded into C2-22; C2-27 into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into the existing C2-14 close. These IDs must not create extra encounters or triggers.
- **Schedule reconciliation:** checked against `WORLD_PERIODS` and `WEEKLY_SCHEDULE` in `src/world/daily-loop.ts`. C2-23 is Candy-only; do not add Ajja or Meera to Tuesday afternoon. C2-18 no longer creates a Tuesday-evening Devika encounter. C2-20 has Kabir and Kiran together Wednesday evening; C2-21 uses Kiran Friday evening; C2-22 uses Isha Thursday afternoon with Devika's note in writing; C2-26 uses Rohan Thursday evening; C2-37 uses Tara Saturday evening; C2-41 uses Deepa and Kabir Sunday morning at the Shetty home.
- **C2-28 split:** Sunday morning green-path and afternoon square observations are independent segments. The optional C2-41 Shetty-home route replaces the morning green-path visit for players choosing that location. The afternoon can run after either route or if the morning was missed. Runtime must use separate triggers; never keep a scene open across a world-period advance.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing authored words at 240 wpm. The current 16 scene sections remain far below that target; their 19,626 words include branching and stage direction. The aggregate first-draft benchmark was previously exceeded, but that does not prove the campaign's normal-route duration. Continue deepening distinct character and story progression without padding or repeating the same bench discussion.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations have truthful fallbacks. Kabir's model remains child-led; Kiran offers questions, not ownership. Tara's rehearsal choice remains hers and her group's. Rohan's invitation remains low-pressure.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue deepening the remaining structural scenes and selectively integrate distinct companion material; then count the shortest complete route and integrate the consolidated material into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two narrative deepening)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `44f3ed4f8f0741435bb2fd336f2777b6069b06fc`.
- **Chapter Two mainline map:** now **16 standalone schedule-aware scene units**: C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **19,626 screenplay words** by mechanical count. This is all-branch screenplay text, not a player-facing shortest-route count.
- **Newly deepened scenes:** C2-15 (Ajja and a limited observation); C2-16 (Basavaraj's route advice); C2-17 (Meera's photographic ethics and missed-introduction recovery); C2-19 (Ananya's two-view drawing and trade-offs); C2-20 (Kabir's model-town problem, with Kiran asking questions but not taking ownership); C2-21 (Kiran's professional boundary around an uninspected paving concern); C2-22 (Isha's notice design, with Devika's written wording boundary); C2-23 (Candy-only rain observation); C2-24 (after-school use of the square); C2-25 (Kavitha and Sandeep's written note); C2-26 (Rohan's low-pressure friendship scene); C2-28 (quiet and busy views); C2-29 (informal pauses under the tree); C2-36 (Candy's pre-trial perspective); C2-37 (Tara's rehearsal decision after the first trial).
- **Integrated cross-references:** C2-18 is folded into C2-22; C2-27 into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into the existing C2-14 close. These IDs must not create extra encounters or triggers.
- **Schedule reconciliation:** checked against `WORLD_PERIODS` and `WEEKLY_SCHEDULE` in `src/world/daily-loop.ts`. C2-23 is Candy-only; do not add Ajja or Meera to Tuesday afternoon. C2-18 no longer creates a Tuesday-evening Devika encounter. C2-20 has Kabir and Kiran together Wednesday evening; C2-21 uses Kiran Friday evening; C2-22 uses Isha Thursday afternoon with Devika's note in writing; C2-26 uses Rohan Thursday evening; C2-37 uses Tara Saturday evening.
- **C2-28 split:** now explicitly has two independent scene segments: Sunday morning green-path comparison and Sunday afternoon square comparison. The afternoon can run if the morning was missed and supplies a neutral recap. Runtime must implement separate triggers; never keep a scene open across a world-period advance.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing authored words at 240 wpm. The current 16 scene sections remain far below that target; their 19,626 words include branching and stage direction. The aggregate first-draft benchmark was previously exceeded, but that does not prove the campaign's normal-route duration. Continue deepening distinct character and story progression without padding or repeating the same bench discussion.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations have truthful fallbacks. Kabir's model remains child-led; Kiran offers questions, not ownership. Tara's rehearsal choice remains hers and her group's. Rohan's invitation remains low-pressure.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** deepen the remaining structural scenes and continue continuity/schedule review; then count the shortest complete route and integrate the consolidated material into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two schedule-aware consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `f735976bba292b214aa3edd9990e94bd29e01a6a`.
- **Structural work:** Chapter Two's provisional material is now consolidated into **17 standalone schedule-aware scene units**: C2-15–C2-26, C2-28, C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **10,039 words** by mechanical count. This is all-branch screenplay text, not player-facing route length.
- **Integrated cross-references:** C2-27 is folded into C2-37; C2-30 into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into the existing C2-14 close. These IDs must not create extra schedule triggers or encounters.
- **Schedule reconciliation:** checked against `WORLD_PERIODS = MORNING / AFTERNOON / EVENING / NIGHT` and `WEEKLY_SCHEDULE` in `src/world/daily-loop.ts`. The map now places Ajja, Basavaraj, Meera, Devika, Ananya, Kabir, Kiran, Isha, Rohan and Tara in windows consistent with their current routines. Where no named resident is available, the scene uses Candy's observation or a written note instead of inventing attendance.
- **Multi-period caution:** C2-28 links a Sunday morning observation on the green path with an afternoon observation at the square. It needs a safe split trigger/resume rule before runtime implementation; do not implement it as a single scene that assumes the player can remain in two periods.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing words at 240 wpm. The current 17 scene units are short structural passes and are far below the target. Earlier larger counts were inflated by repeated explanatory passages, which have been removed. The remaining gap must be filled with distinct character development and meaningful interactions, not restored padding.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations and relationship thresholds do not gate mainline information. Kabir's model remains child-led; Kiran offers questions, not ownership. Tara's rehearsal choice remains hers and her group's.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** deepen the 17 schedule-aware scene units with meaningful interactions and consequences; then perform a shortest-route word count and continuity audit before integrating them into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two schedule-aware consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `1d914965f1a495e4b0701bf57fc6a9f1216fd31a`.
- **Structural work:** Chapter Two's provisional material has been consolidated into **18 standalone scene units**: C2-15–C2-29, C2-32, C2-36 and C2-37. Their sections contain approximately **10,323 words** by mechanical count. This is all-branch screenplay text, not player-facing route length.
- **Integrated cross-references:** C2-30 is folded into C2-24; C2-31 into C2-22; C2-33 into C2-21; C2-34 into C2-19; C2-35 into C2-25; C2-38 and C2-39 into C2-28; C2-40 into the existing C2-14 close. These IDs must not create extra schedule triggers or encounters.
- **Schedule reconciliation:** checked against `WORLD_PERIODS = MORNING / AFTERNOON / EVENING / NIGHT` and `WEEKLY_SCHEDULE` in `src/world/daily-loop.ts`. The mainline map now places Ajja, Basavaraj, Meera, Devika, Ananya, Deepa, Kiran, Isha, Rohan and Tara in windows consistent with their current routines. Where no named resident is available, the scene uses Candy's observation or a written note instead of inventing attendance.
- **Multi-period caution:** C2-28 links a Sunday morning observation on the green path with an afternoon observation at the square. It needs a safe split trigger/resume rule before runtime implementation; do not implement it as a single scene that assumes the player can remain in two periods.
- **Duration reality:** the approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing words at 240 wpm. The current 18 scene units are short structural passes and are far below the target. Earlier larger counts were inflated by repeated explanatory passages, which have been removed. The remaining gap must be filled with distinct character development and meaningful interactions, not restored padding.
- **Creative decisions preserved:** Candy is not made the organiser, designer, lawyer, photographer, caretaker or mediator. Residents continue their own lives. Optional prior conversations and relationship thresholds do not gate mainline information. C2-40 is not a second ending.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** deepen the 18 schedule-aware scene units with meaningful interactions and consequences; then perform a shortest-route word count and continuity audit before integrating them into the master screenplay. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two structural consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `910fbbfed9d3b250af480db13afd5e890768742a`.
- **Narrative work:** structurally consolidated Chapter Two mainline candidates C2-15–C2-39 in `docs/CHAPTER-2-MAINLINE-EXPANSION.md`. The pass removes repeated explanatory loops and gives each scene one clear dramatic task. It preserves the schedule-dependent cast fallbacks and avoids treating Candy as organiser, designer, lawyer, caretaker or technical inspector.
- **Distinct progression retained:** Ajja/Candy's bounded observation; local route knowledge; Meera's photo/consent boundary; Devika's wording and responsibility boundary; Ananya's entrance, shade and layout comparisons; Deepa/Kabir's child-use perspective; Kiran's technical-report boundary; Isha's notice design; Kavitha/Sandeep's realistic availability; Rohan's unstructured friendship; Tara's rehearsal decision; trial preparation, first result, busy-hour observation and one limited revision.
- **C2-40:** no longer a separate mandatory scene. It is an integration note; only route-accurate closing material may be folded into the existing C2-14 date-boundary transition.
- **Current draft size:** 25 standalone scene sections contain approximately **15,763 words** by mechanical count; including the C2-40 integration note gives approximately 16,267. These are all-branch screenplay words, not player-facing route words. The approved Chapter Two target remains 5–6 hours / 72,000–86,400 player-facing words at 240 wpm; the current material is far below that target.
- **Editorial conclusion:** earlier aggregate counts were inflated by repeated explanatory blocks. Removing padding is necessary, but it exposes a substantial content gap. Continue by adding distinct character developments and meaningful scene interaction, not by restoring repetitive paragraphs. A shortest coherent route count has not yet been completed.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue reviewing the Chapter Two material for repeated dramatic work, then deepen the strongest scenes with concrete interactions and consequences. Integrate selected material into the master screenplay only after the route is coherent. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two scene consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative commit before this handoff update:** `6b3c7d504eb86596840292cc42b351ab1fb77675`.
- **Narrative work:** structurally revised `docs/CHAPTER-2-MAINLINE-EXPANSION.md` scenes C2-15, C2-16 and C2-17. C2-15 now centres on one bounded observation Ajja and Candy witness at the square; C2-16 centres on choosing routes according to actual needs, with schedule-dependent Shankar/Basavaraj casting; C2-17 centres on the difference between documenting a layout and claiming consent or agreement. Removed repeated explanations and duplicate endings from these scenes.
- **Current draft size:** 26 candidate scenes remain. A fresh mechanical recount is approximately **41,945 words across the scene sections** after these edits. This is all-branch screenplay text, not player-facing route length; it includes alternatives and stage directions. It does not establish the approved Chapter Two 5–6-hour target.
- **Editorial principle:** repeated explanation is not main-story duration. Continue checking C2-18–C2-40 for distinct dramatic turns and actual playable progression. The shortest coherent route still needs an explicit count; the eight-hour campaign target remains unmet.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue the same consolidation pass through C2-18–C2-40, then integrate selected mainline progression into the master Chapter Two screenplay and perform the route/knowledge/schedule audit. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter Two scene consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest head after this pass:** `56e38355f7b707079912734a5abd456355cb0537`.
- **Latest exact-head Actions:** workflow run #1673 was queued when checked. Do not claim a pass until it completes on this exact SHA.
- **Narrative work:** revised `docs/CHAPTER-2-MAINLINE-EXPANSION.md` scenes C2-15 and C2-16. C2-15 now centres on one bounded observation Ajja and Candy actually witness at the square; it no longer repeats the same “different hours / observe before deciding / Candy can choose his own routine” point in several separate endings. C2-16 now uses one distinct tea-stall exchange about choosing routes for actual needs, with Shankar/Basavaraj cast fallback; removed repeated road-closure, familiarity and “notice should be clear” passages that duplicated later scenes.
- **Current draft size:** 26 candidate scenes remain. A fresh mechanical recount is approximately 43,311 words across the scene sections after the edits. This is all-branch screenplay text, not player-facing route length; it includes alternatives and stage directions. Do not use it as evidence of the approved Chapter Two 5–6-hour target.
- **Editorial principle:** repeated explanation is not main-story duration. Continue checking the remaining 24 scenes for duplicated beats, distinct dramatic work, and a genuine playable path before expanding the route. The shortest coherent route still needs an explicit count; the eight-hour campaign target remains unmet.
- **Scope:** documentation-only. No runtime keys, flags, schedules, resolver behaviour, save data, assets or features changed. No tests/build/playthrough/device result is claimed from these screenplay edits.
- **Next:** continue scene-by-scene consolidation of C2-17–C2-40, then integrate the selected mainline progression into the master Chapter Two screenplay and perform the route/knowledge/schedule audit. Dialogue polish remains deferred until the chapter stories are stitched together.

---

## Current handoff override — 27 December 2026 (Chapter One prologue screenplay draft)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest narrative work:** Added a structural prologue (P01–P04) to `docs/CHAPTER-1-SCRIPT.md`, immediately before the existing Monday arrival section. It frames the longer stay as a choice Candy makes after an invitation from his grandparents, with immediate-family support and no crisis/escape premise. It defines meaningful motivation choices and gives the arrival/first-grandparent exchanges clearer dramatic jobs.
- **Audit:** `docs/PROLOGUE-INTRO-AUDIT.md` now records that this first structural screenplay draft exists.
- **Dialogue polish:** Deliberately deferred until the chapter stories are consolidated, as requested. The new prologue is not runtime-playable; no runtime scene keys, flags, messages, schedules, save data or assets changed.
- **Next:** Continue campaign consolidation, treating the prologue as the opening foundation. Reconcile character knowledge and chronology across Chapters One–Seven; then perform the unified dialogue voice pass and only later implement the opening.
- **Verification:** The branch has advanced since the last verified exact-head CI run. Check exact-head Actions before claiming a pass. No playthrough, Android-device test or playtime result is claimed.

## Current handoff override — 27 December 2026 (prologue and opening audit)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Exact-head verification before this audit:** GitHub Actions run #1667 completed successfully on prior head `3fb22612b3ff187bd6ebe17e9042462ef8235dbb`. The audit commit advances the branch; check a matching run before claiming current-head CI.
- **Opening review:** `docs/PROLOGUE-INTRO-AUDIT.md` records the review of `src/story/chapter-1.ts`, the Chapter One screenplay and canon/voice documents.
- **Finding:** Chapter One has no separate prologue. The playable opening begins directly with the car entering the lane and does not explain why Candy is coming now or why this is an extended stay. Early choices mostly vary generic greeting/traffic/coffee tones rather than establishing his motivation or specific family history.
- **Proposed direction (not locked canon):** grandparents invite Candy for a genuinely extended stay; he willingly accepts to spend unhurried time with them and get to know the neighbourhood beyond his occasional childhood visits. His family supports the arrangement. No crisis, family breakdown, ultimatum, career/education premise or escape narrative.
- **Next narrative action:** integrate a short playable prologue and rebuild the arrival's choice architecture during campaign consolidation. Dialogue polishing remains deliberately deferred until all chapter stories are stitched together.
- **Scope of this audit:** documentation only. No runtime scenes, flags, schedules, save data, assets or dialogue were changed. The new prologue is not playable.
- **PR status:** PR #224 remains open, draft and unmerged. No merge is authorized by this audit.

## Current handoff override — 27 December 2026 (Chapter Two mainline expansion pass)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Latest observed exact-head verification:** run #1621 passed on an earlier PR head. New Chapter Two commits have since advanced the branch; exact-head CI must be checked again. Do not claim that the current head has passed until the matching run is available.
- **Campaign material:** seven master chapter scripts, 41 companion/expansion files across Chapters Two–Seven, the campaign mainline expansion draft, and the new Chapter Two mainline expansion document.
- **Companion total:** 294 additional scenes / 96,834 raw words across 41 files. The separate campaign mainline expansion draft has 17 candidate scenes and extended branches; use as replacement/expansion candidates, not duplicates to stack.
- **Chapter Two new draft:** `docs/CHAPTER-2-MAINLINE-EXPANSION.md` contains 26 provisional mainline scene candidates (C2-15–C2-40), approximately **45,753 scene-body words** across dialogue, stage directions and choice branches. These are not player-facing route words and are not included in the earlier aggregate recount. They are not implemented; windows, cast fallbacks and resolver priority remain provisional.
- **Chapter Two duration target:** user-approved **5–6 hours of main authored story on a normal playthrough**, excluding free-roam, travel, everyday activities and optional encounters (72,000–86,400 player-facing words at 240 wpm). Current new draft is an initial pass and does not meet or verify the target. Deepen route content and measure the shortest coherent path; do not promote optional scenes or pad.
- **Aggregate first-draft benchmark:** exceeded in an earlier consistent recount (at least 118,261 working story-body words) before the new Chapter Two expansion. The current aggregate has not been recounted. This measure includes dialogue, choice text and stage directions, excludes headings, metadata and integration notes, and is not proof of route playtime.
- **Current whole-campaign mainline estimate before integrating the new Chapter Two draft:** approximately 32,471 words on Chapter One's shortest declared path, or 39,979 on its longest declared path (about 135–167 minutes at 240 wpm). This is an upper estimate including choice branches and stage directions. The eight-hour normal-route target remains unmet.
- **Chapter Three:** 13 main-story anchors / approximately 6,397 words.
- **Chapter Four:** 13 main-story anchors / approximately 5,605 words.
- **Chapter Five:** 8 main-story anchors / approximately 3,710 words.
- **Chapter Six:** 11 main-story anchors / approximately 4,403 words.
- **Chapter Seven:** 12 main-story anchors / approximately 5,495 words.
- **Scope:** screenplay and narrative-planning documentation only. No runtime scene keys, flags, schedules, resolver behaviour, save data, features or assets changed. Chapters Three–Seven remain unimplemented; C2-15–C2-40 are also not implemented.
- **Next:** continue deepening the Chapter Two normal route towards its approved 5–6-hour target, then reconcile schedule/accessibility and measure the shortest route. No playthrough, Android validation or playtime result is claimed.

## Previous handoff update — 27 December 2026 (Chapter Two Kabir model-town scene)



- **Branch / PR:** `story/chapter-three-first-draft`, PR #224 (open, draft, unmerged).
- **Campaign material:** seven master chapter scripts, 41 companion/expansion files across Chapters Two–Seven, and one campaign mainline expansion draft.
- **Companion total:** **294 additional scenes / 96,834 raw words across 41 files**.
- **Mainline expansion draft:** `docs/CAMPAIGN-MAINLINE-EXPANSION-DRAFT.md` contains 17 distinct mainline candidate scenes plus extended dialogue branches, approximately 11,632 raw / 10,810 story-body words. Treat these as replacement/expansion candidates, not as additional scenes to stack on equivalent master-script scenes.
- **Working first-draft total:** approximately **152,888 raw document words** and **116,944 story-body words**, 1,744 above the 115,200 benchmark. This scene-body measure includes dialogue (including bold speaker lines), choice text and stage directions, and excludes headings, metadata and integration-note sections. It is not a clean player-facing dialogue count or proof of normal-route playtime.
- **Initial audit:** `docs/NARRATIVE-CONSOLIDATION-AUDIT.md` records chapter inventory, repeated-beat clusters, Chapter Two resolver/route facts, date gaps and the limits on route/playtime claims. This is an initial editorial audit, not a complete line-by-line or playtest certification.
- **Preflight ID corrections:** Chapter Four sixth-pass scenes now use `C4-U01`–`C4-U08`; Chapter Six sixth-pass scenes now use `C6-U01`–`C6-U06`. These avoid collisions with earlier passes; no runtime IDs changed.
- **Next:** consolidate repeated material selectively, starting with Chapter Three's Ananya/Meera threads, Chapter Four's Nandini project, Chapter Five's shared-space/Kabir threads, Chapter Six's outing and Chapter Seven's repeated closure beats. Then build route/knowledge matrices before exact schedule/flag integration.
- **Scope:** documentation-only. No runtime scenes, flags, schedules, save data, features or assets changed. No playthrough, Android validation or playtime result is claimed.

## Previous handoff update — 27 December 2026 (Chapter Two Kabir model-town scene)

















- **Latest merged main:** `5c941f38b7b6c7b04905019419e7b2c4d89a8451`. PR #139, [Add Devika's Chapter Two agreement and fix alternate-route presence](https://github.com/candy222006/the-neighbours-remaster/pull/139), is merged. Exact-head CI #51998303698 and post-merge main CI #51998438122 both passed 319 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PRs #135 (shared-space), #136 (Deepa/Kiran), #137 (Ajji/callbacks) and #138 (Meera) remain merged; their exact-head and post-merge CI runs passed. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-kabir-bridge`, based on verified PR #139 main. Adds `getKabirChapterTwoEvent` to `src/story/arcs/youth.ts`, registers it after the existing youth resolver, and adds conditional callbacks to the shared-square trial.
- **C2-07 — Kabir:** optional Saturday-afternoon scene at `shetty-home` from world week three onward, requiring only `met-kabir`. His first-meeting event retains priority. The new scene adapts to his existing three-stage model arc; if that arc is already complete, he is working on a second unfinished layout rather than pretending the first is unfinished.
- **Forward/reverse callbacks:** the shared-square trial reflects Kabir's tree/road, bus-stop or self-directed bridge choice only when the matching `c2-kabir-*` flag exists. If C2-07 happens before his Sunday bridge, Wednesday waterway or Saturday show-and-tell arc stages, those later scenes also acknowledge the choice.
- **Verification:** current branch tests the week-three schedule, first-meeting priority, existing-arc states, three child-led outcomes, later arc callbacks, shared-square callbacks and integrated resolver priority. Exact-head CI is pending.
- **Next:** implement C2-08, Rohan's second game night, after checking his existing first-meeting/game-night/reciprocity arc and the Nayak-home schedule so the new scene adds a new stage rather than repeating the same planning problem.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03, C2-04, C2-05 and C2-06 are merged; C2-07 is on this branch. C2-08 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Devika agreement)



- **Latest merged main:** `fa2c2a57e91f5d6ed2f613b4982651ffc43fed58`. PR #138, [Add Meera's Chapter Two photo-essay scene](https://github.com/candy222006/the-neighbours-remaster/pull/138), is merged. Exact-head CI #51997302791 and post-merge main CI #51997465695 both passed 312 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PRs #135 (shared-space), #136 (Deepa/Kiran) and #137 (Ajji/callbacks) remain merged; their exact-head and post-merge CI runs passed. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-devika-agreement`, based on verified PR #138 main. Fixes Devika's route-dependent schedule and adds `getDevikaChapterTwoEvent` to `src/story/arcs/devika.ts`, with conditional callbacks in the shared-square trial.
- **Schedule correction:** Devika's tea-stall presence no longer requires `returned-devika-folder`, so the week-two first-meeting recovery can actually appear. Her ordinary market and home schedule now requires `met-devika`, not the folder-return flag. This lets Saturday/Sunday or tea-stall first-meeting routes continue into her later arc.
- **C2-06 — Devika:** optional Tuesday/Thursday evening scene at `devika-home` from world week two onward, available after any first-meeting route. The draft adapts to whether Candy returned the folder and to earlier boundary/apology choices. It discusses access, upkeep, decisions and voluntary contributions without making Devika responsible for choosing for the residents.
- **Cross-scene callbacks:** the shared-square trial now reflects Devika's visible exception, responsibility-first sequence or plain-language choice only when the matching `c2-devika-*` flag exists.
- **Verification:** current branch tests actual schedule presence, first-meeting recovery, later tea/market arc availability without the folder flag, C2-06 route/context recovery, relationship/memory outcomes and integrated resolver priority. Shared-space tests cover all three Devika callbacks. Exact-head CI is pending.
- **Next:** implement C2-07, Kabir's bridge idea, after reconciling his existing weekend first-meeting and model-building arc so the new scene is a genuine continuation, not a duplicate.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03, C2-04 and C2-05 are merged; C2-06 is on this branch. C2-07 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Meera photo essay)



- **Latest merged main:** `1815c0eb968a5bfef7924c4074277d1cd142cb84`. PR #137, [Add Ajji's Chapter Two veranda scene and shared-square callbacks](https://github.com/candy222006/the-neighbours-remaster/pull/137), is merged. Exact-head CI #51996446412 and post-merge main CI #51996575653 both passed 307 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PR #135 (shared-space) and PR #136 (Deepa/Kiran) remain merged; their exact-head and post-merge CI runs passed. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-meera-photo-essay`, based on verified PR #137 main. Adds `getMeeraChapterTwoEvent` to `src/story/arcs/meera.ts`, registers it after Meera's existing arc, and adds three conditional callbacks to the shared-square trial.
- **C2-05 — Meera:** optional Monday/Wednesday/Friday evening scene at `meera-home` from world week two onward, matching her existing schedule and requiring only the general `met-meera` flag. It adapts to each stage of her existing photography arc; after `meera-arc-complete`, the conversation concerns a small local display rather than reopening the finished client brief. A crossed consent boundary keeps the tone professional without hiding the scene.
- **Cross-scene callbacks:** the shared-square trial mentions Meera's route, quiet-first or changing-light sequence only when the matching `c2-meera-*` choice flag exists.
- **Verification:** current branch tests schedule recovery, prior-arc states, consent-boundary continuity, memories/relationship effects, and integrated resolver priority. Shared-space tests cover all three Meera callbacks. Exact-head CI is pending.
- **Next:** implement C2-06, Devika's plain-language agreement, only after reconciling her existing folder-return route and actual home/tea-stall schedule. Preserve the Saturday/Sunday first-meeting recovery path and do not require the folder-return flag for ordinary interactions.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03 and C2-04 are merged; C2-05 is on this branch. C2-06 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Ajji bridge)



- **Latest merged main:** `6179ab63894fd90ea3b4bcb966d2fdb3e66c63d2`. PR #136, [Add optional Deepa and Kiran Chapter Two scenes](https://github.com/candy222006/the-neighbours-remaster/pull/136), is merged. Exact-head CI #51995188839 and post-merge main CI #51995327047 both passed 301 tests, story/relationship validation, TypeScript and production build.
- **Earlier Chapter Two work:** PR #135 remains merged with 294 tests passing on exact-head and post-merge runs. Original PR #48 is closed as superseded.
- **Current branch:** `story/chapter-two-ajji-bridge`, based on the verified PR #136 merge. Adds `getAjjiChapterTwoEvent` to `src/story/arcs/grandparents.ts`, registers it after Ajji's existing arc, and adds conditional callbacks in `src/story/arcs/shared-space.ts`.
- **C2-04 — Ajji:** optional Tuesday/Wednesday/Friday evening scene at the grandparents' home from world week two onward. It adapts to existing `ajji-arc-*` flags so it does not repeat her independent plant exchange or contradict the jasmine she chose to keep. If Candy has not met Deepa, Ajji introduces her as someone from the Shetty house rather than implying a prior conversation.
- **Cross-scene callbacks:** the week-three shared-square trial now mentions Deepa's shade/children/open-space observations, Kiran's safety/boundary/layout notes, and Ajji's cuttings only when the corresponding C2 choice flag exists. No unearned knowledge is surfaced.
- **Verification:** new tests cover Ajji's schedule/recovery, prior plant-arc continuity, first-meeting context, relationship/memory outcomes and integrated resolver priority; shared-space tests cover conditional callbacks. Exact-head CI is pending.
- **Next:** implement C2-05, Meera's photo-essay editorial choice at her home, only after checking her real schedule and existing arc windows; then C2-06, Devika's plain-language agreement. Keep each optional and route-aware.
- **Chapter Two scope:** C2-01/C2-12, C2-02/C2-03 are merged; C2-04 is on this branch. C2-05 onward, remaining callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two Shetty household scenes)



- **Latest merged main:** `d536c313890b1dc36122ad9517a4de4c7600fd91`. PR #135, [Add route-aware Chapter Two shared-space story](https://github.com/candy222006/the-neighbours-remaster/pull/135), is merged. Exact-head CI #51994032852 and post-merge main CI #51994191989 both passed 294 tests, story/relationship validation, TypeScript and production build.
- **Superseded PR:** original PR #48 is closed as superseded; do not reopen or merge its stale branch.
- **Current branch:** `story/chapter-two-shetty-household`, based on the verified PR #135 merge. Adds `src/story/arcs/shetty-household.ts` and `tests/chapter-two-shetty-household.test.mjs`, then registers the events after existing arc priorities in `src/story/arcs/index.ts`.
- **C2-02 — Deepa:** optional morning scene at `shetty-home` from world week two onward. Her existing schedule has her around every morning. Choices explore changing light/plant care, children's use of shared space, or leaving useful open space. Missed scenes remain available on later mornings.
- **C2-03 — Kiran:** optional Monday/Wednesday/Friday evening scene at `shetty-home` from world week two onward, matching his existing schedule. Choices distinguish safe observation, a bounded neighbourly look and residents deciding the layout before paying for work. The dialogue does not claim an inspection or repair occurred.
- **Verification:** current branch includes tests for both schedules, missed-window recovery, meeting/memory flags, choice outcomes, non-romantic relationship effects and arc-resolver priority. Exact-head CI is pending.
- **Next:** after this PR, implement C2-04 (Ajji's small plant exchange) without overriding her existing arc, then C2-05 (Meera's photo-essay decision) and C2-06 (Devika's plain-language agreement). Keep all optional and preserve who knows what.
- **Chapter Two scope:** C2-01 and C2-12 shared-space stages are merged; C2-02 and C2-03 are on this branch. C2-04 onward, callbacks and the date-boundary close remain unimplemented. Do not describe the full two-week chapter as playable.
- **Week One:** PRs #131, #133 and #134 remain merged; the seven-day line-by-line editorial pass is still active.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Chapter Two shared-space slice)



- **Latest main before this work:** `fcd1d58b9916bfa97afd7980d81d2c8f01c9e7a3`; post-merge CI #51992501695 passed.
- **Open PR #135:** [Add route-aware Chapter Two shared-space story](https://github.com/candy222006/the-neighbours-remaster/pull/135), branch `story/chapter-two-shared-space-latest`, current head `a3f11b87b2825a6392175e0ff02e5ec10f8a104c`. This ports the original shared-space slice from stale PR #48 onto current main. It adds two optional Saturday-afternoon square stages (week 2 opening, week 3 trial), registered after the existing Ananya, Meera, Devika, youth and grandparent arc priorities.
- **Continuity fixes:** Devika's square schedule and lead selection now use the general `met-devika` flag, so Saturday/Sunday first-meeting recovery routes are recognised; `returned-devika-folder` is used only for its specific folder callback. Ananya, Meera and Devika have distinct lead dialogue at both stages. The lead is identified by the existing arc speaker heading, not repeated inside the text. The opening no longer assumes Candy has previously visited the square; Meera's empty-path photograph is explicitly established before the later callback; choosing to observe does not falsely imply Candy left the discussion.
- **Tests:** added `tests/chapter-two-shared-space.test.mjs` for availability, meeting-route recovery, resident presence, lead-specific voice, stage progression, outcomes, and arc priority. Updated `tests/story.test.mjs` for Devika's broader square-presence flag. Exact source/test head `a3f11b87b2825a6392175e0ff02e5ec10f8a104c` passed CI #51993840610: 294 tests, story/relationship validation, TypeScript and production build. The current PR head adds only handoff/roadmap documentation on top; its exact-head CI was running at the time of this update.
- **Scope limit:** this is the first playable Chapter Two shared-space thread, not the full two-week chapter. C2-02 onward (Deepa, Kiran, Ajji, Meera's photo essay, Devika's agreement, younger residents, callbacks and date-boundary close) remain to be implemented and tested. The script remains the content plan, not playable content.
- **Superseded:** original PR #48 is stale and must not be merged as-is. After #135 merges, close #48 as superseded.
- **Next:** continue Chapter Two with the first optional household scenes, beginning with Deepa and Kiran at the Shetty home, after checking their actual schedules and existing arc priorities. Preserve the independence of their household lives and keep all scenes optional/recoverable.
- **Week One:** PRs #131, #133 and #134 are merged. The seven-day line-by-line editorial pass remains active; don't claim it complete. The first-person narration guard is merged.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate user character artwork. Android packaging remains the final milestone; do not request an interim playtest.

## Previous handoff update — 27 December 2026 (Week One narration POV correction)

- **Merged PR #131:** [Clarify Week One first-meeting route coverage](https://github.com/candy222006/the-neighbours-remaster/pull/131), squash merge commit `1ae7c1332e13299a7041d33bd0374d3c0c0f0b1d`. Exact PR-head CI #51990236526 and post-merge main CI #51991119844 passed; main validation passed 282 tests, story/relationship validation, TypeScript checking and production build.
- **Merged PR #133:** [Refresh Chapter One route metrics from current main](https://github.com/candy222006/the-neighbours-remaster/pull/133), squash merge commit `2a671ab4396f9b02376af44c2884e9cf9a12b4c6`. Exact-head CI #51991748950 and post-merge main CI #51991963109 passed. The current screenplay records 263 beats, 23,433 all-branch words, 5,415 shortest-route words, 10,865 longest-route words and 764,793,345,157,890,048,000 complete routes. These are authored-content metrics, not playtime.
- **Merged PR #134:** [Keep Chapter One narration consistently first-person](https://github.com/candy222006/the-neighbours-remaster/pull/134), squash merge commit `30435b31e2424d14dd8aa8185a7e3e94c38b6dee`. Exact-head CI #51992292798 passed 283 tests, story/relationship validation, TypeScript checking and production build. The `arrival-window` narration now stays in Candy's first-person voice; a runtime-object regression test audits every narration beat while excluding direct quotations and parenthetical translations spoken by other characters.
- **Superseded PR #132:** The earlier branch passed the source/test checks but developed a merge conflict after the separate metrics-documentation PR merged. Its changes have been reapplied on the clean latest-main branch in PR #134; close #132 as superseded rather than trying to merge conflicting history.
- **Next:** continue the seven-day Week One line-by-line pass, focusing on route-specific knowledge and optional-scene callbacks, then reconcile Chapter Two's runtime/script. Do not start Android packaging or ask for an interim playtest.
- Asset-upload hold remains active. No character artwork has been inspected, generated, modified or integrated.

## Current handoff override — 26 December 2026 (landscape orientation merged; Week One route audit resumed)

- **Merged PR #130:** [Make landscape the canonical game orientation](https://github.com/candy222006/the-neighbours-remaster/pull/130), merge commit `f73eaa2fe9ccc124dcec1a06fbc5d2e3fa62207e`. Exact PR-head GitHub Actions run #51989119257 passed. Post-merge main run #51989820359 was queued at the time of this update; check its result before treating main verification as complete.
- Landscape is now the repository's canonical Android presentation. The responsive browser CSS and regression test are merged. The native Android activity orientation lock remains a final packaging task; do not claim it is configured until the WebView wrapper is reconciled and verified.
- **Week One continuity audit checkpoint:** Tuesday's Ananya introduction is mandatory on both tea-stall branches; Wednesday's Meera encounter can genuinely be skipped, and the meeting flag is awarded only on the greeting/wait routes; Thursday's Devika introduction follows the returned-folder exchange. Sunday recovery visits remain available without prior meeting flags. This review has not yet certified all optional callbacks or every route's knowledge state.
- A focused regression-test cleanup is in progress on branch `audit/week-one-route-access-accuracy`: clarify that the Sunday recovery test starts from an empty meeting-flag state, and explicitly guard the fact that Ananya's Tuesday introduction is unavoidable. No runtime dialogue or save data is changed by this test-only adjustment.
- **Next:** continue the seven-day line-by-line continuity/pacing pass, especially optional-scene callbacks and route-specific knowledge, then reconcile the remaining Chapter Two runtime/script work. Do not start Android packaging or player testing.
- Asset-upload hold remains active; no artwork was inspected, generated, modified or integrated.

## Current handoff override — 26 December 2026 (landscape orientation correction)

- **User-directed canon correction:** THE NEIGHBOURS is landscape-first (horizontal) on Android, not portrait-first. The earlier portrait-friendly invariant in the repository was contradictory to the user's intended design and is superseded.
- Updated `AGENTS.md`, `README.md`, `docs/GAME-DESIGN.md`, `docs/DEVELOPMENT-ROADMAP.md`, `docs/TECHNICAL-DECISIONS.md` and `android/README.md` to make landscape the single canonical target and record the future native orientation lock.
- Added a compact short-height landscape CSS treatment in `src/style.css`: compressed top navigation, reduced portrait footprint, shorter dialogue panel, readable dialogue sizing and scroll-safe choices.
- Added `tests/ui-orientation.test.mjs` to guard the canon and landscape CSS rules.
- This is a browser UI/layout correction only. The repository does not yet contain a verified Android wrapper/manifest; native orientation locking must be configured and checked during the final Android packaging milestone. Do not claim Android device orientation is already locked.
- Asset-upload hold remains active; no artwork was inspected or changed. No APK packaging or playtest.
- Branch: `design/landscape-first-orientation`. **Open PR #130:** https://github.com/candy222006/the-neighbours-remaster/pull/130. Latest head will be refreshed after this handoff update; check its GitHub Actions result before merging.

## Current handoff override — 26 December 2026 (principal arc recovery complete)

- **Merged PR #128:** [Verify principal neighbour arc recovery through Week Six](https://github.com/candy222006/the-neighbours-remaster/pull/128), merge commit `62c010d24f118e15cd71624a41d283c68cdbeb63`. Exact PR-head CI #51987388382 and post-merge main CI #51987499586 both passed 279 tests, story/relationship validation, TypeScript checking and production build. Every authored Ananya, Meera and Devika stage is now verified through the integrated resolver in Week Six with low relationship stats and the other principal arcs completed.
- **Merged PR #127:** [Cover Ananya and Meera's final outcome matrices](https://github.com/candy222006/the-neighbours-remaster/pull/127), merge commit `696631ff934cd6e96e12bc4e8769ad565c7a05b3`; exact-head and post-merge CI #51987028964 and #51987157975 passed 278 tests. All Ananya final-outcome conditions and all five Meera endings are covered.
- **Merged PR #126:** Devika's four final outcomes, merge commit `b0574babd60178c2e627f9fe0c6a7c90df283b5f`; exact-head and post-merge CI #51986316305 and #51986428911 passed 276 tests.
- **Merged PR #125:** Week Six catch-up for all five stages of Amma and Nandini's family-call arcs, merge commit `fce0fa50d042d80cc75289befbedb7e9896d5dc6`; exact-head and post-merge CI #51986019539 and #51986130381 passed 276 tests.
- **Merged PR #124:** integrated youth/grandparent resolver access and Tara/Rohan priority fix, merge commit `82c6c5c97ccf996c5f79269cd2c36accbf6e9fc6`; exact-head and post-merge CI #51985721190 and #51985850782 passed 275 tests.
- **Merged PR #123:** Ananya final-stage completion flag fix, merge commit `50e5cc6ac8c3a8eacb6c5a0f78555bf5fa61a957`; exact-head and post-merge CI #51985082454 and #51985197411 passed 273 tests.
- **Merged PRs #117–#121:** focused voice passes for Srinivasa, Saraswathi, Meera, Ananya and Devika; exact-head and post-merge checks passed 266–270 tests.
- **Historical narrative metrics at that handoff:** 263 beats; 23,433 all-branch words; 5,415 shortest-route words; 10,865 longest-route words.
- **Accessibility status:** Week Six reachability is now covered for principal neighbour stages, youth/grandparent stages and both five-stage family-call arcs. Outcome matrices are covered for Ananya, Meera and Devika. This is strong regression coverage, not a proof of every combinatorial route or the entire later campaign.
- **Next:** complete the line-by-line Week One continuity/pacing pass, especially optional-scene callbacks and what Candy can know on each route; then reconcile the remaining Chapter Two runtime/script work. Do not start Android packaging or player testing yet.
- Asset-upload hold remains active; no artwork inspected or modified.

## Current handoff override — 26 December 2026 (Srinivasa dialogue voice pass)

- **Open PR #117:** [Ground Srinivasa's reflective dialogue in everyday details](https://github.com/candy222006/the-neighbours-remaster/pull/117). The PR is a focused runtime dialogue/test change; use the PR for the current head SHA and CI status.
- Adjusted Srinivasa's repeated polished advice across Monday, Tuesday, Wednesday, Thursday, Saturday and Sunday. The revised lines are grounded in routines on the lane, the two tea stalls, the back gate, mangoes, watering plants and neighbours getting used to one another. Stronger family-memory lines were retained where the reflective tone is earned.
- Added a regression test in `tests/chapter-one-voice.test.mjs` for the revised conversational lines and against the old repeated maxims. No scene order, choices, flags, schedules, relationships or save data changed.
- **Merged PR #116:** seven-day screenplay crosswalk completion and corrected narrative metrics, merge commit `2c50c6cf402eeb067fdbd1c269da257d158bb8c5`; exact PR-head CI run #51979545584 and post-merge main run #51979725233 passed 265 tests, story/relationship validation, TypeScript checking and production build.
- **Historical narrative metrics at that handoff:** 263 beats; 23,526 all-branch words; 5,420 shortest-route words; 10,849 longest-route words. These are authored-content counts, not playtime.
- **Next:** continue the character-specific voice pass with Saraswathi and the principal neighbours, then review optional-scene pacing and callback knowledge. Keep full campaign accessibility review separate; the three principal Week Two recovery checks do not certify the whole campaign.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (seven-day screenplay crosswalk complete)

- **Merged PR #115:** Monday M01–M05 runtime crosswalk, merge commit `52dbfb1467a1332088e346be9c94ca494f28513b`; exact PR-head CI run #51979093350 and post-merge main run #51979308660 both passed 265 tests, story/relationship validation, TypeScript checking and production build.
- **Merged PRs #109–#114:** completed Sunday through Tuesday crosswalks. Their exact PR-head CI and post-merge main CI passed: #51977472538/#51977586711, #51977780985/#51977906576, #51978049344/#51978176703, #51978289721/#51978405551, #51978531213/#51978677888, #51978818525/#51978961357.
- The first-pass screenplay now has a scene-by-scene route crosswalk for every day Monday–Sunday. A static reference check found 264 runtime scene keys and no unresolved scene/flag references in the crosswalks. This validates document references only; it is not a line-by-line dialogue review or playtest.
- **Historical narrative metrics at that handoff:** 263 beats; 23,526 all-branch words; 5,420 shortest-route words; 10,849 longest-route words. These are authored-content counts, not playtime.
- **Next:** perform the line-by-line dialogue/voice pass, focusing on character knowledge, Kannada-English naturalness, optional-scene pacing and callback accuracy. Continue the full campaign accessibility audit separately; Week Two recovery checks cover three principal neighbour introductions but do not certify the whole campaign.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Monday screenplay/runtime reconciliation)

- **Open PR #115:** [Reconcile Monday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/115). Documentation-only; use the PR for the current head SHA and CI status.
- Added an M01–M05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the expanded gate welcome, room/coffee choice, kitchen and optional family-memory conversations, separate afternoon/evening veranda scenes, and ordinary dinner close.
- Explicitly marks the first-pass family-photo inspection, distant Ananya cameo and Monday gathering-introduction choice as absent from current runtime. The two actual Monday family-memory flags are documented with their Sunday callback requirements. No runtime or test files changed.
- Existing coverage reviewed: `tests/story.test.mjs` checks scene reachability and chronological transitions; Sunday callbacks in the runtime require the matching Monday memory flags.
- **Merged PR #114:** Tuesday T01–T06 screenplay/runtime crosswalk, merge commit `e4194209ee214b6863f9eb8884ae8908f4719237`; exact PR-head CI run #51978818525 and post-merge main run #51978961357 passed.
- **Merged PR #113:** Wednesday W01–W04 screenplay/runtime crosswalk, merge commit `45f632e7e4308a11f34b2cb553c52c6618c08c34`; exact PR-head CI run #51978531213 and post-merge main run #51978677888 passed.
- **Merged PR #112:** Thursday H01–H05 screenplay/runtime crosswalk, merge commit `9c9e85784f460dce8fbb5a91e91e431bdb035aac`; exact PR-head CI run #51978289721 and post-merge main run #51978405551 passed.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 and post-merge main run #51978176703 passed.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** after Monday's crosswalk is merged, perform one seven-day consistency pass: confirm all first-pass sections point to current runtime IDs, all superseded choices are clearly marked, callback flags agree across days, and no day description contradicts an earlier route. Then address any genuine dialogue/voice gaps found by that pass.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Tuesday screenplay/runtime reconciliation)

- **Open PR #114:** [Reconcile Tuesday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/114). Documentation-only; use the PR for the current head SHA and CI status.
- Added a T01–T06 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the breakfast/delayed-departure routes, passing noticeboard mention, provision-shop recognition, mandatory tea-stall stop with optional drink/regulars, Ananya's garden introduction and deeper optional conversation, opt-in lane group, and afternoon homecoming.
- Corrected first-pass mismatches: the Tuesday noticeboard is not interactively read in this beat, the tea-stall stop itself is not optional, and the shopkeeper questions from the first pass are not separate runtime choices. No runtime or test files changed.
- Existing coverage reviewed: `tests/chapter-one-missed-encounters.test.mjs` checks both tea choices record the visit, the declined route does not imply Candy heard the regulars, the Saturday tea-stall callback remains accurate, and Ananya's lane group requires acceptance.
- **Merged PR #113:** Wednesday W01–W04 screenplay/runtime crosswalk, merge commit `45f632e7e4308a11f34b2cb553c52c6618c08c34`; exact PR-head CI run #51978531213 passed. Post-merge main run #51978677888 was queued at last check; refresh before claiming its result.
- **Merged PR #112:** Thursday H01–H05 screenplay/runtime crosswalk, merge commit `9c9e85784f460dce8fbb5a91e91e431bdb035aac`; exact PR-head CI run #51978289721 and post-merge main run #51978405551 passed.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 and post-merge main run #51978176703 passed.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Monday, then review the whole seven-day crosswalk for consistency and remaining dialogue/voice discrepancies. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Wednesday screenplay/runtime reconciliation)

- **Open PR #113:** [Reconcile Wednesday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/113). Documentation-only; use the PR for the current head SHA and CI status.
- Added a W01–W04 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the path/square/directions routes, Meera's optional green-path first meeting, the missed-meeting path, deeper work/personal-photo conversation, flag-gated evening recap and later homecoming.
- Explicitly marks the first-pass veranda introduction, Wednesday café branch, automatic camera-bag departure and Ananya cameo as not part of current Wednesday runtime. No runtime or test files changed.
- Existing coverage reviewed: `tests/story.test.mjs` checks the town-square return to the green path; `tests/chapter-one-missed-encounters.test.mjs` checks the Meera-specific evening gate and route-neutral recap.
- **Merged PR #112:** Thursday H01–H05 screenplay/runtime crosswalk, merge commit `9c9e85784f460dce8fbb5a91e91e431bdb035aac`; exact PR-head CI run #51978289721 passed. Post-merge main run #51978405551 was in progress at last check; refresh before claiming its result.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 and post-merge main run #51978176703 passed.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Tuesday, then Monday. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Thursday screenplay/runtime reconciliation)

- **Open PR #112:** [Reconcile Thursday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/112). Documentation-only; use the PR for the current head SHA and CI status.
- Added an H01–H05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records that all current Thursday preparation choices lead to the market, the optional list/directions and rain pause, shopping-before-Devika continuity, the folder-return first meeting, optional work/boundary conversation depth, and afternoon/night home follow-ups.
- Explicitly marks the first-pass stay-home market branch and standalone stationery-shop introduction as superseded by runtime. No runtime or test files changed.
- Existing coverage reviewed: `tests/chapter-one-missed-encounters.test.mjs` checks list-before-market and shopping-before-Devika rain-route continuity, plus the optional folder recap; `tests/story.test.mjs` checks neighbour boundaries and chronological transitions.
- **Merged PR #111:** Friday F01–F04 screenplay/runtime crosswalk, merge commit `de0f92281be6a955aa945bdb271e0f986498140e`; exact PR-head CI run #51978049344 passed. Post-merge main run #51978176703 was queued at last check; refresh before claiming its result.
- **Merged PR #110:** Saturday S01–S05 screenplay/runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 and post-merge main run #51977906576 passed.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Wednesday, then Tuesday and Monday. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Friday screenplay/runtime reconciliation)

- **Open PR #111:** [Reconcile Friday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/111). Documentation-only; use the PR for the current head SHA and CI status.
- Added a scene-by-scene F01–F04 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It records the mutually exclusive reading/garden/path choices, the quiet solo path, Ananya's optional garden introduction, noticeboard read/quick-look route, Saturday-plan flags, and Friday-night family/personal branches.
- Corrected a stale first-pass direction: the optional Meera/Ananya encounter picker is not part of Friday's green-path walk. Meera's scheduled first introduction is Wednesday (with later recovery routes); Ananya's optional Friday introduction is attached to the garden activity.
- Existing coverage reviewed: `tests/story.test.mjs` checks Friday morning route-neutrality, the Ananya garden meeting flag, family follow-ups and notebook truthfulness; `tests/chapter-one-missed-encounters.test.mjs` checks notebook accuracy after missed introductions. No runtime or test files changed.
- **Merged PR #110:** Saturday S01–S05 runtime crosswalk, merge commit `4fc37d9d9ce8e4a2eb23b9600cdac031848af44a`; exact PR-head CI run #51977780985 passed. Post-merge main run #51977906576 was queued at last check; refresh before claiming its result.
- **Merged PR #109:** Sunday U01–U05 runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 and post-merge main run #51977586711 passed.
- **Next:** continue chronological screenplay reconciliation with Thursday, then Wednesday through Monday. Keep runtime changes separate from documentation corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Saturday screenplay/runtime reconciliation)

- **Open PR #110:** [Reconcile Saturday screenplay with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/110). Documentation-only; use the PR for the current head SHA and CI status.
- Added a scene-by-scene S01–S05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It documents the Friday-plan resolution, three accepted/undecided/declined paths plus supplies-first arrival, attended versus stay-home routes, character-led tasks, the staged ensemble sequence, second contribution choice, tea/quiet split, and shared family dinner.
- Explicitly distinguishes the first-pass task list and compressed gathering sequence from the current runtime. No runtime or test files changed.
- Existing coverage reviewed: `tests/story.test.mjs` checks contribution outcomes, reachability and chronological transitions; `tests/chapter-one-missed-encounters.test.mjs` checks stay-home continuity, route-neutral dinner reflection and contribution-specific Sunday callbacks.
- **Merged PR #109:** Sunday U01–U05 screenplay/runtime crosswalk, merge commit `90553981652458e2e5eb3f86499664fbf5574e4b`; exact PR-head CI run #51977472538 passed. Post-merge main run #51977586711 was queued at last check; refresh before claiming its result.
- **Next:** continue chronological screenplay reconciliation with Friday, then Thursday through Monday. Keep code changes separate from screenplay corrections and add regression tests only where existing coverage does not prove the behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Sunday screenplay/runtime reconciliation)

- **Open PR #109:** [Reconcile Sunday screenplay outline with executable routes](https://github.com/candy222006/the-neighbours-remaster/pull/109). Initial screenplay crosswalk commit: `4374d1a6a3ebc520faf6baf2356a779cbca51fdf`; handoff and roadmap updates are included on the same branch. Use PR #109 for the current head SHA and CI status; the change is documentation-only and awaits verification/merge.
- Added a scene-by-scene U01–U05 crosswalk to `docs/CHAPTER-1-SCRIPT.md`, checked against `src/story/chapter-1.ts`. It documents the family/solo/home branches, lake convergence, Sunday visits to Ananya/Meera/Devika including missed-introduction recovery, optional group call, flag-gated evening callbacks and terminal Sunday-night close.
- Explicitly marks the first-pass passive gate-visibility description, dining-area recap and dusk timing as design intent superseded by runtime, preventing the older draft from being mistaken for current playable sequence.
- Existing automated coverage was reviewed: `tests/story.test.mjs` checks Sunday route distinction, callback gating, home activities and chronological transitions; `tests/chapter-one-missed-encounters.test.mjs` checks all three Sunday first-meeting recoveries and family-call access. No runtime or test files changed in this documentation pass.
- **Next:** continue chronological screenplay reconciliation with Saturday, then work backwards through Friday and earlier days. Keep runtime changes separate from documentation corrections and add tests only for uncovered behaviour.
- Asset-upload hold remains active; no artwork inspected or modified. No interim playtest or Android packaging.

## Current handoff override — 26 December 2026 (Week Two recovery progression verification)

- **Merged PR #107:** [Verify missed neighbour introductions continue into later arc stages](https://github.com/candy222006/the-neighbours-remaster/pull/107). Test-only merge commit: `5d7260af0c96523a3e3d37467d631ac99fe53b75`.
- Extended `tests/chapter-one-missed-encounters.test.mjs` beyond checking that the Week Two first-meeting recovery appears. The real Ananya, Meera and Devika selectors are now tested for hand-off into their next authored stage after the recovery's completion flag is present: Ananya's Week Two square-design stage, Meera's consent stage and Devika's market-agreement stage. Separate assertions confirm the completed recovery does not replay at its original time/location.
- **Exact PR-head verification:** GitHub Actions run [#51974813141](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51974813141) passed on `b0e08aa8aea9dc001ebdb71e32f7789dbb663f22`. Post-merge main run #51974946831 was queued when this entry was written; refresh before claiming post-merge CI.
- Runtime story, schedules, relationships, save data and artwork were unchanged. This closes a specific progression-test gap for the three principal neighbour recoveries; it is not full campaign accessibility certification.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Next:** continue the Week One optional-scene/route-continuity audit and the scene-by-scene screenplay reconciliation. Keep each identified continuity issue grounded in the current runtime and protect it with an executable regression test. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week Two missed-introduction recovery verification)

- **Merged PR #106:** [Verify Week Two recovery for missed principal-neighbour introductions](https://github.com/candy222006/the-neighbours-remaster/pull/106). Test-only merge commit: `dc3f1b0b8ee36d3f000251c3f844c822328f0e3c`.
- Added executable regression coverage in `tests/chapter-one-missed-encounters.test.mjs` for the real Ananya, Meera and Devika arc selectors. With all Week One meeting flags absent, each selector offers its authored first-meeting recovery at the correct Week Two day/period/location; every response sets that character's `met-*` flag and completes the intended introductory stage. Separate assertions confirm none of the three recovery scenes appears during Week One.
- The test helper now resolves the relative TypeScript import graph for Ananya's modular arc before importing it from the test runner. The first two CI attempts exposed, respectively, a quote typo and the test runner's data-URL limitation with relative imports; both were corrected. **Final exact-head verification:** GitHub Actions run [#51973870997](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51973870997) passed story/relationship validation, TypeScript checking and production build on `7b6de0e54d83dad73a2c9fd5192030bcfb3e13f2`.
- Runtime behaviour was not changed. This verifies first-meeting recovery for the three principal neighbour leads; it is not full campaign accessibility certification.
- **Runtime main at merge:** `dc3f1b0b8ee36d3f000251c3f844c822328f0e3c`. Post-merge main run #51973983125 was queued when this handoff was written; refresh before claiming post-merge CI.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Next:** continue the Week One chronological continuity and optional-scene review, then reconcile the first-pass screenplay against runtime. Keep any newly found route issues backed by executable regression tests. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One Ananya/Devika voice touch-up)

- **Merged PR #105:** [Add two natural Kannada switches to Ananya and Devika's Week One scenes](https://github.com/candy222006/the-neighbours-remaster/pull/105). Runtime merge commit: `7f84c034a9656f5a67f837988a18f25f1bf1e942`.
- Added one natural Kannada-English phrase to Ananya's Friday conversation about protecting personal time (`friday-ananya-work`) and one concise Kannada reply to Devika's Saturday watering-rota exchange (`saturday-team-devika`). These were two identified English-only spoken scenes; the additions preserve Ananya's warm, practical tone and Devika's measured, dry humour.
- Added targeted assertions for both exact scenes in `tests/chapter-one-voice.test.mjs`. Only dialogue and tests changed; scene order, schedules, choices, flags, relationship effects and save data are unchanged.
- **Verification:** GitHub Actions run [#51973105492](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51973105492) passed on exact PR head `22e7a2188a2582ef143f815bb1a1c08606edc35e`: story/relationship validation, TypeScript checking and production build. Post-merge main run #51973245161 was queued when this handoff was written; refresh before claiming post-merge CI.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Runtime main at merge:** `7f84c034a9656f5a67f837988a18f25f1bf1e942`. Next, continue the Week One chronological read-through and audit optional-scene recovery/route continuity, then reconcile the first-pass screenplay against runtime. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (complete Amma and Nandini family-arc voice pass)

- **Merged PR #104:** [Carry Amma and Nandini's Kannada-English voice through Weeks Four to Six](https://github.com/candy222006/the-neighbours-remaster/pull/104). Runtime merge commit: `76f61d778a48634b958c719dbfa20c4685f84af7`.
- Completed the contextual Kannada-English pass across all ten existing multi-week family-call stages: Lakshmi/Amma's Weeks Two–Six walking, cooking, friendship, home-memory and personal-rhythm stages; Nandini's Weeks Two–Six course, room-project, busy-week, finished-project and next-step stages. The six new Week Four–Six phrases preserve Amma's warm, grounded register and Nandini's quick, familiar sibling voice.
- Extended `tests/family-arcs.test.mjs` so each of the ten stages is checked for Kannada in its actual event text or a meaningful choice response. The PR changed only dialogue and regression tests; stage order, schedules, choices, flags, relationship effects, save data and progression rules are unchanged.
- **Verification:** GitHub Actions run [#51972131620](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51972131620) passed on exact PR head `7a94aab8b243f8b7573bbd04e8714d4908407fba`: story/relationship validation, TypeScript checking and production build. Post-merge main run #51972266502 was queued when this handoff was written; refresh before claiming post-merge CI.
- The voice guide now includes a dedicated Lakshmi/Amma direction. No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Runtime main at merge:** `76f61d778a48634b958c719dbfa20c4685f84af7`. Next, continue the Week One voice/continuity audit across neighbours and family, then complete optional-scene/missed-encounter review and screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Amma and Nandini family-arc voice pass)

- **Merged PR #103:** [Bring Amma and Nandini's longer calls closer to their family voice](https://github.com/candy222006/the-neighbours-remaster/pull/103). Runtime merge commit: `80ab4d3613b43d8ccc709905a1d7975d246e81ad`.
- Added four contextual Kannada-English lines across the existing Week Two–Three family arcs: two in Lakshmi/Amma's walking and cooking conversations, and two in Nandini's course and room-project conversations. Amma stays warm and practical; Nandini stays quick, personal and lightly teasing.
- Added regression coverage in `tests/family-arcs.test.mjs` for the actual authored event text/choice responses and Kannada code points. Runtime changes are limited to dialogue; no arc stages, schedules, choice structure, flags, relationship effects or save data changed.
- **Verification:** GitHub Actions run [#51971196632](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51971196632) passed on exact PR head `9712fb6d29e9cf3b510958f2fab7bcd55350d296`: story/relationship validation, TypeScript checking and production build. Post-merge main run #51971873298 was queued when this handoff was written; refresh before claiming post-merge CI.
- No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Runtime main at merge:** `80ab4d3613b43d8ccc709905a1d7975d246e81ad`. Next, continue the voice audit through the remaining Amma/Nandini arc stages and other household conversations, then complete optional-scene/missed-encounter review and screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Devika extended Kannada-English voice pass)

- **Merged PR #102:** [Give Devika's familiar conversations a more natural Kannada-English voice](https://github.com/candy222006/the-neighbours-remaster/pull/102). Main merge commit: `2aeb6e9ba21914de5ccb6b47093240fb03f79fba`.
- Added restrained Kannada-English code-switching to four existing Week One conversations: Thursday's work-boundary and personal-time branches, Saturday's community rota exchange, and Sunday's tea-stall visit. Devika remains composed, precise and dryly humorous; the Kannada appears in familiar local exchanges, not as slang in her professional explanations.
- Added regression coverage in `tests/chapter-one-voice.test.mjs` for all four scenes and two phrase-level anchors. Corrected the Kannada Unicode-range assertion before final verification so it checks Kannada characters rather than accidentally matching ASCII.
- **Verification:** GitHub Actions run [#51970768175](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51970768175) passed story/relationship validation, TypeScript checking and the production build on exact PR head `aaabbb2cab81faf2c84279ffa51bcef8fa176af8`.
- No scene availability, choices, flags, relationship effects, save data, beat count or authored-word metrics changed. No artwork was inspected, modified, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Latest main:** `2aeb6e9ba21914de5ccb6b47093240fb03f79fba`. Continue the Week One voice pass across other neighbour and household conversations, then complete optional-scene/missed-encounter review and screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Ajja/Ajji recurring-story voice pass)

- **Merged PR #101:** [Bring Ajja and Ajji's recurring stories closer to their spoken voices](https://github.com/candy222006/the-neighbours-remaster/pull/101). Main merge commit: `672f4c811c88f580d72bff6b0453dfe3e5114b49`.
- Added contextual Kannada-English speech to all eight recurring grandparent arc scenes: four for Srinivasa (Ajja) and four for Saraswathi (Ajji). Ajja's lines remain measured and quietly wry; Ajji's remain practical and matter-of-fact. No story gates, schedules, relationship effects, memories, save data or beat counts changed.
- Added a regression test in `tests/grandparent-arcs.test.mjs` requiring Kannada in spoken dialogue across all eight scenes and checking distinct Ajja/Ajji voice anchors.
- **Verification:** GitHub Actions run [#51969847174](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51969847174) passed story/relationship validation, TypeScript checking and the production build on the exact PR head `c6bef70fee6f47c1f4cb35cb1cff6da8d5023450`. The first PR run on the earlier head also passed, but the later exact-head run is the verification recorded here.
- Historical runtime metrics at that snapshot: 263 beats; 23,515 all-branch words; 5,422 shortest-route words; 10,838 longest-route words. These are authored-content counts, not playtime.
- No character artwork was inspected, changed, generated or integrated; the asset-upload hold remains active. No Android packaging or playtesting was performed.
- **Latest runtime merge:** `672f4c811c88f580d72bff6b0453dfe3e5114b49` (the subsequent main commits update this handoff and roadmap only). Continue the Week One character-led voice pass through neighbour and household conversations, then finish the missed-encounter/optional-scene review and line-by-line screenplay reconciliation. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Saturday editorial correction and afternoon environment continuity)

- **Merged PR #99:** [Fix duplicated phrase in Saturday reflection](https://github.com/candy222006/the-neighbours-remaster/pull/99). Main merge commit: `ffb024827fcf377a52b4d21f4cc37ff35eb98fd9`. Corrected the duplicated wording to “I realise I know only a fraction of what each person brought to it” and added a regression assertion. GitHub Actions run [#51967021276](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51967021276) passed.
- **Merged PR #100:** [Give afternoon lane scenes the correct light](https://github.com/candy222006/the-neighbours-remaster/pull/100). Main merge commit: `c634827436ea862b6de8df37447d58492f7e9256`. Added the `afternoon-lane` background treatment and applied it to Friday's afternoon noticeboard scenes and Sunday's afternoon neighbour walk; registered it in the background type and lane location, with a regression test for all three scenes. GitHub Actions run [#51968564873](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51968564873) passed story/relationship validation, TypeScript checking and the production build.
- No narrative beat count or authored-word metrics changed in these two PRs. No character artwork was inspected, changed, generated or integrated; the asset-upload hold remains active.
- Sunday review covered the family outing, solo outing, stay-home route, optional neighbour visits, family group call and shared close. The scene/route graph and first-person narration checks were reviewed; this is not a full campaign accessibility certification or a complete line-by-line screenplay reconciliation.
- **Latest main:** `c634827436ea862b6de8df37447d58492f7e9256`. Week One remains in editorial finish. Continue chronological dialogue and code-switching review, missed-encounter recovery and optional-scene pacing, then reconcile the screenplay. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Saturday choice-pacing and voice-direction pass)

- **Merged PR #98:** [Make Saturday reflection choice meaningful and sharpen Week One voices](https://github.com/candy222006/the-neighbours-remaster/pull/98). Main merge commit: `2a58d17f4058a2c41c5ba641a6e5a8fe6e714346`.
- The Saturday dinner setup no longer pre-answers the optional question about what Ananya, Meera and Devika contributed. The overview now stays accurate whether Candy attended or stayed home; the dedicated follow-up supplies the fuller neighbour stories only when chosen.
- Added working, character-specific voice direction for Saraswathi, Srinivasa, Ananya, Meera, Devika, Nandini and local vendors/regulars. Added regression tests for distinct voice anchors and for the Saturday follow-up not repeating its answer in the setup.
- **Verification:** GitHub Actions run [#51966310412](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51966310412) passed **255/255 tests**, story/relationship validation, TypeScript checking and the production build. Runtime metrics: **263 beats; 23,515 all-branch words; 5,422 shortest-route words; 10,838 longest-route words.** The separate narrative-length test reports 23,258 authored scene words and a 12,815-word longest path under its own counting method; do not mix those measures. All counts are authored content, not playtime.
- Files changed: `src/story/chapter-1.ts`, `tests/chapter-one-missed-encounters.test.mjs`, `tests/chapter-one-voice.test.mjs`, `docs/CHAPTER-1-SCRIPT.md`, and `docs/KANNADA-ENGLISH-VOICE-GUIDE.md`.
- Week One remains unfinished. Continue the seven-day character/voice review, Kannada-English naturalness pass, optional-scene and missed-encounter audit, Sunday close review and full screenplay reconciliation. No artwork was inspected or changed; the asset-upload hold remains active. Do not request interim browser playtesting; Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Wednesday–Saturday route-continuity pass)

- **Latest main:** `6c40191c751a453cadf51088928e4854f5111f11`. **Merged PR #97:** [Keep Wednesday and Saturday reflections route-accurate](https://github.com/candy222006/the-neighbours-remaster/pull/97).
- The seven-day review found and corrected three route/choice continuity problems: Wednesday's evening recaps now use only details shared by the green-path and town-square routes and do not imply Candy met Meera after choosing to keep walking; Thursday's later dinner no longer overrides the optional choice to tell the grandparents about Devika's folder encounter; Saturday's shared dinner reflection now has Ajja and Ajji describe the neighbours' contributions, so the stay-home route does not give Candy unearned observations. The Saturday location is consistently called the shared corner, not the separate town square.
- **Verification:** PR GitHub Actions run [#51965082539](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51965082539) passed all **254 tests**, story/relationship validation, TypeScript checking and the production build. Historical Chapter One metrics at that snapshot: **263 beats; 23,528 all-branch words; 5,435 shortest-route words; 10,851 longest-route words.** These are authored-content metrics, not playtime.
- The runtime and screenplay reconciliation index were updated together. **Week One is still not finished:** continue the full character-specific dialogue/voice pass, natural Kannada-English review, optional-scene pacing and recovery audit, and line-by-line screenplay reconciliation. This pass corrected specific continuity issues; it is not a certification of every route or the whole campaign accessibility standard.
- No artwork was inspected, changed or integrated; the asset-upload hold remains active. Do not request interim browser playtesting. The user's first playthrough remains reserved for the completed Android build; Android packaging remains deferred.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold.

## Current handoff override — 26 December 2026 (Sunday family-call continuity pass)

- **Latest runtime main:** `190442bdda3938466f4299a99253025b4a6b8850`. Post-merge GitHub Actions run [#51962948973](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51962948973) passed all **254 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #95:** [Keep Sunday family call accurate after missed outings](https://github.com/candy222006/the-neighbours-remaster/pull/95). Arjun's optional Sunday group-call conversation no longer claims Candy visited the tea stall, market or green path or attended Saturday's gathering. The family call remains coherent after the stay-home route and other optional-route combinations.
- Historical Chapter One metrics from that post-merge verification: **263 beats; 23,617 all-branch words; 5,531 shortest-route words; 10,947 longest-route words.** These are authored-content metrics, not measured playtime.
- Friday and Saturday continuity work is recorded in the preceding handoff override and the runtime reconciliation index. **Week One is still not finished.** Continue the seven-day read-through, character-specific voice and natural Kannada-English review, optional-scene pacing, missed-introduction recovery review, Sunday close review and line-by-line screenplay reconciliation. The family-call pass is not a full Sunday audit.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Friday and Saturday route-continuity pass)

- **Latest runtime main:** `3368331b37617f7a6b0f406b89cdffa5f95cc56b`. Post-merge GitHub Actions run [#51962486534](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51962486534) passed all **253 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #91:** [Keep Friday notebook moments within Friday's chronology](https://github.com/candy222006/the-neighbours-remaster/pull/91). Removed a Saturday photograph-permission moment from Friday night's notebook. The later PR #93 replaces the whole entry with a route-neutral reflection.
- **Merged PR #92:** [Keep Saturday stay-home and attended routes distinct](https://github.com/candy222006/the-neighbours-remaster/pull/92). The three Saturday stay-home afternoon choices now flow through their own `saturday-home-end` transition rather than the attended-only narration that sends Candy past the shared corner. The shared dinner conversation no longer assumes Candy attended the gathering. PR #90 was closed as superseded by this complete correction.
- **Merged PR #93:** [Keep Friday notebook accurate after missed introductions](https://github.com/candy222006/the-neighbours-remaster/pull/93). The optional Friday notebook now uses household moments available on every route; it no longer assumes Candy visited the shop or tea stall or met Ananya, Meera and Devika.
- Historical Chapter One metrics from that post-merge verification: **263 beats; 23,620 all-branch words; 5,531 shortest-route words; 10,950 longest-route words.** These are authored-content metrics, not measured playtime.
- The structural route and chronology guards remain in place, but **Week One is not finished**. Continue the full seven-day read-through, character-specific voice and natural Kannada-English review, optional-scene pacing, missed-introduction recovery review, Sunday close review and line-by-line reconciliation of the first-pass screenplay against runtime.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One editorial pass)

- **Latest runtime main:** `fbaa063b9f9c09786ae92ad004caaac327483550`. Post-merge GitHub Actions run [#51957997966](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51957997966) passed all **249 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #78:** [Keep Wednesday continuity coherent when Meera is missed](https://github.com/candy222006/the-neighbours-remaster/pull/78). Meera-specific Wednesday evening dialogue is gated by `met-meera`; a route-neutral alternative remains for players who do not approach her.
- **Merged PR #80:** [Keep Wednesday recaps accurate across both exploration routes](https://github.com/candy222006/the-neighbours-remaster/pull/80). Wednesday dialogue no longer assumes the optional square route or bakery entry.
- **Merged PR #81:** [Keep Tuesday and Thursday market routes consistent](https://github.com/candy222006/the-neighbours-remaster/pull/81). Both tea-stall choices record the visit without creating an Ananya memory; downstream callbacks and homecoming text work whether Candy orders tea or declines. Thursday's rain route completes the shopping before Devika's folder encounter.
- **Merged PR #82:** [Record the latest Week One continuity pass](https://github.com/candy222006/the-neighbours-remaster/pull/82), updating the handoff and roadmap.
- **Merged PR #83:** [Prepare Thursday's shopping list before every market route](https://github.com/candy222006/the-neighbours-remaster/pull/83). The list exists before all three departure choices; the optional list scene reviews it.
- **Merged PR #84:** [Make Friday's closing narration route-neutral](https://github.com/candy222006/the-neighbours-remaster/pull/84). The shared recap no longer claims Candy completed all three mutually exclusive morning activities.
- **Merged PR #85:** [Align Saturday contribution callbacks with the scenes](https://github.com/candy222006/the-neighbours-remaster/pull/85). Meera's camera-bag/cloth callback and Devika's sign-up-sheet callback now reflect what Saturday establishes; Ananya's listening callback is supported by the Saturday route.
- **Merged PR #86:** [Add Chapter One runtime reconciliation and refresh handoff](https://github.com/candy222006/the-neighbours-remaster/pull/86). The first-pass screenplay now contains a day-by-day runtime index and explicitly defers to runtime source for exact dialogue/flags.
- **Merged PR #87:** [Polish Sunday visit label and Friday notebook wording](https://github.com/candy222006/the-neighbours-remaster/pull/87). The Meera Sunday visit points to her studio and the notebook describes people, not roles, as people encountered.
- **Merged PR #88:** [Make Ananya's lane group invitation opt-in](https://github.com/candy222006/the-neighbours-remaster/pull/88). The group chat flag is set only after Candy accepts; declining leaves the optional group chat locked.
- Current Chapter One metrics from the post-merge verification: **262 beats; 23,542 all-branch words; 5,545 shortest-route words; 10,958 longest-route words.** These are authored-content metrics, not playtime.
- The reconciliation index is in place, but the **line-by-line dialogue reconciliation is still incomplete**. Continue the seven-day read-through, character-specific voice and natural Kannada-English review, optional-scene pacing, missed-introduction recovery review and Sunday close review. Do not expand Chapter Two or start unrelated systems work until the Week One finish gate is passed.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One editorial pass)

- **Latest runtime main:** `fa3df50069fe4e1c8cce58edabb17bbbdc8adabc`. Post-merge GitHub Actions run [#51957110208](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51957110208) passed all **247 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #78:** [Keep Wednesday continuity coherent when Meera is missed](https://github.com/candy222006/the-neighbours-remaster/pull/78). Meera-specific Wednesday evening dialogue is gated by `met-meera`; a route-neutral alternative remains for players who do not approach her.
- **Merged PR #80:** [Keep Wednesday recaps accurate across both exploration routes](https://github.com/candy222006/the-neighbours-remaster/pull/80). Wednesday dialogue no longer assumes the optional square route or bakery entry.
- **Merged PR #81:** [Keep Tuesday and Thursday market routes consistent](https://github.com/candy222006/the-neighbours-remaster/pull/81). Both tea-stall choices record the visit without creating an Ananya memory; downstream callbacks and homecoming text work whether Candy orders tea or declines. Thursday's rain route completes the shopping before Devika's folder encounter, with the purchases reflected accurately at home.
- **Merged PR #82:** [Record the latest Week One continuity pass](https://github.com/candy222006/the-neighbours-remaster/pull/82), updating this handoff and the roadmap.
- **Merged PR #83:** [Prepare Thursday's shopping list before every market route](https://github.com/candy222006/the-neighbours-remaster/pull/83). The list exists before all three departure choices; the optional list scene is now a review rather than the only route that creates it.
- **Merged PR #84:** [Make Friday's closing narration route-neutral](https://github.com/candy222006/the-neighbours-remaster/pull/84). The shared recap no longer claims Candy completed all three mutually exclusive morning activities.
- **Merged PR #85:** [Align Saturday contribution callbacks with the scenes](https://github.com/candy222006/the-neighbours-remaster/pull/85). Meera's camera-bag/cloth callback and Devika's sign-up-sheet callback now reflect what the Saturday scenes establish; Ananya's listening callback is supported by the Saturday route.
- Current Chapter One metrics from the post-merge verification: **261 beats; 23,475 all-branch words; 5,528 shortest-route words; 10,904 longest-route words.** These are authored-content metrics, not playtime.
- `docs/CHAPTER-1-SCRIPT.md` now has a runtime reconciliation index, but the **line-by-line dialogue reconciliation is still incomplete**. Continue the seven-day read-through, Friday–Sunday continuity, character-specific voice and natural Kannada-English review, optional-scene pacing, and Sunday close review. Do not expand Chapter Two or start unrelated systems work until the Week One finish gate is passed.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One route-continuity pass)

- **Latest main:** `b021ceec5a13d486e7c3e47b6ed95e760c99c763`. Post-merge GitHub Actions run [#51955465441](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51955465441) passed all **244 tests**, story/relationship validation, TypeScript checking and the production build.
- **Merged PR #78:** [Keep Wednesday continuity coherent when Meera is missed](https://github.com/candy222006/the-neighbours-remaster/pull/78), squash commit `2d509478dd976bdca86a118a94a99d718a38b9fe`. The Meera-specific Wednesday evening conversation now requires the existing `met-meera` flag; a separate path conversation remains available when Candy saw her but chose not to approach. Wednesday dinner no longer claims Candy met her.
- **Merged PR #80:** [Keep Wednesday recaps accurate across both exploration routes](https://github.com/candy222006/the-neighbours-remaster/pull/80), squash commit `b89c9b17663e4706f7bdf9193235018bd876f098`. Both Wednesday evening routes now describe the walk actually taken and do not assume the player visited the square or entered the bakery.
- **Merged PR #81:** [Keep Tuesday and Thursday market routes consistent](https://github.com/candy222006/the-neighbours-remaster/pull/81), squash commit `b021ceec5a13d486e7c3e47b6ed95e760c99c763`. Tuesday records a tea-stall visit whether Candy orders tea or declines, removes an unrelated Ananya memory, and keeps the recap/callback valid for either choice. Thursday's rain-wait route now completes the shopping before Devika's encounter; the list, purchases and homecoming details agree. Saturday's tea-stall callback no longer assumes Candy bought a drink.
- PR #79 was closed as a superseded branch after the base moved; its Tuesday corrections are included in merged PR #81.
- Current Chapter One metrics from the post-merge verification: **261 beats; 23,386 all-branch words; 5,513 shortest-route words; 10,889 longest-route words.** These are authored-content metrics, not playtime.
- **Week One is still not finished.** Continue the seven-day editorial review: remaining Friday–Sunday continuity, optional-scene pacing and callbacks, character-specific voice, natural Kannada-English review, and reconciliation of `docs/CHAPTER-1-SCRIPT.md` with the runtime story. Do not expand Chapter Two or start unrelated systems work until this finish gate is passed.
- PR #48 remains open but is not the current task. PR #26 remains stale/incompatible; PR #1 remains under the asset-upload hold. Do not inspect, modify, generate, review or integrate uploaded artwork until the user explicitly lifts that hold. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Android packaging remains deferred.

# THE NEIGHBOURS — ChatGPT Project Handoff

## Current handoff override — 26 December 2026 (Week One editorial finish active)

- **Merged PR #73:** [Polish the Week One Saturday closing narration](https://github.com/candy222006/the-neighbours-remaster/pull/73), squash commit `decafa68b10b81cd49db089cc64bff0c0299420a`. Removed repeated Saturday closing prose and corrected three contextual Saturday callbacks so contribution flags, relationship effects and memories unlock the matching Sunday follow-ups.
- **Merged PR #74:** [Keep the Wednesday town-square route geographically coherent](https://github.com/candy222006/the-neighbours-remaster/pull/74), squash commit `af79a2fd212c18bc05066c9d082677e812d263a7`. Added a first-person return transition from the town square to the green path before Meera's encounter.
- **Merged PR #75:** [Audit Week One routes with real contextual flags](https://github.com/candy222006/the-neighbours-remaster/pull/75), squash commit `8ebda91e01df9db878a48d283593791b7042263c`. Added route-state traversal that applies scene entry flags and choice effects, verifies every authored scene is reachable under real flag requirements, and checks each contextual callback can be reached after earning its prerequisite on the same route.
- **Merged PR #76:** [Guard Week One chronology across every story choice](https://github.com/candy222006/the-neighbours-remaster/pull/76), squash commit `a833be398cff5db76d9c0c181c63d423c270d1e2`. Added regression coverage requiring all 260 scenes to declare valid day/period metadata and every story transition to move forward or stay within the same period. The source audit found no current chronology regressions.
- All four PRs passed their relevant GitHub Actions checks. Latest post-merge main verification **#51947733341 passed story/relationship validation, TypeScript checking and the production build**. Current main: `a833be398cff5db76d9c0c181c63d423c270d1e2`.
- Latest Chapter One metrics: **260 beats; 23,170 all-branch words; 5,274 shortest-route words; 10,784 longest-route words.** These are authored-content counts, not playtime.
- **Week One is not yet declared finished.** The structural route and chronology guards are in place; the next work is the full editorial read-through: scene-to-scene continuity, character-specific voice, natural Kannada-English dialogue, optional scene pacing, missed-introduction recovery, and a satisfying Sunday close. Reconcile the first-pass screenplay in `docs/CHAPTER-1-SCRIPT.md` with the final runtime story before calling the week complete.
- Do not expand Chapter Two or start unrelated systems work until Week One passes this finish gate. Do not request interim browser playtesting; the user's first playthrough remains reserved for the completed Android build. Asset-upload hold remains active; do not inspect, modify, generate, review or integrate uploaded artwork. Android packaging remains deferred.

## Current handoff override — 26 December 2026 (Week One continuity pass merged)

- **Merged PR #71:** [Keep Saturday reflections coherent after missed first meetings](https://github.com/candy222006/the-neighbours-remaster/pull/71). Squash merge: `528d4793516d9a56fdee21f61240bcc7111ce6c3`.
- The Saturday evening reflection now grounds its description of Ananya, Meera and Devika in what Ajja and Ajji tell Candy. The optional neighbour follow-up asks the grandparents what each person contributed, so it remains coherent if Candy missed all three first introductions.
- Added regression coverage for the missed-all-introductions route. **PR verification run #51943503266 passed all 233 tests, TypeScript checking and the production build. Post-merge main verification run #51943652247 also passed.**
- Latest source-derived Chapter One metrics: **259 beats; 23,130 all-branch words; 5,272 shortest-route words; 10,781 longest-route words; 254,931,115,052,630,016,000 complete routes.** These are content metrics, not playtime.
- **Next task:** continue the seven-day editorial review, focusing on remaining day-to-day transitions, character-specific voice and optional-route continuity. Do not start Chapter Two runtime expansion until Week One is sufficiently polished. The user's first playthrough remains reserved for the completed Android build; do not request browser playtesting.
- Asset-upload hold remains active. Do not inspect or integrate artwork. Android packaging remains deferred until the game and approved assets are ready.

**Last audited:** 26 December 2026  
**Repository:** `candy222006/the-neighbours-remaster`  
**Primary branch:** `main`  
**Latest main code revision audited:** `528d4793516d9a56fdee21f61240bcc7111ce6c3` (PR #71 Week One continuity pass merged)  
**Merged PR:** [#31 — Replace placeholder homes with the canonical six-house neighbourhood](https://github.com/candy222006/the-neighbours-remaster/pull/31)  
**Merged PR:** [#30 — Add persistent project handoff and repair neighbour-home test syntax](https://github.com/candy222006/the-neighbours-remaster/pull/30) (squash merged)
**Merged PR:** [#37 — Add independent long-term stories for Lakshmi and Nandini](https://github.com/candy222006/the-neighbours-remaster/pull/37)
**Merged PR:** [#38 — Centralise family-call routing and reconcile implementation docs](https://github.com/candy222006/the-neighbours-remaster/pull/38)
**Merged PR:** [#39 — Migrate Ravi Stores purchases to shared interactions](https://github.com/candy222006/the-neighbours-remaster/pull/39)
**Merged PR:** [#40 — Make service purchases atomic across wallet and inventory](https://github.com/candy222006/the-neighbours-remaster/pull/40)
**Merged PR:** [#69 — Polish Week One dialogue readability and first-person POV](https://github.com/candy222006/the-neighbours-remaster/pull/69)
**Merged PR:** [#71 — Keep Saturday reflections coherent after missed first meetings](https://github.com/candy222006/the-neighbours-remaster/pull/71)

 > This file is the session-resumption index, not a replacement for the design bibles or source code. Re-check GitHub before acting: commit heads, PRs, workflow status and code may have changed since this note was written.

## Current handoff override — 26 December 2026 (Daily family presence merged)

- **Latest family-presence code revision:** `066c63fb16ff7ea642ae95f84fbe1d0371d7ee9a` (includes the Tuesday opening-beat date tag and Nandini's Week Two course-timeline continuity correction); PR #49 was squash-merged as `96386bc7d408c753cef813e76d9b47bf74258af6`., “Bring Amma and Nandini into Candy's everyday life from Day One,” is squash-merged. Its branch-head verification run [#51930606202](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51930606202) succeeded, including the repository test/relationship validation step, TypeScript check and production build. The post-merge main run [#51930732079](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51930732079) was queued at this handoff update; refresh its result before relying on main verification.
- **Family presence correction is implemented:** `src/story/family-checkins.ts` contains 42 distinct daily check-ins for Lakshmi (Amma) and 42 for Nandini (Akka), one from each on every in-game day across Weeks One–Six. The phone exposes both family contacts from the opening scene, cumulative private-chat history, saved replies, unread badges/notifications and direct call actions. The messages are distinct in voice and subject; they are not just repeated food/sleep checks.
- The existing five-stage optional arcs for Lakshmi and Nandini across Weeks Two–Six remain unchanged and are layered over their already-established daily relationship. Existing Friday individual calls and Sunday group video call remain. Optional phone calls during Chapter One do not advance or overwrite its authored story clock; free-roam calls still consume their normal period. Save schema remains v9; no migration was added.
- Tests added at `tests/family-checkins.test.mjs` cover all 42 days, all 84 unique messages, replies, first-day presence, phone integration, Chapter One day continuity across untagged beats, and the Tuesday opening breakfast's explicit date. The Tuesday metadata and Nandini timeline follow-up run [#51931062757](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51931062757) succeeded, including tests, TypeScript and production build. Automated verification passed on the merged PR head. **A manual browser playthrough has not yet been performed**, so visual interaction and pacing still need a real playtest.
- Design canon and status are recorded in `docs/CHARACTER-BIBLE.md`, `docs/CHAPTER-1-SCRIPT.md`, `docs/DEVELOPMENT-ROADMAP.md` and `README.md`.
- **Other open work:** PR #48 contains the first Chapter Two shared-space story slice; its branch-head verification run [#51907466387](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51907466387) succeeded, but it remains open and must be checked for mergeability/verification against the new main. PR #42 remains a draft dialogue polish pass. PR #26 remains stale/incompatible; do not merge it as-is. PR #1 remains under the asset-upload hold and must not be inspected.
- Asset-upload hold remains active. Do not inspect, modify, generate, review or integrate uploaded art until the user explicitly lifts it. Android packaging remains the final milestone and is still deferred.


## Current handoff override — 26 December 2026 (Chapter Two writing pass)

- **Latest main:** `53e4d83f7e63286ea24f5c032621553bc67951f2`. PR #41, “Plan the long-form Neighbours narrative campaign,” was squash-merged as `db9560503db9444380617f46901fc1c654c3b07d`; PR #44, “Register adult Shetty and Nayak residents for story arcs,” was squash-merged as this latest main commit. PR #44 verification run #51906539310 succeeded, including story validation, TypeScript and production build. The merged campaign document is a production proposal, not new locked canon or playable later-chapter content.
- **Current work branch:** `story/chapter-two-script`, based on the post-PR-41 main. It contains a substantial first draft at `docs/CHAPTER-2-SCRIPT.md` for 15–28 June 2026, “The Shape of Ordinary Days.” The script centres on a resident-owned shared-space trial and includes optional scenes for the established adult neighbours, Shetty/Nayak households and grandparents, while preserving Lakshmi/Nandini's separate family-call arcs.
- The script is **documentation only** at this point. No Chapter Two runtime scenes, schedules or UI have been implemented. A first line-by-line schedule audit is recorded in `docs/CHAPTER-2-SCRIPT.md`. Its adult-character prerequisite has now been resolved by PR #44: Kiran, Deepa, Sandeep and Kavitha have their own CharacterKeys, relationship/memory records, People entries and additive version-nine save restoration. The remaining exact scene windows still need runtime tests.
- PR #41's source-derived Chapter One audit is authoritative for current metrics: 258 story beats; 23,302 words across all branches; shortest complete route 5,486 words; longest complete route 10,283 words. Do not repeat the older 12,144-word estimate as a measured route.
- Existing code baseline remains the seven-day Chapter One plus optional arcs, free-roam simulation, save schema v9 and current interaction systems. Manual browser playthrough remains outstanding; no playtime claim is made.
- **Next action:** implement the first Chapter Two shared-space slice through the existing character-arc event system, using the now-registered adult characters where appropriate. Preserve all current arc priorities and missed-scene behaviour; add route and save tests before expanding the rest of the chapter. Asset-upload hold remains active; Android packaging remains deferred.
- PR #26 remains open and stale/incompatible; do not merge it as-is. PR #1 remains under the asset hold and must not be inspected. 

## Current handoff override — 26 December 2026

Latest audited code main is f1c0f0521fd27d730b858f2b464d029c31c8828e. PRs #34–#40 are merged. PR #39 migrated Ravi Stores purchases to the shared atomic interaction engine; PR #40 migrated `recordExpense` and its service-purchase callers. Wallet and inventory changes are now applied atomically for market/pharmacy purchases; tea-stall, café and bakery payments use the same engine path. PR #40 verification run #51863288394 passed 187 tests, TypeScript and production build. Post-merge main verification run #51863363458 is queued at the time of this handoff update; refresh its status before further edits. The transaction ledger, journal outcomes and version-nine save shape are preserved. PR #38 centralized family-call routing and corrected stale docs. Neighbour-home runtime integration was completed by PRs #32/#33. Manual browser playthrough remains outstanding and is not claimed. Next safe work: audit and migrate non-purchase service actions (inspection, talk, seating, collect/wait) only where the shared engine can represent their consequences without duplicating relationship, journal or order state; then reassess connected-room navigation and manual playtesting availability.

## 1. What to read first in a fresh chat

1. `AGENTS.md` — required assistant workflow and non-negotiable rules.
2. This file — current state, blocker and exact next task.
3. `README.md` and `docs/DEVELOPMENT-ROADMAP.md` — project overview and live implementation roadmap.
4. Relevant design references:
   - `docs/GAME-DESIGN.md`
   - `docs/WORLD-BIBLE.md`
   - `docs/CHARACTER-BIBLE.md`
   - `docs/KANNADA-ENGLISH-VOICE-GUIDE.md`
   - `docs/INTERACTIVE-WORLD-ARCHITECTURE.md`
   - chapter-specific story/implementation specs.
5. Inspect current `main`, open PRs, latest Actions run and the source/tests for the next task. Do not assume the state below is still current without checking.

## 2. Project identity — do not regress

- Android-first, portrait-friendly, offline-capable 2D visual novel + life simulation + relationship drama.
- First-person Candy POV; no third-person Candy portrait/avatar.
- Stack: Vite, TypeScript, DOM/CSS, browser-native APIs and Anime.js 4.5.0.
- The old 3D/Three.js prototype direction was abandoned. Do not reintroduce 3D free-roam.
- Browser build is the development/test surface. Android WebView is intended; packaging and real-device validation are final-stage work.
- Current daily simulation uses morning, afternoon, evening and night periods, authored NPC schedules and time-cost actions. It is not continuous real-time simulation.
- Offline capability is a core requirement.

## 3. Canon anchors

- Candy: male, 20, 5'9", first-person protagonist, from a financially comfortable Bengaluru family.
- Candy is staying in his paternal grandparents' existing home/property. The property belongs to Srinivasa Rao and Saraswathi Rao, not Candy or his parents.
- The six principal homes are exactly:
  1. Paternal grandparents' existing home.
  2. Ananya Rao's home.
  3. Devika Menon's home.
  4. Meera Iyer's home.
  5. Shetty family home.
  6. Nayak family home.
- Current principal character ages: Ananya 34, Devika 34, Meera 28.
- New Shetty household: Kiran 46, Deepa 43, Isha 19, Kabir 7.
- New Nayak household: Sandeep 48, Kavitha 45, Rohan 20, Tara 18.
- Isha and Tara are friendship-only in the current build. Do not add romance routes or romantic flags.
- Preserve all further character histories, personalities, relationships and setting canon from the owning bibles and approved master plan. Do not compress those documents into this handoff.

## 4. Current implementation baseline (last inspected main)

Main includes PRs #30–#40. Latest audited main: f1c0f0521fd27d730b858f2b464d029c31c8828e. Refresh this value at the start of the next session.

Implemented or partially implemented foundations include:

- Seven-day Chapter One / Week One story expansion and first integrated arrival cinematic.
- Calendar and four daily periods; authored NPC availability; travel between registered locations; deterministic in-game seasonal weather and town events.
- Five local save slots, autosave, migration support (save schema version 9 at last audit), per-slot read tracking and dialogue speed/skip preferences.
- Wallet, inventory/bag and transaction history.
- Journal/history with story, conversations, activities, discoveries, purchases and festival outcomes.
- Daily/personal/festival activities and a first typed invitation/objective loop: Ananya's private message → accept/decline/undecided → My Plans → date-gated Saturday lane clean-up → journal and outcome flags.
- Town map/location registry and first-version enterable loops for Ravi Stores, Old Junction tea stall, Kavya's Bakery, Sahana Pharmacy, morning market and The Corner Café.
- Four-room grandparents' home explorer (living room, kitchen, veranda, Candy's bedroom), touch hotspots, object inspection/discovery and time-cost actions.
- In-world phone: group messages, private neighbour threads, neighbourhood feed/reactions, contacts, calendar, notifications, camera, saved gallery and first My Plans view.
- In-world bedroom computer: projects workspace, offline browser/reference articles, story-unlocked local files, games entry point and persistent Notes.
- Pure contextual-action engine with requirements, costs, effects, repeat policies and atomic validation; not all screens have migrated to it.
- Deterministic cutscene state reducer/playback controller; first skippable arrival cinematic; portrait/expression metadata, blink and entrance-motion foundations.
- Neighbour-home registry and visit lifecycle: the five authored neighbour homes are connected to the town map and daily-life explorer; resident availability uses period-based schedules; entry, room navigation, guest/invitation/family-only access, hotspot actions, per-day action limits and serialisable visit snapshots use the shared lifecycle. The grandparents' four-room explorer remains a separate path.

Use current source and roadmap for exact details. This list is a compact orientation, not a complete inventory.

## 5. Resolved CI issue — retained as debugging history

### Latest known CI failure

Workflow: **Verify game**  
Run ID: `51850768172` (run number 596)  
Commit: `50ff9a555e68df96ce2c53453cceae6b78ab71af`  
Result: failed during `npm test`; type-check/build step was skipped.

Test summary: 136 tests total, 134 passed, 2 failed:
- `tests/neighbour-home-visits.test.mjs`
- `tests/neighbour-homes.test.mjs`

Root cause identified from the job logs: `src/world/neighbour-homes.ts` contains straight apostrophes inside single-quoted strings (including `family's` and `children's`), which terminate the string and make generated JavaScript invalid. The two tests import/transpile that module, so both fail with syntax errors.

### Repair already made on the current working branch

On `chore/project-handoff-and-ci-repair`:
- Commit `eff770a0254943aa60086230514a15075b0b7f06` corrected the two `family's` string literals.
- The next CI run exposed a third invalid literal, `The children's things`; commit `c27f57954f5ede5f3f1514cdc487838ed0d46be2` corrected it.
- A source scan now finds no straight apostrophe embedded in single-quoted text in this module; remaining apostrophes occur inside double-quoted or template strings.

These are targeted syntax corrections; no home content or canon was removed.

The next CI attempt passed `tests/neighbour-homes.test.mjs` but still failed `tests/neighbour-home-visits.test.mjs`. The remaining issue was the test harness: `encodeURIComponent` leaves apostrophes unescaped, so embedding a nested `data:text/javascript` URL inside a quoted import breaks when the source contains apostrophes in double-quoted/template strings. Both neighbour-home test modules now build their temporary module URLs with base64 (`data:text/javascript;base64,...`) to avoid nested quoting/encoding corruption. Commits: `e59ba5de3f6a1bdece223af91e7f0e4d5e9aef4a` and `b78459f443b1a97609fbe8c82e3845c2fa090d50`.

### Repair result — complete

- PR #30 was squash-merged into `main` as `6b35488e983e2e677604dc01c9f1e93d1cda49b8`.
- Final PR verification run: [Verify game #51854504085](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51854504085) — **success**.
- Test result: **144 tests passed, 0 failed**.
- The same workflow completed the TypeScript/Vite production build successfully.
- The PR added `AGENTS.md`, this handoff file, a README pointer, the neighbour-home source string corrections and robust Base64 module loading in both neighbour-home test files.

The push-triggered verification for the handoff-status refresh commit `8c54ea61786afaee8a8e9dfa269e00134706c600` also completed successfully: run `51854716194` — success.

## 6. Historical task record — runtime integration (completed by PRs #32 and #33)

**Status:** Completed. The playable neighbour-home integration is recorded in the later runtime milestone section. The checklist below is retained as historical context only; do not repeat this task.

### Completed foundation — PR #31

PR #31 was squash-merged into `main` as `b33940d49add9bc9f3ad81558963d67c23788c20`.

- Replaced the three generic home placeholders with authored Meera, Devika, Shetty and Nayak home content; preserved Ananya’s established seven-room home.
- Reduced the neighbour-home content registry to exactly five neighbour homes; added `PRINCIPAL_HOUSES` as the canonical six-house directory, including the grandparents’ home whose interior remains in `home-rooms.ts`.
- Added household IDs and resident IDs to the principal-house directory; added safe unknown-home handling to the visit lifecycle.
- Added the Shetty and Nayak household profiles and relationship boundaries to `docs/CHARACTER-BIBLE.md`.
- Updated the development roadmap and interactive-world architecture to distinguish authored content/visit foundations from the not-yet-integrated playable UI.
- Added tests for the exact six-house list, the five neighbour homes, all eight new resident IDs, unknown-home handling and starting visits at the Shetty/Nayak homes.
- Verification: [Verify game #51855162908](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51855162908) succeeded — **146 tests passed, 0 failed**, TypeScript checks and production build passed.

### Original exact task checklist — completed

The following checklist described the work later completed by PRs #32 and #33:

**Wire the canonical neighbour-home system into the playable daily-life/map UI without reviving the obsolete PR #26 implementation.**

1. Audit current `main.ts`, `places.ts`, `story/types.ts`, `daily-loop.ts`, save-state flags and all home/map tests before editing.
2. Create stable location IDs for the five neighbour homes and connect them to the canonical `PRINCIPAL_HOUSES` entries. Keep the grandparents’ existing `home` location and four-room explorer intact.
3. Integrate the existing `NeighbourHomeVisit` lifecycle into the current home-exploration interface: enter/leave, room navigation, guest/invitation/family-only access, hotspot actions, visit numbering and per-day action limits. Do not create a parallel home engine.
4. Use shared NPC schedules and story flags to determine whether a resident is available and whether Candy may visit. Do not hard-code a resident as home merely because the player selected their map pin.
5. Persist meaningful visit outcomes through existing save flags/journal/world state and add save/load tests where new persistent state is genuinely needed.
6. Add resident schedules and gradual story introductions for the Shetty/Nayak families in a separate, coherent content step. Keep Isha and Tara friendship-only; do not invent instant closeness or force all eight residents into the first scene.
7. Keep art untouched until the user explicitly lifts the asset hold. Use existing layout/presentation foundations or restrained placeholders; do not create new character art.
8. Run the full verification workflow and update this handoff before merging.

Do not merge PR #26 as-is. It is based on an older main SHA and its six-room `NeighbourHomeBlueprint` is incompatible with the current seven-room Ananya content model and visit lifecycle. Its useful runtime concepts (availability gate, map entry, first-visit journal record) are captured above and should be reimplemented against current main.

At the pre-PR #32 integration inspection, src/world/neighbour-homes.ts had Ananya's authored multi-room home, minimal Meera/Devika foundations and three generic placeholders. PRs #32 and #33 subsequently connected the five authored neighbour homes to the playable map and daily-life explorer. The grandparents' home remains a separate town location/home explorer by design. This paragraph is retained as historical context, not a description of current main.

Open PR #26 (`feat/ananya-enterable-home-v2`) is based on an older main SHA and uses an earlier, incompatible six-room `NeighbourHomeBlueprint` shape. It adds a runtime UI integration for Ananya, but that branch's `ANANYA_HOME` model does not match the current seven-room `NeighbourHome` content schema and current access/visit lifecycle. Do not merge PR #26 as-is. Preserve the useful runtime idea (map visit gate, enter/leave flow, first-visit journal record) and re-implement it against the current main architecture; then close or supersede the stale PR after confirming no unique needed changes are lost.

Original required design outcome — now implemented and retained as regression constraints:
- Exactly six principal homes, including the grandparents' existing home.
- Keep Ananya, Devika and Meera as distinct existing homes.
- Replace the extra generic placeholders with Shetty and Nayak homes.
- Do not create a seventh principal household.
- Do not treat the grandparents' home as owned by Candy.
- Update typed IDs, content registry, tests and any references/consumers atomically.
- Add resident/household data only where its source of truth belongs; do not duplicate schedules or relationship state inside the home-content registry.
- Do not falsely imply all homes are fully explorable just because registry entries exist. Author meaningful room/access/hotspot foundations and tests proportionate to the milestone.
- Keep the new eight characters friendship/social content as specified; no romance flags for Isha or Tara.

Before editing, search all uses of `NeighbourHouseId`, home IDs, the six-home assumptions, map/place registries, visit lifecycle and save references. Check open PR #26 for overlap/conflicts before choosing integration strategy.

## 7. Pull requests and branches — last checked (26 December 2026)

Open PRs confirmed on 26 December 2026:
- PR #26 — `Add Ananya’s enterable six-room home`, branch `feat/ananya-enterable-home-v2`, base `main`. Still open, but based on an older main SHA and incompatible with the newer seven-room home-content/visit model. Do not merge as-is; its useful runtime visit-gate/journal ideas are captured in Section 6 for reimplementation.
- Draft PR #1 — `Add environment continuity and asset production records`, branch `art/environment-continuity`. Still open as draft; do not inspect or integrate user artwork while the asset hold remains active.

PR #37 (immediate-family long-term stories), PR #36 (everyday social dialogue), PR #35 (grandparent arcs), PR #34 (younger resident arcs), PR #33/#32 (playable neighbour-home integration), PR #31 (six-house content foundation) and PR #30 (handoff + CI repair) are merged. PRs #27, #28 and #29 (initial home registry, visit lifecycle, test-loader fix) are also confirmed merged. PR #25 is closed and unmerged; it is an earlier superseded attempt at the same Ananya-home work.

## 8. Asset hold and Android boundary

- The user is generating one master portrait for each of the eight new Shetty/Nayak residents.
- Do not inspect, modify, generate, review or integrate any user-uploaded art until the user explicitly confirms the upload batch is complete and lifts the hold.
- Full expression/pose/outfit asset packs for the new residents are deferred.
- Do not start Android APK packaging. The wrapper exists on a separate branch but is not the current priority.

## 9. Collaboration expectations

- Continue autonomously; do not pause for approval on routine implementation decisions.
- Avoid asking the user to repeat established canon or re-explain prior work.
- Do not restart from scratch or replace working systems unnecessarily.
- Be honest about what is merged, what is pending, what was tested and what was not.
- Keep the quality bar high: consistent, polished, coherent, carefully tested work; never claim superiority or completion without evidence.
- When a task is done, update this handoff and the owning docs so a fresh conversation can resume directly.


## 7. Runtime integration milestone — merged

**Merged PR:** [#32 — Integrate playable neighbour-home visits](https://github.com/candy222006/the-neighbours-remaster/pull/32)  
**Merge commit / current main at merge:** `f47782265797292e172b7837771b288b3ea89a0d`  
**Work branch:** `feat/playable-neighbour-homes`.  
**Follow-up polish PR:** [#33 — Polish neighbour-home room layout](https://github.com/candy222006/the-neighbours-remaster/pull/33), merged as `c7a4e5bde8c6bfcaca7a89cae234ccbcbfc68fff`.

The playable neighbour-home integration now connects the five authored homes to the location registry, town map and daily-life place panel. The existing visit lifecycle is used for entry, room navigation and hotspot actions; the grandparents' four-room explorer remains a separate path.

- Added stable enterable location IDs for Ananya, Meera, Devika, Shetty and Nayak homes. Home locations are preserved by world-state normalisation.
- Added period-based resident schedules for the three established neighbours and all eight Shetty/Nayak household members. Availability is derived from the current day/period and existing story gates where already defined; schedules do not create instant friendship or romance.
- A home can be entered only when a resident is scheduled there and marked available. Map and daily-life entry points share that check.
- Guest rooms are immediately accessible. Invitation rooms remain locked until Candy has a conversation at an authored talk hotspot; family-only rooms remain private.
- Room navigation and hotspot selection use the existing `NeighbourHomeVisit` lifecycle. Look/browse outcomes are journalled; social and time-spending actions advance the daily period.
- Hotspot actions are guarded by save flags per in-game day, so leaving and re-entering does not reset the daily action limit. Visit counts and invitations are also stored in existing flags; no save-schema bump is intended.
- The grandparents' explorer and existing room actions are preserved. No art was inspected or changed; no APK work was started.

**Validation passed:** [PR #32 verification](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856435166) passed **147 tests, 0 failures**, TypeScript and production build; [post-merge main run #51856562557](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856562557) also passed. Follow-up [PR #33 verification](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856685721) passed **148 tests, 0 failures**, TypeScript and production build. PR #32 and PR #33 are merged. [post-merge main run #51856780620](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51856780620) also passed **148 tests, 0 failures**, TypeScript and production build. No browser playthrough or Android device test has been claimed.

**Next task after merge:** add authored, optional first encounters and character-specific conversation/relationship callbacks for the Shetty and Nayak residents; keep Isha and Tara friendship-only and avoid forcing all household members into a single introduction scene.


### CI feedback and corrections

The first PR #32 verification attempt on `3be79deaa0ec84b7cc131b2ab070e684bb3e158f` ran 147 tests: 143 passed and four failed. Failures were test expectations that still named the old map footnote/Ananya garden label, plus the schedule test's hard-coded activity-only location set. The schedule data also needed a separator correction and non-overlapping home periods for Meera and Devika. These corrections are on the current branch; the next CI run must verify the latest head before merge.


## 10. Younger resident story milestone — merged

**Merged PR:** [#34 — Give the younger neighbours independent story arcs](https://github.com/candy222006/the-neighbours-remaster/pull/34)  
**Merge commit / current main:** `6e0d1011bae48936b891cea7dd50bcf0b3b43e62`  
**Work branch:** `feat/young-neighbour-character-arcs`.

The user's direction is explicit: Isha, Kabir, Rohan and Tara must have meaningful independent stories comparable in care and continuity to the established neighbours and grandparents. Their parents are not the centre of these four arcs.

The current branch adds:
- A first meeting plus three follow-up story moments for each of the four younger residents (16 authored events total).
- Isha: visual-communication studio project, feedback, print legibility and creative ownership.
- Kabir: an age-appropriate cardboard town/bridge/waterway project and school show-and-tell.
- Rohan: a college-friends game night, shared responsibility and gradual friendship with Candy.
- Tara: a college music-group arrangement, owning a rehearsal mistake and collaborative confidence.
- Schedule-backed events across the authored home/public locations. Events remain optional and recur at the next authored availability if missed.
- Four new relationship/memory identities, with backward-compatible empty defaults for existing version-nine saves.
- People-directory entries using neutral initials while portraits remain under the asset-upload hold.
- A story-moment button inside the neighbour-home explorer so first meetings and home follow-ups are actually reachable without leaving the house.
- Tests for all 16 events, schedule availability, progression order, non-romantic effects, save compatibility and in-home UI access.

No parent-centric story has been substituted for the four younger residents' own arcs. No new art was inspected, generated or integrated. No APK packaging has started.

**Verification passed:** [PR verification run #51858365338](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51858365338) passed **156 tests, 0 failures**, TypeScript and production build. PR #34 was squash-merged as `6e0d1011bae48936b891cea7dd50bcf0b3b43e62`. Post-merge `main` verification is queued as run `51858447098` at the time of this update. No manual browser playthrough or Android device test is claimed.

**Next milestone:** add recurring, character-led stories for Srinivasa and Saraswathi beyond the existing Week One family scenes and callbacks. Keep both grandparents autonomous, distinct and grounded; do not reduce them to exposition or generic daily greetings. In parallel, preserve the optional youth arcs and later deepen their callbacks rather than making them mandatory.


### CI feedback — youth arc integration

The first complete test step on run [#51858130573](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51858130573) passed **156 tests, 0 failures**. The subsequent TypeScript build caught two integration issues:
- The existing portrait-motion profile map was typed against the expanded `CharacterKey`; it is now deliberately scoped to the three characters with approved portrait/motion calibration.
- `NeighbourHome` content does not own a town `locationId`; the in-home story button now resolves its location through the existing `NEIGHBOUR_HOME_LOCATIONS` registry.

The portrait placeholder regression was also aligned with the safe typed portrait registry. These fixes are on the current branch; verify the latest head with a fresh full Actions run before merge.


## 11. Grandparent story milestone — merged

**Merged PR:** [#35 — Give the grandparents independent recurring stories](https://github.com/candy222006/the-neighbours-remaster/pull/35)  
**Merge commit / current main:** `abcfb83f5ba5a89d7943920761b497374f743294`  
**Work branch:** `feat/grandparent-character-arcs`.

The next content slice adds two independent four-event arcs:
- **Srinivasa (Ajja):** a lakeside walking habit, the weight of being the neighbour everyone asks for help, deciding which small responsibilities can wait, and keeping time for his own interests.
- **Saraswathi (Ajji):** a small plant-cutting exchange, sharing gardening knowledge without taking responsibility for everyone else's plants, and keeping a personal corner of the veranda.

Both use existing schedule locations (lake, home, market), character-specific saved memories and relationship records, and friendship/family-appropriate effects only. They are optional and do not replace the arrival-week story. No art assets or Android packaging are touched. **Verification passed:** [PR verification run #51858948267](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51858948267) passed **163 tests, 0 failures**, TypeScript and production build. PR #35 was squash-merged as `abcfb83f5ba5a89d7943920761b497374f743294`. [Post-merge main verification #51859042476](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51859042476) also succeeded. No manual browser playthrough or Android device test is claimed.

**Next milestone:** replace the generic daily-social fallback for Isha, Kabir, Rohan and Tara with character-specific, callback-aware ordinary conversations. Enrich Ajja and Ajji's everyday exchanges too, without making every interaction a major story beat. Keep the existing optional arcs, friendship-only boundaries and age-appropriate interactions.


## 12. Everyday social dialogue milestone — merged

**Merged PR:** [#36 — Add everyday social dialogue and story callbacks](https://github.com/candy222006/the-neighbours-remaster/pull/36)  
**Merge commit / current main:** `b22db0cbec612c8d43b1da2c951940e767c2e96f`  
**Work branch:** `feat/character-social-dialogue`.

The current branch replaces the generic daily-social fallback for Isha, Kabir, Rohan, Tara, Ajja and Ajji with character-specific exchanges. Each character has multiple deterministic lines selected by day and period, plus callbacks after their story arcs complete. The existing social action still consumes time and records the exchange in the People journal. The other established neighbour exchanges remain intact.

Tests cover dialogue variety, callbacks, friendship-only boundaries for Isha/Tara, age-appropriate Kabir dialogue and integration with the existing time-costing interaction. No artwork or Android packaging is touched. **Verification passed:** [PR verification run #51859305610](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51859305610) passed **169 tests, 0 failures**, TypeScript and production build. PR #36 was squash-merged as `b22db0cbec612c8d43b1da2c951940e767c2e96f`. [Post-merge main verification #51859428123](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51859428123) also succeeded.


## 13. Immediate-family story milestone — merged

**Merged PR:** [#37 — Add independent long-term stories for Lakshmi and Nandini](https://github.com/candy222006/the-neighbours-remaster/pull/37)  
**Merge commit / audited main:** eb102d58de3114d973cd4480fa4bbba8fdc576ba  
**Work branch:** story/lakshmi-nandini-long-arcs  
**PR verification:** [Verify game #51861608141](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51861608141) — **177 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge main verification run #51861704554 succeeded. The subsequent handoff-only main update at commit 2ac1f86781455dfe1d0823f4925adb8f36dfbd45 also passed push verification run #51861873807.

The user explicitly corrected the story balance:
- **Lakshmi (Amma, 48)** and **Nandini (older sister, 24)** are the two major immediate-family story characters and must receive substantial, independent storylines.
- **Raghav (Appa, 52)** and **Arjun (older brother, 27)** remain supporting roles with a few meaningful moments, not equivalent multi-week arcs.

The implementation preserves the existing Week One screenplay and adds continuity:
- Friday individual calls for Nandini, Arjun, Lakshmi and Raghav remain intact, including the distinct optional follow-up branches for Nandini and Lakshmi.
- Sunday still offers the optional family group video call with all four members.
- Individual Friday calls now add a memory for the chosen family member; the Sunday group call records a memory for all four.
- All four immediate family members appear in the People journal with the correct **Immediate family** status. Version-nine saves gain default relationship/memory records without a schema bump.

### Lakshmi — five optional stages, Weeks Two–Six

Her arc is delivered through the family-call activity and develops her own life beyond caretaking: the evening walk she chooses for herself, the neighbour friendship that grows through ordinary repeated conversations, her cooking experiments and recipe notes, memories of the grandparents' home, and a sustainable weekly rhythm with room for her own plans. Her walking companion remains unnamed; do not invent a name without user approval.

### Nandini — five optional stages, Weeks Two–Six

Her arc follows the weekend design course she had been postponing, her small room-corner creative project, balancing interests with a busy week, finishing a useful but imperfect result, and choosing what she wants to explore next. Keep her self-directed and retain the natural teasing/sibling dynamic. Candy can listen, ask questions and offer feedback; he is not her rescuer or project manager.

### Runtime and relationship rules

- The player explicitly chooses whom to call. If an unfinished Lakshmi/Nandini stage is available, that call opens the next stage for that character; otherwise the existing short call remains available.
- Stages are gated by Weeks Two–Six, but an unfinished stage remains available later if a week is missed. Later stages cannot leapfrog unfinished earlier stages.
- Family conversations are remote calls, not physical NPC schedule entries at the grandparents' home.
- Family story effects use familiarity, trust and respect plus named memories/flags only. They never change chemistry or affection.
- Only Lakshmi and Nandini are assigned continuing multi-week family arcs. Raghav and Arjun keep the existing supporting calls and group-call presence.

### Files changed in PR #37

- src/story/arcs/family.ts — ten authored multi-stage family-call events and progression resolver.
- src/main.ts — family-call routing, People-directory entries, immediate-family labels, relationship/memory defaults and version-nine save restoration.
- src/story/types.ts — family keys added to CharacterKey.
- src/story/chapter-1.ts — Week One individual/group call memory effects; existing scene text and routes preserved.
- tests/family-arcs.test.mjs and tests/story.test.mjs — progression, optional-call continuity, memory effects, family-only relationship effects, save compatibility and character-effect validation.
- docs/CHARACTER-BIBLE.md and docs/DEVELOPMENT-ROADMAP.md — additive story direction and milestone status.

No artwork was inspected, generated, modified or integrated. The asset hold remains active. No APK packaging or Android device validation was started. No manual browser playthrough is claimed.

**Next exact task:** use an available browser environment to play through the family-call flow from both a clean save and a migrated version-nine save. Verify: Friday branch choices, Sunday group-call memories, Week Two–Six stage order, missed-week catch-up, People-journal entries, and that Raghav/Arjun remain supporting-only. Record any actual UI issues before expanding later-week cross-character callbacks for the youth and grandparents.


## 14. Family-call routing and documentation consistency — merged

**Merged PR:** [#38 — Centralise family-call routing and reconcile implementation docs](https://github.com/candy222006/the-neighbours-remaster/pull/38)  
**Merge commit:** \`43ae58e66ce5241121cd24a45eb014a729856285\`  
**Work branch:** \`test/family-call-routing-and-doc-audit\`  
**PR verification:** [Verify game #51862472345](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51862472345) — **178 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge main verification [run #51862553094](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51862553094) also succeeded.

### Code and regression coverage

- Family-call choice routing now lives in \`src/story/arcs/family.ts\` as \`getFamilyCallArcEvent\`; \`src/main.ts\` delegates to that resolver rather than duplicating character selection inline.
- Only \`personal-call-lakshmi\` and \`personal-call-nandini\` resolve to multi-week arcs. Raghav, Arjun and unknown choice flags return no arc and continue through the existing short-call flow.
- Regression tests cover both first-stage routes, supporting-role fallback, unknown choices and week-gated progression.

### Documentation reconciliation

- \`README.md\` now describes map navigation as destination-based travel rather than a static directory or continuous free-roam.
- \`docs/DEVELOPMENT-ROADMAP.md\` no longer claims the Shetty/Nayak first meetings and story arcs are outstanding; it distinguishes the existing family-call activity from the future dedicated phone Calls app.
- \`docs/INTERACTIVE-WORLD-ARCHITECTURE.md\` now correctly describes schedule-gated neighbour-home integration and current phone-app capabilities versus remaining work.

No canon or master-plan material was removed. No art was inspected, generated, modified or integrated. The asset hold remains active. No APK packaging, Android device validation or manual browser playthrough was performed.

**Next exact task:** audit the shared contextual-action engine and the Ravi Stores purchase/economy path. Implement one narrow runtime migration so the existing purchase flow uses the engine's atomic validation/effects while preserving the transaction ledger, save shape, UI feedback and existing public return reasons. Add regression tests for successful purchases, insufficient funds, invalid quantities, inventory/wallet immutability on failure and transaction history. Do not expand to other shops until this vertical slice is verified.


## 15. First shared-interaction runtime migration — merged

**Merged PR:** [#39 — Migrate Ravi Stores purchases to shared interactions](https://github.com/candy222006/the-neighbours-remaster/pull/39)  
**Merge commit:** \`42b7150183fd71d635d08db3ecde4360fa5c7727\`  
**Work branch:** \`feat/ravi-store-shared-interactions\`  
**PR verification:** [Verify game #51862905667](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51862905667) — **184 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge push verification is queued as run #51862985797 at the time of this handoff update; refresh before claiming it passed.

### Implementation

- \`purchaseStoreItem\` now builds a typed \`buy\` interaction and delegates wallet/inventory validation and effects to \`performInteraction\`.
- The economy module continues to own the transaction ledger: IDs, item names, quantity descriptions, negative amounts, balance-after values and 100-entry retention are preserved.
- The save schema remains version 9; no new persisted state was introduced.
- \`InteractionContext.day\` and \`period\` are optional for actions that do not need calendar gating. If an action declares a day or period requirement and that context is missing, it still fails closed.
- Added tests for multi-quantity purchase, transaction sequencing, insufficient funds, invalid quantities, unknown products, malformed economy state and missing time context.

### Files changed

- \`src/story/economy.ts\`
- \`src/world/interactions.ts\`
- \`tests/interactions.test.mjs\`
- \`tests/economy-interactions.test.mjs\`
- \`tests/story.test.mjs\` (existing economy loader now links the shared interaction module correctly)

No other shop or device action was migrated in this PR. No art, canon or Android packaging was touched.

**Next exact task:** extend the same atomic action path to \`recordExpense\` and its callers. Include market and pharmacy inventory additions as interaction effects rather than applying them after the wallet transaction; preserve café, bakery and tea-stall order semantics, transaction descriptions and journal/save behavior. Add regression tests for wallet + inventory + ledger atomicity and failure immutability before migrating any more screens.


## 16. Shared service-purchase actions — merged

**Merged PR:** [#40 — Make service purchases atomic across wallet and inventory](https://github.com/candy222006/the-neighbours-remaster/pull/40)  
**Merge commit:** \`f1c0f0521fd27d730b858f2b464d029c31c8828e\`  
**Work branch:** \`feat/shared-service-purchase-actions\`  
**PR verification:** [Verify game #51863288394](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51863288394) — **187 tests passed, 0 failed**, TypeScript and production build succeeded. Post-merge main verification run #51863363458 was queued at the time of this handoff update; refresh before claiming it passed.

### Implementation

- \`recordExpense\` now uses the shared atomic interaction engine for all service purchase/order wallet validation and effects.
- Tea stall, Corner Café, Kavya’s Bakery, morning market and Sahana Pharmacy continue to use the same economy transaction ledger and existing order/payment/journal behavior.
- Market and pharmacy pass inventory additions into \`recordExpense\` as action effects; wallet deduction and inventory addition now succeed or fail together. The UI no longer applies a second, separate inventory mutation after payment.
- Invalid amounts, invalid inventory additions, insufficient funds and malformed state fail without mutating the original economy state.
- Save schema remains version 9; no new persistent state was introduced.

### Files changed

- \`src/story/economy.ts\` — atomic \`recordExpense\` action and optional inventory effect.
- \`src/main.ts\` — market/pharmacy inventory effects now flow through the economy action.
- \`tests/economy-interactions.test.mjs\` — atomic service purchase, quantity, insufficient-funds and no-inventory expense coverage.
- \`tests/story.test.mjs\` — existing UI integration assertions aligned to the new action boundary.

No artwork, canon, Android packaging or device testing was touched. No manual browser playthrough is claimed.

**Next exact task:** audit non-purchase service interactions (inspection, talk, seating, waiting and collection) and identify one bounded action that can use the shared engine without duplicating story flags, relationship state, order state or journal behavior. Keep connected-room navigation and clean/migrated-save manual playtesting on the roadmap; do not claim those have been completed.


## Session update — 26 December 2026

### Long-form story planning

- Created draft PR [#41 — Plan the long-form Neighbours narrative campaign](https://github.com/candy222006/the-neighbours-remaster/pull/41).
- Branch: `story/longform-campaign-architecture`.
- Added `docs/LONGFORM-NARRATIVE-CAMPAIGN.md` (391 lines): campaign emotional spine; proposed Chapters Two–Seven; a detailed two-week Chapter Two concept; independent trajectories for the established ensemble; cross-character continuity and memory rules; honest playtime accounting; production gates and non-goals.
- This is a production proposal only. It does not add playable runtime content, lock new canon or claim a 30–100 hour game already exists.
- No assets were inspected, generated, changed or integrated. Asset-upload hold remains active. No Android packaging was started.

### Narrative measurement discrepancy found

`docs/NARRATIVE-EXPANSION-TRACKER.md` reports an older 142-beat / 7,947-total-word / 6,098-longest-route snapshot. The current `docs/CHAPTER-1-SCRIPT.md` separately reports approximately 23,170 words across branches and a 12,144-word longest route. These measurements conflict. Do not quote either as newly verified until a fresh route analysis is run against current executable story data. The tracker has been amended to preserve the historical snapshot and make reconciliation the next exact narrative task.

### Current repository state at this handoff

- Main: `16bac66ffb0e57cb30fdbbf9a808a281b30339d1`.
- Latest main verification run: [51863438531](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51863438531), completed successfully.
- PR #41 is open as a draft; its CI must be refreshed after the final documentation commits.
- PR #26 (Ananya's six-room home) remains open and is reported non-mergeable against its older base; inspect/rebase/reconcile before relying on it. Do not inspect PR #1 while the asset hold is active.

### Next exact task

Inspect PR #26's full source/test diff and current CI against the latest main. Its Ananya-home work is still open and reported non-mergeable against an older base; do not merge blindly. Decide whether to rebuild the feature cleanly from main or leave it deferred. Then complete the outstanding clean-save and migrated-save family-call checks (including missed-week catch-up and journal continuity). Once those gates are clear, begin Chapter Two screenplay production using `docs/LONGFORM-NARRATIVE-CAMPAIGN.md` as a proposal, not locked canon.


### Route-audit result — PR #41

- Added a reproducible Chapter One route-metrics test to `tests/story.test.mjs`.
- Latest corrected run [51865834704](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865834704) passed: 188 tests, story/relationship validation, TypeScript and production build.
- Source-derived metrics: 258 beats; 23,302 words across all beat text, choice labels and choice responses; shortest complete route 5,486 words; longest complete route 10,283 words.
- The earlier screenplay estimate of 23,170 total / 12,144 longest is not reproduced by the new explicit graph calculation. The tracker and screenplay now record the new definition and retain the older figures only as historical estimates.


### Final branch verification — 26 December 2026

- Final PR #41 head: `71ddc89f656cddb6354a32b4e7ac88ca35163088`.
- Final CI run [51865983608](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865983608) completed successfully: story/relationship validation, TypeScript and production build passed.
- PR #41 remains a draft and is not merged. The proposal is reviewable; no later chapter is playable yet.


## Current handoff override — 26 December 2026 (Relationship-led choice progression)

- **Active implementation branch:** design/relationship-led-choice-progression, based on main 17a31b918c0ad9444fdd6012046cf0335f6b8cfc.
- **Implemented on branch:** getAvailableChoices no longer filters dialogue options by relationship thresholds. Relationship stats now shape reactions/outcomes and still apply stat, memory and flag effects. Contextual requiresFlag choices remain conditional only when the referenced prior event is necessary for the callback to make sense.
- Added tests/relationship-led-choices.test.mjs for relationship-threshold visibility, contextual callback flags and retained relationship/memory/flag effects.
- Added the design policy to docs/GAME-DESIGN.md, a source-derived Chapter One cast/importance audit to docs/CHAPTER-1-SCRIPT.md, and status/acceptance criteria to docs/DEVELOPMENT-ROADMAP.md.
- Chapter One speaker audit: 13 human speaker roles excluding narration; 10 named characters including Candy (9 named supporting characters), plus 3 unnamed role-based speakers. The Chapter One cast importance breakdown is recorded in the script document.
- **Not yet merged or CI-verified at this handoff entry.** Run the full verification workflow, inspect the resulting test/build output, then open and merge a PR if green. Manual browser playthrough remains outstanding. Do not claim this is playtested.
- Existing open PR #48 (Chapter Two shared-space slice) remains separate. Asset-upload hold remains active; do not inspect or integrate uploaded art. Android packaging remains deferred.


## Current handoff override — 26 December 2026 (Relationship-led choice progression merged)

- **Merged PR #50:** [Make Chapter One relationship-led without hiding choices](https://github.com/candy222006/the-neighbours-remaster/pull/50). Squash merge: 499b99f01677b859c9d1ed4c5cc4225d752e1053. Latest main at this update: 499b99f01677b859c9d1ed4c5cc4225d752e1053.
- **Implementation:** relationship-score thresholds no longer hide dialogue options. Removed the obsolete requiresRelationship choice type and its six Chapter One uses. Familiarity, trust, chemistry, affection and respect continue to change through authored choices and influence scene reactions/outcomes. Contextual requiresFlag callbacks remain conditional only when the earlier event is needed for the callback to make sense.
- **Tests:** added tests/relationship-led-choices.test.mjs and updated tests/story.test.mjs to verify all relationship options remain visible, prior-event callbacks stay contextual, and relationship stats/memories/flags still persist. PR verification run [#51933395030](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51933395030) succeeded, including the complete 203-test suite, TypeScript check and production build.
- **Design records:** docs/GAME-DESIGN.md defines the relationship-led/full-story-access policy; docs/DEVELOPMENT-ROADMAP.md records acceptance criteria; docs/CHAPTER-1-SCRIPT.md contains the source-derived Chapter One cast and importance audit.
- **Chapter One cast count:** 13 human speaker roles excluding narration: 10 named characters including Candy (9 named supporting characters) and 3 unnamed role-based speakers. The script audit lists each person's importance and first-week contribution.
- **Limitations:** no manual browser playthrough has been performed. Post-merge main verification run is [#51933476876](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51933476876); refresh its final status. Existing open PR #48 remains separate. Asset-upload hold remains active; no art was inspected or integrated. Android packaging remains deferred.


## Current handoff override — 26 December 2026 (Finish Week One before player playthrough)

- The user has delegated creative direction and asked that the complete game be finished before their first playthrough. They do not want interim browser playtests; reserve their first playthrough for the completed Android build.
- Do not treat manual player testing as a blocker for writing or story completion. Continue automated story/relationship tests, TypeScript checks and production builds throughout development. Final device/playthrough validation belongs to the APK release milestone.
- Current active branch: story/chapter-one-full-editorial-pass, based on latest main 71cdc61a73caff596cacc346bd4441e762fd908f.
- First editorial implementation: ported the 33 scene-text changes from the earlier Chapter One Kannada-English editorial branch onto current main without restoring obsolete relationship gates. Routine parenthetical glosses are reduced to 16; all 258 scene beats and existing routes remain intact.
- Added tests/chapter-one-voice.test.mjs to guard selective gloss use and spoken Kannada presence on every day of Week One.
- Chapter One remains the immediate writing focus. Finish the Monday–Sunday story, character voice, continuity, callbacks and route outcomes before broadening into more later-week writing. Do not inflate word count for its own sake.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate uploaded art. Android packaging remains last, after the full game and approved assets are ready.


## Current handoff override — 26 December 2026 (Chapter One dialogue pass merged)

- **Merged PR #51:** https://github.com/candy222006/the-neighbours-remaster/pull/51
- **Merge commit / latest main at this update:** 8ac57561229f9b18342f75dbbe65e3647195a4f8.
- Ported the selective Kannada-English editorial pass onto the latest main branch. Routine parenthetical translations are reduced from 51 to 16 across the source; 33 scene text blocks were refined. All 258 scene beats, scene order, choice destinations, relationship effects, flags and save schema remain unchanged.
- Added tests/chapter-one-voice.test.mjs: selective parenthetical gloss guard, spoken Kannada presence across all seven days, full graph reachability from arrival, cycle detection, and a single Sunday terminal.
- Updated the stale legacy narrative-length assertion to the reproducible 9,500-word longest-route floor; the separate source-derived route metrics test remains authoritative. The first PR run exposed the stale 12,000-word assertion; corrected it before merge.
- Verification on final PR head bed127b73c2cc5c13824850a290dd9bbdb1d7b30 passed the full story/relationship validation, TypeScript check and production build in run 51935345605. Post-merge main verification run 51935481854 was queued at handoff update; refresh it before claiming post-merge success.
- PR #42 was closed as superseded by #51. PR #48 remains separate and is not part of the Week One editorial pass.
- User's first playthrough is reserved for the completed Android build. Do not request interim browser playtests. Continue automated tests and source-level narrative review; final device acceptance belongs to the APK milestone.
- **Next story task:** audit all first-week missed-encounter paths and Sunday follow-ups. Ensure Ananya, Meera and Devika's substantial first-week personal scenes remain discoverable without requiring one exact earlier encounter or a high relationship score. Preserve contextual callbacks only when they refer to events that actually occurred.
- Asset-upload hold remains active. Do not inspect, generate, modify or integrate uploaded art. Android packaging remains last.


## Current handoff override — 26 December 2026 (Missed Week One encounter recovery)

- Active branch: story/week-one-missed-encounter-recovery, based on the latest merged Chapter One dialogue polish.
- Source audit found Sunday personal visits for Ananya and Meera were hidden by met-ananya / met-meera flags. This contradicted the single-playthrough promise after a missed scheduled introduction.
- The branch removes those two gates, records meeting flags and memories on the Sunday visit, makes the visit dialogue work as a first proper conversation or a continuation, and marks all three core neighbours as encountered when Candy attends Saturday's shared gathering.
- Devika's later arc now accepts met-devika as a valid first-meeting prerequisite as well as returned-devika-folder; the Thursday folder-specific callback remains distinct and is not fabricated.
- Added tests/chapter-one-missed-encounters.test.mjs for no-flag Sunday availability, Saturday meeting flags and Meera/Devika later-arc entry after recovery.
- Continue auditing all missed first-meeting and arc-entry routes, especially the path where Candy skips both Saturday and Sunday. Later scheduled recovery should prevent permanent loss of a substantial arc.
- User's first playthrough remains reserved for the completed Android build. Automated verification continues; asset hold remains active; Android packaging remains last.


### Sunday route recovery extension

- The Sunday lake scene now offers a detour through the neighbourhood before heading home. Both family and solo lake routes converge there, so the Sunday personal visits are not exclusive to the stay-home choice.
- Saturday's shared-gathering text now includes a direct greeting from each of Ananya, Meera and Devika, matching the three encounter flags recorded on entry.
- The remaining recovery case is a player who skips Saturday's gathering and all Sunday neighbour visits. Later scheduled first-meeting fallbacks must cover that path; do not claim the wider missed-arc audit is complete yet.


## Current handoff override — 26 December 2026 (Week One missed-meeting recovery merged)

- **Merged PR #52:** https://github.com/candy222006/the-neighbours-remaster/pull/52
- **Merge commit / latest main at this update:** 7f0adb48b30061138966a6c7ef905de170a5e4c0.
- Sunday visits for Ananya, Meera and Devika are no longer hidden by prior-meeting flags. Choosing a visit records the relevant meeting flag and memory; the dialogue openings remain natural whether this is a first proper conversation or a continuation.
- The Saturday shared gathering now includes a direct greeting from each of the three neighbours and records all three as encountered when the scene is entered.
- The Sunday lake scene now offers a neighbourhood detour from both the family and solo outing routes; the stay-home route retains its own walk option.
- Devika's later arc accepts either the specific Thursday folder-return event or a genuine later first-meeting flag. The folder-specific callback is not fabricated.
- Added tests/chapter-one-missed-encounters.test.mjs for Sunday availability with no prior flags, Saturday encounter flags, Meera/Devika later-arc entry, Ananya's shared recovery flag, and lake-route access.
- Final PR-head CI passed run 51936025971: story/relationship validation, TypeScript and production build. Post-merge main CI should be refreshed before claiming a separate post-merge run.
- **Remaining recovery edge:** a player who skips the Saturday gathering and all Sunday neighbour visits still needs a later scheduled first-meeting fallback. Add this before treating the wider missed-arc audit as complete.
- User's first playthrough remains reserved for the completed Android build. No interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Later first-meeting fallbacks)

- Active branch: story/later-first-meeting-fallbacks, based on the merged Week One missed-meeting recovery.
- This closes the remaining first-meeting edge: if Candy skips the Saturday gathering and all Sunday neighbour visits, the first scheduled Week Two arc slot offers a proper introduction rather than permanently hiding the arc.
- Ananya fallback: Tuesday morning, Week Two, at her home. It completes the garden-stage entry while recording met-ananya.
- Meera fallback: Monday morning, Week Two, on the green path. It completes the first photography-stage entry while recording met-meera.
- Devika fallback: Wednesday evening, Week Two, at the tea stall. It completes the first agreement-stage entry while recording met-devika; it does not fabricate the Thursday folder-return memory.
- The resolver now passes the current world week into Meera and Devika arc functions. Their default week remains 1 for existing direct callers.
- Added tests/later-first-meeting-fallbacks.test.mjs for the three scheduled recovery gates, first-stage completion flags, and resolver week propagation.
- Continue the broader Week One continuity and route-outcome audit after this passes CI. User's first playthrough remains reserved for the completed Android build; no interim browser playtest. Asset hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Later first-meeting fallbacks merged)

- **Merged PR #53:** https://github.com/candy222006/the-neighbours-remaster/pull/53
- **Merge commit:** ba1b902006843128126be0e05f23d832d053d9fb.
- If a player misses all Week One opportunities to meet the three core neighbours, their first scheduled Week Two arc slot now becomes a natural first introduction rather than permanently withholding the arc.
- Ananya: Tuesday morning at her home; the fallback completes the Week Two garden-stage entry and records met-ananya.
- Meera: Monday morning on the green path; the fallback completes the first photography-stage entry and records met-meera.
- Devika: Wednesday evening at the tea stall; the fallback completes the first agreement-stage entry and records met-devika without inventing the Thursday folder-return event.
- Meera and Devika arc resolvers now receive the current world week; existing direct callers retain a default of Week One.
- Added tests/later-first-meeting-fallbacks.test.mjs and updated the arc-selector assertion to cover week propagation.
- Final PR-head verification passed run 51936582883: story/relationship tests, TypeScript and production build. Refresh post-merge main CI before claiming its result.
- Next Chapter One polish target: audit time metadata for the opening Monday scenes and the first Tuesday transition. All executable story beats should show a coherent day/period in the chapter header, save summary and scene presence system; only tag them after confirming their authored time.
- User's first playthrough remains reserved for the completed Android build. No interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Week One time metadata complete)

- Active branch: story/chapter-one-time-metadata, based on the latest merged missed-meeting recovery.
- Added explicit day/period metadata to the 28 opening and early Tuesday beats that previously lacked it. All 258 Chapter One beats now carry a day and period.
- Normalized all descriptive LATE MORNING values to the supported daily-world MORNING period; the daily world clock supports only MORNING, AFTERNOON, EVENING and NIGHT.
- Added StoryPeriod union to src/story/types.ts so unsupported period strings are rejected by TypeScript.
- Added regression coverage that every beat has a valid weekday and one of the four world-clock periods.
- This aligns chapter headers, journal timestamps, save summaries and town-presence lookups. Check CI before merging.
- Continue source-level story quality review after this metadata pass; user playthrough remains reserved for the completed Android build.


## Current handoff override — 26 December 2026 (Chapter One time metadata merged)

- **Merged PR #54:** https://github.com/candy222006/the-neighbours-remaster/pull/54
- **Merge commit:** 6300220484a3efdbc2a35ba4d769936beb4b1c31.
- Added explicit day and period metadata to the 28 opening Monday and early Tuesday beats that previously lacked it. All 258 Chapter One beats now have a day and period.
- Normalized descriptive LATE MORNING values to the supported world-clock MORNING period. All 258 beat periods now use only MORNING, AFTERNOON, EVENING or NIGHT.
- Added StoryPeriod union to src/story/types.ts, so TypeScript rejects unsupported scene-period strings.
- Added regression coverage that every scene has a valid weekday and daily-world period.
- Final PR-head verification passed run 51936952666: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- This aligns scene headers, save summaries, journal timestamps and NPC-presence lookups with the daily world clock.
- Next: continue the first-week content/continuity review, focusing on route callbacks, family/neighbour voice distinction and whether optional scenes return naturally after a missed opportunity. Do not expand word count without a story reason.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Contextual callback flag audit)

- Active branch: story/chapter-one-flag-integrity, based on the merged Chapter One time-metadata pass.
- Added a regression test verifying every requiresFlag callback in Chapter One has an authored flag setter or enterFlags source. The current audit finds 21 contextual callback gates, all with setters.
- The same test rejects any reintroduction of requiresRelationship metadata. Relationship scores must continue shaping reactions/outcomes, never hiding dialogue choices or main story access.
- No story text or route destinations changed in this pass; this is a continuity guard against callbacks silently becoming unreachable.
- User's first playthrough remains reserved for the completed Android build. No interim browser playtest; asset hold active; Android packaging last.


## Current handoff override — 26 December 2026 (Callback flag integrity merged)

- **Merged PR #55:** https://github.com/candy222006/the-neighbours-remaster/pull/55
- **Merge commit:** 1947d6a6b77010f6e9fe3ec66291f308a5caa0e6.
- Added regression coverage verifying every Chapter One requiresFlag callback has an authored flag setter or enterFlags source. The current audit has 21 contextual callback gates and all have setters.
- The same test rejects any reintroduction of requiresRelationship metadata. Relationship values remain consequence/reaction inputs, never choice-availability gates.
- No story text, scene routes, relationship effects or save data changed.
- Final PR-head verification passed run 51937205640: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue full Week One narrative/continuity polish; the first playthrough remains reserved for the completed Android build. No interim browser playtest. Asset-upload hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Latest Chapter One route metrics)

- Active docs branch: docs/chapter-one-route-audit.
- The reproducible route-metrics test on PR #52 final head (run 51936025971) reports 258 beats, 23,090 words across all branches, 5,332 words on the shortest complete route, 10,503 words on the longest complete route, and 186,580,018,987,794,432,000 complete routes.
- This supersedes the previous 22,950 / 5,332 / 10,094 content measurement after the Sunday neighbour-detour recovery. The 140-word all-branch and 409-word longest-route increase is the new Sunday detour path, not filler.
- These are source-content measurements, not measured playtime. Do not claim the 2–3 hour target is proven; the user has asked to reserve their first playthrough for the completed Android build.


## Current handoff override — 26 December 2026 (Youth cast first-meeting coverage)

- Active branch: story/youth-first-meeting-coverage.
- Added tests/youth-first-meeting-fallbacks.test.mjs to verify Isha, Kabir, Rohan and Tara can each be introduced at their authored Shetty/Nayak household schedule with no prior relationship flags.
- This confirms the younger friend/household cast also has scheduled first-meeting entry points rather than requiring an earlier successful encounter. The tests preserve the established arcs and add no story text.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest. Asset hold remains active; Android packaging remains last.


## Current handoff override — 26 December 2026 (Meera/Devika first-meeting flags merged)

- **Merged PR #59:** https://github.com/candy222006/the-neighbours-remaster/pull/59
- **Merge commit:** 5c140a7802a715c5c725fcd90b5d8c810cc13e70.
- The Wednesday Meera introduction now sets met-meera on scene entry, including the brief-reply route that does not ask about photography.
- The Thursday Devika introduction now sets met-devika on scene entry, regardless of which reply Candy chooses. The separate returned-devika-folder callback still means the folder was actually returned.
- This prevents Week Two recovery introductions from replaying after Candy already met either neighbour.
- Final PR-head CI passed run 51938287406: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue first-week content polish and continuity review; no interim user playthrough. Asset hold active; Android packaging last.


## Current handoff override — 26 December 2026 (Callback path reachability)

- Active branch: story/chapter-one-callback-paths.
- Added a stronger graph test: each requiresFlag callback must be reachable from at least one authored flag setter path, not merely have a setter somewhere in the source. This checks actual graph ordering and branch connectivity for the contextual callbacks.
- The existing callback-setter inventory has 21 unique required flags; this test checks each callback's route path after a setter.
- No story text or routes changed. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Callback route reachability merged)

- **Merged PR #60:** https://github.com/candy222006/the-neighbours-remaster/pull/60
- **Merge commit:** d7852b4062db6724c758d5048090dfd31a219985.
- Added a stronger graph test: each requiresFlag callback must be reachable from at least one authored setter path in the executable Chapter One graph, not merely have a setter somewhere in the source.
- This complements the flag-inventory test and the all-scenes-reachable / single-Sunday-terminal test. It protects contextual callbacks from becoming unreachable through route ordering mistakes.
- Final PR-head verification passed run 51938504446: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- The Week One structural acceptance checks now cover graph reachability, route closure, valid day/period metadata, callback setter existence and callback setter path reachability, plus no relationship-stat choice gates.
- Continue actual prose/character-voice review. Do not add filler for word-count targets. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Saturday reflection branch continuity)

- Active branch: story/saturday-branch-continuity.
- A source review found the shared Saturday-evening family conversation implied Candy had personally attended the gathering, even when he chose the stay-home route. The follow-up choice also said the neighbour who made the strongest impression 'today', and its scene described the gathering as a direct observation.
- Rewrote the shared reflection to combine Candy's earlier-week impressions with Ajja and Ajji's account of the morning. The same prose now works whether Candy joined the activity or stayed home.
- Added regression coverage for both reflection scenes. No story route or relationship outcome changes.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Saturday route continuity merged)

- **Merged PR #61:** https://github.com/candy222006/the-neighbours-remaster/pull/61
- **Merge commit:** 34dbddc9591716d6ca962125049b123409505d93.
- Fixed a shared Saturday-evening continuity problem: the stay-home branch previously flowed into narration that implied Candy had personally joined the gathering and returned with soil on his shoes.
- The shared Saturday ending now has Candy step out briefly before dinner, so the corner and the neighbours' wrap-up can be observed from either route.
- The family reflection now combines Candy's earlier-week impressions with Ajja and Ajji's account of the morning; it no longer assumes he attended. The neighbour-reflection choice label now matches its response.
- Added regression checks for both attendance paths. Final PR-head verification passed run 51939018727: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue checking branch convergence points for perspective/knowledge assumptions, then continue character-voice polish. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Ananya Friday first-meeting flag)

- Active branch: story/ananya-friday-meeting-flag.
- A follow-up first-meeting audit found Ananya's optional Friday garden encounter did not set met-ananya, despite the player speaking with her. Added enterFlags to that scene so choosing either the work question or the polite goodbye records the meeting.
- This prevents a Week Two first-meeting fallback from appearing after Candy already met Ananya on Friday. The specific ananya-work-talk flag remains tied only to the work conversation.
- Added regression coverage in tests/chapter-one-missed-encounters.test.mjs.


## Current handoff override — 26 December 2026 (Ananya Friday meeting flag merged)

- **Merged PR #62:** https://github.com/candy222006/the-neighbours-remaster/pull/62
- **Merge commit:** aca43cd72889961905a6593492273e4dc55d658d.
- The optional Friday garden encounter now sets met-ananya when entered. If Candy missed Tuesday's first introduction but speaks with Ananya on Friday, the Week Two fallback will not repeat a first meeting.
- The separate ananya-work-talk flag remains tied only to the work-focused reply; a polite goodbye still records that they met without pretending the deeper conversation happened.
- Final PR-head verification passed run 51939203984: story/relationship validation, TypeScript and production build. Refresh post-merge main CI before claiming separate post-merge verification.
- Continue the first-week branch-convergence audit and narrative polish. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Sunday family call access)

- Active branch: story/sunday-family-call-access.
- The Sunday family group video call was previously reachable only from the stay-home morning route. Added clear return-home call choices after the lake outing, the optional neighbourhood walk, and each of the three personal neighbour visits, so choosing to go outside or spend time with a neighbour does not silently remove the group-call scene.
- Each entry route records the same four family participants (Lakshmi, Raghav, Nandini and Arjun). The call remains optional; the player can still choose a quiet evening.
- Added regression coverage for all three entry routes and their family memory effects.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Sunday family-call access merged)

- **Merged PR #63:** https://github.com/candy222006/the-neighbours-remaster/pull/63
- **Merge commit:** 0dd41d5ced6c53a05e403b210e7b4ea0e0cacc19.
- The Sunday family group call is now reachable from the stay-home route, after the lake outing, after the neighbourhood walk, and after each of the three personal neighbour visits.
- Every entry choice records the same four family participants: Lakshmi, Raghav, Nandini and Arjun. The call remains optional.
- Updated the Sunday route and personal-scene tests for the new choices. Final PR-head CI passed run 51939728526: story/relationship validation, TypeScript and production build.
- This preserves access to the family group-call scene without forcing the player to choose between spending Sunday outdoors and speaking with family.
- Continue Week One branch/perspective audit. User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 26 December 2026 (Latest Sunday-call route metrics)

- Active docs branch: docs/chapter-one-route-audit-sunday-call.
- Route-metrics CI run 51939728526 reports 258 beats, 23,175 all-branch words, 5,357 shortest-route words, 10,880 longest-route words, and 249,389,134,290,616,320,000 complete routes.
- This supersedes the previous 23,090 / 5,332 / 10,503 audit after adding Sunday group-call access from the lake, neighbourhood walk and personal neighbour visits. The 85-word total and 377-word longest-route increases are additional call choices and a newly available combination of family and neighbour content, not filler.
- These are source-derived authored-content measures, not playtime. The user's first playthrough remains reserved for the completed Android build.


## Current handoff override — 26 December 2026 (Sunday call after home activities merged)

- **Merged PR #65:** https://github.com/candy222006/the-neighbours-remaster/pull/65
- **Merge commit:** be8e6812ce385022b2e4120672314503f40cf1a3.
- Sunday kitchen, radio and rest scenes now offer a choice to join the family group call or continue to the evening. The group call remains accessible after all first-level Sunday home and outing routes.
- CI run 51940093763 passed story/relationship validation, TypeScript and production build.
- Latest route audit: 258 beats, 23,229 all-branch words, 5,357 shortest-route words, 10,880 longest-route words, 254,931,115,052,630,016,000 complete routes. The 54-word increase from the previous audit is the additional call-choice copy; shortest/longest route word counts are unchanged.
- User's first playthrough remains reserved for the completed Android build; no interim browser playtest.


## Current handoff override — 27 December 2026 (Chapter Two shared-space close guard rebased)

- **Branch:** `story/chapter-two-close-guard-mainline`, based on current main `5d91518b07fc6caec558cfc4e19a69905b6d13c5`. This replaces stale PR #192's branch, which diverged after the Week One family-continuity merge.
- **Audit finding:** the Chapter Two shared-space opening/trial could reappear after the C2-14 date-boundary close if its stage remained unfinished.
- **Correction:** `getSharedSpaceArcEvent` now returns no event after `chapter-two-complete`. Regression tests cover unfinished opening and trial states, and confirm Isha, Tara and Rohan's separately schedule-grounded longer-form scenes remain available.
- **Files:** `src/story/arcs/shared-space.ts`, `tests/chapter-two-shared-space.test.mjs`, this handoff.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** continue the Chapter Two route-priority and knowledge-boundary audit.


## Current handoff override — 27 December 2026 (Tuesday evening family rhythm, final rebase)

- **Branch:** `story/tuesday-evening-family-rhythm-final`, based on current main `3b28c3841b40046c9e980817b894c7065a933152`; clean replacement for superseded PRs #190 and #196.
- **Addition:** after either Tuesday afternoon homecoming route, Candy can help Ajji set the table, sit with Ajja on the veranda, or take private time upstairs. All routes converge on Wednesday morning; quiet time carries no relationship penalty or hidden gate.
- **Files:** `src/story/chapter-1.ts`, `src/story/types.ts`, `src/style.css`, `tests/chapter-one-tuesday-evening.test.mjs`, `docs/CHAPTER-1-SCRIPT.md`, this handoff.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** continue the Chapter Two route-priority and knowledge-boundary audit.


## Current handoff override — 27 December 2026 (Chapter Two callback priority test corrected)

- **Branch:** `story/chapter-two-callback-priority-test-final`, based on current main `a05ce042b7e9105959db72d84eeebc6fe817131f`.
- **CI finding:** PR #200's first integrated Kabir priority fixture omitted `kabir-arc-1-complete`, so the resolver correctly offered the earlier Kabir stage rather than the Saturday-evening show-and-tell. The fixture now represents the actual progression state: first and second Kabir stages complete, third stage pending. This tests the intended priority rather than bypassing it.
- **Scope:** test fixture and handoff only; no runtime or dialogue changes.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.


## Current handoff override — 27 December 2026 (C2-13 callback choice-knowledge coverage)

- **PR:** #203 merged to main as `30b866ef9af93bcefe33633eee66859c5ffc9730`.
- **Audit finding:** the C2-13 callback resolver already adapted follow-up text to the player's recorded approach, but direct regression coverage did not explicitly protect all Tara, Rohan and Deepa variants.
- **Tests added:** `tests/chapter-two-callback-outcomes.test.mjs` checks default and recorded-choice branches for Tara, Rohan and Deepa, excluding unselected approaches.
- **Scope:** tests only; no runtime code or dialogue changed.
- **Verification:** exact-head CI run #52080163184 passed story/relationship validation, TypeScript checking and production build. No manual playthrough or Android-device test claimed.


## Current handoff override — 27 December 2026 (Meera and Devika callback knowledge audit)

- **PR:** #204 merged to main as `f1fa8667758d4cbbc03081ae0f4491770e6d74a0`.
- **Audit:** extended C2-13 choice-knowledge regression coverage to Meera's consent/sequence branches and Devika's exception/boundary-repair branches.
- **Scope:** test-only addition to `tests/chapter-two-callback-outcomes.test.mjs`; no runtime or dialogue changes.
- **Verification:** exact-head CI run #52080949996 passed story/relationship validation, TypeScript checking and production build. No manual playthrough or Android-device test claimed.


## Current handoff override — 27 December 2026 (Meera callback privacy-boundary continuity, mainline rebase)

- **PR:** #207 merged to main as `c34a93448a1caa57fe24807cf539b736de7f4312`.
- **Audit finding:** C2-13's Meera callback reflected her consent and sequence choices but ignored whether Candy had crossed and repaired a personal privacy boundary in her earlier arc.
- **Correction:** the callback keeps prints angled towards Meera while a crossed boundary remains unrepaired. Only explicit apology/acceptance choices reopen access; later support or a creative alternative does not erase the breach. With no prior boundary issue, the prints remain in view without inventing conflict.
- **Files:** `src/story/arcs/chapter-two-callbacks.ts`, `tests/chapter-two-meera-callback-boundary.test.mjs`, this handoff.
- **Verification:** exact-head PR CI #52081851441 passed all 451 tests, story/relationship validation, TypeScript checking and production build. No manual playthrough or Android-device test claimed.
- **Next:** continue the remaining Chapter Two route, knowledge and pacing audit.


## Current handoff override — 27 December 2026 (Meera callback repair-state correction)

- **PR:** #207, branch `story/meera-callback-boundary-mainline`.
- **Review correction:** supporting Meera's later consent standard or offering a creative alternative does not by itself repair an earlier crossed privacy boundary. Only the explicit apology or acceptance choices (`meera-arc-apologised`, `meera-arc-accepted-boundary`) reopen the prints in C2-13.
- **Regression coverage:** crossed-boundary + supported-boundary and crossed-boundary + creative-alternative remain guarded in both callback windows; explicit apology/acceptance reopen access; no-conflict baseline remains unchanged.
- **Files:** `src/story/arcs/chapter-two-callbacks.ts`, `tests/chapter-two-meera-callback-boundary.test.mjs`, this handoff.
- **Verification:** PR #207 exact-head CI #52081851441 passed all 451 tests, TypeScript checking and production build; merged to main as `c34a93448a1caa57fe24807cf539b736de7f4312`. No manual playthrough or Android-device test claimed.
- **Next:** continue remaining Chapter Two route/knowledge audit.

## Current handoff override — 27 December 2026 (C2-13 personal-arc priority coverage)

- **PR:** #209 merged to main as `afa9f250022b1a534bb35141c8886473af09d270`.
- **Audit gap:** integrated-resolver tests protected Tara, Kabir and Deepa priority, but did not explicitly prove Meera's and Devika's final personal-arc scenes resolve before their same-window C2-13 callbacks.
- **Coverage added:** both residents must be scheduled and present; their final arc ending wins while incomplete, and the callback becomes available after the matching completion flag is recorded.
- **Scope:** test-only addition to `tests/chapter-two-callbacks.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI run #52082142482 passed; PR merged. No manual playthrough or Android-device test claimed.
- **Next:** continue remaining Chapter Two route, knowledge and pacing audit.

## Current handoff override — 27 December 2026 (shared-space single-lead schedule coverage)

- **PR:** #212 merged to main as `88807e77a032ee19274fd8ab176666fc14c08121`.
- **Audit gap:** shared-space tests checked the three-resident gathering and Devika's single-resident route, but did not verify Ananya-only and Meera-only lead routes against the live schedule, or assert all three residents' presence at both opening and trial windows.
- **Coverage added:** Ananya, Meera and Devika are each tested as the only met lead at the week-two opening and week-three trial; `peopleAt` must show that chosen lead as `around` at both windows.
- **Scope:** test-only addition to `tests/chapter-two-shared-space.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI run #52084073817 passed; PR merged. No manual playthrough or Android-device test claimed.
- **Next:** verify integrated resolver coverage and continue the Chapter Two route/knowledge audit.

## Current handoff override — 27 December 2026 (integrated shared-space single-lead routes merged)

- **PR:** #213 merged to main as `c0c3a19f5a396df7ebed40f3ff8b651a0f58c142`.
- **Audit gap:** direct shared-space and schedule tests cover Ananya-only, Meera-only and Devika-only variants, but the integrated resolver had not been exercised with those three independent meeting states.
- **Coverage added:** the integrated resolver must return the shared-space opening and later trial with the correct single-resident lead for each configuration.
- **Scope:** test-only addition to `tests/chapter-two-shared-space.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI run #52084785501 passed after correcting the relative-import matcher; PR merged. No manual playthrough or Android-device test claimed.
- **Next:** continue the remaining Chapter Two route, knowledge and pacing audit.

## Current handoff override — 27 December 2026 (C2-13 integrated one-shot coverage)

- **Branch:** `story/chapter-two-callback-one-shot-resolver-coverage`, based on main after PR #213 and the handoff refresh.
- **Audit gap:** direct callback tests verified one-shot completion, but the integrated character-event resolver had not explicitly proved that all six resident callbacks stay closed after their completion flags are recorded.
- **Coverage added:** Meera, Tara, Rohan, Kabir, Deepa and Devika are each tested at their authored day/location/period after the callback completion flag; the integrated resolver must return no event.
- **Scope:** test-only addition to `tests/chapter-two-callbacks.test.mjs` plus this handoff. No runtime or dialogue changes.
- **Verification:** exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** verify CI; continue the Chapter Two route and pacing audit.

## Current handoff override — 27 December 2026 (Chapter Two shared-space ensemble writing pass)

- **Branch:** `story/chapter-two-shared-space-ensemble-dialogue`, based on current main after PR #216.
- **Narrative finding:** the shared-square opening and trial had conditional observations for Ananya, Meera and Devika, but their runtime dialogue still largely addressed Candy through one selected lead. The scene promised a resident discussion more than it staged one.
- **Change:** added conditional resident-to-resident exchanges for Ananya/Meera, Ananya/Devika and Meera/Devika in both stages. Their dialogue reflects their distinct concerns: physical access and layout, consent and documentation, and the difference between a reversible trial and a binding agreement. Exchanges appear only when both residents have been met; single-resident versions remain self-contained.
- **Files:** `src/story/arcs/shared-space.ts`, `tests/chapter-two-shared-space.test.mjs`, `docs/CHAPTER-2-SCRIPT.md`, this handoff.
- **Verification:** regression coverage added for the three-person ensemble, both stages, a two-person combination and a single-resident fallback. Exact-head CI has not yet run. No manual playthrough or device test claimed.
- **Scope:** story/dialogue and tests/documentation only; no gameplay schedule, relationship effects, flags, save schema or UI changes.
- **Next:** review route-level Chapter Two content depth and expand another central character sequence without making optional scenes mandatory.

## Current handoff override — 27 December 2026 (Chapter Two scene-map/runtime reconciliation)

- **Branch:** `docs/chapter-two-scene-map-runtime-reconciliation`, based on main `4c295bfac0dbd3894a3d0c49ce7c5ebd6f8ba90d`.
- **Audit finding:** the playable-order scene map retained several original intended windows that no longer matched the implemented availability: C2-03 Kiran, C2-05 Meera, C2-06 Devika, C2-07 Kabir and C2-08 Rohan. C2-02's morning recovery window was also underspecified.
- **Change:** corrected the scene-map table to the current runtime windows. In particular, C2-07 is week three onward (not week two's first-meeting slot), and Rohan's scene is Monday/Thursday evening (not Tuesday/Thursday/Saturday).
- **Scope:** documentation-only correction to `docs/CHAPTER-2-SCRIPT.md`; no runtime story, dialogue, flags, schedules, relationship effects or save data changed.
- **Verification:** source windows were checked against the current arc selectors and the runtime implementation-status section. No new automated test or manual playthrough claimed.
- **Next:** continue the route/priority audit for optional Chapter Two scenes and verify that the script's intended order remains achievable when the player follows different household and personal-arc paths.
- **Priority nuance:** Kiran's selector accepts Monday/Wednesday/Friday evenings, but Wednesday's Shetty-home slot can be consumed by Kabir's higher-priority household arc. The map now marks Monday/Friday as the reliable windows and Wednesday as conditional on that scene being complete.

## Current handoff override — 27 December 2026 (Devika C2-11 continuity bridge)

- **Branch:** `story/devika-exception-conversation-bridge`, based on main `4f34817fa5f9f9f461088c18d4b7244b706046d3`.
- **Finding:** the resolver intentionally exposes C2-11 immediately after C2-06 when both are reached on the Week Three Thursday home window; existing tests explicitly protect this order. The original C2-11 opening read like a newly received question, making the same-visit transition feel abrupt.
- **Change:** Devika now explains that she held a second resident note aside until the basic agreement wording was in place, then brings it into the same evolving discussion. The script documents this as an intentional two-part conversation.
- **Files:** `src/story/arcs/devika.ts`, `tests/chapter-two-devika-exception.test.mjs`, `docs/CHAPTER-2-SCRIPT.md`, this handoff.
- **Scope:** dialogue/test/documentation only; no schedule, flag, relationship, save-data or resolver behaviour changed.
- **Verification:** focused regression assertion added; exact-head CI pending. No manual playthrough or Android-device test claimed.
- **Next:** continue Chapter Two route and pacing review, especially whether optional household threads remain coherent when first encountered late.


## Current handoff override — 27 December 2026 (cross-chapter chronology stitching)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open and draft.
- **Narrative-only work:** reordered definite out-of-sequence manuscript sections without changing IDs or scene text: C3-18/C3-17 and C3-20/C3-19; C4-15/C4-14 and C4-20/C4-16; C6-02/C6-01; C7-11/C7-10.
- **Boundary clarity:** added explicit chapter-boundary notes to Chapters Three–Seven. The 27 July–2 August and 28–30 September intervals are ordinary free-roam, not missing mandatory events. Chapter Five's first main anchor is 3 October; Chapter Six's first main anchor is 3 December.
- **Pacing flags for next pass:** Chapter Six has a long interval between its 30 December follow-up and 29 January main anchor; Chapter Seven has a long interval between 17 March and 19 April main anchors. Decide whether these are deliberate breathing spaces or need distinct central scenes; do not add filler.
- **Audit:** appended the confirmed timeline, ordering corrections, open-calendar intervals and next pacing checks to `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`. Mandatory-route estimates are unchanged: approx. 67,423–74,931 scene-body words across the campaign depending on Chapter One path; this is not a clean dialogue-only route count or verified playtime. Chapter Two's 5–6-hour normal-playthrough target and the overall eight-hour target remain unmet.
- **Scope:** screenplay and narrative documentation only. No feature/system review, runtime implementation, dialogue polish, tests, build, playthrough or Android-device validation.
- **Next:** inspect the long Chapter Six/Seven pacing intervals and build a true chapter-by-chapter route/knowledge matrix, then expand only distinct main-story progression. Continue to defer dialogue polish until the stories are stitched together.


## Current handoff override — 27 December 2026 (Chapter Two inventory correction and Nandini scene consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open and draft.
- **Chapter Four:** consolidated C4-15 to remove repeated project-explanation/choice beats. Nandini's scene now moves once from her edited summary to Candy's optional reader response and then to an independent sibling conversation. No new canon or runtime behavior.
- **Chapter Two inventory:** current master screenplay has 46 scene sections; 35 are screenplay-designated main-story units including C2-14 close, with a mechanical 43,894 scene-body words across dialogue, branches and stage directions. Eleven sections are optional/alternate. This is not a mandatory runtime route count. C2-04 is a known mismatch: screenplay says main-story anchor while runtime status says optional. C2-42–C2-56 remain screenplay-only.
- **Count correction:** the old 21,100-word Chapter Two figure and 67,423–74,931 all-chapter aggregate are obsolete. Do not repeat them. A new aggregate is withheld until the route matrix classifies mandatory, optional, alternative and recovery scenes.
- **Targets:** Chapter Two's approved 5–6-hour player-facing route and the overall eight-hour normal-playthrough target remain unmet. The 115,200-word aggregate first-draft benchmark is separate from route playtime.
- **Files:** `docs/CHAPTER-4-SCRIPT.md`, `docs/LONGFORM-NARRATIVE-CAMPAIGN.md`, `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`, this handoff.
- **Scope:** story-only screenplay/documentation work. No feature/system review, runtime changes, tests, build, playthrough or Android-device validation.
- **Next:** build Chapter Two's route/knowledge matrix first, resolving script labels against current runtime optionality and identifying alternatives/recovery paths. Then recalculate the full campaign route and expand only genuine mandatory progression.

## Current handoff override — 27 December 2026 (Chapter Two route and knowledge matrix)

- **New document:** `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md` records the intended 15–28 June route, current runtime anchors, optional encounters, screenplay-only scenes, schedule windows, knowledge ownership and missed-scene rules.
- **Classification correction:** C2-04 is optional, matching the current runtime. It is no longer counted as a main-story route beat. C2-28's morning segment is missable; C2-41 is an optional alternate; the afternoon C2-28 segment remains independently available.
- **Chapter Two inventory:** 46 sections; 34 screenplay-designated main-story units; approximately 43,894 scene-body words. Twelve sections are optional/alternate. This is not a clean route count and includes mutually exclusive branches/stage directions.
- **Targets:** 5–6-hour Chapter Two normal-route target and overall eight-hour normal-route target remain unmet.
- **Next:** verify each scene window against the resolver/schedule and remove repeated explanations before adding more content. Then calculate the shortest coherent player-facing route. Story-only; no feature review or runtime implementation.


## Current handoff override — 27 December 2026 (Chapter Two schedule verification)

- **Schedule check:** compared the Chapter Two mainline windows against `src/world/daily-loop.ts`. Named-character windows are consistent after two corrections: C2-17 moved to Wednesday 17 June morning for Meera's green-path availability; C2-55 is Friday afternoon and now describes Ajja's afternoon lake walk rather than morning light.
- **Other confirmed windows:** Basavaraj Tuesday morning; Ananya's market/home windows; Meera Wednesday/Friday/Sunday green-path mornings; Isha Thursday afternoon; Devika Tuesday/Thursday evenings; Kiran Monday/Friday evenings; Kabir/Kiran Wednesday evening; Rohan Thursday evening; Tara Friday home and Saturday square; Kavitha/Sandeep Sunday morning; Ajji Tuesday market; Nikhil Wednesday afternoon café; Kavya Sunday afternoon bakery; Ravi Stores Tuesday evening.
- **C2-50 nuance:** Ramesh is available at the Tuesday-afternoon market; Leela is busy packing. Keep her greeting brief and do not write her as having time for a long conversation.
- **Resolver boundary:** presence windows are valid, but the first-match priority in `getCharacterArcEvent` still needs scene-by-scene collision tests during future story integration. A valid schedule does not guarantee a mainline event wins its resolver slot.
- **Files:** `docs/CHAPTER-2-SCRIPT.md`, `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md`, this handoff.
- **Next:** complete the Chapter Two route classification and check the scene content for duplicate beats; then continue campaign consolidation. No feature/system review or runtime implementation.


## Current handoff override — 27 December 2026 (Chapter Two optional-scene collision rules)

- **C2-04:** preferred optional window is Wednesday 17 June evening. Tuesday 16 June and Friday 19 June evenings are occupied by mainline scenes C2-56 and C2-48 respectively; the optional plant scene must not displace them.
- **C2-13:** optional callbacks cannot pre-empt C2-37 on Saturday evening or C2-32 on Sunday evening. If no independent period is available, the callback is missed.
- **Reason:** the normal route must preserve the mainline story and residents' actual plans; optional exposition is never worth breaking a schedule or inventing an extra appearance.


## Current handoff override — 27 December 2026 (Kabir scene distinction)

- **C2-20:** remains the mainline road-turn test with Kiran asking questions.
- **C2-41:** rewritten as an optional later bus-stop/waiting-path decision with Deepa and Kabir. If C2-20 was missed, it supplies a short recovery; if seen, it advances the model rather than repeating the road-width issue.
- **Route:** C2-41 remains an optional alternative to C2-28's Sunday-morning green-path segment, not an extra mandatory stop.
- **Files:** `docs/CHAPTER-2-SCRIPT.md`, `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md`, this handoff.


## Current handoff override — 27 December 2026 (Meera photo-essay progression)

- **C2-17:** shortened to establish the initial photographic method and consent boundary only; the caption and final editorial selection are deferred.
- **C2-47:** retains the later decision about the private print, truthful caption and working selection. The two scenes now have distinct stages rather than repeating the same caption discussion.
- **Chapter Two count:** re-counted after the edit: 34 screenplay-designated main-story units, approximately 43,894 scene-body words, 9 integrated legacy source sections and 3 genuinely optional/alternate sections. This includes branches and stage directions, not a route count.
- **Next:** continue auditing the remaining mainline scenes for repeated beats before expanding the route toward the approved 5–6-hour target.


## Current handoff override — 27 December 2026 (Kiran report progression)

- **C2-44:** remains the general introduction to Kiran's professional boundary.
- **C2-21:** shortened and refocused as a specific report about one uneven paving stone. It now records the visible condition, distinguishes a report from an inspection, and identifies the responsible person's next step without repeating C2-44's general explanation.
- **Chapter Two count:** re-counted after both Meera and Kiran scene consolidations: 34 screenplay-designated main-story units, approximately 43,894 scene-body words, 9 integrated legacy source sections and 3 genuinely optional/alternate sections. This includes branches and stage directions, not a route count.
- **Next:** continue checking repeated beats in the remaining mainline pairs before adding more content. Keep the 5–6-hour route target honest and unclaimed until route-level counting is complete.


## Current handoff override — 27 December 2026 (Chapter Two route-length reality check)

- **Preliminary explicit-choice estimate:** across 34 screenplay-designated main-story units, shortest branches total about 18,794 words, average branches about 22,916, and longest branches about 34,453. At 240 wpm this is roughly 1h18m / 1h35m / 2h24m.
- **Caveat:** this is not a verified route count or playtest. It still includes some conditional recovery text and stage directions, and runtime resolver collisions are not simulated. It is a diagnostic estimate and may overstate the actual player path.
- **Conclusion:** the approved 5–6-hour Chapter Two target (72,000–86,400 player-facing words) is substantially unmet. Do not disguise the gap by counting optional scenes or padding. Add distinct mainline progression with real character/relationship consequences.
- **Next:** expand the Chapter Two normal route meaningfully, then recalculate with a scene-level route resolver and actual dialogue-path selection.


## Current handoff override — 27 December 2026 (C2-57 family arc)

- **New mainline scene:** C2-57, Sunday 21 June evening, at the grandparents' home with Lakshmi and Nandini by phone. It gives the family relationship a meaningful normal-route beat without becoming a daily status report.
- **Separation:** C2-57 does not set or replace the existing optional multi-stage family-call flags. It does not promise a later visit date or require Appa to join.
- **Chapter Two inventory:** 47 scene sections; 35 screenplay-designated main-story units; approximately 45,091 scene-body words; 9 integrated legacy source sections and 3 genuinely optional/alternate sections. The 35-unit count includes branch text and stage directions, not a verified route count.
- **Preliminary explicit-choice estimate:** shortest 21,241; average 25,461; longest 37,286 words (about 1h28m / 1h46m / 2h35m at 240 wpm). Not a verified route or playtest; conditional recovery text and runtime collisions remain unresolved. The 5–6-hour target is still far from met.
- **Next:** expand distinct mainline character progression, then recalculate the shortest coherent route. No feature review or runtime implementation.


## Current handoff override — 27 December 2026 (Rohan friendship progression)

- **C2-58:** new mainline scene, Saturday 20 June evening at Nayak home. Rohan decides how to approach a future group-game invitation without managing everyone's evening.
- **C2-26:** now has a light conditional callback to C2-58; it remains self-contained if C2-58 was missed. The later game with Candy is a smaller, unhosted interaction, not a group event.
- **Chapter Two inventory:** 48 scene sections; 36 screenplay-designated main-story units; approximately 46,299 scene-body words; 9 integrated legacy source sections and 3 genuinely optional/alternate sections. This is not a verified route count.
- **Preliminary explicit-choice estimate:** shortest 21,802; average 26,135; longest 38,273 words (about 1h31m / 1h49m / 2h39m at 240 wpm). The approved 5–6-hour target remains unmet.
- **Next:** continue distinct mainline character progressions and keep recalculating the actual shortest route. Story-only; no feature review or runtime implementation.


## Current handoff override — 27 December 2026 (Rohan callback state)

- **C2-58 choice outcomes:** `r2-invite-one-game`, `r2-invite-delegate`, `r2-invite-open-time`, `r2-invite-unsent` are mutually exclusive narrative memories.
- **C2-26:** uses only the matching short callback; it does not imply the next group event already happened. If C2-58 was missed, the later game scene remains self-contained.
- **Latest Chapter Two inventory:** 48 sections; 36 screenplay-designated main-story units; approximately 46,299 scene-body words; 9 integrated legacy source sections and 3 genuinely optional/alternate sections. Preliminary explicit-choice estimate: 21,802 / 26,135 / 38,273 words (shortest / average / longest). Not a verified route or playtest; 5–6-hour target remains unmet.


## Current handoff override — 27 December 2026 (Meera freelance-work scene)

- **C2-59:** new mainline scene, Wednesday 24 June morning at the green path. Meera decides how to respond to a client who has expanded the agreed freelance scope. This is separate from the neighbourhood photo record and its consent rules; Candy does not make the professional decision for her.
- **Chapter Two inventory:** 49 scene sections; 37 screenplay-designated main-story units; approximately 47,281 scene-body words; 9 integrated legacy source sections and 3 genuinely optional/alternate sections.
- **Preliminary explicit-choice estimate:** shortest 22,162; average 26,610; longest 39,068 words (about 1h32m / 1h51m / 2h43m at 240 wpm). Still a diagnostic estimate, not a verified route or playtest. The 5–6-hour target remains unmet.
- **Next:** continue expanding distinct mainline character arcs without turning every interaction into the shared-space project.


## Current handoff override — 27 December 2026 (Meera cross-chapter continuity)

- **C2-59 → C4-04:** the June freelance-scope conversation now has a conditional callback in the later August assignment scene. Meera recalls learning to separate original scope from added requests.
- **Separate clients:** C4-04 is a new enquiry and a different client, not the continuation of the small June job. If C2-59 was missed, C4-04 does not invent a shared memory.
- **C2-17 / C2-59 schedule:** both are Wednesday-morning green-path scenes, one week apart (17 June and 24 June), not simultaneous events.


## Current handoff override — 27 December 2026 (Isha coursework scene)

- **C2-60:** new mainline scene, Saturday 27 June morning at the Shetty home. Isha works on her own visual-communication coursework, distinct from the neighbourhood notice in C2-22. Candy offers an observation but does not edit or approve the work. Kabir is not present; his schedule does not place him at home in this window.
- **Chapter Two inventory (current):** 51 scene sections; 39 screenplay-designated main-story units; 48,146 section words in the fresh boundary count; 9 integrated legacy source sections and 3 genuinely optional/alternate sections. This supersedes earlier 50/38/48,181 and 12-optional counts.
- **Preliminary explicit-choice estimate:** shortest 22,593; average 27,115; longest 39,788 words (about 1h34m / 1h53m / 2h46m at 240 wpm). The approved 5–6-hour target remains unmet.
- **Next:** continue developing distinct character progression, not padding or repeating the shared-space theme.


## Current handoff override — 27 December 2026 (Isha cross-chapter continuity)

- **C2-60 → C3-06 → C3-19:** one continuous college visual-communication project. C2-60 introduces Isha's personal page and first distance test; C3-06 tests the printed proof; C3-19 completes the usable version after group feedback.
- **C2-22:** remains a separate optional neighbourhood-notice design scene. It is not a prerequisite for the college project.
- **Agency:** Isha owns the design and group recommendation. Candy may offer observations but never becomes the editor or decision-maker.


## Current handoff override — 28 December 2026 (Chapter Four choice cadence)

- **Branch / PR:** `story/chapter-three-first-draft`, PR [#224](https://github.com/candy222006/the-neighbours-remaster/pull/224), still open/draft/unmerged at this update.
- **Change:** revised `docs/CHAPTER-4-SCRIPT.md`, scene C4-08 — “A room for one afternoon”. Removed its implied three-option dialogue list and replaced it with continuous conversation between Lakshmi, Ajji and Candy. Corrected an unsupported reference to Nandini's cooking-experiment ratings; the notebook is Lakshmi's.
- **Choice contract:** Chapter Four retains exactly three major player-facing story-choice moments as declared in its chapter map: C4-04, C4-17 and C4-19. C4-08 is not a fourth menu. No new flags or runtime behavior are proposed.
- **Audit:** appended the correction to `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`. Files changed in this task: `docs/CHAPTER-4-SCRIPT.md`, `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`, and this handoff.
- **Verification:** PR #224 exact-head workflow run #52164433321 passed on head `e8c72f1e98629aeb5f3717e16e493a4932228987` before this documentation-only commit. No claim is made about CI on the new commit until a new exact-head run completes. No runtime build, manual playthrough, Android-device test or APK is claimed.
- **Next step for Avi:** continue the chapter-by-chapter route/choice audit, beginning with Chapter Five: compare its declared choice map against every visible `CHOICE`/option block, remove unintended routine menus, and check that each of its mainline scenes advances a distinct character or campaign thread. Then proceed through Chapters Six and Seven and update this handoff again with the next concrete task. Environment-asset ownership remains Avi's responsibility; do not let this story audit erase the separate environment-asset inventory and production workstream.
- **Creative authority:** Candy is the project owner/final authority; Avi is creative director with creative control over the game's overall direction, story, world presentation and environment art. Mira owns feature/system implementation. Do not review Mira's systems before Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (Chapter Five choice-cadence audit)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged.
- **Audit:** compared the Chapter Five declared two-choice map with all explicit `**CHOICE**` markers in `docs/CHAPTER-5-SCRIPT.md`. Exactly two markers are present, matching C5-11 and C5-14. No change was needed. Both choices leave responsibility and decision authority with the residents; Candy's response does not create a permanent duty or rota.
- **Documentation:** appended the audit result to `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`. No runtime or screenplay text changed in this check.
- **Verification:** source-text inspection only. No tests/build/CI/playthrough/device/APK claim is made for this audit.
- **Next step for Avi:** audit Chapter Six's declared major-choice map against every explicit choice marker and any implied menu-like option lists. Preserve its quiet seasonal tone and the grandparents' independent authority over their outing. After that, audit Chapter Seven and then return to the whole-campaign route/accessibility and duration gap. Environment assets remain Avi-owned creative work and must be tracked as a separate production responsibility, not forgotten or reassigned.


## Current handoff override — 28 December 2026 (Chapter Six outing choice consolidation)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged.
- **Finding:** C6-12 was counted as one major choice in the chapter map, but the scene asked a second conditional question about where Candy spent the pause after joining. The actual attendance decision was only implied in the setup.
- **Change:** revised `docs/CHAPTER-6-SCRIPT.md` so C6-12 has one explicit combined attendance decision at the grandparents' home: join them or let them enjoy the outing together. The joined branch no longer has a second menu. The stay-home branch remains first-person and only includes details the grandparents later choose to share. Weather/comfort postponement remains a valid outcome without penalty.
- **Choice contract:** the chapter retains three major choice points: C6-07, C6-11 and C6-12. The change is screenplay-only; no runtime flags or behavior are claimed.
- **Documentation:** the correction is recorded in `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`.
- **Verification:** source-level editorial review only. No runtime tests/build/CI/playthrough/device/APK claim is made for this documentation update.
- **Next step for Avi:** audit Chapter Seven's declared choice map against its actual prompts and implied options, then perform a cross-chapter route/knowledge audit for Chapters Four–Seven. Preserve the open ending and avoid forced life decisions. After that, return to the mandatory-route duration gap and the separate environment-asset inventory/production workstream.


## Current handoff override — 28 December 2026 (Chapter Seven choice-cadence audit)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged.
- **Audit:** compared the four declared Chapter Seven choice moments with all explicit `**CHOICE**` markers in `docs/CHAPTER-7-SCRIPT.md`. Exactly four markers match C7-07, C7-12, C7-18 and C7-19. Other scene prompts are labelled flowing dialogue variations, not menus. No screenplay edit was needed for choice count.
- **Creative guardrail:** the open ending remains intact; no career, education, move-out, permanent-stay or romantic decision is forced on Candy.
- **Documentation:** appended the audit result to `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`. Source inspection only; no tests/build/CI/playthrough/device/APK claim is made.
- **Next step for Avi:** perform a cross-chapter route and knowledge audit across Chapters Four–Seven. Check that each mainline resolution has a normal-playthrough path, later callbacks only use knowledge actually acquired, and missed optional scenes do not become hidden prerequisites. Record concrete gaps and fix them in the master scripts before claiming the campaign route is consolidated. Environment-art production remains Avi-owned and must follow as a tracked workstream, not be silently dropped.


## Current handoff override — 28 December 2026 (cross-chapter audit, Chapters Four–Seven)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged.
- **Audit completed:** compared Chapters Four–Seven against the route/knowledge matrix, checking chronology windows, missed-scene recovery, cross-chapter references, actual character knowledge and declared major-choice cadence.
- **Concrete correction:** `docs/CHAPTER-7-SCRIPT.md`, C7-17 previously assumed a lasting square-layout change from the Chapter Five open-afternoon review. That was not valid across the full set of Chapter Two trial outcomes and the Chapter Five review's reversible-improvement versus keep-the-arrangement possibilities. C7-17 now reflects a retained change only when the actual prior outcome supports it; otherwise it describes the present square neutrally. Candy does not claim knowledge of a review he missed.
- **Other reviewed protections:** C4-12 recovers Meera's enquiry if C4-04 was missed; C4-19 keeps the Deepa/Kavitha exchange asynchronous; C5-01 preserves all four Chapter Two outcomes; C5-17 handles attended/missed aftermath; C5-20 limits review knowledge; C6-13/C6-16 handle outing occurrence/postponement and Candy's knowledge; C7-02/C7-03/C7-05 gate earlier project/photo/proof callbacks.
- **Documentation:** recorded the pass and correction in `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`.
- **Verification:** editorial/source-text inspection only. Chapters Three–Seven remain screenplay-only; no runtime tests, build, playthrough, Android-device test or APK claim is made.
- **Next step for Avi:** build a full-campaign route inventory and shortest coherent mainline path calculation. Reconcile Chapter One's existing runtime path, Chapter Two's implemented resolver and screenplay candidates, and Chapters Three–Seven's mandatory anchors/recovery branches. Count player-facing dialogue separately from stage directions and mutually exclusive branches. Identify exactly where the eight-hour route is short and which distinct character progression can deepen it without filler or promoting optional scenes. Record the calculated route and the next expansion target here. Environment-art production remains Avi-owned creative work and will receive its own tracked inventory/production pass after the route audit; do not treat this story pass as permission to review Mira's systems/features.


## Current handoff override — 28 December 2026 (C2-61 and Ananya project bridge)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged.
- **Mainline expansion:** added C2-61, “The town between showers,” Wednesday 17 June evening at Meera's home. It seeds her independent monsoon photo essay, separate from the shared-square record and C2-59 freelance decision. It contains no player-facing choice and does not make Candy the editor. C3-02 now conditionally recalls the working note only if Candy saw C2-61. Scene body: 1,272 words.
- **Ananya continuity:** C2-51 now establishes that Ananya will observe the client's room during a busier period before recommending a layout. C3-03 explicitly continues that same client-room project; if C2-51 was missed, C3-03 recovers the brief without false shared knowledge. C3-11 and C3-17 continue the client decision/handoff. This is separate from Ananya's shared-square layout scenes C2-19/C2-46.
- **Counts/docs:** Chapter Two screenplay inventory is approximately 48,146 scene-body words across 39 designated mainline units, plus 9 integrated legacy source sections and 3 genuinely optional/alternate sections. The previous 22,593 shortest explicit-choice estimate has not been recalculated after C2-61. Updated `docs/CAMPAIGN-ROUTE-INVENTORY.md`, `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md`, `docs/LONGFORM-NARRATIVE-CAMPAIGN.md`, `docs/NARRATIVE-ROUTE-ACCESSIBILITY-MATRIX.md`, and `docs/NARRATIVE-CONSOLIDATION-AUDIT.md`.
- **Runtime status:** no runtime scene key, resolver, schedule, flag, save data or tests were changed. C2-61 is screenplay-only and must be reconciled with the legacy optional C2-05 Meera event at the same Wednesday-evening home availability before runtime implementation.
- **Verification:** editorial/source-text review only. No CI/build/playthrough/device/APK claim is made for these screenplay/documentation commits.
- **Next step for Avi:** perform a fresh parser-based Chapter Two route calculation including C2-61, classifying the 39 mainline units by actual route accessibility and separating player-visible narration/dialogue from stage directions, author notes, conditional recovery and mutually exclusive responses. Then continue deepening the mainline where the shortest coherent route is still thin. Environment-art production remains Avi-owned and must be tracked as a separate workstream; do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (Chapter Two parser correction)

- **Correction:** the earlier 49,453-word Chapter Two mainline inventory was an additive estimate and is superseded. A fresh section-boundary parser counts **48,146 words across 39 designated mainline sections**, including C2-61. This includes mutually exclusive branches, stage directions, metadata and continuity notes; it is not a player-facing route count. The previous 22,593-word shortest explicit-choice estimate predates C2-61 and remains provisional.
- **Next step for Avi:** calculate a fresh Chapter Two shortest coherent route with the new C2-61 conditional scene, using the 39-unit classification and separating player-visible narration/dialogue from author notes, stage directions and exclusive responses. Then identify the next distinct mainline expansion rather than expanding scenes merely because they are short. Continue story-only; environment-art production remains Avi-owned and Mira's systems/features remain outside review until Candy authorizes it.


## Current handoff override — 28 December 2026 (provisional route estimate after C2-61)

- **Provisional Chapter Two route:** the earlier mechanical pass was 22,593 shortest / 27,115 average / 39,788 longest. Adding C2-61's full 1,272 section words gives 23,865 / 28,387 / 41,060 (about 1 h 39 min / 1 h 58 min / 2 h 51 min at 240 wpm). This is additive only, not a fresh parser run; the section includes continuity text and its conditional availability/missed-scene path still needs modelling.
- **Next step for Avi:** build and run a fresh Chapter Two route parser that isolates player-visible narration/dialogue, excludes author notes and continuity metadata, chooses one branch per explicit choice, and respects mutually exclusive outcomes, first-meeting recovery and the C2-61 Meera-introduction condition. Report shortest, representative and longest coherent routes separately. Then choose the next mainline expansion based on the actual thin point. Keep environment art on Avi's responsibility list; do not review Mira's feature/system work before Candy authorizes that phase.


## Current handoff override — 28 December 2026 (Chapter Two first-pass route and hidden-choice corrections)

- **Choice cadence:** Chapter Two retains seven major player-facing choices: C2-01, C2-12, C2-28, C2-43, C2-47, C2-58 and C2-60. C2-48/C2-37 no longer make Tara's rehearsal decision depend on Candy's unselected dialogue response; Tara independently brings both versions to rehearsal. C2-59 leaves Meera's freelance decision to Meera. C2-53 leaves Devika's work boundary to Devika. No extra menus or hidden player-choice flags are introduced.
- **First-pass route parser:** 24,405 shortest / 25,280 average / 27,799 longest section words (about 1 h 42 min / 1 h 45 min / 1 h 56 min at 240 wpm). It selects one option per seven choices, excludes non-prompt flowing variations, counts only C2-28 afternoon and uses C2-14's completed-C2-12 close. It still includes unresolved conditional/recovery text and stage directions; it is not a verified route or player-facing word count.
- **Next step for Avi:** refine the Chapter Two parser to model the conditional branches scene by scene: first-meeting recovery, C2-26's mutually exclusive Rohan callback, C2-28's outcome-specific close, C2-47's Meera/Isha callbacks, and all attended/missed paths. Report a true shortest coherent route separately from the current explicit-choice-only estimate. Then expand the most important mandatory arc where the route remains thin. Environment-art direction/production remains Avi-owned; do not review Mira's systems/features before Candy authorizes that phase.


## Current handoff override — 28 December 2026 (refined route count and next expansion)

- **PR / branch:** PR #224, `story/chapter-three-first-draft`, open/draft/unmerged. The exact-head workflow for the prior head `e2f9c46deedd368d31ea4264fdbc0136ada47796` completed successfully. New commits after that head require their own exact-head verification.
- **C2-28:** expanded the Sunday 28 June afternoon busy-view segment by 566 words. It adds a grounded noticeboard exchange and observations of the occupied bench, a child using the open patch and the route when two people pass. No new named character, major choice, permanent layout or Candy responsibility was added.
- **Refined route parser:** previous 24,405 / 25,280 / 27,799 figures are superseded due to parser errors with numbered choices and conditional sections. Current estimates across all 39 designated mainline units: **37,397 shortest / 37,770 representative / 38,140 longest** route-text words (about 2 h 36 min / 2 h 37 min / 2 h 39 min at 240 wpm). Method: one branch at each of seven major choices; one selected response per non-menu flowing-dialogue variation; prior-scene callback states applied; completed C2-12 and C2-14 path included; optional C2-04/C2-13/C2-41 and C2-28 morning segment excluded. Assumes all three core shared-space residents are introduced/available for C2-01/C2-12 and that all 39 designated mainline units are experienced. This is a screenplay route-text estimate, not runtime simulation or measured playtime; rendered narration is not perfectly separable from action-style prose.
- **Duration gap:** the approved Chapter Two minimum is 72,000 words. The shortest route-text estimate is still **34,603 words short**. The 5–6-hour target is not complete.
- **Next step for Avi:** deepen C2-36, “The day before the trial,” only where it can add a distinct Candy-perspective observation and emotional understanding without turning him into an organiser or repeating C2-29/C2-23/C2-28. Then audit the next thinnest mainline scenes and continue route expansion toward the 72,000-word minimum. Environment-art direction and production remain Avi-owned; do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** source-text/parser review and screenplay edit only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Latest Chapter Two route update — 28 December 2026

Two unbranched mainline additions increased the refined route baseline by 697 words: C2-36 gained a 301-word noticeboard encounter that keeps Candy an ordinary passer-by, and C2-48 gained a 396-word rehearsal-process beat that deepens Tara's distinction between listening alone and playing with the group. Current selected-branch route-text estimates are **38,094 shortest / 38,467 representative / 38,837 longest** (about **2 h 39 min / 2 h 40 min / 2 h 42 min** at 240 wpm). The full screenplay-section inventory is **49,388 words** across 39 designated mainline units, including all branches and author-facing text.

The 72,000-word Chapter Two minimum remains **33,906 words above the shortest estimate**. These are screenplay estimates, not runtime simulation or timed playthrough results. Continue meaningful mainline development; do not count optional content or add repetitive filler.


## Current handoff override — 28 December 2026 (C2-36 and C2-48 expansions)

- **Story edits:** C2-28 afternoon gained 566 words; C2-36 gained 301 words with a brief passer-by exchange about the temporary notice (Candy explains only what is written and does not become a spokesperson); C2-48 gained 396 words clarifying Tara's creative problem and why the transition must be heard with the group. These additions create no extra major choices, flags, named residents, duties or permanent decisions.
- **Current route estimate:** baseline 37,397 / 37,770 / 38,140 plus 697 unbranched words = **38,094 shortest / 38,467 representative / 38,837 longest** selected-branch route text (about 2 h 39 min / 2 h 40 min / 2 h 42 min at 240 wpm). Full-section inventory: **49,388 words** across 39 designated mainline units. The route count assumes the full 39-unit route and the documented introduction/callback states; it is not a runtime simulation or timed playthrough.
- **Duration gap:** shortest route-text estimate remains **33,906 words below** the 72,000-word minimum for Chapter Two. The 5–6-hour target is still unmet.
- **Next step for Avi:** deepen C2-23, “The rain changes the route,” by adding a distinct rainy-day perspective on how the square and approach are used, without turning a wet-surface observation into a technical diagnosis or repeating C2-29's shade observation, C2-36's notice encounter or C2-28's busy-hour review. Then continue through the remaining short mainline scenes where a genuine new observation or character consequence can be added. Environment-art direction and production remain Avi-owned; do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** screenplay and route-documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (C2-23 rainy-route addition)

- **C2-23:** added a 136-word exchange with an unnamed passer-by who asks whether the wet patch is deep. Candy does not guess or give a safety assessment; he says what he can and cannot see, and the passer-by chooses the wider approach. No repair diagnosis, report duty, named NPC or persistent flag is added.
- **Current route estimate:** after C2-28 (+566), C2-36 (+301), C2-48 (+396) and C2-23 (+136), selected-branch route text is **38,230 shortest / 38,603 representative / 38,973 longest** (about 2 h 39 min / 2 h 41 min / 2 h 42 min at 240 wpm). Full-section inventory: **49,524 words**. The shortest route-text estimate remains **33,770 words below** the 72,000-word minimum. This is not a runtime simulation or measured playthrough.
- **Next step for Avi:** deepen C2-29, “The edge of the shade,” only if a distinct observation or small interaction adds to Candy's understanding of brief pauses and non-seat uses of the square. Keep it distinct from C2-23's rain route, C2-36's notice exchange and C2-28's busy-hour review. Then continue the shortest mainline gaps without adding repeated observations or extra menus. Environment-art direction/production remains Avi-owned; do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** screenplay and route-documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (C2-29 shade observation)

- **C2-29:** added a 192-word quiet interaction in which two unnamed passers-by use the tree-side shade for brief pauses without taking the bench. It reinforces the distinct point that the square supports short pauses as well as sitting. No new named NPC, designated waiting area, relationship flag or permanent layout is created.
- **Current route estimate:** after C2-28 (+566), C2-36 (+301), C2-48 (+396), C2-23 (+136) and C2-29 (+192), selected-branch route text is **38,422 shortest / 38,795 representative / 39,165 longest** (about 2 h 40 min / 2 h 42 min / 2 h 43 min at 240 wpm). Full-section inventory: **49,716 words**. The shortest estimate remains **33,578 words below** the 72,000-word minimum. This is not a runtime simulation or measured playthrough.
- **Next step for Avi:** expand C2-25, “The message for people who are busy,” by deepening the human meaning of Kavitha and Sandeep's written availability note without repeating C2-45's conversation about their schedules or C2-43's agreement wording. Keep the note self-contained, do not invent a contact channel, and preserve the principle that absence is not consent. Then continue the mainline expansion where a distinct story consequence is missing. Environment-art direction/production remains Avi-owned; do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** screenplay and route-documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (Chapter Two route parser correction and story expansion)

- **Branch / PR:** `story/chapter-three-first-draft`, PR #224, open/draft/unmerged at last check. Exact-head CI must be refreshed before any merge claim.
- **Corrected content sweep:** 38,576 shortest / 38,760 representative / 38,832 longest words across all 39 designated mainline Chapter Two scene units (about 2 h 41 min / 2 h 42 min / 2 h 42 min at 240 wpm). This assumes all 39 scenes are attended, both C2-28 periods are visited, one branch is selected at each of seven major choices, one conditional callback path is used, and the full authored cast is present at C2-01/C2-12. It excludes writer-only flowing-dialogue variations, first-meeting recovery alternatives, author/continuity notes, optional C2-04/C2-13/C2-41 and integrated legacy source sections. **It is a full-attendance content sweep, not a mandatory/typical route or measured playtime.** Actual play can be shorter. The earlier 24,405 / 25,280 / 27,799 first-pass result was undercounted because the parser skipped later scene content after some variation blocks; it is superseded.
- **Choice/knowledge corrections:** seven major choices remain unchanged. C2-14 distinguishes not completing C2-12 from missing the entire shared-space thread. Meera recovery: C2-17 → C2-28 reuse → C2-47 final fallback. Rohan: C2-58 intro → C2-26 reuse and one invitation callback. Tara: C2-48 intro → C2-37 reuse and one rehearsal recap. Isha: C2-49 intro → C2-60 reuse; C2-22 callback requires an actual conversation, not notice-only attendance. C2-47 selects one consent recap and one Isha callback; C2-21 selects one C2-44 callback. C2-28 has one selected outcome matching the four actual options.
- **Recent mainline writing:** expanded C2-26's shared game activity, C2-48's rehearsal reasoning, C2-45's Kavitha/Sandeep routines, C2-57's family call, C2-59's Meera work boundary and C2-60's Isha design test. No new major choice menus were added.
- **Target status:** Chapter Two's documented 5–6-hour content target remains unmet by approximately 33,400–47,800 words. Do not pad with repeated square discussions, promote duplicate optional material or present the full-attendance sweep as a guaranteed playthrough.
- **Next step for Avi:** deepen Meera's independent photo-essay progression from C2-61, then extend Ananya's client-room progression without conflating it with her shared-square design work. Continue the family and younger-resident arcs only where a distinct character decision or consequence is missing. Re-run the same parser after each meaningful batch. Avi remains creative director and owns environment-art direction/production; the repo's production gate for environment art still applies. Do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (C2-25 note and C2-57 family depth)

- **C2-25:** the noticeboard scene now reproduces Kavitha and Sandeep's short availability note verbatim in the story, making it independently understandable without inventing a contact channel or new meeting.
- **C2-57:** added 575 words showing Nandini's independent room-corner/course exploration and Amma's own evening walk and neighbourly friendship. Nandini owns her design decision; Candy is not asked to design or motivate her. Amma's walk is a personal moment, not a new obligation or scheduled recurring flag.
- **Current route estimate:** after C2-28 (+566), C2-36 (+301), C2-48 (+396), C2-23 (+136), C2-29 (+192), C2-25 (+44) and C2-57 (+575), selected-branch route text is **39,041 shortest / 39,414 representative / 39,784 longest** (about 2 h 46 min / 2 h 44 min / 2 h 46 min at 240 wpm). Full-section inventory: **50,335 words**. The shortest estimate remains **32,959 words below** the 72,000-word minimum. This is not a runtime simulation or measured playthrough.
- **Next step for Avi:** deepen C2-60, “A page that belongs to her,” by making Isha's design problem and her own decision-making more legible while preserving the boundary that Candy is a sounding board, not her editor. Keep it distinct from C2-22's optional neighbourhood noticeboard exercise; Isha's college coursework must remain hers and should continue into C3-06/C3-19. Then continue the route's remaining character-arc gaps. Environment-art direction/production remains Avi-owned; do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** screenplay and route-documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (C2-60 design-process expansion)

- **C2-60:** added 222 words showing Isha's own thumbnail/doorway design tests, separating visual hierarchy from legibility. Removed the implied second question asking Candy to choose which version to remember; the scene keeps its one declared major choice. Isha owns the coursework and final design; Candy is a sounding board, not her editor.
- **Current route estimate:** after C2-28 (+566), C2-36 (+301), C2-48 (+396), C2-23 (+136), C2-29 (+192), C2-25 (+44), C2-57 (+575) and C2-60 (+222), selected-branch route text is **39,333 shortest / 39,657 representative / 40,012 longest** (about 2 h 44 min / 2 h 45 min / 2 h 47 min at 240 wpm). Full-section inventory: **50,571 words**. The shortest estimate remains **32,667 words below** the 72,000-word minimum. This is not a runtime simulation or measured playthrough.
- **Next step for Avi:** deepen C2-59, “The work she hasn't agreed to,” by showing Meera's professional boundary and independent creative life with more specificity, without repeating C2-61's personal monsoon essay or the shared-space photo record. Keep the client's identity, fee and future contract unspecified; Meera decides for herself and Candy does not become her business adviser.
- **Environment / feature boundary:** environment-art direction and production remain Avi-owned, but the repository's uploaded-art hold still applies until Candy explicitly lifts it. Do not inspect or generate uploaded character art while that hold remains. Do not review Mira's feature/system work until Candy explicitly authorizes that phase.
- **Verification:** screenplay and route-documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (latest Chapter Two expansion)

- **Current content sweep:** 40,045 shortest / 40,229 representative / 40,301 longest words across all 39 designated mainline units (about 2 h 47 min / 2 h 48 min / 2 h 48 min at 240 wpm). Full-attendance content sweep only: all scenes attended, both C2-28 periods, one branch per seven major choices, one applicable callback per state, full authored cast at C2-01/C2-12. Excludes writer-only flowing variations, first-meeting recovery alternatives, author/continuity notes, optional C2-04/C2-13/C2-41 and integrated legacy material. Not a mandatory/typical route or measured playtime. This supersedes 38,576 / 38,760 / 38,832.
- **Recent story expansions:** C2-19 Ananya's lived-in family home; C2-26 Rohan/Candy cooperative game; C2-45 Kavitha/Sandeep work/family rhythms; C2-48 Tara's musical reasoning; C2-51 Ananya's sample/light evaluation; C2-57 family call; C2-59 Meera's work boundary; C2-60 Isha's design test; C2-61 Meera's first photo-essay sequence. No new major choice menus.
- **Target status:** Chapter Two remains approximately 31,955–46,099 words short of its documented 5–6-hour content target. Continue meaningful expansion; no padding or repeated square debates.
- **Next step for Avi:** expand C2-53 Devika's work-boundary arc and C2-42 Deepa's plant/routine arc only where a distinct personal consequence can be added; then recalculate with the same parser. After those, reassess remaining Chapter Two arcs and route accessibility. Environment-art direction/production remains Avi-owned, subject to the repo's current production gate. Do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (C2-53 outcome alignment)

- **C2-53:** corrected four non-menu dialogue variations so all lead to Devika's independent decision to acknowledge the client's message and review the actual question tomorrow. The variations no longer create conflicting outcomes; Candy's response changes tone only.
- **C2-42:** reviewed. Deepa's school-folder perspective and plant-care boundary already provide a distinct personal consequence; no extra expansion was added because further shade/plant discussion would repeat the square thread.
- **Current route estimate:** the C2-53 variation correction adds five net manuscript words. Selected-branch route text is **39,333 shortest / 39,657 representative / 40,012 longest** (about 2 h 44 min / 2 h 45 min / 2 h 47 min at 240 wpm). Full-section inventory: **50,571 words**. The shortest estimate remains **32,667 words below** the 72,000-word minimum. This is not a runtime simulation or measured playthrough.
- **Next step for Avi:** deepen C2-59, “The work she hasn't agreed to,” only where it can add a distinct professional or personal consequence. Keep it separate from C2-61's monsoon photo essay and the shared-square photography. Meera owns the decision; Candy is not her business adviser. Then continue route expansion through remaining mainline character arcs. Environment-art direction/production remains Avi-owned, subject to the repository's uploaded-art hold. Do not review Mira's systems/features until Candy explicitly authorizes that phase.
- **Verification:** screenplay and documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (C2-59 review and next target)

- **C2-53:** its four writer-only dialogue variations now converge on Devika's independent action: she acknowledges the message and reviews the substantive question tomorrow. Candy's response changes tone only.
- **C2-42:** reviewed and left unchanged; Deepa's school-work perspective and plant-care boundary already have a distinct consequence, and further expansion would repeat the square's shade/plant discussion.
- **C2-59:** reviewed and left unchanged for now. Meera's professional boundary, unchanged original delivery, separate scope for extra work and return to her own personal photography are already clear. This remains distinct from the shared-space photo record and C2-61's monsoon essay. Do not inflate it with another restatement of the same boundary.
- **Current route estimate:** 39,333 shortest / 39,657 representative / 40,012 longest selected-branch route-text words (about 2 h 44 min / 2 h 45 min / 2 h 47 min at 240 wpm). Full-section inventory: 50,571 words. The shortest estimate remains 32,667 words below the 72,000-word Chapter Two minimum. This is a screenplay estimate, not a runtime simulation or timed playthrough.
- **Next step for Avi:** audit C2-54, “The last tray isn't the last batch,” for whether Kavya's decision to make a smaller second batch is independently legible even if Candy does not ask about it. If the outcome currently depends on an optional conversational prompt, make the decision visible without adding a player menu or making Candy responsible for bakery operations. Then continue with the next mainline character arc that has a genuine missing consequence.
- **Environment / feature boundary:** environment-art direction and production remain Avi-owned, subject to the repository's uploaded-art hold. Do not inspect or generate uploaded character art while that hold remains. Do not review Mira's systems/features until Candy explicitly authorizes that phase.
- **Verification:** narrative review and documentation only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (selected-path parser and prologue priority)

- **Current Chapter Two parser:** 40,710 shortest / 41,016 representative / 41,252 longest words (about 2 h 50 min / 2 h 51 min / 2 h 52 min at 240 wpm). The parser selects one response from each of 28 `FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT` blocks, one branch at each of seven major choices, and one attended callback per state. It includes all 39 designated mainline units, C2-28 afternoon only; excludes first-meeting recovery alternatives, author/continuity notes, everyday-activity outcomes, optional C2-04/C2-13/C2-41 and integrated legacy material.
- **Caveat:** this is a full scheduled-mainline selected-path estimate, not a guaranteed/typical route or measured playtime. It assumes all 39 scenes are attended and full cast availability at C2-01/C2-12. It supersedes the 40,045 alternative count and older 39,333/39,657/40,012 baseline. Chapter Two's 5–6-hour normal-playthrough target remains at least 31,290–45,148 words away; missed scenes increase the gap.
- **Recent expansions:** C2-19, C2-26, C2-45, C2-48, C2-51, C2-57, C2-59, C2-60 and C2-61. No new major choice menus. C2-53 and C2-42 were reviewed; their current content is already distinct and should not be padded.
- **Next step for Avi:** audit and revise `docs/PROLOGUE-INTRO-AUDIT.md` and the Chapter One opening so the reason Candy came to his grandparents' home is specific, clear and emotionally grounded before the first major conversation. Preserve Candy's agency and the family's own lives; do not default to a generic “needs a break” explanation without support from the established canon. Then return to Chapter Two mainline expansion. Avi remains creative director and owns environment-art direction/production, subject to the repo's current production gate. Do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (C2-54 and C2-55)

- **C2-54:** Kavya's smaller-second-batch decision is now explicit in the mainline scene, independent of whether Candy asks an optional follow-up. It remains her business decision, based on afternoon demand and avoiding waste; Candy's purchase does not determine it.
- **C2-55:** corrected Ajja's continuity note to his Monday/Wednesday/Friday afternoon lake-walk routine, with Sunday when the week allows. The Friday-afternoon scene now matches the established routine.
- **Current route estimate:** the C2-54 change adds 60 words to the shortest path and 16 to representative/longer paths. Selected-branch route text is **39,333 shortest / 39,657 representative / 40,012 longest** (about 2 h 44 min / 2 h 45 min / 2 h 47 min at 240 wpm). Full-section inventory: **50,571 words**. The shortest estimate remains **32,667 words below** the 72,000-word minimum. This is not a runtime simulation or timed playthrough.
- **Next step for Avi:** reconcile the five unintegrated Chapter Two candidates C2-M01 through C2-M05 in `docs/CAMPAIGN-MAINLINE-EXPANSION-DRAFT.md` against the current master script and schedule. Reject or hold duplicate/ineligible material rather than stacking it: C2-M01 has a five-resident cast with no confirmed shared window; C2-M02/M03 overlap the existing square-use and busy-hour scenes; C2-M04 risks creating an unapproved contact channel and overlaps C2-22; C2-M05 introduces a new exception process that needs a distinct, schedule-valid trigger. Record which material is genuinely worth adapting before adding any new scene.
- **Environment / feature boundary:** environment-art direction and production remain Avi-owned, subject to the repository's uploaded-art hold. Do not inspect or generate uploaded character art while that hold remains. Do not review Mira's systems/features until Candy explicitly authorizes that phase.
- **Verification:** screenplay and documentation edits only. No runtime integration, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (Chapter One prologue draft)

- **Completed:** drafted P01–P04 in `docs/CHAPTER-1-SCRIPT.md`. The reason for the stay is now explicit and canon-safe: the grandparents invited Candy to stay for several weeks, he accepted willingly, and Amma/Nandini support it. The opening motivation anchor records one of three lenses (unhurried time with grandparents, seeing the neighbourhood as it is now, or a different everyday rhythm); it is not a fifth major choice or a route gate.
- **Arrival revision:** rewrote M01–M05 to carry the longer-stay context, give Ajja/Ajji specific family familiarity, prepare the room for an extended stay, and remove low-information arrival/greeting/coffee/town-question menus. The four central Chapter One choices remain unchanged.
- **Runtime boundary:** no runtime code, scene keys, flags, save data or tests changed. The executable story still starts at `arrival`. `stay_motivation` is a screenplay placeholder only. Do not claim the prologue is playable.
- **Next step for Avi:** audit the new prologue and Monday opening against the Chapter One Sunday reflection and Chapter Two callbacks. Ensure the motivation is acknowledged once, naturally, with no hidden branch or repetitive callback; check that no later scene assumes the player selected one motivation. Then continue the campaign's mainline expansion and route-length work. Keep dialogue polish and Kannada proofreading deferred until the stories are stitched. Environment art remains Avi-owned under the current production gate; do not review Mira's systems/features before Candy authorizes that phase.


## Current handoff override — 28 December 2026 (prologue continuity audit complete)

- **Prologue continuity:** P02's `stay_motivation` is acknowledged once at M02 gate. Chapter One U04/U05 and Chapters Two–Seven do not assume or repeat it. It is a framing memory only, not a route gate or personality label. P04 ends before the residential turn; M01 shows the turn once.
- **Next step for Avi:** return to Chapter Two mainline expansion. Prioritize genuine missing character progression, not length padding; C2-53 and C2-42 were reviewed and should remain unchanged. Re-run the selected-path parser after each meaningful batch and keep the 5–6-hour normal-playthrough target visible. The Chapter One prologue remains screenplay-only; runtime reconciliation and dialogue polish stay deferred until the campaign is stitched.
- **Creative responsibilities:** Avi remains creative director and owns environment-art direction/production under the repository's current production gate. Do not review Mira's systems/features until Candy explicitly authorizes that phase.


## Current handoff override — 28 December 2026 (companion-scene disposition)

- **Chapter Two companion review:** C2-N01 duplicates the existing Ananya/Devika wording arc; C2-N02 is not schedule-grounded; C2-N03 is a useful but optional Kiran/Rohan path encounter with no verified shared availability window; C2-N04 is a Week Three follow-up to C2-20; C2-N05 is a small household preference without a new mainline consequence. All remain optional source material. Do not promote them merely to inflate duration.
- **Next step for Avi:** continue Chapter Two mainline expansion only where a distinct character decision, relationship shift or consequence is missing. Preserve the 5–6-hour normal-playthrough target and keep the route parser current. The Chapter One prologue screenplay and its one-time motivation callback are drafted and audited; runtime remains unchanged. Dialogue polish remains deferred until campaign stitching.


## Current handoff override — 28 December 2026 (Chapter One prologue drafted)

- **Prologue screenplay:** P01–P03 are now written into docs/CHAPTER-1-SCRIPT.md; P04 hands off to existing M01. P01 establishes the agreed several-week invitation from Ajja/Ajji, Candy's willing acceptance and the absence of any crisis or care-taking premise. One motivation choice (grandparents / neighbourhood / different everyday rhythm) is central story choice #1 of the four-choice Chapter One target. P02 is a flowing Amma/Nandini family exchange with no menu; P03 is a calm departure with no menu.
- **Payoff:** M02 gate callback and U04 first-week close each acknowledge the P01 motivation with one short line. The motivation is a memory lens only, not a relationship score or route gate.
- **Runtime boundary:** src/story/chapter-1.ts remains unchanged and still begins at arrival. The screenplay's stay_motivation marker is not a runtime flag. No runtime keys, progression, save data, tests, build or playthrough changes are claimed. The prologue is not playable yet.
- **Choice cadence:** Chapter One's four central story choices are now prologue motivation, Saturday contribution, Saturday support response and Sunday closing reflection. Friday/Saturday gathering participation and Sunday family/solo/home remain activity/social decisions, not extra major dialogue choices.
- **Next step for Avi:** perform a narrow cross-chapter knowledge/continuity check for the new P01 motivation: verify the M02 and U04 callbacks are consistent with the three motivation routes, do not imply experiences Candy has not had, and do not add a second motivation menu. Then continue stitching the remaining chapter stories. Full dialogue voice polish and Kannada proofreading remain deferred until the campaign is stitched. Environment-art direction/production remains Avi-owned, subject to the uploaded-art hold; do not review Mira's systems/features until Candy explicitly authorizes that phase.
- **Verification:** screenplay/documentation edits only. No runtime implementation, tests, build, playthrough, device or APK claim is made.


## Current handoff override — 28 December 2026 (C2-44 professional-boundary refinement)

- **Completed:** C2-44 in `docs/CHAPTER-2-SCRIPT.md` now shows Kiran replying to a client who asks for a remote assurance from a photograph. He removes speculative wording and sends a careful answer distinguishing what is visible from what requires inspection. Removed a repeated explanatory sentence. This reinforces, rather than duplicates, the later C2-21 application.
- **Boundaries:** no new choice, flag, client identity, appointment, inspection, repair, promise or runtime change. Documentation/screenplay only. Selected-path parser was not rerun; do not update the prior route estimate from this edit alone.
- **Next step for Avi:** continue Chapter Two mainline expansion by checking whether Ananya's independent interior-design client arc has a meaningful follow-through after C2-51's daylight sample comparison. Only add a follow-up if a distinct client decision can be shown without inventing a named client, schedule presence or outcome. Otherwise choose the next genuine character progression gap. Keep route-duration math separate from raw scene inventory. Environment-art direction/production remains Avi-owned under the current asset hold/production gate; do not review Mira's systems/features until Candy explicitly authorizes that phase.
- **Verification:** PR #224 remains open and unmerged at the last check; exact-head CI passed before this commit, but must be refreshed for the new head. No build, playthrough, device or APK claim.


## Current handoff override — 28 December 2026 (Ananya follow-through and C1 choice-count reconciliation)

- **Ananya arc audit:** no additional Chapter Two scene is needed after C2-51. Its client-room thread already continues in C3-03, reaches a meaningful framing choice in C3-11 and completes the practical handoff in C3-17. C3-03 includes a missed-C2-51 recap. A new C2 follow-up would duplicate or prematurely resolve the next chapter's progression.
- **Chapter One choice count:** prologue motivation is central story choice 1 of the four-choice editorial target; the remaining three are Saturday contribution, Saturday support response and Sunday closing reflection. It is not a fifth choice. Earlier handoff phrasing that said the four existing choices remained unchanged was imprecise; the narrative audit now records the resolved interpretation.
- **Next step for Avi:** continue Chapter Two mainline expansion by finding another real character or Candy progression gap, not by adding a redundant Ananya scene. Keep the 72,000-word minimum as a selected-route target, not an aggregate file target; don't claim the route parser has been rerun after the C2-44 addition. Environment art remains Avi-owned under the current production gate; do not review Mira's systems/features until Candy authorizes that phase.


## Current handoff override — 28 December 2026 (Mira Phase 1 home/navigation integration candidate)

- **Story phase:** paused at Candy's instruction to review Mira's work.
- **Merged:** PR #256 (seven-room grandparents' home) merged to main as `52dce6f92dbd75f24c3495c99b6ab5daaa1534a0`; exact-head Verify run #52126462129 passed.
- **Merged:** Avi's story PR #224 merged to main as `ed99dbcc33578974e9b68f17c48e04a4066906b7`; exact-head Verify run #52179283086 passed. This is screenplay/documentation integration, not runtime implementation of every drafted scene.
- **Mira review:** PR #267 was reviewed at head `95934cc3571b01e685034541434ee0e4679a611e`. Its scope covers shared room-navigation resolution, guest/family access checks, resident-presence and named-resident requirements, save/restore of active home visits, daily action limits, visit numbering and lifecycle cleanup. No blocking design defect was identified in the source review. It was not merged directly because it had been stacked on #256 and had no exact-head CI; after retargeting it to main, GitHub reported a dirty merge state because #256 had been squash-merged.
- **Integration candidate:** branch `integration/mira-home-navigation-mainline`, created from main after #224/#256 integration. The 14 source/test files from #267 were transplanted onto current main without copying the old stacked base history. This candidate now needs exact-head CI and conflict/status verification before any merge.
- **Next step:** open a main-based PR from `integration/mira-home-navigation-mainline`, inspect its exact diff, run Verify, fix any failures, then merge only if the exact head is green and GitHub reports clean/mergeable. Do not claim manual playthrough, Android-device test or APK.
- **Creative scope:** Mira owns feature implementation; Avi retains creative direction. Environment-art production remains Avi-owned but is not part of this systems PR. No Mira features beyond the authorised review were assessed.


### Phase 1 mainline integration candidate — 28 December 2026

- Opened PR #268 from `integration/mira-home-navigation-mainline` to `main`: https://github.com/candy222006/the-neighbours-remaster/pull/268
- Exact head: `497a41e67c7a207f802f45e6f7cb313e0b99f0c8`; based on main `ed99dbcc33578974e9b68f17c48e04a4066906b7`; 12 changed files (11 implementation/test files plus this handoff).
- GitHub Actions Verify run #52180714573 is running on this exact head. At the latest check, story/relationship validation was in progress; type-check/build had not started.
- The original stacked PR #267 was closed as superseded, with a link to #268. Its source branch remains available.
- **Next step:** wait for exact-head Verify; inspect any failure and fix it on this candidate. Merge only if the exact head passes and the PR is clean/mergeable. No playthrough/device/APK claim.


## Current handoff override — 28 December 2026 (C2-01/C2-12 knowledge continuity)

- **Verification before this batch:** PR #283's exact head `53940add75509f205b05d01dc9a0df26c8a2ca85` passed Verify game run #52278741972 (run #2537). The PR remains open, draft and unmerged.
- **Completed:** the C2-12 callback now carries forward Candy's C2-01 choice only when an eligible resident was present and actually heard him. If C2-01 was Candy-only or missed, the later trial and residents' notes are independent resident developments; Candy cannot treat them as a response to his private choice. The screenplay, route/knowledge matrix, narrative consolidation audit and campaign route inventory are aligned. No choice, route outcome, flag, NPC, schedule, runtime behavior or player responsibility was added or changed.
- **Current branch:** `avi/chapter-two-mainline-expansion-1`; the four narrative-document commits in this batch end at `67ea357f74a9afb6e1e12630c76d9036bde19c58`. The handoff update itself will create the next head; refresh exact-head Verify before claiming this batch green.
- **Next step:** continue the Chapter Two-only scene-by-scene knowledge, schedule and route-continuity audit. Keep the seven major choices unchanged, do not promote optional scenes, and do not publish a current route count until an independent parser and editorial route read are complete. Do not start Chapter Three or review Mira-owned systems/features during this phase.
- **Verification boundary:** this batch changes screenplay and narrative documentation only. No runtime implementation, playthrough, device test, build or APK claim is made.


## Current handoff override — 28 December 2026 (C2-12 follow-through and schedule audit)

- **C2-01 → C2-12 knowledge boundary:** the C2-12 scene now carries forward Candy's C2-01 choice only when an eligible resident was present and actually heard him. A Candy-only or missed C2-01 leaves the later trial and notes as independent resident developments. The screenplay, route/knowledge matrix, consolidation audit and campaign route inventory are aligned.
- **Optional collision:** the optional C2-07 / `c2-kabir-bridge` Saturday-afternoon Shetty-home callback overlaps the C2-12 mainline square review on Saturday 27 June afternoon. C2-12 keeps the period; C2-07 remains missable and cannot suppress the mainline trial. No alternative slot is asserted without schedule verification.
- **Scope:** no new choice, route outcome, flag, NPC, location, schedule, system, runtime behavior or Candy responsibility. Chapter Two remains the only active chapter; no Chapter Three work or Mira-system review.
- **Branch:** `avi/chapter-two-mainline-expansion-1`. The preceding screenplay/matrix/audit/inventory updates were committed through `836a40fb462d057b3a646c1469984d4f00fa15aa`; this handoff update creates the next head. Refresh exact-head Verify before claiming the batch green.
- **Next step:** continue the Chapter Two route/knowledge audit and keep current route-length figures unclaimed until an independent parser and editorial route read are complete.


## Current handoff override — 28 December 2026 (Chapter Two resident-arc expansion)

- **Branch:** `avi/chapter-two-mainline-expansion-1`; PR #283 remains open, draft and unmerged.
- **Narrative batch:** expanded three existing mainline scenes in `docs/CHAPTER-2-SCRIPT.md`: C2-21 (Kiran's professional boundary, the limits of visual evidence and why an informal favour must not become an assumed repair promise), C2-48 (Tara's rehearsal collaboration and the difference between collecting preferences and testing a shared musical question), and C2-54 (Kavya's bakery judgement about customer interest, batch timing, quality and promises).
- **Content discipline:** the additions deepen each resident's existing arc and give each scene a distinct dramatic turn. They do not add a named NPC, location, scene slot, schedule, player choice, relationship flag, job, task, gameplay system or Candy responsibility. No optional scene is promoted.
- **Route count:** no new selected-path total is claimed. The earlier route-count entry remains withdrawn; the next total must come from an independent parser of the current screenplay and a full ordered editorial route read. The approved 72,000–86,400 player-facing-word target remains unmet until proven otherwise.
- **Latest screenplay commit:** `6145b580e69c4f7923e9ceefad8524cf71affd7d`. This handoff update will create a newer head; refresh exact-head Verify before claiming the batch green.
- **Scope:** Chapter Two only. No Chapter Three work, no Mira-system review or coordination, and no runtime/playthrough/device/APK claim.


## Current handoff override — 28 December 2026 (Chapter Two resident and town-life expansion)

- **Branch / PR:** `avi/chapter-two-mainline-expansion-1`; PR #283 remains open and draft. Do not merge while Chapter Two is incomplete.
- **Narrative additions:** expanded existing mainline scenes C2-21, C2-48 and C2-54. Kiran's scene now develops his own professional judgement about visible evidence, scope and the danger of informal promises; Tara's scene distinguishes collecting individual preferences from testing a shared musical question; Kavya's scene gives the bakery decision a customer follow-through and a clearer account of her standards around timing and promises.
- **Further additions:** C2-25 now shows an unnamed passer-by reading the notice and understanding what is temporary and still undecided, without Candy becoming a coordinator or inventing a contact route. C2-42 deepens Deepa's perspective through the classroom drawings, while preserving the distinction between a child's individual expression and a collective view of the square.
- **Scope discipline:** all five additions deepen existing arcs and existing scene slots. No new NPC, location, schedule, choice, relationship flag, system, job, task or Candy responsibility. No optional encounter was promoted.
- **Route length:** still no current selected-path count. The previous differential estimate remains withdrawn. The 72,000–86,400 player-facing-word target remains unmet until a fresh independent parser and ordered editorial route read establish otherwise. Do not use raw screenplay totals or optional content as a substitute.
- **Latest screenplay commit:** `a8bacc65d4610f6f7925990aa5fcaa1ac470e4f7`. Refresh exact-head Verify after this handoff update; no earlier passing check is substituted.
- **Scope:** Chapter Two only. No Chapter Three work, no Mira-system review or coordination, and no runtime, playthrough, Android-device or APK claim.


## Current handoff override — 28 December 2026 (Chapter Two family, craft and work-arc expansion)

- **Branch / PR:** `avi/chapter-two-mainline-expansion-1`; PR #283 remains open and draft. Do not merge while Chapter Two is incomplete.
- **New narrative expansion:** C2-32 now gives Ajja and Ajji a longer, specific exchange about two different memories of a shared journey and how they accommodate different preferences without forcing agreement. C2-57 deepens the family call: Candy can say he misses home without treating that as a reason to end the stay; Amma and Nandini retain their independent lives and plans. C2-56 expands Ravi's shopkeeper perspective on stock uncertainty, customer familiarity and the limits of what he assumes about a family.
- **Additional work-arc expansion:** C2-49 develops Isha's understanding of visual hierarchy and how page design can falsely imply certainty. C2-51 deepens Ananya's client diagnosis beyond colour samples into the room's actual use. C2-59 gives Meera a fuller distinction between commissioned freelance work and her personal photography. C2-23 adds a short final weather observation without diagnosing a fault or creating a repair task.
- **Scope discipline:** all additions deepen existing scenes and arcs. No new named NPC, location, schedule, player choice, relationship flag, job, task, gameplay system or Candy responsibility. No optional encounter was promoted.
- **Length accounting:** the screenplay's raw Unicode-aware word count is now approximately 74,359. This is not a selected-route count. A section-level count excluding the two optional sections C2-41 and C2-63 is approximately 57,484, but it still includes author notes, continuity text, alternate choice outcomes and the C2-28 morning segment; it is not player-facing length. The approved 72,000–86,400 player-facing-word target is therefore not demonstrated and remains unmet until the route parser and editorial read establish the true selected path.
- **Latest screenplay commit:** `cd254ad1a0e3760a0bd4e758f4e81f3d2a757f2b`. Refresh exact-head Verify after this handoff update; do not reuse earlier passing checks.
- **Scope:** Chapter Two only. No Chapter Three work, no Mira-system review or coordination, and no runtime/playthrough/device/APK claim.


## Chapter Two work update — 28 December 2026 (Kavitha/Sandeep and Kabir)

- Expanded C2-45 with a further 653 words on Kavitha's lesson preparation and Sandeep's work judgement, using their distinct approaches to uncertainty and a small domestic exchange to deepen their established relationship.
- Expanded C2-20 with a further 458 words on Kabir's deliberate choice to leave one part of his model open-ended. Kiran continues to ask questions rather than taking ownership of the model.
- No new NPCs, locations, schedules, player choices, relationship flags, tasks, systems or Candy responsibilities were added. The seven major Chapter Two choices and all route boundaries remain unchanged.
- Latest screenplay commit: `42304dfd23da74ebec2bceb35472a49da206527f`.
- Exact-head Verify game #2564 was queued for `42304dfd...` when this update was recorded. Do not claim it passed until the run completes. Verify #2561 on the immediately preceding screenplay commit `52023d0270aef693c94db375e2d552d346ff6f91` was still in progress.
- The selected player-route count remains unverified. Do not quote the raw screenplay total or older 39k–51k estimates as a current route count. The parser must account for the 40 required entries, seven major choices, mutually exclusive callbacks, presence-gated C2-01/C2-12 dialogue, the C2-28 afternoon segment only, and all author/continuity exclusions.

- Additional C2-24 expansion: 239 words showing the unnamed children adapting their own game around the square's shared use. It does not give a child authority over the residents' decision or add a named NPC, task, flag or schedule.
- Latest screenplay commit after that addition: `c2acfb695ef2be063bca64cd836db1339f601bec`. Verify #2564 passed on the immediately preceding screenplay commit `42304dfd23da74ebec2bceb35472a49da206527f`; exact-head verification for `c2acfb69...` is pending.

- Additional C2-61 expansion: 499 words deepen Meera's independent photo-essay process. The new beat distinguishes a sequence built around a shared feeling from a false chronological account, and lets Candy offer one modest observation without taking over her editorial choices.
- No new NPCs, locations, schedules, choices, flags, tasks, systems or Candy responsibilities were added. Latest screenplay commit: `66f03b1e50cd03843cf2f50ae0234e411a642e24`; exact-head Verify has not yet appeared for this commit. The previous exact screenplay head `c2acfb695ef2be063bca64cd836db1339f601bec` had Verify #2570 in progress at the time of this note.

## Chapter Two story expansion and route-counter work — 28 December 2026

- Added **1,821 words** across eight existing mainline scenes: C2-17 (Meera's photographic craft), C2-29 (Candy's quiet first-week pause), C2-36 (the lived experience of using the temporary layout), C2-47 (Meera's private/public image boundary), C2-52 (Nikhil's attentive but non-intrusive hospitality), C2-53 (Devika's professional judgement), C2-58 (Rohan and Candy's friendship conversation), and C2-60 (Isha's independent design voice).
- These are scene-body additions, not new scenes or route branches. No new NPCs, locations, schedules, major choices, flags, tasks, systems, jobs, or Candy responsibilities.
- Added `scripts/count-chapter-two-route.mjs` and `tests/chapter-two-route-count.test.mjs`. The counter models all 40 required screenplay entries, one selected branch at each of the seven major choices, paired outcomes/callbacks, the C2-28 afternoon segment only, and full-cast attendance at C2-01/C2-12. It reports both states for Isha's C2-22 callback. Optional C2-41/C2-63 and first-meeting recovery paths are excluded.
- Do not publish a new route-length number until the parser test passes and its output has been independently checked. The 72,000–86,400 player-facing-word target remains unverified and is not yet met.
- Latest screenplay commit: `0c05c1ccd63a4772b48a94594f69d62992a54ae9`; parser/test commits followed, with latest branch head `a4e615b962768d6c1546ab4d6e9a6b6f94ac63ee`. Exact-head Verify #2595 was queued when this note was written; no pass is claimed yet.
- PR #283 remains open, draft and unmerged.

- Further C2-37 expansion: **170 words** give Tara a clearer moment of accepting a collaborative arrangement without treating another player's suggestion as a defeat. Cumulative additions in this active pass are now **1,991 words across nine existing scenes** (C2-17, C2-29, C2-36, C2-37, C2-47, C2-52, C2-53, C2-58 and C2-60).
- The route-counter test passed on commit `3e29f70ec84ba614a279ba282cc0187d66d759c7` (Verify #2600). The next exact-head Verify #2601 is running on screenplay commit `12c303c800b8d5a77a501db403380bc5acf2dbd3`; do not claim that latest run passed yet. The parser's last confirmed output before the C2-37 addition was 54,001 / 54,039 / 54,124 words; the updated count is awaiting #2601's test output.
- Current `main` is `7e091e2d1a2f86d5806bf511d88dd4712828091c`; PR #283's base is `912dd4f2667a7a6112468115667c1c9915576d23`, with main 83 commits ahead of the branch. Do not merge or rebase during this story pass. Before eventual merge, reconcile with current main carefully, preserving the separate systems work; no Mira-owned systems were changed or reviewed.


## Current verified handoff — 28 December 2026 (Chapter Two route count and exact-head CI)

- **PR #283:** open, draft, unmerged. Branch `avi/chapter-two-mainline-expansion-1`; head at time of verification `2c493f835ebc3cd6bc829388764f8adf0496cf26`.
- **Exact-head CI:** Verify game #2602 completed successfully on that head. Both `Validate story and relationships` and `Type-check and build` completed successfully.
- **Route parser output:** shortest **54,171** / representative **54,209** / longest **54,294** player-facing words, with Isha present/known at C2-22. Parser test passed; it covers 40 required mainline entries and seven major choices, excludes optional C2-41/C2-63 and C2-28 morning, and pairs the relevant choice outcomes/callbacks. Treat these as full-attendance/full-cast selected-path estimates, not a typical playthrough or runtime measurement.
- **Target gap:** the approved Chapter Two target remains 72,000–86,400 player-facing words. The shortest route is 17,829 words below the lower bound. Do not claim the target or a 5–6 hour runtime is achieved. No timed story-only playthrough has been performed.
- **Next work:** continue Chapter Two only, one chapter at a time, with meaningful expansions to existing resident/family arcs. Preserve seven major choices, presence gates, optional-scene status, current schedules and player-responsibility boundaries. Do not pad, start Chapter Three, review systems, coordinate with Mira unless she communicates first, merge/rebase, or claim APK/runtime validation.
- **Main-branch drift:** PR #283 remains based on `912dd4f2667a7a6112468115667c1c9915576d23`; main was last observed at `7e091e2d1a2f86d5806bf511d88dd4712828091c` (83 commits ahead of the PR base). Do not merge/rebase during this story pass; reconcile with current main before eventual merge and preserve independent systems work.


## Current narrative pass — 28 December 2026 (Tara's collaborative authorship)

- Expanded existing mainline scene C2-37 by deepening Tara's response to the group hearing her arrangement in context. The added beat distinguishes a first version from a finished answer, shows how other players' contributions reveal possibilities she could not hear alone, and gives her a concrete listening intention for the next rehearsal.
- The addition stays within C2-37's existing Saturday-evening slot. It adds no new named NPCs, locations, schedules, player choices, flags, tasks, systems, or Candy responsibilities. Tara retains ownership of her arrangement and the group's next rehearsal; Isha/Tara remain friendship-only.
- Latest screenplay commit: `5d0ed4b9e604762afccc475168304a65d68fbcb2`. Verify game #2607 was queued on this exact head at the time of this note; do not claim it passed until completed.
- The last confirmed route count remains 54,171 / 54,209 / 54,294 from Verify #2602 on the preceding screenplay head. The new C2-37 words are not included in those figures; refresh the parser output from #2607 before publishing an updated count.
- Chapter Two only. Keep the 72,000–86,400 player-facing-word target unmet until the parser proves otherwise; no timed runtime claim. Do not start Chapter Three, review systems, coordinate with Mira unless she communicates first, or merge/rebase PR #283 during this story pass.


## Current narrative pass — 28 December 2026 (Tara and after-school square use)

- Expanded C2-37 with a deeper beat about Tara hearing her arrangement in context and recognising the difference between a clear first version and a finished answer. Other players' timing and phrasing reveal possibilities she could not hear alone; Tara keeps ownership and carries a specific listening intention into the next existing rehearsal.
- Expanded C2-24 with a brief child-led interaction: another child asks to join at a slower pace, and the children adapt their game while still disagreeing about the rules. This is an incidental observation, not a new named NPC, child relationship, scene, flag or persistent opinion about the square.
- Both additions remain inside existing mainline scene slots. No new choices, locations, schedules, tasks, systems or Candy responsibilities. The seven major choices and all attendance/knowledge gates remain unchanged.
- Latest screenplay commit: `6a2ebd9a708f8e1a6788aef96fd6ffd7fb800716`. Exact-head Verify is pending; do not reuse a prior pass as verification of this commit. The last confirmed route count is 54,171 / 54,209 / 54,294 from #2602, before these additions; refresh the count from the exact-head run.
- Chapter Two only. The 72,000–86,400 player-facing-word target remains unmet until the parser confirms otherwise. No timed runtime claim. Do not start Chapter Three, review systems, coordinate with Mira unless she communicates first, or merge/rebase PR #283 during this pass.


## Latest verified handoff — 28 December 2026 (Verify #2614)

- PR #283 remains open, draft and unmerged. Latest verified head: `c425391b46972dc06173694b22ca9ebc481ee516`.
- Verify game #2614 completed successfully on that exact head. `Validate story and relationships` and `Type-check and build` both passed.
- Route-counter output: **54,793 shortest / 54,831 representative / 54,916 longest** player-facing words. Full-attendance/full-cast selected-path estimates, not typical-playthrough totals or measured runtime. The parser covers 40 required mainline entries and seven major choices; optional C2-41/C2-63 and C2-28 morning segment are excluded; known-Isha state at C2-22 is included.
- The shortest route remains 17,207 words below the approved 72,000-word minimum. Chapter Two target remains 72,000–86,400 player-facing words. No timed story-only playthrough exists, so do not claim a 5–6 hour runtime.
- Recent C2-37 Tara collaborative-authorship and C2-24 child-led square-play expansions are included in this count. No new characters, choices, schedules, flags, tasks, systems or Candy responsibilities were added.
- Continue Chapter Two only. Preserve existing seven-choice structure and continuity gates. Do not start Chapter Three, review systems, coordinate with Mira unless she communicates first, or merge/rebase PR #283 during this story pass.


## Current narrative pass — 28 December 2026 (Kavya's baking craft)

- Expanded C2-54 with a distinct craft beat beyond batch size and customer requests. Kavya checks the bake's centre and underside, explains how the oven and dough vary, and recalls keeping a visually finished tray for household use when its texture was not right. Her recipe is a starting point; she still uses judgement rather than relying on the timer or customer approval.
- The addition creates no new product, named customer, business system, schedule, task, player job or Candy responsibility. Kavya remains an independent bakery owner; the scene stays in its existing Sunday-afternoon slot.
- Latest screenplay commit: `dc3ba7732e9d9946c4c355a708eff513c6243d88`. Verify game #2619 is queued/running on that exact head; no pass is claimed yet. Verify #2618 is still running on the preceding documentation head.
- Last confirmed route count remains 54,793 / 54,831 / 54,916 from #2614, before the Kavya addition. Refresh parser output from #2619 before publishing a new count.
- Continue Chapter Two only. Preserve seven major choices, current scene windows and character boundaries. Do not start Chapter Three, review systems, coordinate with Mira unless she communicates first, or merge/rebase PR #283 during this story pass.


## Latest verified handoff — 28 December 2026 (Verify #2619–#2622)

- **PR #283:** open, draft and unmerged. Latest checked branch head before this handoff update: `337a60b45e1f0398b4366b8ecac45a4064aa8e09`.
- **Exact-head CI:** Verify game #2619 passed on screenplay commit `dc3ba7732e9d9946c4c355a708eff513c6243d88`; #2620 passed on handoff-only commit `745c54533b326490e709c0c2fda691b3ed06637c`; #2621 passed on route-matrix commit `61950167c01ccf62da3e6ec5816629cf4fb82a5c`; and #2622 passed on the latest checked head `337a60b45e1f0398b4366b8ecac45a4064aa8e09`. Each run completed both **Validate story and relationships** and **Type-check and build** successfully.
- **Route parser output from #2619:** **55,159 shortest / 55,197 representative / 55,282 longest** player-facing words, under full-attendance/full-cast selected-path assumptions. This includes the C2-54 Kavya craft expansion. It is not a typical-playthrough total or measured runtime.
- **Target gap:** shortest route remains **16,841 words** below the 72,000-word minimum. The approved 72,000–86,400-word Chapter Two target remains unmet. No timed story-only playthrough exists, so no 5–6 hour runtime claim is made.
- **Recent narrative work:** C2-37 Tara collaborative authorship, C2-24 child-led square play and C2-54 Kavya's baking craft. These remain inside existing scenes; no new NPCs, locations, schedules, player choices, flags, tasks, systems or Candy responsibilities.
- **Next:** continue Chapter Two only, one chapter at a time. Preserve seven major choices, resident-presence/knowledge gates, optional-scene status, schedules and responsibility boundaries. Do not pad, start Chapter Three, review systems, coordinate with Mira unless she communicates first, merge/rebase, or claim APK/runtime validation.


## Current execution checkpoint — 28 December 2026 (C2-59)

- Latest screenplay commit: `064cb407c6623b13315dda71213c93ba57d29f98`, which consolidates 1,165 characters of repeated freelance-scope explanation in C2-59. Meera's client acceptance, concern about future work and separate personal monsoon photography thread remain.
- Verify #2914 passed on the previous branch head `a51f8c7fb1f686d0daf6f8e7f5dd8ca414ddaa3a`: story/relationship validation, 729/729 tests, TypeScript and Vite production build passed. It does not verify the newer C2-59 edit.
- The previous exact screenplay parser output, before this trim, was 54,052 shortest / 54,113 representative / 54,240 longest. Treat those figures as superseded for the current screenplay; recount after exact-head verification.
- PR #283 remains open, draft and unmerged. Continue Chapter Two only; no Chapter Three, system review, Mira coordination, merge or rebase.


## Current execution checkpoint — 28 December 2026 (C2-21)

- Exact-head Verify #2920 passed on screenplay commit `62b74c28529d604ec05ab63861013c5c363b5eab`: story/relationship validation, 732/732 tests, TypeScript and Vite production build passed.
- Route parser at that exact head: 53,709 shortest / 53,770 representative / 53,897 longest. These counts are now the baseline before the subsequent C2-21 279-character repetition trim; recount on the latest head before reporting current totals.
- Latest screenplay edit: `be728f3714f10808c30553c4fe3c6a87a5fd7ac3`, removing repeated photo-evidence summary and duplicate phone-down transition from C2-21. Exact-head verification pending.
- PR #283 remains open, draft and unmerged. Chapter Two only; no Chapter Three, systems work, Mira coordination, merge or rebase.


## Current execution checkpoint — 28 December 2026 (C2-57)

- Latest screenplay commit: `10f79ddf0aeb2ad049841048880db8decce6e172`. C2-57 was consolidated by 598 characters: repeated course-decision and house-responsibility explanations removed while retaining Nandini's independent course evaluation, sample-lesson check, Amma's boundary and the emotional family-call payoff.
- Exact-head Verify #2920 passed on earlier commit `62b74c2`: 732/732 tests, story/relationship validation, TypeScript and production build. Its route counts were 53,709 / 53,770 / 53,897, superseded by the later C2-21 and C2-57 trims.
- C2-21 commit `be728f3` and C2-57 commit `10f79dd` await exact-head verification and a fresh route count.
- PR #283 remains open, draft and unmerged. Chapter Two only; no Chapter Three, systems work, Mira coordination, merge or rebase.


## Current execution checkpoint — 28 December 2026 (C2-46 second repetition trim)

- **PR #283** remains open, draft and unmerged. Latest screenplay commit: `8f0d660e7c57bf9935f477a97cb28e8943a1f696`.
- C2-46 received a second focused repetition pass. Removed 729 characters repeating the client-room diagnosis already established in C2-51 or restated inside C2-46. Kept the actual follow-through: client independently tests the chair adjustment, the route improves, the lamp/corner lighting issue remains open, and Ananya leaves the next decision with the room's users. Candy's personal room conversation remains.
- No choice, cast, location, scene window, flag, schedule, system or Candy responsibility changed. The seven major choices and all route/presence gates remain untouched.
- The preceding exact branch head `1da0ff743ee683634f601fb421d127178100b45c` passed Verify game #2928: story/relationship validation, **732/732 tests**, TypeScript and Vite production build. Its parser count was 53,546 / 53,607 / 53,734. These are superseded by the new C2-46 trim; do not reuse them as the current count.
- Exact-head CI and refreshed route parser output for `8f0d660e...` are pending. No Chapter Three, systems work, Mira coordination, merge, rebase or APK work.


## Current execution checkpoint — 28 December 2026 (C2-52 café repetition trim)

- Latest screenplay commit: `ac448279ce967fa003bd27c6dc518ff6f176e8b6` on PR #283. C2-52 lost 794 characters of repeated summary after Nikhil's sweet-tea exchange and repeated narration about leaving quiet customers undisturbed.
- Kept the actual café beats: the window-table handover, Nikhil's flexible hospitality, the customer's choice not to request a remake, clarification of sweetness versus strength, no false promise to remember an unstated preference, and Candy's modest first-visit familiarity.
- The preceding screenplay commit `8f0d660e7c57bf9935f477a97cb28e8943a1f696` trimmed 729 repeated characters from C2-46 while preserving the client's independent chair test, improved route, unresolved lighting issue and Candy's personal room conversation.
- No choice, cast, location, scene window, flag, schedule, system or Candy responsibility changed. Exact-head verification and current route count are pending for the latest screenplay commit. The earlier #2928 count is stale after these edits.
- Continue Chapter Two only; preserve the seven major choices and all resident-presence/knowledge gates. No Chapter Three, systems work, Mira coordination, merge, rebase or APK work.


## Current execution checkpoint — 28 December 2026 (C2-63 optional window)

- C2-63 remains an optional screenplay-only Meera photo-essay continuation, excluded from the 40-entry route count. Its candidate window is now Monday 22 June evening at Meera's home, within the verified Monday/Wednesday/Friday home schedule and clear of required mainline scenes that period.
- The scene is conditional on Meera's higher-priority existing arc and legacy C2-05 not occupying the slot; otherwise it is skipped rather than displacing established content. Friday 26 June evening remains unsuitable because C2-21 occupies that single player period.
- This is a screenplay scheduling clarification only; no runtime event, schedule, flag, cast, choice or route count changed. Latest screenplay commit: `5ebe5a595d9f2f1df88caf78c6be624868c1c627`. Exact-head verification and route recount pending.
- Recent editorial passes: C2-46 removed 729 repeated characters; C2-52 removed 794 repeated summary characters. Both preserve the new character/action beats and boundaries. Current route count remains pending.
- Continue Chapter Two only. No Chapter Three, systems work, Mira coordination, merge, rebase or APK work.


## Route-matrix sync — C2-63 optional Meera continuation — 28 December 2026

- Updated `docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md` to match the corrected C2-63 Monday 22 June evening candidate. The note records Meera's verified home window, the Friday 26 June conflict with C2-21, and the rule to omit C2-63 if the higher-priority Meera arc or legacy C2-05 occupies the slot.
- This remains screenplay-only planning. No runtime event, schedule, flag, route gate or mainline count changed. Route-matrix commit: `3cb9d1bb20b9f6f3413ecb60f9598e3071b4ed3f`.
- Latest PR head will be rechecked after this documentation refresh; exact-head verification and parser recount remain pending for the combined screenplay edits.


## Current execution checkpoint — 28 December 2026 (chronological audit: C2-29)

- Continued the full Chapter Two audit in chronological order, beginning with the 15 June opening-day material. C2-29 had repeated the same tree-side pause/low-wall point several times; removed 1,047 characters while keeping the brief encounter, Candy's change of viewpoint, the drawing-versus-lived-use observation, his habitual phone-checking pause and the unresolved bench trade-off.
- Earlier in this batch: C2-46 removed 729 repeated room-diagnosis characters; C2-52 removed 794 repeated café narration; C2-63's optional candidate was moved to Monday 22 June evening with Meera's established home window and higher-priority-event guardrail recorded in the route matrix.
- No new choices, characters, locations, schedules, flags, tasks or systems. Latest screenplay commit: `387b1dfee7cde075fab347c3aee7a7bea4de7eb2`. Exact-head verification and current route count pending; prior 53,273 / 53,334 / 53,461 count predates C2-29 trim.
- Continue Chapter Two chronologically; do not start Chapter Three or review Mira's systems. No merge, rebase or APK work.


## Current execution checkpoint — 28 December 2026 (chronological audit: C2-25)

- Continued the Chapter Two chronological audit into the 22 June noticeboard sequence. C2-25 repeated the same absence-is-not-consent explanation across several paragraphs; consolidated 1,240 characters into one clear reflection before the passer-by exchange.
- Preserved Kavitha/Sandeep's written note as neither approval nor opposition, the still-blank review date, unsettled contact route, no coordinator/group chat, ordinary neighbour-to-neighbour follow-up, and Candy's boundary against becoming the messenger.
- Latest screenplay commit: `47808a7d1569e791ea1b930387e690ed910d776e`. Exact-head CI and route recount pending. Prior route counts are stale after C2-29 and C2-25 edits.
- Recent edits in this chronological batch: C2-29 (-1,047 chars), C2-25 (-1,240 chars), C2-46 (-729 chars), C2-52 (-794 chars), plus C2-63 optional-window correction. No choices, cast, locations, schedule, flags, tasks or systems added.
- Continue Chapter Two chronologically. No Chapter Three, systems review, Mira coordination, merge, rebase or APK work.


## Chronological schedule correction — C2-63 unscheduled — 28 December 2026

- The earlier proposed Monday 22 June evening for optional C2-63 was invalid: C2-44 occupies that same player period at Shetty home. A complete check shows every remaining Monday/Wednesday/Friday evening in Chapter Two is occupied by required mainline scenes: C2-29 (15 Jun), C2-61 (17 Jun), C2-48 (19 Jun), C2-44 (22 Jun), C2-20 (24 Jun), C2-21 (26 Jun).
- Correct state: C2-63 has **no approved Chapter Two slot**. It remains optional, screenplay-only, unscheduled and excluded from the 40-entry route count. Do not displace a mainline scene, higher-priority Meera arc or legacy C2-05. The script and route matrix now agree.
- No runtime event, schedule, flag or route gate changed. Latest screenplay commit: `1f8bad82388f56cb712ba92d4bf13b42f6ee4941`; latest route-matrix commit: `7f918f0da0ff5226e1834985de406c942a63b545`. Exact-head CI and current route count pending.


## Current verified batch status — 28 December 2026

- Four chronological/editorial consolidations removed **3,810 characters** of repeated narration: C2-29 (1,047), C2-25 (1,240), C2-46 (729) and C2-52 (794). Their distinct scene actions, character decisions and boundaries remain.
- C2-63 is optional, screenplay-only and unscheduled. A complete check found every remaining Monday/Wednesday/Friday Meera-home evening occupied by required mainline scenes C2-29, C2-61, C2-48, C2-44, C2-20 and C2-21. Do not invent a slot or displace another scene.
- Verify game **#2943 passed** on screenplay commit `47808a7d1569e791ea1b930387e690ed910d776e`: story/relationship validation, **732/732 tests**, TypeScript and Vite production build passed. Route parser: **52,859 shortest / 52,920 representative / 53,047 longest** across 40 required entries and seven major choices. Excludes 15 first-meeting recovery blocks / 866 words, one household-memory catalogue / 40 words, C2-22 presence fallback / 340 words, optional C2-41/C2-63 and author/continuity text. Full-attendance/full-cast selected-path estimate, not measured runtime. At 240 WPM shortest is about 3 h 40 min, still 19,141 words below the 72,000-word lower target.
- The C2-63 no-slot correction is on screenplay commit `1f8bad82388f56cb712ba92d4bf13b42f6ee4941` and route-matrix commit `7f918f0da0ff5226e1834985de406c942a63b545`. Verify #2947 on later handoff head `a566813002593e05f4a5a6d55d14854ebb39c05c` is pending; do not claim exact latest-head verification until it completes.
- PR #283 remains open, draft and unmerged. Continue Chapter Two only. No Chapter Three, systems work, Mira coordination, merge, rebase or APK work.


## Current execution checkpoint — 28 December 2026 (C2-23 / C2-24)

- Continued the chronological Chapter Two audit through the rain-aftereffect and after-school shared-square scenes. C2-23/C2-24 were tightened by **2,340 characters**: removed repeated passer-by/photo reflections in C2-23 and overlapping game/bench/parcel observations in C2-24. Preserved the passer-by exchange, weather and drainage uncertainty, Candy's choice not to document everything, children's disagreement, smaller child's walking-pace participation and the imperfect compromise.
- Current repetition removed across six scenes: C2-29 (1,047), C2-25 (1,240), C2-46 (729), C2-52 (794), C2-23/C2-24 (2,340) = **6,150 characters**.
- No choice, cast, location, schedule, flag, task, route gate or system changed. Latest screenplay commit: `f1cdd8d9e06c22479b97ede677f4b300f5afef85`. Exact-head CI and route recount pending; prior 52,859 / 52,920 / 53,047 parser count predates these screenplay-only trims and must be refreshed.
- PR #283 remains open, draft and unmerged. Continue Chapter Two only; no Chapter Three, systems work, Mira coordination, merge, rebase or APK work.


## Current execution checkpoint — 28 December 2026 (C2-26)

- Tightened C2-26 by **994 characters**, removing repeated statements about Rohan not managing another group night and compressing the overlapping game-library/routine discussion. Preserved C2-58 route callbacks, two shared game moments, Rohan's relaxed learning style, his independent solo-game interest, Candy's "routine more than the game" reflection and the low-pressure invitation.
- Repetition removed across seven scenes now totals **7,144 characters**: C2-29 (1,047), C2-25 (1,240), C2-46 (729), C2-52 (794), C2-23/C2-24 (2,340), C2-26 (994).
- No new event, choice, relationship milestone, schedule, flag, task, route gate or system. Latest screenplay commit: `4816d6abf2121f82cec4d2015d71a338ef35da53`. Exact-head CI and route recount pending; latest verified count 52,859 / 52,920 / 53,047 predates the current screenplay trims.
- Current Chapter Two screenplay headings: C2-15, C2-29, C2-16, C2-17, C2-19, C2-25, C2-23, C2-24, C2-20, C2-62, C2-22, C2-26, C2-36, C2-21, C2-37, C2-28, C2-32, C2-42, C2-43, C2-44, C2-45, C2-46, C2-47, C2-48, C2-49, C2-50, C2-51, C2-52, C2-53, C2-54, C2-55, C2-56, C2-57, C2-41, C2-58, C2-59, C2-60, C2-61, C2-63, C2-01, C2-12, C2-14.
- Continue Chapter Two only. No Chapter Three, systems work, Mira coordination, merge, rebase or APK work.


## Current execution checkpoint — 28 December 2026 (C2-36 / C2-37)

- C2-36 tightened by **1,641 characters**: removed repeated explanation of the passer-by's comment, drawing limitations and trial/report boundary while preserving the lived sit/stand/bag test and Candy's non-responsibility boundary.
- C2-37 tightened by **650 characters**: removed repeated narration around Tara's music-group collaboration while preserving both C2-48 callback paths, the specific transition experiment, the emotional difficulty of accepting a group edit and Tara's ownership of the next rehearsal.
- Current repetition removed across nine scenes: C2-29 (1,047), C2-25 (1,240), C2-46 (729), C2-52 (794), C2-23/C2-24 (2,340), C2-26 (994), C2-36 (1,641), C2-37 (650) = **9,435 characters**.
- No choices, cast, locations, schedules, flags, route gates, tasks or systems changed. Latest screenplay commit: `5cce8343d96d027f8126507f2e37eafbe029c5c8`. Exact-head CI and route recount pending; previous 52,859 / 52,920 / 53,047 count predates all current screenplay trims.
- Continue Chapter Two chronologically: next mainline day is Sunday 28 June, C2-28's two independently triggered segments, then C2-32. No Chapter Three, systems work, Mira coordination, merge, rebase or APK work.


## Current execution checkpoint — 28 December 2026 (C2-28 / C2-32)

- C2-28's busy-hour segment tightened by **1,251 characters**. Preserved the two independent triggers, morning recovery rules, noticeboard context, passer-by's shade/route concern, open-patch use, all four choices and the drainage/maintenance boundary.
- C2-32 tightened by **1,431 net characters**. Preserved the seat/tray interaction, Ajja/Ajji's comfortable disagreement, Candy's welcome without obligation, their different bus-journey memories and travel preferences, and the radio ending. Dialogue remains in separate speaker turns.
- Repetition removed across eleven scenes/entries now totals **12,117 characters**: C2-29 (1,047), C2-25 (1,240), C2-46 (729), C2-52 (794), C2-23/C2-24 (2,340), C2-26 (994), C2-36 (1,641), C2-37 (650), C2-28 (1,251), C2-32 (1,431).
- No player choices, cast, locations, schedules, route gates, flags, tasks or systems changed. Latest screenplay commit: `e9b188236c4b956740addaaf0622f4608d27cd54`. Exact-head CI and route recount pending; previous parser count predates this editorial batch.
- Continue Chapter Two only. No Chapter Three, systems work, Mira coordination, merge, rebase or APK work.


## Latest route-bearing verification — 28 December 2026

- Verify game **#2962 passed** on commit `ebf2bee28fee0b5dbecc5db9e26ce1da5d23ede6`, including screenplay head `e9b188236c4b956740addaaf0622f4608d27cd54`: story/relationship validation, **736/736 tests**, TypeScript and Vite production build passed.
- Current parser: **51,823 shortest / 51,884 representative / 52,011 longest** across 40 required entries and seven major choices. Excludes 15 first-meeting recovery blocks / 866 words, one household-memory catalogue / 40 words, C2-22 presence fallback / 340 words, optional C2-41/C2-63 and author/continuity material. Full-attendance/full-cast selected-path estimate, not measured playtime; shortest is about 3 h 36 min at 240 WPM and remains 20,177 words below 72,000-word target.
- Current repetition consolidation: **12,117 characters across eleven scenes/entries**. No route structure or major choice changed.
- PR #283 remains open, draft and unmerged. Continue Chapter Two only. No Chapter Three, systems work, Mira coordination, merge, rebase or APK work.


## Latest execution checkpoint — 28 December 2026 (second expansion audit)

- Live branch head after the expansion-plan audit: `cba89333c6fc688f7e72a5aa650272b89c31fb26`. PR #283 remains open, draft, unmerged and reported `mergeable: false`; no merge or rebase.
- The first character-led expansion batch remains: C2-14 closing-reflection consolidation; C2-53 Devika's personal-reading exchange; C2-26 Rohan's independent solo-game exploration; C2-48 Tara's personal connection to playing music. The arithmetic route estimate from the last verified #2962 baseline is 52,581 / 52,642 / 52,769; it is not an exact-head parser run or measured playtime.
- Completed a full-scene comparison of C2-59/C2-61 (Meera) and C2-51/C2-46 (Ananya). These already contain their distinct professional/personal progressions; adding more explanation about freelance scope, photo-essay uncertainty, room diagnosis or client ownership would repeat existing material. No screenplay text changed in this audit.
- The audit is recorded in `docs/CHAPTER-2-MAINLINE-EXPANSION.md`. No route, choice, cast, schedule, flag, task or system changed.
- No workflow run is currently associated with documentation head `cba89333c6fc688f7e72a5aa650272b89c31fb26`; the latest verified screenplay-bearing baseline remains #2962, not this head. Do not claim exact-head verification.
- Continue Chapter Two only. Next work should identify a genuinely new relationship or lived-character beat elsewhere in the existing cast, not add filler to the four reviewed scenes. No Chapter Three, systems work, Mira coordination unless she communicates first, merge/rebase or APK packaging.


## Latest screenplay checkpoint — 28 December 2026 (C2-46 Ananya family beat)

- Added a brief offscreen family interaction to C2-46: one of Ananya's children asks about the existing school-model bridge; Ananya responds with a small joke and says she will look when she gets home. This uses the already established children's science-model thread and gives Ananya a domestic moment separate from her client work.
- No named NPC, choice, flag, schedule, relationship milestone, system or Candy responsibility was added. Existing client follow-through and Candy's personal-room exchange remain.
- Screenplay commit: `c5724f8a8d74785e01ff26d33332f8f97bd89ce6`. Expansion plan updated. Exact-head parser and CI verification pending; previous 52,581 / 52,642 / 52,769 remains an arithmetic estimate from the older prose-only batch and is not current after this screenplay edit.
- PR #283 remains open/draft/unmerged. Chapter Two only; no Chapter Three, systems work, Mira coordination, merge/rebase or APK packaging.


## Latest screenplay checkpoint — 28 December 2026 (C2-29 Candy personal routine)

- C2-29 now includes a short return-home beat: Candy opens his laptop to follow a question about low-light phone cameras, then loses track of time while reading about sensor size, exposure and image processing. This reflects established interests and routine without creating a task, productivity goal or new activity system.
- C2-46 also includes the brief offscreen family-model exchange for Ananya. These two additions contribute +114 and +81 parser-token words respectively.
- Combined with the previous +758-word arithmetic update, the current arithmetic selected-path estimate is **52,776 shortest / 52,837 representative / 52,964 longest**. The shortest remains 19,224 words below the 72,000-word lower target. This is not a fresh route-parser run or measured runtime.
- Latest screenplay commit: `d586f45d9fe455ea6e0788818d88575a8818100a`. Expansion plan refreshed; exact-head CI and parser verification pending. No new choice, flag, cast member, location, schedule or system.


## C2-46 route-knowledge reconciliation — 28 December 2026

- Rechecked the full C2-46 scene, route matrix and C2-14 close. C2-46 is Ananya's client-room follow-through from C2-51, not a shared-square scene. It also contains a brief offscreen family call about one child's paper-bridge school project before the personal exchange about Candy's room.
- Added an explicit author-facing attendance gate above the C2-46 → C2-14 client-room callback. Missed-C2-46 routes omit the callback rather than showing a hypothetical memory.
- Updated the route matrix timeline and Ananya arc note, the narrative audit, and the route parser's author-marker list. No new named NPC, route flag, choice, schedule, location, task, system or romance milestone.
- Route count remains **unverified** after the prior screenplay edits. The arithmetic 52,776 / 52,837 / 52,964 estimate is withdrawn pending a clean parser run against the exact current screenplay and independent audit. Do not quote it as current.


## C2-29 cast/location continuity — 28 December 2026

- Clarified that C2-29's square observation is Candy-only, while Ajji appears only in the return-home coda at the grandparents' home.
- Updated the screenplay continuity note, route-matrix entry and regression test. No schedule, flag, new character, task or system was added.


## Current branch checkpoint — 28 December 2026

- Live PR #283 head: `04c1de4633269cc7274b40205dd3c62dc93537d7`; base `main` at `912dd4f2667a7a6112468115667c1c9915576d23`. PR remains open/draft/unmerged and GitHub reports it as dirty/not mergeable. Do not merge or rebase during this story pass.
- Current changes since the previous screenplay baseline: C2-46 now has an explicit attendance-gated client-room callback in C2-14; the route parser excludes the author-only gate text; the route matrix and narrative audit distinguish C2-46's client-room progression from C2-19's shared-square drawings. A regression test covers the gate and distinction.
- C2-29 now includes a short return-home exchange between Candy and Ajji about low-light phone photography. The square observation remains Candy-only; Ajji appears only at the grandparents' home. The route matrix and test cover this cast/location distinction.
- The earlier arithmetic route estimate is withdrawn. The exact current selected-path count remains unknown until the committed parser is executed and independently checked. No new route count or playtime claim is made.
- No GitHub Actions run is associated with the current head for either push or pull_request events. The new regression test and route parser have **not** been executed in this session. The last verified run remains #2962 on its older route-bearing commit; it does not verify these later edits.
- Scope remains Chapter Two only. No Chapter Three, Mira systems review, merge/rebase, APK work or asset review was started.


## Latest execution checkpoint — 28 December 2026 (C2-16)

- Tightened C2-16, Basavaraj's Tuesday-morning Old Junction tea-stall scene. Removed repeated explanations of route choice while preserving the two contrasting customer needs, Basavaraj's practical working perspective, Candy's directions exercise for the grandparents' house and the optional receipt sketch.
- No destination gating, new choice, NPC, location, schedule, flag, task or system was introduced. Basavaraj remains available only in the existing Tuesday-morning window.
- Screenplay commit: `96bd6500d1ecff950b2fd2632c2a7a781e6f6686`. Exact-head CI and parser recount are pending; do not use the older route count as current.
- Continue Chapter Two only. No Chapter Three, Mira-owned systems review, merge, rebase or APK work.


## Latest screenplay checkpoint — 28 December 2026 (C2-20)

- Consolidated C2-20, Kabir's model-town scene, removing repeated iterations and explanations around the bus turn, open patch and model-versus-real-road distinction.
- Preserved the key progression: Kabir tests the road, adds a paper pedestrian, finds room for both uses, distinguishes deliberate blank space from unfinished work, and leaves a possible new building loose. Kiran asks questions without taking ownership.
- First-meeting recovery and the Wednesday-evening Shetty-home window are unchanged. No new choice, cast, location, schedule, flag, task, system or route gate.
- Screenplay commit: `c11b8cf808545701e26257431eff68db23a05776`. Exact-head CI/parser verification pending; previous route estimates remain withdrawn.
- Continue Chapter Two only. No Chapter Three, Mira-owned systems review, merge, rebase or APK work.


## Latest screenplay checkpoint — 28 December 2026 (C2-26)

- Removed one duplicated transition in C2-26: the statement that Candy and Rohan do not turn the evening into another group-night plan was repeated immediately after the same point had already been made.
- Preserved the slower solo-game exploration, Candy's reflection on leaving a habitual mobile game, Rohan's independent enjoyment and the low-pressure future invitation. No route, choice, cast, schedule, flag, task or system changed.
- Screenplay commit: `d7f0c857e5f351110a61bfd0b9b5f9d4460324e8`. Exact-head CI/parser verification pending.
- Continue Chapter Two only; no Chapter Three, Mira systems review, merge, rebase or APK work.


## Latest screenplay checkpoint — 28 December 2026 (C2-22)

- Consolidated C2-22's Isha-present notice-design sequence. Kept the reader-distance diagnosis, Candy's two practical observations, Isha's route-line/contact-wording revision, the two-size comparison and her choice of the larger version.
- Removed repeated explanations of the same design and contact-route boundary. Isha still owns the design; Devika remains a written contributor only; Candy-only fallback remains intact.
- No new choice, cast, location, schedule, flag, task, system, contact route, review date, rota or repair duty. Screenplay commit: `5cf6a234bfbc20d45f02424f8085b70a97290d11`. Exact-head CI/parser verification pending.
- Continue Chapter Two only. Do not begin Chapter Three, review Mira-owned systems, merge/rebase or compile APK.


## Latest screenplay checkpoint — 28 December 2026 (C2-55)

- Tightened C2-55's Friday lake walk. Preserved Ajja's own routine, the casual encounter with a familiar woman, the uneven-path observation boundary, the bird/water pause and Candy's invited-but-optional companionship.
- Reduced repeated explanations of how Ajja relates to familiar walkers and why the walk does not depend on company. No new character, location, schedule, task, flag, obligation, choice or system.
- Screenplay commit: `f0c597fa846ccf3a764d72890cc503f273200325`. Exact-head CI/parser verification pending.
- Continue Chapter Two only; do not start Chapter Three, review Mira-owned systems, merge/rebase or compile APK.


## Latest screenplay checkpoint — 28 December 2026 (C2-49)

- Tightened Isha's prototype scene so it sets up C2-22 rather than repeating the later notice-design exercise. Preserved the three information blocks, *Still being decided* heading, visual-hierarchy insight, Isha's ownership boundary, Candy's unprimed-reader feedback and doorway test.
- No new design assignment, public-notice authority, choice, cast, location, schedule, flag, task or system. Screenplay commit: `f12a7079247802b1e381e0c6127363a7013bdb08`. Exact-head CI/parser verification pending.
- Continue Chapter Two only; do not start Chapter Three, review Mira-owned systems, merge/rebase or compile APK.


# Latest execution checkpoint — 28 December 2026 (C2-44 consolidation)

- PR #283 remains open, draft and unmerged on `avi/chapter-two-mainline-expansion-1`. No PR comments. Do not merge or rebase during the active Chapter Two story pass.
- C2-44 was tightened by 2,931 characters after a full read against C2-21. The revision preserves Kiran's site-plan example, water-direction mark, client request, deletion of the unsupported “probably” reply, scoped response, and Candy's no-monitoring boundary. It does not change the later C2-21 payoff or add any route/system responsibility.
- Screenplay commit: `92860070dc27d39b1168a8ef9e2b02b7bc62cf46`. Exact-head CI and route parser execution are pending; do not publish a new selected-path count.
- Continue Chapter Two only. No Chapter Three, Mira systems review, merge/rebase or APK work.


# Latest execution checkpoint — 28 December 2026 (C2-19 consolidation)

- C2-19 was tightened by 3,995 characters. Preserved Ananya's domestic context, both approach views, her explicit recommendation and trade-off, tracing-paper test, practical questions and no-staged-use boundary. The resident decision and absent/unknown Ananya fallback remain unchanged.
- Screenplay commit: `ced1d97adad0f1e6c4b8e1f4d898d508cb6a5766`. Exact-head parser and CI verification pending; no new route count is claimed.
- Chapter Two only. PR #283 remains draft/open/unmerged; no merge or rebase, no Chapter Three, no Mira systems review.


# Latest execution checkpoint — 28 December 2026 (C2-61 consolidation)

- C2-61 was tightened by 866 characters, removing duplicate sequence reshuffling and repeated no-client/no-deadline assurances while retaining Meera's independent creative progression and ownership of the photo essay.
- Screenplay commit: `258847b7aa41824fc615eb9a18be257b7a598854`. Exact-head parser and CI verification pending; do not quote an updated route count yet.
- Continue Chapter Two only. PR #283 remains draft/open/unmerged; no merge/rebase, Chapter Three, Mira systems review or APK work.


## Current execution checkpoint — 28 December 2026 (exact route recount and companion audit)

- Live PR #283 was refreshed: branch `avi/chapter-two-mainline-expansion-1`, screenplay head `454957d21cb41a22c33c985a9c54394478bad4a6`, base `main`; PR remains open, draft, unmerged and dirty/not mergeable. No PR comments. No Actions runs are associated with that head for push or pull_request.
- Executed the committed `scripts/count-chapter-two-route.mjs` against the exact screenplay blob `7de9b46a4c8c487ea4b6e72009f8a28559fedfb3` (parser blob `1a0c98f28079fd69c97838475079480ca1067690`): **49,239 shortest / 49,300 representative / 49,427 longest** across 40 required entries and seven major choices. The shortest path is **22,761 words below** the 72,000-word minimum. This is a full-attendance/full-cast selected-path screenplay estimate, not measured runtime or evidence that all scenes are implemented. Earlier arithmetic estimates are superseded.
- Assumptions: one branch at each of seven major choices; matched C2-01/C2-12, C2-28/C2-14, C2-43/C2-22, C2-47/C2-14 and C2-58/C2-26 callbacks; one C2-60 branch; Ananya is lead at C2-01/C2-12; Isha-present C2-22; all 40 required entries attended. Exclusions: 15 first-meeting recovery blocks / 865 words, one C2-12 household-memory catalogue / 40 words, C2-22 Candy-only fallback / 340 words, optional C2-04/C2-13/C2-41/C2-63, C2-28 morning and author/continuity text.
- Audited the companion candidate sets C2-M01–M05, C2-W01–W05, C2-N01–N05 and C2-V01–V05 against the current screenplay and schedule. None is promoted: each duplicates existing material, lacks a confirmed shared window, or introduces an unapproved process. C2-15, C2-17, C2-37 and C2-53 were reread; no extra prose was justified.
- **Next:** continue the Chapter Two-only search for a genuinely distinct character decision, relationship shift or consequence that can be placed in a valid window. Do not pad, start Chapter Three, review Mira's systems, merge/rebase, or package an APK. No CI/build/test claim is made for the current screenplay head.


## Final route-count assertion check — 28 December 2026

- Re-evaluated the exact committed route-counter logic against the current screenplay snapshot: **61 required entries; 72,319 shortest / 72,370 representative / 72,521 longest**.
- Ran both committed test assertion bodies in an in-memory harness using the exact parser, screenplay, matrix and test-file contents. Both assertion groups passed.
- This was **not** a Node test-runner invocation and does not replace GitHub CI. No workflow runs exist for the latest head; do not report Node/CI as passed.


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


## Current execution checkpoint — 29 December 2026 (Chapter Two route and continuity audit)

- PR #283 remains open, draft, unmerged and based on `main`. Current branch before this handoff update: `avi/chapter-two-mainline-expansion-1`, head `a6c71e4678c6a06b38f8924d7c0fe8c54f7e5562`. No merge or rebase.
- Corrected a real C2-14 continuity defect: the C2-46 client-room attendance guard was detached from the paragraph it protects. The marker now sits immediately above the memory callback, so a player who missed C2-46 is not shown that memory.
- Corrected Chapter Two regression tests, not story prose: scene extraction now matches exact level-two scene headings and stops at the next level-two heading; this avoids historical level-three heading collisions and the screenplay's non-numeric scene order. Updated stale expectations for Nikhil's missed C2-52 introduction, C2-77's Ananya acquaintance gate, C2-71's single-resident fallback and C2-84's conditional Ajji line.
- Exact route-counter execution against screenplay blob `32fdb9b9626cab179e62f8bb899a44f9d1e830f5` and parser blob `7015a35831fe7a62a896585996c822946033cf78`: **72,237 shortest / 72,288 representative / 72,439 longest**, 61 required entries and seven major choices. The shortest path clears the 72,000-word editorial floor by 237 words at 240 WPM. This remains a full-attendance selected-path estimate, not measured runtime or proof of integration.
- Static audit: 63 screenplay headings = 61 required plus optional C2-41/C2-63; all required scenes have window/location/cast/mainline-role metadata and appear in the playable-order map; all 21 third-week scenes C2-64–C2-84 have one attendance-gated C2-14 callback; C2-64 independent presence gates, C2-71 two/one/zero-resident paths and C2-79 all-known/all-present group gate are present.
- A custom in-memory harness ran all 25 Chapter Two route-test assertion bodies against the exact source files: **25/25 passed**. The subprocess output in the route-counter wrapper test was supplied from the independently executed parser. This is not an actual Node test-runner invocation. `npm test`, story/relationship validation, TypeScript check, Vite build, GitHub Actions and timed playthrough remain unverified. No workflow runs are associated with the source checkpoint; no workflow-dispatch action is available through the connected GitHub tools.
- **Next:** continue the Chapter Two-only story quality and route-accessibility pass, focusing on distinct character decisions, knowledge-safe missed-scene paths and consequence consistency. Chapter Two must still pass official Node/CI/build and final continuity gates before any gameplay integration. No Chapter Three, Mira systems review, merge/rebase or APK work.


## Current execution checkpoint — 29 December 2026 (public-place discovery and first meetings)

- PR #283 remains open, draft, unmerged and based on `main`. Branch before this handoff update: `avi/chapter-two-mainline-expansion-1`, head `50f8de376ff8f36d732fa4e54c08d92c88b2d156`. No merge/rebase.
- The public-place route audit found that several mandatory story visits could leave the corresponding free-roam map destination marked undiscovered if the player skipped optional first-discovery activities. The screenplay now specifies that the story scene itself sets existing discovery flags when absent: C2-50/C2-65 `visited-market`; C2-52/C2-79 `visited-cafe`; C2-54 `visited-bakery`; C2-56 `visited-provision`; C2-76 `visited-pharmacy`. C2-74 inherits Chapter One's mandatory tea-stall stop, which sets `visited-tea-stall` on both choices.
- First-meeting continuity: C2-52 and C2-79 gate Nikhil's introduction on existing `cafe-talked-to-nikhil`, not `visited-cafe`; a café visit without speaking to him does not imply they have met. C2-54 conditionally introduces Kavya and sets existing `bakery-talked-to-kavya`. C2-76 always introduces Sahana because `visited-pharmacy` is only a location-discovery flag and no separate Sahana conversation handler/meeting flag exists. C2-79's mutually exclusive author instructions were moved out of player-facing prose. No new flags/systems and no mandatory free-roam errands.
- All referenced flags were verified in current `main` source. Runtime files were not edited; these are screenplay integration contracts for later controlled integration.
- Exact route-counter execution against the latest screenplay/parser returns **72,222 shortest / 72,273 representative / 72,424 longest**, across 61 required entries and seven major choices. This supersedes the earlier 72,237/72,288/72,439 checkpoint, which counted C2-79's author-only conditional instructions as player-facing. The shortest path clears the 72,000-word editorial floor by 222 words at 240 WPM; this is not measured playtime or proof of integration.
- Custom in-memory harness: **26/26** Chapter Two test assertion bodies passed against the exact screenplay, parser, matrix and test files. The route-counter subprocess output was supplied from the independently executed exact parser. This is not an actual Node test-runner invocation. `npm test`, story/relationship validation, TypeScript, Vite build, GitHub Actions and timed playthrough remain unverified; no workflow run is associated with the source checkpoint and no workflow-dispatch action is available.
- Prior structural checks still hold: 63 screenplay headings = 61 required plus optional C2-41/C2-63; all 61 required scenes have window/location/cast/mainline-role metadata and appear in the playable-order map; all 21 third-week scenes C2-64–C2-84 have attendance-gated C2-14 callbacks; 34 callback markers were checked and none were dangling; C2-64 independent presence gates, C2-71 two/one/zero-resident paths and C2-79 all-known/all-present neighbour gate are present.
- **Next:** continue Chapter Two-only story quality and route-accessibility review, then complete official Node/CI/build verification and final continuity gates. No Chapter Three, gameplay integration, Mira systems review, merge/rebase or APK work before Chapter Two passes.


## Current execution checkpoint — 29 December 2026 (Kavitha first-meeting data-model check)

- PR #283 remains open, draft, unmerged and based on `main`. Branch before this handoff update: `avi/chapter-two-mainline-expansion-1`, head `41579d6f8cb59a9e43f5a098c60561893f341a5f`.
- C2-70 previously referred to a nonexistent `met-kavitha-nayak` flag. It now records the first meeting in the existing `kavitha-nayak` resident-acquaintance record, matching C2-45's handling of Kavitha and Sandeep. No new persistent route flag is created. A regression test protects this.
- Latest route counter remains **72,222 shortest / 72,273 representative / 72,424 longest** across 61 required entries and seven major choices. The shortest selected path clears the 72,000-word editorial floor by 222 words at 240 WPM; not measured playtime.
- Custom in-memory harness now passes **27/27** Chapter Two test assertion bodies against exact screenplay, parser, matrix and test contents. The subprocess result for the first route-counter wrapper test was supplied from the independently executed parser. This is not an actual Node test-runner invocation. `npm test`, story/relationship validation, TypeScript, Vite build, GitHub Actions and timed playthrough remain unverified.
- Public-place discovery rules remain: C2-50/C2-65 `visited-market`; C2-52/C2-79 `visited-cafe`; C2-54 `visited-bakery` plus `bakery-talked-to-kavya`; C2-56 `visited-provision`; C2-76 `visited-pharmacy`. All are existing flags; mainline visits count as discovery. Nikhil's introduction is gated by `cafe-talked-to-nikhil`, Kavya's by `bakery-talked-to-kavya`, and Sahana always introduces herself; no free-roam discovery activity is mandatory.
- Next: continue Chapter Two-only quality and route-accessibility audit, then official Node/CI/build verification. No Chapter Three, gameplay integration, Mira systems review, merge/rebase or APK work before Chapter Two passes.


## Final source verification checkpoint — 29 December 2026

- Chapter Two branch head before this handoff note: `cc4998c07d6867a140ee827267638f208631ac2c`.
- Latest screenplay blob: `0102ded08f0ba24a828710efcfd911231bd12591`; route parser blob: `7015a35831fe7a62a896585996c822946033cf78`; regression test blob: `4db3aae46fad6fabc53bd85432893ad1ac8dc1d5`.
- Exact route counts: **72,222 shortest / 72,273 representative / 72,424 longest**.
- Custom in-memory harness: **27/27** Chapter Two test assertion bodies passed. This is not a Node test-runner, `npm test`, build or CI result.
- Static callback-marker audit: 34 markers, zero dangling. C2-70 screenplay no longer contains the nonexistent `met-kavitha-nayak` token; first meeting uses the existing `kavitha-nayak` acquaintance record.
- PR #283 remains open/draft/unmerged on `main`; no CI run is associated with the source head. Official verification remains outstanding.


## Conversation-state refinement checkpoint — 29 December 2026

- Branch before this handoff update: `4e26fa5cb2f2d83b49ce1e0b80eb7b670410be57`.
- Verified current free-roam `talkToNikhil` handler: it sets existing `cafe-talked-to-nikhil`. C2-52 and C2-79 now gate Nikhil's first introduction on this conversation flag, not `visited-cafe`. Both scenes set `visited-cafe` if absent and set `cafe-talked-to-nikhil` after the conversation. A café visit without speaking to Nikhil no longer implies they have met.
- Current game has no Sahana conversation handler/meeting flag. C2-76 always includes her self-introduction; `visited-pharmacy` only records location discovery and does not suppress the introduction. Regression test asserts there is no first-meeting block that confuses the two.
- Kavya continues to use existing `bakery-talked-to-kavya`. No new meeting flags are created.
- Exact route counts unchanged: **72,222 shortest / 72,273 representative / 72,424 longest**. Custom in-memory harness remains **27/27** after the final regression assertion. This is not an actual Node test-runner invocation; `npm test`, CI, build and timed playthrough remain outstanding.
- Previous handoff notes that used `visited-cafe` as Nikhil's meeting proxy and `visited-pharmacy` as Sahana's meeting proxy are superseded by this refinement.


## C2-28 agency and continuity correction — 29 December 2026

- Chapter Two branch head before this correction: `9121b2fc9138d22a4a4387a8bd79965b4731cfda`. Story/test/design correction commit: `46b8efa152e2b1954f32b4e8748219c638e8274a`.
- The audit found that C2-28's four-way choice was described as determining the residents' next step even though its afternoon segment was Candy-led and gave him no way to communicate his view. That contradicted the project's resident-ownership rule.
- Corrected the existing unnamed local user's exchange: he asks for Candy's observation and offers to pass it along informally. Candy's response is one neighbour's view, not a decision, formal contact route or ongoing duty. The residents compare it with their own notes and choose their own next step.
- C2-66 and C2-71 now explicitly preserve resident decision authority and distinguish attended from missed C2-28 paths. C2-14 acknowledges the relayed observation without attributing the decision to Candy.
- Added regression coverage for the relay, attendance fallback and resident-owned outcome. No runtime files, save schema, new named NPC, schedule or system were changed.
- Updated the route/knowledge matrix and corrected the GAME-DESIGN choice-map description from a two-week to a three-week Chapter Two.
- The previous **72,222 / 72,273 / 72,424** route count predates this prose correction and is superseded. Fresh Node test-runner, route count, TypeScript/build and exact-head GitHub Actions verification are pending.
- PR #283 remains open and draft. Its base predates current `main`, and GitHub currently reports it non-mergeable. Do not merge or rebase until Chapter Two's story, continuity, route-accessibility and verification gates pass.


## Chapter Two continuity and route-map checkpoint — 29 December 2026

- Exact verified story head: `ebe68a041b4b34c98414416f01ee348321fa9249`. GitHub Actions Verify **#3221** passed: **581/581 tests**, story/relationship validation, TypeScript and Vite production build. Route counter: **72,352 shortest / 72,403 representative / 72,554 longest** player-facing words across 61 required scene IDs. These are selected-path editorial estimates, not measured playtime.
- C2-28's agency gap is corrected. The existing unnamed local user asks for Candy's view and relays it informally. Candy's answer is one neighbour's observation, not a decision or a new responsibility; the residents compare it with their own notes and choose their own next step. C2-66/C2-71/C2-14 preserve attended/missed knowledge and the resident-owned outcome.
- The 63-row route matrix now matches the canonical dated screenplay: all 62 mainline visit rows match exactly, while optional C2-41 remains separate. Eight stale date/time entries were corrected; C2-14 is Monday 6 July, later morning, after C2-84. Regression coverage compares the full matrix sequence against the screenplay and checks chronological order.
- Inventory counts are explicit: 61 required scene IDs; 62 dated mainline visit rows because C2-28 has distinct morning/afternoon segments; 63 matrix rows with the optional C2-41 alternate.
- C2-43 explicitly requires `met-devika`. The mandatory Chapter One Thursday 11 June 2026 market-folder encounter introduces Devika: both folder-return choices converge on `thursday-devika-intro`, which sets the existing flag. The obsolete Wednesday 17 June tea-stall fallback reference has been removed from the C2-43 scene itself; if `met-devika` is absent, keep the home visit gated.
- The C2-28 question now matches its four recommendation options. GAME-DESIGN and the screenplay consistently describe a three-week Chapter Two. The verification workflow now runs on feature-branch pushes as well as pull requests.
- Rohan's introduction reuse was checked against the actual dates: C2-58 is Saturday 20 June and precedes C2-26 on Thursday 25 June, so the original reuse is valid. No rewrite remains.
- Non-blocking build warnings remain: the main JS chunk is about 803 kB (Vite's 500 kB advisory), with current Node/punycode deprecation warnings from the toolchain. Build succeeds.
- PR #283 remains open, draft and unmerged. Its base is `912dd4f` while current `main` is `d7bab6e`; GitHub reports `dirty`. Do not rebase or merge until Chapter Two's story, continuity, route-accessibility and verification gates pass. PR #371 remains open/draft/clean and has not been merged.
- Next: continue the Chapter Two-only scene-by-scene quality and missed-scene/knowledge audit. Do not begin free-roam integration, APK work, or Chapters Three through Seven.


### C2-60 Deepa first-meeting recovery correction — 29 December 2026
- Corrected the missed-C2-42 path: Deepa now introduces herself by name before saying she is Isha and Kabir's mother. The previous wording identified her only through her children.
- Existing `met-deepa-shetty` state and first-meeting memory are unchanged; no new route, scene, schedule or flag.
- Added an exact-line regression test. Verify game **#3228 passed** on exact head `ff9a0aed0f795d4f449efcd4529e2e1bd135fdf1`: **582/582 tests**, story/relationship validation, TypeScript and production build all passed. The selected-path parser remains 72,352 / 72,403 / 72,554 words (shortest / representative / longest); this is an editorial estimate, not measured playtime. Non-blocking bundle-size and Node/punycode deprecation warnings remain.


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


## Current exact-head checkpoint — 29 December 2026

- Chapter Two PR #283 branch head: `b2d56cda551c32d182cea53e351ceede3906484e`. PR remains open, draft, unmerged and based on `main`; no rebase or merge.
- Latest exact-head Verify game **#3291** passed on exact head `332c88d6b55d7ff8912d6bc67887c14fc264205a`: story/relationship validation, **594/594 tests**, TypeScript checking and Vite production build all succeeded. Existing large-bundle warning is non-fatal.
- Final audited full-attendance route parser: **71,709 shortest / 71,782 representative / 71,902 longest** player-facing words across 61 required entries and seven major choices. Mutually exclusive single-resident/Candy-only variants are excluded. The model assumes maximum group attendance, prior acquaintance flags, C2-61 completion before C2-83, and the separate Kiran household event before C2-80. The shortest path is 291 words below the nominal 72,000-word floor (about 4 h 59 min at 240 WPM); no filler was added. This is an editorial estimate, not measured playtime.
- Latest continuity work: C2-60 Deepa-presence gating; C2-71 explicit group/single/Candy-only paths with named single-resident dialogue; C2-79 full-trio attendance wording aligned with its gate. No new flags, scenes, major choices or systems.
- Continue the Chapter Two story, continuity and route-accessibility audit. Version 1 remains Chapters One and Two only. Do not begin free-roam integration, Chapter Three, Mira systems review, merge/rebase or APK work until both chapter gates are complete.


## Schedule regression result — 29 December 2026

All 63 dated route-matrix rows match the screenplay scene metadata and the 2026 weekday calendar; all 61 required entries were checked. The new regression test passed in Verify game #3289. The corrected full-attendance route estimate remains 72,091 / 72,151 / 72,286; no measured runtime or Android playthrough is claimed. Continue the Chapter Two-only audit; do not start integration or Chapter Three.


## C2-80 conditional prerequisite — 29 December 2026

The full-attendance count includes C2-80 only if the existing Kiran household event has already set `c2-kiran-repair-complete` in an earlier valid Shetty-home window. If still pending, that event runs first and C2-80 plus its C2-14 callback are omitted. The route matrix, parser assumptions and regression test are aligned. Latest exact-head Verify #3291 passed with 594/594 tests and a successful production build.


## Final route-count audit — 29 December 2026

The final full-attendance selected-path count is **71,709 / 71,782 / 71,902**. It is 291 words below the nominal 72,000-word lower threshold, approximately 4 h 59 min at 240 WPM; no filler was added. The parser now selects one attendance path per scene, excludes author-only labels and missed-scene alternatives, and states its maximum-attendance and prerequisite assumptions. Verify game #3298 passed with 596/596 tests and a successful production build. Continue Chapter Two story/continuity/quality work only; do not begin integration or Chapter Three.

## Current Chapter Two handoff — 29 December 2026

- Latest exact branch head: `519ea4bc53fa9f39c7695b6be02307cbe7f0f55e`; Verify game **#3303 passed** with **598/598 tests**, story/relationship validation, TypeScript checking and Vite production build. The bundle-size advisory remains non-fatal.
- Screenplay correction on `0356c7a9ac584e6234416177fcb184f427b31298`: C2-23 and C2-36 each include a brief unnamed passer-by exchange. Their cast notes now list Candy and the passer-by, rather than saying Candy is alone. Regression test added. The following narrative-audit documentation commit is also verified by #3303.
- Full-attendance route count remains **71,709 shortest / 71,782 representative / 71,902 longest** across 61 required entries and seven major choices. The shortest route remains 291 words below the 72,000-word editorial floor (about 4 h 59 min at 240 WPM); no filler was added. This is not measured playtime.
- Chronology/date regression, resident-presence paths, first-meeting recovery, C2-46 client-room callback chain, C2-80 household prerequisite and public-place discovery/meeting state have been audited and protected by regression tests. The 63 dated matrix rows match the screenplay dates and 2026 weekdays.
- Next story task: continue the stitched-scene voice, pacing and repetition pass; expand mandatory material only where a genuine character/story gap exists. Do not inflate word count or add major choices. The approved Chapter Two target remains 72,000–86,400 player-facing words, and a timed story-only playthrough is still required before making a runtime claim.
- PR #283 remains open, draft and unmerged. PR #371 remains open, draft and unmerged. Do not rebase/merge, begin gameplay integration, Chapter Three, Mira systems review or APK work until Chapters One and Two pass their story gates.


## C2-01 / C2-12 attendance correction checkpoint — 29 December 2026

A final read of the shared-space opening and trial found named resident contributions/actions that needed clearer attendance treatment. C2-01 now gates Meera and Devika's separate contributions, keeps the closing bench exchange speaker-neutral, and explicitly handles one-resident/no-resident comparison paths. C2-12 now requires each named resident to be present and already met, prohibits transferring absent viewpoints, and keeps one-resident/no-resident outcomes self-contained without unsupported resident decisions or Kiran-note handoffs. Regression assertions were added for both scenes. The narrative consolidation audit records the correction. No new route, choice, flag, schedule, runtime event or intended word-count change. Latest screenplay/test head before this handoff-only update: `2d9dbda56cb9ed595bd85947cae35665c0b8cdf4`. Exact-head CI is pending; do not claim tests/build passed until the workflow reports success. PR remains open/draft/unmerged; no rebase or merge.


## C2-25 pre-trial chronology checkpoint — 29 December 2026

The 22 June noticeboard scene had described the temporary trial as active even though C2-12's trial is dated 27 June and C2-01 leaves it at proposal/discussion stage. C2-25 now says the trial is proposed and has not started; the note, notice, passer-by exchange and closing language are aligned. A regression test was added to guard the pre-trial wording and later C2-12 date. Narrative audit synchronized. Latest screenplay/test head: `73aab3001fb7cbb6e7a4008178db1d2ed30c2a7e`. Exact-head CI remains pending. No route, choice, flag, schedule, runtime or intended word-count change.


## C2-22 notice chronology checkpoint — 29 December 2026

The Thursday 25 June noticeboard scene also treated the shared-space trial as already underway, despite C2-12's Saturday 27 June trial date. C2-22 now labels the notice as a proposed trial planned for 27 June, keeps the route test in future tense, and aligns both Isha-present and Candy-only versions. Regression assertion and narrative audit added. Latest screenplay/test head: `263ce55d75ed5a3fbea75f07fa125eeb80565d22`. Exact-head CI remains pending. No route, choice, flag, schedule or runtime change.


## C2-36 day-before-trial checkpoint — 29 December 2026

C2-36 (Friday 26 June) now states that the residents will try the temporary arrangement tomorrow, Saturday 27 June; its notice and passer-by exchange no longer imply the trial is already active. Added a regression assertion and synchronized the narrative audit. Latest screenplay/test head: `dcc070804ecaba255c1fc81f8e6d88e6392f3dbe`. Exact-head CI remains pending. No route, choice, flag, schedule or runtime change.


## Canonical attendance test correction checkpoint — 29 December 2026

Verify game #3322 failed during story validation (603 tests: 600 passed, three failed). The C2-01/C2-12 attendance assertions were checking the expanded canonical scenes, but the attendance notes had only been inserted into the superseded legacy draft sections. The C2-36 assertion also expected a wording variant not used by the scene. Corrected the canonical expanded C2-01 and C2-12 with explicit attendance gates and aligned all three regression assertions with the canonical screenplay text. Narrative audit synchronized. Latest screenplay/test head before this handoff-only update: `52bbda472c9724125493fa7f0f6e565dbb79d654`. Exact-head Verify game #3324 is queued; no pass claimed. No route, choice, flag, schedule or runtime change.


## C2-36 canonical wording assertion correction — 29 December 2026

Verify game #3326 failed on `39fa9279a56fbbfe31ca5a5c4e78525085ceb665`: **602/603 tests passed**; story validation stopped at the C2-36 day-before-trial assertion, so TypeScript and production build were skipped. The screenplay's authored line is “I say the residents are trying a temporary arrangement tomorrow.” The test expected the same words without “I say”. Corrected only the assertion to match the canonical screenplay. New test-fix commit: `15d9e33790e8a1de083753c1efbb4b665016ee5e`. Exact-head CI is pending; do not claim pass until it completes. No scene, route, choice, flag, schedule, runtime or word-count change. PR #283 remains open/draft/unmerged.


## C2-66 individual-resident attendance correction — 29 December 2026

- The scene-by-scene review found that C2-66's early follow-through exchange included named Ananya, Meera and Devika dialogue before the explicit group-presence gate. This could imply absent residents had spoken on a single-resident or Candy-only route.
- Each contribution is now individually gated by the resident being known and present. Two repeated lines were removed. The existing multi-resident, single-resident and Candy-only paths remain intact; no new choice, flag, schedule, scene or system was added.
- Regression coverage checks the three individual gates and guards against the unconditional group attribution.
- Screenplay commit: `f827ebee956a029a9fe9af0b0acdbef42296d5b9`; test commit: `b78da24ee8a5ca0ad12b2ba495b9f4e47ec394aa`; narrative-audit commit: `d0472d2e8a5b86b61be3ca9837114ba08911e15e`.
- Documentation synchronization and exact-head CI are pending. Refresh route counts after the check; do not claim a pass or use the previous route estimate as a fresh recount.
- Continue Chapter Two scene-by-scene review only. PR #283 remains open/draft/unmerged; no rebase, merge, Chapter Three, gameplay integration, Mira systems review or APK work.


## C2-78 Friday-afternoon schedule correction — 29 December 2026

- C2-78 is Friday 3 July afternoon, outside Kiran's established Monday/Wednesday/Friday-evening Shetty-home window. Kiran's unscheduled appearance and dialogue have been removed; Kabir now tests the stop from both directions himself and keeps the model movable.
- No scene, route, choice, flag, schedule or character system was added or moved. Regression coverage checks the scene's window and absence of Kiran.
- Screenplay commit: `215e66e13680e4f42111b8c2dbf7bd3c34ba1050`; test commit: `ecbc0f2938d04098c3aa2d256dbf710e024fc07b`; audit commit: `725e0a6845a6acdf84265eb8fd90d64dee72c42c`.
- Exact-head CI is pending. Continue Chapter Two editorial and schedule review only; PR #283 remains open/draft/unmerged and Chapter Three/gameplay/APK work remains out of scope.


## C2-68 Isha schedule and prerequisite correction — 29 December 2026

- C2-68 was dated Saturday 4 July afternoon, but the live schedule and existing `c2-isha-print-test` event place Isha at Shetty home on Saturday morning (with Tuesday/Thursday afternoon recovery windows). The afternoon screenplay slot was unreachable.
- Moved C2-68 and its route-matrix row to Saturday 4 July morning. Removed the impossible first-meeting fallback because the event requires both `met-isha` and `isha-arc-3-complete`; the scene is explicitly conditional on those existing prerequisites and must not interrupt an unfinished Isha arc.
- Screenplay commit: `91e7b230aabeff2c54c96ff7492e70bbfa2823fd`; matrix commit: `a94f5810a5265805bee4557873d8b0e9004dca2a`; test commit: `9543cc5e9a6ea65f5b095b0392272fd73328f13e`; audit commit: `08e2a3b06aa7ac21ed5cf2f482c8e834d40a1fa3`.
- Exact-head CI is pending. Refresh the route count and confirm no conflict with C2-70 at the separate Nayak home before sign-off. PR #283 remains open/draft/unmerged.


## C2-77 Ananya home-window correction — 29 December 2026

- C2-77's Thursday 2 July afternoon home visit was outside Ananya's scheduled home availability. Her live schedule places her at home Tuesday/Friday mornings and at the market on weekday afternoons.
- Moved C2-77 to Friday 3 July morning, when Ananya is scheduled at home. The route matrix and chronology test now match. C2-81 remains in the same period at the separate Nayak home.
- Screenplay commit: `3ef4c044fb5c1705794395a1621b6c0032fac971`; matrix commit: `d9aa28644e9585a9d94b556808f4a34a8f83e197`; test commit: `ce1d3df76815c338cc12ddfa4e2cf26ce9df00bc`; audit commit: `dbb9a87498a66acc5095bfaa8b7ff5df582c4ba1`.
- Exact-head CI is pending. Continue checking proposed scene windows against the live weekly schedule and do not claim story completion or measured playtime.


## C2-81 Sandeep home-window correction — 29 December 2026

- C2-81's Friday 3 July morning window was outside Sandeep's established Nayak-home availability. He is scheduled there on weekday evenings.
- Moved C2-81 to Friday 3 July evening. C2-77 remains Friday morning at Ananya's home and C2-78 Friday afternoon at the Shetty home. Matrix and chronology test updated.
- Screenplay commit: `19bf090317bb340ed04cf3f2c723cb6eba264b1f`; matrix commit: `99d0350ca176c50e2b09e44ff6e69c010cac120c`; test commit: `598cef8da56e941d8d1ee34f28d9a0dca272ac51`; audit commit: `0f7cf8730da41c0f466a204322e653431220a64f`.
- Exact-head CI is pending. Continue checking proposed scenes against actual resident availability; do not start free-roam or gameplay integration.


## Remaining one-off resident-presence windows — 29 December 2026

- The schedule audit identified four scenes that need explicit one-off story-presence windows during later integration: C2-66 (eligible Ananya/Meera/Devika at the square, Monday 29 June afternoon), C2-71 (eligible residents at the square, Sunday 5 July afternoon), C2-74 (Shankar at Old Junction tea stall, Tuesday 30 June morning), and C2-79 (Ananya/Meera/Devika at Corner Café, Sunday 5 July morning).
- These are one-off authored encounters, not recurring routines. Their presence entries are deliberately not being added to daily-loop.ts until both chapter story gates pass. Preserve acquaintance/attendance fallbacks; do not imply the current recurring schedule already makes these residents present.
- Ordinary recurring-window mismatches were corrected in the screenplay and route matrix: C2-68 Saturday morning, C2-77 Friday morning, C2-78 Saturday afternoon, C2-81 Friday evening.
- The route matrix now records the four one-off requirements. Story-only review continues; no gameplay/free-roam integration, Chapter Three, Mira system review, rebase/merge or APK work.


## Corrected third-week chronology regression assertions — 29 December 2026

- Verify runs #3340 and #3345 failed because the screenplay progression table and third-week regression test still expected the old C2-68/C2-77/C2-81 windows after the authored scenes and route matrix had been corrected.
- Synchronized the screenplay progression table, route-matrix ordering and tests: C2-77 Friday 3 July morning; C2-78 Friday afternoon; C2-81 Friday evening; C2-68 Saturday 4 July morning. The C2-68 test now checks the real Isha prerequisites instead of expecting an impossible first-meeting recovery.
- Latest test commit: `e330fcd14c2e096cb4c2d3744488049419f31861`; audit commit: `93d09337144e0490cf9040bdef6a6dba6c5c9684`. Exact-head CI is pending; no pass claimed.


## C2-78 Kabir Saturday-afternoon window correction — 29 December 2026

- C2-78 was Friday 3 July afternoon, but Kabir's existing Shetty-home schedule is Saturday afternoon. Moved the scene to Saturday 4 July afternoon.
- Updated the screenplay progression table, route matrix and chronology regression list. C2-68/C2-70 remain Saturday morning; C2-78 is afternoon; C2-73 is evening.
- Screenplay commits: `dad04bb8bd3d9a3bd04bd55711d7c4998b732c13` and `222f658b71539f0d92e4899a8fb7e2a603e9af67`; matrix commit: `ae2804a5503266681b84ef4870a5a5011123b673`; test commit: `01c96c1e512065b0c8e686bfe82f69e0077c6ad4`; audit commit: `becb2fda360aade9a4c9d89db1db79780bdd45ec`.
- Exact-head CI is pending. Continue story-only schedule and continuity review; do not start free-roam or gameplay integration.


## One-off resident-presence window inventory update — 29 December 2026

C2-69 has since moved to Wednesday 1 July afternoon at Nayak home, matching Tara's existing weekday-afternoon window and the Chapter Two rehearsal-message event. It is no longer a one-off presence requirement. Deferred date-bound presence integration inventory: C2-66, C2-71, C2-74 and C2-79. No recurring weekly schedule was changed.


## C2-78 final chronology ordering and C2-81 test assertion — 29 December 2026

- The C2-78 Saturday-window verification attempt found a stale ordering in the screenplay progression table and a C2-81 test expecting `Nayak home` instead of the authored `Nayak home, dining area`.
- Reordered the progression table to match the route matrix and corrected the location assertion. No story content changed in this cleanup.
- Screenplay chronology commit: `121e07ef04f54d85af2ff6f88869157414b74b01`; test commit: `46fdd8de9e67227966cee89d0fe1ec754abc38ff`; audit commit: `5cd75fdadf3b2f33be4aeb1104a114e007ba46e7`. Exact-head CI is pending.


## C2-68 distinct-window correction — 29 December 2026

- C2-68 and C2-70 both occupied Saturday 4 July morning. Moved C2-68 to Thursday 2 July afternoon, another valid Isha Shetty-home window supported by the existing print-test event resolver. C2-70 remains Saturday morning, so required scenes no longer share a period.
- C2-68 still requires `met-isha` and `isha-arc-3-complete`; no first-meeting fallback is allowed. Screenplay progression, route matrix and regression tests updated.
- Screenplay commit: `b3387df832ee8f226e0f518fe6a49a629404a32d`; progression commit: `40be7a67e8d32252625477461084a6873c7e0d8a`; matrix commit: `9726b320ed144a1073948ce8574304c9d9483f6a`; test commit: `155a0b01d3ed2f30494e56ea060a9b3e153c2420`; audit commit: `1887aba2f4572294a93d72c50bda86da24432856`.
- Exact-head CI is pending. Continue Chapter Two story/route review only; no free-roam or gameplay integration.


## C2-78 Kabir first-meeting priority correction — 29 December 2026

- The existing resolver gives `kabir-first-meeting` priority when `met-kabir` is absent, then exposes C2-78 once the existing flag is set in the same Saturday-afternoon window. Removed C2-78's duplicate embedded introduction and documented the priority handoff.
- If C2-20 and optional C2-41 were both missed, first meeting runs first; C2-78 follows without repeating the introduction or creating a second flag. Matrix and regression tests updated.
- Screenplay commit: `57109f986946c6cfd12e542cbe25322a46488366`; matrix commit: `531783b7ea9b57b450abc7956e0bbe722c8fb677`; test commit: `087b3ef76fba59c838a5dfd24e4f23ee42a5570f`; audit commit: `7f1c4a34b8490228f2ee6c6e9dbb7cc733c4ff69`.
- Exact-head CI is pending. Keep Chapter Two story/route review as the only active priority.


## C2-69 Tara first-meeting priority correction — 29 December 2026

- C2-69 no longer embeds a duplicate Tara introduction. If `met-tara` is absent, the existing `tara-first-meeting` event runs first in the same Wednesday-afternoon window; once it sets the flag, C2-69 follows. If the flag remains absent, omit C2-69 and its C2-14 callback.
- C2-69 now uses Wednesday 1 July afternoon, matching Tara's established Nayak-home window. The existing first-meeting event runs first in that same window if needed; C2-69 follows only after `met-tara` is set. Matrix and regression coverage updated.
- Screenplay commit: `4e6752a23f1894ede519a10b960c3c6054277b5f`; matrix commit: `eff2ed49f35d92800cd310f8c88f25f4aa9c3900`; test commit: `f795b9282c1a2ef033c2895b3c4b5c87947ebeee`; audit commit: `59169e94d072ce9bb1b47f5c04c6a3765fb08c33`.
- Exact-head CI is pending. Keep Chapter Two story and route work as the only active priority.


## C2-69 Wednesday-window first-meeting handoff — 29 December 2026

- Moved C2-69 from Tuesday 30 June night to Wednesday 1 July afternoon, matching Tara's established Nayak-home schedule and the existing Chapter Two rehearsal-message resolver. It is no longer a one-off night exception.
- If `met-tara` is absent, `tara-first-meeting` runs first in the same Wednesday-afternoon window; once it sets the flag, C2-69 follows without repeating the introduction. If the flag remains absent, omit the follow-through and its C2-14 callback.
- Screenplay progression, route matrix and tests updated. The one-off presence inventory no longer includes C2-69.
- Latest screenplay commit: `3e2fd20ea0c3fc70be65058087f02b856bacd4a1`; progression commit: `85e2ab4a9c2197c5b661318df6866d8f6b8d69e1`; matrix commit: `1b055d55c2d3eadadcaf7edcaa59bb46d0e562ea`; test commits: `49099e54a34933bfe1d7b8c150f6b25690859fc2`, `a0f58badd75bda857cd6ebcce9479a3400cfc345`, and `7414e90ee0281f2a637f2a6f43069e57e7b80305`; audit commit: `e9a68d5d444101168a689bdb64d7d9c1c2056ed6`.
- Exact-head CI is pending. Continue Chapter Two story and route work only.


## Exact-head verification and selected-path count — 29 December 2026

- Verify game #3403 passed on exact branch head `afc371dfbf715d5b845dd3dd454614ac38942845`: 607/607 tests, story/relationship validation, TypeScript and production build passed. Run: https://github.com/candy222006/the-neighbours-remaster/actions/runs/52564440130
- Selected-path parser output from screenplay/test head `7414e90ee0281f2a637f2a6f43069e57e7b80305`: 71,808 shortest / 71,881 representative / 72,001 longest words under full-attendance assumptions. This is an editorial route estimate, not measured runtime. Shortest is 192 words below the nominal 72,000-word floor; don't pad mechanically.
- Screenplay and route-matrix chronology match at 62 dated rows and 62 unique time windows (excluding optional C2-41). Timed story-only playthrough remains outstanding. No measured playtime or final completion claim.


## C2-14 optional-attendance callback correction — 29 December 2026

- The Monsoon Welcome Market callback now recalls the market's general atmosphere rather than assuming Isha and Tara were present; their exchange in C2-65 is conditional on both being known and naturally present.
- The Corner Café callback now recalls Candy's visit and Nikhil's low-pressure hospitality without claiming that the optional Ananya/Meera/Devika gathering occurred. Their full exchange remains gated on all three being known and naturally present in C2-79.
- Added a regression test for both closing callbacks. No new flags, routes, choices or attendance assumptions; no runtime behavior changed.
- Screenplay commit: `c1aa35440213c51325e0f6edb115555b105e9028`; test commit: `5a3306f06c503ff985b3bca7677ff93e87e93d91`; route-matrix commit: `289adc6ad853b2a19c803ab5166e323fd4185b6e`. Verify game **#3413 passed** on the resulting documentation head `9519a70cbd0de8135f1272894a2bd904e32ecd3c` with **608/608 tests**, story/relationship validation, TypeScript and production build.
 

## C2-84 retrieval continuity refresh — 29 December 2026

C2-84's player-facing retrieval now matches the C2-62 state: attended path retrieves the book from the drawer; missed path retrieves it from the bag. These are separate conditional paragraphs. Both paths move the book to the shelf, and the later shelf-access line no longer assumes a drawer origin. The author-only paragraph describing both alternatives has been removed from the scene body. A regression test covers both branches. Verify game #3451 passed on the preceding head `c1690febf74318ed006f73114c84891d736d8daa`; this correction requires a new exact-head run. Chapter Two only; PR #283 remains draft/unmerged. No merge, rebase, Chapter Three, gameplay integration, Mira systems review or APK work.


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


## C2-43 plant-watering / maintenance continuity — 30 December 2026

C2-43 now explicitly distinguishes Chapter One's provisional plant-watering sheet from a general maintenance rota. The earlier sheet covers volunteered watering days only, not repairs or wider upkeep of the square. The exception discussion is about a possible future voluntary maintenance arrangement. Regression coverage checks both Chapter One's retained watering rota and the revised C2-43 wording. No new route, choice, flag, schedule or character responsibility.


## Public-place meeting-state matrix alignment — 30 December 2026

- Follow-up review found stale public-place summary wording in the route matrix: Nikhil's introduction was still described as depending on `visited-cafe`, and Sahana's as depending on `visited-pharmacy`.
- Corrected the matrix to use Nikhil's existing `cafe-talked-to-nikhil` conversation flag. Sahana always introduces herself; `visited-pharmacy` records location discovery only, and no separate Sahana conversation handler/meeting flag exists.
- Added regression assertions to `tests/chapter-two-route-count.test.mjs` for both matrix rules and for absence of the obsolete Sahana condition.
- No screenplay or runtime code changed; no new flags, routes, choices, schedule changes or word-count changes. Verify game on the latest head is pending; do not treat this checkpoint as passed until Actions confirms the exact head.


## Exact-head verification — public-place meeting-state alignment — 30 December 2026

Verify game **#3512 passed** on exact story/parser/test head `8970f11e4050aa2d8cbba0876e187cba24837884`: **613/613 tests**, story/relationship validation, TypeScript checking and Vite production build succeeded. The selected-path parser returned **71,895 / 71,974 / 72,088** shortest/representative/longest. The route matrix now distinguishes Nikhil's conversation flag from café discovery and Sahana's self-introduction from pharmacy discovery. Companion checkpoint refresh is documentation-only; no screenplay or runtime source changed.

## Current owner decision — acceptance gates updated (31 December 2026)

The project owner has explicitly waived the human timed story-only playthrough and the separate fluent-Kannada sign-off as Chapter Two acceptance requirements. These are **not outstanding blockers** and must not be used to hold Chapter Two completion or the next project step.

The accepted basis for Chapter Two story review is the source-level continuity/route audit and automated validation. The exact documentation-head Verify run [#52930456658](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52930456658) passed; the preceding source/test checkpoint passed **765/765 tests**, story/relationship validation, TypeScript checks and the Vite production build.

This waiver does not convert unperformed manual checks into completed tests. Do not claim a measured 5–6-hour playtime, human playthrough, native-speaker Kannada review, Android-device test, deployment or APK readiness. Preserve those distinctions in future status reports.
