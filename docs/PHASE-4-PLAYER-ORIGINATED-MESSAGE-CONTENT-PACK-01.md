# Phase 4 — Player-Originated Message Content Pack 01

**Character:** Meera Iyer  
**Contact/thread:** existing `meera` Private thread  
**Candidate stable authored ID:** `meera-c2-47-player-followup-01`  
**Source context:** integrated Meera C2-47 phone continuation (`meera-c2-47`)  
**Status:** runtime implementation is on branch `avi/phase4-player-originated-meera-messaging-2026-12-31`; exact-head verification is pending.

## 1. Purpose

This is the first bounded multi-turn, player-originated exchange for the new offline authored messaging loop. It extends an already established conversation with Meera rather than inventing a new contact, meeting, story event or relationship arc.

The player initiates one follow-up after reading and answering Meera's existing C2-47 phone message. Meera replies in a later in-game availability window. The player then chooses a second authored response, and Meera sends a final acknowledgement in another later availability window. The full transcript is authored for the selected path; no free-text semantic interpretation is claimed.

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

## 3. Player-originated opening choices

Show these as two explicit authored send actions in Meera's existing thread. The player sends only one; both options converge without a relationship/stat effect.

### Choice A — ask about the rest of the selection

**Outgoing message**

> Did the rest of the selection feel easier after you stepped away from it?

**Meera's delayed reply**

> A little. I stopped asking which frame would make the strongest impression and looked at what I actually wanted to keep. That helped.

**Player's second-turn response choices**

- **A1:** That sounds like a better way to look at it.
  - **Meera's final delayed reply:** It is, at least for now. I am leaving the print where it is until I know what I want from it.
- **A2:** You don't have to make every photograph public to know it mattered.
  - **Meera's final delayed reply:** Exactly. Some photographs can stay with the person who took them. I think I am getting more comfortable with that.

### Choice B — leave the uncertain print open

**Outgoing message**

> Do you think you'll come back to that print later?

**Meera's delayed reply**

> Probably. Not because it has to be published. I may simply want to understand why I kept it aside.

**Player's second-turn response choices**

- **B1:** You can take your time with that.
  - **Meera's final delayed reply:** I will. It feels easier when I don't treat every unfinished decision as a problem to solve.
- **B2:** Maybe it can stay a question for a while.
  - **Meera's final delayed reply:** I like that. It does not need an answer today.

## 4. Continuity and tone

- Meera remains careful and reflective, but not solemn. Her replies are ordinary conversation, not a dramatic breakthrough.
- All four final replies preserve the established uncertainty around the print. None says the print was selected, published, discarded, shown to an audience or resolved.
- The exchange does not assume the player knows anything beyond Meera's existing C2-47 message.
- The opening choices express different kinds of interest: asking whether stepping away helped, or recognising that the print may remain undecided. The second choices respond to Meera's exact reply rather than repeating the opening question.
- Do not add a third generic response, emoji filler, attachment/photo or fabricated activity.
- Do not imply that Candy is reviewing or directing Meera's photography work.

## 5. Delivery contract for implementation

This content pack supplies authored message nodes and response text only. The runtime must use the separate player-originated delivery contract described in `docs/research/PHASE-4-PLAYER-ORIGINATED-MESSAGING-RESEARCH.md`.

Required behaviour:
1. The player selects Choice A or B and sends exactly one authored opening message.
2. The outgoing bubble appears immediately with an honest **SENT** state.
3. No Meera reply is available in the same in-game period.
4. The response is scheduled for the next valid existing Meera `around` window after the send period, using the current four-period world clock and existing resident schedule data. Do not create a new schedule. Do not deliver on wall-clock time.
5. If Meera is busy/not scheduled in the next period, the message remains pending until the next eligible authored window. It does not expire or penalise the player.
6. When the first response becomes available, it is the exact reply paired with the selected opening choice. It appears once and increments the existing phone unread/Alerts indicators.
7. The player then chooses one of the two second-turn responses authored for that branch. That outgoing bubble is appended to the same per-contact transcript.
8. Meera's final acknowledgement is scheduled for a later valid existing `around` window after the second-turn response. It cannot appear in the same period as that player response.
9. The final response appears once. Alerts deep-link to the exact thread/message; opening it marks only the relevant incoming message read.
10. Closing/reopening the phone, save/restore and switching slots must not duplicate, lose or leak any transcript message or pending reply.
11. The authored conversation can be completed only once per save slot. Stale buttons and repeated clicks cannot fork or duplicate the thread.
12. Preserve the existing free-text local-note/comment outbox as a distinct feature. It must not be silently converted into delivered messaging; its UI label/help text must truthfully identify it as a saved note if it remains available.
13. No relationship, affection, chemistry, trust, familiarity, journal, social-memory or story-event effects are added.

