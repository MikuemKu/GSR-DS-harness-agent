import { readFile } from 'node:fs/promises';

const fixture = JSON.parse(await readFile('tests/workflow/policy-review-routing.json', 'utf8'));
const orchestrator = await readFile('agents/design-system-orchestrator.md', 'utf8');
const reviewer = await readFile('agents/design-system-policy-reviewer.md', 'utf8');
const auditor = await readFile('agents/figma-system-auditor.md', 'utf8');
if (!fixture.request.includes('border/focus') || !orchestrator.includes('design-system-policy-reviewer') || !reviewer.includes('maintain option') || !reviewer.includes('success criteria') || !auditor.includes('Do not decide policy')) throw new Error('policy routing contract failed');
console.log('PASS policy routing: Orchestrator, Auditor, and Reviewer responsibilities remain separated');
