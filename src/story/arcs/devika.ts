import type { ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcChoice, CharacterArcEvent } from './types';

export type DevikaArcEvent = CharacterArcEvent;

const teaDays: WorldDay[] = ['WEDNESDAY', 'FRIDAY', 'SUNDAY'];

function effect(changes: Partial<RelationshipStats>, memory: string, flag: string): ChoiceEffect[] {
  return [{ character: 'devika', changes, memory, flag }];
}

export function getDevikaArcEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  stats: RelationshipStats,
  week = 1
): DevikaArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  const atTea = locationId === 'tea' && period === 'EVENING' && teaDays.includes(day);
  const atMarket = locationId === 'market' && day === 'THURSDAY' && period === 'MORNING';
  if (has('devika-arc-complete')) return null;
  if (!has('returned-devika-folder') && !has('met-devika')) {
    if (week < 2 || !atTea) return null;
    return {
      id: 'devika-first-meeting-recovery', character: 'devika', speaker: 'Devika',
      title: 'A quiet conversation after work', locationId: 'tea', completeFlag: 'devika-arc-1-complete',
      text: 'Devika has a slim folder beside her tea, held closed by a neat elastic band. She looks up as I approach. “You are Srinivasa uncle’s grandson, aren’t you? I’m Devika Menon. I work in legal consulting nearby and help the residents’ association with some of its paperwork.” She moves the folder away from the edge of the table. “Nothing especially dramatic. Mostly making sure people understand what they are agreeing to before they sign.” The tea-stall owner sets down her cup and asks whether she wants the usual. She nods, then turns back to me. “I am trying to keep this break separate from work. But I can spare a minute. How are you finding the neighbourhood?”',
      choices: [
        { label: 'Ask what makes a shared agreement difficult to explain.', response: '“People hear a familiar word and assume it means the same thing to everyone. Clear wording takes longer than people expect.”', effects: effect({ familiarity: 1, respect: 1 }, 'Candy asked Devika how she makes shared agreements understandable during their first proper conversation.', 'met-devika') },
        { label: 'Ask whether residents usually understand what they are signing.', response: '“Not always. My job is to explain the options and their consequences, not to choose for them.”', effects: effect({ trust: 1, familiarity: 1 }, 'Candy heard Devika explain the boundary between legal guidance and making a decision for residents.', 'met-devika') },
        { label: 'Wish her a peaceful break and let her return to her tea.', response: '“Thank you. A quiet cup of tea is becoming a rare professional resource.”', effects: effect({ respect: 1 }, 'Candy respected Devika’s time during their first proper conversation.', 'met-devika') }
      ]
    };
  }

  if (!has('devika-arc-1-complete')) {
    if (!atTea) return null;
    const callbacks = [
      has('devika-plain-language-talk')
        ? 'She remembers that I asked about plain language. “You were right. If the residents cannot explain the agreement back to me, the wording is not finished.”'
        : '',
      has('devika-client-pressure-talk')
        ? 'She recalls our earlier conversation about clients who want a particular answer. “The same thing happens in a residents’ meeting, only with more people talking at once.”'
        : '',
      has('saturday-contribution-devika')
        ? 'She thanks me for checking the sign-up sheet on Saturday. “You caught the duplicate address before I sent the list around.”'
        : '',
      has('saturday-contribution-rota')
        ? 'She has kept the clear copy of the watering rota we wrote together. “That was a useful afternoon. Nobody has asked me which version is current since.”'
        : ''
    ].filter(Boolean).join(' ');
    return {
      id: 'devika-arc-tea',
      character: 'devika',
      speaker: 'Devika',
      title: 'A document everyone can understand',
      locationId: 'tea',
      completeFlag: 'devika-arc-1-complete',
      text: 'Devika has a slim folder beside her tea, held closed by a neat elastic band. “The residents’ association has asked me to review a short maintenance agreement for the shared spaces. It covers the path, the noticeboard and the small garden corner. Nothing dramatic, but the wording has to be clear before anyone agrees to it.” She turns the folder so I can see a page covered in careful annotations. “The difficult part is not writing a formal sentence. It is making sure everyone understands what they are agreeing to, including what they are not agreeing to.” ' + (callbacks ? callbacks + ' ' : '') + 'She takes a sip of tea. “I can explain the options. I cannot make the decision for them. That distinction is taking longer to communicate than the document itself.”',
      choices: [
        {
          label: has('devika-plain-language-talk') ? 'Ask how she plans to make the agreement easier to explain.' : 'Ask what usually makes a shared agreement confusing.',
          response: '“People hear a familiar word and assume it means the same thing to everyone. I am preparing a plain-language summary beside the formal version, so nobody has to guess.”',
          effects: effect({ familiarity: 1, respect: 1 }, 'Candy asked Devika how she makes shared agreements understandable to residents.', 'devika-arc-plain-language')
        },
        {
          label: 'Offer to help organise the residents’ questions before the meeting.',
          response: '“That would be useful if you can keep the questions in their own words. I do not want to tidy them so much that the original concern disappears.”',
          effects: effect({ trust: 1, familiarity: 1 }, 'Candy offered practical help organising residents’ questions without speaking for them.', 'devika-arc-organised-questions')
        },
        {
          label: 'Wish her luck and let her finish her tea in peace.',
          response: '“Thank you. A quiet cup of tea is becoming an increasingly rare professional resource.”',
          effects: effect({ respect: 1 }, 'Candy respected Devika’s time and did not turn her break into another consultation.', 'devika-arc-respected-time')
        }
      ]
    };
  }

  if (!has('devika-arc-2-complete')) {
    if (!atMarket) return null;
    const callback = has('devika-arc-plain-language')
      ? 'She has brought the plain-language summary I asked about and placed it beside the formal agreement.'
      : has('devika-arc-organised-questions')
        ? 'She has sorted the residents’ questions into a list, keeping their original wording beside each point.'
        : 'She has two versions of the agreement open on the counter and is checking that the summary matches the formal wording.';
    return {
      id: 'devika-arc-market',
      character: 'devika',
      speaker: 'Devika',
      title: 'Fair does not always mean identical',
      locationId: 'market',
      completeFlag: 'devika-arc-2-complete',
      text: 'Devika is standing beneath the market awning with a folder tucked safely inside her tote. ' + callback + ' Two residents have different ideas about how the shared maintenance cost should be divided. One wants every household to contribute the same amount. Another thinks the people who use the space most should contribute more. Devika listens to both, then points to the paragraph that explains what the association is actually allowed to decide. “I can clarify the choices and their consequences. I cannot quietly turn my preference into a rule and call it legal guidance.” She looks at me. “How would you help them move forward without making the decision for them?”',
      choices: [
        {
          label: 'Ask her to explain the options in plain language, including the trade-offs.',
          response: '“That is what I will do. Once the trade-offs are visible, the residents can decide which one they can live with.”',
          effects: effect({ respect: 1, trust: 1 }, 'Candy supported Devika’s role in explaining options without choosing for the residents.', 'devika-arc-respected-autonomy')
        },
        {
          label: 'Suggest collecting each household’s questions before the vote.',
          response: '“A written list would help. It gives quieter residents a chance to raise something without having to interrupt the loudest person in the room.”',
          effects: effect({ familiarity: 1, trust: 1 }, 'Candy helped Devika make room for every resident to ask questions.', 'devika-arc-question-round')
        },
        {
          label: 'Tell her to choose the fairest option and put an end to the argument.',
          response: '“I understand the temptation. But if I choose for them, they will blame the advice instead of owning the decision. I will not do that.”',
          effects: [{ character: 'devika', changes: { trust: -1, respect: -1 }, memory: 'Candy asked Devika to decide the residents’ shared policy for them.', flag: 'devika-arc-pressured-decision' }]
        }
      ]
    };
  }

  if (!has('devika-arc-3-complete')) {
    if (!atTea) return null;
    return {
      id: 'devika-arc-boundaries',
      character: 'devika',
      speaker: 'Devika',
      title: 'Knowing where your responsibility ends',
      locationId: 'tea',
      completeFlag: 'devika-arc-3-complete',
      text: 'Devika arrives later than usual, with her folder finally closed. “The meeting is scheduled. Everyone has the summary, and they have had time to send questions before they arrive.” She sounds relieved, but not triumphant. “I used to think being competent meant being available whenever someone needed an answer. That is not sustainable. After my divorce, people had an opinion about nearly every decision I made. I learned that explaining a choice is not the same as handing the choice over.” She lets that sit for a moment, then adds, with a dry smile, “I am still practising the distinction. Some days better than others.”',
      choices: [
        {
          label: 'Tell her she can help people without carrying their decisions for them.',
          response: '“Exactly. I can make the options clearer. The responsibility for choosing still belongs to the people involved.”',
          effects: effect({ respect: 1, trust: 1 }, 'Candy understood Devika’s boundary between professional guidance and personal responsibility.', 'devika-arc-respected-boundary')
        },
        {
          label: 'Offer to help with meeting logistics so she can focus on the document.',
          response: '“That would help. If you can make sure everyone has the same copy, I can spend the meeting answering the actual questions.”',
          effects: effect({ trust: 1, familiarity: 1 }, 'Candy offered practical support that left Devika in control of her professional work.', 'devika-arc-practical-support')
        },
        {
          label: 'Ask whether her divorce is why she is so careful about decisions.',
          response: '“I mentioned it because it is part of my life, not because I want to examine it over tea. I would rather leave the details there.”',
          effects: [{ character: 'devika', changes: { trust: -1, respect: -1 }, memory: 'Candy asked Devika to explain personal details she had not offered to discuss.', flag: 'devika-arc-crossed-boundary' }]
        }
      ]
    };
  }

  if (!atTea) return null;
  let ending = 'professional-respect';
  let endingText = 'The residents reach a decision after the questions have been answered. The agreement is shorter than the first draft and clearer about who is responsible for what. Devika checks the final copy, then closes the folder. “It is not perfect, but everyone understands what they have agreed to. That is a much better place to start.” She thanks me for being part of the process. She looks less like someone carrying the entire meeting on her shoulders and more like someone whose work has been allowed to do what it is meant to do.';
  if (has('devika-arc-crossed-boundary') || has('devika-arc-pressured-decision')) {
    ending = stats.respect >= 3 ? 'repaired-boundary' : 'cordial-distance';
    endingText = ending === 'repaired-boundary'
      ? 'The agreement is settled, and Devika has kept the conversation focused on the work since our earlier awkward exchange. “I appreciate that you did not keep asking,” she says. “I can be open about some things without making every part of my life available for discussion.” The professional respect is still there, and the personal boundary is clearer. We part on comfortable terms, with trust allowed to rebuild naturally.'
      : 'The agreement is settled, and Devika thanks me for the help I gave. She is courteous, but keeps the conversation on the document and the residents’ decision. I understand why. I had asked her to make a choice that belonged to the residents, or explain something personal she had not offered. She has not turned it into an argument. She has simply kept the boundary in place.';
  } else if (has('devika-arc-practical-support') || (has('saturday-contribution-rota') && stats.trust >= 1)) {
    ending = 'trusted-ally';
    endingText = 'The agreement is settled, and the residents have a clear copy of the final terms. Devika asks whether I would be willing to help keep the noticeboard updated when a new version is posted. “You are careful with details, and you do not try to make decisions for other people. That is useful.” It is a small responsibility, but she is trusting me with something that will matter after this conversation ends.';
  } else if (has('devika-arc-respected-autonomy') || has('devika-arc-question-round') || has('devika-arc-respected-boundary')) {
    ending = 'professional-respect';
    endingText = 'The residents reach a decision after the questions have been answered. Devika gives them the final copy and asks them to read it once more before signing. “They understood what they agreed to. That is the important part.” She thanks me for supporting the process without trying to take it over. Our conversations are still measured, but there is a new ease in them: she knows I respect the line between helping and deciding.';
  }

  const choices: CharacterArcChoice[] = has('devika-arc-crossed-boundary') || has('devika-arc-pressured-decision')
    ? [
        {
          label: 'Acknowledge that you asked her to carry something that was not hers to decide.',
          response: '“Thank you. I do not mind disagreement. I mind being asked to take responsibility away from the people who should have it.”',
          effects: effect({ respect: 1 }, 'Candy acknowledged Devika’s professional and personal boundaries.', 'devika-arc-apologised')
        },
        {
          label: 'Thank her for clarifying the boundary and leave it there.',
          response: '“That is fine. We can leave the rest to the residents and get on with our evenings.”',
          effects: effect({ respect: 1 }, 'Candy accepted Devika’s boundary without asking for further explanation.', 'devika-arc-accepted-boundary')
        }
      ]
    : [
        {
          label: 'Offer to help keep the noticeboard copy current.',
          response: '“I will send you the final version when it is approved. Please do not let anyone pin up the old one again.”',
          effects: effect({ trust: 1, familiarity: 1 }, 'Candy offered to help keep the residents’ information current.', 'devika-arc-noticeboard')
        },
        {
          label: 'Tell her the residents seemed more confident after the explanation.',
          response: '“They asked better questions once they knew what the words meant. That is usually a good sign.”',
          effects: effect({ respect: 1 }, 'Candy recognised Devika’s work in making the residents’ decision understandable.', 'devika-arc-recognised-work')
        }
      ];

  return {
    id: 'devika-arc-ending',
    character: 'devika',
    speaker: 'Devika',
    title: 'A decision that belongs to them',
    locationId: 'tea',
    completeFlag: 'devika-arc-complete',
    ending,
    text: endingText,
    choices
  };
}


