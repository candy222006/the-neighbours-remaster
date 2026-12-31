# Research Brief — Player-Originated Phone Messaging

**Owner:** Avi — project-wide creative and technical coordination  
**Date:** 31 December 2026  
**Current integrated baseline at implementation start:** `273f9cf095c2ed07ad53753cd6267dc0168e64e3`  
**Related integrations:** #448 social feed and #450 Ananya contextual message are now merged; #449 content, #451 handoff and #452 this research/content proposal are also merged.  
**Status:** Research and authored content proposal are merged. Runtime implementation is in progress on `avi/phase4-player-originated-meera-messaging-2026-12-31`; it is not yet merged or CI-verified.

## 1. Player-facing problem

The current private/group composer accepts arbitrary text, stores it in a bounded save-slot-backed outbox and records a journal/history entry. It does not deliver the text to an NPC, create an NPC response, or change story state. The UI currently labels this action as sending a message while its note explains that no reply is generated. The player therefore sees a composer that resembles two-way chat but behaves like a local note.

The current authored-conversation contract is a separate, useful foundation: an NPC-authored incoming message, exact story prerequisites, two or more bounded player response intents, one response-specific authored follow-up, unread state, Alerts routing and save-slot retention. PR #438 uses this for Meera C2-47 on main. PR #450 applies it to Ananya C2-46 but remains unmerged at the time of this research.

**Required outcome:** a player-originated communication action must reach its intended character and lead to a valid context-aware response, a real pending response, or an honest unavailable state. It must not merely append a string to the local outbox and call that a delivered conversation.

## 2. Existing implementation inspected

### Current modules and contracts

- `src/world/phone-outbox.ts`: `PlayerPhoneMessage` stores stable message ID, recipient ID/name, body, in-game day index and period. It validates/normalises text, caps the outbox at 100 records and retains its versioned flags through save restoration. It has no delivery, reply, read-by-NPC or response semantics.
- `src/world/phone-conversations.ts`: `AuthoredPhoneConversation` availability is gated by exact required flags and optional exactly-one outcome flags. A response can be chosen once; read/reply state is versioned and retained by conversation ID.
- `src/world/phone-authored-content.ts`: the integrated Meera C2-47 follow-up is a fixed authored incoming message with two response-specific authored follow-ups. The Ananya C2-46 candidate follows the same contract in PR #450.
- `src/main.ts`: `appendPlayerPhoneComposer` calls `createPlayerPhoneMessage`, appends the text to save flags, records history/journal, saves and rerenders. Its helper text explicitly says no automatic reply/story effect is created. `appendAuthoredPhoneConversation` renders a separate incoming-message/choice/follow-up interaction.
- `src/world/daily-loop.ts`: the game clock is a deterministic four-period loop; `advanceWorldTime` advances one period at a time. `allScheduledPeople(day, period, flags, dayIndex)` exposes existing authored resident schedules and availability.
- `src/world/resident-autonomy.ts`: `getScheduledResidentAvailability` resolves whether a named resident is around, busy, away or not scheduled at a given destination and period. The general schedule list can also be used to find a resident's next authored available window.
- `tests/phone-outbox.test.mjs`: explicitly protects the current local-outbox behaviour and verifies that player-authored comments do not create automatic NPC replies. This test contract must be preserved for the old note/comment path rather than weakened.
- `tests/phone-conversations.test.mjs`: covers authored gates, one-time responses, exact wording, retention and save-slot isolation.

### Integration constraints

- Do not reinterpret existing `phone-player-message:v1:` records as delivered NPC messages. Existing saves contain these records as local notes/comments.
- Keep phone conversation state in the active save slot's versioned flags. No global localStorage, remote service, server, network dependency or account identity.
- Reuse the existing world clock, canonical character IDs, authored schedules, derived notification counts and exact-item routing.
- Keep any new runtime contract in a focused module. Avoid another large `src/main.ts` feature branch until #448/#450 integration is resolved; those candidates already contain separate phone work.
- Do not add a relationship/stat effect by default. Any consequence must be separately justified by the exact authored interaction and approved narrative scope.

## 3. Genre and product research

### Character-led phone messaging

