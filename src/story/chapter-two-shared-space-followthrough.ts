import type { PersonalActivityEvent } from '../world/personal-activities';

type EligibleResident = 'ananya' | 'meera' | 'devika' | 'kiran-shetty' | 'deepa-shetty';

type FollowThroughResult = {
  event: PersonalActivityEvent;
  advancesTime: boolean;
};

const has = (flags: string[], flag: string): boolean => flags.includes(flag);


type ConclusionResident = Exclude<EligibleResident, 'kiran-shetty'>;

const C2_66_SCREENPLAY = "The square is familiar, but I take a moment to notice how the temporary arrangement is being used today. The noticeboard is still near the entrance, the tree still throws shade across the open patch, and the bench is still the same bench. I cannot tell from the arrangement alone what the residents discussed or whether they decided to change anything.\n\n**If Candy attended C2-28:** The residents considered the one observation passed on after his visit alongside the notes they were already comparing. It was one view, not an instruction; the residents chose the limited next step themselves.\n\n**C2-28 outcome — use exactly one path:**\n\n- **If the residents chose to move the bench slightly:** The bench has been shifted by a small amount, enough to open the turn near the entrance. The chalk mark remains faintly visible beside its earlier position. The seat now catches less shade at this hour, and the residents have not decided whether the trade-off is worth keeping.\n- **If the residents chose to improve the notice:** The bench has not moved. A second copy of the temporary notice is positioned where someone approaching from the green path can read it without stepping into the walking line. The wording still describes a trial and does not claim a permanent decision.\n- **If the residents chose to preserve the open patch:** The open patch remains free of furniture or new markings. A small note on the board says the space is being left available for passing, pausing and play. Nobody has assigned it a single purpose.\n- **If the residents chose to wait for more observations:** The arrangement is unchanged. The temporary notice remains in place, and there is no new instruction. Waiting has not been converted into a failure or an obligation to watch the square every day.\n\n**Author-only fallback:**\n\nIf Candy missed C2-28, omit all four outcome-specific paragraphs. The temporary arrangement from C2-12 remains in use, with no additional C2-28 change attributed to the residents. Show only the visible state and a neutral notice that the temporary trial is continuing. Do not assign one of the four C2-28 outcomes, imply a review decision, or describe a discussion Candy did not witness. Any resident discussion later in this scene is a current conversation, not a report of C2-28.\n\nI walk through the square once, then return by the other side. The space is not empty. A person crosses with a shopping bag. Someone sits beneath the tree, looking towards the road. A child slows near the open patch, then continues after an adult calls from the path. Nobody is repeating a movement for the sake of a test.\n\nIf Ananya is known to Candy and present, she is looking at the turn from the entrance rather than standing beside the bench. She watches a person pass while someone else is seated, then makes a small mark in her notebook.\n\n**ANANYA:** It matters more when someone is actually using the seat. Otherwise we're measuring an empty shape.\n\nIf Meera is known to Candy and present, she is standing a little farther away, comparing the square with the view from the green path. Her camera remains in its bag.\n\n**MEERA:** I could photograph the change, but I would still need to say what the picture doesn't show.\n\nIf Devika is known to Candy and present, she is reading the temporary note. She checks that the wording describes the action as a trial and does not suggest that a permanent arrangement has been approved.\n\n**DEVIKA:** The note should say what changed. It shouldn't make the change sound more settled than it is.\n\n**Author-only fallback:** Only residents who are both known and actually present may speak. If none of the named residents is eligible, the scene remains Candy-only; no resident conversation or decision is invented.\n\nThe next few minutes are ordinary. Someone approaches the bench and pauses before sitting. A second person passes behind them. The first shifts their bag closer to their feet, leaving room without being asked. The route works in that moment. It does not prove that it will work at every hour, for every person or in every kind of weather.\n\nA woman comes from the lane with a cloth bag resting against her hip. She pauses near the bench, looks at the open space behind it and adjusts the bag before sitting. She does not look towards the people who have been discussing the layout. After a minute she stands, checks that the bag is closed and continues towards the market lane. The bench has served its purpose for that moment; nobody needs to ask her to explain whether it worked.\n\nA little later, someone approaches the noticeboard from the green path. They stop long enough to read the temporary note, then continue without entering the square. The notice has given them information without requiring a conversation. It is a small use, but it is different from the person who sits or the child who crosses the open patch.\n\nI look towards the noticeboard again. It is easier to understand what is being tried than it was at the beginning of the month. It still cannot answer every question. The residents have not agreed who would pay for a permanent change, whether the bench should stay in one position through the next season or what should happen if a different concern appears. Those questions are not being hidden; they are simply not part of today's small follow-through.\n\nThe difference matters to the people talking about it. A temporary arrangement can be useful without becoming a promise that the residents will keep it forever. A notice can explain what is being tried without making the people who wrote it responsible for every future problem. The square has ordinary users who were not part of the discussion, and their needs may change from one day to the next.\n\nIf one or more eligible residents are present, use the matching opener:\n\n- **If Candy attended C2-28:** I ask whether this is what they expected to see after Sunday's review. The present resident or residents say the selected next step is in place, but they want to see it in ordinary use before deciding whether another adjustment is needed.\nIf Candy missed C2-28, use this alternate question: I ask what they have noticed about the temporary arrangement since the trial began. The present resident or residents describe its current use without referring to a review I missed or claiming that a C2-28 outcome was selected.\n\nThey do not ask me to monitor the square or report back.\n\nIf Ananya is known to Candy and present, she says the observations so far are not enough to understand every hour of the day. The morning may be different, and the shade will move again when the weather changes. She does not want people to start standing near the bench with notebooks just to prove that the trial is being observed.\n\n**ANANYA:** If someone notices a problem, they'll say so. We don't need to turn the square into an experiment every time somebody walks through it.\n\nIf Meera is known to Candy and present, she says a photograph can preserve one arrangement, but it cannot explain whether a person felt comfortable using it. She would rather keep a few honest records than create a sequence that looks more conclusive than it is.\n\n**MEERA:** I can show where the bench was. I can't show what every person needed from it.\n\nIf Devika is known to Candy and present, she says the note should describe the current arrangement and leave the rest open. If the residents decide to adjust something later, they can write that then. Candy is not asked to collect observations, and nobody assigns him a return visit.\n\n**Author-only presence gate:** The following full discussion is used only when at least two of the named residents are both known to Candy and actually present. It must not play with only one resident. If exactly one is present, omit the group discussion and use the single-resident version below. If none is present, omit all resident dialogue and discussion; retain only Candy's observation of the visible arrangement.\n\n**Two or more eligible residents present:** One resident says the current arrangement is easier to understand at a quieter hour. Another says the busy period still asks people to make small adjustments. Neither observation cancels the other; the arrangement can be usable without working identically for every person or every hour.\n\nIf Ananya is present, she asks whether another change is needed today. The residents who are present do not think one is. The current temporary arrangement is usable for now, and another adjustment would make it harder to understand what ordinary use has shown. Those present agree to leave it as it is for the next few ordinary days rather than keep changing it in response to each passing observation.\n\nIf Devika is present, she reads the note once more. She removes a phrase that sounds like the residents have approved a final layout and replaces it with a shorter description of the temporary arrangement. The wording does not promise that the current arrangement will remain permanently or that every concern has been addressed.\n\n**DEVIKA:** If someone reads this tomorrow, they should know what is happening today. They shouldn't think we've made a rule for the whole season.\n\nIf Meera is present, she says she will keep her photographs private unless she decides there is a reason to show them. She does not want people to feel watched while using the square. If Ananya is also present, she agrees that the trial should remain part of ordinary life, not become an event that people have to perform for.\n\nThe resident who would prefer a different approach looks over the square once more, then nods. They have not changed their preference, but they can accept leaving the current temporary arrangement in place for now. Nobody asks Candy to choose between them.\n\n**DEVIKA, if present:** That's enough for now. We don't need to write a conclusion before we've had time to use it.\n\nIf Devika is present, she raises whether the notice should say how long the arrangement will remain and explains that a date would sound more certain than the group is. If Ananya is present, she suggests leaving the wording open and changing it only when there is a real reason. If Meera is present, she says that any later record should be clearly dated rather than blended into this afternoon's observations.\n\nIf Kiran is known and present, he agrees that the report about the uneven paving should stay separate. The people responsible for the surface can decide whether an inspection is needed; the residents' layout discussion cannot answer that question. If Deepa is known and present, she says the open patch should remain available for different uses rather than being described as a children's area or a waiting area. The point is not to assign it a new purpose, but to leave room for people to use it differently.\n\nThe residents who are present do not create a schedule for checking the square. They agree that anyone who notices a specific problem can raise it through the usual neighbourhood conversations. That is not the same as asking one person to watch the place or report back. The temporary arrangement can remain visible without turning into a responsibility that follows someone home.\n\nA resident asks whether Candy will be around the square again during the week. He says probably, though he has no particular reason to come at a fixed time. If Ananya is present, she says that is how it should be: he can pass through, sit down or take the longer path without turning the visit into an observation round.\n\n**ANANYA, if present:** Use the place like everyone else. If you notice something, you can mention it. You don't have to keep an eye on it for us.\n\nCandy says that sounds easier. If Devika is present, she adds that the temporary note is information, not an invitation to supervise the square. The residents present have made a limited decision, and the people who use the space can get on with their day.\n\nThe conversation ends without a vote. The people who have work return to it; the others continue through the square. The next step is small enough that nobody needs to rearrange their week around it.\n\nA resident asks whether anyone needs to come back tomorrow specifically to see how the temporary arrangement is being used. Those present agree that no special visit is needed; if someone is already passing through, they will see the square as part of their day. If a specific concern comes up, they can talk about it then. Nobody needs to stand around waiting for something to go wrong.\n\nIf Meera is present, she says she may take another photograph if she happens to be there, but she is not promising a daily record. If Devika is present, she agrees that the note can remain in place without someone being assigned to check it. The decision is allowed to sit quietly beside the rest of the neighbourhood's routines.\n\n**Exactly one eligible resident present:** Only the one resident's own observation is used. Ananya may say the current arrangement is usable for now, but she does not want to keep adjusting it without a specific reason. Meera may say that any photograph she takes records this afternoon only and cannot tell them what everyone thinks. Devika may say the notice should describe what is happening now without making it sound permanent. Kiran may say the paving report remains separate from the layout discussion and is not an inspection. Deepa may say the open patch should remain available for different uses rather than being assigned to one group. Use only the sentence belonging to the person actually present. They do not claim another resident is there, agree on a new group decision or ask Candy to monitor the square.\n\n**No eligible resident present:** Keep the scene Candy-only. He sees the temporary arrangement and the ordinary use around it, but no resident dialogue, group discussion or decision is shown. The visible state does not tell him who agreed to it or what anyone privately thinks.\n\nI leave by the green path. Behind me, the bench, notice and open patch remain part of the same ordinary place. The temporary arrangement is still being used; I do not know what the residents may decide next.";
const C2_66_PARAGRAPHS = C2_66_SCREENPLAY.split('\n\n');
const C2_71_SCREENPLAY = "The square has had a day of ordinary use around the temporary arrangement. The notice remains temporary, the bench is still available to anyone who wants to sit, and the open patch remains available for passing, pausing or play. Nothing looks newly built or permanently fixed.\n\nI approach the noticeboard. The temporary arrangement is visible from the path, whether anyone is there to discuss it or not. If Ananya is known and present, she has the two layout sketches folded in her notebook. If Meera is known and present, she has a small set of photographs from different days, all framed around the space rather than the people using it. If Devika is known and present, she has the latest wording of the temporary note. The material that is present is useful, but none of it provides a finished answer.\n\n**Author-only gate:** If C2-66 was missed, omit any callback to the first follow-through. Do not claim Candy attended C2-28 or C2-66 unless the corresponding attendance flags are present.\n\nThe first thing to consider is what has actually changed, not what anyone hoped would happen. Someone used the bench while another person passed behind them. The route remained open, though a person carrying a large bag moved closer to the tree. The notice was easier to find from one approach than the other. The open patch was used differently at different times, and nobody needed to assign it a single purpose.\n\nThe different hours can be compared without turning every observation into a rule. The bench is useful when someone wants to sit, but its shade changes as the afternoon moves on. The open patch gives children room to pause or play, but it is also part of the way people cross the square. The notice is easier to read from one approach, though it cannot explain the condition of the paving or answer questions about a future repair.\n\nA person arrives from the lane, reads the note and walks towards the shop. Another person sits beneath the tree without looking at the notice at all. Nobody stops either person or asks them to demonstrate how the space works. The ordinary moments show what happens when nobody is thinking about the trial.\n\n**If Candy attended C2-28 — use exactly one matching outcome:**\n\n- **If the bench was moved slightly:** The bench has shifted slightly. The change opens room near the turn, though the seat receives less shade at this hour.\n- **If the notice was improved:** The bench remains in its original position. The notice is easier to read from the green-path approach.\n- **If the open patch was preserved:** The open area remains free of furniture and permanent markings. People pass through, pause and play there at different times.\n- **If the residents waited for more observations:** The arrangement remains unchanged after the first follow-through period. No physical adjustment was made.\n\n**Author-only fallback:**\n\nIf Candy missed C2-28, no C2-28 outcome exists on this route. Do not select or describe one of the four outcomes. The original temporary arrangement from C2-12 has continued in ordinary use without an additional C2-28 change. Any resident decision described in this scene comes from the current review or ordinary use after the trial, not from a review Candy missed.\n\nThe paving report remains separate from the layout review. The visible uneven edge was reported without a cause being invented. No inspection or repair is declared complete. A surface concern belongs with the appropriate responsible channel rather than a discussion about where the bench belongs.\n\nThe noticeboard cover remains a separate practical question. The rain has shown why it would be useful, but nobody has volunteered to build, buy or maintain one. The note does not assign the work to anyone, a drawing does not become a work order, and photographs are not treated as evidence of consent.\n\n**If at least two eligible residents are present — use the full group path:**\n\n**If Candy attended C2-28:** The residents acknowledge the observation passed on after Sunday's visit, but compare it with their own experience before deciding what to keep. The comment is not treated as a decision or instruction.\n\n**ANANYA, if present:** We've had enough ordinary days to see how the current arrangement is being used. Not enough to say it works for every situation, but enough to know what we should keep watching.\n\n**MEERA, if present:** The photographs show a few different hours. They don't tell us how everyone felt, but they help us compare the same places.\n\n**DEVIKA, if present:** And the note should stay as careful as the decision. We can say what we're keeping for now without calling it permanent.\n\nIf Deepa is known and present, she says the open patch has been useful because it has not been given a fixed purpose.\n\nA brief disagreement follows about how long the temporary arrangement should remain in place. One resident would prefer to stop revisiting the arrangement and let people use it. Another thinks the time so far is not enough to understand how it behaves in different weather. They listen to each other without pretending the difference has disappeared.\n\nThe resident who wants to stop revisiting it says that people need to be able to use the square without wondering whether something will be changed again tomorrow. The other says that a little more time does not mean the residents have to keep changing things; it only means they should not call the first result permanent.\n\n**ANANYA, if present:** I don't want us to keep adjusting it every time one person notices something new. But I also don't want to call it finished because we are tired of looking at it.\n\n**DEVIKA, if present:** Then the note can say we're keeping the current arrangement for now. It doesn't need to promise another meeting or a permanent rule.\n\n**MEERA, if present:** I can keep the photographs as a record of these dates. If something changes later, we can compare it. I won't use them to say everyone agreed.\n\nThe residents look once more at the current arrangement. They are comfortable keeping the current temporary arrangement in place for now, provided the note does not imply that every concern has been settled. The wording stays short and factual.\n\nA passerby stops near the noticeboard and asks whether the bench is staying in its current position. One of the residents answers that it is the temporary arrangement they are trying at the moment, not a permanent decision. The passerby looks towards the bench, nods and says they only wanted to know where there would be room to sit. They continue across the square without joining the conversation.\n\nNobody treats the question as a new objection. It is simply someone using the information that has been left for them. The answer is simple: the note should help a person understand what is happening without needing to find one of the residents. Nobody photographs the passerby or turns the exchange into evidence that the wording works for everyone.\n\nOne resident asks whether the note should mention that the arrangement can still be changed. Another says the note should not try to predict every possible change. It only needs to describe what is in place now and make clear that it is temporary. If a specific problem appears, the residents can discuss it then.\n\nThe residents agree. They do not want the wording to become a list of hypothetical problems that makes the square sound harder to use than it is. The arrangement can remain simple while the residents stay honest about what they have not decided. A plain note is a better record than a photograph with a long explanation attached.\n\nThe resident who preferred a different approach says they can live with the current temporary arrangement while it remains easy to change.\n\nThe residents settle on a simple description: the current temporary arrangement will remain in place for ordinary use. No new committee, maintenance rota, payment agreement or permanent layout is created. If a specific concern appears, residents can raise it through their usual conversations and the appropriate responsible person can decide what to do.\n\nNobody asks Candy to approve the wording. The resident who has been speaking thanks me, then turns back to the others.\n\nThe residents leave separately; one heads towards the market lane while another pauses beneath the tree before going home. Nobody stays behind to watch it.\n\n**If exactly one eligible resident is present — use only this single-resident path:**\n\n**If Candy attended C2-28:** The resident reports the selected C2-28 outcome without staging a group discussion. Use only the matching detail:\n\n- **Bench moved:** The resident notes that the small shift opened room near the turn but reduced the shade over the seat at this hour.\n- **Notice improved:** The resident says the bench stayed where it was and the notice is now easier to read from the green-path approach.\n- **Open patch preserved:** The resident says the open area remains unassigned and continues to serve people passing through or stopping briefly.\n- **Waited for more observations:** The resident says the arrangement stayed unchanged through the first follow-through and remains temporary.\n\n**Author-only fallback:**\n\nIf Candy missed C2-28, the resident explains that the original temporary arrangement has continued without an additional C2-28 change, and that the residents are keeping it temporary for now. Do not assign one of the four outcome labels or imply Candy attended the earlier review.\n\nIf Candy attended C2-28, the resident acknowledges the observation he passed on and explains that it was one view, compared with the residents' own experience before the decision was reached.\n\nUse exactly one line belonging to the sole resident who is present:\n\n- **ANANYA:** The current arrangement has had enough ordinary use for us to keep it for now. It is still temporary, and I would rather revisit it only if a specific problem appears.\n- **MEERA:** The photographs show different hours, but they cannot tell us what everyone thinks. We can keep the current arrangement for now without calling it permanent.\n- **DEVIKA:** The note can say we are keeping the current arrangement for now. It does not need to promise a permanent rule or another meeting.\n- **DEEPA:** The open patch has been useful without a fixed purpose. We can leave the arrangement as it is for now and keep it temporary.\n\nA passerby asks whether the bench is staying in its current position. The one present resident answers that it is the temporary arrangement for now, not a permanent decision. The passerby nods and continues towards the shop. The resident does not turn the question into a group discussion or claim that it proves everyone is satisfied.\n\nThe resident does not ask Candy to approve the wording or take responsibility for the square. This is a brief report of a decision already reached through ordinary resident conversations, not a new choice made with Candy.\n\nThe resident leaves on their own. I finish my walk and leave the square as it is. Nobody stays behind to watch it.\n\n**If no eligible resident is present — use only the Candy-only path:**\n\nI look at the visible arrangement without knowing what the residents decided at this review. If I attended C2-28, I can recognise the limited next step that followed Sunday's review, but I cannot tell whether the residents have agreed to keep it or what they may discuss later. If I missed C2-28, I see only the temporary arrangement as it stands; I do not know whether the residents have agreed to keep it or what they may discuss later. I do not invent a decision, resident dialogue or a passerby exchange.\n\nI look around the square. The bench is still a place to sit. The path is still a way through. The open patch is still open. The notice tells people what is being tried without pretending the residents have solved every future problem.\n\nI walk towards the green path. The place has not become perfect, and it does not need to. If I heard the residents' explanation, I understand what they are keeping for now and what remains open. If no one was present, I leave with only the visible temporary arrangement and no claim about the decision behind it.";
const C2_71_PARAGRAPHS = C2_71_SCREENPLAY.split('\n\n');