export function getDevikaMainlineEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): DevikaArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  if (
    week !== 2 ||
    day !== 'THURSDAY' ||
    period !== 'EVENING' ||
    locationId !== 'devika-home' ||
    !has('met-devika') ||
    has('c2-43-complete') ||
    has('c2-43-missed')
  ) return null;

  const text = [
    'Devika has a draft open on her tablet. It is shorter than the first version, with three headings: access, upkeep and decisions. A second page contains a few notes from a conversation with residents who are trying to understand what the temporary layout means for them.',
    '“I have tried to keep the document to things residents can actually agree to. It does not decide who is allowed to sit on a bench. It says what is being tried, how a concern can be raised and when the residents might look at the arrangement again.”',
    'She scrolls down. There is a sentence about contributions. She has crossed out a line that made the shared-space arrangement sound compulsory.',
    '“If people agree to share a small cost, the agreement should say what happens when someone cannot contribute that month. It should not pretend that everyone has the same income or the same availability.”',
    'She says she is not trying to turn a temporary layout trial into a legal document. She wants the wording to be plain enough that a resident can understand what is being asked without needing to interpret a hidden obligation.',
    'She reads one sentence aloud: “Residents will keep the square clear and make sure the shared area is maintained.”',
    '“It sounds reasonable. But what does it ask someone to do? Does it mean not leaving things in the walking route? Does it mean every household has to take a turn? Does it mean a person who notices a loose paving stone is expected to repair it?”',
    'She replaces it with a narrower sentence: “Please keep the marked walking route clear. If you notice a maintenance concern, report it through the agreed channel. No resident is expected to carry out repairs.”',
    'She pauses at the last phrase.',
    '“I want to keep that sentence. Not because I think people are careless. Because people are often generous, and a vague request can make generosity feel like a duty.”',
    'She has also written a note about exceptions. A resident has asked whether a household that is away for a week could be excused from any future shared maintenance task. Another resident wondered whether that would make a later arrangement unfair to people who remain nearby.',
    'Devika says the residents have not agreed to a general maintenance rota. The plant-watering sheet from the planting morning is a separate, limited arrangement: it covers the volunteered watering days, not repairs or wider upkeep of the square. The residents are discussing a temporary layout and a possible way to raise concerns; they have not accepted a broader maintenance schedule.',
    '“An exception is not a loophole if the arrangement was never compulsory.”',
    'She wants to avoid writing rules for a system that does not exist. At the same time, she does not want to dismiss the underlying concern. If the residents later agree to a small shared task, they will need to decide what happens when someone is away or unable to help.',
    'She asks what the draft should make clear first. I look at the page again. The wording should protect people from being quietly assigned a responsibility, but it should also be useful to someone who arrives halfway through the afternoon and needs to know where to walk.',
  ].join('\n\n');

  const sharedAfterChoice = [
    'She listens without turning the conversation into a legal lecture. The residents have not agreed to maintain the square as a group. The current trial is about a temporary layout, a clear walking route and a way to raise concerns. The paper should not turn that into a promise to repair anything.',
    'She scrolls back to the first page. The draft now says what is being tested, what residents can do if they notice a concern, and what has not been agreed. It does not name a coordinator, promise a contact response time or set a review date that the residents have not chosen.',
    'She asks me to read the document as if I have missed every earlier conversation. I understand that the bench position is temporary, the walking route should remain clear, and residents have not agreed to maintain the square as a group.',
    'I still do not know who will receive comments. Devika agrees that this is a real gap. She will not fill it with her own name just because she wrote the draft.',
    '“A document can say what is known. It should also be honest about what is still undecided.”',
    'She saves the revised version. She will send the wording to the residents who are reviewing the trial, but she does not announce it as a final agreement. The residents still own the decision. Devika’s contribution is to make the options and limits understandable.',
    'A second note beside the tablet raises a practical question: can someone set a bag down beside the bench while waiting for another person? Devika says the answer depends on whether the bag blocks the marked route. A broad instruction to keep the whole area clear could make people think nobody is allowed to pause; a blanket permission could ignore the person trying to pass.',
    'She adds one short note for the residents reviewing the layout: the temporary route must be visible enough for someone arriving halfway through the afternoon to understand where to pass. A bicycle left beside the wall raises the same practical question, so she records it as something to assess in the actual space rather than answering from the wording alone. The draft can clarify the principle, but the line on the ground must make it usable.',
    'The conversation turns briefly to her own evening. She has other work to finish and does not intend to spend the whole night revising a document for a trial that is still changing.',
    '“Are you satisfied enough to let the residents read it?”',
    '“Satisfied enough to let people read it. Not so satisfied that I think it cannot change.”',
    'She closes the tablet and asks whether I want tea. The draft can wait until the next conversation.',
    'The scene ends with a document that is clearer but not final. Devika has not become the neighbourhood’s lawyer, secretary or permanent coordinator. She has made the current question easier to discuss.'
  ].join('\n\n');

  const sharedFlags: ChoiceEffect[] = [
    { flag: 'c2-devika-agreement-complete' },
    { flag: 'c2-devika-exception-complete' }
  ];
  const options: CharacterArcChoice[] = [
    {
      label: 'Keep the exception visible rather than hiding it in a footnote.',
      response: '“If people cannot contribute every time, they should know that before they agree. The exception should be part of the explanation, not something people have to ask permission to use.” Devika adds a plain sentence that any future voluntary arrangement needs a way for people to say they are unavailable without being treated as unreliable.' + ' ' + sharedAfterChoice,
      effects: [...effect({ trust: 1, respect: 1 }, 'Candy asked Devika to keep exceptions visible and explain that future voluntary contributions can be declined.', 'c2-devika-clear'), ...sharedFlags]
    },
    {
      label: 'Separate the current trial from any future maintenance agreement.',
      response: '“They are testing the layout now. The plant-watering sheet does not mean they have agreed to a maintenance rota.” Devika moves the contribution paragraph into a separate section marked as not part of the current trial.' + ' ' + sharedAfterChoice,
      effects: [...effect({ familiarity: 1, respect: 1 }, 'Candy asked Devika to separate the current layout trial from any future maintenance agreement.', 'c2-devika-sequence'), ...sharedFlags]
    },
    {
      label: 'Keep the document short enough that people will actually read it.',
      response: '“Brevity is useful only if it does not conceal a real obligation.” Devika removes repeated wording but keeps the sentence that protects people from being assigned repairs.' + ' ' + sharedAfterChoice,
      effects: [...effect({ familiarity: 1, respect: 1 }, 'Candy supported concise wording that keeps real obligations explicit.', 'c2-devika-plain'), ...sharedFlags]
    },
    {
      label: 'Ask whether a task-based arrangement would be easier to swap.',
      response: '“That could work later. But we should not design a rota before the residents decide they want one.” Devika writes the idea in a separate note for a future discussion, not in the current trial notice.' + ' ' + sharedAfterChoice,
      effects: [...effect({ trust: 1, respect: 1 }, 'Candy suggested a task-based arrangement as a possible future option, without treating it as an agreed rota.', 'c2-devika-task-swap'), ...sharedFlags]
    }
  ];

  return {
    id: 'c2-43-devika-agreement-boundary',
    character: 'devika',
    speaker: 'Narration',
    title: 'What an agreement can actually promise',
    locationId: 'devika-home',
    completeFlag: 'c2-43-complete',
    text,
    choices: options
  };
}



export function getDevikaPersonalWorkBoundaryEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): DevikaArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  if (
    week !== 3 ||
    day !== 'TUESDAY' ||
    period !== 'EVENING' ||
    locationId !== 'devika-home' ||
    !has('met-devika') ||
    has('c2-53-complete') ||
    has('chapter-two-complete')
  ) return null;

  return {
    id: 'c2-53-devika-work-boundary',
    character: 'devika',
    speaker: 'Narration',
    title: 'The question that can wait until morning',
    locationId: 'devika-home',
    completeFlag: 'c2-53-complete',
    requiresCharacterPresence: true,
    text: [
        "Devika is at the dining table with a laptop open and a notebook beside it. A glass of water sits near the edge. She is reading a printed page with a pencil resting across the margin, comparing it with something on the screen.",
        "She looks up when I arrive.",
        "**DEVIKA:** I'm almost done. Unless this page has decided to become longer while I wasn't looking.",
        "She saves the document and closes one tab. Another remains open with a few lines highlighted. She says she is checking a client's draft before sending it back tomorrow. The question is small, but the answer depends on a paragraph she has not finished reviewing.",
        "Her phone vibrates. She glances at the message and turns the screen towards herself again.",
        "**DEVIKA:** That's the same question in a different sentence.",
        "I ask what the client wants.",
        "She explains that the client has asked whether a change to one line is acceptable. The message ends with *should only take a minute*. Devika gives a quiet laugh, not an angry one.",
        "**DEVIKA:** It might take a minute to type. It might take twenty minutes to understand what the minute is attached to.",
        "She turns the printed page towards me, though she keeps one finger over the client's details. The sentence in question is short. One version says that a request *may be considered*; the suggested edit says it *will be accommodated*. The difference is only a couple of words, but the second version sounds like a promise.",
        "**DEVIKA:** If I say the change is fine without reading the paragraph around it, I might be approving something the rest of the document cannot support.",
        "She points to the sentence above it. That one describes the conditions under which the request can be made. The next paragraph explains who has to review it. The client's edit would skip over both and make the outcome sound automatic. Devika is not saying the request should be refused. She is saying the wording needs to match the process the document actually describes.",
        "I ask whether she can simply replace the sentence with something clearer.",
        "**DEVIKA:** Probably. But I need to know whether the client wants to change the process or only the wording. Those are different jobs, and I shouldn't quietly do the first while they're asking me to do the second.",
        "She makes a small mark beside the paragraph and leaves the proposed sentence untouched. The question is now clear enough to review tomorrow, but not something she can answer responsibly from a message preview.",
        "She says the request is reasonable. The client is trying to finish their own work and remembered the question late. But she has already said she will review the whole draft tomorrow. If she answers this line now without reading the surrounding section, she may give an answer that sounds more certain than it is.",
        "**CANDY:** Then don't answer it tonight.",
        "**DEVIKA:** I don't need to answer it tonight. I should probably let them know I've seen it, though.",
        "She opens the message again. There is a second line: *Sorry, just thought I'd ask while I remembered.*",
        "Devika reads it twice, then sets the phone beside the notebook.",
        "**DEVIKA:** I've done that to people. Sent something because I was afraid I'd forget, then realised it was late. Now I try to say whether I need an answer or whether I'm just leaving a note.",
        "She types a short reply: she has seen the question, will check it with the full paragraph tomorrow, and will get back to the client after that. She reads it once before sending. No apology, no long explanation, no promise to look at it before bed.",
        "The phone goes face down.",
        "**DEVIKA:** That's better. They know it hasn't disappeared, and I haven't pretended to review something I haven't reviewed.",
        "She closes the laptop. The document will still be there in the morning. For a moment she looks as though she might reopen it, then reaches for the glass instead.",
        "**CANDY:** Do you always find it difficult to stop?",
        "**DEVIKA:** Not always. Just when something is nearly finished. That's when I start convincing myself that another ten minutes will make the whole thing disappear.",
        "She says she likes her work. She likes reading something carefully and finding the one sentence that makes the rest of a document clearer. But she has learned that being reliable does not mean being available every minute. A rushed answer can create more work for both people.",
        "She does not turn this into a lecture. She puts the pencil in the notebook, closes it and asks whether I have eaten. I say I have. She offers tea, and I accept.",
        "While the water heats, she steps out onto the balcony. A small pot has been pushed close to the edge, where rain has been reaching it. She moves it back and turns it so the newer leaves face the light.",
        "**DEVIKA:** This one has been pretending to die for a month. Now it has decided to continue.",
        "I ask whether she knows what it is called.",
        "**DEVIKA:** I did. I have a note somewhere. The plant seems to be doing perfectly well without my remembering its name.",
        "She checks the soil with one finger. The balcony has a handful of plants in mismatched containers. Some were bought because she liked how they looked; others were given to her. She says she used to bring home anything that caught her eye, then wonder why it struggled in the conditions she had. Now she asks what a plant needs before deciding where it belongs.",
        "**CANDY:** More research before acquisition?",
        "**DEVIKA:** Don't make it sound like a procurement department.",
        "She smiles and moves the pot a little farther from the rain. One leaf has a small tear near its edge. She notices it, but does not remove it.",
        "**DEVIKA:** I used to cut every damaged leaf off. Now I wait a bit. Sometimes the plant sorts itself out.",
        "The water finishes heating. We take the tea inside. Devika leaves her phone where it is and sits down without opening the laptop again. The conversation moves to the weather and the plants; the client is not mentioned again.",
        "A paperback lies beside the notebook. Its cover is worn along one edge, and a folded receipt is marking a page near the middle. Devika notices me looking at it and moves the book away from the damp ring left by her glass.",
        "**CANDY:** Were you reading before the message came?",
        "**DEVIKA:** I was trying to. Then I made the mistake of checking my phone.",
        "She opens the book to the marked page, reads a few lines silently and closes it again.",
        "**CANDY:** Not good?",
        "**DEVIKA:** I haven't decided. That's why I'm supposed to keep reading.",
        "She says she prefers something she can put down without having to remember a list of details. After a day spent checking wording, she does not always want another thing that asks her to concentrate in the same way. Sometimes she reads three pages. Sometimes she reads thirty. She does not count either as a failed evening.",
        "**CANDY:** So the book doesn't get a deadline.",
        "**DEVIKA:** It would be a very poor book if it started sending reminders.",
        "The reply is dry enough that I laugh. She opens it again, but does not immediately return to the page. She asks whether I have found a quiet place in the house where I can sit without being interrupted. I say the veranda is usually quiet, though somebody is almost always moving through the kitchen. She says that sounds like a useful kind of quiet: not empty, just familiar.",
        "She reads another few lines while I finish my tea. The silence does not feel like a conversation that has run out. It is simply a few minutes in which neither of us needs to fill the room with something to say.",
        "Before I leave, her phone lights up once. She glances at it. It is only a reminder she set for the next morning.",
        "**DEVIKA:** Aytu. Tomorrow is soon enough.",
        "She puts the phone aside and returns to her tea. The work is still there, but the evening belongs to something else now."
    ].join('\\n\\n'),
    choices: [{
      label: 'Continue.',
      response: 'The client question can wait until morning. For now, the evening belongs to the tea and the book.',
      effects: []
    }]
  };
}

