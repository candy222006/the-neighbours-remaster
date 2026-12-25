import type { ArcContext, AnanyaEvent } from './shared';
import { has, makeChoice, makeEvent, sceneReady } from './shared';

function outcome(c: ArcContext): { id: string; text: string } {
  const f = c.flags;
  if (has(f, 'ananya-ch1-pressed-romance')) {
    return { id: 'careful-distance', text: 'Ananya is warm with the residents and careful with you. She does not raise her voice or make the afternoon uncomfortable. When you greet her, she answers kindly, then turns back to her children. The boundary is clear, and she is not ready to make the conversation easier.' };
  }
  if (has(f, 'ananya-ch1-boundary')) {
    if (has(f, 'ananya-ch1-boundary-respected') && c.stats.trust >= 3 && c.stats.respect >= 3) {
      return { id: 'repaired-boundary', text: 'Ananya thanks you for the work you did, then meets your eyes for a moment. “I appreciate that you heard me when I said something was private. We can be friendly without having to tell each other everything.” The ease is returning, slowly. She turns when her children call, but this time she leaves you with a small, genuine smile.' };
    }
    return { id: 'careful-distance', text: 'Ananya is warm with the residents and careful with you. She keeps the conversation on the square and the people who use it. There is no public argument. The earlier boundary still matters, and she is not ready to move past it.' };
  }
  if (has(f, 'ananya-ch1-w3-rushed') && (c.stats.trust < 3 || c.stats.respect < 3)) {
    return { id: 'distance', text: 'The square is busy when you arrive. Ananya is speaking with the residents, checking the last few details and keeping the children clear of the work area. She thanks you for coming, but keeps the conversation practical. “We got it finished. That matters.” She turns back to the noticeboard before the silence can become a question.' };
  }
  if (c.stats.trust <= 1 || c.stats.respect <= 1) {
    return { id: 'cordial', text: 'Ananya thanks you for the help you gave and introduces you to a resident who has a question about the noticeboard. You speak easily enough about the work. When her children call her over, she goes without looking back. You are neighbours who know each other; the rest is still unwritten.' };
  }
  if (c.stats.trust >= 3 && c.stats.respect >= 3 && c.stats.familiarity >= 3 && has(f, 'ananya-ch1-mutual-spark')) {
    return { id: 'unresolved-spark', text: 'Ananya stands beside the rain tree after the others have gone. For a moment neither of you fills the quiet. “I like talking to you,” she says. “And I know there are things I need to be honest with myself about. I will not make a secret of my marriage, and I will not ask you to wait for an answer I do not have.” Her fingers brush the edge of the folded drawing. “For now, let us not pretend this is simpler than it is.”' };
  }
  if (c.stats.trust >= 4 && c.stats.respect >= 4 && (has(f, 'ananya-ch1-w3-list-help') || has(f, 'ananya-ch1-w4-offer') || has(f, 'ananya-ch1-w3-drainage'))) {
    return { id: 'trusted-neighbour', text: 'Ananya asks you to stay for a moment after the residents leave. “I am going to ask you something terribly ordinary. Would you take one watering turn when I am away next week? I trust you not to turn it into a grand project.” She hands you the spare key to the tap cabinet, then calls her daughter over to show you the paper waterfall. The invitation is small, practical and unmistakably personal.' };
  }
  if (c.stats.trust >= 3 && c.stats.respect >= 3 && c.stats.familiarity >= 3) {
    return { id: 'warm-neighbour', text: 'The children have claimed the bench, the older residents have claimed the shade, and Ananya is trying to stop a paper notice from peeling at one corner. “You have become part of the furniture,” she says. “Not the ugly furniture. The useful kind.” She smiles, then calls her daughter over to help with the noticeboard. There is ease between you now, built from small days rather than one grand moment.' };
  }
  return { id: 'cordial', text: 'Ananya thanks you for being there. You share a few ordinary words while the residents begin to leave. The conversation is pleasant, but it does not reach beyond the square. There is time for that, if both of you want it.' };
}

