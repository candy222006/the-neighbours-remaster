# Research Brief — Phase 4 Two-Way Phone Messaging Loop

**Owner:** Avi — end-to-end project execution  
**Date:** 31 December 2026  
**Current-main baseline:** `fffc57e7ec9a69819b5ae68f47085cc056a8a38a`  
**Status:** Research and implementation contract; no runtime code changed.

## 1. Player-facing problem

The phone currently contains several different things that look like messaging, but they are not yet one useful two-way system:

- The legacy `phoneThreads` in `src/main.ts` each show one fixed incoming prompt and a small set of one-time replies. A selected reply displays one authored response; it does not continue as a multi-turn transcript.
- `src/world/phone-outbox.ts` stores up to 100 player-written messages in save flags. It records recipient, body, in-game day and period, but it has no delivery, NPC response or conversation semantics.
- `appendPlayerPhoneComposer()` explicitly tells the player that a private note is saved locally and does not create an automatic reply or story effect. That wording is honest and must not be silently changed to imply delivery.
- `src/world/phone-conversations.ts` supports one authored incoming message, one selected player response and one follow-up per conversation ID. Its state is bounded, versioned and save-slot-retained.
- The current mainline includes Meera's C2-47 contextual message. Ananya's C2-46 integration is a separate, unmerged PR #450; neither PR #450 nor PR #448 is part of the current mainline baseline.

**The gap:** a player cannot sustain a believable, repeatable conversation with a resident through the phone. A local text outbox is not NPC delivery, and one-shot message cards are not an ongoing chat.

## 2. Existing implementation and integration constraints inspected

- `src/main.ts`: `phoneThreads`, `renderPrivatePhoneThreads()`, `appendAuthoredPhoneConversation()`, `appendPlayerPhoneComposer()`, badge derivation and Alerts deep-link routing.
- `src/world/phone-outbox.ts`: bounded player-message records encoded into versioned flags; no NPC delivery logic.
- `src/world/phone-authored-content.ts` and `src/world/phone-conversations.ts`: typed authored content and one-response state contract.
- `src/world/daily-loop.ts`, `src/world/resident-autonomy.ts`, and `src/story/routines.ts`: deterministic four-period world clock and authored resident availability. The autonomy resolver is explicitly a presence hook, not a second dialogue engine; statuses include available, busy, away, not-scheduled and ambiguous.
- Existing save restoration retains relevant phone flags within the active save slot. Do not introduce global localStorage, external services, network dependencies or a save-schema migration without a separate demonstrated need.
- Current product-value requirement: a message must reach the intended character simulation and produce a valid context-aware response, a scheduled/pending response, or a truthful unavailable state. No fake instant response to arbitrary free text.

## 3. Visual-novel and phone-system references

### Open-source implementation