**Capcom developer interview — Miwa Hara, 2016**  
https://www.capcom.co.jp/ir/english/interview/2016/vol01.html

The interview describes a character relationship game in which player choices are accumulated and influence later conversations; it also describes everyday messages as a way to make communication feel personal. The developer specifically identifies coordinating the timing of character messages as a production challenge.  
**Lesson:** continuity and message timing are part of the feature, not cosmetic details. Keep a character's knowledge and earlier interaction history explicit; make message timing deterministic and testable.

**Mystic Messenger — Cheritz (commercial design reference)**  
https://www.siliconera.com/mystic-messenger-social-otome-game/  
https://www.vice.com/en/article/mystic-messenger-review/

Public descriptions/reviews document scheduled group conversations, player-selected responses, character-initiated messages/calls, and later callbacks that use information disclosed in earlier chats. The experience is character-authored and response-choice driven rather than unrestricted player free text.  
**Lesson:** authored message choices can feel believable when character voice, prior context, and follow-up timing are consistent. Do not copy its real-time attendance pressure, monetisation, or route mechanics.

**Open-source Ren'Py phone transcript pattern — design reference only**  
https://github.com/campanellaaa/renpy_phone

The public README describes a persistent phone transcript built from retained dialogue history, a scrollable viewport positioned at the newest message and authored reply choices inside the phone. A standard permissive licence was not verified for reuse.  
**Lesson:** maintain an append-only, scrollable per-contact transcript and keep authored reply choices inside the messaging surface. Reference only; do not copy code.

**Kesash dynamic Ren'Py phone system — commercial/proprietary reference only**  
https://kesash.itch.io/kesashs-dynamic-renpy-phone-system

Its public feature description emphasises per-contact conversation progression, conditional availability, resuming a conversation after closing the phone, and the ability for characters to react to delayed or skipped replies. No permissive source licence was established for reuse in this task.  
**Lesson:** keep each contact's conversation progression independent, make the phone safely closable, and derive late/pending behaviour from explicit state. Reference only; do not copy its code or assets.

### Open-source and technology references

- **Stories Engine** — MIT-licensed project previously inspected in the merged Phase 4 phone research. Its simulated-phone surfaces share story flags and explicit state. Use as an architectural pattern only; do not port its Quasar/Vue/Pinia architecture into this Vite/TypeScript application.
  https://github.com/AlexisVedrenne/storie-engine
- **Ren'Py screens and save/load documentation** — mature reference for separating screen presentation from persistent narrative state. Ren'Py screen functions may be evaluated repeatedly; render-time code should not perform externally visible state mutations. Adopt the separation between rendering and explicit player actions, plus serializable conversation state. The project remains browser-first TypeScript/DOM/CSS; Ren'Py is not a migration target.
  https://www.renpy.org/doc/html/screens.html
  https://www.renpy.org/doc/html/save_load_rollback.html
- **simple-dialogue** — a small JavaScript branching-dialogue project. It demonstrates minimal state ownership and branching hooks, but its licence and maintenance suitability were not verified for this task. Do not reuse code; no dependency is recommended.
  https://github.com/bpkennedy/simple-dialogue

No external code, art, audio or assets are copied. No new package is justified.

## 4. Options considered

| Option | Benefits | Problems | Decision |
|---|---|---|---|
| Treat arbitrary free text as understood by an NPC | Most like an unrestricted messenger. | No semantic engine exists; any reply would be fabricated or misleading. Offline behaviour and reproducibility would be poor. | Reject. |
| Keep all text as local notes | Honest, robust and already save-backed. | Does not satisfy the product requirement for two-way messaging. | Preserve as a separate note/comment path, but do not call it delivered chat. |
| Add bounded authored player-initiated message intents | Character-authored wording, explicit knowledge gates, deterministic response, no NLP or server; fits existing state model. | Player chooses from authored message options rather than writing arbitrary text that the game pretends to understand. Requires enough content to avoid repetition. | **Adopt for the first vertical slice.** |
| Add a general dialogue graph/runtime or external chat AI | Potentially broad and flexible. | Adds architecture/dependency or network/privacy/offline problems; unnecessary for one grounded slice. | Reject for Phase 4. |