function cleanParagraph(value: string): string {
  return value.replaceAll('**', '').replace(/^- /, '').trim();
}

function residentId(name: string): EligibleResident | null {
  const key = name.toLowerCase();
  if (key === 'ananya' || key === 'meera' || key === 'devika') return key;
  if (key === 'kiran') return 'kiran-shetty';
  if (key === 'deepa') return 'deepa-shetty';
  return null;
}

function conditionalSentences(value: string, residents: EligibleResident[]): string {
  return value
    .split(/(?<=\.)\s+(?=If (?:Ananya|Meera|Devika|Kiran|Deepa) )/)
    .map(sentence => {
      const match = sentence.match(/^If (Ananya|Meera|Devika|Kiran|Deepa) (?:is|are) (?:also )?(?:known(?: to Candy)? and )?present,\s*/i);
      if (!match) return sentence;
      const id = residentId(match[1]);
      if (!id || !residents.includes(id)) return '';
      return sentence.replace(/^If (?:Ananya|Meera|Devika|Kiran|Deepa) (?:is|are) (?:also )?(?:known(?: to Candy)? and )?present,\s*/i, '');
    })
    .filter(Boolean)
    .join(' ');
}

function c228OutcomeKey(flags: string[]): string | null {
  if (has(flags, 'c2-28-bench-moved')) return 'bench moved';
  if (has(flags, 'c2-28-notice-improved')) return 'notice improved';
  if (has(flags, 'c2-28-open-patch')) return 'open patch';
  if (has(flags, 'c2-28-wait-for-observations')) return 'wait for observations';
  return null;
}

