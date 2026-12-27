import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcEvent } from './types';

const availableDays: WorldDay[] = ['MONDAY', 'WEDNESDAY', 'FRIDAY'];

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

/**
 * Opens Meera's optional adult romance route only after her independent
 * photography arc is complete, she has invited Candy on another photo walk,
 * and the player has built a reciprocal relationship. Both characters are
 * adults; the route begins with an explicit, low-pressure conversation.
 */
export function getMeeraRomanceEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: string,
  flags: string[],
  week = 1
): CharacterArcEvent | null {
  const boundaryWasCrossed = has(flags, 'meera-arc-crossed-boundary') || has(flags, 'meera-arc-pressed-candid');
  const boundaryWasRepaired = has(flags, 'meera-arc-apologised') || has(flags, 'meera-arc-accepted-boundary');
  if (
    week < 4 ||
    !has(flags, 'meera-arc-complete') ||
    !has(flags, 'meera-arc-photo-walk') ||
    (boundaryWasCrossed && !boundaryWasRepaired) ||
    has(flags, 'meera-romance-first-step-complete') ||
    locationId !== 'meera-home' ||
    period !== 'EVENING' ||
    !availableDays.includes(day) ||
  ) return null;

  return {
    id: 'meera-romance-first-step',
    character: 'meera',
    speaker: 'Meera',
    title: 'An honest question',
    locationId: 'meera-home',
    completeFlag: 'meera-romance-first-step-complete',
    text: 'The last of the prints are stacked neatly on the side table. Meera has changed out of her work clothes, and the camera is packed away for once. We have been talking longer than either of us planned. She catches my eye, smiles, then lets the silence sit instead of filling it. “Can I ask you something without making it strange?” She turns the empty tea glass between her hands. “I have started looking forward to these evenings. Not only the photographs or the walks. You.” Her expression stays open, but she does not move closer or assume I will answer a certain way. “I would rather ask than guess what this is becoming.”',
    choices: [
      {
        label: 'Tell her you feel something beyond friendship, and ask whether she does too.',
        response: 'Meera is quiet for a moment. “I think I do. I have been trying not to turn a few good conversations into a story neither of us has actually chosen.” She sets the glass down. “I am interested in finding out, slowly. No assumptions, no promises made because tonight feels nice. We can stop or change our minds whenever either of us wants.” The smile that follows is smaller, but more certain. “That sounds honest enough to begin with.”',
        effects: [{
          character: 'meera',
          changes: { chemistry: 1, affection: 1, trust: 1 },
          memory: 'Candy and Meera acknowledged mutual romantic interest and agreed to approach it slowly, without assumptions or pressure.',
          flag: 'meera-romance-mutual-interest'
        }]
      },
      {
        label: 'Tell her you care about her, but would rather keep the relationship as friendship.',
        response: 'Meera nods, and the ease returns to her shoulders. “Thank you for saying it clearly. I like what we have, and I would rather keep it honest than push it into something that does not fit.” She reaches for the print stack again. “The next photo walk can still happen, if you want. We do not have to make every good thing complicated.”',
        effects: [{
          character: 'meera',
          changes: { trust: 1, respect: 1 },
          memory: 'Candy chose to keep his relationship with Meera as friendship, and she accepted the boundary without resentment.',
          flag: 'meera-romance-friends'
        }]
      }
    ]
  };
}

/**
 * The adult intimate scene is a separate, explicit opt-in encounter. It is
 * never inferred from chemistry or affection alone: the player must first
 * choose mutual interest, then choose intimacy in this scene.
 */
export function getMeeraIntimateEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: string,
  flags: string[],
  stats: RelationshipStats,
  week = 1
): CharacterArcEvent | null {
  if (
    week < 5 ||
    !has(flags, 'meera-romance-first-step-complete') ||
    !has(flags, 'meera-romance-mutual-interest') ||
    has(flags, 'meera-romance-intimate-evening-complete') ||
    locationId !== 'meera-home' ||
    period !== 'EVENING' ||
    !availableDays.includes(day) ||
  ) return null;

  return {
    id: 'meera-romance-intimate-evening',
    character: 'meera',
    speaker: 'Meera',
    title: 'A night we choose',
    locationId: 'meera-home',
    completeFlag: 'meera-romance-intimate-evening-complete',
    text: 'Rain taps softly against the balcony rail. Meera has put the finished prints away; tonight there is no client brief, no camera between us, no reason to pretend we have not been thinking about that conversation. She sits close enough that our shoulders touch, then turns to face me. “I want to be close to you,” she says. “But I want us to say what we mean, not let the moment decide for us.” Her hand rests open on the cushion between us. “If you want to stay, tell me what you are comfortable with. If you want to stop at a kiss, that is enough too.”',
    choices: [
      {
        label: 'Tell her you want to be intimate tonight, and that you both can check in as you go.',
        response: '“I want that too,” Meera says, and waits until I say it again before she kisses me. The second kiss is slower, deeper. Her fingers slip beneath my shirt, warm against my back; when she pauses, I pull her closer and she smiles against my mouth. We take our time undressing each other, stopping for small questions and quieter yeses. She guides my hands over her waist and up her bare back, then draws them to her breasts; I touch her gently, learning what makes her breath catch and what makes her laugh. She kisses along my jaw and throat while I hold her close, and the room grows quieter around us. Later, in her bedroom, she pauses at the doorway and asks once more if I want this. I say yes. We take our time undressing each other, kissing between every small movement. She guides my hand to her breast, and her breath catches when I touch her; I kiss her neck and chest while she draws me closer. Before we go further, she reaches for protection in the bedside drawer and checks that I am comfortable. I tell her I am. We move together slowly, paying attention to each other's reactions; she asks me to slow down, then pulls me closer when she is ready. Her fingers tighten against my shoulders as the rhythm builds, and she says my name against my mouth. I keep checking her face, and she answers with a clear yes and a kiss that leaves no doubt. When pleasure finally breaks over us, we stay close, breathing together and smiling at the awkward sweetness of having wanted this for so long. We have both chosen this, and we can still slow down or stop whenever either of us wants. Afterwards she settles against my chest, one hand resting over my heart. “Still good?” she asks. I kiss her hair and tell her yes. She smiles, pulls the sheet around us, and stays close.',
        effects: [{
          character: 'meera',
          changes: { affection: 1, trust: 1, chemistry: 1 },
          memory: 'Candy and Meera chose a consensual intimate evening together, communicating clearly and checking in with one another.',
          flag: 'meera-romance-intimacy-consensual'
        }]
      },
      {
        label: 'Tell her you want to stay close tonight, but stop at kissing.',
        response: '“Then that is what we will do,” Meera says. She leans in and kisses me without trying to turn it into a negotiation. We stay together on the sofa, trading slow kisses and talking until the rain eases. When I get ready to leave, she walks me to the door and squeezes my hand. Nothing has been taken away by waiting. If anything, the trust between us feels easier to carry.',
        effects: [{
          character: 'meera',
          changes: { affection: 1, trust: 1 },
          memory: 'Candy and Meera chose a close, affectionate evening and agreed to stop at kissing.',
          flag: 'meera-romance-intimacy-deferred'
        }]
      }
    ]
  };
}
