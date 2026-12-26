import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const WORD_PATTERN = /[\\p{L}\\p{N}]+(?:['’][\\p{L}\\p{N}]+)*/gu;

function propertyName(name) {
  if (ts.isIdentifier(name) || ts.isStringLiteralLike(name)) return name.text;
  return undefined;
}

function stringValue(node) {
  return ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)
    ? node.text
    : undefined;
}

function countWords(value) {
  return [...value.matchAll(WORD_PATTERN)].length;
}

export function auditChapterOne(source) {
  const file = ts.createSourceFile('chapter-1.ts', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  let storyObject;

  function findStory(node) {
    if (ts.isVariableDeclaration(node) && propertyName(node.name) === 'chapterOneStory') {
      if (node.initializer && ts.isObjectLiteralExpression(node.initializer)) storyObject = node.initializer;
    }
    if (!storyObject) ts.forEachChild(node, findStory);
  }
  findStory(file);
  if (!storyObject) throw new Error('Could not find chapterOneStory object literal in src/story/chapter-1.ts');

  const beats = new Map();
  for (const property of storyObject.properties) {
    if (!ts.isPropertyAssignment(property) || !ts.isObjectLiteralExpression(property.initializer)) continue;
    const id = propertyName(property.name);
    if (!id) continue;

    let textWords = 0;
    let choiceLabelWords = 0;
    const rawEdges = [];

    function inspect(node) {
      if (ts.isPropertyAssignment(node)) {
        const key = propertyName(node.name);
        const value = stringValue(node.initializer);
        if (key === 'text' && value !== undefined) textWords += countWords(value);
        if (key === 'label' && value !== undefined) choiceLabelWords += countWords(value);
        if (key === 'next' && value !== undefined) rawEdges.push(value);
      }
      ts.forEachChild(node, inspect);
    }
    inspect(property.initializer);

    beats.set(id, {
      id,
      textWords,
      choiceLabelWords,
      edges: [...new Set(rawEdges)]
    });
  }

  const missingEdges = [];
  for (const beat of beats.values()) {
    beat.edges = beat.edges.filter(target => {
      if (beats.has(target)) return true;
      missingEdges.push({ from: beat.id, to: target });
      return false;
    });
  }

  const reachable = new Set();
  const pending = ['arrival'];
  while (pending.length) {
    const id = pending.pop();
    if (reachable.has(id) || !beats.has(id)) continue;
    reachable.add(id);
    pending.push(...beats.get(id).edges);
  }

  const memo = new Map();
  const active = new Set();
  function routeStats(id) {
    if (memo.has(id)) return memo.get(id);
    if (active.has(id)) throw new Error(`Cycle detected in Chapter One story graph at ${id}`);
    active.add(id);
    const beat = beats.get(id);
    const children = beat.edges.map(routeStats);
    active.delete(id);

    const ownText = beat.textWords;
    const ownWithLabels = beat.textWords + beat.choiceLabelWords;
    const combine = (key, own) => {
      if (!children.length) return { min: own, max: own, minPath: [id], maxPath: [id] };
      const shortest = children.reduce((a, b) => a[key].min <= b[key].min ? a : b);
      const longest = children.reduce((a, b) => a[key].max >= b[key].max ? a : b);
      return {
        min: own + shortest[key].min,
        max: own + longest[key].max,
        minPath: [id, ...shortest[key].minPath],
        maxPath: [id, ...longest[key].maxPath]
      };
    };
    const result = {
      text: combine('text', ownText),
      withChoiceLabels: combine('withChoiceLabels', ownWithLabels)
    };
    memo.set(id, result);
    return result;
  }

  const routes = routeStats('arrival');
  const allBeatTextWords = [...beats.values()].reduce((sum, beat) => sum + beat.textWords, 0);
  const allChoiceLabelWords = [...beats.values()].reduce((sum, beat) => sum + beat.choiceLabelWords, 0);

  return {
    beatCount: beats.size,
    reachableBeatCount: reachable.size,
    unreachableBeatIds: [...beats.keys()].filter(id => !reachable.has(id)),
    missingEdges,
    allBeatTextWords,
    allChoiceLabelWords,
    allBeatTextAndChoiceLabelWords: allBeatTextWords + allChoiceLabelWords,
    shortestDeclaredRouteTextWords: routes.text.min,
    longestDeclaredRouteTextWords: routes.text.max,
    shortestDeclaredRouteWithChoiceLabelsWords: routes.withChoiceLabels.min,
    longestDeclaredRouteWithChoiceLabelsWords: routes.withChoiceLabels.max,
    longestDeclaredRouteBeatIds: routes.text.maxPath,
    readingMinutesAt150Wpm: Math.round(routes.text.max / 150)
  };
}

if (process.argv[1] && process.argv[1].endsWith('audit-chapter-one.mjs')) {
  const source = await readFile(new URL('../src/story/chapter-1.ts', import.meta.url), 'utf8');
  const result = auditChapterOne(source);
  console.log(JSON.stringify(result, null, 2));
}
