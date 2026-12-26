import type { CharacterKey, ChoiceEffect, RelationshipStats } from '../types';
import type { CharacterArcChoice, CharacterArcEvent } from './types';

export type FamilyArcKey = 'lakshmi' | 'nandini';

type FamilyArcStage = {
  week: number;
  event: CharacterArcEvent;
};

function effects(
  character: FamilyArcKey,
  changes: Partial<RelationshipStats>,
  memory: string,
  flag: string
): ChoiceEffect[] {
  return [{ character: character as CharacterKey, changes, memory, flag }];
}

function makeChoice(
  character: FamilyArcKey,
  label: string,
  response: string,
  changes: Partial<RelationshipStats>,
  memory: string,
  flag: string
): CharacterArcChoice {
  return { label, response, effects: effects(character, changes, memory, flag) };
}

function makeEvent(
  id: string,
  character: FamilyArcKey,
  speaker: string,
  title: string,
  completeFlag: string,
  text: string,
  choices: CharacterArcChoice[]
): CharacterArcEvent {
  return { id, character: character as CharacterKey, speaker, title, locationId: 'home', completeFlag, text, choices };
}

const lakshmi: FamilyArcStage[] = [
  {
    week: 2,
    event: makeEvent(
      'lakshmi-arc-w2-walk',
      'lakshmi',
      'Lakshmi',
      'A walk that belongs to her',
      'lakshmi-arc-1-complete',
      'Amma answers the video call while she is putting a light shawl over the back of a chair. She has just returned from her evening walk. The flowering tree along her usual route has dropped more petals after the rain, and she turns the camera towards a small photograph she took on the way home. The picture is slightly tilted. She says she was trying not to stop in the middle of the footpath while people were coming past.\n\nShe tells me that the neighbour who walks with her has started taking the longer route on days when neither of them has an errand. They do not always talk. Sometimes they compare what has changed along the road; sometimes they finish the walk with hardly a word. Amma says she used to think a walk needed a purpose to justify the time. Now she looks forward to the part where there is nothing to organise.\n\nA voice in the background asks whether she is coming to see something in the kitchen. Amma replies that she will be there in a minute, then stays on the call. She is not asking me to approve of the routine. She is simply telling me that it has become hers.',
      [
        makeChoice('lakshmi', 'Ask what she likes about the longer route.', 'She thinks for a moment. “There is a stretch where the houses give way to trees. Nobody is asking for anything there. I like that. ಅಲ್ಲಿ ಸ್ವಲ್ಪ ನೆಮ್ಮದಿ ಇರುತ್ತೆ.” She says she may keep that route for days when she has enough time.', { familiarity: 1, trust: 1 }, 'Candy listened as Lakshmi described the evening walk she has made part of her own routine.', 'lakshmi-walk-route'),
        makeChoice('lakshmi', 'Tease her about becoming the family photographer.', '“One photograph,” she says, smiling. “Do not start giving me assignments.” She admits she has been taking more pictures lately, mostly to remember small things rather than to send them to everyone.', { familiarity: 1, respect: 1 }, 'Candy gently teased Lakshmi about the small photographs she has begun taking on her walks.', 'lakshmi-walk-photographs'),
        makeChoice('lakshmi', 'Tell her it sounds good that she has something regular for herself.', '“It is good,” she says, more firmly this time. “I should not have to wait for a free day to do one ordinary thing I enjoy.” She says she intends to keep the walk in her week.', { trust: 1, respect: 1 }, 'Candy recognised that Lakshmi values the walk as personal time, not another family task.', 'lakshmi-walk-own-time')
      ]
    )
  },
  {
    week: 3,
    event: makeEvent(
      'lakshmi-arc-w3-recipe',
      'lakshmi',
      'Lakshmi',
      'Not another rating',
      'lakshmi-arc-2-complete',
      'Amma calls while a notebook is open beside her on the dining table. A page has a list of ingredients, a few crossed-out quantities and a small note in the margin. She explains that she has been trying to get one recipe right—not because anyone asked her to, but because she likes the balance of it and wants to understand why the first version felt too heavy.\n\nNandini has apparently continued her unofficial judging career. Amma laughs as she describes the latest score, then says she has told her daughter that the next attempt will be made together only if Nandini agrees to chop something. “Ratings are easy. Cutting onions is participation. ಒಂದು ಈರುಳ್ಳಿ ಕತ್ತರಿಸಿದ್ರೆ ಸಾಕು.” She is amused, not annoyed.\n\nThe more interesting part, she says, is that she has started writing down what she changes. She used to cook by memory and adjust as she went. Now she wants a version she can return to without having to reconstruct every step. She turns the notebook towards the camera. It is not a polished recipe book. It is a working page with smudged pencil marks and a small question mark beside one ingredient.',
      [
        makeChoice('lakshmi', 'Ask what she changed between the attempts.', 'She points out the quantity she reduced and the order in which she added two ingredients. “I thought I needed more of everything. I actually needed to leave one thing alone.” She sounds pleased that she worked it out herself.', { familiarity: 1, respect: 1 }, 'Candy asked Lakshmi about the decisions behind her recipe rather than treating it as a meal prepared for the family.', 'lakshmi-recipe-process'),
        makeChoice('lakshmi', 'Ask whether Nandini has accepted the chopping assignment.', '“She has negotiated it down to one onion,” Amma says. “Apparently that is a reasonable contribution.” She laughs and says the two of them will manage the rest without turning dinner into a competition.', { familiarity: 1, trust: 1 }, 'Candy shared a light moment with Lakshmi about her ongoing cooking experiments with Nandini.', 'lakshmi-recipe-nandini'),
        makeChoice('lakshmi', 'Tell her to keep the notebook for herself, even if the recipe changes again.', '“That is what I was thinking. It can be useful without becoming a rule.” She closes the notebook and says she likes having a small project that does not need to be finished for anyone else.', { trust: 1, respect: 1 }, 'Candy supported Lakshmi keeping her recipe notes as a personal project rather than a family obligation.', 'lakshmi-recipe-notebook')
      ]
    )
  },
  {
    week: 4,
    event: makeEvent(
      'lakshmi-arc-w4-friendship',
      'lakshmi',
      'Lakshmi',
      'The friend on the other side of the walk',
      'lakshmi-arc-3-complete',
      'Amma is waiting for the kettle when I call. She says her walking companion had to miss a few evenings, so they have been exchanging short messages instead. One day they sent each other photographs of the same flowering tree from opposite ends of the road. Amma shows me both pictures. The angles are different, and one has caught a scooter mirror in the corner. She likes that one better.\n\nShe tells me a little about the neighbour: they began walking together because their routes happened to overlap, then gradually started saving a few minutes for each other. They talk about household things, but not only household things. The neighbour has her own interests and opinions, and sometimes Amma comes home having heard about a book or place she had not thought about before.\n\n“I did not realise how much I missed having a friend nearby who was not asking me to arrange something,” she says. She is careful not to make the friendship sound like a dramatic change. It is a comfortable connection built from repeated ordinary evenings. She has suggested they take the longer route again when the rain eases.',
      [
        makeChoice('lakshmi', 'Ask what they talk about when there is no errand to discuss.', '“Anything, really. A book she is reading, a place she wants to visit, how the road looks after rain. Sometimes we disagree. That is also nice. ಸುಮ್ಮನೆ ಮಾತಾಡೋದಕ್ಕೂ ಚೆನ್ನಾಗಿರುತ್ತೆ.” Amma says the conversation does not need to be useful to be worth having.', { familiarity: 1, trust: 1 }, 'Candy heard Lakshmi describe a friendship that gives her conversation beyond household responsibilities.', 'lakshmi-friendship-conversation'),
        makeChoice('lakshmi', 'Say the two photographs make a good pair.', 'Amma looks at them again. “They do, actually.” She says she might keep them together in her phone album, not because they are perfect but because they show the same place from two ordinary evenings.', { familiarity: 1, respect: 1 }, 'Candy noticed the shared photographs that Lakshmi and her walking friend exchanged.', 'lakshmi-friendship-photos'),
        makeChoice('lakshmi', 'Ask whether she wants to plan another longer walk.', '“We already said we would. I think we will go when the weather settles.” She smiles at the thought, then adds that she likes having a plan that is allowed to change if either of them is tired.', { trust: 1, respect: 1 }, 'Candy recognised Lakshmi’s growing friendship while respecting the unhurried pace of it.', 'lakshmi-friendship-plan')
      ]
    )
  },
  {
    week: 5,
    event: makeEvent(
      'lakshmi-arc-w5-memory',
      'lakshmi',
      'Lakshmi',
      'A familiar house from another angle',
      'lakshmi-arc-4-complete',
      'Amma asks me to turn the camera towards the window. She wants to see the garden at the grandparents’ home at this hour, when the light reaches the veranda before it reaches the back wall. I move slowly so the picture does not blur. She recognises the old bench immediately and asks whether the little brass lamp is still on the shelf inside. I tell her it is.\n\nFor a while she talks about the house as she remembers it from earlier visits: the room being rearranged before relatives arrived, Ajji deciding where everyone would sleep, the veranda becoming the place where conversations continued after dinner. She remembers details I would not have noticed then. A particular curtain, a shelf that used to stand near the doorway, the way the rain sounded against the old awning.\n\nShe says she likes seeing the place through my camera because it is familiar without being frozen in time. The garden has changed. The furniture has moved. Ajja still refuses to replace things that work. She laughs, then becomes thoughtful. “A house keeps changing even when you think you are remembering the same one.” She asks me to show her the view again next time, but says there is no need to send photographs every day.',
      [
        makeChoice('lakshmi', 'Ask which detail she remembers most clearly.', 'She chooses the sound of rain against the awning. “We would all talk louder and pretend we could hear each other perfectly. ಮಳೆ ಬಂದಾಗ ಆ ಶಬ್ದ ಇನ್ನೂ ನೆನಪಿದೆ.” She says the memory is ordinary, which is probably why it stayed.', { familiarity: 1, trust: 1 }, 'Candy invited Lakshmi to share a small, specific memory of the grandparents’ home.', 'lakshmi-memory-rain'),
        makeChoice('lakshmi', 'Tell her the house feels different when she points out what has changed.', '“That is how it should be,” she says. “You should make your own memories there too. It is not a museum.” She is glad the room is becoming familiar to me in its present form.', { trust: 1, respect: 1 }, 'Candy and Lakshmi compared their different memories of the grandparents’ changing home.', 'lakshmi-memory-present'),
        makeChoice('lakshmi', 'Show her the veranda once more and let the conversation rest.', 'She watches quietly for a moment. “That is enough. I can picture the rest.” She says goodnight without turning the call into another list of things to check.', { familiarity: 1, respect: 1 }, 'Candy shared a quiet view of the veranda with Lakshmi without extending the call unnecessarily.', 'lakshmi-memory-quiet')
      ]
    )
  },
  {
    week: 6,
    event: makeEvent(
      'lakshmi-arc-w6-own-rhythm',
      'lakshmi',
      'Lakshmi',
      'A week with room in it',
      'lakshmi-arc-5-complete',
      'Amma calls after returning from her walk. The shawl is back on the chair, and the recipe notebook is closed beside a glass of water. She says the last few weeks have settled into a rhythm: some evenings for walking, some for trying something in the kitchen, and some for doing absolutely nothing that needs to be reported to anyone.\n\nHer friend has suggested visiting a small local garden on a morning when both are free. Amma has not decided which day yet. She says she used to treat plans as commitments that had to be completed exactly as imagined. Now she is learning to leave room for the weather, other people and her own energy. The recipe is still being adjusted. The photographs are still a little crooked. Neither problem is urgent.\n\nShe asks how the town is feeling to me now. I tell her there are still places I have not seen. “Good,” she says. “Then you have not run out of reasons to go outside.” She does not ask me to promise anything. Before the call ends, she says she is glad her own routine has room for these things, and that we have been talking about more than whether I have eaten. The conversation feels like two people catching up on their separate weeks, with the family still comfortably in the background.',
      [
        makeChoice('lakshmi', 'Tell her you like hearing about the things she chooses for herself.', '“I like having them,” she says. “ನನಗೂ ನನ್ನದೇ ಸಮಯ ಬೇಕಲ್ಲ. And I like that you ask without making it sound like I have discovered a new personality.” She laughs, then says she will tell me how the garden visit goes when it happens.', { trust: 1, respect: 1 }, 'Candy recognised Lakshmi’s independent routines as an ordinary and lasting part of her life.', 'lakshmi-rhythm-own-life'),
        makeChoice('lakshmi', 'Ask her to send a photograph from the garden if she goes.', '“Only if the photograph behaves,” she says. She promises nothing about the angle, but she will send one if they make the visit. The call ends with a small joke about crooked pictures.', { familiarity: 1, trust: 1 }, 'Candy left room for a future shared photograph without turning Lakshmi’s outing into an obligation.', 'lakshmi-rhythm-photo'),
        makeChoice('lakshmi', 'Tell her you will call again when you both have something to share.', '“That is a good arrangement,” she says. “Not every call needs a reason.” She says she has to put the kettle on and lets the goodbye stay simple.', { familiarity: 1, respect: 1 }, 'Candy and Lakshmi settled into a more natural pattern of calls that does not depend on a problem or request.', 'lakshmi-rhythm-calls')
      ]
    )
  }
];

