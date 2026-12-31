> **Live status correction — 31 December 2026:** Current `main` is `485f15d46ec0e9aacd1939f49362460e6e5c7794`. PR #456 reconciled status records and passed exact-head Verify [#52990816807](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52990816807); post-merge Verify [#52991368249](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52991368249) and Pages deploy [#52991368256](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52991368256) passed. #442/#444 research, #448–#452, #454–#456 are merged; #447 is closed as duplicate. The outgoing call lifecycle is now the active implementation slice, with explicit connected, response-selected, resumable, hang-up and completed-history behaviour for existing family calls. No incoming call content, new schedule, live AV, audio or assets are added. Remaining acceptance gaps: richer social profiles/player interaction, meaningful invitations/plans, utility truthfulness, and combined save-slot/offline/notification/browser verification.

# Phase 4 Phone Ecosystem — Revised Acceptance Matrix

**Updated:** 31 December 2026  
**Current integrated main:** `fffc57e7ec9a69819b5ae68f47085cc056a8a38a`  
**Controlling references:** `docs/POST-STORY-DEVELOPMENT-PLAN.md`, `docs/DEVICE-ECOSYSTEM-PLAYER-VALUE-AUDIT-2026-12-31.md`, `docs/RESEARCH-LED-DEVELOPMENT-PROTOCOL.md`.

This matrix reconciles the current integrated build with the completed implementation candidates. It deliberately distinguishes **on main**, **verified but unmerged**, and **still missing**. A passing PR workflow is not evidence that an unmerged feature is present in the game.

## 1. Current implementation and candidate status

| Area | Integrated on main | Verified candidate / research | Remaining player-facing gap |
|---|---|---|---|
| Private messaging | PR #438 adds Meera's C2-47 context-gated incoming message, two authored replies, read/unread state, exact Alerts routing and active-slot persistence. | PR #450 adds Ananya's C2-46 incoming continuation to the same contract. It is ready for review at `a93166e336a5cf2abb36a0f46a2e15d79bb7f926`; exact Verify #52973930785 passed (1,183 Node tests; 18 browser cases). | The free-text composer still records a local player outbox entry. It does not deliver text to an NPC or produce a response. The current authored continuations are incoming, story-gated one-shot exchanges, not ongoing two-way messaging. #450 remains unmerged. |
| Neighbourhood social feed | Three legacy authored posts, persistent likes, player-authored local comments, unread state and Alerts routing. | PR #448 adds eight approved text-only posts, independent knowledge-gated comments/replies, one newly eligible post per in-game day, publication stamps and retained feed state; a follow-up regression ensures already-published posts remain visible after later relationship changes. Ready for review at `e686e5c786378f0cd334dcb4287b894a019d1870`; exact Verify #52975167870 passed (1,190 Node tests; 18 browser cases). | #448 remains unmerged. Even after integration, this is a richer authored feed, not yet a complete social platform: no player-created posts, profile view/bios, follow/subscription model or NPC response to player comments. The eight candidate bios remain parked. |
| Calls and video calls | Family call entry points launch authored story activities; Recent Calls derives from completed journal entries. Video calls are invitation-gated illustrated scenes, not live camera/microphone sessions. | PR #442 call-interaction research and PR #446 Raghav content/research are merged. PR #447 contains a bounded Arjun call-content candidate and remains open. | No incoming/ringing/answer/decline/missed lifecycle, pause/resume, persisted in-progress call or dedicated end control. Raghav/Arjun candidate prose is not yet runtime-integrated. No live AV or call audio is implied. |
| Plans and calendar | Current-week resident/place rhythm, scheduled plans, reminders with CRUD/due handling, and the existing Ananya lane-cleanup invitation lifecycle. | PR #444 calendar/invitation research is merged. | The authored objective catalogue still contains only one invitation. More worthwhile authored commitments and repeatable event loops are needed; reminders must remain distinct from NPC-authored commitments. |
| Alerts and persistence | Badges/alerts derive from source state; exact-item routing and active-slot save/restore patterns exist. | The #438, #448 and #450 candidates each have focused browser interaction coverage on their own PR heads. | Re-run integration-level verification after merge. Test notification consistency, slot switching, restoration and clock advancement across the combined phone experience. |
| Camera, Gallery and Shared | Camera stores a record of the current illustrated scene/place; Gallery shows saved scene memories; Shared moves bounded local documents/notes between phone and computer. | Existing implementation audited in the player-value review. | These are not physical camera capture or a full editable photo library. Keep labels truthful and assess whether additional depth creates real player value. |

## 2. Exact verification record