function selectedOutcome(paragraph: string, key: string): string {
  const line = paragraph.split('\n').find(value => value.toLowerCase().includes(key));
  if (!line) return '';
  return cleanParagraph(line)
    .replace(/^(?:bench moved|notice improved|open patch(?: preserved)?|wait for observations|waited for more observations):\s*/i, '')
    .replace(/^- If [^,]+,\s*/i, '')
    .replace(/^If [^,]+,\s*/i, '')
    .replace(/^the resident can say\s*/i, '');
}

function c228Outcome(flags: string[], residentsPresent: boolean): string {
  const key = c228OutcomeKey(flags);
  if (!key) return 'The temporary arrangement from the earlier trial remains in use. I do not know of an additional change or a decision made after my visit.';
  if (!residentsPresent && key === 'bench moved') {
    return 'The bench has shifted by a small amount, enough to open the turn near the entrance. A faint chalk mark remains beside its earlier position. The seat catches less shade at this hour; I cannot tell whether the residents intend to keep the change.';
  }
  return selectedOutcome(C2_66_PARAGRAPHS[3], key);
}

function buildText(flags: string[], residents: EligibleResident[]): string {
  const p = C2_66_PARAGRAPHS.map(cleanParagraph);
  const attended = has(flags, 'c2-28-complete');
  const hasResident = (id: EligibleResident) => residents.includes(id);
  const out: string[] = [p[0]];
  if (attended && residents.length) out.push(p[1].replace(/^If Candy attended C2-28:\s*/, ''));
  else if (attended) out.push('I remember offering one observation during my earlier visit. It was one view, not an instruction. I cannot tell from the arrangement alone how the residents weighed it.');
  else out.push('I missed the earlier review. The temporary arrangement from the original trial is still in use, but I do not assign it a new outcome or pretend I heard a discussion that I missed.');
  out.push(c228Outcome(flags, residents.length > 0));
  out.push(p[6]);
  if (hasResident('ananya')) out.push(conditionalSentences(p[7], residents), p[8]);
  if (hasResident('meera')) out.push(conditionalSentences(p[9], residents), p[10]);
  if (hasResident('devika')) out.push(conditionalSentences(p[11], residents), p[12]);
  out.push(p[14], p[15], p[16], p[17], p[18]);
  if (residents.length) {
    out.push(attended
      ? p[20].replace(/^If Candy attended C2-28:\s*/, '')
      : 'I ask what they have noticed about the temporary arrangement since the trial began. The present resident or residents describe its current use without referring to a review I missed or claiming that a C2-28 outcome was selected.');
    out.push(p[21]);
    if (hasResident('ananya')) out.push(conditionalSentences(p[22], residents), p[23]);
    if (hasResident('meera')) out.push(conditionalSentences(p[24], residents), p[25]);
    if (hasResident('devika')) out.push(conditionalSentences(p[26], residents));
  }
  if (residents.length >= 2) {
    out.push(p[29]);
    if (hasResident('ananya')) out.push(conditionalSentences(p[30], residents));
    if (hasResident('devika')) out.push(conditionalSentences(p[31], residents));
    if (hasResident('meera')) out.push(conditionalSentences(p[32], residents));
    out.push(p[33]);
    if (hasResident('devika')) out.push(conditionalSentences(p[34], residents));
    const notice = conditionalSentences(p[35], residents);
    const adjacent = conditionalSentences(p[36], residents);
    if (notice) out.push(notice);
    if (adjacent) out.push(adjacent);
    out.push(p[37], conditionalSentences(p[38], residents).replace('He says probably, though he has no particular reason to come at a fixed time.', 'I say probably, though I have no particular reason to come at a fixed time.'));
    if (hasResident('ananya')) out.push(p[39]);
    out.push(conditionalSentences(p[40], residents).replace('Candy says that sounds easier.', 'I say that sounds easier.'), p[41], p[42]);
    const records = conditionalSentences(p[43], residents);
    if (records) out.push(records);
  } else if (residents.length === 1) {
    const only = residents[0];
    const single: Record<EligibleResident, string> = {
      ananya: 'Ananya says the current arrangement is usable for now, but she does not want to keep adjusting it without a specific reason.',
      meera: 'Meera says any photograph she takes records this afternoon only and cannot tell them what everyone thinks.',
      devika: 'Devika says the notice should describe what is happening now without making it sound permanent.',
      'kiran-shetty': 'Kiran says the paving report remains separate from the layout discussion and is not an inspection.',
      'deepa-shetty': 'Deepa says the open patch should remain available for different uses rather than being assigned to one group.'
    };
    out.push(single[only] + ' This is one resident’s own observation. They do not claim another resident is present, agree on a new group decision or ask me to monitor the square.');
  } else {
    out.push('I see the temporary arrangement and the ordinary use around it, but no resident dialogue, group discussion or decision is available to me. The visible state does not tell me who agreed to it or what anyone privately thinks. I do not invent a resident conversation or a decision.');
  }
  out.push(p[46]);
  return out.filter(Boolean).join('\n\n');
}

