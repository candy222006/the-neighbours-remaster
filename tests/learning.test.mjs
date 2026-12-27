import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/learning.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const learning = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('learning catalogue has distinct courses with useful lesson content', () => {
  assert.ok(learning.LEARNING_COURSES.length >= 2);
  const lessonIds = learning.LEARNING_COURSES.flatMap(course => course.lessons.map(lesson => lesson.id));
  assert.equal(new Set(lessonIds).size, lessonIds.length);
  assert.ok(learning.LEARNING_COURSES.every(course => course.lessons.length >= 2));
  assert.ok(learning.LEARNING_COURSES.every(course => course.lessons.every(lesson => lesson.content.join(' ').length > 200)));
});

test('lesson lookups are safe and return the owning course', () => {
  const found = learning.getLearningLesson('spot-suspicious-messages');
  assert.equal(found.course.id, 'digital-confidence');
  assert.equal(found.lesson.questions.length, 2);
  assert.equal(learning.getLearningLesson('missing-lesson'), undefined);
  assert.equal(learning.getLearningCourse('missing-course'), undefined);
});

test('quiz requires every answer to be correct and explains each result', () => {
  const lesson = learning.getLearningLesson('strong-passphrases').lesson;
  const correct = lesson.questions.map(question => question.answerIndex);
  const passed = learning.evaluateLearningQuiz(lesson.id, correct);
  assert.equal(passed.passed, true);
  assert.equal(passed.correct, 2);
  assert.ok(passed.feedback.every(item => item.explanation.length > 20));
  const failed = learning.evaluateLearningQuiz(lesson.id, [correct[0], 99]);
  assert.equal(failed.passed, false);
  assert.equal(failed.correct, 1);
});

test('course progress is derived from unique lesson completion ids', () => {
  const progress = learning.getLearningCourseProgress('digital-confidence', ['strong-passphrases', 'strong-passphrases']);
  assert.deepEqual(progress, { completed: 1, total: 3, percentage: 33, finished: false });
  assert.equal(learning.getLearningCourseProgress('missing-course', []), undefined);
  assert.equal(learning.getLearningCourseProgress('photography-foundations', ['exposure-basics', 'frame-composition']).finished, true);
});
