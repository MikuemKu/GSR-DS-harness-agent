import { readdir, readFile } from 'node:fs/promises';

const read = (path) => readFile(path, 'utf8');

const skillForRequest = (request) => {
  const skills = ['audit-figma-system'];
  if (/(Variable|Collection|Mode|Scope|Description|Code Syntax|raw value|full Variable|Variable 감사|Collection)/i.test(request)) skills.push('figma-variable-audit');
  if (/(cross-file alias|Alias Target|alias 관계|Variable key|ID)/i.test(request)) skills.push('resolve-cross-file-alias');
  if (/(policy|정책|maintain|change option|외부 근거|접근성)/i.test(request)) return ['review-system-policy'];
  if (/(Migration Map|마이그레이션|AS-IS.*TO-BE)/i.test(request)) return ['plan-system-migration'];
  if (/(validate|검증|Editor result|변경 후)/i.test(request)) return ['validate-figma-system'];
  return skills;
};

const variableSkills = skillForRequest('GSR-Color Collection의 Variable, Mode, Scope, Description, Code Syntax를 감사해줘.');
if (JSON.stringify(variableSkills) !== JSON.stringify(['audit-figma-system', 'figma-variable-audit'])) throw new Error(`Variable audit loads unexpected skills: ${variableSkills.join(', ')}`);

const aliasGraph = JSON.parse(await read('fixtures/aliases/alias-graph.json'));
const requiredStatuses = new Set([
  'CONFIRMED_CROSS_FILE_ALIAS',
  'ASSUMED_BY_NAMING_CONVENTION',
  'NAME_MATCH_ONLY',
  'VALUE_MATCH_ONLY',
  'AMBIGUOUS_NAME_MATCH',
  'CONFLICT',
  'UNAVAILABLE_WITH_CURRENT_TOOL',
]);
const actualStatuses = new Set(aliasGraph.edges.map((edge) => edge.relationshipStatus));
for (const status of requiredStatuses) if (!actualStatuses.has(status)) throw new Error(`Alias scenario missing status: ${status}`);
const aliasSkill = await read('skills/resolve-cross-file-alias/SKILL.md');
if (!aliasSkill.includes('must not be the sole basis for deletion, merge, alias reassignment, remote alias detach, or large-scale Migration planning')) throw new Error('Alias assumption write/migration prohibition missing');

const reviewSkill = await read('skills/review-system-policy/SKILL.md');
for (const phrase of ['docs/source-of-truth-policy.md', 'docs/decision-index.json', 'Always include a maintain option', 'Do not promote proposals or historical Decisions to current policy']) {
  if (!reviewSkill.includes(phrase)) throw new Error(`Policy review scenario missing: ${phrase}`);
}

const migrationSkill = await read('skills/plan-system-migration/SKILL.md');
for (const phrase of ['Reject unapproved proposals', 'approved Decision Log entry', 'A Migration Map is not Figma change approval']) {
  if (!migrationSkill.includes(phrase)) throw new Error(`Migration scenario missing: ${phrase}`);
}

const validationSkill = await read('skills/validate-figma-system/SKILL.md');
for (const phrase of ['Re-read the actual approved scope', 'rather than trusting an Editor report', 'Never edit Figma']) {
  if (!validationSkill.includes(phrase)) throw new Error(`Validation scenario missing: ${phrase}`);
}

const agentNames = new Set((await readdir('agents')).filter((name) => name.endsWith('.md')).map((name) => name.replace(/\.md$/, '')));
const figmaToCodeWorkflow = ['figma-implementer', 'token-checker', 'code-design-reviewer', 'qa-reporter'];
const presentFigmaToCodeAgents = figmaToCodeWorkflow.filter((name) => agentNames.has(name));
if (presentFigmaToCodeAgents.length > 0 && presentFigmaToCodeAgents.length !== figmaToCodeWorkflow.length) throw new Error('partial Figma-to-Code workflow is present and may be broken');

console.log(`PASS skill scenarios: variable audit isolates skills, alias statuses covered, policy/plan/validate gates preserved, Figma-to-Code workflow ${presentFigmaToCodeAgents.length ? 'present' : 'UNVERIFIED'}`);