function trialOutcome(flags: string[], residentsPresent: boolean): string {
  const key = c228OutcomeKey(flags);
  if (!key) return 'The original temporary arrangement remains in use. I do not assign a C2-28 outcome or claim to know what the residents decided.';
  if (!residentsPresent) {
    const visible: Record<string, string> = {
      'bench moved': 'The bench has shifted slightly, opening room near the turn while leaving the seat with less shade at this hour.',
      'notice improved': 'The bench remains in its original position. The notice is easier to read from the green-path approach.',
      'open patch': 'The open area remains free of furniture and permanent markings. People pass through, pause and play there at different times.',
      'wait for observations': 'The arrangement remains unchanged after the first follow-through period. No physical adjustment was made.'
    };
    return visible[key];
  }
  return selectedOutcome(C2_71_PARAGRAPHS[7], key);
}

function buildTrialConclusionText(flags: string[], residents: ConclusionResident[]): string {
  const p = C2_71_PARAGRAPHS.map(cleanParagraph);
  const attended = has(flags, 'c2-28-complete');
  const hasResident = (id: ConclusionResident) => residents.includes(id);
  const out: string[] = [p[0], conditionalSentences(p[1], residents)];
  if (has(flags, 'c2-66-complete')) {
    out.push('The first follow-through has already begun. It was a limited next step, not a permanent layout decision or a new responsibility.');
  }
  out.push(p[3], p[4], p[5]);
  if (attended) out.push(trialOutcome(flags, residents.length > 0));
  else out.push('I missed the earlier review. The original temporary arrangement has continued in ordinary use. I do not assign a C2-28 outcome or claim to know what the residents decided.');
  out.push(p[10], p[11]);
  if (residents.length >= 2) {
    if (attended) out.push(p[13].replace(/^If Candy attended C2-28:\s*/, ''));
    if (hasResident('ananya')) out.push(conditionalSentences(p[14], residents));
    if (hasResident('meera')) out.push(conditionalSentences(p[15], residents));
    if (hasResident('devika')) out.push(conditionalSentences(p[16], residents));
    if (hasResident('deepa-shetty')) out.push(conditionalSentences(p[17], residents));
    out.push(p[18], p[19]);
    if (hasResident('ananya')) out.push(conditionalSentences(p[20], residents));
    if (hasResident('devika')) out.push(conditionalSentences(p[21], residents));
    if (hasResident('meera')) out.push(conditionalSentences(p[22], residents));
    out.push(p[23], p[24], p[25], p[26], p[27], p[28], p[29], p[30].replace('Nobody asks Candy to approve the wording.', 'Nobody asks me to approve the wording.'), p[31]);
  } else if (residents.length === 1) {
    if (attended) {
      out.push(selectedOutcome(C2_71_PARAGRAPHS[34], c228OutcomeKey(flags) ?? ''));
      out.push(p[37].replace(/^If Candy attended C2-28:\s*/, ''));
    } else {
      out.push('The resident describes the original temporary arrangement as it stands now. No new C2-28 outcome is attributed to the residents, and nobody speaks as though I attended a review I missed.');
    }
    const speaker = residents[0] === 'deepa-shetty' ? 'DEEPA' : residents[0].toUpperCase();
    const line = C2_71_PARAGRAPHS[39].split('\n').find(value => value.includes('**' + speaker + ':**'));
    if (line) out.push(cleanParagraph(line));
    out.push(p[40], p[41], p[42]);
  } else {
    out.push(attended
      ? 'I look at the visible arrangement without knowing what the residents decided at this review. I can recognise the limited next step that followed Sunday’s review, but I cannot tell whether the residents have agreed to keep it or what they may discuss later. I do not invent a resident decision, dialogue or a passerby exchange.'
      : 'I missed the earlier review. I see only the temporary arrangement as it stands; I do not know whether the residents have agreed to keep it or what they may discuss later. I do not invent a resident decision, dialogue or a passerby exchange.');
    out.push(p[45], p[46]);
  }
  return out.filter(Boolean).join('\n\n');
}


