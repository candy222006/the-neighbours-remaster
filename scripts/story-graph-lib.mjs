export function inspectStoryGraph(story, options = {}) {
  const ids = Object.keys(story ?? {});
  const known = new Set(ids);
  const entrypoints = [...new Set([...(options.entrypoints ?? []), ...(options.externalEntrypoints ?? [])])];
  const availableFlags = new Set(options.availableFlags ?? []);
  const errors = [];
  const warnings = [];
  const edges = new Map(ids.map(id => [id, []]));
  const terminalScenes = [];

  for (const id of ids) {
    const beat = story[id] ?? {};
    const destinations = [];
    if (beat.next) destinations.push({ target: beat.next, kind: 'next' });
    for (const [index, choice] of (beat.choices ?? []).entries()) {
      if (choice?.next) destinations.push({ target: choice.next, kind: 'choice[' + index + ']' });
      if (choice?.requiresFlag && choice?.requiresNotFlag && choice.requiresFlag === choice.requiresNotFlag) {
        errors.push({ code: 'contradictory-flag-gate', scene: id, detail: choice.requiresFlag });
      }
      if (choice?.requiresFlag && !availableFlags.has(choice.requiresFlag)) {
        errors.push({ code: 'unresolved-required-flag', scene: id, detail: choice.requiresFlag });
      }
    }
    for (const edge of destinations) {
      if (!known.has(edge.target)) {
        errors.push({ code: 'missing-destination', scene: id, detail: edge.kind + ' -> ' + edge.target });
      } else {
        edges.get(id).push(edge.target);
      }
    }
    if (!destinations.length) terminalScenes.push(id);
  }

  for (const root of entrypoints) {
    if (!known.has(root)) errors.push({ code: 'missing-entrypoint', scene: root, detail: 'configured entry point is not in the story object' });
  }

  const reachable = new Set();
  const pending = entrypoints.filter(root => known.has(root));
  while (pending.length) {
    const id = pending.pop();
    if (reachable.has(id)) continue;
    reachable.add(id);
    for (const target of edges.get(id) ?? []) if (!reachable.has(target)) pending.push(target);
  }

  const orphaned = ids.filter(id => !reachable.has(id));
  for (const scene of orphaned) warnings.push({ code: 'orphaned-scene', scene, detail: 'not reachable from configured or source-referenced entry points' });

  return { sceneCount: ids.length, reachableCount: reachable.size, entrypoints, externalEntrypoints: options.externalEntrypoints ?? [], orphaned, terminalScenes, errors, warnings };
}