export function getDevikaChapterTwoEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): DevikaArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  if (
    week < 2 ||
    (week === 2 && day === 'TUESDAY') ||
    (week === 3 && day === 'TUESDAY') ||
    !has('met-devika') ||
    locationId !== 'devika-home' ||
    period !== 'EVENING' ||
    !['TUESDAY', 'THURSDAY'].includes(day) ||
    has('c2-devika-agreement-complete')
  ) return null;

  const folderContext = has('returned-devika-folder')
    ? 'The folder I returned is beside her tablet, but the new agreement is a separate document.'
    : 'Her tablet is open beside a short list of questions gathered from the residents.';
  const arcContext = has('devika-arc-plain-language')
    ? 'The headings follow the plain-language approach she showed me earlier.'
    : has('devika-arc-organised-questions')
      ? 'She has arranged the questions by who needs to answer them, not by who speaks loudest.'
      : has('devika-arc-respected-autonomy')
        ? 'She has kept the final decisions with the residents, not with herself.'
        : '';
  const boundaryWasCrossed = has('devika-arc-crossed-boundary') || has('devika-arc-pressured-decision');
  const boundaryWasRepaired = boundaryWasCrossed && (
    has('devika-arc-apologised') || has('devika-arc-accepted-boundary')
  );
  const boundaryContext = boundaryWasCrossed && !boundaryWasRepaired
    ? 'She keeps the conversation formal and asks for a factual read, not a personal opinion.'
    : boundaryWasRepaired
      ? 'She is still precise about boundaries, but she turns the tablet towards me and lets me read the paragraph.'
      : 'She turns the tablet slightly towards me.';

  return {
    id: 'c2-devika-agreement',
    character: 'devika',
    speaker: 'Devika',
    title: 'Plain language, no trapdoors',
    locationId: 'devika-home',
    completeFlag: 'c2-devika-agreement-complete',
    text: 'Devika has a short draft open on her tablet. Three headings sit above the notes: access, upkeep and decisions. ' +
      folderContext + ' ' + arcContext + ' ' + boundaryContext +
      ' She scrolls to the paragraph about contributions. “I do not want a voluntary arrangement to sound compulsory. If someone cannot contribute one month, that needs to be clear without asking them to explain private circumstances.” She taps the next line. “And we should be clear who checks the bench and who calls someone if a stone starts moving. Otherwise the person who notices it becomes responsible for fixing it.”',
    choices: [
      {
        label: 'Keep the exception visible rather than hiding it in a footnote.',
        response: '“Yes. If the exception matters, it belongs where people will see it. Nobody should have to explain a private difficulty just to use a bench.”',
        effects: effect({ trust: 1, respect: 1 }, 'Candy asked Devika to keep the exception for residents who cannot contribute visible in the shared-space agreement.', 'c2-devika-clear')
      },
      {
        label: 'Put responsibilities before any question of money.',
        response: '“Exactly. First who checks the bench, then who calls for help, and only then whether residents choose to share a cost.”',
        effects: effect({ familiarity: 1, respect: 1 }, 'Candy suggested that the shared-space agreement define responsibilities before discussing contributions.', 'c2-devika-sequence')
      },
      {
        label: 'Keep it short, but do not soften the obligations.',
        response: '“That is the balance. Short enough to read; clear enough that nobody can mistake what they agreed to.”',
        effects: effect({ familiarity: 1, respect: 1 }, 'Candy supported a concise agreement that keeps its actual obligations explicit.', 'c2-devika-plain')
      }
    ]
  };
}


