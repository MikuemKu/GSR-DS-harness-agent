import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const expected = new Map([
  ['design-system-orchestrator', 'read-only'],
  ['design-system-policy-reviewer', 'read-only'],
  ['figma-system-auditor', 'read-only'],
  ['migration-planner', 'read-only'],
  ['figma-content-editor', 'approval-required'],
  ['figma-system-editor', 'approval-required'],
  ['figma-system-validator', 'read-only']
]);
const files = (await readdir('agents')).filter((name) => name.endsWith('.md'));
const found = new Map();
for (const file of files) {
  const text = await readFile(join('agents', file), 'utf8');
  const match = text.match(/^---\nname: ([a-z0-9-]+)\nmode: ([a-z-]+)\n(?:[\s\S]*?)---/);
  if (!match) throw new Error(`${file}: invalid frontmatter`);
  if (found.has(match[1])) throw new Error(`${file}: duplicate agent name`);
  found.set(match[1], match[2]);
}
if (found.size !== expected.size || [...expected].some(([name, mode]) => found.get(name) !== mode)) throw new Error('agent set or mode does not match release workflow contract');
const auditor = await readFile(join('agents', 'figma-system-auditor.md'), 'utf8');
for (const phrase of ['## Audit modes', '`capability-pilot`', '`scoped-audit`', '`full-audit`', 'skills/figma-variable-audit/SKILL.md', 'skills/resolve-cross-file-alias/SKILL.md', 'Do not decide policy']) if (!auditor.includes(phrase)) throw new Error(`Auditor lacks safeguard: ${phrase}`);
const variableAudit = await readFile(join('skills', 'figma-variable-audit', 'SKILL.md'), 'utf8');
for (const phrase of ['authoritative Collection list', 'all pagination/cursors are exhausted', '`NOT_READY`']) if (!variableAudit.includes(phrase)) throw new Error(`Variable audit skill lacks safeguard: ${phrase}`);
const orchestrator = await readFile(join('agents', 'design-system-orchestrator.md'), 'utf8');
for (const phrase of ['design-system-policy-reviewer', 'figma-content-editor', 'Classify a request before delegation', 'Keep these approvals distinct', 'prohibit scope expansion', 'skills/record-policy-decision/SKILL.md', 'DECISION_RECORDING']) if (!orchestrator.includes(phrase)) throw new Error(`Orchestrator lacks release safeguard: ${phrase}`);
const reviewer = await readFile(join('agents', 'design-system-policy-reviewer.md'), 'utf8');
for (const phrase of ['Do not call Figma MCP', 'maintain option', 'Decision candidate', 'Decision Index', 'skills/review-system-policy/SKILL.md', 'replaces the deprecated `design-system-architect` role']) if (!reviewer.includes(phrase)) throw new Error(`Reviewer lacks separation safeguard: ${phrase}`);
const contentEditor = await readFile(join('agents', 'figma-content-editor.md'), 'utf8');
for (const phrase of ['Content Authoring Writes', 'confirmed Edit permission', 'Never create, modify, or delete Variables', 'Never detach an Instance, Publish']) if (!contentEditor.includes(phrase)) throw new Error(`Content Editor lacks scope safeguard: ${phrase}`);
console.log(`PASS agents: ${found.size} role specifications and release safeguards`);
