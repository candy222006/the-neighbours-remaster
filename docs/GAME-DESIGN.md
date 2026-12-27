# THE NEIGHBOURS — Game Design Foundation

## Identity
**Genre:** Life simulation + visual novel + relationship drama.  
**Platform:** Android first.  
**Presentation:** First-person, landscape-first, illustrated environments and character portraits. Landscape is the canonical gameplay orientation on Android phones and tablets.  
**Play style:** Exploration, everyday activities, conversations, observation and long-term relationships.

The game should feel like inhabiting a real neighbourhood, not a sequence of disconnected dialogue menus. The player moves through places, notices people, encounters ongoing activities and chooses how to spend time.

## Player character
Candy is a 20-year-old man, 5'9", living in a fictional coastal Karnataka town. The game uses first-person perspective; do not display a third-person player avatar or fixed portrait. Candy comes from a wealthy, comfortable family with good relationships. The story is not built around poverty, abuse or escaping home.

## Premise
Candy is staying with his paternal grandparents in their existing family home. He has visited occasionally, usually once or twice a year, mostly during childhood. He knows them, but is not deeply familiar with their current daily routines or the neighbourhood's present social life.

The opening establishes the arrival, home, town and residents naturally. Background details emerge through conversations and events rather than exposition dumps.

## Core pillars
### Exploration
- Move between meaningful neighbourhood locations.
- Inspect environmental details and interactive objects. Objects have no permanent hotspot markers; a touch gives restrained visual feedback, such as a soft tint or brief highlight, before the contextual interaction opens.
- Discover shops, paths, parks, gathering places and homes as access becomes available.
- Let locations change with time, weather and local activity.

### Social interaction
- Contextual conversations, not generic dialogue menus.
- Characters remember meaningful interactions.
- Choices express tone, curiosity, boundaries and intent.
- Relationships develop gradually; no instant intimacy or forced affection.

### Living-world simulation
- NPC schedules reflect work, family, errands, rest and social plans.
- Characters can be busy, unavailable or involved in something else.
- NPCs interact independently of the player.
- Time, calendar, weather and events influence the world.

### Everyday life
- Believable activities and routines.
- A diegetic phone for messages, contacts, calendar and related functions.
- Economy supports the simulation rather than repetitive grinding.
- Time passes consistently and actions have understandable costs.

### Character-led narrative
Chapter 1 introduces the home, neighbourhood and core cast over seven days, Monday through Sunday. This is a planning framework, not a requirement to force a major event into every day.

### Chapter 1 act structure
- **Act I — Arrival (Monday):** settle into the grandparents’ home, establish family rhythms and begin noticing the neighbourhood.
- **Act II — Familiar Faces (Tuesday–Thursday):** discover everyday town spaces and meet neighbours gradually, with optional encounters that respect their independent schedules.
- **Act III — A Place in the Neighbourhood (Friday–Sunday):** encounter the community activity, choose whether and how to participate, and close the first week with a satisfying sense of belonging without forcing instant intimacy.

Chapter 1 ends on Sunday night. No second-week scenes are part of its playable route.

## Relationship model
Track distinct dimensions where useful:
- Familiarity — how well two people know each other.
- Trust — confidence, reliability and emotional safety.
- Chemistry — interpersonal spark and compatibility.
- Affection — warmth and fondness.
- Respect — regard for choices and boundaries.
- Memories — specific shared events influencing future dialogue.

Not every relationship is romantic. Respect established commitments, personal boundaries and individual motivations.

## Chapter 1 goals
1. Arrival and settling into the grandparents' home.
2. Learning the house and its routines.
3. First organic encounters with neighbours.
4. Discovering everyday town spaces.
5. Introducing the wider cast without rushing their stories.
6. A small number of memorable shared events.
7. A satisfying close that opens further exploration.

## Tone and language
Contemporary, grounded, warm and observant. Mature without relying on melodrama. Humour comes from personality and context. Avoid repetitive greetings, generic flirtation and exposition-heavy dialogue.

