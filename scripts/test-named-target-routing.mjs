import { readFile } from 'node:fs/promises';

const targetConfig = JSON.parse(await readFile('config/figma-targets.json', 'utf8'));
const fixture = JSON.parse(await readFile('tests/workflow/named-target-routing.json', 'utf8'));
const orchestrator = await readFile('agents/design-system-orchestrator.md', 'utf8');
const editor = await readFile('agents/figma-system-editor.md', 'utf8');
const target = targetConfig.targets[fixture.expectedTarget];
if (!target || !target.url.includes(`/design/${target.fileKey}/`) || !target.rootNodeId || target.writeUse !== 'never-authoritative') throw new Error('named read target is invalid');
for (const phrase of ['config/figma-targets.json', 'reusable read context only', 'current exact Figma `/design/` URL with `node-id`']) if (!orchestrator.includes(phrase)) throw new Error(`orchestrator missing target-routing safeguard: ${phrase}`);
if (!editor.includes('Do not use `config/figma-targets.json` as an edit target')) throw new Error('editor may use remembered target for edits');
console.log('PASS named targets: remembered link is read-only context and edits require a direct current URL');
