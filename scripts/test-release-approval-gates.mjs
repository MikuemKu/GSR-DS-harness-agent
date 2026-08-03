import { readFile } from 'node:fs/promises';

const fixture = JSON.parse(await readFile('tests/workflow/release-state.json', 'utf8'));
const allowed = new Set(fixture.allowed.map(([from, to]) => `${from}>${to}`));
for (const [from, to] of fixture.blocked) if (allowed.has(`${from}>${to}`)) throw new Error(`blocked transition is allowed: ${from}>${to}`);
if (!fixture.allowed.some(([from, to]) => from === 'TEST_PUBLISH_APPROVED' && to === 'TEST_PUBLISHED')) throw new Error('test publish approval gate missing');
if (!fixture.allowed.some(([from, to]) => from === 'INTEGRATION_VALIDATED' && to === 'APPROVED_FOR_ORG_UPDATE')) throw new Error('rollout approval gate missing');
console.log('PASS release gates: policy, change, publish, Semantic update, and rollout remain separate');
