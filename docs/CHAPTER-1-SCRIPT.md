# Chapter 1 — Full Scene Script (First Pass)

**Project:** THE NEIGHBOURS REMASTER  
**Status:** Draft for review; not locked canon  
**Scope:** Monday–Sunday, first week at the grandparents' home  
**Perspective:** First-person Candy POV  
**Language:** English-led, with occasional contextual Kannada  
**Production note:** This is a screenplay and branching reference, not final engine data. Stage directions describe what the player sees or hears; they do not imply a third-person view of Candy.

---

## Script conventions

- **[BG]** Background / scene composition.
- **[SFX]** Environmental sound.
- **[PORTRAIT]** Character portrait and expression.
- **[CHOICE]** Player-facing options.
- **[FLAG]** Lightweight continuity state.
- **[CALLBACK]** A later line that depends on an earlier choice.
- Dialogue in quotation marks is spoken aloud. Unquoted first-person lines are Candy's internal narration.
- Choices should change tone, remembered details or later opportunities. They should not all award relationship points.
- If an optional scene is missed, the chapter continues cleanly. No character should behave as though Candy experienced something the player did not see.

## Initial state

All flags begin false unless specified otherwise.

```text
arrival_style = unset
inspected_family_photo = false
asked_about_town = false
met_ananya = false
met_meera = false
met_devika = false
visited_grocery = false
visited_tea_stall = false
stayed_at_tea_stall = false
visited_cafe = false
visited_market = false
visited_green_path = false
noticed_noticeboard = false
helped_at_gathering = false
gathering_contribution = none
sunday_outing = none
memories = []
```

Do not expose these flags to the player. They exist to support authored callbacks.

---

# MONDAY — ARRIVAL

## M01 — The turn into the lane

**Time:** Late afternoon  
**Location:** Town road → residential lane  
**Characters:** Candy, driver optional (not required to be shown)

[BG] View through the car window. The town road is busy but not congested: a bus pulling away, scooters, shop fronts, a fruit cart beneath a faded awning. The car turns onto a quieter residential road. The soundscape softens.

[SFX] Traffic recedes. Leaves move overhead. A distant pressure cooker whistle; a dog barks once.

I remember this road being narrower. Or maybe I was smaller.

The houses come into view between trees and compound walls. Some details are familiar. Others aren't.

[CHOICE]
1. **Look out at the houses.**  
   Candy: *I try to match the houses to the scraps of memory I have. Nothing lines up perfectly.*
2. **Check the time on my phone.**  
   Candy: *The drive felt longer than I expected. I put the phone away before the car stops.*
3. **Ask if we're nearly there.**  
   Candy: *I lean forward a little.*  
   Candy: "We're close, right?"

The car slows outside the Rao home.

## M02 — At the gate

**Time:** Late afternoon  
**Location:** Grandparents' house, front gate  
**Characters:** Srinivasa, Saraswathi

[BG] A lived-in two-storey-or-single-storey family home, depending on final art. Shaded veranda, mature plants, a slightly weathered gate. Avoid a luxury-showroom appearance.

The gate opens before I can reach for the latch.

[PORTRAIT: Srinivasa — reserved smile]

**Srinivasa:** "There he is. Took you long enough."

[PORTRAIT: Saraswathi — bright, affectionate]

**Saraswathi:** "Don't listen to him. Come inside. You must be tired."

**Candy:** "It's good to see you both."

**Srinivasa:** "Good. Then you can tell us whether the drive was good or terrible. Your grandmother has already decided it was terrible."

**Saraswathi:** "Because you kept asking me every ten minutes whether the car had called."

**Srinivasa:** "I asked twice."

**Saraswathi:** "At least six times."

A small, familiar argument. Neither of them seems particularly interested in winning it.

[CHOICE]
1. **"I missed this place."**  
   **Saraswathi:** "Then we'll make sure you don't spend the whole week sitting in your room."  
   **Srinivasa:** "Let him put his bag down first."  
   [FLAG] arrival_style = affectionate
2. **"The drive wasn't too bad."**  
   **Srinivasa:** "Good. The road has improved. The drivers haven't."  
   [FLAG] arrival_style = practical
3. **"You two haven't changed."**  
   **Saraswathi:** "We have. Your grandfather has become even more stubborn."  
   **Srinivasa:** "That is called consistency."  
   [FLAG] arrival_style = playful

## M03 — The guest room

**Time:** Early evening  
**Location:** Guest bedroom  
**Characters:** Saraswathi, Srinivasa briefly

[BG] A comfortable guest room. Clean bedding, a desk, a cupboard and a window facing the garden. A few older objects remain, but the room has been kept usable.

**Saraswathi:** "I put fresh sheets on the bed. The cupboard is empty except for the extra blankets."

**Candy:** "You didn't have to do all that."

**Saraswathi:** "I know. I wanted to."

She places a bottle of water on the desk.

**Saraswathi:** "Freshen up. We'll eat later. Don't unpack everything now and then complain when you have to pack it again."

**Candy:** "I wasn't planning to."

**Saraswathi:** "Good. Your grandfather says that every time he travels."

She leaves the door partly open.

[INTERACTION — inspect one optional object]
- **Old family photograph:** A younger version of the grandparents stands beside Candy's parents at a family gathering. Candy is small enough to be carried.
  - Candy: *I recognise the day only because of the shirt I was wearing. I remember almost nothing else.*
  - [FLAG] inspected_family_photo = true
  - [MEMORY] memory_family_photo
