# Research Brief — Phase 4 Raghav Family-Call Content Slice

**Owner:** Avi — authored content and narrative continuity  
**Technical owner:** Mira — phone runtime, call UI/state, persistence and tests  
**Date:** 31 December 2026  
**Baseline:** `735322070d19b088dcfb3859290da880a2223d1f`  
**Status:** Research and content proposal only. No runtime changes, new story events, flags, characters, schedules, assets or audio.

## 1. Task boundary and current contract

This is one bounded content-only improvement to the existing optional voice call with Raghav (Appa). It deliberately uses the current base `family-call` personal activity rather than introducing a new call system.

Current-main source facts checked:

- `src/world/personal-activities.ts` defines `PersonalActivityEvent` and `PersonalActivityChoice`. A choice contains only `label`, `response` and `flag`.
- The existing `family-call` activity has four family choices. Raghav's current choice uses the stable flag `personal-call-raghav`.
- `src/world/phone-calls.ts` maps that flag to the Recent Calls title **A call with Appa**. Recent Calls is derived from completed personal journal entries, not a separate call-session store.
- Mira's verified handoff in PR #257 comment #8254038039 confirms that the Calls tab's always-enabled VOICE CALL action opens the generic Personal Activity modal. There is no incoming/ringing state, answer/decline/missed lifecycle, pause/resume, persisted in-progress session, dedicated end control, or call notification deep-link.
- Raghav intentionally has no family-arc event. `getFamilyCallArcEvent('personal-call-raghav', ...)` returns `null`; the call remains a short supporting family interaction.
- The ordinary call journal entry is written after the response's CONTINUE action. The existing flag and journal are stored in the active save slot.

**Implication:** author one stronger response paragraph for the existing Raghav choice. Do not describe it as an incoming call, a multi-turn conversation, a branching call tree, a declined/missed call, or a resumable session. Do not claim schedule-aware availability or a call notification.

## 2. Research inspected and decisions

### A. CALLER ID — phone-call-first visual novel retrospective

Source: https://gumsoda.itch.io/caller-id/devlog/1023873/behind-the-scenes-soundtrack-release

The development retrospective describes the phone call as a deliberate framing device for a short visual-novel exchange, with repeated layout iteration and a focused two-character conversation.

**Adopt**
- Give the exchange one clear conversational purpose.
- Make the caller's identity and the reason for the conversation legible.
- Keep the call concise; avoid adding branches merely to make it appear interactive.

**Adapt**
- THE NEIGHBOURS currently presents family calls through an existing Personal Activity modal, not a dedicated call screen. Content must fit that truthful presentation.

### B. Ren'Py official dialogue-menu and screen documentation

Sources:
- https://www.renpy.org/doc/html/menus.html
- https://www.renpy.org/doc/html/screens.html
- https://www.renpy.org/doc/html/save_load_rollback.html

Ren'Py separates displayed dialogue/UI from player actions, and its menu model makes the consequence of a selected response explicit. Its save/rollback documentation also highlights that interaction state and narrative state need deliberate treatment.

**Adopt**
- Keep authored response text separate from the control that advances the interaction.
- Make the chosen response readable as a complete beat before the player continues.
- Avoid hidden state changes or implied consequences that the current data contract cannot represent.

**Reject**
- Do not port Ren'Py screens, script syntax, save model or runtime. Our current Vite/TypeScript/browser architecture and existing activity contract remain authoritative.

### C. Stories Engine — open-source simulated-phone narrative architecture

Source: https://github.com/AlexisVedrenne/storie-engine

The repository describes a phone-format narrative system with calls, messages, social feed and journal, using authored content, conditions and flags. GitHub identifies the repository's licence as **MIT**; its README identifies a Vue 3/Quasar application and editor/runtime split.

**Adopt**
- Treat the phone as a coherent narrative surface: the call's authored content and the completed journal record should agree.
- Keep story content and device presentation conceptually separate.

**Reject**
- No code, assets, editor, Vue/Quasar stack, Pinia store or dependency reuse. This is a product-pattern reference only.

### D. Existing THE NEIGHBOURS family-call and save implementation

Sources inspected on the current project baseline:
- `src/world/personal-activities.ts`
- `src/world/phone-calls.ts`
- `src/story/arcs/family.ts`
- Mira's exact implementation handoff in PR #257 comment #8254038039

**Adopt**
- Reuse the current `family-call` event and the existing Raghav choice.
- Preserve `personal-call-raghav` as the only selected-call flag.
- Preserve the existing journal-derived Recent Calls title and save-slot behaviour.

**Reject**
- No second call-history store, session ID, new flag, callback, relationship stat, notification, schedule gate or UI state.

## 3. Content design

The content should reflect the established family canon: Raghav is Candy's practical, caring father; Candy is staying in his paternal grandparents' existing house; Candy has visited the house before but is now experiencing its everyday routines. The call should feel like a father checking in, not an interrogation or a major emotional scene.

The single response beat should:
1. acknowledge Raghav's existing questions about the grandparents and whether the town is becoming familiar;
2. let Candy describe the difference between occasional visits and living in the house day to day;
3. have Raghav respond with practical warmth and permission to settle in at his own pace;
4. close naturally, without creating a new promise, task or scheduled callback.

Avoid inventing a new family incident, business problem, property matter, errand, visit, or future event. Avoid turning Raghav into a distant or controlling parent.

## 4. Scope and integration contract

- Target only the existing `family-call` choice whose flag is `personal-call-raghav`.
- Keep the choice label and flag unchanged.
- Replace only the response text with the candidate in `docs/PHASE-4-RAGHAV-CALL-CONTENT-PACK-01.md`.
- Keep the shared `family-call` intro and all other family choices unchanged.
- Do not edit `src/world/phone-calls.ts`, `src/world/personal-activities.ts`, `src/story/arcs/family.ts`, tests or runtime documentation in this Avi-owned content proposal.
- Do not add a story arc: Raghav's existing resolver intentionally returns no arc event.
- This PR is not an implementation or acceptance claim. Runtime integration and exact-path browser verification remain Mira's engineering responsibility.

## 5. Acceptance evidence required when integrated

The technical owner should verify the existing Calls tab path, confirm the Raghav option renders the new text, confirm CONTINUE produces the existing **A call with Appa** journal/Recent Calls record, and confirm no duplicate entry is produced by the normal completed interaction. Save-slot isolation should continue to follow the existing journal/flags save object.

No new test suite or new call behaviour is requested by this content-only PR. Do not report incoming-call, decline/missed, pause/resume, schedule or notification functionality as tested; those features do not exist in the confirmed contract.

## 6. Source and licence notes

- CALLER ID development retrospective: focused phone-call framing and interaction iteration.
- Ren'Py official documentation: dialogue choices, screen/action separation and save/rollback concepts; documentation reference only.
- Stories Engine GitHub repository: MIT-licensed phone-narrative product reference; no source code, assets or dependencies reused.
- THE NEIGHBOURS current-main implementation and Mira's PR #257 handoff: controlling technical contract.
