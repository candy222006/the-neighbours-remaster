# Chapter Two — The Shape of Ordinary Days

**Status:** Script draft for production review; partially implemented and not locked canon. The shared-space opening/trial, two optional Shetty-household scenes, Ajji's veranda callback, Meera's photo-essay scene, Devika's plain-language agreement, Kabir's model-town scene and Rohan's second game-night scene now have runtime implementations; C2-13's independent callbacks and the C2-14 date-boundary close are now implemented and merged.  
**Campaign window:** Monday 15 June–Sunday 28 June 2026.  
**Perspective:** First-person Candy POV.  
**Primary thread:** Residents negotiate a practical, sustainable way to care for the shared square and green path.  
**Design authority:** `GAME-DESIGN.md`, `WORLD-BIBLE.md`, `CHARACTER-BIBLE.md`, the Kannada-English voice guide and the merged long-form campaign proposal.

This chapter is deliberately quieter than an arrival story. It should not manufacture a crisis to justify another two weeks. The change is that Candy now recognises routines, people recognise him, and residents begin making plans in front of him without making him the centre of those plans.

The chapter is a two-week slice, not a promise of two weeks packed with mandatory dialogue. The player should be able to spend days at home, visit one person repeatedly, follow a single thread, or miss several scenes and still reach a coherent ending.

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

All 14 Chapter Two scene-map beats now have runtime implementations. This does not yet certify complete route coverage or full chapter pacing; those still require a route-by-route continuity audit and the eventual full Android playthrough. Most optional scenes remain recoverable at their next authored schedule window. C2-13 is a bounded week-three callback window; if Candy misses a callback, it remains an offscreen development and is not reopened after the date-boundary close. They do not add romance routes for Isha or Tara, and they do not replace the independent family and grandparent arcs.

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

The scene map is a production sequence, not a rigid checklist. C2-02 through C2-11 are optional character scenes. C2-12 is the shared-space anchor and C2-14 is a date-boundary transition. The cast in C2-01 and C2-12 must be assembled only from residents who are actually visible and available and whom Candy has already met. Never write a character into the scene just because the outline names them. If only one eligible neighbour is present, use that character as the lead and let the others' contributions arrive through a later, properly attributed update. If the player never visits the square, the residents still reach a modest arrangement; the observer closing must not invent Candy's attendance or knowledge.

---


## Mainline expansion draft — 27 December 2026

A separate screenplay-only expansion is being drafted in [`CHAPTER-2-MAINLINE-EXPANSION.md`](CHAPTER-2-MAINLINE-EXPANSION.md). It now contains 16 standalone schedule-aware scene units (C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37), approximately 19,626 words across those sections by mechanical count. C2-18 is integrated into C2-22; C2-27, C2-30, C2-31, C2-33, C2-34, C2-35, C2-38 and C2-39 are integration notes folded into other scenes; C2-40 is an integration note for the existing C2-14 close. The intended chapter duration remains **5–6 hours of player-facing main authored story**; the current material is far below that target and does not verify it. Scene windows have been reconciled against the four-period loop and current resident schedules. C2-28 is now drafted as separate morning and afternoon segments with a safe fallback if either is missed; runtime must implement separate triggers. New scenes have not been added to runtime. Existing C2-01, C2-12 and C2-14 remain runtime authority.


## 3. Script

### C2-01 — A place people use differently

**Setting:** Saturday afternoon, town square.  
**Potential participants:** Ananya, Meera and Devika, but include only those who are met, scheduled at the square and marked around. One available neighbour can carry the scene; do not fabricate the presence of the others.  
**Entry:** The player has met at least one of the three neighbours and has reached the second chapter. Do not require completion of all three Chapter One routes.

The square is busier than it was the first time I came through. A child is trying to balance a paper cup on the low wall. Someone has left a folded newspaper on the bench. The noticeboard has two new sheets pinned over an older announcement, and one corner is lifting in the breeze.

Ananya is holding a sketchbook open against her forearm. If Meera is present, she is looking at the path through the viewfinder of her camera, though she has not taken a picture. If Devika is present, she has a thin folder tucked beneath one arm.

**Ananya:** "Before anyone says it, no, I have not designed a committee."