- **Integrated main:** `fffc57e7ec9a69819b5ae68f47085cc056a8a38a`. Last successful main push Verify run recorded: [#52967207016](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52967207016). Pages deployment: [#52967206904](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52967206904). Later cancelled runs are not counted as successful verification.
- **PR #438 — Meera contextual messaging:** merged as `2990417cdc1367c78a88f411d5c0603b50d8a660`; exact-head Verify #52964321079 passed, 1,179 Node tests and 8/8 Playwright cases.
- **PR #448 — social feed:** open, ready, unmerged; head `e686e5c786378f0cd334dcb4287b894a019d1870`; Verify #52975167870 passed, 1,190 Node tests and 18/18 Playwright cases.
- **PR #450 — Ananya contextual messaging:** open, ready, unmerged; head `a93166e336a5cf2abb36a0f46a2e15d79bb7f926`; Verify #52973930785 passed, 1,183 Node tests and 18/18 Playwright cases.
- **PR #452 — player-originated messaging research + Meera content pack:** open, ready, unmerged; head `081c764a1d84f07c2ae650dedebd06bbb1f2db9b`; exact PR Verify #52975988579 passed, 1,179 Node tests and 8/8 Playwright cases. The companion pack proposes a multi-turn C2-47 Meera conversation with two opening intents, branch-specific second responses and delayed final acknowledgements. It is authored content only, not runtime-integrated.
- The browser runs include desktop Chromium and narrow/touch viewport emulation. They are not physical handset acceptance.

## 3. Product acceptance criteria

A phone area passes only when all relevant points are evidenced in the integrated game:

1. **Purpose and complete loop:** the player can enter, perform a meaningful action, receive a coherent result and leave.
2. **Believable authorship:** no fabricated NPC replies, omniscient gossip, arbitrary semantic interpretation or instant response that ignores character context.
3. **World connection:** content is gated by what the character knows, their existing story context and, where appropriate, their in-game availability.
4. **Persistence:** sent/delivered/read/replied state survives save restoration and remains isolated to the active save slot.
5. **Clock and notification coherence:** delayed/pending communication uses the in-game clock; unread badges and Alerts derive from the same underlying event and route to the exact item.
6. **Repeat value:** there is a reason to return without wall-clock pressure, forced attendance, filler or grind.
7. **Truthful limits:** offline authored interactions are described as such; illustrated video scenes are never presented as live AV.
8. **Interaction evidence:** actual browser interactions cover the important user paths, negative gates, interruption/return, narrow/touch layout and persistence. Pure-state tests and source-wiring assertions alone are insufficient.

### Messaging

The next messaging implementation must close the specific gap identified in the product-value audit: a player-originated message must reach its intended character and lead to a valid context-aware response, a genuinely pending/scheduled response, or a clear unavailable state.

Use bounded authored intent/conversation data rather than pretending free text has unrestricted semantic understanding. A message may be sent only when its recipient and topic are grounded in established character knowledge and story context. Any delayed response must be deterministic, clock-based, save-slot-safe and recoverable if the phone is closed or the player advances time. Do not create relationship/stat consequences unless a separately approved authored interaction explicitly requires them.

Do not silently reinterpret the existing local outbox as delivered messaging. Preserve a truthful distinction between a local note, a sent message, a delivered message and an NPC response.

### Social platform

#448 is a useful content/persistence slice, not Phase 4 social acceptance. A later task must research and define the smallest coherent profile/identity, player interaction and continuing content model. Reuse canonical character identities and existing knowledge gates. Phone and computer must ultimately consume one shared social state; do not create separate, divergent social networks. Computer presentation remains Phase 5.

### Calls

The current call research is the supported boundary. A future runtime task must be based on a separately researched, approved lifecycle contract. Do not claim incoming/ringing/answer/decline/missed/end/pause/resume behaviour until it exists and is tested. Keep video calls as authored illustrated scenes unless a future explicit product decision changes that boundary.

### Plans and utilities

Deepen the existing invitation → decision → My Plans/calendar → event → journal/memory chain rather than creating a duplicate event engine. Keep reminders as personal reminders. Reassess camera/gallery labels and repeat value without implying real device capture.

## 4. Sequencing and constraints

1. Obtain the project owner's merge decision for the already-reviewed PRs #448 and #450; do not treat review or this matrix as merge authorization.
2. Once integrated, design and implement the smallest genuine player-originated messaging loop as the next substantive Phase 4 slice. Complete task-specific research first and avoid overlapping edits to shared phone/save/notification files.
3. Reassess social-platform depth after the messaging contract is stable; then address call lifecycle and meaningful invitation content in bounded, researched slices.
4. Run combined phone browser flows and full verification on the exact integrated main candidate before declaring Phase 4 accepted.
5. Keep Phase 5 computer/games queued until Phase 4 acceptance.

**Unchanged constraints:** asset-upload hold remains active; no artwork inspection/generation/integration; no audio before Phase 8; no Xexy runtime/media without approved assets; no new story chapter or unapproved character/route/event; no Android packaging/device acceptance before the final delivery phase. Human timed playthrough and separate Kannada-fluency review remain waived, but are not claimed as performed.

## 5. Ownership and handoff

The project owner has asked for one accountable assistant to coordinate the complete project. Future work should not require the owner to relay routine instructions between separate assistant lanes. The assistant owns creative/technical coordination, research, implementation planning, review and follow-through while preserving the user's approval rights for consequential decisions and merges.

After each meaningful task, refresh `docs/CHATGPT-HANDOFF.md` with the exact main SHA, branch/PR/head, files, verification evidence, merged-versus-unmerged status and the next action.
