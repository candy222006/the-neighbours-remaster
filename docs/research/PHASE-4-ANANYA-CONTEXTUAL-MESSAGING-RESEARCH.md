# Research Brief — Phase 4 Ananya Contextual Private Message

**Owner:** Avi — authored content and narrative consequences  
**Technical owner:** Avi — end-to-end runtime schema, UI, state, persistence and tests  
**Date:** 31 December 2026  
**Main baseline:** `fffc57e7ec9a69819b5ae68f47085cc056a8a38a`  
**Status:** Task-specific research and one text-only candidate. No runtime integration.

## 1. Task boundary

Prepare one bounded, two-way authored message continuation for Ananya in her **existing** Private thread. The message is a callback to the already-integrated C2-46 client-room follow-up. It must not create another scene, client, work assignment, schedule, phone contact, relationship route or new story event.

This is a content-only proposal. Avi owns end-to-end project execution, including any later runtime implementation, persistence, UI and tests. No runtime files or tests are changed here.

## 2. Current-main contract verified

The existing authored-message implementation provides the smallest suitable interaction:

- `src/world/phone-authored-content.ts` defines stable conversation IDs, canonical recipient IDs/names, prerequisite flags, one authored NPC message and a list of player response intents, each with its own authored NPC follow-up.
- `src/world/phone-conversations.ts` checks prerequisites, records a single chosen reply, derives unread/read state and retains valid conversation state in the active save slot.
- The existing Private contact/thread directory already contains `ananya`; no contact or parallel thread is required.
- The existing Meera C2-47 message is the first implementation precedent. Its response choices are bounded authored intents, not arbitrary natural-language understanding.
- The merged `docs/research/PHASE-4-MEERA-CONTEXTUAL-MESSAGING.md` explicitly maps `DM-ANANYA-C2-46` to canonical/contact/thread `ananya`, with exact prerequisites `met-ananya` and `c2-46-complete`. C2-46 has no mutually exclusive outcome flag.
- Current story source `src/story/arcs/chapter-two-early-mainline.ts` confirms that C2-46 is Ananya's client-room follow-up. The client independently tries moving a chair; the route to the window becomes clearer; the corner beside the cabinet is still darker; Ananya leaves the next lighting decision with the people who live in the room. The same scene separately discusses Candy's own room. The message must not imply that Candy designed the client's room or that the work is finished.
- The source and research do not establish a new contact for Rohan. Rohan's C2-58 callback remains excluded from this deliverable; do not add a Private contact or thread for him.

## 3. Research inspected — mature VN and open-source patterns

### Authored, resumable conversation rather than simulated free text

- **Stories Engine** is an MIT-licensed open-source narrative editor for phone-centred stories. Its public project material describes separate DMs, messages, feed and other phone surfaces, with authored branches and conditions. Adopt the separation of authored content from phone presentation; do not port its Vue/Pinia/editor architecture or code.  
  Sources: https://github.com/AlexisVedrenne/storie-engine ; https://hexavoid.itch.io/stories-engine/devlog/1641223/introducing-stories-engine
- **Ren'Py Phone by albireogames** demonstrates a message history using Ren'Py's NVL dialogue and menu structure. Its README says the code may be used freely, but it is a Ren'Py/Python implementation; no code or visual assets are needed or reused in this TypeScript/DOM project.  
  Source: https://github.com/albireogames/renpy_phone
- **PocketLife** documents a commercial phone system with branching messages, player replies, unread badges and story effects. It is a product reference only; it is not open source, and no code, visuals or proprietary implementation is reused.  
  Source: https://o-het.itch.io/pocketlife-modern-smartphone-social-media-system-for-renpy
- **Kesash's dynamic Ren'Py phone system** describes resumable conversations, explicit choices, persistent histories and context-aware availability. These are useful product observations, not an architecture to transplant. No code or assets are reused.  
  Source: https://kesash.itch.io/kesashs-dynamic-renpy-phone-system
- **Emily Short's conversation-design writing** supports designing player responses as meaningful, bounded conversational intents rather than pretending that a fixed authored system can understand arbitrary prose.  
  Source: https://emshort.blog/how-to-play/writing-if/my-articles/conversation/

### Adopt / adapt / reject

**Adopt**
- A character-authored message with a small number of legible response intents and a response-specific follow-up.
- Stable conversation and response IDs; exact story-knowledge gates; read/unread state derived from the same conversation definition.
- A thread that can be opened, read and answered at the player's pace, with state saved to the active slot.
- Character voice and context that are specific enough that the author cannot be swapped without changing the meaning.

**Adapt**
- Use the existing `AuthoredPhoneConversation` data contract, `ananya` Private thread and `phone-conversation:v1:` save flags.
- Keep the callback as one message and one reply selection. Both responses acknowledge the same already-established client-room outcome; they do not create divergent story states.
- Let the existing unread badge and exact-conversation Alerts routing handle discovery. No wall-clock delivery or real-time typing is required.

**Reject**
- No free-text semantic NPC replies, LLM/network service, generated conversation, random gossip, fake typing timer or real-time background delivery.
- No new contact/thread, message-media attachment, journal/social-memory entry, relationship/stat change, invitation, appointment or future callback.
- No new scene, story flag, schedule, location, client identity, purchase, design decision or claim that the room is finished.
- No engine migration, dependency, copied code or assets.

## 4. Authored-content acceptance contract

Candidate stable conversation ID: `ananya-c2-46`  
Recipient/contact/thread: `ananya` / `Ananya Rao`  
Required flags: `met-ananya` + `c2-46-complete`  
Response IDs: `observe-the-room`, `leave-the-decision`

The eventual integration should verify:
1. The message is unavailable before both exact prerequisites and appears in the existing Ananya thread after C2-46.
2. The message does not appear for a save that has not completed C2-46.
3. Either authored response can be selected once; the corresponding follow-up appears and survives save restoration.
4. Read/unread badge and Alerts routing target the existing Ananya conversation.
5. Meera's existing message and all unrelated Private threads remain unchanged.
6. State remains isolated to the active save slot.
7. No relationship, journal, social-memory or story flag is added by the conversation itself.

## 5. Sources and provenance

- Current phone data contract: `src/world/phone-authored-content.ts`, `src/world/phone-conversations.ts`.
- Current C2-46 source: `src/story/arcs/chapter-two-early-mainline.ts`.
- Verified message/contact/gate mapping: `docs/research/PHASE-4-MEERA-CONTEXTUAL-MESSAGING.md`.
- Original authored candidate: `docs/PHASE-4-AUTHORED-PHONE-CONTENT-PACK-01.md`.
- Stories Engine: MIT licence; architecture/pattern reference only.
- Ren'Py Phone by albireogames: README permission statement; Ren'Py-only reference, no code copied.
- PocketLife: commercial asset; reference only.
- Kesash's system: product reference only; no code or assets copied.
- Emily Short: conversation design reference.
