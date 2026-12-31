import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../src/story/arcs/chapter-two-early-mainline.ts", import.meta.url), "utf8");

test("Chapter Two early-mainline dialogue uses real paragraph breaks", () => {
  assert.equal(source.includes(".join('\\\\n\\\\n')"), false, "dialogue must not render literal backslash-n separators");
  assert.equal(source.includes(".join('\\n\\n')"), true, "dialogue paragraphs must use newline separators");
});
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const arc = await import("data:text/javascript;base64," + Buffer.from(javascript).toString("base64"));

const get = (day, period, location, flags = [], week = 2, relationships = {}) =>
  arc.getChapterTwoEarlyMainlineEvent(day, period, location, flags, week, relationships);
const getTara = (day, period, location, flags = [], week = 3) =>
  arc.getChapterTwoTaraMainlineEvent(day, period, location, flags, week);

const youthSource = await readFile(new URL("../src/story/arcs/youth.ts", import.meta.url), "utf8");
test("Youth story dialogue uses real paragraph breaks", () => {
  const escapedSeparator = String.fromCharCode(92).repeat(2) + "n" + String.fromCharCode(92).repeat(2) + "n";
  assert.equal(youthSource.includes(escapedSeparator), false);
});
const youthJavascript = ts.transpileModule(youthSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const youth = await import("data:text/javascript;base64," + Buffer.from(youthJavascript).toString("base64"));

const meeraSource = await readFile(new URL("../src/story/arcs/meera.ts", import.meta.url), "utf8");
const meeraJavascript = ts.transpileModule(meeraSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const meera = await import("data:text/javascript;base64," + Buffer.from(meeraJavascript).toString("base64"));

const grandparentsSource = await readFile(new URL("../src/story/arcs/grandparents.ts", import.meta.url), "utf8");
const grandparentsJavascript = ts.transpileModule(grandparentsSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const grandparents = await import("data:text/javascript;base64," + Buffer.from(grandparentsJavascript).toString("base64"));

const calendarSource = await readFile(new URL("../src/world/calendar.ts", import.meta.url), "utf8");
const calendarJavascript = ts.transpileModule(calendarSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const calendar = await import("data:text/javascript;base64," + Buffer.from(calendarJavascript).toString("base64"));

async function loadWorldModule() {
  const worldSource = await readFile(new URL("../src/world/daily-loop.ts", import.meta.url), "utf8");
  const placesSource = await readFile(new URL("../src/world/places.ts", import.meta.url), "utf8");
  const placesJavascript = ts.transpileModule(placesSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const placesUrl = "data:text/javascript;base64," + Buffer.from(placesJavascript).toString("base64");
  let worldJavascript = ts.transpileModule(worldSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  worldJavascript = worldJavascript.replaceAll("'./places'", JSON.stringify(placesUrl));
  worldJavascript = worldJavascript.replaceAll('"./places"', JSON.stringify(placesUrl));
  return import("data:text/javascript;base64," + Buffer.from(worldJavascript).toString("base64"));
}


test("C2-23 is a Tuesday-afternoon Candy-only observation after the rain", () => {
  const event = get("TUESDAY", "AFTERNOON", "green-path", [], 3);
  assert.equal(calendar.getWeatherForDate(new Date(2026, 5, 23)).condition, "rain", "the authored afternoon follows the deterministic rain day");
  assert.equal(event.id, "c2-23-rain-changes-route");
  assert.equal(event.character, "candy");
  assert.equal(event.speaker, "Narration");
  assert.equal(event.locationId, "green-path");
  assert.equal(event.completeFlag, "c2-23-complete");
  assert.equal(event.requiresCharacterPresence, false);
  assert.match(event.text, /The rain has stopped/);
  assert.match(event.text, /I can't tell from here/);
  assert.match(event.text, /I take the wider approach rather than stepping across the wet groove/);
  assert.match(event.text, /The view changes with where I stand/);
  assert.match(event.text, /The route has not become unusable/);
  assert.match(event.text, /Neither would tell me where the water came from/);
  assert.deepEqual([...event.text.matchAll(/\*\*([A-Z-]+):\*\*/g)].map(match => match[1]), ["PASSER-BY", "CANDY"]);
  assert.equal(event.choices.length, 1, "the scene is an observation, not a new decision");
  assert.deepEqual(event.choices[0].effects, [], "the scene creates no new relationship or world-state effect");
  assert.equal(get("TUESDAY", "AFTERNOON", "green-path", ["c2-23-complete"], 3), null);
  assert.equal(get("TUESDAY", "AFTERNOON", "green-path", [], 2), null);
  assert.equal(get("TUESDAY", "EVENING", "green-path", [], 3), null);
  assert.equal(get("TUESDAY", "AFTERNOON", "square", [], 3), null);
});



test("C2-56 connects Ravi's established provision store without creating a purchase or errand", () => {
  const event = get("TUESDAY", "EVENING", "provision", [], 2);
  assert.equal(event.id, "c2-56-ravi-remembers-the-house");
  assert.equal(event.character, "candy");
  assert.equal(event.locationId, "provision");
  assert.equal(event.completeFlag, "c2-56-complete");
  assert.equal(event.advancesTime, false);
  assert.match(event.text, /You're Saraswathi aunty's grandson/);
  assert.match(event.text, /You don't have to remember me\. I remember the house/);
  assert.match(event.text, /I leave without buying anything/);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects.map(effect => effect.flag), ["visited-provision"]);
  const known = get("TUESDAY", "EVENING", "provision", ["visited-provision"], 2);
  assert.deepEqual(known.choices[0].effects, []);
  assert.equal(get("TUESDAY", "EVENING", "provision", ["c2-56-complete"], 2), null);
  assert.equal(get("TUESDAY", "AFTERNOON", "provision", [], 2), null);
  assert.equal(get("WEDNESDAY", "EVENING", "provision", [], 2), null);
  assert.equal(get("TUESDAY", "EVENING", "market", [], 2), null);
  assert.equal(get("TUESDAY", "EVENING", "provision", [], 3), null, "the 16 June scene must not reappear in Week 3");
});

test("C2-60 requires Isha and Deepa's scheduled presence and preserves Isha's four-way authorship choice", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("SATURDAY", "MORNING", "shetty-home", [], 12);
  assert.ok(people.some(person => person.id === "isha-shetty" && person.status === "around"));
  assert.ok(people.some(person => person.id === "deepa-shetty" && person.status === "around"));

  const firstMeeting = youth.getIshaMainlineDesignEvent("SATURDAY", "MORNING", "shetty-home", [], 2);
  assert.equal(firstMeeting.id, "c2-60-isha-coursework");
  assert.equal(firstMeeting.character, "isha-shetty");
  assert.equal(firstMeeting.completeFlag, "c2-60-complete");
  assert.equal(firstMeeting.requiresCharacterPresence, true);
  assert.equal(firstMeeting.advancesTime, false);
  assert.equal(firstMeeting.choices.length, 4);
  const expectedFlags = ["c2-60-first-impression", "c2-60-emotion", "c2-60-doorway", "c2-60-no-judgment"];
  assert.deepEqual(firstMeeting.choices.map(choice => choice.effects[choice.effects.length - 1].flag), expectedFlags);
  assert.ok(firstMeeting.choices.every(choice => choice.effects.some(effect => effect.flag === "met-isha")));
  assert.ok(firstMeeting.choices.every(choice => choice.effects.some(effect => effect.flag === "met-deepa-shetty")));
  assert.ok(firstMeeting.choices.every(choice => choice.response.includes("Deepa looks at the third version once more")));
  assert.ok(firstMeeting.choices.every(choice => choice.effects.every(effect => !("chemistry" in (effect.changes ?? {})))));

  const known = youth.getIshaMainlineDesignEvent("SATURDAY", "MORNING", "shetty-home", ["met-isha", "met-deepa-shetty"], 2);
  assert.deepEqual(known.choices.map(choice => choice.effects[0].flag), expectedFlags);
  const noticeCallback = youth.getIshaMainlineDesignEvent("SATURDAY", "MORNING", "shetty-home", ["met-isha", "met-deepa-shetty", "c2-49-complete"], 2);
  assert.match(noticeCallback.text, /noticeboard exercise made her think about what a newcomer needs to understand quickly/);
  assert.equal(youth.getIshaMainlineDesignEvent("SATURDAY", "MORNING", "shetty-home", ["c2-60-complete"], 2), null);
  assert.equal(youth.getIshaMainlineDesignEvent("SATURDAY", "MORNING", "shetty-home", ["c2-60-missed"], 2), null);
  assert.equal(youth.getIshaMainlineDesignEvent("FRIDAY", "MORNING", "shetty-home", [], 2), null);
  assert.equal(youth.getIshaMainlineDesignEvent("SATURDAY", "MORNING", "shetty-home", [], 3), null);
});

test("C2-78 connects Kabir's movable bus-stop card inside the two-week window", () => {
  const event = youth.getKabirMainlineEvent("SATURDAY", "AFTERNOON", "shetty-home", ["met-kabir"], 3);
  assert.equal(event.id, "c2-78-kabir-stop-card");
  assert.equal(event.locationId, "shetty-home");
  assert.equal(event.completeFlag, "c2-78-complete");
  assert.match(event.text, /The stop is not attached to the cardboard base/);
  assert.equal(youth.getKabirMainlineEvent("SATURDAY", "AFTERNOON", "shetty-home", ["met-kabir"], 4), null);
  assert.equal(youth.getKabirMainlineEvent("SATURDAY", "AFTERNOON", "shetty-home", ["met-kabir", "chapter-two-complete"], 3), null);
});

test("C2-67 connects the existing Lake Lights Evening without spawning unavailable neighbours", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("SUNDAY", "EVENING", "lake", [], 13);
  assert.ok(people.some(person => person.id === "ajja" && person.status === "around"));
  assert.ok(people.some(person => person.id === "ajji" && person.status === "around"));

  const festival = calendar.getFestivalsForDate(new Date(2026, 5, 21)).find(item => item.id === "lake-lights");
  assert.ok(festival);
  const activity = calendar.getFestivalActivityEvent(festival);
  assert.equal(activity.id, "festival-lake-lights");

  const event = get("SUNDAY", "EVENING", "lake", [], 2);
  assert.equal(event.id, "c2-67-lake-lights-evening");
  assert.equal(event.character, "ajja");
  assert.equal(event.locationId, "lake");
  assert.equal(event.completeFlag, "c2-67-complete");
  assert.equal(event.requiresCharacterPresence, true);
  assert.equal(event.advancesTime, false);
  assert.match(event.text, /The path is the same\. The way people use it changes/);
  assert.match(event.text, /The lake is full of small groups and separate conversations/);
  assert.doesNotMatch(event.text, /If Candy has met Meera/);
  assert.doesNotMatch(event.text, /If Candy has met Kavitha/);
  assert.doesNotMatch(event.text, /If Candy has met Rohan/);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects, []);
  assert.notEqual(event.completeFlag, activity.completeFlag);
  assert.equal(get("SUNDAY", "EVENING", "lake", ["c2-67-complete"], 2), null);
  assert.equal(get("SUNDAY", "AFTERNOON", "lake", [], 2), null);
  assert.equal(get("SUNDAY", "EVENING", "lake", [], 3), null);

  const ajjiArcFlags = ["ajji-arc-1-complete", "ajji-arc-2-complete", "ajji-arc-3-complete"];
  assert.equal(grandparents.getAjjiArcEvent("SUNDAY", "EVENING", "home", ajjiArcFlags, 3).id, "ajji-arc-close");
  assert.equal(grandparents.getAjjiArcEvent("SUNDAY", "EVENING", "home", ajjiArcFlags, 2), null);
  assert.equal(world.peopleAt("SUNDAY", "EVENING", "home", [], 13).some(person => person.id === "ajji"), false);
  assert.equal(world.peopleAt("SUNDAY", "EVENING", "home", [], 20).some(person => person.id === "ajji"), true);
});

test("C2-57 connects the ordinary family video call inside the two-week chapter", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("TUESDAY", "EVENING", "home", [], 15);
  assert.ok(people.some(person => person.id === "ajja" && person.status === "around"));
  assert.ok(people.some(person => person.id === "ajji" && person.status === "around"));

  const event = get("TUESDAY", "EVENING", "home", [], 3);
  assert.equal(event.id, "c2-57-family-call");
  assert.equal(event.character, "candy");
  assert.equal(event.locationId, "home");
  assert.equal(event.completeFlag, "c2-57-complete");
  assert.equal(event.advancesTime, false);
  assert.match(event.text, /temporary resident/);
  assert.match(event.text, /You've been there just over a week/);
  assert.doesNotMatch(event.text, /PROLOGUE CONTINUITY|First-meeting recovery|stay-motivation-grandparents/);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects, []);

  const grandparentsMotivation = get("TUESDAY", "EVENING", "home", ["stay-motivation-grandparents"], 3);
  assert.match(grandparentsMotivation.text, /ordinary time with Ajja and Ajji/);
  assert.doesNotMatch(grandparentsMotivation.text, /knowing a road and knowing the people/);
  const neighbourhoodMotivation = get("TUESDAY", "EVENING", "home", ["stay-motivation-neighbourhood"], 3);
  assert.match(neighbourhoodMotivation.text, /knowing a road and knowing the people/);
  const rhythmMotivation = get("TUESDAY", "EVENING", "home", ["stay-motivation-rhythm"], 3);
  assert.match(rhythmMotivation.text, /few ordinary weeks without planning every day/);
  const noMotivation = get("TUESDAY", "EVENING", "home", [], 3);
  assert.doesNotMatch(noMotivation.text, /I wanted the ordinary time|I wanted to see what the neighbourhood|I wanted a few ordinary weeks/);

  assert.equal(get("TUESDAY", "EVENING", "home", ["c2-57-complete"], 3), null);
  assert.equal(get("TUESDAY", "AFTERNOON", "home", [], 3), null);
  assert.equal(get("TUESDAY", "EVENING", "home", [], 2), null);
  const ajjiOptional = grandparents.getAjjiChapterTwoEvent("TUESDAY", "EVENING", "home", ["c2-57-complete"], 3);
  assert.equal(ajjiOptional.id, "c2-ajji-cuttings");
  assert.match(ajjiOptional.text, /asks whether I want a cutting/);
  assert.match(ajjiOptional.text, /The square layout remains undecided/);
  assert.doesNotMatch(ajjiOptional.text, /Deepa asked|bring a few cuttings|starting a register/);
  assert.deepEqual(ajjiOptional.choices.map(choice => choice.label), [
    "Accept the cutting and look after it at home.",
    "Leave the cutting with Ajji."
  ]);
  assert.equal(ajjiOptional.choices[0].effects[0].flag, "c2-ajji-personal-cutting-accepted");
  assert.equal(ajjiOptional.choices[1].effects[0].flag, "c2-ajji-personal-cutting-declined");
  assert.deepEqual(ajjiOptional.choices[0].effects[0].changes, {});
  assert.deepEqual(ajjiOptional.choices[1].effects[0].changes, {});
  assert.equal(grandparents.getAjjiChapterTwoEvent("MONDAY", "EVENING", "home", [], 3), null);
  assert.equal(grandparents.getAjjiChapterTwoEvent("TUESDAY", "AFTERNOON", "home", [], 3), null);
  const resolver = await readFile(new URL("../src/story/arcs/index.ts", import.meta.url), "utf8");
  assert.ok(resolver.indexOf("?? getChapterTwoEarlyMainlineEvent") < resolver.indexOf("?? getAjjiChapterTwoEvent"));
});

test("C2-61 connects Meera's invited personal photo-essay visit without replacing her optional home arc", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("WEDNESDAY", "EVENING", "meera-home", ["met-meera"], 9);
  assert.ok(people.some(person => person.id === "meera" && person.status === "around"));

  const event = meera.getMeeraPersonalEssayEvent("WEDNESDAY", "EVENING", "meera-home", ["met-meera"], 2);
  assert.equal(event.id, "c2-61-meera-personal-photo-essay");
  assert.equal(event.character, "meera");
  assert.equal(event.locationId, "meera-home");
  assert.equal(event.completeFlag, "c2-61-complete");
  assert.equal(event.requiresCharacterPresence, true);
  assert.equal(event.advancesTime, false);
  assert.equal(event.title, "The town between showers");
  assert.match(event.text, /Maybe rain isn't the subject/);
  assert.match(event.text, /The pictures can sit together because they share a feeling/);
  assert.doesNotMatch(event.text, /\*\*Continuity:\*\*/);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects, []);
  assert.equal(meera.getMeeraPersonalEssayEvent("WEDNESDAY", "EVENING", "meera-home", [], 2), null);
  assert.equal(meera.getMeeraPersonalEssayEvent("WEDNESDAY", "EVENING", "meera-home", ["met-meera", "c2-61-complete"], 2), null);
  assert.equal(meera.getMeeraPersonalEssayEvent("FRIDAY", "EVENING", "meera-home", ["met-meera"], 2), null);
  assert.equal(meera.getMeeraPersonalEssayEvent("WEDNESDAY", "EVENING", "meera-home", ["met-meera"], 3), null);

  const laterOptional = meera.getMeeraChapterTwoEvent("FRIDAY", "EVENING", "meera-home", ["met-meera", "c2-61-complete"], 2);
  assert.equal(laterOptional.id, "c2-meera-photo-essay");

  const resolver = await readFile(new URL("../src/story/arcs/index.ts", import.meta.url), "utf8");
  assert.ok(resolver.indexOf("?? getMeeraPersonalEssayEvent") < resolver.indexOf("?? getMeeraChapterTwoEvent"));
});

test("C2-59 connects Meera's independent freelance scope decision before her optional photo arc", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("WEDNESDAY", "MORNING", "green-path", [], 16);
  assert.ok(people.some(person => person.id === "meera" && person.status === "around"));

  const firstMeeting = meera.getMeeraFreelanceScopeEvent("WEDNESDAY", "MORNING", "green-path", [], 3);
  assert.equal(firstMeeting.id, "c2-59-meera-freelance-scope");
  assert.equal(firstMeeting.character, "meera");
  assert.equal(firstMeeting.locationId, "green-path");
  assert.equal(firstMeeting.completeFlag, "c2-59-complete");
  assert.equal(firstMeeting.requiresCharacterPresence, true);
  assert.equal(firstMeeting.advancesTime, false);
  assert.match(firstMeeting.text, /I’m Meera/);
  assert.doesNotMatch(firstMeeting.text, /First-meeting recovery/);
  assert.match(firstMeeting.text, /The original agreement was for a small set of images/);
  assert.match(firstMeeting.text, /a separate estimate once we've confirmed the timing/);
  assert.equal(firstMeeting.choices.length, 1);
  assert.deepEqual(firstMeeting.choices[0].effects.map(effect => effect.flag), ["met-meera"]);
  assert.doesNotMatch(firstMeeting.text, /₹|\b\d{4}\b/);

  const known = meera.getMeeraFreelanceScopeEvent("WEDNESDAY", "MORNING", "green-path", ["met-meera"], 3);
  assert.deepEqual(known.choices[0].effects, []);
  assert.equal(meera.getMeeraFreelanceScopeEvent("WEDNESDAY", "MORNING", "green-path", ["c2-59-complete"], 3), null);
  assert.equal(meera.getMeeraFreelanceScopeEvent("FRIDAY", "MORNING", "green-path", [], 3), null);
  assert.equal(meera.getMeeraFreelanceScopeEvent("WEDNESDAY", "AFTERNOON", "green-path", [], 3), null);
  assert.equal(meera.getMeeraFreelanceScopeEvent("WEDNESDAY", "MORNING", "green-path", [], 2), null);

  const resolver = await readFile(new URL("../src/story/arcs/index.ts", import.meta.url), "utf8");
  assert.ok(resolver.indexOf("?? getMeeraFreelanceScopeEvent") < resolver.indexOf("?? getMeeraArcEvent"));
});

test("C2-58 preserves all four Rohan invitation outcomes and completes the shared conversation", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("MONDAY", "EVENING", "nayak-home", [], 14);
  assert.ok(people.some(person => person.id === "rohan-nayak" && person.status === "around"));

  const firstMeeting = youth.getRohanMainlineInviteEvent("MONDAY", "EVENING", "nayak-home", [], 3);
  assert.equal(firstMeeting.id, "c2-58-rohan-invitation");
  assert.equal(firstMeeting.character, "rohan-nayak");
  assert.equal(firstMeeting.completeFlag, "c2-58-complete");
  assert.equal(firstMeeting.requiresCharacterPresence, true);
  assert.equal(firstMeeting.advancesTime, false);
  assert.match(firstMeeting.text, /I’m Rohan/);
  assert.equal(firstMeeting.choices.length, 4);
  const expectedFlags = ["r2-invite-one-game", "r2-invite-delegate", "r2-invite-open-time", "r2-invite-unsent"];
  assert.deepEqual(firstMeeting.choices.map(choice => choice.effects[choice.effects.length - 1].flag), expectedFlags);
  for (const choice of firstMeeting.choices) {
    assert.match(choice.response, /nobody had a bad time before they even arrived/);
    assert.match(choice.response, /The invitation can be open without asking anyone to account/);
    assert.match(choice.response, /there is no date attached/);
  }
  assert.ok(firstMeeting.choices.every(choice => choice.effects.some(effect => effect.flag === "met-rohan")));

  const known = youth.getRohanMainlineInviteEvent("MONDAY", "EVENING", "nayak-home", ["met-rohan"], 3);
  assert.deepEqual(known.choices.map(choice => choice.effects[0].flag), expectedFlags);
  assert.equal(youth.getRohanMainlineInviteEvent("MONDAY", "EVENING", "nayak-home", ["c2-58-complete"], 3), null);
  assert.equal(youth.getRohanMainlineInviteEvent("MONDAY", "EVENING", "nayak-home", ["c2-58-missed"], 3), null);
  assert.equal(youth.getRohanMainlineInviteEvent("FRIDAY", "EVENING", "nayak-home", [], 2), null);
  assert.equal(youth.getRohanMainlineInviteEvent("SATURDAY", "EVENING", "nayak-home", [], 2), null, "the retired Saturday slot stays closed");
  assert.equal(youth.getRohanMainlineInviteEvent("SATURDAY", "EVENING", "nayak-home", [], 3), null);
});

test("C2-49 connects Isha's private design exercise before the later public notice test", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("THURSDAY", "AFTERNOON", "shetty-home", [], 10);
  assert.ok(people.some(person => person.id === "isha-shetty" && person.status === "around"));

  const event = get("THURSDAY", "AFTERNOON", "shetty-home", [], 2);
  assert.equal(event.id, "c2-49-isha-design-page");
  assert.equal(event.character, "isha-shetty");
  assert.equal(event.completeFlag, "c2-49-complete");
  assert.equal(event.requiresCharacterPresence, true);
  assert.equal(event.advancesTime, false);
  assert.match(event.text, /I’m Isha/);
  assert.match(event.text, /I can make a blank space look intentional/);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects.map(effect => effect.flag), ["met-isha"]);
  const known = get("THURSDAY", "AFTERNOON", "shetty-home", ["met-isha"], 2);
  assert.deepEqual(known.choices[0].effects, []);
  assert.equal(get("THURSDAY", "AFTERNOON", "shetty-home", ["c2-49-complete"], 2), null);
  assert.equal(get("FRIDAY", "AFTERNOON", "shetty-home", [], 2), null);
});

