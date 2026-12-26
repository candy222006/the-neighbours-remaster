# Chapter 1 — Full Scene Script (First Pass)

**Project:** THE NEIGHBOURS REMASTER  
**Status:** Draft for review; not locked canon  
**Scope:** Monday–Sunday, first week at the grandparents' home  
**Perspective:** First-person Candy POV  
**Language:** English-led, with frequent, natural Kannada-English code-switching throughout the chapter. Kannada should be heard regularly in family talk, neighbour banter, greetings, teasing, everyday instructions and local conversations—not confined to the tea stall.  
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

**Saraswathi:** "ಅವನ ಮಾತು ಕೇಳಬೇಡ. ಬಾ, ಒಳಗೆ ಬಾ. ತುಂಬಾ ಸುಸ್ತಾಗಿರಬೇಕು." (Don't listen to him. Come in. You must be tired.)

**Candy:** "ನಿಮ್ಮನ್ನಿಬ್ಬರನ್ನೂ ನೋಡಿ ಖುಷಿಯಾಯ್ತು. It's good to see you both."

**Srinivasa:** "ಆಯ್ತು, ಹಾಗಾದರೆ ಪ್ರಯಾಣ ಹೇಗಿತ್ತು ಹೇಳು. ಒಳ್ಳೆಯದಾ, ಕೆಟ್ಟದಾ? ನಿನ್ನ ಅಜ್ಜಿ ಈಗಾಗಲೇ ಕೆಟ್ಟದ್ದೇ ಅಂತ ತೀರ್ಮಾನ ಮಾಡಿದ್ದಾಳೆ." (So, tell us how the journey was. Good or bad? Your grandmother has already decided it was bad.)

**Saraswathi:** "ಅಯ್ಯೋ, ಹತ್ತು ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಕಾರಿನಿಂದ ಫೋನ್ ಬಂದಿದೆಯಾ ಅಂತ ಕೇಳ್ತಿದ್ರಲ್ಲ!" (You kept asking every ten minutes whether the car had called!)

**Srinivasa:** "ಎರಡು ಸಲ ಕೇಳಿದೆ ಅಷ್ಟೇ." (I only asked twice.)

**Saraswathi:** "ಆರು ಸಲಕ್ಕಿಂತ ಕಡಿಮೆ ಇಲ್ಲ." (At least six times.)

A small, familiar argument. Neither of them seems particularly interested in winning it.

[CHOICE]
1. **"I missed this place."**  
   **Saraswathi:** "ಹಾಗಾದರೆ ಈ ವಾರವೆಲ್ಲಾ ಕೋಣೆಯಲ್ಲೇ ಕೂತಿರೋಕೆ ಬಿಡಲ್ಲ. ಸ್ವಲ್ಪ ಹೊರಗೆ ಹೋಗಿ ಬಾ." (Then we won't let you sit in your room all week. Go out a little.)  
   **Srinivasa:** "Let him put his bag down first."  
   [FLAG] arrival_style = affectionate
2. **"The drive wasn't too bad."**  
   **Srinivasa:** "ಒಳ್ಳೆಯದು. ರಸ್ತೆ ಸ್ವಲ್ಪ ಚೆನ್ನಾಗಿದೆ. ಆದರೆ ಡ್ರೈವರ್‌ಗಳು ಮಾತ್ರ ಇನ್ನೂ ಹಾಗೆಯೇ ಇದ್ದಾರೆ." (The road has improved a little. The drivers haven't.)  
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

**Saraswathi:** "ಹಾಸಿಗೆಗೆ ಹೊಸ ಬೆಡ್‌ಶೀಟ್ ಹಾಕಿದ್ದೀನಿ. ಕಪಾಟಿನಲ್ಲಿ ಕಂಬಳಿ ಬಿಟ್ಟರೆ ಬೇರೆ ಏನೂ ಇಲ್ಲ." (I've put fresh sheets on the bed. The cupboard is empty except for blankets.)

**Candy:** "You didn't have to do all that."

**Saraswathi:** "ಗೊತ್ತು ಕಣೋ. ನನಗೆ ಮಾಡಬೇಕು ಅನಿಸ್ತು, ಅಷ್ಟೇ." (I know. I wanted to, that's all.)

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

**Srinivasa:** "ಬಾ, ಇಲ್ಲಿ ಕೂತ್ಕೋ. ಹೊರಗೆ ಬೆಳಕು ಚೆನ್ನಾಗಿದೆ." (Come, sit here. The light is nice outside.)

**Candy:** "You still sit here every evening?"

**Srinivasa:** "Most evenings. Unless it rains sideways."

He gestures toward the lane.

**Srinivasa:** "That corner used to be a little less overgrown. The tree has taken over the place."

**Candy:** "ಆ ಮರ ನೆನಪಿದೆ ನನಗೆ." (I remember that tree.)

**Srinivasa:** "You remember climbing the low wall and getting scolded. The tree was already here."

**Candy:** "That sounds like me."

**Srinivasa:** "It was."

A comfortable pause. A gate clicks shut farther down the road.

**Srinivasa:** "The shop is still at the main road. The old one. You can walk there easily."

**Candy:** "I might have a look around tomorrow."

**Srinivasa:** "ಸರಿ. ಒಂದೇ ಮಧ್ಯಾಹ್ನದಲ್ಲಿ ಇಡೀ ಊರು ಕಲಿತುಬಿಡಬೇಕು ಅಂತ ಹೊರಡಬೇಡ." (Don't set out thinking you'll learn the whole town in one afternoon.)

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

**Saraswathi:** "ಇನ್ನೂ ಸ್ವಲ್ಪ ಹಾಕಲಾ? ತಗೋ, ತಗೋ." (Shall I serve you a little more? Go on.)

**Candy:** "ಅಯ್ಯೋ, ತಟ್ಟೆಯಲ್ಲಿರೋದೇ ಇನ್ನೂ ಮುಗಿದಿಲ್ಲ." (I haven't even finished what's on my plate.)

**Saraswathi:** "Then finish it first."

**Srinivasa:** "ಅವಳ ಜೊತೆ ಮಾತಾಡಿ ಗೆಲ್ಲೋಕೆ ಆಗಲ್ಲ." (You can't win an argument with her.)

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

**Saraswathi:** "ಎದ್ದೆಯಾ? ಬಾ, ತಿಂಡಿ ತಿನ್ನು." (You're up? Come, have breakfast.)

**Candy:** "Looks like it."

**Srinivasa:** "ಇವತ್ತು ಸೂರ್ಯ ಪಶ್ಚಿಮದಲ್ಲಿ ಉದಯಿಸಿದ್ದಾನೇನೋ." (Looks like the sun rose in the west today.)

**Candy:** "Good morning to you too."

**Saraswathi:** "I need a few things from the shop. If you're going out, you can pick them up."

She names two ordinary items from the pantry. Keep the list short and practical.

**Candy:** "Sure."

**Saraswathi:** "ಬರೆದು ಕೊಡ್ತೀನಿ. ಹಸಿವಾದಾಗ ನಿನ್ನ ನೆನಪಿನ ಮೇಲೆ ನಂಬಿಕೆ ಇಡೋಕೆ ಆಗಲ್ಲ." (I'll write it down. Can't trust your memory when you're hungry.)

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

**Shopkeeper:** "ಓಹೋ, ಅವರ ಮೊಮ್ಮಗನಾ? ಚಿಕ್ಕವನಿದ್ದಾಗ ಇಲ್ಲಿ ಬರ್ತಿದ್ದೆ ಅಲ್ವಾ?" (Oh, their grandson? You used to come here when you were little, right?)

**Candy:** "I think so. I don't remember the shop very well."

**Shopkeeper:** "ಆಗ ಬಿಸ್ಕತ್ ಡಬ್ಬಿಗಳೇ ನಿನ್ನ ಕಣ್ಣಿಗೆ ಬೀಳ್ತಿದ್ದವು!" (Back then, you only had eyes for the biscuit jars!)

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

**Tea-stall owner:** "ಚಹಾ ಬೇಕಾ? ಸಕ್ಕರೆ ಕಡಿಮೆಯಾ, ಜಾಸ್ತಿಯಾ?" (Tea? Less sugar or more?)

**Candy:** "ಹೌದು, ಒಂದು ಚಹಾ ಕೊಡಿ. ಸಕ್ಕರೆ ಸ್ವಲ್ಪ ಕಡಿಮೆ." (Yes, one tea please. A little less sugar.)

**Tea-stall owner:** "First time here?"

**Candy:** "I've been in town before. Just haven't been around much recently."

**Tea-stall owner:** "ರಾವ್ ಅವರ ಮನೆಯವರಾ?" (Are you from the Rao household?)

**Candy:** "Yes."

**Tea-stall owner:** "Then you'll be here again."

**Candy:** "Is that a prediction?"

**Tea-stall owner:** "No. Your grandfather comes here."

The regulars glance over.

**Regular 1:** "ಶ್ರೀನಿವಾಸರ ಮನೆಯ ಹುಡುಗನಾ?" (The boy from Srinivasa's house?)

**Regular 2:** "ಹೌದು, ಹಾಗೇ ಕಾಣ್ತಾನೆ." (Yes, looks like him.)

The owner gives a small nod toward them.

**Tea-stall owner:** "They're asking if you're from Srinivasa's house."

**Candy:** "ಹೌದು, ಅವರ ಮೊಮ್ಮಗ ನಾನು." (Yes, I'm their grandson.)

**Regular 1:** "ಅದ್ಭುತ. ಮನೆಗೆ ನಮ್ಮ ನಮಸ್ಕಾರ ಹೇಳಪ್ಪ." (Good. Give our regards to the family.)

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
   - **Tea-stall owner:** "ರಸ್ತೆ ದಾಟುವಾಗ ಹುಷಾರು. ಆ ತಿರುವಿನಲ್ಲಿ ಗಾಡಿಗಳು ಜೋರಾಗಿ ಬರ್ತವೆ." (Be careful crossing. Vehicles come fast around that bend.)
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

**Ananya:** "ಹಾಯ್! ನೀನು ಶ್ರೀನಿವಾಸ ಅಂಕಲ್ ಅವರ ಮೊಮ್ಮಗ ಅಲ್ವಾ?" (Hi! You're Srinivasa uncle's grandson, right?)

**Candy:** "Yeah. Candy."

**Ananya:** "Candy?"

**Candy:** "It's what everyone calls me."

**Ananya:** "ನಾನು ಅನನ್ಯ. ಸರಿಯಾಗಿ ಪರಿಚಯ ಆಗಿರಲಿಲ್ಲ. ಹಿಂದೆ ಒಮ್ಮೆ ನೋಡಿದ ನೆನಪು—ಆಗ ನೀನು ತುಂಬಾ ಚಿಕ್ಕವನಿದ್ದೆ." (I'm Ananya. We haven't properly met. I think I saw you once when you were much younger.)

**Candy:** "That was probably a while ago."

**Ananya:** "A few years, yes. Welcome back."

**Candy:** "Thanks."

She shifts the parcel to her other hand. Her phone lights up.

**Ananya:** "ಸಾರಿ, ಸ್ವಲ್ಪ ಕೆಲಸದಲ್ಲಿ ಇದ್ದೀನಿ. ನೀನು ಆರಾಮಾಗಿ ಹೊಂದಿಕೊಳ್ಳುತ್ತಿದ್ದೀಯಾ?" (Sorry, I'm in the middle of something. Are you settling in all right?)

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

**Ananya:** "ಈ ಫೋನ್ ತಗೊಳ್ಳಬೇಕು. ಮತ್ತೆ ಸಿಗೋಣ, Candy. ಚೆನ್ನಾಗಿರು." (I should take this call. See you around, Candy. Take care.)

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

**Meera:** "ಓಹ್, ಹೊಸಬರು ಬಂದಿದ್ದಾರಲ್ಲ! ನೀನೇನಾ?" (Oh, we have a newcomer! Is that you?)

**Candy:** "Am I that obvious?"

**Meera:** "Only because I haven't seen you around before. I'm Meera."

**Candy:** "Candy."

**Meera:** "ಚೆನ್ನಾಗಿದೆ ಹೆಸರು. ನೆನಪಿಟ್ಟುಕೊಳ್ಳೋಕೆ ಸುಲಭ." (Nice name. Easy to remember.)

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
   - **Meera:** "ಗಿಡಗಳನ್ನ ತಗೊಳ್ತಾನೇ ಇದ್ದೀನಿ. ಈಗ ಸ್ವಲ್ಪ ಜಾಸ್ತಿಯೇ ಆಗಿದೆ ಅನ್ಸುತ್ತೆ." (I keep buying plants. I think it's getting a bit much.)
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

**Devika:** "ಓಹ್, ಸ್ವಾಗತ. ನಾನು ದೇವಿಕಾ. ಇಲ್ಲೇ ನಾಲ್ಕು ಮನೆ ಮುಂದೆ ಇರುತ್ತೇನೆ." (Oh, welcome. I'm Devika. I live a few houses down.)

**Candy:** "Nice to meet you."

**Devika:** "Likewise. Are you settling in?"

[CHOICE]
1. **"I'm still learning the area."**
   - **Devika:** "That is probably the best way to do it. The town is easier to understand on foot than from a car."
2. **"It's been good so far."**
   - **Devika:** "Good. Your grandparents are well known here."
3. **Ask what she does.**
   - **Devika:** "ನಾನು legal consulting ಮಾಡುತ್ತೇನೆ. ಸಲಹೆ, ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳ review—ಓದೋಕೆ ಯಾರಿಗೂ ಆಸೆ ಬರದಷ್ಟು paperwork ಇರುತ್ತೆ." (I work in legal consulting: advice, document reviews, and too much paperwork.)
   - **Candy:** "Sounds relaxing."
   - **Devika:** "It is not."

Her phone vibrates with a reminder.

**Devika:** "ನಾನು ಈಗ ಕೆಲಸಕ್ಕೆ ಹಿಂತಿರುಗಬೇಕು. ಪರಿಚಯವಾಗಿ ಸಂತೋಷವಾಯಿತು. ಮತ್ತೆ ಸಿಗೋಣ." (I need to get back to work. It was nice meeting you. See you again.)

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

**Saraswathi:** "ನಾನು ಹಿಂದುಗಡೆ ಸ್ವಲ್ಪ ಕೆಲಸ ನೋಡ್ಕೊಂಡು ಬರ್ತೀನಿ. ಚಹಾ ಬೇಕಿದ್ರೆ ಇದೆ, ಹಾಕಿಕೋ." (I'll be at the back for a bit. Tea is there if you want some; help yourself.)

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
  - **Meera:** "ಊರಿನ ಶಾಂತವಾದ ಜಾಗ ಹುಡುಕಿಕೊಂಡು ಬಂದಿದ್ದೀಯಾ ಅನ್ಸುತ್ತೆ." (Looks like you've found the quiet side of town.)
  - **Candy:** "I was looking for somewhere to walk."
  - **Meera:** "Good choice. The light is better after rain."
  - [CHOICE] Ask what she's photographing / say hello and continue.
- **Ananya, if available:** She is walking briskly while taking a short break from errands.
  - **Ananya:** "ಸ್ವಲ್ಪ ವಿರಾಮ ತಗೊಳ್ತಿದ್ದೀಯಾ?" (Taking a little break?)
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
**Srinivasa:** "ನಾಳೆ ಒಂದಷ್ಟು ಜನ ಹೋಗ್ತೀವಿ. ದೊಡ್ಡದೇನಿಲ್ಲ—ದಾರಿಯಲ್ಲಿರೋ ಕಸ, ಒಣ ಎಲೆ ಸ್ವಲ್ಪ ತೆಗೆಯೋದು, ಒಂದೆರಡು ಗಿಡ ನೆಡೋದು. ಆಮೇಲೆ ಚಹಾ ಕುಡಿದು ಬರೋದು." (A few of us are going tomorrow. Nothing big: clear some litter and leaves, plant a few things, then have tea.)

**Candy:** "Do you need help?"

**Srinivasa:** "Only if you want to. Nobody is keeping attendance."

[CHOICE]
1. **"I'll come along."**
   - **Srinivasa:** "ಒಳ್ಳೆಯದು. ಮಣ್ಣು ತಾಗಿದ್ರೂ ಪರವಾಗಿಲ್ಲ ಅನ್ನೋ ಬಟ್ಟೆ ಹಾಕ್ಕೊಂಡು ಬಾ." (Good. Wear something you don't mind getting dirty.)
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

**Saraswathi:** "ಇದನ್ನ ಹಾಕ್ಕೋ. ನೀರು ಕುಡಿಯೋದನ್ನ ಮರೀಬೇಡ, ಆಯ್ತಾ?" (Use these. Don't forget to drink water, all right?)

**Candy:** "I will."

**Saraswathi:** "You say that now."

Ananya is helping organise a small pile of supplies. Meera is photographing the activity for the residents' group. Devika is checking a list with another resident.

The three neighbours greet each other naturally before turning to Candy.

**Ananya:** "ಬಂದೇ ಬಿಟ್ಟೆಯಲ್ಲ!" (You made it!)

**Meera:** "ಚೆನ್ನಾಯ್ತು. ಇನ್ನೊಂದು ಜೊತೆ ಕೈಗಳು ಸಿಕ್ಕಿದವು." (Good. One more pair of hands.)

**Devika:** "ಅವನಿಗೆ ಇಷ್ಟ ಇದ್ದರೆ ಮಾತ್ರ. ಈಗಿರುವವರಿಂದಲೂ ಕೆಲಸ ಆಗುತ್ತದೆ." (Only if he wants to. We have enough people.)

**Candy:** "I can help."

## S02 — Choose a task

[CHOICE]
1. **Help clear the walking path.**
   - A resident shows Candy where fallen branches and leaves need moving.
   - **Resident:** "Just move these to the side. We'll handle the heavier things."
   - [FLAG] gathering_contribution = path
2. **Help with the plants.**
   - Ananya is arranging small plants near the edge.
   - **Ananya:** "ಈ ಗಿಡ ಸ್ವಲ್ಪ ಹಿಡಿದುಕೊಳ್ತೀಯಾ? ನಾನು ಮಣ್ಣು ಹಾಕ್ತೀನಿ." (Could you hold this plant while I add the soil?)
   - **Candy:** "Like this?"
   - **Ananya:** "ಹೌದು, ಹಾಗೇ. ಮಣ್ಣನ್ನ ತುಂಬಾ ಒತ್ತಬೇಡ." (Yes, just like that. Don't press the soil too hard.)
   - [FLAG] gathering_contribution = planting
3. **Help carry water and supplies.**
   - Meera hands Candy an empty watering can.
   - **Meera:** "ನಿನಗೆ ಇವತ್ತಿನ ಕೆಲಸ ನೀರು ಹಂಚೋದು. ತುಂಬಾ ದೊಡ್ಡ ಹುದ್ದೆ ಅಲ್ವಾ!" (Your job today is handing out water. Very prestigious, isn't it?)
   - **Candy:** "I was hoping for something with a title."
   - **Meera:** "Chief Water Officer."
   - [FLAG] gathering_contribution = supplies
4. **Observe first, then decide.**
   - Candy watches the residents coordinate for a short while.
   - Devika notices.
   - **Devika:** "ನಿನಗೆ ಅನುಕೂಲವಾದಾಗ ಸೇರಿಕೋ. ಯಾರೂ ಸಮಯ ನೋಡ್ತಾ ಇಲ್ಲ." (Join whenever you're comfortable. Nobody is timing you.)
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
   - **Srinivasa:** "ಬೆಳಿಗ್ಗೆ ಮಾಡಿದ ಕೆಲಸಕ್ಕೆ ಚೆನ್ನಾಗಿದೆ." (Not bad for a morning's work.)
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
   - **Ananya:** "ಸಹಾಯ ಮಾಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದ. ಹೆಚ್ಚು ಜನ ಬಂದರೆ ಇಂಥ ಕೆಲಸ ಸ್ವಲ್ಪ ಸುಲಭ ಆಗುತ್ತೆ." (Thanks for helping. These things are easier when more people show up.)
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

**Saraswathi:** "ಹಾಗಾದರೆ, ಮೊದಲ ವಾರ ಹೇಗಿತ್ತು? ಊರು ಸ್ವಲ್ಪ ಪರಿಚಯ ಆಯ್ತಾ?" (So, how was your first week? Getting to know the town?)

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

**Saraswathi:** "ಇಲ್ಲಿ ಆರಾಮಾಗಿ ಇರು. ಏನೂ ಆತುರ ಇಲ್ಲ." (Take it easy here. There's no hurry.)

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

## Kannada dialogue standard — important production rule

Kannada is a regular part of the spoken world, not a rare garnish. The target is frequent, natural Kannada-English code-switching across the entire chapter:

- Grandparents and family should naturally mix Kannada into ordinary conversation, affectionate instructions, teasing, mild complaints and household talk.
- Neighbours should use Kannada phrases and short clauses where they would plausibly do so, while retaining their distinct voices. Ananya's warmth, Meera's playful spontaneity and Devika's measured precision should remain recognisable.
- Candy should also use Kannada naturally when replying to locals and family. Do not make him speak unnaturally formal textbook Kannada or force Kannada into every sentence.
- Shopkeepers, vendors, tea-stall regulars and residents can use more Kannada than the central cast, especially among people who already know one another.
- Use Kannada in greetings, reactions, fillers and everyday expressions (for example: ಅಯ್ಯೋ, ಹೌದಾ, ಸರಿ, ಪರವಾಗಿಲ್ಲ, ಸ್ವಲ್ಪ, ಬಾ, ನೋಡೋಣ, ಏನಪ್ಪಾ, ಆಯ್ತಾ?) as well as complete short sentences.
- Avoid the opposite mistake: do not turn every character into the same voice or make every line bilingual. Code-switching should reflect relationship, age, context and comfort.
- English remains the main reading language. For less obvious Kannada lines, convey meaning through the reply, action or occasional concise parenthetical gloss. Do not translate every familiar phrase; let the player absorb recurring expressions.
- Keep Kannada script in the authored source. Do not replace it with romanised Kannada.
- Have a fluent Kannada speaker review spelling, colloquial register, dialect fit and naturalness before voice recording or final release. These lines are a stronger direction pass, not a claim that every expression is final.

**Frequency target:** In ordinary family/local conversations, Kannada should appear in most exchanges, often as a phrase or clause within an English sentence. Across a full chapter, the player should hear Kannada repeatedly on every day, not only at the tea stall or community event.

## Production checklist

- [ ] Review the full script for voice and pacing.
- [ ] Confirm Saturday event and lake/riverside setting.
- [ ] Confirm exact town layout and walking distances before background production.
- [ ] Add names and small identities for recurring shop/tea-stall residents only when needed.
- [ ] Review Kannada with a fluent speaker.
- [ ] Convert scenes to structured game data only after script approval.
- [ ] Test all optional-scene and missed-scene paths.
- [ ] Ensure no branch requires a relationship score to continue the chapter.


---

## Runtime story expansion addendum — 25 December 2026

The first-pass screenplay above has been expanded in the executable scene graph. The following additions are now part of the Week One draft. They are optional where noted and use the existing scene, choice, flag and relationship-effect model; no new gameplay systems or save fields are required.

### Monday — More of the family home

- The first veranda conversation can branch into Srinivasa's memories of the house and family life.
- The weekday shop, market, green path and square scenes now contain more ordinary resident interactions, local routines and sensory details.
- Saraswathi can explain the small practical changes she has made to the house and guest room.
- These are ordinary memories, not a dramatic family-history reveal. Both grandparents remember the past with affection while acknowledging that the house and people have changed.

### Tuesday — Ananya beyond the introduction

- Candy can ask about Ananya's garden, interior-design work or the routines she protects for herself.
- Her work is framed around how people actually use a home, not simply how a room photographs.
- Her family life appears through ordinary interruptions and practical compromises. Her marriage and children remain real parts of her life, not obstacles or props.

### Wednesday — Meera beyond the camera

- Meera can discuss the difference between client work and photographs she takes for herself.
- Optional branches let Candy see a personal photograph or walk a short stretch of the green path with her.
- The emphasis is on her visual curiosity and independent creative life, not instant intimacy.

### Thursday — Devika's boundaries

- Devika can explain how she protects the line between professional availability and private time.
- Candy can respect that boundary or let her return to her day.
- Her composure is not treated as coldness, and her private history is not used as an exposition shortcut.

### Friday — Candy's own evening and family contact

- Candy may call Nandini, Arjun, Lakshmi or Raghav, with distinct conversations rather than one generic family message.
- The alternative is a quiet personal evening: writing down moments from the week or sitting with the grandparents and listening to the radio.
- The family call is optional; declining it does not imply conflict or neglect.

### Saturday — The neighbours as a group

- Each of the three neighbours receives a personal follow-up after the chosen contribution.
- The shared work now includes a discussion about maintenance, realistic commitments, consent in photography and designing a space people can actually use.
- The player can respond through Ananya's practical design perspective, Meera's documentary perspective or Devika's shared-responsibility perspective.

### Sunday — Personal connections and family

- The player can take an unhurried walk and visit Ananya, Meera or Devika if the earlier relationship flags permit it.
- A separate optional group call brings Nandini, Arjun, Lakshmi and Raghav into the first week together.
- Each neighbour's Sunday visit can branch into a second personal conversation, with choices that return to the shared closing scene.
- These scenes return naturally to the Sunday closing conversation; they do not create a separate ending.


### Additional family and homecoming scenes — 26 December 2026

- Friday's individual video calls with Nandini and Lakshmi now have fuller follow-up scenes. Nandini's course conversation can branch into her reasons for wanting a project of her own or a practical first step; her lighter sibling-banter route also has its own room-tour scene.
- Lakshmi's call can continue into her evening walks and friendship with a neighbour, or into a closer look at the guest room and its small family memories.
- Tuesday, Wednesday and Thursday now return to the grandparents' home with distinct conversations about local routines, Meera's photography, the old walking path, small household repairs, cooking and what makes a considerate neighbour.
- Saturday's gathering now has a family dinner follow-up, with separate routes into the grandparents' garden memories or their observations of Ananya, Meera and Devika.
- These additions remain ordinary, character-led moments. They do not create a crisis or turn the family into exposition devices.

### Continuity and presentation corrections

- Ananya's Week Three and Week Four dialogue no longer contains double-escaped newline sequences that could display as literal `\\n` text.
- Ananya's final Week Five scene now offers different choices for strained outcomes. A player who crossed a boundary is not offered an intimate tea invitation as though the relationship were warm.
- The new branches preserve the existing save structure. They use existing flags and relationship effects only.

### Playtime target and current estimate

The target remains **2–3 hours for a normal first playthrough of Week One**, with **5–6 hours** for a player who explores thoroughly, follows optional conversations and revisits branches.

The current executable scene graph contains approximately **23,170 authored scene words across all branches**. Automated route analysis measures the longest first-playthrough path at approximately **12,144 words**, including the selected choice labels but not interface time or free exploration. At 100 words per minute, that route represents about two hours of reading; at 150 words per minute, about 81 minutes. Scene transitions, character schedules, optional interactions and player pacing add time, but the actual 2–3 hour duration remains unverified until a representative playthrough is timed. The 5–6 hour exploration target is still a stretch goal, not a measured result.

**Executable scene source:** `src/story/chapter-1.ts`  
**Status:** Expanded draft; not yet playtested or locked.


### Reproducible source audit — 26 December 2026

A route-measurement test was added to the project test suite in PR #41 and passed GitHub Actions run [51865834704](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865834704). Its explicit counting definition is: all beat text, all choice labels and all choice responses; route lengths follow the executable graph's `next` and choice destinations.

- 258 story beats.
- 23,302 words across all branches.
- 5,486 words on the shortest complete route.
- 10,283 words on the longest complete route.

This replaces the earlier approximate 23,170 / 12,144 note as the current reproducible measurement. The earlier values are retained above as historical estimates. The audit excludes exploration copy, interface time and free-roam activity. At 150 words per minute, the longest graph route is about 69 minutes of reading; this is not a measured playthrough duration. Chapter One remains the seven-day opening, not the full campaign.

### Everyday family presence from the opening day — 26 December 2026

The immediate-family relationship is active from Monday, 8 June, not introduced as a new recurring thread in Week Two.

- Amma and Nandini are available in Candy's phone contacts from the opening scene.
- A distinct incoming private message from each arrives for every in-game day across the first six weeks. Chapter One therefore has daily family presence from Monday through Sunday even when the player chooses not to open the phone.
- The messages are authored as ongoing conversations, not repeated “have you eaten?” prompts. Amma shares her own routines and thoughts alongside natural maternal check-ins; Nandini's messages preserve an affectionate older-sister voice with teasing, curiosity and shared memories.
- Each message can be answered in the private chat, and each family conversation offers a direct call action. Calls made from the phone during Chapter One are optional and do not advance or overwrite the chapter's authored story clock.
- The existing Friday individual video calls and Sunday group video call remain meaningful, authored scenes. The Week Two–Six multi-stage arcs remain optional deeper stories layered over the daily relationship; they are not the first time Candy hears from either character.
- Daily messages and replies are saved in the phone history and journal. They do not grant automatic relationship-stat increases.


## Chapter One cast and narrative-weight audit — 26 December 2026

A source audit of the executable Week One scene graph finds **10 named characters including Candy** (9 named supporting characters), plus **3 unnamed speaking roles** used for neighbourhood texture. Narration is not counted as a person. This is the Chapter One cast—not the full campaign roster. The Shetty and Nayak household residents introduced in later story material are not counted as Chapter One characters.

| Character | Chapter One importance | Role in the first week |
|---|---|---|
| Candy | Protagonist — central | First-person viewpoint; every scene and choice is experienced through him. |
| Srinivasa Rao (Ajja) | High — household co-lead | Daily home presence, family history, local knowledge and the first sense of belonging. |
| Saraswathi Rao (Ajji) | High — household co-lead | Daily home presence, practical routines, warmth, household changes and her own perspective. |
| Ananya Rao | Major — neighbour lead | First substantial neighbour relationship; garden, design, family life and the Saturday community activity. |
| Meera Iyer | Major — neighbour lead | Creative/photography thread, personal interests, privacy and the green-path encounters. |
| Devika Menon | Major — neighbour lead | Community organisation, professional boundaries, practical help and her own quieter interests. |
| Lakshmi Rao (Amma) | Major supporting family presence | Friday video call and personal conversation, plus daily phone contact from Day One across the longer opening campaign. |
| Nandini Rao (Akka) | Major supporting family presence | Friday video call, course/creative thread, affectionate sibling banter and daily phone contact from Day One. |
| Raghav Rao (Appa) | Supporting family role | Appears in the family call/group-call context; establishes the wider family without a parallel first-week arc. |
| Arjun Rao | Supporting family role | Appears in the family call context and sibling exchanges; supports the family texture without a parallel first-week arc. |
| Shopkeeper | Minor recurring local role | Recognises the grandparents' family and gives the town a lived-in social memory. |
| Tea-stall owner | Minor local role | Grounds the tea stall as a regular neighbourhood place. |
| Older tea-stall regular (one speaking role) | Minor atmospheric role | Brief Kannada conversation and local ambience; not a developed character arc. |

**How to read the importance labels:** “Major” means a distinct relationship/story thread in the opening week; “high” means a continuing household anchor; “supporting” means meaningful family presence but less first-week scene time; “minor” means local colour rather than a developed personal storyline. The labels describe Chapter One's current authored emphasis, not anyone's worth or their importance in later chapters. Amma and Nandini's later multi-week arcs deepen relationships already present from Day One; they do not retroactively make them Week Two introductions.

The source-level count is based on distinct speaker values in src/story/chapter-1.ts, excluding Narration: 13 human speaker roles, of which 10 are named (including Candy) and 3 are role labels. Optional phone content and later-week arcs deepen this cast but do not change the first-week count above.


## Editorial completion pass — 26 December 2026

The Chapter One voice pass is being applied directly to the executable seven-day story, not treated as a screenplay-only exercise. The first change removes routine parenthetical English translations where the Kannada meaning is already carried by the action, reply or surrounding context. Sixteen glosses remain for moments where a player may need practical or choice-critical clarity. No story beats, choice destinations, relationship effects, flags or save data are changed by this pass.

The production rule is now explicit: English remains the main reading language, while Kannada is heard naturally in family and neighbourhood conversation every day. Do not satisfy a frequency target by sprinkling isolated words into otherwise unnatural sentences. Keep speaker-specific rhythm, and leave final native-register validation for a fluent Kannada review during release preparation.

**Player playthrough policy:** the user has asked to reserve their first playthrough for the completed Android build. Do not request interim browser playtests or treat them as a blocker for writing completion. Continue automated story validation, TypeScript checks and production builds during development. The final APK/device acceptance pass is a separate release milestone.

**Current editorial source:** src/story/chapter-1.ts  
**Current voice regression guard:** tests/chapter-one-voice.test.mjs  
**Status:** first dialogue pass applied; full seven-day character, continuity and pacing polish remains active.


## Missed first-meeting recovery — 26 December 2026

A source audit found that the Sunday personal visits for Ananya and Meera were hidden unless Candy had already met them on their earlier scheduled day. That made substantial personal scenes unavailable after an ordinary missed encounter, contrary to the relationship-led single-playthrough promise.

The recovery pass changes that:
- The Saturday shared gathering records the three core neighbours as encountered when Candy attends; all three are visibly present in the opening scene.
- Sunday personal visits for Ananya, Meera and Devika remain available even if their earlier first encounter was missed. Entering the visit records the appropriate meeting flag and memory.
- The Sunday Ananya/Meera scenes use opening dialogue that works as either a first proper conversation or a continuation.
- Devika's later arc can begin after a genuine later meeting, including the Sunday visit or Saturday gathering, rather than requiring only the Thursday folder-return event.
- This does not manufacture the Thursday folder memory or unlock callbacks that depend on that specific event.

Automated coverage verifies the Sunday options with an empty flag set, the Saturday meeting flags, and the later Meera/Devika arc entry conditions. Further recovery review remains active for a player who skips both the Saturday gathering and all Sunday visits; later scheduled first-meeting opportunities must remain available in the wider campaign.


### Sunday route-access correction

The Sunday neighbour detour is now reachable after either the family lake outing or the solo lake outing, not only after choosing to stay home. The player can head home directly or take the lane detour before returning. The home route retains its own direct walk option. This keeps the optional visits discoverable without forcing Candy to abandon the chosen Sunday morning activity.

The Saturday gathering's short greetings now explicitly establish a first encounter with each of Ananya, Meera and Devika when the player attends. A player who skips both the Saturday gathering and the optional Sunday visits still needs a later scheduled first-meeting recovery; that remains part of the wider missed-arc audit.
# Chapter 1 — Full Scene Script (First Pass)

**Project:** THE NEIGHBOURS REMASTER  
**Status:** Draft for review; not locked canon  
**Scope:** Monday–Sunday, first week at the grandparents' home  
**Perspective:** First-person Candy POV  
**Language:** English-led, with frequent, natural Kannada-English code-switching throughout the chapter. Kannada should be heard regularly in family talk, neighbour banter, greetings, teasing, everyday instructions and local conversations—not confined to the tea stall.  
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

**Saraswathi:** "ಅವನ ಮಾತು ಕೇಳಬೇಡ. ಬಾ, ಒಳಗೆ ಬಾ. ತುಂಬಾ ಸುಸ್ತಾಗಿರಬೇಕು." (Don't listen to him. Come in. You must be tired.)

**Candy:** "ನಿಮ್ಮನ್ನಿಬ್ಬರನ್ನೂ ನೋಡಿ ಖುಷಿಯಾಯ್ತು. It's good to see you both."

**Srinivasa:** "ಆಯ್ತು, ಹಾಗಾದರೆ ಪ್ರಯಾಣ ಹೇಗಿತ್ತು ಹೇಳು. ಒಳ್ಳೆಯದಾ, ಕೆಟ್ಟದಾ? ನಿನ್ನ ಅಜ್ಜಿ ಈಗಾಗಲೇ ಕೆಟ್ಟದ್ದೇ ಅಂತ ತೀರ್ಮಾನ ಮಾಡಿದ್ದಾಳೆ." (So, tell us how the journey was. Good or bad? Your grandmother has already decided it was bad.)

**Saraswathi:** "ಅಯ್ಯೋ, ಹತ್ತು ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಕಾರಿನಿಂದ ಫೋನ್ ಬಂದಿದೆಯಾ ಅಂತ ಕೇಳ್ತಿದ್ರಲ್ಲ!" (You kept asking every ten minutes whether the car had called!)

**Srinivasa:** "ಎರಡು ಸಲ ಕೇಳಿದೆ ಅಷ್ಟೇ." (I only asked twice.)

**Saraswathi:** "ಆರು ಸಲಕ್ಕಿಂತ ಕಡಿಮೆ ಇಲ್ಲ." (At least six times.)

A small, familiar argument. Neither of them seems particularly interested in winning it.

[CHOICE]
1. **"I missed this place."**  
   **Saraswathi:** "ಹಾಗಾದರೆ ಈ ವಾರವೆಲ್ಲಾ ಕೋಣೆಯಲ್ಲೇ ಕೂತಿರೋಕೆ ಬಿಡಲ್ಲ. ಸ್ವಲ್ಪ ಹೊರಗೆ ಹೋಗಿ ಬಾ." (Then we won't let you sit in your room all week. Go out a little.)  
   **Srinivasa:** "Let him put his bag down first."  
   [FLAG] arrival_style = affectionate
2. **"The drive wasn't too bad."**  
   **Srinivasa:** "ಒಳ್ಳೆಯದು. ರಸ್ತೆ ಸ್ವಲ್ಪ ಚೆನ್ನಾಗಿದೆ. ಆದರೆ ಡ್ರೈವರ್‌ಗಳು ಮಾತ್ರ ಇನ್ನೂ ಹಾಗೆಯೇ ಇದ್ದಾರೆ." (The road has improved a little. The drivers haven't.)  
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

**Saraswathi:** "ಹಾಸಿಗೆಗೆ ಹೊಸ ಬೆಡ್‌ಶೀಟ್ ಹಾಕಿದ್ದೀನಿ. ಕಪಾಟಿನಲ್ಲಿ ಕಂಬಳಿ ಬಿಟ್ಟರೆ ಬೇರೆ ಏನೂ ಇಲ್ಲ." (I've put fresh sheets on the bed. The cupboard is empty except for blankets.)

**Candy:** "You didn't have to do all that."

**Saraswathi:** "ಗೊತ್ತು ಕಣೋ. ನನಗೆ ಮಾಡಬೇಕು ಅನಿಸ್ತು, ಅಷ್ಟೇ." (I know. I wanted to, that's all.)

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

**Srinivasa:** "ಬಾ, ಇಲ್ಲಿ ಕೂತ್ಕೋ. ಹೊರಗೆ ಬೆಳಕು ಚೆನ್ನಾಗಿದೆ." (Come, sit here. The light is nice outside.)

**Candy:** "You still sit here every evening?"

**Srinivasa:** "Most evenings. Unless it rains sideways."

He gestures toward the lane.

**Srinivasa:** "That corner used to be a little less overgrown. The tree has taken over the place."

**Candy:** "ಆ ಮರ ನೆನಪಿದೆ ನನಗೆ." (I remember that tree.)

**Srinivasa:** "You remember climbing the low wall and getting scolded. The tree was already here."

**Candy:** "That sounds like me."

**Srinivasa:** "It was."

A comfortable pause. A gate clicks shut farther down the road.

**Srinivasa:** "The shop is still at the main road. The old one. You can walk there easily."

**Candy:** "I might have a look around tomorrow."

**Srinivasa:** "ಸರಿ. ಒಂದೇ ಮಧ್ಯಾಹ್ನದಲ್ಲಿ ಇಡೀ ಊರು ಕಲಿತುಬಿಡಬೇಕು ಅಂತ ಹೊರಡಬೇಡ." (Don't set out thinking you'll learn the whole town in one afternoon.)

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

**Saraswathi:** "ಇನ್ನೂ ಸ್ವಲ್ಪ ಹಾಕಲಾ? ತಗೋ, ತಗೋ." (Shall I serve you a little more? Go on.)

**Candy:** "ಅಯ್ಯೋ, ತಟ್ಟೆಯಲ್ಲಿರೋದೇ ಇನ್ನೂ ಮುಗಿದಿಲ್ಲ." (I haven't even finished what's on my plate.)

**Saraswathi:** "Then finish it first."

**Srinivasa:** "ಅವಳ ಜೊತೆ ಮಾತಾಡಿ ಗೆಲ್ಲೋಕೆ ಆಗಲ್ಲ." (You can't win an argument with her.)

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

**Saraswathi:** "ಎದ್ದೆಯಾ? ಬಾ, ತಿಂಡಿ ತಿನ್ನು." (You're up? Come, have breakfast.)

**Candy:** "Looks like it."

**Srinivasa:** "ಇವತ್ತು ಸೂರ್ಯ ಪಶ್ಚಿಮದಲ್ಲಿ ಉದಯಿಸಿದ್ದಾನೇನೋ." (Looks like the sun rose in the west today.)

**Candy:** "Good morning to you too."

**Saraswathi:** "I need a few things from the shop. If you're going out, you can pick them up."

She names two ordinary items from the pantry. Keep the list short and practical.

**Candy:** "Sure."

**Saraswathi:** "ಬರೆದು ಕೊಡ್ತೀನಿ. ಹಸಿವಾದಾಗ ನಿನ್ನ ನೆನಪಿನ ಮೇಲೆ ನಂಬಿಕೆ ಇಡೋಕೆ ಆಗಲ್ಲ." (I'll write it down. Can't trust your memory when you're hungry.)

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

**Shopkeeper:** "ಓಹೋ, ಅವರ ಮೊಮ್ಮಗನಾ? ಚಿಕ್ಕವನಿದ್ದಾಗ ಇಲ್ಲಿ ಬರ್ತಿದ್ದೆ ಅಲ್ವಾ?" (Oh, their grandson? You used to come here when you were little, right?)

**Candy:** "I think so. I don't remember the shop very well."

**Shopkeeper:** "ಆಗ ಬಿಸ್ಕತ್ ಡಬ್ಬಿಗಳೇ ನಿನ್ನ ಕಣ್ಣಿಗೆ ಬೀಳ್ತಿದ್ದವು!" (Back then, you only had eyes for the biscuit jars!)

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

**Tea-stall owner:** "ಚಹಾ ಬೇಕಾ? ಸಕ್ಕರೆ ಕಡಿಮೆಯಾ, ಜಾಸ್ತಿಯಾ?" (Tea? Less sugar or more?)

**Candy:** "ಹೌದು, ಒಂದು ಚಹಾ ಕೊಡಿ. ಸಕ್ಕರೆ ಸ್ವಲ್ಪ ಕಡಿಮೆ." (Yes, one tea please. A little less sugar.)

**Tea-stall owner:** "First time here?"

**Candy:** "I've been in town before. Just haven't been around much recently."

**Tea-stall owner:** "ರಾವ್ ಅವರ ಮನೆಯವರಾ?" (Are you from the Rao household?)

**Candy:** "Yes."

**Tea-stall owner:** "Then you'll be here again."

**Candy:** "Is that a prediction?"

**Tea-stall owner:** "No. Your grandfather comes here."

The regulars glance over.

**Regular 1:** "ಶ್ರೀನಿವಾಸರ ಮನೆಯ ಹುಡುಗನಾ?" (The boy from Srinivasa's house?)

**Regular 2:** "ಹೌದು, ಹಾಗೇ ಕಾಣ್ತಾನೆ." (Yes, looks like him.)

The owner gives a small nod toward them.

**Tea-stall owner:** "They're asking if you're from Srinivasa's house."

**Candy:** "ಹೌದು, ಅವರ ಮೊಮ್ಮಗ ನಾನು." (Yes, I'm their grandson.)

**Regular 1:** "ಅದ್ಭುತ. ಮನೆಗೆ ನಮ್ಮ ನಮಸ್ಕಾರ ಹೇಳಪ್ಪ." (Good. Give our regards to the family.)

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
   - **Tea-stall owner:** "ರಸ್ತೆ ದಾಟುವಾಗ ಹುಷಾರು. ಆ ತಿರುವಿನಲ್ಲಿ ಗಾಡಿಗಳು ಜೋರಾಗಿ ಬರ್ತವೆ." (Be careful crossing. Vehicles come fast around that bend.)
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

**Ananya:** "ಹಾಯ್! ನೀನು ಶ್ರೀನಿವಾಸ ಅಂಕಲ್ ಅವರ ಮೊಮ್ಮಗ ಅಲ್ವಾ?" (Hi! You're Srinivasa uncle's grandson, right?)

**Candy:** "Yeah. Candy."

**Ananya:** "Candy?"

**Candy:** "It's what everyone calls me."

**Ananya:** "ನಾನು ಅನನ್ಯ. ಸರಿಯಾಗಿ ಪರಿಚಯ ಆಗಿರಲಿಲ್ಲ. ಹಿಂದೆ ಒಮ್ಮೆ ನೋಡಿದ ನೆನಪು—ಆಗ ನೀನು ತುಂಬಾ ಚಿಕ್ಕವನಿದ್ದೆ." (I'm Ananya. We haven't properly met. I think I saw you once when you were much younger.)

**Candy:** "That was probably a while ago."

**Ananya:** "A few years, yes. Welcome back."

**Candy:** "Thanks."

She shifts the parcel to her other hand. Her phone lights up.

**Ananya:** "ಸಾರಿ, ಸ್ವಲ್ಪ ಕೆಲಸದಲ್ಲಿ ಇದ್ದೀನಿ. ನೀನು ಆರಾಮಾಗಿ ಹೊಂದಿಕೊಳ್ಳುತ್ತಿದ್ದೀಯಾ?" (Sorry, I'm in the middle of something. Are you settling in all right?)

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

**Ananya:** "ಈ ಫೋನ್ ತಗೊಳ್ಳಬೇಕು. ಮತ್ತೆ ಸಿಗೋಣ, Candy. ಚೆನ್ನಾಗಿರು." (I should take this call. See you around, Candy. Take care.)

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

**Meera:** "ಓಹ್, ಹೊಸಬರು ಬಂದಿದ್ದಾರಲ್ಲ! ನೀನೇನಾ?" (Oh, we have a newcomer! Is that you?)

**Candy:** "Am I that obvious?"

**Meera:** "Only because I haven't seen you around before. I'm Meera."

**Candy:** "Candy."

**Meera:** "ಚೆನ್ನಾಗಿದೆ ಹೆಸರು. ನೆನಪಿಟ್ಟುಕೊಳ್ಳೋಕೆ ಸುಲಭ." (Nice name. Easy to remember.)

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
   - **Meera:** "ಗಿಡಗಳನ್ನ ತಗೊಳ್ತಾನೇ ಇದ್ದೀನಿ. ಈಗ ಸ್ವಲ್ಪ ಜಾಸ್ತಿಯೇ ಆಗಿದೆ ಅನ್ಸುತ್ತೆ." (I keep buying plants. I think it's getting a bit much.)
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

**Devika:** "ಓಹ್, ಸ್ವಾಗತ. ನಾನು ದೇವಿಕಾ. ಇಲ್ಲೇ ನಾಲ್ಕು ಮನೆ ಮುಂದೆ ಇರುತ್ತೇನೆ." (Oh, welcome. I'm Devika. I live a few houses down.)

**Candy:** "Nice to meet you."

**Devika:** "Likewise. Are you settling in?"

[CHOICE]
1. **"I'm still learning the area."**
   - **Devika:** "That is probably the best way to do it. The town is easier to understand on foot than from a car."
2. **"It's been good so far."**
   - **Devika:** "Good. Your grandparents are well known here."
3. **Ask what she does.**
   - **Devika:** "ನಾನು legal consulting ಮಾಡುತ್ತೇನೆ. ಸಲಹೆ, ಡಾಕ್ಯುಮೆಂಟ್‌ಗಳ review—ಓದೋಕೆ ಯಾರಿಗೂ ಆಸೆ ಬರದಷ್ಟು paperwork ಇರುತ್ತೆ." (I work in legal consulting: advice, document reviews, and too much paperwork.)
   - **Candy:** "Sounds relaxing."
   - **Devika:** "It is not."

Her phone vibrates with a reminder.

**Devika:** "ನಾನು ಈಗ ಕೆಲಸಕ್ಕೆ ಹಿಂತಿರುಗಬೇಕು. ಪರಿಚಯವಾಗಿ ಸಂತೋಷವಾಯಿತು. ಮತ್ತೆ ಸಿಗೋಣ." (I need to get back to work. It was nice meeting you. See you again.)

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

**Saraswathi:** "ನಾನು ಹಿಂದುಗಡೆ ಸ್ವಲ್ಪ ಕೆಲಸ ನೋಡ್ಕೊಂಡು ಬರ್ತೀನಿ. ಚಹಾ ಬೇಕಿದ್ರೆ ಇದೆ, ಹಾಕಿಕೋ." (I'll be at the back for a bit. Tea is there if you want some; help yourself.)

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
  - **Meera:** "ಊರಿನ ಶಾಂತವಾದ ಜಾಗ ಹುಡುಕಿಕೊಂಡು ಬಂದಿದ್ದೀಯಾ ಅನ್ಸುತ್ತೆ." (Looks like you've found the quiet side of town.)
  - **Candy:** "I was looking for somewhere to walk."
  - **Meera:** "Good choice. The light is better after rain."
  - [CHOICE] Ask what she's photographing / say hello and continue.
- **Ananya, if available:** She is walking briskly while taking a short break from errands.
  - **Ananya:** "ಸ್ವಲ್ಪ ವಿರಾಮ ತಗೊಳ್ತಿದ್ದೀಯಾ?" (Taking a little break?)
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
**Srinivasa:** "ನಾಳೆ ಒಂದಷ್ಟು ಜನ ಹೋಗ್ತೀವಿ. ದೊಡ್ಡದೇನಿಲ್ಲ—ದಾರಿಯಲ್ಲಿರೋ ಕಸ, ಒಣ ಎಲೆ ಸ್ವಲ್ಪ ತೆಗೆಯೋದು, ಒಂದೆರಡು ಗಿಡ ನೆಡೋದು. ಆಮೇಲೆ ಚಹಾ ಕುಡಿದು ಬರೋದು." (A few of us are going tomorrow. Nothing big: clear some litter and leaves, plant a few things, then have tea.)

**Candy:** "Do you need help?"

**Srinivasa:** "Only if you want to. Nobody is keeping attendance."

[CHOICE]
1. **"I'll come along."**
   - **Srinivasa:** "ಒಳ್ಳೆಯದು. ಮಣ್ಣು ತಾಗಿದ್ರೂ ಪರವಾಗಿಲ್ಲ ಅನ್ನೋ ಬಟ್ಟೆ ಹಾಕ್ಕೊಂಡು ಬಾ." (Good. Wear something you don't mind getting dirty.)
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

**Saraswathi:** "ಇದನ್ನ ಹಾಕ್ಕೋ. ನೀರು ಕುಡಿಯೋದನ್ನ ಮರೀಬೇಡ, ಆಯ್ತಾ?" (Use these. Don't forget to drink water, all right?)

**Candy:** "I will."

**Saraswathi:** "You say that now."

Ananya is helping organise a small pile of supplies. Meera is photographing the activity for the residents' group. Devika is checking a list with another resident.

The three neighbours greet each other naturally before turning to Candy.

**Ananya:** "ಬಂದೇ ಬಿಟ್ಟೆಯಲ್ಲ!" (You made it!)

**Meera:** "ಚೆನ್ನಾಯ್ತು. ಇನ್ನೊಂದು ಜೊತೆ ಕೈಗಳು ಸಿಕ್ಕಿದವು." (Good. One more pair of hands.)

**Devika:** "ಅವನಿಗೆ ಇಷ್ಟ ಇದ್ದರೆ ಮಾತ್ರ. ಈಗಿರುವವರಿಂದಲೂ ಕೆಲಸ ಆಗುತ್ತದೆ." (Only if he wants to. We have enough people.)

**Candy:** "I can help."

## S02 — Choose a task

[CHOICE]
1. **Help clear the walking path.**
   - A resident shows Candy where fallen branches and leaves need moving.
   - **Resident:** "Just move these to the side. We'll handle the heavier things."
   - [FLAG] gathering_contribution = path
2. **Help with the plants.**
   - Ananya is arranging small plants near the edge.
   - **Ananya:** "ಈ ಗಿಡ ಸ್ವಲ್ಪ ಹಿಡಿದುಕೊಳ್ತೀಯಾ? ನಾನು ಮಣ್ಣು ಹಾಕ್ತೀನಿ." (Could you hold this plant while I add the soil?)
   - **Candy:** "Like this?"
   - **Ananya:** "ಹೌದು, ಹಾಗೇ. ಮಣ್ಣನ್ನ ತುಂಬಾ ಒತ್ತಬೇಡ." (Yes, just like that. Don't press the soil too hard.)
   - [FLAG] gathering_contribution = planting
3. **Help carry water and supplies.**
   - Meera hands Candy an empty watering can.
   - **Meera:** "ನಿನಗೆ ಇವತ್ತಿನ ಕೆಲಸ ನೀರು ಹಂಚೋದು. ತುಂಬಾ ದೊಡ್ಡ ಹುದ್ದೆ ಅಲ್ವಾ!" (Your job today is handing out water. Very prestigious, isn't it?)
   - **Candy:** "I was hoping for something with a title."
   - **Meera:** "Chief Water Officer."
   - [FLAG] gathering_contribution = supplies
4. **Observe first, then decide.**
   - Candy watches the residents coordinate for a short while.
   - Devika notices.
   - **Devika:** "ನಿನಗೆ ಅನುಕೂಲವಾದಾಗ ಸೇರಿಕೋ. ಯಾರೂ ಸಮಯ ನೋಡ್ತಾ ಇಲ್ಲ." (Join whenever you're comfortable. Nobody is timing you.)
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
   - **Srinivasa:** "ಬೆಳಿಗ್ಗೆ ಮಾಡಿದ ಕೆಲಸಕ್ಕೆ ಚೆನ್ನಾಗಿದೆ." (Not bad for a morning's work.)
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
   - **Ananya:** "ಸಹಾಯ ಮಾಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದ. ಹೆಚ್ಚು ಜನ ಬಂದರೆ ಇಂಥ ಕೆಲಸ ಸ್ವಲ್ಪ ಸುಲಭ ಆಗುತ್ತೆ." (Thanks for helping. These things are easier when more people show up.)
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

**Saraswathi:** "ಹಾಗಾದರೆ, ಮೊದಲ ವಾರ ಹೇಗಿತ್ತು? ಊರು ಸ್ವಲ್ಪ ಪರಿಚಯ ಆಯ್ತಾ?" (So, how was your first week? Getting to know the town?)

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

**Saraswathi:** "ಇಲ್ಲಿ ಆರಾಮಾಗಿ ಇರು. ಏನೂ ಆತುರ ಇಲ್ಲ." (Take it easy here. There's no hurry.)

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

## Kannada dialogue standard — important production rule

Kannada is a regular part of the spoken world, not a rare garnish. The target is frequent, natural Kannada-English code-switching across the entire chapter:

- Grandparents and family should naturally mix Kannada into ordinary conversation, affectionate instructions, teasing, mild complaints and household talk.
- Neighbours should use Kannada phrases and short clauses where they would plausibly do so, while retaining their distinct voices. Ananya's warmth, Meera's playful spontaneity and Devika's measured precision should remain recognisable.
- Candy should also use Kannada naturally when replying to locals and family. Do not make him speak unnaturally formal textbook Kannada or force Kannada into every sentence.
- Shopkeepers, vendors, tea-stall regulars and residents can use more Kannada than the central cast, especially among people who already know one another.
- Use Kannada in greetings, reactions, fillers and everyday expressions (for example: ಅಯ್ಯೋ, ಹೌದಾ, ಸರಿ, ಪರವಾಗಿಲ್ಲ, ಸ್ವಲ್ಪ, ಬಾ, ನೋಡೋಣ, ಏನಪ್ಪಾ, ಆಯ್ತಾ?) as well as complete short sentences.
- Avoid the opposite mistake: do not turn every character into the same voice or make every line bilingual. Code-switching should reflect relationship, age, context and comfort.
- English remains the main reading language. For less obvious Kannada lines, convey meaning through the reply, action or occasional concise parenthetical gloss. Do not translate every familiar phrase; let the player absorb recurring expressions.
- Keep Kannada script in the authored source. Do not replace it with romanised Kannada.
- Have a fluent Kannada speaker review spelling, colloquial register, dialect fit and naturalness before voice recording or final release. These lines are a stronger direction pass, not a claim that every expression is final.

**Frequency target:** In ordinary family/local conversations, Kannada should appear in most exchanges, often as a phrase or clause within an English sentence. Across a full chapter, the player should hear Kannada repeatedly on every day, not only at the tea stall or community event.

## Production checklist

- [ ] Review the full script for voice and pacing.
- [ ] Confirm Saturday event and lake/riverside setting.
- [ ] Confirm exact town layout and walking distances before background production.
- [ ] Add names and small identities for recurring shop/tea-stall residents only when needed.
- [ ] Review Kannada with a fluent speaker.
- [ ] Convert scenes to structured game data only after script approval.
- [ ] Test all optional-scene and missed-scene paths.
- [ ] Ensure no branch requires a relationship score to continue the chapter.


---

## Runtime story expansion addendum — 25 December 2026

The first-pass screenplay above has been expanded in the executable scene graph. The following additions are now part of the Week One draft. They are optional where noted and use the existing scene, choice, flag and relationship-effect model; no new gameplay systems or save fields are required.

### Monday — More of the family home

- The first veranda conversation can branch into Srinivasa's memories of the house and family life.
- The weekday shop, market, green path and square scenes now contain more ordinary resident interactions, local routines and sensory details.
- Saraswathi can explain the small practical changes she has made to the house and guest room.
- These are ordinary memories, not a dramatic family-history reveal. Both grandparents remember the past with affection while acknowledging that the house and people have changed.

### Tuesday — Ananya beyond the introduction

- Candy can ask about Ananya's garden, interior-design work or the routines she protects for herself.
- Her work is framed around how people actually use a home, not simply how a room photographs.
- Her family life appears through ordinary interruptions and practical compromises. Her marriage and children remain real parts of her life, not obstacles or props.

### Wednesday — Meera beyond the camera

- Meera can discuss the difference between client work and photographs she takes for herself.
- Optional branches let Candy see a personal photograph or walk a short stretch of the green path with her.
- The emphasis is on her visual curiosity and independent creative life, not instant intimacy.

### Thursday — Devika's boundaries

- Devika can explain how she protects the line between professional availability and private time.
- Candy can respect that boundary or let her return to her day.
- Her composure is not treated as coldness, and her private history is not used as an exposition shortcut.

### Friday — Candy's own evening and family contact

- Candy may call Nandini, Arjun, Lakshmi or Raghav, with distinct conversations rather than one generic family message.
- The alternative is a quiet personal evening: writing down moments from the week or sitting with the grandparents and listening to the radio.
- The family call is optional; declining it does not imply conflict or neglect.

### Saturday — The neighbours as a group

- Each of the three neighbours receives a personal follow-up after the chosen contribution.
- The shared work now includes a discussion about maintenance, realistic commitments, consent in photography and designing a space people can actually use.
- The player can respond through Ananya's practical design perspective, Meera's documentary perspective or Devika's shared-responsibility perspective.

### Sunday — Personal connections and family

- The player can take an unhurried walk and visit Ananya, Meera or Devika if the earlier relationship flags permit it.
- A separate optional group call brings Nandini, Arjun, Lakshmi and Raghav into the first week together.
- Each neighbour's Sunday visit can branch into a second personal conversation, with choices that return to the shared closing scene.
- These scenes return naturally to the Sunday closing conversation; they do not create a separate ending.


### Additional family and homecoming scenes — 26 December 2026

- Friday's individual video calls with Nandini and Lakshmi now have fuller follow-up scenes. Nandini's course conversation can branch into her reasons for wanting a project of her own or a practical first step; her lighter sibling-banter route also has its own room-tour scene.
- Lakshmi's call can continue into her evening walks and friendship with a neighbour, or into a closer look at the guest room and its small family memories.
- Tuesday, Wednesday and Thursday now return to the grandparents' home with distinct conversations about local routines, Meera's photography, the old walking path, small household repairs, cooking and what makes a considerate neighbour.
- Saturday's gathering now has a family dinner follow-up, with separate routes into the grandparents' garden memories or their observations of Ananya, Meera and Devika.
- These additions remain ordinary, character-led moments. They do not create a crisis or turn the family into exposition devices.

### Continuity and presentation corrections

- Ananya's Week Three and Week Four dialogue no longer contains double-escaped newline sequences that could display as literal `\\n` text.
- Ananya's final Week Five scene now offers different choices for strained outcomes. A player who crossed a boundary is not offered an intimate tea invitation as though the relationship were warm.
- The new branches preserve the existing save structure. They use existing flags and relationship effects only.

### Playtime target and current estimate

The target remains **2–3 hours for a normal first playthrough of Week One**, with **5–6 hours** for a player who explores thoroughly, follows optional conversations and revisits branches.

The current executable scene graph contains approximately **23,170 authored scene words across all branches**. Automated route analysis measures the longest first-playthrough path at approximately **12,144 words**, including the selected choice labels but not interface time or free exploration. At 100 words per minute, that route represents about two hours of reading; at 150 words per minute, about 81 minutes. Scene transitions, character schedules, optional interactions and player pacing add time, but the actual 2–3 hour duration remains unverified until a representative playthrough is timed. The 5–6 hour exploration target is still a stretch goal, not a measured result.

**Executable scene source:** `src/story/chapter-1.ts`  
**Status:** Expanded draft; not yet playtested or locked.


### Reproducible source audit — 26 December 2026

A route-measurement test was added to the project test suite in PR #41 and passed GitHub Actions run [51865834704](https://github.com/candy222006/the-neighbours-remaster/actions/runs/51865834704). Its explicit counting definition is: all beat text, all choice labels and all choice responses; route lengths follow the executable graph's `next` and choice destinations.

- 258 story beats.
- 23,302 words across all branches.
- 5,486 words on the shortest complete route.
- 10,283 words on the longest complete route.

This replaces the earlier approximate 23,170 / 12,144 note as the current reproducible measurement. The earlier values are retained above as historical estimates. The audit excludes exploration copy, interface time and free-roam activity. At 150 words per minute, the longest graph route is about 69 minutes of reading; this is not a measured playthrough duration. Chapter One remains the seven-day opening, not the full campaign.

### Everyday family presence from the opening day — 26 December 2026

The immediate-family relationship is active from Monday, 8 June, not introduced as a new recurring thread in Week Two.

- Amma and Nandini are available in Candy's phone contacts from the opening scene.
- A distinct incoming private message from each arrives for every in-game day across the first six weeks. Chapter One therefore has daily family presence from Monday through Sunday even when the player chooses not to open the phone.
- The messages are authored as ongoing conversations, not repeated “have you eaten?” prompts. Amma shares her own routines and thoughts alongside natural maternal check-ins; Nandini's messages preserve an affectionate older-sister voice with teasing, curiosity and shared memories.
- Each message can be answered in the private chat, and each family conversation offers a direct call action. Calls made from the phone during Chapter One are optional and do not advance or overwrite the chapter's authored story clock.
- The existing Friday individual video calls and Sunday group video call remain meaningful, authored scenes. The Week Two–Six multi-stage arcs remain optional deeper stories layered over the daily relationship; they are not the first time Candy hears from either character.
- Daily messages and replies are saved in the phone history and journal. They do not grant automatic relationship-stat increases.


## Chapter One cast and narrative-weight audit — 26 December 2026

A source audit of the executable Week One scene graph finds **10 named characters including Candy** (9 named supporting characters), plus **3 unnamed speaking roles** used for neighbourhood texture. Narration is not counted as a person. This is the Chapter One cast—not the full campaign roster. The Shetty and Nayak household residents introduced in later story material are not counted as Chapter One characters.

| Character | Chapter One importance | Role in the first week |
|---|---|---|
| Candy | Protagonist — central | First-person viewpoint; every scene and choice is experienced through him. |
| Srinivasa Rao (Ajja) | High — household co-lead | Daily home presence, family history, local knowledge and the first sense of belonging. |
| Saraswathi Rao (Ajji) | High — household co-lead | Daily home presence, practical routines, warmth, household changes and her own perspective. |
| Ananya Rao | Major — neighbour lead | First substantial neighbour relationship; garden, design, family life and the Saturday community activity. |
| Meera Iyer | Major — neighbour lead | Creative/photography thread, personal interests, privacy and the green-path encounters. |
| Devika Menon | Major — neighbour lead | Community organisation, professional boundaries, practical help and her own quieter interests. |
| Lakshmi Rao (Amma) | Major supporting family presence | Friday video call and personal conversation, plus daily phone contact from Day One across the longer opening campaign. |
| Nandini Rao (Akka) | Major supporting family presence | Friday video call, course/creative thread, affectionate sibling banter and daily phone contact from Day One. |
| Raghav Rao (Appa) | Supporting family role | Appears in the family call/group-call context; establishes the wider family without a parallel first-week arc. |
| Arjun Rao | Supporting family role | Appears in the family call context and sibling exchanges; supports the family texture without a parallel first-week arc. |
| Shopkeeper | Minor recurring local role | Recognises the grandparents' family and gives the town a lived-in social memory. |
| Tea-stall owner | Minor local role | Grounds the tea stall as a regular neighbourhood place. |
| Older tea-stall regular (one speaking role) | Minor atmospheric role | Brief Kannada conversation and local ambience; not a developed character arc. |

**How to read the importance labels:** “Major” means a distinct relationship/story thread in the opening week; “high” means a continuing household anchor; “supporting” means meaningful family presence but less first-week scene time; “minor” means local colour rather than a developed personal storyline. The labels describe Chapter One's current authored emphasis, not anyone's worth or their importance in later chapters. Amma and Nandini's later multi-week arcs deepen relationships already present from Day One; they do not retroactively make them Week Two introductions.

The source-level count is based on distinct speaker values in src/story/chapter-1.ts, excluding Narration: 13 human speaker roles, of which 10 are named (including Candy) and 3 are role labels. Optional phone content and later-week arcs deepen this cast but do not change the first-week count above.


## Editorial completion pass — 26 December 2026

The Chapter One voice pass is being applied directly to the executable seven-day story, not treated as a screenplay-only exercise. The first change removes routine parenthetical English translations where the Kannada meaning is already carried by the action, reply or surrounding context. Sixteen glosses remain for moments where a player may need practical or choice-critical clarity. No story beats, choice destinations, relationship effects, flags or save data are changed by this pass.

The production rule is now explicit: English remains the main reading language, while Kannada is heard naturally in family and neighbourhood conversation every day. Do not satisfy a frequency target by sprinkling isolated words into otherwise unnatural sentences. Keep speaker-specific rhythm, and leave final native-register validation for a fluent Kannada review during release preparation.

**Player playthrough policy:** the user has asked to reserve their first playthrough for the completed Android build. Do not request interim browser playtests or treat them as a blocker for writing completion. Continue automated story validation, TypeScript checks and production builds during development. The final APK/device acceptance pass is a separate release milestone.

**Current editorial source:** src/story/chapter-1.ts  
**Current voice regression guard:** tests/chapter-one-voice.test.mjs  
**Status:** first dialogue pass applied; full seven-day character, continuity and pacing polish remains active.


## Missed first-meeting recovery — 26 December 2026

A source audit found that the Sunday personal visits for Ananya and Meera were hidden unless Candy had already met them on their earlier scheduled day. That made substantial personal scenes unavailable after an ordinary missed encounter, contrary to the relationship-led single-playthrough promise.

The recovery pass changes that:
- The Saturday shared gathering records the three core neighbours as encountered when Candy attends; all three are visibly present in the opening scene.
- Sunday personal visits for Ananya, Meera and Devika remain available even if their earlier first encounter was missed. Entering the visit records the appropriate meeting flag and memory.
- The Sunday Ananya/Meera scenes use opening dialogue that works as either a first proper conversation or a continuation.
- Devika's later arc can begin after a genuine later meeting, including the Sunday visit or Saturday gathering, rather than requiring only the Thursday folder-return event.
- This does not manufacture the Thursday folder memory or unlock callbacks that depend on that specific event.

Automated coverage verifies the Sunday options with an empty flag set, the Saturday meeting flags, and the later Meera/Devika arc entry conditions. Further recovery review remains active for a player who skips both the Saturday gathering and all Sunday visits; later scheduled first-meeting opportunities must remain available in the wider campaign.


### Sunday route-access correction

The Sunday neighbour detour is now reachable after either the family lake outing or the solo lake outing, not only after choosing to stay home. The player can head home directly or take the lane detour before returning. The home route retains its own direct walk option. This keeps the optional visits discoverable without forcing Candy to abandon the chosen Sunday morning activity.

The Saturday gathering's short greetings now explicitly establish a first encounter with each of Ananya, Meera and Devika when the player attends. A player who skips both the Saturday gathering and the optional Sunday visits still needs a later scheduled first-meeting recovery; that remains part of the wider missed-arc audit.


### Later first-meeting recovery

The wider missed-encounter audit now adds a second safety net: if Candy skips the Saturday gathering and every Sunday neighbour visit, the first scheduled Week Two arc slot becomes a proper first introduction instead of silently withholding the arc. Ananya's recovery is Tuesday morning at her home, Meera's is Monday morning on the green path, and Devika's is Wednesday evening at the tea stall. Each recovery scene contains the core first-stage subject matter and marks the character as met, so later stages remain available without replaying a first-week scene. These are recovery variants, not extra mandatory scenes for players who already met the character.
