# Chapter Two — Current Mainline Continuity and Acceptance Audit

**Date:** 31 December 2026  
**Auditor:** Avi  
**Repository:** `candy222006/the-neighbours-remaster`  
**Audited main commit:** `b6f930cc88cf67b7c0721d78bbf028a47fffd4cf`  
**Chapter Two integration:** PR #423, squash merge `c9e9a90e8347e937ddd84a511ee54d1db5c8091b`  
**Status:** Source/documentation audit. No screenplay or runtime changes made in this pass.

## 1. Current source-of-truth status

Chapter Two is integrated into `main` through PR #423. The former source PR #283 is closed and unmerged because its divergent branch was superseded by the clean integration candidate; it is not pending work. The old PR's source branch and review history remain preserved.

The current mainline Verify run is [#52960502514](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52960502514), on exact head `b6f930cc88cf67b7c0721d78bbf028a47fffd4cf`. The workflow completed successfully with:
- **1,170/1,170 tests passed**.
- Story/relationship validation passed.
- TypeScript and Vite production build passed.
- Production-bundle check confirmed developer-drawer code and labels are absent.

This is repository-level automated verification, not a human playthrough or Android-device test. The build retains a non-blocking large-chunk warning.

## 2. Structural and chronological cross-check

The canonical screenplay contains **63 unique top-level C2 scene headings**:
- **61 required mainline entries**.
- **C2-41**, the optional Sunday-morning Shetty-home alternative.
- **C2-63**, archived and intentionally unscheduled.

No duplicate top-level C2 scene IDs were found.

The dated screenplay progression contains **62 visit rows**: 61 required entries plus the two separate C2-28 morning/afternoon segments. The route matrix contains **63 dated rows**, adding optional C2-41. A row-by-row crosswalk confirms that all **62 required screenplay rows match the corresponding route-matrix scene/date rows exactly**; there are no missing or extra required rows. All 62 dated screenplay rows were checked against the 2026 calendar; **zero weekday/date mismatches** were found.

The canonical story window is 15–29 June 2026. The seven approved major choice moments remain:
1. C2-01 — opening perspective and contribution.
2. C2-12 — reversible trial outcome.
3. C2-28 — quiet/busy observations and limited recommendation.
4. C2-43 — agreement wording and exception boundary.
5. C2-47 — Meera's consent-sensitive editorial decision.
6. C2-58 — Rohan's invitation framing, with four mutually exclusive outcomes.
7. C2-60 — Isha's coursework perspective; Isha owns the final decision.

C2-62 remains a mainline family midpoint without an extra choice. C2-14 remains the single date-boundary close.

## 3. Chronology and callback points rechecked

- **C2-60 / C2-68:** C2-60 is Saturday 20 June morning, before the time-consuming C2-65 market visit. C2-68 follows on Thursday 25 June. C2-60's callback references the earlier C2-49 conversation, not a future scene.
- **C2-58 / C2-26:** C2-58 is Monday 22 June evening, separated from C2-01 and followed by the Thursday 25 June C2-26 game-night progression. Its four invitation outcomes remain mutually exclusive and the later callback must use only the recorded outcome.
- **C2-74 / C2-46:** both occupy Tuesday 23 June morning at different locations. C2-74 is the non-advancing tea-stall conversation and precedes time-costing C2-46; the documented period-order regression coverage protects that sequence.
- **C2-83:** it follows the C2-61 personal photo-essay introduction and is unavailable if C2-61 was missed. The C2-14 callback is attendance-gated.
- **C2-79:** the current Sunday-morning schedule is Candy and Nikhil at Corner Café. The conditional Ananya/Meera/Devika exchange is not part of the current route and must not be enabled by inventing a one-off presence window.
- **C2-66 / C2-71:** the trial follow-through distinguishes attended and missed C2-28 paths. A missed scene never becomes a choice Candy made or a resident decision he witnessed.
- **C2-80 / C2-14:** the date-boundary close waits for an eligible C2-80 reply or missed marker; without that prerequisite it can close after the final Sunday-night window. The close does not consume another daily period.
- **C2-46:** Ananya's client-room furniture adjustment remains distinct from C2-19's shared-square drawings. C2-51/C2-46/C2-77/C2-79 callbacks retain their separate knowledge and attendance conditions.

No chronology or knowledge defect was found in these audited points. No scene, dialogue, choice, flag, schedule, location or character presence window was changed.

## 4. Route-length and acceptance boundary

The current selected-path parser records **72,024 shortest / 72,103 representative / 72,217 longest** player-facing words across the 61 required entries and seven approved major choices, under full-attendance/full-cast assumptions. These are editorial text estimates, not measured playtime or a prediction of a typical route.

The project owner has explicitly waived:
- The human timed story-only playthrough.
- Separate fluent-Kannada/native-speaker sign-off.

Neither is an acceptance blocker and neither is claimed as completed. The source-level missed-thread and presence-route regression coverage remains the accepted review basis; any optional manual spot-checks are notes, not release gates. Do not describe automated checks as a human playthrough.

No Android-device test, APK build, deployment acceptance or measured 5–6-hour runtime is claimed.

## 5. Remaining narrative work

This audit confirms the current route structure and the cited continuity chains; it does not claim a fresh full-length, line-by-line prose polish of all 61 scenes. The next story pass should continue in canonical dated order, reading the actual scene prose rather than storage order, and focus on:
- Character voice consistency across the full two-week sequence.
- Repeated explanatory beats and dialogue that restates an earlier scene without adding new context.
- Scene-to-scene emotional transitions, especially the movement from shared-space discussion into independent resident and family arcs.
- First-meeting and missed-scene language where a character's acquaintance flag may be absent.
- Whether each scene has a distinct dramatic job and whether optional content remains genuinely optional.

Do not add a new character, location, schedule, job, chore, major choice or gameplay system. Do not begin Chapter Three or review Mira-owned features before Candy authorizes that phase.

## 6. Verification evidence and scope

- Mainline exact-head Verify: [run #52960502514](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52960502514), head `b6f930cc88cf67b7c0721d78bbf028a47fffd4cf`, 1,170/1,170 tests passed.
- Chapter Two clean integration: [PR #423](https://github.com/candy222006/the-neighbours-remaster/pull/423), merged as `c9e9a90e8347e937ddd84a511ee54d1db5c8091b`.
- The original PR #283 was closed unmerged after PR #423 superseded its divergent branch.

This document is an updated status and structural continuity record. It does not change the screenplay's canon or substitute for later narrative polish.
