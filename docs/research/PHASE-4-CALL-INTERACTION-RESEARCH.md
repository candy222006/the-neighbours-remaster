# Research Brief — Phase 4 Character-Led Phone Calls

**Owner:** Avi — narrative and interaction design  
**Technical owner:** Mira — call state, UI, time/schedule handling, persistence, tests  
**Date:** 31 December 2026  
**Baseline:** `b6f930cc88cf67b7c0721d78bbf028a47fffd4cf`  
**Status:** Research and authoring contract only. No runtime changes, no new story scenes, no audio/assets.

## 1. Current implementation boundary

Current main's `src/world/phone-calls.ts` derives recent family call entries from completed journal records. The call launcher itself routes to existing authored personal activities; this is a valid story foundation but not a developed in-call interaction loop. The video-call experience is an authored illustrated scene, not live camera/microphone AV. The current content pack explicitly defers new call dialogue until Mira confirms the actual supported interaction contract.

This brief does not assume the UI can display incoming-call state, answer/decline controls, a live transcript, branching response buttons, call duration, or interruption handling. Those are requirements to confirm, not claims about existing behaviour.

## 2. Research inspected

### A. CALLER ID — phone-call-first visual novel
Source: https://gumsoda.itch.io/caller-id/devlog/1023873/behind-the-scenes-soundtrack-release

The developers describe using a phone call as the framing device for a short, tightly scoped VN. Their retrospective discusses repeated UI layout iteration and the choice to focus on two speaking characters, with dialogue authored collaboratively.

**Adopt**
- The call interface should make the exchange feel distinct from an ordinary dialogue box.
- Use the contact's identity and a clear call-state transition to establish the interaction.
- Keep each call focused on one conversational purpose rather than adding branches for their own sake.

**Adapt**
- Our calls are embedded in a life sim, so they must preserve the player's ability to decline, return later where appropriate, and respect the recipient's schedule.
- A family call can be warm and ordinary; not every call needs a dramatic reveal.

### B. Steins;Gate / Steins;Gate 0 phone interaction patterns
References:
- https://en.wikipedia.org/wiki/Steins%3BGate_0
- https://www.researchgate.net/publication/400989422_Digital_Storytelling_Structure_of_Adventure_Games_A_Case_Study_of_Steins_Gate

These sources describe phone-mediated choices, incoming calls/messages that can be answered or ignored, and short message exchanges whose choices may or may not affect the main branch.

**Adopt**
- Distinguish story-critical calls from optional social calls.
- An ignored/declined call can be a valid player choice, not automatically a failure.
- Small conversational choices can create satisfying character texture without forcing a major plot branch.

**Reject**
- Do not make every unanswered call secretly punish the player or close off essential content.
- Do not imitate the specific plot, characters, interface art or proprietary presentation of another title.

### C. Stories Engine — open-source simulated-phone architecture
Source: https://github.com/AlexisVedrenne/storie-engine  
Project description: https://github.com/AlexisVedrenne/storie-engine

The project presents a phone-first narrative format combining messages, social feed, calls and journal with explicit branching/conditions. It is a useful architecture reference for separating content from the device UI. Its framework and application structure are not ours.

**Adopt**
- Store call content as authored data with stable IDs and explicit eligibility.
- Keep call presentation separate from story consequence resolution.
- Make notification and call-history records refer to the exact call.

**Reject**
- Do not port its Vue/Quasar/Pinia stack or copy code/assets. Preserve our TypeScript/Vite/offline/save-slot architecture.

### D. Commercial Ren'Py phone frameworks (feature references only)
Sources:
- https://o-het.itch.io/pocketlife-modern-smartphone-social-media-system-for-renpy
- https://elckarow.itch.io/better-emr-phone

These products combine phone calls with message threads, call history and other phone surfaces. They are useful evidence that the call experience should share identity, history and notifications with the rest of the phone, but their code/assets are not open-source reference material for reuse.

**Adopt**
- Shared contact identity and a unified, truthful call-history surface.
- Reuse the same call record for history and notification routing rather than maintaining disconnected duplicate records.

**Reject**
- No purchased assets or Ren'Py code. No new engine or dependency.

## 3. Proposed call interaction contract

A call should be treated as a short authored interaction with explicit states. The exact visual representation is for Mira to confirm.

