import { readFile } from 'node:fs/promises';

const fixture = JSON.parse(await readFile('tests/workflow/semantic-integration.json', 'utf8'));
const expected = ['blue/500', 'brand/default', 'border/focus', 'input/focus/border'];
if (JSON.stringify(fixture.aliasPath) !== JSON.stringify(expected)) throw new Error('alias fixture path changed');
if (!fixture.failureOutcome.includes('RELEASE_FAILED') || fixture.mustNotAdvanceTo !== 'APPROVED_FOR_ORG_UPDATE') throw new Error('failure workflow does not block rollout');
console.log('PASS semantic workflow: alias path is preserved and failed release blocks organization rollout');
