# Phase 4 — Ananya C2-46 Private-Message Content Pack 01

**Owner:** Avi — authored content and narrative consequences  
**Technical owner:** Mira — runtime integration, state, UI, persistence and tests  
**Date:** 31 December 2026  
**Baseline:** `fffc57e7ec9a69819b5ae68f47085cc056a8a38a`  
**Status:** One text-only candidate for the existing Ananya Private thread. Not integrated into runtime.

## 1. Scope and prerequisites

This pack adds one optional authored continuation to the already-existing Ananya Private thread. It is a callback to the attended C2-46 client-room follow-up, not a new scene.

- **Conversation ID:** `ananya-c2-46`
- **Recipient/contact/thread ID:** `ananya`
- **Recipient display name:** `Ananya Rao`
- **Required existing flags:** `met-ananya` + `c2-46-complete`
- **Outcome flags:** none; C2-46 has no mutually exclusive outcome flag.
- **Current interaction contract:** one NPC-authored message, one player selection from two explicit response intents, and one response-specific Ananya follow-up.
- **Effects:** no relationship/stat change, story flag, journal entry, social-memory entry or new event.

The exact contact and gate mapping is recorded in `docs/research/PHASE-4-MEERA-CONTEXTUAL-MESSAGING.md` and rechecked against current main. Do not create a new contact or thread.

## 2. Candidate message

**Ananya → Candy**

> The client sent a note after trying the chair arrangement. The route to the window is easier now, but the corner beside the cabinet is still darker than they expected. I'm going back to look at the room at the hour they usually use it before suggesting anything about the lamp.

This is deliberately limited to details already established in C2-46: the client's independent chair adjustment, the clearer route, the darker corner and Ananya's intention to assess the room at the time it is normally used. It does not say the design is finished, claim the client accepted a final solution, or make Candy responsible for the work.

## 3. Player response intents and authored follow-ups

### Response A — observe the room

**Player label:**  
"That seems better than guessing from a photograph."

**Stable response ID:** `observe-the-room`

**Ananya follow-up:**  
"Exactly. The picture showed me what changed, not how the room feels at that hour. I'll look first, then talk through options with them."

### Response B — leave the decision with the client

**Player label:**  
"At least the chair wasn't the whole answer."

**Stable response ID:** `leave-the-decision`

**Ananya follow-up:**  
"No, but it was a useful start. I don't want to replace something just to make a drawing look finished. The room belongs to them; the next decision does too."

Both responses converge on the same established state: the client owns the room and the next decision; Ananya will assess the lighting before recommending anything. Neither response changes relationship stats or creates a branch/event.

## 4. Voice and continuity

- **Ananya:** practical, assured, lightly wry; she speaks as a designer who values how people actually use a room over a polished drawing.
- **Candy:** attentive and reserved; he can acknowledge the method without taking ownership of the client's work.
- **Client privacy:** no name, address, family details, image or identifying information is disclosed.
- **Professional boundary:** Ananya does not turn the callback into a job for Candy, ask him to contact the client, or imply he participated in the design.
- **Continuity:** C2-46 leaves the lamp/corner question open. The message preserves that uncertainty instead of resolving it off-screen.
- **No scene duplication:** the conversation does not retell the entire C2-46 scene or repeat its separate discussion about Candy's own room.

## 5. Integration notes for Mira

If accepted, add one data record to `src/world/phone-authored-content.ts` and include it in `AUTHORED_PHONE_CONVERSATIONS`:

- ID: `ananya-c2-46`
- Recipient: `ananya`
- Display name: `Ananya Rao`
- Required flags: `met-ananya`, `c2-46-complete`
- Message and two response/follow-up pairs exactly as above.

Preserve the existing Meera conversation unchanged. Reuse the current conversation resolver, Private thread, unread badge, Alerts deep-link and active-save-slot retention. Do not add a new schema, contact, thread, state prefix, relationship effect, journal entry or notification type.

The content is not integrated until Mira completes runtime implementation and exact-head verification.

## 6. Explicit non-goals

- No Rohan message: Rohan has no existing Private contact/thread. Do not create one in this slice.
- No new call, incoming-message timer, typing indicator, real-time delivery or free-text NPC response.
- No new story scene, story flag, schedule, location, client, job, purchase or appointment.
- No image, video, audio, artwork, media attachment or external dependency.
- No relationship-stat, journal or social-memory effect.
- No edits to Mira-owned runtime, tests or feature documentation.

## 7. Verification boundary

This is authored content only. It has not been integrated into the runtime or browser-playtested. Mira owns implementation and must verify the exact prerequisites, one-time response, response-specific follow-up, save restoration, unread badge, exact Alerts target and save-slot isolation.
