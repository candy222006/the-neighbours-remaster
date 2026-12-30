import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../src/story/arcs/chapter-two-early-mainline.ts", import.meta.url), "utf8");
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const arc = await import("data:text/javascript;base64," + Buffer.from(javascript).toString("base64"));

const get = (day, period, location, flags = [], week = 2) =>
  arc.getChapterTwoEarlyMainlineEvent(day, period, location, flags, week);


test("C2-16 is a Tuesday-morning tea-stall event gated by Basavaraj's existing schedule", () => {
  const event = get("TUESDAY", "MORNING", "tea");
  assert.equal(event.id, "c2-16-route-people-take");
  assert.equal(event.character, "basavaraj-tea-regular");
  assert.equal(event.requiresCharacterPresence, true);
  assert.equal(event.completeFlag, "c2-16-complete");
  assert.match(event.text, /What time do you need to reach/);
  assert.match(event.text, /Same destination, different trip/);
  assert.match(event.text, /One landmark\. Not ten/);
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
  assert.match(unknown.text, /The second image stays in her private working folder/);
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

test("the five runtime events correspond to their canonical screenplay entries", async () => {
  const screenplay = await readFile(new URL("../docs/CHAPTER-2-SCRIPT.md", import.meta.url), "utf8");
  for (const id of ["15", "16", "17", "19", "29"]) {
    assert.ok(screenplay.includes("## C2-" + id + " —"), "missing canonical screenplay scene C2-" + id);
  }
});
