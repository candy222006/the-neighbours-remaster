# Phase 4 — Authored Phone Content Pack 01 (Candidate)

**Owner:** Avi — authored content and narrative consequences  
**Technical owner:** Mira — runtime schema, UI, state, persistence and tests  
**Date:** 31 December 2026  
**Baseline:** `481322f303010060792f3b3976bda799692d2ee2`  
**Status:** First authored candidate pack for technical mapping. Not integrated into runtime and not a new story chapter.

## 1. Scope and guardrails

This pack supplies text-only content candidates for the first meaningful phone social/messaging loop. It does not create new major story choices, new characters, jobs, schedules, locations or a new chapter. It does not assume a new relationship route or change any relationship values by default.

Use only content that is consistent with what the player has already seen. Each item must be gated by the corresponding existing story knowledge/event where needed. Mira must map the conditions to actual current-main flags and reject any item whose prerequisite cannot be proven. Do not invent new flag names in runtime code from this document.

The asset-upload hold is active: all posts below are text-only. No image/video/audio is requested.

## 2. Social feed — first authored batch

These are candidate posts, not a mandatory sequence. They should appear as part of a coherent feed with character identity, in-game date/period, comments and stable IDs. Do not show every post at once or force a full-cast roll-call.

### POST-MEERA-01 — Meera
**Candidate text:**  
“I nearly took a photograph of the rain line on the railing this morning. Then I decided I liked it better as something I had noticed, not something I had to keep.”

**Voice/purpose:** Reflective, observant; echoes her photography and consent themes without exposing a client or turning the post into a new scene.

**Candidate comments:**
- Ananya: “Some things are nicer when they stay with the person who noticed them.”
- Meera: “Exactly. I think I needed the reminder.”

**Eligibility:** Only after the player has met Meera and the relevant photography/consent context is already known. Do not unlock an image.

### POST-ANANYA-01 — Ananya
**Candidate text:**  
“A room does not always need another piece of furniture. Sometimes the useful change is moving one thing out of the way and leaving the rest alone.”

**Voice/purpose:** Practical, confident, quietly humorous; a general design observation. It must not disclose her client's identity, home or private details.

**Candidate comments:**
- Devika: “A useful principle for documents, too.”
- Ananya: “Only if I am allowed to move the headings around.”
- Devika: “Please don't.”

**Eligibility:** General post after Ananya is known to the player. It is not a client update and does not expose client work.

### POST-DEVIKA-01 — Devika
**Candidate text:**  
“Plain language is not careless language. It just means the important part is easier to find.”

**Voice/purpose:** Concise, composed, dryly confident; a professional observation without offering Candy legal advice.

**Candidate comments:**
- Isha: “That is true of layouts as well.”
- Devika: “Then we agree on one thing.”

**Eligibility:** After Devika is known to the player. No professional relationship or legal-service offer is implied.

### POST-KAVITHA-01 — Kavitha
**Candidate text:**  
“A student noticed that two plants growing beside the same wall were behaving differently after the rain. We spent ten minutes following that question instead of the lesson plan. Worth it.”

**Voice/purpose:** Warm teacher's voice; grounded in her biology teaching and the existing plant-adaptation discussion.

**Candidate comments:**
- Sandeep: “I saw the same leaves along the road. Thought the rain had done it.”
- Kavitha: “The rain changes the conditions. The plant does the rest.”

**Eligibility:** After the player has met Kavitha or the existing Nayak-home scene has established her teaching context.

### POST-SANDEEP-01 — Sandeep
**Candidate text:**  
“Rain changed the route, not the delivery. Leaving earlier helped. Remembering the spare cover helped more.”

**Voice/purpose:** Practical, understated; reflects his regional logistics work without making him a one-note work character.

**Candidate comments:**
- Kavitha: “You remembered it this time.”
- Sandeep: “I am choosing to hear that as encouragement.”

**Eligibility:** After the player knows Sandeep's work context. Do not create a new job or delivery quest.

### POST-TARA-01 — Tara
**Candidate text:**  
“Rehearsal note to self: if everyone is arguing about where the pause belongs, the pause is probably doing its job.”

**Voice/purpose:** Music-focused, lively and self-aware. Friendship/neighbourhood framing only; no romantic implication.

**Candidate comments:**
- Rohan: “This is why I leave the counting to someone else.”
- Tara: “You volunteered. We remember.”

**Eligibility:** After the existing music-group/rehearsal context is known. No new performance event is implied.

### POST-ROHAN-01 — Rohan
**Candidate text:**  
“Planning a game night is mostly deciding what not to overcomplicate. I have written down the rules. I may even explain them in the right order this time.”

**Voice/purpose:** Sociable, lightly self-mocking; a small callback to his hosting/invitation thread, not a new event announcement.