export function getChapterTwoFirstFollowThroughEvent(
  dayIndex: number,
  periodIndex: number,
  locationId: string,
  flags: string[],
  eligibleResidentIds: string[]
): FollowThroughResult | null {
  if (dayIndex !== 20 || locationId !== 'square' ||
      has(flags, 'c2-66-complete') || has(flags, 'c2-66-missed')) return null;

  const attendedPath = has(flags, 'c2-28-complete') && periodIndex === 1;
  const missedPath = has(flags, 'c2-28-missed') && periodIndex === 2;
  if (!attendedPath && !missedPath) return null;

  const allowed: EligibleResident[] = ['ananya', 'meera', 'devika', 'kiran-shetty', 'deepa-shetty'];
  const residents = eligibleResidentIds.filter((id): id is EligibleResident =>
    allowed.includes(id as EligibleResident) && has(flags, 'met-' + id)
  );
  const event: PersonalActivityEvent = {
    id: 'c2-66-first-follow-through',
    title: 'The first follow-through',
    category: 'personal',
    completeFlag: 'c2-66-complete',
    text: buildText(flags, residents),
    choices: [{
      label: 'Continue.',
      response: 'The temporary arrangement remains open to ordinary use. Nobody has been given a new duty, and the residents can decide what deserves another conversation.',
      flag: 'c2-66-follow-through-seen'
    }]
  };
  return { event, advancesTime: attendedPath };
}


