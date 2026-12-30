# Chapter Two — The Shape of Ordinary Days

**Status:** Chapter Two's 61 required screenplay entries are connected to runtime; the route remains under continuity and playability verification. V1 is a two-week campaign from Monday 15 June through Sunday 28 June 2026. C2-84 is the final scheduled scene on Sunday 28 June night, followed by the C2-14 date-boundary close on Monday 29 June. Runtime connection is not a claim that every route has passed playtesting, CI or Android-device verification; the route remains unmerged and no APK readiness is claimed.
**Campaign window:** Monday 15 June–Sunday 28 June 2026 (two weeks).  
**Perspective:** First-person Candy POV.  
**Primary thread:** Residents negotiate a practical, sustainable way to care for the shared square and green path.  
**Design authority:** `GAME-DESIGN.md`, `WORLD-BIBLE.md`, `CHARACTER-BIBLE.md`, the Kannada-English voice guide and the merged long-form campaign proposal.

This chapter is deliberately quieter than an arrival story. It should not manufacture a crisis simply to fill the two-week stay. The change is that Candy now recognises routines, people recognise him, and residents begin making plans in front of him without making him the centre of those plans.

The chapter is a two-week slice, not a promise of two weeks packed with mandatory dialogue. The player should be able to spend days at home, visit one person repeatedly, follow a single thread, or miss several scenes and still reach a coherent ending.

---

## Chapter-level choice map — 28 December 2026

Keep seven player-facing dialogue-choice moments across this two-week chapter, including the two existing shared-space anchors:

- **C2-01 — A place people use differently:** the opening perspective choice. It establishes how Candy contributes to the residents' first conversation without making him responsible for the square.
- **C2-12 — A week on the ground:** the central reversible trial outcome. It shapes what residents try next while preserving their ownership of the space.
- **C2-28 — Two hours, two different squares:** Candy shares one observation after comparing the quiet and busy periods. An unnamed local user passes it to the residents as one view; they make their own limited next-step decision.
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
- **C2-06 — Plain language, no trapdoors:** implemented as an optional Devika scene at her home on Tuesday or Thursday evening from world week two onward. It is available only after Chapter One's mandatory Thursday 11 June 2026 market-folder encounter sets `met-devika`; no separate tea-stall first-meeting recovery exists in the current Chapter One runtime. The agreement choices feed conditional callbacks into the shared-square trial.
- **C2-07 — A bridge with a different idea:** its older optional Kabir arc-two slot is now superseded by C2-20 and C2-78. The new mainline scenes close the existing `kabir-arc-2-complete` stage on both attended and missed-C2-20 routes, preventing the legacy scene from replaying as a duplicate.
- **C2-08 — A second game night:** implemented as an optional Rohan scene at the Nayak home on Monday or Thursday evening from world week three onward. It adapts to whether the first game night has happened and to Rohan's earlier planning choices; its outcomes can flow into his later arc and the shared-square trial.
- **C2-09 — The message after rehearsal:** implemented and merged to `main` in PR #158. Its optional Monday/Wednesday/Thursday-afternoon Nayak-home scene from world week three onward carries Tara's earlier first-meeting choice into a conversation about communicating rehearsal changes, stores one of three friendship memories, and adds no romance progression. Exact-head CI #52020751592 passed.
- **C2-10 — Print it at the size people will read:** implemented and merged to `main` in PR #159. The optional Shetty-home scene appears from world week three after Isha's existing three-stage design arc, on her Tuesday/Thursday-afternoon or Saturday-morning schedule. Its three design-process outcomes feed the shared-square trial and remain friendship-only. Exact-head CI #52024098974 passed all 374 tests, TypeScript checking and production build.
- **C2-11 — Someone wants an exception:** implemented and merged to `main` in PR #162. The optional Thursday-evening Devika-home scene appears from world week three onward, only after C2-06 is complete. Three outcomes distinguish essential checks, task-swapping and a small voluntary rota; the selected approach is reflected in the later shared-square trial. Exact-head CI #52025127214 passed all 379 tests, story/relationship validation, TypeScript checking and production build.
- **C2-13 — What people did while you were elsewhere:** implemented and merged to `main` in PR #166. Optional, one-shot callbacks for Meera, Tara, Rohan, Kabir, Deepa and Devika follow their existing Saturday-evening/Sunday schedules during world week three only, require that Candy has met them, and never outrank an unfinished personal or household arc. The callback window is independent of whether Candy completed the shared-space trial; absent residents are never forced into a scene, and callbacks do not reopen after the date-boundary close. Exact-head CI #52026736281 passed all 391 tests, story/relationship validation, TypeScript checking and production build.
- **C2-20 — The road in Kabir's model:** implemented in the Wednesday 24 June evening Shetty-home slot. The scene requires Kabir and Kiran to be present, introduces either if Candy has not met them, records `c2-20-complete`, and closes the superseded Kabir arc-two stage to prevent a duplicate. If missed, `c2-20-missed` suppresses the stale Kabir arc until the C2-78 recovery.
- **C2-62 — The house after the last light:** implemented as a home personal story moment on Wednesday 24 June night, gated on C2-20 completion. It records `c2-62-complete` and the book's move from the bag to the drawer without advancing another period; if C2-20 was missed, this scene is omitted rather than inventing the Kabir visit.
- **C2-78 — The stop on a separate card:** implemented in the Saturday 27 June afternoon Shetty-home slot. If C2-20 was missed and Kabir is still unknown, the existing first-meeting event runs first and preserves the same afternoon window; C2-78 then follows. Its earlier-scene callback appears only when C2-20 was attended, and it closes the superseded Kabir arc-two stage on the missed route as well.
- **C2-84 — The book on the shelf:** now implemented in `src/story/chapter-two-final-scene.ts` as a personal story moment available in Candy's room at the grandparents' home on Sunday 28 June night. It preserves the C2-62 attended/missed book location and only recalls the family conversation when `c2-62-complete` exists. Completing it records `c2-84-complete` and `c2-84-book-shelved` without advancing time; missing it leaves the scene unavailable after the morning window.
- **C2-14 — The week turns over:** the runtime date-boundary event triggers after world day index 20 (Sunday 28 June 2026), on Monday 29 June, following C2-84. It remains a non-NPC personal journal event, reflects the shared-space trial only when its completion flag exists, adds named callbacks only when supporting meeting/arc flags exist, and does not advance time a second time. The correction is covered by a regression test for 29 June, 5 July and 6 July; exact-head verification is pending.

## Latest Chapter Two runtime verification — 30 December 2026

- The C2-20 / C2-62 / C2-78 / C2-84 sequence and C2-14 close handoff are connected to the runtime. C2-78 is now scheduled Saturday 27 June afternoon; missed C2-20 is recovered through the existing Kabir first-meeting event before C2-78 in the same window. C2-62 is gated on C2-20, and C2-84 reflects whether C2-62 was attended.
- Verify game **#3618 passed** on exact source/test head `e53c3b525437818bda19a4ed191cd604e4e7318c`: **617/617 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3618](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52616230601).
- Verify game **#3620 passed** on documentation head `8a70bedb93d684366b960a5f01f2da97cd7fdc79`: **617/617 tests**, story/relationship validation, TypeScript checking and Vite production build passed. [Run #3620](https://github.com/candy222006/the-neighbours-remaster/actions/runs/52616394846).
- Seven of the 61 required mainline entries are now connected to the runtime. The other 54 remain screenplay-only; this is not full Chapter Two route integration or a timed playthrough.

---

All 14 legacy Chapter Two scene-map beats (C2-01 through C2-14) have runtime implementations. The expanded screenplay contains 61 required mainline entries; seven are now connected to the runtime (C2-01, C2-12, C2-14, C2-20, C2-62, C2-78 and C2-84), while the other 54 still require controlled integration.

**Runtime / screenplay reconciliation:** the current runtime still exposes the older optional events C2-02, C2-03 and C2-05 through C2-11 as separate character-arc encounters. In this screenplay, those short source sections are marked as integrated into newer mainline scenes: C2-02 → C2-42; C2-03 → C2-44; C2-05 → C2-17; C2-06 and C2-11 → C2-43; C2-07 → C2-20; C2-08 → C2-26; C2-09 → C2-37; C2-10 → C2-22. C2-20 and C2-78 now replace the old optional Kabir arc-two slot on both attended and missed-C2-20 paths; they set `kabir-arc-2-complete` so the legacy C2-07 content cannot replay as a duplicate. The other legacy source sections are not additional mandatory route stops. During later runtime integration, decide whether to retain the remaining optional legacy scenes as enrichment or replace them with the consolidated mainline versions; do not count both versions as mandatory or schedule duplicate scenes in the same progression. C2-04 and C2-13 remain genuinely optional in the screenplay, and C2-41 is an optional alternative to the C2-28 morning segment. C2-01, C2-12, C2-14, C2-20, C2-62, C2-78 and C2-84 are the current mainline runtime anchors; the other 54 required mainline entries among C2-15–C2-83 remain screenplay-only as numbered mainline scenes. Some topics have optional runtime arc counterparts, but those are not the same sequential scene or a substitute for this screenplay path.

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

**Scope note:** The first table in this section records the original runtime event anchors only. The canonical two-week route is the dated 61-scene progression in the “Additional mainline progression — consolidated windows” table below. That dated table contains 62 visit rows because C2-28 has separate morning and afternoon segments; the optional C2-41 alternate is listed separately in the route matrix.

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
| C2-14 | Date-boundary transition on Monday 29 June, after C2-84 and any eligible C2-80 Monday-evening reply | No NPC event; conditional first-person narration and journal update | Quiet two-week chapter close | Chapter completion |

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
| Fri 19 Jun, evening | C2-48 — The version she hasn't sent | Tara's rehearsal process begins with a focused request for useful feedback. |
| Sat 20 Jun, morning | C2-65 — The market under the awnings | Established Monsoon Welcome Market; ordinary seasonal town life, with Isha/Tara only if both are known and present. |
| Sat 20 Jun, afternoon | C2-01 — A place people use differently | Existing opening anchor; preserve current route variants and presence rules. |
| Sun 21 Jun, morning | C2-45 — The time they can actually give | Kavitha and Sandeep explain their availability and create the written note later seen at the noticeboard. |
| Sun 21 Jun, afternoon | C2-54 — The last tray isn't the last batch | Kavya makes a small-batch decision based on the bakery's actual afternoon rhythm. |
| Sun 21 Jun, evening | C2-67 — A lake full of small lights | Established Lake Lights Evening with Ajja and Ajji; a quiet public gathering, not a spectacle. |
| Mon 22 Jun, morning | C2-75 — The spoon in the kitchen | Candy and Ajji share breakfast company without turning it into a household duty. |
| Mon 22 Jun, morning | C2-42 — The shade changes before the day does | Deepa's plant, shade and children's-use perspective; no gardening duty is created. |
| Mon 22 Jun, afternoon | C2-25 — The message for people who are busy | Noticeboard update includes Devika's revised wording and Kavitha/Sandeep's note; absence is not treated as consent. |
| Mon 22 Jun, evening | C2-58 — The invitation he keeps rewriting | Rohan's earlier choice about a future group invitation; sets up C2-26's later unhosted game. |
| Mon 22 Jun, evening | C2-44 — A professional answer has edges | Kiran explains what observation, report and professional inspection do—and do not—mean. |

| Tue 23 Jun, morning | C2-74 — The people who wait | Shankar and Basavaraj discuss public space from the perspective of people who wait and travel. |
| Tue 23 Jun, morning | C2-46 — A room that has to be lived in | Ananya follows a client's reversible furniture adjustment, then shares a brief personal exchange with Candy about using his own room before rearranging it. |
| Tue 23 Jun, afternoon | C2-23 — The rain changes the route | Candy-only weather observation; no technical diagnosis or repair emergency. |
| Tue 23 Jun, evening | C2-57 — A call that isn't a report | Mainline family conversation with Amma and Nandini, separate from optional call stages; no visit date is promised. |
| Tue 23 Jun, evening | C2-53 — The question that can wait until morning | Devika protects the quality of her work and her evening without becoming unavailable or dismissive. |
| Wed 24 Jun, morning | C2-59 — The work she hasn't agreed to | Meera decides whether to renegotiate or decline a changed freelance scope; separate from the neighbourhood photo record. |
| Wed 24 Jun, morning | C2-76 — The label in small print | Sahana explains a product label patiently while protecting customers' privacy. |
| Wed 24 Jun, afternoon | C2-55 — The walk that can turn back early | Candy joins Ajja's established lake walk without turning it into a duty. |
| Wed 24 Jun, afternoon | C2-69 — The version the group kept | Tara accepts a workable group arrangement without losing her own perspective. |
| Wed 24 Jun, afternoon | C2-24 — The corner after school | Children, people carrying things and passers-by share the same space; no named NPC is forced into the encounter. |
| Wed 24 Jun, evening | C2-83 — The folder she closes | Meera pauses her personal photo essay on her own terms; only after C2-61 is complete. |
| Wed 24 Jun, evening | C2-20 — The road in Kabir's model | Kabir tests his own design with questions from Kiran, who does not take over the project. |

| Wed 24 Jun, night | C2-62 — The house after the last light | Candy returns to his grandparents' home; a quiet family midpoint about belonging without turning the stay into a duty. |
| Wed 24 Jun, night | C2-64 — The lane without lights | Brief power cut creates an ordinary shared neighbourhood moment; no emergency or new system. |
| Thu 25 Jun, afternoon | C2-68 — The version she sent | Isha shares the first impression of her own coursework; Candy does not approve or edit it. |
| Thu 25 Jun, afternoon | C2-22 — A notice for someone arriving late | Isha tests whether a newcomer can understand the current state; Devika's wording boundary is integrated as a written note. |
| Thu 25 Jun, evening | C2-72 — A call from Appa | Candy and Raghav share a warm conversation without pressure to shorten the stay. |
| Thu 25 Jun, evening | C2-26 — A game without a host | Rohan's friendship develops through reciprocal, unstructured time. |
| Fri 26 Jun, morning | C2-77 — The bridge that stayed up | Ananya's children continue their paper-bridge experiment; Candy is a neighbour, not a helper or tutor. |
| Fri 26 Jun, morning | C2-47 — The photograph that stays in the folder | Meera chooses a truthful editorial selection without using an unconsented passer-by. |
| Fri 26 Jun, afternoon | C2-36 — The day before the trial | Candy approaches the trial as an ordinary user, not an organiser or assigned observer. |
| Fri 26 Jun, evening | C2-81 — The route he won't rush | Sandeep handles a delivery delay honestly and leaves ordinary decisions with his team. |
| Fri 26 Jun, evening | C2-21 — The work that cannot be promised | Kiran separates an observation, a report and a professional inspection. |
| Sat 27 Jun, morning | C2-60 — A page that belongs to her | Isha returns to her own visual-communication coursework; distinct from the neighbourhood notice. |
| Sat 27 Jun, morning | C2-70 — The names in the notebook | Kavitha's private field notebook shows curiosity beyond teaching and family logistics. |
| Sat 27 Jun, afternoon | C2-78 — The stop on a separate card | Kabir tests a movable bus-stop card and retains ownership of his model. |
| Sat 27 Jun, afternoon | C2-12 — A week on the ground | Existing trial anchor; retain all four participation outcomes. |
| Sat 27 Jun, evening | C2-73 — The sample lesson | Nandini evaluates a real course sample and keeps the decision hers. |
| Sat 27 Jun, evening | C2-37 — The hour after the first try | Tara and Candy discuss one modest observation after rehearsal and Tara's decision to stop revising alone. |
| Sun 28 Jun, morning | C2-28 — Quiet-view segment, or optional C2-41 — The road Kabir wants to keep | Green-path route may include Meera; Shetty-home alternative gives Deepa and Kabir a child-led household scene. Both complete within the morning period. |
| Sun 28 Jun, morning | C2-79 — A table between errands | A café visit; the full neighbour exchange occurs only if all three women are known and present. |
| Sun 28 Jun, afternoon | C2-28 — Busy-view segment | Candy's independent square visit can run even if the morning segment was missed; a noticeboard note supplies a truthful recap. |
| Sun 28 Jun, afternoon (evening if C2-28 missed) | C2-66 — The first follow-through | If C2-28 was attended, show only its selected limited next step; if missed, show the neutral current-state path without assigning an outcome. Keep the arrangement temporary and resident-owned. |
| Sun 28 Jun, evening | C2-32 — The hour when nobody stops | Ajja and Ajji share an ordinary quiet evening with Candy on the veranda. |
| Sun 28 Jun, evening | C2-71 — What the trial leaves behind | Residents keep the current temporary arrangement proportionate; Candy's knowledge follows actual attendance. |
| Sun 28 Jun, night | C2-82 — The evening that stays ordinary | Family pause without a farewell or a demand that Candy decide how long to stay. |
| Sun 28 Jun, night | C2-84 — The book on the shelf | Candy gives an unfinished book a visible place without making a permanent move-in decision. |
| Mon 29 Jun, evening | C2-80 — The reply to the report | Kiran follows up on Friday's report; if C2-21 was missed, earlier Kiran context supplies the fallback. C2-14 waits when eligible. |
| Mon 29 Jun, date boundary | C2-14 — The next week begins | Date-boundary close after C2-84 and any eligible C2-80 reply; the close itself adds no time cost. |

**Optional alternate route:** C2-41 is a Sunday-morning Shetty-home scene with Deepa and Kabir. It is an alternative to the green-path morning segment of C2-28, not an extra mandatory stop. The Sunday-afternoon C2-28 segment remains independently available after either morning choice.

The scene map is a production sequence, not a rigid checklist. C2-13 remains optional; C2-04 remains an optional family beat, consistent with its current runtime status. The earlier C2-02, C2-03, C2-05, C2-06, C2-07, C2-08, C2-09, C2-10 and C2-11 source scenes are integrated into the longer mainline scenes listed below; do not schedule them separately. The original expansion units, C2-42 through C2-62, and the later C2-64 through C2-84 additions form the current 61-entry required screenplay route; C2-41 remains an optional alternate to the C2-28 morning segment. The date-boundary close is Monday 29 June. If C2-80 is eligible, it follows the Monday-evening reply or missed marker; otherwise the close can appear Monday morning after the Sunday 28 June final-night window. C2-65 and C2-67 use the already established Monsoon Welcome Market and Lake Lights Evening; they do not create new festivals. C2-14 is the only chapter-completion transition. C2-01 and C2-12 remain the shared-space anchors and C2-14 is the date-boundary transition. The cast in C2-01 and C2-12 must be assembled only from residents who are actually visible and available and whom Candy has already met. Never write a character into the scene just because the outline names them. If only one eligible neighbour is present, use that character as the lead and let the others' contributions arrive through a later, properly attributed update. If the player never visits the square, the residents still reach a modest arrangement; the observer closing must not invent Candy's attendance or knowledge.

---

## Mainline expansion draft — 27 December 2026

Historical expansion note — 27 December 2026. The original 16 standalone schedule-aware scene units (C2-15–C2-17, C2-19–C2-26, C2-28–C2-29, C2-32, C2-36 and C2-37) were the first expansion batch. Their source/candidate notes remain in [`CHAPTER-2-MAINLINE-EXPANSION.md`](CHAPTER-2-MAINLINE-EXPANSION.md); the current playable-order map above and the 61-entry master screenplay supersede this earlier inventory. C2-18 was integrated into C2-22; C2-27, C2-30, C2-31, C2-33, C2-34, C2-35, C2-38 and C2-39 remain integration notes; C2-40 was an integration note for the original C2-14 close. The current screenplay route is intended to support **5–6 hours of player-facing main authored story**, but its route estimate is not measured runtime and the additional scenes are not automatically runtime triggers. C2-28 remains split into morning and afternoon segments with safe recovery if either is missed. Runtime authority remains the implemented story in `src/story`; this screenplay is the narrative master, not proof that all 61 entries are playable.

## 3. Script

### C2-01 — A place people use differently

**Status:** Legacy runtime-source draft; superseded by the expanded mainline **C2-01 — The first conversation about the square** in the later **Runtime-anchor screenplay expansions** section. This is not a second visit or a separate route entry. Keep the existing C2-01 event identity, but use only the expanded mainline scene as the canonical Chapter Two screenplay during integration.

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

**Attendance gate:** Keep Meera's photography observations and dialogue only when Meera is present; keep Devika's notice-wording observations and dialogue only when Devika is present. If either is absent, omit that resident's entire contribution without transferring it to another speaker.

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

The residents who remain compare what they have noticed. Keep each observation with its speaker: Ananya discusses the physical route, Meera discusses what can be documented honestly, and Devika discusses the difference between a suggestion and a rule. With one resident, retain only that person's observation; with none, omit this exchange. Their priorities overlap, but they are not identical.

If only one neighbour is available, the same core question is carried by that person. Ananya can explain the layout trade-off, Meera can explain the limits of a photograph, or Devika can explain why wording matters. The missing residents do not appear as voices from nowhere.

**Closing beat:** The neighbours continue talking to one another. Candy may stay or leave. The scene does not end with everyone turning to him for the answer.

As the conversation breaks up, the person with the cloth bag returns to the bench. They ask whether they can sit for a minute while they wait for someone. The available resident indicates that the bench is still available. The person sits, and another resident passes along the route without needing to change direction. The trial is still only a sketch and a discussion, but the square remains available to people who were not part of the conversation.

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

**Status:** Legacy runtime-source draft; superseded by the expanded mainline **C2-12 — The trial, seen in ordinary use** in Section 3A below. This is not a second visit or a separate route entry. Keep the existing C2-12 event identity, but use only the expanded mainline scene as the canonical Chapter Two screenplay during integration.

**Setting:** Saturday 27 June, afternoon, town square; main story anchor.  
**Present:** Only residents who are actually scheduled, around and already met; do not force the whole cast into one scene. The event lead must be selected from the available CharacterKeys, and optional dialogue fragments must be omitted when that character is absent. **Presence gating:** include only dialogue spoken by characters actually in the scene. If one resident is available, that resident carries the observations and Candy's exchange; omit all two-person and group exchanges requiring absent residents. If none is available, use the Candy-only trial observation and do not invent a resident decision in his presence.  
**Attendance gate:** Include each named resident's actions and dialogue only when that resident is actually present and already met. Omit every absent resident's individual lines and all exchanges requiring an absent participant; never transfer an absent person's viewpoint to someone else. With one core resident present, keep only that resident's self-contained observations and responses, and remove group framing. With no core resident present, remove all resident decisions and use only Candy's observation of the temporary arrangement. Do not imply that a resident has passed on Kiran's safety note unless that handoff is established.  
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

### Historical C2-14 first-draft outline — superseded by the final close below

**Historical trigger note:** The early outline's Sunday 28 June boundary is the approved V1 boundary. The current C2-14 section below is the active date-boundary close: it follows C2-84 on Sunday 28 June night and triggers after the world moves to Monday 29 June. It remains a chapter transition, not an NPC event.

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
**Mainline role:** Give Candy a first observation of the square and let Ajja respond from his actual morning routine without pretending he witnessed the same moment. The scene establishes that familiarity is not the same as knowing every person's experience, and lets Candy acknowledge what the observation cannot establish.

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

I ask whether he notices his own preference when he watches people use the bench.

**AJJA:** Of course. I like that bench. If I see somebody sitting comfortably on it, I remember that. If somebody has to move around it, I might decide they were in a hurry. That is why I should be careful when I talk about it.

There is no grand confession in the way he says it. He is still going to use the bench. He is also willing to admit that his routine only tells him one part of the story.

He asks whether I remember the square from my earlier visits. I remember the tree and the bench, but not much else. When I was younger, he used to take me around the neighbourhood and point out places before I could get bored. The visits were short. There was always another thing to see before we went home.

**AJJA:** I probably showed you the same route every time.

I say I remember him pointing out the lake.

**AJJA:** The lake was easy. You liked watching the birds. The square was mostly a place we passed on the way there.

He smiles at the memory, then looks back at the newspaper. He says I used to slow down whenever a bird crossed the water, even if we had already started walking again. He would wait without asking me to hurry, then point out where it had gone when it disappeared behind the reeds. I cannot remember the exact walks. I remember the lake, but not the pauses between one place and the next.

**CANDY:** You remember more of it than I do.

**AJJA:** I remember what I saw. You don't have to remember it the same way.

He says it plainly, as if this is an ordinary difference between two people who shared a small part of a day. I had thought of those visits as short trips that happened before I was old enough to know the neighbourhood. For him, they were still complete days, with their own small moments. Neither version has to replace the other.

**AJJA:** You were here for a few days at a time. I showed you what I knew. You didn't have to learn how people used the place when you weren't here.

The longer stay changes that. It does not mean Candy has become a local authority. It means he has time to notice that the same place can belong to different routines, none of which are visible all at once.

I tell him I still do not know whether the awkward moment happens often or whether the cyclist simply stopped in an inconvenient place. He nods. The uncertainty is part of what I need to remember, not a reason to invent an answer.

I ask whether he would miss the bench if it moved. He says he would, a little. He likes the shade there after his walk, but he could find another place to sit. The low wall is too exposed in the afternoon; there is another shaded stretch near the lake. He has a preference, not a demand.

**CANDY:** Would you want the residents to check the same spot at a busier hour?

**AJJA:** Yes. We shouldn't decide from the quiet hour alone. But I won't turn my walk into an inspection. If I happen to pass later, I may notice something. Someone who uses the square at that hour may have a better view than I do.

He says the two accounts can both be true. The man could sit comfortably, and the woman could still have to change direction when the path narrowed. One awkward moment does not prove the whole arrangement has failed; one comfortable moment does not prove it works for everyone.

I ask what he would tell someone who wanted him to choose a position.

**AJJA:** I'd tell them where I use it, not where it should go. If I decided alone, I would put it where I like it. That's exactly why I shouldn't decide alone.

He says that if a resident asks, he will describe his own use of the bench rather than claiming to speak for everyone. The residents can listen to different accounts without making one cancel the other. I tell him I am not sure I have enough experience to offer an opinion yet.

**AJJA:** That's all right. You don't have to have an opinion about every corner just because you're staying here.

He asks whether I want to join him on another lake walk. He usually goes Monday, Wednesday, Friday and Sunday afternoons, but he will not wait at the door if I have other plans.

**AJJA:** We can walk without discussing the square, you know.

I say that sounds possible.

**AJJA:** Good. I was beginning to think every conversation this week would be about that bench.

He returns to his paper. I leave him to it and step into the veranda. The lane has grown louder. A delivery scooter pauses outside a gate; somebody calls from one house to another. The square is no longer visible from here, but I can still picture the woman adjusting her bags to get past the cyclist.

The observation remains small. It has not become a complaint, a measurement or a decision. It gives the residents a reason to look again, and gives me a first glimpse of how differently a familiar place can be experienced.

**Continuity and consequence:** Carry Candy's stated uncertainty forward only as light narrative context, not as a gate on later scenes. Ajja's stated preference for the bench remains true; it is not changed by Candy's response. No branch should imply that Ajja witnessed the morning incident or that he has agreed to inspect the square. His optional lake walk is an invitation, not a mandatory follow-up.

---

## C2-29 — The edge of the shade

**Provisional window:** Monday 15 June, evening.  
**Location:** Town square, from the tree side.  
**Cast:** Candy at the square; Ajji during the brief return-home exchange.  
**Mainline role:** Notice that people sometimes pause without using the bench, then give Candy a small, ordinary home interaction that brings his technology curiosity into family life. Keep the square observation distinct from the route-width and time-of-day comparisons.

The sun is lower now. The shade has moved away from most of the bench and fallen across a strip of paving near the tree. The air is cooler, though the stone still holds some of the day's warmth.

A person stands beneath the tree to finish a phone call, then moves on. Someone else pauses to adjust a bag before continuing along the path. Neither uses the bench. They are not staying long enough to need a seat; they only need somewhere to stop for a moment without standing in the middle of the route.

The person with the bag looks towards the bench, then chooses the strip of shade beside the tree. They set the bag down long enough to loosen the strap and check that nothing inside has shifted. A second person approaches from the lane and slows, unsure whether the first person is waiting or simply passing through.

**PASSER-BY:** Are you using this bit?

The first person shakes their head and lifts the bag again. They say they are only waiting for a call. The second person nods and stands near the low wall, leaving enough room between them for someone else to pass. Neither asks for the bench to be moved or for another place to be added. They use the space for a minute, then continue in different directions.

I notice how little has to happen for the edge of the square to become useful. The bench is still available, but it is not the answer to every pause. The tree gives someone a place to stand out of the way; the low wall gives another person somewhere to lean. The path remains open because neither person has to occupy its centre.

I stand near the tree and look towards the entrance. The bench is visible, but the path feels narrower because the tree and the seat line up. I move a little to the side. The route opens. From that position, the shaded strip is still available without making the walking line feel like a place where people have to queue.

The person who stopped beneath the tree has already moved on. The square has not been rearranged, but I have noticed a use that would be easy to miss if I only looked at the furniture.

I think about how a drawing might show a bench, a path and a tree as separate objects. It might not show the person who stops for twenty seconds, or the person who waits for someone without wanting to sit. Those moments are not dramatic enough to become a formal activity, but they are still part of how a public place works.

I take my phone out, then realise I have not been waiting for a message. It is only the habit of checking something whenever I stop moving. The screen is quiet. I put it away and let the minute continue without giving it another purpose.

I have been treating the visit as if I should be able to say what I did whenever I get home. I noticed the shade, watched two people pause and changed my own position to see the route differently. None of that needs to become a report. I can remember it without turning it into something I have to explain.

The thought is small, but it lets me stay where I am for a little longer. I do not need to sit on the bench to justify being here, and I do not need to leave just because I have finished looking. The shade is enough for this moment. When I am ready, I can walk home.

I consider whether the bench could move slightly. It might make the tree-side space feel less crowded, but it could also change how much shade reaches the seat. I do not know which trade-off would matter more at another hour. The square is too small to accommodate every use perfectly, but that does not mean every open patch needs a fixed purpose.

I leave without deciding what should be moved. The residents may later choose to keep the edge clear, adjust the bench or leave the arrangement as it is. A quiet evening has given me another way to look at the space, not a final recommendation.

At home, I leave my phone on the desk and open my laptop. I had meant to check one thing, then a video about how phone cameras handle low light catches my attention. The explanation moves from sensor size to exposure and image processing. I pause once to look up a term, then find another video that goes further into it.

I do not notice how much time has passed until the room has grown darker and I hear Ajji moving around in the kitchen. I close the laptop with the last tab still open. I have not made anything or finished a task. I was curious, and that was enough for the evening.

Ajji appears at the doorway with a steel tumbler in her hand. She looks at the laptop, then at me.

**AJJI:** Innu nodta idiya? You've been there a while.

I tell her I started with a question about why phone photographs look grainy at night. One explanation led to another, and I ended up reading about sensors and how the camera processes the image.

**AJJI:** So the phone is trying to make the dark look bright?

**CANDY:** A little. It has to gather enough light. If there's very little, it brightens the picture, but that can make it look rough. And if something moves while it's taking the picture, it can blur.

She considers that for a moment.

**AJJI:** Then the camera is also waiting for the right moment.

**CANDY:** More or less. Just much faster than we do.

She gives a small nod, not as if she has learned a new subject, but as if the answer is enough for now. Then she looks towards the kitchen.

**AJJI:** Sari, ba. Oota ready. You can explain the rest another day.

I follow her out, leaving the laptop closed and the video unfinished. She has not asked me to fix anything or show her how to use the camera. We have only exchanged a few sentences before dinner, and the evening continues around us.

**Continuity and consequence:** The square portion is a Candy-only observation; Ajji appears only after Candy returns home. The square beat must not create a new seat, a designated waiting area or a new NPC encounter. The laptop/video exchange reflects Candy's established interest in technology and tendency to follow a question for longer than he planned; it creates no new activity system, task, flag or schedule. The selected perspective may be recalled in later scenes, but it does not determine the residents' final arrangement.

---

## C2-16 — The route people take

**Provisional window:** Tuesday 16 June, morning.  
**Location:** Old Junction tea stall.  
**Cast:** Basavaraj, who is present between his morning trips.  
**Mainline role:** Let Candy discover that a route is chosen for a person's actual needs, not simply because it is shorter. Basavaraj's practical knowledge should feel earned through repeated trips, not like a generic directions tutorial.

The tea stall is already busy when I arrive. The kettle makes a low, steady sound behind the counter. A newspaper is folded beside a steel tumbler, and somebody has left a helmet on the empty chair near the wall.

Basavaraj's auto is parked where it will not block the entrance. He stands beside it with a glass of tea, looking towards the junction between sips. He has the look of someone taking a break without quite stopping work.

A customer with a cloth bag asks whether the main road or the narrower lane behind the shops is quicker for reaching the morning market.

**BASAVARAJ:** What time do you need to reach?

The customer has no fixed time, but would rather avoid the school traffic. They are going by auto and will be carrying vegetables on the way back.

Basavaraj points towards the main road.

**BASAVARAJ:** Take this way. The lane can save a few minutes when it is clear, but the turn behind the shops gets crowded. With bags, the wider road will be easier.

The customer asks whether the main road is not slower.

**BASAVARAJ:** Sometimes. But you can get down closer to the entrance. You won't have to manage the bags through that narrow turn.

The customer thanks him and leaves. Basavaraj has not declared one road better. He has asked what the person needs to do after reaching the destination.

He turns back towards the counter, then notices me waiting to order.

**BASAVARAJ:** I'm Basavaraj. I drive an auto around town. I stop here for tea between trips.

A woman with a small parcel tucked beneath one arm arrives a few minutes later. She asks for the quickest walking route to Sahana Pharmacy. She has time, she says, but would rather avoid squeezing through the busiest part of the market.

Basavaraj asks whether she minds taking the wider road. She says she does not. He points out the turn towards the pharmacy and mentions that the lane would be fine at a quieter hour, but the pavement on the main road gives her more room to carry the parcel.

She repeats the directions once. Basavaraj corrects one turn, then lets her go.

I notice that he has not given the same answer twice. The first customer wanted a convenient return with bags. The second wanted a less crowded walk. Both asked about familiar places; their needs changed the route.

Basavaraj wipes the rim of his glass with his thumb.

**BASAVARAJ:** People ask for the shortest road because that's the easiest question. Sometimes it isn't what they mean.

He says he has learned to ask one or two things before giving directions. If someone is carrying something, walking with a child, unfamiliar with the area or trying to reach a particular entrance, the answer can change. He does not need their whole story. He only needs enough to avoid giving an answer that sounds simple and becomes inconvenient.

I order tea and mention that I am still learning the neighbourhood. I recognise the turn towards my grandparents' lane, the tea stall and the green path, but I do not always know which route makes sense for a particular errand.

**BASAVARAJ:** Sari, that's normal. Knowing the name of a road and knowing how to use it are different things.

He takes a folded receipt from his pocket and uses the blank back to sketch two lines. It is not a full map: just the main road, the narrow lane, the market entrance and the turn where the shops begin.

**BASAVARAJ:** The main road is wider. The lane is shorter. That's enough to start with. If you're carrying two bags, you may want the wider approach. If it's raining, you may prefer the road where you know the surface. And traffic can change the answer again.

I ask whether he always takes the same route when he drives.

**BASAVARAJ:** No. I have regular routes, but I don't repeat them blindly. A school trip, a market trip and someone carrying a parcel are three different journeys.

He says a school run can change because a parent is late or a vehicle is parked badly. Market trips change when someone wants to stop near one shop and then walk to another. The route that saves time for the first stop can make the second one awkward.

**BASAVARAJ:** If I ask only, "Where are you going?" I know the destination. If I ask what you need to do when you get there, I know a little more.

A scooter passes the stall and turns towards the lane. Basavaraj watches it go.

**BASAVARAJ:** That person may be going to the market too. They may be carrying nothing. Same destination, different trip.

I mention that I sometimes follow somebody else through the neighbourhood rather than choosing my own way. When I am alone, I hesitate at turns because I am not sure whether the road comes out where I expect.

He asks whether I remember the route back after following someone.

I say usually, but not always.

**BASAVARAJ:** Next time, look at one landmark. Not ten. A shop sign, a turn, a compound wall. If you remember every detail, you'll forget the route before you get home.

He smiles slightly.

**BASAVARAJ:** And if you're not sure, ask. Nobody is giving marks for knowing every lane.

I tell him I usually prefer a route I recognise, even if it takes a little longer.

**BASAVARAJ:** That's sensible. Just learn one alternative before you need it.

He points to the landmark at the lane entrance and the wider turn near the market. A road can feel quiet in the morning and become busy when deliveries arrive. If I want to learn an unfamiliar route, he says, I should walk it once in daylight and notice the one place where I would otherwise hesitate.

Before putting the receipt away, he asks where I would send someone who had just arrived in town and wanted to find my grandparents' house. I start with the tea stall and the turn near the junction. Then I mention the bakery, but I am unsure whether to send them past it or tell them to turn before it.

**BASAVARAJ:** You know the route when you're walking it. Explaining it is different.

He asks me to imagine the person standing on the main road, unable to see the tea stall. I try again. I describe the shopfront, the turning and the gate. I give too many details and lose the direction halfway through.

Basavaraj listens, then asks which landmark the person would notice first.

I say the bakery sign.

**BASAVARAJ:** Good. Start there. One landmark they can see, then the next turn. Don't give them every wall and every gate. They'll be looking at the road, not trying to remember your whole speech.

He sketches a simpler line on the receipt: the bakery, the turn, my grandparents' lane and a small mark for the gate.

**BASAVARAJ:** If they reach the bakery, they can ask again. You don't have to guide them all the way from here.

I look at the drawing. It is almost embarrassingly simple. I had been trying to prove that I knew the route instead of making it easy for someone else to follow.

**CANDY:** I think I was explaining it the way I remember it, not the way someone else would see it.

**BASAVARAJ:** That's common. We give directions from inside our own head. The other person is standing somewhere else.

He offers me the sketch. I take it, fold it once and put it in my pocket. It is not a test of whether I have learned the town; it is a useful reminder for the next time someone asks.

The conversation moves away from directions. Basavaraj asks whether I have found a place in town where I like to pause. I mention the tea stall, though I have not decided whether I prefer the morning or evening crowd. He says the tea is good when the kettle has just been filled, but the stall gets noisy once the school traffic passes. He prefers the quieter stretch before the next rush.

A customer comes to the counter and asks for a tea parcel. Basavaraj turns to help. I finish my drink without feeling that I have to keep the conversation going.

As I leave, the road divides around a parked delivery vehicle. One person waits; another takes the wider side. Neither route is universally right. They make a small adjustment and continue.

The town is beginning to feel less like a map I have to memorise and more like a set of places connected by reasons. I do not know every road yet. I know a little more about how to choose one.

**Continuity and consequence:** The conversation may be recalled if Candy later asks for directions, but it must not unlock or block destinations. Basavaraj's receipt sketch is an optional keepsake, not a required inventory item. Basavaraj is present only in the Tuesday-morning tea-stall window; do not reuse this conversation as proof that he is available at another time.


## C2-17 — A photograph can wait

**Provisional window:** Wednesday 17 June, morning.  
**Location:** Green path, where Meera is scheduled to look for local details and natural light.  
**Cast:** Meera. Use the already-known greeting if Candy has met her; otherwise use the first-meeting recovery. If Meera is not actually present in the scheduled window, do not run this as a Candy-only scene; leave it unplayed and retain C2-59 as the next public first-meeting recovery.  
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

**MEERA:** Ayyo, I don't want the picture to answer a question nobody asked the person in it.

I ask whether she could simply photograph the space when it is empty.

**MEERA:** Yes. But then I have to be honest about what the picture shows. An empty square at one moment doesn't mean nobody uses it. It means I took the picture when nobody happened to be in that part of the frame.

She says the residents want a small record of how the shared space looks during the trial, especially if the bench or the open patch changes. It is not a formal report and it is not a vote. Meera offered to take a few consistent photographs because she already carries a camera and knows how to keep the viewpoint steady.

She lifts the camera again, but does not take another picture. Instead, she shifts half a step to the left and studies the screen. A bright patch of water near the wall catches the light and pulls attention away from the bench. From this angle, the path looks wider than it did a moment ago. She moves back to the original position.

**CANDY:** You're checking the frame even though you already know where you want to stand.

**MEERA:** The place is the same. The picture isn't. A little change in light can make one thing look more important than it is.

She says that keeping a viewpoint steady does not mean pretending the conditions are identical. The weather, shade and people will change. The useful comparison is that the camera is looking from the same place, so those changes can be seen rather than hidden. She wants the photographs to leave room for the ordinary differences, not make the trial look more orderly than it is.

I ask whether she usually knows what she wants from a photograph before taking it.

**MEERA:** Sometimes. Sometimes I only know what I don't want to lose. The difficult part is waiting long enough to see whether the picture is actually about that.

She points to the line where the paving meets the green strip. It is not the most attractive part of the frame, but it helps show where the walking route begins. If she crops it out, the bench becomes more prominent and the space looks simpler than it is. She keeps the wider composition.

**MEERA:** A cleaner picture isn't always a clearer one.

She lowers the camera again. The decision is not dramatic; she has simply found a frame that shows the parts people need to compare without pretending that the square has only one use.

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

As she puts the camera away, Meera mentions that she has another set of photographs at home, taken around town after the rain. They are personal work, not part of the square record or a client delivery. She plans to sort through them later that evening and says I can stop by if I am around; she is still deciding what the pictures are trying to say. I tell her I might. She leaves it as an open invitation, not an appointment I have to keep.

**Continuity:** Meera's consent decision remains hers. The second image stays private unless a later explicit consent scene changes that status. This scene establishes the photographic method and ethical boundary only; C2-47 owns the later editorial selection and caption decision. No photograph implies resident approval, and no private conversation becomes public knowledge.

---

## C2-19 — The drawing from the entrance

**Provisional window:** Friday 19 June, morning.  
**Location:** Ananya's home and garden, where she is scheduled for a break between client calls.  
**Cast:** Ananya, only if Candy has already met her and she is present. If either condition is false, skip this private home scene; do not stage a Candy-only visit or expose her drawings.  
**Mainline role:** Let Ananya present two viable options with visible trade-offs, then test whether the drawing helps a person arriving from either approach understand the space. Show her professional confidence without making her preference a decision the residents must accept.

Ananya has two sheets on the table. Neither is marked final. One keeps the bench closer to the tree, where the shade reaches it earlier. The other moves it farther from the walking line, but leaves the seat exposed for part of the afternoon.

The room is clearly used for more than one thing. A pencil case and water bottle have been moved to the far end; a child's drawing is held to the refrigerator with a magnet. A school notebook and folded fabric remain near the wall. The table has been cleared just enough for the client drawings.

**ANANYA:** It becomes a homework table again when everyone gets back. I have a little window before the afternoon starts.

She says the samples move depending on who needs the space. When the children are home, she puts her client material away rather than expecting them to work around it. Her phone lights with a message.

**ANANYA:** His return time has shifted again. Work travel. We'll decide the weekend when he knows for certain.

She puts the phone face down. She has learned not to promise the children a plan around a travel time that may change, but they still make ordinary plans and adjust if needed. It is not a problem she is asking me to solve.

She turns the drawings towards me. The first shows the square from the residential entrance; the second, from the green path. The bench, noticeboard and walking line are visible in both, but the tree and bench overlap in the second view.

**ANANYA:** I could make either one look convincing if I only showed you the drawing.

From the entrance, the open patch seems generous. From the green path, the bench appears closer to the turn. The measurements have not changed; the first thing a person notices has.

**ANANYA:** A person doesn't arrive from a drawing. They arrive from somewhere.

She says she has learned how easy it is to make a room look calm on a plan. A chair can move three centimetres on paper; someone carrying a laundry basket cannot always move three centimetres sideways in real life. A doorway may meet its measurement and still feel awkward when two people meet there.

**ANANYA:** A drawing is useful because it lets you test an idea before you move anything. It becomes a problem when people treat it as if it has already tested the idea for them.

She points to the two bench positions. The shaded one is comfortable for someone sitting there. The farther one leaves more room for people walking through, but the seat loses some shade later in the day. Neither option solves every use.

I ask which she prefers.

**ANANYA:** I think the route should stay comfortable when the bench is occupied, even if the seat loses some shade later. But I don't want the residents to mistake my preference for a guarantee.

She writes two questions beneath the sketches: can someone pass comfortably while the bench is occupied, and is there still a useful place to pause when the shade moves? The trial should answer them through ordinary use, not staged demonstrations.

A phone vibrates. Ananya glances at it.

**ANANYA:** I have about twenty minutes before my next call. Enough time to show you this, not enough time to redesign the whole square.

She mentions a client who wanted a room to feel larger without removing furniture. They changed the route through the room instead of changing the number of things in it.

**ANANYA:** People sometimes ask for more space when what they need is a better way through the space they have.

Then she looks back at the drawings.

**ANANYA:** That's not automatically the answer here. The square isn't a living room. People aren't in it for the same reasons or for the same length of time.

I ask whether she would be disappointed if the residents chose the option she likes less.

**ANANYA:** I'd have an opinion. I don't have to win.

She says a recommendation should be clear enough to question. Hiding her preference would make the options seem identical; presenting it as the only sensible choice would make the decision appear settled before the residents had tested anything.

She asks me to stand near the doorway and look again. From there, the second drawing is easier to understand. She writes *Ananya's recommendation* beside it and adds the loss-of-shade trade-off. Her preference is visible, but it is not disguised as a measurement or a decision made by everyone.

She lays tracing paper over the drawings and marks two approach lines, one from the residential entrance and one from the green path. They meet near the bench. A small paper rectangle represents the seat. Moving it farther from the tree opens the walking line but reduces the shaded area; moving it back improves the shade and brings the approach lines closer together.

**ANANYA:** There. I can make one problem smaller by making another one bigger.

I ask whether there is a position that avoids the trade-off.

**ANANYA:** Maybe. But if I keep searching for a perfect position on paper, I'll start believing it exists. The trial is there because the drawing can't tell us how people actually move.

She writes the two practical questions again in a shorter form: what happens when someone is sitting and another person passes from the green-path side; and whether the shaded seat remains useful when the afternoon sun moves. Beneath them she adds: *Do not ask people to repeat a movement for the drawing.*

**ANANYA:** I don't want to make someone carry a bag through the same gap five times just so I can feel certain.

The tracing paper makes the uncertainty visible; it does not solve it. Ananya folds it between the drawings and puts everything in a clear sleeve. She will bring the pages to the residents at the next review, but she will not ask Candy to carry them or explain them on her behalf.

**ANANYA:** If someone disagrees with the drawing, I want them to tell me what they actually need from the space. Not just which line they dislike.

Her phone vibrates again. She replies, closes the sketchbook and gathers her things.

**ANANYA:** That's my twenty minutes gone. Very efficient. I managed to discuss a bench and avoid finishing my client work.

She has chosen to take the break. Now she is returning to her own day.

If Candy has not met Ananya, or if she is not present in the scheduled window, do not stage this home visit or show him the drawings. Leave C2-19 unplayed and preserve her existing first-meeting recovery; do not set `met-ananya` or imply that Candy has seen private work. There is no Candy-only fallback inside her home.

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

*We could not attend the discussion. We understand that the residents are considering a temporary trial. Please do not treat our absence as approval or opposition. If we notice a specific concern, we will raise it when we next speak with a neighbour.*

The note is short, but I read it twice. It says they would like the proposal to be easy to understand when they pass through. If they notice a specific problem, they will raise it in the ordinary way they speak with neighbours. They are not volunteering to collect comments from other households or to maintain the noticeboard.

The wording is careful without sounding formal. They are not asking for a separate meeting or demanding that the trial wait for them. They are simply making sure nobody mistakes silence for approval.

The notice above it carries Devika's revised wording for the proposed trial. It explains that the marked route is intended to remain clear while people may still pause beside the bench if they do not block the route. The contact method for maintenance concerns is not yet settled, and no resident is expected to carry out repairs. The page does not pretend that a permanent arrangement has been approved; any later discussion about expenses or maintenance remains separate from the current trial.

I look from one page to the other. The notice explains the proposed arrangement; the handwritten note explains what cannot be inferred from the people who missed the discussion. People have work, family routines and reasons to be elsewhere. A meeting can be useful without representing everyone. Kavitha and Sandeep's note is neither approval nor opposition: they know what is being considered, can continue using the space as usual and have not agreed to anything beyond that. The review-date space remains blank; the contact route is unsettled and no coordinator has been invented. The residents can continue discussing the proposal without treating absence as consent or making me its messenger. The note stays beside the notice for anyone who needs that context.

A person comes through the entrance carrying a folded umbrella. They stop near the board and read the larger heading, then lean closer to the smaller lines. I move a little to one side so they can see the page without having to ask me to move.

**PASSER-BY:** Is this the arrangement they're considering?

I say that the notice describes it as a proposal; the trial has not started yet. They read the three points again, looking from the words to the square beyond the board.

**PASSER-BY:** So the bench might move?

I tell them that is one of the possibilities the residents are considering. The person looks towards the bench, then back at the page.

**PASSER-BY:** And if something needs fixing?

I read the final line again. The residents have not agreed a contact route yet. I do not know who will receive a report, and the notice does not name anyone.

**CANDY:** It says they're still deciding how comments should be received. I don't think there's a name or number yet.

The person nods. They do not seem angry, only interested in knowing what to do if they notice something. They say they will ask one of the residents when they next see them. That is an ordinary conversation, not a new reporting arrangement.

They read the note from Kavitha and Sandeep as well. Their eyes pause on the sentence about absence not being approval or opposition.

**PASSER-BY:** That's fair. People aren't always free when everyone else is.

They fold the umbrella more tightly and continue towards the square. They have not endorsed the trial or objected to it. They have understood what is being considered, what is still undecided and why the notice does not give them a contact that the residents have not agreed to provide.

I remain by the board for another moment. The page cannot answer every question, and it should not pretend to. It gives someone arriving before the trial enough information to understand the proposal and enough honesty to know what remains open. That is more useful than a polished notice that quietly invents certainty.

As I leave the square, the page is still there for the next person who wants to understand what is happening.

**Continuity and consequence:** Kavitha and Sandeep's note is a written contribution, not a meeting or a request for Candy to respond. Their absence must not be recorded as agreement or opposition. Do not create a group chat, new contact channel, coordinator, meeting obligation or volunteer duty from this scene.

---

## C2-23 — The rain changes the route

**Provisional window:** Tuesday 23 June, afternoon, after the day's rain.  
**Location:** Green path and the approach to the square.  
**Cast:** Candy; one unnamed passer-by appears briefly; no named resident is required.  
**Mainline role:** Let weather reveal a practical difference while giving Candy a small, self-directed experience of the neighbourhood. Keep observation separate from technical diagnosis or a permanent bench decision.

The rain has stopped, but the path is still dark with water. Drops fall from the leaves at uneven intervals. Near the bend, a shallow stream crosses the edge of the paving and disappears into the soil beside the green strip.

I slow down before reaching it. The wet patch is not especially wide, but it changes the route. The dry strip on the other side is narrow, and someone coming from the opposite direction would have to choose where to pass.

A cyclist approaches, eases off the pedals and takes the wider turn. A little later, someone with a folded umbrella waits beneath the tree until a scooter has passed on the road. The movements are small and unremarkable. Still, the path feels different from the one I crossed yesterday.

The person with the umbrella glances towards me, then at the shallow stream.

**PASSER-BY:** Is it deep there?

I look at the water and the darker paving around it.

**CANDY:** I can't tell from here. The strip beyond the bend looks drier, though.

They follow my glance, consider it, then take the wider approach. There is no complaint or dramatic pause, just a nod before they continue. I watch until they reach the other side.

I take the wider approach rather than stepping across the wet groove. The surface gives a soft squeak under my shoes, and a small leaf turns slowly in the water before catching against the edge. The person with the umbrella reaches the dry strip first. I wait until they clear the bend, then follow. It takes only a few seconds; neither of us has to ask the other to move.

From the far side, the wet patch looks smaller. The tree hides part of it, and the path appears wider because I can see the dry edge continuing beyond the bend. Looking back towards the entrance, I can see why the same patch felt more difficult from the other direction. The view changes with where I stand, and so does the amount of space I think is available.

I notice my shoes are damp at the edges. It is not enough to bother me, but I find myself placing my feet more carefully than I usually do. When the path is dry, I hardly notice where one paving stone ends and the next begins. Today I do. The route has not become unusable; it has simply asked me to pay attention.

The air smells of wet soil and leaves. Somewhere behind the houses, a pressure pump starts and stops. Water keeps moving along the edge of the paving, but the little stream is already thinner than it was when I first arrived. A few drops fall from the tree and break the surface.

I stay on the dry side. The bench is a little farther along, its legs dry while the ground around the tree remains damp. The rain has changed how comfortable the square is to use, but it has not told me whether the bench should move. That is a different question, and I don't need to answer it just because I am standing here.

A bus passes on the road beyond the lane. Its tyres send a brief hiss across the wet surface. For a moment, the smell of rain becomes sharper, then fades again. I notice that I have stopped looking at the square as one arrangement. The route, the tree and the bench each feel different depending on where I am standing and what the weather has left behind.

I think about the drawings Ananya showed me. A dry plan can show the width of a route and the position of a bench. It cannot show exactly how water will travel after a particular shower. Meera's photographs could record the wet patch, but a frame would only hold one moment. Neither would tell me where the water came from.

At the entrance, I pause and look back. The wet patch has begun to shrink at the edges, though a narrow line of water still follows the shallow groove. By evening it may be gone. Tomorrow's rain, if there is any, may leave it somewhere else.

My phone is already in my hand. I put it away; a picture would preserve the wet paving, not the passer-by's reason for waiting or the feel of the surface beneath their shoes.

Nothing has been settled by this afternoon. The square continues around me: someone crosses near the wall, another pauses beneath the tree, and a child calls from somewhere beyond the green strip. I have learned only that rain changes a route temporarily, and noticing that difference does not tell me its cause.

**Continuity and consequence:** This is a Candy-only observation. Do not insert Ajja, Meera or another named resident into the scene; their schedules do not establish a conversation here. Candy may remember the temporary route difference, but the scene cannot set a drainage fault, safety assessment, repair or bench-move decision. Any later technical follow-up must come from an appropriate source.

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

The children have begun a new game. One uses the low wall as a starting line and says the tree is the finish. Another points out that anyone running straight across would cut through the space where people are walking. They stop to argue about whether the game should go around the bench or behind it.

The first child says the route is too long if they go behind the bench. The second says it is not a race if somebody has to stop whenever a person passes. They try a different arrangement: the tree stays the finish, but the route bends around the open patch. The child who wanted the shorter route tests it once, then changes the starting point so the others have enough room to turn.

A smaller child comes back from the lane and watches for a moment without joining. One of the others notices and asks whether they want to play. The child nods, then points to the route around the bench and says they do not want to run. The first child says the game is a race. Another says they can do one round slowly and one quickly, but the child who suggested the change complains that it will take too long.

They argue for a few seconds about whether walking counts. The smaller child starts to move away, and the others realise they have not actually explained the game. One of them demonstrates the route at a walking pace, stopping where the path meets the open patch. The new child follows, then changes the finish point so nobody has to cross the place where people are passing.

The first child still wants a race. They decide that the next round can be fast for anyone who wants to run, while the walking version stays available. It is not a perfectly fair rule; two children disagree about whether the same points should count. They begin anyway, then stop halfway through to argue about the score. A moment later, one of them laughs and starts again.

The game has changed because another child wanted to join, but it has not become a lesson about inclusion. They are still trying to make the rules work for themselves. The game belongs to them, yet it has to fit around people passing through; they are not thinking about the temporary trial or the residents' drawings.

That uncertainty feels different when I am standing here watching people use the space. On paper, the choices are a pair of drawings. Here, each choice is also somebody's pause, somebody's route home, a game that stops and starts, a person carrying something awkwardly.

The square is shared by people whose needs change from one minute to the next. A child may want room to turn. Someone carrying groceries may need a wider passage. A person sitting on the bench may want shade without feeling in the way. Someone passing through may not want to stop at all.

I stay a little longer. The smaller child takes another turn at walking pace. The others still disagree about scoring, but leave the route open as they argue.

The bench and open patch are used, then left clear. No single moment settles the layout: someone turning sideways does not make the bench wrong, just as a comfortable seat does not prove it right. I leave without taking a photograph or writing a report, carrying the afternoon as another part of the picture.

**Continuity and consequence:** The scene must not ask a child to decide the layout or present one child's behaviour as the opinion of all children. Any spoken question from an unnamed child is incidental and must not become a named relationship, task or persistent character flag. Candy's chosen observation is a perspective callback only; it does not appoint him to monitor the square.

---

## C2-20 — The road in Kabir's model

**First-meeting recovery:** If Candy has not met Kabir, he gives his name naturally before showing the model: **KABIR:** I'm Kabir. This is my town. Set `met-kabir` and the first-meeting memory. If Candy also missed C2-44 and has not met Kiran, Kiran briefly introduces himself before asking about the model and sets the existing `met-kiran-shetty` flag. Do not replay either introduction if that resident is already known.

**Provisional window:** Wednesday 24 June, evening.  
**Location:** Shetty home, where Kabir and Kiran are both scheduled to be present.  
**Cast:** Kabir and Kiran; Deepa is not assumed to be present.  
**Mainline role:** Give Kabir's model-town arc a mainline step while letting Kiran offer questions rather than taking ownership of the child's project. The model should reveal Kabir's own priorities, not become a miniature version of the adults' shared-space discussion.

Kabir has arranged cardboard pieces across the floor. A folded rectangle is a road. A small paper bus keeps getting stuck beside a tree made from green card. Two buildings sit close together at the far end, forcing the road into a sharp turn. A strip of tape holds one corner of the model together; pencil marks show where Kabir has already moved things.

He pushes the bus along the road. Its front edge catches against the tree. He tries again with a sharper turn, but one wheel slips off the cardboard.

**KABIR:** This is the road. The bus comes here. It has to turn.

Kiran is nearby, finishing a short note on his phone. He looks over.

**KIRAN:** Where is it trying to go?

Kabir points to the two buildings. The road reaches one, but the turn towards the other is too narrow. If he widens it, the tree and the open patch beside it will have to move.

Kiran crouches beside the model without touching it.

**KIRAN:** What do you want the road to do?

**KABIR:** Let the bus turn. And people should still be able to walk there.

**KIRAN:** Does the bus need the whole width, or is the turn itself the problem?

Kabir moves the tree. The bus gets through, but the open patch becomes smaller. He moves the tree back and changes the bend instead. The bus still catches.

I ask whether he wants Kiran to help draw the road.

**KABIR:** I can draw it. I want to know if it makes sense.

Kiran says he can ask questions, but Kabir is building the town and gets to decide what belongs in it. He asks whether the bus is meant to represent a large vehicle or an ordinary bus.

**KABIR:** A normal bus. Not a giant one.

**KIRAN:** Then test it with the bus you have. Don't make the road wide enough for something you haven't put in the model.

Kabir checks the narrowest point with a ruler, compares it with the paper bus and shifts the bend a little. The bus passes more easily, but the road now takes space from the open patch.

**KABIR:** It works for the bus, but I don't like the whole thing now.

He restores the tree and tries a smaller adjustment. Then he folds a simple paper figure and places it beside the road. The bus can turn, but the figure has to stand at the edge.

**KABIR:** The bus can turn now. But the person has to stand here.

Kiran asks whether the figure is waiting or walking. Kabir says it is walking to one of the buildings. He moves it to the open patch and tries the bus again. This time the figure can step aside without standing in the road.

Kabir adjusts the bend once more. The bus passes, and the figure has room to move.

**KABIR:** It works now. I might change it again later.

Kiran looks at the route without touching it.

**KIRAN:** Sari. That's a useful version. Not a final answer. A version you can test.

I ask Kabir to explain the route without pointing at the model. He gets stuck once, then describes the turn and why the open patch matters. He decides to add one small label for the road rather than naming every building.

**CANDY:** I can see where the bus is going now. The turn makes more sense.

Kabir smiles, but does not treat that as a reason to stop. He says he may look at it again tomorrow. I tell him he can change it if he thinks of something better.

He asks whether I think the town needs a bigger bus stop. I say I have not seen enough of his model—or the real stop—to know. Kabir admits he has not decided where the bus should stop either.

**KIRAN:** A model can show you a question. It can't prove what a real road will be like.

Kabir looks at the open patch. Sometimes he imagines people waiting there; sometimes he uses it as room for the bus to stop without blocking the road. Other times he leaves it empty so he can move the pieces around.

He takes a blank piece of card and lays it beside the road. He moves the bus towards it, then places the paper figure where someone might wait. The figure ends up inside the bus's turning space. He shifts the card closer to one building; the bus can stop there, but the road becomes narrow again. He leaves the card blank.

**KABIR:** I know where the bus can go. I don't know where people should stand before it comes.

Kiran does not answer for him. He asks whether everyone needs to wait in the same place. Kabir shakes his head, then moves the figure back to the open patch. The question is still there, but he has made it smaller: the stop and the waiting space do not have to be the same thing.

**KIRAN:** Does it need a name before you know what it's for?

Kabir shakes his head. If he labels it *bus stop*, he will feel he has to make it look like one. If he calls it a *park*, he will have to fill it with something. He likes that the patch can stay open.

I ask whether leaving it blank makes the model look unfinished.

Kabir studies it.

**KABIR:** The road is unfinished because the bus still catches sometimes. The empty place is blank on purpose. That's different.

Kiran smiles. He says a drawing can show an empty space without explaining it away. It may be undecided, or it may be left open deliberately; the person making it should know which.

Kabir places the paper figure at the edge of the patch and moves the bus along the road. The figure can cross without standing in front of it. He tries the movement from the other side too.

**KABIR:** It can wait here. But it doesn't have to wait here every time.

He takes a spare cardboard building and holds it above the model, considering where it might go. It could change the road again, so he leaves it beside the town instead of gluing it down.

Kiran checks the time and returns to his work. Before leaving, he tells Kabir that someone else can understand what he is testing now. He does not call it finished or offer to redraw it.

When Kiran has gone, Kabir holds the bus above the road and checks the turn from another angle. The model remains his. He has found a version he can explain, while keeping enough loose pieces to change his mind.

**Continuity and consequence:** Preserve the selected response as a light callback to Kabir's model-building, not as a score or adult approval. Kabir's choices remain his. Kiran can offer questions during this scheduled Wednesday-evening visit, but do not make him the model's designer or use this scene to claim that a cardboard layout validates a real-world path.


## C2-62 — The house after the last light

**Provisional window:** Wednesday 24 June, night, after Candy returns from the Shetty home.  
**Location:** Grandparents' home, kitchen and veranda.  
**Cast:** Candy, Srinivasa (Ajja), Saraswathi (Ajji).  
**Mainline role:** Give the longer stay a quiet family midpoint. Candy is not expected to report on the day, entertain the grandparents or become useful in the household. The scene shows that their routines continue with or without him, and that being welcome does not require constant participation.

The house has settled by the time I come in. The kitchen light is still on. I put my keys on the small shelf and go in for water.

Ajji is wiping the counter. The vessels are on the rack, and tomorrow's food is covered. She looks up.

**AJJI:** You're back. Did you eat something there?

I say I did. She checks that I am filling the bottle rather than looking for another meal, then moves aside so I can reach the tap. A steel plate is drying near the window. She turns it once, decides it can stay and switches off the smaller light.

**AJJI:** Keep the bottle away from the edge. Somebody will knock it down.

I move it towards the centre. She nods, satisfied, and carries the cloth to the sink. It is the sort of correction that belongs to a house where people have stopped treating every small thing as a conversation.

Ajja is on the veranda with the newspaper folded beside him. His glasses are off. He is cleaning one lens with the corner of his handkerchief.

**AJJA:** You went to the Shetty house?

I tell him I went to see Kabir's model. The bus can make the turn past the tree now, and Kabir is still deciding what to do with the open patch.

Ajja smiles.

**AJJA:** He'll change it again tomorrow. That's how he finds out what works.

He does not ask me to describe every part. He has understood enough, and the model belongs to Kabir. Ajja puts his glasses back on and returns to the page.

I sit in the other chair. The veranda is cooler now. A gate closes somewhere down the lane; a scooter passes and fades towards the main road.

Ajja asks whether I am getting used to the house. I say mostly, though I still look for things in the places I remember from earlier visits.

**AJJA:** We have moved a few things. Your grandmother says it makes the house easier to use. I say she gets bored of seeing the same arrangement.

From the kitchen, Ajji answers without looking up.

**AJJI:** You can find your newspaper because I leave it where you put it. That is not the same thing.

Ajja glances towards the doorway.

**AJJA:** The house has its own arguments. You don't have to join all of them.

I laugh. Ajji comes out with a small bowl of fruit and puts it on the table. There are only a few pieces left from the afternoon. I take one. Ajja takes another, then asks whether she has kept some for herself.

**AJJI:** I have. You don't have to inspect the bowl.

She sits for a moment. The kitchen is finished for the night; she has chosen to rest rather than being summoned by us.

I look towards the room where my bag is still open. Some clothes are in the drawer now. The charger is on the bedside table, but the book is still inside the bag.

**CANDY:** Did you expect me to settle in faster?

Ajji asks what I mean. I tell them that they cleared the drawer and made space for me. I know they wanted me to stay, but I sometimes wait for somebody to tell me what we are doing next. I do not want them to feel they have to rearrange every evening because I am here.

Ajja folds the newspaper.

**AJJA:** We asked you to come because we wanted you here. Not because we needed you to fill a space.

He says the house has been running for years. Ajji knows what she wants to finish before dinner; he knows when he wants to read or go out. Their routines do not need to change just because I am staying longer.

**AJJA:** A short visit makes everyone plan. A longer stay gives us time to stop planning so much.

Ajji says the drawer is there because it is useful to have somewhere for my things. It is not an instruction to unpack everything.

**AJJI:** Leave the book in the bag if you like. It will still be there tomorrow.

I tell them I thought a longer stay might make me feel less like a visitor. Instead, I sometimes feel as though I am waiting for the house to tell me where I belong.

Ajja looks at me for a moment before answering.

**AJJA:** You can have your own day while we have ours. That is part of living in the same house.

Ajji says she likes having me at the table, but she does not want to cook a special meal every evening or guess what I might want. She would rather make the food they usually eat and let me join them. If I want something different, I can say so.

**AJJI:** If you want to help, you can. If you don't, sit and eat. I am not keeping a score.

I smile. I tell her I was not expecting one.

**AJJI:** Good. I would lose the paper before the week was over.

Ajja laughs. He says she would remember every item without writing it down and deny that she had been keeping track. Ajji tells him he has used that joke for years. He says it remains accurate.

The conversation drifts. Ajja asks whether the walk with him would still interest me if I did not feel obliged to go. I say yes, when I feel like it. He nods.

**AJJA:** Then come when you want. If you don't, I'll still go. A routine should be pleasant, not something another person has to maintain for you.

Ajji gathers the empty bowl. She asks whether I have enough water for the night. I lift the bottle. She nods and goes upstairs.

Ajja folds the newspaper and leaves the last page for tomorrow. He does not need to finish it tonight. When he gets up, he takes his glasses with him and tells me goodnight without asking what I plan to do next.

I return to my room. The bag is still open on the chair. I take the book out and put it in the drawer. The rest can stay where it is.

Ajji's voice comes from the stairwell before I sit down again.

**AJJI:** You used to bring a book every time you came here.

I look towards the doorway.

**CANDY:** I don't remember finishing any of them.

**AJJI:** You didn't. You would keep it in your bag until the last evening, then suddenly read half of it.

Ajja pauses on his way down the hall.

**AJJA:** And you used to tell me the ending afterwards, whether I had asked or not.

**CANDY:** I thought you weren't listening.

**AJJA:** I was listening. I just didn't always understand why you were telling me the ending before I knew the beginning.

Ajji laughs from the stairs. I remember taking the book out of the bag and putting it in the drawer beside the folded clothes. I look at it there now. I had not remembered that habit until she mentioned it. Maybe I liked knowing it was there, something familiar I could take out when the visit was nearly over. This time I have put it away on the first night I felt like reading it. That does not make the stay permanent, and it does not mean I have to decide how long I belong here. It is only a book in a drawer, where I can find it tomorrow.

The laptop is still in its sleeve. I take it out and set it on the desk, more out of habit than a plan. A science video I saved earlier is paused halfway through an explanation of gravity assists. I rewind a few seconds because I missed the diagram while reading the captions. The presenter explains how a spacecraft can change its path by passing a planet, using the planet's motion rather than carrying all the fuel it would otherwise need.

I watch the diagram again. Then I let the video continue. One section leads into another, and for a while I stop noticing the quiet outside my door. I am not looking anything up for the square or trying to turn the evening into something useful. I just want to understand how the manoeuvre works.

Ajja passes the open doorway on his way to his room. He pauses when he hears the audio.

**AJJA:** Is that one of those explanations that takes an hour to reach the point?

**CANDY:** It has already taken forty minutes to get here.

He looks at the moving diagram for a moment.

**AJJA:** Then it must be important.

I tell him it is about how spacecraft use a planet's movement to change direction. He nods, then looks back at the diagram.

**AJJA:** So the planet pulls it towards itself?

I say yes, but the spacecraft does not simply fall into it. It passes at a distance, and the planet's gravity bends its path. Because the planet is moving too, the spacecraft can leave with a different speed and direction compared with where it started.

Ajja studies the coloured line on the screen. He asks whether the spacecraft has to aim at the planet exactly. I explain that the path has to be planned very carefully; getting the distance and angle wrong would change the result. The diagram makes it look like a neat curve, but the actual calculation is much more complicated.

**AJJA:** It borrows the movement without taking the planet anywhere.

I laugh and say that is one way to put it. The planet barely notices, while the spacecraft gets a different route. He repeats the phrase under his breath, as if testing whether it makes sense, then looks at the time.

**AJJA:** All right. Don't let me interrupt the planet. I'll ask you tomorrow if I remember what I wanted to ask.

He continues down the hall. I watch until the next natural break, then save the video and close the laptop. The time is later than I expected. I put the phone face down and leave the next section for another night.

It is a small change, but it is mine. Nobody has asked me to unpack everything, join every routine or prove that I am settling in. I can come home, get water, sit with them for a while, spend an hour following something that interests me and go upstairs when I am ready. The house has made room for me without making itself revolve around me.

**Continuity:** This is a mainline family scene after the Shetty-home visit. It does not require Candy to have completed any optional neighbour arc. The laptop/video beat reflects Candy's established interest in science and his tendency to get absorbed in long explanations; it is not a new activity system, sleep mechanic, household chore, recurring duty, new schedule or relationship-stat gate. Ajja and Ajji retain their own routines and do not become dependent on Candy's attendance.

## C2-22 — A notice for someone arriving late

**Provisional window:** Thursday 25 June, afternoon.  
**Location:** Existing noticeboard near the town square.  
**Cast:** Isha only if Candy has already met her and she is present to check the draft; otherwise Candy reads it alone.  
**Mainline role:** Test whether someone who missed every earlier discussion can understand the current state without being given a false contact route or a history lesson. Integrate Devika's wording boundary as a written note, not an unscheduled appearance.

A draft notice is pinned to the existing board at eye level. It has a large heading, a simple diagram and three short lines.

*Shared square — proposed temporary layout trial (Saturday 27 June).*

- The bench may be moved during the planned trial.
- The trial will test whether the marked walking route stays clear.
- No permanent arrangement has been decided.

A short wording note from Devika is clipped beneath the draft. It says the wording was sent for checking while the layout is still easy to change, and contains two versions of one sentence.

*Residents will keep the square clear and make sure the shared area is maintained.*

*During the trial, please keep the marked walking route clear. People may pause beside the bench when doing so does not block the route. The residents have not yet agreed a contact route for maintenance concerns. No resident is expected to carry out repairs.*

**C2-43 wording callback — use exactly one path if Candy attended C2-43; otherwise omit this block:**
- **If Candy asked to keep the exception visible:** The note carries the unavailability sentence in the main text, not in a footnote. I recognise the point we discussed: someone who cannot attend a future voluntary arrangement should not have to ask permission to be treated as unavailable.
- **If Candy asked to separate the current trial from future maintenance:** A short line states that the temporary layout is being reviewed separately from any future maintenance agreement. There is no rota and no repair duty hidden inside the notice.
- **If Candy asked to keep the document short:** The note is shorter, but the sentence saying that no resident is expected to carry out repairs remains. Devika has removed repetition without removing the boundary.
- **If Candy asked about a task-based arrangement:** A small note says that task-based help could be discussed only if residents later choose to organise voluntary help. It is not part of the current trial and does not assign anyone a task.

If Candy missed C2-43, do not imply that he discussed the wording with Devika. The note remains understandable on its own and gives the page enough context to stand without that conversation.

**Isha-present route — use only if Candy has met Isha and she is actually present at the noticeboard:**

The first sentence sounds reasonable until I try to explain what it asks me to do. Does it mean not leaving things in the walking route? Does it mean every household has to take a turn? Does it mean someone who notices a loose paving stone is expected to repair it?

Isha reads Devika's note aloud: the person who wrote a sentence may mean one thing, while the person arriving late can read three others into it. The notice should not turn a small request into an open-ended duty. It should explain what people can do, where a concern goes if a channel has been agreed, and what nobody has promised to do.

**ISHA:** I can make the page clearer. I can't make the residents responsible for something they never agreed to.

She turns the notice towards me.

**ISHA:** Read it as if you have never heard anyone talk about the square.

I understand that a temporary trial is being planned. I do not know where the marked route begins, who decided to move the bench, or how long the trial will last. I also do not know where I should take a concern if I have one.

Isha watches me scan the page.

**ISHA:** That's useful. The people who wrote it know the background. The person arriving late doesn't.

She points to the diagram. It shows the bench and the route, but the arrow is small. The word *trial* is large enough to notice, though the review date is missing. She has left a blank line where a contact method might go, but the residents have not agreed who, if anyone, should receive comments.

The note from Devika makes another problem visible. A sentence can look friendly and still assign work. The notice must not imply that every resident has accepted a maintenance rota, or that reporting a concern means following it until it is fixed.

Isha asks what I notice first when I stand a few steps back. The heading is easy to read. The diagram is not. The small print is crowded at the bottom, where the review date and contact line are supposed to go.

**ISHA:** I keep looking at it from here, where I know what it says. I need to see it from where somebody actually reads it.

She takes a few steps back along the path and holds the page at about eye level. From there, the diagram loses detail. The route line is too thin, and the words beneath the heading look like one block.

She explains that visual communication is not only making a page attractive. The reader needs to see what is temporary, what the route is and what remains undecided. A large heading can make a draft look official; a decorative border can make unfinished information feel settled.

**ISHA:** If I make it look too final, people may think the decision is final. The design can accidentally say something the words don't.

She asks what I notice first from the path. The heading is clear, but the route line is too thin and the contact box is empty.

**CANDY:** The diagram should show where the bench is during the trial. And if there isn't a contact route yet, the page should say that instead of leaving a blank box.

**ISHA:** Two real edits. I can make the route clearer. I can't invent the person who receives comments.

She thickens the route line, moves *temporary* closer to the heading and removes the empty contact box. In its place, she writes that residents are still deciding how comments can be received. She also replaces the broad maintenance sentence with the narrower request to keep the walking route clear; Devika's note remains beside the draft so nobody mistakes a report for a repair promise.

Isha prints the revised page in two sizes and pins the larger one to the board. From the path, the heading and temporary status are clear, but the route line fades where it crosses the bench. She thickens that section and moves its label to the side. The smaller version takes less room, but its route and status are harder to distinguish.

**ISHA:** The page doesn't have to look elegant from here. It has to make sense to the person who sees it for five seconds.

She chooses the larger version for the trial notice and keeps the smaller one in her folder as a reference. The choice is based on reading distance, not on which page looks more finished on the table.

I ask whether she is happy with it now.

**ISHA:** I'm happier with the reading order. The content still has questions. That's not a design failure.

She could polish the page for another hour, but that would only make the wrong information harder to change. She leaves the review date awaiting confirmation and keeps the comment process honest rather than filling the space with a name or number that nobody has agreed to provide.

She leaves the revised draft for the residents to review. She does not present it as a final notice or claim the contact method has been settled. Devika can check the wording later; the residents still own the decision about how they want to receive comments.

**ISHA:** The page should help someone understand where things stand. It doesn't have to pretend every question has an answer.

The person arriving late has not been asked to catch up on every conversation. They can understand that a temporary layout is planned for testing, what the proposed change is, and which details are still awaiting a decision.

**CANDY-ONLY FALLBACK — use only if Isha is unknown or not present; skip the Isha-present route above:**

The draft is pinned at eye level. I read the heading first: *Shared square — proposed temporary layout trial (Saturday 27 June).* The three points explain that the bench may be moved during the planned trial, the trial will test whether the marked walking route stays clear, and no permanent arrangement has been decided.

The diagram is small, but it gives me enough to understand which part of the square is being discussed. A line beneath it says that residents are still deciding how comments can be received. There is no name or number. The notice does not pretend that a contact route exists when one has not been agreed.

I read the wording about maintenance. It asks people to keep the walking route clear, but it does not say that every household has accepted a rota or that someone who notices a problem must repair it. The distinction matters. A person can understand what is being tried without being handed a responsibility that was never discussed.

I step back towards the path and look at the page from the distance where someone might notice it while passing. The heading is clear. The smaller details take longer, but the temporary status is visible before the rest. It is not a complete record of the conversations that led here, and it does not need to be. It tells someone arriving late what is planned and what remains undecided.

I leave the notice where it is. I do not know who prepared the draft, and I have not been asked to explain it to anyone else. I can read it, understand the limits of the trial and continue with my day.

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

I ask whether he still wants to have everyone over again.

**ROHAN:** I do. I just don't want to spend the whole evening checking whether everyone is having fun.

He puts the phone down and leans back.

**C2-58 callback — display exactly one line when its matching memory exists; otherwise omit this block. These are updates to Rohan's invitation, not evidence that the group has met again:**
- `r2-invite-one-game`: **ROHAN:** I kept the invitation to one game. It feels less like I'm trying to plan everybody's evening.
- `r2-invite-delegate`: **ROHAN:** I left room for someone else to choose the next game. I don't have to decide every round.
- `r2-invite-open-time`: **ROHAN:** I removed the schedule. People can decide when they're ready to leave.
- `r2-invite-unsent`: **ROHAN:** I left the message unsent. I still want to see them; I just don't need to force a plan tonight.

If Candy missed C2-58, omit the callback entirely and let Rohan describe the earlier group night as below.

**ROHAN:** I had a list of games, a time for each one, a backup in case somebody didn't like the first one. I even thought about snacks. Then two people arrived late, one person wanted to leave early, and I started trying to rearrange everything while we were supposed to be playing.

He says the people were fine. He enjoyed seeing them. What wore him out was monitoring every pause: whether someone was bored, whether the next round was ready, whether the evening was still going according to plan. By the time everyone left, he had barely played.

**ROHAN:** I want people to feel welcome. I don't want to manage their evening.

The controller rests beside him. I nod towards it.

**CANDY:** Then let's play one round. No event. No schedule.

Rohan laughs.

**ROHAN:** One round I can manage.

He scrolls past the complicated game he had picked for the group and chooses one with short rounds and simple controls. He demonstrates the basic movement once, then hands me the second controller.

The first round starts before he has finished explaining a button. I press the wrong one and walk straight into an obstacle.

**ROHAN:** That's one way to test the wall.

**CANDY:** I was checking whether it was solid.

**ROHAN:** Very thorough.

He shows me the control again and lets me try without hovering. The next round goes better. We still lose, but I understand the game. Rohan waits until I ask before explaining a shortcut.

**ROHAN:** I like games where people can talk while they're playing. Competition's fine. I just don't want anyone feeling like they're being trained for an exam.

He admits that, in trying to make a group comfortable, he keeps choosing games he does not particularly want to play.

**CANDY:** Do you still want to have everyone over again?

**ROHAN:** Yes. I liked having them here. I just want to play too.

He would rather send one straightforward invitation and let people decide. Someone arriving late can join the next round; someone leaving early does not mean the evening has failed. He says it as a practical adjustment, not a grand new rule.

The next round is close. Rohan wins by a small margin.

**ROHAN:** I could say I let you get comfortable first.

**CANDY:** You could.

**ROHAN:** But I won't. It was close.

For the next game he chooses a short co-operative level. One character holds a switch while the other crosses a moving platform. He explains the timing once and leaves the controller in my hands. I press too early; the platform moves before his character reaches it, and both of us fall.

He waits for the level to restart instead of taking over.

**CANDY:** I thought the switch was the important part.

**ROHAN:** It is. Just not before I get there.

The second attempt works. I hold the switch until he signals, then cross after him. Rohan gives a small, satisfied nod.

**ROHAN:** That's better. I think I forget this when there are more people. I start watching everybody instead of playing with them.

He gets more water. The game sits paused while I look through the menu. There are several titles I have never tried, but neither of us turns the moment into a plan for the next visit.

Before I leave, he notices a slower game lower down the menu. He has kept it out of the group list because it takes longer to learn and is not ideal for people dropping in.

**ROHAN:** Maybe I'll play that when I don't have to explain it to anyone.

He opens it. The title music is quiet beneath the fan. I stay for a few minutes, asking one question about the opening scene. He gives me the short version and returns to playing. The silence between questions is comfortable.

A character on the screen reaches a fork in a narrow path. Rohan pauses, then takes the longer route, away from the marker that points towards the next objective. The path leads past an abandoned station and a row of houses with their lights still on.

**CANDY:** Is there anything there?

**ROHAN:** Not much. That's why I like it.

He moves slowly through the area, looking at the details instead of following the marker. A radio plays somewhere behind one of the houses. The sound fades when he moves farther down the road.

**ROHAN:** The game doesn't tell you to come here. You can finish it without seeing this part. I like finding places that are there just because somebody made them.

He says he does not always have the patience for a long game, but this one lets him stop whenever he wants. He can play for twenty minutes, leave it alone for a few days and return without feeling that he has fallen behind. The story will still be there.

**CANDY:** So you don't need to finish it every time you open it.

**ROHAN:** Exactly. Sometimes I just want to see what's around the next corner.

He lets the character stand beside the station for a moment, then returns to the path. There is no achievement notification and no reward for taking the longer route. Rohan seems perfectly happy with that.

After a while, he asks whether I play much myself. I tell him I used to spend years on one mobile game. I stopped recently, partly because it had become something I opened out of habit even on days when I wasn't enjoying it.

**ROHAN:** Do you miss it?

I think about that. I miss knowing exactly what I was doing when I opened it. I don't miss feeling that I had to keep playing just because I had played for so long.

**CANDY:** Maybe I miss the routine more than the game.

Rohan nods. He has games he keeps installed because he likes the idea of returning to them, though sometimes he spends longer browsing than playing. He asks whether I prefer mobile or a controller; I say it depends, though I am more used to playing on a phone. He hands me the controller so I can move through the menu at my own pace.

We look through a few titles. I tell him I judge a game by whether I want to return after the first session, not by how many hours I have already spent on it. He says that is probably a better test. Neither of us tries to find a replacement for the game I stopped playing; the conversation is enough for now.

When I stand, he pauses the game.

**ROHAN:** Thanks for not making me plan another plan.

**CANDY:** It was one round.

**ROHAN:** Exactly. One round was enough.

He unpauses after I reach the doorway. The second controller is still charged.

**ROHAN:** It's here if you feel like another round some other time.

**Continuity and consequence:** Accepting the game creates a small shared-activity memory, but this scene's narrative progression does not depend on Candy becoming a regular player. The matching C2-58 callback is conditional and one-shot; if C2-58 was missed, no invitation outcome is invented. Do not turn this into a scheduled weekly event, make Rohan a permanent host or require Candy to manage the group. Tara and Isha are not present in this Thursday-evening encounter; their rehearsal/catch-up material remains in its separate schedule-valid scenes.

## C2-36 — The day before the trial

**Provisional window:** Friday 26 June, afternoon.  
**Location:** Town square.  
**Cast:** Candy; one unnamed passer-by appears briefly; no named resident is required.  
**Mainline role:** Let Candy approach the trial as an ordinary user, not as an organiser or assigned observer. Bring the different kinds of information together without making him responsible for the result.

The square looks almost unchanged. The bench is still where it was earlier in the week. The noticeboard has a cleaner sheet, but the old pinholes remain around its edges. A temporary mark sits beside the bench, faint enough that someone could miss it if they were not looking.

I stop near the entrance and read the notice. It says the layout will be tried tomorrow, not finalised. The walking route should remain clear. The bench may be adjusted. The review date is still waiting to be confirmed.

The page is easier to read than the first version. I can understand what is happening without knowing every conversation that led to it. I still do not know what the residents will decide afterwards, and the notice does not pretend otherwise.

A person comes through from the lane with a folded shopping bag. They stop at the board and read the heading, then look towards the bench.

**PASSER-BY:** Are they moving that tomorrow?

I say the residents are trying a temporary arrangement tomorrow. The note says the bench may be adjusted, but it does not say that a permanent change has been decided. I do not know who will be here tomorrow or exactly what they will try.

The person looks at the seat again. They say they sometimes wait there for someone after work. The shade is useful at that hour, but they have also had to move their bag when people come through behind them. They are not asking me to take a message or promise that the bench will stay. They only want to know whether the notice means the seat is no longer for ordinary use.

I read the line again. It says the route should remain clear; it does not say that people cannot sit or pause. I tell them that is how I understand it. The person nods, folds the shopping bag more tightly and continues towards the market lane.

I could try to explain what the residents should do with that comment, but I don't know enough to do that. The notice describes tomorrow's temporary trial, not every answer someone might want; the person's question can remain a question.

I walk through the space as I normally would. The path is clear. From the entrance, the notice is easy to see. From the green-path side, I have to turn slightly to read it. I stop beside the bench, then walk around it with enough distance to avoid brushing the edge.

I sit for a moment. The shade is comfortable. From the seat, I can see the lane and the entrance. When I stand, the route looks narrower than it did while I was sitting. I try the approach from the other side. It is not difficult, but I notice that I naturally move closer to the tree.

I shift my bag from the side of the bench to my lap before standing again. It is a small movement, but it changes how much room I take up while getting to my feet. If someone had been coming through at that moment, they might have waited half a second or chosen the other side. Neither response would mean the seat was in the wrong place. It would mean two ordinary uses had met at the same point.

I sit again, this time leaving the bag beside my feet rather than across the bench. The route looks a little different. I can still reach it comfortably, and there is more space for someone approaching from the entrance. I do not know whether that is how another person would sit, or whether they would carry something larger. I only know that my own position changed the space around the seat.

For the first time, I understand why an empty drawing cannot settle this. It can show where the bench stands, but not how a person gets up with a bag or how the route feels to someone passing. Ananya's drawings made the trade-off visible; sitting and standing here lets me test it from inside.

I look at the temporary mark beside the bench. It is only a reference. It does not mean that every movement away from it is a mistake. Someone may need to shift the bench slightly to make room for a bag or to sit in a different patch of shade. The useful question is whether the route remains clear and whether the place still works for the people using it.

I walk towards the green path and look back once. The square remains somewhere to sit, wait, cross or pause. If I pass while the bench is occupied, I may notice whether the route still feels comfortable; another hour may change the shade. Tomorrow is not a launch or vote, just an ordinary day that may reveal something nobody thought to ask. I can leave the question open without deciding what counts as success.

**Continuity and consequence:** This is a Candy-only preparation beat. It must not set attendance, observation or volunteer flags. The selected intention is a light callback, not a task tracker. The Saturday trial proceeds whether Candy attends or not.

---

## C2-21 — The work that cannot be promised

**Provisional window:** Friday 26 June, evening.  
**Location:** Shetty home, where Kiran is scheduled to be available.  
**Cast:** Kiran; Devika's written wording note may be present, but Devika is not physically in the scene.  
**Mainline role:** Apply Kiran's earlier professional boundary to one specific report. This is a practical follow-through, not another introductory explanation of inspection and maintenance.

**First-meeting recovery:** If Candy has not met Kiran because C2-44 and C2-20 were both missed, he introduces himself before discussing the photograph: **KIRAN:** I'm Kiran Shetty. I live here with my family. I don't think we've properly met. Set the existing `met-kiran-shetty` flag and first-meeting memory. Do not repeat the introduction if Candy already knows him.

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

The person who noticed it has already done the useful part: identified the location and sent a picture. There is no need to step on the stone repeatedly, lift it or test it.

A message appears beneath the photograph. The sender asks whether Kiran can come and fix it when he has time.

Kiran takes a moment before replying.

**KIRAN:** This is where a friendly answer can become a promise.

He says he can help make the report clear, but he cannot accept a repair from a photograph or let the sender tell others that the paving has been inspected. He writes down the location, the visible uneven edge and when it was noticed. He leaves the cause blank.

**CANDY:** Should the report ask someone to inspect it?

**KIRAN:** It can ask for an assessment. It shouldn't say that I've accepted the work.

He adds a request for whoever is responsible for the square to decide what assessment is appropriate. If a temporary warning is needed, they can arrange one for that exact spot. Kiran does not put up a barrier or label the whole path unsafe.

The sender replies that they understand the distinction. No repair or inspection has been agreed.

I ask whether Kiran is worried the sender will take it personally.

**KIRAN:** They may be disappointed. That's different from being wronged. I'd rather explain the limit now than let them rely on a promise I didn't make.

He puts the phone face down and returns to the rolled drawing.

**CANDY:** Does it get tiring, having to explain that?

**KIRAN:** Sometimes. But I don't want to become the person everyone waits for before they can report something. They can tell the right person and carry on with their day.

He has experience with building work, but that does not make him the inspector for every shared place in town. If he accepts a task, he wants to know exactly what it includes and who has agreed to it. He does not ask me to check the square or follow up on the report. The concern has been described and passed on; it has not become a repair, a safety certificate or a maintenance rota.

He tells me about a small consultancy job where a drawing showed enough clearance for a doorway, but the first visit revealed that people carrying equipment had to turn awkwardly around a cabinet. The measurements were not wrong. They simply had not answered the question about how the room would be used.

**KIRAN:** We changed the layout after seeing the route in person. Nobody had made a mistake. We had only been looking at one part of the problem.

**CANDY:** So you have to know what the picture can answer before you decide what it means.

**KIRAN:** Yes. And sometimes the honest answer is that it gives us the next question, not the conclusion.

I ask whether he ever misses the days when he could simply fix something without explaining the limits first.

He smiles.

**KIRAN:** I still fix things when they're mine to fix. At home, if a hinge is loose, I don't need a committee. But a shared place is different. The person who notices a problem, the person who assesses it and the person who pays for a repair may not be the same person.

He gathers the rolled drawing and puts it beside his work bag. The evening is moving on, and he has no reason to turn one photograph into an entire work session. He has described what is visible, refused to invent a cause and left the next decision with the people who have authority to make it.

**CANDY:** So the useful answer is sometimes just the accurate one.

**KIRAN:** That's usually where the useful answer starts.

The phone stays face down. The report has not vanished, but it has stopped being an undefined favour waiting for Kiran to accept it. He returns to his drawing, and I leave him to finish the work that is actually his.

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

I explain that the residents are trying a temporary arrangement. The first day has not produced a final answer. The path looked clear while the bench was empty; once someone sat down, a person carrying a bag had to slow and wait for the seated person to move their bag.

Tara looks towards the path.

**TARA:** So it worked, but not in exactly the same way for everyone.

I say that is about right.

She watches someone cross the square, then looks back at me.

**TARA:** That's a useful difference. If you only ask whether people got through, the answer is yes. If you ask whether they had to change what they were doing, you get a little more information.

She tells me the group had a similar moment during rehearsal. They tried a transition that sounded fine when one person played it alone, then felt crowded when everyone joined in. Nobody had made a mistake. The arrangement simply needed another look.

**TARA:** You only find that out when people actually use it.

I ask whether the rehearsal went badly.

**TARA:** No. It went fine. That's why it was annoying. It was almost right, which means you can spend ages changing tiny things that nobody else notices.

She says one part of the arrangement keeps pulling her attention. When she plays it alone, the transition feels smooth. When the group comes in, she has to choose between holding her part steady and listening for the others. She remembers the two short versions she recorded earlier in the week.

**C2-48 callback — use exactly one path:**
- **If Candy saw C2-48:** Tara says she brought both versions to rehearsal as planned.
- **If Candy missed C2-48:** Tara gives a brief recap: she had been deciding whether to send a preview or wait until the group could hear the transition together.

The group listened to both versions in context. They did not vote on which recording sounded better. They tried the longer pause first, with the previous phrase ending softly. The next entrance came in late enough that the room seemed to go quiet around it. Then they tried the shorter version. It carried the movement forward, but Tara's entrance arrived almost on top of the sound that was supposed to lead into it.

One player suggested keeping Tara's opening and changing only the transition. Tara says she disliked the suggestion for about thirty seconds. She had spent the most time on the longer version, and part of her wanted the group to recognise that effort by choosing it. But they tried the suggestion anyway. One person let the last note ring a little longer; another waited for it to fade before beginning the next phrase. The transition felt less like a gap that needed filling and more like a moment when everyone had to listen.

It was not perfect. When they played the full section with more energy, the shorter entrance still worked better. When they played it softly, the longer space gave the next phrase room to arrive. Tara had been trying to choose one recording as if the piece would sound the same every time. The group had shown her that the transition changed with the way they played the rest of it.

**TARA:** It was irritating how much better the middle sounded when somebody else touched it.

She smiles. She is pleased with the result, though letting the group change her work was not easy. The opening still carries the shape she wanted; the revised transition gives everyone room to listen.

She says there was another part of the rehearsal she had not expected to enjoy. Once they stopped comparing the recordings and played the whole section, she could hear details that had been invisible when she listened alone. One person left a little more space before the next phrase. Another held the final note longer than she had in her recording. Neither change was written into her version, but both helped the transition feel like one shared movement instead of two pieces joined together.

**TARA:** I used to think I had to know exactly what I wanted before I brought something to the group. Otherwise I was wasting their time.

She still wants to arrive with an idea clear enough for people to try. She does not want the rehearsal to become a room where everyone guesses what she means. But she is beginning to see that a first version can be specific without being complete. It gives the others something real to respond to; their suggestions can change its shape without erasing the work that came before.

I ask whether it is difficult to hear a part she wrote played differently from the way she imagined it.

**TARA:** Sometimes. Especially when I know exactly where I wanted the sound to land. But then somebody plays it another way and I hear a possibility I didn't make room for.

She turns the folded sheet over and looks at the pencil marks on the back. They are not corrections so much as reminders: listen to the entrance, leave room after the phrase, don't rush the next part. She wants to bring those reminders to the next rehearsal, but not as instructions for everyone else. They are things she wants to pay attention to herself.

**TARA:** I wanted the whole thing to be mine because I'd spent time on it. But the group has to play it, not just listen to me explain it.

I tell her that keeping the part that works and changing the part that doesn't is still a decision she helped make. She nods. She does not have to defend every note to prove she contributed something.

**TARA:** I can keep adjusting it forever if I don't stop myself. But I don't have to decide alone, either.

Tara says the first run was useful, even though it was not perfect. One moment stood out: when the bench was occupied, the walking route narrowed enough that someone had to adjust their path. She does not call the whole trial a success or failure. One moment can show where the next observation should happen without proving that the entire arrangement is wrong.

**CANDY:** Would you move the bench back straight away?

**TARA:** Not from one moment. I'd want to know whether it happened again, and whether it changed at another hour. A first rehearsal wouldn't make me rewrite the whole arrangement.

She says her group can keep the current version for one more full rehearsal and listen for the same problem in context. If it happens again, they can compare the two attempts. If it does not, they will still have learned something about the arrangement.

Tara checks that the rehearsal note is saved, then puts her phone away without replaying the recording. The group has already chosen a version to work with; she will listen at the next rehearsal before deciding whether anything needs changing.

The residents' observation is still one observation. Tara's rehearsal decision is one current version, not a permanent answer. Both can be useful without becoming a verdict.

**Continuity and consequence:** Tara's rehearsal decision belongs to her and her group. The scene must not make her responsible for the square or imply that her music-group members attended the trial. The selected response can be recalled in a later rehearsal conversation, but no permanent rehearsal version or neighbourhood decision is locked by Candy's advice.

---

## C2-28 — Two hours, two different squares

**Provisional window:** Sunday 28 June, with two independent segments: morning on the green path, then afternoon at the town square if the player visits.  
**Location:** Green path in the morning; town square in the afternoon.  
**Cast:** Meera may be present on the green path if her first-meeting recovery or prior introduction makes her available. In the afternoon, Candy observes independently; an unnamed local user already in the square may ask for his view and pass it on as one observation, not a decision or formal contact route.  
**Mainline role:** Bring the trial observations together across two different periods and choose one limited next step. This absorbs the busy-hour and revision candidates C2-38 and C2-39. The two segments must use separate triggers and safe resume behaviour; never hold one scene open across a world-period advance.

### Morning segment — The quiet view

The morning begins on the green path. The trees are still holding the cooler air from the night, and the square is quiet beyond them. If Meera is present, she is checking the light near the trees, but she has not lifted her camera. She asks whether I want to walk towards the square.

If this is Candy's first proper meeting with Meera because the earlier introduction was missed, reuse the first-meeting dialogue from C2-17 exactly once before the quiet-view conversation. Set the existing `met-meera` flag and first-meeting memory. Do not add a second introduction or imply that Candy has already seen her photographs. If Meera is already known, skip the introduction and begin with the photographs. If she is unavailable, Candy makes the walk alone.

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

Later that afternoon, I walk into the town square on my own. I have not stayed on the green path or followed Meera. The square is busier now. A person is reading the noticeboard. Someone else is waiting near the tree. Two people approach from opposite directions and slow down as they reach the bench.

The temporary arrangement has not stopped them passing. It has made one of them step closer to the edge than they expected. A person turns back to retrieve something left beside the bench, and the route changes again.

I remember the morning view if I saw it. If I did not, I can still understand the afternoon on its own: the path is open, but the turn is tighter when two people approach at once.

The bench has shifted a little from where it began. Someone has moved it to make room for a bag, then left it in a position that still keeps the route open. Nobody has called a meeting to correct it. The adjustment is small, and the space is still usable.

The residents' notes are short. One describes the route near the occupied bench. Another records that the notice was easy to see from the entrance but harder to read from the green-path side. A third says the open patch remained useful after the afternoon became busy.

The notes describe what happened, not a consensus. The bench remains adjustable, provided the walking route stays clear; the diagram is not a permanent rule.

If I did not see the morning view, the noticeboard note gives me the basic comparison: the entrance view was clear, while the green-path approach made the bench look closer to the route. It does not pretend I witnessed it myself.

I stop beside the noticeboard long enough to read the rest of the sheet. The first lines describe the trial in plain language: the arrangement is temporary, the bench may be adjusted, and the open patch has not been assigned a permanent use. There is no list of people responsible for watching the square. There is no suggestion that someone must attend every review to have an opinion.

A man standing near the board reads the heading twice. He looks towards the bench, then back at the paper.

**MAN:** So they're still trying it?

I say that is how I understand it. The note describes what the residents are observing, not a final decision. He nods and says he sometimes sits there after walking back from the market. The shade reaches the bench at a useful time, but he has also had to move his bag when people pass close behind him.

**MAN:** If they're still comparing things, what do you think the residents should try next?

I tell him I can offer one observation, not settle the layout. There is no formal contact route and no expectation that I keep collecting comments.

A little later, a woman arrives with a folded umbrella while a child rides a small bicycle in a slow loop around the open patch. The child turns before reaching the bench, then pauses near the tree. The woman waits without calling across the square; when the child starts again, she moves towards the path. The patch gives the bicycle room to turn and lets the woman wait without standing in the walking line. A few minutes later, both have moved on.

The shade remains useful, the open patch is usable, and the route still asks people to make small adjustments. One afternoon cannot settle whether the bench should move, the notice should change position or the arrangement should simply remain in place longer. It can show why those questions should stay separate.

**CHOICE — What should the residents try next?**

- **Move the bench slightly and observe the route again.**  
  The adjustment is reversible. It gives the residents a clear comparison without claiming the new position is final. The seat may lose a little shade, but the path has more room near the turn.

- **Keep the bench where it is and improve the notice from the green-path side.**  
  That may solve an information problem without changing the physical arrangement. The two questions should not be confused. The notice can be made easier to see while the bench remains in its current position.

- **Leave the open patch untouched and record that as an intentional choice.**  
  Not adding furniture is not the same as forgetting the space. The open area remains available for passing, pausing or play. Nobody is asked to give it a permanent purpose.

- **Make no further change until the residents have more observations.**  
  Waiting is also a decision. The current arrangement remains temporary, and nobody is assigned to monitor it. The residents can continue using the space without treating every small movement as a new test.

I give him my answer. He listens, then says he will pass it along when he next speaks with the residents. He does not promise that they will follow it; they will compare it with their own notes and decide for themselves.

After the residents compare the observation with their own notes, the next step is written in plain language. It records the limited action they choose, not a permanent instruction. The surface concern remains separate and still needs the appropriate inspection route. The trial has not solved drainage or created a maintenance duty.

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
- The selected afternoon choice is Candy's one observation, relayed informally by the unnamed local user. The residents decide whether it is useful and choose their own provisional next step; it is not a permanent layout flag or a repair status.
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

**AJJI:** Wait. Let me try the passage with the tray before we move it. If we shift it every time someone passes, we'll spend the evening moving furniture.

Ajja looks at the narrow space beside the doorway.

**AJJA:** It was fine there yesterday.

**AJJI:** Yesterday nobody carried the tray through while you were sitting on it.

She picks up the tray and tries to pass. Its edge catches against the seat. She stops, looks at the gap, then steps back. I move the seat towards the veranda wall, leaving enough room for Ajja to pull it closer when he wants to sit. Ajji walks through again, this time without turning sideways.

**AJJI:** That works for tonight.

**AJJA:** Tonight, then.

He tests the seat, moving it a little nearer to the wall. Ajji checks the passage once more and returns to the kitchen. When I sit nearby, Ajja turns the radio down but does not switch it off.

After a while, he asks whether I expected the square to be busier.

I say I had imagined people would be there most evenings.

**AJJA:** Some evenings, yes. Not every evening.

He says he likes having somewhere nearby where he can sit for a few minutes without needing to make plans with anyone. Sometimes he wants to talk. Sometimes he wants to watch the lane and go home. He does not expect the square to provide company every time he visits.

I ask whether he minds when someone he knows walks past without stopping.

**AJJA:** Not at all. They may have somewhere to be. I may have nothing to say. We can still be neighbours.

He remembers that when I was younger, the visits were short. He used to point out things along the walk because there was always another place to show me before I went home. Now I am staying longer. He does not need to fill every quiet moment with a tour or an explanation.

**AJJA:** You don't have to make a visit out of every evening.

Ajji carries the tray through the doorway and puts it down. She asks whether I have eaten enough. I say yes. She looks at the plate anyway, as if the answer is only one piece of evidence.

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

Ajja laughs and leaves the radio playing. The seat stays where it works for tonight.

Ajja settles back into his chair and turns the radio up by one small notch. A presenter introduces an old song. Ajja recognises it before the first notes have finished.

**AJJA:** This one used to come on when we were travelling.

Ajji pauses in the doorway.

**AJJI:** You say that about every song.

**AJJA:** Not every song. Only the good ones.

She says he remembers the tune because he likes the singer, not because it was playing on a particular journey. Ajja insists he heard it on a rainy bus ride years ago: the window fogged, the road slowed, and the conductor asked people to move their bags away from the aisle.

I ask whether they were travelling together.

Ajji says they were travelling together to visit relatives and spent most of the ride discussing whether they had packed enough food. Ajja says that was important; Ajji replies that he had packed enough for twice as many people as were travelling.

Before the song reaches its second verse, Ajja asks whether I remember the road. I remember the bus window and the bags in the aisle, but not the destination. He thinks for a moment, then admits he may have combined two journeys: one had the rain, another the crowded bus and extra food.

**AJJA:** I remember the rain. Maybe I've put it on the wrong trip.

**AJJI:** Ayyo, that is a convenient way to defend a story when the dates have gone missing. Ajja tells her she remembers the destination differently every time too. She replies that she remembers the destination perfectly; she simply refuses to pretend the bus ride was an adventure.

Ajja says they were tired when they arrived and went straight to the house. Ajji says they first had to find the food bag he had packed separately and then forgotten. He says it was safe; she says it was safe because she found it.

Their versions do not quite match, but neither tries to prove the other wrong. Ajja remembers the road and the song; Ajji remembers the bag, the delay and getting everyone where they needed to be.

**AJJI:** He remembers the part that sounds good when he tells it. I remember what we had to do.

**AJJA:** We were both on the bus. We just paid attention to different things.

She gives him a look that says she is not conceding the argument, but she does not continue it. The song has moved on. Ajja taps the arm of his chair once, quietly keeping time.

I ask whether they still travel together when they can.

Ajji says they still travel together, though they do not always choose the same kind of day. Ajja likes early starts and seeing how far they can go before lunch; she prefers knowing where they will stop and whether they can sit comfortably. Sometimes they take the longer route for him; sometimes they return early because she has had enough of the heat.

**AJJA:** We don't have to enjoy every minute in the same way.

He says that when they were younger, they sometimes mistook different preferences for disagreement about the whole trip. Now one can continue while the other turns back. Ajji teases him for calling a long route "just a little farther"; he says she is ready to leave before finding her sandals. Their smiles make the familiar argument feel safe.

I look at the seat near the wall. It works for both of them tonight; tomorrow they may want it somewhere else. They have made the adjustment they need without turning it into a permanent agreement.

Ajja asks whether I have found that staying longer changes the way I remember a place. I say that a short visit leaves me with the things we did. This time I remember what happened between them: the radio being turned down, someone moving a chair, the kitchen light going off, the same conversation continuing after nobody has anything important to say.

**AJJA:** You stay longer, you see what we do when we're not showing you around.

Ajji says that is probably because I have stopped asking what we are doing next. I tell her I still ask sometimes. She says she knows; she has heard me.

**AJJI:** The radio is better.

Ajja stops humming and laughs. He says she has never appreciated a live performance. She tells him that she appreciates one when it is in tune.

The song continues beneath their conversation. Nobody tries to turn the memory into a lesson or settle which details belong to which journey. Ajji returns to her chair with the tray; Ajja leaves the radio where it is. Their different memories can stay different.

**Continuity and consequence:** The seat's position is a temporary household detail, not a new furniture system or player chore. The conversation about the longer stay should reinforce that Candy is welcome without making family time an obligation. Ajja and Ajji remain affectionate and comfortable disagreeing; neither needs to become a source of constant wisdom or exposition.

## C2-42 — The shade changes before the day does

**First-meeting recovery:** If Candy has not met Deepa, she gives a brief natural introduction before discussing the square: **DEEPA:** I'm Deepa, Isha and Kabir's mother. We've seen each other around, but I don't think we've properly met. Set the existing `met-deepa-shetty` flag and first-meeting memory. Do not replay the introduction if Candy already knows her.

**Provisional window:** Monday 22 June, morning.  
**Location:** Shetty home, veranda.  
**Cast:** Deepa; Candy. Kabir is not assumed to be present.  
**Mainline role:** Give Deepa a distinct main-story perspective on shade, plants and the needs of people who use the square, without turning her into its gardener or organiser.

Deepa is moving two pots away from the edge of the veranda. One has a new shoot; the other has leaves with small rain marks. A school folder is open on the table, and a steel tumbler sits beside it. She shifts the first pot, checks the soil with one finger and turns it a little so the leaves face the light.

Her phone lights with a message from the school office. A teacher has asked whether one of the children's drawings can be included in a short parent notice about the classroom activity. Deepa opens the folder and checks the permission sheet clipped inside. It allows the drawings to be displayed within the class, but says nothing about sharing them outside it.

**DEEPA:** Sari, I'll ask before I say yes. The teacher only wants to show the parents what the children made, but the form still matters.

She replies that the notice can go ahead without the drawing while she checks with the family. It is a small delay, not a problem. The school can explain the activity in words; the child's work does not have to become an illustration simply because it is available.

I ask whether she has to check these things herself.

**DEEPA:** Part of my job is making sure a useful idea doesn't skip the person it belongs to. Teachers have enough to think about in class. I can help with the paperwork, but I can't turn a classroom page into public material because it happens to be on my desk.

She puts the phone aside and returns to the pots. The folder stays open, but the drawings remain inside it.

**DEEPA:** The square gets a lot of sun after eleven. People think the tree is enough shade, but the bench is on the wrong side once the light moves.

She is not talking about a design drawing. She has noticed the light changing across the place at different times, and she has seen people pause near the tree rather than use the bench. She says the shade is not a fixed object. The tree gives one kind of shelter in the morning; later, the shadow moves and the ground near the trunk can become crowded.

**CANDY:** Would more plants help?

**DEEPA:** Maybe. But plants need care, and people need room. I don't want to turn the place into a garden that nobody can walk through.

She points to the two pots. One would tolerate more sun than the other, but neither is suited to being left in a place where people might knock it over. She says a plant can make a corner pleasant, but it can also narrow a route if it is placed without thinking about how people pass.

She says she enjoys looking after plants at home because she can see when they need water and move them if the light changes. A shared space is different. If she brings a plant there, someone else may have to notice when it dries out. She does not want a kind offer to become a silent obligation.

**DEEPA:** I can give something. I can't promise to be there every day to look after it.

She asks whether I have noticed the shade myself. I say I have seen people stand beneath the tree, but I have not paid attention to how long they stay. Deepa listens without correcting me. She says the point is not to collect one perfect opinion. It is to remember that people use the same place differently.

She says the open patch may be useful precisely because it does not have a fixed purpose. The residents should be careful not to fill every empty space with an object just because they want the square to look finished.

I ask whether she has a plant that could tolerate the changing light. She names a hardy option, then explains that the residents should decide where it would go and who can realistically care for it. She may offer a small cutting if the place and responsibility are clear, but she does not promise daily watering or ongoing maintenance.

She says she will come to the trial if her schedule allows, but she does not want to promise that she will stay the whole afternoon. She can use the square when she is there. That is different from being responsible for watching it.

The school folder stays on the table. Deepa has work to finish, and she returns to it. The two pots remain on the veranda, where she can care for them herself.

She turns one page in the folder and checks the drawings again. I ask whether the children were surprised when she asked them to draw somewhere they liked waiting instead of somewhere they liked playing.

**DEEPA:** A few of them asked if waiting counted as an activity. They thought I wanted a playground.

She says the question changed the way they approached the page. Some drew a place where they could see the person they were waiting for. Others drew a corner where they could stand without being in the middle of everyone else's movement. One child drew a bench with no one sitting on it and explained that the empty space beside it was where a friend could join later.

Deepa says she had expected drawings of swings, slides or open ground. Instead, the children had shown her how much of a place is made up of small moments between one activity and another.

**DEEPA:** I was asking what they wanted added. Some of them were showing me what they wanted left alone.

She does not treat the drawings as a vote. They came from a classroom exercise, not a public consultation, and the children were not asked to decide what the square should become. She says the drawings are useful because they remind an adult to ask a better question, not because they provide an answer that can be carried into a residents' discussion without context.

I ask whether she will show the drawings to the other residents.

**DEEPA:** Not the children's work. I can explain the thought without passing their pages around. If I wanted to show a drawing outside the class, I'd need to ask first.

She closes the folder halfway, leaving the page visible to herself. There is a small note in the margin where she has written *space to wait is not the same as space to play*. She says she may use that distinction when she talks about the square, but she will not tell the residents that children have asked for a particular layout. They have not.

The distinction seems important to her. She can care about the square without making herself the voice of every family. She can offer a plant without becoming responsible for watering it. She can share what she has noticed without turning a child's drawing into public evidence.

**CANDY:** It sounds like you have to be careful even when you're trying to help.

**DEEPA:** Especially then. Good intentions can make you take up more space than you meant to.

She says she likes a place that gives people a few choices without telling them what they must do. At home, she can move a pot when the sun changes or bring it inside when the rain is too heavy. In the square, the same decision affects people she may not see. That is why she would rather leave the open patch open until the residents know what they want it to do.

She puts the folder away from the edge of the table and takes a sip from the tumbler. The school work is not finished, and neither is the question about the square. She does not look troubled by that. Some things need another conversation; others need to remain undecided until the people involved are ready.

I look at the two pots beside the veranda wall. One catches more light than the other. Deepa turns the smaller one slightly, then leaves it where it is. She has noticed what it needs without deciding that every corner must be filled.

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

She has also written a note about exceptions. A resident has asked whether a household that is away for a week could be excused from any future shared maintenance task. Another resident wondered whether that would make a later arrangement unfair to people who remain nearby.

Devika says the residents have not agreed to a general maintenance rota. The plant-watering sheet from the planting morning is a separate, limited arrangement: it covers the volunteered watering days, not repairs or wider upkeep of the square. The residents are discussing a temporary layout and a possible way to raise concerns; they have not accepted a broader maintenance schedule.

**DEVIKA:** An exception is not a loophole if the arrangement was never compulsory.

She wants to avoid writing rules for a system that does not exist. At the same time, she does not want to dismiss the underlying concern. If the residents later agree to a small shared task, they will need to decide what happens when someone is away or unable to help.

**CHOICE — What should the draft make clear first?**

- **Keep the exception visible rather than hiding it in a footnote.**  
  **CANDY:** If people cannot contribute every time, they should know that before they agree.  
  **DEVIKA:** Yes. The exception should be part of the explanation, not something people have to ask permission to use.  
  She adds a plain sentence that any future voluntary arrangement would need a way for people to say they are unavailable without being treated as unreliable.

- **Separate the current trial from any future maintenance agreement.**  
  **CANDY:** They are testing the layout now. The plant-watering sheet doesn't mean they've agreed to a maintenance rota.  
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

A second note beside the tablet raises a practical question: can someone set a bag down beside the bench while waiting for another person? Devika says the answer depends on whether the bag blocks the marked route. A broad instruction to keep the whole area clear could make people think nobody is allowed to pause; a blanket permission could ignore the person trying to pass.

She adds one short note for the residents reviewing the layout: the temporary route must be visible enough for someone arriving halfway through the afternoon to understand where to pass. A bicycle left beside the wall raises the same practical question, so she records it as something to assess in the actual space rather than answering from the wording alone. The draft can clarify the principle, but the line on the ground must make it usable.

The conversation turns briefly to her own evening. She has other work to finish and does not intend to spend the whole night revising a document for a trial that is still changing.

**CANDY:** Are you satisfied enough to let the residents read it?

**DEVIKA:** Satisfied enough to let people read it. Not so satisfied that I think it cannot change.

She closes the tablet and asks whether Candy wants tea. The draft can wait until the next conversation.

The scene ends with a document that is clearer but not final. Devika has not become the neighbourhood's lawyer, secretary or permanent coordinator. She has made the current question easier to discuss.

**Continuity and consequence:** This scene integrates the earlier C2-06 and C2-11 source material; do not schedule those short scenes as separate encounters. The exception concerns a possible future voluntary maintenance arrangement, not the separate limited plant-watering sheet from Chapter One. That sheet does not assign repairs or wider upkeep of the square. Devika has no authority to approve the layout, collect money, assign tasks or promise maintenance.

**Attendance and first-meeting gate:** This scene is available only after Devika has been introduced (`met-devika`). Chapter One's mandatory Thursday 11 June 2026 market-folder encounter introduces Devika and sets the existing `met-devika` flag. Both folder-return choices converge on `thursday-devika-intro`. This Thursday 18 June home visit remains gated by `met-devika`; if the flag is absent, omit C2-43 rather than forcing a home visit or implying familiarity.

---

## C2-44 — A professional answer has edges

**First-meeting recovery:** If Candy has not met Kiran, he introduces himself before showing the site plan: **KIRAN:** I'm Kiran, Isha and Kabir's father. I don't think we've properly met. Set the existing `met-kiran-shetty` flag and first-meeting memory. Do not replay the introduction if Candy already knows him.

**Provisional window:** Monday 22 June, evening.  
**Location:** Shetty home.  
**Cast:** Kiran; Candy. Deepa and Kabir are not assumed to be present.  
**Mainline role:** Establish Kiran's working boundary before the later report in C2-21. The scene is about how he thinks, not an invitation to use him as an on-demand inspector.

Kiran has a folded site plan on the table, a ruler beside it. He is checking work for a client before a site visit tomorrow. His phone vibrates once, face down.

He notices Candy looking at the drawing.

**KIRAN:** Not the square. This one is for a site visit tomorrow.

He turns the page. A small mark near the edge shows where a client noticed a surface change. The photograph is clear enough to show the change, but not its cause.

**KIRAN:** A photograph can tell me where to look. It can't always tell me what I'm looking at.

The client wants to know whether the change is cosmetic so they can decide whether to postpone work. Kiran understands the pressure to give a quick answer, but a confident guess could be repeated as an assurance that the surface is safe.

**CANDY:** Can't you usually tell from experience?

**KIRAN:** Experience helps me know what questions to ask. It doesn't make the missing information appear.

He separates noticing a concern, making a preliminary observation and carrying out a professional inspection. A neighbour can record where something was seen and what happened. That is not the same as testing the surface, identifying the cause or deciding what repair is needed. The responsible person must arrange whatever qualified inspection the issue requires.

Kiran has learned this boundary through awkward conversations. Someone asks him to look at a problem; he offers an observation, then later hears that he supposedly agreed to fix it. He does not blame people for wanting certainty, but he has to correct the promise before it grows.

He points to an arrow on the plan. It records the direction water was seen moving. It does not identify where the water began.

**KIRAN:** If I draw the arrow too confidently, people may think I've found the source. I haven't. I've recorded what was visible.

I study the mark.

**CANDY:** It shows where the water was moving, not where it started.

Kiran nods. The surface is uneven too, but neither detail proves the cause. The useful first question is what someone actually saw, and when. The next question belongs to whoever is qualified to inspect it.

His phone vibrates again. The client has repeated the request for confirmation that the change is only cosmetic. Kiran reads the message, opens a reply and types that it is probably superficial. He looks at the photograph once more, then deletes the sentence.

**KIRAN:** “Probably” is the word that gets repeated as “he said it was fine.”

He writes again: the photograph shows a visible surface change, but does not establish its cause or whether an underlying issue is present. He can discuss a site visit and the scope of an inspection separately; he cannot certify the condition from an image. He reads the reply aloud, checking that it claims no more than he knows.

**CANDY:** It sounds less reassuring than the answer they wanted.

**KIRAN:** It is less reassuring than a guess. It is more useful than one.

He sends it. The question remains open until someone with the right responsibility can inspect the site. Kiran says a boundary is not a way to avoid helping. It makes the help accurate: he will describe an observation as an observation, explain what an inspection covers if he carries one out, and refer the issue elsewhere when it belongs to another specialist.

**KIRAN:** People can decide what to do with an honest limit. They can't make a good decision with a promise I had no basis to give.

He does not ask Candy to remember the wording or repeat it to anyone. He closes the plan and puts it beside his work bag.

I tell him I've mostly been passing through the square. I haven't noticed anything I could describe confidently.

Kiran accepts that without asking me to monitor the place. If I notice something later, I can say what I saw and when; I do not need to investigate it. He has no wish to make residents afraid to use the square. A concern should be reported and assessed, but ordinary use should continue unless the responsible person says otherwise.

**KIRAN:** The point is to be careful about what we know, not to make people afraid of what we don't.

He returns to his site plan. The workday has not ended just because he is home, but he is beginning to put it away. He tells Candy he can ask a question if he is genuinely curious; he does not want the square to become a second job.

**Continuity and consequence:** This scene integrates the earlier C2-03 source material; do not schedule it separately. It creates no inspection, repair, maintenance rota or professional approval. C2-21 remains a later, distinct application of this boundary to a reported paving concern.

---
## C2-45 — The time they can actually give

**First-meeting recovery:** If Candy has not met Kavitha and/or Sandeep, introduce only the unfamiliar adult before the work conversation begins. If both are unfamiliar, Kavitha says, **KAVITHA:** I'm Kavitha, Rohan and Tara's mother. You're staying with your grandparents, aren't you? Sandeep adds, **SANDEEP:** I'm Sandeep. We've crossed paths, but I don't think we've properly met. Record the ordinary first-meeting memories in their existing resident acquaintance records; do not create a new romance route or persistent route flag. If Candy already knows one adult, only the other introduces themself.

**Provisional window:** Sunday 21 June, morning.  
**Location:** Nayak home.  
**Cast:** Kavitha and Sandeep; Rohan is not assumed to be present.  
**Mainline role:** Make their availability visible before the noticeboard note appears. Their absence from a discussion is not indifference or consent.

Kavitha is at the table with a lesson plan open beside her tea. Sandeep is checking a few work messages before the day gets busy. He has put his phone face down between replies, but it lights up again.

Sandeep answers the call and listens without interrupting. The person on the other end is asking about a delivery that has been delayed on a road outside town. Sandeep asks whether the vehicle is stopped somewhere safe and whether the driver can see the water across the lower stretch. He does not tell him to push through it. He asks what the driver can confirm from where he is, then considers the alternative route and the time it would add.

**SANDEEP:** Don't send the vehicle through water you can't judge. Wait until you know the road is clear. I'll move the delivery window.

He makes a short note, confirms that the customer can be told about the delay, and ends the call. It has taken less than a minute, but he does not immediately return to the phone. He looks at the time and says the change will affect the next part of the route as well. He will have to adjust two other deliveries rather than pretend the original plan can still happen exactly as written.

Kavitha checks a message on her own phone. Tara has asked whether one of them can collect her after the next rehearsal. Kavitha looks at Sandeep, but he does not answer before checking the time and the route he has just changed.

**SANDEEP:** I might be able to. Let me see what the revised deliveries look like before I tell her yes.

**KAVITHA:** I can go if you can't. She only asked so she knows what to plan.

They do not turn it into a disagreement. Kavitha says she will reply that they will confirm later, and Sandeep nods. He adds that Tara should be asked whether she wants a lift or would rather come back with a friend; they should not decide the arrangement before hearing what she needs. Kavitha sends a short reply and puts the phone down.

I notice how quickly the conversation moves from one person's work to the other's family plan without either of them assuming that the other will automatically take over. They are not making a permanent arrangement. They are checking what is possible, then leaving room for Tara to answer.

I ask whether that happens often.

**SANDEEP:** Not every day. Often enough that I don't build a plan around everything going right.

He says a route can look efficient on a screen or on paper and still be wrong for the person driving it. A delay is inconvenient, but a rushed decision can make a small problem much worse. He does not describe the work as heroic. Most of it is checking details, calling people back and making sure nobody is left waiting for information that has changed.

He puts the phone face down again. The delivery will arrive later; the person waiting for it will be told; the rest of the day can be adjusted. He has not solved the weather or made the road passable. He has made a decision that can be explained to the people affected by it.

They have heard that residents are discussing the temporary square arrangement. They have not attended the conversation. Kavitha says she has not had a free evening that lined up with the time people chose. Sandeep says his work schedule changes often enough that he cannot promise to be available at the same hour every week.

**SANDEEP:** I can be free one evening and completely tied up the next. It isn't a statement about whether I care.

Kavitha says she can read a notice or answer a question when she is home, but she does not want to be treated as the person who speaks for every household that misses a meeting.

She turns the lesson plan towards herself and checks the next day's page. A note in the margin reminds her to bring a different set of examples for one class. She says she has been adjusting the lesson in small ways because the students do not all understand a new idea at the same speed. She can prepare the material, but she cannot make every person arrive at the same point at the same time.

The page is about how plants respond to their surroundings. Kavitha has drawn two leaves in the margin: one broad and flat, the other narrow with a pointed tip. She says the class had started arguing about whether the shape alone could tell them where a plant would grow. One student had brought up a plant from a shaded corner near their home that did not fit the example in the textbook.

**KAVITHA:** I like when they bring me something that makes the neat explanation less neat.

She has written a question beside the drawing: *What else would you need to observe before deciding?* The lesson is not meant to make the students memorise a list of leaf shapes. She wants them to notice that light, water, soil and the way a plant grows around nearby objects all matter. A single detail can suggest an answer without proving it.

I ask whether she will take the class outside.

**KAVITHA:** If the weather behaves. Otherwise I'll use the photographs they brought. I don't want the lesson to depend on everybody having the same plant near their house.

She checks the examples again and removes one that would take too long to explain. The class has limited time, and she wants room for students to ask questions rather than rush through every point. She does not know which example will interest them most. She has prepared enough to let the discussion move without deciding every answer in advance.

Sandeep leans over the page when he comes back from putting his phone down. He studies the two leaf drawings with the concentration he gave the route message.

**SANDEEP:** The narrow one looks as if it would be easier to pack.

Kavitha looks at him.

**KAVITHA:** Ayyo, they are leaves, not parcels.

**SANDEEP:** I know. I was trying to contribute.

She turns the page towards him and asks what he would need to know before deciding where a plant could grow. He says how much water it gets and whether the place is exposed to the sun. She adds soil and the surrounding plants. He points out that the student's example has made her change the lesson, which seems like a good result for one question.

**KAVITHA:** That's the part I like. They notice something outside the textbook, and I have to make room for it.

Sandeep says he can understand that. A route plan is useful until the road changes; then the person looking at the road has to tell him what the plan missed. Kavitha says the comparison is not perfect, but she lets him have it. He smiles and returns to his tea.

Kavitha turns the page back towards herself and moves the student's photograph ahead of the textbook diagram. She circles the question in the margin, leaving room for the class to challenge the example rather than treating it as a finished explanation. Sandeep moves his tea away from the papers.

She closes the lesson plan and slides it beneath a thin, soft-cover notebook beside her bag. A few leaves are pressed between its pages. The notes are short: dates, places, a local name now and then, and question marks where she never identified the plant.

**CANDY:** Is that another class resource?

**KAVITHA:** No. This one is mine. I started keeping it before I began teaching. I could recognise a plant and still forget where I had seen it.

Sandeep glances over.

**SANDEEP:** You still have that notebook?

**KAVITHA:** Of course. You thought I had stopped adding to it.

He says he remembers one leaf she brought home years ago, holding it flat between two sheets of paper because she did not want it to curl. Kavitha says he offered to carry it; Sandeep says he was trying to stop it blowing away. She tells him that is a very practical version of the story. He smiles and returns to his tea.

I ask whether she still adds to it.

**KAVITHA:** Sometimes. Not every time I see something interesting. I don't want to turn it into another register I have to maintain.

She opens to a page with a leaf whose name was never written down. She still likes its shape, and the blank label does not bother her. The notebook is not a school record or a collection she needs to complete. It is simply something she has kept because she enjoys looking back at what caught her attention.

She closes it and puts it beside her bag. The lesson plan can be changed for tomorrow; the little notebook belongs to her.

Sandeep's phone lights again. He reads the message, types a short reply and puts it face down. He says his work has been like that all week: a quiet hour can become busy without warning, and a free evening can disappear if something needs his attention. He does not want to say yes to a meeting and then cancel at the last minute.

**SANDEEP:** I'd rather say I can't make it than tell someone I'll come and leave them waiting.

Kavitha agrees. She would like to attend some discussions, but she cannot promise that her teaching schedule will allow it. Their absence from one conversation does not mean they have stopped caring, and it should not be recorded as approval or opposition.

They agree that a short note is enough. It will say that they could not attend, that they understand the layout is temporary, and that they have not approved or rejected a permanent arrangement. They will raise a specific concern when one appears; they are not asking for a special meeting, a new contact channel or a promise that the discussion wait for them.

Kavitha writes the note while Sandeep checks the wording. He removes a sentence that sounds as if they are requesting an exception from a rota. No rota exists, and they are not asking to be excused from one. They add that the trial can continue while they are busy, and that they would like the notice to explain the temporary bench position and the route that should remain clear.

They compare their note with the trial notice. One explains what is being tested; the other explains their availability. Neither document claims that every household has agreed. They do not ask Candy to carry it or explain it. The conversation ends because they have other things to do, not because they have settled the residents' decision.

**Continuity and consequence:** This scene establishes the source of the note later seen in C2-25. It does not create a group chat, meeting, coordinator or volunteer duty. Their absence is neither approval nor opposition. Candy is not asked to deliver the note.

---

## C2-46 — A room that has to be lived in

**Provisional window:** Tuesday 23 June, morning.  
**Location:** Ananya's home.  
**Cast:** Ananya; Candy.  
**Mainline role:** Continue Ananya's independent interior-design project after the market conversation in C2-51. Move from interpreting a client's vague request to testing a practical change in a real room. Keep this separate from the shared-square drawings in C2-19.

Ananya has spread a few photographs across the dining table. They show the same room from different corners: a wooden table near the window, two chairs that do not quite line up, a low cabinet and a lamp that seems to have been moved more than once. There is a small notebook beside the photographs, open to a page of measurements.

She looks up when I come in.

**ANANYA:** I went back to the room yesterday. The client was right about one thing. It feels busy. Just not for the reason they thought.

She turns the first photograph towards me. The table is not especially large. The problem is the space around it. One chair has to be pulled back into the route people use to reach the window. The lamp sits behind it, so whoever moves the chair has to shift the lamp as well.

**ANANYA:** They asked me to find a smaller table. I think they need to stop fighting with the chairs first.

She has measured the distance between the table and the cabinet. There is enough room for the furniture itself, but not enough room for someone to sit comfortably and let another person pass behind them. The client had been moving the chairs after every meal, then putting them back where they looked balanced.

Ananya places a second photograph beside the first. In this one, the table has been moved a little away from the window. The chair nearest the cabinet can stay in place, while the other chair turns slightly towards the room. The route to the window is clearer, but the table no longer catches as much morning light.

**CANDY:** So the table wasn't the problem.

**ANANYA:** Not by itself. The room was asking people to move the same things every time they used it.

Ananya opens her notebook. She has written two possible arrangements. One keeps the table near the window and moves the lamp to the cabinet. The other turns the table slightly and gives the chairs a more direct route into the room. Neither requires buying new furniture.

**ANANYA:** I want to show them the version that uses what they already own before I suggest replacing anything.

I ask whether the client might feel disappointed if she tells them they do not need a new table.

**ANANYA:** They might. People sometimes want to see a change they can point to. Moving a chair doesn't look like much in a photograph.

**ANANYA:** I can explain why it works. I can't decide whether they'll like living with it until they try.

She will ask the client to use the arrangement for a few days before ordering anything. If it works, they can keep it; if the table still feels too large, they can discuss alternatives with a clearer idea of what the room needs.

A message arrives. Ananya reads it and laughs quietly. The client has sent a photograph of the room with one chair already moved. They have tried the arrangement themselves after she left.

**ANANYA:** Look at that. They have moved it before I've even sent the drawing.

The photograph is slightly crooked. The chair is not in the exact position she marked, and the lamp is still on the table. But the route behind the chair is clearer.

**CANDY:** They didn't wait for the professional version.

**ANANYA:** Good. It's their room.

She replies that the change is worth testing and asks whether the lamp feels comfortable where it is now. She does not tell them to keep the arrangement or praise it as a finished solution. The client sends another message saying the table feels easier to use, but the corner beside the cabinet is now darker.

Ananya looks at the lamp in the photograph.

**ANANYA:** That's useful. We solved one irritation and uncovered another. It doesn't mean the first change was wrong.

She draws a small lamp symbol beside the cabinet and writes a question mark. She might suggest a different lamp position or a warmer bulb, but she wants to see the room at the time the client uses it most. She does not want to choose a light based on a photograph taken in the morning.

I ask whether this is the part of the job she enjoys.

**ANANYA:** I like when someone starts seeing their own room differently. Not because I've told them what to buy. Because they realise there was another way to use what they already had.

She gathers the photographs into a neat stack. The first request was for a smaller table. The next step is to test the chair position and see whether the lamp needs to move. The client has already made one adjustment without waiting for her, and Ananya seems pleased by that. It means the work has become something they can participate in rather than a plan they have to accept.

Her phone rings. She checks the name and says she needs to take the call. Before answering, she moves the photographs away from the edge of the table so they will not get mixed with the school notebook beside them.

**ANANYA:** The room belongs to them. I only get to visit it for a while.

She answers, turning slightly towards the window. I hear only the other person's quick voice and the occasional pause while Ananya listens.

**ANANYA:** No, don't add more tape yet. Leave the bridge where it is. I'll look at it when I get home.

She listens again, then laughs.

**ANANYA:** Yesterday it was a waterfall. Today it's structural engineering. All right. Keep the pieces on the tray so nothing gets lost.

She ends the call and gives me a small, apologetic smile.

**ANANYA:** One of the children has decided the school project needs another revision. Apparently the bridge has developed opinions.

The photographs remain on the table, showing a room that is not finished or transformed. It is simply becoming easier for the people who use it.

Ananya checks the time and puts the phone beside the photographs. She does not reopen the client's message. For a moment, neither of us says anything. The light has shifted across the table, and the corner of the top photograph is beginning to curl.

**ANANYA:** You went quiet. Have I made you think about your own room?

I tell her that I have, a little. The room at Ajja and Ajji's house is comfortable, but I have not decided where everything should stay. My laptop moves between the desk and the bed depending on what I feel like doing. Some days I use it for hours. Other days I barely open it.

**ANANYA:** Then you already know something useful. You don't use the room the same way every day.

I say I keep thinking I should arrange it properly, as if there is one correct version I have not found yet.

She glances towards the photographs, then back at me.

**ANANYA:** That's how a room becomes a project instead of a place to live. You can move the desk three times on paper and still not know whether you like sitting there until you've spent an ordinary evening in it.

**CANDY:** You're telling me not to plan a room. That's a strange thing for a designer to say.

**ANANYA:** I'm telling you not to design it for an imaginary version of yourself.

She says it lightly, without turning the conversation into a consultation. If I want to change something later, I can. For now, I can notice whether the window glare bothers me, whether I reach for the laptop from the desk or the bed, and whether I prefer having the door in view. None of those observations needs to become a list or a deadline.

I tell her the desk is probably fine. I just keep moving things because I haven't decided where they belong.

**ANANYA:** Then let them be undecided for a while.

She smiles and gathers the photographs into their folder. The advice is not a plan, and she has not offered to redesign my room. It is simply permission to use a space before trying to settle every detail of it.

I look once more at the client's room in the top photograph. The chair is no longer blocking the route, but the lamp still needs another look. Ananya has left that question open for the person who lives there.

**CANDY:** I think I'll leave my desk where it is for now.

**ANANYA:** Good. You can change your mind after you've actually lived with it.

She returns the folder to the table and reaches for her water. The call has not changed the client's next step, and our conversation has not created a job for either of us. I leave with the small thought that my own room does not need to be finished before it can feel like mine.

**Continuity:** This is a follow-up to Ananya's client discussion in C2-51, not a second shared-square design scene. The client remains unnamed. The client has tried one reversible furniture adjustment; no purchase, final design approval or additional contract is implied. Ananya retains ownership of her professional recommendation, and Candy is not made her assistant or client. The brief personal exchange about Candy's room is not a design consultation, room-customisation system or new task; it does not require a later follow-up or flag.

## C2-47 — The photograph that stays in the folder

**Provisional window:** Friday 26 June, morning.  
**Location:** Green path, during Meera's scheduled morning walk.  
**Cast:** Meera; Candy.  
**Mainline role:** Advance Meera's editorial decision before the trial. A photograph can document the layout without claiming consent, approval or a complete account of the people who use the square.

**First-meeting recovery:** If Candy has not met Meera before this scene, she introduces herself naturally before discussing the photographs: **MEERA:** I'm Meera. I take photographs for work, mostly freelance. I have been recording the temporary layout here, but I don't think we've properly met. Set the existing `met-meera` flag and first-meeting memory; continue without replaying the Chapter One introduction.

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

She places the third print in a separate sleeve. The first two remain in the working folder.

**MEERA:** I don't have to pretend I dislike the photograph just because I'm not going to use it.

She turns the sleeve over so the image is no longer visible through the paper. She says she still likes the composition. The light is good, and the movement gives the frame something the empty photographs cannot provide. But the person in it has not agreed to become part of the record, and the strength of the picture does not change that.

**CANDY:** You can keep the photograph without making it public.

**MEERA:** Sari. Keeping something and using it are different decisions.

She writes a small note on the sleeve so she will remember why it was set aside. She does not mark it as a failed photograph or delete it from her work. It can remain part of her private archive without becoming evidence for the residents or an image in the shared-space sequence.

Beside the two working prints she writes: *Temporary layout, photographed from the entrance and tree side; not a record of resident opinion.*

The first caption reads: *A temporary arrangement at the square, photographed before the trial review.* Meera adds the date and identifies the two viewpoints. When she places the sentence beneath the bench photograph, she notices how easily a caption can sound like a complete account of a place. She changes the opening to *One view of the temporary layout* and keeps the description factual. The bench image shows the route; the tree image records the shaded sitting area. Neither image establishes whether the arrangement worked or how residents felt about it.

**CANDY:** Does that make it sound too cautious?

**MEERA:** Maybe. But cautious isn't the same as vague. I can be precise about what I photographed and leave the rest open.

She reads the caption once more, removes a phrase that implied a response from residents, and saves it as a working note. If she later wants to include people's opinions, that will require a separate conversation with them; the photographs cannot supply those opinions for her.

**MEERA:** I want someone to be able to look at this later and know what they're seeing. Not what I hoped they would see.

The caption is not final, but it is accurate enough to keep beside the two prints while she works on the sequence. She does not need to settle the title or publication order today.

**Isha design-thinking callback — use exactly one path:**
- **If Candy saw C2-49:** Meera mentions that she sent Isha a picture of the draft caption the previous evening. She wanted to know whether the wording was easy to find beneath the image, not whether Isha approved the photograph. Isha replied that the photograph catches the eye first, while the caption gives the reader somewhere to go next. She suggested leaving a little space between the image and the text so the two do not compete. Meera says she had been thinking about the caption as a sentence and Isha had been thinking about it as part of a page. Neither view was wrong; they were answering different questions. Isha did not ask to redesign the photo essay, and Meera did not ask her to choose the images. Their exchange ended with Meera moving the caption slightly lower and Isha saying she would like to see the printed version when it is ready.
- **If Candy missed C2-49:** Meera does not imply that Candy knows about an exchange with Isha. She simply says she may ask someone who thinks about page layout to look at the caption later; the photograph and its editorial decision remain hers.

Do not combine the two paths.

**MEERA:** I can say what the photograph shows. I can't use the caption to tell people what the residents think.

She considers whether to include both empty-space photographs. One shows the bench and the route clearly. The other shows the tree and the shade. They are not duplicates, but they may be more useful as two separate records than as a single sequence.

I look at the two empty-space photographs again. The bench image explains the route; the tree image shows why the shaded seat matters.

**CANDY:** They answer different questions. I wouldn't treat one as a replacement for the other.

Meera agrees. She keeps both in the working selection for now and will decide the final sequence when she sees how they sit together on the page.

She puts the unconsented image in the private sleeve and the two empty-space images in the working folder. The folder is still open to future work, but the editorial boundary is clear. She can decide to publish a small selection later without needing to use the most visually striking frame.

**Continuity:** The third print remains private unless a later explicit consent scene changes that status. No blanket consent, public opinion or resident approval flag is created. The two empty-space photographs may be used as records of the temporary layout, not as proof of how people felt.

---

## C2-48 — The version she hasn't sent

**Provisional window:** Friday 19 June, evening.  
**Location:** Nayak home.  
**Cast:** Tara; Candy. Rohan is not assumed to be present.  
**Mainline role:** Introduce Tara's rehearsal arc before the later group run. She is learning to ask for useful feedback without making herself responsible for every version, while keeping her own competitive spark and sense of humour.

**First-meeting recovery:** If Candy has not met Tara before this scene, use a brief natural introduction before the trial conversation: **TARA:** I'm Tara. I live at the Nayak house. We've crossed paths, but I don't think we've properly met. Set `met-tara` and the first-meeting memory. Do not imply that Candy attended an earlier rehearsal.

Tara has a phone propped against a stack of books. Two short audio recordings are open on the screen. She plays the first, stops it, then plays the second.

The difference is small. One version holds the transition for a moment longer. The other moves into the next section sooner.

**TARA:** I have listened to these so many times that I can't tell whether either one sounds normal anymore.

She explains that the group has been trying to make the transition smoother. Everyone agrees it needs a little more space, but they have different ideas about where the pause should sit. Tara has recorded several versions at home. She has not sent them to the group because she is worried they will spend the next rehearsal discussing a detail that might disappear once everyone plays together.

**CANDY:** Why not send both?

**TARA:** Because then they'll ask which one I prefer. I don't know. I want them to tell me what they hear before I decide.

She says she used to send a recording only when she thought it was finished. That made feedback feel like a judgement on the whole thing. Now she is trying to share an unfinished section with one clear question, but she is not sure how to do it without making the group listen to every version she has tried.

She plays the first recording again, then the second. In the longer version, there is room to breathe before the next phrase; in the shorter one, the movement feels natural but the entrance arrives sooner.

**CANDY:** They don't feel like two different answers. More like two ways of getting into the same next part.

Tara looks at the waveform and nods.

**TARA:** That's what I keep missing when I listen alone. I hear the pause as a gap that needs fixing. In rehearsal, someone else might hear it as the moment they need to come in.

She turns the phone so the screen faces away from me.

**TARA:** Swalpa wait. Listen without looking. Tell me when you think the next part should begin.

She plays the longer version. I tap the table a little too early, then stop when the next phrase arrives.

Tara grins.

**TARA:** Confident. Incorrect, but confident.

**CANDY:** I was testing whether you would notice.

**TARA:** Of course. Very generous of you.

She plays the shorter version. This time I wait longer than I need to. Tara laughs, not unkindly, and taps the beat where the next part actually enters.

**TARA:** That's the annoying bit. The recording makes you listen for the pause. In the room, somebody has to make the entrance.

She says the group has already tried the transition in two different ways. In one rehearsal, the pause felt too long because the next part was waiting for a cue that never quite arrived. In another, everyone entered so quickly that the previous phrase seemed to disappear before it had finished. Nobody was being difficult. They were listening for different things.

Tara had tried to solve both concerns by changing the length of the pause herself. Each new version made one part feel better and another part feel less certain. She had been collecting preferences instead of finding out what the group was actually trying to hear.

**CANDY:** So they were answering what they liked, not what the transition needed.

**TARA:** Exactly. And I was treating every suggestion like a competition I had to win.

She says that is the part she wants to change. She still likes the longer version. She has spent more time adjusting it, and she would probably be pleased if the group chose it. But she does not want the others to accept it just because she has arrived with the most polished recording.

**TARA:** I want to be right. I also want the piece to work. Those aren't always the same thing.

She taps the rhythm once, marking the end of the phrase and the place where the next part begins. The group might need a clearer cue, a different balance between parts or simply another attempt with everyone listening for the same thing. A longer pause is one possible response, not automatically the right one.

**CANDY:** You can bring them the problem without bringing them a solution they have to approve.

Tara considers that, then writes a short question in the folder: *Can you hear the next entrance clearly?* Beneath it she adds: *Try both in the full arrangement before choosing.*

She puts the phone down and taps the rhythm against the table, this time without playing either recording. The phrase before the transition comes easily. She hums it once, then repeats it with a small change in emphasis.

**TARA:** This part is fine. I like this part.

**CANDY:** You sound more certain about it.

**TARA:** Because I know what I want it to do. I want it to feel like the whole group is moving together, not like everyone is waiting for me to tell them when to start.

She says she joined the group because she liked the feeling of several people finding the same rhythm. She enjoys getting a difficult passage right, and she still likes the little satisfaction of being the person who notices a mistake first. But if she spends all her time correcting the transition, she misses the part she joined for.

**TARA:** I like getting it right. I also like playing it. Sometimes I forget those are meant to happen in the same room.

She tries the phrase again, softer this time. It is not a performance and she does not ask me to judge it. She seems pleased simply to hear the part without stopping halfway through to inspect the pause.

**CANDY:** That sounded like you were enjoying it again.

**TARA:** Don't make a big thing of it. I might become unbearable.

She grins and puts the phone away. The next rehearsal can answer the question about the transition. For now, she has remembered that the music is more than the problem she has been trying to fix.

**TARA:** That's better than asking which one they like. At least then we're listening for the same thing.

She says she wants to be able to bring an idea she cares about and still let someone else have a better one. If the group finds a stronger transition, she wants that to be because they have heard what it does, not because she has spent the most time defending it.

I ask whether she will be disappointed if they choose the shorter pause.

**TARA:** Maybe for five minutes. Then I'll get over myself.

She smiles at her own answer. The recordings remain in the folder. She does not send a preview or ask for an immediate response. At the next rehearsal, she will let the group hear both excerpts in sequence and test the transition with the instruments together.

For a moment, she listens to the quiet room as though it might contain the missing entrance. Then she laughs.

**TARA:** I'm doing it again. Trying to rehearse everyone else's part in my head.

**CANDY:** At least you caught yourself.

**TARA:** That's progress, apparently.

She puts the phone away. The unfinished versions no longer look like evidence that she has failed to decide. They are material she can bring to the people whose timing matters.

**Continuity:** This is Tara's first mainline rehearsal-process scene. She independently decides to bring both versions to rehearsal; Candy's conversational response does not create a hidden choice or friendship flag. It does not establish that the group has chosen a final arrangement. C2-37 remains the later post-trial follow-up where Tara reflects on the group's actual response. No other group member is physically present.

---
## C2-49 — The page before the notice

**Provisional window:** Thursday 18 June, afternoon.  
**Location:** Shetty home.  
**Cast:** Isha; Candy.  
**Mainline role:** Establish Isha's design instincts before she tests the actual trial notice in C2-22. This is a personal conversation and a small prototype, not a finished assignment.

**First-meeting recovery:** If Candy has not met Isha before this scene, she introduces herself before showing the page: **ISHA:** I'm Isha. I live here with my parents. You're staying with your grandparents, right? I don't think we've properly met. Set `met-isha` and the first-meeting memory. Keep the exchange brief; this is not a romance beat.

Isha has a sheet of paper on the table with three blocks of text and a few lines around them. She has not written the words yet. She is comparing the space each block might need.

**ISHA:** I know what I want the page to say. I don't know what someone will read first.

She has been looking at the noticeboard near the square. Some sheets are easy to read up close but not from the path; others have large headings and tiny details. She has not been asked to redesign it. She is thinking about how she would approach the problem if the residents wanted help.

**CANDY:** Would you make a new notice?

**ISHA:** Not until I know what it needs to say. I don't want to make a beautiful page for information nobody has agreed on.

She draws three boxes:
- What is being tried.
- What people should know while using it.
- What has not yet been decided.

The third box is the difficult one. She draws a thin line beneath it, then erases the line. It makes the unfinished information look like a footnote.

**ISHA:** I keep putting the uncertain bit at the bottom because I don't know how to make it look important without making it look like a warning.

She tries placing the boxes side by side. The layout looks balanced, but it also makes all three pieces of information seem equally settled. After studying it, she writes a small heading above the third box: *Still being decided*. The first two boxes explain the current situation; the third shows where certainty ends.

**ISHA:** If I make the page look complete, people might think the decision is complete too.

She says visual hierarchy is not decoration. A large heading can make a temporary suggestion sound official, while a tiny note can make an important limitation look optional.

**CANDY:** So the page can accidentally sound more certain than the person who wrote it.

**ISHA:** Exactly. And then everyone blames the words, even though the layout helped create the misunderstanding.

She takes a photograph of the rough page for her own reference, then puts the phone down. She is not sending it to anyone. The exercise is about learning how the page behaves, not offering the residents a finished design.

I ask which version she prefers.

**ISHA:** The boxes are easier to scan, but I like giving the undecided part its own heading. I need to see whether both can work without making the page crowded.

She places the drafts beside each other. The difference gives her a clearer test: can someone understand what is happening, what people need to know and what remains open without confusing one for another?

She does not want to turn the neighbourhood notice into a portfolio piece. The square belongs to the people who use it. If the residents ask for help later, she can show them a draft and listen to what they need. Until then, the exercise remains hers.

**ISHA:** I can make a blank space look intentional. I can't make an undecided answer true.

She puts the page on the wall at eye level and steps back towards the doorway. From the table, the boxes looked balanced. From here, the heading is easy to see but the third box nearly disappears.

**ISHA:** If someone is walking past, they won't read it the way I do while I'm sitting here.

She asks me to stand near the doorway and look again without telling me what she changed. From there, I can see the first heading, then the second. The third box is still easy to miss, even though I know it is there.

**ISHA:** If you had not seen the draft, what would you think was already decided?

I look at the page for another moment. The first two boxes seem like instructions, while the third looks like a note added afterwards.

**CANDY:** I'd think the last part was less important. Maybe something they can decide later if they have time.

Isha looks at the page, then at the space between the boxes. She moves the third one higher and shortens the first heading. The page becomes less symmetrical, but its reading order is clearer. She changes the label to *What remains open* and moves the explanation beneath it, so the uncertainty is visible without looking like a warning.

She asks me to step back again. This time I can tell what is being tried, what people need to know and which part has not been agreed. The wording has not changed much; the order has.

**ISHA:** That's the difference. I know what I meant. The page has to make it clear without me standing beside it.

She writes a reminder at the bottom: *Test with someone who has not seen the draft.*

**ISHA:** I'd rather hear that it's confusing while it's still easy to change than after someone has printed twenty copies.

She slides the sheet into her folder. It is not a public notice and has not been approved by anyone. She has found a useful way to test information before making it attractive, and she may keep practising even if the residents never ask her to help.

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

**AJJI:** Ayyo, I have a list. I also have eyes. The list doesn't know what the vegetables look like today.

On the way, she tells me what she expects to buy, but the order changes as she remembers what is already at home. She is not asking me to carry the bag or keep track of the prices. She wants company, and she seems happy to explain the small decisions as they occur.

The market is easing towards its quieter afternoon stretch. Ramesh is serving customers and weighing produce at his stall. Leela is packing the last bundles and checking the greens at the next one. A man near the entrance is negotiating over a basket of bananas while a child waits beside him, looking at a packet of biscuits.

Ajji greets Leela by name. They exchange a quick remark about the weather and a relative who has been away. Leela asks whether Ajji is buying for the whole household today. Ajji says only for the next couple of meals. Leela nods and continues packing a bundle for the customer waiting beside her.

Leela glances at me as she ties the paper around the greens.

**LEELA:** Is this your grandson? He's grown.

Ajji says yes. Leela smiles, says hello, and turns back to the next customer. She is busy, but the greeting is familiar enough to make it clear that Ajji has been coming here for years.

Ajji checks the greens, turns one bunch over and sets it back.

**AJJI:** These are fresh, but I don't need this much.

Leela says she can make a smaller bundle. She unties the larger one, separates the leaves that have begun to soften at the edges and checks the stems before folding the paper around the amount Ajji asked for. The movement is quick and practiced; she keeps the fresher leaves together rather than pressing everything into one tight packet.

**LEELA:** I used to make the same size for everyone. Then half the people would tell me it was too much, and the other half would ask why I had made it so small.

Ajji smiles. She says the quantity depends on how many people are eating and what else is already in the kitchen. Leela says she has learned to ask instead of guessing. Some customers want enough for two meals; others want only what they can finish that evening. She does not treat a smaller purchase as a complaint or a larger one as a better sale.

Ajji asks whether the leaves will keep until the following day. Leela says they will if kept wrapped in a damp cloth. Ajji nods and chooses the smaller amount.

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

We move towards the fruit stalls. Ajji pauses at a display of guavas. She presses one gently and asks the seller which ones will be ready today and which need another day. He points out a smaller pile. She chooses two from it. The seller tells her the softer one should be eaten first. Ajji says she knows, then asks him to tell her again next week when she inevitably forgets.

**AJJI:** If I buy the ones that need another day, I have to remember them tomorrow. I would rather buy what we can eat now.

She asks whether I want anything from the market. I say I can carry the bag, but she tells me to walk beside her instead of trying to take everything. At the first stall she chooses something familiar, then pauses at another display and asks the vendor which variety is easiest to eat today. She does not turn the choice into a challenge. If I want to try it, we can bring a small amount home; if not, she has already found what she came for.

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

**Continuity and consequence:** Ajji's market familiarity is shown through existing recurring vendors Ramesh and Leela, without inventing a new business or permanent shopping schedule. This story visit counts as discovering the market: set the existing `visited-market` flag if absent, so the scene itself unlocks the existing map entry. Candy's purchase choice may be recalled in a later meal scene only if that item is actually used. Do not create a chore, household-duty flag or new recurring market event from this encounter. The scene is a shared outing, not a test of whether Candy remembers childhood details.

---

## C2-51 — The sample in the daylight

**Provisional window:** Thursday 18 June, morning.  
**Location:** Morning market.  
**Cast:** Ananya; Candy. Market vendors remain incidental.  
**Mainline role:** Continue Ananya's independent interior-design work. Show how she translates a client's vague feeling into practical questions, without turning Candy into her client or asking him to solve the design.

I notice Ananya near the edge of the market, standing just beyond the shade of a fabric awning. A cloth shopping bag hangs from one hand; in the other she holds a flat envelope with two sample cards resting on top.

She holds one card against the daylight, then moves it beneath the awning.

**ANANYA:** Ayyo, this is a ridiculous place to compare these.

She says it is also the best light she has had all morning. The warmer sample looks pale in the sun and richer in the shade. The cooler one appears crisp against the white envelope, but makes the wooden cabinet in her phone photograph look darker.

I ask what she is choosing.

The client wants a room to feel quieter. Several people use it at different times: one reads there, another takes calls, and the family sits together in the evening. They first asked for a new colour scheme, but Ananya realised that the room's noise was not only visual. People cross through the middle whenever someone needs to reach the window.

**ANANYA:** They asked me to make it calmer. I could give them a softer colour and still leave the room annoying to use.

She says the samples matter, but they cannot settle the brief by themselves. The client likes the warmer one in a photograph. Ananya wants to understand what they like about it before deciding whether that warmth belongs on the walls, in the lighting or somewhere else.

**ANANYA:** A sample card is a question. It isn't the answer.

She has asked to see the room when it feels most crowded. She wants to observe where people sit, when they move, and whether anyone has to shift furniture before using the space. The client had suggested replacing a table because it looked too large. On an earlier visit, Ananya noticed that the chairs were pushed close to the wall; pulling them out sent them into the walking route. Moving the chairs might solve more than buying a smaller table.

**ANANYA:** I don't want to sell someone a new table when moving the old one might be enough.

A vendor calls to ask whether she wants another bag. Ananya folds the samples into their sleeves and buys a small amount of vegetables. She thanks him and steps aside for the next customer.

She tells me the client initially described the room as "too busy". That phrase could mean too many colours, too many objects, too much movement or simply that nobody has a comfortable place to sit. Ananya had sent a few questions before choosing any materials. The answers changed the direction of the work.

The client had assumed the table was the problem because it was the largest object in the room. But when Ananya asked which part of the day felt most difficult, the answer was the evening, when two people wanted to talk and another needed to pass through to the window. The table was not necessarily too large. Its position and the chair route were making the room feel crowded.

**ANANYA:** If I replace the table, I might spend their money and leave the actual problem where it was.

She says the next visit will be about testing the room's use before recommending a purchase. She can bring the warmer sample and a second lighting reference, but she wants to see the room at the hour the family described. A colour that feels calm in the morning may look dull beneath the evening light. A chair that appears small in a photograph may still block the route when someone pulls it out.

I ask whether clients usually know how to explain what they want.

**ANANYA:** Sometimes. Sometimes they know exactly what bothers them but use the wrong word for it. That's not their fault. It's my job to ask enough questions before I start solving the wrong problem.

She tells me about a client who asked for a "minimal" room but later explained that they did not want to lose the objects they had collected over years. They wanted less visual clutter, not an empty room. Ananya had to understand what mattered to them before deciding what could move.

She says that is why she keeps asking people to show her how they use a room. A design can look elegant and still make someone feel they have to ask permission to sit down, move a chair or leave a book where they can find it.

**ANANYA:** The room belongs to the people living in it. I'm there to make it work better for them, not make them live inside my photograph.

She puts the sample cards away. The warmer one remains a possibility, not a decision. She will compare them in the actual room and explain the trade-off before recommending anything.

Her phone lights up with a reminder for the next call. She checks it, then slips the envelope into her bag. The market is busy around us, and she has not turned the conversation into a client consultation. She has simply let me see how she thinks when a brief sounds simple but the answer may be somewhere else.

**CANDY:** You ask more questions than you give answers.

**ANANYA:** That's usually cheaper for the client.

She smiles and slips the samples into the side pocket of her bag, separate from the vegetables. The room remains unchanged for now; she has a clearer question for the next visit, not a decision she needs to make in the market.

She checks the time and looks at the shopping bag.

**ANANYA:** I have to get these home before I forget what I bought. Then I have a client call. A glamorous life.

She says it with a smile, not as a complaint. Her work and household routine are travelling together this morning, and neither needs to become Candy's responsibility.

Before leaving, she asks whether I have started noticing how people arrange the rooms and spaces they use. I say I am beginning to notice that the same place can feel different depending on what someone is trying to do.

**ANANYA:** That's a good place to start. Just don't assume you know the answer because you've noticed one thing.

She heads towards the lane with the groceries and the envelope held separately. The client will decide what belongs in the room. Ananya's work is to make sure the choice responds to how the room is actually lived in.

**Continuity:** This is a separate professional-life scene from C2-19's square-layout drawings and C2-46's client-room follow-up. It does not create a new client NPC, a new business, a design contract for Candy or a friendship/romance shortcut. Ananya's client work remains hers.
---

## C2-52 — The window table changes hands

**Provisional window:** Wednesday 17 June, afternoon.  
**Location:** Corner Café.  
**Cast:** Nikhil, the café owner; Candy. Other customers remain unnamed and incidental.  
**First-meeting recovery:** If the existing `cafe-talked-to-nikhil` flag is absent, Nikhil introduces himself after his opening explanation: **NIKHIL:** I'm Nikhil, by the way. I run the café. Candy gives his name. If `cafe-talked-to-nikhil` is already present, omit the introduction. No new Nikhil-specific flag is created.  
**Mainline role:** Give Candy a first unhurried café visit and establish Nikhil's practical hospitality. The café has its own rhythm; Candy is a customer, not a helper or a person who must solve a seating problem.

The café is cooler than the lane outside. The ceiling fan turns slowly above the tables, and the smell of coffee sits beneath the sharper scent of something toasted. A spoon taps once against a glass near the counter.

Nikhil is clearing a small table by the window. A book lies open beside an almost-empty glass. He lifts the glass, checks the table and leaves the book where it is.

**NIKHIL:** The woman at the window table has stepped out to take a call. She asked me to keep an eye on her book for a minute.

He says it because I am looking at the empty chair, not because he expects me to wait. There are other tables free: one near the counter, one against the side wall and a smaller one where the fan reaches only when it turns in the right direction.

A customer comes in behind me and looks at the window table. Nikhil explains that the person who was sitting there will probably be back shortly. He does not tell the customer to wait. The man glances at the side-wall table and says that one will do.

Nikhil clears a few crumbs, brings over a glass of water and returns to the counter. The customer unfolds a newspaper. Nobody has had to decide who deserves the better seat.

I take the smaller table near the counter. It is not the most comfortable place in the room, but it gives me a view of the entrance and leaves the quieter tables free. Nikhil brings the menu and lets me read it without standing over me.

The woman returns while I am still deciding. She thanks him, slides into the window seat and checks the page where she left off. The customer at the side wall has already opened his newspaper. The two people have found different places without needing a rule about who should move.

**NIKHIL:** What can I get you?

I order a drink and ask whether the window table is always the most popular.

**NIKHIL:** Depends on the hour. In the morning people want to be near the door so they can leave quickly. In the afternoon they like the light. In the evening, families sometimes push two tables together and then spend five minutes deciding who sits where.

He says he remembers a few preferences, but he does not keep a fixed list. Some people like the window because they can watch the lane. Others choose the side wall because they would rather not feel as though the whole room can hear them. A table can be someone's favourite without becoming theirs.

A customer near the counter asks whether the bakery delivery has arrived. Nikhil says it has not, but he expects it later. The customer asks him to keep one item aside if it comes. Nikhil says he can try, but he will not promise to hold it indefinitely. The customer laughs and says that is fair.

**CANDY:** Do you remember what everyone orders?

**NIKHIL:** Some people make it easy. Same thing, same time, same table. Others change their mind when they see the menu. I remember what helps, not every detail.

He says the difficult part is not that people want different things. That is normal. It becomes difficult when someone expects him to know what they want without asking, or assumes that a small favour will remain available all afternoon.

He gives the counter a quick wipe, then checks the water jug. It is nearly empty. He fills it and places it back where customers can reach it. The work is small and continuous: clearing a glass, answering a question, noticing when a table needs another chair. He does not describe any of it as special.

I ask whether he ever gets tired of the requests.

**NIKHIL:** Of course. Usually when three people ask for three different things at once. But that's the job. I get more tired when someone is unhappy and refuses to tell me why.

He says he would rather hear that the fan is too strong or the tea is too sweet. Those are things he can understand. He cannot do much with a person who sits quietly, says everything is fine and then leaves annoyed.

A customer at the side wall raises a hand. Nikhil goes over, listens, then looks at the glass on the table.

**CUSTOMER:** It's a little sweeter than I expected.

**NIKHIL:** Would you like me to make another?

The customer looks at the drink, considers it and says it is already more than half-finished. They are not asking for a replacement; they only wanted to mention it.

Nikhil asks whether the problem is the sweetness or the strength. The customer says the tea itself is fine, just a little less sugar next time. Nikhil nods and repeats the preference back, making sure he has understood. He does not promise that he will recognise the customer or remember the request every time. He says they can mention it when they order, and he will make it that way.

**NIKHIL:** Better to ask than guess. If I make it less sweet without checking, someone else will tell me I've ruined their tea.

The woman by the window turns a page. Nikhil glances towards her table, then looks away again. He says some people come in because they want a little conversation; others only want somewhere to sit and read. He tries to stay available without making a quiet customer feel as though they have to keep responding to him.

**NIKHIL:** If they need something, they can ask. If they don't, the table is doing its job.

The woman by the window closes her book. She puts the glass on the tray and thanks Nikhil again for keeping her place. He nods, takes the tray and clears the table after she leaves. The newspaper customer is still reading. Someone else comes in and chooses the window seat without asking whether it is the best one.

I finish my drink. Nikhil asks whether I want another or whether I am heading out. There is no pressure in the question; he is checking whether to leave the table as it is or clear it.

**CANDY:** I'm heading out.

**NIKHIL:** All right. Come by when you feel like it.

He collects the glass and returns to the counter. I have not become a regular in one afternoon. I know his name, the café's quieter table and the fact that the window seat is not promised to anyone. That is enough to make the place feel less unfamiliar the next time I pass it.

As I step outside, the heat feels stronger than it did when I came in. Through the window, the customer with the newspaper has moved to the table near the counter. Someone else is sitting where he was. The café keeps changing hands in small ways, without making a ceremony of any of them.

**Continuity and consequence:** This is a first unhurried café visit, not a new friendship milestone or a café-management task. The scene itself counts as café discovery and sets the existing `visited-cafe` flag if absent. Because this scene includes a conversation with Nikhil, it also sets the existing `cafe-talked-to-nikhil` flag; do not require the separate free-roam discovery activity or conversation first. Do not create a permanent reservation, table ownership, customer roster or new Nikhil-specific flag. Nikhil remains busy during the evening closing period; this scene uses his established all-days afternoon availability.

---

## C2-53 — The question that can wait until morning

**Provisional window:** Tuesday 23 June, evening.  
**Location:** Devika's home.  
**Cast:** Devika; Candy. A client remains an unnamed message and is not introduced as a recurring NPC.  
**Mainline role:** Show Devika's professional life outside the shared-space agreement, while giving her a private evening that is not entirely organised around work. Candy is a visitor, not her adviser or assistant.

Devika is at the dining table with a laptop open and a notebook beside it. A glass of water sits near the edge. She is reading a printed page with a pencil resting across the margin, comparing it with something on the screen.

She looks up when I arrive.

**DEVIKA:** I'm almost done. Unless this page has decided to become longer while I wasn't looking.

She saves the document and closes one tab. Another remains open with a few lines highlighted. She says she is checking a client's draft before sending it back tomorrow. The question is small, but the answer depends on a paragraph she has not finished reviewing.

Her phone vibrates. She glances at the message and turns the screen towards herself again.

**DEVIKA:** That's the same question in a different sentence.

I ask what the client wants.

She explains that the client has asked whether a change to one line is acceptable. The message ends with *should only take a minute*. Devika gives a quiet laugh, not an angry one.

**DEVIKA:** It might take a minute to type. It might take twenty minutes to understand what the minute is attached to.

She turns the printed page towards me, though she keeps one finger over the client's details. The sentence in question is short. One version says that a request *may be considered*; the suggested edit says it *will be accommodated*. The difference is only a couple of words, but the second version sounds like a promise.

**DEVIKA:** If I say the change is fine without reading the paragraph around it, I might be approving something the rest of the document cannot support.

She points to the sentence above it. That one describes the conditions under which the request can be made. The next paragraph explains who has to review it. The client's edit would skip over both and make the outcome sound automatic. Devika is not saying the request should be refused. She is saying the wording needs to match the process the document actually describes.

I ask whether she can simply replace the sentence with something clearer.

**DEVIKA:** Probably. But I need to know whether the client wants to change the process or only the wording. Those are different jobs, and I shouldn't quietly do the first while they're asking me to do the second.

She makes a small mark beside the paragraph and leaves the proposed sentence untouched. The question is now clear enough to review tomorrow, but not something she can answer responsibly from a message preview.

She says the request is reasonable. The client is trying to finish their own work and remembered the question late. But she has already said she will review the whole draft tomorrow. If she answers this line now without reading the surrounding section, she may give an answer that sounds more certain than it is.

**CANDY:** Then don't answer it tonight.

**DEVIKA:** I don't need to answer it tonight. I should probably let them know I've seen it, though.

She opens the message again. There is a second line: *Sorry, just thought I'd ask while I remembered.*

Devika reads it twice, then sets the phone beside the notebook.

**DEVIKA:** I've done that to people. Sent something because I was afraid I'd forget, then realised it was late. Now I try to say whether I need an answer or whether I'm just leaving a note.

She types a short reply: she has seen the question, will check it with the full paragraph tomorrow, and will get back to the client after that. She reads it once before sending. No apology, no long explanation, no promise to look at it before bed.

The phone goes face down.

**DEVIKA:** That's better. They know it hasn't disappeared, and I haven't pretended to review something I haven't reviewed.

She closes the laptop. The document will still be there in the morning. For a moment she looks as though she might reopen it, then reaches for the glass instead.

**CANDY:** Do you always find it difficult to stop?

**DEVIKA:** Not always. Just when something is nearly finished. That's when I start convincing myself that another ten minutes will make the whole thing disappear.

She says she likes her work. She likes reading something carefully and finding the one sentence that makes the rest of a document clearer. But she has learned that being reliable does not mean being available every minute. A rushed answer can create more work for both people.

She does not turn this into a lecture. She puts the pencil in the notebook, closes it and asks whether I have eaten. I say I have. She offers tea, and I accept.

While the water heats, she steps out onto the balcony. A small pot has been pushed close to the edge, where rain has been reaching it. She moves it back and turns it so the newer leaves face the light.

**DEVIKA:** This one has been pretending to die for a month. Now it has decided to continue.

I ask whether she knows what it is called.

**DEVIKA:** I did. I have a note somewhere. The plant seems to be doing perfectly well without my remembering its name.

She checks the soil with one finger. The balcony has a handful of plants in mismatched containers. Some were bought because she liked how they looked; others were given to her. She says she used to bring home anything that caught her eye, then wonder why it struggled in the conditions she had. Now she asks what a plant needs before deciding where it belongs.

**CANDY:** More research before acquisition?

**DEVIKA:** Don't make it sound like a procurement department.

She smiles and moves the pot a little farther from the rain. One leaf has a small tear near its edge. She notices it, but does not remove it.

**DEVIKA:** I used to cut every damaged leaf off. Now I wait a bit. Sometimes the plant sorts itself out.

The water finishes heating. We take the tea inside. Devika leaves her phone where it is and sits down without opening the laptop again. The conversation moves to the weather and the plants; the client is not mentioned again.

A paperback lies beside the notebook. Its cover is worn along one edge, and a folded receipt is marking a page near the middle. Devika notices me looking at it and moves the book away from the damp ring left by her glass.

**CANDY:** Were you reading before the message came?

**DEVIKA:** I was trying to. Then I made the mistake of checking my phone.

She opens the book to the marked page, reads a few lines silently and closes it again.

**CANDY:** Not good?

**DEVIKA:** I haven't decided. That's why I'm supposed to keep reading.

She says she prefers something she can put down without having to remember a list of details. After a day spent checking wording, she does not always want another thing that asks her to concentrate in the same way. Sometimes she reads three pages. Sometimes she reads thirty. She does not count either as a failed evening.

**CANDY:** So the book doesn't get a deadline.

**DEVIKA:** It would be a very poor book if it started sending reminders.

The reply is dry enough that I laugh. She opens it again, but does not immediately return to the page. She asks whether I have found a quiet place in the house where I can sit without being interrupted. I say the veranda is usually quiet, though somebody is almost always moving through the kitchen. She says that sounds like a useful kind of quiet: not empty, just familiar.

She reads another few lines while I finish my tea. The silence does not feel like a conversation that has run out. It is simply a few minutes in which neither of us needs to fill the room with something to say.

Before I leave, her phone lights up once. She glances at it. It is only a reminder she set for the next morning.

**DEVIKA:** Aytu. Tomorrow is soon enough.

She puts the phone aside and returns to her tea. The work is still there, but the evening belongs to something else now.

**Continuity:** This is a personal work-boundary scene, separate from Devika's shared-space wording in C2-43. Do not make Candy responsible for managing her client, create a new client character, imply a legal emergency or grant Devika authority over the neighbourhood agreement. Devika independently decides to acknowledge the message and review the document tomorrow; Candy's conversational response changes tone only and creates no hidden player choice or professional obligation.

---

## C2-54 — The last tray isn't the last batch

**Provisional window:** Sunday 21 June, afternoon.  
**Location:** Kavya's Bakery.  
**Cast:** Kavya, the baker; Candy. Other customers remain unnamed and incidental.  
**First-meeting recovery:** If the existing `bakery-talked-to-kavya` flag is absent, Kavya introduces herself after her opening line: **KAVYA:** I'm Kavya, by the way. I run this bakery. If the flag is already present, omit the introduction. This conversation sets the existing `bakery-talked-to-kavya` flag; no new meeting flag is created.  
**Mainline role:** Introduce Kavya's everyday business rhythm through a small decision about timing and waste. Candy is a customer, not an assistant manager.

The bakery is warm near the ovens and cooler by the front window. A tray of small buns sits behind the glass. There are only a few left, and Kavya has placed a small card beside them rather than taking the tray away.

She is writing in a pad when I step inside.

**KAVYA:** If you're looking at the buns, there are still a few. If you're looking at the empty space beside them, that's tomorrow's problem.

She says it with a quick smile. I ask whether she is making another batch.

**KAVYA:** I haven't decided. The morning was busy. The afternoon is quieter, but not finished.

A customer near the door asks whether there will be more buns later. Kavya says she might make a smaller batch, but she cannot promise until she has checked how much time the dough needs and what else is left to prepare. The customer says she may come back if there are any, then leaves without asking Kavya to hold one.

Kavya watches the door close, then looks at the tray again.

**KAVYA:** That's one person who might come back. It's useful to know, but it isn't the same as knowing how many people will want them.

She turns the pad around. It has a few short notes: what she baked in the morning, what sold, what remains and which items people asked about. It is not a complicated ledger. She keeps it because the tray in front of her can look almost empty while the notes remind her how quickly the morning moved.

She says the morning crowd is different from the afternoon crowd. Some people want something they can eat while walking. Others come after lunch and buy a small packet to take home. The same item can sell quickly one day and sit untouched the next.

**KAVYA:** I used to think a popular item would always be popular at the same hour. It doesn't work like that.

**CANDY:** You could just make a lot. People will buy them.

**KAVYA:** Maybe. Or I'll be eating buns for two days and pretending that's a business plan.

She checks the time needed for another batch against the remaining work. The dough needs time, and she does not want to prepare more than she can sell while it is fresh. A full second tray would be a guess made too early. A smaller one would leave room for the customer who asked without turning that single question into a guarantee.

A customer comes in and asks whether the coconut biscuits are fresh. Kavya says they were made that morning. The customer buys a small packet and leaves. Kavya makes a note, then looks at me.

**KAVYA:** Are you taking something home, or just checking what survived the morning?

I say I should take something for the house. She points to the coconut biscuits. They came out later than the buns, so they are the freshest item on the counter. I ask whether there will be more tomorrow. She says probably, but she will decide after checking what is left at closing. She packs a small packet without insisting that I buy more.

By then, she has settled on a smaller second batch of buns. The people who asked may return, and there is still enough afternoon for a short bake. She writes the quantity on the pad.

**KAVYA:** A smaller batch gives me room to be wrong without throwing away half the work.

She says the decision is not only about money. She dislikes wasting ingredients and time. If she makes too little, someone may miss out; if she makes too much, the food is no longer at its best the next day. There is no perfect number, so she adjusts the next batch to what she has actually seen.

I ask whether she enjoys the busy mornings more than the quiet afternoons.

**KAVYA:** They're different. In the morning, I move quickly. In the afternoon, I can finish one thing properly before the next person comes in.

She turns the small card beside the tray so it faces the entrance again. The remaining buns are still available, but nobody has been promised another batch. She moves the tray away from the front display so she can clear the counter and prepare the dough.

Before I leave, she asks whether the biscuits are for me or for the house. I say they are for the house, and she wraps them so they do not get crushed. The next customer arrives before I reach the door. Kavya turns to them with the same quick attention she gave me. The bakery continues, and the next batch is her decision to make.

A little later, the customer who asked about the buns returns. She looks at the tray and notices that the remaining pieces have been moved away from the front.

**CUSTOMER:** I thought you might have made another batch.

**KAVYA:** I have started one. It won't be ready immediately.

The customer glances at the small card, then asks whether Kavya can keep two aside when they are done. Kavya looks towards the oven and checks the time written in her pad.

**KAVYA:** I can tell you when they're ready if you're still here. I can't promise to hold them until evening.

The customer considers this, then says she may come back after finishing an errand. Kavya nods. She has not refused the request; she has explained what she can realistically offer. When the customer leaves again, Kavya writes a small mark beside the batch note. It is a reminder of interest, not a guaranteed sale.

I ask whether she could have promised to keep the buns aside.

**KAVYA:** I could say the words. Then I'd have to remember who asked, how many, when they're coming and whether the batch is ready. If I promise too much, I spend the afternoon managing promises instead of baking.

She checks the dough. It has begun to rise, but it needs more time. She does not press it down or rush the next step because a customer may return. The batch has its own timing, and the oven has other work to do before it can take the buns.

I ask whether she ever gets the quantity exactly right.

**KAVYA:** No. If I get it right every day, I'll start believing I can predict people. That's when I'll make a ridiculous amount.

The first tray has cooled enough to move. Kavya breaks one bun open, checks the centre and sets it on a small plate.

**KAVYA:** This one is right. The next batch might need a little less time because the oven is holding heat.

**CANDY:** You check every batch like that?

**KAVYA:** Not every piece. I check enough to know whether the oven is behaving the way I expected.

She says the written recipe gives her a starting point, but the room temperature, the dough and the oven do not behave exactly the same every day. If she follows the timer without looking, she can get a tray that is technically finished but not the texture she wanted. She has learned to notice the smell before the colour gets too dark, and to check the centre rather than trusting the surface.

**KAVYA:** A recipe helps me repeat something. It doesn't do the looking for me.

She writes a short note beside the batch time: *check centre before the last minute*. It is not a new recipe or a special item. It is a reminder about what this oven has done today. The next batch can use the same ingredients and still need a slightly different finish.

I ask whether customers notice the difference.

**KAVYA:** Some do. Some only know they like it. That's enough. I don't need to explain the oven to everyone who buys a biscuit.

She puts the checked bun aside for herself and wipes the small plate. The work returns to its ordinary pace. She has made one adjustment because she saw something, not because a customer demanded a different product.

The light outside changes before I reach the door. A thin grey band moves across the window, then the first heavy drops strike the awning. The sound grows quickly, turning the street into a soft blur of water and moving leaves. Kavya glances towards the entrance and shifts the tray farther from the open side of the counter. She does it without rushing; the rain is sudden, but she has seen this kind of afternoon before.

**KAVYA:** There it is. The sky waited until I started the next batch.

She checks that the front mat is not curling up where water is blowing in. The walkway remains clear, and she moves one small display card away from the edge so it will not get damp. Outside, a scooter slows near the bakery and continues when the rider sees the rain has become heavier. Someone under the awning folds an umbrella that has turned inside out, gives it a small shake and waits for the road to ease.

The air inside changes. The warmth near the oven is still there, but the open door brings in the smell of wet dust and leaves. Kavya checks the dough again. It has risen, but the surface feels softer than it did earlier.

**CANDY:** Does the rain change the batch?

**KAVYA:** The rain doesn't change the recipe. The air can change how the dough behaves. I watch it, then decide whether it needs more time.

She presses one fingertip lightly into the dough and watches how quickly the mark settles. **KAVYA:** If I keep changing the recipe every time the weather changes, I'll never know what actually helped. First I check what the dough is doing. Then I change one thing if I need to.

She leaves the tray where it is and closes the oven door. The rain is loud enough that the customer outside has to lean closer when asking whether the buns are ready. Kavya tells her they need a little longer. The customer says she can wait under the awning for a few minutes, then asks whether she should come back later.

**KAVYA:** You can wait if you like. I won't ask you to stay. I'll tell you when they're ready, but I can't promise the rain will stop before then.

The customer nods and returns to the shelter. Kavya does not keep looking at the door to see whether she is still there. She checks the oven, wipes a small patch of water from the counter and finishes the task she had already started.

I ask whether the rain usually brings more people into the bakery.

**KAVYA:** Sometimes. Some people come in because they were already nearby. Others wait until it passes. One shower isn't a forecast.

A few minutes later, the customer under the awning checks the road and decides to leave before the rain becomes heavier again. She waves through the glass. Kavya raises a hand in reply, then returns to the oven. The batch is still rising. Nobody has been disappointed by a promise she never made.

The shower eases as quickly as it arrived. Water runs along the edge of the road, carrying a few leaves towards the drain. Kavya waits until the entrance is no longer being sprayed before moving the tray back to its usual place. She checks the dough once more and decides it needs a little longer. The decision is small, but it belongs to what she can see now, not to what she expected when the afternoon began.

I take the packet of biscuits and move towards the door. Behind me, Kavya sets the next tray in place and checks the timer. The bakery's rhythm is made of decisions that look small from the counter: what to bake, when to stop, what to promise and what to leave open. She is not trying to make every customer happy in advance. She is trying to make good food without pretending she can know exactly what the day will bring.

**Continuity:** This scene uses Kavya's established all-days morning/afternoon bakery schedule. The story visit itself counts as bakery discovery and sets the existing `visited-bakery` flag if absent. It also sets `bakery-talked-to-kavya` after the first-meeting introduction above. It does not require a separate free-roam discovery activity, create a stock-management system, a player job, a recurring purchase obligation or a new named customer. Kavya's decision to make a smaller batch belongs to her; Candy's purchase choice is a light local-familiarity callback only.

---

## C2-55 — The walk that can turn back early

**Provisional window:** Wednesday 24 June, afternoon.  
**Location:** Lake walking path.  
**Cast:** Ajja; Candy. Other walkers remain unnamed and incidental.  
**Mainline role:** Let Candy join one of Ajja's established lake walks and see a part of his life that does not revolve around hosting family. The walk has no destination or task to complete.

Ajja is already near the gate when I come out. He has his walking shoes on and a folded handkerchief tucked into one pocket.

**AJJA:** I'm going as far as the lake. You can come if you feel like it.

He says it as an invitation, not a plan he expects me to accept. I fall into step beside him.

The road is still quiet. A scooter passes near the junction, and someone is sweeping the front of a shop. Ajja walks at a steady pace without checking whether I am behind him.

When we reach the lake path, the water is pale under the afternoon light. A few people are already walking. One man stands near the railing with a paper cup. Two women pass in the opposite direction, talking about something that happened at a school. A cyclist slows near the bend and rings the bell once before passing.

Ajja nods to one of the walkers. The man nods back but does not stop.

**CANDY:** Do you know him?

**AJJA:** I've seen him here for years. I know his face. I don't know what he does for a living.

They sometimes exchange a few words, usually about the weather or the path. That is enough for Ajja; recognising someone does not mean either person owes the other a conversation.

We continue along the water. Ajja points out a section where the path becomes uneven after heavy rain. He usually steps around it, but he does not know whether it has been repaired recently.

**AJJA:** I come here to walk. If I notice something, I can mention it to the right person. I don't need to turn every walk into an inspection.

I ask whether he comes here every day. He says he usually walks on Monday, Wednesday and Friday, with Sunday when the week allows. If he slept badly, the weather is unpleasant or something else needs doing, he stays home or changes the day.

When he first retired, he kept leaving the house at the same hour he used to. The walk was quieter then, and he would come home before the shops had properly opened. After a while he shifted it later. He liked seeing the lake in the afternoon, and there was no reason to keep following a workday clock once work had stopped.

**AJJA:** Took me a while to stop checking the time as if somebody was waiting for me.

He says it with a small shrug, then slows near a bench. A woman is sitting there with a small bag on her lap. Ajja waits until she looks up before asking whether the other end is free.

She says it is. He sits down, leaving a comfortable space between them. I remain standing for a moment, then sit on the low wall nearby.

The woman recognises Ajja and asks whether he has been walking less. He says he has been walking the same amount, but she may have changed her timing. She laughs and says she has been coming later because the mornings have been cooler.

They exchange a few ordinary remarks. She asks whether his grandson is visiting. Ajja says I am staying with them for a longer stretch this time. She looks at me and says I have grown since the last time she saw me. I do not know whether she remembers me or is simply being polite.

**WOMAN:** Did you used to come here with him?

I say I remember the water and the walk more clearly than the people. She says that is fair; the path looks different when you are small. She started coming regularly after her work hours changed. Some weeks she comes often; other weeks she misses several days.

Ajja lets the conversation settle without trying to keep it going. The woman checks her phone, puts it away and stands. She says she might see him later in the week. Ajja says perhaps and wishes her a good afternoon. She continues along the path.

When she has gone, I ask Ajja whether they know each other well.

**AJJA:** We've spoken here for years. Sometimes she comes earlier, sometimes later. I know her face and the kind of weather she complains about. That's about it.

He smiles. There are a few people he recognises along the path. Some stop for a conversation; others only nod. He does not seem disappointed when a familiar person is absent. Today, he had not expected to meet anyone in particular.

I ask whether he would miss the conversations if they stopped meeting.

**AJJA:** Yes, probably. I would wonder where they had gone. But I wouldn't go looking for them.

He says the woman has her own work and family, and he has his own day. They happen to use the same path. If they meet, they talk; if they do not, there is still the water and the walk.

He adjusts the handkerchief in his pocket and looks back towards the lake. A person turns back, a cyclist slows, someone pauses to tie a shoe and then continues. Ajja watches for a moment, then stands when he is ready.

We reach the point where the path curves back towards the road. Ajja asks whether I want to continue to the far end or turn back. We walk a little farther, then stop near the railing. A bird moves across the water and disappears behind the reeds. Ajja does not try to identify it. He says he used to know more of the local birds, but he has forgotten a few names.

We stand for a few minutes, then turn back without making the extra distance feel like an achievement. On the way home, Ajja asks whether I liked the walk. I say it was quieter than I expected.

**AJJA:** It depends on the hour. Some days there are more people. Some days you hardly see anyone.

He likes being able to come here without arranging to meet someone. If he sees a familiar face, he says hello. If nobody is around, the walk is still worth doing.

I ask whether he ever gets bored of the same route.

**AJJA:** Sometimes. Then I take the other side. I don't need to invent a new life every Wednesday.

He says the lake is not a place he has to show me. It is simply somewhere he goes. If I want to come again, I can. If I prefer another part of town, that is fine too.

When we reach the gate, he checks the time and says he will read the newspaper before dinner. I have seen a small part of his routine, and he has let me join it without turning it into a special occasion.

**Continuity:** This scene uses Ajja's established Monday/Wednesday/Friday afternoon lake-walk routine, with Sunday when the week allows. The other walkers are incidental and do not become new named NPCs. The scene must not create a daily walking obligation, a repair task or a promise that Candy will accompany Ajja again.

---

## C2-56 — Ravi uncle remembers the house

**Provisional window:** Tuesday 16 June, evening.  
**Location:** Ravi Stores.  
**Cast:** Ravi, the existing provision-store owner; Candy.  
**Mainline role:** Let Candy experience being recognised through his grandparents' everyday connections. Ravi remembers the family more clearly than Candy remembers him; the scene should be warm without pretending they were close.

The store is bright under its tube lights. A ceiling fan hums above the biscuit jars, and a small radio plays behind the counter. The shelves are close together, with packets of rice and lentils stacked near the back and household essentials arranged beside the counter.

Ravi looks up when I enter.

**RAVI:** Ah. You're Saraswathi aunty's grandson, aren't you?

I stop for a moment. He smiles as if he has already decided that I am.

**RAVI:** I thought so. You used to come here with your grandparents. Smaller than the counter, I think.

I say I remember the store, but not every visit.

**RAVI:** That's all right. You were here for the biscuits. I was the person asking your grandfather whether he needed anything else.

He does not seem offended that I cannot place him immediately. He asks how Ajja and Ajji are doing. I tell him they are well, and that I am staying with them for a longer stretch this time.

**RAVI:** Good. They like having someone around. Your grandfather still walks past in the mornings?

I say he does. Ravi nods. Sometimes Ajja buys something small; sometimes he only waves from the road. Ravi seems content with either.

He asks whether I need anything. I look at the shelves. I came in because I wanted to see the store properly, but now that I am here I realise I do not have a particular item in mind.

**CANDY:** Has the store changed much?

**RAVI:** Enough that you won't find everything where you remember it. Not that you were old enough to remember the shelves.

He points towards the back. The rice and flour used to be on the other side. He moved them after changing the counter layout. The biscuit jars are still near the front because children can see them, though he says he has learned not to keep the expensive packets on the lowest shelf.

**RAVI:** People get used to a place. If I move everything at once, they'll spend a week asking where their usual things have gone.

A customer enters and asks for a particular packet. Ravi reaches towards its usual shelf, then notices the space is empty. He checks the stock list and says the delivery should arrive tomorrow. The customer asks whether another brand is similar.

Ravi takes down two packets and explains the difference: one is cheaper but has a slightly different texture; the other is closer to the familiar brand but costs a little more. He does not steer the customer towards the expensive one. The customer chooses the smaller packet of the familiar brand and leaves.

Ravi puts the other packet back.

**RAVI:** If I don't have what someone came for, I should say so. Making them buy something they don't want only means they won't trust me next time.

I ask whether he remembers every customer.

**RAVI:** Every name? No. Sometimes I remember what they usually buy. Sometimes I remember a face. Sometimes I only remember that someone asked me to keep a thing aside and I must check whether I actually did.

He says he remembers my grandparents because they have been coming to the store for years. He remembers me as a child only in pieces: a small figure near the counter, a question about biscuits, and a habit of looking at the shelves while the adults talked.

**RAVI:** You don't have to remember me. I remember the house. That's enough to start.

The sentence is casual. He turns to straighten a stack of packets, leaving me room to decide whether to continue the conversation.

I admit that I remember the jars and the fan more clearly than the store itself. Ravi laughs and says the fan has been there longer than most of the shelves. He tells me which counter used to stand near the entrance, then asks whether I want to look around.

I ask what Ajja and Ajji usually buy. Ravi says he will not list their shopping for me. Ajji prefers checking produce herself at the market; the store is for the things that keep. He says that is how many households shop, each with their own habits.

I ask whether the neighbourhood has changed. Ravi says some families have moved, some children have grown up and some shops have changed hands. The lane is still familiar, but the people using it are not frozen in the same year. He notices the changes most when an old customer brings a younger family member.

**RAVI:** The shop stays in one place. The people don't.

He glances towards the entrance as another customer passes outside, then returns to the small stack he was arranging. He does not ask me to stay or find another reason to keep talking.

I ask whether he remembers what my grandparents usually buy because they have been regular customers for so long.

**RAVI:** I remember the broad things. I don't keep a list of their lives.

He says Ajji knows what she needs and will ask if she wants something kept aside. Ajja sometimes comes in for one item and leaves with another because he noticed it near the counter. Ravi can recognise their habits without assuming he has a right to know their plans.

He tells me that when a familiar customer comes in with someone younger, he sometimes remembers the child before the adult remembers him. That can be a pleasant way to begin a conversation, but he tries not to make the person feel they owe him a memory.

**RAVI:** People change. A child who came for biscuits is not still that child. I can say I remember the family. I can't tell someone who they were.

I look at the jars near the counter. I remember them because they were at my eye level when I was small. Now they are lower than my shoulder. The store has not changed its shelves to preserve my memory; I have simply grown past the height from which I used to see them.

Ravi notices where I am looking.

**RAVI:** You used to stand there and decide for a long time.

**CANDY:** I was choosing carefully.

**RAVI:** You were choosing between two packets that cost almost the same.

He laughs, and I do too. I do not remember the choice, but I can imagine the seriousness of it. Ravi does not insist that I should remember. He has given me a small picture of the old visits without claiming that we were close.

The customer leaves with the other items. Ravi returns to the counter and straightens the stock list. He says the shop has to keep changing with the people who use it, but not so quickly that everyone loses the place they know. He has moved the shelves, changed the counter and learned to order differently. The fan still turns above us.

**RAVI:** Some things stay because they work. Some stay because people like seeing them there. You have to know which is which.

I look around once more. The jars, the narrow aisle and the fan are familiar in a way that does not require me to remember every visit. I can begin again from here, as an adult who knows the shop is part of the neighbourhood, not as a child expected to recognise everything.

Ravi folds the stock list and puts it beneath the counter. He does not ask whether I will come back tomorrow. The store will be open when it is open, and I can return when I have a reason.

I leave without buying anything. Ravi simply says to come by whenever I need something.

**RAVI:** Tell your Ajji I said hello. And tell your Ajja the fan still works.

I say I will. Outside, the lane looks the same as it did when I entered, but I know one more person who belongs to its ordinary rhythm.

**Continuity:** Ravi is the established Ravi Stores owner already referenced by the provision-store activity. This story visit sets the existing `visited-provision` flag if absent, so the encounter also unlocks the existing map entry. Do not invent a new shop, new business system or a close childhood friendship. Ravi's recognition comes from his long familiarity with the grandparents, not from Candy remembering every visit. No errand or household shopping duty is created.

---

### Optional alternate morning route — not an additional mandatory stop

## C2-57 — A call that isn't a report

**Provisional window:** Tuesday 23 June, evening.  
**Location:** Grandparents' home, in the sitting room or veranda.  
**Cast:** Lakshmi (Amma) and Nandini by phone; Candy. Appa is not assumed to join the call.  
**Mainline role:** Give the family relationship a substantial, accessible beat during the longer stay without turning the call into a daily status report. Let Amma and Nandini have their own lives and questions. This is separate from the optional multi-stage call arcs; it does not complete or replace any of those stages.

The house has settled into its evening rhythm. Ajji is finishing something in the kitchen, and Ajja has taken his newspaper to the veranda. My phone lights up with Amma's name.

I answer from the sitting room. Nandini is already beside her on the video call, leaning into the edge of the frame.

**NANDINI:** There he is. The temporary resident.

**CANDY:** Temporary?

**NANDINI:** You've been there just over a week. I need a more official title.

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

Amma says she likes hearing about the small things, but she does not need a message every time something happens. The occasional ordinary update is enough.

I ask what their week has been like. Amma says it was mostly ordinary. She finally finished a small task she had been postponing, then spent the rest of the afternoon doing something else instead of finding another task to replace it. Nandini says that is not the same as having a free afternoon.

**AMMA:** It is if I decide it is.

**NANDINI:** Fair.

Nandini says she has been collecting ideas for her course but has not settled on one. She has stopped trying to make every idea useful before she has even explored it. Amma says that sounds sensible, then immediately asks whether she has written any of them down. Nandini says she has, but she is not showing the list on camera.

**NANDINI:** It's a working list. It isn't ready for inspection.

**CANDY:** I know that feeling.

**NANDINI:** You are not allowed to inspect it either.

The exchange is light, but I can hear that they have been talking about it without needing me to take part. Amma asks one question about the course, Nandini answers, then asks Amma whether she has finished the task she mentioned. Their conversation moves back and forth without either of them waiting for me to keep it going.

Nandini shifts the phone and turns the camera towards the small table beside her. A notebook is open next to a page of course information. Several questions are written in the margin, each with a small tick or a line beside it.

**NANDINI:** This is the course I'm looking at. I keep reading the same page and noticing a different thing I haven't checked.

She turns the notebook so I can see the headings. She has separated what interests her from what she still needs to find out: how much time the lessons take, whether the material is available when she is free, and what she would be expected to finish before moving on. She has not written a decision at the bottom.

**CANDY:** So what part is making you hesitate?

Nandini taps the list. She says the subject interests her, but she does not want to choose it only because the description sounds impressive. She wants to know what the ordinary week would look like once the first burst of enthusiasm has passed.

**NANDINI:** I keep imagining the version where I do everything on time. I should probably check whether the actual version of me has room for it.

Amma laughs. She says that is a better question than asking whether Nandini can somehow make time appear. Nandini agrees. She has not enrolled yet, and she is not asking anyone to decide for her. She wants to compare the time commitment with the rest of her week before making a promise to herself.

She adds one final question: whether she can look at a sample lesson before signing up. She has saved the course information and will check the sample and time commitment when she has a quiet hour.

**AMMA:** That's sensible. You can be interested and still take a little time to decide.

Amma says she went for her own evening walk earlier in the week and ended up talking with a neighbour longer than she expected. She had planned to return home quickly, but the conversation was pleasant and she let the evening run on. She says it felt good not to turn the walk into another task to complete.

**NANDINI:** You always say you don't have time, and then you come back with a whole story.

**AMMA:** I had time because I stopped trying to fit three other things into it.

She smiles as she says it. She has not made a new routine or promised to meet the neighbour every evening. She simply enjoyed the walk and the conversation. Nandini asks what they talked about, and Amma begins explaining before remembering that the call is supposed to include me too. She asks whether I have anything else to tell them, but the question feels open rather than like a turn in an interview.

I realise I have been listening more than speaking. Nobody seems to mind. The call is not an interview, and the silence between replies is not a problem to fill.

Nandini asks whether I have found a place I would take them if they came to visit. I say I might choose the market or the lake, depending on the day. She says they can decide when they are there. She does not assume a date or ask me to organise the visit.

Amma says they may come down later in the year if work and Nandini's plans allow. It is a possibility, not a promise. She does not ask me to reserve a weekend or make arrangements with the grandparents.

**AMMA:** We'll see when it works. No need to plan the whole thing tonight.

Nandini asks whether Ajja and Ajji are nearby. I say they are in the house. Amma asks me to tell them she called, and Nandini adds that she wants to hear about the lake walk when she visits. It is a simple message, not a new task.

The call has lasted longer than the usual check-in, but it has not become a list of things I have done. Amma and Nandini have shared their own week, too.

Before Amma ends the call, she asks whether I have been sleeping in the same room every night or moving between the spare room and the old room. I tell her I have mostly stayed in the room I was given. She asks whether the cupboard door still sticks.

I say it does, but only if I pull it from the wrong side.

**AMMA:** It always did that. Your Ajja said he would fix it, and then we learned which side to pull.

Nandini laughs. She says that is how the house works: every object has one small instruction nobody wrote down. I tell her the fan in the back room has started making a sound, and she says that one is probably a family heirloom by now.

**AMMA:** You can tell us if something feels different. You don't have to take charge of it.

I say I know. The answer comes more quickly than I expect, and she notices.

**AMMA:** I mean it. You're staying there, not taking over the house.

Nandini says the same rule should apply to the course list. She is allowed to look at it without turning it into a promise, and I am allowed to spend a week somewhere without turning it into a project. Amma says that is not quite the same thing, but she agrees with the principle.

I ask whether they miss having me around at home. The question comes out more plainly than I intended. Amma looks at the screen for a moment before answering.

**AMMA:** Of course we do. The house is quieter in a different way. But missing you doesn't mean we want you to cut the stay short.

Nandini says she misses having someone to send into the kitchen when she does not want to get up. I tell her she has Amma for that. Amma says she is not accepting the transfer.

They laugh, and the moment becomes easier without being dismissed. Amma says she likes knowing I am somewhere familiar, with people who have their own routines and do not need me to entertain them. She wants me to enjoy the time rather than keep checking whether everyone at home is managing without me.

**AMMA:** We'll be here when you come back. You don't have to keep proving you remember us while you're away.

I look down at the phone. The call has not solved anything or made the distance disappear. It has made it possible to say that I miss them without treating the feeling as a reason to end the visit.

I ask what they are having for dinner. Amma turns the camera briefly towards the kitchen. There is a covered bowl on the counter and a plate waiting beside it. She says she has not decided whether to finish what is already there or make something fresh. Nandini says that is not a decision; it is a negotiation with the refrigerator.

I tell them Ajji is doing something in the kitchen too. Amma says to give her a greeting, then corrects herself and says not to interrupt if she is busy. I can tell her later.

The call ends with no new plan. I put the phone down and listen to the house. Ajji is still in the kitchen. Ajja is on the veranda. The distance between the two homes remains, but it no longer feels like something I have to explain away. I can miss one place while being present in another.

**Continuity:** This is a one-time mainline family conversation, separate from the optional multi-stage calls. It does not set any optional call-stage flags, promise a family visit date, or assume Appa joined. Amma and Nandini retain their own independent plans. The later Chapter Four visit remains subject to its established schedule and is not guaranteed by this conversation.

## C2-41 — Where the bus should stop

**Provisional window:** Sunday 28 June, morning; optional alternative to the green-path morning segment of C2-28.  
**Location:** Shetty home.  
**Cast:** Deepa and Kabir, both scheduled at home during the morning.  
**Route role:** Optional household route for players who spend the morning with the Shetty family instead of visiting Meera on the green path. This is a follow-up to Kabir's road work, not a second version of the same road-width problem. It advances his own model by one decision while remaining understandable if C2-20 was missed.

**First-meeting recovery:** If Candy has not met Deepa, she introduces herself before joining the conversation: **DEEPA:** I'm Deepa, Isha and Kabir's mother. If Candy has not met Kabir, he introduces himself when he shows the model: **KABIR:** I'm Kabir. This is my town. Set the existing `met-deepa-shetty` and `met-kabir` flags and first-meeting memories only for the unfamiliar residents; do not replay either introduction if that resident is already known. If C2-20 or C2-42 was missed, this scene must still identify the people present without claiming Candy attended the earlier encounter.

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

**Provisional window:** Monday 22 June, evening.  
**Location:** Nayak home.  
**Cast:** Rohan; other family members are not assumed to join.  
**Mainline role:** Give Rohan an earlier, distinct step before C2-26. He wants to spend time with friends without making himself responsible for the entire evening. The scene establishes his decision about a future invitation; C2-26 later shows him practising a more relaxed kind of friendship with Candy.

**First-meeting recovery:** If Candy has not met Rohan before this visit, Rohan introduces himself before showing the draft: **ROHAN:** I'm Rohan. You're staying with your grandparents, right? I don't think we've properly met. Set `met-rohan` and the first-meeting memory. Do not also play the already-known greeting.

Rohan is sitting on the floor beside the low table. His phone is open to a message draft. A game controller lies near his knee, but the console is off.

He reads the message, deletes a line and starts again.

**ROHAN:** Ayyo, I have written this four times. It's an invitation, not a railway timetable.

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

The late arrival found a place in the next round, the friend who had to leave went home, and the person who wanted to finish the first game stayed. The evening had adjusted without anyone needing Rohan to make every difference disappear.

He looks at the draft and deletes the request for everyone to state their preferences in advance. Some people will not know what they want until they arrive.

**ROHAN:** I think I was trying to prevent the awkward bit where people decide what they want at different times.

**CANDY:** That's usually the bit where people start talking to each other.

He laughs and leaves the question out of the message.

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

I say nobody can promise that. Someone might dislike the game, get a call or leave early; none of those things means the evening failed.

He likes bringing different friends into the same room. He just does not want to spend the whole evening watching them for signs that they are bored.

I tell him I sometimes wait too long before joining a conversation because I cannot tell whether people are already in the middle of something. It is easier when somebody makes the invitation ordinary, without making it sound as if my arrival will change the whole evening.

Rohan thinks about that. He says he has done the opposite: he tries to make the invitation so complete that nobody has to wonder what they are walking into. He had not considered that too much explanation could make a casual evening feel like something people have to prepare for.

**ROHAN:** Maybe the message only needs to say what I'm doing. People can decide whether they want to be part of it.

I say that sounds easier to answer than a list of things everyone is expected to enjoy. He nods, then looks at the draft again. Even if someone comes for one round and leaves, that does not mean the invitation failed. It means they had time for one round.

I tell him I would rather know that I can come by without having to stay until the end. Rohan says that is the kind of thing he can make clear without turning the message into a set of rules. The invitation can be open without asking anyone to account for how long they stay.

He does not ask me to promise I will come. We are talking about how to invite people, not arranging a date for me. The thought seems to take some weight off the draft. He can say he wants to play, let people answer when they can and allow the evening to become whatever it becomes.

The controller is still beside him. He picks it up, checks the battery and puts it down again.

**ROHAN:** I still want to play something. I just don't need to turn tonight into a test run for the next group evening.

We talk for a little while about the games he actually enjoys, rather than the ones he listed because he thought someone else might prefer them. He admits that he had almost forgotten to choose something for himself. The controller stays beside him; tonight's visit does not need to become a second game night.

The later C2-26 visit gives Candy and Rohan room to share a short game without making this invitation conversation carry a second player decision.

Before Candy leaves, Rohan checks the draft one last time. He has either sent a simpler invitation, asked a friend to choose one part, removed the schedule or left it unsent. He does not ask Candy to monitor the replies or help organise the evening.

**ROHAN:** If it happens, it happens. If it doesn't, I'll still see people.

He says it more to himself than to me. Then he puts the phone away and asks whether Candy wants to come by again sometime. The question is open; there is no date attached.

**Continuity:** This is the earlier invitation decision. C2-26 is the later follow-up, where Rohan plays with Candy without turning the visit into a hosted event. If C2-58 was seen, C2-26 may reflect the chosen invitation approach; if it was missed, C2-26 stands alone. No weekly game-night schedule, attendance obligation or group-management duty is created. The four invitation outcomes are mutually exclusive narrative memories: `r2-invite-one-game`, `r2-invite-delegate`, `r2-invite-open-time` or `r2-invite-unsent`.

## C2-59 — The work she hasn't agreed to

**Provisional window:** Wednesday 24 June, morning.  
**Location:** Green path.  
**Cast:** Meera; Candy.  
**Mainline role:** Show Meera's independent freelance work through a concrete scope decision. The scene focuses on what the client commissioned, what the new request would require, and how Meera protects the quality of the original delivery.

**First-meeting recovery:** If Candy has not met Meera before this visit, she introduces herself naturally before showing the client message: **MEERA:** I'm Meera. I take photographs for work, mostly freelance. I think I've seen you around the green path, but we haven't properly met. You're staying with your grandparents, right? Set the existing `met-meera` flag and first-meeting memory; do not replay this introduction if Candy already knows her.

Meera is standing near the low wall with her camera bag open beside her. Her phone vibrates. She reads the message, then checks the date on the original assignment in her notebook.

**MEERA:** I thought this job was finished.

I ask what happened.

She shows me the message, keeping the client's name and photographs turned away. The original agreement was for a small set of images. The client now wants several additional frames from a different angle and asks whether Meera can include them before the same delivery date without changing the fee.

**MEERA:** They aren't asking for anything strange. They just want more than we originally discussed.

She opens the folder on her phone and shows me the selected images from the first visit. The set is coherent: a few wide frames, two details and one photograph that gives the sequence a sense of place. The new request would mean another visit at a different time of day, followed by editing to make the additional frames sit naturally beside the existing set.

**MEERA:** If I try to make these look as though they came from the same visit, I'll either spend too long correcting them or deliver something that doesn't quite match.

She checks the original confirmation. The agreed number of images and delivery date are both clear; another visit was not included.

**CANDY:** Could you do the extra ones later?

**MEERA:** Probably. But not as part of this delivery, and not without checking what else I've promised that week.

She opens her notebook and writes two headings: *agreed* and *new request*. Under the first she lists the selected images and delivery date. Under the second: another visit, different light, additional editing and a separate timeline.

The distinction gives her a practical reply. She can complete the original set as promised. If the client still wants the additional angles, they can agree on a separate estimate and schedule before she books another visit.

**MEERA:** I don't want to say yes and then quietly make the original work worse because I've run out of time.

She considers offering a date, then checks her calendar. Another assignment may take longer than expected, so she decides not to invent an estimate just to make the reply sound helpful.

She types:

*I'll deliver the agreed set on the original date. The additional angles would need another visit and a separate edit, so I can send a separate estimate once we've confirmed the timing.*

She reads it once and sends it.

**MEERA:** That's enough for now. They can decide whether they still need the extra images.

I ask whether she misses having a fixed job.

**MEERA:** Sometimes. Mostly when an invoice is late or three people decide the same week is urgent. But I like choosing what I look at. I like that a job can take me somewhere I wouldn't have gone otherwise.

She says freelance work has taught her to count the parts a client may not see: travel, waiting for the right light, selection, editing and the time it takes to make a set feel consistent. A photograph may be the deliverable, but it is not the whole job.

Her phone remains quiet. The client may accept the separate estimate or decide the original set is enough. Meera closes the notebook and camera bag.

We reach the bend before her phone vibrates. She checks the screen. The reply is brief: *That makes sense. Please keep the original delivery as planned. We can decide later whether the additional angles are still needed.*

She reads it once more, then locks the screen.

**CANDY:** So that's settled?

**MEERA:** The original work is. The extra work isn't. That's a useful difference.

She does not sound triumphant, only relieved that the two requests are no longer being treated as one promise.

Meera opens the original selection once more. She moves through the images slowly, noticing what each frame contributes: the overall view, a detail that could be overlooked, and a final image that completes the sequence without repeating the first.

**MEERA:** The extra request made me look at the original set as if it was missing something. It isn't. It's just not every possible photograph of the place.

I ask whether she worries that saying no to the extra images will make the client choose someone else next time.

**MEERA:** They might. I can't control that. I can make the work clear, deliver what I agreed to, and be honest about what another visit would involve.

She taps the separate folder of personal photographs on her phone, then leaves it closed. Those images are not part of the client's assignment; she can decide what to do with them on their own terms. The two kinds of work do not need to become one deliverable.

Meera closes the client folder and puts the phone away.

**MEERA:** I should get the original set ready. That's the work I actually promised.

We walk a little way along the path before going our separate ways. She leaves the reply where it is and returns her attention to the morning.

**Continuity:** This is Meera's independent freelance-work decision, separate from the neighbourhood photo record and C2-61/C2-63's personal monsoon essay. The original delivery remains as agreed. No client identity, fee, new deadline or future contract is fixed. Candy's response is informal conversation, not professional advice or approval. The shared-space photographs remain governed by their separate consent and editorial rules.
---

## C2-60 — A page that belongs to her

**Provisional window:** Saturday 27 June, morning.  
**Location:** Shetty home.  
**Cast:** Isha; Candy; Deepa if present. Isha and Deepa are both scheduled at Shetty home on Saturday morning.  
**Mainline role:** Give Isha a personal creative beat beyond the neighbourhood notice. She is a visual-communication student with her own coursework and preferences. Candy may offer an observation, but he does not become her editor or decide the final design.

**First-meeting recovery:** If Candy has not met Isha before this scene, reuse the short introduction from C2-49 exactly once before discussing the coursework, set `met-isha` and the first-meeting memory, and do not imply that she knows him from the noticeboard scene.

**Deepa first-meeting recovery:** If Candy has not met Deepa because C2-42 was missed, she introduces herself by name before joining the conversation: **DEEPA:** I'm Deepa, Isha and Kabir's mother. Set the existing `met-deepa-shetty` flag and first-meeting memory. If Candy already knows her, use a familiar greeting and do not replay the introduction.

Isha has spread three printed designs across the dining table. Her laptop is open beside them, but the screen has gone dark. A ruler, a pencil and a small stack of scrap paper sit near her elbow. She has placed a glass of water on the far corner, well away from the prints.

**ISHA:** Don't look at the left one first.

I ask why.

**ISHA:** Because I already know what I don't like about it. I want to see whether the other two say anything before I tell you what they're supposed to say.

The assignment is a one-page visual composition using only type, spacing and a few geometric shapes. No photographs, no illustration and no explanatory paragraph. Isha chose to build it around the movement of rain: the first drops, the brief pause when the roof begins to fill, and the uneven rhythm as the water runs off.

The three versions approach the same idea differently. One is orderly, with the words arranged in a clean vertical line. Another uses a broad dark shape that breaks the page in two. The third has more empty space than text, with small marks gathering near the lower edge.

**ISHA:** I wanted it to feel like listening from inside. You hear the rain before you look outside. Then it gets quiet for a second, and you think it has stopped. It hasn't.

She taps the second design. The dark shape is meant to be the roofline. The small marks below it are drops, though they could also be read as punctuation. The heading sits too close to the edge.

**ISHA:** Chennagide, but I know it isn't behaving.

**C2-22 knowledge callback — use exactly one path:**
- **If Candy and Isha actually spoke during C2-22:** Isha says the noticeboard exercise made her think about what a newcomer needs to understand quickly. This assignment is deliberately different: it is not giving instructions or explaining a neighbourhood decision.
- **If Candy only read the notice while Isha was absent, or missed C2-22:** Isha simply explains the college brief and her three visual approaches. She does not claim a shared conversation.

Do not use the callback merely because Candy visited the noticeboard; Isha must have been present and spoken with him.

**Deepa-present path — use only if Deepa is actually present:**

A quiet movement comes from the veranda. Deepa comes in with a small tray and pauses when she sees the prints. She has finished watering the pots for now and is carrying a glass back towards the kitchen.

**DEEPA:** Is this the college work you were telling me about?

**ISHA:** The assignment. I'm still deciding what it is.

Deepa looks at the three versions without asking for the explanation first.

**DEEPA:** Do you want me to look, or are you still arranging them?

**ISHA:** Look. But don't ask what it's meant to be yet.

Deepa studies the second print, then the third. She points to the broad dark shape.

**DEEPA:** I read that as a roof. The little marks underneath look like rain, but they are close together. I don't know whether that's the feeling you wanted.

Isha does not defend the design. She turns the print a few degrees and looks at the space between the marks.

**ISHA:** That's useful. I know what it is because I made it. You only know what's on the page.

Deepa sets the tray down away from the paper.

**DEEPA:** Then I won't ask you to explain it. I can tell you what I see. You decide whether it helps.

Isha nods. She says the preview she sent to a classmate raised a similar question, but she wants to check the actual print before changing anything. The confusion might come from the design, the small preview or the distance. She makes a note to look at the page from farther away rather than changing the marks immediately.

**If Deepa is not actually present:** Omit the entire Deepa-present path above, including her entrance, tray, dialogue and first-meeting recovery. Isha continues the coursework conversation with Candy on her own; do not imply that Deepa saw or commented on the prints.

Isha turns the prints so I can see them without leaning over the table.

I ask whether she wants me to choose the best version.

**ISHA:** No. I want to know what you noticed before I explain it. That's different.

**CHOICE — How do you look at the three versions?**

- **Describe what catches your eye first, without choosing a winner.**  
  Candy can mention the dark roofline, the scattered marks or the large quiet space. Isha asks whether that first impression matches the feeling of waiting for rain to pass. She writes down the observation, but does not treat it as an instruction.

- **Ask what she wants the viewer to feel before reading the words.**  
  Isha describes the brief pause between the sound of rain and the moment it starts again. Saying it aloud makes her realise that the orderly first version feels too much like a timetable. She keeps it as a reference for spacing, not as the design she will submit.

- **Ask whether the page still makes sense from the doorway.**  
  She carries the print to the doorway and holds it at arm's length. The small marks disappear, leaving only the roofline and heading. She decides the relationship between those two elements needs another test; she does not simply enlarge everything.

- **Tell her you would rather not pretend to be the judge.**  
  Isha nods. **ISHA:** Fair. I don't need somebody to pick the prettiest one.  
  She explains the idea in her own words, then notices that the third version has the most room for the pause she wants to show. She keeps the decision to herself.

**If Deepa is present:** She looks at the third version once more.

**DEEPA:** I like that one because I can see the pause. But I don't know what you are trying to say, and I don't need to. That's your part.

**ISHA:** I wanted to know whether the page could hold that feeling before I explained it.

Deepa gives the prints back to her. She does not choose one or ask when the assignment is due. She takes the tray into the kitchen, leaving Isha with the decision.

**If Deepa is absent:** Isha studies the third version herself, then puts it beside the other two without asking Candy or anyone else to choose for her.

Isha puts the three prints side by side again. The broad shape in the second version still catches her eye, but now she sees that it divides the page too sharply. The rain marks look like decoration beneath it instead of part of the same movement.

She takes a scrap sheet and draws only the roofline and the marks beneath it. Without the heading, the composition feels less like a poster and more like a moment. She adds a small gap between two groups of marks.

**ISHA:** There. That's the part I was trying to get to. Not the rain itself. The second when you think it's stopped.

She looks at the clock and closes the laptop. She has spent enough of the morning moving the same elements around. The next useful step is to print the revised spacing and look at it after a break, not keep adjusting it until every version begins to look identical.

I ask whether she will show the next version to her classmate.

**ISHA:** Maybe. I'll ask what they think it is before I tell them. If I explain first, I'll just be testing whether they listened to me.

She gathers the prints, but leaves the scrap sheet beside the laptop. The noticeboard design and the coursework are separate. The first needed to be understood by people arriving late; this one is meant to hold a feeling without explaining it away.

Isha says the difference is harder to describe than she expected. When she designs something practical, she starts by asking what the person needs to find and how quickly they need to find it. The answer gives her a place to begin. With this assignment, she has to decide how much to reveal and how much to leave for someone looking at it.

**ISHA:** If I explain the whole thing, then the page doesn't get to do anything. But if I hide too much, it just looks like I forgot to finish it.

She turns the scrap sheet around again and points to the gap between the marks. She likes that the viewer can notice the pause without being told exactly what it represents. The heading can guide the eye, but it should not force one interpretation before the image has had a chance to work.

I tell her that the page seems to be asking someone to look twice rather than understand everything immediately.

She considers that, then writes the phrase in the margin. She says it is closer to what she wants than the description she had been using. It does not tell her how to finish the page, but it gives her a reason not to fill every empty space.

**ISHA:** I can test whether it makes someone look again. I don't have to explain what they should see.

**ISHA:** I like doing the practical stuff. I just don't want every page I make to become a notice for somebody else.

She says it lightly, without complaint. The neighbourhood notice was useful work, and she is glad she could help. This assignment belongs to her in a different way. It does not need to solve a problem for the whole street or make everyone agree on what they are seeing.

Her phone lights beside the laptop. A message from Tara asks whether the rain page has survived. Isha replies that it is still being negotiated; she is trying not to fill every gap. Tara answers that she is trying to stop filling every pause in the music, so perhaps they are both learning to leave things alone.

Isha reads the message again and smiles. She does not change the page for Tara, and Tara has not asked her to design anything. It is a small check-in between friends who happen to be wrestling with different kinds of creative work. Isha puts the phone face down and returns to the print.

Before I leave, she turns the scrap sheet around so the roofline is upside down. The marks beneath it now look like a row of small commas.

**ISHA:** That's interesting. I might keep that version. Or I might hate it tomorrow.

She puts the sheet beneath her notebook instead of throwing it away.

**Continuity:** This is Isha's independent college work, not a continuation of the neighbourhood notice. If C2-22 was seen, it may inform her thinking about first impressions, but the assignments remain distinct. Isha owns the design and final submission. No new deadline or academic outcome is fixed.

## C2-61 — The town between showers

**Provisional window:** Wednesday 17 June, evening.  
**Location:** Meera's home.  
**Cast:** Meera; Candy.  
**Mainline role:** Seed Meera's independent, self-directed monsoon photo essay beyond the shared-square record. This is a separate personal project, not a continuation of the trial documentation or her freelance client work. Meera must already have been introduced; if Candy has not met her, skip this home visit rather than stage an unearned visit. When C2-17 is attended, this follows her casual invitation to see the personal prints; if Meera was already known before C2-17, treat it as an ordinary neighbourly visit within that existing familiarity, not a new appointment. C2-59 is the next public-path first-meeting recovery; if that is missed, C2-47 retains another recovery opportunity, with the optional C2-28 morning as a later fallback. If Candy misses this visit after meeting Meera, Chapter Three's C3-02 introduces the developing sequence without claiming he saw these prints.

The table lamp is on beside a stack of contact sheets. A few prints are held beneath the edge of a notebook so they do not slide when the fan turns. Meera stands over them with a pencil in one hand. Some photographs are in small groups; others are turned face down.

**MEERA:** I thought I had sorted these yesterday. Apparently I only moved the confusion around.

She shifts a print away from the notebook. The photographs show small moments from elsewhere in town: rain-darkened pavement beneath an awning, a bus shelter after a shower, a row of shutters with one still open, the wet edge of a footbridge and sunlight reaching the floor of a shop.

I ask whether she took them for work.

**MEERA:** No. Not this set. Some are from days when I had the camera with me for another reason. I kept noticing things after the rain stopped.

One print shows a narrow strip of water along a road. The sky is already bright, but the pavement is still dark.

**MEERA:** This was taken twenty minutes after the rain. If I'd arrived while it was raining, I'd probably have photographed the water. By the time I got here, people had started moving things back.

Another shows a shopkeeper lifting a folded awning; a third has two plastic chairs turned upside down to dry. There are no faces in the frames. Meera is interested in the small adjustments people make when the weather changes, not in claiming to know what anyone is thinking.

**CANDY:** They look like the town is getting ready to continue.

She looks at the prints again.

**MEERA:** That's a useful way of putting it. I was thinking of them as the quiet part after the rain. But "quiet" makes it sound as if nothing is happening.

She writes a note in the margin of her notebook, not on the photographs. The square images have a practical purpose: they record a temporary arrangement from consistent viewpoints. These are different. They are pictures she wanted to make, without a decision or client waiting at the other end.

**MEERA:** If I mix them too early, I'll start treating the whole town like one project. The square has its own question. These photographs might become something else.

She places the bus-shelter image beside the footbridge. The light is similar, but the pictures seem to suggest different kinds of waiting.

**CANDY:** They feel like two different kinds of waiting.

Meera nods and makes a small mark beside each print.

**MEERA:** You didn't say they look alike. You noticed what changes between them.

**CANDY:** I was trying not to sound like I was pretending to understand photography.

**MEERA:** Good instinct. The people who pretend usually start giving me titles for things.

She grins and turns the prints back towards herself. I ask whether she wants me to keep looking or whether I've used up my allowance of opinions.

**MEERA:** You can stay. Just don't start charging by the sentence.

The joke passes easily. She seems to enjoy having someone beside her who can look without immediately trying to solve the photographs. For a while, we compare the two images in silence.

Meera places the road image first, then the bus shelter, the open shutters and finally the chairs drying. She tries the footbridge between the shelter and the shutters, but it makes the sequence feel like a walk from one place to another. She moves it aside, not rejecting it, just waiting for a better neighbour.

**CANDY:** The shutters make it feel like the day has started again.

**MEERA:** Yes. And the chairs make it feel as if someone has finished putting things back. I was treating them as the same moment because both happen after the rain. They aren't.

She looks at the four prints once more. The sequence is not a record of events in chronological order; it gives the eye a movement from the pause after rain to the return of ordinary routines.

A photograph of a tea stall after closing remains in the separate pile. The stools are stacked beneath the counter, and the floor is still wet where customers had stood.

**MEERA:** It's a good picture, but it belongs to a different thought. I don't have to use every photograph just because I like it.

She puts it back in its envelope. The remaining prints are a beginning, not a finished essay. She writes a working note on the first sheet: *After the rain, the day carries on.* Beneath it she adds **not a title**.

**MEERA:** Maybe rain isn't the subject. Maybe it's just what makes the changes easier to notice. I don't want to name it before I know what it is.

I ask whether she wants the photographs to tell a story.

**MEERA:** Not necessarily. But if I arrange them as if one thing caused the next, people will read a story I haven't actually seen.

She points to the road image. It was taken after the rain had stopped, but the people who cleared the water and moved the chairs were not the same people in the other photographs. She cannot claim that one action led to another. The pictures can sit together because they share a feeling, not because they document one continuous event.

I look at the gap between the bus shelter and the open shutters. There is enough space for another print, but the empty place makes the sequence feel less crowded.

**CANDY:** Maybe it doesn't need something there. The gap makes the next picture feel like a different moment.

Meera looks at the space, then at me.

**MEERA:** That's annoyingly useful.

She leaves the gap. It is not a missing photograph; it lets the viewer move from waiting to the day beginning again without pretending the two happened at the same time.

Meera picks up the bus-shelter print again and tries it after the open shutters. The order makes the shelter feel like a conclusion, as if the day has already started again and everyone has somewhere to go. She returns it to the middle. It is not a transition between the other photographs; it is a place where the pause can remain visible.

She checks the dates on the backs. They were taken on different days, and she writes that in a small index beside the prints. She does not want the sequence to look like one continuous afternoon.

**MEERA:** Maybe the working title is *Between showers*. It doesn't say the town is back to normal. It leaves room for the parts that happen in between.

She writes it lightly in the notebook, then adds **working title only**. The sequence has a direction, but it is still hers to change.

She says this is the difficult part of working without a brief. A client can tell her what the pictures need to communicate, even when the brief changes halfway through. With this project, she has to find the question herself. She likes that freedom, but it also means she cannot tell whether a sequence is finished just because it contains the right number of images.

**MEERA:** Sometimes I miss being told what the work is for. Then I remember that I wanted to make something without having to answer that first.

She does not sound uncertain about taking the photographs. She is uncertain about what they will become, and she seems willing to leave that question open for a while. The work can remain private until she understands what she wants to say. It does not have to become a portfolio piece, a client sample or a public explanation of the town.

I ask whether she is worried that the photographs will never turn into anything.

**MEERA:** A little. But not every thing I notice has to become a finished project. If I stop looking because I can't promise an ending, I will miss the part that made me start.

Before I leave, she returns to the first print.

**MEERA:** I think I'll go out again when the next shower passes. Not to find the same picture. Just to see what people do differently.

She closes the folder. Her personal project has a direction, but it remains hers to discover. The photographs do not explain the town. They give her a reason to keep looking.

**Continuity:** This scene seeds Meera's independent monsoon photo essay. It is distinct from C2-17/C2-47's shared-square documentation and C2-59's freelance-scope decision. Candy's observation may inform Meera's private working note, but he does not choose the images, title or sequence. If Candy misses this scene, C3-02 must introduce the project from Meera's current state without implying that he saw these June prints or knows the provisional title *Between showers*. If he attended C2-61, Meera may recall that working title, but it remains provisional and hers.

---
## C2-63 — The space between the prints

**Status:** Archived optional source material; not a separate Chapter Two encounter or part of the normal-route word target. The bus-shelter sequencing and provisional *Between showers* working-title beat has been selectively integrated into C2-61. Do not schedule or implement C2-63 as a second visit without a new window and duplication review.  
**Candidate window:** No approved Chapter Two window. Meera's established home availability is Monday/Wednesday/Friday evenings. No free home evening remains in the chapter: the required mainline windows are C2-29 (Monday 15 June), C2-61 (Wednesday 17 June), C2-48 (Friday 19 June), C2-44 (Monday 22 June), C2-20 (Wednesday 24 June) and C2-21 (Friday 26 June); C2-83 or its higher-priority Meera prerequisite event (Wednesday 24 June) and C2-81 (Friday 26 June) occupy their established windows. The final close-day window is reserved for C2-80 (Monday 29 June, final close-day window) and C2-14 (Monday 29 June, date-boundary close); it is not an extra Meera home-scene slot. Keep C2-63 optional, screenplay-only and unscheduled; do not displace a mainline scene, prerequisite event or higher-priority Meera arc.  
**Cast:** Meera; Candy.  
**Role:** Give Meera's independent monsoon photo essay a second, concrete step. She moves from collecting images to making an editorial selection, while discovering that the sequence is about the choices people make around a pause—not simply what happens after rain. This is separate from her freelance work and the shared-square record.

Meera has cleared most of the table. The contact sheets are no longer spread across every available space. Five prints sit in a loose line near the window; another four are stacked beside a notebook. The folder from the previous visit is open, but the pencil marks have changed. A few numbers have been erased. One photograph has a small strip of paper tucked beneath it.

She looks up when I come in.

**MEERA:** I have made it smaller.

I glance at the table. There are still more than a few photographs.

**CANDY:** Smaller than what?

**MEERA:** Smaller than the version where I thought every photograph deserved a place because I had taken it.

She smiles and moves one print away from the others. It shows the bus shelter after a shower. The bench is empty; a dark patch on the pavement marks where water has collected beneath the roof. The image is quieter than the others, and at first I think she has set it aside.

**MEERA:** This one keeps causing trouble.

I ask whether it is technically wrong.

**MEERA:** No. That's the irritating part. The exposure is fine, the lines are where I want them, and nothing important is cut off. I just don't know whether it belongs with the others.

She points to the five photographs in the line. The first shows water retreating from the edge of a road. The second is the bus shelter. The third shows a shopkeeper lifting an awning. The fourth is a row of shutters, one already open. The last shows chairs turned upside down to dry.

She has arranged them so the sequence appears to move from a pause towards the return of ordinary activity. The order is clear, but the bus-shelter image interrupts it. Nothing in that frame is being put back, opened or carried away. It is simply a place where someone could wait.

**MEERA:** When I leave it out, the sequence is neat. Maybe too neat. It starts with the rain ending and finishes with everything working again. Real days don't always move that cleanly.

She takes the bus-shelter print and places it between the road and the shop. The sequence becomes slower. The first two photographs now seem to hold the same moment for longer than the others.

**MEERA:** I keep trying to make the photographs behave like paragraphs. Beginning, middle, conclusion. But the town doesn't arrange itself for me.

I ask what she thinks the shelter adds.

She studies the print. The empty bench is not evidence that nobody uses it. It only records one moment when nobody is sitting there. The shelter may have been full ten minutes earlier or might fill again when the next bus arrives. The photograph cannot tell that story, and she does not want its quietness to pretend that it can.

**MEERA:** It gives the viewer somewhere to wait. The other pictures move. This one doesn't.

She tries it after the shop shutters instead. Now the empty shelter feels like a pause after the day has restarted, rather than a pause before it. She leaves it there for a moment, then moves it back.

**CANDY:** Maybe it doesn't need to explain where the day is going.

Meera looks at me, then at the five prints.

**MEERA:** That's closer. I was asking it to connect two photographs. Maybe it only needs to change how long someone looks at them.

She does not write the sentence down. Instead, she places the print on a separate sheet and looks at the whole line from the doorway. From there, the shelter photograph is the first one she notices because it has the largest uninterrupted area. The shop image draws her eye next. The last photograph is almost too similar in tone to the first.

She moves the road image to the end. The sequence no longer reads as a simple return to normal. It begins with a place waiting for the weather to pass, moves through a pause, then shows a few separate ways people adapt. The last photograph is not a conclusion; it is another small change.

**MEERA:** I like this better. It doesn't tell anyone that the town has recovered. It just shows a few things happening at different speeds.

She checks the back of each print. The dates are several days apart. She had been worried that the sequence would look as if the photographs were taken during one afternoon. They are not, and she does not want to hide that. She writes the dates in a small index beside the images, not on the prints themselves.

I ask whether she will put the photographs online.

**MEERA:** Not yet. I want to live with the order first. If I publish it, people will start asking what the project means. I should know what I am actually showing before I invite that conversation.

She says she might eventually make a small printed set, but she has not decided where it would go or whether it needs an audience beyond herself. The work does not have to become a commission simply because she has made a sequence. She can finish something without immediately finding a way to sell it.

She picks up the notebook. The earlier working line—*After the rain, the day carries on*—is still on the first page. Beneath it she has written two alternatives, then crossed both out. The phrase now seems too certain. It describes the photographs as if they all lead to the same answer.

**MEERA:** I think I was making the rain the subject because it was the easiest thing to name. But the photographs aren't really about weather.

She turns to a clean page and writes: *Between showers.*

She leaves the words without a circle around them.

**MEERA:** It can be a working title. It leaves room for the part where nothing has started again yet.

I ask whether she is finally finished.

**MEERA:** With this selection? Almost. With the photographs? No. I still want one image that doesn't look like a postcard of a wet town.

She says she may go out again after the next shower, but she is not going to chase a particular scene. If she finds something that belongs, she will photograph it. If she does not, the five prints can remain five prints. She has learned that adding another image is not automatically the same as making the sequence better.

She places the bus-shelter photograph back in the line. This time she does not move it again.

**MEERA:** I thought the difficult part would be taking enough photographs. It turns out the difficult part is deciding what I don't need.

The sentence sounds less like a complaint than a discovery. She closes the folder but leaves the five prints visible on the table. The working title remains in the notebook; nothing has been sent to a client, and she has not decided whether the sequence needs an audience.

I stand to leave. Meera gathers the unused prints into their envelope and slides it into the drawer.

**CANDY:** So the title is staying?

**MEERA:** For tonight. Tomorrow I might hate it.

**CANDY:** That's reassuring.

**MEERA:** It should be. You're not allowed to get attached to a title I haven't finished choosing.

She says it with a small smile, then returns to the table and checks the five prints once more. The shelter stays in the middle, holding a little space open. Meera has stopped asking every photograph to prove the same point; the sequence can remain unresolved while she decides what belongs.

**Continuity:** This scene follows the C2-61 photo-essay seed. If Candy missed C2-61, Meera gives a brief, self-contained explanation that she has been collecting photographs of the town around monsoon showers; she must not refer to Candy's earlier observation or imply that he saw the June contact sheets. If C2-61 was seen, she may remember that conversation, but Candy's earlier phrase is not treated as the title or as an instruction. The five-print selection and working title belong to Meera. No client, publication, public exhibition, new NPC, consent status or future contract is created. This remains separate from C2-17/C2-47's shared-square documentation and C2-59's freelance-scope decision.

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
- **Isha:** her home availability is Tuesday/Thursday afternoon and Saturday morning. The optional print-size callback uses Saturday morning from week 4, after the week-three C2-60 coursework conversation; it requires `isha-arc-3-complete` and does not displace the earlier arc or C2-60.
- **Chapter close:** Sunday evening at the grandparents' home is not a safe new NPC-event slot because Ajji's existing arc closes there. Use a date-boundary narration/journal transition after Sunday 28 June, following the final Sunday-night scene C2-84, instead of inserting another character event into that period.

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

**Production note — 30 December 2026:** This is the canonical expanded Chapter Two screenplay, not proof of runtime integration. Its 61 required entries and 63 dated route rows have been reconciled against the authored chronology and live character-availability constraints; optional C2-41 and C2-63 remain outside the required route. Automated story/relationship validation, route tests, TypeScript checking and production build have passed on the previously verified source/test head. The remaining story-only gate is a timed, end-to-end read/playthrough of representative and missed-thread routes. No runtime keys, resolver, schedules, save data or APK integration are claimed here; gameplay integration follows only after the story gates pass.

## Chapter Two route-count contract — 30 December 2026

The current Chapter Two screenplay has **61 required mainline entries** and two optional top-level sections (C2-41 and C2-63). C2-04 and C2-13 are optional legacy sections outside the required route; C2-28 morning is an optional alternate segment. The seven major player choices remain C2-01, C2-12, C2-28, C2-43, C2-47, C2-58 and C2-60.

The route counter assumes full attendance across all **61 required entries** and all three eligible residents already known and present at C2-01/C2-12. Under the established priority rule, Ananya leads both scenes; only her lead-specific dialogue is counted, while all eligible individual/pair resident exchanges remain available. The C2-01 choice is paired with its matching C2-12 carry-forward. C2-12's choice, local outcome and C2-14 reflection are jointly matched. C2-28's choice, local outcome and C2-14 callback are jointly matched. C2-43 is paired with its C2-22 wording callback; C2-47 with its C2-14 outcome callback; and C2-58 with its C2-26 invitation callback. C2-60 is the seventh independent choice.

C2-57 includes exactly one recorded prologue-motivation dialogue callback when that flag exists. C2-12's household-memory callback catalogue is author-facing planning text, not player-facing dialogue, and is excluded. Conditional labels, author metadata, continuity/safe-resume notes, first-meeting recovery alternatives and missed-scene paths are excluded from the route count. Optional C2-04/C2-13/C2-41/C2-63 and the C2-28 morning segment are excluded. The representative estimate uses the lower median-length branch within each matched choice group; it is not a typical-playthrough estimate.

The first-meeting/callback contracts remain: C2-17 introduces Meera if earlier introductions were missed; C2-28 reuses that introduction; C2-47 supplies the final Meera recovery and one C2-17 consent recap plus one C2-49/Isha callback. C2-58 introduces Rohan if needed and C2-26 reuses that introduction with only the matching invitation callback. C2-48 introduces Tara if needed and C2-37 reuses it with one recap. C2-49 introduces Isha if needed and C2-60 reuses it; the C2-22 callback appears only if Isha actually spoke with Candy. C2-21 uses one C2-44 callback. C2-07 is a later optional Kabir callback, not his first meeting; if the earlier first meeting was missed, required C2-20 supplies the introduction. C2-14 distinguishes missing the later C2-12 trial from missing the entire shared-space thread.

The exact selected-path count confirmed by the current route counter is **72,072 shortest / 72,151 representative / 72,265 longest** player-facing words across 61 required entries and seven major choices under full-attendance/full-cast assumptions. The shortest route clears the 72,000-word editorial floor by 72 words; no mechanical padding was added. This is an editorial route estimate, not measured runtime.

## Runtime-anchor screenplay expansions

These three scenes already exist as mainline runtime anchors. The screenplay versions expand their authored emotional and conversational beats without adding new mechanics, choices or attendance requirements. Lead dialogue is conditional on established acquaintance flags; it must never imply Candy has met a character whose flag is absent.

## C2-65 — The market under the awnings

**Provisional window:** Saturday 20 June, morning.  
**Location:** Morning market.  
**Cast:** Candy; market vendors and visitors already established in the world. Isha and Tara may appear together only if both are already known to Candy and naturally present.  
**Mainline role:** Use the established Monsoon Welcome Market festival to show the town gathering for an ordinary seasonal event. This is not a new festival or a market-system tutorial. It gives the neighbourhood a wider social life beyond the six homes and the shared-square discussion.

The market is busier than it was when I came with Ajji earlier in the week. The awnings have been pulled farther over the stalls, and a few strings of small paper decorations hang between the poles. The rain has not started, but the air carries the damp smell that arrives before it.

Someone has set out baskets of seasonal fruit near the entrance. A stall farther along has small packets of roasted snacks, and another has handmade cloth bags, simple wooden toys and notebooks with stitched covers. Nothing looks especially expensive or carefully arranged for photographs. The stalls are practical, colourful and a little crowded in the way a market becomes when people have time to browse.

A woman compares two bunches of greens, asks which will keep longer, then chooses the smaller one. A man carrying a folded umbrella stops to greet someone he knows. Two children try to decide whether a wooden spinning top is worth waiting for. The vendor lets them test it on a flat board, and the top wobbles once before settling into a slow turn.

I walk between the stalls without trying to cover the whole market. The smell of hot oil reaches me from the food section. A vendor is turning small snacks in a pan while another person packs them into paper sleeves. The sound of conversation rises and falls beneath the awnings. Kannada carries from one stall to another, mixed with English when someone asks about a product or gives directions to a friend.

Near the produce tables, a familiar voice calls out a greeting. If I met Ramesh during C2-50 and he is present, he is sorting the morning's vegetables into smaller bundles. He does not ask me to help; he is already talking to a customer about how much they can use before the next market day.

If Candy missed C2-50, omit the familiar greeting and keep the stall as part of the surrounding market.

A little farther along, the handmade stall has a row of notebooks with different paper colours. If I have already met Isha and Tara and both are naturally present, they are standing beside it. Tara picks up a notebook with a bright cover, while Isha checks how the pages are stitched.

**TARA:** This one looks like it wants to be used for something important.

**ISHA:** It's a notebook. It doesn't know your plans.

**TARA:** That's why I'm giving it a chance.

Isha turns the notebook over and checks the binding. Tara opens it to the middle, flips a few pages, then hands it back.

**ISHA:** The paper is better than I expected.

**TARA:** So you're buying it?

**ISHA:** I didn't say that.

**TARA:** You looked at the binding. That's practically an emotional commitment.

Isha laughs and puts the notebook back. They move to the next stall, still disagreeing about whether a notebook should be chosen for its paper or its cover. Their conversation continues without needing Candy to join it.

If either girl is not known or not present, omit the exchange.

I stop near a table of small clay cups. The vendor has arranged them by size, with the smallest ones close to the front. A customer asks whether they are all made locally. The vendor explains that some came from a nearby workshop and others from a family that makes them in smaller batches. The customer chooses one, turns it over to inspect the base and places it back carefully.

There is no stage or announcement drawing everyone into one place. The festival is made from small things: people staying longer than they intended, stalls offering something seasonal, familiar faces meeting between errands. A few neighbours have come with family members. Others are here alone. Some buy things; some only look.

A light breeze moves through the awnings. One of the paper decorations lifts and taps against the pole. The stallholder reaches up to secure it with another piece of string. Nobody stops the market to watch. The conversation at the next table continues, and a child asks whether the snack is too spicy before deciding to try a small piece.

I take a sample when it is offered. It is warm, crisp at the edge and softer in the middle. The spice arrives after the first bite rather than all at once. I drink a little water and keep walking.

At the end of the row, I can see the road leading back towards the neighbourhood. The market has not changed the town into somewhere unfamiliar. It has made a familiar place busier for a few hours, with more voices under the awnings and more reasons for people to stop.

I leave before the crowd thickens. Behind me, the vendors continue arranging their tables and greeting the next people who arrive. The market will stay open later than usual today, but I do not need to spend the whole day here to have been part of it.

**Continuity and consequence:** This is the established Monsoon Welcome Market on Saturday 20 June, not a newly invented event. If the market has not already been discovered, this story visit sets the existing `visited-market` flag; no separate discovery activity is required. It is separate from C2-50's ordinary Tuesday market outing. Isha and Tara's exchange is friendship-only and requires both to be known and present. Ramesh is familiar only if Candy attended C2-50. No purchase, festival-completion flag, task or new activity system is created by this screenplay scene; the existing festival activity remains separate.

---

## C2-67 — A lake full of small lights

**Provisional window:** Sunday 21 June, evening.  
**Location:** Lakeside gathering area.  
**Cast:** Candy, Ajja and Ajji; neighbours appear only if already known and naturally present.  
**Mainline role:** Use the established Lake Lights Evening to give the town a distinct shared celebration. This is a quiet public gathering, not a large spectacle. The scene adds a family memory and shows the town's public spaces being used for something other than the shared-square trial.

The road to the lake is busier than it was when Ajja and I walked here earlier in the week. People are arriving in small groups, some carrying folded mats and others with food containers tucked into cloth bags. The lamps are already being placed along the path, set back from the water so that the light reaches the ground without shining directly across the lake.

Ajji walks beside me, keeping her pace steady. Ajja has brought a light shawl over one shoulder, though the evening is still warm.

**AJJI:** You said it would be a short walk.

**AJJA:** It is a short walk.

**AJJI:** You said that before the last turn too.

He smiles and keeps going. I stay beside Ajji as the path opens towards the water.

The lake looks different under the lamps. The surface is dark where the trees cover it, then catches a broken line of light where the water is open. A few food stalls have been set up near the wider part of the path. Someone is playing soft music through a small speaker, quiet enough that people can talk without raising their voices.

There is no stage announcement telling everyone where to stand. The organisers have left the walking path open and placed the lamps away from the water. Families spread out along the grass, while other people remain near the food stalls or walk slowly around the edge.

Ajja pauses near the railing. He looks at the lights for a while without saying anything.

**CANDY:** Is this the same route you take on your usual walk?

**AJJA:** Mostly. Today there are more people, so I take the wider side.

He points towards a gap between two groups. Someone carrying a tray passes through it, and the people nearby move aside without being asked.

**AJJA:** The path is the same. The way people use it changes.

Ajji gives him a small look.

**AJJI:** Don't start measuring the whole lake now.

**AJJA:** I was only looking.

**AJJI:** You can look after you've had something to eat.

She has already noticed a stall selling warm snacks. We follow her towards it.

The vendor is serving small portions in paper cups. Ajji asks what is fresh, listens to the answer and chooses something that can be shared. She hands me the first piece before taking one herself.

**AJJI:** Try it while it's hot.

The snack is crisp and lightly spiced. I tell her it is good, and she says that is why she bought it. Ajja takes one and says it would be better with tea. Ajji replies that he can have tea when they get home.

A little farther along, a group of children are arranging small battery lamps on the grass. An adult asks them to keep the lights away from the water. They shift the lamps closer to the path, where they make a soft line between the trees and the open area. The children are satisfied with the new arrangement and return to deciding which lamp is brightest.

If Candy has met Meera and she is naturally present, she is standing near the far end of the path with her camera lowered. She is looking at the reflections rather than photographing the people gathered around them.

**MEERA:** The water is doing most of the work tonight.

**CANDY:** No camera?

**MEERA:** I have it. I'm deciding whether I want to use it.

She lifts the camera, checks the view, then lowers it again.

**MEERA:** The lamps are easy to photograph. The people are harder. I don't want to turn someone's evening into the background of mine.

She smiles, not disappointed. The moment does not need a photograph to count as something she noticed.

If Candy has met Kavitha and Sandeep and they are naturally present, they are walking together near the outer path. Kavitha stops to read a small handwritten note beside one of the lamps, while Sandeep waits without hurrying her. They exchange a few words about how the lights have been arranged away from the water. Their conversation is brief, and they continue at their own pace.

If Candy has met Rohan and Tara and they are naturally present, the siblings are standing near a food stall. Tara is trying to convince Rohan to choose something other than the same snack he always buys. He says he likes knowing what he is getting. She calls that a very cautious approach to an evening market. He replies that she has already spent ten minutes choosing a drink. They laugh and move towards the next stall.

The lake remains open around the gathering. Some people sit on the grass, some walk, and others stay near the stalls. A few lamps tremble when the breeze crosses the water. The music changes to a slower song, and a couple near the railing begins moving in time with it without making a performance of the moment.

I stand beside Ajja and watch the reflections. The lights do not form a perfect line. They break where the water moves, then join again farther along. The lake is not brighter everywhere; it is simply easier to see certain parts of it.

**AJJA:** You can come here on an ordinary evening too. It doesn't always need all this.

**CANDY:** I know.

**AJJA:** Good. Then you won't think the lake only belongs to a festival.

He says it lightly and turns towards the path. Ajji is already a few steps ahead, checking whether there is somewhere to sit before they go back.

We find a place near the edge of the grass. The lamps are bright enough to see the path, but not so bright that the water loses its darkness. Ajji settles beside me and takes the last piece of snack from the paper cup.

**AJJI:** Next time we come, we should bring something from home.

**AJJA:** Next time we can decide when there is a next time.

She looks at him.

**AJJI:** You always leave the planning until later.

**AJJA:** It seems to work.

Their exchange is familiar and easy. Neither is making a promise about another visit. They are simply enjoying the evening they have.

I look around once more. The lake is full of small groups and separate conversations. Nobody needs to know everyone else to share the same place. The lamps will be taken away later, the stalls will close and the path will return to its ordinary quiet. For now, it is enough that people have come out to spend an evening near the water.

We leave before the crowd begins to thin. Ajja takes the wider path back, and Ajji reminds him that the road is not going anywhere. He says he knows, but he keeps the slower pace.

**Continuity and consequence:** This is the established Lake Lights Evening on Sunday 21 June, not a newly invented festival. The lamps remain away from the water and the walking path stays clear. Neighbour appearances are conditional on acquaintance and natural presence; omit unavailable residents rather than spawning them. Meera's decision not to photograph is a moment of personal judgement, not a new consent flag or route milestone. No purchase, festival-completion flag, task or system is created by this screenplay scene; the existing festival activity remains separate.

---

## C2-01 — The first conversation about the square

**Provisional window:** Saturday 20 June, afternoon.  
**Location:** Shared square.  
**Cast:** Candy; Ananya, Meera and Devika according to established acquaintance flags; other residents only where their prior introductions permit.  
**Mainline role:** The first shared-space conversation. Candy may contribute one meaningful perspective, but the residents retain ownership of the discussion and any eventual decision.

**Attendance gate:** Apply the following rules to this expanded mainline scene, not only to the legacy draft above. Include Meera's photography observations and dialogue only when Meera is already known and present; include Devika's notice-wording observations and dialogue only when Devika is already known and present. If either is absent or not yet met, omit that resident's entire contribution. Never transfer an absent resident's viewpoint or dialogue to another speaker. Keep every pair exchange conditional on both named residents being known and present; keep the all-three physical-comedy exchange only when all three are known and present. With one eligible resident, use only that resident's self-contained observations and response. With no eligible resident, keep the scene entirely Candy-only, including the major choice, and do not imply that Candy communicated his private view.

The square is busy this afternoon. A child is balancing a paper cup on the low wall. Someone has left a folded newspaper on the bench, and one corner of the noticeboard is lifting in the breeze. Two people cross from the green path while a cyclist slows near the bend. Nobody is doing anything unusual. The place is simply being used by several people at once.

If Ananya is both known to me and present, she has a sketchbook open against her forearm. If Meera is both known and present, she is looking across the square without lifting her camera. If Devika is both known and present, she is reading the noticeboard, where two new sheets have been pinned above an older announcement. Their attention, when they are there, moves between the drawings, the path and the people passing through.

If Candy has met Ananya and she is present, she has three quick drawings ready: a wider path, a shaded bench and a noticeboard that does not block the entrance. She explains that the sketches are possibilities, not a finished plan. She wants to understand how people actually use the path before she settles on anything.

If Candy has met Meera and she is present, she is watching how people move between the tree and the path. She says the photographs can show where people pause, but they cannot explain why someone chose to stop or whether the arrangement has been agreed. She wants to document the space without turning anyone into an unasked-for subject.

If Candy has met Devika and she is present, she has the slim folder she has been carrying for the residents' notes. She points out that two new sheets have been pinned above an older announcement. Before anyone treats the noticeboard or a rota as a rule, she wants the group to be clear about what residents have actually agreed to.

The lead is selected only from residents who are both already known to Candy and actually present in the square, in this priority order: Ananya, then Meera, then Devika. Other residents may contribute only when their own acquaintance and current-presence conditions are met. Never insert Ananya as a neutral fallback when she has not been met or is not present. If no eligible resident is present, omit all resident-present narration and dialogue; keep this as a Candy-only observation. The major choice becomes an internal reflection on what he thinks matters, and it must not set a resident agreement or imply that he told anyone his view.

When Ananya, Meera and Devika are all known to Candy and present, a gust catches the corner of Ananya's sketchbook. Meera reaches out to stop the page folding over, while Devika presses the folder against the breeze. Ananya says the wind is trying to make the drawing less final. Meera says it may be the only thing allowed to change the page today. Devika replies that if they keep holding it open, they might have to agree on something before the paper escapes. Ananya laughs and says she isn't accepting a deadline from the weather. Meera lets go once the page lies flat; Devika releases the folder. The exchange is brief and familiar, a moment of ease before they return to what each has noticed. Candy shares the laugh, but nobody asks him to decide anything.

Where Ananya and Meera are both known to Candy and both are present, Ananya tilts the sketchbook towards Meera.

**ANANYA:** If I move the bench closer to the tree, the path opens up.

Meera studies the drawing.

**MEERA:** Only if the corner stays wide enough for someone coming through with a bicycle.

Ananya shifts the pencil line.

**ANANYA:** That's why I brought the sketch instead of a final plan.

Where Ananya and Devika are both known and both are present, Devika taps the blank space beneath the noticeboard sketch.

**DEVIKA:** A place for notices is useful. A list of instructions is something else.

**ANANYA:** Then the board needs room for information, not rules nobody agreed to.

Where Meera and Devika are both known and both are present, Meera asks whether the photographs could help residents compare the layouts.

**DEVIKA:** They can show how the space is used. They cannot show that everyone has agreed.

**MEERA:** Good. I would rather keep those two things separate.

If two or more eligible residents are present, their conversation continues between the people who are actually there. Nobody is arguing for the sake of it; they are describing different parts of the same place. A clear path matters to someone carrying a bag. A shaded seat matters to someone who wants to stop. A noticeboard can make information easier to find, but it can also become intimidating if the wording sounds like a set of rules. If exactly one eligible resident is present, that person describes only their own observation and the part of the square they want to understand better. Do not turn their account into a comparison between absent residents or imply that anyone else has already agreed.

If an eligible lead resident is present, they turn towards me. The invitation is ordinary: I am asked what I have noticed, not appointed to settle the question.

**Author-only fallback:** If no eligible resident is present, omit all resident-present narration and dialogue and keep the scene as Candy's own observation; the same major choice is an internal statement of what he would pay attention to, not a recommendation delivered to the group.

**Lead-resident dialogue — use only the first eligible resident in the established priority order:**

- **Ananya leads:**  
  **ANANYA:** I have sketched a few ways to arrange the bench, but I want to understand how people actually use the path before I settle on anything.
- **Meera leads:**  
  **MEERA:** People keep pausing under the tree, then shifting when someone comes through with a bicycle. We should look at how the space is used, not just how it photographs.
- **Devika leads:**  
  **DEVIKA:** Before anyone treats the noticeboard or a rota as a rule, we should be clear about what residents have actually agreed to.

I look across the square again. I can see the bench, the tree and the narrow turn near the entrance. I have not spent enough time here to know what every resident needs, but I can understand why the question has come up.

**MAJOR PLAYER CHOICE — C2-01**

If no eligible resident is present, show the three choice labels as Candy's private reflections and omit every resident-specific response line beneath them. Do not stage a voice or message from a resident who is absent. When one or more residents are present, show each named response below only if that specific resident is both already known to Candy and actually present; omit the other residents' lines. The selected lead's response is eligible because the lead was selected through the same met-and-present rule.

1. **Ask what people find inconvenient when they actually use the space.**  
   If a resident is present, Candy asks that lead to describe the practical moments that make someone change direction or wait. If no resident is present, Candy privately identifies those as the kinds of moments he would pay attention to; he does not ask anyone or share the thought.  
   - Ananya: “Good. We should start with the part that makes someone change direction, not the part that looks untidy in a sketch.”  
   - Meera: “That is useful. I can photograph the space after people have moved through, but I do not want to turn anyone into an unasked-for subject.”  
   - Devika: “I can write down the concerns without turning them into a decision yet. Those are two different things.”

2. **Suggest trying one small change for a week before agreeing to anything permanent.**  
   If a resident is present, Candy suggests a reversible arrangement that can be observed in ordinary use. If no resident is present, he privately considers a reversible trial as one possible approach without communicating a proposal or setting an agreement.  
   - Ananya: “A temporary layout. Chalk, a movable bench, nothing that needs a contractor. That I can work with.”  
   - Meera: “A trial gives us something real to compare. The place looks different when people are actually using it.”  
   - Devika: “A temporary arrangement is easier to review. Nobody should be asked to agree to a permanent rule before the options are clear.”

3. **Say you are still getting used to the place and would rather hear what the residents decide.**  
   If a resident is present, Candy says he does not yet know enough to offer a recommendation. If no resident is present, he privately acknowledges that he is still learning the square and has no recommendation to communicate.  
   - Ananya: “Fair. We will argue about the bench without you, then. You can tell us what you notice next time.”  
   - Meera: “That is fair. I can keep documenting the space without asking you to take a side.”  
   - Devika: “That is a reasonable position. Being present does not make you responsible for every decision.”

The selected response changes Candy's remembered approach to the conversation, but it does not make him the organiser, mediator or owner of the square.

**If two or more eligible residents were present:** The residents who are actually present continue talking after the choice. Ananya returns to the sketch if she is present; Meera watches the entrance if she is present; Devika makes a note distinguishing a concern from a decision if she is present. The people present agree that the alternatives should be made clear and the square observed at more than one hour. This is an agreement among those present only; it does not stand in for an absent resident's view. Nobody assigns Candy a task. Ananya may turn the sketch towards the others and draw a second line beside the bench. Meera may point out that the drawing cannot show how people adjust when someone is already sitting there. Devika may agree that both observations can be recorded without treating either as a final decision. Each line is included only when its speaker is present.

If Ananya and Meera are both present, they may differ over whether to move the bench before watching the busier period. If Meera and Devika are both present, they may distinguish a photograph that records the layout from one that implies agreement. If Ananya and Devika are both present, they may discuss whether the notice should describe the concern before proposing a change. These are practical differences, not personal conflict; do not stage a pair exchange unless both named speakers are present.

I stay beside the residents who are there while they compare the available observations. Nobody asks me to choose between them. The conversation has moved on from whether I have an opinion to what those present would like to observe before making their own decisions.

**If exactly one eligible resident led the scene:** Only that resident continues after the choice. Ananya returns to her sketch and keeps the second bench position as a possibility, not a recommendation; Meera looks from the photograph to the path and notes that another hour would give her a different view; Devika records the concern as an open question rather than an agreed rule. Use only the version belonging to the present lead. The resident does not refer to absent neighbours as if they had spoken, agreed or compared views. Candy can listen or leave, but is not asked to confirm the resident's next step.

**If no eligible resident was present:** Omit all resident responses and any statement that the residents agreed to a next step. The selected response remains Candy's private perspective. I look at the bench, the tree and the noticeboard once more. I have a better sense of what I would pay attention to, but I have not shared that thought or changed what anyone else plans to do. The square carries on around me, and I leave the question open.

A child retrieves the paper cup from the wall. The cyclist moves on. The newspaper remains folded on the bench. The square returns to its ordinary movement, with the question still open.

**Continuity:** Lead priority is the first resident who is both met and actually present: Ananya, then Meera, then Devika. Individual descriptions and pair dialogue require the relevant resident(s) to be both known and present. There is no neutral Ananya fallback. If no eligible resident is present, omit all resident-present narration and dialogue; C2-01 is Candy-only and the existing major choice records his private perspective without setting a resident agreement or claiming he communicated it. The three responses remain the existing major player choice, not three separate scenes. No permanent layout decision or Candy responsibility is created.

## C2-12 — The trial, seen in ordinary use

**Provisional window:** Saturday 27 June, afternoon.  
**Location:** Shared square.  
**Cast:** Candy; residents who are already known to him and actually present; no resident is forced into the scene to fill a lead role.  
**Mainline role:** Review the temporary arrangement after ordinary use. When an eligible resident is present, Candy may offer one meaningful recommendation; the present resident can identify what they would examine next without implying that absent residents have agreed. The wider resident group retains the final decision and the ability to revise the layout. If no eligible resident is present, this is a Candy-only observation and his major choice records a private perspective without changing the residents' next step.

**Attendance gate:** Apply these rules throughout this expanded mainline scene. Include each named resident's actions, observations and dialogue only when that resident is already known to Candy and actually present. Omit every absent or not-yet-met resident's individual contribution and every exchange requiring an absent participant; never transfer an absent person's viewpoint to someone else. With one eligible resident present, retain only that resident's self-contained observations and responses and remove group framing. With no eligible resident present, omit all resident decisions, dialogue and outcome summaries; use only Candy's observation and private choice. Household-memory callbacks may recall earlier information but must never imply that the resident is physically present.

The chalk marks are still visible from the first conversation. The bench has been moved just enough to test the walking line, and nobody has fixed anything permanently. The square looks familiar, but I notice the small differences now: the gap beside the bench, the open patch near the tree and the noticeboard cover that has not yet been settled.

If Ananya is both known to me and present, she checks the distance between the bench and the path, then steps back to see it from the entrance. If Meera is both known and present, she compares the empty-space photographs from the previous week and points out where people naturally pause. If Devika is both known and present, she has a short draft ready, but does not read it aloud unless someone asks. These individual observations are omitted for any resident who is absent or not yet known.

If at least one eligible resident is present, the trial is discussed as an ordinary arrangement rather than a performance. People have come through at different hours. Some have stopped; others have crossed without looking at the bench. A person carrying a bag used the wider side. Someone else sat beneath the tree. The observations are useful because they are ordinary, not because every person has been asked to repeat the same movement.

If C2-01 was a resident-led conversation, the participants may carry forward the point Candy actually shared.

**C2-01 choice callback — include only the matching resident-led outcome:**
- **Asked about practical inconvenience:**  
  The notes preserve the concerns the participants discussed in the words people used rather than rewriting them as a design brief.
- **Suggested a temporary trial:**  
  The chalk marks and movable bench are visible reminders that the arrangement was never permanent.
- **Chose to hear the residents' decision:**  
  They have continued without assigning Candy a role.

If C2-01 was Candy-only because no eligible resident was present, or if he missed it, no C2-01 choice was communicated to the residents. The trial and notes visible now reflect decisions the residents made independently. Candy can observe the arrangement, but neither the bench nor the notes should be described as a response to his private perspective.

Where Ananya and Meera are both known to Candy and actually present, Ananya measures the gap beside the bench with the edge of her sketchbook. Meera watches a cyclist pass.

**MEERA:** That turn is easier now. The photograph will not tell us whether it stays easy when the square is busier.

**ANANYA:** Then we check it when it is busy too.

Where Ananya and Devika are both known to Candy and actually present, Devika checks the wording on the temporary notice.

**DEVIKA:** It says this is a trial. It does not assign anyone a permanent duty.

**ANANYA:** That is what I intended. I want the space tested, not a new committee created by accident.

Where Meera and Devika are both known to Candy and actually present, Meera offers to make a second set of photographs after the bench has been used for a few days.

**DEVIKA:** Keep the captions observational. A picture can make a temporary arrangement look officially approved.

**MEERA:** Then the caption will say when it was taken and what was still being tested.

If an eligible lead resident is present, they turn towards me. The question is not whether I can decide for everyone. It is what I think the residents should pay attention to before they settle the next version.

**Author-only fallback:** If no eligible resident is present, omit all resident-present narration, dialogue and exchanges from the discussion below. The scene remains Candy-only until its private-choice close; the major choice is private and cannot be recorded as a recommendation heard by the residents or as a change to their next step.

**Lead-resident dialogue — use only the first eligible resident in the established priority order:**

- **Ananya leads:**  
  **ANANYA:** We have seen how people use it. Now we can adjust the layout around the clear path and the places where people actually pause.
- **Meera leads:**  
  **MEERA:** The photographs show where people pause and where they move through. It is easier to talk about the space when we can see how it is being used.
- **Devika leads:**  
  **DEVIKA:** We have enough to review the arrangement. We should record what worked and leave the parts that need adjustment open.

When the relevant household-memory flag is set, one brief observation may recall what that resident previously contributed. These are memories of earlier conversations, not evidence that the resident is physically present now or that Candy attended an optional scene.

- Deepa's point may be about the shade moving after eleven, children's use of the open patch, or the usefulness of leaving some space unassigned.
- Kiran's point may distinguish a visibly uneven surface from a professional inspection or repair promise.
- Ajji's offer may be a small hardy cutting, with no assumption that she will maintain every plant.
- Meera's photo sequence may be arranged by route, quiet opening frame or changing light.
- Devika's draft may prioritise clear exceptions, task sequence or plain wording; any essential check remains distinct from a voluntary rota.
- Kabir's model may preserve the tree, keep the road turn open, or reflect the layout he chose himself.
- Rohan's game plan may keep an open joining point, a slower game he enjoys, or something that works if Candy cannot attend.
- Isha's print test may focus on distance, hierarchy or the balance between illustration and essential information.

If an eligible resident is present, the lead considers whether the bench can stay where it is. The path is easier to pass, but the noticeboard still needs a cover when the rain comes sideways. The lead keeps those as two separate observations; solving one does not have to wait for the other. The arrangement is useful because it can still change.

If an eligible resident is present, the lead asks everyone to separate what they saw from what they think should happen next. It is a small distinction, but it changes the tone of the conversation. Nobody is asked to defend a preference as though it were a fact.

The resident-led discussion, when present, keeps different observations distinct: the bench was easier to reach closer to the tree; the wider route mattered more when it was occupied; and the shade had moved by a later visit. The observations do not cancel one another. They describe different moments and different ways of using the same space.

If Ananya is both known to Candy and present, she places the two drawings beside each other. She points to the route line, then to the space where someone might stand before sitting down. She says the drawings were never meant to predict every movement. They show the trade-off clearly enough that the residents can decide what they want to test again.

If Ananya is both known to Candy and present: **ANANYA:** If we move the bench, we should check the turn while somebody is sitting there. An empty bench makes every route look wider.

If Meera is both known to Candy and present, she looks at the photographs on her camera. She has not included faces or framed anyone as an example. The pictures show the bench, the path and the changing shade. She says a photograph can help people remember where something was, but it cannot tell them whether a person felt comfortable passing through.

If Meera is both known to Candy and present: **MEERA:** I can show where the space changed. I can't claim the picture tells us what everyone thought.

If Devika is both known to Candy and present, she turns the temporary notice towards the group. The wording says the layout is still being tested and that residents can raise a concern without accepting a permanent duty. She says she will change the text if the group chooses another arrangement, but she will not write a promise that nobody has agreed to keep.

If Devika is both known to Candy and present: **DEVIKA:** We can record what we decided to try. We shouldn't write that everyone has agreed to maintain it indefinitely.

If an eligible resident is present, a short pause follows. Nobody rushes to fill it. The lead looks at the bench and then at the path. The next question is not who will take charge. It is what would make another trial useful.

The lead suggests keeping the bench where it is for a few more days and checking the route when it is occupied. The noticeboard cover can be looked at separately, since the rain issue does not depend on the bench. The two questions do not need to be solved in the same step.

I notice how much of the conversation is about keeping the work small. A bench can be moved. A notice can be rewritten. A concern can be raised. Nobody needs to create a committee, collect a fee or promise a weekly shift before the residents know whether the arrangement works.

If an eligible resident is present, the lead asks whether anyone has a reason to pause the temporary trial before the next observation. No one raises an objection in this conversation. That is not a safety assessment or a claim that the layout has been professionally checked; it only means the present resident is willing to keep observing the arrangement while its unresolved details remain open.

If Meera is both known to Candy and present: **MEERA:** We should be careful not to call the quiet hour proof that the path is clear. We need to see it when people are actually passing through.

If Ananya is both known to Candy and present: **ANANYA:** And we should not move the bench every time one person has a different preference. We need to compare the same things more than once.

If Devika is both known to Candy and present, she writes down the two points without adding a deadline that nobody has chosen. The note is brief: check the route with the bench occupied; review the noticeboard cover separately. Those questions can be revisited after another ordinary day of use.

If an eligible resident is present, I ask whether that means the current arrangement stays.

The lead says the current arrangement can remain in place as a trial, not as a final answer. If someone finds the route difficult, they can say so. If the shade becomes uncomfortable, the bench can move. If the noticeboard cover needs attention, that can be discussed on its own. The two questions do not need to be solved in the same conversation.

I look at the square again with the lead. It is not suddenly more organised. The bench is still a bench, the tree still gives shade that moves, and the noticeboard still needs a better cover. What has changed is that the concern can be discussed without pretending that one person's experience settles the question for everyone.

**MAJOR PLAYER CHOICE — C2-12**

If no eligible resident is present, show the four choice labels as Candy's private reflections and omit every resident-specific response line beneath them. Do not stage a voice or message from a resident who is absent. When one or more residents are present, show each named response below only if that specific resident is both already known to Candy and actually present; omit all other residents' lines. The selected lead's response is eligible because the lead was selected through the same met-and-present rule.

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

The selected response does not become a binding decision. If an eligible resident was present, it changes the next question carried forward by the present resident or residents, without making the layout permanent.

**Author-only fallback:** If no eligible resident was present, omit all four resident-led outcome paragraphs below; the choice records only Candy's private view and changes no resident action.

- **If Candy kept the clear path as the first priority:** If Ananya is both known to Candy and present, she returns to the chalk line and adjusts the bench just enough to preserve the wider turn. She checks the approach from the entrance, then walks the route herself rather than judging the drawing from beside the bench. If Meera is both known to Candy and present, she offers to photograph the layout from the same entrance point after that check, so the comparison shows the space rather than anyone using it. She says she will keep the camera pointed at the arrangement and avoid treating a passer-by as proof that the route works. If Devika is both known to Candy and present, she notes that the clear route is the priority for this part of the trial, but the wording should not turn one temporary position into a permanent measurement. The lead checks the entrance and tree-side views before leaving the chalk line in place. The resident-led next step remains a temporary review of the route while the bench is occupied; nobody is asked to watch it continuously.
- **If Candy kept the shaded sitting place as a priority:** The bench remains beneath the tree for the next part of the trial. If Ananya is both known to Candy and present, she marks the walking edge around it and checks the turn from the entrance. She leaves enough room for someone to pass without asking the person on the bench to move every time another resident approaches. If Meera is both known to Candy and present, she points out that the shade will move during the day, so no one should treat one comfortable hour as proof that the position works at every hour. She suggests comparing the same seat later, when the tree shadow has shifted, rather than photographing the bench only when it looks inviting. If Devika is both known to Candy and present, she says the note can record that the shaded sitting place is being retained during the trial, without promising that it will remain comfortable in every season. The arrangement remains open to review, with the route question separate from the shade question.
- **If Candy asked to compare both layouts on different days:** If Ananya is both known to Candy and present, she keeps both sketches and marks the two positions as alternatives rather than moving the bench back and forth without a reason. If Meera is both known to Candy and present, she says the comparison will only be useful if the photographs are taken from the same viewpoints; otherwise a change in angle could look like a change in the layout. If Devika is both known to Candy and present, she adds that the notes should identify the time and position without making a promise that someone will inspect the square every day. The same route can be compared in ordinary use at different periods before anyone chooses which arrangement deserves another trial. A missed day is not treated as a failed test, and nobody has to rearrange their routine to produce a perfect record. Nobody sets a daily inspection or asks Candy to attend.
- **If Candy stayed out of the decision:** If Ananya and Meera are both known to Candy and present, they continue discussing the practical trade-off. Ananya says she can keep the two layout sketches without asking anyone to choose immediately; Meera says she can record the different views without making a photograph stand in for a resident's opinion. If Devika is both known to Candy and present, she records the residents' own next step rather than adding Candy's preference to the note. The current arrangement remains temporary, with the bench position separate from the noticeboard cover. If more than one resident is present, they may briefly disagree about which question should be answered first before recognising that the route and shade can be reviewed separately. If only one resident is present, she can keep the two questions separate without forcing a choice. The next step remains resident-led; Candy's choice not to direct it is not treated as a problem, and nobody asks him to confirm the decision.

**If an eligible resident was present:** The four outcomes differ in which question the present resident takes forward first, but none makes the layout permanent. The noticeboard cover remains a separate question. If Devika is both known to Candy and present, she can clarify wording. If Ananya is both known to Candy and present, she can adjust the drawings when there is something specific to compare. If Meera is both known to Candy and present, she can document a later version if a visual record is useful, with captions that identify it as a trial. Nobody declares the square finished. The present resident has identified a useful next step and left the parts that need more observation open. Candy is not asked to maintain the chalk marks, check the bench or collect comments.

**If no eligible resident was present:** Skip the resident discussion and outcome summary entirely. I leave the square with my own preference still private. The trial remains whatever arrangement the residents had already put in place; my observation has not changed it, and I do not know what they will examine next.

If an eligible resident was present, I step away while the conversation continues. A person crosses the square without stopping. Another sits beneath the tree. The place has not become a project that needs everyone to watch it. It is still part of the neighbourhood's ordinary day.

**Continuity:** C2-12 is the existing second major shared-space choice. Lead priority is Ananya, then Meera, then Devika, but only among residents Candy has already met who are actually present. Pair dialogue requires both residents to be known and present. If none are eligible, keep the entire scene Candy-only and treat his choice as a private perspective that does not change the residents' next step. Household callbacks require their actual flags and must not imply optional-scene attendance. The selected resident-led outcome is reflected later by C2-14 only when Candy was present for and heard it; do not announce a final permanent layout here. Missing optional scenes must never be described as attended.

## C2-64 — The lane without lights

**Provisional window:** Wednesday 24 June, night.
**Location:** Grandparents' veranda and the lane between the principal homes.  
**Cast:** Candy, Ajja and Ajji; neighbours appear only if Candy has already met them and they are naturally present outside their homes.  
**Mainline role:** Give the neighbourhood an ordinary shared moment outside the square discussion. A brief power cut changes the evening rhythm without becoming an emergency, a quest or a new system. The scene is about people being near one another without needing a meeting or a reason to organise anything.

The fan stops first.

I notice because the room becomes quiet in a way it usually isn't. The refrigerator gives a short click, the light above the dining table goes out, and the house settles into the damp evening air.

Ajji looks towards the ceiling.

**AJJI:** Ayyo. Just when I was about to serve.

Ajja reaches for the small rechargeable lamp on the shelf. He checks its switch, then places it on the table where the light can reach the kitchen entrance.

**AJJA:** At least this one was charged.

**AJJI:** Because I reminded you yesterday.

**AJJA:** I was going to say that.

She gives him a look that makes the answer unnecessary.

I check my phone. There is no signal problem and no message explaining the cut. The lane outside is still visible through the open windows, but the usual electric lights have disappeared. A scooter passes slowly at the far end. Someone calls out to ask whether the power has gone in the next house too.

**VOICE FROM THE LANE:** Current gone?

**AJJA:** Looks like it.

A reply comes from farther down the road. The outage seems to cover more than one house, but nobody sounds worried. It is an inconvenience, not an emergency.

Ajja opens the veranda door wider. The air outside is warmer than the room had been, though a faint breeze moves through the trees. I carry the lamp to the veranda and set it on the low table. The light makes a small circle around the chairs and leaves the garden beyond it in shadow.

Across the lane, the Shetty house has a rechargeable lantern on its veranda.

**Attendance gate:** Include Deepa's action and dialogue only if Candy has met her and she is naturally outside; her presence does not imply that Kiran or Kabir are present.

Deepa checks that the light reaches the steps rather than shining into the road. She shifts the lantern a little and watches the edge of the veranda become visible.

**Attendance gate:** Include Kiran's action and dialogue only if Candy has met him and he is naturally outside.

Kiran checks that the extension lead from the backup lamp does not cross the walking space. He moves it closer to the wall and tests that nobody can catch a foot on it.

**Attendance gate:** Include Kabir's action and dialogue only if Candy has met him and he is naturally present.

Kabir stands behind the lantern, turning his hands into shapes on the wall.

**KABIR:** Look. This one is a bus.

The shadow has a long front and a square roof. It moves across the wall, stops, then moves again.

**KABIR:** It's looking for the stop.

**Attendance gate:** Include Kiran's response only if he is also naturally present.

Kiran looks at the shadow and then at the cardboard town visible through the open doorway.

**KIRAN:** You can change it again tomorrow. It doesn't have to be solved tonight.

**KABIR:** I know.

He moves the shadow bus across the wall once more.

At the Nayak house, another lamp comes on near the front window.

**Attendance gate:** Include Kavitha's action and dialogue only if Candy has met her and she is naturally outside.

Kavitha holds a small torch and checks that the path from the gate remains visible.

**Attendance gate:** Include Sandeep's action and dialogue only if Candy has met him and he is naturally outside.

Sandeep brings a second rechargeable light from inside and sets it on the ledge.

**Attendance gate:** Include Rohan's action and dialogue only if Candy has met him and he is naturally present.

Rohan points his phone towards the veranda ceiling.

**ROHAN:** I'm providing atmosphere.

**Attendance gate:** Include Tara's response only if Candy has met her and she is naturally present with Rohan.

**TARA:** You're going to have two percent left before the power comes back.

**Attendance gate:** Include Kavitha's reply only if she is naturally present and Rohan is also present.

**KAVITHA:** Provide it without blinding everyone.

Rohan lowers the phone. Sandeep's lamp gives the front window a steadier light. The people who are there settle into the temporary arrangement without making a production of it.

The darkness makes ordinary sounds travel farther. A gate clicks shut. Someone moves a chair. A pressure pump starts somewhere beyond the lane, then stops. The houses are still separate, each with its own evening, but for a few minutes the verandas are visible to one another.

A bicycle rolls slowly along the lane. The rider has a small light fixed to the handlebar, and someone near a gate lifts a hand to show that the path is clear. They exchange a few words and continue. Nobody calls a meeting or asks who has power. Each house has found a way to finish the evening.

From farther down, a radio plays for a moment, then its volume drops as someone turns it down. A pressure cooker whistles in one of the houses, and a woman calls inside to ask whether the food is ready. The answer comes back that it needs a few more minutes. The ordinary sounds have not been replaced by silence; they have simply become easier to hear.

I lean back and look towards the houses. The lane feels wider without the bright windows, though nothing has moved. I can see where one veranda ends and another begins, the small gaps between gates and the leaves hanging over the wall. The darkness has not made the neighbourhood unfamiliar. It has shown me a version of it that is usually covered by the light from inside.

Ajja asks whether I want to move my chair closer to the lamp. I say I can see well enough.

**AJJA:** I wasn't asking about the light. That chair is more comfortable.

I move it a little. He shifts his own chair back to leave room near the table, then returns to watching the lane.

If Candy has met Meera and she is naturally outside, she appears at the edge of her veranda with a small battery light. Her camera bag stays inside.

**MEERA:** I thought about taking a picture. Then I realised I'd spend the whole evening trying to make the darkness look interesting.

**CANDY:** Isn't that your job?

**MEERA:** Only when I choose it. Sometimes I want to sit down and let the evening be an evening.

She looks towards the trees, where the last of the daylight has not quite disappeared.

**MEERA:** Also, every window would turn into a bright rectangle. It would look like a photograph about power cuts, not the people who are actually here.

She does not take out her camera. The light stays on the veranda table, and the conversation moves on.

If Candy has met Ananya and she is outside, a warm light is visible from her front room. She steps to the veranda after making sure the children stay away from the wet edge of the steps. One of them is holding a paper shape against the wall; she asks them to keep it away from the lamp.

**ANANYA:** We were in the middle of something important.

**CANDY:** What was it?

**ANANYA:** Apparently, a bridge that can survive a flood. The electricity has interrupted the engineering department.

She glances back into the house. The children continue arguing about where the paper supports should go. Ananya does not ask Candy to help or explain the project. She simply smiles at the noise and returns to the veranda.

If Candy has met Devika and she is outside, a small reading light is visible on her balcony. She has brought a book out rather than trying to read by the phone.

**DEVIKA:** I was at the interesting part.

**CANDY:** Bad timing.

**DEVIKA:** Excellent timing, actually. The book was beginning to take itself too seriously.

She closes it with one finger marking the page. The joke is dry enough that she does not need to smile for it to land.

The conversations are short. Nobody gathers everyone into one group or asks what should be done about the outage. People check that the steps are visible, make room for one another and return to whatever they were doing. A few greetings cross the lane. Someone offers to bring another lamp if a house needs one; the offer is accepted with a thanks, not turned into a rota.

Ajji brings a steel tumbler of water to the veranda and places it beside me.

**AJJI:** Don't sit here and forget to drink.

**CANDY:** I won't.

**AJJI:** You say that as if I haven't met you.

Ajja shifts his chair a little so the lamp lights both seats. He watches the lane for a moment.

**AJJA:** When I was young, people used to come outside during a power cut. Not every time. Only if the weather was decent.

**CANDY:** And you all talked until it came back?

**AJJA:** Sometimes. Sometimes everyone complained and went inside again.

He takes a sip of water.

**AJJA:** We had fewer things to check on a phone. That doesn't mean every conversation was better.

I laugh. His phone is on the table beside the lamp, unused. The lane carries on around us, with the same small sounds and pauses that had been there before the lights went out.

A little later, the electricity returns. The fan starts with a low mechanical hum. The lights come back in the houses one by one, not all at once. The verandas become ordinary again.

**Attendance gate:** Include the following return beats only for residents whose earlier actions were included.

Kabir's bus shadow disappears. Rohan's phone screen goes dark. Meera picks up her lamp and takes it inside. Devika opens her book at the marked page. Ananya calls the children back from the doorway.

Ajji lifts the empty tumbler.

**AJJI:** Good. Now I can serve dinner properly.

**AJJA:** The lamp did a good job.

**AJJI:** The lamp didn't cook anything.

She goes inside. Ajja follows after folding the newspaper he had brought out. I remain on the veranda for another moment, listening to the fan and the distant sound of a scooter turning into the next lane.

The power cut has not changed anyone's plans. Nobody has become closer because the lights went out, and nobody has been given a new responsibility. I have simply seen a few minutes of the neighbourhood that usually happen behind lit windows: a family finishing a game, someone choosing not to work, someone trying to read, someone waiting for dinner.

When I go inside, the lamp is still on the table. Ajji tells me to switch it off before I forget. I do.

**Continuity and consequence:** This is a one-off atmospheric scene, not a recurring power-outage event or new simulation system. Every named resident is gated independently by prior acquaintance and natural presence; one family member's presence never implies another's. Child dialogue is included only when Candy has met the child and the child is naturally present. Kabir's shadow-bus moment is self-contained and does not assume Candy saw the earlier model scene. No repair, emergency, new relationship flag, household duty, group event or player task is created.

---

## C2-66 — The first follow-through

**Provisional window:** Sunday 28 June, afternoon after C2-28; if C2-28 was missed, the neutral follow-through shifts to the evening window.
**Location:** Town square.  
**Cast:** Candy; residents who are already known and actually present. No resident is forced into the scene to explain the outcome.  
**Mainline role:** Show the first ordinary consequence of the residents' ongoing temporary trial and, when Candy attended C2-28, the limited next step selected there. The residents begin that step without treating it as a final layout decision. If Candy missed C2-28, the scene supplies only the current visible state and does not claim he heard the earlier discussion or that a new step was selected.

The square is familiar, but I take a moment to notice how the temporary arrangement is being used today. The noticeboard is still near the entrance, the tree still throws shade across the open patch, and the bench is still the same bench. I cannot tell from the arrangement alone what the residents discussed or whether they decided to change anything.

**If Candy attended C2-28:** The residents considered the one observation passed on after his visit alongside the notes they were already comparing. It was one view, not an instruction; the residents chose the limited next step themselves.

**C2-28 outcome — use exactly one path:**

- **If the residents chose to move the bench slightly:** The bench has been shifted by a small amount, enough to open the turn near the entrance. The chalk mark remains faintly visible beside its earlier position. The seat now catches less shade at this hour, and the residents have not decided whether the trade-off is worth keeping.
- **If the residents chose to improve the notice:** The bench has not moved. A second copy of the temporary notice is positioned where someone approaching from the green path can read it without stepping into the walking line. The wording still describes a trial and does not claim a permanent decision.
- **If the residents chose to preserve the open patch:** The open patch remains free of furniture or new markings. A small note on the board says the space is being left available for passing, pausing and play. Nobody has assigned it a single purpose.
- **If the residents chose to wait for more observations:** The arrangement is unchanged. The temporary notice remains in place, and there is no new instruction. Waiting has not been converted into a failure or an obligation to watch the square every day.

**Author-only fallback:**

If Candy missed C2-28, omit all four outcome-specific paragraphs. The temporary arrangement from C2-12 remains in use, with no additional C2-28 change attributed to the residents. Show only the visible state and a neutral notice that the temporary trial is continuing. Do not assign one of the four C2-28 outcomes, imply a review decision, or describe a discussion Candy did not witness. Any resident discussion later in this scene is a current conversation, not a report of C2-28.

I walk through the square once, then return by the other side. The space is not empty. A person crosses with a shopping bag. Someone sits beneath the tree, looking towards the road. A child slows near the open patch, then continues after an adult calls from the path. Nobody is repeating a movement for the sake of a test.

If Ananya is known to Candy and present, she is looking at the turn from the entrance rather than standing beside the bench. She watches a person pass while someone else is seated, then makes a small mark in her notebook.

**ANANYA:** It matters more when someone is actually using the seat. Otherwise we're measuring an empty shape.

If Meera is known to Candy and present, she is standing a little farther away, comparing the square with the view from the green path. Her camera remains in its bag.

**MEERA:** I could photograph the change, but I would still need to say what the picture doesn't show.

If Devika is known to Candy and present, she is reading the temporary note. She checks that the wording describes the action as a trial and does not suggest that a permanent arrangement has been approved.

**DEVIKA:** The note should say what changed. It shouldn't make the change sound more settled than it is.

**Author-only fallback:** Only residents who are both known and actually present may speak. If none of the named residents is eligible, the scene remains Candy-only; no resident conversation or decision is invented.

The next few minutes are ordinary. Someone approaches the bench and pauses before sitting. A second person passes behind them. The first shifts their bag closer to their feet, leaving room without being asked. The route works in that moment. It does not prove that it will work at every hour, for every person or in every kind of weather.

A woman comes from the lane with a cloth bag resting against her hip. She pauses near the bench, looks at the open space behind it and adjusts the bag before sitting. She does not look towards the people who have been discussing the layout. After a minute she stands, checks that the bag is closed and continues towards the market lane. The bench has served its purpose for that moment; nobody needs to ask her to explain whether it worked.

A little later, someone approaches the noticeboard from the green path. They stop long enough to read the temporary note, then continue without entering the square. The notice has given them information without requiring a conversation. It is a small use, but it is different from the person who sits or the child who crosses the open patch.

I look towards the noticeboard again. It is easier to understand what is being tried than it was at the beginning of the month. It still cannot answer every question. The residents have not agreed who would pay for a permanent change, whether the bench should stay in one position through the next season or what should happen if a different concern appears. Those questions are not being hidden; they are simply not part of today's small follow-through.

The difference matters to the people talking about it. A temporary arrangement can be useful without becoming a promise that the residents will keep it forever. A notice can explain what is being tried without making the people who wrote it responsible for every future problem. The square has ordinary users who were not part of the discussion, and their needs may change from one day to the next.

If one or more eligible residents are present, use the matching opener:

- **If Candy attended C2-28:** I ask whether this is what they expected to see after Sunday's review. The present resident or residents say the selected next step is in place, but they want to see it in ordinary use before deciding whether another adjustment is needed.
If Candy missed C2-28, use this alternate question: I ask what they have noticed about the temporary arrangement since the trial began. The present resident or residents describe its current use without referring to a review I missed or claiming that a C2-28 outcome was selected.

They do not ask me to monitor the square or report back.

If Ananya is known to Candy and present, she says the observations so far are not enough to understand every hour of the day. The morning may be different, and the shade will move again when the weather changes. She does not want people to start standing near the bench with notebooks just to prove that the trial is being observed.

**ANANYA:** If someone notices a problem, they'll say so. We don't need to turn the square into an experiment every time somebody walks through it.

If Meera is known to Candy and present, she says a photograph can preserve one arrangement, but it cannot explain whether a person felt comfortable using it. She would rather keep a few honest records than create a sequence that looks more conclusive than it is.

**MEERA:** I can show where the bench was. I can't show what every person needed from it.

If Devika is known to Candy and present, she says the note should describe the current arrangement and leave the rest open. If the residents decide to adjust something later, they can write that then. Candy is not asked to collect observations, and nobody assigns him a return visit.

**Author-only presence gate:** The following full discussion is used only when at least two of the named residents are both known to Candy and actually present. It must not play with only one resident. If exactly one is present, omit the group discussion and use the single-resident version below. If none is present, omit all resident dialogue and discussion; retain only Candy's observation of the visible arrangement.

**Two or more eligible residents present:** One resident says the current arrangement is easier to understand at a quieter hour. Another says the busy period still asks people to make small adjustments. Neither observation cancels the other; the arrangement can be usable without working identically for every person or every hour.

If Ananya is present, she asks whether another change is needed today. The residents who are present do not think one is. The current temporary arrangement is usable for now, and another adjustment would make it harder to understand what ordinary use has shown. Those present agree to leave it as it is for the next few ordinary days rather than keep changing it in response to each passing observation.

If Devika is present, she reads the note once more. She removes a phrase that sounds like the residents have approved a final layout and replaces it with a shorter description of the temporary arrangement. The wording does not promise that the current arrangement will remain permanently or that every concern has been addressed.

**DEVIKA:** If someone reads this tomorrow, they should know what is happening today. They shouldn't think we've made a rule for the whole season.

If Meera is present, she says she will keep her photographs private unless she decides there is a reason to show them. She does not want people to feel watched while using the square. If Ananya is also present, she agrees that the trial should remain part of ordinary life, not become an event that people have to perform for.

The resident who would prefer a different approach looks over the square once more, then nods. They have not changed their preference, but they can accept leaving the current temporary arrangement in place for now. Nobody asks Candy to choose between them.

**DEVIKA, if present:** That's enough for now. We don't need to write a conclusion before we've had time to use it.

If Devika is present, she raises whether the notice should say how long the arrangement will remain and explains that a date would sound more certain than the group is. If Ananya is present, she suggests leaving the wording open and changing it only when there is a real reason. If Meera is present, she says that any later record should be clearly dated rather than blended into this afternoon's observations.

If Kiran is known and present, he agrees that the report about the uneven paving should stay separate. The people responsible for the surface can decide whether an inspection is needed; the residents' layout discussion cannot answer that question. If Deepa is known and present, she says the open patch should remain available for different uses rather than being described as a children's area or a waiting area. The point is not to assign it a new purpose, but to leave room for people to use it differently.

The residents who are present do not create a schedule for checking the square. They agree that anyone who notices a specific problem can raise it through the usual neighbourhood conversations. That is not the same as asking one person to watch the place or report back. The temporary arrangement can remain visible without turning into a responsibility that follows someone home.

A resident asks whether Candy will be around the square again during the week. He says probably, though he has no particular reason to come at a fixed time. If Ananya is present, she says that is how it should be: he can pass through, sit down or take the longer path without turning the visit into an observation round.

**ANANYA, if present:** Use the place like everyone else. If you notice something, you can mention it. You don't have to keep an eye on it for us.

Candy says that sounds easier. If Devika is present, she adds that the temporary note is information, not an invitation to supervise the square. The residents present have made a limited decision, and the people who use the space can get on with their day.

The conversation ends without a vote. The people who have work return to it; the others continue through the square. The next step is small enough that nobody needs to rearrange their week around it.

A resident asks whether anyone needs to come back tomorrow specifically to see how the temporary arrangement is being used. Those present agree that no special visit is needed; if someone is already passing through, they will see the square as part of their day. If a specific concern comes up, they can talk about it then. Nobody needs to stand around waiting for something to go wrong.

If Meera is present, she says she may take another photograph if she happens to be there, but she is not promising a daily record. If Devika is present, she agrees that the note can remain in place without someone being assigned to check it. The decision is allowed to sit quietly beside the rest of the neighbourhood's routines.

**Exactly one eligible resident present:** Only the one resident's own observation is used. Ananya may say the current arrangement is usable for now, but she does not want to keep adjusting it without a specific reason. Meera may say that any photograph she takes records this afternoon only and cannot tell them what everyone thinks. Devika may say the notice should describe what is happening now without making it sound permanent. Kiran may say the paving report remains separate from the layout discussion and is not an inspection. Deepa may say the open patch should remain available for different uses rather than being assigned to one group. Use only the sentence belonging to the person actually present. They do not claim another resident is there, agree on a new group decision or ask Candy to monitor the square.

**No eligible resident present:** Keep the scene Candy-only. He sees the temporary arrangement and the ordinary use around it, but no resident dialogue, group discussion or decision is shown. The visible state does not tell him who agreed to it or what anyone privately thinks.

I leave by the green path. Behind me, the bench, notice and open patch remain part of the same ordinary place. The temporary arrangement is still being used; I do not know what the residents may decide next.

**Continuity and consequence:** This is the first follow-through to C2-28, not a second major choice or a new trial. If Candy attended C2-28, use only the matching outcome. If he missed C2-28, show the temporary arrangement from C2-12 without assigning one of the four outcomes; any resident discussion in this scene is a present-tense conversation and must not be framed as a report of the missed review. Use only residents who are already known and actually present. No permanent layout, repair, inspection, maintenance rota, new flag or player responsibility is created.

---

## C2-68 — The version she sent

**Provisional window:** Thursday 25 June, afternoon.

**Availability gate:** This is the conditional mainline follow-through for Isha's college composition. It uses her established Thursday-afternoon Shetty-home window and is available only after Candy has met Isha and her existing three-stage arc is complete (`met-isha` and `isha-arc-3-complete`). If either prerequisite is absent, leave the scene unplayed and let Isha's existing introduction/arc retain priority; do not force a first meeting or interrupt an unfinished arc.  
**Location:** Shetty home.  
**Cast:** Isha; Candy. Deepa is not assumed to be present.  
**Mainline role:** Pay off Isha's independent coursework from C2-60 with a decision she makes herself. This is not another notice-design exercise, and Candy is not asked to approve or edit the work.

Isha has the same three prints on the table, but they are no longer spread out in a row. One is in a clear sleeve, another is folded beneath a notebook, and the third has a small pencil mark near the edge.

She notices me looking.

**ISHA:** I sent one.

I ask whether she means the assignment.

**ISHA:** Not the final submission. I sent the revised version to the classmate I mentioned. I wanted to know what they saw before I explained it.

She opens the image on her phone. The roofline is still there, but the rain marks have more space between them. The gap she was testing is visible now, and the heading no longer presses against the edge.

**ISHA:** They said it looked like the rain had stopped for a second. Then they asked whether I meant it to start again.

She smiles at the question.

**ISHA:** That's close enough. I didn't need them to guess the exact idea. I wanted them to notice the pause.

The classmate also thought the bottom of the page was too empty. Isha says she considered filling it with a few more marks, then decided not to. The empty space is doing something; adding detail just because it is available would make the page busier without making the idea clearer.

**CANDY:** So you're keeping it?

**ISHA:** I'm keeping this version. I might still change the spacing before I submit it, but I'm not going back to the first one just because it looks more balanced.

She puts the phone beside the prints. The decision sounds small, but she has spent several days comparing versions and asking what each one actually communicates. She is not trying to make the page perfect. She is trying to make it behave the way she intended.

I ask whether she wants to show me the other version.

**ISHA:** You can look. But don't pick one for me.

She slides the folded print across the table. It has the same roofline, but the marks are arranged in a neat row. It is easier to understand at first glance, though the pause has almost disappeared.

**CANDY:** This one feels more finished.

**ISHA:** It does. That's why I liked it first.

She puts the two prints beside each other. The cleaner version has a stronger shape, but the revised one leaves a little uncertainty. She says she used to think that uncertainty meant the design was unfinished. Now she is less sure. Sometimes a page needs a quiet part that does not explain itself immediately.

Her phone lights up again. The classmate has sent a second message, asking whether the marks are meant to be raindrops or commas. Isha reads it, then laughs.

**ISHA:** Good. They are still looking at it.

She does not answer immediately. She wants to decide whether the ambiguity is useful or merely confusing. The question is hers to settle; the classmate's response is information, not a vote.

She types a reply, deletes it, then tries again. The first version explains what the marks are meant to represent. The second asks the classmate what they noticed before reading the explanation. She sends the second one. It is a better test of the page, and it does not require her to defend the design before she has decided what she wants it to say.

**ISHA:** I don't mind if they read it differently. I just want to know whether the page gives them something to look at.

She says that in college, feedback can sometimes feel like a list of corrections. She is trying to separate a useful question from a suggestion that would simply make the page look more conventional. The classmate has not told her what to submit. Isha is still deciding what she wants the composition to do.

**CANDY:** Are you going to explain it?

**ISHA:** Not yet. If I explain it now, I won't know whether the page can hold the idea on its own.

She writes the question in the margin of her notebook: *Does the pause read before the explanation?* Under it, she adds a second line: *If not, is that a problem?*

I ask whether the assignment is due soon.

**ISHA:** Not tomorrow. I have time to look at it again. I don't want to keep changing it just because I can.

She puts the clearer version into the sleeve and leaves the revised one on the table. The choice is not a declaration that one is objectively better. It is the version she wants to continue with.

A message arrives from Tara. It is a photograph of a music notebook with a line crossed out and rewritten. Tara says she has finally stopped changing the same section. Isha replies that she has also stopped, at least until tomorrow. Neither asks the other to judge the work. They exchange a couple of teasing messages and put their phones away.

Isha gathers the remaining prints and places them in a folder. The page is not connected to the neighbourhood notice, and she has not decided whether to use it in a portfolio. She has simply chosen the version she wants to keep working on.

**ISHA:** I think I know what I'm sending now. I'll look at it once more when I have fresh eyes.

She closes the folder. There is no deadline announcement or dramatic sense of completion. The work has moved forward because she made a decision, not because somebody else told her which version to choose.

**Continuity and availability:** This scene follows C2-60's personal coursework when that conversation was attended. If C2-60 was missed, Isha gives only the brief context needed to understand the current composition; she does not assume Candy saw the three earlier prints. The existing `isha-arc-3-complete` prerequisite protects the earlier Isha arc from being displaced; this scene uses the existing Thursday-afternoon Shetty-home window, which is also a valid window for the print-test callback, not a later afternoon window. Isha owns the design and submission. No grade, deadline, portfolio decision, new character or academic system is created.

---

## C2-69 — The version the group kept

**Provisional window:** Wednesday 24 June, afternoon.

**First-meeting priority:** If Candy has not met Tara, her existing `tara-first-meeting` event at Nayak home takes priority in this Wednesday-afternoon window. Once it sets `met-tara`, C2-69 can follow in the same window; do not duplicate the introduction or create a second flag. If C2-48 or C2-37 was attended, no first-meeting event is needed.  
**Location:** Nayak home.  
**Cast:** Tara; Candy. Other music-group members are not physically present.  
**Mainline role:** Complete the next step Tara chose in C2-48 and C2-37. Show her accepting a group solution without losing her own competitive spark or making Candy responsible for her confidence.

Tara has come back from rehearsal with her music sheet folded into quarters. She places it on the table, smooths the crease with her palm and looks at the pencil marks along the edge.

**TARA:** We changed it again.

I ask whether the group kept the version they tried last time.

**TARA:** Mostly. Which is annoying, because I was prepared to defend the other one.

She explains that they tried the transition with the full arrangement again. The longer pause still worked when they played softly, but it made the next entrance feel late when the group picked up the energy. One of the others suggested keeping the phrase Tara liked and changing the cue before the next part.

She had disliked the suggestion at first. It sounded like another small correction that would make the whole piece harder to remember. But they tried it twice. The first time, the entrance came too early. The second time, the person leading the next phrase waited for the final note to settle, and the group moved together.

**TARA:** It was better. I hate that it was better.

She laughs at herself, then opens the folded sheet. The original marks are still there, but a new pencil line has been added where the cue changes. The group did not erase her work or replace the section. They kept the part that carried the feeling she wanted and changed the timing around it.

**CANDY:** So you didn't have to choose between the two recordings.

**TARA:** No. We found a third version. That's what happens when I stop treating the first two like finalists.

She says she had spent too much time listening for the exact pause she wanted. In rehearsal, the group could hear the same passage from different places. One person noticed the entrance, another felt the rhythm, and someone else could tell when the phrase stopped sounding connected. Their suggestions were not all equally useful, but together they showed her what she had missed.

She is still pleased that the opening idea came from her. She is also pleased that the group improved it. The two feelings sit beside each other without needing one to cancel the other.

She explains that the hardest part was not hearing the suggestion. It was playing the new cue without waiting for someone to tell her that it was right. The first time, she watched the others too closely and missed her own entrance. The second time, she listened to the phrase instead of checking their faces. The change made more sense when she trusted the group to hold their part.

**TARA:** I still want the opening to sound like mine. I just don't need every bar after it to prove that I wrote it.

She says she may suggest another small change at the next rehearsal if the transition feels wrong in the full arrangement. But she is not preparing a new recording tonight. She can let the group play it once more before deciding whether anything needs to change.

**TARA:** I wanted them to use my version. I didn't realise I mostly wanted them to hear what I was trying to do.

She taps the revised cue with her pencil. The next rehearsal will tell them whether the change holds when they play the whole piece from the beginning. She has not declared the arrangement finished, but she is no longer planning to send another set of recordings before they meet.

I ask whether she is disappointed that the group changed the part she worked on.

**TARA:** A little. But not enough to put it back just to prove I can.

She says she likes competing. She likes being prepared and she likes noticing a mistake before anyone else does. None of that has disappeared. She is learning that being good at something does not mean having the only useful opinion in the room.

Her phone lights up with a message from one of the group members. It is a short voice note saying the new cue felt easier to follow. Tara listens once, then puts the phone down.

**TARA:** That's enough feedback for tonight. If I listen to it ten times, I'll start inventing problems.

She folds the sheet again, more carefully this time. The revised marks remain visible along the edge.

**CANDY:** Sounds like you can leave it alone for a day.

**TARA:** I can try. Don't tell anyone. I have a reputation.

She grins and takes the sheet towards her room. The group will play it again when they next meet. For now, Tara has accepted a shared version without pretending she never preferred her own.

**Continuity and availability:** This is a follow-up to Tara's own rehearsal process, not a neighbourhood-square decision. If C2-48 or C2-37 was missed but Candy has met Tara, she supplies only the brief context needed to understand that the group has been testing a transition. C2-69 requires the existing `met-tara` acquaintance flag and uses Tara's established Wednesday-afternoon Nayak-home window, which also supports her existing Chapter Two rehearsal-message event. If the first meeting has not occurred, let `tara-first-meeting` run first in the same window, then allow C2-69; if the flag remains absent, omit C2-69 and its C2-14 callback. No one-off night schedule is needed. No group member is physically present, no final performance is scheduled and no permanent music arrangement is locked.

---

## C2-70 — The names in the notebook

**Provisional window:** Saturday 27 June, morning.

**First-meeting recovery:** If Candy has not met Kavitha, she introduces herself before showing the notebook: **KAVITHA:** I'm Kavitha, Rohan and Tara's mother. I don't think we've properly met. Record the ordinary first-meeting memory in her existing `kavitha-nayak` resident acquaintance record; do not create any new `met-*` or persistent route flag. Do not repeat the introduction if C2-45 was attended.  
**Location:** Nayak home, veranda.  
**Cast:** Kavitha; Candy. Sandeep, Rohan and Tara are not assumed present.  
**Mainline role:** Give Kavitha a personal moment beyond family scheduling and teaching logistics. Her interest in biology is shown through a private field notebook, not a lesson or a task for Candy.

Kavitha has a notebook open on the veranda table. Several leaves are pressed between sheets of paper, each one separated by a small strip of tissue. A pencil lies beside the page, and a glass of water has been pushed towards the far corner to keep it away from the paper.

She looks up when I approach.

**KAVITHA:** I'm sorting these before I forget which day they came from.

I ask whether they are for school.

**KAVITHA:** Some of them were. These are mine.

She turns the notebook so I can see. Each leaf has a date and a short note beside it. Some entries describe where she found it; others mention how the edges changed after a few days of rain. The handwriting is neat but not decorative. A few pages have corrections where she has changed a plant name or added a question mark.

**KAVITHA:** I used to keep these for lessons. Then I realised I was collecting them even when I had no class that needed them.

She picks up one of the thinner leaves by its stem. It has dried flatter than the others, and one edge has curled slightly.

**KAVITHA:** This one looked ordinary when I found it. After it dried, the veins became much easier to see.

I look more closely. The lines are fine and uneven, branching from the centre towards the edge.

**CANDY:** It looks different from when it was fresh.

**KAVITHA:** It is different. Pressing it preserves one stage. It doesn't preserve the whole plant.

She says that is one of the things she tries to explain to students. A specimen can be useful, but it is not the same as watching something grow. A leaf in a notebook cannot show the way it moved in the wind or how its colour changed after rain. The record is still valuable; it simply answers a smaller question.

She turns to another page. This one has a small sketch beside the pressed leaf. The sketch is less precise than the specimen, but it includes the shape of the branch and the way the leaves were arranged.

**KAVITHA:** I drew this before I pressed it. I wanted to remember where it sat on the branch.

I ask whether she enjoys drawing.

**KAVITHA:** I'm not very good at it. That's probably why I still do it.

She says she likes the part of biology that begins before someone knows the correct name. A student notices that one leaf is rougher than another, or that a flower closes when the light changes. The question comes first; the vocabulary follows. She does not mind teaching the names, but she wants students to have something they are curious about before the lesson becomes a list.

**KAVITHA:** If they remember one thing because they noticed it themselves, I don't have to keep asking them to remember it.

She closes the notebook halfway, then opens it again to a page near the back. There is a gap where she has left space for another specimen.

**CANDY:** Are you going to fill that one?

**KAVITHA:** Maybe. I don't collect something just because there is an empty space.

She says it with a small smile. The notebook is not an assignment, and she does not need to complete it. Some pages have more detail than others. A few entries remain questions because she has not found a reliable answer.

She asks whether I still watch science videos. I tell her I do, especially when a small question leads to something I had not expected to learn.

**KAVITHA:** That's a good way to start. Just don't let the video convince you that you understand the whole subject in ten minutes.

I laugh. She says she watches short explanations too, but she likes checking what they leave out. A clear diagram can make a process easier to understand, but it can also hide how many conditions affect it in real life.

She turns one page back and points to a note about the same plant seen in two different places. The leaves are similar, but the light and soil around them were not. She has not written a conclusion because she would need more observations.

**KAVITHA:** I can write down what I saw. I don't have to pretend I know why it happened.

I notice one entry where the first label has been crossed out but is still readable. The new note beside it is shorter, with a question mark at the end.

**CANDY:** You changed the name?

**KAVITHA:** I changed my mind about the name. I wrote the first one because the leaf smelled familiar. Then I looked at how the leaves joined the stem. It didn't fit.

She says she used to erase the first label and write the correction neatly. Later she realised that removed the useful part: what she had noticed first and what made her check again.

**KAVITHA:** Now I leave the mistake where I can see it. It reminds me what I need to verify next time.

I ask whether she minds having an unfinished page.

**KAVITHA:** Only when I want the notebook to look tidy. A tidy page can still be wrong.

She smiles and turns to another entry. This one has no pressed leaf, only a small drawing and a note about where it grew. She explains that she does not take a specimen every time. If there is only one plant, or if she wants to remember how it sits among the others, she sketches it and leaves it where it is. The drawing is not enough to identify it later, but it keeps the shape of the place in her memory.

**KAVITHA:** Sometimes the best thing to collect is a note.

The remark sounds like something she has learned by doing it, not something she prepared for a class.

The sentence is practical rather than grand. She returns the leaf to its paper sleeve and closes the notebook.

A breeze moves through the veranda. The edge of the tissue lifts, and Kavitha places the notebook on top of it until the air settles.

**KAVITHA:** I should put these away before the humidity decides to join the lesson.

She gathers the pencil and the loose sheets. I offer to move the glass, but she has already picked it up.

**KAVITHA:** I've got it. You can keep your hands free.

She carries the notebook inside. The conversation has not become a biology lesson, and I have not been given anything to collect or complete. It has simply shown me something she keeps for herself: a record of details that interest her, even when nobody has asked her to teach them.

**Continuity:** This is Kavitha's personal field-notebook interest, separate from C2-45's family availability conversation. If Candy has not met her, she introduces herself briefly and uses the existing `kavitha-nayak` resident acquaintance record; do not repeat the introduction if C2-45 was attended. No new hobby system, collection mechanic, school assignment or task is created.

---

## C2-71 — What the trial leaves behind

**Provisional window:** Sunday 28 June, evening, after the first follow-through.
**Location:** Town square.  
**Cast:** Candy; Ananya, Meera, Devika and Deepa only if each is already known and naturally present. No one is summoned to complete the group.  
**Mainline role:** Give the shared-space story a proportionate conclusion after the first follow-through and a day of ordinary use. The residents decide what to retain for now, but do not declare the square permanently finished or assign ongoing duties.

The square has had a day of ordinary use around the temporary arrangement. The notice remains temporary, the bench is still available to anyone who wants to sit, and the open patch remains available for passing, pausing or play. Nothing looks newly built or permanently fixed.

I approach the noticeboard. The temporary arrangement is visible from the path, whether anyone is there to discuss it or not. If Ananya is known and present, she has the two layout sketches folded in her notebook. If Meera is known and present, she has a small set of photographs from different days, all framed around the space rather than the people using it. If Devika is known and present, she has the latest wording of the temporary note. The material that is present is useful, but none of it provides a finished answer.

**Author-only gate:** If C2-66 was missed, omit any callback to the first follow-through. Do not claim Candy attended C2-28 or C2-66 unless the corresponding attendance flags are present.

The first thing to consider is what has actually changed, not what anyone hoped would happen. Someone used the bench while another person passed behind them. The route remained open, though a person carrying a large bag moved closer to the tree. The notice was easier to find from one approach than the other. The open patch was used differently at different times, and nobody needed to assign it a single purpose.

The different hours can be compared without turning every observation into a rule. The bench is useful when someone wants to sit, but its shade changes as the afternoon moves on. The open patch gives children room to pause or play, but it is also part of the way people cross the square. The notice is easier to read from one approach, though it cannot explain the condition of the paving or answer questions about a future repair.

A person arrives from the lane, reads the note and walks towards the shop. Another person sits beneath the tree without looking at the notice at all. Nobody stops either person or asks them to demonstrate how the space works. The ordinary moments show what happens when nobody is thinking about the trial.

**If Candy attended C2-28 — use exactly one matching outcome:**

- **If the bench was moved slightly:** The bench has shifted slightly. The change opens room near the turn, though the seat receives less shade at this hour.
- **If the notice was improved:** The bench remains in its original position. The notice is easier to read from the green-path approach.
- **If the open patch was preserved:** The open area remains free of furniture and permanent markings. People pass through, pause and play there at different times.
- **If the residents waited for more observations:** The arrangement remains unchanged after the first follow-through period. No physical adjustment was made.

**Author-only fallback:**

If Candy missed C2-28, no C2-28 outcome exists on this route. Do not select or describe one of the four outcomes. The original temporary arrangement from C2-12 has continued in ordinary use without an additional C2-28 change. Any resident decision described in this scene comes from the current review or ordinary use after the trial, not from a review Candy missed.

The paving report remains separate from the layout review. The visible uneven edge was reported without a cause being invented. No inspection or repair is declared complete. A surface concern belongs with the appropriate responsible channel rather than a discussion about where the bench belongs.

The noticeboard cover remains a separate practical question. The rain has shown why it would be useful, but nobody has volunteered to build, buy or maintain one. The note does not assign the work to anyone, a drawing does not become a work order, and photographs are not treated as evidence of consent.

**If at least two eligible residents are present — use the full group path:**

**If Candy attended C2-28:** The residents acknowledge the observation passed on after Sunday's visit, but compare it with their own experience before deciding what to keep. The comment is not treated as a decision or instruction.

**ANANYA, if present:** We've had enough ordinary days to see how the current arrangement is being used. Not enough to say it works for every situation, but enough to know what we should keep watching.

**MEERA, if present:** The photographs show a few different hours. They don't tell us how everyone felt, but they help us compare the same places.

**DEVIKA, if present:** And the note should stay as careful as the decision. We can say what we're keeping for now without calling it permanent.

If Deepa is known and present, she says the open patch has been useful because it has not been given a fixed purpose.

A brief disagreement follows about how long the temporary arrangement should remain in place. One resident would prefer to stop revisiting the arrangement and let people use it. Another thinks the time so far is not enough to understand how it behaves in different weather. They listen to each other without pretending the difference has disappeared.

The resident who wants to stop revisiting it says that people need to be able to use the square without wondering whether something will be changed again tomorrow. The other says that a little more time does not mean the residents have to keep changing things; it only means they should not call the first result permanent.

**ANANYA, if present:** I don't want us to keep adjusting it every time one person notices something new. But I also don't want to call it finished because we are tired of looking at it.

**DEVIKA, if present:** Then the note can say we're keeping the current arrangement for now. It doesn't need to promise another meeting or a permanent rule.

**MEERA, if present:** I can keep the photographs as a record of these dates. If something changes later, we can compare it. I won't use them to say everyone agreed.

The residents look once more at the current arrangement. They are comfortable keeping the current temporary arrangement in place for now, provided the note does not imply that every concern has been settled. The wording stays short and factual.

A passerby stops near the noticeboard and asks whether the bench is staying in its current position. One of the residents answers that it is the temporary arrangement they are trying at the moment, not a permanent decision. The passerby looks towards the bench, nods and says they only wanted to know where there would be room to sit. They continue across the square without joining the conversation.

Nobody treats the question as a new objection. It is simply someone using the information that has been left for them. The answer is simple: the note should help a person understand what is happening without needing to find one of the residents. Nobody photographs the passerby or turns the exchange into evidence that the wording works for everyone.

One resident asks whether the note should mention that the arrangement can still be changed. Another says the note should not try to predict every possible change. It only needs to describe what is in place now and make clear that it is temporary. If a specific problem appears, the residents can discuss it then.

The residents agree. They do not want the wording to become a list of hypothetical problems that makes the square sound harder to use than it is. The arrangement can remain simple while the residents stay honest about what they have not decided. A plain note is a better record than a photograph with a long explanation attached.

The resident who preferred a different approach says they can live with the current temporary arrangement while it remains easy to change.

The residents settle on a simple description: the current temporary arrangement will remain in place for ordinary use. No new committee, maintenance rota, payment agreement or permanent layout is created. If a specific concern appears, residents can raise it through their usual conversations and the appropriate responsible person can decide what to do.

Nobody asks Candy to approve the wording. The resident who has been speaking thanks me, then turns back to the others.

The residents leave separately; one heads towards the market lane while another pauses beneath the tree before going home. Nobody stays behind to watch it.

**If exactly one eligible resident is present — use only this single-resident path:**

**If Candy attended C2-28:** The resident reports the selected C2-28 outcome without staging a group discussion. Use only the matching detail:

- **Bench moved:** The resident notes that the small shift opened room near the turn but reduced the shade over the seat at this hour.
- **Notice improved:** The resident says the bench stayed where it was and the notice is now easier to read from the green-path approach.
- **Open patch preserved:** The resident says the open area remains unassigned and continues to serve people passing through or stopping briefly.
- **Waited for more observations:** The resident says the arrangement stayed unchanged through the first follow-through and remains temporary.

**Author-only fallback:**

If Candy missed C2-28, the resident explains that the original temporary arrangement has continued without an additional C2-28 change, and that the residents are keeping it temporary for now. Do not assign one of the four outcome labels or imply Candy attended the earlier review.

If Candy attended C2-28, the resident acknowledges the observation he passed on and explains that it was one view, compared with the residents' own experience before the decision was reached.

Use exactly one line belonging to the sole resident who is present:

- **ANANYA:** The current arrangement has had enough ordinary use for us to keep it for now. It is still temporary, and I would rather revisit it only if a specific problem appears.
- **MEERA:** The photographs show different hours, but they cannot tell us what everyone thinks. We can keep the current arrangement for now without calling it permanent.
- **DEVIKA:** The note can say we are keeping the current arrangement for now. It does not need to promise a permanent rule or another meeting.
- **DEEPA:** The open patch has been useful without a fixed purpose. We can leave the arrangement as it is for now and keep it temporary.

A passerby asks whether the bench is staying in its current position. The one present resident answers that it is the temporary arrangement for now, not a permanent decision. The passerby nods and continues towards the shop. The resident does not turn the question into a group discussion or claim that it proves everyone is satisfied.

The resident does not ask Candy to approve the wording or take responsibility for the square. This is a brief report of a decision already reached through ordinary resident conversations, not a new choice made with Candy.

The resident leaves on their own. I finish my walk and leave the square as it is. Nobody stays behind to watch it.

**If no eligible resident is present — use only the Candy-only path:**

I look at the visible arrangement without knowing what the residents decided at this review. If I attended C2-28, I can recognise the limited next step that followed Sunday's review, but I cannot tell whether the residents have agreed to keep it or what they may discuss later. If I missed C2-28, I see only the temporary arrangement as it stands; I do not know whether the residents have agreed to keep it or what they may discuss later. I do not invent a decision, resident dialogue or a passerby exchange.

I look around the square. The bench is still a place to sit. The path is still a way through. The open patch is still open. The notice tells people what is being tried without pretending the residents have solved every future problem.

I walk towards the green path. The place has not become perfect, and it does not need to. If I heard the residents' explanation, I understand what they are keeping for now and what remains open. If no one was present, I leave with only the visible temporary arrangement and no claim about the decision behind it.

**Continuity and consequence:** If Candy attended C2-28, use exactly one of its four outcomes and retain the limited next step selected after that review where applicable. If he missed C2-28, no C2-28 outcome exists; do not assign one of those outcomes or claim an earlier review decision. The original temporary arrangement from C2-12 has continued without an additional C2-28 change, and any resident decision described here comes from the current review or ordinary use after the trial. C2-71 is the resident-led conclusion to the temporary trial, not a new major player choice. Only already-known, naturally present Ananya, Meera, Devika and Deepa are eligible; no other resident is assumed. Use the explicit group path only when at least two eligible residents are present, the single-resident report only when exactly one is present, and the Candy-only path when none is present. If C2-66 was missed, omit any callback to that follow-through. No path creates permanent construction, professional inspection, a maintenance duty, payment agreement or recurring meeting.

---

## C2-72 — A call from Appa

**Provisional window:** Thursday 25 June, evening.
**Location:** Grandparents' home; Candy's room or the veranda.  
**Cast:** Candy and Raghav (Appa) by phone. Amma and other family members are not assumed to join.  
**Mainline role:** Give Candy and his father a direct, warm conversation during the longer stay. Raghav is not a distant authority or a source of pressure; he has his own work and family rhythm, and he can miss Candy without asking him to end the visit.

I am putting my phone on the desk when it rings. Appa's name appears on the screen.

I answer and hear a little background noise before his voice comes through. He sounds as though he has stepped away from something.

**APPA:** Free for a few minutes?

**CANDY:** Depends. Are you calling to ask whether I've taken over the house?

He laughs.

**APPA:** If you had, your Ajji would have called me already.

I tell him the house is fine. The cupboard still sticks if I pull it from the wrong side, and the fan in the back room has developed a sound that makes it seem older than it is. He says that fan has been making some version of the same noise for years.

**APPA:** Your Ajja always says he'll look at it. Then he finds a reason to sit down.

I tell him Ajja has been doing that quite successfully.

Appa asks how the stay is going. He does not ask for a list of places or people. He wants to know whether the longer visit feels different from the short trips I used to make.

I say it does. The house is familiar, but the days are not arranged around a visit anymore. I have started noticing when people are busy, when the neighbourhood becomes quiet and which places change depending on the weather.

**APPA:** That's probably what you miss when you only come for a few days. Everyone tries to make time for you, so you don't see the time they usually have.

I say Amma mentioned something similar. Appa says she is right, though he does not want her to know he agreed too quickly.

**CANDY:** I'll tell her.

**APPA:** Then I'll deny it.

He asks whether I have been spending time with Ajja and Ajji. I say yes, but not every hour. Sometimes Ajja reads outside while Ajji finishes something in the kitchen. Sometimes I sit nearby and do my own thing. Nobody seems to need the whole house to be doing the same activity.

**APPA:** Sari. They like having you there. They don't need you to entertain them.

He says his own week has been busy. A client meeting moved, one of the delivery schedules changed, and he spent more time than expected sorting out a problem that had looked simple on paper. He does not explain every detail. I can hear him turning a page or moving something on a desk while he talks.

**CANDY:** Sounds like a normal week.

**APPA:** That's what it was. Not every week needs a story.

He asks whether I have been doing anything for myself. I tell him I have been watching science videos, reading about cameras and trying not to spend the whole day looking at the phone. I have not found a new game that I want to play regularly.

**APPA:** You don't have to replace the old one immediately.

I say Arjun told me to enjoy the slower pace while I have it, though he said it in a more irritating way.

**APPA:** That's his talent. He finds a sensible thing and makes it difficult to accept.

I laugh. Appa says he heard from Arjun that I finally stopped playing the same game after years of returning to it. He does not sound surprised. He says habits can stay long after the reason for keeping them has changed.

**APPA:** If you enjoyed it, that's fine. If you stopped enjoying it, that's also fine. You don't owe a game a retirement ceremony.

I tell him I might give it one.

**APPA:** Please don't. Your brother will make a speech.

The joke passes, and the conversation becomes quieter. Appa asks whether I miss home. I say I do sometimes, especially when something happens and I instinctively want to tell Amma or Nandini. He says that makes sense. Missing home does not mean the stay is wrong, and enjoying the stay does not mean I have forgotten everyone there.

**APPA:** You can be happy where you are and still miss us. Those things can happen together.

He says he and Amma are getting used to the house being quieter in the evenings. Nandini still comes in and out of the room, asking questions while Amma is doing something else. The ordinary parts of home continue. He does not want me to feel I need to call every day to keep them running.

I ask whether he plans to visit.

**APPA:** Maybe later in the year. We'll see how work and Nandini's plans line up. Nothing fixed yet.

He says he would like to come down when there is enough time to sit with Ajja and Ajji, not rush through a weekend and leave before everyone has settled. He does not ask me to arrange anything or tell the grandparents to expect him.

**CANDY:** I'll tell them you said maybe.

**APPA:** Tell them I said we'll see. That's more accurate.

I hear a notification on his side. He checks it, then says he has to return to the work he stepped away from. Before ending the call, he asks whether I need anything from home.

I think for a moment. There is nothing urgent. I say I am fine.

**APPA:** All right. If you remember something later, message me. Don't invent a problem just because I asked.

I tell him I won't.

He says to give Ajja and Ajji his regards, then ends the call.

I put the phone on the desk and look towards the open doorway. The house is quiet, but not empty. There is movement from the kitchen and the faint sound of Ajja shifting his newspaper on the veranda.

The call has not made a plan or settled when I will return. It has made the distance feel ordinary for a while. Appa has work to return to, Amma and Nandini have their own evening, and I have a few more days here.

**Continuity:** This is a one-time mainline call with Raghav, separate from C2-57's conversation with Amma and Nandini. Appa does not join C2-57 or promise a visit date. The call creates no daily-contact obligation, family task or new route flag.

---

## C2-73 — The sample lesson

**Provisional window:** Saturday 27 June, evening.
**Location:** Candy's room or the grandparents' veranda; Nandini by phone.  
**Cast:** Candy and Nandini. Lakshmi may be nearby but is not assumed to join.  
**Mainline role:** Continue Nandini's independent course decision from C2-57. She tests the actual sample and makes her own next decision without asking Candy to choose for her.

My phone lights up with a message from Nandini. It is a photograph of a notebook page, with two short columns and a small tick beside one of them.

**NANDINI:** I tried the sample lesson.

I ask whether she survived it.

**NANDINI:** Barely. There was a quiz. I have been personally attacked by multiple-choice questions.

I call her. She answers with a grin already on her face.

**CANDY:** How bad was it?

**NANDINI:** Ayyo, the lesson was good. The quiz was fine. The person who wrote the explanation after the quiz needs to learn how to use a full stop.

She says the sample was more interesting than she expected. The instructor explained the topic clearly, and the examples were useful. She liked being able to pause and return to the lesson, but the next part required a longer uninterrupted block than she had expected.

She shows me the part of the notebook where she wrote down the time. The lesson itself was shorter than the full session, but the quiz and explanation took longer because she went back to check one answer. She says she could have guessed and moved on, but then she would not know whether she had understood the example or simply recognised the wording.

**NANDINI:** The score is not what I'm measuring. I want to know how long it takes when I actually pay attention.

She tried pausing the lesson halfway through to answer a message. When she returned, she had to replay a short section before the next example made sense. It was not a problem with the course; it was useful information about the kind of time it asks for.

She turns the camera towards the notebook. The first column lists what she liked; the second lists what she still needs to check. She has written down the lesson length, the number of activities and the amount of time she would need if she wanted to complete each section properly.

**NANDINI:** I thought I could fit it around everything else. I can, technically. But then I'd be doing it at the end of the day when I'm already tired.

She has not enrolled. She is not saying the course is bad or that she has lost interest. She simply does not want to choose it because the description made it sound easy to fit into her week.

**CANDY:** So what are you thinking?

**NANDINI:** I'm going to compare one more course before I decide. This one is good, but the schedule is less flexible than I thought.

She says she would rather wait a little than pay for something she might rush through. She has saved the sample lesson and the notes, and she can return to them if the other course turns out to be less suitable.

**CANDY:** That sounds sensible.

**NANDINI:** Don't agree so quickly. I was hoping you'd tell me I'm being dramatic.

I laugh. She says she has already asked Amma, who told her to decide based on the actual time she has rather than the version of the week she wishes she had. Nandini admits that was irritatingly reasonable.

**NANDINI:** She didn't even let me complain properly.

She asks what I have been doing. I tell her the neighbourhood has been busy in small ways, and that the shared-space trial has had a follow-up. I do not turn the call into a report. She asks one question about the market and another about the lake, then tells me she would like to visit when there is enough time to enjoy both without rushing.

**NANDINI:** If I come down, I want a day where we don't have to fit six things into it.

**CANDY:** That sounds like a difficult request for this family.

**NANDINI:** Exactly. You'll have to practise.

She says she is not choosing a visit date yet. She wants to see how the next few weeks look and whether the course decision settles first. She does not ask me to arrange anything with the grandparents.

The conversation moves to smaller things. She tells me Amma has started reorganising a cupboard and has already forgotten where she put one of the containers. I say Ajji has a similar system, except she remembers exactly where everything is and expects the rest of us to know too.

**NANDINI:** That's not a system. That's a family test.

We laugh. She asks whether I have found another game to replace the one I stopped playing. I say not yet. She tells me not to download something just because the phone has an empty space.

**NANDINI:** You can leave an empty space. It's allowed.

I tell her she and Ajja seem to be sharing the same philosophy lately. She says she is going to pretend she did not hear that.

Before ending the call, she looks back at the notebook.

**NANDINI:** I'll check the second course next week. If it fits better, I'll decide. If neither fits, I'll wait. I'm not going to make it a whole drama.

**CANDY:** Good plan.

**NANDINI:** Stop agreeing with me. It's unsettling.

She ends the call with a quick wave. The notebook photograph remains in the chat, but she has not asked me to keep track of the decision. It is hers to make when she has enough information.

I put the phone down. The evening continues around me. I can be interested in what Nandini is doing without taking responsibility for the choice. She has a sample lesson to compare, a week of her own to live and enough time to decide.

**Continuity:** This is a follow-up to Nandini's course evaluation from C2-57. If Candy missed C2-57, Nandini gives the context naturally without claiming he heard the earlier conversation. She has not enrolled; she plans to compare one more course before deciding. No enrolment, payment, visit date or family task is created.

---

## C2-74 — The people who wait

**Provisional window:** Tuesday 23 June, morning.
**Location:** Old Junction tea stall.  
**Cast:** Candy, Basavaraj and Shankar. The tea-stall owner is present in the background.  
**First-meeting recovery:** If Candy missed C2-16, Shankar introduces Basavaraj before Basavaraj's ordinary greeting: **SHANKAR:** This is Basavaraj. He drives an auto around town. **BASAVARAJ:** I'm Basavaraj. We haven't properly met. Do not imply prior acquaintance; no new persistent flag is required. After the introduction, Basavaraj uses the ordinary greeting below.  

**Mainline role:** Introduce Shankar as a recurring local and give the town's public spaces a perspective shaped by waiting, not only travelling. This is a conversation about ordinary local life, not another directions lesson or a technical review of the square.

The tea stall is quieter than it was when I first came here. The kettle is still working, but the chairs near the wall are mostly empty. Basavaraj is sitting with a glass of tea, his helmet on the chair beside him. An older man is reading the newspaper at the table near the window.

**If Candy missed C2-16:** Shankar looks up from the newspaper and gestures towards Basavaraj.

**SHANKAR:** This is Basavaraj. He drives an auto around town.

**BASAVARAJ:** I'm Basavaraj. We haven't properly met.

He gives me a brief nod, then moves his helmet off the chair beside him.

**BASAVARAJ:** Come, sit. The morning hasn't become too busy yet.

**If Candy attended C2-16:** Basavaraj looks up when I arrive.

**BASAVARAJ:** Come, sit. The morning hasn't become too busy yet.

He nods towards the man with the newspaper.

**BASAVARAJ:** This is Shankar. He used to work on the buses. Now he comes here and checks whether the routes are still behaving.

The man looks at me.

**SHANKAR:** Retired, not finished.

He says it with a small smile. I introduce myself. Shankar asks whether I am staying with the Rao family near the green lane. When I say yes, he nods as though the name is enough to place the house.

**SHANKAR:** I know your Ajja. We used to see each other at the junction.

He does not explain how often or when. The connection is familiar but not intimate. He returns to the newspaper and asks whether I have been using the bus much.

I say not yet. I have been walking around the neighbourhood and learning the routes.

**SHANKAR:** Walking is good. You notice where people stop.

Basavaraj gives a quiet laugh.

**BASAVARAJ:** He says that because he spent years watching people wait.

Shankar says a bus route is not only about the road between two places. It is also about where people stand before the bus comes, where they sit if they arrive early and how they know when to move towards the road. A stop can be busy for ten minutes and empty for an hour. The people who use it do not all arrive for the same reason.

**SHANKAR:** Some people are going to work. Some are coming back. Some are waiting for another person. You can look at the same bench and see three different things.

He tells me about a regular passenger who used to arrive early every Thursday with a cloth bag. She never asked when the bus would come; she knew the timetable better than some of the drivers. She sat near the end of the bench so that anyone else could use the space. When the bus arrived, she stood only after the people behind her had moved.

Shankar remembers her because she was consistent, not because anything dramatic happened. He says the people who wait quietly are easy to overlook when everyone is thinking about the bus itself.

He remembers another passenger who always stood at the far end of the stop. The man preferred to see the bus turn into the junction before moving closer. A newer conductor once called out to him from the doorway, thinking he had not noticed the bus. The passenger looked embarrassed and stayed where he was until the bus had stopped properly.

**SHANKAR:** After that, I stopped calling out unless someone asked. People have their own way of waiting.

Basavaraj says he has learned a similar thing in the auto. Some passengers want him to pull close to the shop entrance; others prefer a little distance so they can step out without blocking the footpath. He used to think the best service was to anticipate what they wanted. Now he asks when the answer is not obvious.

**BASAVARAJ:** If I guess, I can be wrong very confidently.

Shankar laughs and says that is a modern improvement. He tells Basavaraj that a conductor also learns when not to make a passenger feel watched. The job involves noticing people, but noticing is not the same as deciding what they need.

I ask whether that is what he misses about the buses.

**SHANKAR:** The small things. You learn a person's routine, but you still let them have their own morning.

He says the timetable helped everyone get somewhere, but the people made each trip different. He does not miss the noise or the delays. He misses the ordinary conversations that happened because people shared a little space while waiting.

Basavaraj says that passengers still do the same thing. Some prefer to stand near the road because they do not want to miss the vehicle. Others sit farther back until they see the bus turn into the junction. He has learned not to assume that a person who is sitting is in no hurry.

**BASAVARAJ:** Sometimes the person who looks relaxed is the one watching the road most carefully.

Shankar nods. He says the same is true in the square. A person sitting beneath the tree may be waiting for someone, not simply resting. Someone crossing the path may be trying to reach a shop before it closes. The space looks different depending on what the person is doing there.

I mention that the residents have been trying a temporary arrangement in the square. I do not explain more than I know.

If Candy attended C2-28 or C2-66, he may say that the bench position or notice was being tested and that the residents had not made a permanent decision.

If Candy missed both C2-28 and C2-66, omit the specific callback and keep the conversation to the square being used differently lately. Do not claim he knows the residents' chosen next step.

Shankar listens, then looks through the window towards the junction.

**SHANKAR:** A place can be useful even when nobody is doing anything important there.

Basavaraj says a driver sees the same thing from another angle. If a passenger asks to be dropped near a shop, the reason may be that they are meeting someone or carrying something home. The destination is only part of the journey. A little space to wait can matter as much as the road itself.

I ask whether Shankar misses working on the buses.

He considers the question.

**SHANKAR:** I miss the people. I don't miss standing in the rain when the schedule is already late.

Basavaraj laughs.

**BASAVARAJ:** He misses telling everyone the schedule is late.

Shankar gives him a look.

**SHANKAR:** You are still learning how to be on time.

Basavaraj says he is on time when the passenger is ready. Shankar replies that this is not the same thing. Their disagreement is familiar and light. Neither seems interested in winning it.

I ask Shankar whether he still follows the route changes.

**SHANKAR:** I read the notices. Sometimes I ask the drivers. I don't need to ride every bus to know what changed.

He says he likes seeing how the town grows around the routes. A shop opens, a school changes its timing, a road becomes busier after a new building is finished. The timetable can be updated, but the way people use the place takes longer to notice.

The tea-stall owner places another glass on the counter. Basavaraj asks for a refill, while Shankar folds the newspaper and sets it beside his cup.

**SHANKAR:** You don't have to know every route. Just remember that people may be waiting for something you cannot see.

He says it without making the sentence into a lesson. Then he asks whether I have tried the tea when the stall is quiet. I say I have. He says it is better before the school rush, when the kettle has not been emptied and refilled too many times.

Basavaraj says that is only because Shankar likes having the table to himself.

**SHANKAR:** I like having a place to sit. You can have the road.

Basavaraj smiles and checks the time. He has another trip to make. He lifts his helmet and leaves the tea glass near the counter.

Shankar returns to the newspaper. I finish my tea and step outside. The junction is still moving at its ordinary pace. A person waits near the corner, another crosses towards the market and a scooter turns into the lane.

I had been thinking about the square as a place people pass through or stop in. Shankar has reminded me that waiting is its own kind of use. It does not always look like activity, and it does not always come with a clear reason.

The tea stall remains behind me, with the newspaper folded on the table and the kettle starting another round.

**Continuity:** Shankar is introduced as a retired bus conductor and recurring tea-stall regular; no prior acquaintance is assumed. If Candy attended C2-16, Basavaraj is already familiar; if he missed it, Shankar introduces Basavaraj before the conversation. No new persistent flag is required. The scene creates no new route knowledge, transport task, schedule, flag or responsibility. C2-28/C2-66 details are recalled only when Candy actually attended those scenes.

---

## C2-75 — The spoon in the kitchen

**Provisional window:** Monday 22 June, morning.
**Location:** Grandparents' home, kitchen.  
**Cast:** Candy and Ajji. Ajja is not assumed to be present.  
**Mainline role:** Give Candy and Ajji a small shared domestic moment that is not an errand or a household duty. The scene shows how their relationship has room for ordinary company without making Candy responsible for the meal.

The kitchen smells of roasted spices and warm batter when I come in. Ajji has a bowl on the counter and a small pan heating on the stove. She is moving between them without hurrying, checking one thing while the other waits.

She looks over her shoulder.

**AJJI:** You're awake early.

I say I was already awake. She looks at the clock, then back at me.

**AJJI:** That is not the same as being useful.

I laugh and move towards the counter. She has a small bowl of chutney beside the larger one, and a spoon resting across the rim.

**CANDY:** What are you making?

**AJJI:** Something to eat. If I tell you the name, you'll ask how long it takes.

She is preparing a simple breakfast, but she has not started cooking the batter yet. She says it needs a little more time to settle. The pan is ready, the chutney is nearly done, and she is waiting for one part of the meal to catch up with the other.

I ask whether she wants help.

**AJJI:** You can taste this.

She moves the small bowl towards me. I take a little chutney on the spoon and try it.

**CANDY:** It's good.

**AJJI:** That tells me nothing.

I taste it again. There is enough salt, but the roasted spice comes through a little more strongly than I expected. I tell her that.

She nods, adds a small amount of coconut and mixes it through. Then she gives me another taste.

**CANDY:** That's softer.

**AJJI:** Good. At least you can notice something.

She puts the spoon down and turns towards the stove. I watch her check the pan, lower the heat and return to the bowl. The steps are familiar to her, but I would have to stop and think about each one.

**CANDY:** How do you know when the batter is ready?

**AJJI:** It tells you.

I look at the bowl.

**CANDY:** I don't think it said anything.

She smiles.

**AJJI:** You have to look properly. The surface changes. The smell changes. If you only follow the clock, you can still get it wrong.

She stirs the batter once, then leaves it alone. The pan is hot enough now. She pours a little in and spreads it with a practiced movement. The first one is not perfectly round, but she does not try to correct it.

**CANDY:** That one looks different.

**AJJI:** It will taste the same.

She waits until the edge begins to lift, then turns it. The underside is lightly browned. She puts it on a plate and asks me to taste a small piece before she makes the next one.

I take a bite. It is warm and soft, with a crisp edge.

**CANDY:** This one is better than the first one.

**AJJI:** The first one was for the pan. The second one is for us.

She says it as though that explains the whole process. I ask whether she always makes a first one that she does not serve.

**AJJI:** Not always. Sometimes the pan needs to remember what it's doing.

I laugh. She makes another, this time a little larger. The kitchen is quiet except for the stove and the small sounds of utensils. I stay near the counter while she works, not because she needs another pair of hands, but because there is room to stand there and talk.

She asks whether I have been eating properly while she is busy with other things. I say yes. She asks whether I am sure, and I tell her I have been having breakfast.

**AJJI:** Breakfast at what time?

I hesitate.

**AJJI:** Hmm.

She does not turn it into a lecture. She places the next piece on the plate and says the food will still be here when I am ready, but it is easier to enjoy if I do not wait until I am too hungry.

I ask whether she minds making food when everyone eats at different times.

**AJJI:** People have their own day. I don't need everyone to sit at the same minute. But I like knowing there is something ready when they come in.

She says that when the house is full, the kitchen becomes noisy. When it is quiet, she can hear the pressure cooker and the birds outside. Neither version is better. The work changes with the people who are there.

I tell her that I have been getting used to the house in small pieces. Sometimes I know where something is because I remember it from childhood; sometimes I have to ask.

**AJJI:** That's fine. The house changes too. We move things, then forget to tell you.

She points towards the shelf where the steel tumblers are kept. One has been moved to the lower row.

**AJJI:** That one is there because your Ajja kept reaching for the wrong glass.

I say he probably still does.

**AJJI:** He does. But now he has fewer excuses.

She finishes the last piece and switches off the stove. The breakfast is ready, and she carries the plate to the table. She asks me to bring the chutney, then changes her mind and carries it herself.

**AJJI:** Ayyo, sit down. You're making the kitchen crowded.

I sit. She places the plate between us and takes the chair opposite. The first piece is still slightly uneven. She gives it to herself and leaves the better-shaped one for me.

I tell her she has chosen the wrong one.

**AJJI:** I know which one I like.

We eat without needing to discuss the food after every bite. Ajji asks whether I want more, and I say I am fine. She does not insist. The kitchen remains warm, and the morning moves on at its own pace.

Ajji asks whether I liked the chutney better after she changed it. I say yes, though I am not sure I could have explained why before she made the adjustment. She says that is all right; not every preference needs a long explanation. Sometimes it is enough to notice what tastes right and leave it there.

When I finish, I take my plate towards the sink. Ajji tells me to leave it there; she will wash it after she has eaten. I put it down and return to the table.

**AJJI:** You can sit for five minutes without finding a job.

I do. She finishes her breakfast, then carries the bowl to the sink. The kitchen returns to its ordinary rhythm.

**Continuity:** This is a one-off Monday-morning shared breakfast, not a cooking tutorial, household chore or recurring activity requirement. Monday morning avoids Ajja's established Thursday-morning home event. Ajji retains control of the meal; Candy is a guest in the kitchen, not her helper or caretaker. No task, inventory item, schedule flag or relationship milestone is created.

---

## C2-76 — The label in small print

**Provisional window:** Wednesday 24 June, morning.
**Location:** Sahana Pharmacy.  
**Cast:** Candy and Sahana, the scheduled pharmacist. Other customers remain unnamed and their private questions are not exposed.  
**Mainline role:** Give an established public destination a memorable human interaction. Sahana's care is shown through patient explanations and privacy, not through a medical emergency or a new service system.

The pharmacy is cool compared with the humid street. The shelves are arranged in neat rows, with small labels facing out and a clear space near the counter. A fan turns slowly above the doorway. Sahana is checking the front of a box before placing it back on the shelf.

She looks up when I enter.

**SAHANA:** Good morning. I'm Sahana. Looking for something?

I say I am only browsing. She nods and returns to the shelf, leaving me room to look without following me around the shop.

A small card beside the counter lists a few everyday essentials. The print is smaller than the headings on the boxes. I lean closer to read one of the lines, then step back.

Sahana notices.

**SAHANA:** The packaging is not always easy to read. If you want, I can help you check it.

I ask whether people often need help with the labels.

**SAHANA:** More than you would think. Sometimes the important part is on the side, sometimes the writing is too small, and sometimes two boxes look almost the same from the front.

She keeps a small magnifying sheet near the counter. It is not a special device or a new service; she simply uses it when someone needs to read a detail more clearly. She says people sometimes feel embarrassed about asking, so she tries to make it ordinary.

A customer comes to the counter and asks about a product. Sahana asks one quiet question, then turns the box so they can see the relevant information. She explains the label without repeating the customer's question loudly. The customer nods, thanks her and takes the box.

Sahana does not discuss the customer's reason after they leave. She returns the product information card to its place and checks the next shelf.

**CANDY:** You seem to know where everything is.

**SAHANA:** I should. If I have to search for every box, the person waiting will have to search with me.

She says the shop has a rhythm. Some people know exactly what they need and want to be in and out quickly. Others have a question and need a little time. She tries not to make either kind of customer feel rushed.

I ask whether she prefers people to ask questions rather than guess.

**SAHANA:** Yes. But I also don't want to make a simple visit complicated. If the label answers it, I show them the label. If it doesn't, I check before I say anything.

She points towards a shelf where two products have similar packaging. The difference is written on the side, not the front. She says she has seen people pick the wrong one because they looked only at the colour and the large heading. She has moved the boxes so the labels face out, but the shelf still needs a little attention.

**SAHANA:** The shop is small. If I put everything in the easiest place for me, it won't be the easiest place for the person looking.

She shifts one box forward and leaves a little space beside it. The arrangement is practical rather than decorative.

I ask whether she ever gets tired of explaining the same things.

**SAHANA:** Sometimes. But the person asking today may not have been here yesterday. I don't expect everyone to remember what I said to somebody else.

She says the work is not always interesting in a dramatic way. Most days are ordinary: check the shelves, help people find what they need, make sure the packaging is clear and keep the counter moving. She likes that the small details matter. A person can leave with the right information and get on with the rest of their day.

A man at the entrance asks whether the pharmacy is open later in the evening. Sahana tells him the usual hours and points to the notice beside the door. He thanks her and leaves.

She turns back to me.

**SAHANA:** That's the easiest question today.

I smile. She says the difficult questions are not always complicated. Sometimes someone only needs to know whether two products are the same, or whether a label applies to the thing they already have at home. She does not guess when the packaging is unclear. She checks.

I look at the shelf again. The boxes are still neatly arranged, but now I notice the small differences between them: a line of text, a symbol, a date and a storage note. The front of a package tells only part of the story.

**CANDY:** I thought the shop would be mostly about finding the right shelf.

**SAHANA:** That is the easy part. The person has to know what they are looking at too.

She says it without turning the conversation into a lecture. The next customer comes in, and she gives them the same calm greeting she gave me.

I leave without buying anything. Sahana does not ask whether I am sure or suggest something I might need. She simply says goodbye and returns to the shelf.

Outside, the road is brighter than it looked from the pharmacy. I have spent only a few minutes inside, but I understand why the place feels orderly without feeling unwelcoming. The shelves are arranged for people who may not know exactly what they are looking for, and the person behind the counter is willing to slow down just enough to make the label make sense.

**Continuity:** This is Candy's first mainline conversation with Sahana, an established scheduled pharmacist at Sahana Pharmacy. She introduces herself in the dialogue whether or not the player has already discovered the pharmacy; location discovery alone does not mean they have spoken. The scene itself counts as pharmacy discovery and sets the existing `visited-pharmacy` flag if absent. No separate free-roam discovery activity or new Sahana relationship flag is required. It does not expose a customer's private information, give diagnosis or treatment advice, create a medical quest, require a purchase or add a new service system. Candy may remember Sahana as a helpful local pharmacist; no romance or special route is implied.

---

## C2-77 — The bridge that stayed up

**Provisional window:** Friday 26 June, morning.
**Location:** Ananya's home.  
**Cast:** Ananya and Candy; her children are present only as offscreen voices and activity.  
**Mainline role:** Follow through on the family interruption in C2-46 and show Ananya's home life beyond client work. Candy is a neighbour visiting, not a helper, tutor or substitute parent.

I can hear the children before Ananya reaches the door. Something taps against a table, followed by a small disagreement about whether a piece of paper is meant to bend.

Ananya opens the door with a pencil tucked behind one ear.

**ANANYA:** You're just in time. The engineering department is having a disagreement.

I ask whether the paper bridge has survived.

**ANANYA:** It has survived several opinions. The actual bridge is still under review.

She lets me step inside. The dining table has been cleared at one end, leaving space for a folded sheet of paper supported between two stacks of books. A few coins sit nearby, and a small toy car has been placed on the floor. The children are working from the other side of the table, mostly hidden by the model.

One of them presses a coin onto the paper. The middle bends, but the bridge stays up.

**CHILD:** It needs another support.

**ANANYA:** Maybe. Or maybe the paper needs to be folded differently.

The other child says the bridge was stronger yesterday. Ananya asks whether yesterday's version was tested with the same number of coins. The answer is no. She nods and lets them argue about it without deciding who is right.

I stand a little away from the table. Ananya offers me water, then returns to the bridge. She is not turning the experiment into a lesson. She is letting the children work out what changed between one attempt and the next.

**ANANYA:** They were going to make a bridge that could carry the toy car. Then it became a bridge that could carry all the coins in the house.

**CANDY:** Ambitious project.

**ANANYA:** Very. I have advised them not to apply for a construction licence yet.

The children laugh. One of them folds the paper into a shallow curve and places it back between the books. This time, the middle holds a little longer before dipping.

**CHILD:** See? It works.

**ANANYA:** It works with that many coins. That's what we know.

She does not say it will hold more or that the design is finished. The children decide to test it once again, then move the toy car closer.

Ananya watches without reaching in to adjust the paper. She has a client folder on the sideboard, but she does not open it. The bridge has taken over the dining table for the afternoon, and she seems content to let it.

I ask whether she used to make things like this when she was young.

**ANANYA:** I used to make houses from whatever boxes I could find. They were never square. My mother kept asking why every room had a different roof.

She says she liked arranging small spaces long before she knew interior design was a profession. She would move a chair, put a cloth over a box and decide that the corner was a room. The children have inherited the urge to build something out of whatever is nearby, though their projects are less interested in looking neat.

One of them asks whether the bridge can be made wider. Ananya asks what they want it to do differently. The child says the car should be able to turn around on it. She points out that a wider bridge may need a different support, but she does not draw one for them.

**ANANYA:** Try it. If it falls, you'll know what needs changing.

The children look at each other, then begin folding another sheet. The first bridge stays on the table, slightly bent but still standing.

Ananya comes back to the kitchen entrance and leans against the counter.

**CANDY:** You seem to be letting them figure it out.

**ANANYA:** I am. If I fix it every time, they'll learn that I can fix it. They won't learn what the paper does.

She says it with a smile. She is not comparing the children to clients or turning their game into a design exercise. She simply likes seeing what they come up with when she does not take over.

Her phone vibrates. She checks the message and says it is from her husband, asking whether the bridge is still standing. She replies with a photograph of the bent paper and the coins beside it. A moment later, a message comes back asking whether the bridge has been inspected by a qualified engineer.

Ananya laughs.

**ANANYA:** He's not allowed to make jokes until he comes home and sees it.

She puts the phone away. The children have finished folding the second sheet and are testing it with one coin at a time. The first bridge remains on the table as a record of the earlier attempt.

I ask whether the project will be finished today.

**ANANYA:** Probably not. They have decided it needs a road now.

She says the bridge can stay on the table until they lose interest or find a better place for it. She does not need to turn the afternoon into a schedule. The children will decide when they are done, and she has other things she can do around them.

I say goodbye before they begin the road. Ananya walks me to the door, still listening to the debate behind her.

**ANANYA:** If they ask, tell them the bridge is doing fine. Don't tell them it needs a road.

I leave with the sound of another paper fold behind me. The house is busy in its own way, and Ananya has not stopped being herself to make room for the project. She has let the children have the table and kept her own afternoon moving around them.

**Continuity and availability:** This is a family-life follow-up to the offscreen paper-bridge call in C2-46. The home visit requires the existing `met-ananya` flag; if Candy has not met Ananya, let her existing first-meeting recovery run in its own window, omit C2-77 and its C2-14 callback, and do not stage an unacquainted home visit. If Candy missed C2-46 but has met Ananya, replace the two-line bridge callback with: **CANDY:** What are they testing today? **ANANYA:** How many coins the paper bridge can hold before the middle gives way. Do not imply Candy heard the earlier call. If he attended C2-46, retain the existing opening question. The children remain unnamed and are never framed romantically. Candy is a guest and does not help design, build or supervise the project. No client work, new family schedule or task is created.

---

## C2-78 — The stop on a separate card

**Provisional window:** Saturday 27 June, afternoon.
**Location:** Shetty home.  
**Cast:** Kabir and Candy. No other resident is required for this visit.  
**Mainline role:** Give Kabir a small, child-led continuation of his model-town idea. He finds a way to test the stop without making the whole road depend on one fixed answer.

**First-meeting priority:** If Candy has not met Kabir because C2-20 and optional C2-41 were both missed, let the existing `kabir-first-meeting` event run first in this Saturday-afternoon window. Once it sets `met-kabir`, C2-78 can follow in the same window; do not duplicate the introduction or create a second flag. If either earlier scene was attended, no first-meeting event is needed.

Kabir has brought the cardboard town back to the table. The bus is beside the road, and a small rectangle of card lies near the open patch.

He looks up when I arrive.

**KABIR:** I made something.

He picks up the rectangle and holds it beside the road. There is a tiny sign drawn on one side and a short line beneath it.

**KABIR:** This is the stop.

I ask where it goes.

**KABIR:** That's what I'm testing.

He places it near the bend. The bus can stop there, but the turning space becomes narrow. He moves it closer to the building. The road is clear, but the waiting figure has to stand where another person might walk.

He makes a small frustrated sound and puts the card down.

**KABIR:** It keeps being wrong.

**CANDY:** Maybe it is just in the wrong place.

Kabir thinks about that, then moves the card again. This time he places it beside the open patch, with the sign facing the road. The bus can turn, and the waiting figure has room to stand. The stop is not attached to the cardboard base; he can move it whenever he wants.

**KABIR:** It can go here for now. If I change the road, I can move it.

Kabir turns the bus around and tries the approach from the other side. The stop still works, but the bus has to pass the figure before it reaches the sign.

He leans closer to the table and looks at the model from the bus's height. The sign disappears behind the cardboard building from that angle. He shifts the bus back, then moves the loose card a little farther from the wall.

**KABIR:** You can't see it from here.

He sits back in his chair and checks the road from above again. The sign is easy to see from the top, but that is not how someone waiting beside the road would look at it. He turns the card so the arrow faces the approach, then checks the other direction once more.

**CANDY:** What happens if the people wait on this side?

Kabir moves the figure. The road remains clear.

**CANDY:** You can test that without deciding both sides at once.

Kabir turns the card over and draws a small arrow on the back. He says the sign can face whichever direction the bus comes from. The waiting place does not have to be exactly beside the sign.

If Candy attended C2-20, Kabir may refer to the earlier question about keeping the bus turn open.

If Candy missed C2-20, omit the callback and let Kabir explain that he has been trying to fit a bus stop into the model without blocking the road. Do not imply Candy saw an earlier version.

I ask whether he is going to glue the stop down.

**KABIR:** No. Then I can't move it.

He says he wants to keep it loose until he has tried the bus from both sides. The little card is easier to change than the whole road, and he likes that. He puts the bus back at the starting point and moves it slowly through the turn.

This time it passes without knocking over the waiting figure.

**KABIR:** See? It works.

He pauses, then looks at the figure again.

**KABIR:** I still don't know if people would stand there.

He is pleased with the bus getting through, but he has not decided that the stop is finished. He places the card beside the model rather than attaching it.

Kabir looks at the time and says he wants to leave the town on the table until dinner. He moves the bus away from the edge so nobody knocks it down, then leaves the model where he can see it.

I ask if I can look at the stop again.

**KABIR:** You can. Don't move it.

I look without touching. The small card is simple, and the sign is slightly crooked. Kabir does not seem bothered by that. He has found a way to keep testing the position without pretending the answer is final.

**KABIR:** Maybe tomorrow I'll make another one.

He says it as though that is the best part. The model can change because he is still thinking about it. Nobody has asked him to finish it for the adults.

**Continuity:** This is Kabir's own model-town project, not a design of the real square or a child-sized version of the residents' trial. Kabir tests the stop from both directions and keeps the loose card movable; Candy can ask a question but does not decide the layout. If C2-20 and optional C2-41 were both missed, use the first-meeting recovery and existing `met-kabir` memory before the model conversation; otherwise do not replay the introduction. If C2-20 was missed, Kabir supplies enough context to make the current model understandable without claiming Candy saw an earlier version. No task, deadline or adult responsibility is created.

---

## C2-80 — The reply to the report

**Provisional window:** Monday 29 June, evening, after the Friday 26 June report window.
**Location:** Shetty home.  
**Cast:** Kiran and Candy. Deepa and the children are not assumed present.  
**Mainline role:** Give C2-21 a concrete but limited follow-through. The report is acknowledged by the responsible channel, but no inspection result or repair is invented. Kiran's professional boundary remains intact.

Kiran is at the table with his phone beside a folded drawing. He has finished a call and is reading a short message. When he notices me, he turns the screen down before speaking.

**KIRAN:** I heard back about that paving report.

**CANDY:** Did they say what happened?

**KIRAN:** They acknowledged it. They haven't assessed it yet.

He shows me the reply. It confirms that the location has been recorded and that the concern will be checked by the appropriate person. It does not give a date or say whether the stone needs repair.

**KIRAN:** That's all the message can tell us. It has reached the right place. The next part is theirs.

I ask whether he is going to inspect it himself.

**KIRAN:** No. I wasn't asked to take the job, and the report doesn't make me responsible for it.

He says he is glad the person sent the photograph, because a clear location and a simple description are useful. But a report being acknowledged is not the same as an inspection being completed. He does not want the sender to tell people that the issue has been checked when nobody has done that work yet.

**CANDY:** At least they know about it now.

**KIRAN:** Yes. That's a real step. It just isn't the last one.

He puts the phone beside the drawing. The message has not changed what he needs to do for his own work. He has not added the square to his schedule or promised to follow up every day. If the responsible person needs a professional assessment, they can arrange one through the proper channel.

He turns the drawing over. It is a plan for a small renovation he is already working on, with two measurements circled in pencil. He checks one against a note on the next page, then makes a small mark beside the stair landing.

**CANDY:** Is that the work you were doing before the message?

**KIRAN:** Yes. I know who asked for it, what I agreed to check and what still needs a decision. If I change one measurement, I look at the parts that depend on it.

He taps the paper once, then folds it back along its old crease. He does not ask me to understand the drawing. The point is simpler: this is work he has accepted, with a defined scope. The paving report has only been acknowledged; nobody has asked him to assess it.

I ask whether he gets frustrated when a job moves slowly.

**KIRAN:** Of course. But frustration doesn't give me authority I don't have.

He smiles slightly. He says there are times when he can take a project from the first drawing through to completion, and times when his role is only to explain what the drawing can show. The important thing is that everyone knows which situation they are in.

**KIRAN:** If I take responsibility for something, I want to know the scope. If I don't, I shouldn't let someone else think I have.

He folds the drawing and puts it back in his work bag. The phone stays on the table. He has no reason to keep checking the message.

I ask whether the person who sent the report has been told.

**KIRAN:** They know it was acknowledged. I didn't tell them anything beyond that.

He says the sender can ask the responsible people for an update if they need one. Kiran does not want to become the middle person between the sender and a process he does not control.

He says there is a difference between being available to explain a drawing and accepting responsibility for work that has not been scoped. If the responsible people ask him to assess the paving, they can discuss the location, measurements and terms then. Until that happens, he will not guess at the cause or tell anyone that a repair is certain.

**KIRAN:** It is better to leave one question unanswered than to give somebody an answer that sounds official and isn't.

He does not sound annoyed. He is satisfied that the report has reached the right channel, and he is comfortable leaving the next step where it belongs.

**CANDY:** So it isn't your job to keep everyone updated.

**KIRAN:** Not unless I agree to that job. Being helpful doesn't mean becoming the contact point for everything.

He gets up and takes the work bag towards the other room. The conversation is over because he has something else to do, not because the report has been solved.

I leave the house with the same information he has: the concern was received, and the appropriate assessment has not yet happened. It is more than silence, but less than a result.

**Continuity and availability:** C2-80 is the Monday 29 June evening follow-through to C2-21's Friday 26 June report, or to the earlier Kiran repair/boundary thread if C2-21 was missed. It is available only when one of `c2-kiran-repair-complete`, `c2-44-complete`, `c2-20-complete` or `c2-21-complete` is present. If eligible, the C2-14 date-boundary close waits until C2-80 is completed or marked missed after Monday evening; if no prerequisite exists, C2-14 can close on Monday 29 without it. **Conditional player line:** when `c2-21-complete` is present, use: “I know which photograph he means.” Otherwise, Kiran explains that someone sent a picture of an uneven paving stone near the square and asked whether it needed fixing; the report was passed to the responsible people with the location and visible condition described but no cause guessed. The responsible party has acknowledged the report but no inspection, cause, repair, safety certification, timeline or maintenance duty is established. Kiran does not become the report's coordinator.

---

## C2-79 — A table between errands

**Provisional window:** Sunday 28 June, morning.
**Location:** Corner Café.  
**Cast:** Candy and Nikhil. The conditional neighbour exchange is not on the current Sunday-morning schedule because Ananya, Meera and Devika are not scheduled at Corner Café; retain that dialogue only as a gated alternate, not as current playable content.  
**Mainline role:** Give the adult neighbours a brief social moment outside the shared-square discussion and their professional lives. This is not a meeting, group project or romance milestone. Each person arrives and leaves on her own schedule.

**First-meeting recovery:** If the existing `cafe-talked-to-nikhil` flag is absent, Nikhil introduces himself as the owner of Corner Café: **NIKHIL:** I'm Nikhil. I run the café. Would you like the table by the window? Do not imply he recognises Candy or knows his usual seat. If `cafe-talked-to-nikhil` is already present, omit the introduction and use the familiar greeting **NIKHIL:** Same table? No new Nikhil-specific flag is needed.

**Attendance gate:** The current Sunday-morning schedule places Nikhil at Corner Café but does not place Ananya, Meera or Devika there. The current playable route is therefore Candy's café visit with Nikhil and the closing reflection only; the named-neighbour exchange below is excluded from the current route and selected-path count. Do not add a one-off presence window or recurring group meeting to make it playable. Keep the exchange conditional only if a future approved schedule independently makes all three naturally present; if any one is unknown or unavailable, omit the entire exchange rather than forcing a partial group.

The café is quiet enough that I can hear the cups being set down behind the counter. The morning crowd has thinned, leaving a few people at the window tables and one person reading near the wall.

He places a glass of water on the table. I choose a seat and settle in; he returns to the counter.

The table is close enough to the window to catch the light, but the chair does not block the narrow route to the counter. Nikhil comes back with a cloth, wipes a ring from the next table and nudges one chair in with his knee. He leaves enough room for someone carrying a bag to pass without turning sideways.

**NIKHIL:** The window table is usually quiet. If you want a little more air, the bench outside is nice when the rain eases.

I tell him the window is fine. He nods and leaves me with the menu. A customer at the far table is reading, one hand holding the page flat while the other rests beside a cup. Nikhil sets a fresh glass of water down without interrupting the page.

**CANDY:** Do you have to move the chairs around often?

**NIKHIL:** When people need the space. Someone comes in with a bag, someone wants to sit near the window. The tables are light; no point pretending the room has one perfect arrangement.

He shifts the chair a little farther from the aisle. The adjustment leaves a clear line from the entrance to the counter, but it does not make the room look arranged for display. It still feels like a place people are using.

**CANDY:** And the people who stay?

**NIKHIL:** Some come between errands and leave before their drink cools. Others finish a chapter. I try not to hurry either kind. If it gets busy, we find a little room.

He says it while returning a spoon to the counter. A customer comes in to collect a takeaway order, and Nikhil turns to help. The person reading by the wall does not look up. When Nikhil returns, he clears the empty cup from the next table and leaves the book-reader alone.

I look at the menu again. I have not been here enough to call the place familiar, but I do not feel I need to know what I am doing before I sit down. I can choose something, wait, or take a minute to decide.

A small breeze pushes the menu towards the edge. Nikhil catches it before it falls and sets a wooden holder over the corner. The window is open only a little; enough air comes through to move the paper but not enough to disturb the person reading.

**CANDY:** Does the bench outside stay dry?

**NIKHIL:** Not all of it. The wall covers one end, but the other catches the rain. I check before I suggest it.

I look outside. The bench is visible through the glass, one end still darker from the shower. The window table is the better place today. Nikhil gives a brief nod and returns to the counter.

**Conditional alternate dialogue — excluded from the current playable route. Use only if a future approved schedule independently places Ananya, Meera and Devika at the café at this time; otherwise omit this entire exchange.**

I have only just opened the menu when Ananya comes in. On this full-gathering path she is already known to me, and she greets me with a familiar smile before asking whether the seat opposite is free.

She has a small notebook in her hand, but she does not open it. She orders a drink, then sits down with the notebook beside her.

**ANANYA:** I came out before the house got busy.

I ask whether the children have another engineering project.

**ANANYA:** They have decided the bridge needs a road. I have told them the road is not part of the assignment.

She laughs. She says they have been changing the paper bridge all week, and she has stopped trying to predict what it will look like by the end of the day. They have found a way to make it stand with the toy car on top, but now they want to see whether it can carry two cars.

**ANANYA:** I think the next stage is going to involve a toll booth.

She does not sound tired of it. She is amused that a small school project has taken over a corner of the house, and she likes that the children have kept changing it without asking her to provide the answer.

Meera arrives a few minutes later, carrying a small envelope. She sees Ananya and comes over after ordering.

**MEERA:** Is this the table where people are allowed to sit without discussing a project?

**ANANYA:** I think so. I haven't checked the rules.

Meera places the envelope beside her cup but does not open it. She says she has been out for a short walk and stopped for something cold before going home. The envelope contains a few prints from her personal photo essay, but she is not showing them today.

**ANANYA:** You're not taking pictures?

**MEERA:** Not every time I leave the house. I know, shocking.

She says she has been trying to leave the camera in its bag for parts of the day. She still notices things, but she does not need to turn every observation into a photograph. Some images can wait until she knows why she wants to keep them.

Ananya says she has the opposite problem: she sees a room and immediately starts moving furniture in her head. Meera asks whether she ever manages to sit somewhere without redesigning it. Ananya says she can, but only if the chair is comfortable.

They laugh. The conversation is easy, without the careful language they used when discussing the square.

Devika arrives after the others have settled. She has a book tucked under one arm and orders tea before joining the table. She looks at the three of us.

**DEVIKA:** I see this is a gathering with no agenda.

**MEERA:** We were just discussing chairs.

**DEVIKA:** That sounds dangerously close to an agenda.

She sits down and places the book beside her cup. She says she had planned to read at home, but the morning was too quiet and she wanted to be somewhere with a little movement around her. She has not come to discuss the square or any work matter.

Ananya asks whether the book is good.

**DEVIKA:** It is. I'm deciding whether the ending is clever or simply refusing to answer a question.

Meera says that is sometimes the best kind of ending. Devika replies that she would like to finish the book before deciding whether to forgive it.

The conversation moves between small things. Ananya mentions the paper bridge. Meera says she has been looking at a sequence of prints and has not decided whether the title will stay. Devika says she has been reading more slowly than she expected because she keeps stopping to look up references. None of them asks the others to solve anything.

I listen while they talk. They have different ways of spending a free morning. Ananya notices how a space is used. Meera notices what a moment might look like if she chose to photograph it. Devika follows a question until she is satisfied with the answer. They are not trying to make those habits fit together.

At one point, Meera asks whether anyone has plans for the afternoon. Ananya says she has a few things at home, but nothing that needs a fixed time. Devika says she may finish the book if the weather stays quiet. Meera says she might go through the prints, or she might leave them alone for another day.

**ANANYA:** Very organised.

**MEERA:** I have a system.

**DEVIKA:** Is the system written down?

**MEERA:** No. That's why it works.

The drinks arrive. Nikhil places them carefully, then returns to the counter. The table falls quiet for a moment while everyone takes a sip.

I ask whether they have all been busy lately.

Ananya says the week has been full, but not unusually so. Meera says she has had enough work to keep moving and enough empty time to think about her own photographs. Devika says she has been trying to leave a little space between work and the rest of the day.

**DEVIKA:** It is easier to notice when the day has ended if I don't carry the office into every room.

She closes the book and places it beside her cup. The conversation does not turn into advice. Nobody is comparing who has the better routine or asking Candy to choose which one makes more sense.

A customer approaches the counter and asks for a takeaway order. Nikhil turns to help. The café becomes a little busier, and the three women begin gathering their things.

Ananya leaves first. She has remembered something she wants to check at home, but she does not rush. Meera stays long enough to finish her drink, then picks up the envelope without opening it. Devika returns the book to her bag and says she may come back later if the ending deserves another chance.

They do not arrange another meeting. They do not need to. The morning has been pleasant, and each of them has somewhere else to be.

I remain at the table for a few minutes. The café returns to its ordinary rhythm. Someone reads by the window. Nikhil clears a cup. A scooter passes outside, its engine briefly louder than the conversation.

The morning has been pleasant. Nothing has been arranged, and nothing needs to be. The people who came through the café have their own errands and unfinished thoughts to take home.

When I leave, I carry no new obligation with me.

**Continuity:** This is a casual social encounter, not a scheduled meeting or group project. If `visited-cafe` is absent, the scene itself counts as the first café discovery and sets the existing flag. The conversation also sets existing `cafe-talked-to-nikhil` if absent; no new Nikhil-specific flag is needed. Each named neighbour appears only if already known and naturally present; omit unavailable residents. If Candy missed both C2-46 and C2-77, replace the question about another engineering project with: **CANDY:** What have they been building? **ANANYA:** A paper bridge for a school project. They've got it standing with a toy car on top, and now they want to see if it can carry two. Do not call it another project or assume he saw the earlier bridge. If he attended either earlier scene, retain the existing question and follow-up. Meera's envelope remains private. No romance milestone, new invitation, recurring gathering or shared obligation is created.

---

## C2-81 — The route he won't rush

**Provisional window:** Friday 26 June, evening.
**Location:** Nayak home, dining area.  
**Cast:** Sandeep and Candy. Kavitha, Rohan and Tara are not assumed present.  
**Mainline role:** Show Sandeep's own professional judgement and family rhythm outside the schedule conversation in C2-45. His work is about people and timing, not simply moving things as quickly as possible.

**First-meeting recovery:** If Candy has not met Sandeep because C2-45 was missed, Sandeep introduces himself before explaining the delivery delay: **SANDEEP:** I'm Sandeep Nayak. I manage the logistics business from here. We haven't properly met. Record the ordinary first-meeting memory in his existing resident acquaintance record. Do not create a new persistent route flag or romance route. Omit the introduction if Candy already knows him.

Sandeep has a laptop open at the dining table and a small notebook beside it. A route sheet is visible on the screen, with several delivery windows marked in different colours. He is speaking quietly on the phone when I arrive.

**SANDEEP:** Swalpa wait. Don't try to make up the time. Tell me where you are and how long the delay looks.

He listens, then asks whether the driver has a safe place to stop. The answer seems to settle something for him.

**SANDEEP:** All right. Stay there until the rain eases. I'll move the next delivery window and let them know.

He ends the call and writes a short note beside one of the times. When he notices me, he closes the notebook halfway.

**SANDEEP:** Sorry. Work followed me home for a few minutes.

I ask whether something went wrong.

**SANDEEP:** Nothing serious. The rain has slowed one route, and the next stop depends on it. I would rather move the schedule than ask someone to hurry through a bad patch.

He turns the laptop slightly so I can see the coloured blocks, but he does not show customer names or private details. One delivery has been moved to a later window, and another can still happen on time because it is on a different route.

**CANDY:** Does the customer mind?

**SANDEEP:** They may. They were expecting the earlier time. I'll tell them what changed and give them the new window. That's better than saying it will arrive soon when I don't know.

He sends a short update. It is direct and gives the customer a realistic expectation without blaming the driver or making the delay sound like someone else's fault.

I ask whether this happens often during the monsoon.

**SANDEEP:** More than usual. A route can look simple on a screen. Then a road is slow, a shop is closed for lunch or someone needs a little more time to unload. The plan has to leave room for the real day.

He says he likes the work because every route connects people who are waiting at different ends. A delivery is not finished just because a vehicle reaches the street; someone has to be ready to receive it, and the driver needs enough time to do the job properly.

**SANDEEP:** The schedule is useful. It isn't more important than the people following it.

He closes the laptop for a moment and gets up to pour water. He asks whether I have been out in the rain much. I say I have been trying to avoid getting caught in it, though that has not always worked.

**SANDEEP:** That's sensible. You can enjoy the monsoon without proving you can walk through every shower.

He sits again but does not reopen the laptop. The update has been sent, and the next step belongs to the people handling the route.

I ask whether he ever finds it difficult to leave work alone.

**SANDEEP:** Sometimes. If something changes, I want to know what happened. But if I keep checking every route after I've handed it to the team, I haven't really handed it to them.

He says he has learned to give people enough information and then let them do their work. He will step in if they need a decision, but he does not want to make every small change depend on him.

He gives an example from a previous busy period when two deliveries were delayed for different reasons. The team had enough information to move one window and keep the other, and he let them make that adjustment without calling him for every detail. He says that is the point of having people he trusts: they should be able to handle the ordinary decisions while he takes responsibility for the ones that genuinely need him.

He closes the notebook and leaves the schedule on the screen for the next person to update. The work has not been abandoned; it has been handed back to the people who are doing it.

The phone stays quiet. Sandeep looks at the time and says he has a few minutes before he needs to leave. He asks whether I have seen Rohan or Tara today. I say not yet.

**SANDEEP:** They're both around. They have their own plans, though. Don't expect the whole house to be free at the same time.

He smiles. The family has learned to make space for different schedules without turning every day into a group outing. He says Kavitha sometimes wants a quiet morning, Rohan may have college work, and Tara can be in the middle of rehearsal practice even when she is not at rehearsal.

**SANDEEP:** It's easier when nobody assumes everyone has to do the same thing.

He puts the notebook away and leaves the laptop closed. The route will be updated by the team, and the driver can continue when the conditions allow. He does not ask me to check anything or pass on a message.

As I leave, he returns to the table and picks up the glass of water. The work has not disappeared, but it is no longer the only thing in the room.

**Continuity:** This scene shows Sandeep's established logistics role through a routine schedule adjustment. No accident, unsafe driving sequence, new business character, customer identity, delivery system or player task is introduced. Sandeep handles the work himself and does not make Candy a messenger.

---

## C2-82 — The evening that stays ordinary

**Provisional window:** Sunday 28 June, night, after the ordinary Sunday-evening household window.
**Location:** Grandparents' home, veranda.  
**Cast:** Candy, Ajja and Ajji.  
**Mainline role:** Give the two-week stay a warm family pause without turning it into a farewell or asking Candy to decide how long he will remain. The grandparents can enjoy his company while keeping their own routines.

Dinner is over, and the veranda is cooler than the kitchen. Ajja has brought his newspaper outside but has not opened it yet. Ajji is checking the small plants near the steps, touching the soil in one pot before deciding whether it needs water.

I sit on the chair nearest the wall. The lane is quiet, with only an occasional scooter passing at the far end.

**AJJA:** Tomorrow is Monday again.

**AJJI:** It was Monday last week too.

**AJJA:** I know. I was only saying.

She gives him the small look she uses when he has said something obvious and expects it to be considered.

I ask whether they have plans for the morning.

Ajja says he might go for his usual walk if the weather stays clear. Ajji says she has a few things to do in the kitchen and may go to the market later in the week. Neither has arranged the day around me.

**AJJI:** You can come if you want. You can also sleep.

I say I might go for a walk with Ajja.

**AJJA:** Good. We can take the longer side.

Ajji looks at him.

**AJJI:** You said you were taking the shorter side.

**AJJA:** I can change my mind.

**AJJI:** You change your mind after you've already walked halfway.

I laugh. Ajja folds the newspaper and places it on his lap.

He asks whether the last few weeks have felt long. I say they have gone quickly, though some days felt slower than others. I have had time to learn the neighbourhood in pieces, and I no longer need to think about every turn before leaving the house.

**AJJA:** That's how a place becomes familiar. You stop checking every corner.

He says it is good that I have found my own rhythm, but I do not need to make every day busy to prove I am enjoying the stay.

**AJJI:** Sometimes you sit with us. Sometimes you go out. Sometimes you stay in your room. That's all right.

I tell her I have enjoyed being here. I also miss home at times, especially when I think of Amma and Nandini doing ordinary things without me.

**AJJI:** Of course you miss them. We would be worried if you didn't.

She says the house is glad to have me, but it does not need me to stay every minute. The kitchen will keep running, Ajja will keep taking his walks and she will keep moving things to places that make sense to her, even if nobody else remembers where they are.

Ajja says the house is quieter when I am not there, but it is not empty. He still reads, walks and forgets where he has put his glasses. Ajji still has her own list of things to do, though she says she has been enjoying having another person around who will taste something without asking for the recipe first.

I tell them that I have enjoyed being part of the ordinary days, not only the outings and the festivals. Ajja says that is probably the better way to remember a place. Ajji says it is also easier to remember where the good food is if you come often enough, then tells him not to turn that into a reason to make plans for me.

**CANDY:** I think I have learned where some things are.

**AJJI:** Some things.

She smiles. Ajja says I have found the shelf where the glasses are kept, which is more progress than he made when they first moved into the house.

**AJJI:** You still take the wrong one.

**AJJA:** I know where it is. I just forget which one I wanted.

The conversation moves to the lake evening. If I attended C2-67, Ajji remembers that she wanted to leave before the crowd thinned, while Ajja wanted to take the longer path.

If I missed C2-67, omit the festival callback and let them talk about the ordinary lake walk instead. Do not assume I saw the festival. They do not turn the outing into a family tradition or promise another date.

Ajja asks whether I have been watching anything interesting lately. I mention a science video that led me into another topic, and he asks what I learned. I explain the part I remember, then realise I have forgotten the name of one of the things in it.

**AJJA:** That's all right. You can look it up later.

He does not ask me to remember every detail. He is interested in the question and the way I found it.

Ajji brings out two small cups of water and sets them on the table. She sits down for a moment, then looks towards the plants again.

**AJJI:** I should bring that one inside if the rain comes tonight.

**AJJA:** It can stay there.

**AJJI:** You are not the one who has to clean the mud.

She gets up and moves the pot closer to the wall. Ajja watches her, then moves his newspaper out of the way so she can pass.

Nothing about the evening feels like a closing ceremony. There is no packing, no list of things I must remember or promise about when I will return. The house is simply ready for another ordinary Monday.

I ask Ajja whether he wants to walk in the morning.

**AJJA:** If the weather is good.

**AJJI:** And if he doesn't change his mind halfway through.

He says he will try to keep the plan. Ajji says that is the best anyone can promise.

I stay on the veranda until the air cools further. The newspaper remains folded, the plants are in their places and the kitchen light is still on. Tomorrow will have its own small arrangements.

**Continuity:** This is a Sunday-night family pause after the ordinary Sunday-evening household window. Do not run it in the same evening slot as Ajji's existing Sunday home event. It is not a farewell or a decision about Candy's length of stay. Ajja and Ajji keep their independent routines and do not ask Candy to take responsibility for the house. The Lake Lights callback is attendance-gated. No visit date, daily obligation or family task is created.

---

## C2-83 — The folder she closes

**Provisional window:** Wednesday 24 June, evening.
**Location:** Meera's home.  
**Cast:** Meera and Candy.  
**Mainline role:** Give Meera's personal monsoon photo essay a deliberate pause. She decides what she wants to keep private and unfinished, without turning Candy into an editor or making publication a milestone.

Meera has several prints spread across the low table. They are not arranged in a finished sequence. One shows rain gathering on a window ledge, another catches a wet road after the traffic has passed, and a third is mostly the empty space beneath a tree.

She looks up when I arrive.

**MEERA:** I was going to put these away. Then I decided I should look at them once more before I do.

I ask whether she has finished the photo essay.

**MEERA:** I don't think it wants to be finished yet.

She moves one print to the side and places another in its position. The images are from different days, not all from the same walk. Some were taken just after the rain stopped; others were taken while the sky was still dark. The sequence has a quiet rhythm, but it does not explain exactly what happened in each place.

**MEERA:** I thought I needed a beginning, middle and end. Now I'm not sure. The rain doesn't happen in that order.

She says the working title, *Between showers*, still feels right on some days and too neat on others. It suggests a gap between two events, but the photographs are not all about waiting for the next shower. Some are about what remains after the rain has moved away.

I look at the photographs without touching them. The one beneath the tree seems empty at first, but there is a small reflection in the wet ground. Meera notices where I am looking.

**MEERA:** That's the one I keep moving.

She says she likes the space in the frame, but she worries that the reflection is too small to notice. She could crop closer, but then the tree would lose its place in the image. She has tried both versions and keeps returning to the wider one.

**CANDY:** Maybe the reflection isn't meant to be the first thing you see.

Meera looks at the print again.

**MEERA:** That's possible. I keep trying to make every part explain itself immediately.

She moves the print back to the wider sequence. It is not a final decision; she is simply giving the image another chance to sit where it belongs.

I ask whether she plans to show the essay to anyone.

**MEERA:** Not yet. I might show a few prints to someone later, but I don't want to decide that just because I have enough pictures for a folder.

She says she has been thinking about what happens when a personal project becomes something other people can comment on. Feedback can be useful, but it changes the way she looks at the work. She does not want to begin arranging the photographs around an imagined audience before she understands what she wants the sequence to hold.

**MEERA:** I don't want to make it private because I'm afraid of an opinion. I want to keep it private because I still have things I want to notice.

She gathers the prints into two small stacks. One is the sequence she wants to keep working with. The other contains images she likes but does not yet know where to place. She does not throw them away or declare them mistakes.

**CANDY:** So you're not abandoning it.

**MEERA:** No. I'm giving it time without making it a deadline.

She places the working sequence in a folder and leaves the other prints in a separate sleeve. The title remains written on a small piece of paper inside the folder, with a question mark beside it.

The camera is on the shelf. Meera does not pick it up. She says she may go out again tomorrow if the light is interesting, or she may stay home and do nothing with the photographs. Both are acceptable.

The conversation moves to ordinary things. She asks whether I have been enjoying the longer stay and whether I have found a place where I like to sit when I want quiet. I tell her I have a few. She says that is good; a town feels different when you have places where you do not need to be doing anything.

She closes the folder and puts it away.

**MEERA:** That's enough looking for tonight.

There is no publication plan, client delivery or request for approval. The essay is still hers, and the next step can wait until she knows what she wants to see.

**Continuity and availability:** This is a personal-project follow-up, not a publication decision or romance milestone. It uses Meera's established Wednesday-evening home window and requires only that Candy has met Meera (`met-meera`) and attended the personal monsoon-essay scene C2-61 (`c2-61-complete`). The separate existing Meera photo-essay arc is independent and is not a prerequisite. C2-83 resolves before that optional arc in this Wednesday window; because both interactions are non-time-advancing, the optional arc remains available immediately afterwards or in its later home windows. There is no missed-C2-61 recovery within C2-83. If C2-61 was missed, omit C2-83 and its C2-14 callback rather than implying Candy saw prints he never saw. The title remains provisional and Meera-owned. Candy is not an editor or client; no deadline, public release or new flag is created.

---

## C2-84 — The book on the shelf

**Provisional window:** Sunday 28 June, night; final scheduled mainline scene.  
**Location:** Candy's room at the grandparents' home.  
**Cast:** Candy; Ajja and Ajji may be heard elsewhere in the house.  
**Mainline role:** Pay off the book memory from C2-62 with a small personal action. Candy makes room for an ordinary routine without deciding how long he will stay or turning the room into a permanent claim.

The book is still where I left it.

I find it when I go to put away a few things.

If I attended C2-62, it is in the drawer where I put it after the family conversation.

If I missed C2-62, it is in the bag where I left it after arriving.

The cover is facing down, and the bookmark is tucked near the middle. A folded receipt, a spare cable and a pen I thought I had lost have gathered around it.

I take the book out and sit on the edge of the bed. The bookmark has not moved much. I read the first few lines on the page, then turn back a little because I cannot remember exactly where I stopped.

The room is quiet. From somewhere downstairs I hear Ajji moving a vessel across the kitchen counter. A cupboard closes. Ajja says something I cannot make out, and she answers without raising her voice.

I look at the desk. There is enough space on the shelf beside the books already there. I could put this one away again and take it out whenever I want. It would be easy to leave it where it has been.

Instead, I clear a small space between two other books and set it there.

The cover does not match the others. It sits slightly forward because its spine is thicker, and I have to move the next book a little to make room. The shelf looks less tidy than it did before, but the book is visible.

I pick it up once more and check the bookmark. I have not finished it. There is no reason I need to finish it today.

If I attended C2-62, I remember Ajja's story about how I used to bring the book packed and only open it near the end of a visit.



I go downstairs with the book in my hand. Ajji is at the kitchen counter, and Ajja is reading near the veranda door.

**AJJI:** You're carrying that around now?

I say I have put it on the shelf.

If I attended C2-62, **AJJI:** Good. It was taking up space in the drawer.

If I missed C2-62, **AJJI:** Good. Now you'll know where to find it.

Ajja looks over the top of his newspaper.

**AJJA:** Have you finished it?

I tell him I have not. I only read a few pages.

**AJJA:** Then it is still doing its job.

Ajji says that if I leave it on the shelf, I will have to remember where I put it. I tell her I think I can manage that. She points towards the row of books in my room and says she will believe it when I find the one I was looking for yesterday.

I ask whether she moved it.

**AJJI:** I didn't move it. I put it somewhere sensible.

Ajja folds the newspaper.

**AJJA:** That's usually how it disappears.

She gives him a look, then returns to the kitchen. The exchange is ordinary, and neither of them treats the book as a sign that I have decided to stay longer. It is simply something I wanted to read, and now it has a place where I can see it.

I take the book back upstairs and leave it on the shelf. My charger is still on the bedside table, where I left it. I pick it up and plug in my phone.

The room has not changed in any large way. The suitcase is still in the corner. The desk is still the same desk. The book is simply no longer tucked away.

I sit down for a few minutes and read another page. I stop when I reach the end of the section, place the bookmark between the pages and return the book to the shelf.

The next page can wait. I leave the bookmark where it is; I do not need to finish the book to make room for it.

The shelf looks a little untidy now, but I can reach the book without emptying the drawer or unpacking the bag again. It is the one thing I moved because I wanted to.

Downstairs, Ajja turns a page of his newspaper. Ajji is speaking to someone near the kitchen, her voice carrying through the hallway and then fading. The house has not stopped for my small decision. I like that. I can be part of the day without needing the day to revolve around me.

I leave the room with the book on the shelf and the charger in my hand. I have not finished the story, but I know where I will find it when I want to continue. The suitcase is still in the corner. I have not decided what the next month will look like, and moving one book does not decide it for me.

Later, when I pass the room again, I see the cover from the doorway. I do not stop to check whether it is still in the right place. It is where I left it. The small change has already become ordinary, which is probably why it feels different from unpacking everything at once.

I think about how often I have treated a visit as something that has to be kept ready for departure. The suitcase stays easy to close, the drawer stays mostly empty and anything I might want later remains packed. There is nothing wrong with that when a visit is short. But this one has lasted long enough for me to find a few things I want within reach.

The distinction is small, but it feels honest. I can be comfortable here without making a decision about the future. The house does not ask me to define what the next month will look like. For now, the book has a place, and I have a morning.

**Continuity:** This is a personal follow-through to C2-62's family midpoint. If Candy attended C2-62, the childhood book memory may be recalled and the book is retrieved from the drawer where he placed it after that conversation. If he missed C2-62, omit the memory callback and retrieve the book from the bag where he left it after arriving. In either path, he moves it onto the shelf. The scene does not imply Candy has decided to extend his stay, and creates no new household responsibility or permanent move-in decision.

---

## C2-14 — The next week begins

**Provisional window:** Monday 29 June, date-boundary transition after Sunday 28 June and C2-84; after C2-80's evening reply when that scene is eligible.  
**Location:** Candy's room and the grandparents' home.  
**Cast:** Candy; no NPC event is required.  
**Mainline role:** Close the two-week slice without manufacturing a finale. The date changes, but the neighbourhood continues. Candy carries forward what he actually experienced and leaves the decisions he did not witness with the people who made them.

Monday, 29 June.

The date has moved on. The two weeks were made of small things: doors opening, plans changing, people disagreeing and then carrying on with their day. Some conversations lasted only a few minutes; others stayed with me after I had gone home. A few things remain unsettled, but the town has not stopped because of that.

I think about the square. If I completed C2-12 with at least one eligible resident present and heard the resident-led discussion, I remember the next step that followed my choice. If I kept the clear path as the first priority, I remember that the residents chose to examine the route with the bench occupied; I do not assume the layout was already changed or proven easier. If I prioritised the shaded sitting place, I remember that the residents kept the shaded seat as part of the temporary trial while leaving the route open for further observation. If I asked to compare both layouts on different days, I remember that the residents kept the alternatives open and chose ordinary use over treating one afternoon as a final answer. If I stayed out of the decision, I remember that the residents kept the arrangement temporary and made their next step without relying on my preference. If I completed C2-12 as a Candy-only observation because no eligible resident was present, I remember only my own private preference and the temporary arrangement I saw; I do not claim the residents heard me or changed their next step. If I missed C2-12, I do not claim to know which next step the residents chose.

If I attended the first conversation but missed the later trial, I do not pretend to know which arrangement the residents kept. I remember being present for the beginning and absent from the later decision. If I missed both conversations, the neighbourhood carried on without me, as it should. I do not know every discussion or decision. I only know the square is still part of everyone's ordinary day.

**C2-28 outcome callback — use exactly one path if Candy attended the Sunday review; otherwise omit this block:**

The man who spoke with me passed my observation along; the residents considered it but made their own choice.

- **If the residents chose to move the bench slightly:** I remember that the next step was a small, reversible adjustment and another look at the walking route. The seat might lose a little shade, but the residents wanted to see what changed before deciding anything further.
- **If the residents chose to improve the notice:** The bench stayed where it was. The next step was to make the temporary arrangement easier to understand from the green-path approach, without confusing a visibility problem with a layout problem.
- **If the residents chose to preserve the open patch:** They left that part of the square unassigned. It could remain useful for passing, pausing or play without being filled just to make the plan look complete.
- **If the residents chose to wait for more observations:** Nothing new was moved or rewritten. The current arrangement remained temporary while people continued using it in ordinary ways.

The other things I learned are smaller and less tidy. People here have routines that continue whether I am there to see them or not. Some conversations stay with me; others end without needing a conclusion. Work continues after a conversation ends, and a room, a drawing, a rehearsal or a photograph can belong to someone without becoming a project for the whole neighbourhood.

If Meera's privacy or consent choices were part of my time here, her photographs have left me paying attention to the people behind an image, not only the frame. Asking before including someone matters as much as choosing what to show.

**C2-47 outcome callback — use exactly one path if Candy attended C2-47; otherwise omit this block:**
- **If Candy kept the print private and used the empty-space photographs:** I remember the third print going into its own sleeve while the two empty-space views stayed in the working folder. Meera did not have to use the most striking image to make the sequence honest.
- **If Candy suggested cropping the person out:** I remember Meera testing the crop and deciding that it removed the part of the path that made the photograph useful. The original stayed private; the empty-space views carried the record.
- **If Candy suggested asking for permission only if they naturally met again:** I remember that Meera left the possibility open without searching for the person or making publication depend on a yes. The image remained private unless a natural opportunity arose.
- **If Candy suggested holding the whole sequence unpublished:** I remember that Meera was willing to wait, but she did not let one uncertain photograph make the two appropriate images unusable. A smaller, honest selection remained possible.

If I attended C2-61, I remember Meera's provisional working title, *Between showers*. She had not decided whether the sequence would become anything public, and she was still free to change its order. The title belonged to her work, not to a promise she had made to me. If I missed C2-61, this callback is omitted; later encounters do not retroactively give me knowledge of the June prints or title.

If Devika's boundary or agreement work was part of my time here, I remember the difference between explaining a rule and deciding it for someone else. A shared arrangement only works when the people living with it have a say.

**C2-14 Ananya design-arc callback — include only if Candy has met Ananya and one of `ananya-arc-1-complete`, `ananya-arc-crossed-boundary` or `ananya-arc-complete` is present; otherwise omit this paragraph:**

If Ananya's design work was part of my time here, her sketches have made me look at the square as a place people actually move through and use, not just a shape that looks good on paper.

**C2-57 family-call callback — include only if Candy attended C2-57; otherwise omit this paragraph:**

If I spoke with Amma and Nandini on the call, I remember that Nandini was comparing the course with the time she actually had, not deciding from the description alone. She had not enrolled, and I do not assume that she has now. The decision remains hers.

**C2-20 Kabir model callback — include only if Candy attended C2-20; otherwise omit this paragraph:**

If I visited the Shetty home while Kabir was building his model, I remember that he left the bus-stop question open. He could test the turning space, but he had not decided where people should wait. It was his model, and he could change it.

**C2-67 Lake Lights Evening callback — include only if Candy attended C2-67; otherwise omit this paragraph:**

If I went to the lake with Ajja and Ajji, I remember the lamps set back from the water and the small groups sharing the path. The evening was a gathering, not a performance; when we left, the lake was still there in its ordinary darkness.

**C2-65 Monsoon Welcome Market callback — include only if Candy attended C2-65; otherwise omit this paragraph:**

If I walked through the Monsoon Welcome Market, I remember the stalls under the awnings and how the town felt busier without becoming unfamiliar. People browsed, vendors served the next customers, and the market carried on without everyone needing to gather in one place.

**C2-66 first follow-through callback — include only if Candy attended C2-66; otherwise omit this paragraph:**

**If Candy attended C2-28:**

I remember the visible state of the limited next step the residents selected after Sunday's review. Any eligible residents who were present discussed its first ordinary use; if none were present, I saw only the arrangement and did not learn what they thought. It was still a trial. The first ordinary afternoon gave them something to observe, not a final answer.

**Author-only fallback:**

If Candy missed C2-28, use this alternate callback: I remember the original temporary arrangement still in place, with no additional change visible to me. Any residents present discussed current use rather than a choice I had missed; if none were present, I saw only the visible arrangement and did not know what the residents had decided.

**C2-68 Isha coursework callback — include only if Candy attended C2-68; otherwise omit this paragraph:**

If I spoke with Isha after she tested her rain composition, I remember that she chose the version she wanted to keep working on. She had sent it for a first impression, but the design and its meaning remained hers.

**C2-69 Tara rehearsal callback — include only if Candy attended C2-69; otherwise omit this paragraph:**

If Tara told me about the group's next rehearsal, I remember that they kept a shared version of the transition. She had accepted a useful change without pretending she had never preferred her own idea.

**C2-70 Kavitha notebook callback — include only if Candy attended C2-70; otherwise omit this paragraph:**

If I saw Kavitha's field notebook, I remember the pressed leaves and the questions she had left open beside them. It was something she kept for herself, not another school task.

**C2-71 final trial review callback — include only if Candy attended C2-71 and heard an eligible resident-led review; otherwise omit this paragraph:**

If I heard the residents' final review, I remember that they kept the current temporary arrangement for ordinary use, with the limited C2-28 adjustment retained where applicable. It was not a permanent decision or a new duty.

**C2-83 Meera photo-essay callback — include only if Candy attended C2-83; otherwise omit this paragraph:**

If Meera showed me the folder of monsoon photographs, I remember that she chose to keep the essay private and unfinished for now. The title remained provisional, and she wanted more time to notice what belonged in the sequence.

**C2-72 Appa call callback — include only if Candy attended C2-72; otherwise omit this paragraph:**

If Appa called while I was staying with Ajja and Ajji, I remember that he was glad I had time to settle in. He missed me, but he did not ask me to shorten the visit or make a plan before I was ready.

**C2-73 Nandini course callback — include only if Candy attended C2-73; otherwise omit this paragraph:**

If Nandini told me about the sample lesson, I remember that she had not enrolled. She planned to compare one more course and decide when she knew what would fit her actual week.

**C2-74 Shankar tea-stall callback — include only if Candy attended C2-74; otherwise omit this paragraph:**

If I spoke with Shankar and Basavaraj at Old Junction, I remember their different views of the people who use the town's public spaces. Shankar noticed the people who wait; Basavaraj thought about the journey each person needed to make.

**C2-75 Ajji breakfast callback — include only if Candy attended C2-75; otherwise omit this paragraph:**

If I shared breakfast with Ajji, I remember the first uneven piece she made for the pan and the better-shaped one she left for me. She did not need help; she was happy to have me sit with her.

**C2-79 Corner Café callback — include only if Candy attended C2-79; otherwise omit this paragraph:**

If I spent the morning at Corner Café, I remember taking a quiet pause between errands. Nikhil let me settle without turning the visit into an appointment or asking me to join a plan. The café carried on around me, and I left with no new obligation.

**C2-84 book-shelf callback — include only if Candy attended C2-84; otherwise omit this paragraph:**

The book is on the shelf now. I had not finished it, and I did not need to finish it that night. It was a small choice to make room for something I wanted to keep reading, not a promise to stay.

**C2-76 Sahana Pharmacy callback — include only if Candy attended C2-76; otherwise omit this paragraph:**

If I stopped at Sahana Pharmacy, I remember how she took time to explain a label without making a simple visit feel complicated. I left without buying anything, and she did not make that a problem.

**C2-77 Ananya family callback — include only if Candy attended C2-77; otherwise omit this paragraph:**

If I saw the paper bridge at Ananya's home, I remember that the children kept changing it and she let them work out what happened. She was not trying to turn their afternoon into a lesson.

**C2-78 Kabir model callback — include only if Candy attended C2-78; otherwise omit this paragraph:**

If Kabir showed me the separate card for his bus stop, I remember that he could move it without changing the whole road. He had found another way to test his own idea, and he had not decided it was finished.

**C2-81 Sandeep logistics callback — include only if Candy attended C2-81; otherwise omit this paragraph:**

If I spoke with Sandeep while he adjusted a delayed delivery, I remember that he chose to give the customer an honest new window rather than ask the driver to rush. He left the work with the people handling it.

**C2-32 grandparents' family-evening callback — include only if Candy attended C2-32; otherwise omit this paragraph:**

Ajja and Ajji moved the veranda seat to make room for both of their ordinary routines. They did not need to agree about every detail to make the space work for tonight.

**C2-82 grandparents' evening callback — include only if Candy attended C2-82; otherwise omit this paragraph:**

If I sat with Ajja and Ajji on the last Sunday evening, I remember that nobody treated it as a farewell. They had their own plans for Monday, and I could enjoy being there without promising when I would return.

**C2-80 paving-report callback — include only if Candy attended C2-80; otherwise omit this paragraph:**

If Kiran showed me the reply to the paving report, I remember that it had been acknowledged but not assessed. The next step belonged to the responsible people, not to Kiran or me.

**C2-64 power-cut callback — include only if Candy attended C2-64; otherwise omit this paragraph:**

If I sat on the veranda during the brief power cut, I remember the small lights appearing across the lane and a few voices crossing between the houses. The evening carried on without turning the outage into an event, and when the power returned, everyone went back to their own plans.

**C2-46 client-room callback — include only if Candy attended C2-46; otherwise omit the following paragraph:**

If I visited Ananya for the client-room follow-up, I remember that the client tried moving the chair before waiting for a finished drawing. The route became easier to use, but the corner still needed a lighting check. Ananya left that next decision with the people who live in the room; the project was not finished just because one adjustment helped.

I do not need to turn every conversation into a lesson. Some were simply pleasant; others were awkward for a moment and then passed. Some people were busy, while others had time to sit and talk. Nobody has become a different person because I spent two weeks nearby, and I have not become responsible for keeping the town in motion.

A few things remain unsettled, but that does not make these two weeks unfinished. The people here will keep making their own decisions tomorrow, whether I am there to see them or not. The square may look slightly different next time I pass. The bakery will make another batch. Ajja will decide whether to take the lake path or the other side. Nandini will make her own decisions about what comes next. Meera will choose what to photograph. Devika will return to the work she set aside. Their lives do not wait for a chapter to end.

The house is quiet. I can hear movement from the kitchen and the faint sound of the newspaper being folded. The morning has begun without ceremony.

My phone lights up on the desk. Arjun has sent a message.

**ARJUN:** Still playing that same game, or have you finally escaped?

I smile at the screen. I tell him I stopped playing it a while ago. I had kept returning because it was familiar, even after the fun had thinned out.

**ARJUN:** You were loyal to that thing for years. I thought you'd be playing it when you were forty.

**CANDY:** At this rate, I'll be forty before I find something else.

He replies with a laughing emoji, then asks whether I have found another game. I tell him not really. I have been trying a few things, but nothing has settled into a routine.

**ARJUN:** No rush. You don't have to replace one habit with another just to fill the space.

I read that twice. It sounds more thoughtful than I expect from him, which probably means he will make a joke about it in the next message.

**CANDY:** Since when did you become sensible?

**ARJUN:** Don't tell anyone. It will ruin my reputation.

I put the phone down before the conversation turns into another round of teasing. There is no plan to play together or a promise to find something new. It is enough to know he thought to ask. The old game can remain something I used to play; I do not need to make its absence into a problem that must be solved during this stay.

**CHAPTER-CLOSE ACKNOWLEDGEMENT — C2-14**

- **Let the two weeks settle before moving on.**  
  I let the date change without pretending everything is finished. The square will keep being used, and the people here will keep making small decisions. I can carry the moments that mattered without deciding what they all have to mean.

This is a single closing acknowledgement, not a branching decision or an additional major player choice. It completes Chapter Two without awarding a relationship change or implying that every optional encounter happened.

**Continuity:** C2-14 is the date-boundary transition on Monday 29 June. If any existing C2-80 prerequisite is present, wait for C2-80 to complete or be marked missed after the Monday evening window; if no prerequisite exists, the close can appear Monday morning. The close itself does not consume another daily period. The shared-space reflection must follow the flags actually recorded. The C2-66 callback requires actual C2-66 attendance and uses the matching C2-28 attended/missed version; do not claim Candy heard resident discussion when no eligible resident was present. The C2-84 book-shelf callback appears only when C2-84 attendance is recorded; if Candy missed C2-84, omit that paragraph and do not claim the book was moved onto the shelf. Personal callbacks for Meera, Devika and Ananya appear only when the relevant acquaintance and arc flags are present. Do not claim Candy attended an optional scene or witnessed an outcome that was not recorded.