test("C2-50 connects Ajji's shared market outing without consuming her optional arc", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("TUESDAY", "AFTERNOON", "market", [], 8);
  assert.ok(people.some(person => person.id === "ajji" && person.status === "around"));
  assert.ok(people.some(person => person.id === "ramesh-market-vendor" && person.status === "around"));
  assert.ok(people.some(person => person.id === "leela-market-vendor" && person.status === "busy"));

  const event = get("TUESDAY", "AFTERNOON", "market", [], 2);
  assert.equal(event.id, "c2-50-ajji-market-outing");
  assert.equal(event.character, "ajji");
  assert.equal(event.completeFlag, "c2-50-complete");
  assert.equal(event.requiresCharacterPresence, true);
  assert.equal(event.advancesTime, false);
  assert.match(event.text, /The list doesn't know what the vegetables look like today/);
  assert.match(event.text, /Buying something is easy\. Using it properly is the part that matters/);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects.map(effect => effect.flag), ["visited-market"]);
  const known = get("TUESDAY", "AFTERNOON", "market", ["visited-market"], 2);
  assert.deepEqual(known.choices[0].effects, []);
  assert.equal(get("TUESDAY", "AFTERNOON", "market", ["c2-50-complete"], 2), null);

  const ajjiArcStillAvailable = grandparents.getAjjiArcEvent("TUESDAY", "AFTERNOON", "market", ["c2-50-complete", "visited-market"]);
  assert.equal(ajjiArcStillAvailable.id, "ajji-arc-cuttings");
  const resolver = await readFile(new URL("../src/story/arcs/index.ts", import.meta.url), "utf8");
  assert.ok(resolver.indexOf("const earlyMainlineEvent = getChapterTwoEarlyMainlineEvent") < resolver.indexOf("const grandparentEvent = getGrandparentCharacterArcEvent"),
    "scheduled Chapter Two mainline scenes take priority over optional grandparent arcs in shared windows");
});

