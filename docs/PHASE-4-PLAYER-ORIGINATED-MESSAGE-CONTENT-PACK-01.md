# Phase 4 — Player-Originated Message Content Pack 01

**Character:** Meera Iyer  
**Contact/thread:** existing `meera` Private thread  
**Candidate stable authored ID:** `meera-c2-47-player-followup-01`  
**Source context:** integrated Meera C2-47 phone continuation (`meera-c2-47`)  
**Status:** authored content proposal for implementation; not runtime-integrated.

## 1. Purpose

This is the first bounded player-originated exchange for the new offline authored messaging loop. It extends an already established conversation with Meera rather than inventing a new contact, meeting, story event or relationship arc.

The player initiates one follow-up after reading and answering Meera's existing C2-47 phone message. The selected outgoing message is genuinely sent into Meera's authored conversation state. Her response becomes available only after a later in-game period and the next valid existing schedule window. The response is authored for the selected intent; no free-text semantic interpretation is claimed.

## 2. Exact availability gates

Require all existing C2-47 context gates:

- `met-meera`
- `c2-47-complete`
- `c2-47-consent-respected`
- Exactly one of:
  - `c2-47-private-folder`
  - `c2-47-crop-review`
  - `c2-47-ask-if-natural`
  - `c2-47-hold-unpublished`
- The existing Meera authored phone conversation has been answered, proven by exactly one existing response flag:
  - `phone-conversation:v1:meera-c2-47:reply:reassure`
  - `phone-conversation:v1:meera-c2-47:reply:support-time`

Do not add a new `met-meera` condition, relationship gate, story event, scene, journal flag, schedule, location or contact. If the existing C2-47 conversation is not available or has not been answered, this player-initiated message must not appear.

## 3. Player message choices

Show these as two explicit authored send actions in Meera's existing thread. The player sends only one; both options converge without a relationship/stat effect.

### Choice A — ask about the rest of the selection

**Outgoing message**

> Did the rest of the selection feel easier after you stepped away from it?

**Meera's delayed reply**

> A little. I stopped asking which frame would make the strongest impression and looked at what I actually wanted to keep. That helped.

### Choice B — leave the uncertain print open

**Outgoing message**

> Do you think you'll come back to that print later?

**Meera's delayed reply**

> Probably. Not because it has to be published. I may simply want to understand why I kept it aside.

## 4. Continuity and tone

- Meera remains careful and reflective, but not solemn. Her response is ordinary conversation, not a dramatic breakthrough.
- Both responses preserve the established uncertainty around the print. Neither says the print was selected, published, discarded, shown to an audience or resolved.
- The exchange does not assume the player knows anything beyond Meera's existing C2-47 message.
- The two options express different kinds of interest: asking whether stepping away helped, or recognising that the print may remain undecided.
- Do not add a third generic response, emoji filler, attachment/photo or fabricated activity.
- Do not imply that Candy is reviewing or directing Meera's photography work.

## 5. Delivery contract for implementation

This content pack supplies the authored message and response text only. The runtime must use the separate player-originated delivery contract described in `docs/research/PHASE-4-PLAYER-ORIGINATED-MESSAGING-RESEARCH.md`.

Required behaviour:
1. The player selects Choice A or B and sends exactly one authored message.
2. The outgoing bubble appears immediately with an honest **SENT** state.
3. No Meera reply is available in the same in-game period.
4. The response is scheduled for the next valid existing Meera `around` window after the send period, using the current four-period world clock and existing resident schedule data. Do not create a new schedule. Do not deliver on wall-clock time.
5. If Meera is busy/not scheduled in the next period, the message remains pending until the next eligible authored window. It does not expire or penalise the player.
6. When the response becomes available, it is the exact reply paired with the selected outgoing choice. It appears once, increments the existing phone unread/Alerts indicators and deep-links to this thread/message.
7. Opening the exact reply marks only that reply read. Closing/reopening the phone, save/restore and switching slots must not duplicate, lose or leak it.
8. The same authored message cannot be sent a second time in the same save slot.
9. Preserve the existing free-text local-note/comment outbox as a distinct feature. It must not be silently converted into delivered messaging; its UI label/help text must truthfully identify it as a saved note if it remains available.
10. No relationship, affection, chemistry, trust, familiarity, journal, social-memory or story-event effects are added.

## 6. Persistence and identifiers

- Authored content ID: `meera-c2-47-player-followup-01`.
- Recipient ID: `meera`.
- Existing conversation/thread ID: `meera`.
- Existing C2-47 conversation ID: `meera-c2-47`.
- New delivery state must use the dedicated versioned player-originated message namespace from the research brief. Do not reuse `phone-player-message:v1:` (local notes/comments) or `phone-conversation:v1:` (existing incoming authored conversation).
- Retain sent/pending/replied/read state through the existing save-flag trimming path and keep it isolated per save slot.
- No new save schema version is required unless implementation evidence shows the existing versioned flag strategy is insufficient; document that evidence before changing the schema.

## 7. Acceptance tests

### State/unit tests
- Missing each required C2-47 prerequisite independently makes the message unavailable.
- No prior Meera response makes it unavailable.
- Exactly one existing Meera response permits the message; conflicting response flags do not.
- Choice A and Choice B persist distinct outgoing and reply IDs/text.
- Reply cannot appear in the same period as send.
- Reply appears at the first valid later Meera `around` window and remains pending while she is busy/not scheduled.
- A pending reply's due window does not move unpredictably after unrelated relationship changes.
- Sending twice is rejected; malformed/conflicting delivery flags are safely discarded or normalised.
- Sent/replied/read state survives save restoration and 500+ ordinary flags; separate slots remain isolated.
- Existing local notes and post comments remain local and do not create NPC replies.

### Browser interaction tests
- Open Meera's existing Private thread after all gates; choose each outgoing option in separate fresh saves.
- Confirm outgoing bubble and pending state appear, with no instant reply.
- Advance the in-game clock through a busy/not-scheduled period; confirm no premature reply.
- Advance to the next valid Meera available window; confirm exact paired reply, unread badge and Alerts entry.
- Open the exact alert; confirm the correct thread/reply is focused and marked read.
- Close/reopen phone, save/restore and switch save slots at sent, pending and replied stages; confirm no duplication or leakage.
- Confirm the old local-note composer does not create an NPC reply.

## 8. Scope exclusions

No new story event, chapter, scene, character, contact, location, schedule, relationship consequence, route, asset, image, audio, camera capture, external service, network/AI dependency, Android packaging or Phase 5 computer feature.
