# Chapter Two — Playthrough and Language Acceptance Protocol

**Status:** Automated/source-level validation is the accepted basis for Chapter Two story review. The project owner has explicitly waived the human timed playthrough and separate fluent-Kannada sign-off as acceptance gates. The optional procedures below are retained as reference only; neither is required to proceed.

## Baseline and scope

- Branch: `avi/chapter-two-mainline-expansion-1`
- Last verified runtime/source head: `7ceaca259dafef7e05e7fb3846f369b5cc29fc04` (exact-head CI passed; see run below).
- Latest documentation head before this protocol update: `d0ba3ed0ff35d16e236d995ccec184810aafcdcf`; Verify game [#52928830181](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52928830181) passed **765/765 tests**, story/relationship validation, TypeScript checks and Vite production build.
- Current documentation head before this protocol: `17ea75197a5d5ee2379c22c2a895d795a5a77768`
- Latest exact-head CI: [Verify game #52928171805](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52928171805), **765/765 tests passed**, story/relationship validation, TypeScript and Vite production build passed.
- Documentation-only checkpoint head `9735431afaa2dbefdf699c5f4545608dd2f58db9` also passed [Verify game #52928504110](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52928504110), with **765/765 tests** and successful validation/build.
- Documentation checkpoint [Verify game #52925036231](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52925036231) also passed on `17ea75197a5d5ee2379c22c2a895d795a5a77768` with **765/765 tests**, story/relationship validation, TypeScript checks and production build.
- The independent screenplay-to-route-matrix crosswalk confirms all 63 dated rows map to screenplay sections with matching dates and weekdays. C2-28 has two independent segments; C2-41 is optional; C2-63 is intentionally unscheduled.
- Canonical V1 window: Monday 15 June–Sunday 28 June 2026; C2-14 closes on Monday 29 June.
- Scope: 61 required mainline entries and seven approved major choices. C2-41 is optional and separate from the required route; C2-63 is archived/unscheduled. C2-28 morning is an alternative segment, not an additional required entry.
- The selected-path parser reports 72,024 shortest / 72,103 representative / 72,217 longest player-facing words under full-attendance/full-cast assumptions. At 240 words per minute this is approximately 5 h 00 min to 5 h 01 min. This is an editorial estimate, not a measured playthrough.

## A. Preflight

1. Check out the exact Chapter Two branch and record the commit SHA.
2. Use Node.js 20.19+ or 22.12+ as specified by the repository.
3. Run `npm install`, `npm test`, `npm run typecheck` and `npm run build`. Record the output and commit SHA; do not substitute a different branch or combine PR #371.
4. Start from a clean save with Chapter One completed and Chapter Two just beginning on Monday 15 June. Do not use debug flags, manually add story flags, or carry a save with unknown history.
5. Use first-read dialogue settings: previously-read auto-skip off, no fast-forward, and ordinary dialogue speed. Record browser/device, viewport, text speed and any accessibility settings.

## B. Optional timed normal-route playthrough (waived; not an acceptance gate)

1. Start the timer at the first player-facing Chapter Two scene. Record the start time.
2. Follow the dated route matrix and play a coherent normal route through the 61 required entries. Make one selection at each of the seven approved major choices. Do not deliberately skip required scenes to improve the time.
3. Let all dialogue and scene transitions play at the recorded settings. Do not include time spent away from the game in active-play time; record pauses separately.
4. Stop after C2-14's date-boundary close. Record active-play duration, wall-clock duration, any pauses, missed scenes, unexpected resolver priorities, dialogue that repeats or feels unclear, and any blocker.
5. Compare the measured active-play duration with the approved Chapter Two target of **5–6 hours of player-facing main authored story**. Do not use the word-count estimate as a substitute. If the run falls short, identify actual missing/too-brief authored beats; do not add filler to meet a number.

**Run record**

- Tester / date:
- Commit SHA:
- Browser or device / viewport:
- Dialogue and accessibility settings:
- Start / finish:
- Active-play duration:
- Paused duration:
- Scenes missed or unexpectedly unavailable:
- Choice outcomes selected:
- Repetition, pacing or continuity issues:
- Result: PASS / FAIL / NEEDS REVISION

## C. Missed-thread and presence-route checks

Use separate clean saves or reproducible checkpoints. Record the actual displayed dialogue and resulting flags for each case.

1. **Missed C2-01:** skip the 20 June opening. Confirm C2-12 remains reachable in its 27 June window, identifies the opening as missed, and never attributes the residents' earlier progress to Candy.
2. **C2-01 / C2-12 presence matrix:** check zero, one and multiple eligible known residents. Absent or unfamiliar residents must contribute no dialogue or action. A single resident must not receive group framing; the zero-resident path must remain Candy-only. Choice responses must include only eligible residents actually present.
3. **Missed C2-28:** confirm C2-66 and C2-71 use only the original temporary arrangement and current observations. They must not invent one of the four C2-28 outcomes or claim Candy heard a review he missed.
4. **Missed C2-20:** confirm C2-78 performs the appropriate first-meeting recovery, C2-62 does not claim the book was moved into the drawer, and C2-84 retrieves it from the bag before shelving it.
5. **Missed C2-16:** confirm C2-74 introduces Shankar and Basavaraj in the correct order before either is treated as familiar.
6. **Missed C2-61:** confirm C2-83 is unavailable and C2-14 does not recall Meera's June photo-essay title or prints.
7. **C2-80 prerequisite:** test both an eligible prior Shetty/Kiran thread and no eligible prerequisite. When eligible, C2-14 waits until C2-80 completes or is marked missed after Monday evening; otherwise the close is not delayed.
8. **C2-79 café:** confirm the current Sunday-morning route is Candy and Nikhil only. Do not spawn Ananya, Meera or Devika at the café.
9. **Optional C2-41:** confirm it is a no-time Shetty-home alternative to C2-28 morning, requires Deepa and Kabir to be present, and does not pre-empt the independent C2-13 Deepa callback.

## D. Optional Romanized Kannada review (waived; not an acceptance gate)

A fluent speaker familiar with contemporary Karnataka conversational usage should review all player-facing Kannada in the 63 screenplay sections, not only the examples or lines flagged by automated checks.

For every Kannada phrase, check:

- Meaning and grammar in the exact conversational context.
- Natural colloquial spelling in the project's chosen Romanization; consistent spelling for the same speaker and phrase.
- Register and code-switching for the speaker, relationship and setting.
- Whether the phrase sounds spoken rather than inserted to meet a quota.
- Whether the surrounding English makes the scene understandable without a dictionary-style translation.
- Whether the phrase fits the character: grandparents and local vendors/tea-stall regulars may use more Kannada; main neighbours code-switch occasionally and naturally.
- Whether any change accidentally alters the meaning, emotional temperature or relationship boundary.

The automated guard currently checks Roman script and a set of rejected spellings. Passing that guard does **not** establish linguistic correctness.

**Reviewer record**

- Fluent reviewer / dialect or region familiarity:
- Review date and screenplay commit:
- Overall result: PASS / PASS WITH CORRECTIONS / FAIL
- Line references and proposed corrections:
- Confirmed spelling conventions:
- Confirmed character/register distinctions:
- Final accepted screenplay commit:

## E. Release gate

Chapter Two story acceptance is complete when:

- [ ] The missed-thread and presence-route source-level cases remain covered by automated validation; any remaining manual spot-checks are treated as review notes, not blockers.
- [ ] The current source and documentation head passes exact-head CI.
- [ ] The final branch/PR status is recorded without claiming an unmerged PR is part of `main`.

The project owner has waived the timed normal-route playthrough and separate fluent-Kannada review. Do not report either as completed; report them as waived and non-blocking. The word-count-derived duration remains an editorial estimate, not measured playtime. This waiver does not imply deployment, Android-device testing, APK readiness or PR merge.