test("C2-52 connects Nikhil's first café visit using only existing discovery and conversation flags", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("WEDNESDAY", "AFTERNOON", "cafe", [], 9);
  assert.ok(people.some(person => person.id === "nikhil-cafe-owner" && person.status === "around"));

  const firstVisit = get("WEDNESDAY", "AFTERNOON", "cafe", [], 2);
  assert.equal(firstVisit.id, "c2-52-nikhil-window-table");
  assert.equal(firstVisit.character, "candy");
  assert.equal(firstVisit.locationId, "cafe");
  assert.equal(firstVisit.completeFlag, "c2-52-complete");
  assert.equal(firstVisit.advancesTime, false);
  assert.match(firstVisit.text, /I’m Nikhil, by the way/);
  assert.equal(firstVisit.choices.length, 1);
  assert.deepEqual(firstVisit.choices[0].effects.map(effect => effect.flag), ["visited-cafe", "cafe-talked-to-nikhil"]);

  const known = get("WEDNESDAY", "AFTERNOON", "cafe", ["visited-cafe", "cafe-talked-to-nikhil"], 2);
  assert.doesNotMatch(known.text, /I’m Nikhil, by the way/);
  assert.deepEqual(known.choices[0].effects, []);
  const discoveredOnly = get("WEDNESDAY", "AFTERNOON", "cafe", ["visited-cafe"], 2);
  assert.deepEqual(discoveredOnly.choices[0].effects.map(effect => effect.flag), ["cafe-talked-to-nikhil"]);
  assert.equal(get("WEDNESDAY", "AFTERNOON", "cafe", ["c2-52-complete"], 2), null);
  assert.equal(get("WEDNESDAY", "MORNING", "cafe", [], 2), null);
  assert.equal(get("WEDNESDAY", "AFTERNOON", "cafe", [], 3), null);
});