export function getAnanyaWeekFive(c: ArcContext): AnanyaEvent | null {
  const f = c.flags;
  if (!has(f, 'ananya-ch1-w4-tea-complete') || has(f, 'ananya-ch1-complete')) return null;

  if (!has(f, 'ananya-ch1-w5-garden-complete')) {
    if (!sceneReady(c, 5, 'FRIDAY', 'MORNING', 'ananya')) return null;
    const scene = has(f, 'ananya-ch1-boundary')
      ? 'Ananya has kept the sketchbook closed beside her. She asks about the square, the residents and whether the rainwater has finally stopped running towards the shop. Her voice is friendly, but she does not invite the conversation into her private life. When a family message arrives, she answers it without turning the screen away. “I am trying to be clearer about what I can share,” she says, then looks back at the drawing.'
      : has(f, 'ananya-ch1-w4-hobby')
      ? 'The embroidery is finished. The little yellow sun sits above a crooked blue line. Ananya turns it over in her hands. “I used to make these for my sister. She still has one that looks like a potato wearing a crown.” She laughs, then folds the cloth carefully and puts it away.'
      : has(f, 'ananya-ch1-w4-free-time')
        ? 'A second-hand book and a ridiculous yellow notebook rest beside her tea. “I went to the bookshop. I bought the notebook too. I have written exactly one thing in it: ‘Do not buy more notebooks.’” She looks pleased with herself.'
        : has(f, 'ananya-ch1-w4-time')
          ? 'The veranda is busy with school things. Ananya is sorting two bags while a voice message plays from the family group. “I was late anyway,” she says, “but at least I was late for the right reason. They got to finish the bridge before class.”'
          : 'The little paper model from the school project is drying on the veranda rail. Ananya checks the bridge with one finger. “It survived the night. I am beginning to think the children are better engineers than the contractor.”';
    return makeEvent(
      'ananya-ch1-w5-garden',
      'The conversation we do not have to rush',
      'ananya',
      'ananya-ch1-w5-garden-complete',
      'Ananya is sitting on the veranda step, one foot tucked beneath her. The garden is quiet except for a pressure cooker whistle from somewhere down the lane. ' + scene + '\n\nAnanya: “The square is nearly done. I thought I would be relieved. Instead I keep noticing little things I want to change.”\nYou: “That sounds like you.”\nAnanya: “Careful. I might take that as a compliment.”\n\nShe laughs, then looks at you properly. “You have been around for a few weeks now. I know what you think about the tree and the paving. I know you make jokes when you are not sure what to say. I do not know much about what you want from being here.”\n\nA pause. She folds the cloth in her lap. “And I should say this plainly. I am married. My husband is away more than either of us would like, but he is not a blank space in my life. The children are not background noise. I can enjoy talking to you and still have a life I am responsible for.”',
      has(f, 'ananya-ch1-boundary')
        ? [
            makeChoice('Tell her you understand why she keeps some things private, and you will not push.', '“Thank you. I do want us to be able to talk comfortably. We can take that slowly.”', { respect: 1 }, 'Candy acknowledged Ananya’s earlier boundary and chose not to press her.', 'ananya-ch1-boundary-respected'),
            makeChoice('Keep the conversation on the square and the ordinary things around town.', '“That is fine. I have enjoyed talking about the project with you.” She turns the sketchbook towards you, relieved to have a subject she can choose freely.', { respect: 1 }, 'Candy kept the conversation on familiar ground after an earlier boundary.', 'ananya-ch1-kept-boundary')
          ]
        : [
            makeChoice('Tell her you enjoy her company, and you do not expect anything from her.', '“That is a kind answer. I enjoy your company too. I do not want either of us to make promises just because a conversation feels good.”', { trust: 1, respect: 1, affection: 1 }, 'Candy acknowledged his warmth toward Ananya without asking her to cross a boundary.', 'ananya-ch1-warmth-respected'),
            makeChoice('Admit there is a spark, but leave the next step entirely to her and her own life.', 'She looks at you for a long moment. “I have felt it sometimes. I am not going to pretend otherwise. But I need to understand my own marriage honestly, without turning you into an escape hatch. If that ever changes, it has to be because I have dealt with my life first.”', { chemistry: 1, trust: 1, respect: 1 }, 'Candy and Ananya acknowledged a mutual spark while keeping her marriage and choices intact.', 'ananya-ch1-mutual-spark'),
            makeChoice('Tell her she should stop worrying about the marriage and follow what she feels.', 'Her expression closes. “No. You do not get to make that decision sound simple for me. I have a family, and I have responsibilities. Do not put me in that position again.”', { trust: -2, respect: -2 }, 'Candy pressured Ananya to disregard her marriage and family commitments.', 'ananya-ch1-pressed-romance')
          ]
    );
  }

  if (!has(f, 'ananya-ch1-w5-close-complete')) {
    if (!sceneReady(c, 5, 'SATURDAY', 'MORNING', 'square')) return null;
    const result = outcome(c);
    const callback = has(f, 'ananya-ch1-w3-drainage')
      ? 'The channel follows the low point you helped trace. The paving stayed dry through the last shower.'
      : has(f, 'ananya-ch1-w3-user-test')
        ? 'The widened turn was tested again by the parent who first raised the problem.'
        : 'The residents have kept the final list beside the noticeboard, including the maintenance jobs they agreed to share.';
    const family = has(f, 'ananya-ch1-w3-family-talk')
      ? 'Her daughter arrives carrying the paper waterfall, now with a crooked bridge. Ananya pretends to inspect it like a building inspector.'
      : 'Her children arrive arguing about who gets to put the first notice on the board. Ananya settles the argument by handing them both a marker.';
    const endingChoices = result.id === 'careful-distance'
      ? [
          makeChoice('Acknowledge the boundary and keep things neighbourly.', '“Thank you. That is what I can offer right now. We can be polite and comfortable without pretending the earlier conversation did not happen.” She gives a small nod, then turns back to the residents.', { respect: 1 }, 'Candy accepted the distance Ananya needed and did not ask her to soften it.', 'ananya-ch1-outro-boundary'),
          makeChoice('Apologise for making her uncomfortable, without asking her to reassure you.', '“I appreciate the apology. Let us leave it there for today.” She does not prolong the exchange, but her reply is calm.', { respect: 1 }, 'Candy apologised without asking Ananya to manage his feelings.', 'ananya-ch1-outro-apology')
        ]
      : result.id === 'distance' || result.id === 'cordial'
        ? [
            makeChoice('Thank her for the work and leave the conversation there.', '“Thank you for helping today. Take care, Candy.” She returns to the noticeboard and the residents who still need her.', { respect: 1 }, 'Candy kept the closing conversation courteous and uncomplicated.', 'ananya-ch1-outro-cordial'),
            makeChoice('Offer practical help with a future watering turn, without asking for anything personal.', '“If we need another hand, I will let you know. No pressure.” She gives a brief nod and returns to the task.', { respect: 1 }, 'Candy offered practical neighbourly help without pressing for closeness.', 'ananya-ch1-outro-practical')
          ]
        : [
            makeChoice('Tell her you would like to keep showing up, without assuming what comes next.', '“Then keep showing up as yourself. We will see what the next few weeks bring.”', { familiarity: 1, respect: 1 }, 'Candy chose to continue building a connection with Ananya without assuming its future.', 'ananya-ch1-outro-continue'),
            makeChoice('Thank her and leave her with the residents and her children.', '“Go on. They are waiting for you.” She gives you a warm, grateful look before turning back to them.', { respect: 1 }, 'Candy gave Ananya space to enjoy the opening with her family.', 'ananya-ch1-outro-family'),
            makeChoice('Ask if she would like to meet for tea another day, only if she is comfortable.', '“Perhaps. Let us see what the week looks like first.” Her smile is genuine, but she makes no promise.', { familiarity: 1, chemistry: 1 }, 'Candy left a low-pressure invitation open for a future neighbourly conversation.', 'ananya-ch1-outro-tea')
          ];
    return makeEvent(
      'ananya-ch1-w5-close',
      'The first chapter of a longer story',
      'square',
      'ananya-ch1-close-complete',
      'The square is open to the residents. Nobody has arranged a ribbon or a speech. Someone has brought steel tumblers of tea; the bench is already occupied. ' + callback + '\n\n' + result.text + '\n\n' + family + '\n\nAnanya turns back to you. “I am glad you were around for this. Not every day, and not always in the same way. That is probably how neighbours become part of each other’s lives.” She folds the last copy of the plan and slips it into her bag. “There will be other things to do around here. There always are.”',
      endingChoices,
      result.id
    );
  }
  return null;
}