function c232Event(text: string): PersonalActivityEvent {
  return {
    id: 'c2-32-hour-when-nobody-stops',
    title: 'The hour when nobody stops',
    category: 'personal',
    completeFlag: 'c2-32-complete',
    text,
    choices: [{
      label: 'Continue.',
      response: 'The seat works for tonight. Tomorrow it can be somewhere else if that is what the house needs.',
      flag: 'c2-32-evening-seen'
    }]
  };
}

/** C2-32 is the Sunday-evening family scene; both grandparents must be naturally present. */
export function getChapterTwoFamilyEveningEvent(
  dayIndex: number,
  periodIndex: number,
  locationId: string,
  flags: string[],
  presentPeople: string[]
): { event: PersonalActivityEvent; advancesTime: false } | null {
  if (dayIndex !== 20 || periodIndex !== 2 || locationId !== 'home' ||
      (!has(flags, 'c2-66-complete') && !has(flags, 'c2-66-missed')) ||
      has(flags, 'c2-32-complete') || has(flags, 'c2-32-missed') ||
      !presentPeople.includes('ajja') || !presentPeople.includes('ajji')) return null;
  return { event: c232Event("The square is nearly empty when I pass it on the way home. The bench is unoccupied. The tree moves slightly in the evening air. Nothing looks wrong. There simply isn't anyone there at that moment.\n\nAt home, Ajja is on the veranda with the radio playing softly. Ajji is moving a small seat away from the doorway. It is one of the light wooden ones that can be carried with one hand. Ajja looks up from his chair.\n\nAJJA: I thought we were keeping it there.\n\nAJJI: We were. It keeps getting in the way when someone carries something through.\n\nAJJA: It is easy enough to move.\n\nAJJI: Then it is easy enough to put back.\n\nThey both pause. Ajja says he likes having the seat near the doorway because he can sit there after his walk. Ajji says she likes the passage clear, especially when she has a tray or a bag in her hands. Neither is angry. They are describing two ordinary uses of the same space.\n\nI ask whether they want me to move it.\n\nAjji says I can if I want, but she does not want to make it my job. Ajja says it is not heavy. They look at each other, then at the seat.\n\nI reach for the seat, but Ajji lifts one hand.\n\nAJJI: Wait. Let me try the passage with the tray before we move it. If we shift it every time someone passes, we'll spend the evening moving furniture.\n\nAjja looks at the narrow space beside the doorway.\n\nAJJA: It was fine there yesterday.\n\nAJJI: Yesterday nobody carried the tray through while you were sitting on it.\n\nShe picks up the tray and tries to pass. Its edge catches against the seat. She stops, looks at the gap, then steps back. I move the seat towards the veranda wall, leaving enough room for Ajja to pull it closer when he wants to sit. Ajji walks through again, this time without turning sideways.\n\nAJJI: That works for tonight.\n\nAJJA: Tonight, then.\n\nHe tests the seat, moving it a little nearer to the wall. Ajji checks the passage once more and returns to the kitchen. When I sit nearby, Ajja turns the radio down but does not switch it off.\n\nAfter a while, he asks whether I expected the square to be busier.\n\nI say I had imagined people would be there most evenings.\n\nAJJA: Some evenings, yes. Not every evening.\n\nHe says he likes having somewhere nearby where he can sit for a few minutes without needing to make plans with anyone. Sometimes he wants to talk. Sometimes he wants to watch the lane and go home. He does not expect the square to provide company every time he visits.\n\nI ask whether he minds when someone he knows walks past without stopping.\n\nAJJA: Not at all. They may have somewhere to be. I may have nothing to say. We can still be neighbours.\n\nHe remembers that when I was younger, the visits were short. He used to point out things along the walk because there was always another place to show me before I went home. Now I am staying longer. He does not need to fill every quiet moment with a tour or an explanation.\n\nAJJA: You don't have to make a visit out of every evening.\n\nAjji carries the tray through the doorway and puts it down. She asks whether I have eaten enough. I say yes. She looks at the plate anyway, as if the answer is only one piece of evidence.\n\nAJJI: You say yes very quickly.\n\nCANDY: I did eat.\n\nAJJI: I didn't ask whether you ate. I asked whether it was enough.\n\nAjja looks over the rim of his cup.\n\nAJJA: This is a more difficult question than the bench.\n\nAjji tells him not to encourage me. She moves the tray closer and sits down for a few minutes. The conversation drifts to a small repair in the kitchen and whether the fan in the back room is making a new sound. Ajja says he will look at it tomorrow. Ajji says he can look, but she does not want him taking the cover off unless he has the right screwdriver.\n\nAJJA: I have the right screwdriver.\n\nAJJI: You have several screwdrivers. That is not the same thing.\n\nHe gives me a look that suggests this is an old argument. I ask whether they always disagree about small things.\n\nAJJA: Only the important ones.\n\nAJJI: He means the things I notice before he does.\n\nAjja laughs and leaves the radio playing. The seat stays where it works for tonight.\n\nAjja settles back into his chair and turns the radio up by one small notch. A presenter introduces an old song. Ajja recognises it before the first notes have finished.\n\nAJJA: This one used to come on when we were travelling.\n\nAjji pauses in the doorway.\n\nAJJI: You say that about every song.\n\nAJJA: Not every song. Only the good ones.\n\nShe says he remembers the tune because he likes the singer, not because it was playing on a particular journey. Ajja insists he heard it on a rainy bus ride years ago: the window fogged, the road slowed, and the conductor asked people to move their bags away from the aisle.\n\nI ask whether they were travelling together.\n\nAjji says they were travelling together to visit relatives and spent most of the ride discussing whether they had packed enough food. Ajja says that was important; Ajji replies that he had packed enough for twice as many people as were travelling.\n\nBefore the song reaches its second verse, Ajja asks whether I remember the road. I remember the bus window and the bags in the aisle, but not the destination. He thinks for a moment, then admits he may have combined two journeys: one had the rain, another the crowded bus and extra food.\n\nAJJA: I remember the rain. Maybe I've put it on the wrong trip.\n\nAJJI: Ayyo, that is a convenient way to defend a story when the dates have gone missing. Ajja tells her she remembers the destination differently every time too. She replies that she remembers the destination perfectly; she simply refuses to pretend the bus ride was an adventure.\n\nAjja says they were tired when they arrived and went straight to the house. Ajji says they first had to find the food bag he had packed separately and then forgotten. He says it was safe; she says it was safe because she found it.\n\nTheir versions do not quite match, but neither tries to prove the other wrong. Ajja remembers the road and the song; Ajji remembers the bag, the delay and getting everyone where they needed to be.\n\nAJJI: He remembers the part that sounds good when he tells it. I remember what we had to do.\n\nAJJA: We were both on the bus. We just paid attention to different things.\n\nShe gives him a look that says she is not conceding the argument, but she does not continue it. The song has moved on. Ajja taps the arm of his chair once, quietly keeping time.\n\nI ask whether they still travel together when they can.\n\nAjji says they still travel together, though they do not always choose the same kind of day. Ajja likes early starts and seeing how far they can go before lunch; she prefers knowing where they will stop and whether they can sit comfortably. Sometimes they take the longer route for him; sometimes they return early because she has had enough of the heat.\n\nAJJA: We don't have to enjoy every minute in the same way.\n\nHe says that when they were younger, they sometimes mistook different preferences for disagreement about the whole trip. Now one can continue while the other turns back. Ajji teases him for calling a long route \"just a little farther\"; he says she is ready to leave before finding her sandals. Their smiles make the familiar argument feel safe.\n\nI look at the seat near the wall. It works for both of them tonight; tomorrow they may want it somewhere else. They have made the adjustment they need without turning it into a permanent agreement.\n\nAjja asks whether I have found that staying longer changes the way I remember a place. I say that a short visit leaves me with the things we did. This time I remember what happened between them: the radio being turned down, someone moving a chair, the kitchen light going off, the same conversation continuing after nobody has anything important to say.\n\nAJJA: You stay longer, you see what we do when we're not showing you around.\n\nAjji says that is probably because I have stopped asking what we are doing next. I tell her I still ask sometimes. She says she knows; she has heard me.\n\nAJJI: The radio is better.\n\nAjja stops humming and laughs. He says she has never appreciated a live performance. She tells him that she appreciates one when it is in tune.\n\nThe song continues beneath their conversation. Nobody tries to turn the memory into a lesson or settle which details belong to which journey. Ajji returns to her chair with the tray; Ajja leaves the radio where it is. Their different memories can stay different."), advancesTime: false };
}