1. **Eligibility:** contact exists; the caller has a valid story/world reason; recipient/player availability is resolved from existing schedule/time state.
2. **Incoming state:** show who is calling and why only when the content supports that knowledge. Provide answer and decline/ignore outcomes if the UI supports them.
3. **Connected state:** show a clear active call identity. Do not imply live voice transmission; this is a simulated authored interaction.
4. **Conversation:** one focused exchange, generally 1–3 authored response moments. A response choice should change the next line or tone where meaningful, not merely set a cosmetic label.
5. **End state:** the call ends once; the player returns to the previous phone context; the history entry is created only for a connected/completed call. Declined/missed outcomes should be represented truthfully if the product design chooses to retain them.
6. **Interruption/re-entry:** if the player closes the phone or changes screen, either resume the same call state or end it cleanly. Never duplicate dialogue or history on re-entry.
7. **Persistence:** call state and history remain scoped to the active save slot. A malformed/partial save must not leave the call permanently ringing or duplicate a completed record.
8. **Time/schedule:** calls must respect existing in-game time and contact availability. No real-world timer and no false urgency.
9. **Notifications:** any call notification opens the exact call/history item, not merely the Calls home screen.
10. **Video calls:** remain authored visual scenes with clear controls and framing. Never request device camera/microphone permissions or label the scene as a live video connection.

## 4. Authoring principles for THE NEIGHBOURS

- **Family first:** deepen an existing family call or already-authorised call content before inventing a new resident call.
- **Natural purpose:** each call has one believable reason (checking in, confirming a known plan, sharing a small update, asking a practical question).
- **Character voice:** Lakshmi, Raghav, Nandini and Arjun should not sound interchangeable. The call should reflect the caller's established personality and relationship with Candy.
- **No plot laundering:** a call must not deliver information the character could not know, silently resolve an off-screen event, or create a new commitment the player never accepted.
- **No forced branches:** decline/miss is valid unless the existing story explicitly establishes a necessary call; even then, preserve a later recovery path if the story allows it.
- **Consequences:** use existing story flags only when a real established outcome is being acknowledged. No arbitrary affection/stat changes for polite answers.
- **Scope:** no new characters, jobs, locations, schedules, major choices or story scenes. No audio before Phase 8; no artwork while the asset hold is active.

## 5. First-slice recommendation

Once Mira posts the supported UI/state contract, author one narrow, complete slice around an existing family-call context:
- one incoming call with a clear purpose;
- answer and decline/miss behaviour as supported;
- a short conversation with at most one meaningful response point;
- truthful end/history behaviour;
- a later callback only if an existing story flag supports it.

Do not author a call for all four family members at once. Prove the interaction and voice quality with one well-integrated call, then expand based on player value.

## 6. Mira handoff — questions to resolve before dialogue integration

1. What exact call states and controls exist in the current UI, and which are being added in the active Phase 4 slice?
2. Can a call be declined, missed, paused, resumed and ended without duplicate history?
3. What data structure identifies caller, call content ID, eligibility, response choices, outcome and history record?
4. How does the call resolve contact availability from existing schedule/time state?
5. Can notifications deep-link to a specific call record?
6. Which current family-call activities already have story flags/outcomes suitable for a callback?
7. How are call state and history retained/restored per save slot?

Please answer with current implementation facts separately from proposed changes. Avi will then author the first exact dialogue slice against the supported contract; do not add a parallel schema solely to fit this brief.

## 7. Acceptance checks

- Caller identity and purpose are visible before answering.
- Decline/miss does not accidentally count as a completed conversation.
- The connected exchange can be completed and exited cleanly.
- Response options have distinct authored consequences in dialogue, not arbitrary stats.
- Time and contact availability are consistent with the existing world.
- Completed history appears once and only once.
- Notification routing opens the exact call.
- Closing/reopening the phone cannot duplicate a call or leave a stale ringing state.
- Save/load and save-slot switching preserve isolation and deterministic call state.
- Desktop and narrow phone viewport tests exercise the actual call controls.
- No live AV, audio, assets or new dependencies are introduced.

## 8. Sources and licence notes