**Devika:** "You have drawn three versions of a bench."

**Ananya:** "That is not the same thing."

**Meera:** "One of the benches is in the middle of the walking line."

**Ananya:** "It is a sketch. The bench can move. The walking line is the part I am trying to understand."

Meera lowers the camera.

**Meera:** "People keep stopping near the tree because there is shade. Then someone comes through with a bicycle, and everyone shifts. It works, mostly. Until it rains."

**Devika:** "And the noticeboard has become a place where people leave instructions for one another. Some of them are suggestions. Some are being read as rules."

Ananya turns a page. The sketches are simple: a wider clear route, a shaded sitting area, and a small place for notices. None of them solves everything.

**Ananya:** "The first version makes the path easier. The second gives people somewhere to sit. The third makes the information visible. I can combine them, but then the space gets crowded again."

**Devika:** "There is also the question of who maintains it. A drawing does not water a plant or replace a loose paving stone."

**Meera:** "And a photograph of a tidy square does not mean the people who use it want to be in the photograph."

Ananya notices me.

**Ananya:** "You have arrived at exactly the point where everyone has an opinion. Convenient."

**Devika:** "He is not required to have one."

**Ananya:** "I know. I am asking what he notices, not appointing him."

**Player choices:**

1. **Ask what people find inconvenient when they actually use the space.**  
   **Response — Ananya:** "Good. We should start with the part that makes someone change direction, not the part that looks untidy in a sketch."  
   **Response — Devika:** "I can write down the concerns without turning them into a decision yet."  
   **Outcome:** `c2-participation-listened`. Remember that Candy helped surface needs rather than choosing a design.

2. **Suggest trying one small change for a week before agreeing to anything permanent.**  
   **Response — Meera:** "A before-and-after set might help, as long as we photograph the space and not people who have not agreed to be included."  
   **Response — Ananya:** "A temporary layout. Chalk, a movable bench, nothing that needs a contractor. That I can work with."  
   **Outcome:** `c2-participation-trial`. Remember the reversible-trial approach.

3. **Say you are still getting used to the place and would rather hear what the residents decide.**  
   **Response — Devika:** "That is a perfectly reasonable position. Being present does not make you responsible for every decision."  
   **Response — Ananya:** "Fair. We will argue about the bench without you, then."  
   **Outcome:** `c2-participation-observed`. Remember that Candy chose not to take a role; do not penalise him.

The conversation continues for another minute, but it does not resolve itself. A woman asks whether the bench can stay where it is until the weekend. Ananya says yes. Devika writes down the question. Meera takes a photograph of the empty stretch of path after everyone has moved aside.

**Closing beat:** The three women continue talking to one another. Candy may stay or leave. The scene does not end with everyone turning to him for the answer.

### C2-02 — What the shade is for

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

**Setting:** Grandparents' veranda, evening.  
**Present:** Saraswathi.  
**Purpose:** Let Ajji's existing gardening interest touch the shared-space thread without making her its organiser.

Ajji has put three small pots beside the veranda rail. A folded sheet of paper is tucked beneath one of them so it will not blow away.

**Saraswathi:** "Deepa asked whether I would bring a few cuttings if they decide to put something near the square. I told her I can bring a few. I am not starting a register."

She says it with the mild satisfaction of someone who has already prevented a task from becoming larger than it needs to be.

**Choices:**

1. Ask which cutting she would be happiest to share.  
   She chooses one she has grown herself and explains why it is hardy. Outcome: `c2-ajji-share`.

2. Ask whether the square should have plants at all.  
   She says plants are lovely, but only if someone actually wants to care for them. Outcome: `c2-ajji-practical`.

3. Tell her it is good that she has kept the exchange small.  
   She smiles: "A small thing can still be a nice thing." Outcome: `c2-ajji-small`.

Ajji waters the pots. She does not ask Candy to carry them anywhere.

### C2-05 — The frame without the faces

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

**Setting:** Saturday afternoon, town square.  
**Present:** Only residents who are actually scheduled, around and already met; do not force the whole cast into one scene. The event lead must be selected from the available CharacterKeys, and optional dialogue fragments must be omitted when that character is absent.  
**Purpose:** Pay off the shared-space thread through a reversible trial.