const nandini: FamilyArcStage[] = [
  {
    week: 2,
    event: makeEvent(
      'nandini-arc-w2-course',
      'nandini',
      'Nandini',
      'The first session happened',
      'nandini-arc-1-complete',
      'Nandini answers from a desk that looks almost exactly as it did during the last call, except the notebook is open and there are two pages of notes beside it. She says she went to the first session of the weekend design course she had been thinking about. She nearly postponed it again that morning, then decided she was tired of having the same argument with herself. The class was smaller than she expected. Nobody seemed especially confident, which made it easier to ask questions.\n\nShe tells me one thing she learned and immediately adds that she is not suddenly an expert. The useful part was having a short exercise with a clear beginning and end. She made something, received feedback and had to explain why she chose one layout over another. “It was nice to finish a thing in the time I had actually set aside for it. ಒಂದು session ಮುಗಿಸಿದ ಮೇಲೆ, ಇನ್ನೂ ಮಾಡಬಹುದು ಅನ್ನಿಸ್ತು.”\n\nShe has not decided whether she will take another course after this one. For now, she wants to see what she can make with the basics she is learning. The small project she mentioned last week is still on her mind, but she is no longer treating it like a test of whether she can become a different person.',
      [
        makeChoice('nandini', 'Ask what part of the session she enjoyed most.', 'She talks about the exercise where everyone had to make a clear choice with limited space. “It was satisfying to stop adding things and decide what mattered.” She says she wants to try that thinking on her own project.', { familiarity: 1, trust: 1 }, 'Candy asked Nandini what she enjoyed learning in the first session of her weekend course.', 'nandini-course-enjoyed'),
        makeChoice('nandini', 'Tease her for finally making the notebook earn its keep.', '“The notebook is now under probation,” she says. She admits she has written more in it than she expected, though she is not ready to let me inspect every page.', { familiarity: 1, respect: 1 }, 'Candy continued the easy sibling teasing around Nandini’s course notebook.', 'nandini-course-banter'),
        makeChoice('nandini', 'Ask whether she wants to continue with the next session.', '“I think so. I do not need to decide about the whole year. I can just go next weekend and see.” She says making the next step small has helped more than trying to plan everything.', { trust: 1, respect: 1 }, 'Candy supported Nandini’s decision to take her course one session at a time.', 'nandini-course-next')
      ]
    )
  },
  {
    week: 3,
    event: makeEvent(
      'nandini-arc-w3-project',
      'nandini',
      'Nandini',
      'The corner she keeps changing',
      'nandini-arc-2-complete',
      'Nandini props the phone against a stack of books and turns the camera towards one corner of her room. The shelf is still there, but it has moved. A lamp sits beside it, and a small pinboard has been fixed to the wall. The arrangement is not finished. She says she has changed it twice since the last call, mostly because she kept trying to make the corner look like a photograph instead of a place she would actually use.\n\nThe course has given her a few practical ideas, but she has been careful not to copy the examples exactly. She wants the space to hold a notebook, a couple of things she likes looking at and whatever project she is currently working on. There is still a small patch of clutter at the edge of the frame. She notices me looking. “That part is outside the official presentation area.”\n\nShe asks which detail I noticed first, then explains why she moved the lamp. She is not asking me to design the room. She is testing whether the arrangement makes sense to someone who has not spent the last week looking at it.',
      [
        makeChoice('nandini', 'Ask whether the corner works for what she actually does there.', 'She nods and says that was the point of moving the shelf. The notebook is easy to reach, and the light falls across the page without shining into her eyes. “Practical. I know. Very shocking. ಇದನ್ನ ನಿಜವಾಗಿಯೂ ಬಳಸೋಕೆ ಮಾಡಿದ್ದೀನಿ.”', { familiarity: 1, respect: 1 }, 'Candy responded to Nandini’s room project by focusing on how she uses the space.', 'nandini-project-use'),
        makeChoice('nandini', 'Tell her the lamp and pinboard make the corner feel like hers.', 'She looks at the arrangement again. “That is what I wanted. Not expensive, not perfect. Just not a random pile of things.” She says she may leave it alone for a while and see whether it works.', { trust: 1, familiarity: 1 }, 'Candy recognised the personal character Nandini gave her small room project.', 'nandini-project-personal'),
        makeChoice('nandini', 'Point out the one thing you would move, but explain why.', 'She considers the suggestion, then says she will try it before deciding. “I can take feedback without treating it like an instruction. Look at me learning.”', { respect: 1, trust: 1 }, 'Candy gave Nandini specific feedback while leaving the final decision with her.', 'nandini-project-feedback')
      ]
    )
  },
  {
    week: 4,
    event: makeEvent(
      'nandini-arc-w4-time',
      'nandini',
      'Nandini',
      'A full week is still a full week',
      'nandini-arc-3-complete',
      'Nandini calls later than usual. She is sitting on the floor with her back against the bed, and the notebook is closed beside her. She says the course has become part of her weekend, but the rest of the week has not become any less crowded. A few family errands appeared, work took longer than expected, and she found herself trying to fit the small project into the leftover minutes.\n\nShe says she was annoyed with herself for a day, then realised she had started measuring the project by how quickly she finished it. That was never the reason she began. She has decided to keep the course session, leave the room project alone for now and stop promising herself that every evening will be productive. “I can like doing something without turning it into another deadline.”\n\nShe asks how the neighbourhood is going and makes one joke about whether Ajja has finally admitted that the fan is noisy. Then she returns to her own week. She is considering whether to keep a small folder of ideas rather than force herself to complete each one immediately. It sounds less like giving up and more like finding a pace she can live with.',
      [
        makeChoice('nandini', 'Tell her postponing one part is not the same as abandoning it.', '“Exactly. ಎಲ್ಲವನ್ನೂ ಒಂದೇ ಸಲ ಮುಗಿಸಬೇಕಿಲ್ಲ ಅಲ್ವಾ. I think I needed to separate the things I want to keep doing from the things I said I would finish by a certain date.” She sounds relieved to have put the distinction into words.', { trust: 1, respect: 1 }, 'Candy supported Nandini in choosing a sustainable pace instead of treating every interest as a deadline.', 'nandini-time-pace'),
        makeChoice('nandini', 'Ask what she wants to keep from the course even on a busy week.', 'She says she wants to keep making small things and explaining the choices behind them. The course is useful, but the habit of finishing one manageable exercise matters more.', { familiarity: 1, respect: 1 }, 'Candy asked Nandini to identify the part of her creative practice she wants to preserve.', 'nandini-time-practice'),
        makeChoice('nandini', 'Make a joke about her notebook becoming a very patient project manager.', '“It has better boundaries than I do,” she says. She laughs, then adds that she is learning to close it at the end of the evening instead of carrying unfinished plans into bed.', { familiarity: 1, trust: 1 }, 'Candy and Nandini joked about her notebook while acknowledging the need for boundaries around her free time.', 'nandini-time-banter')
      ]
    )
  },
  {
    week: 5,
    event: makeEvent(
      'nandini-arc-w5-finish',
      'nandini',
      'Nandini',
      'Finished, not perfect',
      'nandini-arc-4-complete',
      'Nandini sends a message first this time: a photograph of the corner she has been rearranging. When I call, she is already laughing at the fact that she took six pictures before choosing one. The shelf is in place, the lamp works, and the pinboard has a few notes and small images on it. There is still space left empty. She says she decided not to fill it just to make the photograph look complete.\n\nThe course has finished its current set of sessions. She is pleased with what she learned, although she can name several things she would do differently if she started the project again. She says that is probably a good sign. At the beginning, she kept waiting until she knew enough to start. Now she thinks she learned more by making a small version and changing it as she went.\n\nShe asks whether the corner looks finished. I say it looks used, which seems closer to what she wanted. “That is annoyingly accurate.” She turns the camera back towards herself and says she has kept the notebook open to a fresh page. She has not decided what comes next, and for once she is not in a hurry to fill the space.',
      [
        makeChoice('nandini', 'Tell her leaving some space empty was the right call.', '“I think so too. I wanted room for whatever I am doing next, not a display that has to stay exactly like this.” She says she may change it again eventually, but not because she is dissatisfied.', { respect: 1, trust: 1 }, 'Candy recognised Nandini’s choice to leave room for change in her finished project.', 'nandini-finish-space'),
        makeChoice('nandini', 'Ask which part she is happiest with.', 'She chooses the lamp and the small shelf beneath it. “It is the least impressive part, but I use it every day. ಪರ್ಫೆಕ್ಟ್ ಆಗಿರಬೇಕಿಲ್ಲ, ನನಗೆ ಉಪಯೋಗವಾದರೆ ಸಾಕು.” She says the project worked because it made her routine a little easier.', { familiarity: 1, trust: 1 }, 'Candy asked Nandini what mattered most to her about the finished room project.', 'nandini-finish-favourite'),
        makeChoice('nandini', 'Ask what she would make differently if she started again.', 'She answers immediately, then stops and laughs at herself. “I would measure first. I spent far too long pretending the shelf would fit because I wanted it to.” She has already written that down as a lesson.', { familiarity: 1, respect: 1 }, 'Candy heard Nandini reflect on what she learned by completing her own small project.', 'nandini-finish-learning')
      ]
    )
  },
  {
    week: 6,
    event: makeEvent(
      'nandini-arc-w6-next',
      'nandini',
      'Nandini',
      'Something else on the list',
      'nandini-arc-5-complete',
      'Nandini calls while she is sorting a few photographs and notes on her desk. She says she has not signed up for another course yet. She wants to keep using what she learned for a while before collecting another set of lessons. There are two ideas in her notebook: one is a small creative project with a visual element she could finish over a few weekends; the other is something she would like to learn from a person rather than a class. She has not chosen between them.\n\nShe asks whether I remember how close she came to postponing the course at the start. She says the part she remembers most is not the advice. It is that she had already made the decision herself and mostly needed to stop negotiating with it. She laughs at how serious she sounds, then flips to another page and shows me a rough sketch.\n\nShe is still busy. There are still family things to do, and the room will probably be rearranged again. But she has stopped treating her own interests as things that can only happen after everything else is finished. She asks what I have been doing with my own time, then quickly adds that I do not have to give her a progress report. “I am just curious. You can also say you spent the afternoon doing absolutely nothing.”',
      [
        makeChoice('nandini', 'Ask which idea she is leaning towards today.', 'She says the visual project is easier to begin, but the other idea keeps returning to her. “I will probably try the small one first. Not because it is more important. Just because I can start it this weekend.”', { familiarity: 1, respect: 1 }, 'Candy listened as Nandini chose a next creative step on her own terms.', 'nandini-next-choice'),
        makeChoice('nandini', 'Tell her she does not need to turn every interest into a course.', '“I know. I think I finally believe that. ಒಂದೊಂದಾಗಿ ನೋಡ್ತೀನಿ.” She says she likes learning with other people, but she also likes experimenting without needing a certificate or a timetable.', { trust: 1, respect: 1 }, 'Candy recognised Nandini’s growing confidence in pursuing interests without making them obligations.', 'nandini-next-own-terms'),
        makeChoice('nandini', 'Ask what she is curious about in your week.', 'She asks about the people you have met and whether the lake still looks different after rain. The conversation moves between both lives, with neither of you needing to make the other one the subject for the whole call.', { familiarity: 1, trust: 1 }, 'Candy and Nandini shared an easy conversation about their separate lives and interests.', 'nandini-next-mutual')
      ]
    )
  }
];

const familyArcs: Record<FamilyArcKey, FamilyArcStage[]> = { lakshmi, nandini };

export function getFamilyCharacterArcEvent(
  character: FamilyArcKey,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const stages = familyArcs[character];
  for (const stage of stages) {
    if (has(flags, stage.event.completeFlag)) continue;
    if (week < stage.week) return null;
    return stage.event;
  }
  return null;
}

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

/**
 * Resolves a family-call choice to the continuing story, if that family member
 * has an active multi-week arc. Raghav and Arjun intentionally remain short
 * supporting calls and therefore resolve to null.
 */
export function getFamilyCallArcEvent(
  choiceFlag: string,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  if (choiceFlag === 'personal-call-lakshmi') {
    return getFamilyCharacterArcEvent('lakshmi', flags, week);
  }
  if (choiceFlag === 'personal-call-nandini') {
    return getFamilyCharacterArcEvent('nandini', flags, week);
  }
  return null;
}