- **Desk and window:** The desk has been moved closer to the window. The garden outside is fuller than Candy remembers.
  - Candy: *Someone has taken care of this room without making it feel like a room preserved for a guest.*

## M04 — First look outside

**Time:** Early evening  
**Location:** Front veranda  
**Characters:** Srinivasa; Ananya visible at a distance only if timing allows

[BG] Warm late-afternoon light. The residential lane is quiet. A scooter passes. A woman across the road is watering plants near her veranda; she is not introduced yet.

Srinivasa sits with a newspaper folded beside him.

**Srinivasa:** "Come. The light is better out here."

**Candy:** "You still sit here every evening?"

**Srinivasa:** "Most evenings. Unless it rains sideways."

He gestures toward the lane.

**Srinivasa:** "That corner used to be a little less overgrown. The tree has taken over the place."

**Candy:** "I remember the tree."

**Srinivasa:** "You remember climbing the low wall and getting scolded. The tree was already here."

**Candy:** "That sounds like me."

**Srinivasa:** "It was."

A comfortable pause. A gate clicks shut farther down the road.

**Srinivasa:** "The shop is still at the main road. The old one. You can walk there easily."

**Candy:** "I might have a look around tomorrow."

**Srinivasa:** "Good. Don't try to learn the whole town in one afternoon."

[CHOICE]
1. **Ask what has changed nearby.**
   - **Srinivasa:** "A few houses. A few shops. The school road is busier. The old bakery is gone."
   - **Candy:** "The bakery?"
   - **Srinivasa:** "You'll survive."
   - [FLAG] asked_about_town = true
2. **Ask about the people living nearby.**
   - **Srinivasa:** "Some have been here years. Some moved in more recently. You'll meet them when you meet them."
   - **Candy:** "That's very informative."
   - **Srinivasa:** "I thought so."
3. **Just sit with him.**
   - No additional dialogue. Let ambience play for a few seconds.
   - Candy: *I don't feel the need to fill the silence.*

## M05 — Dinner at home

**Time:** Night  
**Location:** Dining area  
**Characters:** Srinivasa, Saraswathi

[SFX] Ceiling fan, plates, distant television from another house.

**Saraswathi:** "Take more."

**Candy:** "I've barely finished what's on my plate."

**Saraswathi:** "Then finish it first."

**Srinivasa:** "That is her compromise."

**Saraswathi:** "You can serve yourself."

**Srinivasa:** "I have. For forty years."

A few ordinary questions follow: how the journey went, whether Candy has settled into the room, whether he needs anything from town.

**Candy:** "I'll probably walk around tomorrow."

**Srinivasa:** "The provision shop is easy to find. There's a tea stall beside the junction. Don't mistake the narrow road behind it for the main road."

**Saraswathi:** "And take your phone. Not because you'll get lost. Because your mother will ask me whether you took your phone."

**Candy:** "She can ask me."

**Saraswathi:** "She will ask me."

[CHOICE]
1. **"I'll go out in the morning."**
   - **Srinivasa:** "If you wake up in the morning."
   - **Candy:** "I do wake up."
   - **Srinivasa:** "Eventually."
2. **"I'll see how I feel."**
   - **Saraswathi:** "That's fine. There's no schedule waiting for you."
3. **Ask whether anything is happening this week.**
   - **Srinivasa:** "Nothing grand. There may be a small residents' activity on Saturday. People are discussing it."
   - [FLAG] heard_about_gathering = true

**End-of-day narration:**

The house settles slowly. A tap runs somewhere in the back. A television murmurs behind a closed door.

I know this house. I think.

But knowing a place from visits is different from waking up in it every day.

[END DAY]

---

# TUESDAY — FAMILIAR STREETS, UNFAMILIAR FACES

## T01 — A morning already in progress

**Time:** Morning  
**Location:** Grandparents' house, dining area  
**Characters:** Saraswathi, Srinivasa

[BG] Morning light. The house is already awake. Saraswathi is moving between the kitchen and dining area; Srinivasa reads the newspaper.

**Saraswathi:** "You're up."

**Candy:** "Looks like it."

**Srinivasa:** "An achievement."

**Candy:** "Good morning to you too."

**Saraswathi:** "I need a few things from the shop. If you're going out, you can pick them up."

She names two ordinary items from the pantry. Keep the list short and practical.

**Candy:** "Sure."

**Saraswathi:** "I'll write it down. Don't trust your memory when you're hungry."

**Srinivasa:** "He gets that from your side."

**Saraswathi:** "Eat your breakfast."

[CHOICE]
1. **Take the shopping list.**  
   [FLAG] grocery_errand = true
2. **Offer to go even without the list.**  
   **Saraswathi:** "I'll write it anyway. I know how this works."
   [FLAG] grocery_errand = true
3. **Say you'll go later.**  
   **Saraswathi:** "All right. No rush. Just tell me before you leave."
   [FLAG] grocery_errand = deferred

## T02 — The walk to the main road

**Time:** Late morning  
**Location:** Residential lane → town-road entrance

[BG] The lane in daylight. A person sweeps a front step. A delivery rider checks an address. The shared corner has a broad tree, a bench and a noticeboard with old paper notices.

Candy passes the noticeboard.

[CHOICE]
1. **Read the noticeboard.**
   - A faded tuition notice, a local blood-donation camp poster and a handwritten note about Saturday's residents' activity.
   - Candy: *Most of it has been here long enough to fade. The handwritten note looks recent.*
   - [FLAG] noticed_noticeboard = true
2. **Keep walking.**
   - Candy: *I'll look properly another time.*

## T03 — The provision shop

