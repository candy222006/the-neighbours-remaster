# Chapter 1 Narrative Expansion Tracker

**Status:** In progress  
**Current source:** `src/story/chapter-1.ts`  
**Purpose:** Expand the playable story itself—not inflate the beat count or count mutually exclusive branches as if one player sees all of them.

## Measured baseline

The first audit of the original 102-beat implementation found:

- 4,087 words across all beat text.
- Approximately 3,425 words on the longest single route.
- About 23 minutes of reading on that route at 150 words per minute.

After the Monday, Tuesday and Wednesday narrative passes:

- 126 story beats.
- 6,735 words across all beat text.
- Approximately 5,139 words on the longest single route.
- About 34 minutes of reading on that route at 150 words per minute.
- All 126 beats are reachable from the opening, with every route still converging on the chapter ending.

These counts are automated estimates. They include narration as well as spoken dialogue; they do not include inspection text or time spent considering choices. They are not a claim that the chapter is close to finished.

## Chapter-length target

Aim for approximately **12,000–16,000 words on a representative first-playthrough route**, with meaningful optional scenes that add further content on replay. At 150 words per minute, that is roughly 80–107 minutes of reading before player pauses, exploration and choice consideration. The intended experience is around 1.5–2.5 hours, but actual playtime must be tested rather than inferred from word count alone.

A short route chosen by declining an activity should still feel complete and substantial. Do not force the player into every optional encounter just to hit a timer.

## Completed pass — Monday arrival and first evening

- Added a fuller unpacking and first afternoon sequence.
- Added a choice to help Ajji in the kitchen or rest while she prepares food.
- Added a longer veranda conversation with Ajja, with different routes for talking about recent life, changes around town, or simply settling in quietly.
- Expanded the neighbourhood conversation, the quiet veranda scene and the family dinner exchanges.
- Preserved the low-key tone: no forced emotional confession, no instant transformation and no exposition dump.
- Kept first-person narration and natural Kannada-English code-switching.

## Remaining narrative work

1. **Tuesday — The local rhythm:** Expand the household morning, provision-shop exchange, tea-stall regulars and Ananya's first encounter. Give the shopkeeper and regulars their own conversational rhythm; make Ananya's introduction warm but brief for a believable reason.
2. **Wednesday — Meera's independent day:** Give Meera a fuller conversation rooted in her photography and work, plus a glimpse of her life that does not revolve around Candy. Preserve a valid missed-encounter route.
3. **Thursday — Devika and the market:** Expand the market's everyday activity and Devika's first conversation without turning a returned folder into instant closeness. Give her professional life and boundaries texture.
4. **Friday — A day with room to breathe:** Add substantial domestic and optional scenes, including a meaningful interaction with the grandparents and a small independent neighbour beat.
5. **Saturday — Community morning:** Make the event the first substantial ensemble scene. Let Ananya, Meera and Devika interact with one another, disagree naturally and follow through on their own responsibilities. Player choices should shape which conversations happen.
6. **Sunday — A real close to the week:** Deepen the family outing / solo outing / home routes and add callbacks that reflect the player's actual choices.

## Writing and quality rules

- English remains the main reading language; Kannada-English code-switching is frequent and character-specific.
- Do not append parenthetical translations to every Kannada sentence. Use context, response and action to make meaning clear.
- Every major character has a distinct voice, schedule, priorities and relationships outside Candy.
- Ananya's marriage and children remain part of her real life; Meera has work and independent friendships; Devika has professional commitments and personal boundaries.
- No instant intimacy, forced romance, repetitive compliments or relationship-score grinding.
- Give scenes room to breathe, but cut any line that only repeats information.
- Choices should change tone, information, memories or later callbacks when appropriate. Not every choice needs a numerical relationship effect.
- Optional scenes must be worthwhile, and skipping them must not punish the player.
- Keep the story first-person and the setting grounded in contemporary coastal Karnataka.

## Automated guardrails

The story test suite validates route destinations, reachability, loop-free endings, relationship effects, character presentation metadata, exploration interactions, Kannada-English coverage and a growing minimum narrative length.

The current length test is an early floor, not the final acceptance target. Raise it as each narrative pass is completed. Before calling Chapter 1 complete, calculate the longest and shortest complete routes, review a representative route manually, and test the chapter on a device for actual pacing.