- [campanellaaa/renpy_phone](https://github.com/campanellaaa/renpy_phone): its README describes a phone transcript built from Ren'Py's retained NVL dialogue history, a scrollable viewport positioned at the newest message, and menu choices displayed inside the phone. It is a useful pattern for a persistent transcript and authored reply choices. The README says the code may be used freely, but a standard licence file was not visible in the repository listing during this review; treat it as a design reference only and do not transplant code into this TypeScript project.
- [Ren'Py Screens and Screen Language](https://www.renpy.org/doc/html/screens.html): official documentation notes that screens may be evaluated repeatedly, including for image prediction, and must not perform externally visible side effects during rendering. Adopt the general separation between rendering and explicit player actions; keep state transitions in tested functions and event handlers, not render-time mutations.
- [Ren'Py Saving, Loading, and Rollback](https://www.renpy.org/doc/html/save_load_rollback.html): official documentation describes saving mutable game state and warns about non-serializable transient objects. Adopt serializable, explicit conversation state; reject saving timers, promises, sockets or runtime UI objects.
- [PocketLife — Modern Smartphone & Social Media System for Ren'Py](https://o-het.itch.io/pocketlife-modern-smartphone-social-media-system-for-renpy): commercial reference describing branching chats, player replies, unread badges, calls, contacts and story effects. Use only as a product-pattern reference; no code, assets or dependency reuse.
- [Ren'Py Phone Kit](https://juliusschmidt.itch.io/renpy-phone-kit): commercial product reference demonstrating authored message scenes, explicit player reply choices and branching continuation. No code or assets reused.

## 4. Lessons and decisions

**Adopt**
- A stable, scrollable per-contact transcript containing both incoming and outgoing authored messages.
- Typed conversation definitions with stable thread, message, node and response IDs.
- Explicit player reply intents authored for the current conversation context. A selected intent—not arbitrary typed prose—determines which NPC response is valid.
- Deterministic state transitions, append-only message history, explicit pending/delivered/unavailable states, unread counts and exact-thread notification links.
- Four-period in-game timing, with pending replies released only when their authored delivery condition is met. Use existing schedule data where it is sufficiently specific; never invent a resident's availability.
- Save-slot-local, serializable state with bounded retention, malformed-state recovery and migration tests.
- Render functions derive the transcript from state; user actions and world-clock transitions perform mutations.

**Reject**
- NLP or LLM interpretation of arbitrary player text; it would be unreliable offline and would fabricate character understanding.
- An automatic NPC reply to every free-text outbox entry.
- Fake typing indicators, online status, read receipts or delivery claims that have no underlying simulation.
- Wall-clock timers, network chat, external sync or a new dependency.
- Relationship/stat changes merely for sending a message or choosing a polite reply.
- Random gossip or generated dialogue that bypasses authored character knowledge.
- Replacing the current phone with a separate messaging framework.

**Important distinction:** retain the existing free-text outbox as a clearly labelled personal/local note until a real intent-to-response contract exists. Do not label arbitrary notes as delivered messages. The two-way chat loop should use authored reply choices and character responses.

## 5. Technology comparison

| Option | Fit | Decision |
|---|---|---|
| Extend the existing typed TypeScript conversation modules | Fits Vite/DOM, offline operation, current flags and tests; smallest migration surface | **Recommend** |
| Add Ink/inkjs or another narrative runtime | Could provide richer graph authoring, but introduces a new runtime/dependency and duplicates the current authored story resolver for a narrow phone need | Defer; no demonstrated benefit for this slice |
| Port a Ren'Py phone implementation | Useful transcript and choice patterns, but Python/Ren'Py screen code does not fit the current TypeScript/DOM/WebView architecture | Reject |
| Use a commercial phone kit | Demonstrates broad product scope but is tied to Ren'Py and licensed assets/code | Reference only; reject for integration |

No new dependency is recommended.

## 6. Proposed implementation contract

Build one bounded, reusable multi-turn chat vertical slice on an existing Private contact before expanding the content catalogue.

1. A conversation definition declares its existing recipient/contact, exact story prerequisites, ordered authored incoming messages, player response intents and response-specific next messages.
2. Each response has a stable ID and a single valid transition. Repeated clicks, stale UI and malformed save state cannot send two responses or skip nodes.
3. Where a response is not meant to be immediate, the next NPC message is stored as pending against the in-game day/period. It becomes available once the authored due condition is met; if a required availability window is absent or ambiguous, show a truthful pending/unavailable state rather than inventing a schedule.
4. Every incoming message is unread until the player opens its exact thread. Alerts and badge counts derive from the same state and deep-link to that message/thread.
5. Transcript order, timestamps, pending state, chosen response and read state survive save/load and remain isolated by save slot.
6. Existing one-shot conversations remain readable and backward-compatible while the new multi-turn contract is introduced.
7. The initial vertical slice creates no new character, story scene, schedule, location, relationship/stat effect, journal effect, media asset or live network capability.

## 7. Acceptance and verification plan

- Normal flow: receive an eligible NPC message → open exact alert/thread → choose an authored reply → see the outgoing bubble → advance in-game time → receive the authored NPC follow-up → continue to the next authored turn.
- Timing: response remains pending before its due period; no duplicate arrival on repeated renders, reloads or repeated clock transitions; schedule ambiguity never invents availability.
- Branching: every response ID resolves to exactly one authored continuation; mutually exclusive branches cannot both be recorded.
- Knowledge: characters never send or reference information before their exact story prerequisites.
- Persistence: transcript, pending/delivered status, unread/read state and choices survive save/load, migration and active-slot switching.
- Failure: malformed/unknown message IDs, stale response buttons, missing prerequisites and bounded-state trimming recover without partial commits.
- UI: desktop Chromium and narrow/touch browser tests exercise the complete player flow, not only pure state helpers.
- Offline: no network access or remote account required.
- Exact-head Verify: Node suite, story graph/relationship checks, asset manifest, TypeScript/build, production-bundle check and browser suite.

## 8. Scope boundary and next step

This brief does not authorize new story scenes, characters, routes, jobs, schedules or relationship consequences. It does not start Phase 5 computer work, Xexy media work, audio, artwork or Android packaging.

**Next implementation task:** after the currently open phone PRs are integrated through Candy's merge approval, implement the reusable multi-turn chat state contract and one authored conversation slice on a dedicated branch from the then-current main. Keep the first slice small enough to verify end-to-end before adding more NPC content.