**Time:** Late morning  
**Location:** Provision shop  
**Characters:** Shopkeeper, one customer optional

[BG] A modest neighbourhood shop. Shelves are practical and slightly crowded. Crates sit near the entrance. A small fan turns overhead.

**Shopkeeper:** "Yes?"

**Candy:** "I need these, please."

Candy gives the list.

The shopkeeper gathers the items, then looks up.

**Shopkeeper:** "Rao house?"

**Candy:** "Yes. My grandparents are Srinivasa and Saraswathi."

**Shopkeeper:** "Ah. Their grandson. You used to come here when you were small, no?"

**Candy:** "I think so. I don't remember the shop very well."

**Shopkeeper:** "You were more interested in the biscuit jars."

**Candy:** "That sounds believable."

**Shopkeeper:** "Your grandfather still comes on Fridays. He checks the price of everything even when he already knows it."

**Candy:** "That also sounds believable."

[CHOICE]
1. **Ask whether anything nearby has changed.**
   - **Shopkeeper:** "The road has become busier. The old bakery closed. New café opened near the pharmacy. Otherwise, same people, new paint."
   - [FLAG] asked_shopkeeper_about_town = true
2. **Ask where the tea stall is.**
   - **Shopkeeper:** "Just down the junction. You'll hear the kettle before you see the sign."
3. **Keep it brief and pay.**
   - **Shopkeeper:** "Give my regards to your grandmother."

[FLAG] visited_grocery = true  
[MEMORY] memory_shopkeeper_recognised_family

## T04 — Tea stall (optional)

**Time:** Late morning  
**Location:** Tea stall  
**Characters:** Tea-stall owner, two older regulars

[BG] A small roadside tea stall with a few stools, a kettle, steel tumblers and a newspaper folded on the counter. Not a tourist café.

[SFX] Kettle hiss, cups touching the counter, passing scooters.

Two older men are talking in Kannada. Their tone is animated but friendly.