const trialOutcome = (flags: string[]): string => {
  if (has(flags, 'c2-28-bench-moved')) return 'The bench has shifted slightly. The change opens room near the turn, though the seat receives less shade at this hour.';
  if (has(flags, 'c2-28-notice-improved')) return 'The bench remains in its original position. The notice is easier to read from the green-path approach.';
  if (has(flags, 'c2-28-open-patch')) return 'The open area remains free of furniture and permanent markings. People pass through, pause and play there at different times.';
  if (has(flags, 'c2-28-wait-for-observations')) return 'The arrangement remains unchanged after the first follow-through period. No physical adjustment was made.';
  return 'The original temporary arrangement from C2-12 remains in use. I do not know of an additional C2-28 change.';
};

const conclusionLines: Record<EligibleResident, string> = {
  ananya: 'Ananya says the arrangement has had enough ordinary use to keep it for now, but not enough to call it finished. She does not want to adjust it every time someone notices a small difference.',
  meera: 'Meera says her photographs show a few different hours, but cannot tell them how everyone felt. She is willing to keep them as a dated record, not proof of agreement.',
  devika: 'Devika says the note can describe what is being kept for now without promising a permanent rule or another meeting.',
  'kiran-shetty': 'Kiran keeps the paving report separate. The layout discussion cannot claim that an inspection or repair has taken place.',
  'deepa-shetty': 'Deepa says the open patch is useful because it has not been assigned to one group or one purpose.'
};

