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
    assert.ok(Number.isInteger(state.shortest.selected.c228));
    assert.ok(state.shortest.selected.c228 >= 0 && state.shortest.selected.c228 < 4);
    assert.ok(Number.isInteger(state.shortest.selected.c243));
    assert.ok(state.shortest.selected.c243 >= 0 && state.shortest.selected.c243 < 4);
    assert.ok(Number.isInteger(state.shortest.selected.c247));
    assert.ok(state.shortest.selected.c247 >= 0 && state.shortest.selected.c247 < 4);
    assert.ok(state.longest.words >= state.representative.words);
    assert.ok(state.representative.words >= state.shortest.words);
  }
});