- GUMSODA, CALLER ID development retrospective: https://gumsoda.itch.io/caller-id/devlog/1023873/behind-the-scenes-soundtrack-release
- Steins;Gate 0 phone interaction overview: https://en.wikipedia.org/wiki/Steins%3BGate_0
- Digital Storytelling Structure of Adventure Games: A Case Study of Steins;Gate: https://www.researchgate.net/publication/400989422_Digital_Storytelling_Structure_of_Adventure_Games_A_Case_Study_of_Steins_Gate
- Stories Engine repository: https://github.com/AlexisVedrenne/storie-engine
- PocketLife feature overview (commercial reference): https://o-het.itch.io/pocketlife-modern-smartphone-social-media-system-for-renpy
- Better EMR Phone feature overview and terms: https://elckarow.itch.io/better-emr-phone
- Existing phone call source: `src/world/phone-calls.ts`
- Controlling Phase 4 acceptance: `docs/POST-STORY-DEVELOPMENT-PLAN.md` and `docs/DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md`

## 9. Implementation decision — outgoing family-call vertical slice (31 December 2026)

The live implementation has one supported call entry path: the player chooses an existing immediate-family contact and the game opens an authored response interaction. There is no authored incoming-call trigger, caller availability schedule for the Bengaluru-based family, or real audio/video transport. The first implementation therefore completes the existing **outgoing** interaction instead of inventing an incoming call, missed-call pressure or family schedule.

- **Eligibility:** reuse the four existing family contacts and their existing authored choice flags. Lakshmi/Nandini video scenes remain invitation-gated by the latest check-in captured at call start.
- **Connected state:** show the existing contact identity and an explicit connected/story-interaction status. This is authored text, not a simulated network connection.
- **Conversation:** reuse the existing authored response choices for all four family members; no new dialogue, story event, route, relationship/stat effect or schedule is added.
- **End:** a pre-response HANG UP clears the active session without advancing time or creating history. After a response is selected, END CALL completes the existing activity, advances one existing free-roam period (matching the prior activity contract), and lets the existing journal record become the single Recent Calls entry.
- **Interruption/re-entry:** closing the call panel preserves the session. Calls shows RESUME CALL / RESUME VIDEO CALL. The exact response index and start-day snapshot are stored so a resumed check-in call cannot silently switch to newer authored content.
- **Persistence:** a single validated `phone-call-session:v1:` flag is retained beyond the generic save-flag window. It stays inside the current save slot; no save-schema version bump is needed. Malformed session data is discarded safely.
- **Time/schedule:** remote family members have no authored availability schedule, so the implementation does not fabricate one. The call is timestamped against the player's existing day/period; the existing call content and any check-in invitation are resolved against the captured start day. No wall-clock timer or urgency is used.
- **Not included:** incoming/ringing/answer/decline/missed states, live AV, notifications for calls, new call dialogue, audio, assets, dependencies or Android packaging. These require real authored triggers or later approved scope.

The implementation is a reusable interaction shell for the four already-authored family choices, not four new story calls. Acceptance is exercised with unit/state-retention tests and desktop plus narrow/touch browser flows for resume, hang-up, response completion and one-time Recent Calls history.

## 10. Incoming-call vertical slice — existing C2-72 Appa call (31 December 2026)

The source audit found one already-authored incoming family call: `getChapterTwoAppaCallEvent` (C2-72). It is available only at the existing Thursday-evening home window, uses the existing `c2-72-appa-call-heard` and `c2-72-complete` outcomes, and already has the `c2-72-missed` outcome when the player leaves the window. This is sufficient to exercise one real incoming-call lifecycle without inventing a new event or schedule.

- The Calls app exposes the existing event as **INCOMING CALL · APPA** only while the original resolver says it is available. The existing daily-life entry routes to the same call.
- Opening it stores a save-slot-scoped incoming session. The player may answer or decline; decline reuses the existing `c2-72-missed` flag and creates no completed-call history.
- Answering opens the existing authored story text. Closing the panel preserves the ringing/connected/response-selected state for resumption from Calls.
- HANG UP before completion uses the existing missed outcome. If the original time window expires, the existing automatic missed-call path also clears the active session.
- Completing the existing story choice applies its existing flags and journal entry. Recent Calls derives the one completed record from the existing journal title **A call from Appa**.
- No dialogue, story event, schedule, character, relationship effect, notification, audio, asset, dependency or save-schema version is added. The technical session flag remains `phone-call-session:v1:`; its decoder remains backward-compatible with the outgoing sessions already written by the previous slice.

This is one existing incoming story call, not a general NPC call scheduler or simulated live phone network.