## 5. Recommended design

### 5.1 Separate authored communication from local notes

Keep existing player outbox records backward-compatible for:
- personal notes saved in the phone,
- player-authored comments on posts,
- existing save migration and history.

Make the UI distinction truthful. A local note/comment must never be represented as delivered to an NPC. The new communication surface should be a separate authored-message action within an existing known contact thread.

### 5.2 Player-initiated authored intent

For the first vertical slice, expose a small set of authored message actions only when their exact story/knowledge prerequisites are met. Each action has:
- stable message ID and canonical recipient ID,
- exact required flags and optional exactly-one outcome gate,
- one authored outgoing message body,
- one or more authored NPC response variants tied to the chosen intent,
- a minimum delay in in-game periods,
- explicit response availability rules,
- no implied relationship/stat effect unless separately authored and approved.

The player chooses to send an actual authored message; it appears as an outgoing bubble and is recorded as sent. The recipient does not reply instantly. This is a bounded narrative conversation, not semantic free-text AI.

Do not introduce a new contact for a resident who has no existing Private thread. Do not create new story events, routes, schedules, locations or characters for the first slice.

### 5.3 Deterministic pending-response lifecycle

Recommended state vocabulary:
- **Available:** authored message action is eligible but has not been sent.
- **Sent:** player selected the authored message; timestamp is the current in-game day/period.
- **Waiting:** minimum response delay has not elapsed, or the recipient has not reached an authored available window.
- **Replied:** the authored response is now eligible to display.
- **Read:** player opened the exact response/thread; unread badge and alert clear.
- **Unavailable:** the authored action is not eligible, the contact/thread is not known, or no valid authored response exists.

Use the existing four-period clock, not wall-clock timers. The earliest reply must be a later in-game period than the send. Where the content requires character availability, use the existing authored schedule resolver to find the next deterministic `around` window; do not invent a new daily routine. Closing the phone must not pause, duplicate or lose the pending message. Missed periods should not create a penalty or expire the message.

For the first implementation, prefer a bounded deterministic schedule lookup and explicit save-backed sent/read state over a background timer or new event scheduler. If no valid future window can be established within the defined search bound, retain a truthful pending/unavailable state rather than fabricating a reply.

### 5.4 Persistence and notification contract

- Use a new versioned namespace, separate from `phone-player-message:v1:` and `phone-conversation:v1:`.
- Validate stable IDs, recipient IDs, timestamps and response IDs; reject malformed or conflicting state.
- Retain active authored-message records through save-flag trimming and restoration; preserve multi-slot isolation.
- Derive unread badge and Alerts from the same delivered-but-unread response state.
- Alerts OPEN must target the exact conversation/message ID and focus the correct thread item.
- Opening a thread marks only the relevant response read. Other pending/unread responses remain unchanged.
- No wall-clock expiry, remote delivery, push notification, real device SMS or external account.

### 5.5 First vertical-slice scope

Start with Meera, an already-known adult neighbour, using the integrated C2-47 context and her existing Private thread. The authored content is in `docs/PHASE-4-PLAYER-ORIGINATED-MESSAGE-CONTENT-PACK-01.md`. It contains two player-originated opening intents, a distinct delayed Meera reply for each, a second player response choice within the selected branch, and a final delayed Meera acknowledgement. This proves a small multi-turn transcript without a new story event, contact or schedule. Keep the slice text-only under the asset hold.

The first slice should prove:
1. the player can send one of two authored opening messages from Meera's existing thread;
2. the outgoing bubble and sent state persist in the active slot;
3. Meera's first response is unavailable in the same period and remains pending through busy/not-scheduled periods;
4. the exact first response appears once at the next deterministic existing Meera `around` window;
5. the player can select only the second-turn responses belonging to the visible branch;
6. the second outgoing response is appended to the same transcript and Meera's final acknowledgement remains pending until a later valid window;
7. the exact final response appears once; unread badge/Alerts derive from each incoming message and deep-link to the exact thread/message;
8. phone close/reopen, save/restore, slot switch and day/period advancement preserve the ordered transcript and pending state;
9. the old local-note/comment outbox still creates no NPC reply.

