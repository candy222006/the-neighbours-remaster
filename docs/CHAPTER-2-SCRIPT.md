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