**Candidate comments:**
- Tara: “I will believe that when I see it.”
- Rohan: “Fair.”

**Eligibility:** Only if the relevant hosting/game-night context has already been introduced. This post does not create or schedule another gathering.

### POST-ISHA-01 — Isha
**Candidate text:**  
“A layout gets easier once I stop asking every corner to do everything.”

**Voice/purpose:** Focused, thoughtful, student-design voice. Isha remains a friend/neighbour only; no romance framing.

**Candidate comments:**
- Devika: “A good constraint can make the decision clearer.”
- Isha: “I am learning that.”

**Eligibility:** After her existing design-exercise context is known. Isha owns her project and final decision.

## 3. Private-message callbacks — context-gated candidates

These are authored callbacks to events already present in the integrated story. They are not new major choices. Mira must map each prerequisite to the exact existing current-main flag/knowledge record before implementation. If a prerequisite cannot be mapped, omit the callback rather than create a substitute flag.

### DM-MEERA-C2-47 — Meera to Candy
**Prerequisite:** Player has actually encountered the C2-47 photograph/consent scene and its relevant outcome is available in the current save.

**NPC message:**  
“I thought about that folder again. I left it as it was. I am glad I gave myself time instead of trying to make a decision just because someone was waiting for one.”

**Optional player response intents:**
- “You didn't owe anyone an answer on the spot.”
- “I'm glad you took the time you needed.”

**NPC follow-up:**  
“Thank you. I think I knew that, but it helped to hear it without having to explain the whole thing again.”

**Effect policy:** No automatic chemistry/affection increase. A journal/social-memory entry is permitted only if the existing narrative contract already records this callback; otherwise this remains a conversation acknowledgement.

### DM-ANANYA-C2-46 — Ananya to Candy
**Prerequisite:** Player has actually seen the C2-46 client-room follow-up.

**NPC message:**  
“The chair stayed where we moved it. The client says the room is easier to use now. We left the rest of it alone, which was the right decision.”

**Optional player response intents:**
- “Sometimes one good change is enough.”
- “Good call leaving the rest of the room hers.”

**NPC follow-up:**  
“Exactly. A design is not useful if the person living with it stops recognising their own space.”

**Effect policy:** No new client, job, scene or relationship stat. This is a bounded callback to the existing scene.

### DM-ROHAN-C2-58 — Rohan to Candy
**Prerequisite:** The player selected the existing outcome in which he helped Rohan frame the invitation. The exact mutually exclusive outcome flag must be confirmed from current main.

**NPC message:**  
“I sent it. Rewrote the first line more times than I want to admit, but I sent it. It sounds like me now, which was the point.”

**Optional player response intents:**
- “That was the right way to do it.”
- “At least you pressed send.”

**NPC follow-up:**  
“I know. I was making the message carry more weight than it needed to. Anyway, it's out of my hands now.”

**Effect policy:** No new invitation, date, event or outcome. Do not send this to players who did not help with the invitation.

## 4. Call content direction — not yet authored as a new runtime sequence

Mira's acceptance matrix must first identify what the current call UI actually supports. The first content slice should deepen an existing family call or an already-authorized resident call rather than add a new call feature by assumption.

For any authored call flow, preserve:
1. Clear incoming/ringing state and contact identity.
2. Answer, decline/miss, and end controls with honest outcomes.
3. A short, character-specific conversation with at most one meaningful response choice where the existing story context justifies it.
4. Time/schedule and availability handling.
5. A completed call-history/journal record only after a call actually completes.
6. A coherent return to the prior phone screen.
7. No live microphone/camera claim; no call audio before Phase 8.

Avi will write the actual dialogue after Mira posts the supported call interaction contract. This avoids authoring a scene that the runtime cannot honestly deliver.

## 5. Content-quality checklist

- [ ] Exact author identity and existing contact ID confirmed.
- [ ] Existing knowledge/prerequisite confirmed from current main.
- [ ] In-game date/period and visibility rule confirmed.
- [ ] No repeated post or reply after save/load or slot switch.
- [ ] No private client/family information exposed in public posts.
- [ ] No invented NPC knowledge or omniscient reply.
- [ ] No new major story choice, character, job, schedule, location or event.
- [ ] No unintended relationship-stat change.
- [ ] All minors excluded from account/post authorship in this first batch.
- [ ] Text-only; no held artwork or audio.

## 6. Handoff

Mira should review the candidate content against the actual feed/message schema and reply with:
- exact supported author/contact IDs and current post IDs;
- exact existing flags/knowledge conditions for each candidate;
- supported reply/intent model for free-text messages;
- save-slot/persistence and notification contract;
- which candidates are safe for the first vertical slice.

Do not hardcode this prose until that mapping is confirmed. Avi owns all wording and narrative consequences; Mira owns the technical representation and behaviour.