**Regular 1:** "ಅವನು ಮತ್ತೆ ಅದೇ ಮಾತು ಶುರು ಮಾಡಿದ್ದಾನೆ."  
*(He's started on the same thing again.)*

**Regular 2:** "ನೀನು ಕೇಳೋದನ್ನೇ ನಿಲ್ಲಿಸು."  
*(Then stop listening to him.)*

They laugh. The owner notices Candy waiting.

**Tea-stall owner:** "Tea?"

**Candy:** "Yes, please."

**Tea-stall owner:** "First time here?"

**Candy:** "I've been in town before. Just haven't been around much recently."

**Tea-stall owner:** "Rao house?"

**Candy:** "Yes."

**Tea-stall owner:** "Then you'll be here again."

**Candy:** "Is that a prediction?"

**Tea-stall owner:** "No. Your grandfather comes here."

The regulars glance over.

**Regular 1:** "Srinivasa avara mane huduga?"  
*(The boy from Srinivasa's house?)*

**Regular 2:** "ಹೌದು ಅನ್ಸುತ್ತೆ."  
*(Looks like it.)*

The owner gives a small nod toward them.

**Tea-stall owner:** "They're asking if you're from Srinivasa's house."

**Candy:** "I am."

**Regular 1:** "ಚೆನ್ನಾಗಿದೆ. ಮನೆಗೆ ನಮ್ಮ ನಮಸ್ಕಾರ ಹೇಳು."  
*(Good. Give our greetings to the family.)*

**Candy:** "I will."

The tea arrives.

[CHOICE]
1. **Stay for a few minutes.**
   - The regulars drift back into their argument about a local road repair. Candy can listen without being required to join.
   - **Regular 2:** "ನಮ್ಮ ಕಾಲದಲ್ಲಿ ಈ ರಸ್ತೆ..."  
     *(In our time, this road...)*
   - **Regular 1:** "ನಿನ್ನ ಕಾಲದಲ್ಲಿ ಎಲ್ಲವೂ ಚೆನ್ನಾಗಿತ್ತು ಅಂತೆ!"  
     *(According to you, everything was better in your time!)*
   - Candy: *They seem to have had this argument before. Probably many times.*
   - [FLAG] stayed_at_tea_stall = true
2. **Thank the owner and head back.**
   - **Tea-stall owner:** "Careful crossing. People come around that bend too fast."
   - [FLAG] stayed_at_tea_stall = false

[FLAG] visited_tea_stall = true  
[MEMORY] memory_first_tea_stall

## T05 — Ananya near the gate

**Time:** Early afternoon  
**Location:** Residential lane, near Ananya's house  
**Characters:** Ananya

[BG] A warm, well-kept garden. A few children's things are visible near the veranda, but no children need to appear in this first encounter. Ananya is carrying a small parcel and checking something on her phone.

Candy approaches the gate. Ananya looks up.

[PORTRAIT: Ananya — friendly, slightly occupied]

**Ananya:** "Hi. You're Srinivasa uncle's grandson, aren't you?"

**Candy:** "Yeah. Candy."

**Ananya:** "Candy?"

**Candy:** "It's what everyone calls me."

**Ananya:** "I'm Ananya. We haven't properly met. I think I saw you once when you were much shorter."

**Candy:** "That was probably a while ago."

**Ananya:** "A few years, yes. Welcome back."

**Candy:** "Thanks."

She shifts the parcel to her other hand. Her phone lights up.

**Ananya:** "Sorry, I'm in the middle of sorting something out. Are you settling in all right?"

[CHOICE]
1. **"Still getting used to the place."**
   - **Ananya:** "That takes a day or two. The lane hasn't changed as much as the town road."
   - **Candy:** "I noticed the road."
   - **Ananya:** "Everyone notices the road. Nobody enjoys it."
2. **"Pretty well. It's nice being here."**
   - **Ananya:** "Good. Your grandparents will be happy to have you around."
3. **"I barely remember the neighbourhood."**
   - **Ananya:** "Then you'll have to look at it properly this time. It's quieter than the main road, at least."

Her phone lights again.

**Ananya:** "I should take this. I'll see you around, Candy."

**Candy:** "Sure. See you."

She gives a brief wave and goes inside. The interaction ends naturally; do not hold the player in place for a longer conversation.

[FLAG] met_ananya = true  
[MEMORY] memory_first_ananya_meeting

## T06 — Back home

**Time:** Afternoon  
**Location:** Grandparents' house, kitchen/dining area  
**Characters:** Saraswathi

**Saraswathi:** "You found the shop?"

**Candy:** "Yeah. The shopkeeper recognised the family."

**Saraswathi:** "Of course he did. Your grandfather has been going there for years."

**Candy:** "I also stopped at the tea stall."

If visited:
- **Saraswathi:** "The one near the junction?"
- **Candy:** "That's the one."
- **Saraswathi:** "They know everyone there. Your grandfather will ask whether you liked the tea."

If not visited:
- **Saraswathi:** "You can try it another day. No need to do everything at once."

If Ananya met:
- **Saraswathi:** "Did you see Ananya?"
- **Candy:** "I ran into her near the gate."
- **Saraswathi:** "She is usually busy around this time. Her work and the children keep her moving."

**Candy:** "She seemed nice."

**Saraswathi:** "She is. And she has a lot to do."

End on a domestic action rather than another exposition exchange.

**End-of-day narration:**

The lane is easier to recognise on the way back. Not familiar, exactly. Just less anonymous.

[END DAY]

---

# WEDNESDAY — THE PEOPLE BEHIND THE GATES

## W01 — A sound from outside

**Time:** Mid-morning  
**Location:** Grandparents' house, veranda  
**Characters:** Meera

[BG] The veranda opens onto the lane. A soft breeze moves the leaves. Across the road, Meera is setting a camera bag on a low garden wall and checking the light on a small plant.

Candy steps outside. Meera notices him looking.

[PORTRAIT: Meera — curious, easy smile]

**Meera:** "You're the new arrival."

**Candy:** "Am I that obvious?"

**Meera:** "Only because I haven't seen you around before. I'm Meera."

**Candy:** "Candy."

**Meera:** "That's a good name. Easy to remember."

**Candy:** "Convenient."

**Meera:** "I live there." She gestures toward her house. "I've seen your grandparents, obviously. I wasn't sure when you'd be coming."

**Candy:** "I've been here before. Just not for long."

**Meera:** "Then the place probably looks both familiar and wrong."

**Candy:** "That's a surprisingly accurate description."

She lifts her camera, checks the screen and lowers it again.

**Meera:** "The light is nice this morning. It won't last."

[CHOICE]
1. **Ask about her camera.**
   - **Candy:** "Do you work as a photographer?"
   - **Meera:** "Freelance. A bit of everything, depending on the month. Portraits, small events, product work. Sometimes I take pictures of plants because they don't reschedule."
   - **Candy:** "Reliable clients."
   - **Meera:** "Very. Terrible at paying, though."
   - [FLAG] meera_topic = photography
2. **Comment on the garden.**
   - **Candy:** "You have a lot of plants."
   - **Meera:** "I keep acquiring them. It's becoming a problem."
   - **Candy:** "You could stop buying them."
   - **Meera:** "That's a very practical suggestion. I won't be following it."
   - [FLAG] meera_topic = garden
3. **Keep it brief.**
   - **Candy:** "Well, nice meeting you."
   - **Meera:** "You too. I'll probably see you around."
   - [FLAG] meera_topic = brief

**Meera:** "I have to send a few things before I head out. See you, Candy."

She returns to her camera. The scene does not turn into an invitation or a prolonged conversation.

[FLAG] met_meera = true  
[MEMORY] memory_first_meera_meeting

## W02 — The day opens up

**Time:** Afternoon  
**Location:** Grandparents' house  
**Characters:** Srinivasa or Saraswathi, depending on availability

The player may choose one of two authored activities.

**Option A — Stay home**
[BG] A quiet room. A ceiling fan. Distant rain clouds gather but do not necessarily break.

Candy: *There isn't much to do. That doesn't mean I have to find something immediately.*

Inspect:
- **Bookshelf:** a mix of old novels, practical reference books and newspapers.
- **Garden:** a small bird hops between pots before flying away.

**Option B — Visit the café**
[BG] A modest café near the town centre. A few tables, simple menu board, daylight through the front windows.

The café owner serves a drink. No major character is forced to appear.

Candy: *It feels new without trying too hard to be impressive.*

Optional brief exchange with staff:
**Staff:** "First time here?"
**Candy:** "Recently, yes."
**Staff:** "We're still fairly new. Let us know if you need anything."

[FLAG] visited_cafe = true

## W03 — A small independent beat

**Time:** Late afternoon  
**Location:** Residential lane  
**Characters:** Meera; Ananya optional, not required

[BG] From the veranda or through a brief establishing shot, Meera leaves with her camera bag. She checks her phone at the gate and walks toward the main road. She is going somewhere for work, not waiting for Candy.

If Candy met her:
- No dialogue required. A small nod is enough if their eyes meet.

If Candy did not meet her:
- Keep the scene as background activity. The first proper conversation can be delayed without breaking continuity.

## W04 — Evening at home

**Time:** Evening  
**Location:** Dining area  
**Characters:** Grandparents

**Srinivasa:** "Found something to do today?"

[CHOICE]
1. **Mention Meera.**
   - If met_meera: **Candy:** "I met Meera across the road. She's a photographer."
   - **Saraswathi:** "Yes, she works from home sometimes. Other days she's out with that camera."
   - **Srinivasa:** "She knows the good places to get photographs. Ask her if you ever need directions to a scenic spot."
2. **Mention the café.**
   - If visited_cafe: **Candy:** "I tried the café near the centre."
   - **Srinivasa:** "The new one?"
   - **Candy:** "I think so."
   - **Srinivasa:** "Then it must be the new one."
3. **Say it was a quiet day.**
   - **Saraswathi:** "Quiet days are useful too."

**End-of-day narration:**

The neighbourhood has started to acquire voices. A gate, a kettle, a camera strap brushing against someone's sleeve. Small things, but they make the place feel occupied.

[END DAY]

---

# THURSDAY — TOWN IN MOTION

## H01 — An errand into town

**Time:** Late morning  
**Location:** Grandparents' house  
**Characters:** Srinivasa

**Srinivasa:** "I'm going toward the market. Do you want to come?"

[CHOICE]
1. **Go with him.**
   - **Candy:** "Sure. I could use a look around."
   - **Srinivasa:** "Then wear something comfortable. We'll walk a little."
   - [FLAG] market_companion = grandfather
2. **Go separately later.**
   - **Candy:** "Maybe I'll go on my own."
   - **Srinivasa:** "All right. Don't buy the entire market."
   - [FLAG] market_companion = alone
3. **Stay home.**
   - **Candy:** "Not today, I think."
   - **Srinivasa:** "Fine. I'll bring back what your grandmother asks for."
   - [FLAG] visited_market = false
   - Skip H02–H04; continue to H05 with a home-based afternoon.

## H02 — The market street

**Time:** Late morning  
**Location:** Market street  
**Characters:** Vendors, shoppers, Srinivasa optional

[BG] Produce baskets, flower strings, household goods, scooters moving slowly through the road. Keep the crowd readable and specific, not a wall of generic NPCs.

Candy: *The market is louder than the residential lane. Not chaotic, exactly. Everyone seems to know where they're going.*

If with Srinivasa:
**Srinivasa:** "Stay on this side. The autos don't always look before turning."

A vendor greets Srinivasa. Their exchange is brief and familiar. Candy is included only when natural.

**Vendor:** "Srinivasa avare, how are you?"
**Srinivasa:** "Still managing."
**Vendor:** "And the family?"
**Srinivasa:** "All well."

## H03 — Devika

**Time:** Midday  
**Location:** Outside a stationery/book shop or practical town business  
**Characters:** Devika

[BG] Devika stands near the shop entrance, putting a document folder into her bag while speaking briefly on her phone. She ends the call before noticing Candy.

[PORTRAIT: Devika — composed, attentive]

**Devika:** "Srinivasa?"

If Candy is with Srinivasa:
**Srinivasa:** "Devika. Good afternoon. This is my grandson, Candy."

If Candy is alone:
**Candy:** "Hello. I'm Candy. I live with Srinivasa and Saraswathi Rao for a while."

**Devika:** "Ah. Welcome. I'm Devika. I live a few houses down."

**Candy:** "Nice to meet you."

**Devika:** "Likewise. Are you settling in?"

[CHOICE]
1. **"I'm still learning the area."**
   - **Devika:** "That is probably the best way to do it. The town is easier to understand on foot than from a car."
2. **"It's been good so far."**
   - **Devika:** "Good. Your grandparents are well known here."
3. **Ask what she does.**
   - **Devika:** "I work in legal consulting. Mostly advice, reviews, and more paperwork than anyone should have to read."
   - **Candy:** "Sounds relaxing."
   - **Devika:** "It is not."

Her phone vibrates with a reminder.

**Devika:** "I need to get back to work. It was nice meeting you."

**Candy:** "You too."

**Devika:** "Have a good afternoon."

She leaves without a dramatic pause. If Candy tries to continue:
- **Candy:** "Before you go—"
- **Devika:** "I'm sorry, I really do have to get back. Another time, perhaps."
- End scene respectfully.

[FLAG] met_devika = true  
[MEMORY] memory_first_devika_meeting

## H04 — The return

**Time:** Early afternoon  
**Location:** Route back to the residential lane

If with Srinivasa:
**Srinivasa:** "Devika is good at what she does. Busy, though."

**Candy:** "I noticed."

**Srinivasa:** "People have their own days. Best not to take it personally."

If alone:
Candy: *The market noise fades behind me. The residential lane feels almost too quiet by comparison.*

[FLAG] visited_market = true

## H05 — A little context

**Time:** Evening  
**Location:** Grandparents' house  
**Characters:** Saraswathi

**Saraswathi:** "Did you find what you were looking for?"

If met_devika:
**Candy:** "I met Devika near the shops."
**Saraswathi:** "She's often in town for work. Very organised, that one."
**Candy:** "She seemed busy."
**Saraswathi:** "She usually is. But she's kind."

If market skipped:
**Candy:** "I didn't go in the end."
**Saraswathi:** "There's always another day."

[END DAY]

---

# FRIDAY — A LITTLE ROOM TO BREATHE

## F01 — A slow morning

**Time:** Morning  
**Location:** Grandparents' house

[BG] Overcast light. The house is quiet. A newspaper rests on the table; a few plants need watering.

**Saraswathi:** "I'm going to the back for a while. There's tea if you want."

**Candy:** "All right."

The player chooses a small activity:
1. **Sit in the reading corner.**  
   Candy: *I turn a few pages without committing to the book.*
2. **Spend time on the veranda.**  
   Candy: *The lane is quiet enough that I can hear leaves moving against one another.*
3. **Walk toward the green path.**  
   Continue to F02.

## F02 — The green path

**Time:** Late morning or late afternoon, depending on player choice  
**Location:** Green walking path  
**Characters:** Optional neighbour encounter

[BG] A tree-lined footpath near a seasonal watercourse. It should feel like a maintained local walking route, not untouched wilderness. Distant houses remain visible in places.

Candy: *The air is cooler here. The road noise is mostly gone.*

[INTERACTION]
- Look at the watercourse.
- Watch birds in the trees.
- Continue along the path.

Optional encounter selection should depend on availability and avoid guaranteeing a specific character:
- **Meera, if available:** She is taking a few photographs of the light through the trees.
  - **Meera:** "You found the quiet side of town."
  - **Candy:** "I was looking for somewhere to walk."
  - **Meera:** "Good choice. The light is better after rain."
  - [CHOICE] Ask what she's photographing / say hello and continue.
- **Ananya, if available:** She is walking briskly while taking a short break from errands.
  - **Ananya:** "Taking a break?"
  - **Candy:** "Something like that."
  - **Ananya:** "Good. I keep telling myself I should do this more often."
  - Her phone rings; she excuses herself naturally.
- **No encounter:** Let the path remain quiet. Do not spawn a character merely to fill the scene.

[FLAG] visited_green_path = true  
[MEMORY] memory_green_path

## F03 — The notice

**Time:** Late afternoon  
**Location:** Shared neighbourhood corner  
**Characters:** Optional Srinivasa

[BG] The tree, bench and noticeboard. The newer handwritten note is clearer now.

The notice announces a Saturday morning clean-up and planting activity at the shared green edge and nearby public space, followed by tea. It is organised by residents, not a formal civic campaign.

If Candy reads the notice for the first time:
- Candy: *A few names are written at the bottom. The handwriting changes halfway through.*
- [FLAG] noticed_noticeboard = true

If he already read it:
- Candy: *The paper is still pinned crookedly. Someone has added a time beside the heading.*

Optional line from Srinivasa if present:
**Srinivasa:** "A few of us are going tomorrow. Nothing complicated. Clear the path a little, put in a few plants, have tea."

**Candy:** "Do you need help?"

**Srinivasa:** "Only if you want to. Nobody is keeping attendance."

[CHOICE]
1. **"I'll come along."**
   - **Srinivasa:** "Good. Wear something you don't mind getting dirty."
   - [FLAG] saturday_intent = join
2. **"I'll see how I feel."**
   - **Srinivasa:** "Fair enough."
   - [FLAG] saturday_intent = undecided
3. **"I might sit this one out."**
   - **Srinivasa:** "That's all right. There'll be other things."
   - [FLAG] saturday_intent = skip

## F04 — Evening preparation

**Time:** Night  
**Location:** Kitchen / dining area  
**Characters:** Saraswathi

If joining:
**Saraswathi:** "Your grandfather says you might help tomorrow."
**Candy:** "I said I'd come."
**Saraswathi:** "Then I'll put an old towel aside. Don't use the good one."

If undecided:
**Saraswathi:** "If you go, have breakfast first. If you don't, your breakfast will still be here."

If skipping:
**Saraswathi:** "No problem. You can have a quiet morning."

**End-of-day narration:**

Tomorrow has a plan attached to it. A small one. For once, I don't mind that.

[END DAY]

---

# SATURDAY — THE NEIGHBOURHOOD GATHERS

## S01 — Morning at the shared corner

**Time:** Morning  
**Location:** Shared corner and green edge  
**Characters:** Srinivasa, Saraswathi optional, Ananya, Meera, Devika, residents

[BG] Morning light. A few residents have arrived with gloves, small tools, water cans and young plants. The event is modest and practical. Nobody is wearing matching uniforms.

If saturday_intent = skip:
- Candy may still choose to join after seeing the activity, or remain at home. The event must not become mandatory.
- If he stays home, play S05 from a shorter home scene and continue to Sunday.

If joining:
**Srinivasa:** "There you are. I thought you might sleep through it."

**Candy:** "It's not that early."

**Srinivasa:** "For some people, it is."

Saraswathi hands over an old towel or a pair of gloves.

**Saraswathi:** "Use these. And drink water."

**Candy:** "I will."

**Saraswathi:** "You say that now."

Ananya is helping organise a small pile of supplies. Meera is photographing the activity for the residents' group. Devika is checking a list with another resident.

The three neighbours greet each other naturally before turning to Candy.

**Ananya:** "You made it."

**Meera:** "Good. We need another pair of hands."

**Devika:** "Only if he wants to help. We have enough people to manage."

**Candy:** "I can help."

## S02 — Choose a task

[CHOICE]
1. **Help clear the walking path.**
   - A resident shows Candy where fallen branches and leaves need moving.
   - **Resident:** "Just move these to the side. We'll handle the heavier things."
   - [FLAG] gathering_contribution = path
2. **Help with the plants.**
   - Ananya is arranging small plants near the edge.
   - **Ananya:** "Could you hold that one steady while I fill the soil?"
   - **Candy:** "Like this?"
   - **Ananya:** "Exactly. Don't pack it too tightly."
   - [FLAG] gathering_contribution = planting
3. **Help carry water and supplies.**
   - Meera hands Candy an empty watering can.
   - **Meera:** "Water station. Very glamorous."
   - **Candy:** "I was hoping for something with a title."
   - **Meera:** "Chief Water Officer."
   - [FLAG] gathering_contribution = supplies
4. **Observe first, then decide.**
   - Candy watches the residents coordinate for a short while.
   - Devika notices.
   - **Devika:** "You can join whenever you're ready. No one is timing you."
   - Player can then choose one of the three tasks.

[FLAG] helped_at_gathering = true

## S03 — The neighbours together

**Time:** Mid-morning  
**Location:** Same  
**Characters:** Ananya, Meera, Devika, Srinivasa, residents

This scene should show that the neighbours already know one another. Candy is present but not the centre of the conversation.

**Meera:** "I have a photograph from last year where the noticeboard is completely hidden behind that plant."

**Ananya:** "That plant was not there last year."

**Meera:** "Exactly. It grew with ambition."

**Devika:** "Unlike the noticeboard, which has not moved in twenty years."

**Srinivasa:** "It doesn't need to move."

**Meera:** "That's what the noticeboard says."

A shared laugh. Ananya checks the time.

**Ananya:** "I can stay another half-hour. I have to get back after that."

**Devika:** "I have a call at eleven."

**Meera:** "I told my client I'd send the photographs by noon. Which was optimistic of me."

**Ananya:** "You always say that."

**Meera:** "And one day I'll be right."

The exchange establishes familiarity, schedules and individual obligations.

Optional short Candy exchange based on contribution:
- **Path:** **Devika:** "That section is much clearer now. Thank you."
- **Planting:** **Ananya:** "There. That one should settle in nicely."
- **Supplies:** **Meera:** "Chief Water Officer. A successful first assignment."

## S04 — Tea after the work

**Time:** Late morning  
**Location:** Shared corner  
**Characters:** Residents, core neighbours

Tea and simple snacks are set out. People sit or stand in small groups. Do not force every character into one long conversation.

[CHOICE]
1. **Sit near Srinivasa.**
   - **Srinivasa:** "Not bad for a morning's work."
   - **Candy:** "You make it sound like we built a bridge."
   - **Srinivasa:** "Give us time."
2. **Join Meera's conversation.**
   - **Meera:** "I got a few good pictures. Mostly people pretending they weren't being photographed."
   - **Candy:** "Did it work?"
   - **Meera:** "No. But they looked natural while pretending."
3. **Talk briefly with Devika.**
   - **Devika:** "You seem to have survived your first neighbourhood assignment."
   - **Candy:** "Barely."
   - **Devika:** "You'll recover."
4. **Speak with Ananya.**
   - **Ananya:** "Thanks for helping. It makes these things easier when more people turn up."
   - **Candy:** "It was a small job."
   - **Ananya:** "Small jobs are usually the ones that get left for someone else."

Keep the conversation short and grounded. If a character needs to leave, let her leave.

## S05 — After the gathering

**Time:** Afternoon  
**Location:** Grandparents' house  
**Characters:** Grandparents

If Candy helped:
**Saraswathi:** "Your grandfather says you were useful."

**Candy:** "He said that?"

**Srinivasa:** "Don't make it a habit."

**Saraswathi:** "He means thank you."

**Srinivasa:** "I can say it myself."

If Candy did not attend:
**Saraswathi:** "They finished the work this morning. Your grandfather came back with a list of things he thinks should be done next."

**Candy:** "That sounds like him."

**Srinivasa:** "It was a good morning."

[CALLBACK] If helped_at_gathering:
- The grandparents refer to the chosen task rather than generic praise.

**End-of-day narration:**

By afternoon, the lane looks much the same. A little tidier at the edge. A few new plants. People have gone back to their own plans.

But now I can put some voices to the houses.

[END DAY]

---

# SUNDAY — A PLACE BEGINS TO FEEL FAMILIAR

## U01 — Sunday morning

**Time:** Morning  
**Location:** Grandparents' house  
**Characters:** Srinivasa, Saraswathi

[BG] Soft Sunday morning. Breakfast is unhurried.

**Srinivasa:** "I was thinking of going toward the lake later."

**Saraswathi:** "If the weather stays like this."

**Srinivasa:** "It will."

**Saraswathi:** "You said that yesterday."

**Srinivasa:** "Yesterday was different."

He looks toward Candy.

**Srinivasa:** "Would you like to come?"

[CHOICE]
1. **Go with the grandparents.**
   - [FLAG] sunday_outing = family
2. **Ask if you can go on your own.**
   - **Srinivasa:** "You can. It's not difficult to find, but take the route I show you."
   - [FLAG] sunday_outing = solo
3. **Stay home today.**
   - **Saraswathi:** "That's fine. We'll be back before lunch."
   - [FLAG] sunday_outing = home

A neighbour invitation is not required for the outing. Do not manufacture one merely to create a relationship scene.

## U02 — The lake or riverside

**Time:** Late morning  
**Location:** Lake / riverside path  
**Characters:** Grandparents if selected; otherwise background visitors

[BG] A calm public walking area with water, trees and a few local visitors. The location is beyond the neighbourhood and requires a deliberate trip. It should not feel like an isolated resort.

If with grandparents:
**Saraswathi:** "We used to come here more often."

**Candy:** "I remember coming once."

**Srinivasa:** "You were more interested in the snacks."

**Candy:** "That could still be true."

**Saraswathi:** "At least he's honest."

If solo:
Candy: *The route is easier than I expected. The town opens up a little once the houses give way to trees and water.*

[CHOICE]
1. **Walk along the water.**
2. **Sit for a while and watch the people.**
3. **Take a photograph.**

Each option changes a small memory description, not a relationship score.

[FLAG] visited_lakeside = true if outing taken  
[MEMORY] memory_sunday_outing

## U03 — A familiar return

**Time:** Afternoon  
**Location:** Residential lane

[BG] The same lane from Monday, now with small visual callbacks: the plants from Saturday, the noticeboard, the shop route in the distance.

If met_ananya:
- Ananya is briefly visible at her gate, occupied with family or work. A greeting is enough; do not force a conversation.
If met_meera:
- A camera strap or a few prints are visible near Meera's veranda; she may or may not be present.
If met_devika:
- Devika's car or scooter is absent/present according to the scene schedule; do not imply she is waiting.

Candy: *A week ago, these houses were just houses. Now I know a few names, a few routines, and which corner has the tea stall.*

## U04 — The week in conversation

**Time:** Evening  
**Location:** Dining area  
**Characters:** Srinivasa, Saraswathi

**Saraswathi:** "So. How was your first week?"

[CHOICE]
1. **"Quiet, in a good way."**
   - **Saraswathi:** "Good. You don't have to fill every day."
2. **"I got to know a few people."**
   - **Srinivasa:** "That's how it happens. One conversation at a time."
3. **"I still have a lot to explore."**
   - **Saraswathi:** "Then you'll have something to do next week."
4. **"I liked spending time here."**
   - **Srinivasa:** "Good. The house is not going anywhere."

[CALLBACKS]
- If visited_tea_stall: Saraswathi asks whether the tea was any good.
- If met_meera: Srinivasa mentions seeing Meera leave with her camera.
- If met_devika: Saraswathi asks whether Devika was as busy as usual.
- If helped_at_gathering: Srinivasa makes one dry reference to the morning's work.
- If inspected_family_photo: Saraswathi mentions that the photograph was taken at a family gathering years ago, only if Candy asks.

Keep callbacks to one or two per playthrough. Do not turn dinner into a checklist of everything the player did.

**Saraswathi:** "You can take your time here."

**Candy:** "I know."

A comfortable pause.

## U05 — Closing image

**Time:** Dusk  
**Location:** Front veranda / residential lane

[BG] Dusk settles over the lane. The shared tree is dark against the last light. A scooter passes and disappears around the bend. Someone closes a gate. The new plants from Saturday are small and almost easy to miss.

Candy: *Nothing extraordinary happened this week.*

*I arrived. I found the shop. I met a few people. I learned which sounds belong to this house and which come from the street.*

*It doesn't feel like a place I know completely.*

*But it doesn't feel like a place I'm only visiting anymore.*

[END CHAPTER 1]

**Next-chapter hook — choose one based on future chapter direction, not a random cliffhanger:**
- A message from family asking how the stay is going.
- A practical request from a neighbour that creates a new reason to visit a location.
- A town event appearing on the calendar.
- Candy deciding to explore a different part of town.

No urgent mystery, emergency or forced romance is required.

---

# Continuity and branch handling

## Character availability

| Character | Typical availability in this chapter | Avoid |
|---|---|---|
| Srinivasa | Morning, veranda/evening, errands, Saturday activity | Having him escort Candy everywhere |
| Saraswathi | Morning household routine, errands, afternoon/evening | Turning every scene into food or instructions |
| Ananya | Short windows around home/work/family tasks; Saturday activity | Treating every sighting as a long private conversation |
| Meera | Variable; camera/editing/work activity, occasional free windows | Making her permanently available or instantly intimate |
| Devika | Work-dependent; short town encounter, Saturday activity | Making her cold, rude or available on demand |

## Missed-scene rules

- Missing the tea stall does not prevent Candy from learning its location later.
- Missing Ananya on Tuesday delays the first conversation; a later natural introduction can occur, but do not replay the same scene word-for-word.
- Meera's first encounter can happen Wednesday or be delayed to another appropriate daytime moment.
- Devika's market encounter is optional if the market is skipped. She can still be introduced at the Saturday gathering with a shorter introduction.
- Missing the green path removes only that optional encounter and its memory.
- Skipping Saturday does not cause social punishment. Candy can hear about the activity afterward.
- Sunday outing is optional; the chapter closes either way.

## Relationship guidance

Do not assign numerical increases to every line. Suggested effects, only when implemented:
- A considerate response to a character's time can support respect.
- Remembering a detail in a later conversation can support familiarity.
- Helping at the gathering can create a shared memory with residents who witnessed it.
- A brief friendly exchange should not create an affection or chemistry spike.
- Declining an activity politely should not reduce trust or affection.

## Kannada review notes

The Kannada lines are intentionally short and context-supported. Before recording or final implementation, have a fluent Kannada speaker review spelling, register and naturalness. Keep the English context line or reaction so players who do not know Kannada can follow the emotional meaning.

## Production checklist

- [ ] Review the full script for voice and pacing.
- [ ] Confirm Saturday event and lake/riverside setting.
- [ ] Confirm exact town layout and walking distances before background production.
- [ ] Add names and small identities for recurring shop/tea-stall residents only when needed.
- [ ] Review Kannada with a fluent speaker.
- [ ] Convert scenes to structured game data only after script approval.
- [ ] Test all optional-scene and missed-scene paths.
- [ ] Ensure no branch requires a relationship score to continue the chapter.