export function getDevikaExceptionEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): DevikaArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  if (
    week < 3 ||
    !has('met-devika') ||
    !has('c2-devika-agreement-complete') ||
    locationId !== 'devika-home' ||
    day !== 'THURSDAY' ||
    period !== 'EVENING' ||
    has('c2-devika-exception-complete')
  ) return null;

  const earlierApproach = has('c2-devika-clear')
    ? 'The exception is still visible in the main text of the draft.'
    : has('c2-devika-sequence')
      ? 'The draft still separates practical responsibilities from any question of shared costs.'
      : has('c2-devika-plain')
        ? 'The wording is short, but it still says plainly what is voluntary and what is not.'
        : 'She has kept the revised draft beside the notes from the residents.';

  return {
    id: 'c2-devika-exception',
    character: 'devika',
    speaker: 'Devika',
    title: 'Someone wants an exception',
    locationId: 'devika-home',
    completeFlag: 'c2-devika-exception-complete',
    text: 'Devika keeps the revised agreement open on her tablet. A second note is clipped beneath it. “I held this question back until we had the basic wording in place.” She slides the note free. ' + earlierApproach +
      ' “One resident asked whether the rota can make room for weeks when a household is away. Someone else worries that exceptions will make the whole thing impossible to manage.” She rests a finger beside the note. “I do not think those concerns cancel each other out. An exception is not a loophole if the arrangement was never compulsory. But the residents should be clear about what still needs doing.”',
    choices: [
      {
        label: 'Ask what must happen even when a household is away.',
        response: '“The essential checks still need a fallback. A loose stone cannot wait for someone to return from a trip. Routine jobs are different; those can be postponed or covered by someone who is available.”',
        effects: effect({ trust: 1, respect: 1 }, 'Candy asked Devika to distinguish essential checks from routine rota tasks when a household is away.', 'c2-exception-essential')
      },
      {
        label: 'Suggest a rota that names tasks, not people, so residents can swap when needed.',
        response: '“That gives people room to exchange a task without making the whole arrangement vague. The task stays visible, but the person doing it can change.”',
        effects: effect({ familiarity: 1, respect: 1 }, 'Candy suggested that the shared-space rota name tasks rather than permanently assigning them to households.', 'c2-exception-swap')
      },
      {
        label: 'Say the arrangement should remain voluntary and small.',
        response: '“A short list of things people choose to share, then. No attendance sheet, and no assumption that silence means agreement.”',
        effects: effect({ trust: 1, familiarity: 1 }, 'Candy supported keeping the shared-space arrangement small and voluntary.', 'c2-exception-voluntary')
      }
    ]
  };
}