/** C2-71 closes the shared-space thread without inventing resident attendance or consensus. */
export function getChapterTwoTrialConclusionEvent(
  dayIndex: number,
  periodIndex: number,
  locationId: string,
  flags: string[],
  eligibleResidentIds: string[]
): { event: PersonalActivityEvent; advancesTime: false } | null {
  if (dayIndex !== 20 || periodIndex !== 2 || locationId !== 'square' ||
      (!has(flags, 'c2-32-complete') && !has(flags, 'c2-32-missed')) ||
      has(flags, 'c2-71-complete') || has(flags, 'c2-71-missed')) return null;

  const allowed: ConclusionResident[] = ['ananya', 'meera', 'devika', 'deepa-shetty'];
  const residents = eligibleResidentIds.filter((id): id is ConclusionResident =>
    allowed.includes(id as ConclusionResident) && has(flags, 'met-' + id)
  );
  const text = buildTrialConclusionText(flags, residents);


  return {
    event: {
      id: 'c2-71-what-the-trial-leaves-behind',
      title: 'What the trial leaves behind',
      category: 'personal',
      completeFlag: 'c2-71-complete',
      text,
      choices: [{
        label: 'Continue.',
        response: 'The temporary arrangement remains in ordinary use. I have not been asked to approve it, monitor it or make it permanent.',
        flag: residents.length ? 'c2-71-resident-review-heard' : 'c2-71-candy-only-seen'
      }]
    },
    advancesTime: false
  };
}