## 6. Persistence and identifiers

- Authored content ID: `meera-c2-47-player-followup-01`.
- Recipient ID: `meera`.
- Existing conversation/thread ID: `meera`.
- Existing C2-47 conversation ID: `meera-c2-47`.
- New delivery state must use the dedicated versioned player-originated message namespace from the research brief. Do not reuse `phone-player-message:v1:` (local notes/comments) or `phone-conversation:v1:` (existing incoming authored conversation).
- Persist the append-only transcript, selected opening intent, second-turn response, pending/delivered state and per-message read state. Keep state in the active save slot.
- Retain sent/pending/replied/read state through the existing save-flag trimming path and keep it isolated per save slot.
- No new save schema version is required unless implementation evidence shows the existing versioned flag strategy is insufficient; document that evidence before changing the schema.

## 7. Acceptance tests

### State/unit tests
- Missing each required C2-47 prerequisite independently makes the message unavailable.
- No prior Meera response makes it unavailable.
- Exactly one existing Meera response permits the message; conflicting response flags do not.
- Choice A and Choice B persist distinct opening-message and first-reply IDs/text.
- The first reply cannot appear in the same period as the opening message.
- The second-turn response choices are available only after the correct first reply; A choices cannot be selected on branch B and vice versa.
- The final Meera reply is the exact response paired with the selected second-turn choice and cannot appear in the same period as that choice.
- Both delayed replies appear at the first valid later Meera `around` window and remain pending while she is busy/not scheduled.
- A pending reply's due window does not move unpredictably after unrelated relationship changes.
- Sending twice, choosing a stale response or advancing the same message twice is rejected; malformed/conflicting delivery flags are safely discarded or normalised.
- The append-only transcript preserves order and timestamps across save restoration and 500+ ordinary flags; separate slots remain isolated.
- Existing local notes and post comments remain local and do not create NPC replies.

### Browser interaction tests
- Open Meera's existing Private thread after all gates; choose A and B in separate fresh saves.
- Confirm outgoing bubble and pending state appear, with no instant reply.
- Advance the in-game clock through a busy/not-scheduled period; confirm no premature reply.
- Advance to the next valid Meera available window; confirm the exact first reply, unread badge and Alerts entry.
- Choose each branch's second-turn response; confirm the outgoing bubble is appended and the final response remains pending.
- Advance to the next valid Meera available window; confirm the exact final reply appears once.
- Open each exact alert; confirm the correct thread/message is focused and only that message is marked read.
- Close/reopen phone, save/restore and switch save slots at sent, pending, first-reply, second-choice and completed stages; confirm no duplication or leakage.
- Confirm the old local-note composer does not create an NPC reply.

## Implementation note — 31 December 2026

The authored exchange is being integrated as a save-slot-backed transcript under the separate `phone-player-originated:v1:` namespace. The existing local-note/comment outbox remains separate and is now labelled as a saved local note in the UI. Reply due windows are resolved from Meera's existing `around` schedule and stored when each player message is sent. Incoming messages have individual unread state and exact Alerts targets. No journal, relationship, social-memory or story-event effect is added. The implementation is pending exact-head CI and browser verification.

## 8. Scope exclusions

No new story event, chapter, scene, character, contact, location, schedule, relationship consequence, route, asset, image, audio, camera capture, external service, network/AI dependency, Android packaging or Phase 5 computer feature.
