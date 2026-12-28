# Chapter Two — The Shape of Ordinary Days

**Status:** Script draft for production review; partially implemented and not locked canon. The shared-space opening/trial, two optional Shetty-household scenes, Ajji's veranda callback, Meera's photo-essay scene, Devika's plain-language agreement, Kabir's model-town scene and Rohan's second game-night scene now have runtime implementations; C2-13's independent callbacks and the C2-14 date-boundary close are now implemented and merged.  
**Campaign window:** Monday 15 June–Sunday 28 June 2026.  
**Perspective:** First-person Candy POV.  
**Primary thread:** Residents negotiate a practical, sustainable way to care for the shared square and green path.  
**Design authority:** `GAME-DESIGN.md`, `WORLD-BIBLE.md`, `CHARACTER-BIBLE.md`, the Kannada-English voice guide and the merged long-form campaign proposal.

This chapter is deliberately quieter than an arrival story. It should not manufacture a crisis to justify another two weeks. The change is that Candy now recognises routines, people recognise him, and residents begin making plans in front of him without making him the centre of those plans.

The chapter is a two-week slice, not a promise of two weeks packed with mandatory dialogue. The player should be able to spend days at home, visit one person repeatedly, follow a single thread, or miss several scenes and still reach a coherent ending.

---

## Chapter-level choice map — 28 December 2026

Keep seven player-facing dialogue-choice moments across this two-week chapter, including the two existing shared-space anchors:

- **C2-01 — A place people use differently:** the opening perspective choice. It establishes how Candy contributes to the residents' first conversation without making him responsible for the square.
- **C2-12 — A week on the ground:** the central reversible trial outcome. It shapes what residents try next while preserving their ownership of the space.
- **C2-28 — Two hours, two different squares:** Candy's contribution to the residents' limited next step after comparing the quiet and busy periods. The outcome stays reversible and does not make him the organiser.
- **C2-43 — What an agreement can actually promise:** Candy's response to Devika's wording and exception boundary. Devika retains authorship and the residents retain authority over what they agree to.
- **C2-47 — The photograph that stays in the folder:** Candy's response to Meera's consent dilemma. A subject's refusal remains valid; no choice can override consent.
- **C2-58 — The invitation he keeps rewriting:** Candy helps Rohan choose how to frame his invitation. Preserve the four mutually exclusive invitation outcomes and their later conditional callback.
- **C2-60 — A page that belongs to her:** Candy offers one useful perspective on Isha's college design exercise. Isha owns the final design decision.

C2-62 is a mainline family midpoint with no additional player-facing choice; the chapter remains at seven major choice moments. Every other provisional CHOICE block in this first-draft screenplay is response material for continuous dialogue, not a player prompt. The prompt-like follow-ups in C2-22, C2-43, C2-44, C2-46, C2-47 and C2-49 have now been consolidated into authored conversation. All 28 mainline writer-only variation blocks have now been consolidated into continuous dialogue or first-person narration across C2-15, C2-16, C2-17, C2-19, C2-20, C2-21, C2-23, C2-24, C2-25, C2-29, C2-36, C2-37, C2-42, C2-45, C2-48, C2-50, C2-51, C2-52, C2-53, C2-54, C2-55, C2-56, C2-57 and C2-59. Three remaining variation blocks belong only to optional scenes C2-04 (one) and C2-41 (two); they are not normal-route prompts and are excluded from the mainline word target. In particular, early observations, routine follow-up questions, greetings and quiet family exchanges should not interrupt the scene with choices. Optional attendance remains part of the player's ordinary freedom to visit or leave.

---

## Runtime implementation status — 27 December 2026

The script remains the content plan; runtime code is authoritative where its exact wording, timing or route differs.

- **C2-01 — A place people use differently:** implemented as the week-two Saturday-afternoon shared-square opening in `src/story/arcs/shared-space.ts`. The lead is selected only from Ananya, Meera or Devika after Candy has met them and they are scheduled around. Devika's general first-meeting flag covers the Saturday/Sunday recovery routes; the returned-folder detail remains conditional.
- **C2-12 — A week on the ground:** implemented as the second shared-square stage in week three or later, after the opening choice. The four outcomes remain distinct and reversible; the event does not make Candy responsible for the residents' decision.
- **C2-02 — What the shade is for:** implemented on the current branch as an optional Deepa scene at the Shetty home in a morning from world week two onward. If missed, it remains available on later mornings.
- **C2-03 — A repair is not a rota:** implemented as an optional Kiran scene at the Shetty home on Monday, Wednesday or Friday evening from world week two onward. It distinguishes a neighbourly visual check from professional inspection or a promised repair.
- **C2-04 — A few cuttings, no committee:** implemented as an optional Ajji scene at the grandparents' home on Tuesday, Wednesday or Friday evening from world week two onward. It adapts to the player's existing Ajji plant-arc progress and does not make her responsible for organising the square.
- **C2-05 — The order of ordinary things:** implemented as an optional Meera scene at her home on Monday, Wednesday or Friday evening from world week two onward. It adapts to the progress and consent choices in her existing four-stage photography arc; after that arc is complete, the conversation becomes a small local-display decision rather than reopening the client brief.
- **C2-06 — Plain language, no trapdoors:** implemented as an optional Devika scene at her home on Tuesday or Thursday evening from world week two onward. Her regular home/market schedule follows the general `met-devika` flag, not the Thursday folder-return route; the tea stall remains a first-meeting recovery location. The agreement choices feed conditional callbacks into the shared-square trial.
- **C2-07 — A bridge with a different idea:** implemented as an optional Kabir scene at the Shetty home on Saturday afternoon from world week three onward. It adapts to his existing model-building arc, and its choices can flow back into later bridge, waterway and show-and-tell scenes if those are still ahead.
- **C2-08 — A second game night:** implemented as an optional Rohan scene at the Nayak home on Monday or Thursday evening from world week three onward. It adapts to whether the first game night has happened and to Rohan's earlier planning choices; its outcomes can flow into his later arc and the shared-square trial.
- **C2-09 — The message after rehearsal:** implemented and merged to `main` in PR #158. Its optional Monday/Wednesday/Thursday-afternoon Nayak-home scene from world week three onward carries Tara's earlier first-meeting choice into a conversation about communicating rehearsal changes, stores one of three friendship memories, and adds no romance progression. Exact-head CI #52020751592 passed.
- **C2-10 — Print it at the size people will read:** implemented and merged to `main` in PR #159. The optional Shetty-home scene appears from world week three after Isha's existing three-stage design arc, on her Tuesday/Thursday-afternoon or Saturday-morning schedule. Its three design-process outcomes feed the shared-square trial and remain friendship-only. Exact-head CI #52024098974 passed all 374 tests, TypeScript checking and production build.
- **C2-11 — Someone wants an exception:** implemented and merged to `main` in PR #162. The optional Thursday-evening Devika-home scene appears from world week three onward, only after C2-06 is complete. Three outcomes distinguish essential checks, task-swapping and a small voluntary rota; the selected approach is reflected in the later shared-square trial. Exact-head CI #52025127214 passed all 379 tests, story/relationship validation, TypeScript checking and production build.
- **C2-13 — What people did while you were elsewhere:** implemented and merged to `main` in PR #166. Optional, one-shot callbacks for Meera, Tara, Rohan, Kabir, Deepa and Devika follow their existing Saturday-evening/Sunday schedules during world week three only, require that Candy has met them, and never outrank an unfinished personal or household arc. The callback window is independent of whether Candy completed the shared-space trial; absent residents are never forced into a scene, and callbacks do not reopen after the date-boundary close. Exact-head CI #52026736281 passed all 391 tests, story/relationship validation, TypeScript checking and production build.
- **C2-14 — The week turns over:** implemented and merged to `main` in PR #167. It triggers after world day index 20 (Monday 29 June 2026), uses a non-NPC personal journal event, reflects the shared-space trial only when its completion flag exists, adds named callbacks only when supporting meeting/arc flags exist, and does not advance time a second time. Exact-head CI #52027132219 passed all 395 tests, story/relationship validation, TypeScript checking and production build.

All 14 legacy Chapter Two scene-map beats (C2-01 through C2-14) have runtime implementations. This describes the current runtime scene map, not the expanded 39-unit screenplay mainline.

**Runtime / screenplay reconciliation:** the current runtime still exposes the older optional events C2-02, C2-03 and C2-05 through C2-11 as separate character-arc encounters. In this screenplay, those short source sections are marked as integrated into newer mainline scenes: C2-02 → C2-42; C2-03 → C2-44; C2-05 → C2-17; C2-06 and C2-11 → C2-43; C2-07 → C2-20; C2-08 → C2-26; C2-09 → C2-37; C2-10 → C2-22. They are legacy source material, not additional mandatory route stops. During the later Chapter Two runtime integration, decide whether to retain them as optional enrichment or replace their content with the consolidated mainline versions; do not count both versions as mandatory or schedule duplicate scenes in the same progression. C2-04 and C2-13 remain genuinely optional in the screenplay, and C2-41 is an optional alternative to the C2-28 morning segment. C2-01, C2-12 and C2-14 are the three existing mainline runtime anchors; the 37 additional mainline sections among C2-15–C2-62 remain screenplay-only as numbered mainline scenes. Some topics have optional runtime arc counterparts, but those are not the same sequential scene or a substitute for this screenplay path.

This does not certify complete route coverage or full chapter pacing; those still require a route-by-route continuity audit and the eventual full Android playthrough. Most optional runtime scenes remain recoverable at their next authored schedule window. C2-13 is a bounded week-three callback window; if Candy misses a callback, it remains an offscreen development and is not reopened after the date-boundary close. No romance route is added for Isha or Tara, and the Chapter Two work does not replace the independent family and grandparent arcs.

---

## 1. Chapter contract

### What changes by the end

- Candy knows several ordinary rhythms well enough to notice when one changes.
- The shared square and green path have a clearer, resident-owned maintenance arrangement. It is not a perfect solution and does not make Candy the organiser.
- Ananya, Meera and Devika have worked together in a way that reveals both their differences and their respect for one another.
- Kiran and Deepa contribute from their own practical experience and family responsibilities; neither becomes a convenient service NPC.
- Isha, Kabir, Rohan and Tara continue their own projects. Their progress does not depend on Candy supervising them.
- Ajja and Ajji retain their existing independent arcs. The chapter can acknowledge those arcs without replaying or replacing them.
- Lakshmi and Nandini's existing five-stage family-call stories continue on their own schedule. No Chapter Two scene should duplicate, reset or make their calls mandatory.
- Earlier choices affect a small number of specific callbacks. A missed scene is not silently treated as a choice.

### The shared-space question

The residents do not agree on what "looking after the square" means. Some care most about the path remaining clear. Some want shade and somewhere to sit. Some worry that a noticeboard and a rota will become another obligation. Some use the green path to walk, take photographs or pass through with children.

Nobody is the villain. The disagreement is between reasonable priorities, uneven time, and assumptions that have not been discussed.

Candy may:
1. listen and help people state what they actually need;
2. suggest a small, reversible trial before anyone commits;
3. keep out of the discussion and let the residents work it out.

All three are valid. The first two may produce different details in the final arrangement; the third still allows the residents to reach a decision independently.

### Production constraints

- Keep Chapter One's 8–14 June route intact. Chapter Two starts on 15 June.
- Reuse the existing town locations and daily periods. Do not add a new building or map pin for this thread.
- The shared-space scenes must not pre-empt the established Ananya, Meera, Devika, youth, grandparent or family events at the same day/location/period.
- Each scene must be gated by a real resident schedule and the character's established introduction/access flags.
- Optional scenes need more than one viable availability window where practical. A missed date must not create a dead end.
- Only persist meaningful outcomes: the player's broad participation style, one or two practical details residents agreed, and character-specific memories where a later line genuinely needs them.
- Do not create a global "neighbourhood loves Candy" flag. Community trust is not a single score.
- No chemistry/affection gains for Isha or Tara. Their relationships with Candy remain friendship-only.
- No new artwork is authorised. Keep the asset-upload hold active.

---

## 2. Playable-order scene map

The dates below are intended anchors. During implementation, availability windows must be reconciled against `WEEKLY_SCHEDULE` and the current arc priority order. If a slot collides with an existing character event, move the new scene to another valid window rather than suppressing the established scene.

| ID | Intended window | Place / present character | Purpose | Required outcome |
|---|---|---|---|---|
| C2-01 | Week 2, Saturday afternoon | Town square; Ananya, Meera, Devika | Open the shared-space thread | Participation style |
| C2-02 | Week 2 onward, any morning | Shetty home; Deepa | Planting, shade and family use | Practical need remembered |
| C2-03 | Week 2 onward, Monday / Friday evening; Wednesday only after Kabir's higher-priority household scene is complete | Shetty home; Kiran | Repair versus ongoing maintenance | Safe repair boundary |
| C2-04 | Week 2, Tuesday / Wednesday / Friday evening | Grandparents' home; Ajji | A small plant exchange, not a new job | Optional plant-sharing detail |
| C2-05 | Week 2 onward, Monday / Wednesday / Friday evening | Meera's home; Meera | Photographing use without turning people into props | Consent / observation choice |
| C2-06 | Week 2 onward, Tuesday / Thursday evening | Devika's home; Devika | Plain-language responsibilities and limits | Agreement approach |
| C2-07 | Week 3 onward, Saturday afternoon, after his first meeting | Shetty home; Kabir | His model town changes because he noticed a real place | Child-led callback |
| C2-08 | Week 3 onward, Monday / Thursday evening | Nayak home; Rohan | A second game-night plan and making room for different people | Friendship memory |
| C2-09 | Week 3, Monday / Wednesday / Thursday afternoon | Nayak home; Tara | Rehearsal communication and collaboration | Friendship memory |
| C2-10 | Week 3, Tuesday / Thursday afternoon or Saturday morning, after her existing arc | Shetty home; Isha | Testing her design at real size | Design reasoning memory |
| C2-11 | Week 3, Thursday evening | Devika's home; Devika | A resident challenges the draft arrangement | Disagreement remembered without hostility |
| C2-12 | Week 3, Saturday afternoon | Town square; available core residents | Trial arrangement and resident discussion | Trial result |
| C2-13 | Week 3, Saturday evening–Sunday evening | Existing locations; optional individual callbacks | Let the player revisit people and see independent progress | No mandatory exposition |
| C2-14 | Date-boundary transition after Sunday 28 June | No NPC event; conditional first-person narration and journal update | Quiet chapter close | Chapter completion |

### Additional mainline progression — consolidated windows

| Date / window | Mainline scene | Dramatic work |
|---|---|---|
| Mon 15 Jun, morning | C2-15 — The hour before the square fills | Candy observes one specific moment, then discusses its limits with Ajja at home during his morning routine. |
| Mon 15 Jun, evening | C2-29 — The edge of the shade | Candy notices a brief pause beneath the tree without turning it into another Ananya design conversation. |
| Tue 16 Jun, morning | C2-16 — The route people take | Basavaraj explains route choices according to the traveller's actual needs. |
| Tue 16 Jun, afternoon | C2-50 — The list Ajji already knows | Ajji shops at her established market time with Ramesh and Leela; Candy sees the family connections behind the routine. |
| Tue 16 Jun, evening | C2-56 — Ravi uncle remembers the house | Ravi's familiarity with the grandparents gives Candy a natural first reconnection with the provision store. |
| Wed 17 Jun, morning | C2-17 — A photograph can wait | Meera's first-meeting recovery or an established conversation frames photography and consent. |
| Wed 17 Jun, afternoon | C2-52 — The window table changes hands | Candy's first unhurried café visit establishes Nikhil's practical hospitality and the café's daily rhythm. |
| Wed 17 Jun, evening | C2-61 — The town between showers | Meera begins a separate personal monsoon photo essay; it does not depend on the shared-square photo record or a client. |
| Thu 18 Jun, morning | C2-51 — The sample in the daylight | Ananya continues her client work by testing how samples relate to a room's actual use. |
| Thu 18 Jun, afternoon | C2-49 — The page before the notice | Isha's design approach is introduced before the later notice test. |
| Thu 18 Jun, evening | C2-43 — What an agreement can actually promise | Devika's plain-language limits and a voluntary exception; no rota is assumed. |
| Fri 19 Jun, morning | C2-19 — The drawing from the entrance | Ananya presents two viable layout options and states her recommendation with its trade-off. |
| Fri 19 Jun, afternoon | C2-55 — The walk that can turn back early | Candy joins Ajja's established lake walk without turning it into a duty. |
| Fri 19 Jun, evening | C2-48 — The version she hasn't sent | Tara's rehearsal process begins with a focused request for useful feedback. |
| Sat 20 Jun, afternoon | C2-01 — A place people use differently | Existing opening anchor; preserve current route variants and presence rules. |
| Sat 20 Jun, evening | C2-58 — The invitation he keeps rewriting | Rohan's earlier choice about a future group invitation; sets up C2-26's later unhosted game. |

| Sun 21 Jun, morning | C2-45 — The time they can actually give | Kavitha and Sandeep explain their availability and create the written note later seen at the noticeboard. |
| Sun 21 Jun, afternoon | C2-54 — The last tray isn't the last batch | Kavya makes a small-batch decision based on the bakery's actual afternoon rhythm. |
| Sun 21 Jun, evening | C2-57 — A call that isn't a report | A mainline family conversation with Amma and Nandini, separate from optional call stages; no visit date is promised. |
| Mon 22 Jun, morning | C2-42 — The shade changes before the day does | Deepa's plant, shade and children's-use perspective; no gardening duty is created. |
| Mon 22 Jun, afternoon | C2-25 — The message for people who are busy | Noticeboard update includes Devika's revised wording and Kavitha/Sandeep's note; absence is not treated as consent. |
| Mon 22 Jun, evening | C2-44 — A professional answer has edges | Kiran explains what observation, report and professional inspection do—and do not—mean. |
| Tue 23 Jun, morning | C2-46 — A drawing that leaves room | Ananya compares two trade-offs without turning either drawing into a final answer. |
| Tue 23 Jun, afternoon | C2-23 — The rain changes the route | Candy-only weather observation; no technical diagnosis or repair emergency. |
| Tue 23 Jun, evening | C2-53 — The question that can wait until morning | Devika protects the quality of her work and her evening without becoming unavailable or dismissive. |
| Wed 24 Jun, morning | C2-59 — The work she hasn't agreed to | Meera decides whether to renegotiate or decline a changed freelance scope; separate from the neighbourhood photo record. |
| Wed 24 Jun, afternoon | C2-24 — The corner after school | Children, people carrying things and passers-by share the same space; no named NPC is forced into the encounter. |
| Wed 24 Jun, evening | C2-20 — The road in Kabir's model | Kabir tests his own design with questions from Kiran, who does not take over the project. |
| Wed 24 Jun, night | C2-62 — The house after the last light | Candy returns to his grandparents' home; a quiet family midpoint about belonging without turning the stay into a duty. |
| Thu 25 Jun, afternoon | C2-22 — A notice for someone arriving late | Isha tests whether a newcomer can understand the current state; Devika's wording boundary is integrated as a written note. |
| Thu 25 Jun, evening | C2-26 — A game without a host | Rohan's friendship develops through reciprocal, unstructured time. |
| Fri 26 Jun, morning | C2-47 — The photograph that stays in the folder | Meera chooses a truthful editorial selection without using an unconsented passer-by. |
| Fri 26 Jun, afternoon | C2-36 — The day before the trial | Candy approaches the trial as an ordinary user, not an organiser or assigned observer. |
| Fri 26 Jun, evening | C2-21 — The work that cannot be promised | Kiran separates an observation, a report and a professional inspection. |
| Sat 27 Jun, morning | C2-60 — A page that belongs to her | Isha returns to her own visual-communication coursework; distinct from the neighbourhood notice. |
| Sat 27 Jun, afternoon | C2-12 — A week on the ground | Existing trial anchor; retain all four participation outcomes. |
| Sat 27 Jun, evening | C2-37 — The hour after the first try | Tara and Candy discuss one modest observation after rehearsal and Tara's decision to stop revising alone. |
| Sun 28 Jun, morning | C2-28 — Quiet-view segment, or optional C2-41 — The road Kabir wants to keep | Green-path route may include Meera; Shetty-home alternative gives Deepa and Kabir a child-led household scene. Both complete within the morning period. |
| Sun 28 Jun, afternoon | C2-28 — Busy-view segment | Candy's independent square visit can run even if the morning segment was missed; a noticeboard note supplies a truthful recap. |
| Sun 28 Jun, evening | C2-32 — The hour when nobody stops | Ajja and Ajji share an ordinary quiet evening with Candy on the veranda. |
| After Sun 28 Jun | C2-14 — The square after the conversation | Existing date-boundary close; absorb only route-accurate reflection. |

**Optional alternate route:** C2-41 is a Sunday-morning Shetty-home scene with Deepa and Kabir. It is an alternative to the green-path morning segment of C2-28, not an extra mandatory stop. The Sunday-afternoon C2-28 segment remains independently available after either morning choice.

The scene map is a production sequence, not a rigid checklist. C2-13 remains optional; C2-04 remains an optional family beat, consistent with its current runtime status. The earlier C2-02, C2-03, C2-05, C2-06, C2-07, C2-08, C2-09, C2-10 and C2-11 source scenes are integrated into the longer mainline scenes listed below; do not schedule them separately. The 16 original expansion units plus C2-42 through C2-62 are mainline progression, with C2-61 included as a required screenplay scene whose runtime counterpart can be missed and recovered in Chapter Three; C2-41 remains an optional alternate to the C2-28 morning segment. C2-01 and C2-12 remain the shared-space anchors and C2-14 is the date-boundary transition. The cast in C2-01 and C2-12 must be assembled only from residents who are actually visible and available and whom Candy has already met. Never write a character into the scene just because the outline names them. If only one eligible neighbour is present, use that character as the lead and let the others' contributions arrive through a later, properly attributed update. If the player never visits the square, the residents still reach a modest arrangement; the observer closing must not invent Candy's attendance or knowledge.

---


## Mainline expansion draft — 27 December 2026

The 16 standalone schedule-aware mainline scene units (C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37) are now consolidated in Section 3A of this master screenplay. Their source/candidate notes remain in [`CHAPTER-2-MAINLINE-EXPANSION.md`](CHAPTER-2-MAINLINE-EXPANSION.md); use the master screenplay as the narrative authority. C2-18 is integrated into C2-22; C2-27, C2-30, C2-31, C2-33, C2-34, C2-35, C2-38 and C2-39 are integration notes folded into other scenes; C2-40 is an integration note for the existing C2-14 close. The intended chapter duration remains **5–6 hours of player-facing main authored story**; the current material is far below that target and does not verify it. C2-28 is drafted as separate morning and afternoon segments with a safe fallback if either is missed; runtime must implement separate triggers. No runtime scenes have been added; existing C2-01, C2-12 and C2-14 remain runtime authority.


## 3. Script

### C2-01 — A place people use differently

**Setting:** Saturday 20 June, afternoon, town square; main story anchor.  
**Potential participants:** Ananya, Meera and Devika, but include only those who are met, scheduled at the square and marked around. One available neighbour can carry the scene; do not fabricate the presence of the others. **Presence gating:** omit every line and exchange belonging to an absent resident. With one resident, retain only that resident's dialogue and the neutral first-person observations; do not leave another resident's reply in the scene or attribute an absent resident's view to the person present. With no eligible resident, use a Candy-only square visit and do not invent a conversation.  
**Entry:** The player has met at least one of the three neighbours and has reached the second chapter. Do not require completion of all three Chapter One routes.

The square is busier than it was the first time I came through. A child is trying to balance a paper cup on the low wall. Someone has left a folded newspaper on the bench. The noticeboard has two new sheets pinned over an older announcement, and one corner is lifting in the breeze.

Ananya is holding a sketchbook open against her forearm. If Meera is present, she is looking at the path through the viewfinder of her camera, though she has not taken a picture. If Devika is present, she has a thin folder tucked beneath one arm.

**ANANYA:** Before anyone says it, no, I have not designed a committee.

**DEVIKA:** You have drawn three versions of a bench.

**ANANYA:** That is not the same thing.

**MEERA:** One of the benches is in the middle of the walking line.

**ANANYA:** It is a sketch. The bench can move. The walking line is the part I am trying to understand.

Meera lowers the camera. She says people keep stopping near the tree because there is shade. Then someone comes through with a bicycle, and everyone shifts. It works, mostly. Until it rains.

**DEVIKA:** And the noticeboard has become a place where people leave instructions for one another. Some of them are suggestions. Some are being read as rules.

Ananya turns a page. The sketches are simple: a wider clear route, a shaded sitting area and a small place for notices. None of them solves everything.

**ANANYA:** The first version makes the path easier. The second gives people somewhere to sit. The third makes the information visible. I can combine them, but then the space gets crowded again.

**DEVIKA:** There is also the question of who maintains it. A drawing does not water a plant or replace a loose paving stone.

**MEERA:** And a photograph of a tidy square does not mean the people who use it want to be in the photograph.

Ananya notices me.

**ANANYA:** You have arrived at exactly the point where everyone has an opinion. Convenient.

**DEVIKA:** He is not required to have one.

**ANANYA:** I know. I am asking what he notices, not appointing him.

Before I answer, someone approaches the bench carrying a cloth bag. They look at the sketchbook and ask whether the bench is going to be moved permanently.

Ananya says the drawing is only a proposal. The residents are considering a temporary trial, and the bench can be moved back if the arrangement does not work. The person asks whether they need to attend a meeting to use the square.

**DEVIKA:** No. The square is still open. You can use it as you normally would. The trial is about noticing whether the arrangement works, not about asking permission to sit.

The person nods, but says they may not be around when the residents discuss it. They work different hours and often pass through quickly. They do not want their absence to be counted as agreement.

Devika says that is fair. The residents should make sure the notice explains what is temporary and how someone can raise a concern later. She does not promise a contact method that has not been decided.

The person thanks them and moves on. Ananya looks at the sketchbook again.

**ANANYA:** That's a useful question. I was thinking about where the bench should go. I wasn't thinking about how someone would know they can still use the square.

Meera says a photograph of the empty space will not explain that either. The notice and the layout need to make sense together. They pause, look at the seat and then choose the low wall instead. A few minutes later, another person sits on the bench and leaves enough room for someone to pass. Neither asks for the layout to change.

Ananya watches the two moments.

**ANANYA:** That's the part I can't draw. The same bench is useful to one person and not useful to another.

Meera says she could photograph the empty path, but she does not want to take a picture of people without asking. Devika says the noticeboard should explain what is being tried, but it should not sound as if residents have already agreed to a permanent arrangement.

**MEERA:** If I photograph the empty square, people might think nobody uses it. If I photograph people, I need to ask first. Neither picture tells the whole story.

**DEVIKA:** And if the notice says "keep the area clear", someone may read that as a rule about where they can sit. The wording has to be more specific.

Ananya taps the sketchbook.

**ANANYA:** I can make the route wider. I can move the bench. I can make a place for notices. I can't tell which one matters most without seeing how people use it.

She asks whether I have noticed anything since arriving in the neighbourhood. She is not asking for a design solution. She wants to know what I have seen from the perspective of someone who is still learning the place.

**PLAYER CHOICES:**

1. **Ask what people find inconvenient when they actually use the space.**  
   **ANANYA:** Good. We should start with the part that makes someone change direction, not the part that looks untidy in a sketch.  
   **DEVIKA:** I can write down the concerns without turning them into a decision yet.  
   If Meera is present, she says she can observe the path without photographing people. The group agrees to pay attention to a specific moment rather than count every passer-by.  
   **Outcome:** `c2-participation-listened`. Remember that Candy helped surface needs rather than choosing a design.

2. **Suggest trying one small change for a week before agreeing to anything permanent.**  
   **MEERA:** A before-and-after set might help, as long as we photograph the space and not people who have not agreed to be included.  
   **ANANYA:** A temporary layout. Chalk, a movable bench, nothing that needs a contractor. That I can work with.  
   **DEVIKA:** Then the notice must say it is temporary, and we must not describe the trial as approval.  
   **Outcome:** `c2-participation-trial`. Remember the reversible-trial approach.

3. **Say you are still getting used to the place and would rather hear what the residents decide.**  
   **DEVIKA:** That is a perfectly reasonable position. Being present does not make you responsible for every decision.  
   **ANANYA:** Fair. We will argue about the bench without you, then.  
   If Meera is present, she says she can still record what the empty space looks like, but she will not assume Candy wants to take part.  
   **Outcome:** `c2-participation-observed`. Remember that Candy chose not to take a role; do not penalise him.

The conversation continues for another minute, but it does not resolve itself. A woman asks whether the bench can stay where it is until the weekend. Ananya says yes. Devika writes down the question, but does not promise that the bench will stay there permanently. Meera takes a photograph of the empty stretch of path after everyone has moved aside.

The three women compare what they have noticed. Ananya talks about the physical route. Meera talks about what can be documented honestly. Devika talks about the difference between a suggestion and a rule. Their priorities overlap, but they are not identical.

If only one neighbour is available, the same core question is carried by that person. Ananya can explain the layout trade-off, Meera can explain the limits of a photograph, or Devika can explain why wording matters. The missing residents do not appear as voices from nowhere.

**Closing beat:** The neighbours continue talking to one another. Candy may stay or leave. The scene does not end with everyone turning to him for the answer.

As the conversation breaks up, the person with the cloth bag returns to the bench. They ask whether they can sit for a minute while they wait for someone. Ananya says of course. The person sits, and another resident passes along the route without needing to change direction. The trial is still only a sketch and a discussion, but the square remains available to people who were not part of the conversation.

If Candy is still nearby, the person may ask what he thinks of the arrangement. He can say he is still learning how the square is used, explain that the bench is temporary, or point to the residents who are making the decision. None of these answers changes the trial outcome. The important thing is that Candy does not pretend to know more than he does.

The person says they will see how it feels when the bench is moved. They do not promise to attend the next discussion or give a formal opinion. They simply return to their day.

**Continuity:** This scene establishes the player's participation style, not a final bench position. The trial remains reversible. No resident is assigned maintenance, photography or coordination duties by Candy's choice.



### C2-02 — What the shade is for

**Status:** Integrated into mainline C2-42. Do not schedule this short source scene separately.



**Setting:** A morning at the Shetty home.  
**Present:** Deepa.  
**Purpose:** Give Deepa a point of view that is not merely "mother who tends plants".

Deepa is moving two pots away from the edge of the veranda. One has a new shoot; the other has leaves with small rain marks. She has a school folder open on the table and a steel tumbler beside it.

**Deepa:** "The square gets a lot of sun after eleven. People think the tree is enough shade, but the bench is on the wrong side once the light moves."

She shifts a pot, checks the soil with one finger, and puts it back.

**Deepa:** "I do not want to turn the place into a garden that nobody can walk through. Plants need care, but people need room too. Kabir thinks every empty patch is somewhere he can build something."

She smiles at that, then looks at the school folder.

**Deepa:** "At school, we have been discussing how children use shared spaces. Adults often decide what a space is for before asking the children who actually spend time there."

**Choices:**

1. Ask whether she has a plant that would tolerate the square's changing light.  
   She names a hardy option but says the residents should first decide who can realistically water it. Outcome: `c2-deepa-light`.

2. Ask what Kabir and the other children do when they are there.  
   She describes how they use the open patch to invent games, and how a clear path matters when someone is carrying a bag or walking slowly. Outcome: `c2-deepa-children`.

3. Say the space probably needs fewer things rather than more.  
   Deepa agrees that a useful empty area is still a design decision. Outcome: `c2-deepa-space`.

She returns to the school folder. The conversation ends because she has work to finish, not because Candy has exhausted her story.

### C2-03 — A repair is not a rota

**Status:** Integrated into mainline C2-44. Do not schedule this short source scene separately.



**Setting:** A weekday evening at the Shetty home.  
**Present:** Kiran.  
**Purpose:** Use Kiran's professional knowledge without making him an on-demand repair service.

Kiran has a folded site plan on the table. It is not a plan of the square; it is work he has brought home and is checking before sending it to a client.

**Kiran:** "I heard they are discussing the paving near the tree. There is one stone that has started rocking. That is a repair. The rest is a question of how people use the path."

He points to a rough note he has made.

**Kiran:** "I can tell you whether something looks unsafe. I cannot tell the residents what they should want the place to look like. And I am not going to promise a repair before someone checks what is underneath."

**Choices:**

1. Ask what can be checked safely before a contractor is called.  
   Kiran explains the difference between a loose surface stone and a problem below it. Outcome: `c2-kiran-safety`.

2. Ask whether he has time to look at it himself.  
   He says he can inspect the area when he is already passing, but he will not turn a neighbourly favour into an informal professional commitment. Outcome: `c2-kiran-boundary`.

3. Tell him the residents should decide the layout before anyone starts work.  
   He agrees: "Otherwise somebody pays to move a bench twice." Outcome: `c2-kiran-sequence`.

He folds the work plan again. A message arrives from a client. He checks it, sighs softly and returns to his own evening.

### C2-04 — A few cuttings, no committee

**Window:** Week 2, Tuesday / Wednesday / Friday evening; optional family beat.  
**Location:** Grandparents' home, veranda.  
**Present:** Ajji; Ajja may be nearby but is not required.  
**Purpose:** Give Ajji a personal gardening moment that touches the shared-space thread without making her its organiser.

Ajji has put three small cuttings on the veranda table. One is in a glass of water. Another has been wrapped in a damp cloth. The third is already in a small pot with fresh soil. She is checking the leaves before she decides where each one should go.

**AJJI:** This one is doing well. The other one needs another day.

She asks whether Candy wants a cutting. She says it is easy enough to grow, but he should take it only if he actually wants to look after it. She does not want to give him a plant that becomes another thing he feels he has to do.

**CANDY:** Do you give them to people often?

**AJJI:** When I have enough. I don't cut a plant just because someone asks once.

She explains that she likes seeing a plant settle into a new pot. She also likes knowing where it is. If someone takes a cutting, she may ask how it is doing later, but she does not expect to visit their room and inspect it.

The conversation turns to the square. Ajji has heard that people are discussing the shade and the bench. She says plants might make one corner pleasant, but they can also take up space and need water. A plant that looks good on the day it is placed may not survive the next week if nobody knows who is responsible for it.

**AJJI:** I can look after the plants here because I know where they are. I can move them when the light changes. The square is different.

She says she would be happy to offer a small cutting if the residents chose a suitable place and someone genuinely wanted to care for it. She will not promise to water it every day, and she will not bring several pots just to make the square look finished.

**FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT**

- **Ask which cutting she would recommend.**  
  She points to the one with the strongest roots. She explains how much light it needs and says it should be allowed to settle before being moved again. She offers it to Candy if he wants it.
- **Ask whether she would give one to the square.**  
  **AJJI:** Maybe one. If there is a place for it and someone has actually agreed to look after it. Not because an empty corner makes people uncomfortable.
- **Ask whether the square needs more plants at all.**  
  **AJJI:** It may need shade. That doesn't mean it needs a garden. The tree is already doing something useful.
- **Say you don't know if you can look after a plant.**  
  **AJJI:** Then don't take one. You can enjoy looking at mine without owning one.

If Candy accepts a cutting, Ajji wraps the roots carefully and tells him where to place it for the first few days. She does not assign a daily watering schedule; she gives only the basic care information and says he can ask if he is unsure. If he declines, she puts the cutting back in its pot without disappointment.

Ajja passes through and asks whether the plants are being given away again. Ajji says only one, and only if Candy wants it. Ajja says he once took a cutting and forgot to water it. Ajji replies that she remembers, which is why she has not offered him another.

They laugh. The exchange is not a family lecture. It is a small household moment that lets Ajji share something she enjoys without turning it into a responsibility for anyone else.

She returns the remaining cuttings to their usual place. The square's layout remains undecided. Ajji has not joined a committee, promised maintenance or made herself responsible for public planting.

**Continuity and consequence:** If Candy accepts the cutting, it is a personal household detail, not a daily-care task or a public-square plant flag. Ajji's possible offer to the square requires a separate explicit resident decision. Do not treat her as the square's gardener or coordinator.


### C2-05 — The frame without the faces

**Status:** Integrated into mainline C2-17. Do not schedule this short source scene separately.



**Setting:** Meera's home, evening.  
**Present:** Meera.  
**Purpose:** Advance her existing photo essay through a real editorial decision.

Meera has three prints clipped to a board. The first shows the path after rain. The second catches the water channel beneath the footbridge. The third shows the square from the edge of the tree's shade.

**Meera:** "The client wants a sequence that tells people what the town feels like. I keep thinking that the place is not one mood. It changes depending on who is using it and what time they pass through."

She points to the third print.

**Meera:** "I took this after everyone had left. It is quieter, but it is not empty. You can tell where people were sitting. I like that."

**Choices:**

1. Say the empty frame tells a story without asking anyone to perform for the camera.  
   Meera agrees, while noting that she still wants some human presence in the essay if people consent. Outcome: `c2-meera-observation`.

2. Suggest she ask a few regular users whether they would like to be included.  
   She says she can explain the project and let them decide without pressure. Outcome: `c2-meera-consent`.

3. Ask whether the client is giving her enough room to make the work she wants.  
   She says the brief is a negotiation, not a command; she is learning which compromises improve the work and which make it dishonest. Outcome: `c2-meera-authorship`.

She clips the prints back together and checks the light. She has another location to visit.

### C2-06 — What the paper can promise

**Status:** Integrated into mainline C2-43. Do not schedule this short source scene separately.



**Setting:** Devika's home or another valid scheduled meeting place; early evening.  
**Present:** Devika.  
**Purpose:** Continue the shared-space discussion without repeating her existing Chapter One legal arc.

Devika has a draft on her tablet. It is shorter than the first version, with three headings: access, upkeep and decisions.

**Devika:** "I have tried to keep the document to things residents can actually agree to. It does not decide who is allowed to sit on a bench. It says how a maintenance request gets raised, who checks it, and when the residents discuss it."

She scrolls down.

**Devika:** "There is a sentence about contributions. I am not comfortable with wording that makes a voluntary arrangement sound compulsory. If people agree to share a small cost, the agreement should say what happens when someone cannot contribute that month."

**Choices:**

1. Ask her to keep the exception visible rather than hiding it in a footnote.  
   She says the wording should be understandable before anyone signs. Outcome: `c2-devika-clear`.

2. Suggest that the residents agree on responsibilities first and money later.  
   She says that may prevent a small maintenance discussion from becoming a dispute about amounts. Outcome: `c2-devika-sequence`.

3. Say the document should be short enough that people will actually read it.  
   She replies that brevity is useful only if it does not conceal a real obligation. Outcome: `c2-devika-plain`.

**Boundary:** If Candy asks her to decide what is fairest, she declines. She can explain options; the residents must own the decision.

### C2-07 — A bridge with a different idea

**Status:** Integrated into mainline C2-20. Do not schedule this short source scene separately.



**Setting:** Shetty home, weekend afternoon.  
**Present:** Kabir.  
**Purpose:** Let Kabir's model town grow in a child-led way.

Kabir has added a little paper bench beside the cardboard road. The bridge has been moved, and the waterway now bends around a small block he calls the "bus stop hill".

**Kabir:** "The old bridge was too close to the road. The bus would crash into it."

He looks at the model, then at me.

**Kabir:** "I made the road wider. But now the tree has no place."

He is not upset. He is deciding whether the tree should move or whether the road should change again.

**Choices:**

1. Ask him which part he wants to keep most.  
   He chooses the tree and starts moving the road. Outcome: `c2-kabir-priority`.

2. Ask him whether the bus needs to go through the town or stop there.  
   He decides it needs a stop, then adds a tiny waiting area. Outcome: `c2-kabir-bus`.

3. Tell him it is his town, so he gets to change the plan.  
   He says, "I know," then moves the bridge anyway. Outcome: `c2-kabir-own-town`.

The model is still unfinished when the scene ends. That is fine. Kabir has not been assigned a lesson or a deadline by the script.

### C2-08 — A second game night

**Status:** Integrated into mainline C2-26. Do not schedule this short source scene separately.



**Setting:** Nayak home, evening.  
**Present:** Rohan.  
**Purpose:** Let Rohan's friendship develop through reciprocity, not instant closeness.

Rohan is checking a list on his phone. There are more names than the number of controllers.

**Rohan:** "Last time I thought everyone would just rotate. Then two people arrived late, one person did not want to play the competitive game, and I spent half the evening trying to make the schedule fair."

He puts the phone down.

**Rohan:** "I want to do it again. Just not like I am running a small tournament."

**Choices:**

1. Suggest having one game that people can join or leave without disrupting the group.  
   Rohan likes the idea because it removes the pressure to stay for every round. Outcome: `c2-rohan-open-game`.

2. Ask him what he actually wants to play.  
   He admits he misses playing something slowly with people who do not treat every match like a final. Outcome: `c2-rohan-own-fun`.

3. Offer to bring a game you both can play while others arrive.  
   He accepts, but says the evening should still work if Candy cannot make it. Outcome: `c2-rohan-reciprocal`.

He gets a message from a college friend and starts replying. The conversation has reached a natural stopping point.

### C2-09 — The message after rehearsal

**Status:** Integrated into mainline C2-37. Do not schedule this short source scene separately.



**Setting:** Nayak home, a scheduled period when Tara is available.  
**Present:** Tara.  
**Purpose:** Continue the music-group arc through communication and collaboration.

Tara has a rehearsal recording open. She plays a short section, stops it, and listens again.

**Tara:** "I changed the transition after rehearsal. I thought everyone understood what I meant, but apparently I explained it in the least useful way possible."

She rolls her eyes at herself.

**Tara:** "One person followed the old arrangement, another tried the new one, and I got annoyed because they were not doing the same thing. Which is, technically, my fault."

**Choices:**

1. Ask what she wants the transition to sound like before discussing the instructions.  
   She describes the intended change and says she will send a clear reference recording. Outcome: `c2-tara-intention`.

2. Suggest she send the revised arrangement with one specific note about the change.  
   She agrees that a clear message is better than a long explanation in the rehearsal room. Outcome: `c2-tara-communication`.

3. Tell her it is good that she noticed her own part in the confusion.  
   She says she can own a mistake without pretending the whole rehearsal was a disaster. Outcome: `c2-tara-accountability`.

Tara sends the message while the conversation is still fresh. She does not wait for Candy to approve it.

### C2-10 — Print it at the size people will read

**Status:** Integrated into mainline C2-22. Do not schedule this short source scene separately.



**Setting:** Shetty home, a scheduled period when Isha is available.  
**Present:** Isha.  
**Purpose:** Carry the visual-communication arc from phone preview to real use.

Isha has a printout on the table. She stands several steps away, then comes closer and marks one line with a pencil.

**Isha:** "The layout looked balanced on my laptop. Printed, the date is too small. I kept protecting the illustration because it looked good, but the information is what people came for."

She turns the page around.

**Isha:** "I am going to test it with someone who has not seen the brief. If they cannot find the time and place quickly, I have not finished."

**Choices:**

1. Read it once from a distance and say what catches your eye first.  
   Isha notes the result and decides whether it matches the hierarchy she intended. Outcome: `c2-isha-distance-test`.

2. Ask her to explain which information must be found fastest.  
   She names the event, date and location, then revises the order herself. Outcome: `c2-isha-hierarchy`.

3. Tell her the illustration can stay if the layout gives the information room.  
   She agrees that the image is not the enemy; the problem is the space she gave it. Outcome: `c2-isha-balance`.

She saves a new version with a different filename. The earlier draft remains in the folder; she does not pretend it never existed.

### C2-11 — Someone wants an exception

**Status:** Integrated into mainline C2-43. Do not schedule this short source scene separately.



**Setting:** Thursday evening at Devika's home, subject to the live resident schedule.  
**Present:** Devika.  
**Purpose:** Let a reasonable disagreement test the draft arrangement.

The exception question is a second part of the same evolving discussion, not a new meeting that requires the player to have left and returned. Devika keeps the note aside until the basic agreement wording is in place; the runtime may therefore offer this follow-up immediately after C2-06 if the player first reaches that scene in Week Three. Her dialogue makes that continuity explicit.

A resident has asked whether the shared-space rota can include an exception for weeks when a household is away. Another thinks that will make the rota impossible to manage.

Devika separates the question of a voluntary rota from the question of responsibility for essential maintenance. "An exception is not a loophole if the arrangement was never compulsory. But the residents should be clear about what still needs doing."

**Choices:**

1. Ask what must happen even when a household is away.  
   Outcome: `c2-exception-essential`.

2. Suggest a rota that names tasks, not people, so residents can swap when needed.  
   Outcome: `c2-exception-swap`.

3. Say the arrangement should remain voluntary and small.  
   Outcome: `c2-exception-voluntary`.

No one wins an argument. The draft changes because a real concern was raised.

### C2-12 — A week on the ground

**Setting:** Saturday 27 June, afternoon, town square; main story anchor.  
**Present:** Only residents who are actually scheduled, around and already met; do not force the whole cast into one scene. The event lead must be selected from the available CharacterKeys, and optional dialogue fragments must be omitted when that character is absent. **Presence gating:** include only dialogue spoken by characters actually in the scene. If one resident is available, that resident carries the observations and Candy's exchange; omit all two-person and group exchanges requiring absent residents. If none is available, use the Candy-only trial observation and do not invent a resident decision in his presence.  
**Purpose:** Pay off the shared-space thread through a reversible trial, with enough room for ordinary use and disagreement.

The bench has been moved a little. A clear strip of path is marked with temporary chalk. The noticeboard has one clean sheet with three headings. Nothing is fixed permanently.

The square does not look like an event venue. There is no stage, no line of chairs facing a speaker and no one checking names at the entrance. People arrive when they are free. A person stops to read the notice, another walks straight through, and someone sits on the low wall before deciding to leave.

Ananya checks the distance between the bench and the path. Kiran's earlier safety note has been passed on only if Candy or the residents actually shared it; otherwise someone else has arranged the appropriate follow-up. Meera compares the empty-space photographs from the previous week. Devika has the short draft ready, but she does not read it aloud unless people ask.

**ANANYA:** It looks less finished than the sketch.

**MEERA:** It looks more like somewhere people are using.

**DEVIKA:** Those are not mutually exclusive.

A resident asks whether the bench can stay where it is. Another says the path is clearer. Someone else points out that the noticeboard still needs a cover when the rain comes sideways. The comments do not arrive as a single list. They come in the middle of ordinary conversations.

When two or more of the three core residents have already been met and are scheduled at the square, the trial includes their own exchange rather than making Candy the only person they address. Ananya checks the physical layout with Meera, who tests the walking line against what she observes; Devika keeps the temporary notice distinct from a binding agreement; Meera and Devika agree that photographs can document a trial but cannot imply resident approval. Each exchange is omitted when either participant has not been introduced. The single-resident versions remain self-contained.

A person carrying a bag approaches while someone is sitting on the bench. They slow down, wait for the seated person to move their bag, then pass. The route is usable, but it is not as effortless as it looked when the bench was empty.

Ananya notices the pause. She does not immediately move the bench.

**ANANYA:** That's the moment we need to understand. The path isn't blocked. But the person had to wait.

Meera says she could record the empty route again, but that would not show the interaction. She does not take a picture of the people without asking. Devika says the observation can be written down without identifying anyone.

A child crosses the open patch on a small bicycle. The child turns near the tree, then rides towards the lane. The bench does not interfere with that movement. Someone else sits down after the child has left.

The trial has shown that the same arrangement can work differently depending on what people are doing. It has not shown that the bench must stay or move. The residents have a clearer question now: can the approach remain comfortable when the bench is occupied, and can the shaded seat still be useful if it moves a little?

**PLAYER CHOICES:**

1. **Support keeping the clear path as the first priority.**  
   Ananya agrees that the route should remain the easiest part of the layout to understand. Meera says the shaded seat can be tested without narrowing the path. Devika says the note should describe the temporary arrangement without calling it final.  
   **Outcome:** `c2-trial-clear-path`.

2. **Support keeping a shaded sitting place, with the path marked clearly around it.**  
   Meera says a place to sit matters, especially for someone who needs to pause. Ananya agrees, but asks that the approach be tested while the bench is occupied. Devika says the route must remain clear in the wording as well as on the ground.  
   **Outcome:** `c2-trial-shade`.

3. **Suggest that the residents try both layouts on different days before deciding.**  
   Ananya says that is possible if the changes remain small and easy to reverse. Meera says the photographs should record the layout and conditions, not be treated as evidence that everyone agrees. Devika says the review date must be chosen by the residents rather than filled in to make the notice look complete.  
   **Outcome:** `c2-trial-compare`.

4. **Stay out of the decision and help only if someone asks.**  
   The residents make the decision themselves. Candy can help with one small task if a resident asks, or simply use the square as usual. Nobody interprets his distance as disinterest.  
   **Outcome:** `c2-trial-observer`.

The selected outcome changes what the residents keep for the next part of the trial, but it does not end the discussion. The arrangement remains temporary. A small adjustment is made only if it follows from the selected approach; no contractor is called and no permanent furniture is ordered.

The trial is not a grand success montage. One person moves the bench back slightly. A child uses the open space to turn around on a small bicycle. Someone asks where the spare chalk went. The arrangement is useful because it can still change.



A resident who has not been part of the earlier conversations reads the notice and asks whether the bench is staying in this position. Devika explains that it is temporary and that the residents are still comparing how the route feels when the bench is occupied. The resident asks whether the marked route means people cannot stop beside the seat.

**DEVIKA:** No. It means the path should remain passable. People can pause beside the bench as long as they are not blocking someone who needs to get through.

Ananya adds that the trial is meant to reveal whether the current position makes that easy. The resident says they understand and sits down for a moment. Another person passes, slows slightly and continues. The interaction is not a perfect test, but it gives the residents another ordinary use to consider.

Meera does not photograph the exchange. She notes the time and the layout in her notebook. She says she can record the physical arrangement without making the people in the scene part of a public image.

The resident asks whether there will be another discussion. Devika says the residents may review the observations, but no date has been set. The person says they may not be able to attend, then adds that they would still like to know what changes.

**DEVIKA:** We should make sure the notice stays readable. People shouldn't have to be in the room to understand what is happening.

Ananya agrees. The trial has to be understandable to someone who arrives halfway through it. That does not mean every decision can be explained in one sentence; it means the current status should be clear.

The resident thanks them and leaves. The conversation returns to the trial, but the point has changed slightly. The layout is not only being tested by the people who planned it. It is being used by people who may never speak at a meeting.



As the afternoon thins out, people leave when they need to. The scene does not hold everyone for a formal closing or imply that attendance is a measure of support. If Ananya and Devika are both present, Ananya folds the sketchbook and says, "I thought more people would stay until the end." Devika answers, "They had other things to do." If Meera is also present, she puts the camera away and adds, "People came when they could. Some stayed for a few minutes; others left before the discussion finished. That's useful information too." If only one or two residents are available, retain only the dialogue supported by those present; never force the full trio into the scene.

Ananya admits she had imagined a clearer ending. Devika points out that the arrangement was meant to be tested, not performed. Meera says a place can be used by people who never meet each other. The residents do not treat the people who left early as uninterested, and they do not treat the people who stayed as having more authority. The trial has produced observations, not a vote.

If Candy asks whether they should repeat the trial, Ananya says perhaps in a smaller way, but only if there is a question worth testing. If he asks what they learned, Devika says they learned that people use the space at different times and that no single arrangement answers every need. If he says he expected more people to stay, Meera says she did too at first, then noticed how many people came and went without needing the whole group to be there.

They agree that the next step does not need to be another gathering. The residents can let the arrangement settle and respond if something practical changes. Nobody is appointed to manage it. The square returns to its ordinary rhythm, with each person continuing their separate plans.

**Continuity:** The four trial outcomes remain distinct. The trial does not create a permanent bench position, maintenance rota, committee, recurring event or volunteer duty. Attendance is not treated as consent. The scene can run with one eligible resident or no named resident; the latter becomes a Candy-only use of the square with no invented dialogue.



### C2-13 — What people did while you were elsewhere

**Setting:** Optional short callbacks at each character's normal location, from Saturday evening after the shared-space trial window through Sunday evening.  
**Purpose:** Show independent progress without forcing a full ensemble recap.

- **Ananya:** Her revised sketch can be reflected in C2-12 if she is actually scheduled and around for the trial. Do not force a separate C2-13 appearance when her Sunday schedule has her busy at home.
- **Meera:** She has chosen a sequence for the photo essay. If consent was discussed, the scene reflects the specific approach; if not, she still makes her own decision and does not invent Candy's involvement.
- **Devika:** She has shortened the agreement and made the voluntary nature of the rota clearer. If Candy pressured her to decide for the residents, she calmly repeats that the decision belongs to them.
- **Kiran:** His safety note is carried only if the relevant inspection or resident-sharing flag exists. He is not scheduled in the C2-13 callback window, so do not claim a repair or force an appearance.
- **Deepa:** She has identified which plants can tolerate the space, but only offers them if residents have agreed who will care for them.
- **Isha:** Her print-size test is handled by C2-10 and its conditional callback into the trial. Do not force her into C2-13 when she is not scheduled there.
- **Kabir:** His model town has gained another feature. It may not be the one Candy suggested.
- **Rohan:** He has sent a simple invitation for the next game night. The gathering can happen without Candy.
- **Tara:** Her group has tried the revised transition. The rehearsal may still be imperfect; the improvement is that everyone now understands the change.
- **Ajja and Ajji:** Their existing arcs continue. Use only callbacks supported by their saved flags.
- **Lakshmi and Nandini:** Their scheduled family calls continue unchanged.

These are not ten mandatory conversations. The callback window is spread from Saturday evening through Sunday evening because the authored schedules do not place the whole cast together on Sunday morning/afternoon. The runtime surfaces only a character who is scheduled around at the chosen location and period, has already met Candy, and has no higher-priority unfinished arc at that window. Earlier personal arcs and household scenes take precedence. Do not attribute a private conversation to someone who was not told about it. Ananya, Kiran and Isha are not forced into an unavailable slot; their progress remains in the shared-space trial, their existing arcs, and Isha's print-test scene as applicable. Ajja/Ajji's arcs and Lakshmi/Nandini's family calls continue unchanged. The date-boundary close is independent of NPC availability.

### C2-14 — The square after the conversation

**Trigger:** When the world advances beyond Sunday 28 June 2026. This is a chapter transition, not an NPC event; do not reserve a character schedule slot or interrupt an existing arc.

**If the player completed C2-12:**

The next time I pass the square, I notice the bench has shifted a little. The noticeboard has a fresh sheet, though one corner is already curling. The path is easier to pass along. It is not a finished design. It is a trial that people are still learning how to use.

I remember the chalk line, the different reasons people gave for wanting the space kept clear, and the way the conversation continued after I left. The residents did not need me to settle it. They needed a chance to try something and decide what to change.

**If the player did not complete C2-12:**

I wasn't there for the trial itself. The square is still there, and the people who use it have made a few small adjustments. I do not know every discussion that led to them. I only notice that the place looks a little different the next time I pass through.

**Shared closing narration:**

I know which part of the shade moves first in the evening. I have seen people disagree about a small place and still come back to it the next week. Add Meera's photography reflection only when a supporting consent or photo-sequence flag exists; add Devika's reflection only when her boundary or agreement flags exist; and add Ananya's design reflection only when a supporting arc flag exists. Meeting a resident alone is not enough to claim a meaningful callback. Never include a named reflection for someone Candy has not met.

A place does not become familiar all at once. Sometimes it happens because you see the same people disagree, then see them come back the next week and try again.

**Chapter completion flag:** `chapter-two-complete`.  
**No forced relationship outcome.** The chapter closes with familiarity and continuity, not a universal friendship milestone.

---

## 3A. Mainline expansion scenes — consolidated first draft

The scenes below are now part of the Chapter Two master screenplay. Their playable order is governed by the chronological map in Section 2, not by their numeric IDs or the order of the original candidate drafts. They are screenplay-only and are not runtime triggers yet. Each scene must run once at its authored window, with safe recovery for missed introductions and no invented co-presence.

## C2-15 — The hour before the square fills

**Provisional window:** Monday 15 June, morning.  
**Location:** Grandparents' home, with Candy's short walk through the nearby lane as the observation.  
**Cast:** Ajja; Candy.  
**Mainline role:** Give Candy a first observation of the square and let Ajja respond from his actual morning routine without pretending he witnessed the same moment. The scene establishes that familiarity is not the same as knowing every person's experience, and gives Candy a choice about how he handles an incomplete observation.

I leave the house after breakfast, when the lane has started to wake properly but the heat has not settled over it yet. A scooter passes the gate. Somewhere behind one of the compound walls, a pressure cooker releases a short hiss. The square is quiet enough that I can hear the leaves moving above the bench.

The bench is mostly in shade. From where I stand, the path beside it looks wide enough for someone to pass without slowing down. The open patch near the low wall is empty. A paper cup has been left near the base of the tree, and a thin line of water from somebody's watering can darkens the edge of the paving.

I sit for a minute, not because I need the bench but because I want to see what the place looks like when nobody is using it. It is easy to understand why someone would choose this spot. The shade reaches the seat before it reaches the path. From here, you can see the lane without sitting directly in it.

A little later, a woman comes through carrying two full shopping bags. A cyclist has stopped near the bend to check his phone. Neither seems to notice the other at first. The woman slows, shifts one bag to her other hand and takes the narrow strip beside the bench. The bag brushes the edge. She turns her shoulder slightly, gets through, and continues towards the lane.

Nothing dramatic happens. Nobody argues. The cyclist moves on a moment later. The square becomes quiet again.

I stay a little longer. A man comes from the lane and sits on the bench. He leaves enough room for someone to pass, but his bag rests near the edge. A woman approaches from the other side carrying a folded umbrella. She slows, waits until he lifts the bag onto his lap, then walks through without changing direction. Neither speaks. The man returns to looking at his phone.

A few minutes later, a child runs across the open patch and stops near the tree. The child looks back towards the lane, then moves on when someone calls from beyond the gate. The bench has not moved. The same path has felt narrow to one person, comfortable to another and irrelevant to someone who only crossed the open patch.

I cannot tell whether the woman with the shopping bags found the detour irritating, whether she takes that route every day, or whether the cyclist happened to stop in an awkward place. I do not know if the bench made the path difficult or if the timing did. I also cannot say that the bench always blocks the route; I have just watched two people use the same space in different ways. By the time I leave, the paper cup is still there and the shade has moved a little.

At home, Ajja is in his usual chair with the newspaper open. His reading glasses sit low on his nose. He has not been to the square this morning; he is keeping an eye on the lane from the veranda between pages.

He folds the paper when I mention what I saw.

**AJJA:** You saw one person having to change direction?

I say yes. I describe the shopping bags, the cyclist and the narrow space beside the bench. I tell him the path looked wide when I first arrived.

**AJJA:** And then it wasn't wide enough for the two of them at the same time.

He says it back slowly, not as a correction but to make sure he has understood. He asks whether the woman had to stop completely.

I say she slowed down, moved a bag and went around.

**AJJA:** All right. That is more useful than saying she couldn't pass. She did pass. She also had to adjust.

He asks if I think the bench should move.

I look through the open doorway towards the lane. I have not thought far enough ahead to know.

**AJJA:** I use it sometimes after my walk. I like being able to sit where I can see the lane. But I don't want my morning convenience to become everybody else's rule.

He says that he usually sees the square before it fills. He goes out when the air is cooler and returns before the school traffic becomes busy. The people who use the square later may have a different experience. He does not want to speak for them, and he does not want me to turn one observation into a verdict.

**AJJA:** If you had seen the same thing three mornings in a row, that would be three observations. Still not a final answer, but at least you would know it wasn't only one awkward moment.

He taps the folded newspaper against his knee.

**AJJA:** People are very good at remembering the moment that proves what they already like.

I ask whether he does that too.

**AJJA:** Of course. I like that bench. If I see somebody sitting comfortably on it, I remember that. If somebody has to move around it, I might decide they were in a hurry. That is why I should be careful when I talk about it.

There is no grand confession in the way he says it. He is still going to use the bench. He is also willing to admit that his routine only tells him one part of the story.

He asks whether I remember the square from my earlier visits. I remember the tree and the bench, but not much else. When I was younger, he used to take me around the neighbourhood and point out places before I could get bored. The visits were short. There was always another thing to see before we went home.

**AJJA:** I probably showed you the same route every time.

I say I remember him pointing out the lake.

**AJJA:** The lake was easy. You liked watching the birds. The square was mostly a place we passed on the way there.

He smiles at the memory, then looks back at the newspaper.

**AJJA:** You were here for a few days at a time. I showed you what I knew. You didn't have to learn how people used the place when you weren't here.

The longer stay changes that. It does not mean Candy has become a local authority. It means he has time to notice that the same place can belong to different routines, none of which are visible all at once.

Ajja asks what I saw. I tell him about the woman who had to turn sideways when the cyclist stopped near the bend, and the man who moved his bag so she could pass. I say I do not know whether it happens often or what either person thought.

**AJJA:** That's enough to start. You can describe what happened without deciding whether it proves the bench is wrong.

I ask whether he would miss the bench if it moved. He says he would, a little. He likes the shade there after his walk, but he could find another place to sit. The low wall is too exposed in the afternoon; there is another shaded stretch near the lake. He has a preference, not a demand.

**CANDY:** Would you want the residents to check the same spot at a busier hour?

**AJJA:** Yes. We shouldn't decide from the quiet hour alone. But I won't turn my walk into an inspection. If I happen to pass later, I may notice something. Someone who uses the square at that hour may have a better view than I do.

He says the two accounts can both be true. The man could sit comfortably, and the woman could still have to change direction when the path narrowed. One awkward moment does not prove the whole arrangement has failed; one comfortable moment does not prove it works for everyone.

I ask whether he would move the bench if he were deciding alone.

**AJJA:** If I decided alone, I would put it where I like it. That's exactly why I shouldn't decide alone.

He says that if a resident asks, he will describe his own use of the bench rather than claiming to speak for everyone. The residents can listen to different accounts without making one cancel the other. I tell him I am not sure I have enough experience to offer an opinion yet.

**AJJA:** That's all right. You can live here without becoming the person who has an answer for every corner.

He asks whether I want to join him on another lake walk. He usually goes Monday, Wednesday, Friday and Sunday afternoons, but he will not wait at the door if I have other plans.

**AJJA:** We can walk without discussing the square, you know.

I say that sounds possible.

**AJJA:** Good. I was beginning to think every conversation this week would be about that bench.

He returns to his paper. I leave him to it and step into the veranda. The lane has grown louder. A delivery scooter pauses outside a gate; somebody calls from one house to another. The square is no longer visible from here, but I can still picture the woman adjusting her bags to get past the cyclist.

The observation remains small. It has not become a complaint, a measurement or a decision. It gives the residents a reason to look again, and gives me a first glimpse of how differently a familiar place can be experienced.


**Continuity and consequence:** Preserve the chosen response as a light narrative callback, not a gate on later scenes. Ajja's stated preference for the bench remains true regardless of Candy's choice. No branch should imply that Ajja witnessed the morning incident or that he has agreed to inspect the square. His optional lake walk is an invitation, not a mandatory follow-up.

---

## C2-29 — The edge of the shade

**Provisional window:** Monday 15 June, evening.  
**Location:** Town square, from the tree side.  
**Cast:** Candy; no named resident is required.  
**Mainline role:** Notice that people sometimes pause without using the bench. Keep this distinct from the route-width and time-of-day comparisons.

The sun is lower now. The shade has moved away from most of the bench and fallen across a strip of paving near the tree. The air is cooler, though the stone still holds some of the day's warmth.

A person stands beneath the tree to finish a phone call, then moves on. Someone else pauses to adjust a bag before continuing along the path. Neither uses the bench. They are not staying long enough to need a seat; they only need somewhere to stop for a moment without standing in the middle of the route.

The person with the bag looks towards the bench, then chooses the strip of shade beside the tree. They set the bag down long enough to loosen the strap and check that nothing inside has shifted. A second person approaches from the lane and slows, unsure whether the first person is waiting or simply passing through.

**PASSER-BY:** Are you using this bit?

The first person shakes their head and lifts the bag again. They say they are only waiting for a call. The second person nods and stands near the low wall, leaving enough room between them for someone else to pass. Neither asks for the bench to be moved or for another place to be added. They use the space for a minute, then continue in different directions.

I notice how little has to happen for the edge of the square to become useful. The bench is still available, but it is not the answer to every pause. The tree gives someone a place to stand out of the way; the low wall gives another person somewhere to lean. The path remains open because neither person has to occupy its centre.

I had been thinking of the bench as the obvious place to pause. The people beneath the tree make me reconsider that. A little shade, a view of the road or a moment to wait for someone can be enough. A person does not always need a seat.

I stand near the tree and look towards the entrance. The bench is visible, but the path feels narrower because the tree and the seat line up. I move a little to the side. The route opens. From that position, the shaded strip is still available without making the walking line feel like a place where people have to queue.

The person who stopped beneath the tree has already moved on. The square has not been rearranged, but I have noticed a use that would be easy to miss if I only looked at the furniture.

I think about how a drawing might show a bench, a path and a tree as separate objects. It might not show the person who stops for twenty seconds, or the person who waits for someone without wanting to sit. Those moments are not dramatic enough to become a formal activity, but they are still part of how a public place works.

I remain beneath the tree for another minute. The shade moves slowly across the paving. The open edge is useful without another seat being placed there: someone can wait for a call, adjust a bag or lean against the low wall without standing in the walking line.

I consider whether the bench could move slightly. It might make the tree-side space feel less crowded, but it could also change how much shade reaches the seat. I do not know which trade-off would matter more at another hour. The square is too small to accommodate every use perfectly, but that does not mean every open patch needs a fixed purpose.

A person approaches the bench, looks at it, then chooses the low wall instead. The bench is not the only place to stop, and the low wall is not always the best one. The square offers a few possibilities, each with its own limits.

I leave without deciding what should be moved. The residents may later choose to keep the edge clear, adjust the bench or leave the arrangement as it is. A quiet evening has given me another way to look at the space, not a final recommendation.


**Continuity and consequence:** This is a Candy-only observation. It must not create a new seat, a designated waiting area or a new NPC encounter. The selected perspective may be recalled in later scenes, but it does not determine the residents' final arrangement.

---

## C2-16 — The route people take

**Provisional window:** Tuesday 16 June, morning.  
**Location:** Old Junction tea stall.  
**Cast:** Basavaraj, who is present between his morning trips.  
**Mainline role:** Let Candy discover that a route is chosen for a person's actual needs, not simply because it is shorter. Basavaraj's practical knowledge should feel earned through repeated trips, not like a generic directions tutorial.

The tea stall is already busy when I arrive. The kettle makes a low, steady sound behind the counter. A newspaper is folded beside a steel tumbler, and somebody has left a helmet on the empty chair near the wall.

Basavaraj's auto is parked where it will not block the entrance. He is standing beside it with a glass of tea, checking the road between sips. He has the look of someone who is taking a break without quite stopping work.

A customer approaches with a cloth bag and asks whether it is quicker to reach the morning market by the main road or by the narrower lane behind the shops. Basavaraj does not answer immediately.

**BASAVARAJ:** What time do you need to reach?

The customer says there is no fixed time, but they would rather not get caught in the school traffic.

**BASAVARAJ:** Are you walking, or do you need an auto?

The customer says they are going by auto and will be carrying vegetables back.

Basavaraj points towards the main road.

**BASAVARAJ:** Then take this way. The lane can save a few minutes when it is clear, but the turn behind the shops gets crowded. Coming back with bags, you may prefer the wider road.

The customer asks whether the main road is not slower.

**BASAVARAJ:** Sometimes. But slower is not always difficult. You can get down closer to the entrance, and you won't have to manage the bags through that narrow turn.

The customer thanks him and leaves with a clear answer. Basavaraj has not declared one route universally better. He has asked what the person needs and adjusted the recommendation.

A second customer arrives a few minutes later. She has a small parcel tucked under one arm and asks whether the lane behind the shops is the quickest way to Sahana Pharmacy. She says she is walking and does not mind taking a little longer, but she would rather not squeeze through the busiest part of the market.

Basavaraj asks whether she needs to reach the pharmacy before it closes or whether she has time.

**CUSTOMER:** I have time. I just don't want to get there with the parcel crushed.

He points towards the main road, then explains where she can turn back towards the pharmacy. It is not the shortest route on the map, but the pavement is wider and she can keep the parcel tucked safely against her side. If she wanted the shortest walk, the lane would be fine at a quieter hour. Today, she prefers the wider way.

She repeats the directions once to make sure she has understood. Basavaraj corrects one turn, then lets her go.

I notice that he has not given the same answer twice. The market customer wanted a convenient return with bags. The woman with the parcel wanted a less crowded approach. Both asked about routes to familiar places. Their needs changed the answer.

Basavaraj wipes a little tea from the rim of his glass.

**BASAVARAJ:** People ask for the shortest road because that's the easiest question to ask. Sometimes it isn't the question they mean.

He says he has learned to ask one or two things before giving directions. If the person is carrying something, walking with a child, unfamiliar with the area or trying to reach a particular entrance, the route can change. He does not need to ask a stranger for their whole story. He only needs enough information to avoid giving an answer that sounds simple and becomes inconvenient.

I order tea and mention that I am still learning the neighbourhood. I can recognise the turn towards the grandparents' lane, the tea stall and the green path, but I do not always know which route makes sense for a particular errand.

**BASAVARAJ:** That's normal. Knowing the name of a road and knowing how to use it are different things.

He takes a folded receipt from his pocket and uses the blank back to sketch two lines. He does not draw a full map. There is the main road, the narrow lane, the market entrance and the turn where the shops begin.

**BASAVARAJ:** This is enough to understand the choice. The main road is wider. The lane is shorter. But the lane is not useful for every trip.

He adds a small mark beside the market entrance.

**BASAVARAJ:** If you are walking with nothing in your hands, the lane may be comfortable. If you have two bags, you may want the wider approach. If it is raining, you may prefer the road where you know the surface. If you are in a hurry, traffic can change the answer again.

I look at the rough drawing. It is more useful than the map app on my phone because it shows the part of the journey he is talking about. It also leaves out most of the town.

I ask whether he always takes the same route when he drives.

**BASAVARAJ:** No. I have regular routes, but I don't repeat them blindly. A school trip, a market trip and someone carrying a parcel are three different journeys.

He says the school run is often predictable until one small thing changes: a parent is late, a vehicle is parked badly, or a child has forgotten something and needs to go back. The market trips are different because people may want to stop near one shop and then walk to another. A route that saves time for the first stop can make the second one awkward.

**BASAVARAJ:** If I ask only, "Where are you going?" I know the destination. If I ask, "What do you need to do when you get there?" I know a little more.

He is not presenting this as a rule for everyone. He is explaining how he thinks about his work. The customer who left a moment ago needed room for the return journey, not the fastest arrival.

A scooter passes the stall and turns towards the lane. Basavaraj watches it go.

**BASAVARAJ:** That person may be going to the market too. They may be carrying nothing. Same destination, different trip.

I mention that I have sometimes followed somebody else through the neighbourhood rather than choosing my own way. When I am alone, I hesitate at turns because I am not sure whether the road comes out where I expect.

He asks whether I remember the route back after following someone.

I say usually, but not always.

**BASAVARAJ:** Then next time, look at one landmark on the way. Not ten. One. A shop sign, a turn, a compound wall. If you remember every detail, you will forget the route before you reach home.

He smiles slightly.

**BASAVARAJ:** And if you are not sure, ask. Nobody is giving marks for knowing every lane.

I ask Basavaraj how someone should choose a route when they do not know the area well.

**CANDY:** If I don't know the roads, what should I tell someone when I ask for directions?

**BASAVARAJ:** Tell them what matters. Where are you going? Are you carrying something? Is there a turn you want to avoid? Do you need a particular entrance? Asking only for the shortest way leaves out the important part.

He turns the receipt over and writes three small reminders: *destination, what you're carrying, what you want to avoid*. It is not a formal checklist. It is a way to remember what to mention before somebody points down a road.

I tell him I usually prefer a route I recognise, even if it takes a little longer.

**BASAVARAJ:** That's sensible. A known turn can make a journey feel simpler. Just learn one alternative before you need it.

He points out the landmark at the lane entrance and the wider turn near the market. He says a road can feel quiet in the morning and become busy when deliveries arrive. A familiar route is useful, but it helps to know what changes around it.

I say I would rather take a longer road if it meant avoiding a crowded turn.

**BASAVARAJ:** That can be a good trade. But a quiet road is not automatically easier at every hour. Walk it once in daylight. Then you know what you're choosing.

He does not tell me which route to prefer. He says that when he was learning the town, he remembered roads by the places where he had to slow down, not only by street names. Following someone once can teach a route; making the return journey deliberately is how it becomes familiar. There is no shame in asking for directions again.

Before he puts the receipt away, he asks where I would send someone who had just arrived in town and wanted to find my grandparents' house. I start with the tea stall and the turn near the junction. Then I mention the bakery, but I am not sure whether I should send them past it or tell them to turn before it.

**BASAVARAJ:** You know the route when you're walking it. Explaining it is a different thing.

He asks me to imagine the person standing on the main road, unable to see the tea stall. I try again. I describe the shopfront, the turning and the gate. I give too many details and lose the direction halfway through.

Basavaraj listens, then asks which landmark the person would notice first.

I say the bakery sign.

**BASAVARAJ:** Good. Start there. One landmark they can see, then the next turn. Don't give them every wall and every gate. They'll be looking at the road, not trying to remember your whole speech.

He sketches a simpler line on the back of the receipt: the bakery, the turn, the grandparents' lane and a small mark for the gate.

**BASAVARAJ:** If they reach the bakery, they can ask again. You don't have to guide them all the way from here.

I look at the drawing. It is almost embarrassingly simple. I had been trying to prove that I knew the route instead of making it easy for someone else to follow.

**CANDY:** I think I was explaining it the way I remember it, not the way someone else would see it.

**BASAVARAJ:** That's common. We give directions from inside our own head. The other person is standing somewhere else.

He offers me the sketch. I take it, fold it once and put it in my pocket. It is not a test of whether I have learned the town; it is just a useful reminder for the next time someone asks.

The conversation moves away from directions. Basavaraj asks whether I have found a place in town where I like to pause. I mention the tea stall, though I have not decided whether I prefer the morning or evening crowd. He says the tea is good when the kettle has just been filled, but the stall gets noisy once the school traffic passes. He prefers the quieter stretch before the next rush.

A customer comes to the counter and asks for a tea parcel. Basavaraj turns to help. I finish my drink without feeling that I have to keep the conversation going.

As I leave, the road divides around a parked delivery vehicle. One person waits; another takes the wider side. Neither route is universally right. They make a small adjustment and continue.

The town is beginning to feel less like a map I have to memorise and more like a set of places connected by reasons. I do not know every road yet. I know a little more about how to choose one.


**Continuity and consequence:** The chosen response may be recalled if Candy later asks for directions, but it must not unlock or block destinations. Basavaraj's receipt sketch is an optional keepsake, not a required inventory item. Basavaraj is present only in the Tuesday-morning tea-stall window; do not reuse this conversation as proof that he is available at another time.

---

## C2-17 — A photograph can wait

**Provisional window:** Wednesday 17 June, morning.  
**Location:** Green path, where Meera is scheduled to look for local details and natural light.  
**Cast:** Meera when the first-meeting recovery or an earlier introduction makes her present; otherwise Candy alone.  
**Mainline role:** Establish what a photograph can document, what it cannot prove, and why consent is separate from support for the shared-space trial. Keep the scene reachable if Candy missed Meera's first Chapter One introduction. The later editorial choice belongs to C2-47; do not resolve the final selection here.

The green path is cooler than the lane. The trees hold the morning shade close to the ground, and a narrow line of rainwater runs through the channel beside the wall. A bicycle leans near the bend.

I notice a camera before I notice the person holding it.

Meera stands just beyond the tree's shade with the camera lowered in one hand. The lens cap is still on. She has chosen a place where she can see the bench and most of the walking path without standing in anyone's way. She is looking at the space, not through the viewfinder.

**Already-known variation:** If Candy has already met her, she recognises him with an easy smile.

**MEERA:** You came back to the green path. Either you like the shade or you're beginning to suspect this is where the interesting things happen.

**First-meeting recovery — use only if Meera has not yet been introduced:**

**MEERA:** I'm Meera. I take photographs for work, mostly freelance. You're staying with Srinivasa uncle, right? I have seen you around, but we haven't properly met. Set `met-meera` and the first-meeting memory. Do not also play the already-known greeting.

She gestures towards the path.

**MEERA:** I was going to take a photograph of the layout. I haven't decided whether I should.

She turns the camera screen towards me. Two pictures are visible. The first is an empty view of the bench and path, taken earlier in the morning. The second includes a person crossing near the edge of the frame. Their face is not clear, but their presence changes the feeling of the image.

**MEERA:** The first one shows where things were. The second one looks more like the place feels when people are here. But I don't know whether that person would want to become part of my picture.

She is not asking whether the person supports the temporary trial. Those are different questions. Someone might agree with the bench arrangement and still not want to be photographed. Someone might agree to a photograph and still dislike the arrangement.

Meera turns the camera off.

**MEERA:** I don't want the picture to answer a question nobody asked the person in it.

I ask whether she could simply photograph the space when it is empty.

**MEERA:** Yes. But then I have to be honest about what the picture shows. An empty square at one moment doesn't mean nobody uses it. It means I took the picture when nobody happened to be in that part of the frame.

She says the residents want a small record of how the shared space looks during the trial, especially if the bench or the open patch changes. It is not a formal report and it is not a vote. Meera offered to take a few consistent photographs because she already carries a camera and knows how to keep the viewpoint steady.

**MEERA:** I can show where the bench was. I can show the shade. I can show whether the path looks clear from this angle. I cannot show that everyone agrees with the arrangement.

A cyclist passes, followed by two people walking in the opposite direction. Meera waits until they have gone before checking the view again. She does not ask anyone to repeat the walk or move aside for the camera.

**MEERA:** I can take another one from the same place. If the bench moves, the difference will be visible. If it doesn't, that is useful to know too.

Meera asks whether I think she should keep the camera in the same position if she returns after the trial has been running for a while. I say that a fixed viewpoint and a clear date-and-time note would let people compare the physical arrangement without guessing when the photograph was taken.

**MEERA:** That gives the photographs a fair purpose. They can show what changed, not tell people what to think about it.

I add that anyone recognisable in a frame should be asked before the image is used, and that agreeing to a photograph should not be treated as agreeing with the trial itself.

**MEERA:** Yes. Those are two different questions. I can ask someone whether they are comfortable being photographed, but I can't turn that into approval of the layout.

She looks at the second photograph again. The person in the frame is not recognisable from a distance, but Meera still does not want to use the image simply because it gives the composition more life. She says that if she wants to include a recognisable person later, she will explain where the image may appear and ask directly. A casual smile or a lack of objection will not count as permission.

**CANDY:** And you don't need to photograph the discussion to show what the layout looks like.

**MEERA:** Exactly. The residents can speak for themselves. The camera doesn't need to sit between them.

She decides to take one empty-layout photograph from the same position. She records the time, camera angle and weather in her notebook, keeping the frame wide enough to show the walking route even if the bench is not the most attractive part of the composition. The second image stays in her private working folder. It may help her remember the morning, but it will not be used to make a claim about how people feel.

I ask whether she is disappointed about leaving the stronger frame unused.

**MEERA:** A little. It has more life in it. But I don't want somebody else's ordinary morning to become decoration just because the composition works.

She checks that the lens cap is back in her pocket, then lowers the camera. She does not write a caption yet; she wants to see what the later photographs actually show before deciding how to describe the sequence.

**MEERA:** I can keep a record without turning it into a verdict.

She closes the notebook. The square is still being used by people who have their own reasons for being there. Meera has not asked them to become part of her project, and I have not been asked to decide what the photograph should prove.


**Continuity:** Meera's consent decision remains hers. The second image stays private unless a later explicit consent scene changes that status. This scene establishes the photographic method and ethical boundary only; C2-47 owns the later editorial selection and caption decision. No photograph implies resident approval, and no private conversation becomes public knowledge.

---

## C2-19 — The drawing from the entrance

**Provisional window:** Friday 19 June, morning.  
**Location:** Ananya's home and garden, where she is scheduled for a break between client calls.  
**Cast:** Ananya, if already introduced; otherwise Candy examines the two-view drawing without an attributed conversation.  
**Mainline role:** Let Ananya present two viable options with visible trade-offs, then test whether the drawing helps a person arriving from either approach understand the space. Show her professional confidence without making her preference a decision the residents must accept.

Ananya has two sheets on the table. Neither is marked as final. One keeps the bench closer to the tree, where the shade reaches it earlier. The other moves it farther from the walking line, but leaves the seat exposed for part of the afternoon.

The room around the table is clearly used for more than one thing. A pencil case and a water bottle have been moved to the far end, and a child's drawing is held to the refrigerator with a magnet. A small plant sits near the window, where the morning light reaches its leaves. The table has been cleared just enough for the two drawings; there is still a folded piece of fabric and a school notebook near the wall.

Ananya notices me looking at the table.

**ANANYA:** It becomes a homework table again when everyone gets back. I have a little window before the afternoon starts.

She says the samples and drawings move depending on who needs the space. When the children are home, she does not expect them to work around her client material. She puts the samples away and takes them out again when she has time. The room is not a permanent work studio, even when a project occupies the table for an hour.

I stay near the table while she turns the drawings towards me. She does not take me through the rest of the house or turn the visit into a tour. The work is what she chose to share, and the rest of the home carries on around it.

A pencil lies across the first page. There are small measurements beside the bench, a note about the tree's shadow and two arrows showing the directions people usually approach from. Ananya has drawn the same square twice, but the drawings do not feel like copies. The first is seen from the residential entrance. The second is seen from the green path.

**ANANYA:** I could make either one look convincing if I only showed you the drawing.

She places them side by side.

**ANANYA:** I used to draw the layout from the view that made the room—or the place—look balanced. But a person doesn't arrive from a drawing. They arrive from somewhere.

She asks me to look at the entrance view first. The bench is visible, the noticeboard is easy to find, and the walking line looks clear. Then she turns to the green-path view. The tree and bench overlap. The route seems narrower, even though the measurements on the page have not changed.

**ANANYA:** Same place. Different first impression.

I look again. From the entrance, the open patch seems generous. From the green path, the bench appears closer to the turn. The drawing has not changed the square. It has changed what I notice first.

Ananya says she has been working on interior spaces for clients long enough to know how easy it is to make a room look calm in a plan. A chair can be moved three centimetres on paper. A person carrying a laundry basket cannot always move three centimetres sideways in real life. A doorway may be wide enough according to a measurement and still feel awkward when two people meet at it.

**ANANYA:** A drawing is useful because it lets you test an idea before you move anything. It becomes a problem when people start treating the drawing as if it has already tested the idea for them.

She points to the bench. The shaded position is comfortable for someone sitting there. The farther position leaves more room for people walking through, but the seat loses some shade later in the day. Neither option is absurd. Neither solves every use at once.

I ask which of the two bench positions she prefers.

**ANANYA:** I have a preference. I think the route should remain comfortable when the bench is occupied, even if that means the seat loses some shade later in the day. But I don't want the residents to mistake my preference for a guarantee.

She points to two questions beneath the sketches:

- Can someone pass comfortably while the bench is occupied?
- Is there still a useful place to pause when the shade moves?

The trial should help answer those questions through ordinary use. Nobody needs to stage a demonstration. She wants to see the bench used at the hours when people actually pass through, not ask someone to carry a bag back and forth for the sake of a photograph.

A phone vibrates on the table. Ananya glances at the screen and turns it face down.

**ANANYA:** I have about twenty minutes before my next call. Enough time to show you this, not enough time to redesign the whole square.

She says one of her clients recently asked her to make a room feel larger without removing any furniture. She had to explain that the room could feel less crowded, but the furniture still occupied the same physical space. They ended up changing the route through the room instead of changing the number of things in it.

**ANANYA:** People sometimes ask for more space when what they really need is a better way through the space they have.

She pauses, then looks at the drawings.

**ANANYA:** That's not automatically the answer here. The square isn't a living room. People aren't in it for the same reasons or for the same length of time. I just don't want to assume that moving one object solves every problem.

I ask whether she would be disappointed if the residents chose the option she likes less.

**ANANYA:** I would have an opinion. I don't have to win.

She says that a professional recommendation should be clear enough for people to question. If she hides her preference, the residents may think both options have exactly the same advantages. If she presents her preference as the only sensible choice, they may feel the decision has already been made.

Ananya asks me to stand near the doorway and look at the two sheets once more. From this angle, the second drawing is easier to understand. She says that is why she wanted the entrance view included. Someone arriving from the green path should not have to guess what the layout looks like from the other side.

**CANDY:** Show them both options before the discussion settles on one. But if you think one works better, say so. They can still disagree.

**ANANYA:** I prefer the option that gives the route more room. I'll explain the loss of shade rather than hide it.

She writes *Ananya's recommendation* beside the second drawing, then adds one sentence about the trade-off. The preference is visible, but it is not disguised as a measurement or a decision made by everyone. She places the two sheets apart and writes a short comparison beneath each, so the residents can understand what changes before they hear her recommendation.

**ANANYA:** A neat drawing can make an unfinished decision look finished. I don't want that. The trial should tell us what actually happens.

She takes a thin sheet of tracing paper and lays it over the drawings. With a pencil, she marks two simple lines: one for a person approaching from the residential entrance, and one for someone coming from the green path. The lines meet near the bench.

**ANANYA:** This is where a drawing can help. I can see that the paths meet. But I still don't know what happens when two people arrive at the same time.

She places a small paper rectangle over the bench position. It is not a scale model; it is just a way to compare the two options without redrawing the whole square.

She moves the rectangle a little farther from the tree. The walking line opens, but the shaded area no longer covers as much of the seat. She moves it back. The shade improves, but the two approach lines come closer together.

**ANANYA:** There. I can make one problem smaller by making another one bigger.

I ask whether there is a position that avoids the trade-off.

**ANANYA:** Maybe. But if I keep searching for a perfect position on paper, I'll start believing it exists. The trial is there because the drawing cannot tell us how people actually move.

She says the residents do not need to test every possible arrangement. They need to test the two realistic options and notice the difference that matters most: whether someone can pass comfortably while another person is sitting, and whether the shaded seat remains useful at the hours people actually use it.

She writes two questions beside the tracing paper: what happens when someone is sitting and another person passes from the green-path side; and whether the shaded position remains useful when the afternoon sun moves. Beneath them she adds one more note: *Do not ask people to repeat a movement for the drawing.* If the residents observe ordinary use, the observation should not interfere with the people using the square.

**ANANYA:** I don't want to make someone carry a bag through the same gap five times just so I can feel certain.

The tracing paper makes the uncertainty visible. It does not solve it. Ananya folds it carefully and places it between the two drawings so she can bring the questions with her.

She gathers the pages and places them in a clear sleeve. She will bring them to the residents when the next review happens, but she will not ask Candy to carry them around or explain them on her behalf.

**ANANYA:** If someone disagrees with the drawing, I want them to tell me what they actually need from the space. Not just which line they dislike.

Her phone vibrates again. She checks the message, replies with a short note and closes the sketchbook.

**ANANYA:** That's my twenty minutes gone. Very efficient. I managed to discuss a bench and avoid finishing my client work.

She says it lightly, without making Candy feel he has kept her from something important. She has chosen to take the break. Now she is returning to her own day.

If Ananya is absent because Candy has not yet met her, the two drawings can be presented as alternatives with their stated trade-offs. Candy can compare the entrance and green-path views and identify which details remain uncertain. No personal recommendation is attributed to Ananya, and no meeting flag is set. Her first-meeting recovery remains available through the appropriate Chapter One route.

The drawings stay in their sleeve. They are ready to be tested, not ready to be obeyed.


**Continuity and consequence:** The chosen presentation style may be recalled when the residents review the trial. It must not determine which layout they choose. Ananya's professional preference remains distinct from the residents' decision, and Candy is never made the person who delivers or defends her proposal.

---

## C2-25 — The message for people who are busy

**Provisional window:** Monday 22 June, afternoon.  
**Location:** Town square noticeboard.  
**Cast:** No face-to-face appearance; a short note signed by Kavitha and Sandeep is pinned to the existing board.  
**Mainline role:** Make their availability constraint visible without inventing a new meeting, group chat or contact system. Show that a shared decision needs a way to remain understandable to people who cannot attend every conversation.

The noticeboard has collected another layer of paper. A faded tuition notice curls at one corner. Someone has pinned a lost-key message beneath a small advertisement for a tailoring service. The temporary-trial notice is near the middle, where it can be seen from the path without covering the older announcements.

I stop because there is a handwritten note beneath it. It is dated and signed by Kavitha and Sandeep.

They explain that they could not attend the recent discussion because their evening routines did not line up with the meeting time. They do not ask the residents to stop the trial. They also do not want their absence counted as agreement.

The note reads:

*We could not attend the discussion. We understand that the current layout is temporary. Please do not treat our absence as approval or opposition. If we notice a specific concern, we will raise it when we next speak with a neighbour.*

The note is short, but I read it twice. It says they would like the current arrangement to remain easy to understand when they pass through. If they notice a specific problem, they will raise it in the ordinary way they speak with neighbours. They are not volunteering to collect comments from other households or to maintain the noticeboard.

The wording is careful without sounding formal. They are not asking for a separate meeting or demanding that the trial wait for them. They are simply making sure nobody mistakes silence for approval.

The notice above it carries Devika's revised temporary-trial wording. It says the marked route should remain clear while people may still pause beside the bench if they do not block the route. The contact method for maintenance concerns is not yet settled, and no resident is expected to carry out repairs. The page does not pretend that a permanent arrangement has been approved; any later discussion about expenses or maintenance remains separate from the current trial.

I look from one page to the other. The notice explains the arrangement. The handwritten note explains a limit on what the residents can assume about the people who were not in the room.

It occurs to me that a meeting can be useful and still be a poor record of what everyone thinks. People have work, family routines, errands and reasons to be somewhere else. If only the people who attend are counted, the decision may look more settled than it is.

The note does not say Kavitha and Sandeep oppose the trial. It does not say they support every part of it. It gives the residents a more accurate description: they know what is being tried, they can use the space, and they have not agreed to anything beyond that.

I read the notice once more. It explains what is currently being tested, but it does not pretend that everyone has approved it. Someone arriving late can understand the present arrangement without reconstructing every earlier conversation. The blank review-date space remains blank; nobody has filled it in merely to make the page look complete.

The contact line is limited to what has actually been agreed. There is no new coordinator, group chat or promise that someone will always be available. The note does not ask for another meeting. A different time might help some people and exclude others, and the residents can keep the information visible while people raise concerns through ordinary conversations.

I think about the difference between being included in a discussion and being expected to attend one. The trial can continue without claiming that absence is consent. It can also continue without making me its messenger. The residents can decide what to do with the information; I do not need to organise a response.

The notice remains pinned beside the trial description. It does not create a new process. It simply makes clear that people can have their own schedules and still care about what happens in a shared place. As I leave the square, the page is still there for the next person who wants to understand what is happening.


**Continuity and consequence:** Kavitha and Sandeep's note is a written contribution, not a meeting or a request for Candy to respond. Their absence must not be recorded as agreement or opposition. Do not create a group chat, new contact channel, coordinator, meeting obligation or volunteer duty from this scene.

---

## C2-23 — The rain changes the route

**Provisional window:** Tuesday 23 June, afternoon, after the day's rain.  
**Location:** Green path and the approach to the square.  
**Cast:** Candy alone; no named resident is required.  
**Mainline role:** Let weather reveal a practical difference while keeping a wet-surface observation separate from a technical diagnosis or the bench decision.

The rain has stopped, but the path is still dark with water. Drops fall from the leaves at uneven intervals. Near the bend, a shallow stream crosses the edge of the paving and disappears into the soil beside the green strip.

I stop before reaching it. The wet patch is not especially wide, but it changes the route. The dry strip on the other side is narrow, and a person coming from the opposite direction would have to choose where to pass.

A cyclist slows near the bend, looks at the water and takes the wider turn. A little later, someone walking with a folded umbrella waits beneath the tree until a scooter has passed on the road. Nobody seems surprised. They make small adjustments and continue.

The person with the umbrella glances towards me, then at the shallow stream crossing the paving.

**PASSER-BY:** Is it deep there?

I say I cannot tell from where I am standing. I have not crossed it, and I do not know how slippery the surface is. The wider strip beyond the bend looks drier, but I cannot promise what it feels like underfoot.

They look along the path, then choose the wider approach. There is no complaint, only a small nod before they continue. I have not given them a safety assessment. I have only been honest about what I can see.

The water keeps moving along the edge of the paving. A few drops fall from the leaves and join it. The person is already past the bend by the time I look up again.

I stay on the dry side. There is no reason to test the wet surface by walking through it. From here I can see where the water gathers, but not where it comes from. It may have run down from the path, spilled from somewhere nearby or collected because the soil is already saturated. I cannot tell.

The bench is a little farther along. Its legs are dry, though the ground around the tree is damp. The rain has changed how much of the square is comfortable to use, but it has not told me whether the bench should move.

I think about the drawings Ananya showed me. A dry plan can show the width of a route and the position of a bench. It cannot show exactly how water will travel after a particular shower. The photograph Meera considered taking could record the wet patch, but it could not explain its cause. A single observation can be useful without being a complete answer.

I look at the wet patch once more before leaving. It has begun to shrink at the edges, though water still runs along the shallow groove. I note the location and the time in my head, along with the fact that it rained earlier. I do not know whether the paving is uneven or whether the water is simply following the lowest part of the surface.

I take the wider dry approach rather than stepping through the water to prove the route is usable. The square remains open, but the best path through it has changed for this hour. A dry afternoon cannot tell the residents everything about a rainy one; at the same time, one shower is not a complete picture.

At the entrance, the bench is still where it was. Someone has left enough room to pass, but I cannot tell whether the same would be true if two people approached from opposite directions while the ground was wet. The water may be gone by evening. That does not make the observation useless; it means the conditions have changed.

I leave the wet patch separate from the bench discussion. I have seen what it looked like after this shower, not diagnosed a drainage fault or decided that the paving is unsafe. The rain has changed the route for this hour. It has not delivered a verdict on the whole design.


**Continuity and consequence:** This is a Candy-only observation. Do not insert Ajja, Meera or another named resident into the scene; their schedules do not establish a conversation here. The selected response may be recalled as Candy's own observation, but it cannot set a drainage fault, safety assessment, repair or bench-move decision. Any later technical follow-up must come from an appropriate source.

---

## C2-24 — The corner after school

**Provisional window:** Wednesday 24 June, afternoon.  
**Location:** Town square and the approach from the market street.  
**Cast:** Candy; children and other passers-by remain unnamed background figures.  
**Mainline role:** Observe how children, people carrying things and people passing through share the same space, without treating any of them as a single representative group.

The square sounds different after school. Several conversations overlap. A child is explaining something with both hands; another is trying to balance a bottle on the low wall. A school bag rests beside the bench while its owner ties a shoelace. A pair of younger children are moving between the tree and the open patch, making up rules as they go. The rules change every few minutes.

I am coming back from the market street. The air is still damp from yesterday's rain, but the path has dried in most places. I slow down near the entrance because the square is busier than it was in the morning.

A child steps away from the bench to let someone carrying a parcel pass. Another moves towards the wall, leaving the middle open. The children are not following a plan. They are making small adjustments as they play and move around one another.

The person with the parcel slows near the tree, shifts the bag to the other hand and takes the wider turn. Nobody complains. The movement is ordinary, but I notice how much space it takes when both hands are occupied.

A second person comes through from the green path. They wait while the children finish crossing the open patch, then continue towards the lane. The children move back to their game without being asked. Nobody has claimed the whole square. Nobody is using it in exactly the same way.

I remember being here on earlier visits, though the memory is mostly of being taken somewhere else. Ajja would point out the tree, then the lake, then a shop he thought I might like. I had not paid much attention to how long people stayed in the square or what they did after school. I was a visitor being shown the neighbourhood. The children here are not visiting. They are using a familiar place in the middle of an ordinary day.

A school bag is moved from the bench to the low wall. Someone sits for a minute, then gets up when a friend calls. The bench is not occupied for long, but it matters while it is being used. The open patch is not formally a play area, but it gives the children room to turn without running into the people walking through.

A child near the wall glances at the bench and asks another child whether it is going to move. The other shrugs. I realise I do not know the answer either. The trial is temporary, and the residents have not decided on a permanent arrangement. I cannot promise that the bench will stay where it is. I cannot promise that the open patch will remain exactly as it looks now.

That uncertainty feels different when I am standing here watching people use the space. On paper, the choices are a pair of drawings. Here, each choice is also somebody's pause, somebody's route home, a game that stops and starts, a person carrying something awkwardly.

The square is shared by people whose needs change from one minute to the next. A child may want room to turn. Someone carrying groceries may need a wider passage. A person sitting on the bench may want shade without feeling in the way. Someone passing through may not want to stop at all.

I stay a little longer. The children change their game again. One of them sits on the bench to retie a shoelace, then rejoins the others. A person walks through the square without stopping. Someone carrying a parcel changes hands near the tree, waits for a clear moment and continues. I watch the route near the bench rather than trying to judge the whole square at once.

One person passes easily; another waits until the open patch clears. The person with the parcel has to adjust, but does not ask anyone to move. The children use the open patch for a game, then leave it when they move towards the wall. I do not assume every child wants the same thing from the space, or that the open patch needs to become a designated play area.

The bench is used for a few minutes, then left empty. The open patch is briefly crowded, then clear. The square cannot accommodate every use at the same moment. It can still leave room for different people to pause, cross or change direction without making one group's routine invisible.

I think about how easy it would be to call the bench wrong because someone had to turn sideways, or call it right because someone else sat comfortably. Neither account would describe the whole afternoon. The useful question is narrower: where does an ordinary action become awkward, and does the layout make that happen repeatedly?

Nothing has been settled by the afternoon, but I have seen more than one version of the place. I do not take a photograph or write a report. I simply carry the afternoon with me as another part of the picture the residents are trying to understand.


**Continuity and consequence:** The scene must not ask a child to decide the layout or present one child's behaviour as the opinion of all children. Any spoken question from an unnamed child is incidental and must not become a named relationship, task or persistent character flag. Candy's chosen observation is a perspective callback only; it does not appoint him to monitor the square.

---

## C2-20 — The road in Kabir's model

**Provisional window:** Wednesday 24 June, evening.  
**Location:** Shetty home, where Kabir and Kiran are both scheduled to be present.  
**Cast:** Kabir and Kiran; Deepa is not assumed to be present.  
**Mainline role:** Give Kabir's model-town arc a mainline step while letting Kiran offer questions rather than taking ownership of the child's project. The model should reveal Kabir's own priorities, not become a miniature version of the adults' shared-space discussion.

Kabir has arranged cardboard pieces across the floor. A folded rectangle is a road. A small paper bus keeps getting stuck beside a tree made from a scrap of green card. Two buildings sit at the far end, close enough that the road has to turn sharply between them.

The model is not neat in the way a finished school display might be. There are pencil marks where something used to stand, a strip of tape holding one corner together and a small pile of spare pieces beside Kabir's knee. He has left an open patch near the tree. It is not labelled. When I ask what it is for, he says he has not decided yet.

**KABIR:** This is the road. The bus comes here. It has to turn.

He pushes the bus along the folded cardboard. Its front edge catches against the tree. He tries again, turning the bus more sharply. One wheel slips off the road.

Kiran is nearby, finishing a short note on his phone. He looks over when the bus gets stuck again.

**KIRAN:** Where is it trying to go?

Kabir points to two places on the model. He explains that the road reaches one, but the turn towards the other is too narrow. If he makes the road wider, the tree and the open patch will have to move.

Kiran crouches beside the model, but does not touch it.

**KIRAN:** What do you want the road to do?

**KABIR:** Let the bus turn. And people should still be able to walk there.

**KIRAN:** Does the bus need the whole width, or is the turn itself the problem?

Kabir thinks about it. He moves the tree. The bus gets through, but the open patch becomes smaller. He moves the tree back and tries a different angle.

**KIRAN:** You changed two things at once. Now you don't know which one helped.

Kabir looks at the model, then moves the tree back to its first position. He changes only the bend. The bus still catches at the corner.

I ask whether he wants Kiran to help him draw the road.

**KABIR:** I can draw it. I want to know if it makes sense.

Kiran says he can ask questions, but Kabir is the person building the model. He will not choose the layout for him. He asks Kabir whether the bus is meant to represent a large vehicle or simply the bus he imagines travelling through his town.

**KABIR:** A normal bus. Not a giant one.

**KIRAN:** Then test it with the bus you have. You don't need to make the road wide enough for something you haven't put in the model.

Kabir considers that. He uses a ruler to check the narrowest point, then compares it with the width of the paper bus. He does not announce a measurement. He just looks at the two and decides to shift the bend a little.

I ask Kabir which part of the model he most wants to keep. He points to the open patch beside the road.

**KABIR:** The bus has to turn, but I don't want the whole place to become road.

Kiran looks at the bend without touching it. He says the turn is the tight point, but the best arrangement depends on what Kabir wants the model to do. He suggests changing one piece at a time so Kabir can tell what helped.

Kabir moves the road strip slightly and tries the bus again. It catches less, though it still needs a careful turn. He widens the road once, moving the tree back to make room. The bus passes more easily, but the open patch almost disappears.

**KABIR:** It works for the bus, but I don't like the whole thing now.

He restores the tree and tries a smaller change. Nobody tells him that the wider road was the correct answer. The model belongs to him, and the problem is not only whether the bus can turn.

Kabir folds a small paper figure from a scrap. It is not very detailed: a body, a head and two narrow legs. He places it beside the road and pushes the bus along the bend again. The bus passes, but the figure has to move closer to the edge.

**KABIR:** The bus can turn now. But the person has to stand here.

Kiran asks whether the figure is meant to be waiting or walking. Kabir says it is walking to the building. Kiran asks him to show where the person would go if the bus were already on the road.

Kabir moves the figure to the open patch, then tries the route again. He realises that the open patch is not just empty space. It is the place where the person can step aside without standing in the road.

He changes the bend slightly. The bus still passes, and the figure can move beside it. The model is not a scale drawing of a real road, but Kabir has found a way to test two uses without letting one erase the other.

**KABIR:** It works now. I might change it again later.

Kiran looks at the route without touching it.

**KIRAN:** That's a useful version. Not a final answer. A version you can test.

I ask Kabir to explain the route without pointing at the model. He gets stuck once, then describes where the road turns and why the open patch matters. He decides to add one small label, not a label for every building. The road name is enough for someone else to understand what he is testing.

**CANDY:** I can see where the bus is going now. The turn makes more sense.

Kabir smiles, but he does not treat that as a reason to stop. He says he may look at it again tomorrow. I tell him he does not have to defend every version; if he thinks of something better, he can change it.

He puts the spare pieces in a small pile but leaves the model where it is. He asks whether I think the town needs a bigger bus stop. I say I have not seen enough of his model—or the real stop—to know. He says he has not decided where the bus should stop either. It can wait.

Kiran says a model can show a question. A real path has people, weather and surfaces that cardboard cannot copy. He would not treat one as proof of the other, but it can help someone notice what they need to ask. The model has one bus, one tree and a few buildings. A real town has people arriving from different directions, carrying different things, at different times. The model cannot represent all of that, and it does not have to.

Kiran checks the time and returns to his work. Before he leaves, he tells Kabir the route is clear enough for someone else to understand what he is testing. He does not call it finished or offer to redraw it.

When Kiran has gone, Kabir holds the bus above the road and checks the turn from a slightly different angle. The model remains his. Kiran has not become its co-owner, and Candy has not been asked to settle the design. Kabir has found a visible next version without being pushed to call it final.


**Continuity and consequence:** Preserve the selected response as a light callback to Kabir's model-building, not as a score or adult approval. Kabir's choices remain his. Kiran can offer questions during this scheduled Wednesday-evening visit, but do not make him the model's designer or use this scene to claim that a cardboard layout validates a real-world path.

---

## C2-62 — The house after the last light

**Provisional window:** Wednesday 24 June, night, after Candy returns from the Shetty home.  
**Location:** Grandparents' home, kitchen and veranda.  
**Cast:** Candy, Srinivasa (Ajja), Saraswathi (Ajji).  
**Mainline role:** Give the longer stay a quiet family midpoint. Candy is not expected to report on the day, entertain the grandparents or become useful in the household. The scene shows that their routines continue with or without him, and that being welcome does not require constant participation.

The house is quieter than it was when I left. The kitchen light is still on, but the rest of the rooms have settled into their night-time shapes. I put my keys on the small shelf and go in for water.

Ajji is wiping the counter. She has already covered the food for tomorrow and moved the washed vessels to the rack. She looks up when I enter.

**AJJI:** You're back. Did you eat something there?

I say I did. She asks whether I want a little more water or whether I am only filling the bottle. It is an ordinary question, not an attempt to make me sit down for another meal.

I fill the bottle and move aside so she can reach the sink. The kitchen smells faintly of soap and the last tempering from dinner. A steel plate is drying near the window. Ajji checks it, decides it can stay there and turns off the smaller light.

**AJJI:** Don't leave the bottle on the edge. It will fall when somebody reaches for the switch.

I move it towards the centre of the counter. She nods and leaves it there. The correction is so familiar that neither of us treats it as a conversation.

Ajja is on the veranda with the newspaper folded beside him. The main light is off; the smaller one near the doorway is enough to see the page. He has taken his glasses off and is rubbing one lens with the corner of his handkerchief.

**AJJA:** You went to the Shetty house?

I say yes. I had gone to see Kabir's model. Ajja asks whether the bridge is still giving him trouble. I tell him Kabir has moved it again and is trying to make room for the tree.

Ajja smiles. He says that sounds like a reasonable problem for a child to have: deciding whether the road should move around the tree or the tree should move around the road. He does not ask me to explain the whole model. He has heard enough to understand what Kabir is working on.

**AJJA:** He'll change it again tomorrow. That's how he finds out what works.

I say he seemed pleased with the new version. Ajja says that is good, then returns to the newspaper. He does not turn the conversation into a lesson about patience or persistence. The model belongs to Kabir, and the next change will be Kabir's decision.

I sit on the other chair. The veranda is cooler now. Somewhere down the lane, a gate closes. A scooter passes and fades towards the main road.

Ajja asks whether I am getting used to the house. I say I think so, though I still sometimes look for things in the places I remember from earlier visits.

**AJJA:** We have moved things around. Your grandmother says it is because the house is easier to use now. I say she moves things because she gets tired of seeing them in the same place.

From the kitchen, Ajji says she can hear him.

**AJJI:** You can find your newspaper because I leave it where you put it. That is not the same thing.

Ajja looks towards the doorway.

**AJJA:** See? The house has its own arguments. You don't have to join all of them.

I laugh. Ajji comes out with a small bowl and places it on the table. There are a few pieces of fruit left from the afternoon. She says they should be eaten before she cuts more tomorrow.

I take one. Ajja takes another, then asks whether she has kept some aside for herself. She says she has. He asks again because he knows she sometimes gives away the last piece and says she was not hungry.

**AJJI:** I kept some. You don't have to check every time.

She sits for a moment, but not because we have asked her to stay. She has finished what she needed to do in the kitchen and has decided to rest before going upstairs.

I look towards the doorway to the room where my bag is still open. Some clothes are in the drawer now. The charger is on the bedside table, but the book is still inside the bag. I have not unpacked everything.

**CANDY:** Did you expect me to settle in faster?

Ajji looks at me, then at Ajja. She asks what I mean.

I say that they cleared the drawer and made space for me. I know they wanted me to stay, but I do not want the house to become a place where everyone has to change their routine because I am here.

Ajja puts the newspaper down.

**AJJA:** We asked you to come because we wanted you here. Not because we needed you to fill a space.

He says the house has been running for years. Ajji knows where everything belongs, he knows when he wants to read, and they both know how the day usually moves. If I join them for a meal or a walk, they enjoy it. If I go out or stay in my room, the day continues. Neither version is a problem.

**AJJA:** A guest visit makes people plan. A longer stay gives everyone a chance to stop planning so much.

Ajji says that is why she cleared the drawer. It is useful to have a place for my things. It does not mean I have to unpack every item or use the room in a particular way.

**AJJI:** You can leave the book in the bag if you want. It will still be there tomorrow.

She says the same about the rest of the house. I can sit in the veranda, use the living room or stay upstairs. I do not have to appear in every room just because they are there. If they want to talk, they will call me. If I want company, I can come down.

I say I had thought a longer stay might make me feel less like a visitor, but sometimes I still wait for someone to tell me what we are doing next.

Ajja says that may take a little time. He still has days when he expects somebody to tell him where he needs to be, then remembers that he has not made any plans. He likes having a routine, but he also likes an afternoon when nothing is waiting for him.

**AJJA:** You don't have to become part of every routine. You can have your own day while we have ours.

Ajji says the same thing in a different way. She likes having me at the table, but she does not want to cook a special meal every evening. She would rather make what they usually eat and let me join them. If I want something different, I can say so. She does not want to spend the whole stay guessing what I might prefer.

**AJJI:** If you want to help, you can. If you don't, sit and eat. I am not keeping a score.

The line makes me smile. I tell her I was not expecting a score.

**AJJI:** Good. I would lose the paper before the week was over.

Ajja laughs. He says she would remember every item without writing it down, then deny that she had been keeping track. Ajji tells him that he has been using the same joke for years. He says it remains accurate.

For a while, we sit without talking. Ajja folds the newspaper and places it beside him. Ajji looks towards the kitchen to make sure the light is off. The house is not waiting for me to fill the silence. It is simply quiet.

I ask whether they ever get tired of having someone around for several weeks.

Ajji answers first. She says there are moments when the house feels busier, but that is not the same as being tired of me. She likes hearing the front door open and knowing I have returned. She also likes being able to finish what she is doing without stopping every time I enter the room.

Ajja says he enjoys the company, but he does not want me to think he has been waiting all day for me to come home. He has his walks, the newspaper, the neighbours he meets and the things he does around the house. He would rather I find my own rhythm than spend the whole stay following his.

**AJJA:** If you come with me, we'll walk. If you don't, I'll still go. That's how a routine stays pleasant.

I think about the lake walk and the people he knows there. He has a life that does not depend on my being present. The same is true of Ajji, who has her market visits, plants and small decisions in the kitchen. Their invitation has made room for me without turning their lives into a schedule built around me.

Ajji stands and takes the empty bowl. She says she is going upstairs. Before she leaves, she asks whether I have enough water for the night. I lift the bottle to show her. She nods and turns off the veranda light.

Ajja gathers the newspaper and his glasses. He says he will read the last page tomorrow. He does not need to finish it tonight.

I return to my room. The bag is still open on the chair. I take the book out and place it in the drawer, then leave the rest where it is. The drawer is useful now, even if I have not decided where everything belongs.

The house has not asked me to report on the day or prove that I am settling in. It has let me come home, get water, sit for a while and go back upstairs when I am ready. That feels less like being a guest and more like being allowed to have an ordinary evening.

**Continuity:** This is a mainline family scene after the Shetty-home visit. It does not require Candy to have completed any optional neighbour arc. Ajja and Ajji retain their own routines and do not become dependent on Candy's attendance. The scene creates no household chore, recurring duty, new schedule or relationship-stat gate.

---

## C2-22 — A notice for someone arriving late

**Provisional window:** Thursday 25 June, afternoon.  
**Location:** Shetty home, where Isha is scheduled to be available.  
**Cast:** Isha, if already introduced; otherwise the player can read the printed notice without an invented conversation.  
**Mainline role:** Test whether someone who missed every earlier discussion can understand the current state without being given a false contact route or a history lesson. Integrate Devika's wording boundary as a written note, not an unscheduled appearance.

Isha has a draft notice on the table. It has a large heading, a simple diagram and three short lines:

*Shared square — temporary layout trial.*

- The bench may be moved during the trial.
- Keep the marked walking route clear.
- No permanent arrangement has been decided.

Beside the draft is a short note from Devika. Isha says Devika sent it earlier so the wording can be checked while the layout is still easy to change. It contains two versions of one sentence.

*Residents will keep the square clear and make sure the shared area is maintained.*

*Please keep the marked walking route clear. People may pause beside the bench when doing so does not block the route. The residents have not yet agreed a contact route for maintenance concerns. No resident is expected to carry out repairs.*

The first sentence sounds reasonable until I try to explain what it asks me to do. Does it mean not leaving things in the walking route? Does it mean every household has to take a turn? Does it mean someone who notices a loose paving stone is expected to repair it?

Isha reads Devika's note aloud: the person who wrote a sentence may mean one thing, while the person arriving late can read three others into it. The notice should not turn a small request into an open-ended duty. It should explain what people can do, where a concern goes if a channel has been agreed, and what nobody has promised to do.

**ISHA:** I can make the page clearer. I can't make the residents responsible for something they never agreed to.

She turns the notice towards me.

**ISHA:** Read it as if you have never heard anyone talk about the square.

I understand that something temporary is happening. I do not know where the marked route begins, who decided to move the bench, or how long the trial will last. I also do not know where I should take a concern if I have one.

Isha watches me scan the page.

**ISHA:** That's useful. The people who wrote it know the background. The person arriving late doesn't.

She points to the diagram. It shows the bench and the route, but the arrow is small. The word *trial* is large enough to notice, though the review date is missing. She has left a blank line where a contact method might go, but the residents have not agreed who, if anyone, should receive comments.

The note from Devika makes another problem visible. A sentence can look friendly and still assign work. The notice must not imply that every resident has accepted a maintenance rota, or that reporting a concern means following it until it is fixed.

Isha asks what I notice first when I stand a few steps back. The heading is easy to read. The diagram is not. The small print is crowded at the bottom, where the review date and contact line are supposed to go.

**ISHA:** I keep looking at it from here, where I know what it says. I need to see it from where somebody actually reads it.

She takes the page to the doorway and holds it at about eye level. From there, the diagram loses detail. The route line is too thin, and the words beneath the heading look like one block.

She explains that visual communication is not only making a page attractive. It is deciding what a person sees first, what they can understand quickly and what they might mistake for something else. A large heading can make a notice look official even when it is only describing a temporary trial. A decorative border can make a page feel finished before the information is ready.

**ISHA:** If I make it look too final, people may think the decision is final. The design can accidentally say something the words don't.

She asks which missing detail would make the notice hardest to use. She also asks whether the wording should say that residents will maintain the square, or whether it should stay with the smaller request about keeping the route clear.

I look at the page from the doorway again. The route line is the part that disappears first, so I tell her it needs to be easier to see. The contact box is also still empty.

**CANDY:** The diagram should show where the bench is during the trial. And if there isn't a contact route yet, the page should say that instead of leaving a blank box.

**ISHA:** That gives me two real edits. I can make the route line clearer. I can't invent the person who receives comments.

She thickens the route line, moves the word *temporary* closer to the heading and leaves the review date blank until the residents confirm it. She removes the empty contact box and replaces it with a short sentence saying that the residents are still deciding how to receive comments. The notice now explains what is known without pretending the remaining questions have been settled.

Isha revises the layout. She makes the route diagram larger, keeps the word *temporary* beside the heading, and leaves the review date visibly marked as awaiting confirmation. She removes a decorative border that was taking attention away from the information.

She also replaces the broad maintenance sentence with the narrower request to keep the walking route clear. Devika's note stays beside the draft: a report is not a repair promise, and a temporary arrangement is not a permanent duty. The contact line remains blank until the residents decide whether there is a real channel to name.

Isha prints the revised page in two sizes. The first is the size she would normally use for a noticeboard. The second is smaller, because she wants to see whether the page can remain readable without taking over the board.

She places the larger version on the wall near the doorway and steps back. The heading is easy to read. The diagram is clearer, but the line showing the route still disappears where it crosses the bench. She thickens that section and moves the label to the side.

Then she asks me to stand farther away and read the notice as if I were passing the board on my way somewhere else. I can read the heading and the temporary status. I can see the bench. I cannot read the smaller sentence about the contact method.

**ISHA:** That's the part people will want when something goes wrong.

She tries a second layout with the contact sentence moved higher. It becomes easier to read, but the diagram is pushed lower. She does not immediately decide which version is better.

**ISHA:** I can make the contact line larger. But if there isn't a real contact route, making the blank space bigger doesn't solve anything.

I look at the sentence about the contact method. It is better than a blank box because it tells someone the question has not been forgotten.

**CANDY:** I'd say plainly that the residents are still deciding. A blank space looks like an error.

**ISHA:** Then that's what I'll keep. No name, no phone number, no imaginary group chat.

She pins both print sizes side by side for a moment and compares them from the doorway. The larger version is easier to read, but it takes more space. The smaller version fits neatly, but the route line and the temporary status become less obvious.

**ISHA:** The page doesn't have to look elegant from here. It has to make sense to the person who sees it for five seconds.

She chooses the larger version for the trial notice. The smaller version can remain in her folder as a reference. The decision is based on the reading distance, not on which page looks more finished on the table.

I ask whether she is happy with it now.

**ISHA:** I'm happier with the reading order. The content still has questions. That's not a design failure.

She explains that she could make the page look polished in another hour, but polishing the wrong information would only make it harder to change later. She is learning to separate a layout that is ready to be reviewed from a layout that is ready to publish.

If Isha is already known, she says she has been trying to make the notice readable from the entrance without turning it into a warning. If Candy has not met her, the draft can still be read as a self-contained notice. The scene must not claim that Isha personally explained it or set a meeting flag unless the actual introduction occurs.

She saves the draft for the residents to review. She does not send it as a final notice or claim the contact method has been settled. Devika can check the wording later; the residents still own the decision about how they want to receive comments.

**ISHA:** The page should help someone understand where things stand. It doesn't have to pretend every question has an answer.

The person arriving late has not been asked to catch up on every conversation. They can understand that a temporary layout is being tested, what the visible change is, and which details are still awaiting a decision.

**Continuity and consequence:** The selected design priority may be recalled in later visual-material scenes, but it does not create a new notice system or assign Isha responsibility for public communication. Devika's wording remains a written contribution, not a meeting. Do not invent a contact channel, review date, rota or repair obligation.

---

## C2-26 — A game without a host

**Provisional window:** Thursday 25 June, evening.  
**Location:** Nayak home, where Rohan is scheduled to be around.  
**Cast:** Rohan; other family members only if naturally present.  
**Mainline role:** Let Candy and Rohan share an activity without making Rohan responsible for hosting or Candy responsible for accepting every invitation. Establish a friendship that can include play, conversation or an ordinary quiet evening.

**First-meeting recovery:** If Candy has not met Rohan before this visit, reuse the brief introduction from C2-58 exactly once before the game conversation, set `met-rohan` and the first-meeting memory, and do not imply that Candy saw the earlier invitation draft.

Rohan has a controller beside him, but the screen is paused. He is scrolling through a list of games without choosing one. A glass of water sits near the edge of the table, and a second controller is still in its charging dock.

**ROHAN:** I keep making plans that need a spreadsheet.

I ask what happened to the game night.

**ROHAN:** Nothing happened. That's the problem. I planned it so carefully that I spent the whole evening checking whether everyone was having fun.

He puts the phone down and leans back.

**C2-58 callback — display exactly one line when its matching memory exists; otherwise omit this block. These are updates to Rohan's invitation, not evidence that the group has met again:**
- `r2-invite-one-game`: **ROHAN:** I kept the invitation to one game. It feels less like I'm trying to plan everybody's evening.
- `r2-invite-delegate`: **ROHAN:** I left room for someone else to choose the next game. I don't have to decide every round.
- `r2-invite-open-time`: **ROHAN:** I removed the schedule. People can decide when they're ready to leave.
- `r2-invite-unsent`: **ROHAN:** I left the message unsent. I still want to see them; I just don't need to force a plan tonight.

If Candy missed C2-58, omit the callback entirely and let Rohan describe the earlier group night as below.

**ROHAN:** I had a list of games, a time for each one, a backup in case somebody didn't like the first one. I even thought about snacks. Then two people arrived late, one person wanted to leave early, and I started trying to rearrange everything while we were supposed to be playing.

He says the people were fine. He enjoyed seeing them. What he did not enjoy was feeling responsible for every pause. If someone looked at their phone, he wondered whether they were bored. If a round ended early, he rushed to choose the next thing. By the time everyone left, he was too tired to play anything himself.

**ROHAN:** I want people to feel welcome. I don't want to be the person managing their evening.

The controller is still beside him. He looks at the paused screen, then at the list of games.

**CANDY:** Then don't organise anything tonight.

Rohan gives a short laugh.

**ROHAN:** That is a very simple solution.

**CANDY:** We can play one round. That's not an event.

**ROHAN:** One round I can manage.

He scrolls past the game he had chosen for the group. It has too many settings and takes several minutes to explain. Instead he picks a game with short rounds and controls that are easy to understand. He gives Candy the second controller and demonstrates the basic movement once. He does not explain every possible move.

The first round starts before he has finished describing one of the buttons. Candy presses the wrong one, and the character on screen walks straight into an obstacle.

Rohan laughs, not loudly enough to make it feel like a performance.

**ROHAN:** That's one way to test the wall.

**CANDY:** I was checking whether it was solid.

**ROHAN:** Very thorough.

He shows the control again, then lets Candy try without hovering over his hands. The next round goes better. They do not win, but Candy understands what the game is asking him to do. Rohan stops himself from explaining a shortcut until Candy asks about it.

**ROHAN:** I like games where people can talk while they're playing. I don't mind competition. I just don't want someone to feel like they're being trained for an exam.

He says he sometimes chooses the easiest game in a group because he wants everyone to stay comfortable. Then he realises he has not chosen anything he personally wanted to play. He is trying to notice that before the evening is already underway.

**CANDY:** Do you still want to have everyone over again?

**ROHAN:** Yes. I liked having them here. I just don't want to spend the whole time checking whether the plan is working.

He says he would rather send one invitation and let people answer honestly. If someone arrives late, they can join the next round. If someone leaves early, the game can continue. A pause does not mean the evening has failed.

The next round is closer. Rohan wins by a small margin, then looks at the screen as if he is deciding whether to make a joke about it.

**ROHAN:** I could say I let you get comfortable first.

**CANDY:** You could.

**ROHAN:** But I won't. It was close.

He starts another round, this time choosing a short co-operative level rather than a competition. One character has to hold a switch while the other crosses a narrow moving platform. Rohan explains the timing once, then leaves the controller in my hands. I press too early. The platform moves before his character reaches it, and both of us fall.

He laughs, then waits for the level to restart. He does not reach over to take the controller or explain the mistake before I have worked out what happened.

**CANDY:** I thought the switch was the important part.

**ROHAN:** It is. Just not before I get there.

The second attempt works. I hold the switch until he signals, then move across after him. It is a small success, but Rohan gives it the same attention he gave the earlier mistake. He says the level is easier when both players trust the other to do their part.

**ROHAN:** That's probably what I forget when there are more people. I start watching everybody instead of playing with them.

He puts the controller down to get more water. The pause does not feel like a problem that needs to be solved. Candy looks at the list on the screen. There are several games he has never tried, and Rohan has played most of them, but neither of them starts planning which one should come next.

Rohan says he likes having people around, but he is learning that being a good host does not mean filling every quiet second. Sometimes people want to play. Sometimes they want to talk. Sometimes they are ready to go home. He can enjoy the time without taking responsibility for what everyone else feels.

**ROHAN:** I used to think if I didn't keep things moving, people would get bored and stop coming. Maybe they just need to be allowed to have their own evening.

He saves the game. There is no promise to meet on a fixed evening. He does not ask Candy to become a regular player or help organise the next group night. The friendship has room for another game, another conversation or a quiet night when neither of them feels like arranging anything.

Rohan looks at the console menu once more before I leave. There is a game lower down the list that he has not opened in a while. He says it takes longer to learn, but he likes its slower pace. He had left it out of the group invitation because he thought it might be too complicated for people who only wanted to drop in.

**ROHAN:** Maybe I can play that when I don't have to explain it to anyone.

He opens the game and lets the title screen sit for a moment. The music is quiet, almost easy to miss under the fan. He says he used to think a good evening was one where everyone had the same amount of fun. Now he is not sure that is possible, or even necessary. One person can enjoy a game while another prefers to watch. Someone can leave early and still have had a good time.

I ask whether he will send the shorter invitation.

**ROHAN:** Yes. I just need to check that the day works. Then I'll send it and stop editing it.

He does not ask me to read the message again. He has already decided what it needs to say. The rest is a matter of letting the people he invites answer for themselves.

He picks up the controller and starts the slower game. I stay for a few minutes while he works through the opening section. He does not narrate every move or explain the story unless I ask. When I do ask, he gives me the short version and returns to playing. The silence between questions is comfortable.

For the first time that evening, Rohan is not checking whether the activity is working for somebody else. He is simply playing something he likes. The console's light changes across the wall as the screen moves from one scene to another.

When I stand to leave, he pauses the game.

**ROHAN:** Thanks for not making me plan another plan.

I tell him it was one round.

**ROHAN:** Exactly. One round was enough.

He smiles and unpauses the game after I reach the doorway. The next evening with his friends is still only an invitation he intends to send. This one has already been good without needing to become anything larger.

As Candy gets ready to leave, Rohan points to the second controller.

**ROHAN:** It's charged, by the way. If you feel like another round some other time.

He says it as an invitation, not an appointment. Candy does not have to answer with a date.

**Continuity and consequence:** Accepting the game creates a small shared-activity memory, but this scene's narrative progression does not depend on Candy becoming a regular player. The matching C2-58 callback is conditional and one-shot; if C2-58 was missed, no invitation outcome is invented. Do not turn this into a scheduled weekly event, make Rohan a permanent host or require Candy to manage the group. Tara and Isha are not present in this Thursday-evening encounter; their rehearsal/catch-up material remains in its separate schedule-valid scenes.

## C2-36 — The day before the trial

**Provisional window:** Friday 26 June, afternoon.  
**Location:** Town square.  
**Cast:** Candy alone; no resident is required.  
**Mainline role:** Let Candy approach the trial as an ordinary user, not as an organiser or assigned observer. Bring the different kinds of information together without making him responsible for the result.

The square looks almost unchanged. The bench is still where it was earlier in the week. The noticeboard has a cleaner sheet, but the old pinholes remain around its edges. A temporary mark sits beside the bench, faint enough that someone could miss it if they were not looking.

I stop near the entrance and read the notice. It says the layout is being tried, not finalised. The walking route should remain clear. The bench may be adjusted. The review date is still waiting to be confirmed.

The page is easier to read than the first version. I can understand what is happening without knowing every conversation that led to it. I still do not know what the residents will decide afterwards, and the notice does not pretend otherwise.

A person comes through from the lane with a folded shopping bag. They stop at the board and read the heading, then look towards the bench.

**PASSER-BY:** Are they moving that tomorrow?

I say the residents are trying a temporary arrangement. The note says the bench may be adjusted, but it does not say that a permanent change has been decided. I do not know who will be here tomorrow or exactly what they will try.

The person looks at the seat again. They say they sometimes wait there for someone after work. The shade is useful at that hour, but they have also had to move their bag when people come through behind them. They are not asking me to take a message or promise that the bench will stay. They only want to know whether the notice means the seat is no longer for ordinary use.

I read the line again. It says the route should remain clear; it does not say that people cannot sit or pause. I tell them that is how I understand it. The person nods, folds the shopping bag more tightly and continues towards the market lane.

I could try to explain what the residents should do with that comment. I don't know enough to do that. I also don't need to turn the person's question into a report. They have read the notice and can decide whether they want to speak to one of the residents when they happen to meet.

For a moment I wonder whether the note should say more. Then I remember that it is meant to describe a temporary trial, not answer every possible question before anyone has used the space. It can be clear about what is happening and still leave room for people to ask something later.

I walk through the space as I normally would. The path is clear. From the entrance, the notice is easy to see. From the green-path side, I have to turn slightly to read it. I stop beside the bench, then walk around it with enough distance to avoid brushing the edge.

I sit for a moment. The shade is comfortable. From the seat, I can see the lane and the entrance. When I stand, the route looks narrower than it did while I was sitting. I try the approach from the other side. It is not difficult, but I notice that I naturally move closer to the tree.

The drawings Ananya showed me come back to mind. They made the trade-off visible, but they could not tell me how it would feel to sit here and then stand up while someone else was passing. The photographs Meera considered taking could preserve a view, but they could not tell anyone what a person in the frame thought. The notice can explain the trial, but it cannot make every question disappear.

I look at the temporary mark beside the bench. It is only a reference. It does not mean that every movement away from it is a mistake. Someone may need to shift the bench slightly to make room for a bag or to sit in a different patch of shade. The useful question is whether the route remains clear and whether the place still works for the people using it.

The trial is meant to show what happens when people use the space. It is not a performance, and nobody is waiting for me to arrive with a report.

I walk towards the green path and look back once. The square is still a place where someone can sit, wait, cross or pause. Tomorrow may change how the residents understand it, but it does not have to become a special event.

If I happen to pass while the bench is occupied, I may notice whether the route still feels comfortable. If I come through at a different hour, I may notice how the shade has moved. I do not need to count people, photograph the space or turn the day into an inspection. The residents can observe what they need to observe while I go about my own day.

I leave the question open. The trial may reveal something nobody thought to ask in advance. I do not need to decide which result would count as success, and I do not need to promise that I will attend for a certain amount of time. If I am there, I will use the square as I normally would. If I am not, the people who are there can still tell the residents what they experienced.

Tomorrow is not a launch, a performance or a vote. It is an ordinary day on which the residents will pay attention to a place they already use.


**Continuity and consequence:** This is a Candy-only preparation beat. It must not set attendance, observation or volunteer flags. The selected intention is a light callback, not a task tracker. The Saturday trial proceeds whether Candy attends or not.

---

## C2-21 — The work that cannot be promised

**Provisional window:** Friday 26 June, evening.  
**Location:** Shetty home, where Kiran is scheduled to be available.  
**Cast:** Kiran; Devika's written wording note may be present, but Devika is not physically in the scene.  
**Mainline role:** Apply Kiran's earlier professional boundary to one specific report. This is a practical follow-through, not another introductory explanation of inspection and maintenance.

Kiran has returned from a site visit. His work bag is beside the chair, and a rolled drawing is tucked under one arm. A photograph is open on his phone.

It shows one paving stone near the edge of the square. The angle is close enough to show that the surface is uneven, but it does not show what lies beneath it.

**KIRAN:** Someone sent this because the stone looks loose. They want to know whether it needs fixing.

He turns the phone towards me, then puts it down.

**C2-44 callback — use exactly one path:**
- **If Candy saw C2-44:** **KIRAN:** We spoke about this before. A photograph shows the surface; it doesn't tell us what's underneath.
- **If Candy missed C2-44:** **KIRAN:** This image shows an uneven surface. It doesn't tell us the cause or whether anyone has inspected it.

Do not include both lines.

**KIRAN:** What can we actually say from this picture?

I look again. The edge of the paving stone is raised slightly. The surrounding surface is partly visible, but the photograph is close and cuts off the rest of the path.

**CANDY:** The stone looks uneven near the edge. That's all I can tell.

Kiran nods.

**KIRAN:** Good. That's a useful report. We don't need to add a reason we haven't checked.

He says the person who noticed it has already done the useful part by identifying the location and sending a picture. They do not need to step on it repeatedly, lift it or test it. The next step belongs to whoever is responsible for the area and can arrange the right assessment.

A message appears beneath the photograph. The sender asks whether Kiran can come and fix it when he has time.

Kiran reads it once. He does not look annoyed, but he takes a moment before replying.

**KIRAN:** This is where a friendly answer can become a promise.

He says he can help make the report clear. He cannot agree to a repair from a photograph, and he does not want the sender to tell other residents that the paving has been inspected.

Kiran reads the photograph again before sending anything. He writes the location, the visible condition and the time it was noticed. He leaves the cause blank. The paving stone is uneven near the edge of the square; the image shows its position, but it does not tell him why it has shifted or whether the surface beneath it needs repair.

**CANDY:** Should the report ask someone to inspect it?

**KIRAN:** It can ask for an assessment. It shouldn't say that I have accepted the work.

He adds a short request for the person responsible for the area to decide what inspection is appropriate. If a temporary warning is needed, that person can arrange it for the exact spot. Kiran does not put up a barrier or claim that the whole path is unsafe. He does not mark the paving as repaired or inspected.

The reply is short. The sender can clarify what the photograph shows, but has not agreed to inspect or repair the paving. The next step belongs to whoever is responsible for the square.

I ask whether he is worried that the sender will take the reply personally.

**KIRAN:** They may be disappointed. That's different from being wronged. I would rather explain the limit now than let them rely on a promise I didn't make.

He puts the phone face down and returns to the rolled drawing. His workday has followed him home, but he is beginning to put it away.

**CANDY:** Does it get tiring, having to explain that?

**KIRAN:** Sometimes. But I don't want to become the person everyone waits for before they can report something. They can notice it, tell the right person and carry on with their day.

He says the same rule applies to himself. He can explain what he sees because he has experience with building work, but that does not make him the inspector for every shared place in town. If he takes responsibility for a task, he wants to know what it includes and who has agreed to it. A vague promise can make other people wait for something that was never arranged.

He does not ask me to check the square again or keep track of the report. The concern has a clear description and a next step, but it has not become a repair, a safety certificate or a maintenance rota.


**Continuity and consequence:** This is the later, specific application of C2-44's general boundary. If C2-44 was missed, Kiran supplies only the short context needed to understand this report. No inspection, repair, safety certification or volunteer duty is created. Devika's wording note, if present, remains a written contribution; she is not physically in the scene.

## C2-37 — The hour after the first try

**Provisional window:** Saturday 27 June, evening, after C2-12.  
**Location:** Town square.  
**Cast:** Tara, who is scheduled to be taking a break after music-group rehearsal; no other group member is assumed present.  
**Mainline role:** Give the first trial a specific, modest result and let Tara's own creative perspective enter naturally without making her part of the residents' decision.

The square is quieter now. The chalk is faint in one place where shoes have crossed it. The bench has shifted a little from where it began, not enough to make the layout unrecognisable, but enough to show that people have adjusted it while using the space.

**First-meeting recovery:** If Candy has not met Tara before this scene, reuse the introduction from C2-48 exactly once, set `met-tara` and the first-meeting memory, and do not imply that Candy attended an earlier rehearsal.

Tara is sitting near the edge of the square with her bag beside her. She has come from rehearsal and is taking a few minutes before heading home. A folded sheet of music sticks out of the side pocket. She is rubbing a small mark from her thumb, probably ink or pencil.

**TARA:** I saw the bench was in a different place when I came through earlier. Is that part of the trial?

I explain that the residents are trying a temporary arrangement. The first day has not produced a final answer. One person passed comfortably when the bench was empty, but another had to slow down when it was occupied.

Tara looks towards the path.

**TARA:** So it worked, but not in exactly the same way for everyone.

I say that is about right.

She watches someone cross the square, then looks back at me.

**TARA:** That's a useful difference. If you only ask whether people got through, the answer is yes. If you ask whether they had to change what they were doing, you get a little more information.

She tells me the group had a similar moment during rehearsal. They tried a transition that sounded fine when one person played it alone, then felt crowded when everyone joined in. Nobody had made a mistake. The arrangement simply needed another look.

**TARA:** You only find that out when people actually use it.

She is not offering to advise the residents. She is recognising the difference between an idea on paper and something shared by several people.

I ask whether the rehearsal went badly.

**TARA:** No. It went fine. That's why it was annoying. It was almost right, which means you can spend ages changing tiny things that nobody else notices.

She says one part of the arrangement keeps pulling her attention. When she plays it alone, the transition feels smooth. When the group comes in, she has to choose between holding her part steady and listening for the others. She remembers the two short versions she recorded earlier in the week.

**C2-48 callback — use exactly one path:**
- **If Candy saw C2-48:** Tara says she brought both versions to rehearsal as planned.
- **If Candy missed C2-48:** Tara gives a brief recap: she had been deciding whether to send a preview or wait until the group could hear the transition together.

The group listened to both versions in context. One player preferred the longer pause because it made the transition clearer; another preferred the shorter because the full arrangement carried the phrase forward. Tara did not turn those comments into a vote. They tried both during the run-through and noticed that the longer pause worked when the previous phrase was soft, while the shorter worked when the full section had more energy. She has not settled the final arrangement, but she has learned that the answer depends on context, not on which isolated recording sounds cleaner.

**TARA:** I can keep adjusting it forever if I don't stop myself. But I don't have to decide alone, either.

She is not asking me to judge the music. She is trying to decide when another revision is useful and when she is simply repeating the same question.

Tara says the first run was useful, even though it was not perfect. One moment stood out: when the bench was occupied, the walking route narrowed enough that someone had to adjust their path. She does not call the whole trial a success or failure. One moment can show where the next observation should happen without proving that the entire arrangement is wrong.

**CANDY:** Would you move the bench back straight away?

**TARA:** Not from one moment. I'd want to know whether it happened again, and whether it changed at another hour. A first rehearsal wouldn't make me rewrite the whole arrangement.

She says the residents can keep the current version for one more full run and listen for the same problem in context. If the same thing happens again, they can compare the two observations. If it does not, they will still have learned something about how the space is used.

Tara takes her phone from her bag. She has a short recording from rehearsal, only a few seconds long. She plays it quietly enough that it does not take over the square.

**TARA:** I kept changing this transition after everyone left. It sounded fine when I played it alone, but I couldn't tell whether it worked with the rest.

She says the group has a version everyone understands now. It is not perfect, but they have stopped treating every private recording as a new candidate. The question is whether the transition gives everyone enough room when they play it together.

I ask whether she still likes the transition.

Tara listens once more.

**TARA:** I like the idea. I'm still learning whether the timing works for everybody. Those aren't quite the same question.

She says she will bring the current version to the next group rehearsal and let everyone hear it in sequence. If there is a real problem, they can compare it with the earlier version once, then choose what to practise. She does not want another week of messages where every person suggests a different change before they have heard the piece together.

**TARA:** We kept our rehearsal version for now. We'll hear it again with everyone next time. No point changing it five times before we know what the group needs.

She adjusts the strap on her bag and stands. The residents have one real observation to compare with the drawings. Tara has her own unfinished work to return to. Neither has to turn a first attempt into a final answer tonight.

I look once more at the square. The bench is not exactly where it started. The route is still open. The chalk mark is fading. Tomorrow, people may move the bench again for reasons that have nothing to do with the trial. That will not automatically mean the arrangement has failed.

Tara's recording is saved. The residents' observation is still one observation. Both can be useful without becoming a verdict.


Tara takes the folded music sheet from her bag and smooths one corner against her knee. There are pencil marks above two bars and a small question mark beside the transition. She has not written a final instruction because she wants to hear what happens when the group plays it together again.

**CANDY:** Do you usually keep changing things after rehearsal?

**TARA:** I used to. I'd get home and remember one part that sounded wrong, then I'd try to fix it before anyone else had even heard the recording.

She says the habit came from wanting to be prepared. If she arrived with a polished version, she thought the group would spend less time correcting her. But the more she practised alone, the more attached she became to the version in her head. When someone suggested a different timing, she heard it as a problem with the work rather than information about how the group was playing.

**TARA:** I wasn't trying to control it. I just didn't want to waste everybody's time.

She looks down at the pencil marks. The group has its own strengths and limits. One member can hold a steady rhythm through a complicated transition; another hears changes in the melody before anyone else. Tara has learned that the arrangement improves when those differences are allowed to matter. It also means she cannot prepare every answer in advance.

I ask whether she told them that she had been changing the transition alone.

**TARA:** Not exactly. I said I had two versions. That's easier than saying I was overthinking one part for three days.

She smiles at herself. At rehearsal, the others did not make a big deal of it. They listened, tried the alternatives and explained what each one did to the full piece. Nobody told her that her first idea was bad. They helped her hear where it worked and where it crowded the next part.

She folds the sheet along its old crease, then opens it again.

**TARA:** I think I need to bring them a question next time, not five finished answers.

The question is simple: should the transition give the next player more room, or should it carry the phrase forward? She wants the group to try both in the same run-through. If they hear a clear difference, they can decide together. If the difference disappears once everyone is playing, she can stop spending time on it.

I ask whether she worries that asking for feedback will make the piece less hers.

**TARA:** No. It would be less mine if I stopped listening and only wanted them to play what I imagined. I'm still responsible for my part. They're responsible for theirs. The arrangement is what we make when those parts meet.

She puts the sheet away. The answer is not a new rehearsal schedule or a promise that the group will agree. It is a better way to use the next rehearsal: test one question in context, listen to what each person notices, then decide whether anything actually needs to change.

A bicycle passes at the far edge of the square. Tara waits for it to clear before standing, then adjusts the bag strap on her shoulder.

**TARA:** I should go. If I'm late, Amma will assume rehearsal ran over again.

She says it lightly. She has not asked me to walk her home, and I do not turn the moment into a promise to meet at the next rehearsal. She is going back to her own evening with a question she can take to the group.

Before leaving, she glances at the bench and the faint chalk line.

**TARA:** It's strange. The first version can be useful even when you change it. You don't have to pretend it was perfect to be glad you tried it.

She heads towards the lane. The sheet of music is folded inside her bag, not discarded. The group will hear the transition again when they are together. Until then, Tara has given herself permission to stop rehearsing the same uncertainty alone.

**Continuity and consequence:** Tara's rehearsal decision belongs to her and her group. The scene must not make her responsible for the square or imply that her music-group members attended the trial. The selected response can be recalled in a later rehearsal conversation, but no permanent rehearsal version or neighbourhood decision is locked by Candy's advice.

---

## C2-28 — Two hours, two different squares

**Provisional window:** Sunday 28 June, with two independent segments: morning on the green path, then afternoon at the town square if the player visits.  
**Location:** Green path in the morning; town square in the afternoon.  
**Cast:** Meera may be present on the green path if her first-meeting recovery or prior introduction makes her available; the afternoon observation is Candy's.  
**Mainline role:** Bring the trial observations together across two different periods and choose one limited next step. This absorbs the busy-hour and revision candidates C2-38 and C2-39. The two segments must use separate triggers and safe resume behaviour; never hold one scene open across a world-period advance.

### Morning segment — The quiet view

The morning begins on the green path. The trees are still holding the cooler air from the night, and the square is quiet beyond them. If Meera is present, she is checking the light near the trees, but she has not lifted her camera. She asks whether I want to walk towards the square.

If this is Candy's first proper meeting with Meera because the earlier introduction was missed, reuse the first-meeting dialogue from C2-17 exactly once before the quiet-view conversation. Set the meeting flag. Do not add a second introduction or imply that Candy has already seen her photographs. If Meera is already known, skip the introduction and begin with the photographs. If she is unavailable, Candy makes the walk alone.

The first visit is quiet. The bench is mostly in shade, and the path is clear. From the entrance, the noticeboard is easy to see. The route looks comfortable.

**Meera-present variation — include only when Meera is met and scheduled at the green path:**

Meera asks what a photograph would leave out if she recorded the square now.

I say it would not show how the place feels when people are there.

**MEERA:** Exactly. An empty view can show the layout. It cannot tell us whether the layout works when people use it.

She keeps the camera down. We look at the bench from the green-path side. The tree and the seat line up differently from this angle. The route is still open, but the approach feels narrower than it did from the entrance.

Meera says she can record the physical arrangement later, but she does not want to use a photograph as a substitute for watching how people move. She also does not want the camera to turn an ordinary passer-by into evidence for a decision they never agreed to.

I ask whether she thinks the residents should choose the bench position today.

**MEERA:** They can choose a next step. They don't have to pretend it answers every question.

**Candy-only variation — include only when Meera is unavailable:**

I make the same comparison on my own. The square looks clear from the entrance. From the green path, the tree and bench overlap. Neither view is false, but each leaves something out.

I leave the path before the day gets busy. The morning segment ends here. The game does not keep me in the location or advance time automatically. I can go home, visit another place or spend the rest of the morning however I like.

### Afternoon segment — The busy view

If I visit the town square later that afternoon, the scene begins independently. It does not assume I stayed on the green path or followed Meera. The square is busier now. A person is reading the noticeboard. Someone else is waiting near the tree. Two people approach from opposite directions and slow down as they reach the bench.

The temporary arrangement has not stopped them passing. It has made one of them step closer to the edge than they expected. A person turns back to retrieve something left beside the bench, and the route changes again.

I remember the morning view if I saw it. If I did not, I can still understand the afternoon on its own: the path is open, but the turn is tighter when two people approach at once.

The bench has shifted a little from where it began. Someone has moved it to make room for a bag, then left it in a position that still keeps the route open. Nobody has called a meeting to correct it. The adjustment is small, and the space is still usable.

The residents' notes are short. One describes the route near the occupied bench. Another records that the notice was easy to see from the entrance but harder to read from the green-path side. A third says the open patch remained useful after the afternoon became busy.

The notes do not say that everyone agrees. They describe what happened. The residents have learned that the bench can move a little without becoming a new rule, provided the walking route remains clear. The exact position is still adjustable; the point is not to freeze the square in a diagram.

If I did not see the morning view, the noticeboard note gives me the basic comparison: the entrance view was clear, while the green-path approach made the bench look closer to the route. It does not pretend I witnessed it myself.

I stop beside the noticeboard long enough to read the rest of the sheet. The first lines describe the trial in plain language: the arrangement is temporary, the bench may be adjusted, and the open patch has not been assigned a permanent use. There is no list of people responsible for watching the square. There is no suggestion that someone must attend every review to have an opinion.

A man standing near the board reads the heading twice. He looks towards the bench, then back at the paper.

**MAN:** So they're still trying it?

I say that is how I understand it. The note describes what the residents are observing, not a final decision. He nods and says he sometimes sits there after walking back from the market. The shade reaches the bench at a useful time, but he has also had to move his bag when people pass close behind him. He does not ask me to decide which matters more. He reads the note once more and walks towards the shop lane.

A little later, a woman arrives with a folded umbrella tucked beneath one arm. She pauses near the open patch while a child rides a small bicycle in a slow loop. The child turns before reaching the bench, then stops to look at something near the tree. The woman waits without calling across the square. When the child starts again, she moves towards the path.

The open patch has not been given a special purpose. It is simply space that can be used in different ways without needing to be filled. I notice that the bicycle can turn there, while the person with the umbrella can wait without standing in the walking line. Neither use lasts very long. A few minutes later, both have moved on and the patch is empty again.

Two people approach the bench from opposite directions. One slows and shifts towards the tree. The other moves their bag closer to their side. They pass without speaking. It is a small adjustment, not a dramatic obstruction, but I can see why someone might record it. The route works. It also asks people to notice one another for a moment.

I look back at the notes. They are not trying to turn these moments into a score. One records the narrow turn when the bench is occupied. Another says the notice is easier to read from the entrance than from the green-path side. A third describes how the open patch remains useful when the square becomes busier. They are different observations, not three votes for one answer.

The paper does not say that everyone who uses the square has been asked. It does not claim that the people passing through agree with the residents. It only tells someone arriving now what is being tried and what remains undecided. That seems more honest than a notice that sounds finished.

I stand near the edge of the path for another minute. The bench is still useful to the person sitting there. The open patch is useful to the child who has already left. The route is usable, though not invisible; people adjust when they meet. I cannot tell from one afternoon whether the bench should move, whether the notice needs a different position or whether the residents should leave the arrangement alone for longer. I can see what each question is asking.

**CHOICE — What should the residents try next?**

- **Move the bench slightly and observe the route again.**  
  The adjustment is reversible. It gives the residents a clear comparison without claiming the new position is final. The seat may lose a little shade, but the path has more room near the turn.

- **Keep the bench where it is and improve the notice from the green-path side.**  
  That may solve an information problem without changing the physical arrangement. The two questions should not be confused. The notice can be made easier to see while the bench remains in its current position.

- **Leave the open patch untouched and record that as an intentional choice.**  
  Not adding furniture is not the same as forgetting the space. The open area remains available for passing, pausing or play. Nobody is asked to give it a permanent purpose.

- **Make no further change until the residents have more observations.**  
  Waiting is also a decision. The current arrangement remains temporary, and nobody is assigned to monitor it. The residents can continue using the space without treating every small movement as a new test.

If Candy chooses to wait for more observations, the residents still review the notes and decide what information would help them later. The scene does not make Candy the organiser or the person responsible for collecting observations.

The next step is written in plain language. It records the selected limited action, not a permanent instruction. The surface concern remains separate and still needs the appropriate inspection route. The trial has not solved drainage or created a maintenance duty.

**Conditional outcome — use only the paragraph matching Candy's C2-28 choice; never combine these outcomes:**
- **Bench moved:** The note records a small, reversible bench adjustment and another look at the walking route. The seat may lose a little shade, but the turn has more room.
- **Notice improved:** The bench stays where it is. The note records that the next test is making the notice easier to see from the green-path approach, without treating a visibility problem as a layout problem.
- **Open patch preserved:** The note records that the open patch will remain unassigned. It stays available for passing, pausing or play rather than receiving furniture simply to make the plan look complete.
- **Wait for more observations:** The current arrangement remains provisional. The residents make no new physical or notice change until they have a clearer reason to do so.

Whichever limited step is selected, nobody orders permanent furniture, calls a contractor or receives a new maintenance duty. The two periods have not produced one perfect answer. They have given the residents a more useful description of what changes between a quiet hour and a busy one, and a next step that remains reversible.

**Safe resume and continuity rules:**
- Morning and afternoon are separate scene triggers. The morning segment completes within the morning period; it never waits for the afternoon.
- The player may take the green-path morning segment or the optional Shetty-home C2-41 route with Deepa and Kabir. Do not require both in the same period.
- The afternoon segment can run after either morning route or if the morning was missed. If the morning segment was missed, the noticeboard note supplies a neutral summary without claiming Candy witnessed it.
- If Meera is unavailable, the morning remains a Candy-only comparison. Do not spawn her outside her scheduled window.
- The selected afternoon choice is the resident's provisional next step, not a permanent layout flag or a repair status.
- C2-38 and C2-39 are absorbed here. They must not create extra encounters or repeat the same bench discussion.

---

## C2-32 — The hour when nobody stops

**Provisional window:** Sunday 28 June, evening.  
**Location:** Grandparents' veranda.  
**Cast:** Candy, Ajja and Ajji, both at home during the evening.  
**Mainline role:** Give Candy a quiet family moment and show Ajja and Ajji disagreeing comfortably about a small household detail without turning every difference into a lesson.

The square is nearly empty when I pass it on the way home. The bench is unoccupied. The tree moves slightly in the evening air. Nothing looks wrong. There simply isn't anyone there at that moment.

At home, Ajja is on the veranda with the radio playing softly. Ajji is moving a small seat away from the doorway. It is one of the light wooden ones that can be carried with one hand. Ajja looks up from his chair.

**AJJA:** I thought we were keeping it there.

**AJJI:** We were. It keeps getting in the way when someone carries something through.

**AJJA:** It is easy enough to move.

**AJJI:** Then it is easy enough to put back.

They both pause. Ajja says he likes having the seat near the doorway because he can sit there after his walk. Ajji says she likes the passage clear, especially when she has a tray or a bag in her hands. Neither is angry. They are describing two ordinary uses of the same space.

I ask whether they want me to move it.

Ajji says I can if I want, but she does not want to make it my job. Ajja says it is not heavy. They look at each other, then at the seat.

I reach for the seat, but Ajji lifts one hand.

**AJJI:** Leave it. If we move it every time someone passes, we will spend the evening moving furniture.

Ajja looks at the narrow space beside the doorway.

**AJJA:** It was fine there yesterday.

**AJJI:** Yesterday nobody carried the tray through while you were sitting on it.

He glances at the seat, then at the doorway. I move it towards the veranda wall, leaving enough room for Ajja to pull it closer when he wants to sit. Ajji walks through the passage with the empty tray she has been carrying. She does not have to turn sideways.

**AJJI:** That works for tonight.

**AJJA:** Tonight, then.

He tests the seat, moving it a little nearer to the wall. Ajji checks the passage once more and returns to the kitchen. Neither of them treats the small adjustment as a permanent decision. The seat can move again tomorrow if the space asks for something different.

The seat is left beside the veranda wall. Ajja turns the radio down when I sit nearby, but does not switch it off.

After a while, he asks whether I expected the square to be busier.

I say I had imagined people would be there most evenings.

**AJJA:** Some evenings, yes. Not every evening.

He says he likes having somewhere nearby where he can sit for a few minutes without needing to make plans with anyone. Sometimes he wants to talk. Sometimes he wants to watch the lane and go home. He does not expect the square to provide company every time he visits.

I ask whether he minds when someone he knows walks past without stopping.

**AJJA:** Not at all. They may have somewhere to be. I may have nothing to say. We can still be neighbours.

He remembers that when I was younger, the visits were short. He used to point out things along the walk because there was always another place to show me before I went home. Now I am staying longer. He does not need to fill every quiet moment with a tour or an explanation.

**AJJA:** You don't have to make a visit out of every evening.

Before she sits, Ajji carries a tray through the doorway. The seat is out of the way now, but Ajja has shifted it just enough that he can sit without blocking the passage. Ajji checks the space as she walks past and gives a small nod. The compromise is not perfect, but it works for both of them tonight.

She puts the tray down and asks whether I have eaten enough. I say yes. She looks at the plate anyway, as if the answer is only one piece of evidence.

**AJJI:** You say yes very quickly.

**CANDY:** I did eat.

**AJJI:** I didn't ask whether you ate. I asked whether it was enough.

Ajja looks over the rim of his cup.

**AJJA:** This is a more difficult question than the bench.

Ajji tells him not to encourage me. She moves the tray closer and sits down for a few minutes. The conversation drifts to a small repair in the kitchen and whether the fan in the back room is making a new sound. Ajja says he will look at it tomorrow. Ajji says he can look, but she does not want him taking the cover off unless he has the right screwdriver.

**AJJA:** I have the right screwdriver.

**AJJI:** You have several screwdrivers. That is not the same thing.

He gives me a look that suggests this is an old argument. I ask whether they always disagree about small things.

**AJJA:** Only the important ones.

**AJJI:** He means the things I notice before he does.

Ajja laughs and leaves the radio playing. The disagreement is not resolved by one of them winning. The seat is where it works tonight. Tomorrow they may move it again.

Ajja asks whether the house feels different now that I am staying longer.

I say I am still getting used to the ordinary parts of it. When I visited as a child, there was always a plan: a meal, a place to go, someone to see. Now there are hours in between.

Ajja asks whether I remember the old visits clearly. I say I remember the outings better than the time spent at home. He says that makes sense. When I was younger, he used to plan the walk around what I might enjoy seeing. He remembers stopping at places that seemed ordinary to him because I wanted to know what was there.

**AJJA:** You used to ask what was around the next turn. Now you know some of the turns already.

Ajji says he is making it sound as if he took me on a grand tour every time. Some days they only went to the shop and came back. Ajja says those were the days when I asked the most questions because there was nothing else to distract me.

She remembers that I used to fall asleep in the car after a long outing. She does not describe it as a special memory; she says it was convenient because the house was quiet for a little while.

**AJJI:** We liked having you here. We also liked when you slept.

Ajja laughs. He says the longer stay is different because he can see what the days are like when nobody is trying to show me something. He likes that I can sit on the veranda without needing a destination. He does not want to turn that into a new expectation.

**AJJA:** You can come for a walk because you want to. You can also stay home because you want to. I don't need to keep you entertained.

Ajji says she has no intention of changing her cooking schedule to make every evening a family gathering. She likes having company, but she also likes finishing the kitchen and sitting down when she is ready. If Candy wants to help, he can. If he wants to eat and leave, that is fine too.

The conversation is not about whether the longer stay has made Candy a better grandson. It is about the fact that they have more ordinary time together than they used to, and they are learning how to let that time be ordinary.

**AJJA:** That's the part you didn't get to see before.

He says the house has its own routines, but I do not have to adopt all of them. I can join him for a walk, stay in my room, or sit on the veranda without needing a reason. He does not want the longer stay to become a schedule of things I am expected to do.

I ask whether he had imagined I would spend more time with him.

**AJJA:** I hoped we would. I didn't imagine we had to fill every hour.

Ajji hears him from the doorway.

**AJJI:** Good. Because I am not cooking for a tour group every day.

Ajja laughs. I do too. She leaves the tray and returns inside.

The radio continues at a low volume. Ajji finishes her work and sits for a few minutes. The three of us share the veranda without needing to keep a conversation going.

The small seat has not been permanently assigned to one place. Nobody has been given a new task. The evening ends with the ordinary comfort of a family that can disagree, adjust and leave one thing undecided.

**Continuity and consequence:** The seat's position is a temporary household detail, not a new furniture system or player chore. The conversation about the longer stay should reinforce that Candy is welcome without making family time an obligation. Ajja and Ajji remain affectionate and comfortable disagreeing; neither needs to become a source of constant wisdom or exposition.

## C2-42 — The shade changes before the day does

**Provisional window:** Monday 22 June, morning.  
**Location:** Shetty home, veranda.  
**Cast:** Deepa; Candy. Kabir is not assumed to be present.  
**Mainline role:** Give Deepa a distinct main-story perspective on shade, plants and the needs of people who use the square, without turning her into its gardener or organiser.

Deepa is moving two pots away from the edge of the veranda. One has a new shoot; the other has leaves with small rain marks. A school folder is open on the table, and a steel tumbler sits beside it. She shifts the first pot, checks the soil with one finger and turns it a little so the leaves face the light.

**DEEPA:** The square gets a lot of sun after eleven. People think the tree is enough shade, but the bench is on the wrong side once the light moves.

She is not talking about a design drawing. She has noticed the light changing across the place at different times, and she has seen people pause near the tree rather than use the bench. She says the shade is not a fixed object. The tree gives one kind of shelter in the morning; later, the shadow moves and the ground near the trunk can become crowded.

**CANDY:** Would more plants help?

**DEEPA:** Maybe. But plants need care, and people need room. I don't want to turn the place into a garden that nobody can walk through.

She points to the two pots. One would tolerate more sun than the other, but neither is suited to being left in a place where people might knock it over. She says a plant can make a corner pleasant, but it can also narrow a route if it is placed without thinking about how people pass.

The school folder catches her eye. She closes it, then explains that they have been discussing how children use shared spaces. Adults often decide what a place is for before asking the children who spend time there. Kabir thinks every empty patch is somewhere he can build something. Other children use the open area to invent games that change as soon as someone new arrives.

**DEEPA:** Sometimes the empty part is what lets them change the game.

She has seen children move away when someone needs to pass with a bag. They do not always need a marked play area. They need enough room to make a game, stop it, and start something else without being told that they are using the wrong part of the square.

She does not speak for every child. Some want to sit; some want to run; some only pass through with an older family member. A single plant or bench cannot solve all those needs.

She takes the school folder back and opens it to a page with a few notes. One is about children having room to make choices. Another is about adults asking questions before deciding what a space is for. She does not show Candy the whole folder; it is her work, and she has not finished it.

**CANDY:** Do you think the square needs a garden?

**DEEPA:** I think it needs to stay usable. A plant might help one corner. It won't make the whole place better by itself.

She says she enjoys looking after plants at home because she can see when they need water and move them if the light changes. A shared space is different. If she brings a plant there, someone else may have to notice when it dries out. She does not want a kind offer to become a silent obligation.

**DEEPA:** I can give something. I can't promise to be there every day to look after it.

She asks whether I have noticed the shade myself. I say I have seen people stand beneath the tree, but I have not paid attention to how long they stay. Deepa listens without correcting me. She says the point is not to collect one perfect opinion. It is to remember that people use the same place differently.

She returns to the school folder, but pauses when she sees a page with children's drawings. She has been asking students to draw a place they use often and mark where they like to wait, where they feel crowded and where they can move freely. The drawings are not being used as a formal survey. She wanted to see what children notice before an adult explains what the space is supposed to be.

One child drew the tree much larger than the bench. Another drew the open patch as a blank space and wrote that it was where games could change. A third drew a route from the gate to the shop and marked the place where they usually wait for someone.

**DEEPA:** They don't all use the square in the same way. That's what I wanted to see.

She says one child drew the bench but left the seat empty. When Deepa asked why, the child said they liked sitting there when a parent was nearby, but not when older children were playing around it. Deepa does not treat that as a rule about who may sit. It is one child's description of how the place feels at one time.

**DEEPA:** If I tell the child what the bench is for, I might miss what they were trying to show me.

I ask whether she would take the drawings to the residents. Deepa says only if the school and the children are comfortable with that. They are not public plans. She can talk about what she learned without showing anyone's work. A child's drawing can reveal a question adults have not thought to ask, but it cannot represent every child or decide the whole layout.

She says the open patch may be useful precisely because it does not have a fixed purpose. The residents should be careful not to fill every empty space with an object just because they want the square to look finished.

I ask whether she has a plant that could tolerate the changing light. She names a hardy option, then explains that the residents should decide where it would go and who can realistically care for it. She may offer a small cutting if the place and responsibility are clear, but she does not promise daily watering or ongoing maintenance.

**DEEPA:** I can contribute something without becoming the person who has to keep it alive.

She says she will come to the trial if her schedule allows, but she does not want to promise that she will stay the whole afternoon. She can use the square when she is there. That is different from being responsible for watching it.

The school folder stays on the table. Deepa has work to finish, and she returns to it. The two pots remain on the veranda, where she can care for them herself.


Deepa says she has seen people try to solve the shade problem by moving the bench, but that only changes where the sun reaches it. The tree is not going to move, and she does not want anyone to cut branches just to make one seat more comfortable. She has watched the shadow move across the ground for several mornings. The useful question is not where the bench looks best at one moment; it is where people can sit without narrowing the path when the shade changes.

She takes a small scrap of paper and draws the veranda as a rough rectangle. One side is the wall, one is the open edge, and the two pots are small circles. She marks where the light falls now, then adds an arrow for where it will move later. The drawing is not a plan for the square. It is a way of explaining why a fixed arrangement can feel different after an hour.

**DEEPA:** If I put a pot here, it looks lovely in the morning. By afternoon, somebody has to walk around it. Then the plant becomes the problem, even though it was meant to make the place nicer.

I ask whether she would prefer no plants in the square at all.

**DEEPA:** I wouldn't say that. I like plants. I just don't want to volunteer everybody's time because I like them.

She says she can enjoy looking after the pots at home because she chooses when to water them and where to put them. A shared space is different. If a plant is placed there, someone has to notice when it dries out, someone has to carry water, and someone has to decide what happens if it grows wider than expected. Those tasks may sound small, but they still belong to a person.

She has seen arrangements begin with enthusiasm and fade when the person who started them becomes busy. Nobody means to abandon the work. The trouble begins when everyone assumes somebody else will notice.

**DEEPA:** I can bring a cutting if someone asks. I can't promise to look after a whole row of plants outside my house.

She says this without defensiveness. She is not withdrawing from the neighbourhood; she is being honest about the amount of time she can give. She would rather offer one small thing she can actually do than agree to a bigger arrangement and disappoint people later.

I ask whether the children would like more room to play.

**DEEPA:** They would. But they don't all play the same game. Kabir wants to build things. Other children want to run. Sometimes they want to sit and draw. If we mark every part of the ground for one purpose, we make it harder for them to change their minds.

She folds the paper and puts it beside the school folder. She has not drawn a final layout or asked me to carry the idea to the residents. The observation is hers, and she can decide whether to mention it when the others discuss the trial.

A small sound comes from inside the house. Deepa glances towards the doorway, then checks the time. She has a few things to finish before the next part of the day. She moves the pots back from the edge and leaves enough room for someone to pass with the folder.

**DEEPA:** That's the sort of space I mean. Not empty because nobody is allowed to use it. Empty enough that people can use it differently.

She picks up the tumbler and carries it inside. The paper remains on the table for a moment before she slips it into the folder. She has not taken responsibility for the square. She has made one practical concern easier to explain: shade matters, but so do the path, the changing light and the people who would have to maintain anything placed there.

**Continuity and consequence:** Deepa's perspective is part of the mainline route. It does not create a gardening rota, assign her maintenance of the square or guarantee that a plant will be donated. Any later reference to a cutting requires a separate explicit offer and acceptance. Kabir's model and the children's use of the square remain distinct from adult layout decisions.

---

## C2-43 — What an agreement can actually promise

**Provisional window:** Thursday 18 June, evening.  
**Location:** Devika's home.  
**Cast:** Devika; Candy. The exception request is described from an earlier resident conversation; no second named resident is inserted into the room.  
**Mainline role:** Give Devika's wording and exception work a real progression. The agreement must remain understandable and voluntary without making Devika the decision-maker.

Devika has a draft on her tablet. It is shorter than the first version, with three headings: access, upkeep and decisions. A second page contains a few notes from a conversation with residents who are trying to understand what the temporary layout means for them.

**DEVIKA:** I have tried to keep the document to things residents can actually agree to. It does not decide who is allowed to sit on a bench. It says what is being tried, how a concern can be raised and when the residents might look at the arrangement again.

She scrolls down. There is a sentence about contributions. She has crossed out a line that made the shared-space arrangement sound compulsory.

**DEVIKA:** If people agree to share a small cost, the agreement should say what happens when someone cannot contribute that month. It should not pretend that everyone has the same income or the same availability.

She says she is not trying to turn a temporary layout trial into a legal document. She wants the wording to be plain enough that a resident can understand what is being asked without needing to interpret a hidden obligation.

She reads one sentence aloud: *Residents will keep the square clear and make sure the shared area is maintained.*

**DEVIKA:** It sounds reasonable. But what does it ask someone to do? Does it mean not leaving things in the walking route? Does it mean every household has to take a turn? Does it mean a person who notices a loose paving stone is expected to repair it?

She replaces it with a narrower sentence: *Please keep the marked walking route clear. If you notice a maintenance concern, report it through the agreed channel. No resident is expected to carry out repairs.*

She pauses at the last phrase.

**DEVIKA:** I want to keep that sentence. Not because I think people are careless. Because people are often generous, and a vague request can make generosity feel like a duty.

She has also written a note about exceptions. A resident has asked whether a household that is away for a week can be excused from a voluntary rota. Another resident wondered whether that would make the arrangement unfair to people who remain nearby.

Devika says the first question is whether a rota has actually been agreed. It has not. The residents are discussing a temporary layout and a possible way to raise concerns; they have not accepted a maintenance schedule.

**DEVIKA:** An exception is not a loophole if the arrangement was never compulsory.

She wants to avoid writing rules for a system that does not exist. At the same time, she does not want to dismiss the underlying concern. If the residents later agree to a small shared task, they will need to decide what happens when someone is away or unable to help.

**CHOICE — What should the draft make clear first?**

- **Keep the exception visible rather than hiding it in a footnote.**  
  **CANDY:** If people cannot contribute every time, they should know that before they agree.  
  **DEVIKA:** Yes. The exception should be part of the explanation, not something people have to ask permission to use.  
  She adds a plain sentence that any future voluntary arrangement would need a way for people to say they are unavailable without being treated as unreliable.

- **Separate the current trial from any future maintenance agreement.**  
  **CANDY:** They are testing the layout now. They haven't agreed to a rota.  
  **DEVIKA:** Exactly. The paper should not make tomorrow's possible decision sound like today's obligation.  
  She moves the contribution paragraph into a separate section marked *not part of the current trial*.

- **Keep the document short enough that people will actually read it.**  
  **CANDY:** A page full of exceptions may make people stop reading.  
  **DEVIKA:** Brevity is useful only if it does not conceal a real obligation.  
  She removes repeated wording but keeps the sentence that protects people from being assigned repairs.

- **Ask whether a task-based arrangement would be easier to swap.**  
  **CANDY:** If people ever agree to help, maybe the task matters more than the name beside it.  
  **DEVIKA:** That could work later. But we should not design a rota before the residents decide they want one.  
  She writes the idea in a separate note for a future discussion, not in the current trial notice.

Devika scrolls back to the first page. The draft now says what is being tested, what residents can do if they notice a concern, and what has not been agreed. It does not name a coordinator, promise a contact response time or set a review date that the residents have not chosen.

She asks Candy to read the document as if he has missed every earlier conversation. He understands that the bench position is temporary, the walking route should remain clear, and residents have not agreed to maintain the square as a group.

He still does not know who will receive comments. Devika agrees that this is a real gap. She will not fill it with her own name just because she wrote the draft.

**DEVIKA:** A document can say what is known. It should also be honest about what is still undecided.

She saves the revised version. She will send the wording to the residents who are reviewing the trial, but she does not announce it as a final agreement. The residents still own the decision. Devika's contribution is to make the options and limits understandable.

A second note sits beside the tablet. It is a short question from a resident who wants to know whether someone may set a bag down beside the bench while waiting for another person. The question sounds small, but Devika says it exposes a problem in the phrase "keep the area clear."

**DEVIKA:** If we write that too broadly, people may think nobody can stop anywhere. That isn't what the trial is for.

She explains that a walking route should remain passable. That does not mean every person must keep moving, or that a person cannot pause beside the bench. The question is where the pause happens and whether it prevents someone else from passing.

A second resident has suggested marking the whole area around the bench as a no-stopping zone. Devika does not like that either. It would turn a temporary layout trial into a rule that controls ordinary behaviour.

**DEVIKA:** A shared place needs room for people to stop. The route needs room for people to move. Those two needs are not opposites, but the wording can make them sound like they are.

She draws a small line on the page to show the walking route and a separate shaded patch where someone might wait. The sketch is not a final layout; it helps her explain the distinction. She asks Candy to read the revised sentence again.

*Please keep the marked walking route clear. People may pause beside the bench when doing so does not block the route.*

I read the sentence again. The distinction makes sense, but the line on the ground will need to match it. Otherwise someone could understand the words and still not know where the route is.

**CANDY:** The wording works if the temporary route is visible too.

**DEVIKA:** Then I will keep that as a condition for the draft. The sentence cannot do the work of the layout.

Devika turns the tablet so I can see the small sketch beside the sentence. She asks me to imagine arriving at the square halfway through the afternoon, when two people are already sitting near the bench and someone else is carrying a bag along the path. The words may be clear to the people who attended the discussion, but a person who has not heard it could still wonder whether stopping is allowed.

**CANDY:** They might think the whole patch is meant to stay empty.

**DEVIKA:** Exactly. Then we have protected the route by making the place less useful. That would be a bad interpretation of a good intention.

She draws a second line beside the first, leaving a small space near the bench. It is not a new layout proposal. It is a way to show that movement and waiting can exist beside one another. She asks whether the wording should list examples: waiting for someone, putting a bag down, sitting for a few minutes. I say a list might make people wonder what has been left out.

Devika nods. She has the same concern. A long list can sound complete even when it is only illustrative. She changes the sentence back to its simpler form and adds a note for the residents reviewing the layout: the temporary route must be visible enough that people can understand where to pass without being told that every other part of the square is unavailable.

A message appears on her tablet. She reads it, then turns the screen away before answering. The question is whether a person can leave a bicycle beside the wall while using the bench. Devika says she will not answer from the wording alone. The residents need to see whether the bicycle would narrow the route in the actual space. She writes the question in the margin, not as a new rule but as something to test.

**DEVIKA:** If I answer too quickly, the sentence will sound more certain than the layout is. I would rather leave one question open than give somebody a confident answer that turns out to be wrong.

She sets the tablet down for a moment. The draft has become clearer, but it has not become a decision. She seems more comfortable with that distinction now that it is written plainly.

She does not publish the wording. The residents need to decide whether they want a marked route and how it will be maintained. Devika can explain the difference between a clear path and a no-stopping rule, but she cannot make the residents agree.

The note remains beside the draft. It gives the group a more precise question to discuss, and it prevents a broad phrase from becoming an unintended prohibition.

The conversation turns briefly to her own evening. She has other work to finish and does not intend to spend the whole night revising a document for a trial that is still changing.

**CANDY:** Are you satisfied enough to let the residents read it?

**DEVIKA:** Satisfied enough to let people read it. Not so satisfied that I think it cannot change.

She closes the tablet and asks whether Candy wants tea. The draft can wait until the next conversation.

The scene ends with a document that is clearer but not final. Devika has not become the neighbourhood's lawyer, secretary or permanent coordinator. She has made the current question easier to discuss.

**Continuity and consequence:** This scene integrates the earlier C2-06 and C2-11 source material; do not schedule those short scenes as separate encounters. The exception concerns a possible future voluntary arrangement, not an existing rota. Devika has no authority to approve the layout, collect money, assign tasks or promise maintenance.

---

## C2-44 — A professional answer has edges

**Provisional window:** Monday 22 June, evening.  
**Location:** Shetty home.  
**Cast:** Kiran; Candy. Deepa and Kabir are not assumed to be present.  
**Mainline role:** Establish Kiran's working boundary before the later report in C2-21. The scene is about how he thinks, not an invitation to use him as an on-demand inspector.

Kiran has a folded site plan on the table. It is not a plan of the square; it is work he has brought home and is checking before sending it to a client. A ruler lies beside the paper. His phone is face down, though it vibrates once against the table.

He notices Candy looking at the drawing.

**KIRAN:** Not the square. This one is for a site visit tomorrow.

He turns the page so Candy can see a small mark near the edge. He explains that a client has asked whether a surface change is cosmetic or whether it points to something underneath. The photograph they sent is clear enough to show the surface, but not enough to show the cause.

**KIRAN:** A photograph can tell me where to look. It can't always tell me what I'm looking at.

He says people often want a quick answer because they are worried about the cost or the time involved. He understands that. But a confident guess can create a worse problem if someone treats it as an inspection.

**CANDY:** Can't you usually tell from experience?

**KIRAN:** Experience helps me know what questions to ask. It doesn't make the missing information appear.

He explains the difference between noticing a concern, making a preliminary observation and carrying out a professional inspection. They are not three names for the same action. A person can notice a loose surface or a damp patch and report it. Someone with the right responsibility and qualifications can decide what needs to be inspected. Only after that can anyone make a reliable statement about repair.

He has seen people turn a friendly comment into a promise. Someone asks whether he can look at a problem. He says he might be able to tell them what kind of issue it resembles. Later, the person tells another neighbour that Kiran has agreed to fix it.

**KIRAN:** I don't blame them for wanting a clear answer. I do have to correct the sentence before it becomes a promise I never made.

He puts the ruler down and looks at the drawing again. He likes his work, especially the part where a problem becomes understandable after the right measurements and questions. He does not enjoy being treated as if his job is to know the answer before he has seen the site.

Kiran explains that a person can safely note the location, describe what they actually observed and avoid making the condition worse. They should not keep stepping on a loose surface or remove material to see what is underneath. If he is passing through as a neighbour, he may notice something, but that is not a professional inspection or a repair commitment.

**CANDY:** So the useful thing is to report what happened, not guess at the cause.

**KIRAN:** Exactly. A report helps the responsible person decide what inspection is needed. It doesn't replace that inspection.

He says he likes understanding why something behaves the way it does. The part he dislikes is pretending he knows before he has checked. He would rather explain a limit than give someone a confident answer that sends them towards the wrong repair.

He folds the drawing again. The phone vibrates a second time. He checks the message, makes a short note and puts it away.

He opens the site plan once more and points to a small arrow near the edge. It marks the direction from which water was seen moving. The arrow does not say where the water began. It only records where someone noticed it.

**KIRAN:** If I draw the arrow too confidently, people may think I have found the source. I haven't. I have recorded what was visible.

I study the arrow on the plan.

**CANDY:** It shows that water was seen moving towards the edge. It doesn't tell us where it began.

Kiran nods. The surface is uneven too, but neither observation proves the cause. He says the first useful question is often not "what is broken?" but "what exactly did someone see, and when?"

He tells Candy about a site visit where a client had sent a close photograph of a damp patch. The photograph made it look as if the problem was directly below the mark. When Kiran visited, the water had travelled from a different part of the building. The visible patch was real, but the assumed cause was wrong.

**KIRAN:** If I had told them what I thought from the photograph, they might have paid to repair the wrong place.

The next question belongs to the person qualified to inspect the issue. A neighbour can report a concern without becoming an investigator.

Candy asks whether people find that answer frustrating.

**KIRAN:** Of course. They want to know whether they can use the place safely. I want to give them an answer. I just don't want to give them one that sounds certain and turns out to be wrong.

He says he has learned to explain the boundary before anyone assumes he has taken responsibility. It can feel awkward, especially when the person is asking because they trust him. He does not want to punish that trust. He wants to keep it by being accurate.

The phone vibrates again. Kiran turns it over and reads the message. It is a follow-up from the client. They have asked whether he can simply confirm that the surface is cosmetic so they can decide whether to postpone the work.

He reads it once more, then opens the reply field.

**CANDY:** They're asking the same question again?

**KIRAN:** They're trying to make a decision with the information they have. I understand why. But repeating the question doesn't give me a better photograph.

He types a sentence, pauses, and deletes it. The first version says that the change is probably superficial. He looks at the photograph again, then shakes his head.

**KIRAN:** "Probably" is the word that gets repeated as "he said it was fine."

He starts again. He writes that the photograph shows a visible surface change, but does not establish its cause or whether any underlying issue is present. He can discuss a site visit and the scope of an inspection separately; he cannot certify the condition from the image. He reads the message aloud, not to ask Candy to approve it, but to hear whether it says more than he knows.

**CANDY:** It sounds less reassuring than the answer they wanted.

**KIRAN:** It is less reassuring than a guess. It is more useful than one.

He sends it. There is no dramatic relief afterwards. The message is delivered; the question remains open until someone with the right responsibility can inspect the place. Kiran puts the phone down and returns to the drawing.

He explains that a professional boundary is not a way to avoid helping. It is a way to make sure the help offered is real. If he can inspect something, he will say what the inspection covers. If he can only make an observation, he will call it an observation. If the issue belongs to another specialist, he will say that too.

**KIRAN:** People can decide what to do with an honest limit. They can't make a good decision with a promise I had no basis to give.

He does not ask Candy to remember the wording or repeat it to anyone. It is simply how Kiran handles his work, even when a short answer would be easier.

He closes the plan and leaves it beside his work bag.

I tell him I've mostly been passing through the square. I haven't noticed anything that I could describe confidently.

Kiran accepts that without asking me to monitor the place. If I do notice something later, I can describe what I saw and when; I do not need to investigate it.

He says he has no wish to make the residents afraid of using the square. A visible concern should be reported and assessed, but ordinary use should continue unless the responsible person says otherwise. He does not want a loose stone to become a rumour that the whole path is unsafe.

**KIRAN:** The point is to be careful about what we know, not to make people afraid of what we don't.

The scene establishes how he will respond later when a specific photograph is sent to him. He can explain what is visible, but he will not claim to have inspected or repaired anything until that has actually happened.

Kiran returns to his site plan. The workday has not ended just because he is home, but he is beginning to put it away. He tells Candy he can ask him a question if he is genuinely curious, but he does not want the square to become a second job.

**Continuity and consequence:** This scene integrates the earlier C2-03 source material; do not schedule it separately. It creates no inspection, repair, maintenance rota or professional approval. C2-21 remains a later, distinct application of this boundary to a reported paving concern.

---

## C2-45 — The time they can actually give

**Provisional window:** Sunday 21 June, morning.  
**Location:** Nayak home.  
**Cast:** Kavitha and Sandeep; Rohan is not assumed to be present.  
**Mainline role:** Make their availability visible before the noticeboard note appears. Their absence from a discussion is not indifference or consent.

Kavitha is at the table with a lesson plan open beside her tea. Sandeep is checking a few work messages before the day gets busy. He has put his phone face down between replies, but it lights up again.

They have heard that residents are discussing the temporary square arrangement. They have not attended the conversation. Kavitha says she has not had a free evening that lined up with the time people chose. Sandeep says his work schedule changes often enough that he cannot promise to be available at the same hour every week.

**SANDEEP:** I can be free one evening and completely tied up the next. It isn't a statement about whether I care.

Kavitha says she can read a notice or answer a question when she is home, but she does not want to be treated as the person who speaks for every household that misses a meeting.

She turns the lesson plan towards herself and checks the next day's page. A note in the margin reminds her to bring a different set of examples for one class. She says she has been adjusting the lesson in small ways because the students do not all understand a new idea at the same speed. She can prepare the material, but she cannot make every person arrive at the same point at the same time.

Sandeep's phone lights again. He reads the message, types a short reply and puts it face down. He says his work has been like that all week: a quiet hour can become busy without warning, and a free evening can disappear if something needs his attention. He does not want to say yes to a meeting and then cancel at the last minute.

**SANDEEP:** I'd rather say I can't make it than tell someone I'll come and leave them waiting.

Kavitha agrees. She says there are things she would like to attend, but she has learned not to treat every invitation as an obligation. Sometimes she can read what happened afterwards and understand enough to take part the next time. Their absence from one discussion does not mean they have stopped caring about the place.

**KAVITHA:** If I say I can't come, I don't want someone writing down that I agree with whatever was decided. I also don't want the whole discussion stopped until I can attend.

She explains that the family uses the square at different times. Sometimes she walks through after returning from school. Sometimes Sandeep passes by after work. They do not always use the bench or stay long enough to talk to anyone. Their needs are ordinary, and they may change with the weather or what they are carrying.

Sandeep says he would like to know what is actually being tried. He does not need a full account of every conversation. He wants to know where the temporary bench is, which route should remain clear and whether the arrangement is still being tested.

**SANDEEP:** If I know what is happening, I can use the place. If something doesn't work for me, I can say so when I see someone. I don't need a meeting for every small thing.

Kavitha agrees, but says the information should not make it sound as though every resident has already approved the layout. A notice can explain the trial without claiming that the trial is a permanent decision.

They decide to write a short note. It will say that they could not attend the discussion, that they understand the layout is temporary, and that their absence should not be treated as approval or opposition. They will not ask for a special meeting, volunteer to collect comments or take responsibility for the noticeboard.

Kavitha drafts the first version. Sandeep reads it and asks her to remove a sentence that sounds as if they are requesting an exception for themselves. They are not asking to be excused from a rota; no rota exists. They simply want the residents to avoid inventing a commitment on their behalf.

**KAVITHA:** We can say what we know and what we haven't agreed to. That should be enough.

Sandeep suggests adding that they will raise a specific concern through the ordinary neighbourly route if one appears. They do not name a coordinator or create a new contact channel. Kavitha asks whether they should request another meeting at a different time. Sandeep says he would attend if he could, but he does not want the residents to keep moving the discussion around his work schedule. A different time may help one household and exclude another.

**SANDEEP:** The trial can continue while we're busy. I don't want our absence to become a request for everyone to wait.

Kavitha says she would rather understand the arrangement while it is happening. If she notices a problem, she wants to know whether the bench is temporary and whether the route is meant to stay clear. She does not need a special promise that somebody will contact her. She can raise a concern herself when one appears.

They compare the note with the trial notice. The trial notice explains the layout. Their note explains their availability. Neither document replaces the other. The note stays short: they could not attend, the layout is temporary, and their absence is not a vote. They have not promised to attend the next discussion, collect comments, maintain the noticeboard or manage the trial.

**KAVITHA:** If I am not there, someone else can still use the square. I don't need them to stop until I arrive.

Sandeep says he often comes through when he is carrying something or thinking about the next day's work. He does not always have time to stop. He would still like to know whether the bench is temporary and whether the route is meant to stay clear.

**SANDEEP:** I don't need to be part of every conversation to understand what is happening. But I don't want my silence used as a vote.

Kavitha reads the note once more. The first version sounded as if they were asking the residents to wait for them. She has removed that implication. The trial can continue. They simply want the information to remain honest.

They date and sign the note. They will pin it beside the trial notice when they pass the square. They do not ask Candy to carry it or explain it. The conversation ends because they have other things to do, not because they have settled the residents' decision.


**Continuity and consequence:** This scene establishes the source of the note later seen in C2-25. It does not create a group chat, meeting, coordinator or volunteer duty. Their absence is neither approval nor opposition. Candy is not asked to deliver the note.

---

## C2-46 — A drawing that leaves room

**Provisional window:** Tuesday 23 June, morning.  
**Location:** Ananya's home.  
**Cast:** Ananya; Candy.  
**Mainline role:** Advance Ananya's design process after the first round of observations. The drawing must remain a tool for comparing trade-offs, not a final answer.

Ananya has two versions of the square layout spread across the table. One keeps the walking route wide and moves the bench farther from the tree. The other keeps the bench in the shade but narrows the approach slightly.

She has drawn both versions carefully. The lines are clean. The labels are neat. The problem is that each drawing looks more convincing when she looks at it alone.

**ANANYA:** I keep choosing the one I looked at last.

She lays tracing paper over the first drawing and marks the route from the residential entrance. Then she places it over the second and marks the same route. The line is easy to follow in one version and bends closer to the bench in the other.

She asks Candy to stand at the doorway and look at both drawings from a little distance. From there, the first is easier to read. The second looks more comfortable as a sitting place.

**CANDY:** Which one do you prefer?

**ANANYA:** That's the problem. I can tell you which one I like looking at. I can't tell you which one will work better for everyone.

She says a layout can be clear on paper and awkward in use. The drawing does not show how long someone stays on the bench, whether they are carrying a bag, or whether the person approaching from the other side needs to wait.

She has written three questions beside the drawings:
- Can someone pass comfortably when the bench is occupied?
- Does the shaded seat remain useful after the light moves?
- Can a person pause without standing in the walking route?

She does not want to test every possible situation. That would turn a small trial into a formal study that nobody has agreed to run. She wants to compare two realistic versions and learn enough to decide whether a small adjustment is worth making.

I tell her the clear route is the part that could make someone change direction, but the shaded seat is useful too. Ananya darkens the walking line on both versions and leaves the bench position as the variable.

**CANDY:** They need to be compared with the same questions, not judged by which one looks better on the table.

**ANANYA:** That's what I was trying to get to. The drawing should make the trade-off visible, then the residents decide what they're willing to test.

She then notices that the second drawing has a small label reading *clear passage*. The phrase sounds more final than she intended. She changes it to *temporary route to keep open during the trial*. The wording is longer, but it does not imply that the whole area is permanently restricted.

**ANANYA:** A drawing can make something look settled before anyone has tried it. I don't want the line to become a rule just because I drew it neatly.

I tell her both drawings make sense, but the labels need to explain that the route is temporary. The first is easier to read from the doorway; the second gives the seat more shade.

Ananya changes the label to *temporary route to keep open during the trial*. She does not call either drawing the approved version.

The drawings are now ready to be compared, not ready to be approved. Ananya puts them into a folder and writes the date on the front.

**ANANYA:** I'll take both. If someone asks which one is correct, I can show them what each one gives up.

Before putting the drawings away, Ananya lays a folded paper bag on the table. She says it is not a scale model; it is simply a way to remember that a person may arrive carrying something that takes up space.

She places the paper bag beside the bench on the first drawing. The walking line still has room. She moves it to the second drawing, where the bag sits close to the route. The difference is small, but it changes where the person would stand while waiting.

**ANANYA:** This is the part I keep missing when I look at the drawing. I imagine one person at a time.

She asks Candy to look at the two versions again and imagine someone sitting on the bench while another person arrives with the bag. The first layout makes passing easier. The second keeps the seat in better shade. Neither one is automatically wrong. The trial needs to show whether the trade-off is acceptable to the people using the space.

She writes a short explanation under each drawing:
- *More room to pass; less shade on the seat.*
- *More shade; narrower approach when the bench is occupied.*

She reads both aloud. The second line sounds like a warning, so she changes it to *approach needs to be tested while the bench is occupied*. The wording is more neutral and does not tell the residents which option to prefer.

**ANANYA:** I don't want to sell one version. I want them to understand what they are choosing.

I tell her that seeing the two drawings together makes the trade-off easier to understand. Ananya agrees to use them for a first look, but she will not present the comparison as a vote. If the residents prefer neither, she can make another version. She does not need to defend a drawing simply because she spent time on it.

She puts the paper bag away and closes the folder. The next conversation will be about what people are willing to try, not about which sketch looks most polished.

She does not ask Candy to choose the final layout or to persuade the residents. The next step belongs to the people who will use the space and to the trial they have agreed to try.

**Continuity:** This is a design follow-up to C2-19, not a second introduction. It may run even if Candy missed C2-19; in that case Ananya explains the two options from the beginning. No permanent layout or construction decision is made.

---

## C2-47 — The photograph that stays in the folder

**Provisional window:** Friday 26 June, morning.  
**Location:** Green path, during Meera's scheduled morning walk.  
**Cast:** Meera; Candy.  
**Mainline role:** Advance Meera's editorial decision before the trial. A photograph can document the layout without claiming consent, approval or a complete account of the people who use the square.

**First-meeting recovery:** If Candy has not met Meera before this scene, she introduces herself naturally before discussing the photographs: **MEERA:** I'm Meera. I take photographs for work, mostly freelance. I have been recording the temporary layout here, but I don't think we've properly met. Set the meeting flag and continue without replaying the Chapter One introduction.

Meera has a small folder with three prints and a few contact sheets. She is not photographing the path at this moment. She has already taken the images she wanted of the empty layout and is deciding which ones are useful enough to keep in the working selection.

One print shows the bench from the entrance. Another shows the tree and the shaded patch. A third includes a person at the far edge of the frame, too distant to recognise clearly, but close enough that Meera is not comfortable using it without asking.

**MEERA:** I like this one. That's exactly why I'm not sure I should use it.

She explains that the person was not posing. They were passing through, and the camera caught them in a moment that made the composition look more complete. The image is visually strong, but the person did not agree to be part of a public photo essay.

**CANDY:** You could crop them out.

**MEERA:** I could. But then I need to ask whether the crop still tells the truth about the space. If I remove the person, I might make the square look emptier than it was. If I leave them in, I may use someone else's ordinary moment without permission.

She has considered asking the person later, but she does not know whether she will see them again. She says consent after the fact can be awkward if the person feels pressured to agree because the photograph already exists.

**MEERA:** I don't want someone to feel they have to approve a picture just because I've taken it.

She turns to the other two prints. They show the layout without identifiable people. They are less dramatic, but they show the bench, the route and the shade clearly. They do not prove how many people used the space or whether everyone liked it.

**Consent-method callback — use exactly one path:**
- **If Candy saw C2-17:** **MEERA:** You remember the empty-layout frame I took from the green path? I kept that one. There's another frame with a passer-by, and I'm still not comfortable using it without asking.
- **If Candy missed C2-17:** **MEERA:** I've been recording the temporary layout from the same viewpoints. One frame includes a passer-by. It is a stronger composition, but that person never agreed to be part of a public photo essay, so I haven't used it.

Do not include both lines. The second path is a concise recovery of the photographic method, not a claim that Candy witnessed the earlier conversation.

**CHOICE — What should she do with the third print?**

- **Keep it in the private folder and use the empty-space photographs.**  
  Meera agrees. The sequence can show the layout without using the passer-by as visual evidence. She marks the third print *not for publication*.
- **Crop the person out, then review the composition again.**  
  Meera tries the crop. It removes the identifiable figure, but it also removes the part of the path that helps explain the route. She decides the image is less useful than the original empty-space view.
- **Ask the person for permission if she naturally sees them again.**  
  Meera says she can ask, but she will not search for the person or make the photograph's use depend on getting a yes. If the opportunity does not arise, the image stays private.
- **Leave the whole sequence unpublished until she is sure.**  
  Meera says that is possible, but she does not want uncertainty about one image to stop her from using the two that are already clear and appropriate. She can publish a smaller, honest selection later.

She places the third print in a separate sleeve. The first two remain in the working folder. She writes a note beside them: *Temporary layout, photographed from the entrance and tree side; not a record of resident opinion.*

She says the note may seem overly careful, but she wants to remember what the images can and cannot show. A photograph can preserve a physical arrangement. It cannot prove that the arrangement was comfortable for every person, that the residents agreed or that the trial has succeeded.

**MEERA:** I don't want a picture to say more than the people in it have agreed to say.

She closes the folder. She has not finished the essay or chosen a title. The trial may give her another image, but she does not need to photograph every part of it. The people using the square are not props in a project.

Before she puts the folder away, she opens a blank caption field and types a first line: *A temporary arrangement at the square, photographed before the trial review.*

I suggest naming the date and saying that the photographs show the temporary layout before the review. That makes the timing clearer without claiming the trial has been completed.

Meera changes the sentence to include the date and the two sides from which she photographed the layout. She avoids words like *successful*, *improved* or *welcomed*. Those words would describe people's reactions, not the physical scene in the frame.

She reads the caption once as if she has never seen the photographs. Then she places the first print beneath it. The sentence sounds more definite when it sits directly under the image, as though the photograph is evidence for every word. She changes *the temporary layout* to *one view of the temporary layout*. The extra words are less elegant, but they stop the caption from pretending that two photographs can describe the whole square.

**CANDY:** Does that make it sound too cautious?

**MEERA:** Maybe. But cautious isn't the same as vague. I can be precise about what I photographed and leave the rest open.

She considers adding a sentence about resident opinion, then deletes it. She has not conducted a survey, and the people who happen to appear in the background cannot stand in for everyone who uses the place. She could ask residents what they think, but that would be a separate conversation with a different purpose. The photographs do not give her permission to speak for them.

She turns the page around and checks the caption without the image. It still makes sense, but it loses the detail that tells the reader when the photographs were taken. She moves the date to the beginning and leaves the description short. The caption now identifies the temporary arrangement, the date and the viewpoints. It does not claim that the arrangement worked.

**MEERA:** I want someone to be able to look at this later and know what they are seeing. Not what I hoped they would see.

She saves the caption as a working note. It may change when the sequence is complete, but she does not need to decide that today. The two prints remain useful because they show different parts of the layout. The third remains private because the person in it never agreed to become part of the essay.

**Isha design-thinking callback — use exactly one path:**
- **If Candy saw C2-49:** Meera mentions that she sent Isha a picture of the draft caption the previous evening. She wanted to know whether the wording was easy to find beneath the image, not whether Isha approved the photograph. Isha replied that the photograph catches the eye first, while the caption gives the reader somewhere to go next. She suggested leaving a little space between the image and the text so the two do not compete. Meera says she had been thinking about the caption as a sentence and Isha had been thinking about it as part of a page. Neither view was wrong; they were answering different questions. Isha did not ask to redesign the photo essay, and Meera did not ask her to choose the images. Their exchange ended with Meera moving the caption slightly lower and Isha saying she would like to see the printed version when it is ready.
- **If Candy missed C2-49:** Meera does not imply that Candy knows about an exchange with Isha. She simply says she may ask someone who thinks about page layout to look at the caption later; the photograph and its editorial decision remain hers.

Do not combine the two paths.

**MEERA:** I can say what the photograph shows. I can't use the caption to tell people what the residents think.

She considers whether to include both empty-space photographs. One shows the bench and the route clearly. The other shows the tree and the shade. They are not duplicates, but they may be more useful as two separate records than as a single sequence.

I look at the two empty-space photographs again. The bench image explains the route; the tree image shows why the shaded seat matters.

**CANDY:** They answer different questions. I wouldn't treat one as a replacement for the other.

Meera agrees. She keeps both in the working selection for now and will decide the final sequence when she sees how they sit together on the page.

She writes a note beside the two prints: *These images document the temporary layout at one time. They do not show attendance, consent or resident approval.* The sentence is not intended for a public caption. It is a reminder to herself when she edits the series later.

**MEERA:** I don't want to make a picture carry a conclusion that belongs to the people who use the place.

She puts the unconsented image in the private sleeve and the two empty-space images in the working folder. The folder is still open to future work, but the editorial boundary is clear. She can decide to publish a small selection later without needing to use the most visually striking frame.



She pauses with her hand on the private sleeve. I tell her she can like the photograph and still decide not to publish it. She says that is what she wants to remember when she edits the next set.

**Continuity:** The third print remains private unless a later explicit consent scene changes that status. No blanket consent, public opinion or resident approval flag is created. The two empty-space photographs may be used as records of the temporary layout, not as proof of how people felt.

---

## C2-48 — The version she hasn't sent

**Provisional window:** Friday 19 June, evening.  
**Location:** Nayak home.  
**Cast:** Tara; Candy. Rohan is not assumed to be present.  
**Mainline role:** Introduce Tara's rehearsal arc before the later group run. She is learning to ask for useful feedback without making herself responsible for every version.

**First-meeting recovery:** If Candy has not met Tara before this scene, use a brief natural introduction before the trial conversation: **TARA:** I'm Tara. I live at the Nayak house. We've crossed paths, but I don't think we've properly met. Set `met-tara` and the first-meeting memory. Do not imply that Candy attended an earlier rehearsal.

Tara has a phone propped against a stack of books. Two short audio recordings are open on the screen. She plays the first, stops it, then plays the second.

The difference is small. One version holds the transition for a moment longer. The other moves into the next section sooner.

**TARA:** I have listened to these so many times that I can't tell whether either one sounds normal anymore.

She explains that the group has been trying to make the transition smoother. Everyone agrees that it needs a little more space, but they have different ideas about where the pause should sit. Tara has recorded several versions at home. She has not sent them to the group because she is worried they will spend the next rehearsal discussing a detail that might disappear once everyone plays together.

**CANDY:** Why not send both?

**TARA:** Because then they'll ask which one I prefer. I don't know. I want them to tell me what they hear before I decide.

She says she used to send a recording only when she thought it was finished. That made feedback feel like a judgement on the whole thing. Now she is trying to share an unfinished section with one clear question, but she is not sure how to do it without making the group listen to every version she has tried.

She plays the first recording again. The pause feels longer when heard alone. The second version sounds cleaner, but the next phrase arrives a little too quickly.

She places the phone between us and plays each excerpt once more, this time without looking at the screen. I listen for the point where the next phrase begins. In the longer version, there is room to breathe before it arrives. In the shorter one, the movement feels more natural, but the change happens almost before I expect it.

**CANDY:** They don't feel like two different answers. More like two different ways of getting into the same next part.

Tara looks at the waveform and nods.

**TARA:** That's what I keep missing when I listen alone. I hear the pause as a gap that needs fixing. In rehearsal, someone else might hear it as the moment they need to come in.

She taps a quiet rhythm against the edge of the table. The first pattern leaves a little space; the second carries straight through. She stops before either one reaches the next phrase.

She plays the two recordings again, this time counting softly under her breath. The longer version gives the next player a clear place to enter, but it changes the energy of the phrase before it. The shorter version keeps the movement alive, though the entrance arrives sooner than she expects.

**TARA:** The pause isn't empty. Someone has to know what to do with it.

She says she has been listening for the length of the gap as if that were the only problem. The group may hear something else: the breath before an entrance, the weight of the previous phrase, or the feeling that one part is waiting for another. She cannot decide those things by staring at the waveform.

**CANDY:** You can hear the space. You can't hear what the others will do with it until they're there.

Tara nods and taps the rhythm once more, then lets it stop naturally.

**TARA:** That's why I want to bring both. Not because I can't choose, but because the question changes when everyone is playing.

**TARA:** If I make it longer because I want room, I might be taking room away from somebody else. If I shorten it because I want the whole thing to move, someone may not get the breath they need.

She says that the group has become better at telling one another when something feels difficult, but it is still easy to hear a suggestion as criticism when everyone has spent time practising. She does not want to arrive with a recording that sounds like a finished instruction. She wants to bring something they can try together.

I ask whether she usually notices these things while they are playing or only afterwards.

**TARA:** Both. Sometimes I feel it in the room and can't explain it until I hear the recording. Other times the recording sounds fine, and then the whole thing feels crowded when we're together.

She scrolls back to the start of the excerpt. The recordings are short enough to compare without replaying the entire piece. She has not written down which one she prefers. Instead, she adds a small note beside the question: *listen to the next phrase, not only the pause.*

**TARA:** I don't want to make the group perfect. I just want the transition to stop distracting everyone from the part they're trying to play.

**CANDY:** That sounds like something you can test together.

She smiles, relieved that the question has become smaller.

**TARA:** Yes. One thing at a time.

**TARA:** The problem is that I can make the transition sound right on my phone and still have it feel wrong when everyone is playing.

She says she does not want to take over the arrangement. She can suggest a change, but the group has to hear whether it works together. She also does not want to send so many recordings that the others feel they have to answer immediately.

Tara listens to both recordings again. She says she likes parts of each version, which is why she has kept changing them. The transition needs to be heard beside the other instruments; a phone reply would tell her how one person hears it in isolation, not whether the group can play it together.

**CANDY:** Maybe bring both versions to rehearsal and ask one specific question. Not which whole version they prefer—whether the pause carries the transition without slowing the next phrase.

Tara nods. She writes that question in the folder. She will let the group hear the excerpts in sequence and decide what works when the instruments are together. She does not send a preview or ask for an immediate answer.

**TARA:** I want the group to have a shared version, not one everyone accepts because I've worked on it for too long. I want to be able to say, "This part isn't working for me," and still let someone else have a better idea.

She says she does not want to pretend she has no opinion. She made the change for a reason, and she likes the idea behind it. But the timing may not work for everybody, and those are different questions. She can arrive at rehearsal with both versions and a question instead of trying to arrive with a finished answer.

She closes the message draft without sending it. There is no group reply to interpret yet. Both recordings stay in the folder, and she leaves the decision open until the next rehearsal, where the full arrangement can answer a question that a phone speaker cannot.

**TARA:** I think I keep editing because I want to arrive with an answer. Maybe I can arrive with a question instead.

She puts the phone down. The recording remains unfinished. The group will hear both versions together, and the next rehearsal will show whether the change works in context.


**Continuity:** This is a first mainline rehearsal-process scene. Tara independently decides to bring both versions to rehearsal; Candy's conversational response does not create a hidden choice or friendship flag. It does not establish that the group has chosen a final arrangement. C2-37 remains the later post-trial follow-up where Tara reflects on the group's actual response. No other group member is physically present.

---

## C2-49 — The page before the notice

**Provisional window:** Thursday 18 June, afternoon.  
**Location:** Shetty home.  
**Cast:** Isha; Candy.  
**Mainline role:** Establish Isha's design instincts before she tests the actual trial notice in C2-22. This is a personal conversation and a small prototype, not a finished assignment.

**First-meeting recovery:** If Candy has not met Isha before this scene, she introduces herself before showing the page: **ISHA:** I'm Isha. I live here with my parents. You're staying with your grandparents, right? I don't think we've properly met. Set `met-isha` and the first-meeting memory. Keep the exchange brief; this is not a romance beat.

Isha has a sheet of paper on the table with three blocks of text and a few lines around them. She has not written the words yet. She is comparing the space each block might need.

**ISHA:** I know what I want the page to say. I don't know what someone will read first.

She explains that she likes the moment when a page becomes easier to understand after moving one small thing. A heading can be technically clear but still hard to notice. A picture can make a page look finished while hiding the one detail someone needs.

She has been looking at the noticeboard near the square. It has several old sheets pinned at different heights. Some are easy to read up close, but not from the path. Others have large headings and tiny details. She has not been asked to redesign it. She is thinking about how she would approach the problem if the residents wanted help.

**CANDY:** Would you make a new notice?

**ISHA:** Not until I know what it needs to say. I don't want to make a beautiful page for information nobody has agreed on.

She says the first question is not colour or type size. It is what a person needs to understand after looking at the notice for a few seconds. If the trial is temporary, that fact should be visible. If the route must remain clear, the notice should explain which route. If residents have not agreed on a contact method, the page should not invent one.

She draws three boxes:
- What is being tried.
- What people should know while using it.
- What has not yet been decided.

She says the third box may be the most difficult. Designers are often asked to make a page look complete. But if the information is unfinished, making it look complete can create a false impression.

**ISHA:** I can make a blank space look intentional. I can't make an undecided answer true.

She asks Candy to look at the three boxes and tell her which one he notices first. The answer changes depending on where the sheet is placed. When the heading is at the top, the first box is obvious. When the page is held at an angle, the second box draws attention. The third is easy to miss because it contains less text.

I ask what she would want a passer-by to notice first. Isha says the temporary status and the walking route need to be clear before anything decorative. If the contact method is still undecided, the page should show that honestly rather than filling the space with a guess.

**CANDY:** Someone who missed the discussion should be able to understand what is being tried and what hasn't been decided.

**ISHA:** That's probably the best test. A notice shouldn't require someone to have been in the room.

She moves the boxes around. The page becomes less symmetrical, but the order makes more sense. She has not added colour or illustrations. She wants the structure to work before she makes it attractive.

**ISHA:** I like making things look good. I just don't want the good-looking part to hide the useful part.

She says she may offer to help with the trial notice if the residents want her to. She will not assume the job belongs to her because she has an interest in design. The content must come from the people making the decision; she can help them present it clearly.

I ask whether she enjoys this kind of work. She says she likes making information easier to approach, but she worries about mistakes. That is why she prefers testing a page with someone who has not seen the draft. She may keep this sheet as practice even if the residents never ask her to make the notice.

She places the sheet on the wall at eye level, then steps back towards the doorway. From the table, the three boxes look balanced. From the doorway, the heading is easy to see but the third box is almost invisible.

**ISHA:** If someone is walking past, they won't read the page the way I do while I'm sitting here.

She asks me to look at the page again without telling me what she changed.

I tell her the heading is easy to see, but the third box is still hard to notice from the doorway. Isha moves it higher and shortens the first heading. The page becomes less symmetrical, but the important information is easier to find.

She writes a small reminder at the bottom of the page: *Test with someone who has not seen the draft.* She says she would rather hear that a page is confusing while it is still easy to change than after someone has printed twenty copies.

She puts the sheet into her folder. It is not a public notice and has not been approved by anyone. It is a way of thinking through a problem before the actual content is ready.

**Continuity:** This scene does not create a design assignment or grant Isha authority over the trial. C2-22 remains the later, separate test of the actual notice using Devika's agreed wording. Isha's personal design interest is established without forcing a career decision.

---

## C2-50 — The list Ajji already knows

**Provisional window:** Tuesday 16 June, afternoon.  
**Location:** Town market.  
**Cast:** Ajji, Ramesh (produce seller), Leela (greens and spice seller, busy packing the last bundles); Candy.  
**Mainline role:** Give Candy time with Ajji outside the house and show how she navigates a familiar place through relationships and judgement rather than a rigid shopping list. This is shared time, not an errand assignment.

Ajji is already near the gate when I come downstairs. She has a cloth bag folded over one arm and a small purse tucked into the other.

**AJJI:** If you're coming, come now. I want to check what is left before Leela packs up.

She says it lightly, as if the market is a place she visits often enough that the timing is part of her afternoon. I ask whether she has a list.

She taps the side of her purse.

**AJJI:** I have a list. I also have eyes. The list doesn't know what the vegetables look like today.

On the way, she tells me what she expects to buy, but the order changes as she remembers what is already at home. She is not asking me to carry the bag or keep track of the prices. She wants company, and she seems happy to explain the small decisions as they occur.

The market is easing towards its quieter afternoon stretch. Ramesh is serving customers and weighing produce at his stall. Leela is packing the last bundles and checking the greens at the next one. A man near the entrance is negotiating over a basket of bananas while a child waits beside him, looking at a packet of biscuits.

Ajji greets Leela by name. They exchange a quick remark about the weather and a relative who has been away. Leela asks whether Ajji is buying for the whole household today. Ajji says only for the next couple of meals. Leela nods and continues packing a bundle for the customer waiting beside her.

Leela glances at me as she ties the paper around the greens.

**LEELA:** Is this your grandson? He's grown.

Ajji says yes. Leela smiles, says hello, and turns back to the next customer. She is busy, but the greeting is familiar enough to make it clear that Ajji has been coming here for years.

Ajji checks the greens, turns one bunch over and sets it back.

**AJJI:** These are fresh, but I don't need this much.

Leela says she can make a smaller bundle. Ajji agrees, then asks whether the leaves will keep until the following day. Leela says they will if kept wrapped in a damp cloth. Ajji nods and chooses a smaller amount.

I ask why she did not simply buy the first bunch.

**AJJI:** Because we would have thrown some away. Buying something is easy. Using it properly is the part that matters.

At Ramesh's stall, the tomatoes are larger than she expected. She picks up two, checks their firmness and puts one back. Ramesh says the smaller ones are better for today's meal, while the larger ones will keep a little longer. Ajji asks whether that is because of the batch or because he wants to sell the larger ones first. Ramesh laughs and points out the softer skin on one of the smaller tomatoes. She checks it herself and chooses a few.

**RAMESH:** You ask the same question every time.

**AJJI:** Because the answer changes every time.

Ramesh says that is fair. He moves the remaining tomatoes into a shallower tray so they are easier to see. He does not insist that she buy more.

The list in her purse is still folded. She has not needed to open it.

**CANDY:** Then why bring the list?

**AJJI:** So I remember what we are low on. Not so I stop thinking.

She says she used to make a longer list when the household was busier. Now she buys less at a time. Some things are easier to get fresh, and some things are not worth carrying home if nobody has asked for them. She has learned to leave a stall without buying anything, even when the seller knows her.

A familiar vendor offers her a little extra coriander. Ajji thanks her but says the smaller bundle is enough. The vendor laughs and says she has become very exact. Ajji replies that she has always been exact; people only notice when she says no.

We move towards the fruit stalls. Ajji pauses at a display of guavas. She presses one gently and asks the seller which ones will be ready today and which need another day. He points out a smaller pile. She chooses two from it. Ramesh tells her the softer one should be eaten first. Ajji says she knows, then asks him to tell her again next week when she inevitably forgets.

**AJJI:** If I buy the ones that need another day, I have to remember them tomorrow. I would rather buy what we can eat now.

She asks whether I want anything. The question is casual. She is not testing whether I remember a childhood favourite.

Ajji asks whether I want anything from the market. I say I can carry the bag, but she tells me to walk beside her instead of trying to take everything. At the first stall she chooses something familiar, then pauses at another display and asks the vendor which variety is easiest to eat today. She does not turn the choice into a challenge. If I want to try it, we can bring a small amount home; if not, she has already found what she came for.

At the next stall, Ajji notices that the price of a familiar item has changed. She asks Ramesh whether the quality is different or whether the price has simply gone up. He says the supply has been uneven. She considers it, buys a smaller quantity and says she will see how it lasts.

**CANDY:** Does it bother you having to change what you buy?

**AJJI:** Why would I mind? The market changes. I change what I bring home. That's ordinary.

She says she does not need every visit to be exactly the same. Some days she finds what she wants quickly. Other days she comes home without one thing and makes something else. The kitchen is not a fixed plan that the market must obey.

On the way back, she asks whether the market feels different from the one I remember. I say I remember the colours and the noise more clearly than the stalls themselves.

**AJJI:** You were smaller. You mostly watched the people and asked for something sweet.

She remembers that I used to walk a little ahead, then turn around to check whether she was still behind me. She says I stopped doing that once I became familiar with the route. I do not remember the exact moment.

**AJJI:** You don't have to remember every visit. I remember enough for both of us.

She does not make the line sentimental. She is watching the road while she says it, checking for a scooter before crossing.

When we reach the house, she puts the bag on the kitchen counter and begins sorting what needs to be washed first. She does not ask me to unpack everything. I put one small thing away when she points to the shelf, then leave her to continue at her own pace.

She takes the folded list from her purse and checks it. One item is still missing. She looks at the kitchen shelf, considers what is already there and crosses it off.

**AJJI:** We can manage without it today.

The list goes back into the purse. The visit has not changed her routine or made me responsible for it. I have simply seen how much of her ordinary knowledge lives in small decisions she makes without announcing them. I also know two names now that I used to pass without noticing: Ramesh, who remembers the produce by the batch, and Leela, who knows how much Ajji will actually use.


**Continuity and consequence:** Ajji's market familiarity is shown through existing recurring vendors Ramesh and Leela, without inventing a new business or permanent shopping schedule. Candy's purchase choice may be recalled in a later meal scene only if that item is actually used. Do not create a chore, household-duty flag or new recurring market event from this encounter. The scene is a shared outing, not a test of whether Candy remembers childhood details.

---

## C2-51 — The sample in the daylight

**Provisional window:** Thursday 18 June, morning.  
**Location:** Morning market.  
**Cast:** Ananya; Candy. Market vendors remain incidental.  
**Mainline role:** Continue Ananya's independent interior-design work. Show how she translates a client's vague feeling into practical questions, without turning Candy into her client or asking him to solve the design.

I notice Ananya near the edge of the market, standing just beyond the shade of a fabric awning. She has a cloth shopping bag in one hand and a flat envelope in the other. A few small sample cards are spread across the top of the envelope.

She is holding one card against the light, then placing it beside another.

**ANANYA:** This is a ridiculous place to compare these.

She says it is also the best light she has had all morning. The samples look different indoors, especially when the room has warm bulbs or a wall that reflects colour back onto them. She wants to see what they look like in ordinary daylight before she takes them to the client.

I ask what she is choosing.

She explains that the client wants a room to feel quieter. The room is used by several people at different times. One person reads there, another takes calls, and the family sometimes sits together in the evening. The client first asked for a new colour scheme, but Ananya realised that the room's noise was not only visual. The furniture was arranged so that people crossed through the middle whenever someone needed to reach the window.

**ANANYA:** They asked me to make it calmer. I could give them a softer colour and still leave the room annoying to use.

She shows me two sample cards. One is warmer and more familiar. The other is cooler and looks cleaner on the white envelope, but she is not sure how it will sit beside the existing wooden furniture.

She holds both cards in the direct light, then moves them back beneath the awning. The warmer sample looks almost pale in the sun and richer in the shade. The cooler one seems crisp against the white envelope, but it makes the wood in the photograph look darker.

**ANANYA:** A sample card is a question. It isn't the answer.

She says the client will need to see the cards in the room at more than one time of day. A colour that feels calm in the morning may look flat under the evening lights. She does not want to remove an option because it looks wrong in the market, or choose one because it looks beautiful for a few seconds in the sun.

She slides the two cards into separate sleeves so they do not rub against each other. The decision can wait until she has seen them against the actual walls and furniture.

**CANDY:** Which one do you like?

**ANANYA:** I like one of them. The client has to live with it.

She says she could choose the sample that photographs better, but the room is not being designed for a photograph. She wants to understand what the client means by "quiet". It could mean fewer colours, less glare, a place where a person can read without being interrupted, or simply a room where the furniture does not feel as if it is waiting to be moved.

She has asked the client to show her the room at the time it feels most crowded. That will tell her more than a list of preferred colours. She wants to watch how people move through it before suggesting a new layout, and she has not promised that a different table or a new finish will solve the problem. The sample cards are only one part of a brief that still needs to become specific.

A vendor calls to ask whether she wants another bag. Ananya folds the samples back into the envelope and buys a small amount of vegetables for home. She thanks him and steps aside so another customer can reach the stall.

**CANDY:** Do clients usually know what they want?

**ANANYA:** They know what they want to feel. They don't always know which part of the room is causing the opposite.

She says this is not a criticism. Most people are not expected to know how to describe circulation, glare or the difference between a room looking open and feeling open. They know when something bothers them. Her job is to ask questions until the problem becomes specific enough to work on.

She gives an example from the current project. The client had asked for a smaller table because the existing one looked too large. When Ananya watched the room being used, she noticed that the table itself was not the main problem. The chairs were pushed too close to the wall, and people had to pull them out into the walking route. A smaller table might help, but rearranging the chairs could solve more of the daily frustration without buying anything.

**ANANYA:** I don't want to sell someone a new table when moving the old one might be enough.

She looks at the sample cards again. The colour still matters, but it is no longer the first decision.

Ananya places the two sample cards beside a photograph of the wooden cabinet on her phone. One makes the wood look warmer; the other makes it appear darker. She says the client should see both beside the actual furniture before choosing. A room used for reading in the morning and conversation in the evening may need more than one kind of comfort, so she has written herself a reminder to look at the room at both times rather than relying only on the client's description.

**CANDY:** Would you choose the one that makes the room look larger?

**ANANYA:** Only if the room actually feels crowded. A colour can't create physical space. I need to compare the sample with the furniture and the way people move through it.

She places the cards back in the envelope, keeping the two options separate. She has not chosen one for the client. The next visit will give her more information about the room's actual use. She says she has learned not to rush to show a solution just because she can draw one. A quick sketch can make a client feel that the problem has been understood before it has.

**ANANYA:** I'd rather ask one more question than spend a week making a beautiful version of the wrong thing.

I ask whether she ever gets impatient when a client cannot explain what is wrong.

**ANANYA:** Sometimes I get impatient with the process. Not with the person. They are telling me something in the words they have. I have to work out what question will help.

She checks the time and looks at the shopping bag.

**ANANYA:** I have to get these home before I forget what I bought. Then I have a client call. A glamorous life.

She says it with a smile, not as a complaint. She is carrying her own work and household routine at once, and neither needs to become Candy's responsibility. She folds the envelope closed and heads towards the lane.

Before leaving, she asks whether I have started noticing how people arrange the rooms and spaces they use. I say I am beginning to notice that the same place can feel different depending on what someone is trying to do.

**ANANYA:** That's a good place to start. Just don't assume you know the answer because you've noticed one thing.

She leaves with the samples and groceries. The client will decide what belongs in the room. Ananya's work is to make sure the choice responds to how the room is actually lived in.


The two samples stay in her hand while we move a little farther along the awning. The light changes again. A passing cloud softens the brighter card, and the warmer one looks less yellow than it did a minute ago.

**ANANYA:** That's why I don't send a photograph of a sample and call it a decision. The camera changes it, the screen changes it, and the room changes it again.

She turns the cards over. On the back of each one she has written a small note about the conditions in which she wants to compare it. One says morning light; the other says evening lamp. Neither note names a winner.

I ask whether the client has already chosen a favourite.

**ANANYA:** They like the warmer one in the picture. But they haven't seen it beside the cabinet, and they haven't tried the room after sunset. I don't want to make their first preference sound foolish. I want to find out what they liked about it.

She says a preference is useful information, even when it does not settle the decision. If the client likes the warmth, she can preserve that feeling in another way. If the cooler card makes the room feel too formal, that matters too. Her job is not to defend a sample; it is to understand what the people using the room are asking for.

She opens the envelope and takes out a small note she has written for the next visit. There are three questions, not a presentation: which seat is used most often, when the room feels busiest, and whether the current arrangement makes anyone move something before they can sit down. She has not written a list of products to sell. She wants to watch the room before recommending a purchase.

**ANANYA:** People often describe the thing they want changed. Sometimes the thing causing the trouble is somewhere else.

She gives the example of a chair that keeps being moved away from a window. The client had thought the chair was too large. When Ananya watched the room, she realised the curtain caught on its back whenever someone opened the window. The chair was comfortable; the small daily irritation was the curtain. Moving the chair a little solved more than replacing it would have.

I ask whether she enjoys that part of the work more than choosing colours.

**ANANYA:** I like both. Colour is not decoration after the practical work is done. It changes how a room feels. But if I choose it before I understand the room, I'm just making a nice picture.

She slides the cards into the envelope and closes it carefully so their edges do not bend. The shopping bag is heavier now; she changes hands without interrupting the conversation. I notice a packet of coriander leaves near the top.

**CANDY:** You managed to turn a market stop into a work visit.

**ANANYA:** I was already here. The samples came with me. That's the whole secret.

She laughs, then checks that the envelope is still flat. Her next client visit will be more useful because she has resisted choosing too early. The decision belongs to the people who live in that room, and she wants them to recognise their own routine in the result rather than feel that a designer has imposed a perfect-looking answer.

Before she leaves, she folds the note once and slips it behind the samples. She says she will ask the questions, listen to the answers and then decide whether the layout, the colour or both need to change. She is not promising that the next visit will settle everything.

**ANANYA:** A good meeting doesn't always end with a choice. Sometimes it ends with a better question.

She heads towards the lane with the groceries and the envelope held separately. I stay beneath the awning for a moment, watching the two sample colours change as the cloud moves. They are still the same cards. The light around them is what has changed.

**Continuity:** This is a separate professional-life scene from C2-19's square-layout drawings and C2-46's resident trial comparison. It does not create a new client NPC, a new business, a design contract for Candy or a friendship/romance shortcut. Ananya's client work remains hers.

---

## C2-52 — The window table changes hands

**Provisional window:** Wednesday 17 June, afternoon.  
**Location:** Corner Café.  
**Cast:** Nikhil, the café owner; Candy. Other customers remain unnamed and incidental.  
**Mainline role:** Give Candy a first unhurried café visit and establish Nikhil's practical hospitality. The café has its own rhythm; Candy is a customer, not a helper or a person who must solve a seating problem.

The café is cooler than the lane outside. The ceiling fan turns slowly above the tables, and the smell of coffee sits beneath the sharper scent of something toasted. A spoon taps once against a glass near the counter.

Nikhil is clearing the table by the window. A book is still open beside an almost-empty glass. He lifts the glass, checks the table and leaves the book where it is.

**NIKHIL:** She'll be back in a minute. Went out to take a call.

He says it because I am looking at the empty chair, not because he expects me to wait. There are other tables free: one near the counter, one against the side wall and a smaller one where the fan reaches only if it turns in the right direction.

I ask whether the window table is reserved.

**NIKHIL:** Not exactly. She asked me to keep an eye on her book while she took the call. That's all.

A customer comes in behind me and looks at the same table. Nikhil tells him the seat may be free shortly, but there is no need to wait. The customer glances at the side-wall table and says that one will do.

Nikhil clears a few crumbs from the side table and brings over a glass of water. He does not make a performance of accommodating anyone. The customer sits down and opens a folded newspaper.

I ask whether this happens often.

**NIKHIL:** People step out. Someone comes in. Usually it works itself out.

He says the window table is popular because people can watch the road without sitting in the middle of the room. Some customers like it because the light is good. Others prefer the side wall because they can talk without feeling as though the whole café can hear them.

He does not keep a list of who gets which table. He remembers a few preferences, but he does not promise a seat that is still occupied.

**NIKHIL:** If someone asks me to hold a table for two minutes, I can do that. If they disappear for half an hour, it becomes a different question.

The customer at the side wall asks whether the newspaper is today's. Nikhil says it is, then points out that the first few pages are missing because someone took them to read near the counter. The customer laughs and says the sports page is what he wanted anyway.

The woman with the book returns. She thanks Nikhil and slides into the window seat. She does not complain that another customer has taken the side table. The two people have found different places without needing a rule about who deserves the better one.

Nikhil turns back to me.

**NIKHIL:** What can I get you?

The window table is occupied when I arrive. A woman has a book open beside her glass, and Nikhil tells me it should be free soon. I take the side-wall table while I wait. The fan reaches it unevenly, but the room is quieter there. Nikhil brings the menu and leaves me time to decide.

A customer near the counter asks for less sugar in the next tea. Someone else wants to know whether the bakery delivery has arrived. Nikhil answers both while wiping a clean section of the counter. When the woman by the window closes her book, she puts the glass on the tray and leaves a small note beside it, thanking him for watching the page. He picks it up after she has gone and places it near the register. It is not a special favour. She asked, he agreed, and she came back.

Nikhil asks whether I would like to move to the window table now that it is free. I do. I order a drink and sit down, leaving enough room for the next person to pass without moving the chair.

**CANDY:** Do you remember what everyone orders?

**NIKHIL:** Some people make it easy. They order the same thing every time. Others change their mind when they see the menu. I remember what helps, not every detail.

He says he has regular customers who come at different hours. The morning crowd is in a hurry. In the afternoon, people stay longer if the weather is hot. In the evening, families sometimes come together and move the chairs before they sit down. He knows the patterns, but he does not assume that a person wants the same thing every day.

I ask whether he ever gets tired of people asking for small things.

**NIKHIL:** Sometimes. But most of it is just part of running a place. I get tired when people expect me to know what they want without asking.

He says he would rather someone tell him that the fan is too strong or that the tea is too sweet. He can do something with that. He cannot do much with a person who sits quietly and gets annoyed without saying why.

He is not asking me to give feedback. He is explaining why he asks people what they need instead of guessing. The woman with the book has gone, the newspaper customer has left, and someone else has taken the side-wall table. The café has not changed, but the people using it have moved through their afternoon.

I finish my drink. Nikhil asks whether I want another or whether I am heading out. Either answer is ordinary. I say I am leaving. He nods, clears the table and returns to the counter without trying to persuade me to stay.

As I step outside, the heat feels stronger than it did when I came in. I look back through the window. Someone else has taken the table I used first. I still do not know the names of the people who sat there. I know Nikhil's name, and I know which table I might choose next time. That is enough for one afternoon.


**Continuity and consequence:** This is a first unhurried café visit, not a new friendship milestone or a café-management task. Do not create a permanent reservation, table ownership or customer roster. Nikhil remains busy during the evening closing period; this scene uses his established all-days afternoon availability.

---

## C2-53 — The question that can wait until morning

**Provisional window:** Tuesday 23 June, evening.  
**Location:** Devika's home.  
**Cast:** Devika; Candy. A client remains an unnamed voice/message and is not introduced as a recurring NPC.  
**Mainline role:** Show Devika's professional life outside the shared-space agreement. She can be responsive without being available at every hour, and Candy's answer does not decide how she manages her work.

Devika is at the dining table with a laptop open and a notebook beside it. A glass of water sits near the edge of the table. She has finished one document and is reading a second, moving between the screen and a printed page.

She looks up when I arrive.

**DEVIKA:** I'm almost done. Unless this page has decided to become longer while I wasn't looking.

She saves the document and closes one tab. Another remains open with a few lines highlighted. She says she is checking a client's draft before sending it back tomorrow. It is not urgent, but she wants to leave a clear note rather than send a vague response.

Her phone vibrates. She glances at the message, then turns the screen towards herself again.

**DEVIKA:** That will be the same question in a different sentence.

I ask what it is.

She says a client has sent a message asking whether a small change to a document is acceptable. The question is not difficult, but the answer depends on a paragraph she has not finished reviewing. The client has also written that it should only take a minute.

**DEVIKA:** It may take a minute to type. It might take twenty minutes to understand what the minute is attached to.

She does not sound irritated with the person. She says people often ask for a quick answer because they do not know what information is needed. The problem begins when she replies before checking the context, then has to correct herself later.

She turns the phone face down and returns to the printed page.

**CANDY:** You could just answer tomorrow.

**DEVIKA:** I could. I could also send a short message saying when I'll look at it. Those are different things.

She says she has already told the client when she expects to review the draft. She does not want to ignore the message, but she also does not want to create the impression that every evening is an extension of the workday.

She opens the message again and reads it once more. The client has added a second line: *Sorry, just thought I'd ask while I remembered.*

Devika smiles slightly.

**DEVIKA:** That part is familiar. People remember something at the exact moment you are trying to stop working.

She says she does it herself sometimes. She has sent a message late in the evening because she did not want to forget a thought, then learned that the person receiving it might feel obliged to respond. She now tries to distinguish between writing something down for herself and expecting someone else to answer it immediately.

Devika reads the message again. It does not mention a deadline or a decision that must be made tonight. The question depends on the paragraph around it, so she does not want to answer only the simple part and let it sound complete.

**CANDY:** You can let them know you saw it without answering the whole question tonight.

Devika nods. She writes a short acknowledgment, says she will review the paragraph with the rest of the draft tomorrow, and sends it. She does not ask me to judge the client's request. The decision is about how she protects the quality of her own answer and the time she has already set aside.

After a moment, she explains that the hardest part of professional boundaries is not saying no to a dramatic request. It is resisting the small exceptions that slowly become the normal arrangement.

**DEVIKA:** One late message is not a problem. A hundred little exceptions can become a schedule you never agreed to.

She says she likes her work. She likes being useful when a document is confusing or a person needs to understand what they are agreeing to. But if she answers everything immediately, she has less time to read carefully. The client receives a faster answer, not necessarily a better one.

I ask whether people understand when she explains it.

**DEVIKA:** Most do. Some need to hear it twice. That's all right. A boundary is not a punishment.

She closes the laptop, but leaves the notebook open. There is one line on the page for tomorrow's work. She writes the client's name in the margin, then underlines the time she plans to review the document.

The room feels quieter once the screen goes dark. Devika asks whether I have eaten. I say I have. She offers tea, and I accept. She does not turn the evening into a work discussion again.

Before I leave, her phone lights up once more. She glances at it, sees no new message and leaves it where it is.

**DEVIKA:** Tomorrow is soon enough.

She returns to the notebook, not to the client's message. The work is still there, but it can wait until the time she chose for it.


Devika says the message is not the problem by itself. The problem is that it arrived after she had already decided when to finish the review. If she opens the document now, she may spend another hour trying to answer a question that cannot be answered properly until she checks the surrounding clauses.

**DEVIKA:** I can be responsive without being permanently available. Those are different things.

She shows me the sentence she has highlighted, keeping the client's name and document details turned away. The requested change looks small when read alone. In the paragraph above it, however, the same phrase has a defined meaning. If she changes the sentence without checking the rest of the document, the wording could become inconsistent.

I ask whether the client knows that.

**DEVIKA:** They may not. That's why they're asking me. It doesn't mean I have to answer before I've checked it.

She explains that professional work often looks like a series of small questions from the outside. A person sees one sentence and wants to know whether it can be changed. The answer may depend on a definition several pages earlier, or on a promise made in another section. A quick yes can create more work later, especially if the client assumes the change has been reviewed in context.

She writes a short acknowledgement on a blank page: she has received the message and will review the point in the morning. She reads it once, removes a phrase that sounds overly apologetic, and sends it. It is not a legal opinion or a final answer. It tells the client when they can expect a considered response.

**DEVIKA:** That's enough for tonight. They know I haven't ignored them. I know I haven't agreed to something I haven't checked.

She closes the laptop, but leaves the notebook open. There is one line on the page for tomorrow's work. She writes the client's name in the margin, then underlines the time she plans to review the document. She does not put the message at the top of the list simply because it arrived last.

I ask whether it is difficult to stop thinking about a document once she has opened it.

**DEVIKA:** Sometimes. Especially when I know exactly where the question is. But if I keep working because I don't want to stop, I start making tired decisions and calling them efficient.

She says she has learned to distinguish a real deadline from the feeling that a message should be answered immediately. Some work genuinely cannot wait. Some work can wait until she has the full context and a clear head. Treating every request as urgent makes it harder to recognise the difference.

The room feels quieter once the screen goes dark. Devika asks whether I have eaten. I say I have. She offers tea, and I accept. She does not turn the evening into a work discussion again.

Before I leave, her phone lights up once more. She glances at it, sees no new message and leaves it where it is.

**DEVIKA:** Tomorrow is soon enough.

She returns to the notebook, not to the client's message. The work is still there, but it can wait until the time she chose for it. The boundary is not a wall between her and other people. It is a way to give them an answer she can stand behind.

**Continuity:** This is a personal work-boundary scene, separate from Devika's shared-space wording in C2-43. Do not make Candy responsible for managing her client, create a new client character, imply a legal emergency or grant Devika authority over the neighbourhood agreement. Devika independently decides to acknowledge the message and review the document tomorrow; Candy's conversational response changes tone only and creates no hidden player choice or professional obligation.

---

## C2-54 — The last tray isn't the last batch

**Provisional window:** Sunday 21 June, afternoon.  
**Location:** Kavya's Bakery.  
**Cast:** Kavya, the baker; Candy. Other customers remain unnamed and incidental.  
**Mainline role:** Introduce Kavya's everyday business rhythm through a small decision about timing and waste. Candy is a customer, not an assistant manager.

The bakery is warm near the ovens and cooler by the front window. A tray of small buns sits behind the glass. There are only a few left, but Kavya has not taken the tray away.

She is writing something on a small pad when I step inside.

**KAVYA:** If you're looking at the buns, there are still a few. If you're looking at the empty space beside them, that's tomorrow's problem.

She says it with a quick smile. I ask whether she is making another batch.

**KAVYA:** I haven't decided. The morning was busy. The afternoon is quieter, but not finished.

She points to the tray. The buns have sold steadily, but not all at once. A few people bought one on their way past. Someone bought a packet to take home. Another customer asked whether there would be more later.

Kavya says she could make another batch, but the dough needs time and she does not want to prepare more than she can sell while it is fresh. She could also leave the tray as it is and begin tomorrow with a clean count.

**CANDY:** You could just make a lot. People will buy them.

**KAVYA:** Maybe. Or I'll be eating buns for two days and pretending that's a business plan.

She turns the pad around. It has a few short notes: what sold in the morning, what is left, and which items customers asked about. It is not a complicated ledger. She keeps it because memory becomes unreliable when several things happen at once.

She says the morning crowd is different from the afternoon crowd. Some people want something they can eat while walking. Others come after lunch and buy a small packet to take home. The same item can sell quickly one day and sit untouched the next.

**KAVYA:** I used to think a popular item would always be popular at the same hour. It doesn't work like that.

A customer comes in and asks whether the coconut biscuits are fresh. Kavya says they were made that morning. The customer buys a small packet and leaves. Kavya makes a note, then looks at the bun tray again.

She asks what I would choose if I were buying something for the walk home.

Kavya looks at the notes on her pad and points to the coconut biscuits. They came out later than the buns, so they are the freshest item on the counter. I ask whether there will be more tomorrow. She says probably, but she will decide after checking what is left at closing. She packs a small packet without insisting that I buy a full batch of anything.

She has decided to make a smaller second batch, not the full morning quantity. The people who asked for more may return, and the afternoon has enough time left for a short bake. A smaller batch gives her room to meet that demand without preparing more than she can sell fresh.

**KAVYA:** A smaller batch gives me room to be wrong without throwing away half the work.

She says the decision is not only about money. She dislikes wasting ingredients and time. If she makes too little, a customer may miss out. If she makes too much, the food is no longer at its best the next day. There is no perfect number, so she pays attention and adjusts.

I ask whether she enjoys the busy mornings more than the quiet afternoons.

**KAVYA:** They're different. In the morning, I move quickly. In the afternoon, I can finish one thing properly before the next person comes in.

She likes knowing the regular customers, but she does not expect every person who enters to become a regular. Some people come once. Some return after months. Some buy the same thing every time and some ask what is new.

She looks through the front window at the lane.

**KAVYA:** The bakery is part of the neighbourhood, but it doesn't have to be everybody's favourite place. It just has to be a good place to stop when someone wants it.

She writes the smaller quantity on the pad and puts the tray away from the front display so she can clear the counter. The decision is hers; my purchase has not determined it.

Before I leave, she asks whether the biscuits are for me or for the house. I say they are for the house, and she wraps them so they do not get crushed. The next customer arrives before I reach the door. Kavya turns to them with the same practical attention she gave me. The bakery continues without needing me to stay.


**Continuity:** This scene uses Kavya's established all-days morning/afternoon bakery schedule. It does not create a stock-management system, a player job, a recurring purchase obligation or a new named customer. Kavya's decision to make a smaller batch belongs to her; Candy's purchase choice is a light local-familiarity callback only.

---

## C2-55 — The walk that can turn back early

**Provisional window:** Friday 19 June, afternoon.  
**Location:** Lake walking path.  
**Cast:** Ajja; Candy. Other walkers remain unnamed and incidental.  
**Mainline role:** Let Candy join one of Ajja's established lake walks and see a part of his life that does not revolve around hosting family. The walk has no destination or task to complete.

Ajja is already near the gate when I come out. He has his walking shoes on and a folded handkerchief tucked into one pocket.

**AJJA:** I'm going as far as the lake. You can come if you feel like it.

He says it as an invitation, not a plan he expects me to accept. I fall into step beside him.

The road is still quiet. A scooter passes near the junction, and someone is sweeping the front of a shop. Ajja walks at a steady pace, not especially fast. He does not keep checking whether I am behind him.

When we reach the lake path, the water is pale under the afternoon light. A few people are already walking. One man is standing near the railing with a paper cup. Two women pass in the opposite direction, talking about something that happened at a school. A cyclist slows near the bend and rings the bell once before passing.

Ajja nods to one of the walkers. The man nods back but does not stop. They seem to know each other well enough to recognise one another without needing to turn every meeting into a conversation.

**CANDY:** Do you know him?

**AJJA:** I've seen him here for years. I know his face. I don't know what he does for a living.

He says that is normal. They sometimes exchange a few words, usually about the weather or the path. They do not need to become friends simply because they walk at the same hour.

We continue along the water. Ajja points out a section where the path becomes uneven after heavy rain. He says he usually steps around it, but he does not know whether it has been repaired recently. He has not checked.

**AJJA:** I come here to walk. If I notice something, I can mention it to the right person. I don't need to turn every walk into an inspection.

I ask whether he comes here every day.

He says he comes several afternoons a week, usually Monday, Wednesday and Friday, with Sunday when the week allows. If he slept badly or the weather is unpleasant, he stays home. If he has something else to do, he changes the day. He does not want the walk to become another appointment that he has to keep.

**AJJA:** A routine is useful because it makes the day easier. It becomes annoying when you start serving the routine instead of the other way around.

He slows near a bench. A woman is sitting there with a small bag on her lap. Ajja does not take the seat beside her immediately. He waits until she looks up, then asks whether the other end is free.

She says it is. He sits down, leaving a comfortable space between them. I remain standing for a moment, then sit on the low wall nearby.

The woman recognises Ajja and asks whether he has been walking less. He says he has been walking the same amount, but she may have changed her timing. She laughs and says she has been coming later because the mornings have been cooler.

They exchange a few ordinary remarks. She asks whether his grandson is visiting. Ajja says I am staying with them for a longer stretch this time. She looks at me and says I have grown since the last time she saw me. I do not know whether she remembers me or is simply being polite.

Ajja does not fill in the silence. He lets me answer.

When she has gone, I ask Ajja whether they know each other well. He says they have spoken here for years, but he would not call it a close friendship. They know when the other person usually comes, which side of the path they prefer and whether they have been away for a few days. Sometimes they walk together for part of the route. Sometimes they only exchange a greeting.

**AJJA:** It is enough to know someone is familiar. Not every familiar face has to become a plan.

He says there are two or three people he sometimes meets at the lake. If they arrive at the same time, they might walk together or sit for a while. If one of them changes the hour, the others do not wait around. Nobody has promised to keep the same schedule for the group.

I ask whether he would miss the conversations if they stopped meeting.

**AJJA:** Of course. But I would still come here. The walk is mine whether somebody joins me or not.

He says the same is true in the other direction. The woman may have her own reasons for coming, and he does not need to know them all. They can share a bench or a few minutes of conversation without becoming responsible for one another's routine.

He adjusts the handkerchief in his pocket and looks back towards the water. He is not waiting for anyone else to arrive. The path has its own small movement: a person turns back, a cyclist slows, someone pauses to tie a shoe and then continues. Ajja watches for a moment, then stands when he is ready.

The woman asks whether I used to come here with Ajja. I say I remember the water and the walk more clearly than the people. She says that is fair; the path looks different when you are small. She started coming regularly after her work hours changed. Some weeks she comes often; other weeks she misses several days. She does not treat it as a strict routine.

Ajja and the woman exchange a few ordinary remarks about the path. I listen without needing to introduce myself or make the conversation longer. When she stands, she continues along the path. Ajja waits until she has moved away before getting up. He does not follow her or call after her.

We reach the point where the path curves back towards the road. Ajja asks whether I want to continue to the far end or turn back. We walk a little farther, then stop near the railing. A bird moves across the water and disappears behind the reeds. Ajja does not try to identify it. He says he used to know more of the local birds, but he has forgotten a few names.

We stand for a few minutes, then turn back without making the extra distance feel like an achievement. On the way home, Ajja asks whether I liked the walk. I say it was quieter than I expected.

**AJJA:** It depends on the hour. Some days there are more people. Some days you hardly see anyone.

He says he likes the fact that he can come here without arranging to meet someone. If he sees a familiar face, he says hello. If nobody is around, the walk is still worth doing.

I ask whether he ever gets bored of the same route.

**AJJA:** Sometimes. Then I take the other side. I don't need to invent a new life every Wednesday.

He says the lake is not a place he has to show me. It is simply somewhere he goes. If I want to come again, I can. If I prefer another part of town, that is fine too.

He says there are two or three people he sometimes meets at the lake. If they arrive at the same time, they might walk together or sit for a while. If one of them changes the hour, the others do not wait around. Nobody has promised to keep the same schedule for the group.

**AJJA:** It is enough to know someone is familiar. Not every familiar face has to become a plan.

When we reach the gate, he checks the time and says he will read the newspaper before lunch. The walk has not changed his day or made me responsible for keeping him company. I have seen a small part of his routine, and he has let me join it without turning it into a special occasion.


**Continuity:** This scene uses Ajja's established Monday/Wednesday/Friday afternoon lake-walk routine, with Sunday when the week allows. The other walkers are incidental and do not become new named NPCs. The scene must not create a daily walking obligation, a repair task or a promise that Candy will accompany Ajja again.

---

## C2-56 — Ravi uncle remembers the house

**Provisional window:** Tuesday 16 June, evening.  
**Location:** Ravi Stores.  
**Cast:** Ravi, the existing provision-store owner; Candy.  
**Mainline role:** Let Candy experience being recognised through his grandparents' everyday connections. Ravi remembers the family more clearly than Candy remembers him; the scene should be warm without pretending they were close.

The store is bright under its tube lights. A ceiling fan hums above the biscuit jars, and a small radio is playing behind the counter. The shelves are close together, with packets of rice and lentils stacked near the back and household essentials arranged beside the counter.

Ravi looks up when I enter.

**RAVI:** Ah. You're Saraswathi aunty's grandson, aren't you?

I stop for a moment. He smiles as if he has already decided that I am.

**RAVI:** I thought so. You used to come here with your grandparents. Smaller than the counter, I think.

I say I remember the store, but not every visit.

**RAVI:** That's all right. You were here for the biscuits. I was the person asking your grandfather whether he needed anything else.

He does not seem offended that I cannot place him immediately. He asks how Ajja and Ajji are doing. I tell him they are well, and that I am staying with them for a longer stretch this time.

**RAVI:** Good. They like having someone around. Your grandfather still walks past in the mornings?

I say he does. Ravi nods and says he sees him now and then, though they do not always stop to talk. Sometimes Ajja buys something small; sometimes he only waves from the road.

Ravi asks whether I need anything. I look at the shelves. I came in because I wanted to see the store properly, but now that I am here I realise I do not have a particular item in mind.

**CANDY:** Has the store changed much?

**RAVI:** Enough that you won't find everything where you remember it. Not that you were old enough to remember the shelves.

He points towards the back. The rice and flour used to be on the other side. He moved them after changing the counter layout. The biscuit jars are still near the front because children can see them, though he says he has learned not to keep the expensive packets at the lowest shelf.

He explains that the store changes in small ways. A brand disappears, a new one arrives, a shelf gets moved because customers keep asking for something from the back. He does not rearrange everything at once. If he changes too much, regular customers spend a week asking where things have gone.

**RAVI:** People come here because they know where things are. I can improve the layout without making them search for their usual rice.

A customer enters and asks for a particular packet. Ravi reaches for it without looking, then notices the shelf is empty. He checks the stock list and says the delivery should arrive tomorrow. The customer asks whether another brand is similar. Ravi points to two options and explains the difference without insisting on the more expensive one.

The customer chooses the familiar brand in a smaller packet and leaves.

Ravi returns to me.

**RAVI:** That's the problem with changing shelves. I know where everything is. The person who comes in once a week doesn't.

I ask whether he remembers every customer.

**RAVI:** Not every name. I remember what helps me serve them. Some people want the same thing every time. Some ask me to recommend something. Some want to look without being followed around.

He says he remembers my grandparents because they have been coming to the store for years. He remembers me as a child only in pieces: a small figure near the counter, a question about biscuits, and a habit of looking at the shelves while the adults talked.

**RAVI:** You don't have to remember me. I remember the house. That's enough to start.

The sentence is casual. He turns to straighten a stack of packets, leaving me room to decide whether to continue the conversation.

I admit that I remember the jars and the fan more clearly than the store itself. Ravi laughs and says the fan has been there longer than most of the shelves. He tells me which counter used to stand near the entrance, then asks whether I want to look around.

I ask what Ajja and Ajji usually buy. Ravi says he will not list their shopping for me, but he can tell me they usually buy only what they need for the next few days. Ajji prefers checking produce herself at the market; the store is for the things that keep. He says that is how many households shop.

I ask whether the neighbourhood has changed. Ravi says some families have moved, some children have grown up and some shops have changed hands. The lane is still familiar, but the people using it are not frozen in the same year. He notices the changes most when an old customer brings a younger family member.

**RAVI:** The shop stays in one place. The people don't.

He says a shopkeeper has to remember both the shelves and the people who use them. He does not need to know everyone's business. He needs to know enough to make the next visit easier.

A familiar customer comes in and greets him. Ravi asks whether the item the customer bought the previous week was useful. The customer says yes and asks for another. Ravi reaches for the shelf. I step aside so they can finish. The store continues around me, not because I have become part of it, but because it was already running before I arrived.

I look at the counter and recognise one of the old jars. It is still there, though the labels have changed. Ravi notices where I am looking and says the jar has survived three rearrangements. He does not know whether it will stay there forever. It is useful, so he keeps it.

I leave without buying anything. Ravi simply says to come by whenever I need something.

**RAVI:** Tell your Ajji I said hello. And tell your Ajja the fan still works.

I say I will. Outside, the lane looks the same as it did when I entered, but I know one more person who belongs to its ordinary rhythm.


He asks whether I remember the old shopkeeper who used to give me a small packet of biscuits when I came with Ajji. I say I remember the biscuits more clearly than the person. Ravi laughs and says that is a fair division of memory.

**RAVI:** Your grandmother used to tell me not to give you too many. Then she would buy another packet for the house.

He does not present it as a secret or a special favour. It was an ordinary negotiation between a grandparent and a shopkeeper who saw the family often. He remembers that Ajja usually checked the list before asking for anything. If he had forgotten one item, he would come back later rather than make Ajji carry everything at once.

I ask whether he still sees them regularly.

**RAVI:** Not every day. Sometimes your grandfather comes in the morning. Sometimes I see your grandmother when she is walking back from the market. People have their own routines. You notice them when they cross yours.

He says the store has changed in small ways. Some shelves have moved, and the counter is not the same one I might remember. The people who come in have changed too. Children who once came with their parents now stop on their own. A few old customers have moved away. Others still buy the same things, although the brands on the shelves are different.

Ravi points towards the narrow aisle near the back. He says it used to be easier to see the whole shop from the counter, but the newer shelves have made the space more useful. He had to learn where people pause and where they need room to turn. A store is not only a collection of products; it is the path people take to reach them.

I tell him I remember the store feeling smaller.

**RAVI:** You were smaller.

He says it with a smile. He does not claim that the shop has stayed exactly as it was. I remember a child's view of the shelves, the counter and the jars. He remembers a family coming in and leaving with what they needed. Both memories can be true without being the same.

A customer asks for something from the top shelf. Ravi reaches for it, checks the label and hands it over. He returns to the conversation without making the customer wait for an explanation of the past.

**RAVI:** Your grandparents don't need me to tell them where everything is. They know the shop better than I do in some ways. But it's nice when you come in. Makes the place feel connected to the same lane, even though the years have gone by.

He asks whether I am settling in. I say I am getting used to being here for ordinary days rather than a short visit. Ravi nods and says that is how a place becomes familiar: not through one big outing, but by knowing which shop is open when you need something and who is usually behind the counter.

He does not ask me to bring a message to Ajja or promise that he will visit the house. If he sees them, he will ask how they are. If they come to the store, he will serve them. That is enough.

I buy a small packet of biscuits. Ravi puts it in a paper bag and tells me not to let it get crushed on the way home. The purchase is ordinary. It does not repay an old kindness or create a new obligation. I leave with the packet and a clearer memory of the person behind the counter.

**Continuity:** Ravi is the established Ravi Stores owner already referenced by the provision-store activity. Do not invent a new shop, new business system or a close childhood friendship. Ravi's recognition comes from his long familiarity with the grandparents, not from Candy remembering every visit. No errand or household shopping duty is created.

---

### Optional alternate morning route — not an additional mandatory stop

## C2-57 — A call that isn't a report

**Provisional window:** Sunday 21 June, evening.  
**Location:** Grandparents' home, in the sitting room or veranda.  
**Cast:** Lakshmi (Amma) and Nandini by phone; Candy. Appa is not assumed to join the call.  
**Mainline role:** Give the family relationship a substantial, accessible beat during the longer stay without turning the call into a daily status report. Let Amma and Nandini have their own lives and questions. This is separate from the optional multi-stage call arcs; it does not complete or replace any of those stages.

The house has settled into its evening rhythm. Ajji is finishing something in the kitchen, and Ajja has taken his newspaper to the veranda. My phone lights up with Amma's name.

I answer from the sitting room. Nandini is already beside her on the video call, leaning into the edge of the frame.

**NANDINI:** There he is. The temporary resident.

**CANDY:** Temporary?

**NANDINI:** You have been there a week. I need a more official title.

Amma tells her not to start. She asks whether the call is coming through clearly and adjusts the phone so both of them fit on the screen. They are at home in Bengaluru. A half-folded cloth and a steel tumbler sit on the table beside them; the evening has not stopped just because they are calling.

**AMMA:** We thought we'd call properly today. The short messages are useful, but they don't tell us much.

She does not ask for a list of places Candy has visited or people he has met. She asks whether the longer stay is beginning to feel different from the usual short visit.

**AMMA:** When you came for a week, you were always looking at the calendar. This time you don't have to fit everything into two or three days.

I say it is different, though I am still learning which parts of the day belong to which people. Some places are familiar from childhood. The way people use them now is not.

**PROLOGUE CONTINUITY — USE ONLY THE RECORDED MOTIVATION**

If Candy's opening motivation flag is present, use exactly one of the following short exchanges before Nandini asks whether the neighbourhood has changed. Do not add a player prompt.

- If `stay-motivation-grandparents`: **CANDY:** I wanted the ordinary time with Ajja and Ajji. I think that is what I am getting used to most—not having to wait for a special plan to sit with them. **AMMA:** That's the part I hoped you would have. The rest can happen around it.
- If `stay-motivation-neighbourhood`: **CANDY:** I wanted to see what the neighbourhood is like now. I have started noticing that knowing a road and knowing the people who use it are two different things. **NANDINI:** That's a better discovery than a list of shops.
- If `stay-motivation-rhythm`: **CANDY:** I wanted a few ordinary weeks without planning every day around the visit. I am still settling in, but the days are beginning to feel less like an itinerary. **AMMA:** Good. You don't have to make them prove anything.

If the flag is absent on an older save, omit this callback. Never infer a motivation from later behaviour or from a missed scene.


Nandini asks whether the neighbourhood has changed or whether Candy is only noticing it because he has more time.

**NANDINI:** Maybe both. You used to come home and say you went to the shop and then came back. Now you're learning which person is at the shop and when.

**CANDY:** That sounds like a very detailed report.

**NANDINI:** I'm trying to understand the research.

Amma laughs and asks Nandini to let him answer in his own way. She says the point of the stay was never to collect experiences or prove that he could become part of a place. His grandparents wanted more time with him, and he wanted to stay long enough to find out what ordinary days there felt like. The reason he chose before leaving home was one thing he hoped to find, not a promise to turn the visit into a project. Everything else could happen naturally.

**AMMA:** If you have a good day, tell us. If you have an ordinary day, that's also a day. You don't need to make it sound interesting for us.

I look towards the veranda. The doorway is open, and I can hear the newspaper move when Ajja turns a page.

**CANDY:** It is mostly the same. I think I notice more of it now.

**NANDINI:** Such as?

**CANDY:** The times when everyone is doing something different. Ajji is in the kitchen, Ajja is outside with the paper, and nobody is waiting for the next plan.

Nandini says that sounds like the part of a visit she usually misses. When she comes for a short stay, everyone tries to make time for her. There is always somewhere to go or something to do. By the time she settles into the house, it is nearly time to leave.

**NANDINI:** I remember the veranda as the place where the day ended. I never thought about what everyone was doing before that.

**AMMA:** Because you were usually asking when we were going out.

**NANDINI:** I was young. I had priorities.

**CANDY:** Apparently the newspaper was not one of them.

Amma smiles. She says Ajja has always liked reading in the same place, but the rest of the house changes around him. Some evenings the kitchen is busy; other evenings Ajji finishes early and sits with him. A longer visit makes those differences easier to notice. Candy does not have to join every conversation or turn each quiet hour into an activity.

**AMMA:** That's what I wanted you to have. Not a schedule. Just enough time that nobody has to stop being themselves because you're visiting.

Nandini looks away from the screen for a moment. Someone has called to her from another room, but she answers that she is still on the call. She comes back into frame with the same half-smile.

**NANDINI:** I think I understand it. When we visit, we become the event. When we stay longer, we become part of the ordinary day.

**CANDY:** That sounds more official than temporary resident.

**NANDINI:** Don't get promoted too quickly.

Amma says she has enjoyed hearing about the small things, even when they are not particularly interesting. She also says there is no need to call every time something happens. A message is enough when Candy feels like sending one; a longer call can happen when everyone has time.

I ask what their week has been like. Amma says it was mostly ordinary. She finally finished a small task she had been postponing, then spent the rest of the afternoon doing something else instead of finding another task to replace it. Nandini says that is not the same as having a free afternoon.

**AMMA:** It is if I decide it is.

**NANDINI:** Fair.

Nandini says she has been collecting ideas for her course but has not settled on one. She has stopped trying to make every idea useful before she has even explored it. Amma says that sounds sensible, then immediately asks whether she has written any of them down. Nandini says she has, but she is not showing the list on camera.

**NANDINI:** It's a working list. It isn't ready for inspection.

**CANDY:** I know that feeling.

**NANDINI:** You are not allowed to inspect it either.

The exchange is light, but I can hear that they have been talking about it without needing me to take part. Amma asks one question about the course, Nandini answers, then asks Amma whether she has finished the task she mentioned. Their conversation moves back and forth without either of them waiting for me to keep it going.

Nandini shifts the phone and turns the camera towards a corner of her room. There is a small table against the wall, a chair pulled slightly away from it and a sketchbook resting beside a lamp. A few sheets of paper are pinned above the table, but the arrangement is still loose.

**NANDINI:** This is the corner I'm trying to sort out. Not the whole room. Just this bit.

She explains that she wants somewhere to leave her course work open without having to clear the table every time someone needs the space. She has been looking at different ways to use the wall above it. One idea gives her more shelf space; another leaves the wall clear and brings the lamp closer to the chair. She has drawn both, but neither feels quite right yet.

**CANDY:** What do you want it to be like when you're actually using it?

Nandini looks at the corner again. She says she wants it to feel like a place where she can stop halfway through something and return to it later. She does not want to arrange it so neatly that she becomes afraid to leave a notebook open. The course is part of the reason she is thinking about it, but she also wants a small space that belongs to something she is choosing for herself.

**NANDINI:** I keep finding pictures that look nice. Then I look at my table and remember I still need to sit there.

Amma laughs. She says a room corner has to work on an ordinary weekday, not only in a photograph. Nandini agrees, but says she still wants it to look like hers. She is not asking me to choose the shelf or tell her where the lamp should go. She is showing me what she has been thinking about.

She turns the camera back towards herself and says she has not enrolled in the course yet. She wants to look at the time commitment and see whether the lessons fit around the rest of her week. She is interested, but she does not want to sign up just because she has postponed it for so long.

**AMMA:** That's sensible. You can be interested and still take a little time to decide.

Nandini says she knows. She has already put the course information somewhere she can find it again. For now, she wants to try one small change to the corner and see whether she actually uses it.

Amma says she went for her own evening walk earlier in the week and ended up talking with a neighbour longer than she expected. She had planned to return home quickly, but the conversation was pleasant and she let the evening run on. She says it felt good not to turn the walk into another task to complete.

**NANDINI:** You always say you don't have time, and then you come back with a whole story.

**AMMA:** I had time because I stopped trying to fit three other things into it.

She smiles as she says it. She has not made a new routine or promised to meet the neighbour every evening. She simply enjoyed the walk and the conversation. Nandini asks what they talked about, and Amma begins explaining before remembering that the call is supposed to include me too. She asks whether I have anything else to tell them, but the question feels open rather than like a turn in an interview.

I realise I have been listening more than speaking. Nobody seems to mind. The call is not an interview, and the silence between replies is not a problem to fill.

Nandini asks whether I have found a place I would take them if they came to visit. I say I might choose the market or the lake, depending on the day. She says they can decide when they are there. She does not assume a date or ask me to organise the visit.

Amma says they may come down later in the year if work and Nandini's plans allow. It is a possibility, not a promise. She does not ask me to reserve a weekend or make arrangements with the grandparents.

**AMMA:** We'll see when it works. No need to plan the whole thing tonight.

Nandini asks whether Ajja and Ajji are nearby. I say they are in the house. Amma asks me to tell them she called, and Nandini adds that she wants to hear about the lake walk when she visits. It is a simple message, not a new task.

The call has lasted longer than the usual check-in. Nobody has asked me to account for every afternoon, and nobody has tried to turn the stay into a project. Amma and Nandini have shared a little of their own week, too.

Before hanging up, Nandini leans closer to the camera.

**NANDINI:** Don't become so local that you forget us.

**CANDY:** I was planning to forget the Wi-Fi password first.

She laughs. Amma tells us both to stop and says goodnight.

I put the phone down. Ajji asks whether that was Amma. I say yes and pass on her message. Ajji answers that she will call back when she has a quiet minute. She does not stop what she is doing to make a performance of the call.

The house returns to its ordinary evening. The conversation has not changed the plan for the stay. It has made the distance between two homes feel a little less like a separation and a little more like two parts of the same week.


**Continuity:** This is a one-time mainline family conversation, separate from the optional multi-stage calls. It does not set any optional call-stage flags, promise a family visit date, or assume Appa joined. Amma and Nandini retain their own independent plans. The later Chapter Four visit remains subject to its established schedule and is not guaranteed by this conversation.

## C2-41 — Where the bus should stop

**Provisional window:** Sunday 28 June, morning; optional alternative to the green-path morning segment of C2-28.  
**Location:** Shetty home.  
**Cast:** Deepa and Kabir, both scheduled at home during the morning.  
**Route role:** Optional household route for players who spend the morning with the Shetty family instead of visiting Meera on the green path. This is a follow-up to Kabir's road work, not a second version of the same road-width problem. It advances his own model by one decision while remaining understandable if C2-20 was missed.

Kabir has put the cardboard town back together. The road now turns past the tree without swallowing the open patch. The small paper bus can reach both buildings. A new piece of card sits beside the road, still blank.

Deepa is sorting a few things on the veranda table. She glances at the model when Kabir moves the bus from one building to the other.

**DEEPA:** You've left a space beside the road.

**KABIR:** The bus needs to stop somewhere.

If Candy saw C2-20, Kabir says the bus can make the turn now and he has started thinking about where it should stop. If Candy missed that scene, Kabir gives a short explanation: he changed the bend so the bus can reach both buildings without taking away the open patch. He does not repeat the earlier test or ask Candy to approve it.

He places the blank piece beside the road.

**KABIR:** I thought it could go here. But then the people have to cross the road.

Deepa asks him to show where the paper figures are coming from. Kabir places two folded figures near the buildings and moves one towards the bus stop. The figure reaches the road, but the bus is in the way.

**DEEPA:** Is the stop in the wrong place, or does the person need another way to reach it?

Kabir looks at the model. He moves the stop closer to the building. The figure can reach it more easily, but the bus now blocks the narrow turn.

**KABIR:** If I move it here, the bus can't turn properly.

He moves it back.

I ask whether the stop has to be beside the road.

**KABIR:** The bus has to stop near the road. The people don't have to stand in the road.

Deepa nods. She asks him to show where someone would wait if they arrived before the bus. Kabir puts one figure near the open patch and another beside the building. He says one person can wait under the tree, but the other may be coming from the far side of the model.

He takes the blank card and holds it over two possible positions.

**DEEPA:** Which place gives them a way to wait without blocking somebody who is walking through?

Kabir does not answer immediately. He moves the figures again. The model is small enough that every change affects something else.

**FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT**

- **Ask who needs to use it.**  
  Kabir says the bus is for anyone in his town, not only the people who live near the first building. He moves the stop a little closer to the centre so the two figures do not have to cross the whole model. He still needs to make a path from the second building.

- **Ask where someone can wait without standing in the road.**  
  Kabir puts the stop near the open patch, then makes a small waiting area beside it. Deepa asks whether that leaves enough room for someone to walk past. He shifts the card until the figures can stand beside the route rather than on it.

- **Suggest putting the stop beside the building.**  
  Kabir tests it. The figure reaches the stop easily, but the bus has to turn too sharply and the other building is harder to reach. He moves it back and says that position solves one problem while creating another.

- **Let Kabir test both places without suggesting one.**  
  Deepa asks him to move the figures through each version. Kabir tries the route twice, then leaves the card between the two positions while he thinks. He does not need to decide immediately.

Kabir finds a small strip of cardboard and lays it beside the road. It becomes a path from the second building to the waiting area. The figures can reach the stop without crossing the bus's turning space. It is not a finished design, but he can explain why he put the pieces there.

**KABIR:** Now the bus can stop, and people can get there.

Deepa asks whether he wants to label the stop. Kabir says he might, but he has not decided what to call it. He writes a small question mark on the blank card and places it beside the road.

I ask whether the town is finished now.

**KABIR:** No. I still want a bridge. But the bus stop can stay like this for now.

Deepa smiles. She does not tell him that the model is complete or turn the bridge into homework. She says he can leave the pieces where they are as long as they are not in the way of the people using the room. Kabir gathers the loose scraps into a box but leaves the road and bus stop in place.

He asks whether the model should look exactly like the real town.

**KABIR:** A little. But I can change things.

Deepa says that is the point of making a model. It can borrow ideas from a real place without having to copy every part of it. The model can help Kabir think about where people wait and how they move, but it cannot prove that one arrangement will work for everyone outside.

If Candy mentions the square, Deepa keeps the distinction clear. Kabir's model is his own town. The residents can notice a useful question in it without treating the cardboard as a vote or a design instruction.

**FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT**

- **Tell Kabir the route is easy to follow now.**  
  He smiles and says he wants to add the name when he thinks of one. The stop stays where it is for the moment.
- **Ask what he might build next.**  
  **KABIR:** Maybe the bridge. Or the road to the other side.  
  He says he will decide after he has looked at the model again.
- **Say he can change the stop later if the town grows.**  
  Kabir nods. He likes that the model does not have to be finished all at once.
- **Leave him and Deepa to continue.**  
  Deepa asks whether he wants to keep the blank card or put it away. Kabir leaves it beside the road so he will remember the question.

The scene ends with Kabir keeping ownership of the next decision. Deepa has helped him think through access without taking over. Candy has joined the conversation without becoming the person who approves the model.

If the player takes this route instead of C2-28's green-path morning segment, the afternoon C2-28 review remains available. It may include a neutral note that the residents have heard a child's perspective about waiting space and access, but it must not claim Kabir's model proves anything about the real square. If C2-20 was missed, this scene still stands on its own; if C2-20 was seen, this scene advances from the completed road-turn decision to the separate bus-stop decision.

**Continuity and consequence:** This is an optional Sunday-morning household scene, not an additional mandatory stop. Deepa and Kabir are both scheduled at the Shetty home. Kabir remains the author of his model; Deepa asks questions and gives him room to explain. The scene does not repeat the road-width test from C2-20, determine the residents' bench decision or turn the model into a design tool for the real square.

## C2-58 — The invitation he keeps rewriting

**Provisional window:** Saturday 20 June, evening.  
**Location:** Nayak home.  
**Cast:** Rohan; other family members are not assumed to join.  
**Mainline role:** Give Rohan an earlier, distinct step before C2-26. He wants to spend time with friends without making himself responsible for the entire evening. The scene establishes his decision about a future invitation; C2-26 later shows him practising a more relaxed kind of friendship with Candy.

**First-meeting recovery:** If Candy has not met Rohan before this visit, Rohan introduces himself before showing the draft: **ROHAN:** I'm Rohan. You're staying with your grandparents, right? I don't think we've properly met. Set `met-rohan` and the first-meeting memory. Do not also play the already-known greeting.

Rohan is sitting on the floor beside the low table. His phone is open to a message draft. A game controller lies near his knee, but the console is off.

He reads the message, deletes a line and starts again.

**ROHAN:** I have written this four times. It's an invitation, not a railway timetable.

I ask what he is trying to organise.

**ROHAN:** Another game night. Not a big one. Just a few people, something to play, maybe food if everyone is hungry. But every time I write it, I start adding details.

He shows me the draft. It has a proposed start time, three game options, a backup game, a note about snacks and a question about how late everyone can stay. He has even written a line saying people can leave whenever they want, then added a second line explaining what time the last round might end.

**CANDY:** You have already planned the part where people leave.

**ROHAN:** I know. That's how bad it got.

He laughs at himself, but he is not entirely joking. The last group evening was enjoyable. People arrived, played, talked and went home. The difficulty was that Rohan spent most of it checking the time and trying to keep the plan moving. When two people wanted different games, he treated it as a problem he had to solve immediately.

He tells me about one moment in particular. A friend arrived after the first round had started and stood near the doorway, trying to work out whether to join. Rohan stopped the game to explain the rules, then realised another friend had to leave in ten minutes. He switched to something shorter. A third person had only just settled into the first game and asked whether they could finish it before changing.

Nobody argued. They adjusted, played another round and carried on. Rohan remembers the evening as a good one, but he also remembers watching the room more than the screen. He kept checking whether the person who had arrived late was included, whether the person leaving had enjoyed enough of the game and whether the change had annoyed the friend who wanted to finish the first round.

**ROHAN:** I was trying to make every person feel like the evening had been planned for them.

**CANDY:** Did anyone ask you to do that?

**ROHAN:** No. They were just there to play. I kept turning normal differences into things I had to fix.

He says the late arrival eventually found a place in the next round. The friend who had to leave said goodbye and went home. The person who wanted to finish the first game stayed for another round. None of those outcomes was a failure. Rohan had been treating the evening as if there were one correct version and he had to keep everyone inside it.

He looks at the draft again. The message asks people to tell him what they prefer before they arrive, but he realises that some of them will not know until they get there. He deletes that question. If someone has a preference, they can say so. If they do not, the evening can still begin.

**ROHAN:** I think I was trying to prevent the awkward bit where people decide what they want at different times.

**CANDY:** That's usually the bit where people start talking to each other.

Rohan laughs. He says he can leave a little room for that instead of trying to solve it in the message.

**ROHAN:** Nobody asked me to do all that. I just thought if I didn't keep things moving, everyone would get bored.

He says he wants another evening with the group, but he does not want to send a message that makes people feel they have agreed to a whole schedule. He also does not want the invitation to be so vague that nobody knows what he is asking.

I ask whether he actually wants to play the games he listed.

**ROHAN:** One of them. Maybe two. The rest are there because I thought someone else might prefer them.

He looks at the screen again. The draft is not wrong; it is simply trying to answer every possible question before anyone has asked one.

**CHOICE — What do you suggest he changes?**

- **Keep one game and leave the rest for later.**  
  **CANDY:** Tell them what you want to play first. If somebody wants something else, you can decide when they get there.  
  Rohan removes the backup list. He keeps one game he actually wants to play and adds that people can bring another suggestion if they feel like it. The invitation becomes shorter without pretending everyone will want the same thing. Preserve `r2-invite-one-game` for the later callback.

- **Ask one friend to choose the second game.**  
  **CANDY:** You don't have to be the person who picks every round. Ask someone else what they want to play.  
  Rohan considers it, then adds a line asking one of the regulars to bring a choice. He says he likes having something to look forward to, but he does not need to control every part of the evening. Preserve `r2-invite-delegate` for the later callback.

- **Remove the start-to-finish schedule.**  
  **CANDY:** Give them a time to arrive. Don't decide when every round has to end.  
  Rohan deletes the round timings and keeps a simple start time. He leaves the end open. If someone needs to leave early, they can; if the group wants to keep playing, they can decide then. Preserve `r2-invite-open-time` for the later callback.

- **Leave the draft unsent tonight.**  
  **CANDY:** You can wait until you actually feel like inviting people. It doesn't have to happen because you wrote the message.  
  Rohan locks the phone and puts it beside the controller. He says he still wants to see the group, but he does not want to turn the invitation into another thing he has to finish before he can relax. Preserve `r2-invite-unsent` for the later callback.

Whichever approach he chooses, Rohan reads the message once more. He does not add a second explanation. If he sends it, the replies can arrive when people have time. If he leaves it unsent, the evening remains his and he can decide another day.

**ROHAN:** I think I was trying to make sure nobody had a bad time before they even arrived.

I say that nobody can promise that.

**ROHAN:** Exactly. Someone might not like the game. Someone might get a call. Someone might leave after twenty minutes. It doesn't mean the whole evening failed.

He says he likes being the person who invites people over. He likes seeing different friends in the same room, especially when they would not normally meet. He just does not want to spend the evening watching everyone for signs that they are bored.

The controller is still beside him. He picks it up, checks the battery and puts it down again.

**ROHAN:** I still want to play something. I just don't need to turn tonight into a test run for the next group evening.

We talk for a little while about the games he actually enjoys, rather than the ones he listed because he thought someone else might prefer them. He admits that he had almost forgotten to choose something for himself. The controller stays beside him; tonight's visit does not need to become a second game night.

The later C2-26 visit gives Candy and Rohan room to share a short game without making this invitation conversation carry a second player decision.

Before Candy leaves, Rohan checks the draft one last time. He has either sent a simpler invitation, asked a friend to choose one part, removed the schedule or left it unsent. He does not ask Candy to monitor the replies or help organise the evening.

**ROHAN:** If it happens, it happens. If it doesn't, I'll still see people.

He says it more to himself than to me. Then he puts the phone away and asks whether Candy wants to come by again sometime. The question is open; there is no date attached.

He reads the draft aloud. It sounds less like an invitation and more like a list of conditions. He stops halfway through, looks at the phone and deletes the last two lines.

**ROHAN:** I keep thinking if I don't plan enough, people will arrive and have nothing to do. Then I plan so much that it sounds like they have to follow a programme.

I ask whether the previous game night went badly.

**ROHAN:** No. That's why I'm doing this again. It was fun. But I kept checking whether everyone was enjoying the same game, whether the food was enough, whether somebody wanted to change teams. I was playing and hosting and checking the clock at the same time.

He says that after everyone left, he remembered the parts he had not enjoyed: pausing a game to explain a rule again, trying to choose something that would suit everybody, and worrying that a quiet person might be bored. He had treated each pause as something he needed to fix. Later, one of his friends told him the evening had been relaxed. Rohan had not noticed because he was busy monitoring it.

**ROHAN:** I think I was the only person who thought it needed managing.

He puts the phone down and leans back against the sofa. He says he wants to invite the same loose group again, but he does not want to promise a particular game or a perfect evening. People can arrive, choose something, change their minds and leave when they need to. If nobody wants to play the same thing, they can sit and talk. That should not count as a failed plan.

I ask whether he is worried that people will think he has not organised anything.

**ROHAN:** Maybe. But if I have to entertain everybody, I don't get to enjoy having them over.

He picks up the controller and turns it over in his hands. The console is still off. He says the message only needs to tell people when he is thinking of having the evening and that they can bring a game if they want. The rest can be decided once they are there.

He types a shorter version. It gives a day and a broad start time, says there will be something to play, and leaves the rest open. He does not list a backup plan or ask everyone to confirm what they intend to do. He reads it once, then once more.

**ROHAN:** That's better. It sounds like I actually want them to come, not like I'm assigning them a slot.

He does not send it while I am watching. He says he will check the day with the people he wants to invite, then send the message when he knows it works. The invitation is not a test of whether anyone likes him. It is a way to make room for an evening that might be enjoyable.

I ask what happens if only two people can come.

**ROHAN:** Then two people come. We can still play something. If nobody can, I'll do something else. It doesn't mean I need to keep moving the date until everybody is free.

He looks at the screen again. There is a temptation to add one more sentence about bringing snacks, but he leaves it out. People can ask if they need to know anything. He does not need to anticipate every possible question before sending a simple invitation.

The controller is still beside him. He switches the console on and opens a game, but does not start a match immediately. He says he might practise for a little while, though he is not trying to become better before the next evening. He just wants to play.

**ROHAN:** I forgot that I can use the console when nobody's coming over.

He laughs at the thought, then chooses a game. The draft remains saved on his phone. The next step is his: check the date, send the invitation, and let the people who receive it decide whether they can come. He does not need Candy to approve the wording or take responsibility for making the evening work.

**Continuity:** This is the earlier invitation decision. C2-26 is the later follow-up, where Rohan plays with Candy without turning the visit into a hosted event. If C2-58 was seen, C2-26 may reflect the chosen invitation approach; if it was missed, C2-26 stands alone. No weekly game-night schedule, attendance obligation or group-management duty is created. The four invitation outcomes are mutually exclusive narrative memories: `r2-invite-one-game`, `r2-invite-delegate`, `r2-invite-open-time` or `r2-invite-unsent`.

## C2-59 — The work she hasn't agreed to

**Provisional window:** Wednesday 24 June, morning.  
**Location:** Green path.  
**Cast:** Meera, scheduled at the green path on Wednesday morning; Candy.  
**Mainline role:** Show Meera's independent freelance life outside the shared-space photographs. She has a client request that changes the agreed scope. Candy may listen or offer a reaction, but Meera makes the professional decision herself. This scene does not turn the neighbourhood photo record into paid client work.

Meera is standing near the low wall with her camera bag open beside her. She has taken a few photographs of the leaves where the morning light breaks through, but the camera is resting in her lap. Her phone vibrates.

She reads the message, then reads it again.

**MEERA:** I thought this job was finished.

I ask what happened.

She shows me the message, keeping the client's name and the actual photographs turned away. The original agreement was for a small set of images. The client now wants several additional frames, with a much earlier delivery, and has asked whether Meera can include them without changing the fee.

**MEERA:** It's not an unreasonable thing to ask. They can ask. I just haven't agreed to it.

She explains that the extra images are not simply a matter of pressing the shutter a few more times. They would require another visit, different lighting and another round of editing. The original delivery is already prepared. If she accepts the new request as written, she will have to rearrange work she has already promised to someone else.

**MEERA:** Freelance work gives me freedom over what I take on. It also means I have to notice when a small request has quietly become a different job.

She is not angry. She likes the client and the original assignment. She is deciding how to answer without making the conversation unnecessarily difficult.

Meera reads the client's message again. The request is for a different set of angles, not minor corrections to the photographs she has already agreed to deliver. She would need to return to the location and plan the light again. It is new work, not a small adjustment.

She opens her notebook and writes two short lines: what was included in the original assignment, and what the new request would require. She does not draft a long explanation or ask me to approve the wording.

**MEERA:** I used to think being easy to work with meant saying yes quickly. It mostly means being clear before either person gets annoyed.

She decides to keep the original delivery as agreed and explain that she cannot take on the additional images at the requested deadline. If the client still wants them, they can discuss a separate scope, fee and realistic timeline. It is not a dramatic refusal or a judgement of the client; she is protecting the work she has already promised to complete.

Meera writes the reply in her own words, checks that it does not sound apologetic for a request she never accepted, and sends it when she is comfortable. Before closing the message, she checks the original delivery date once more. That part has not changed. The extra request is separate, and she has not allowed it to make the work she already promised feel uncertain.

**MEERA:** I don't want to make a boundary sound like a punishment. I'm still happy to do the work we agreed on.

She reads the reply once without editing it again. It is polite, clear and short. She does not add a paragraph explaining how busy she is or why the client's request is inconvenient. The facts are enough: the original images will be delivered as agreed; additional images would need a separate scope and a realistic timeline.

The client may decide whether a separate arrangement is useful, but that answer is not needed for Meera to keep the original work on schedule. She returns to the photographs she came here to take.

I ask whether she ever misses having a fixed job.

**MEERA:** Sometimes. Mostly when an invoice is late or three people decide the same week is urgent. But I like choosing what I look at. I like that a job can take me somewhere I wouldn't have gone otherwise.

She lifts the camera and checks the green path again. A person walks past the far end of the wall, outside the frame. Meera waits until the path is clear, then takes a photograph of the light on the leaves. She is not collecting evidence for the square or trying to turn the morning into a client deliverable. It is a photograph she wanted to make.

**MEERA:** This one doesn't need to be useful to anybody.

She shows me the screen. The image is simple: the wall, the leaves and a patch of sunlight that will move before the afternoon. She does not ask whether it is good. She puts the camera away when she is ready.

The client may reply later. The original work remains on schedule, and the extra request has a clear answer. Meera has not solved anyone else's problem; she has decided what work she is willing to accept.


Meera puts the phone beside the notebook, screen down. She does not keep checking for a reply. The message has been sent; the original delivery is still the work in front of her.

I ask whether she ever worries that a client will stop calling after she says no to an extra request.

**MEERA:** Of course. Anyone who says they never worry is probably pretending. But if I say yes to something I can't do properly, they may not call again for a different reason.

She explains that the difficult part is not always the amount of work. Sometimes it is the uncertainty around it. A client may think an extra image is a small adjustment because they have not seen the time spent returning to a location, waiting for the light, checking the frame and making a selection. Meera does not expect every client to understand the process in detail. She does expect the agreement to describe what they are asking her to deliver.

She opens the notebook again and looks at the original list. The first assignment is already marked with small ticks. She has checked the image sequence, the colour balance and the file names. There is one frame she is still considering, not because the client asked for another version but because she wants to be certain the set reads well together.

**MEERA:** That's the part I don't want to rush. I can make more pictures. Choosing the right ones is the actual work.

She shows me a contact sheet with the images reduced to small rectangles. The photographs are not large enough to inspect every detail, but the sequence is visible. One image feels too similar to the one before it. Another is stronger on its own but interrupts the rhythm of the set.

She moves the second image beside the fourth, then returns it to its original place. The order changes the way the assignment feels. A photograph can be technically good and still be wrong for the sequence.

**MEERA:** If I send everything, I'm asking the client to do the editing I was hired to do.

She says she used to keep extra frames in the delivery because she was afraid of leaving something out. It made the client choose between photographs that had not been selected for the same purpose. Now she would rather deliver a smaller set with a clear reason for each image. If a client wants alternatives, she can discuss them, but she does not want quantity to stand in for judgement.

I ask whether the personal photographs she makes here follow the same rules.

**MEERA:** Some of them do. Some don't need a rule beyond whether I want to remember the light.

She turns the contact sheet back towards herself and closes the notebook. The image she took earlier of the leaves is still on the camera. She checks it once more, then leaves it where it is. It does not need to join the client set or become part of the shared-space record. It can remain a photograph she made because she noticed something.

Her phone vibrates again. She glances at the screen but does not open the message. The original delivery is not due this minute. She has enough time to finish the selection carefully, and she does not want the new request to pull her attention away from work already agreed.

**MEERA:** I'll read it when I get home. I don't have to answer every message at the moment it arrives.

She packs the camera, closes the notebook and checks that the memory card is in its case. The extra request remains unresolved as a separate possibility. Meera has not rejected the client or accepted the new work; she has made the boundary clear and left room for a proper discussion if both sides want one.

I ask if that feels easier now.

**MEERA:** It feels clearer. Easier might come later.

She stands and looks once along the path. The leaves have moved in the breeze, and the patch of light she photographed has shifted away from the wall. She does not take another picture. There will be other mornings, and not every one has to become a deliverable.

For a moment she looks at the camera bag, then at the notebook tucked into its side pocket.

**MEERA:** I like this work because I get to notice things. I don't want to turn every minute I notice something into something somebody can buy.

She says it without making a speech of it. The paid assignment matters; so does the part of her practice that remains hers. She starts walking towards home at an ordinary pace. The client can answer when ready. The photographs she has already promised will still be delivered, and the next decision will be made when there is enough information to make it properly.

**Continuity:** This is Meera's independent freelance-work decision, separate from the neighbourhood photo record. No client identity, fee, deadline or future contract is fixed beyond the terms she is considering. Candy's response is informal conversation, not professional advice or approval. The shared-space photographs remain governed by their separate consent and editorial rules.

## C2-60 — A page that belongs to her

**Provisional window:** Saturday 27 June, morning.  
**Location:** Shetty home.  
**Cast:** Isha; Candy. Isha is scheduled at home on Saturday morning.  
**Mainline role:** Give Isha a personal creative beat beyond the neighbourhood notice. She is a visual-communication student with her own coursework and preferences. Candy may offer an observation, but he does not become her editor or decide the final design.

**First-meeting recovery:** If Candy has not met Isha before this scene, reuse the short introduction from C2-49 exactly once before discussing the coursework, set `met-isha` and the first-meeting memory, and do not imply that she knows him from the noticeboard scene.

Isha has a laptop open on the dining table and three printed versions of the same page arranged beside it. A ruler lies across one corner. She has marked the margins in pencil, then erased the marks and drawn them again.

**ISHA:** Don't look at the one on the left first.

I ask why.

**ISHA:** Because that's the version I already know is wrong.

She turns the other two pages towards me. They are for a college exercise: communicate a simple idea using only type, spacing and a small set of shapes. No photographs. The brief is deliberately narrow, but she has found several ways to make it difficult.

One version is easy to read but feels too much like a notice. Another has a stronger visual rhythm, but the most important line disappears when the page is viewed from a little distance. The third is somewhere between them.

**ISHA:** I keep fixing one thing and breaking another.

**C2-22 knowledge callback — use exactly one path:**
- **If Candy and Isha actually spoke during C2-22:** Isha mentions that the noticeboard exercise made her think about what a newcomer needs to understand quickly. This assignment is different: it is not meant to tell someone where to go or what happened.
- **If Candy only read the notice while Isha was absent, or missed C2-22:** Isha does not claim a shared conversation. She simply explains the college brief and the three versions.

Do not use the callback merely because Candy visited the noticeboard; Isha must have been present and spoken with him.

She points to the empty space at the bottom of the page.

**ISHA:** I could fill this. It would make the layout look finished. But the page gets heavier every time I add something.

I ask what the exercise is supposed to make someone notice.

**ISHA:** That's the question. The brief says the idea should be clear, but it doesn't say the page has to explain everything.

She is not asking for a mark or a professional judgement. She wants to see whether someone who has not spent the morning staring at the layout can tell what the page is doing.

Her phone lights up with a message from a classmate who saw a small preview earlier in the week. The classmate says the page looked interesting but they were not sure whether the heading or the open shape was meant to lead. Isha reads it twice. She does not look pleased, but she does not dismiss it either.

**ISHA:** That's useful. It tells me what happened, not what I have to change.

She explains that the classmate saw the preview on a phone, where the page was much smaller than the printed version. The feedback may be pointing to a hierarchy problem, or it may simply be a limitation of the preview. She wants to test the actual page before deciding.

I ask whether she is going to send another version back immediately.

**ISHA:** Not yet. If I change it every time someone says something, I'll end up with a page made out of everybody else's first reaction.

She puts the phone face down and returns to the prints. The classmate's question joins the two tests already written in the margin: view it from the doorway and reduce it to a thumbnail. She adds a third note: ask one person who has not seen the brief what they think the page is trying to say. She does not need that person to choose a version. She only needs to hear what they understood before she explains it.

**ISHA:** I want feedback I can use. I don't need somebody to take the decision away from me.

She says she will ask a classmate after she has made the next adjustment, not because the assignment requires a group vote but because a second pair of eyes can reveal something she has stopped noticing. The design remains hers. The test is there to help her see it more clearly.

**CHOICE — How do you look at the three versions?**

- **Describe what catches your eye first, without choosing a winner.**  
  Candy can point to the large line, the shape, the empty space or the way the eye moves down the page. Isha asks one follow-up about whether that first impression matches the idea she intended. She writes the observation in the margin but does not change the design immediately.

- **Ask what she wants the viewer to understand before anything else.**  
  Isha explains the idea in one sentence. She notices that the third version communicates it more clearly, but she still likes the rhythm of the second. She decides to test whether the second can keep its personality without hiding the important line.

- **Ask whether the page works from the doorway.**  
  She looks up, carries the print to the doorway and holds it at arm's length. The smaller line disappears. She laughs because she had been checking it from a few inches away. She marks the type size for another test, not a complete redesign.

- **Tell her you would rather not pretend to be the judge.**  
  Isha nods. **ISHA:** Fair. I don't need another person telling me which one is pretty.  
  She closes the laptop for a moment and explains the brief in her own words. The next decision becomes clearer once she says what she wants the page to do.

Isha looks at the three versions again. The tall shape in the second one catches the eye before the text. She had intended it as a block of negative space, but from the doorway it resembles an open door.

**ISHA:** I didn't mean to make a door. But I can see why someone might read it that way.

She writes the word in the margin, not as an instruction to keep or remove it, but as a note about what the shape communicates. She wants to look at the page again tomorrow before deciding whether that reading helps the assignment or distracts from it.

She opens a reduced preview on her laptop. At full size, the text and the shape seem to belong together. When she makes the page small enough to fit in the corner of the screen, the words become difficult to read and the open shape takes over.

**ISHA:** That's the part I need to check. If the shape is the only thing people notice, it isn't helping the idea.

She places a blank sheet over the shape. The heading becomes easier to follow, but the page loses the visual rhythm she liked. Then she covers the heading instead. The shape still resembles a doorway, but without the words it could mean almost anything.

She removes the paper and moves the print a little farther away. The exercise is not to make every element equally strong. She wants the first thing someone notices to lead them towards the idea, not compete with it.

**ISHA:** I can test the order without rebuilding the whole page. Maybe the heading needs a little more room before I change the shape.

She writes two small checks in the margin: read it from the doorway, then look at it as a thumbnail. She does not call either version finished. The tests are specific enough that she can return to them without starting the design again from the beginning.

She places the second and third versions side by side, then moves them to the far end of the table. From the chair, the second catches the eye first. From the doorway, the third is easier to understand because its important line sits closer to the shape. The difference is not in the words; it is in how much effort the reader has to make before the words become clear.

**ISHA:** I keep treating the page like something people will study. Most people will only give it a few seconds.

She turns the pages around and looks at them from the other side, as if she has just walked into the room. The second version still has the stronger rhythm, but the third has a clearer order. She makes a small pencil mark beside the second version's heading and another beside the third version's spacing.

**ISHA:** I don't have to save one version exactly as it is. I can keep the part that works and still change the rest.

She does not begin a fourth full design. She writes down the two adjustments she wants to test and closes the folder before she can start moving every element again.

She gathers the pages, but leaves the third version on the table. The noticeboard design and the coursework are separate. The first needed to be understood by people arriving late; this one needs to communicate an idea without losing its visual character.

**ISHA:** I like doing the practical stuff. I just don't want every page I make to become a notice for somebody else.

She says it lightly, without complaint. The neighbourhood notice was a real piece of work, and she is glad she could help. This assignment is hers in a different way.

Before I leave, I glance at the second version again. The open shape still looks like a door, even though she did not intend it that way. Isha notices where my eyes go and adds one more mark beside the shape. It is an observation, not a verdict or an instruction to keep the design. She leaves the final decision for another look tomorrow.

**Continuity:** This is Isha's independent college work, not a continuation of the neighbourhood notice. If C2-22 was seen, it may inform her thinking about first impressions, but the assignments remain distinct. Isha owns the design and final submission. No new deadline or academic outcome is fixed.


## C2-61 — The town between showers

**Provisional window:** Wednesday 17 June, evening.  
**Location:** Meera's home.  
**Cast:** Meera; Candy.  
**Mainline role:** Seed Meera's independent, self-directed monsoon photo essay beyond the shared-square record. This is a separate personal project, not a continuation of the trial documentation or her freelance client work. Meera must already have been introduced; if Candy misses this visit, Chapter Three's C3-02 introduces the developing sequence without claiming he saw these prints.

The light in Meera's home has begun to change. The window is still bright, but the table lamp is on beside a stack of contact sheets. A few prints are held beneath the edge of a notebook so they do not slide when the fan turns.

Meera is standing over them with a pencil in one hand. She has not arranged the photographs into a finished sequence. Some are in small groups; others are turned face down.

**MEERA:** I thought I had sorted these yesterday. Apparently I only moved the confusion around.

She smiles and shifts a print away from the notebook. The photographs are not the shared-square records she showed me on the green path. These are smaller moments from elsewhere in town: the dark line left by rain beneath a shop awning, a bus shelter after the last shower, a row of shutters with one still open, the wet edge of a footbridge and a patch of sunlight reaching the floor of a shop.

I ask whether she took them for work.

**MEERA:** No. Not this set. Some of them are from days when I had the camera with me for another reason. I kept noticing things after the rain stopped.

She picks up one print. A narrow strip of water runs along the edge of a road. The sky is already bright, but the pavement is still dark.

**MEERA:** This was taken twenty minutes after the rain. If I had arrived while it was raining, I would probably have photographed the water. By the time I got here, people had already started moving things back.

A second photograph shows a shopkeeper lifting a folded awning. A third shows two plastic chairs turned upside down to dry. There are no faces in the frames. The photographs are about the small adjustments people make when the weather changes, not about the people themselves.

**CANDY:** They look like the town is getting ready to continue.

Meera looks at the prints again.

**MEERA:** That's a useful way of putting it. I was thinking of them as the quiet part after the rain. But "quiet" makes it sound as if nothing is happening.

She writes a short note in the margin of her notebook, then draws a line beneath it. She does not write it on the prints.

**MEERA:** The town doesn't stop when it rains. People wait for a little while, move something, take another route, open the shop again. I keep photographing the moment when the day starts working around the weather.

She places the bus-shelter image beside the photograph of the footbridge. The two pictures were taken on different days, but the light falls across them in a similar way. She moves them apart again.

**MEERA:** I don't want to force them together just because the colours match.

I ask whether she wants the photographs to tell a story.

**MEERA:** Eventually, maybe. At the moment I want to know whether they belong to the same question. A sequence can look beautiful and still be saying nothing. Or it can look ordinary until you put the right two images beside each other.

She turns over another print. It shows the edge of a tea stall after closing, with the stools stacked under the counter. She says she took it because the floor was still wet where customers had stood. The image does not show the people who had been there, and she cannot claim what they were thinking. It only shows that the place had been used and was being put back in order.

**MEERA:** I like photographs that leave a little room for the person looking at them. I don't want to explain every corner.

She says she has been keeping a few of these images separate from the square documentation. The square photographs have a clear practical purpose: they record the temporary arrangement from consistent viewpoints. These others are not evidence for a decision. They are simply pictures she wanted to make.

**MEERA:** If I mix them too early, I'll start treating the whole town like one project. It isn't. The square has its own question. These photographs might become something else.

She takes the two prints from the bus shelter and footbridge and lays them side by side again. This time she leaves a little space between them. The first is darker and still. The second has a narrow line of reflected light near the edge.

**CANDY:** They feel like two different kinds of waiting.

Meera nods, but she does not write the phrase down immediately. She looks at the images for another moment, then adds a small mark beside each one.

She takes the print of the open shutters and places it after the bus shelter. The road image comes first, then the shelter, then the shop beginning to open again. She adds the photograph of the chairs drying at the end.

**MEERA:** That feels closer. Not because it happened in that order. It gives the eye somewhere to go.

She tries the footbridge between the shelter and the shutters. The sequence changes. It begins to feel like a walk from one place to another, which is not quite what she wants. She removes it and places it beside the notebook instead.

**CANDY:** The shutters make it feel like the day has started again.

**MEERA:** Yes. The chairs make it feel as if someone has finished putting things back. I think I was treating them as the same moment because both happen after the rain. They aren't.

She writes a small number beside the four prints, then crosses it out. The order is useful, but she does not want a pencilled sequence to become a rule before she has looked at the photographs again. She puts the footbridge in a separate pile, not rejected, just waiting for a better neighbour.

**MEERA:** Maybe the essay isn't about rain. Maybe rain is only what makes the changes easier to notice.

She looks at the row once more. The first image is almost empty. The last has evidence of people returning to their routines, though nobody appears in the frame. Between them, the town has not transformed. It has simply begun again in small ways.



**MEERA:** Maybe. I want to see whether that still feels true tomorrow.

She explains that she sometimes leaves a contact sheet on the table overnight. When she returns to it, she no longer remembers every detail of taking the photograph. That makes it easier to see whether the image works on its own. If it only makes sense because she remembers the weather, the person she spoke to or the exact route she walked, it may not belong in a sequence yet.

I ask whether she ever worries that she is collecting too many ordinary things.

**MEERA:** All the time. A camera makes it very easy to convince yourself that everything is important because you noticed it.

She laughs softly and gathers three prints into a smaller pile. She has decided not to include the tea-stall photograph in this first group. It is a good picture, but it belongs to a different thought. She puts it back in the envelope rather than throwing it away.

The remaining prints are not a finished essay. They are a beginning: weather passing, people returning to their routines, places changing without becoming different places.

Meera writes a working note on the first sheet: *After the rain, the day carries on.* She circles the words, then adds **not a title** beside them.

**MEERA:** I don't want to name it before I know what it is.

She puts the contact sheets into a folder and leaves the pencil on top. Tomorrow she may add another photograph or decide that one of these does not belong. Nothing has to be sent to anyone. There is no client waiting for a preview and no deadline attached to the folder.

Before I leave, she returns to the first print and looks at the strip of water along the road.

**MEERA:** I think I'll go out again when the next shower passes. Not to find the same picture. Just to see what people do differently.

She closes the folder. Her personal work remains unfinished, but it has a direction that belongs to her. The photographs do not explain the town, and they do not need to. They give her something to keep looking at.

**Continuity:** This scene seeds Meera's independent monsoon photo essay. It is distinct from C2-17/C2-47's shared-square documentation and C2-59's freelance-scope decision. Candy's observation may inform Meera's private working note, but he does not choose the images, title or sequence. If Candy misses this scene, C3-02 must introduce the project from Meera's current state without implying that he saw these June prints.

## 4. Continuity and outcome ledger

| Outcome | Owner | Used by | Must not imply |
|---|---|---|---|
| `c2-participation-listened` | Shared-space thread | C2-12 and one later callback | Candy led the meeting |
| `c2-participation-trial` | Shared-space thread | C2-12 trial language | The trial is guaranteed to succeed |
| `c2-participation-observed` | Shared-space thread | C2-12 observer branch | Candy was absent or disliked |
| `c2-deepa-*` | Deepa | One optional callback | Deepa has agreed to maintain the plants |
| `c2-kiran-*` | Kiran | Safety/inspection wording | Kiran performed a professional repair |
| `c2-ajji-*` | Saraswathi | Plant exchange detail | Ajji owns the square's gardening rota |
| `c2-meera-*` | Meera | Photo essay consent/editorial callback | A person consented without an explicit scene |
| `c2-devika-*` | Devika | Agreement language | Devika has legal authority over the residents |
| `c2-kabir-*` | Kabir | Model-town callback | Candy completed Kabir's project |
| `c2-rohan-*` | Rohan | Game-night invitation | Rohan and Candy are instant best friends |
| `c2-tara-*` | Tara | Rehearsal callback | Tara needs Candy's approval |
| `c2-isha-*` | Isha | Design-process callback | Candy designed or authored her work |
| `c2-trial-*` | Shared-space thread | Chapter closing and later chapter | Every resident agreed to the same priority |

The final implementation should use the smallest set of flags that preserves genuinely different later text. If two outcomes lead to the same future scene and wording, collapse them rather than storing both.

### Knowledge ownership

- Meera's consent choices belong to Meera. Do not expose a private conversation with a photographed resident to other characters unless the script explicitly establishes that it was shared.
- Devika's draft wording is not public until she or the residents share it.
- Kiran's technical observation is not a completed inspection.
- Deepa's plant suggestions are not an accepted maintenance commitment.
- The younger residents' project details remain theirs. Parents may know about them, but do not assume every parent has read every message or seen every draft.
- Candy's absence is not a negative choice. A missed optional scene creates no resentment flag.

---

## 5. Schedule and character-model audit

The current implementation was inspected before this script was written. The following constraints are confirmed against `src/world/daily-loop.ts`, `src/story/arcs/index.ts`, the existing character arc modules and `src/story/types.ts`.

### Confirmed schedule windows and collisions

- **Ananya / Meera / Devika at the square:** all three have an authored Saturday afternoon presence at `square`. Ananya's current week-two square event is Saturday morning, so the proposed Chapter Two Saturday-afternoon group scene does not collide with that specific event. Keep the afternoon slot and test the actual candidate resolver.
- **Deepa:** she is scheduled at `shetty-home` every morning. She is not currently a `CharacterKey`, so a relationship-backed arc event cannot yet be attributed to her.
- **Kiran:** he is scheduled at `shetty-home` on Monday, Wednesday and Friday evenings. Wednesday evening also has Kabir's existing household arc; use Monday or Friday for Kiran. Kiran is not currently a `CharacterKey`.
- **Saraswathi (Ajji):** she is available at the grandparents' home every evening, but Sunday evening is reserved for her fourth existing arc stage. Use a different evening for the optional plant conversation.
- **Meera at home:** she is scheduled at `meera-home` on Monday, Wednesday and Friday evenings. Her current arc uses the green path in the morning and tea stall in the evening, so the home slot is a better candidate for this separate editorial scene.
- **Devika at home:** she is scheduled at `devika-home` on Tuesday and Thursday evenings. Her existing arc uses the tea stall and Thursday morning market; the home slot avoids those authored events.
- **Kabir:** Saturday afternoon at `shetty-home` is his first-meeting slot. The new model-town follow-up must require `met-kabir`; it can then use that period without replacing his first meeting.
- **Rohan:** he is scheduled at `nayak-home` on several evenings. His first meeting can occur on an evening there, and his third follow-up is Sunday evening at the same home. Use Tuesday, Thursday or Saturday evening and require `met-rohan`.
- **Tara:** she is scheduled at `nayak-home` on weekday afternoons. Her first meeting uses that window; require `met-tara` before offering the later rehearsal conversation. Her existing follow-ups are Saturday evening at the square, Tuesday evening at the café and Friday evening at home.
- **Isha:** her home availability is Tuesday/Thursday afternoon and Saturday morning, which is also where her first meeting and three existing follow-ups are authored. The new print-size callback must be gated until `isha-arc-3-complete`; otherwise it would compete with her existing story.
- **Chapter close:** Sunday evening at the grandparents' home is not a safe new NPC-event slot because Ajji's existing arc closes there. Use a date-boundary narration/journal transition after 28 June instead of inserting another character event into that period.

### Character-model blocker

The current `CharacterKey`, relationship book, memory book, save normaliser and People directory include Ananya, Meera, Devika, the four younger residents, the immediate family and the grandparents. They do **not** include Kiran, Deepa, Sandeep or Kavitha. Although these four adults already have resident schedules and household presence, the current `CharacterArcEvent` contract cannot safely attribute relationship effects or persistent memories to them.

Before implementing their personal scenes, add these four residents to the shared character registry, empty relationship/memory defaults, save normalisation and People directory. Keep save schema version 9 if the new records can be added through the existing additive normalisation path. Do not fake an adult's story by attaching it to a different household member's relationship record.

### Script changes required before implementation

- Use Kiran on Monday or Friday evening, not Wednesday; Wednesday remains occupied by Kabir's household arc.
- Deepa's morning Shetty-home scene can now use her own character key; still test its schedule and arc priority.
- Keep Meera's editorial scene at her home in an evening window.
- Keep Devika's agreement scene at her home on Tuesday or Thursday evening; use the other evening for the later exception discussion.
- Gate the Kabir, Rohan, Tara and Isha callbacks on their existing introductions / completed arc stages as specified above.
- Implement the chapter close as a date-boundary transition, not an NPC event competing with Ajji's arc.

---

## 6. Runtime integration checklist

1. Confirm the date/week mapping in `WorldState`: Chapter Two begins when the world advances to Monday 15 June 2026.
2. Use the now-registered adult CharacterKeys for Kiran, Deepa, Sandeep and Kavitha; their version-nine save defaults and People entries are already merged in PR #44.
3. Add the new story events to the existing character-arc event system; do not create a parallel dialogue engine.
4. Check the exact `WEEKLY_SCHEDULE` entries and arc priority order for every event. Move a scene if it collides; do not suppress an established arc.
5. Confirm each event's `character` matches a visible, around resident at that location and period. A scene must never appear because Candy selected a map pin alone.
6. Gate the optional scene on the character's existing introduction/access flags. Do not require every neighbour to have been met.
7. Use existing relationship/memory handling. Keep effects modest and character-specific; not every scene needs a stat change.
8. Keep family-call arcs independent and recoverable.
9. Add tests for every choice destination, flag, relationship boundary, schedule window, missed-scene path and chapter ending.
10. Add a route audit for a player who participates, a player who observes, and a player who misses the shared-space thread entirely.
11. Run story validation, tests, TypeScript and production build. Do not claim a manual playthrough until one has actually been performed.

## 7. Acceptance gates

Chapter Two is not ready to call playable until:

- The chapter has a coherent opening, middle and close in the actual game.
- The shared-space thread can be completed through more than one participation style.
- The residents reach a plausible outcome without Candy being made responsible for the neighbourhood.
- The optional scenes for the main character groups are reachable without collisions.
- Isha and Tara remain friendship-only; Rohan's friendship develops gradually.
- Existing Ananya, Meera, Devika, grandparent and family arcs remain reachable and do not lose their outcomes.
- Missed scenes do not create contradictory memories or block the closing.
- Save/load preserves the new meaningful flags and remains compatible with version-nine saves.
- Automated route checks pass, and a representative route plus a missed-thread route are read end-to-end.
- Actual playtime is measured in a real playthrough before any duration claim is made.

**Production note:** This is a substantial script draft. It is not an assertion that Chapter Two has been implemented or that the dates are final. The next task is to reconcile every proposed availability window against the live schedules, resolve collisions, then implement a small playable slice with tests before expanding the rest.








## Chapter Two attended-mainline branch audit — 28 December 2026

The current screenplay has **39 designated mainline scene units**. A route-content parser now counts one branch at each of the seven major choices (C2-01, C2-12, C2-28, C2-43, C2-47, C2-58 and C2-60), one applicable callback path per state, and both C2-28 morning and afternoon segments. It removes author metadata, continuity/safe-resume notes, first-meeting recovery alternatives for the already-introduced path, and blocks explicitly labelled `FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT`. It also excludes the genuinely optional C2-04, C2-13 and C2-41 sections and does not double-count the nine legacy source sections already integrated into mainline scenes.

The resulting **full-cast, all-mainline-attendance content sweep** is 38,576 shortest / 38,760 representative / 38,832 longest section words (approximately 2 h 41 min / 2 h 42 min / 2 h 42 min at 240 wpm). This assumes the player attends all 39 designated mainline scenes and that the full authored cast is available for C2-01/C2-12. It is not a mandatory or typical route, a verified playtime or proof that all characters will be present in a runtime scene. A player can miss scenes and still reach the chapter close; runtime presence gates can make an actual path shorter. The 5–6-hour Chapter Two content target remains unmet.

The missed-scene and callback contracts are now explicit: C2-17 introduces Meera if earlier introductions were missed; C2-28 reuses that introduction and keeps its morning/afternoon visits independent; C2-47 has a final Meera first-meeting recovery and selects one C2-17 consent recap plus one C2-49/Isha callback; C2-58 introduces Rohan if needed and C2-26 reuses that introduction while displaying only the matching invitation callback; C2-48 introduces Tara if needed and C2-37 reuses it while selecting one C2-48 recap; C2-49 introduces Isha if needed and C2-60 reuses it, with its C2-22 callback only when Isha actually spoke with Candy. C2-21 uses one C2-44 callback. C2-14 now distinguishes not completing C2-12 from missing the entire shared-space thread.

This remains a content-first script. The FLOWING DIALOGUE VARIATIONS are still writer-only alternatives awaiting the later dialogue-consolidation pass; they are never player menus. No runtime files were changed by this editorial pass.


## Latest Chapter Two count and expansion update — 28 December 2026

After the latest mainline expansions, the corrected full-attendance parser returns **40,045 shortest / 40,229 representative / 40,301 longest words** across the 39 designated mainline scene units (about **2 h 47 min / 2 h 48 min / 2 h 48 min** at 240 wpm). This continues to assume every designated scene is attended, both C2-28 periods are visited, one branch is selected at each of seven major choices, the full authored cast is available at C2-01/C2-12, and one valid conditional path is used. It is not a mandatory or typical route.

New continuous story material deepens C2-19 (Ananya's lived-in family home), C2-26 (Rohan and Candy's cooperative game), C2-45 (Kavitha and Sandeep's work/family rhythms), C2-48 (Tara's musical reasoning), C2-51 (Ananya's sample/light evaluation), C2-57 (the family call), C2-59 (Meera's professional boundary), C2-60 (Isha's design test) and C2-61 (Meera's first photo-essay sequence). No new major choices were added. The 5–6-hour target remains unmet.


## Latest selected-path parser — 28 December 2026

A fresh parser now selects one response from each of the 28 `FLOWING DIALOGUE VARIATIONS — NOT A PLAYER PROMPT` blocks, one branch at each of the seven major choices (C2-01, C2-12, C2-28, C2-43, C2-47, C2-58, C2-60), and one valid attended callback per conditional block. It includes all 39 designated mainline units, counts C2-28 afternoon only (morning is an optional alternate), and excludes author/continuity notes, first-meeting recovery alternatives, everyday-activity outcomes, optional C2-04/C2-13/C2-41 and integrated legacy source sections.

The resulting full scheduled-mainline selected-path estimate is **40,710 shortest / 41,016 representative / 41,252 longest words** (about **2 h 50 min / 2 h 51 min / 2 h 52 min** at 240 wpm). It assumes all 39 mainline scenes are attended and the full authored cast is present for C2-01/C2-12; it is not a guaranteed or typical route, and actual play can be shorter. This supersedes the earlier 40,045 estimate, which excluded all flowing-dialogue variants and counted C2-28 morning. It also supersedes the older 39,273/39,641/39,996 baseline, which predates the latest story expansions.

The 5–6-hour normal-playthrough target remains unmet by at least **31,290–45,148 words** relative to this full scheduled-mainline path; a route that misses scenes requires more content still. Do not count daily activities/free-roam or relabel optional material to close the gap.


## Latest Chapter Two expansion batch — 28 December 2026 (C2-62)

Five existing mainline scenes were deepened with 1,635 words of unbranched narrative: C2-43 (Devika's practical boundary between a clear route and a no-stopping rule), C2-47 (Meera's caption and editorial limits), C2-58 (Rohan's memory of a previous game night), C2-60 (Isha's independent use of feedback) and C2-55 (Ajja's familiar but independent lake-walk acquaintances). No new choice menus were added.

C2-62, **“The house after the last light,”** adds a 1,648-word player-route family scene on Wednesday 24 June night, after C2-20. It gives Candy, Ajja and Ajji a quiet midpoint about being welcome without being expected to report on the day, entertain the household or take on duties. It does not require any optional neighbour encounter and creates no new schedule or task.

The scene map now contains **42 rows: 40 required normal-route entries plus two optional/alternate rows** (C2-28 morning and C2-41 alternate). C2-61 is a required screenplay scene even though its current runtime counterpart is optional. The full-section inventory rises from 50,571 to **53,988 words** across the counted screenplay material; this is not a player-route length. The prior selected-path parser baseline predates the scene additions and is not a current route estimate. The seven major player choices remain unchanged.


## Chapter Two dialogue-variation consolidation — 28 December 2026

The writer-only variation blocks in C2-15, C2-16, C2-17, C2-19 and C2-29 have been replaced with continuous dialogue or first-person narration. These passages now present one coherent, neutral Candy response rather than asking the player to select among routine conversational approaches. The five blocks are no longer player-path branches. The seven major player-facing choices remain unchanged.

The additive selected-path estimate of 43,993 / 44,299 / 44,535 recorded in the preceding expansion note predates this consolidation and is now **superseded**. The new unbranched passages have different lengths from the former selected responses, so a fresh route parser is required before publishing a current shortest / representative / longest estimate. Twenty-three of the previously counted mainline writer-only variation blocks remain to be consolidated; optional-scene variants are tracked separately.


## Chapter Two mainline dialogue consolidation complete — 28 December 2026

All **28 writer-only variation blocks counted on the normal mainline route** have been rewritten as continuous dialogue or first-person narration. The five remaining variation blocks are confined to optional/legacy scenes C2-04, C2-41 and C2-61. None of the 28 mainline blocks has become a player prompt. Chapter Two remains at seven major player-facing choices.

The earlier additive selected-path estimate of 43,993 / 44,299 / 44,535 is superseded. The previous parser selected one response from each of the 28 variation blocks; those blocks no longer exist on the mainline, and their unified replacements have different lengths. A fresh route calculation must now sum the 40 required route entries, retain one branch at each of the seven major choices, exclude the three optional/alternate entries and author/continuity notes, and confirm the single intended C2-28 segment. Do not quote the stale estimate as current.


## Chapter Two differential selected-path recount — 28 December 2026

After adding C2-62 and 1,635 words of unbranched scene deepening, the 28 mainline writer-only variation blocks were replaced by continuous dialogue. Using the previous selected-path parser's seven-choice and callback rules, the route was recalculated differentially: the new unified text was compared with the old route's shortest, representative and longest selected responses. This yielded **45,416 shortest / 45,493 representative / 45,509 longest words** at that stage; it is superseded by the latest 5,515-word mainline expansion below.

This is a differential recount from the prior 40,710 / 41,016 / 41,252 baseline, not an independent fresh parser run. It assumes all 40 mainline units are attended, the full authored cast is available at C2-01/C2-12, one branch is selected at each of the seven major choices, one valid callback path is used, and only the C2-28 afternoon segment is counted. It excludes optional C2-04/C2-13/C2-41, author/continuity notes and legacy recovery alternatives. It is not a mandatory or typical route, and it does not establish actual playtime.

The approved Chapter Two target remains **72,000–86,400 player-facing words**. At that stage the differential shortest estimate was about **26,584 words below the 72,000-word minimum**; the updated gap is recorded below. Do not close the gap by promoting optional scenes, counting free-roam activities as authored story, or repeating the shared-square explanation. Continue with distinct resident/family progression and then run an independent parser plus an end-to-end editorial route read.


## Runtime-anchor screenplay expansions

These three scenes already exist as mainline runtime anchors. The following screenplay versions expand their authored emotional and conversational beats without adding new mechanics, choices or attendance requirements. Lead dialogue is conditional on established acquaintance flags; it must never imply Candy has met a character whose flag is absent.

## C2-01 — The first conversation about the square

**Provisional window:** Saturday 20 June, afternoon.  
**Location:** Shared square.  
**Cast:** Candy; Ananya, Meera and Devika according to established acquaintance flags; other residents only where their prior introductions permit.  
**Mainline role:** The first shared-space conversation. Candy may contribute one meaningful perspective, but the residents retain ownership of the discussion and any eventual decision.

The square is busy this afternoon. A child is balancing a paper cup on the low wall. Someone has left a folded newspaper on the bench, and one corner of the noticeboard is lifting in the breeze. Two people cross from the green path while a cyclist slows near the bend. Nobody is doing anything unusual. The place is simply being used by several people at once.

The residents are gathered near the bench, but they are not standing in a formal circle. Ananya has a sketchbook open against her forearm. Meera is looking across the square without lifting her camera. Devika is reading the noticeboard, where two new sheets have been pinned above an older announcement. Their attention moves between the drawings, the path and the people passing through.

If Candy has met Ananya, she has three quick drawings ready: a wider path, a shaded bench and a noticeboard that does not block the entrance. She explains that the sketches are possibilities, not a finished plan. She wants to understand how people actually use the path before she settles on anything.

If Candy has met Meera, she is watching how people move between the tree and the path. She says the photographs can show where people pause, but they cannot explain why someone chose to stop or whether the arrangement has been agreed. She wants to document the space without turning anyone into an unasked-for subject.

If Candy has met Devika, she has the slim folder she has been carrying for the residents' notes. She points out that two new sheets have been pinned above an older announcement. Before anyone treats the noticeboard or a rota as a rule, she wants the group to be clear about what residents have actually agreed to.

The lead is selected by established acquaintance in this order: Ananya, then Meera, then Devika. If no lead flag is present, Ananya opens the conversation as the neutral lead; no prior familiarity is implied. The other residents appear in shared dialogue only when the corresponding acquaintance flags are present.

Where Ananya and Meera are both known to Candy, Ananya tilts the sketchbook towards Meera.

**ANANYA:** If I move the bench closer to the tree, the path opens up.

Meera studies the drawing.

**MEERA:** Only if the corner stays wide enough for someone coming through with a bicycle.

Ananya shifts the pencil line.

**ANANYA:** That's why I brought the sketch instead of a final plan.

Where Ananya and Devika are both known, Devika taps the blank space beneath the noticeboard sketch.

**DEVIKA:** A place for notices is useful. A list of instructions is something else.

**ANANYA:** Then the board needs room for information, not rules nobody agreed to.

Where Meera and Devika are both known, Meera asks whether the photographs could help residents compare the layouts.

**DEVIKA:** They can show how the space is used. They cannot show that everyone has agreed.

**MEERA:** Good. I would rather keep those two things separate.

The conversation continues between them. Nobody is arguing for the sake of it; they are describing different parts of the same place. A clear path matters to someone carrying a bag. A shaded seat matters to someone who wants to stop. A noticeboard can make information easier to find, but it can also become intimidating if the wording sounds like a set of rules.

The lead resident turns towards me. The invitation is ordinary: I am asked what I have noticed, not appointed to settle the question.

If Ananya leads, she says:

**ANANYA:** I have sketched a few ways to arrange the bench, but I want to understand how people actually use the path before I settle on anything.

If Meera leads, she says:

**MEERA:** People keep pausing under the tree, then shifting when someone comes through with a bicycle. We should look at how the space is used, not just how it photographs.

If Devika leads, she says:

**DEVIKA:** Before anyone treats the noticeboard or a rota as a rule, we should be clear about what residents have actually agreed to.

I look across the square again. I can see the bench, the tree and the narrow turn near the entrance. I have not spent enough time here to know what every resident needs, but I can understand why the question has come up.

**MAJOR PLAYER CHOICE — C2-01**

1. **Ask what people find inconvenient when they actually use the space.**  
   Candy asks the lead resident to describe the practical moments that make someone change direction or wait.  
   - Ananya: “Good. We should start with the part that makes someone change direction, not the part that looks untidy in a sketch.”  
   - Meera: “That is useful. I can photograph the space after people have moved through, but I do not want to turn anyone into an unasked-for subject.”  
   - Devika: “I can write down the concerns without turning them into a decision yet. Those are two different things.”

2. **Suggest trying one small change for a week before agreeing to anything permanent.**  
   Candy suggests a reversible arrangement that can be observed in ordinary use.  
   - Ananya: “A temporary layout. Chalk, a movable bench, nothing that needs a contractor. That I can work with.”  
   - Meera: “A trial gives us something real to compare. The place looks different when people are actually using it.”  
   - Devika: “A temporary arrangement is easier to review. Nobody should be asked to agree to a permanent rule before the options are clear.”

3. **Say you are still getting used to the place and would rather hear what the residents decide.**  
   Candy is honest that he does not yet know enough to offer a recommendation.  
   - Ananya: “Fair. We will argue about the bench without you, then. You can tell us what you notice next time.”  
   - Meera: “That is fair. I can keep documenting the space without asking you to take a side.”  
   - Devika: “That is a reasonable position. Being present does not make you responsible for every decision.”

The selected response changes Candy's remembered approach to the conversation, but it does not make him the organiser, mediator or owner of the square. The residents continue talking after the choice. Ananya returns to the sketch. Meera watches the entrance again. Devika makes a note that distinguishes a concern from a decision.

Someone asks whether the bench needs to move immediately. Ananya says there is no reason to move it before the options are understood. Meera says a photograph of the empty square would not answer the question on its own. Devika says the notice should describe a trial only if the residents actually agree to run one.

The conversation does not end with a vote. The residents agree that the next useful step is to make the alternatives clear and see how the square is used at more than one hour. Nobody assigns Candy a task. He is free to stay and listen or leave when he is ready.

A child retrieves the paper cup from the wall. The cyclist moves on. The newspaper remains folded on the bench. The square returns to its ordinary movement, with the question still open.

**Continuity:** Lead priority is met-Ananya, then met-Meera, then met-Devika; otherwise Ananya is the neutral lead without a claimed prior relationship. Pair dialogue is included only for pairs Candy has met. The three responses are the existing major player choice, not three separate scenes. No permanent layout decision or Candy responsibility is created.

## C2-12 — The trial, seen in ordinary use

**Provisional window:** Sunday 28 June, afternoon.  
**Location:** Shared square.  
**Cast:** Candy; the established lead resident; other residents only where their acquaintance flags permit.  
**Mainline role:** Review the temporary arrangement after ordinary use. The player makes one meaningful recommendation, but the residents retain the final decision and the ability to revise the layout.

The chalk marks are still visible from the first conversation. The bench has been moved just enough to test the walking line, and nobody has fixed anything permanently. The square looks familiar, but I notice the small differences now: the gap beside the bench, the open patch near the tree and the noticeboard cover that has not yet been settled.

Ananya checks the distance between the bench and the path, then steps back to see it from the entrance. Meera compares the empty-space photographs from the previous week and points out where people naturally pause. Devika has a short draft ready, but she does not read it aloud unless someone asks.

The residents have not treated the trial as a performance. People have come through at different hours. Some have stopped; others have crossed without looking at the bench. A person carrying a bag used the wider side. Someone else sat beneath the tree. The observations are useful because they are ordinary, not because every person has been asked to repeat the same movement.

The first conversation still shapes how the group talks about the arrangement. If Candy suggested a temporary trial, the chalk marks and movable bench are visible reminders that the arrangement was never permanent. If he asked residents about practical inconvenience, the notes preserve the concerns in the words people used rather than rewriting them as a design brief. If he chose to observe without taking a side, the residents have continued the discussion without treating his absence as a problem.

Where Ananya and Meera are both known, Ananya measures the gap beside the bench with the edge of her sketchbook. Meera watches a cyclist pass.

**MEERA:** That turn is easier now. The photograph will not tell us whether it stays easy when the square is busier.

**ANANYA:** Then we check it when it is busy too.

Where Ananya and Devika are both known, Devika checks the wording on the temporary notice.

**DEVIKA:** It says this is a trial. It does not assign anyone a permanent duty.

**ANANYA:** That is what I intended. I want the space tested, not a new committee created by accident.

Where Meera and Devika are both known, Meera offers to make a second set of photographs after the bench has been used for a few days.

**DEVIKA:** Keep the captions observational. A picture can make a temporary arrangement look officially approved.

**MEERA:** Then the caption will say when it was taken and what was still being tested.

The lead resident turns towards me. The question is not whether I can decide for everyone. It is what I think the residents should pay attention to before they settle the next version.

If Ananya leads, she says:

**ANANYA:** We have seen how people use it. Now we can adjust the layout around the clear path and the places where people actually pause.

If Meera leads, she says:

**MEERA:** The photographs show where people pause and where they move through. It is easier to talk about the space when we can see how it is being used.

If Devika leads, she says:

**DEVIKA:** We have enough to review the arrangement. We should record what worked and leave the parts that need adjustment open.

A few household observations are present only when their existing flags are set. They are reminders of what residents have already said, not evidence that Candy attended an optional conversation or that one person speaks for everyone.

- Deepa's point may be about the shade moving after eleven, children's use of the open patch, or the usefulness of leaving some space unassigned.
- Kiran's point may distinguish a visibly uneven surface from a professional inspection or repair promise.
- Ajji's offer may be a small hardy cutting, with no assumption that she will maintain every plant.
- Meera's photo sequence may be arranged by route, quiet opening frame or changing light.
- Devika's draft may prioritise clear exceptions, task sequence or plain wording; any essential check remains distinct from a voluntary rota.
- Kabir's model may preserve the tree, add a bus stop and waiting area, or reflect the layout he chose himself.
- Rohan's game plan may keep an open joining point, a slower game he enjoys, or something that works if Candy cannot attend.
- Isha's print test may focus on distance, hierarchy or the balance between illustration and essential information.

Someone asks whether the bench can stay where it is. Another resident says the path is easier to pass. A third points out that the noticeboard still needs a cover when the rain comes sideways. The arrangement is useful because it can still change.

The lead resident asks everyone to separate what they saw from what they think should happen next. It is a small distinction, but it changes the tone of the conversation. Nobody is asked to defend a preference as though it were a fact.

One resident says the bench was easier to reach when it stayed closer to the tree. Another says the wider route mattered more when the bench was occupied. A third remembers that the shade had moved by the time they came through later in the day. The observations do not cancel one another. They describe different moments and different ways of using the same space.

Ananya places the two drawings beside each other. She points to the route line, then to the space where someone might stand before sitting down. She says the drawings were never meant to predict every movement. They show the trade-off clearly enough that the residents can decide what they want to test again.

**ANANYA:** If we move the bench, we should check the turn while somebody is sitting there. An empty bench makes every route look wider.

Meera looks at the photographs on her camera. She has not included faces or framed anyone as an example. The pictures show the bench, the path and the changing shade. She says a photograph can help people remember where something was, but it cannot tell them whether a person felt comfortable passing through.

**MEERA:** I can show where the space changed. I can't claim the picture tells us what everyone thought.

Devika turns the temporary notice towards the group. The wording says the layout is still being tested and that residents can raise a concern without accepting a permanent duty. She says she will change the text if the group chooses another arrangement, but she will not write a promise that nobody has agreed to keep.

**DEVIKA:** We can record what we decided to try. We shouldn't write that everyone has agreed to maintain it indefinitely.

A short pause follows. Nobody rushes to fill it. The lead resident looks at the bench and then at the path. The next question is not who will take charge. It is what would make another trial useful.

One resident suggests keeping the bench where it is for a few more days and checking the route when it is occupied. Another asks whether the noticeboard cover can be looked at separately, since the rain issue does not depend on the bench. The group agrees that these are two different questions. Solving one does not have to wait for the other.

I notice how much of the conversation is about keeping the work small. A bench can be moved. A notice can be rewritten. A concern can be raised. Nobody needs to create a committee, collect a fee or promise a weekly shift before the residents know whether the arrangement works.

The lead resident asks whether anyone has a reason the trial should stop immediately. Nobody raises an urgent safety concern. That does not mean every detail is settled; it means the current version can remain in place while the next observation is made.

**MEERA:** We should be careful not to call the quiet hour proof that the path is clear. We need to see it when people are actually passing through.

**ANANYA:** And we should not move the bench every time one person has a different preference. We need to compare the same things more than once.

Devika writes down the two points without adding a deadline that nobody has chosen. The note is brief: check the route with the bench occupied; review the noticeboard cover separately. The residents can return to those questions when they have another ordinary day of use to compare.

I ask whether that means the current arrangement stays.

The lead resident says it stays as a trial, not as a final answer. If someone finds the route difficult, they can say so. If the shade becomes uncomfortable, the bench can move. If the noticeboard cover needs attention, that can be discussed on its own. The group does not need to solve every problem in the same conversation.

The residents look at the square again. It is not suddenly more organised. The bench is still a bench, the tree still gives shade that moves, and the noticeboard still needs a better cover. What has changed is that the people discussing it have a clearer way to tell one another what they noticed without pretending that one person's experience settles the question for everyone.

**MAJOR PLAYER CHOICE — C2-12**

1. **Keep the clear path as the first priority.**  
   Candy says the route should remain easy to pass, even if the exact bench position changes.  
   - Ananya: “Then the clear route stays the priority. We can move the bench without losing the shade entirely.”  
   - Meera: “I can photograph the route after the adjustment. The picture should show whether people can pass without having to pose for it.”  
   - Devika: “Then the agreement should describe the clear route as the first priority, while leaving the exact bench position open to review.”

2. **Keep a shaded sitting place, with the path marked clearly around it.**  
   Candy says the square should retain a useful place to sit while leaving enough room to move.  
   - Ananya: “All right. The sitting place matters too. We will keep the path clear around it and test the turn again.”  
   - Meera: “The shade is part of how people use the square. We can keep it and still leave enough room to move.”  
   - Devika: “We can record that the sitting area stays, provided the route remains accessible. The wording should match what people have actually agreed.”

3. **Compare both layouts on different days before deciding.**  
   Candy says one afternoon is not enough to settle the trade-off.  
   - Ananya: “That is sensible. We can compare both layouts on different days instead of arguing from one afternoon.”  
   - Meera: “Let us see how it feels at different times. One afternoon is not the whole week.”  
   - Devika: “A short review period is reasonable. It is better to change a trial than pretend an uncertain decision is final.”

4. **Stay out of the decision and let the residents choose.**  
   Candy says the residents who use the square every day should make the final call.  
   - Ananya: “That is fine. The residents can make the call. You do not have to be part of every decision.”  
   - Meera: “That is all right. I can keep an eye on how the space changes without asking you to take responsibility.”  
   - Devika: “That is entirely fine. The residents can decide without assigning you a role.”

The selected response records Candy's perspective. It does not turn the preference into a binding decision. The residents continue to compare what they have seen. Someone asks whether the bench can stay for another week. Someone else wants to check the noticeboard cover before the next rain. Ananya says the drawings can be adjusted. Meera says she can document the next version if the residents want a comparison. Devika says the wording must match the decision that is actually made, not the one somebody expects.

Nobody declares the square finished. The trial has produced useful information and a few questions that remain open. The residents can choose what to keep, what to move and what to test again. Candy is not asked to maintain the chalk marks, check the bench or collect comments.

I step away while the conversation continues. A person crosses the square without stopping. Another sits beneath the tree. The place has not become a project that needs everyone to watch it. It is still part of the neighbourhood's ordinary day.

**Continuity:** C2-12 is the existing second major shared-space choice. The selected outcome is reflected later by C2-14; do not announce a final permanent layout here. Include only household callbacks whose flags are present. Missing optional scenes must never be described as attended.

## C2-14 — The week turns over

**Provisional window:** Monday 29 June, date boundary after Sunday 28 June.  
**Location:** Candy's room and the grandparents' home.  
**Cast:** Candy; no NPC event is required.  
**Mainline role:** Close the two-week slice without manufacturing a finale. The date changes, but the neighbourhood continues. Candy carries forward what he actually experienced and leaves the decisions he did not witness with the people who made them.

Monday, 29 June.

The date has moved on, but the neighbourhood has not turned into something else overnight. The last two weeks were made of small things: doors opening, plans changing, people disagreeing and then carrying on with their day. Some conversations lasted only a few minutes. Some stayed with me after I had gone home. A few things remain unsettled, and the town has not stopped because of that.

I think about the square. If the residents completed the trial, I remember the arrangement they chose to keep or compare. If I supported the clear path, I remember that the bench was moved out of the way and that passing through became easier without asking someone to shift. If I supported the shaded seat, I remember that the bench stayed under the tree while the route remained open beside it. If I suggested comparing both layouts, I remember that the residents chose ordinary use over treating one afternoon as a final answer. If I chose to observe, I remember that the decision stayed with the people who use the square every day.

If I attended the first conversation but missed the later trial, I do not pretend to know which arrangement the residents kept. I remember being present for the beginning and absent from the later decision. If I missed both conversations, the neighbourhood carried on without me, as it should. I do not know every discussion or decision. I only know the square is still part of everyone's ordinary day.

The other things I learned are smaller and less tidy. Ajja has a walk he enjoys whether someone joins him or not. Ajji changes what she buys when the market changes, without treating every adjustment as a problem. The shopkeepers remember their regular customers, but they do not need to know everyone's business. People have work that continues after a conversation ends. A room, a drawing, a rehearsal or a photograph can belong to someone without becoming a project for the whole neighbourhood.

If Meera's privacy or consent choices were part of my time here, her photographs have left me paying attention to the people behind an image, not only the frame. Asking before including someone matters as much as choosing what to show.

If Devika's boundary or agreement work was part of my time here, I remember the difference between explaining a rule and deciding it for someone else. A shared arrangement only works when the people living with it have a say.

If Ananya's design work was part of my time here, her sketches have made me look at the square as a place people actually move through and use, not just a shape that looks good on paper.

I do not need to turn every conversation into a lesson. Some of them were simply pleasant. Some were awkward for a moment and then passed. Some people were busy. Others had time to sit and talk. Nobody has become a different person because I spent two weeks nearby, and I have not become responsible for keeping the town in motion.

There are still things nobody has settled. That does not make the week unfinished. The people here will keep making their own decisions tomorrow, whether I am there to see them or not. The square may look slightly different next time I pass. The bakery will make another batch. Ajja will decide whether to take the lake path or the other side. Nandini will keep thinking about her course. Meera will choose what to photograph. Devika will return to the work she set aside. Their lives do not wait for a chapter to end.

The house is quiet. I can hear movement from the kitchen and the faint sound of the newspaper being folded. There is no ceremony to mark the date. The calendar has moved forward, and the ordinary day has begun.

**MAJOR PLAYER CHOICE — C2-14**

- **Let the week settle before moving on.**  
  I let the date change without pretending everything is finished. The square will keep being used, and the people here will keep making small decisions. I can carry the moments that mattered without deciding what they all have to mean.

The choice acknowledges the transition and completes Chapter Two. It does not award a relationship change or imply that every optional encounter happened.

**Continuity:** C2-14 is a date-boundary transition that occurs once the world moves beyond Sunday 28 June 2026. It does not consume another daily period. The shared-space reflection must follow the flags actually recorded. Personal callbacks for Meera, Devika and Ananya appear only when the relevant acquaintance and arc flags are present. Do not claim Candy attended an optional scene or witnessed an outcome that was not recorded.


## Chapter Two selected-path recount after resident-arc expansion — 28 December 2026

The latest narrative pass adds **5,515 words** to the previous differential route baseline. The updated estimate is **50,931 shortest / 51,008 representative / 51,024 longest words** (approximately **3 h 32 min / 3 h 33 min / 3 h 33 min** at 240 words per minute).

The additions deepen the existing mainline scenes for Ananya (C2-51), Meera (C2-59), Tara (C2-37), Deepa (C2-42), Devika (C2-53), Rohan (C2-58 and C2-26), Ravi (C2-56), and the shared-space trial (canonical C2-12). They do not add player-facing choices, NPCs, locations, schedules, jobs, chores or new systems. The trial expansion is located in the canonical runtime-anchor screenplay section, not the legacy source scene.

This remains a **differential recount**, not an independent fresh parser run or measured playtime. It adds the selected-path body-word delta to the previous 45,416 / 45,493 / 45,509 baseline, preserving the prior seven-choice and callback assumptions. The 40 required screenplay route entries are counted; optional C2-04/C2-13/C2-41, author/continuity notes and legacy recovery alternatives are excluded. The 72,000-word minimum remains about **NaN words** above the shortest estimate. Chapter Two is not complete. Continue with distinct character and family progression, then run an independent route parser and an end-to-end editorial read.
