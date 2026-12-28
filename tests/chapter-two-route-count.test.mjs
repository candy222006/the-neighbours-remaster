import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("Chapter Two route counter covers the required route and seven major choices", () => {
  const result = spawnSync(
    process.execPath,
    ["scripts/count-chapter-two-route.mjs"],
    { encoding: "utf8" }
  );
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const report = JSON.parse(result.stdout);
  assert.equal(report.requiredEntries, 40);
  assert.equal(report.majorChoiceCount, 7);
  assert.deepEqual(report.excludedOptionalSections, ["C2-04", "C2-13", "C2-41", "C2-63", "C2-28 morning"]);
  assert.equal(report.results.length, 1);
  console.log("Chapter Two full-attendance route counts:", report.results.map((state) => ({
    ishaSpokeAtC222: state.ishaSpokeAtC222,
    shortest: state.shortest.words,
    representative: state.representative.words,
    longest: state.longest.words
  })));
  for (const state of report.results) {
    for (const key of ["shortest", "representative", "longest"]) {
      assert.equal(state[key].perScene.length, 40);
      assert.ok(state[key].words > 40000);
    }
    for (const [key, count] of [["c201", 3], ["c212", 4], ["c228", 4], ["c243", 4], ["c247", 4], ["c258", 4], ["c260", 4]]) {
      assert.ok(Number.isInteger(state.shortest.selected[key]), key + " must have a selected branch index");
      assert.ok(state.shortest.selected[key] >= 0 && state.shortest.selected[key] < count, key + " branch index is out of range");
    }
    assert.equal(state.shortest.selected.leadResident, "Ananya");
    assert.ok(state.longest.words >= state.representative.words);
    assert.ok(state.representative.words >= state.shortest.words);
  }
});
