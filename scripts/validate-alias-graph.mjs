import { readFile } from 'node:fs/promises';

const graph = JSON.parse(await readFile('fixtures/aliases/alias-graph.json', 'utf8'));
const inventory = JSON.parse(await readFile('fixtures/variables/variable-inventory.json', 'utf8'));
const ids = new Set(graph.nodes.map((node) => node.id));
for (const edge of graph.edges) if (!ids.has(edge.from) || !ids.has(edge.to)) throw new Error(`broken alias edge ${edge.from} -> ${edge.to}`);
const byPath = new Map(graph.nodes.map((node) => [node.path, node]));
const allowedStatuses = new Set([
  'CONFIRMED_CROSS_FILE_ALIAS',
  'ASSUMED_BY_NAMING_CONVENTION',
  'NAME_MATCH_ONLY',
  'VALUE_MATCH_ONLY',
  'AMBIGUOUS_NAME_MATCH',
  'CONFLICT',
  'UNAVAILABLE_WITH_CURRENT_TOOL',
]);
const seenStatuses = new Set();
for (const edge of graph.edges) {
  if (edge.relationshipStatus && !allowedStatuses.has(edge.relationshipStatus)) throw new Error(`invalid alias relationship status ${edge.relationshipStatus}`);
  seenStatuses.add(edge.relationshipStatus);
  const evidence = edge.evidence ?? {};
  if (edge.relationshipStatus === 'CONFIRMED_CROSS_FILE_ALIAS' && evidence.aliasTargetIdOrKeyConfirmed !== true) throw new Error('confirmed cross-file alias requires ID or key evidence');
  if (edge.relationshipStatus === 'ASSUMED_BY_NAMING_CONVENTION') {
    const checks = [
      'aliasTargetFullPathMatches',
      'typeMatches',
      'modeResolvedValuesMatch',
      'uniqueGlobalNameInScope',
      'sourceExposesAliasTargetName',
    ];
    for (const check of checks) if (evidence[check] !== true) throw new Error(`naming assumption missing evidence: ${check}`);
    if (evidence.aliasTargetIdOrKeyConfirmed === true) throw new Error('naming assumption must not claim cross-file key confirmation');
  }
  if (edge.relationshipStatus === 'NAME_MATCH_ONLY' && evidence.aliasTargetIdOrKeyConfirmed === true) throw new Error('name-only match must not claim ID or key evidence');
  if (edge.relationshipStatus === 'VALUE_MATCH_ONLY' && (evidence.sourceExposesAliasTargetName === true || evidence.aliasTargetFullPathMatches === true)) {
    throw new Error('value-only match must not claim alias target path evidence');
  }
  if (edge.relationshipStatus === 'AMBIGUOUS_NAME_MATCH' && evidence.uniqueGlobalNameInScope !== false) throw new Error('ambiguous name match requires non-unique target evidence');
  if (edge.relationshipStatus === 'CONFLICT' && evidence.modeResolvedValuesMatch !== false && evidence.typeMatches !== false) throw new Error('conflict requires type or mode-value mismatch');
  if (edge.relationshipStatus === 'UNAVAILABLE_WITH_CURRENT_TOOL' && evidence.toolExposesRequiredAliasFields !== false) throw new Error('unavailable status requires missing tool fields');
}
for (const status of allowedStatuses) if (!seenStatuses.has(status)) throw new Error(`missing alias status fixture: ${status}`);
const chain = ['input/focus/border', 'border/focus', 'brand/default', 'blue/500'];
for (let index = 0; index < chain.length - 1; index += 1) {
  const from = byPath.get(chain[index]).id;
  const to = byPath.get(chain[index + 1]).id;
  if (!graph.edges.some((edge) => edge.from === from && edge.to === to)) throw new Error(`missing required alias link ${chain[index]} -> ${chain[index + 1]}`);
}
const input = inventory.variables.find((item) => item.path === 'input/focus/border');
const checkbox = inventory.variables.find((item) => item.path === 'checkbox/checked/bg');
if (input.resolvedValue !== checkbox.resolvedValue || input.path === checkbox.path) throw new Error('role/value fixture is invalid');
console.log('PASS aliases: required chain exists; naming fallback and value-only statuses stay distinct');
