# Phase 4 — Arjun Family-Call Content Pack 01

**Owner:** Avi — authored content  
**Technical owner:** Avi — end-to-end runtime integration and verification  
**Date:** 31 December 2026  
**Baseline:** `fffc57e7ec9a69819b5ae68f47085cc056a8a38a`  
**Status:** One text-only candidate for an existing phone interaction. Not integrated into runtime.

## 1. Scope and controlling contract

This pack improves only the existing optional voice call with Arjun.

- Existing activity: `family-call`
- Existing choice label: `Call Arjun.`
- Existing choice flag: `personal-call-arjun`
- Existing Recent Calls title: `A call with Arjun`
- Existing family-arc resolver: Arjun intentionally has no continuing family-arc event.

The controlling interaction research and state limitations are documented in `docs/research/PHASE-4-CALL-INTERACTION-RESEARCH.md` and `docs/research/PHASE-4-RAGHAV-CALL-SLICE-RESEARCH.md`. This pack reuses those findings; it does not propose a new call system.

## 2. Candidate replacement

**Target:** replace only the `response` string for the existing Arjun choice.

**Current response:**

> He is between things but stays on the call. He asks whether the old house still has the same stubborn gate, then tells you to send a picture if you find anything interesting. The conversation ends with an easy promise to talk again.

**Proposed response:**

> He asks whether the old gate is still giving you trouble. You tell him it sticks unless you lift it a little as you pull it shut. He laughs, says he was hoping it might have improved with age, then asks whether you have started finding your way around the lane without having to think about every turn. You tell him you're getting used to the familiar bits and noticing the rest. He says that's how it happens: first you remember the places, then you start having your own small reasons to go back to them. He is between work things and doesn't keep you long. Before ending the call, he reminds you to send a picture if you find something worth showing him. You tell him you'll try to get one that isn't blurry. He says that would already be an improvement.

## 3. Voice and continuity rationale

- **Arjun:** easygoing, practical and lightly teasing. His humour is affectionate rather than dismissive; he does not lecture Candy or turn the call into a progress check.
- **Candy:** reserved and observant. He describes becoming familiar with the lane through small repeated details rather than suddenly knowing the whole town.
- **Family context:** Arjun is Candy's older brother and works in the family business. The response keeps him busy without inventing a business problem, property dispute or work crisis.
- **Shared reference:** the stubborn gate and the request for a photograph already exist in the current Arjun call response. The candidate develops those details rather than adding a new event.
- **Tone:** a brief, ordinary sibling call. No elaborate family drama, new obligation, new visit or scheduled callback is created.

## 4. Integration notes

If accepted for runtime integration, change only the existing Arjun choice's `response` string in `src/world/personal-activities.ts`. Preserve its label and `personal-call-arjun` flag. Keep the shared `family-call` introduction and the Lakshmi, Raghav and Nandini choices unchanged.

Preserve the existing Recent Calls title and journal-derived history. Do not attach a family-arc event: `getFamilyCallArcEvent` intentionally returns `null` for `personal-call-arjun`.

## 5. Explicit non-goals

- No new call activity, choice, content ID or state machine.
- No incoming/ringing, answer/decline, missed-call, pause/resume or persisted active-call session.
- No new family-arc stage, story flag, relationship-stat change or callback.
- No schedule, availability gate, notification or deep-link.
- No new character, location, work incident, family event or future appointment.
- No audio, artwork, media asset or dependency.

## 6. Verification boundary

This is authored text only. It has not been inserted into the runtime or browser-playtested. When integrated, Avi will verify the existing Calls → Arjun voice-call path, the displayed response, CONTINUE completion, the existing **A call with Arjun** Recent Calls entry and save-slot isolation under the current contract.