English is the main language. Kannada appears occasionally and naturally, especially in local interactions and familiar banter. Older tea-stall regulars may speak mostly Kannada when context makes that believable. Main characters code-switch sparingly and correctly.

## Implemented daily-world systems

The current daily-life loop divides each day into morning, afternoon, evening and night. Activities consume a period, while travel changes location and the LIFE panel shows authored NPC availability for the current period. This is a scheduled daily loop rather than continuous real-time simulation or free movement through a rendered 3D town.

The in-game calendar starts on Monday, 8 June 2026. The first free-roam day is Monday, 15 June 2026. The calendar supports month navigation, selected-day details, daily weather and upcoming town events. Weather is deterministic and season-aware for the coastal setting; it is an authored in-game forecast, not a live weather feed.

Recurring calendar events include the Monsoon Welcome Market, Lake Lights Evening, Independence Day, Teachers’ Day, Neighbourhood Service Day, Karnataka Rajyotsava, Kambala Weekend, Christmas Community Lunch and Republic Day. Festival days offer location-based activities and record completion by year.

Candy’s personal-time activities include computer use, gaming, cooking, walking and calls with family. These are interactive narrative activities with choices and saved outcomes, not standalone embedded minigames.

The journal records story moments, neighbour conversations, personal activities, daily activities, discoveries, purchases and festival participation. Entries are stored with each save slot and can be filtered by category.

## Save and reading systems

The game provides five independent local save slots. New games can use empty slots; overwriting an occupied slot requires a second confirmation. Autosave records meaningful progression to the active slot, and older single-save and version-eight slot data migrate without intentionally replacing another occupied slot.

Dialogue settings include slow, normal, fast and instant text speeds. Previously read non-choice passages can be skipped automatically when the setting is enabled; scenes with choices and chapter endings remain interactive. Read-beat tracking is stored per slot, while reading preferences are stored globally on the device.

## Product requirements
- Android-first, landscape-first interface.
- Offline play as a core requirement.
- Reliable save/load and autosave.
- Readable dialogue and accessible touch targets.
- Responsive layouts across Android screen sizes, designed around landscape gameplay first; portrait is not the target orientation.
- Performance-conscious image/audio loading.
- No permanent network dependency for core gameplay.


## Relationship-led choices and complete-story access — 26 December 2026

The narrative is relationship-driven, not route-exclusive. Relationship values (familiarity, trust, chemistry, affection and respect) influence dialogue tone, remembered details, invitations, scene variations and authored outcomes. **A relationship threshold must never hide a dialogue choice or block a character's main story.** Players should not need a perfect answer sequence or a second playthrough to experience the chapter's substantial content.

- Relationship values shape how a scene unfolds, not whether the scene exists.
- A low or uneven relationship can produce guarded, awkward, cordial or boundary-conscious dialogue; it does not erase the scene.
- Character arcs remain available through their authored schedule and story progression. A missed encounter should be offered again at a later sensible opportunity where the arc permits it.
- Choices still matter: they change relationship dimensions, memories, flags, callbacks, tone and specific consequences. Respecting a boundary, disagreeing thoughtfully or giving someone space can matter as much as being warm.
- Flag-gated choices are reserved for contextual callbacks that only make sense after a referenced event occurred (for example, mentioning a photo walk that Candy actually shared). These are not relationship-score gates and must not conceal a character's core arc.
- Permanent loss of substantial story content is reserved for rare, explicit, consequential decisions—not ordinary dialogue or a hidden stat check.
- Do not turn relationship development into a visible points-farming exercise. Characters retain independent personalities, boundaries and agency.

The intended player promise: experience the whole story in one natural playthrough; relationships determine its texture and consequences.


## Narrative hierarchy and cast balance

The campaign has a broad ensemble, but individual story arcs do not all carry equal narrative weight. Preserve the following hierarchy when expanding scenes:

- **Core neighbourhood leads — Ananya, Meera and Devika.** These three remain the principal neighbour relationships and major supporting leads across the campaign. Their distinct multi-week arcs, independent routines, personal scenes and shared community storyline should remain central to the neighbourhood experience.
- **Household anchors — Srinivasa (Ajja) and Saraswathi (Ajji).** They are co-leads of the home experience: daily presence, their own perspectives and ongoing personal arcs, not merely guides who introduce other characters.
- **Major family relationships — Lakshmi (Amma) and Nandini (Akka).** Their daily contact and multi-stage family arcs are important parallel threads. Raghav (Appa) and Arjun remain meaningful supporting family presences.
- **Peer friendship — Rohan Nayak.** Rohan has an important, reciprocal friendship arc with Candy, but his prominence should complement rather than outrank the three core neighbour leads.
- **Younger supporting arcs — Isha, Tara and Kabir.** Each has a distinct personality and recurring storyline. Their scenes broaden the neighbourhood and should not displace the main neighbour or family arcs.
- **Supporting household adults — Kiran, Deepa, Sandeep and Kavitha.** Their presence should give the Shetty and Nayak homes depth, routines and believable adult perspectives. They are not automatically campaign leads simply because they have character profiles.

**Balance rule:** Give every recurring character enough specificity to feel like a person with a life beyond Candy, but reserve the strongest campaign emphasis for the core neighbour leads and household/family anchors. A character having an independent arc does not automatically make that character more important to the overall story.


## Choice cadence and conversational flow — 28 December 2026

The game uses a **small number of consequential dialogue choices per chapter**, not a menu in every conversation. Aim for roughly **2–4 major choice moments in a standard chapter**. A longer, multi-week chapter may need **5–7** when those choices belong to distinct central arcs; do not add choices merely to meet a number. This is a pacing guide, not a quota to fill.

- Ordinary conversations flow as authored dialogue. Candy may listen, react briefly, observe, or let a pause stand without being asked to choose a line.
- Keep a player prompt when Candy's response meaningfully expresses a boundary, commitment, preference or stance that changes a later scene, memory, relationship dimension or concrete outcome.
- Do not turn routine questions, greetings, small talk, repeated clarifications, or every conversational beat into a choice menu.
- Optional attendance and free-roam decisions belong to the player's ordinary control of time and movement; they do not need an extra dialogue prompt.
- All central story information and major character arcs remain accessible on one normal playthrough. Choices may alter tone, memories and outcomes, but ordinary missed or neutral answers must not hide essential story.
- A choice should not make the player fear that selecting one response permanently locks away unrelated scenes. Preserve missed-scene recovery and conditional callbacks.
- Where a first draft contains several response variants for one conversation, consolidate them into a single natural exchange unless one option creates a distinct, meaningful consequence.

The chapter scripts' dated **Chapter-level choice maps** identify the intended player-facing prompts for all seven chapters. The current campaign target is:

| Chapter | Major story-choice moments | Reason |
|---|---:|---|
| One | 4 | Arrival and first-week participation, one meaningful contribution, Sunday route and closing reflection. |
| Two | 7 | A longer two-week chapter with several distinct resident-led arcs and shared-space decisions. |
| Three | 3 | Meera's paid-use request, Ananya's client explanation and Meera's consent boundary. |
| Four | 3 | Meera's assignment scope, the family's final evening and the school-activity proposal. |
| Five | 2 | Candy's participation in the open afternoon and one response to the residents' disagreement. |
| Six | 3 | The grandparents' reflection, outing plan and Candy's attendance. |
| Seven | 4 | Rohan's invitation, the grandparents' separate plans, Candy's open afternoon and a closing reflection. |

These are **major dialogue/story choices**, not a cap on ordinary life-simulation activity. The player may still decide where to go, whether to join an outing, what to do with an afternoon or whether to leave a conversation. Those are everyday agency and should not be padded with extra dialogue menus. Ordinary greetings, follow-up questions and small-talk branches should flow as authored conversation.

Chapter One's current runtime still contains more choice arrays than this editorial target, including optional dialogue topics and activity routing. The later narrative/runtime consolidation must separate meaningful story decisions from ordinary activity selection; do not claim the target is already implemented. Chapters Three–Seven's remaining provisional response variants are not permission to display menus.