The bench has been moved a little. A clear strip of path is marked with temporary chalk. The noticeboard has one clean sheet with three headings. Nothing is fixed permanently.

Ananya checks the distance between the bench and the path. Kiran's earlier safety note has been passed on only if Candy or the residents actually shared it; otherwise someone else has arranged an inspection. Meera compares the empty-space photographs from the previous week. Devika has the short draft ready, but she does not read it aloud unless people ask.

**Ananya:** "It looks less finished than the sketch."

**Meera:** "It looks more like somewhere people are using."

**Devika:** "Those are not mutually exclusive."

A resident asks whether the bench can stay where it is. Another says the path is clearer. Someone else points out that the noticeboard still needs a cover when the rain comes sideways.

When two or more of the three core residents have already been met and are scheduled at the square, the trial includes their own exchange rather than making Candy the only person they address. Ananya checks the physical layout with Meera, who tests the walking line against what she observes; Devika keeps the temporary notice distinct from a binding agreement; Meera and Devika agree that photographs can document a trial but cannot imply resident approval. Each exchange is omitted when either participant has not been introduced. The single-resident versions remain self-contained.

**Player choices:**

1. Support keeping the clear path as the first priority.  
   The group agrees to review the bench position after a week. Outcome: `c2-trial-clear-path`.

2. Support keeping a shaded sitting place, with the path marked clearly around it.  
   The group keeps the bench but adjusts the approach. Outcome: `c2-trial-shade`.

3. Suggest that the residents try both layouts on different days before deciding.  
   The group agrees to compare use rather than vote on a drawing. Outcome: `c2-trial-compare`.

4. Stay out of the decision and help only if someone asks.  
   The residents make the decision themselves. Outcome: `c2-trial-observer`.

The trial is not a grand success montage. One person moves the bench back slightly. A child uses the open space to turn around on a small bicycle. Someone asks where the spare chalk went. The arrangement is useful because it can still change.

As the afternoon thins out, people leave when they need to. The scene does not hold everyone for a formal closing or imply that attendance is a measure of support. If Ananya and Devika are both present, Ananya folds the sketchbook and says, "I thought more people would stay until the end." Devika answers, "They had other things to do." If Meera is also present, she puts the camera away and adds, "People came when they could. Some stayed for a few minutes; others left before the discussion finished. That's useful information too." If only one or two residents are available, retain only the dialogue supported by those present; never force the full trio into the scene.

Ananya admits she had imagined a clearer ending. Devika points out that the arrangement was meant to be tested, not performed. Meera says a place can be used by people who never meet each other. The residents do not treat the people who left early as uninterested, and they do not treat the people who stayed as having more authority. The trial has produced observations, not a vote.

If Candy asks whether they should repeat the trial, Ananya says perhaps in a smaller way, but only if there is a question worth testing. If he asks what they learned, Devika says they learned that people use the space at different times and that no single arrangement answers every need. If he says he expected more people to stay, Meera says she did too at first, then noticed how many people came and went without needing the whole group to be there.

They agree that the next step does not need to be another gathering. The residents can let the arrangement settle and respond if something practical changes. Nobody is appointed to manage it. The square returns to its ordinary rhythm, with each person continuing their separate plans.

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

**If the player missed the shared-space thread:**

The neighbourhood has carried on while I have been doing other things. The square is still there, and the people who use it have made a few small adjustments. I do not know every discussion that led to them. I only notice that the place looks a little different the next time I pass through.

**Shared closing narration:**

I know which part of the shade moves first in the evening. I have seen people disagree about a small place and still come back to it the next week. Add Meera's photography reflection only when a supporting consent or photo-sequence flag exists; add Devika's reflection only when her boundary or agreement flags exist; and add Ananya's design reflection only when a supporting arc flag exists. Meeting a resident alone is not enough to claim a meaningful callback. Never include a named reflection for someone Candy has not met.

A place does not become familiar all at once. Sometimes it happens because you see the same people disagree, then see them come back the next week and try again.

**Chapter completion flag:** `chapter-two-complete`.  
**No forced relationship outcome.** The chapter closes with familiarity and continuity, not a universal friendship milestone.

---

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
