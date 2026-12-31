import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

function sceneById(screenplay, id) {
  const lines = screenplay.split(/\r?\n/);
  const start = lines.findIndex((line) => line.startsWith("## C2-" + id + " —"));
  if (start < 0) throw new Error("Missing scene heading C2-" + id + ".");
  const next = lines.findIndex((line, index) => index > start && /^## /.test(line));
  return lines.slice(start, next < 0 ? lines.length : next).join("\n");
}

test("C2-51 Ananya market scene is a dedicated mainline connection", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-51 — The sample in the daylight \| \`c2-51-ananya-market-brief\`/);
  assert.match(matrix, /The following \*\*61 required screenplay entries are connected to runtime\*\*/);

});

test("C2-47 Meera photo-consent scene is a dedicated mainline connection", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-47 — The photograph that stays in the folder \| \`c2-47-meera-photo-consent\`/);
  assert.match(matrix, /The following \*\*61 required screenplay entries are connected to runtime\*\*/);

});

test("C2-46 Ananya room follow-up is a dedicated mainline connection", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-46 — A room that has to be lived in \| \`c2-46-ananya-room-followup\`/);
  assert.match(matrix, /The following \*\*61 required screenplay entries are connected to runtime\*\*/);

});

test("C2-45 Nayak availability scene is a dedicated mainline connection without new route flags", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-45 — The time they can actually give \| \`c2-45-nayak-availability\`/);
  assert.match(matrix, /The following \*\*61 required screenplay entries are connected to runtime\*\*/);

});

test("C2-45 Nayak availability scene is a dedicated mainline connection without new route flags", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-45 — The time they can actually give \| \`c2-45-nayak-availability\`/);
  assert.match(matrix, /The following \*\*61 required screenplay entries are connected to runtime\*\*/);

});

test("C2-42 Deepa scene is a dedicated privacy-and-care mainline connection", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-42 — The shade changes before the day does \| \`c2-42-deepa-shade-and-privacy\`/);
  assert.match(matrix, /The following \*\*61 required screenplay entries are connected to runtime\*\*/);

});

test("C2-43 Devika agreement scene is a dedicated four-outcome mainline connection", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-43 — What an agreement can actually promise \| \`c2-43-devika-agreement-boundary\`/);
  assert.match(matrix, /The following \*\*61 required screenplay entries are connected to runtime\*\*/);

});

test("C2-28 two-period mainline scene is connected and not in the remaining list", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-28 — Two hours, two different squares \| \`c2-28-morning-quiet-view\` \/ \`c2-28-busy-square-observation\`/);
  assert.match(matrix, /The following \*\*61 required screenplay entries are connected to runtime\*\*/);

});

test("C2-21 and C2-44 Kiran scenes are dedicated mainline connections", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-21 — The work that cannot be promised \| \`c2-21-kiran-report-boundary\`/);
  assert.match(matrix, /\| C2-44 — Kiran's professional boundary \| \`c2-44-kiran-professional-boundary\`/);
  assert.match(matrix, /The following \*\*61 required screenplay entries are connected to runtime\*\*/);


});

test("C2-26 and C2-32 are dedicated connections, not remaining screenplay-only entries", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-26 — A game without a host \| \`c2-26-rohan-game-without-host\`/);
  assert.match(matrix, /\| C2-32 — The hour when nobody stops \| \`c2-32-grandparents-evening\`/);
  assert.match(matrix, /The following \*\*61 required screenplay entries are connected to runtime\*\*/);


});

test("C2-53 route matrix maps to the personal work-boundary scene, not the old exception event", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  assert.match(matrix, /\| C2-53 — The question that can wait until morning \| \`c2-53-devika-work-boundary\` \| Devika's home, Tuesday 23 June evening/);
  assert.match(matrix, /legacy agreement\/exception events remain separate optional follow-ups/);
  assert.doesNotMatch(matrix, /\| C2-53 — Devika's exception question/);
});

test("Chapter Two route counter covers the required route and seven major choices", () => {
  const result = spawnSync(
    process.execPath,
    ["scripts/count-chapter-two-route.mjs"],
    { encoding: "utf8" }
  );
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const report = JSON.parse(result.stdout);
  assert.equal(report.requiredEntries, 61);
  assert.equal(report.majorChoiceCount, 7);
  assert.deepEqual(report.excludedOptionalSections, ["C2-04", "C2-13", "C2-41", "C2-63", "C2-28 morning"]);
  assert.ok(report.assumptions.some((item) => item.includes("C2-22 uses its scheduled Candy-only noticeboard route")));
  assert.ok(report.assumptions.some((item) => item.includes("lower median-length branch")));
  assert.equal(report.results.length, 1);
  console.log("Chapter Two full-attendance route counts:", report.results.map((state) => ({
    shortest: state.shortest.words,
    representative: state.representative.words,
    longest: state.longest.words,
    exclusions: state.shortest.exclusions
  })));
  const currentScreenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const notice = sceneById(currentScreenplay, "22");
  assert.ok(!notice.includes("Isha-present route"));
  assert.ok(notice.includes("The draft is pinned at eye level."));
  assert.ok(notice.includes("a temporary trial is being planned"));
  assert.ok(notice.includes("The trial will test whether the marked walking route stays clear."));
  assert.ok(notice.includes("A review date would be another promise"));
  assert.ok(notice.includes("does not create a reporting channel"));
  assert.ok(notice.includes("The open questions belong to the residents who use the square"));
  const coursework = sceneById(currentScreenplay, "60");
  assert.ok(coursework.includes("C2-49 notice-page callback"));
  assert.ok(!coursework.includes("C2-22 knowledge callback"));
  for (const state of report.results) {
    for (const key of ["shortest", "representative", "longest"]) {
      const cafeScene = state[key].perScene.find((scene) => scene.id === "C2-79");
      assert.ok(cafeScene, "C2-79 must remain in the required route");
      assert.ok(cafeScene.words < 700, "unavailable three-neighbour café dialogue must not be counted");
      assert.equal(state[key].exclusions.c279UnscheduledGroupBlocks, 1);
      assert.ok(state[key].exclusions.c279UnscheduledGroupWords > 0);

      assert.equal(state[key].perScene.length, 61);
      assert.ok(state[key].words > 0);
    }
    assert.ok(state.shortest.words >= 72_000,
      "the shortest selected main-story route must meet the approved five-hour editorial floor");
    assert.ok(state.longest.words <= 86_400,
      "the longest selected main-story route must remain within the six-hour editorial ceiling");
    const requiredIds = state.shortest.perScene.map((scene) => scene.id);
    assert.ok(requiredIds.includes("C2-01"));
    assert.ok(requiredIds.includes("C2-12"));
    for (const addedId of ["C2-64","C2-65","C2-66","C2-67","C2-68","C2-69","C2-70","C2-71","C2-72","C2-73","C2-74","C2-75","C2-76","C2-77","C2-78","C2-79","C2-80","C2-81","C2-82","C2-83","C2-84"]) {
      assert.ok(requiredIds.includes(addedId), addedId + " must be included in the required route");
    }
    for (const optionalId of ["C2-04", "C2-13", "C2-41", "C2-63"]) {
      assert.ok(!requiredIds.includes(optionalId), optionalId + " must remain outside the required route");
    }
    assert.ok(state.shortest.exclusions.firstMeetingRecoveryBlocks >= 10);
    assert.ok(state.shortest.exclusions.firstMeetingRecoveryWords > 300);
    assert.equal(state.shortest.exclusions.householdMemoryCatalogues, 1);
    assert.ok(state.shortest.exclusions.householdMemoryWords > 30);
    for (const route of ["shortest", "representative", "longest"]) {
      for (const [key, count] of [["c201", 3], ["c212", 4], ["c228", 4], ["c243", 4], ["c247", 4], ["c258", 4], ["c260", 4], ["c257Prologue", 3]]) {
        assert.ok(Number.isInteger(state[route].selected[key]), key + " must have a selected branch index");
        assert.ok(state[route].selected[key] >= 0 && state[route].selected[key] < count, key + " branch index is out of range");
      }
      assert.equal(state[route].selected.leadResident, "Ananya");
    }
    assert.ok(state.longest.words >= state.representative.words);
    assert.ok(state.representative.words >= state.shortest.words);
  }
});


test("C2-41 follows C2-78 and advances the pedestrian path rather than repeating stop placement", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene41 = sceneById(screenplay, "41");
  const scene78 = sceneById(screenplay, "78");
  assert.match(scene41, /follows the Saturday C2-78 bus-stop-card scene/);
  assert.match(scene41, /pedestrian path from the second building/);
  assert.match(scene41, /If C2-78 was missed/);
  assert.doesNotMatch(scene41, /where the bus should stop|deciding where the bus stop/i);
  assert.match(scene78, /C2-41 occurs the following morning and is not a prerequisite/);
  assert.doesNotMatch(scene78, /because C2-20 and optional C2-41 were both missed/);
});

test("C2-14 Ananya reflection is gated by her optional design-arc flags and excluded from mainline count", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const parser = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  const closing = sceneById(screenplay, "14");
  assert.ok(closing.includes("C2-14 Ananya design-arc callback — include only if Candy has met Ananya"));
  assert.ok(closing.includes("`ananya-arc-1-complete`, `ananya-arc-crossed-boundary` or `ananya-arc-complete`"));
  assert.ok(parser.includes("optionalArcCallbackBlocks"));
  assert.ok(parser.includes("optionalArcCallbackWords"));
});

test("C2-46 client-room callback is attendance-gated and kept distinct from the shared-square scene", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const parser = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  const closing = sceneById(screenplay, "14");
  assert.ok(closing.includes("**C2-46 client-room callback — include only if Candy attended C2-46; otherwise omit the following paragraph:**\n\nIf I visited Ananya for the client-room follow-up"));
  assert.ok(parser.includes('branchGroup(scenes["66"]'));
  assert.ok(parser.includes('branchGroup(scenes["71"]'));
  assert.ok(parser.includes("fullAttendancePrefixes"));
  assert.ok(parser.includes("C2-46 client-room callback — include only if Candy attended C2-46; otherwise omit the following paragraph:"));
  assert.match(matrix, /C2-46.*paper-bridge school project/);
  assert.match(matrix, /C2-46.*client/);
  assert.ok(screenplay.includes("Ajji during the brief return-home exchange."));
  assert.match(matrix, /C2-29.*Ajji in the return-home coda/);
});


test("late Chapter Two first-meeting priorities preserve existing event order", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const requiredRecoveryText = [
    "If Candy has not met Kiran because C2-44 and C2-20 were both missed",
    "If Candy has not met Sandeep because C2-45 was missed",
    "If the existing `cafe-talked-to-nikhil` flag is absent, Nikhil introduces himself as the owner of Corner Café",
    "let the existing `kabir-first-meeting` event run first in this Saturday-afternoon window",
    "her existing `tara-first-meeting` event at Nayak home takes priority in this Wednesday-afternoon window"
  ];
  for (const text of requiredRecoveryText) {
    assert.ok(screenplay.includes(text), "missing first-meeting priority: " + text);
  }
  assert.ok(screenplay.includes("Once it sets `met-kabir`, C2-78 can follow in the same window"));
  assert.ok(screenplay.includes("Once it sets `met-tara`, C2-69 can follow in the same window"));
  assert.ok(screenplay.includes("Set the existing `met-kiran-shetty` flag and first-meeting memory."));
  assert.ok(!sceneById(screenplay, "80").includes("**First-meeting recovery:**"), "C2-80 prerequisites already establish that Kiran is known.");
  assert.ok(screenplay.includes("If `cafe-talked-to-nikhil` is already present, omit the introduction and use the familiar greeting **NIKHIL:** Same table?"));
  assert.ok(!sceneById(screenplay, "78").includes("**First-meeting recovery:**"));
  assert.ok(!sceneById(screenplay, "69").includes("**First-meeting recovery:**"));
  assert.ok(!sceneById(screenplay, "79").includes("If I have visited Corner Café before"));
  assert.ok(!sceneById(screenplay, "79").includes("If I have not visited Corner Café before"));
  assert.ok(screenplay.includes("**NIKHIL:** I'm Nikhil. I run the café. Would you like the table by the window?"));
});


test("C2-84 book payoff follows either C2-62 attendance state", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const midpoint = sceneById(screenplay, "62");
  const closing = sceneById(screenplay, "84");
  const dateBoundary = sceneById(screenplay, "14");
  const runtime = readFileSync("src/story/chapter-two-final-scene.ts", "utf8");
  assert.ok(midpoint.includes("the book is still inside the bag."));
  assert.ok(midpoint.includes("taking the book out of the bag and putting it in the drawer"));
  assert.ok(closing.includes("The book is still where I left it."));
  assert.ok(closing.includes("If I attended C2-62, it is in the drawer where I put it after the family conversation."));
  assert.ok(closing.includes("If I missed C2-62, it is in the bag where I left it after arriving."));
  assert.ok(!closing.includes("The body uses neutral 'where I left it' wording"));
  assert.ok(!closing.includes("omit that memory; the book remains in the bag."));
  assert.ok(closing.includes("The cover is facing down, and the bookmark is tucked near the middle. A folded receipt, a spare cable and a pen I thought I had lost have gathered around it."));
  assert.ok(runtime.includes("The cover is facing down, and the bookmark is tucked near the middle. A folded receipt, a spare cable and a pen I thought I had lost have gathered around it."));
  assert.ok(runtime.includes("Later, when I pass the room again, I see the cover from the doorway. I do not stop to check whether it is still in the right place. It is where I left it. The small change has already become ordinary, which is probably why it feels different from unpacking everything at once."));
  assert.ok(runtime.includes("I think about how often I have treated a visit as something that has to be kept ready for departure. The suitcase stays easy to close, the drawer stays mostly empty and anything I might want later remains packed. There is nothing wrong with that when a visit is short. But this one has lasted long enough for me to find a few things I want within reach."));
  assert.ok(!runtime.includes("The drawer has collected a few other things since then"));
  assert.ok(runtime.includes("attendedMidpoint"));
  assert.ok(dateBoundary.includes("**C2-84 book-shelf callback — include only if Candy attended C2-84; otherwise omit this paragraph:**"));
  assert.ok(dateBoundary.includes("The book is on the shelf now."));
  assert.ok(dateBoundary.includes("if Candy missed C2-84, omit that paragraph and do not claim the book was moved onto the shelf"));
});


test("C2-77 does not assume Candy heard the C2-46 paper-bridge call", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "77");
  assert.ok(scene.includes("If Candy missed C2-46 but has met Ananya, replace the two-line bridge callback with:"));
  assert.ok(scene.includes("**CANDY:** What are they testing today?"));
  assert.ok(scene.includes("**ANANYA:** How many coins the paper bridge can hold before the middle gives way."));
});


test("C2-79 does not assume Candy saw Ananya's earlier paper-bridge scenes", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "79");
  assert.ok(scene.includes("If Candy missed both C2-46 and C2-77, replace the question about another engineering project with:"));
  assert.ok(scene.includes("**CANDY:** What have they been building?"));
  assert.ok(scene.includes("**ANANYA:** A paper bridge for a school project."));
});


test("C2-14 C2-66 callback respects the C2-28 route and resident presence", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const closing = sceneById(screenplay, "14");
  const start = closing.indexOf("**C2-66 first follow-through callback");
  const end = closing.indexOf("**C2-68 Isha coursework callback");
  const callback = closing.slice(start, end);
  assert.ok(callback.includes("**If Candy attended C2-28:**"));
  assert.ok(callback.includes("visible state of the limited next step the residents selected"));
  assert.ok(callback.includes("if none were present, I saw only the arrangement and did not learn what they thought"));
  assert.ok(callback.includes("If Candy missed C2-28, use this alternate callback"));
  assert.ok(callback.includes("original temporary arrangement still in place, with no additional change visible to me"));
  assert.ok(!callback.includes("the residents had begun only the small next step they chose"));
});

test("C2-14 date boundary follows the final Sunday-night scene", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const closing = sceneById(screenplay, "14");
  assert.ok(closing.includes("Monday 29 June, date-boundary transition after Sunday 28 June and C2-84"));
  assert.ok(closing.includes("**C2-84 book-shelf callback — include only if Candy attended C2-84; otherwise omit this paragraph:**"));
  assert.ok(closing.includes("if Candy missed C2-84, omit that paragraph and do not claim the book was moved onto the shelf"));
});

test("C2-71 opening stays neutral across every C2-28 outcome", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "71");
  const opening = scene.slice(0, scene.indexOf("I approach the noticeboard."));
  assert.ok(opening.includes("The notice remains temporary, the bench is still available to anyone who wants to sit, and the open patch remains available for passing, pausing or play."));
  assert.ok(!opening.includes("The notice has been replaced once"));
  assert.ok(!opening.includes("the bench has shifted only when someone needed a little more room"));
});

test("C2-71 uses distinct group, single-resident and Candy-only paths", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "71");
  const groupStart = scene.indexOf("**If at least two eligible residents are present — use the full group path:**");
  const singleStart = scene.indexOf("**If exactly one eligible resident is present — use only this single-resident path:**");
  const noneStart = scene.indexOf("**If no eligible resident is present — use only the Candy-only path:**");
  const continuityStart = scene.indexOf("**Continuity and consequence:**");
  assert.ok(groupStart >= 0 && groupStart < singleStart && singleStart < noneStart && noneStart < continuityStart);

  const beforeGroup = scene.slice(0, groupStart);
  const groupPath = scene.slice(groupStart, singleStart);
  const singlePath = scene.slice(singleStart, noneStart);
  const noResidentPath = scene.slice(noneStart, continuityStart);
  const outcome = scene.slice(scene.indexOf("**If Candy attended C2-28 — use exactly one matching outcome:**"), scene.indexOf("The paving report remains separate"));

  assert.ok(!beforeGroup.includes("The residents acknowledge the observation passed on after Sunday's visit"));
  assert.ok(!beforeGroup.includes("**ANANYA, if present:**"));
  assert.ok(!beforeGroup.includes("A brief disagreement follows"));
  assert.ok(!outcome.includes("The residents agree"));
  assert.ok(groupPath.includes("A brief disagreement follows"));
  assert.ok(groupPath.includes("The residents settle on a simple description"));
  assert.ok(groupPath.includes("One of the residents answers that it is the temporary arrangement"));
  assert.ok(groupPath.includes("**ANANYA, if present:**"));
  assert.ok(singlePath.includes("**If Candy attended C2-28:** The resident reports the selected C2-28 outcome"));
  assert.ok(singlePath.includes("If Candy missed C2-28, the resident explains that the original temporary arrangement has continued"));
  assert.ok(singlePath.includes("Use exactly one line belonging to the sole resident who is present"));
  assert.ok(singlePath.includes("**ANANYA:** The current arrangement has had enough ordinary use"));
  assert.ok(singlePath.includes("**MEERA:** The photographs show different hours"));
  assert.ok(singlePath.includes("**DEVIKA:** The note can say we are keeping the current arrangement"));
  assert.ok(singlePath.includes("**DEEPA:** The open patch has been useful without a fixed purpose"));
  assert.ok(!singlePath.includes("[present resident]"));
  assert.ok(singlePath.includes("The one present resident answers that it is the temporary arrangement"));
  assert.ok(!singlePath.includes("A brief disagreement follows"));
  assert.ok(!singlePath.includes("One resident asks whether the note should mention"));
  assert.ok(!singlePath.includes("The residents agree."));
  assert.ok(noResidentPath.includes("without knowing what the residents decided at this review"));
  assert.ok(noResidentPath.includes("If I missed C2-28, I see only the temporary arrangement as it stands"));
  assert.ok(groupPath.includes("The residents leave separately; one heads towards the market lane while another pauses beneath the tree before going home."));
  assert.ok(singlePath.includes("The resident leaves on their own. I finish my walk and leave the square as it is."));
  assert.ok(noResidentPath.includes("I do not invent a decision, resident dialogue or a passerby exchange."));
  assert.ok(noResidentPath.includes("I walk towards the green path."));
  assert.ok(!noResidentPath.includes("The residents settle on a simple description"));
  assert.ok(!scene.includes("If residents were present, the conversation ends because people have other things to do."));
  assert.ok(scene.includes("If C2-66 was missed, omit any callback to the first follow-through."));
  assert.ok(scene.includes("If he missed C2-28, no C2-28 outcome exists; do not assign one of those outcomes or claim an earlier review decision."));
  assert.ok(scene.includes("**Author-only fallback:**\n\nIf Candy missed C2-28, no C2-28 outcome exists on this route."));
});


test("C2-84 Ajji's drawer remark follows the C2-62 book location", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const closing = sceneById(screenplay, "84");
  assert.ok(closing.includes("If I attended C2-62, **AJJI:** Good. It was taking up space in the drawer."));
  assert.ok(closing.includes("If I missed C2-62, **AJJI:** Good. Now you'll know where to find it."));
  assert.ok(!/^\*\*AJJI:\*\* Good\. It was taking up space in the drawer\./m.test(closing));
  assert.ok(closing.includes("If Candy attended C2-62, the childhood book memory may be recalled and the book is retrieved from the drawer"));
  assert.ok(closing.includes("If he missed C2-62, omit the memory callback and retrieve the book from the bag"));
  assert.ok(closing.includes("In either path, he moves it onto the shelf."));
});


test("route counter uses real whitespace and scene-number escapes in attendance filters", () => {
  const counter = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  assert.ok(counter.includes("If C2-\\d{2} was missed"));
  assert.ok(counter.includes("/^If Candy has met .*?,\\s*/"));
  assert.ok(counter.includes("/^If Candy attended C2-\\d{2}(?: or C2-\\d{2})?,\\s*/"));
});


test("Kavitha's field notebook preserves a correction rather than pretending certainty", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "70");
  assert.ok(scene.includes("A tidy page can still be wrong."));
  assert.ok(scene.includes("Sometimes the best thing to collect is a note."));
  assert.ok(scene.includes("she sketches it and leaves it where it is"));
});


test("C2-14 screenplay ends before author-only route-count history", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const closing = sceneById(screenplay, "14");
  assert.ok(closing.includes("**Continuity:** C2-14 is the date-boundary transition on Monday 29 June."));
  assert.ok(!closing.includes("## Current 61-entry route-count checkpoint"));
  assert.ok(!closing.includes("## Historical 40-entry Chapter Two route-count baseline"));
  assert.ok(!closing.includes("## Historical pre-third-week expansion status"));
});


test("C2-64 gates every neighbour independently during the power cut", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "64");
  for (const name of ["Deepa", "Kiran", "Kabir", "Kavitha", "Sandeep", "Rohan", "Tara"]) {
    assert.ok(scene.includes(`Include ${name}'s`) || scene.includes(`Include ${name}'s response`), `missing independent attendance gate for ${name}`);
  }
  assert.ok(scene.includes("one family member's presence never implies another's"));
  assert.ok(!scene.includes("If Candy attended C2-20"));
  const closing = sceneById(screenplay, "14");
  assert.ok(closing.includes("a few voices crossing between the houses"));
  assert.ok(!closing.includes("Kabir's shadow bus crossed a wall"));
});

test("route counter excludes author-only attendance gate notes", () => {
  const counter = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  assert.ok(counter.includes('line.startsWith("**Attendance gate:**")'));
});


test("C2-64 power-cut atmosphere remains ordinary and grounded", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "64");
  assert.ok(scene.includes("A bicycle rolls slowly along the lane."));
  assert.ok(scene.includes("That chair is more comfortable."));
  assert.ok(scene.includes("not a recurring power-outage event or new simulation system"));
});


test("Chapter Two metadata and closing reflection match its two-week chronology", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const opening = screenplay.slice(0, screenplay.indexOf("## Chapter-level choice map"));
  const closing = sceneById(screenplay, "14");
  assert.ok(opening.includes("Monday 15 June–Sunday 28 June 2026 (two weeks)."));
  assert.ok(opening.includes("The chapter is a two-week slice, not a promise of two weeks"));
  assert.ok(!opening.includes("three-week"));
  assert.ok(closing.includes("I spent two weeks nearby"));
  assert.ok(closing.includes("that does not make these two weeks unfinished"));
  assert.ok(!closing.includes("that does not make the week unfinished"));
  assert.ok(closing.includes("Let the two weeks settle before moving on."));
  
});


test("C2-72's Arjun callback matches his Chapter One slower-pace advice", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "72");
  assert.ok(scene.includes("Arjun told me to enjoy the slower pace while I have it"));
  assert.ok(!scene.includes("Arjun made the same point"));
});


test("C2-74 introduces Basavaraj when Candy missed the first tea-stall scene", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "74");
  assert.ok(scene.includes("If Candy missed C2-16, Shankar introduces Basavaraj before Basavaraj's ordinary greeting"));
  assert.ok(scene.includes("**SHANKAR:** This is Basavaraj. He drives an auto around town."));
  assert.ok(scene.includes("**BASAVARAJ:** I'm Basavaraj. We haven't properly met."));
  assert.ok(scene.includes("After the introduction, Basavaraj uses the ordinary greeting below."));
  const shankarIntroducesBasavaraj = scene.indexOf("**SHANKAR:** This is Basavaraj. He drives an auto around town.");
  const basavarajIntroducesHimself = scene.indexOf("**BASAVARAJ:** I'm Basavaraj. We haven't properly met.");
  const ordinaryGreeting = scene.indexOf("**BASAVARAJ:** Come, sit. The morning hasn't become too busy yet.");
  assert.ok(shankarIntroducesBasavaraj >= 0 && basavarajIntroducesHimself > shankarIntroducesBasavaraj);
  assert.ok(ordinaryGreeting > basavarajIntroducesHimself);
  const sceneBody = scene.slice(scene.indexOf("The tea stall is quieter than it was when I first came here."));
  const attendedPath = sceneBody.slice(sceneBody.indexOf("**If Candy attended C2-16:**"));
  assert.ok(attendedPath.length > 0);
  assert.ok(!attendedPath.includes("**SHANKAR:** This is Basavaraj."));
  assert.ok(!attendedPath.includes("**BASAVARAJ:** I'm Basavaraj. We haven't properly met."));
  assert.ok(attendedPath.includes("The man looks at me."));
  assert.ok(!attendedPath.includes("The man folds the newspaper halfway and looks at me."));
  assert.ok(scene.includes("**BASAVARAJ:** Come, sit. The morning hasn't become too busy yet."));
  assert.ok(!scene.includes("met-basavaraj"));
});


test("mainline public-place scenes preserve existing discovery flags and first introductions", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  const mainlineAudit = readFileSync("docs/CHAPTER-2-MAINLINE-EXPANSION.md", "utf8");
  const narrativeAudit = readFileSync("docs/NARRATIVE-CONSOLIDATION-AUDIT.md", "utf8");
  const handoff = readFileSync("docs/CHATGPT-HANDOFF.md", "utf8");
  assert.ok(matrix.includes("Nikhil's introduction uses the existing `cafe-talked-to-nikhil` conversation flag, not `visited-cafe`"));
  assert.ok(matrix.includes("There is no separate Sahana conversation handler or meeting flag, so she always introduces herself; location discovery does not imply they have met."));
  assert.ok(!matrix.includes("the first-meeting self-introduction is conditional on the discovery flag"));
  for (const summary of [mainlineAudit, narrativeAudit, handoff]) {
    assert.ok(summary.includes("Nikhil's introduction") || summary.includes("Nikhil's first introduction"));
    assert.ok(!summary.includes("Nikhil introduces himself when the café has not already been discovered"));
    assert.ok(!summary.includes("uses a conditional first-meeting greeting"));
    assert.ok(!summary.includes("Nikhil/Kavya/Sahana introductions are conditional"));
  }
  assert.ok(mainlineAudit.includes("Nikhil's first introduction is gated by `cafe-talked-to-nikhil`"));
  assert.ok(mainlineAudit.includes("Sahana always introduces herself"));
  assert.ok(narrativeAudit.includes("Nikhil's introduction is gated by existing `cafe-talked-to-nikhil`"));
  assert.ok(narrativeAudit.includes("Sahana always introduces herself"));
  const market = sceneById(screenplay, "50");
  assert.ok(market.includes("set the existing `visited-market` flag if absent"));
  const cafe = sceneById(screenplay, "52");
  assert.ok(cafe.includes("If the existing `cafe-talked-to-nikhil` flag is absent, Nikhil introduces himself"));
  assert.ok(cafe.includes("I'm Nikhil, by the way. I run the café."));
  assert.ok(cafe.includes("sets the existing `visited-cafe` flag if absent"));
  assert.ok(cafe.includes("sets the existing `cafe-talked-to-nikhil` flag"));
  const bakery = sceneById(screenplay, "54");
  assert.ok(bakery.includes("If the existing `bakery-talked-to-kavya` flag is absent"));
  assert.ok(bakery.includes("I'm Kavya, by the way. I run this bakery."));
  assert.ok(bakery.includes("sets the existing `visited-bakery` flag if absent"));
  assert.ok(bakery.includes("sets `bakery-talked-to-kavya` after the first-meeting introduction"));
  const store = sceneById(screenplay, "56");
  assert.ok(store.includes("sets the existing `visited-provision` flag if absent"));
  const festivalMarket = sceneById(screenplay, "65");
  assert.ok(festivalMarket.includes("sets the existing `visited-market` flag"));
  const pharmacy = sceneById(screenplay, "76");
  assert.ok(pharmacy.includes("This is Candy's first mainline conversation with Sahana"));
  assert.ok(pharmacy.includes("location discovery alone does not mean they have spoken"));
  assert.ok(!pharmacy.includes("First-meeting recovery"));
  assert.ok(pharmacy.includes("**SAHANA:** Good morning. I'm Sahana. Looking for something?"));
  assert.ok(pharmacy.includes("sets the existing `visited-pharmacy` flag if absent"));
  const cafeReturn = sceneById(screenplay, "79");
  assert.ok(cafeReturn.includes("If `visited-cafe` is absent, the scene itself counts as the first café discovery"));
  assert.ok(cafeReturn.includes("If the existing `cafe-talked-to-nikhil` flag is absent, Nikhil introduces himself"));
});

test("Kavitha's first meeting uses her existing resident record without a new flag", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const kavitha = sceneById(screenplay, "70");
  assert.ok(kavitha.includes("Record the ordinary first-meeting memory in her existing `kavitha-nayak` resident acquaintance record"));
  assert.ok(kavitha.includes("do not create any new `met-*` or persistent route flag"));
  assert.ok(!kavitha.includes("met-kavitha-nayak"));
  assert.ok(!kavitha.includes("Set the existing met-kavitha-nayak flag"));
  assert.ok(kavitha.includes("uses the existing `kavitha-nayak` resident acquaintance record"));
});

test("C2-76 introduces the scheduled pharmacist by name", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "76");
  assert.ok(scene.includes("**SAHANA:** Good morning. I'm Sahana. Looking for something?"));
});


test("C2-79 does not force a partial or unacquainted neighbour gathering", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "79");
  assert.ok(scene.includes("The current Sunday-morning schedule places Nikhil at Corner Café but does not place Ananya, Meera or Devika there."));
  assert.ok(scene.includes("the named-neighbour exchange below is excluded from the current route and selected-path count."));
  assert.ok(scene.includes("Do not add a one-off presence window or recurring group meeting"));
  assert.ok(scene.includes("if any one is unknown or unavailable, omit the entire exchange rather than forcing a partial group."));
  assert.ok(scene.includes("On this full-gathering path she is already known to me"));
  assert.ok(!scene.includes("If she is not known, she remains an unnamed customer"));
  assert.ok(!scene.includes("If Devika is known and naturally present, she arrives"));
  assert.ok(scene.includes("The morning has been pleasant. Nothing has been arranged, and nothing needs to be."));
  assert.ok(scene.includes("When I leave, I carry no new obligation with me."));
  assert.ok(!scene.includes("When I leave, the envelope is gone with Meera"));
});


test("C2-14 callbacks do not invent optional resident attendance", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const closing = sceneById(screenplay, "14");
  const market = closing.slice(closing.indexOf("**C2-65 Monsoon Welcome Market callback"), closing.indexOf("**C2-66 first follow-through callback"));
  const cafe = closing.slice(closing.indexOf("**C2-79 Corner Café callback"), closing.indexOf("**C2-84 book-shelf callback — include only if Candy attended C2-84"));
  assert.ok(market.includes("People browsed, vendors served the next customers"));
  assert.ok(!market.includes("Isha"));
  assert.ok(!market.includes("Tara"));
  assert.ok(cafe.includes("Nikhil let me settle without turning the visit into an appointment"));
  assert.ok(!cafe.includes("conversation with the neighbours"));
  assert.ok(!cafe.includes("Ananya"));
  assert.ok(!cafe.includes("Meera"));
  assert.ok(!cafe.includes("Devika"));
});

test("Chapter Two playable-order map matches the full two-week screenplay chronology", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const map = screenplay.slice(
    screenplay.indexOf("## 2. Playable-order scene map"),
    screenplay.indexOf("## 3. Script")
  );
  const rows = [
    "| Sat 20 Jun, morning | C2-65 — The market under the awnings",
    "| Sun 21 Jun, evening | C2-67 — A lake full of small lights",
    "| Mon 22 Jun, morning | C2-75 — The spoon in the kitchen",
    "| Sun 28 Jun, afternoon (evening if C2-28 missed) | C2-66 — The first follow-through",
    "| Mon 29 Jun, evening | C2-80 — The reply to the report",
    "| Tue 23 Jun, morning | C2-74 — The people who wait",
    "| Tue 23 Jun, evening | C2-57 — A call that isn't a report",
    "| Wed 24 Jun, morning | C2-76 — The label in small print",
    "| Wed 24 Jun, afternoon | C2-69 — The version the group kept",
    "| Wed 24 Jun, evening | C2-83 — The folder she closes",
    "| Wed 24 Jun, night | C2-64 — The lane without lights",
    "| Thu 25 Jun, afternoon | C2-68 — The version she sent",
    "| Thu 25 Jun, evening | C2-72 — A call from Appa",
    "| Fri 26 Jun, morning | C2-77 — The bridge that stayed up",
    "| Fri 26 Jun, evening | C2-81 — The route he won't rush",
    "| Sat 27 Jun, morning | C2-70 — The names in the notebook",
    "| Sat 27 Jun, afternoon | C2-78 — The stop on a separate card",
    "| Sat 27 Jun, evening | C2-73 — The sample lesson",
    "| Sun 28 Jun, morning | C2-79 — A table between errands",
    "| Sun 28 Jun, evening | C2-71 — What the trial leaves behind",
    "| Sun 28 Jun, night | C2-82 — The evening that stays ordinary",
    "| Sun 28 Jun, night | C2-84 — The book on the shelf",
    "| Mon 29 Jun, date boundary | C2-14 — The next week begins"








  ];
  for (const row of rows) assert.ok(map.includes(row), `missing chronology row: ${row}`);
  assert.ok(!map.includes("| Sun 21 Jun, evening | C2-57"));
  assert.ok(!map.includes("\\n| Sat 20 Jun, afternoon"));
  assert.ok(map.indexOf("C2-84 — The book on the shelf") < map.indexOf("C2-80 — The reply to the report"));
  assert.ok(map.indexOf("C2-80 — The reply to the report") < map.indexOf("C2-14 — The next week begins"));
});


test("C2-57 family call describes the actual length of Candy's stay", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "57");
  assert.ok(scene.includes("**Provisional window:** Tuesday 23 June, evening."));
  assert.ok(scene.includes("**NANDINI:** You've been there just over a week."));
  assert.ok(!scene.includes("You've been there nearly two weeks."));
});


test("Chapter Two final-week windows respect established character availability", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = id => sceneById(screenplay, id);
  assert.ok(scene("57").includes("**Provisional window:** Tuesday 23 June, evening."));
  assert.ok(scene("57").includes("You've been there just over a week."));
  assert.ok(scene("64").includes("**Provisional window:** Wednesday 24 June, night."));
  assert.ok(scene("68").includes("**Provisional window:** Thursday 25 June, afternoon."));
  assert.ok(scene("68").includes("`met-isha` and `isha-arc-3-complete`"));
  assert.ok(scene("77").includes("**Provisional window:** Friday 26 June, morning."));
  assert.ok(scene("81").includes("**Provisional window:** Friday 26 June, evening."));
  assert.ok(scene("69").includes("**Provisional window:** Wednesday 24 June, afternoon."));
  assert.ok(scene("69").includes("this Wednesday-afternoon window"));
  assert.ok(scene("72").includes("**Provisional window:** Thursday 25 June, evening."));
  assert.ok(scene("75").includes("**Provisional window:** Monday 22 June, morning."));
  assert.ok(scene("80").includes("**Provisional window:** Monday 29 June, evening, after the Friday 26 June report window."));
  assert.ok(scene("80").includes("c2-kiran-repair-complete"));
  assert.ok(scene("82").includes("**Provisional window:** Sunday 28 June, night, after the ordinary Sunday-evening household window."));
  assert.ok(scene("83").includes("**Provisional window:** Wednesday 24 June, evening."));
  assert.ok(scene("83").includes("`c2-61-complete`"));
  assert.ok(!scene("83").includes("c2-meera-photo-essay-complete"), "C2-83 must not depend on the separate optional Meera arc");
  assert.ok(scene("83").includes("omit C2-83 and its C2-14 callback"));
  assert.ok(scene("83").includes("There is no missed-C2-61 recovery within C2-83"));
  assert.ok(!scene("83").includes("If Candy missed C2-61"));
  assert.ok(scene("14").includes("If I attended C2-61"));
  assert.ok(scene("14").includes("If I missed C2-61, this callback is omitted"));
});


test("route counter excludes all continuity heading variants", () => {
  const counter = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  assert.ok(counter.includes("Continuity[^:]*"));
});


test("C2-69 defers to Tara's existing first-meeting event", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "69");
  assert.ok(scene.includes("**First-meeting priority:**"));
  assert.ok(scene.includes("`tara-first-meeting` event at Nayak home"));
  assert.ok(scene.includes("Once it sets `met-tara`, C2-69 can follow in the same window"));
  assert.ok(scene.includes("do not duplicate the introduction or create a second flag"));
  assert.ok(!scene.includes("**First-meeting recovery:**"));
});

test("C2-68 uses Isha's existing Thursday-afternoon window and respects her arc prerequisite", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "68");
  assert.ok(scene.includes("**Provisional window:** Thursday 25 June, afternoon."));
  assert.ok(scene.includes("`met-isha` and `isha-arc-3-complete`"));
  assert.ok(scene.includes("If either prerequisite is absent, leave the scene unplayed"));
  assert.ok(!scene.includes("First-meeting recovery"));
  assert.ok(!scene.includes("Saturday 4 July"));
});

test("C2-77 requires an established acquaintance before Ananya's home visit", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const start = screenplay.indexOf("## C2-77 —");
  const end = screenplay.indexOf("\n## C2-78 —", start + 5);
  const scene = screenplay.slice(start, end);
  assert.ok(scene.includes("**Provisional window:** Friday 26 June, morning."));
  assert.ok(scene.includes("requires the existing `met-ananya` flag"));
  assert.ok(scene.includes("omit C2-77 and its C2-14 callback"));
  assert.ok(scene.includes("If Candy missed C2-46 but has met Ananya"));
});


test("C2-81 uses Sandeep's established Friday-evening home window", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "81");
  assert.ok(scene.includes("**Provisional window:** Friday 26 June, evening."));
  assert.ok(scene.includes("**Location:** Nayak home, dining area."));
  assert.ok(scene.includes("**Cast:** Sandeep and Candy."));
});

test("C2-78 uses Kabir's Saturday window and defers to his existing first-meeting event", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "78");
  assert.ok(scene.includes("**Provisional window:** Saturday 27 June, afternoon."));
  assert.ok(scene.includes("**Cast:** Kabir and Candy. No other resident is required for this visit."));
  assert.ok(!/\\bKiran\\b|\\bKIRAN\\b/.test(scene));
  assert.ok(scene.includes("**First-meeting priority:**"));
  assert.ok(scene.includes("`kabir-first-meeting` event run first"));
  assert.ok(!scene.includes("**First-meeting recovery:**"));
  assert.ok(scene.includes("Kabir turns the bus around and tries the approach from the other side."));
  assert.ok(scene.includes("Kabir looks at the time and says he wants to leave the town on the table until dinner."));
});

test("C2-28 relays Candy's observation without giving him decision authority", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const c228 = sceneById(screenplay, "28");
  const c266 = sceneById(screenplay, "66");
  const c271 = sceneById(screenplay, "71");
  const c214 = sceneById(screenplay, "14");
  assert.ok(c228.includes("If they're still comparing things, what do you think the residents should try next?"));
  assert.ok(c228.includes("I give him my answer. He listens, then says he will pass it along when he next speaks with the residents."));
  assert.ok(c228.includes("There is no formal contact route and no expectation that I keep collecting comments."));
  assert.ok(c266.includes("The residents considered the one observation passed on after his visit alongside the notes they were already comparing."));
  assert.ok(c266.includes("If Candy missed C2-28, omit all four outcome-specific paragraphs"));
  assert.ok(c271.includes("The residents acknowledge the observation passed on after Sunday's visit"));
  assert.ok(c214.includes("The man who spoke with me passed my observation along; the residents considered it but made their own choice."));
});


test("C2-63 remains unscheduled because its remaining approved windows are reserved for the final close", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  const scene = sceneById(screenplay, "63");
  for (const occupiedWindow of [
    "C2-29 (Monday 15 June)",
    "C2-61 (Wednesday 17 June)",
    "C2-48 (Friday 19 June)",
    "C2-44 (Monday 22 June)",
    "C2-20 (Wednesday 24 June)",
    "C2-21 (Friday 26 June)",
    "C2-80 (Monday 29 June, final close-day window)",
    "C2-14 (Monday 29 June, date-boundary close)",
    "C2-83 or its higher-priority Meera prerequisite event (Wednesday 24 June)",
    "C2-81 (Friday 26 June)"
  ]) {
    assert.ok(scene.includes(occupiedWindow), "C2-63 screenplay audit must include " + occupiedWindow);
  }
  for (const occupiedWindow of [
    "C2-29 (15 June)",
    "C2-61 (17 June)",
    "C2-48 (19 June)",
    "C2-44 (22 June)",
    "C2-20 (24 June)",
    "C2-21 (26 June)",
    "C2-80 (Monday 29 June, final close-day window)",
    "C2-14 (Monday 29 June, date-boundary close)",
    "C2-83 or its higher-priority Meera prerequisite event (Wednesday 24 June)",
    "C2-81 (Friday 26 June)"
  ]) {
    assert.ok(matrix.includes(occupiedWindow), "C2-63 route-matrix audit must include " + occupiedWindow);
  }
  assert.ok(scene.includes("C2-63 optional, screenplay-only and unscheduled"));
  assert.ok(matrix.includes("Keep C2-63 unscheduled"));
});

test("Chapter Two route matrix matches the screenplay chronology and closing scene window", () => {
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const matrixStart = matrix.indexOf("## 2. Intended main-story sequence");
  const matrixEnd = matrix.indexOf("**C2-04 optional window:**", matrixStart);
  const sequence = matrix.slice(matrixStart, matrixEnd);
  assert.ok(!sequence.includes("\\n|"), "route rows must use real line breaks");
  const matrixRows = [...sequence.matchAll(/^\| ((?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{1,2} (?:Jun|Jul), [^|]+) \| (C2-\d{2})/gm)]
    .filter(match => match[2] !== "C2-41")
    .map(match => ({ when: match[1].trim(), id: match[2] }));
  const scriptStart = screenplay.indexOf("## Additional mainline progression — consolidated windows");
  const scriptEnd = screenplay.indexOf("## 3. Script", scriptStart);
  const scriptSequence = screenplay.slice(scriptStart, scriptEnd);
  const scriptRows = [...scriptSequence.matchAll(/^\| ((?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{1,2} (?:Jun|Jul), [^|]+) \| (C2-\d{2})/gm)]
    .map(match => ({ when: match[1].trim(), id: match[2] }));
  assert.equal(matrixRows.length, 62);
  assert.equal(scriptRows.length, 62);
  assert.deepEqual(matrixRows, scriptRows);
  const datedRows = [...sequence.matchAll(/^\| (?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (\d{1,2}) (Jun|Jul), ([^|]+) \|/gm)];
  const keys = datedRows.map(match => {
    const day = Number(match[1]) + (match[2] === "Jul" ? 30 : 0);
    const period = match[3].trim().replace(' (evening if C2-28 missed)', '');
    const rank = period === "morning" ? 0 : period === "morning (alternate)" ? 0.1 : period === "later morning" ? 1 : period === "afternoon" ? 2 : period === "evening" ? 3 : period === "night" ? 4 : 9;
    return day * 10 + rank;
  });
  assert.equal(datedRows.length, 63);
  assert.deepEqual(keys, [...keys].sort((a, b) => a - b));
  assert.ok(sequence.includes("| Tue 23 Jun, morning | C2-74"));
  assert.ok(sequence.includes("| Tue 23 Jun, evening | C2-57"));
  assert.ok(sequence.includes("| Mon 29 Jun, date boundary | C2-14"));
  assert.ok(sequence.indexOf("| Sun 28 Jun, night | C2-84") < sequence.indexOf("| Mon 29 Jun, evening | C2-80"));
  assert.ok(sequence.indexOf("| Mon 29 Jun, evening | C2-80") < sequence.indexOf("| Mon 29 Jun, date boundary | C2-14"));
  assert.ok(screenplay.includes("The canonical two-week route is the dated 61-scene progression"));
  assert.ok(matrix.includes("The 63 dated rows represent 61 required scene IDs plus two optional/alternate entries"));
  assert.ok(screenplay.includes("The current Chapter Two screenplay has **61 required mainline entries**"));
  assert.ok(matrix.includes("C2-63 remains screenplay-only and excluded from the 61-entry mainline route count"));
  assert.ok(!matrix.includes("C2-63 remains screenplay-only and excluded from the 40-entry mainline route count"));
  assert.ok(matrix.includes("Chapter One's mandatory Thursday 11 June 2026 market-folder encounter in PR #371"));
  assert.ok(matrix.includes("There is no Wednesday 17 June tea-stall fallback in the current Chapter One runtime"));
  assert.ok(sceneById(screenplay, "43").includes("met-devika"));
});





test("C2-60 introduces Deepa by her own name when no earlier meeting occurred", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "60");
  assert.ok(scene.includes("**Deepa first-meeting recovery:**"));
  assert.ok(scene.includes("If Candy has not met Deepa before this scene"));
  assert.ok(scene.includes("**DEEPA:** I'm Deepa, Isha and Kabir's mother."));
  assert.ok(!scene.includes("I'm Isha and Kabir's mother."));
});

test("C2-60 stages Deepa's entrance and feedback only when she is actually present", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "60");
  assert.ok(scene.includes("**Deepa-present path — use only if Deepa is actually present:**"));
  assert.ok(scene.includes("**If Deepa is not actually present:** Omit the entire Deepa-present path above"));
  assert.ok(scene.includes("do not imply that Deepa saw or commented on the prints"));
  assert.ok(scene.includes("including her entrance, tray, dialogue and first-meeting recovery"));
  assert.ok(scene.indexOf("**If Deepa is not actually present:**") < scene.indexOf("**CHOICE — How do you look at the three versions?**"));
  assert.ok(scene.indexOf("**CHOICE — How do you look at the three versions?**") < scene.indexOf("**If Deepa is present:** She looks at the third version once more."));
});


test("C2-12 single-resident route does not invent a second resident or a group decision", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "12");
  assert.ok(scene.includes("the present resident can identify what they would examine next without implying that absent residents have agreed"));
  assert.ok(scene.includes("The lead suggests keeping the bench where it is for a few more days"));
  assert.ok(scene.includes("If more than one resident is present, they may briefly disagree"));
  assert.ok(scene.includes("If only one resident is present, she can keep the two questions separate"));
  assert.ok(!scene.includes("One resident suggests keeping the bench"));
  assert.ok(!scene.includes("Another asks whether the noticeboard cover"));
  assert.ok(!scene.includes("The group agrees that these are two different questions"));
  assert.ok(!scene.includes("The residents look at the square again"));
});


test("C2-16 properly introduces Basavaraj before C2-74's missed-scene recovery", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene16 = sceneById(screenplay, "16");
  const scene74 = sceneById(screenplay, "74");
  assert.ok(scene16.includes("**BASAVARAJ:** I'm Basavaraj. I drive an auto around town. I stop here for tea between trips."));
  assert.ok(scene74.includes("If Candy missed C2-16, Shankar introduces Basavaraj"));
  assert.ok(scene74.includes("Do not imply prior acquaintance"));
  assert.ok(scene74.includes("no new persistent flag is required"));
});


test("C2-01 single-resident path never invents absent neighbours or group agreement", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "01");
  assert.ok(scene.includes("If exactly one eligible resident is present, that person describes only their own observation"));
  assert.ok(scene.includes("**If two or more eligible residents were present:**"));
  assert.ok(scene.includes("**If exactly one eligible resident led the scene:**"));
  assert.ok(scene.includes("The resident does not refer to absent neighbours as if they had spoken, agreed or compared views."));
  assert.ok(scene.includes("This is an agreement among those present only; it does not stand in for an absent resident's view."));
  assert.ok(scene.includes("If no resident is present, Candy privately identifies those as the kinds of moments he would pay attention to"));
  assert.ok(scene.includes("he privately considers a reversible trial as one possible approach without communicating a proposal"));
  assert.ok(scene.includes("he privately acknowledges that he is still learning the square and has no recommendation to communicate"));
  assert.ok(!scene.includes("If an eligible resident led the scene: The residents continue talking after the choice."));
  assert.ok(!scene.includes("Someone asks whether the bench needs to move immediately; the group agrees"));
});


test("C2-66 opening does not assume a visible change or knowledge of the missed review", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "66");
  const opening = scene.slice(0, scene.indexOf("**If Candy attended C2-28:**"));
  assert.ok(opening.includes("The square is familiar, but I take a moment to notice how the temporary arrangement is being used today."));
  assert.ok(opening.includes("I cannot tell from the arrangement alone what the residents discussed or whether they decided to change anything."));
  assert.ok(!opening.includes("looks different in one small way"));
  assert.ok(!opening.includes("carried forward from yesterday's review"));
});

test("C2-66 follow-through stays neutral across all C2-28 outcomes and the missed-review route", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "66");
  assert.ok(scene.includes("If Candy attended C2-28:** I ask whether this is what they expected to see after Sunday's review."));
  assert.ok(scene.includes("If Candy missed C2-28, use this alternate question: I ask what they have noticed about the temporary arrangement since the trial began."));
  assert.ok(scene.includes("The current temporary arrangement is usable for now"));
  assert.ok(!scene.includes("earlier bench position"));
  assert.ok(!scene.includes("small shift has made the turn easier"));
  assert.ok(!scene.includes("the first change has shown"));
  assert.ok(!scene.includes("One adjustment has been tried"));
  assert.ok(scene.includes("If he missed C2-28, show the temporary arrangement from C2-12 without assigning one of the four outcomes; any resident discussion in this scene is a present-tense conversation and must not be framed as a report of the missed review."));
});

test("C2-66 group follow-through is gated and has a self-contained single-resident path", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "66");
  assert.ok(scene.includes("The following full discussion is used only when at least two of the named residents are both known to Candy and actually present."));
  assert.ok(scene.includes("If exactly one is present, omit the group discussion and use the single-resident version below."));
  assert.ok(scene.includes("**Exactly one eligible resident present:**"));
  assert.ok(scene.includes("Use only the sentence belonging to the person actually present."));
  assert.ok(scene.includes("**No eligible resident present:** Keep the scene Candy-only."));
  assert.ok(scene.includes("If Ananya is present, she asks whether another change is needed today."));
  assert.ok(scene.includes("If Candy missed C2-28, omit all four outcome-specific paragraphs"));
  assert.ok(!scene.includes("the first step is in place"));
  assert.ok(!scene.includes("earlier bench position"));
  assert.ok(!scene.includes("small shift has made the turn easier"));
  assert.ok(!scene.includes("One adjustment has been tried"));
  assert.ok(scene.includes("If none of the named residents is eligible, the scene remains Candy-only"));
  assert.ok(scene.includes("If Devika is present, she raises whether the notice should say how long the arrangement will remain"));
  assert.ok(scene.includes("If Ananya is known to Candy and present, she says the observations so far are not enough"));
  assert.ok(scene.includes("If Meera is known to Candy and present, she says a photograph can preserve one arrangement"));
  assert.ok(scene.includes("If Devika is known to Candy and present, she says the note should describe the current arrangement"));
  assert.ok(!scene.includes("Ananya says they know what they want to keep trying, not what the final layout should be."));
  const groupEnd = scene.indexOf("**Exactly one eligible resident present:**");
  assert.ok(groupEnd > 0);
  const groupPath = scene.slice(0, groupEnd);
  assert.ok(groupPath.includes("The conversation ends without a vote."));
  assert.ok(!groupPath.includes("I leave by the green path."));
  assert.ok(!scene.includes("Ananya asks whether the bench needs to move again today. Nobody thinks it does."));
});

test("C2-15 remains a continuous observation scene, not an unimplemented player choice", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "15");
  assert.ok(scene.includes("lets Candy acknowledge what the observation cannot establish"));
  assert.ok(scene.includes("Carry Candy's stated uncertainty forward only as light narrative context"));
  assert.ok(!/\bCHOICE\b/.test(scene));
  assert.ok(!scene.includes("chosen response"));
});

test("C2-16 is continuous first-meeting dialogue, not a player-choice gate", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "16");
  assert.ok(scene.includes("I'm Basavaraj. I drive an auto around town."));
  assert.ok(scene.includes("The conversation may be recalled if Candy later asks for directions"));
  assert.ok(!scene.includes("The chosen response may be recalled"));
  assert.ok(!scene.includes("CHOICE"));
  assert.ok(scene.includes("it must not unlock or block destinations"));
});

test("C2-17 never substitutes a Candy-only visit for Meera's first-meeting scene", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "17");
  assert.ok(scene.includes("Use the already-known greeting if Candy has met her"));
  assert.ok(scene.includes("otherwise use the first-meeting recovery"));
  assert.ok(scene.includes("do not run this as a Candy-only scene"));
  assert.ok(scene.includes("C2-59 as the next public first-meeting recovery"));
});

test("C2-19 never stages a private Ananya home visit before acquaintance", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "19");
  assert.ok(scene.includes("only if Candy has already met her and she is present"));
  assert.ok(scene.includes("skip this private home scene"));
  assert.ok(scene.includes("do not stage this home visit or show him the drawings"));
  assert.ok(scene.includes("There is no Candy-only fallback inside her home."));
  assert.ok(!scene.includes("Candy examines the two-view drawing without an attributed conversation"));
  assert.ok(!scene.includes("the two drawings can be presented as alternatives"));
});


test("route counter selects one coherent full-attendance path", () => {
  const counter = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  for (const marker of [
    "selectFullAttendancePath",
    "**If exactly one eligible resident led the scene:**",
    "**If no eligible resident was present:**",
    "**If Deepa is not actually present:**",
    "**If Deepa is absent:**",
    "**Exactly one eligible resident present:**",
    "**If exactly one eligible resident is present — use only this single-resident path:**"
  ]) {
    assert.ok(counter.includes(marker), "missing full-attendance route selector: " + marker);
  }
  assert.ok(counter.includes("C2-01 group path, C2-12 resident-present path"));
  assert.ok(counter.includes("C2-66 two-or-more-resident path and C2-71 group path"));
});


test("Chapter Two dated route matrix matches every screenplay date and weekday", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8").split(/\r?\n/);
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8").split(/\r?\n/);
  const rows = matrix.map((line) => {
    const match = line.match(/^\| (Mon|Tue|Wed|Thu|Fri|Sat|Sun) (\d{1,2}) (Jun|Jul),.*\| C2-(\d{2})(?: morning segment| afternoon segment)? \|/);
    return match ? { weekday: match[1], day: Number(match[2]), month: match[3], id: match[4] } : null;
  }).filter(Boolean);
  assert.equal(rows.length, 63);

  const shortDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const fullDays = {
    Monday: "Mon", Tuesday: "Tue", Wednesday: "Wed", Thursday: "Thu",
    Friday: "Fri", Saturday: "Sat", Sunday: "Sun"
  };
  const monthIndex = { Jun: 5, Jul: 6 };
  for (const row of rows) {
    const start = screenplay.findIndex((line) => line.startsWith("## C2-" + row.id + " —"));
    assert.ok(start >= 0, "missing screenplay scene C2-" + row.id);
    const next = screenplay.findIndex((line, index) => index > start && /^## /.test(line));
    const scene = screenplay.slice(start, next < 0 ? screenplay.length : next);
    const dateLine = scene.find((line) => /^\*\*(Provisional window|Setting):/.test(line));
    assert.ok(dateLine, "missing dated scene metadata for C2-" + row.id);
    const date = dateLine.match(/(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) (\d{1,2}) (June|July)/);
    assert.ok(date, "unparseable scene date for C2-" + row.id + ": " + dateLine);
    const sceneWeekday = fullDays[date[1]];
    const sceneMonth = date[3] === "June" ? 5 : 6;
    assert.equal(row.weekday, sceneWeekday, "route-matrix weekday differs from C2-" + row.id);
    assert.equal(row.day, Number(date[2]), "route-matrix day differs from C2-" + row.id);
    assert.equal(row.month, sceneMonth === 5 ? "Jun" : "Jul", "route-matrix month differs from C2-" + row.id);
    const actualWeekday = shortDays[new Date(Date.UTC(2026, monthIndex[row.month], row.day)).getUTCDay()];
    assert.equal(row.weekday, actualWeekday, "weekday does not match the 2026 calendar for C2-" + row.id);
  }
});


test("C2-80 full-attendance count assumes its existing Shetty household prerequisite", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const counter = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  const scene = sceneById(screenplay, "80");
  const closing = sceneById(screenplay, "14");
  assert.ok(scene.includes("It is available only when one of `c2-kiran-repair-complete`, `c2-44-complete`, `c2-20-complete` or `c2-21-complete` is present"));
  assert.ok(scene.includes("If eligible, the C2-14 date-boundary close waits until C2-80 is completed or marked missed after Monday evening"));
  assert.ok(closing.includes("**C2-80 paving-report callback — include only if Candy attended C2-80; otherwise omit this paragraph:**"));
  assert.ok(counter.includes("C2-80 is counted only on the full-attendance route where c2-kiran-repair-complete, C2-44, C2-20 or C2-21 has completed"));
  assert.match(matrix, /C2-80.*c2-kiran-repair-complete/);
});


test("full-attendance route counter removes conditional attendance instructions", () => {
  const counter = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  for (const marker of [
    "pre-choice single-resident alternative not found",
    'scenes["66"] = removeAttendanceAlternative',
    'scenes["71"] = removeAttendanceAlternative',
    "is both known(?: to me| to Candy)? and present",
    "is (?:also )?present",
    "are both present",
    "If an eligible lead resident is present",
    "If an eligible resident was present",
    "If C2-01 was a resident-led conversation",
    "These individual observations are omitted for any resident",
    "do not stage a pair exchange unless both named speakers are present"
  ]) assert.ok(counter.includes(marker), "missing attendance-instruction cleanup: " + marker);
  assert.ok(screenplay.includes("Later that afternoon, I walk into the town square on my own."));
  assert.ok(!screenplay.includes("If I visit the town square later that afternoon"));
});


test("full-attendance count removes conditional speaker-label and narration notes", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const counter = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  assert.ok(counter.includes("(ANANYA|MEERA|DEVIKA|DEEPA|KIRAN), if present"));
  assert.ok(!screenplay.includes("returns to the conversation if others are present"));
  assert.ok(!screenplay.includes("she may add: **DEVIKA:**"));
  assert.ok(screenplay.includes("**DEVIKA, if present:** That's enough for now."));
});


test("full-attendance route assumptions disclose conditional prerequisites", () => {
  const counter = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  assert.ok(counter.includes("maximum full-attendance model"));
  assert.ok(counter.includes("all named eligible speakers in the C2-66 and C2-71 group paths are assumed known and naturally present"));
  assert.ok(counter.includes("First-meeting recovery alternatives are excluded because this selected route assumes the relevant acquaintance flags were established"));
  assert.ok(counter.includes("C2-83 is included only because C2-61 and its photo-essay completion are already present"));
  assert.ok(counter.includes("c2-kiran-repair-complete, C2-44, C2-20 or C2-21 has completed"));
});

test("C2-23 and C2-36 cast notes account for their unnamed passer-by dialogue", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  for (const id of ["23", "36"]) {
    const scene = sceneById(screenplay, id);
    assert.ok(scene.includes("**Cast:** Candy; one unnamed passer-by appears briefly; no named resident is required."));
    assert.ok(scene.includes("**PASSER-BY:**"));
  }
});


test("C2-01 keeps named contributions and closing actions inside actual attendance", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "01");
  assert.ok(scene.includes("Include Meera's photography observations and dialogue only when Meera is already known and present"));
  assert.ok(scene.includes("include Devika's notice-wording observations and dialogue only when Devika is already known and present"));
  assert.ok(scene.includes("If either is absent or not yet met, omit that resident's entire contribution."));
  assert.ok(scene.includes("Keep every pair exchange conditional on both named residents being known and present"));
  assert.ok(scene.includes("With one eligible resident, use only that resident's self-contained observations and response."));
  assert.ok(scene.includes("With no eligible resident, keep the scene entirely Candy-only"));
});


test("C2-12 keeps the reversible trial inside actual resident attendance", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const scene = sceneById(screenplay, "12");
  assert.ok(scene.includes("Include each named resident's actions, observations and dialogue only when that resident is already known to Candy and actually present."));
  assert.ok(scene.includes("never transfer an absent person's viewpoint to someone else."));
  assert.ok(scene.includes("With one eligible resident present, retain only that resident's self-contained observations and responses and remove group framing."));
  assert.ok(scene.includes("With no eligible resident present, omit all resident decisions, dialogue and outcome summaries; use only Candy's observation and private choice."));
  assert.ok(scene.includes("Household-memory callbacks may recall earlier information but must never imply that the resident is physically present."));
});


test("C2-25 remains a pre-trial noticeboard scene before C2-12", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const note = sceneById(screenplay, "25");
  const trial = sceneById(screenplay, "12");
  assert.ok(note.includes("We understand that the residents are considering a temporary trial."));
  assert.ok(note.includes("the trial has not started yet"));
  assert.ok(note.includes("The residents can continue discussing the proposal"));
  assert.ok(!note.includes("the current layout is temporary"));
  assert.ok(!note.includes("the current arrangement to remain easy to understand"));
  assert.ok(trial.includes("Saturday 27 June, afternoon"));
});


test("C2-22 presents the trial as upcoming on 25 June, before C2-12", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const notice = sceneById(screenplay, "22");
  const trial = sceneById(screenplay, "12");
  assert.ok(notice.includes("proposed temporary layout trial (Saturday 27 June)"));
  assert.ok(notice.includes("The trial will test whether the marked walking route stays clear."));
  assert.ok(notice.includes("a temporary trial is being planned"));
  assert.ok(notice.includes("a temporary layout is planned for testing"));
  assert.ok(!notice.includes("a temporary layout is being tested"));
  assert.ok(trial.includes("Saturday 27 June, afternoon"));
});


test("C2-36 remains the day-before preparation scene for the 27 June trial", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const preparation = sceneById(screenplay, "36");
  assert.ok(preparation.includes("It says the layout will be tried tomorrow, not finalised."));
  assert.ok(preparation.includes("I say the residents are trying a temporary arrangement tomorrow."));
  assert.ok(preparation.includes("tomorrow's temporary trial"));
  assert.ok(preparation.includes("The Saturday trial proceeds whether Candy attends or not."));
});


test("C2-43 uses Chapter One's real Devika introduction and no obsolete tea-stall fallback", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  // Chapter One is maintained on its separate PR; guard this branch's explicit cross-chapter distinction here.
  const scene = sceneById(screenplay, "43");
  assert.ok(scene.includes("Chapter One's mandatory Thursday 11 June 2026 market-folder encounter"));
  assert.ok(scene.includes("Both folder-return choices converge on `thursday-devika-intro`"));
  assert.ok(scene.includes("This Thursday 18 June home visit remains gated by `met-devika`"));
  assert.ok(!scene.includes("Wednesday 17 June evening tea-stall recovery"));
  assert.ok(!screenplay.includes("tea stall remains a first-meeting recovery location"));
  assert.ok(scene.includes("The plant-watering sheet from the planting morning is a separate, limited arrangement"));
  assert.ok(scene.includes("not repairs or wider upkeep of the square"));
  assert.ok(scene.includes("general maintenance rota"));
  assert.ok(!scene.includes("The exception concerns a possible future voluntary arrangement, not an existing rota."));
});


test("C2-79 group dialogue remains excluded while no adult neighbour is scheduled at Corner Café", () => {
  const dailyLoop = readFileSync("src/world/daily-loop.ts", "utf8");
  const cafeResidents = dailyLoop.split(/\r?\n/).filter((line) =>
    line.includes("locationId: 'cafe'") && /id: '(ananya|meera|devika)'/.test(line)
  );
  assert.deepEqual(cafeResidents, []);
  const parser = readFileSync("scripts/count-chapter-two-route.mjs", "utf8");
  assert.ok(parser.includes("C2-79's three-neighbour café exchange is unreachable on the current schedule"));
});

test("C2-79 matrix and screenplay agree that the current route is Nikhil-only", () => {
  const screenplay = readFileSync("docs/CHAPTER-2-SCRIPT.md", "utf8");
  const matrix = readFileSync("docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md", "utf8");
  const scene = sceneById(screenplay, "79");
  assert.ok(scene.includes("The current playable route is therefore Candy's café visit with Nikhil"));
  assert.ok(scene.includes("Do not add a one-off presence window or recurring group meeting"));
  assert.ok(matrix.includes("| Sun 28 Jun, morning | C2-79 | Corner Café; Candy and Nikhil. Ananya, Meera and Devika are not scheduled there."));
  assert.ok(matrix.includes("the conditional three-neighbour exchange is excluded from the current route and word count"));
  assert.ok(!matrix.includes("requires a one-off café presence window for the three neighbours"));
});
