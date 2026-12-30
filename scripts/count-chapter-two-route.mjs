#!/usr/bin/env node
/**
 * Reproducible player-facing word-count estimate for Chapter Two.
 * Run from the repository root: node scripts/count-chapter-two-route.mjs
 *
 * This editorial count models all 61 required screenplay entries as attended,
 * assumes all three eligible residents are known/present at C2-01 and C2-12,
 * selects one branch at each of seven major choices, and follows attended
 * callbacks. C2-28 morning and optional C2-41/C2-63 are excluded.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const file = resolve(process.argv[2] ?? "docs/CHAPTER-2-SCRIPT.md");
const source = readFileSync(file, "utf8");
const lines = source.split(/\r?\n/);
const REQUIRED = [
  "15","29","16","17","19","25","23","24","20","62","22","26","36","21",
  "37","28","32","42","43","44","45","46","47","48","49","50","51","52",
  "53","54","55","56","57","58","59","60","61",
  "64","65","66","67","68","69","70","71","72","73","74","75","76","77","78","79","80","81","82","83","84",
  "01","12","14"
];
const wordCount = (value) =>
  (value.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)?/gu) ?? []).length;
const headings = [];
for (let i = 0; i < lines.length; i++) {
  const match = lines[i].match(/^## C2-(\d{2}) —/);
  if (match) headings.push({ id: match[1], index: i });
}
function section(id) {
  const matches = headings.filter((item) => item.id === id);
  if (matches.length !== 1) throw new Error("Expected one C2-" + id + " heading; found " + matches.length + ".");
  const start = matches[0].index;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^## /.test(lines[i])) { end = i; break; }
  }
  return lines.slice(start, end);
}
for (const id of REQUIRED) section(id);

function branchGroup(scene, marker, itemPattern) {
  const markerIndex = scene.findIndex((line) => line.includes(marker));
  if (markerIndex < 0) throw new Error("Missing branch marker: " + marker);
  let start = markerIndex + 1;
  while (start < scene.length && !itemPattern.test(scene[start])) start++;
  if (start >= scene.length) throw new Error("No branches found after: " + marker);
  const starts = [];
  let end = scene.length;
  for (let i = start; i < scene.length; i++) {
    if (itemPattern.test(scene[i])) starts.push(i);
    if (starts.length && scene[i].trim() === "" &&
        scene[i + 1] && !/^\s/.test(scene[i + 1]) &&
        !itemPattern.test(scene[i + 1])) { end = i; break; }
  }
  if (starts.length < 2) throw new Error("Expected multiple branches after: " + marker);
  return {
    start: starts[0],
    end,
    branches: starts.map((position, index) =>
      scene.slice(position, index + 1 < starts.length ? starts[index + 1] : end))
  };
}
function stripBranchLabels(lines) {
  return lines.map((line) => line
    .replace(/^- \*\*[^*]*:\*\*\s*/, "")
    .replace(/^- \*\*[^*]+\*\*:\s*/, "")
    .replace(/^- If [\x60][^\x60]+[\x60]:\s*/, "")
    .replace(/^- [\x60][^\x60]+[\x60]:\s*/, "")
  ).filter(Boolean);
}
function branchIndex(groups, mode) {
  const scores = groups[0].branches.map((_, index) => ({
    index,
    words: groups.reduce((sum, group) => {
      const lines = group.stripLabels ? stripBranchLabels(group.branches[index]) : group.branches[index];
      return sum + wordCount(lines.join("\n"));
    }, 0)
  })).sort((a, b) => a.words - b.words);
  if (mode === "shortest") return scores[0].index;
  if (mode === "longest") return scores.at(-1).index;
  return scores[Math.floor((scores.length - 1) / 2)].index;
}
function replaceBranch(scene, group, index) {
  return [...scene.slice(0, group.start), ...group.branches[index], ...scene.slice(group.end)];
}
function apply(scene, marker, pattern, mode, forcedIndex = null) {
  const group = branchGroup(scene, marker, pattern);
  const index = forcedIndex ?? branchIndex([group], mode);
  return { scene: replaceBranch(scene, group, index), index };
}
function stripAuthorText(id, scene, exclusions) {
  const result = [];
  let inContinuity = false;
  let inFirstMeetingRecovery = false;
  let recoveryContentStarted = false;
  let inHouseholdMemory = false;
  let inOptionalAnanyaCallback = false;
  let optionalAnanyaCallbackContentStarted = false;
  for (const line of scene) {
    if (inOptionalAnanyaCallback) {
      if (line.trim() === "") {
        if (optionalAnanyaCallbackContentStarted) {
          inOptionalAnanyaCallback = false;
          optionalAnanyaCallbackContentStarted = false;
        }
        continue;
      }
      optionalAnanyaCallbackContentStarted = true;
      exclusions.optionalArcCallbackWords += wordCount(line);
      continue;
    }
    if (line.startsWith("**C2-14 Ananya design-arc callback — include only if Candy has met Ananya")) {
      exclusions.optionalArcCallbackBlocks += 1;
      inOptionalAnanyaCallback = true;
      continue;
    }
    if (id === "12" && line.startsWith("When the relevant household-memory flag")) {
      exclusions.householdMemoryCatalogues += 1;
      exclusions.householdMemoryWords += wordCount(line);
      inHouseholdMemory = true;
      continue;
    }
    if (inHouseholdMemory) {
      if (line.trim() === "") inHouseholdMemory = false;
      else exclusions.householdMemoryWords += wordCount(line);
      continue;
    }
    if (/^\*\*C2-\d{2} .*callback — include only if Candy attended C2-\d{2}.*:\*\*$/.test(line)) continue;
    if (/^\*\*Continuity[^:]*:|^\*\*Safe resume and continuity rules:/.test(line)) {
      inContinuity = true;
      continue;
    }
    if (inContinuity) {
      if (/^---\s*$/.test(line)) inContinuity = false;
      continue;
    }
    if (/^\*\*(Provisional window|Location|Cast|Mainline role|Status):/.test(line)) continue;
    if (inFirstMeetingRecovery) {
      if (line.trim() === "") {
        if (recoveryContentStarted) {
          inFirstMeetingRecovery = false;
          recoveryContentStarted = false;
        }
        continue;
      }
      recoveryContentStarted = true;
      exclusions.firstMeetingRecoveryWords += wordCount(line);
      continue;
    }
    if (/first-meeting recovery/i.test(line)) {
      exclusions.firstMeetingRecoveryBlocks += 1;
      exclusions.firstMeetingRecoveryWords += wordCount(line);
      inFirstMeetingRecovery = true;
      const closingBold = line.startsWith("**") ? line.indexOf("**", 2) : -1;
      const inlineRecoveryText = closingBold >= 0 ? line.slice(closingBold + 2).trim() : "";
      recoveryContentStarted = inlineRecoveryText.length > 0 || !line.startsWith("**");
      continue;
    }
    if (/^#{1,4}\s/.test(line)) continue;
    if (line.startsWith("**If an eligible resident led the scene:**")) {
      const text = line.replace("**If an eligible resident led the scene:**", "").trim();
      if (text) result.push(text);
      continue;
    }
    if (line.startsWith("**If two or more eligible residents led the scene:**")) {
      const text = line.replace("**If two or more eligible residents led the scene:**", "").trim();
      if (text) result.push(text);
      continue;
    }
    if (line.startsWith("**If Deepa is present:**")) {
      const text = line.replace("**If Deepa is present:**", "").trim();
      if (text) result.push(text);
      continue;
    }
    if (line.startsWith("**If Candy attended C2-28:**")) {
      const text = line.replace("**If Candy attended C2-28:**", "").trim();
      if (text) result.push(text);
      continue;
    }
    if (line.startsWith("If the flag is absent on an older save")) continue;
    if (line.startsWith("**If an eligible resident was present:**")) {
      const text = line.replace("**If an eligible resident was present:**", "").trim();
      if (text) result.push(text);
      continue;
    }
    if (line.startsWith("**Attendance gate:**")) continue;
    if (line.startsWith("**Author-only fallback:**")) continue;
    if (/^(If (?:Candy|I) missed|If C2-\d{2} was missed|If (?:he|I) missed|If both were missed|If either girl is not known|If no eligible resident is present)/i.test(line)) continue;
    const fullAttendancePrefixes = [
      /^If Candy has met .*?,\s*/,
      /^If I have already met .*?,\s*/,
      /^If I met .*?,\s*/,
      /^If Candy attended C2-\d{2}(?: or C2-\d{2})?,\s*/,
      /^If I attended C2-\d{2},\s*/,
      /^If (?:Ananya|Meera|Devika|Deepa|Kiran) is known(?: to Candy)? and (?:naturally )?present,\s*/,
      /^If at least one eligible resident is present,\s*/,
      /^If an eligible resident is present,\s*/
    ];
    let playerText = line;
    for (const pattern of fullAttendancePrefixes) playerText = playerText.replace(pattern, "");
    playerText = playerText
      .replace(/If (?:Ananya|Meera|Devika|Deepa|Kiran) is both known(?: to me| to Candy)? and present[:,]\s*/g, "")
      .replace(/If (?:Ananya|Meera|Devika|Deepa|Kiran) is (?:also )?present[:,]\s*/g, "")
      .replace(/If (?:Ananya|Meera|Devika|Deepa|Kiran) and (?:Ananya|Meera|Devika|Deepa|Kiran) are both present,\s*/g, "")
      .replace(/If two or more eligible residents are present,\s*/g, "")
      .replace(/If an eligible lead resident is present,\s*/g, "")
      .replace(/If an eligible resident was present,\s*/g, "")
      .replace(/If C2-01 was a resident-led conversation,\s*/g, "")
      .replace(/^\*\*(ANANYA|MEERA|DEVIKA|DEEPA|KIRAN), if present:\*\*\s*/g, "**$1:** ")
      .replace(/These individual observations are omitted for any resident who is absent or not yet known\.?/g, "")
      .replace(/do not stage a pair exchange unless both named speakers are present\.?/gi, "")
      .trim();
    if (playerText !== line) {
      if (playerText) result.push(playerText);
      continue;
    }
    if (line.startsWith("**CHAPTER-CLOSE ACKNOWLEDGEMENT — C2-14**")) continue;
    if (line.startsWith("**Already-known variation:**")) continue;
    if (line.startsWith("- **Ananya leads:**") || line.startsWith("- **Meera leads:**") || line.startsWith("- **Devika leads:**")) continue;
    if (line.startsWith("- **Asked about practical inconvenience:**") || line.startsWith("- **Suggested a temporary trial:**") || line.startsWith("- **Chose to hear the residents' decision:**")) continue;
    if (/^If Candy missed C2-43, do not imply|^Do not include both lines\.?$|^Do not combine the two paths\.?$|^Do not use the callback merely/.test(line)) continue;
    if (id === "26" && line.startsWith("If Candy missed C2-58")) continue;
    if (id === "01" && (
      line.startsWith("The lead is selected only") ||
      line.startsWith("If no eligible resident is present, show the three choice labels") ||
      line.startsWith("If no eligible resident is present, omit")
    )) continue;
    if (id === "12" && (
      line.startsWith("If C2-01 was Candy-only") ||
      line.startsWith("If no eligible resident is present, show the four choice labels") ||
      line.startsWith("If no eligible resident is present, omit")
    )) continue;
    if ((id === "01" || id === "12") && line.startsWith("**If no eligible resident was present:**")) continue;
    if (id === "14" && (
      line.startsWith("If I attended the first conversation but missed the later trial") ||
      line.startsWith("This is a single closing acknowledgement")
    )) continue;
    const playerLine = stripBranchLabels([line])[0] ?? "";
    if (playerLine) result.push(playerLine);
  }
  return result;
}
function removeAttendanceAlternative(scene, startMarker, endMarker, id) {
  const startMatches = scene.map((line, index) => line.includes(startMarker) ? index : -1).filter((index) => index >= 0);
  if (startMatches.length !== 1) {
    throw new Error("C2-" + id + " expected one attendance alternative marker '" + startMarker + "'; found " + startMatches.length + ".");
  }
  const start = startMatches[0];
  const endMatches = scene.map((line, index) => index > start && line.includes(endMarker) ? index : -1).filter((index) => index >= 0);
  if (endMatches.length !== 1) {
    throw new Error("C2-" + id + " expected one attendance alternative boundary '" + endMarker + "'; found " + endMatches.length + ".");
  }
  return [...scene.slice(0, start), ...scene.slice(endMatches[0])];
}
function removeAttendanceLabel(scene, marker, id) {
  const matches = scene.filter((line) => line.includes(marker));
  if (matches.length !== 1) {
    throw new Error("C2-" + id + " expected one attendance label '" + marker + "'; found " + matches.length + ".");
  }
  return scene.filter((line) => !line.includes(marker));
}
function selectFullAttendancePath(scenes) {
  // The count represents one full-attendance playthrough, not every possible
  // attendance variant. Keep group dialogue and remove mutually exclusive
  // single-resident/Candy-only alternatives before counting player-facing text.
  scenes["01"] = removeAttendanceAlternative(
    scenes["01"],
    "**If exactly one eligible resident led the scene:**",
    "**Continuity:**",
    "01"
  );
  const c01PresenceDialogue = scenes["01"].findIndex((line) =>
    line.startsWith("If two or more eligible residents are present, their conversation continues")
  );
  if (c01PresenceDialogue < 0) throw new Error("C2-01 full-attendance group dialogue not found.");
  const c01SingleResidentClause = scenes["01"][c01PresenceDialogue].indexOf(" If exactly one eligible resident is present,");
  if (c01SingleResidentClause < 0) throw new Error("C2-01 pre-choice single-resident alternative not found.");
  scenes["01"][c01PresenceDialogue] = scenes["01"][c01PresenceDialogue].slice(0, c01SingleResidentClause).trim();
  scenes["12"] = removeAttendanceAlternative(
    scenes["12"],
    "**If no eligible resident was present:**",
    "**Continuity:**",
    "12"
  );
  scenes["60"] = removeAttendanceAlternative(
    scenes["60"],
    "**If Deepa is not actually present:**",
    "Isha turns the prints so I can see them without leaning over the table.",
    "60"
  );
  scenes["60"] = removeAttendanceAlternative(
    scenes["60"],
    "**If Deepa is absent:**",
    "Isha puts the three prints side by side again.",
    "60"
  );
  scenes["60"] = removeAttendanceLabel(
    scenes["60"],
    "**Deepa-present path — use only if Deepa is actually present:**",
    "60"
  );
  scenes["66"] = removeAttendanceAlternative(
    scenes["66"],
    "**Exactly one eligible resident present:**",
    "**Continuity and consequence:**",
    "66"
  );
  scenes["66"] = removeAttendanceLabel(
    scenes["66"],
    "**Author-only presence gate:**",
    "66"
  );
  scenes["66"] = removeAttendanceLabel(
    scenes["66"],
    "**Two or more eligible residents present:**",
    "66"
  );
  scenes["71"] = removeAttendanceAlternative(
    scenes["71"],
    "**If exactly one eligible resident is present — use only this single-resident path:**",
    "**Continuity and consequence:**",
    "71"
  );
  scenes["71"] = removeAttendanceLabel(
    scenes["71"],
    "**If at least two eligible residents are present — use the full group path:**",
    "71"
  );

  // C2-79's three-neighbour café exchange is unreachable on the current schedule:
  // Ananya, Meera and Devika have no Corner Café presence in the Sunday-morning window.
  // Keep the Nikhil-only visit as the selected route; do not invent a one-off schedule.
  const c279GroupStart = scenes["79"].findIndex((line) =>
    line.startsWith("I have only just opened the menu when Ananya comes in.")
  );
  const c279GroupEnd = scenes["79"].findIndex((line, index) =>
    index > c279GroupStart && line.startsWith("I remain at the table for a few minutes.")
  );
  if (c279GroupStart < 0 || c279GroupEnd <= c279GroupStart) {
    throw new Error("C2-79 scheduled-neighbour exchange boundaries not found.");
  }
  scenes.__c279UnscheduledGroupWords = wordCount(
    scenes["79"].slice(c279GroupStart, c279GroupEnd).join("\n")
  );
  scenes["79"] = [
    ...scenes["79"].slice(0, c279GroupStart),
    ...scenes["79"].slice(c279GroupEnd)
  ];
  return scenes;
}

function countRoute(mode) {
  const scenes = Object.fromEntries(REQUIRED.map((id) => [id, section(id)]));
  const afternoon = scenes["28"].findIndex((line) => line.includes("### Afternoon segment"));
  if (afternoon < 0) throw new Error("C2-28 afternoon segment not found.");
  scenes["28"] = scenes["28"].slice(afternoon);
  selectFullAttendancePath(scenes);

  // The full-attendance route uses Isha's present version. The self-contained
  // Candy-only fallback remains available when she is unknown or absent.
  const c222Fallback = scenes["22"].findIndex((line) => line.startsWith("**CANDY-ONLY FALLBACK"));
  if (c222Fallback < 0) throw new Error("C2-22 Candy-only fallback not found.");
  const c222FallbackWords = wordCount(scenes["22"].slice(c222Fallback).join("\n"));
  scenes["22"] = scenes["22"].slice(0, c222Fallback);

  // C2-01's choice and its later C2-12 carry-forward are one matched decision.
  const c01Choice = branchGroup(scenes["01"], "MAJOR PLAYER CHOICE — C2-01", /^\d+\. \*\*/);
  const c01Carry = {
    ...branchGroup(
      scenes["12"],
      "C2-01 choice callback — include only the matching resident-led outcome:",
      /^- \*\*/
    ),
    stripLabels: true
  };
  const c201Index = branchIndex([c01Choice, c01Carry], mode);
  scenes["12"] = replaceBranch(scenes["12"], c01Carry, c201Index);
  scenes["01"] = replaceBranch(scenes["01"], c01Choice, c201Index);

  // All three residents are assumed known and present, so Ananya is the lead.
  scenes["01"] = apply(
    scenes["01"],
    "Lead-resident dialogue — use only the first eligible resident in the established priority order:",
    /^- \*\*/,
    mode,
    0
  ).scene;

  // C2-12's choice, local outcome and C2-14 reflection are a single four-way path.
  const c12Choice = branchGroup(scenes["12"], "MAJOR PLAYER CHOICE — C2-12", /^\d+\. \*\*/);
  const c12Outcome = {
    ...branchGroup(
      scenes["12"],
      "The selected response does not become a binding decision",
      /^- \*\*/
    ),
    stripLabels: true
  };
  const closeIndex = scenes["14"].findIndex((line) => line.startsWith("I think about the square."));
  if (closeIndex < 0) throw new Error("C2-14 C2-12 reflection not found.");
  const closeLine = scenes["14"][closeIndex];
  const closeClauses = [
    "If I kept the clear path as the first priority,",
    "If I prioritised the shaded sitting place,",
    "If I asked to compare both layouts on different days,",
    "If I stayed out of the decision,"
  ];
  const closeStarts = closeClauses.map((clause) => closeLine.indexOf(clause));
  const candyOnly = closeLine.indexOf("If I completed C2-12 as a Candy-only");
  if (closeStarts.some((position) => position < 0) || candyOnly < 0) {
    throw new Error("C2-14 reflection no longer matches the C2-12 route contract.");
  }
  const c12Close = {
    branches: closeStarts.map((position, index) => [
      closeLine.slice(position, closeStarts[index + 1] ?? candyOnly)
    ])
  };
  const c212Index = branchIndex([c12Choice, c12Outcome, c12Close], mode);
  // Replace later blocks first so earlier line positions remain valid.
  scenes["12"] = replaceBranch(scenes["12"], c12Outcome, c212Index);
  scenes["12"] = replaceBranch(scenes["12"], c12Choice, c212Index);
  scenes["12"] = apply(
    scenes["12"],
    "Lead-resident dialogue — use only the first eligible resident in the established priority order:",
    /^- \*\*/,
    mode,
    0
  ).scene;
  // The optional C2-04 plant-cutting memory is not part of this required route.
  scenes["12"] = scenes["12"].filter((line) => !line.startsWith("- Ajji's offer"));
  scenes["14"][closeIndex] = closeLine.slice(0, closeStarts[0]) + c12Close.branches[c212Index][0];

  // C2-28's choice, local outcome and C2-14 callback are one matched path.
  const c28Choice = branchGroup(scenes["28"], "CHOICE — What should the residents try next?", /^- \*\*/);
  const c28Outcome = {
    ...branchGroup(
      scenes["28"],
      "Conditional outcome — use only the paragraph matching",
      /^- \*\*/
    ),
    stripLabels: true
  };
  const c28Close = {
    ...branchGroup(
      scenes["14"],
      "C2-28 outcome callback — use exactly one path if Candy attended the Sunday review; otherwise omit this block:",
      /^- \*\*/
    ),
    stripLabels: true
  };
  const c266Outcome = {
    ...branchGroup(scenes["66"], "C2-28 outcome — use exactly one path:", /^- \*\*/),
    stripLabels: true
  };
  const c271Outcome = {
    ...branchGroup(scenes["71"], "If Candy attended C2-28 — use exactly one matching outcome:", /^- \*\*/),
    stripLabels: true
  };
  const c228Index = branchIndex([c28Choice, c28Outcome, c28Close, c266Outcome, c271Outcome], mode);
  scenes["28"] = replaceBranch(scenes["28"], c28Outcome, c228Index);
  scenes["28"] = replaceBranch(scenes["28"], c28Choice, c228Index);
  scenes["14"] = replaceBranch(scenes["14"], c28Close, c228Index);
  scenes["66"] = replaceBranch(scenes["66"], c266Outcome, c228Index);
  scenes["71"] = replaceBranch(scenes["71"], c271Outcome, c228Index);

  // C2-43's wording choice is paired with its later C2-22 notice callback.
  const c43Choice = branchGroup(scenes["43"], "CHOICE — What should the draft make clear first?", /^- \*\*/);
  const c43Callback = {
    ...branchGroup(
      scenes["22"],
      "C2-43 wording callback — use exactly one path if Candy attended C2-43; otherwise omit this block:",
      /^- \*\*/
    ),
    stripLabels: true
  };
  const c243Index = branchIndex([c43Choice, c43Callback], mode);
  scenes["43"] = replaceBranch(scenes["43"], c43Choice, c243Index);
  scenes["22"] = replaceBranch(scenes["22"], c43Callback, c243Index);

  // C2-47's consent choice is paired with the later C2-14 memory.
  const c47Choice = branchGroup(scenes["47"], "CHOICE — What should she do with the third print?", /^- \*\*/);
  const c47Callback = {
    ...branchGroup(
      scenes["14"],
      "C2-47 outcome callback — use exactly one path if Candy attended C2-47; otherwise omit this block:",
      /^- \*\*/
    ),
    stripLabels: true
  };
  const c247Index = branchIndex([c47Choice, c47Callback], mode);
  scenes["47"] = replaceBranch(scenes["47"], c47Choice, c247Index);
  scenes["14"] = replaceBranch(scenes["14"], c47Callback, c247Index);

  // C2-58's invitation choice and C2-26's later callback are one matched path.
  const c58Choice = branchGroup(scenes["58"], "CHOICE — What do you suggest he changes?", /^- \*\*/);
  const c58Callback = {
    ...branchGroup(scenes["26"], "C2-58 callback — display exactly one line", /^- /),
    stripLabels: true
  };
  const c258Index = branchIndex([c58Choice, c58Callback], mode);
  scenes["58"] = replaceBranch(scenes["58"], c58Choice, c258Index);
  scenes["26"] = replaceBranch(scenes["26"], c58Callback, c258Index);

  // C2-60 is the seventh independent major choice.
  const c260 = apply(scenes["60"], "CHOICE — How do you look at the three versions?", /^- \*\*/, mode);
  scenes["60"] = c260.scene;
  const c260Index = c260.index;

  // These are attended-scene callbacks, not additional choices.
  for (const [id, marker] of [
    ["21", "C2-44 callback — use exactly one path"],
    ["37", "C2-48 callback — use exactly one path"],
    ["47", "Consent-method callback — use exactly one path"],
    ["47", "Isha design-thinking callback — use exactly one path"],
    ["60", "C2-22 knowledge callback — use exactly one path"]
  ]) scenes[id] = apply(scenes[id], marker, /^- \*\*/, mode, 0).scene;

  // C2-57 carries exactly one recorded new-game motivation callback when present.
  const c57Group = {
    ...branchGroup(scenes["57"], "PROLOGUE CONTINUITY — USE ONLY THE RECORDED MOTIVATION", /^- /),
    stripLabels: true
  };
  const c57Index = branchIndex([c57Group], mode);
  scenes["57"] = replaceBranch(scenes["57"], c57Group, c57Index);

  const authorMarkers = [
    "Conditional outcome — use only the paragraph matching",
    "C2-28 outcome — use exactly one path:",
    "Consent-method callback — use exactly one path",
    "Isha design-thinking callback — use exactly one path",
    "C2-22 knowledge callback — use exactly one path",
    "C2-28 outcome callback — use exactly one path if Candy attended the Sunday review; otherwise omit this block:",
    "C2-01 choice callback — include only the matching resident-led outcome:",
    "Lead-resident dialogue — use only the first eligible resident in the established priority order:",
    "C2-43 wording callback — use exactly one path if Candy attended C2-43; otherwise omit this block:",
    "Isha-present route — use only if Candy has met Isha and she is actually present at the noticeboard:",
    "C2-44 callback — use exactly one path",
    "C2-47 outcome callback — use exactly one path if Candy attended C2-47; otherwise omit this block:",
    "C2-48 callback — use exactly one path",
    "C2-58 callback — display exactly one line",
    "C2-46 client-room callback — include only if Candy attended C2-46; otherwise omit the following paragraph:",
    "PROLOGUE CONTINUITY — USE ONLY THE RECORDED MOTIVATION"
  ];
  let total = 0;
  const perScene = [];
  const exclusions = {
    firstMeetingRecoveryBlocks: 0,
    firstMeetingRecoveryWords: 0,
    householdMemoryCatalogues: 0,
    householdMemoryWords: 0,
    c222PresenceFallbackBlocks: 1,
    c222PresenceFallbackWords: c222FallbackWords,
    c279UnscheduledGroupBlocks: 1,
    c279UnscheduledGroupWords: scenes.__c279UnscheduledGroupWords,
    optionalArcCallbackBlocks: 0,
    optionalArcCallbackWords: 0
  };
  for (const id of REQUIRED) {
    const cleaned = stripAuthorText(id, scenes[id], exclusions).filter((line) =>
      !authorMarkers.some((marker) => line.includes(marker)) &&
      !line.startsWith("If Candy's opening motivation flag is present")
    );
    const words = wordCount(cleaned.join("\n"));
    total += words;
    perScene.push({ id: "C2-" + id, words });
  }
  return {
    words: total,
    perScene,
    exclusions,
    selected: {
      c201: c201Index,
      c212: c212Index,
      c228: c228Index,
      c243: c243Index,
      c247: c247Index,
      c258: c258Index,
      c260: c260Index,
      c257Prologue: c57Index,
      leadResident: "Ananya"
    }
  };
}
const results = [];
results.push({
  ishaSpokeAtC222: true,
  shortest: countRoute("shortest"),
  representative: countRoute("representative"),
  longest: countRoute("longest")
});
console.log(JSON.stringify({
  file,
  requiredEntries: REQUIRED.length,
  majorChoiceCount: 7,
  excludedOptionalSections: ["C2-04", "C2-13", "C2-41", "C2-63", "C2-28 morning"],
  assumptions: [
    "All 61 required screenplay entries attended; C2-28 afternoon only. This is a maximum full-attendance model: all named eligible speakers in the C2-66 and C2-71 group paths are assumed known and naturally present. The C2-79 Ananya/Meera/Devika exchange is excluded because none are scheduled at Corner Café on Sunday morning; the Nikhil-only visit is selected. C2-01 group path, C2-12 resident-present path, C2-60 Deepa-present path, C2-66 two-or-more-resident path and C2-71 group path are selected; their mutually exclusive single-resident/Candy-only alternatives are excluded.",
    "All three eligible residents are known/present at C2-01 and C2-12, so Ananya is the lead in both scenes under the priority rule.",
    "One branch selected at each of seven major choices; C2-01/C2-12, C2-28/C2-14, C2-43/C2-22, C2-47/C2-14 and C2-58/C2-26 callbacks are jointly optimised and matched.",
    "Representative uses the lower median-length branch within each matched choice group; it is not a typical-playthrough estimate.",
    "The C2-12 household-memory callback catalogue and the C2-22 Candy-only presence fallback are excluded from the full-attendance route; C2-04/C2-13 optional material is not counted.",
    "C2-57 includes exactly one recorded prologue-motivation dialogue callback when that flag exists; if absent, the line is omitted.",
    "C2-80 is counted only on the full-attendance route where c2-kiran-repair-complete, C2-44, C2-20 or C2-21 has completed; if none of those prerequisites is present, C2-80 and its C2-14 callback are omitted.",
    "First-meeting recovery alternatives are excluded because this selected route assumes the relevant acquaintance flags were established in Chapter One or earlier required Chapter Two introduction scenes. C2-83 is included only because C2-61 and its photo-essay completion are already present in this all-entries-attended route.",
    "Author/continuity notes, first-meeting recovery alternatives, optional C2-04/C2-13/C2-41/C2-63, C2-28 morning and missed-scene paths are excluded."
  ],
  results
}, null, 2));