Only after this multi-turn loop is proven should additional contact conversations be authored and implemented.

### 5.6 Transcript and rendering discipline

- Keep a stable per-contact transcript with append-only authored message records, explicit message IDs, order, sender, timestamp and delivery/read state.
- A conversation can be closed and reopened at any point without losing its current node or duplicating a message.
- Rendering derives the transcript from saved state. It must not advance conversation nodes, deliver messages, mark unrelated items read or write save flags merely because the UI rerendered.
- Mutations happen only in explicit player-action handlers or a single deterministic world-clock transition path.
- A response ID must resolve to exactly one next node; stale buttons and repeated clicks must not fork the transcript.

## 6. Risks and mitigations

- **False semantic promise:** do not respond to arbitrary free text. Use authored intent actions and retain the local note path separately.
- **Instant/implausible replies:** require at least one in-game period and respect existing authored availability windows.
- **Schedule drift:** store the chosen deterministic due window at send time, or prove the resolver is stable against relevant flag changes. Do not repeatedly recalculate a pending reply in a way that can move its due time unpredictably.
- **Save-slot leakage or flag trimming:** use a dedicated namespace, strict validation, explicit retention and two-slot tests.
- **Stale notifications:** derive badge, alert and thread state from one source-of-truth resolver.
- **Shared-file conflicts:** implement on a fresh branch after the reviewed #448/#450 candidates are integrated or otherwise reconciled; do not overlap their `src/main.ts`, phone UI or test files.
- **Content repetition:** author a bounded but character-specific exchange with a clear reason to exist; do not send generic filler or fabricate a response just to keep the phone busy.
- **Story/canon creep:** no new characters, routes, major story beats, relationship consequences or NPC schedules in this slice.

## 7. Adoption decision and next step

**Adopt:** one bounded authored multi-turn per-contact transcript; explicit player-originated message intents and branch-specific response intents; deterministic in-game delayed responses; existing schedule/knowledge gates; separate state from local notes; derived unread/Alerts; explicit save-slot retention; side-effect-free rendering; browser interaction tests.

**Adapt:** existing outbox and authored conversation patterns, without conflating their state namespaces. Use existing schedule and world-clock functions rather than a new scheduler.

**Reject:** arbitrary free-text semantic interpretation, generic instant replies, real-time wall-clock delivery, server/AI dependencies, copied dialogue frameworks, automatic relationship effects, new contacts, new NPC schedules and any Xexy/media work.

**Companion authored content:** `docs/PHASE-4-PLAYER-ORIGINATED-MESSAGE-CONTENT-PACK-01.md` defines two Meera C2-47 follow-up intents, each with a distinct outgoing message, delayed authored reply and branch-specific second turn. It reuses Meera's existing contact/thread, exact C2-47 gates and existing schedule; it creates no new story event, relationship consequence or schedule.

**Implementation update — 31 December 2026:** the runtime branch adds a separate versioned save-flag transcript, deterministic delivery at the next stored Meera `around` window, per-message read state and exact Alerts targets. It preserves the old arbitrary-text outbox as a clearly labelled local-note/comment feature. No journal, relationship, social-memory or story-event effect is added. State/unit and browser interaction tests have been authored; exact-head CI is pending. The feature is not yet merged.

## Sources

- Capcom developer interview, Miwa Hara (2016): https://www.capcom.co.jp/ir/english/interview/2016/vol01.html
- Siliconera, *Mystic Messenger Is A More Social Otome Game* (2016): https://www.siliconera.com/mystic-messenger-social-otome-game/
- Vice, *The Surprising Success of ‘Mystic Messenger,’ a Game About Texting Cute Boys* (2016): https://www.vice.com/en/article/mystic-messenger-review/
- Kesash, *Dynamic Ren'Py Phone System*: https://kesash.itch.io/kesashs-dynamic-renpy-phone-system
- Stories Engine (MIT): https://github.com/AlexisVedrenne/storie-engine
- Ren'Py screens: https://www.renpy.org/doc/html/screens.html
- Ren'Py save/load/rollback: https://www.renpy.org/doc/html/save_load_rollback.html
- bpkennedy/simple-dialogue: https://github.com/bpkennedy/simple-dialogue