test("C2-55 connects Ajja's Wednesday lake walk without blocking his Friday arc", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("WEDNESDAY", "AFTERNOON", "lake", [], 16);
  assert.ok(people.some(person => person.id === "ajja" && person.status === "around"));

  const event = get("WEDNESDAY", "AFTERNOON", "lake", [], 3);
  assert.equal(event.id, "c2-55-ajjas-lake-walk");
  assert.equal(event.character, "ajja");
  assert.equal(event.locationId, "lake");
  assert.equal(event.completeFlag, "c2-55-complete");
  assert.equal(event.requiresCharacterPresence, true);
  assert.equal(event.advancesTime, false);
  assert.match(event.text, /I'm going as far as the lake/);
  assert.match(event.text, /I don't need to turn every walk into an inspection/);
  assert.match(event.text, /I wouldn't go looking for them/);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects, []);
  assert.equal(get("WEDNESDAY", "AFTERNOON", "lake", ["c2-55-complete"], 3), null);
  assert.equal(get("FRIDAY", "AFTERNOON", "lake", [], 2), null, "the original Friday slot stays available to Ajja's existing arc");
  assert.equal(get("WEDNESDAY", "AFTERNOON", "lake", [], 2), null);
});

test("C2-54 connects Kavya's Sunday bakery scene and records only existing discovery/conversation flags", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("SUNDAY", "AFTERNOON", "bakery", [], 10);
  assert.ok(people.some(person => person.id === "kavya-baker" && person.status === "around"));
  const event = get("SUNDAY", "AFTERNOON", "bakery", [], 2);
  assert.equal(event.id, "c2-54-kavya-bakery-afternoon");
  assert.equal(event.character, "candy");
  assert.equal(event.locationId, "bakery");
  assert.equal(event.completeFlag, "c2-54-complete");
  assert.equal(event.advancesTime, false);
  assert.equal(event.title, "The last tray isn't the last batch");
  assert.match(event.text, /I'm Kavya, by the way/);
  assert.match(event.text, /The rain doesn't change the recipe/);
  assert.match(event.text, /A recipe helps me repeat something/);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects.map(effect => effect.flag), ["visited-bakery", "bakery-talked-to-kavya"]);
  const known = get("SUNDAY", "AFTERNOON", "bakery", ["visited-bakery", "bakery-talked-to-kavya"], 2);
  assert.equal(known.id, "c2-54-kavya-bakery-afternoon");
  assert.doesNotMatch(known.text, /I'm Kavya, by the way/);
  assert.deepEqual(known.choices[0].effects, []);
  assert.equal(get("SUNDAY", "AFTERNOON", "bakery", ["c2-54-complete"], 2), null);
  assert.equal(get("SUNDAY", "AFTERNOON", "bakery", [], 3), null);
  assert.equal(get("SUNDAY", "AFTERNOON", "market", [], 2), null);
});

test("C2-49 connects Isha's private design exercise without creating an assignment", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("THURSDAY", "AFTERNOON", "shetty-home", [], 10);
  assert.ok(people.some(person => person.id === "isha-shetty" && person.status === "around"));

  const firstMeeting = get("THURSDAY", "AFTERNOON", "shetty-home", [], 2);
  assert.equal(firstMeeting.id, "c2-49-isha-design-page");
  assert.equal(firstMeeting.character, "isha-shetty");
  assert.equal(firstMeeting.speaker, "Narration");
  assert.equal(firstMeeting.requiresCharacterPresence, true);
  assert.match(firstMeeting.text, /I’m Isha\. I live here with my parents/);
  assert.match(firstMeeting.text, /I don't want to make a beautiful page for information nobody has agreed on/);
  assert.match(firstMeeting.text, /I can make a blank space look intentional/);
  assert.match(firstMeeting.text, /Test with someone who has not seen the draft/);
  assert.equal(firstMeeting.choices.length, 1);
  assert.equal(firstMeeting.choices[0].label, "Continue");
  assert.ok(firstMeeting.choices[0].effects.some(effect => effect.character === "isha-shetty" && effect.flag === "met-isha"));

  const known = get("THURSDAY", "AFTERNOON", "shetty-home", ["met-isha"], 2);
  assert.doesNotMatch(known.text, /I’m Isha\. I live here with my parents/);
  assert.deepEqual(known.choices[0].effects, []);
  assert.equal(get("THURSDAY", "AFTERNOON", "shetty-home", ["c2-49-complete"], 2), null);
  assert.equal(get("FRIDAY", "AFTERNOON", "shetty-home", [], 2), null);
});

test("C2-46 remains reachable after a missed C2-51 and recovers Ananya's first meeting", async () => {
  const world = await loadWorldModule();
  const unknownPresence = world.peopleAt("TUESDAY", "MORNING", "ananya", [], 15);
  assert.ok(unknownPresence.some(person => person.id === "ananya" && person.status === "around"));
  const knownPresence = world.peopleAt("TUESDAY", "MORNING", "ananya", ["met-ananya"], 15);
  assert.equal(knownPresence.filter(person => person.id === "ananya").length, 1);

  const firstMeeting = get("TUESDAY", "MORNING", "ananya", [], 3);
  assert.equal(firstMeeting.id, "c2-46-ananya-room-followup");
  assert.equal(firstMeeting.speaker, "Narration");
  assert.equal(firstMeeting.requiresCharacterPresence, true);
  assert.match(firstMeeting.text, /You must be Srinivasa uncle’s grandson\. I’m Ananya/);
  assert.match(firstMeeting.text, /Ananya explains that a client wants the room to feel quieter/);
  assert.match(firstMeeting.text, /The room belongs to them/);
  assert.equal(firstMeeting.choices.length, 1);
  assert.ok(firstMeeting.choices[0].effects.some(effect => effect.flag === "met-ananya"));

  const afterC251 = get("TUESDAY", "MORNING", "ananya", ["met-ananya", "c2-51-complete"], 3);
  assert.match(afterC251.text, /At the market, Ananya was comparing samples/);
  assert.doesNotMatch(afterC251.text, /You must be Srinivasa uncle’s grandson/);
  assert.deepEqual(afterC251.choices[0].effects, []);

  const missedC251 = get("TUESDAY", "MORNING", "ananya", ["met-ananya"], 3);
  assert.match(missedC251.text, /Ananya explains that a client wants the room to feel quieter/);
  assert.doesNotMatch(missedC251.text, /At the market, Ananya was comparing samples/);
  assert.equal(get("TUESDAY", "MORNING", "ananya", ["c2-46-complete"], 3), null);
  assert.equal(get("WEDNESDAY", "MORNING", "ananya", [], 3), null);
});

test("C2-51 is reachable at the market and reuses Ananya's exact first-meeting recovery", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("THURSDAY", "MORNING", "market", [], 10);
  assert.ok(people.some(person => person.id === "ananya" && person.status === "around"));

  const firstMeeting = get("THURSDAY", "MORNING", "market", [], 2);
  assert.equal(firstMeeting.id, "c2-51-ananya-market-brief");
  assert.equal(firstMeeting.character, "ananya");
  assert.equal(firstMeeting.speaker, "Narration");
  assert.equal(firstMeeting.requiresCharacterPresence, true);
  assert.match(firstMeeting.text, /You must be Srinivasa uncle’s grandson\. I’m Ananya\. We have crossed paths, but I do not think we have actually spoken/);
  assert.match(firstMeeting.text, /The client wants a room to feel quieter/);
  assert.match(firstMeeting.text, /The client will decide what belongs in the room/);
  assert.match(firstMeeting.text, /neither needs to become Candy's responsibility/);
  assert.equal(firstMeeting.choices.length, 1);
  assert.equal(firstMeeting.choices[0].label, "Continue");
  assert.ok(firstMeeting.choices[0].effects.some(effect => effect.flag === "met-ananya"));

  const known = get("THURSDAY", "MORNING", "market", ["met-ananya"], 2);
  assert.doesNotMatch(known.text, /You must be Srinivasa uncle’s grandson/);
  assert.deepEqual(known.choices[0].effects, []);
  assert.equal(get("THURSDAY", "MORNING", "market", ["c2-51-complete"], 2), null);
  assert.equal(get("FRIDAY", "MORNING", "market", [], 2), null);
});

test("C2-45 introduces only unfamiliar Nayak adults using their existing acquaintance records", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("SUNDAY", "MORNING", "nayak-home", [], 13);
  assert.ok(people.some(person => person.id === "kavitha-nayak" && person.status === "around"));
  assert.ok(people.some(person => person.id === "sandeep-nayak" && person.status === "around"));

  const firstMeeting = get("SUNDAY", "MORNING", "nayak-home", [], 2);
  assert.equal(firstMeeting.id, "c2-45-nayak-availability");
  assert.equal(firstMeeting.character, "sandeep-nayak");
  assert.equal(firstMeeting.speaker, "Narration");
  assert.equal(firstMeeting.requiresCharacterPresence, true);
  assert.match(firstMeeting.text, /I’m Kavitha, Rohan and Tara’s mother/);
  assert.match(firstMeeting.text, /I’m Sandeep\. We’ve crossed paths/);
  assert.match(firstMeeting.text, /Don't send the vehicle through water you can't judge/);
  assert.match(firstMeeting.text, /It isn't a statement about whether I care/);
  assert.equal(firstMeeting.choices.length, 1);
  assert.equal(firstMeeting.choices[0].label, "Continue");
  assert.deepEqual(firstMeeting.choices[0].effects.map(effect => effect.character).sort(), ["kavitha-nayak", "sandeep-nayak"]);
  assert.ok(firstMeeting.choices[0].effects.every(effect => !effect.flag));

  const knownKavitha = {
    "kavitha-nayak": { familiarity: 1, trust: 0, chemistry: 0, affection: 0, respect: 0 },
    "sandeep-nayak": { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 }
  };
  const oneKnown = get("SUNDAY", "MORNING", "nayak-home", [], 2, knownKavitha);
  assert.doesNotMatch(oneKnown.text, /I’m Kavitha, Rohan and Tara’s mother/);
  assert.match(oneKnown.text, /I’m Sandeep\. We’ve crossed paths/);
  assert.deepEqual(oneKnown.choices[0].effects.map(effect => effect.character), ["sandeep-nayak"]);

  const bothKnown = get("SUNDAY", "MORNING", "nayak-home", [], 2, {
    "kavitha-nayak": { familiarity: 1, trust: 0, chemistry: 0, affection: 0, respect: 0 },
    "sandeep-nayak": { familiarity: 1, trust: 0, chemistry: 0, affection: 0, respect: 0 }
  });
  assert.doesNotMatch(bothKnown.text, /I’m Kavitha, Rohan and Tara’s mother|I’m Sandeep\. We’ve crossed paths/);
  assert.deepEqual(bothKnown.choices[0].effects, []);
  assert.equal(get("SUNDAY", "MORNING", "nayak-home", ["c2-45-complete"], 2), null);
  assert.equal(get("MONDAY", "MORNING", "nayak-home", [], 2), null);
});

test("C2-42 is a scheduled Deepa scene with privacy and care boundaries, not a gardening task", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("MONDAY", "MORNING", "shetty-home", [], 14);
  assert.ok(people.some(person => person.id === "deepa-shetty" && person.status === "around"));

  const firstMeeting = get("MONDAY", "MORNING", "shetty-home", [], 3);
  assert.equal(firstMeeting.id, "c2-42-deepa-shade-and-privacy");
  assert.equal(firstMeeting.character, "deepa-shetty");
  assert.equal(firstMeeting.speaker, "Narration");
  assert.equal(firstMeeting.requiresCharacterPresence, true);
  assert.match(firstMeeting.text, /I’m Deepa, Isha and Kabir’s mother/);
  assert.match(firstMeeting.text, /the form still matters/);
  assert.match(firstMeeting.text, /I can give something\. I can't promise to be there every day to look after it/);
  assert.match(firstMeeting.text, /drawings are useful because they remind an adult to ask a better question/);
  assert.match(firstMeeting.text, /Good intentions can make you take up more space than you meant to/);
  assert.equal(firstMeeting.choices.length, 1);
  assert.equal(firstMeeting.choices[0].label, "Continue");
  assert.ok(firstMeeting.choices[0].effects.some(effect => effect.flag === "met-deepa-shetty"));

  const known = get("MONDAY", "MORNING", "shetty-home", ["met-deepa-shetty"], 3);
  assert.doesNotMatch(known.text, /I’m Deepa, Isha and Kabir’s mother/);
  assert.deepEqual(known.choices[0].effects, []);
  assert.equal(get("MONDAY", "MORNING", "shetty-home", ["c2-42-complete"], 3), null);
  assert.equal(get("TUESDAY", "MORNING", "shetty-home", [], 3), null);
});

test("C2-44 and C2-21 preserve Kiran's scheduled presence and the single C2-44 callback", async () => {
  const world = await loadWorldModule();
  const mondayPeople = world.peopleAt("MONDAY", "EVENING", "shetty-home", [], 14);
  const fridayPeople = world.peopleAt("FRIDAY", "EVENING", "shetty-home", [], 18);
  assert.ok(mondayPeople.some(person => person.id === "kiran-shetty" && person.status === "around"));
  assert.ok(fridayPeople.some(person => person.id === "kiran-shetty" && person.status === "around"));

  const c244 = get("MONDAY", "EVENING", "shetty-home", [], 3);
  assert.equal(c244.id, "c2-44-kiran-professional-boundary");
  assert.equal(c244.character, "kiran-shetty");
  assert.equal(c244.speaker, "Narration");
  assert.equal(c244.requiresCharacterPresence, true);
  assert.notEqual(c244.advancesTime, false, "C2-44 retains its normal time cost after C2-58");
  assert.match(c244.text, /I’m Kiran, Isha and Kabir’s father/);
  assert.match(c244.text, /‘Probably’ is the word that gets repeated/);
  assert.equal(c244.choices.length, 1);
  assert.equal(c244.choices[0].label, "Continue");
  assert.ok(c244.choices[0].effects.some(effect => effect.flag === "met-kiran-shetty"));
  assert.equal(get("MONDAY", "EVENING", "shetty-home", ["c2-44-complete"], 3), null);

  const attended = get("FRIDAY", "EVENING", "shetty-home", ["met-kiran-shetty", "c2-44-complete"], 3);
  assert.equal(attended.id, "c2-21-kiran-report-boundary");
  assert.equal(attended.requiresCharacterPresence, true);
  assert.match(attended.text, /We spoke about this before\. A photograph shows the surface/);
  assert.doesNotMatch(attended.text, /This image shows an uneven surface/);
  assert.equal(attended.choices.length, 1);
  assert.deepEqual(attended.choices[0].effects, []);

  const missed = get("FRIDAY", "EVENING", "shetty-home", ["met-kiran-shetty"], 3);
  assert.match(missed.text, /This image shows an uneven surface/);
  assert.doesNotMatch(missed.text, /We spoke about this before/);
  const firstMeeting = get("FRIDAY", "EVENING", "shetty-home", [], 3);
  assert.match(firstMeeting.text, /I’m Kiran Shetty\. I live here with my family/);
  assert.ok(firstMeeting.choices[0].effects.some(effect => effect.flag === "met-kiran-shetty"));
  assert.equal(get("THURSDAY", "EVENING", "shetty-home", [], 3), null);
  assert.equal(get("FRIDAY", "EVENING", "shetty-home", ["c2-21-complete"], 3), null);
});

test("C2-32 requires the grandparents' shared Sunday-evening home window", async () => {
  const world = await loadWorldModule();
  const people = world.peopleAt("SUNDAY", "EVENING", "home", [], 20);
  assert.ok(people.some(person => person.id === "ajja" && person.status === "around"));
  assert.ok(people.some(person => person.id === "ajji" && person.status === "around"));

  const event = get("SUNDAY", "EVENING", "home", [], 3);
  assert.equal(event.id, "c2-32-grandparents-evening");
  assert.equal(event.character, "ajja");
  assert.equal(event.speaker, "Narration");
  assert.equal(event.completeFlag, "c2-32-complete");
  assert.equal(event.requiresCharacterPresence, true);
  assert.match(event.text, /The square is nearly empty/);
  assert.match(event.text, /\*\*AJJA:\*\* I thought we were keeping it there/);
  assert.match(event.text, /\*\*AJJI:\*\* Wait\. Let me try the passage/);
  assert.match(event.text, /Their different memories can stay different/);
  assert.doesNotMatch(event.text, /The seat stays where it works for tonight\./);
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects, []);
  assert.equal(get("SUNDAY", "EVENING", "home", ["c2-32-complete"], 3), null);
  assert.equal(get("SATURDAY", "EVENING", "home", [], 3), null);
  assert.equal(get("SUNDAY", "EVENING", "home", [], 2), null);
});

test("C2-16 is a Tuesday-morning tea-stall event gated by Basavaraj's existing schedule", () => {
  const event = get("TUESDAY", "MORNING", "tea");
  assert.equal(event.id, "c2-16-route-people-take");
  assert.equal(event.character, "basavaraj-tea-regular");
  assert.equal(event.requiresCharacterPresence, true);
  assert.equal(event.completeFlag, "c2-16-complete");
  assert.match(event.text, /What time do you need to reach/);
  assert.match(event.text, /Same destination, different trip/);
  assert.match(event.text, /landmark\. Not ten/i);
  assert.match(event.text, /The other person is standing somewhere else/);
  assert.equal(event.choices.length, 1, "the authored scene has no new player decision");
  assert.equal(get("WEDNESDAY", "MORNING", "tea"), null);
  assert.equal(get("TUESDAY", "EVENING", "tea"), null);
  assert.equal(get("TUESDAY", "MORNING", "tea", ["c2-16-complete"]), null);
});

test("C2-15 is a Monday-morning home event and preserves the limits of Ajja's observation", () => {
  const event = get("MONDAY", "MORNING", "home");
  assert.equal(event.id, "c2-15-ajjas-morning-observation");
  assert.equal(event.character, "ajja");
  assert.equal(event.completeFlag, "c2-15-complete");
  assert.equal(event.requiresCharacterPresence, true);
  assert.match(event.text, /He has not been to the square this morning/);
  assert.match(event.text, /She did pass\. She also had to adjust/);
  assert.match(event.text, /I won’t turn my walk into an inspection/);
  assert.match(event.text, /I’d tell them where I use it, not where it should go/);
  assert.match(event.text, /That’s exactly why I shouldn’t decide alone/);
  assert.equal(event.choices.length, 1, "the scene is linear, not another low-stakes choice");
  assert.equal(get("TUESDAY", "MORNING", "home"), null);
  assert.equal(get("MONDAY", "AFTERNOON", "home"), null);
  assert.equal(get("MONDAY", "MORNING", "home", ["c2-15-complete"]), null);
});

test("C2-17 introduces Meera only on the missed-introduction path and keeps consent separate from trial support", () => {
  const unknown = get("WEDNESDAY", "MORNING", "green-path");
  assert.equal(unknown.id, "c2-17-meera-photograph-can-wait");
  assert.equal(unknown.character, "meera");
  assert.equal(unknown.requiresCharacterPresence, true);
  assert.match(unknown.text, /I’m Meera\. I take photographs for work/);
  assert.match(unknown.text, /Those are different questions/);
  assert.equal(unknown.text.split("You’re checking the frame even though you already know where you want to stand.").length - 1, 1, "Meera’s camera-framing exchange should appear once");
  assert.match(unknown.text, /Sometimes I only know what I don’t want to lose/);
  assert.match(unknown.text, /She lowers the camera again/);
  assert.match(unknown.text, /Meera asks whether I think she should keep the camera in the same position/);
  assert.match(unknown.text, /The second image stays in her private working folder/);
  assert.match(unknown.text, /I tell her I might\. She leaves it as an open invitation/);
  assert.ok(unknown.choices[0].effects.some(effect => effect.flag === "met-meera"));

  const known = get("WEDNESDAY", "MORNING", "green-path", ["met-meera"]);
  assert.match(known.text, /You came back to the green path/);
  assert.doesNotMatch(known.text, /I’m Meera\. I take photographs for work/);
  assert.equal(known.choices[0].effects.some(effect => effect.flag === "met-meera"), false);
  assert.equal(get("WEDNESDAY", "AFTERNOON", "green-path"), null);
  assert.equal(get("WEDNESDAY", "MORNING", "green-path", ["c2-17-complete"]), null);
});

test("C2-19 is gated by Ananya's existing acquaintance flag and her scheduled home presence", () => {
  assert.equal(get("FRIDAY", "MORNING", "ananya"), null);
  const event = get("FRIDAY", "MORNING", "ananya", ["met-ananya"]);
  assert.equal(event.id, "c2-19-ananya-drawing-from-entrance");
  assert.equal(event.character, "ananya");
  assert.equal(event.requiresCharacterPresence, true);
  assert.equal(event.completeFlag, "c2-19-complete");
  assert.match(event.text, /A person doesn’t arrive from a drawing/);
  assert.match(event.text, /I’d have an opinion\. I don’t have to win/);
  assert.match(event.text, /she will not ask Candy to carry them or explain them on her behalf/i);
  assert.equal(event.choices.length, 1, "the scene is linear and does not add a major choice");
  assert.equal(get("THURSDAY", "MORNING", "ananya", ["met-ananya"]), null);
  assert.equal(get("FRIDAY", "MORNING", "ananya", ["met-ananya", "c2-19-complete"]), null);
});



test("C2-48 introduces Tara only when needed and does not assume Rohan is present", () => {
  const unknown = get("FRIDAY", "EVENING", "nayak-home");
  assert.equal(unknown.id, "c2-48-version-she-hasnt-sent");
  assert.equal(unknown.character, "tara-nayak");
  assert.equal(unknown.requiresCharacterPresence, true);
  assert.equal(unknown.completeFlag, "c2-48-complete");
  assert.match(unknown.text, /I’m Tara\. I live at the Nayak house/);
  assert.match(unknown.text, /I want them to tell me what they hear before I decide/);
  assert.match(unknown.text, /Try both in the full arrangement before choosing/);
  assert.doesNotMatch(unknown.text, /Rohan/);
  assert.ok(unknown.choices[0].effects.some(effect => effect.flag === "met-tara"));

  const known = get("FRIDAY", "EVENING", "nayak-home", ["met-tara"]);
  assert.doesNotMatch(known.text, /I’m Tara\. I live at the Nayak house/);
  assert.equal(known.choices[0].effects.some(effect => effect.flag === "met-tara"), false);
  assert.equal(get("FRIDAY", "AFTERNOON", "nayak-home"), null);
  assert.equal(get("FRIDAY", "EVENING", "nayak-home", ["c2-48-complete"]), null);
  assert.equal(get("FRIDAY", "EVENING", "nayak-home", [], 3), null);
});


test("C2-37 uses one C2-48 callback path and leaves Tara's optional arc separate", () => {
  const missed = getTara("SATURDAY", "EVENING", "square", [], 3);
  assert.equal(missed.id, "c2-37-hour-after-first-try");
  assert.equal(missed.character, "tara-nayak");
  assert.equal(missed.requiresCharacterPresence, true);
  assert.equal(missed.completeFlag, "c2-37-complete");
  assert.match(missed.text, /I’m Tara\. I live at the Nayak house/);
  assert.match(missed.text, /Tara gives a brief recap/);
  assert.ok(missed.choices[0].effects.some(effect => effect.flag === "met-tara"));
  assert.equal(missed.choices.length, 1);
  assert.equal(missed.choices[0].effects.some(effect => effect.flag === "tara-arc-1-complete"), false);

  const attended = getTara("SATURDAY", "EVENING", "square", ["met-tara", "c2-48-complete"], 3);
  assert.match(attended.text, /brought both versions to rehearsal as planned/);
  assert.doesNotMatch(attended.text, /I’m Tara\. I live at the Nayak house/);
  assert.doesNotMatch(attended.text, /Tara gives a brief recap/);
  assert.equal(attended.choices[0].effects.some(effect => effect.flag === "met-tara"), false);

  const metButMissed = getTara("SATURDAY", "EVENING", "square", ["met-tara"], 3);
  assert.match(metButMissed.text, /Tara gives a brief recap/);
  assert.equal(getTara("SATURDAY", "EVENING", "square", ["c2-37-complete"], 3), null);
  assert.equal(getTara("SATURDAY", "EVENING", "square", [], 2), null);
});

test("C2-29 is a Monday-evening home event with Ajji and remains a Candy-only observation until then", () => {
  const event = get("MONDAY", "EVENING", "home");
  assert.equal(event.id, "c2-29-edge-of-shade");
  assert.equal(event.character, "ajji");
  assert.equal(event.requiresCharacterPresence, true);
  assert.equal(event.completeFlag, "c2-29-complete");
  assert.match(event.text, /Neither asks for the bench to be moved/);
  assert.match(event.text, /I have not made anything or finished a task/);
  assert.match(event.text, /Sari, ba\. Oota ready/);
  assert.equal(event.choices.length, 1, "the scene is linear and creates no new activity choice");
  assert.equal(get("MONDAY", "EVENING", "home", ["c2-29-complete"]), null);
  assert.equal(get("TUESDAY", "EVENING", "home"), null);
  assert.equal(get("MONDAY", "EVENING", "square"), null);
});


test("C2-25 records Kavitha and Sandeep's absence without turning it into agreement", () => {
  const event = get("MONDAY", "AFTERNOON", "square", [], 3);
  assert.equal(event.id, "c2-25-message-for-busy-residents");
  assert.equal(event.character, "candy");
  assert.equal(event.requiresCharacterPresence, false);
  assert.match(event.text, /Please do not treat our absence as approval or opposition/);
  assert.match(event.text, /They are not volunteering to collect comments/);
  assert.match(event.text, /The review-date space remains blank; the contact route is unsettled, and no coordinator has been invented/);
  assert.match(event.text, /They read the note from Kavitha and Sandeep as well/);
  assert.match(event.text, /Their eyes pause on the sentence about absence not being approval or opposition/);
  assert.match(event.text, /That is an ordinary conversation, not a new reporting arrangement/);
  assert.equal(event.choices.length, 1);
  assert.equal(get("MONDAY", "AFTERNOON", "square", ["c2-25-complete"], 3), null);
  assert.equal(get("MONDAY", "AFTERNOON", "square", [], 2), null);
});

test("C2-24 keeps the after-school children unnamed and their game their own", () => {
  const event = get("WEDNESDAY", "AFTERNOON", "square", [], 3);
  assert.equal(event.id, "c2-24-corner-after-school");
  assert.equal(event.character, "candy");
  assert.equal(event.requiresCharacterPresence, false);
  assert.match(event.text, /The children are not following a plan/);
  assert.match(event.text, /The trial is temporary, and the residents have not decided on a permanent arrangement/);
  assert.match(event.text, /I cannot promise that the bench will stay where it is/);
  assert.match(event.text, /That uncertainty feels different when I am standing here watching people use the space/);
  assert.match(event.text, /somebody’s route home, a game that stops and starts/);
  assert.match(event.text, /The game has changed because another child wanted to join/);
  assert.match(event.text, /not become a lesson about inclusion/);
  assert.equal(event.choices.length, 1);
  assert.equal(get("WEDNESDAY", "AFTERNOON", "square", ["c2-24-complete"], 3), null);
});

test("C2-22 uses exactly the attended C2-43 wording path and does not invent a contact route", () => {
  const base = get("THURSDAY", "AFTERNOON", "square", [], 3);
  assert.equal(base.id, "c2-22-notice-for-someone-arriving-late");
  assert.equal(base.character, "candy");
  assert.equal(base.requiresCharacterPresence, false);
  assert.match(base.text, /No permanent arrangement has been decided/);
  assert.match(base.text, /The residents have not yet agreed a contact route/);
  assert.match(base.text, /A review date would be another promise/);
  assert.match(base.text, /the notice does not create a reporting channel/);
  assert.match(base.text, /The open questions belong to the residents who use the square/);
  assert.doesNotMatch(base.text, /The point we discussed/);

  const visible = get("THURSDAY", "AFTERNOON", "square", ["c2-43-complete", "c2-devika-clear"], 3);
  assert.match(visible.text, /unavailability exception in the main text/);
  const separate = get("THURSDAY", "AFTERNOON", "square", ["c2-43-complete", "c2-devika-sequence"], 3);
  assert.match(separate.text, /separates the current trial from any future maintenance agreement/);
  const concise = get("THURSDAY", "AFTERNOON", "square", ["c2-43-complete", "c2-devika-plain"], 3);
  assert.match(concise.text, /sentence saying no resident is expected to carry out repairs remains/);
  const task = get("THURSDAY", "AFTERNOON", "square", ["c2-43-complete", "c2-devika-task-swap"], 3);
  assert.match(task.text, /task-based help could be discussed only if residents later choose/);
  assert.equal(get("THURSDAY", "AFTERNOON", "square", ["c2-22-complete"], 3), null);
});

test("C2-36 leaves Candy an ordinary user rather than making him a trial organiser", () => {
  const event = get("FRIDAY", "AFTERNOON", "square", [], 3);
  assert.equal(event.id, "c2-36-day-before-the-trial");
  assert.equal(event.character, "candy");
  assert.equal(event.requiresCharacterPresence, false);
  assert.match(event.text, /The notice describes tomorrow’s temporary trial/);
  assert.match(event.text, /I could try to explain what the residents should do with that comment, but I do not know enough/);
  assert.match(event.text, /I sit again, this time leaving the bag beside my feet rather than across the bench/);
  assert.match(event.text, /Ananya’s drawings made the trade-off visible; sitting and standing here lets me test it from inside/);
  assert.match(event.text, /I shift my bag from the side of the bench to my lap before standing again/);
  assert.equal(event.text.split("I shift my bag from the side of the bench to my lap before standing again.").length - 1, 1, "the standing observation should not be duplicated");
  assert.match(event.text, /I am here as an ordinary user, not an organiser or an assigned observer/);
  assert.equal(event.choices.length, 1);
  assert.equal(get("FRIDAY", "AFTERNOON", "square", ["c2-36-complete"], 3), null);
});

test("C2-65 connects the established Saturday market without inventing attendance or purchases", () => {
  const firstVisit = get("SATURDAY", "MORNING", "market", [], 2);
  assert.equal(firstVisit.id, "c2-65-market-under-awnings");
  assert.equal(firstVisit.character, "candy");
  assert.equal(firstVisit.requiresCharacterPresence, false);
  assert.equal(firstVisit.completeFlag, "c2-65-complete");
  assert.match(firstVisit.text, /The market is busier than it was when I came with Ajji/);
  assert.match(firstVisit.text, /The festival is made from small things/);
  assert.doesNotMatch(firstVisit.text, /Ramesh recognises me/);
  assert.equal(firstVisit.choices.length, 1);
  assert.ok(firstVisit.choices[0].effects.some(effect => effect.flag === "visited-market"));

  const knownMarket = get("SATURDAY", "MORNING", "market", ["visited-market"], 2);
  assert.deepEqual(knownMarket.choices[0].effects, []);
  const knownRamesh = get("SATURDAY", "MORNING", "market", ["visited-market", "c2-50-complete"], 2);
  assert.match(knownRamesh.text, /Ramesh recognises me/);
  assert.equal(get("SATURDAY", "MORNING", "market", ["c2-65-complete"], 2), null);
  assert.equal(get("SUNDAY", "MORNING", "market", [], 2), null);
  assert.equal(get("SATURDAY", "AFTERNOON", "market", [], 2), null);
  assert.equal(get("SATURDAY", "MORNING", "market", [], 3), null);
});

test("the early mainline runtime events correspond to their canonical screenplay entries", async () => {
  const screenplay = await readFile(new URL("../docs/CHAPTER-2-SCRIPT.md", import.meta.url), "utf8");
  for (const id of ["15", "16", "17", "19", "21", "22", "23", "24", "25", "29", "32", "36", "42", "44", "45", "46", "48", "51", "55", "56", "65"]) {
    assert.ok(screenplay.includes("## C2-" + id + " —"), "missing canonical screenplay scene C2-" + id);
  }
});


test("C2-17 and C2-19 recovery/knowledge gates match the residents' actual calendar presence", async () => {
  const world = await loadWorldModule();
  const meera = world.peopleAt("WEDNESDAY", "MORNING", "green-path", [], 9);
  assert.ok(meera.some(person => person.id === "meera" && person.status === "around"),
    "Meera must actually be present for the Week Two first-meeting recovery at C2-17");

  const ananya = world.peopleAt("FRIDAY", "MORNING", "ananya", ["met-ananya"], 11);
  assert.ok(ananya.some(person => person.id === "ananya" && person.status === "around"),
    "Ananya must actually be present for C2-19 after her Chapter One introduction");
});
