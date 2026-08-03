import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const names = await readdir('schemas');
for (const name of names.filter((item) => item.endsWith('.json'))) {
  const schema = JSON.parse(await readFile(join('schemas', name), 'utf8'));
  if (schema.type !== 'object' || !Array.isArray(schema.required) || !schema.properties) throw new Error(`${name}: not an MVP object schema`);
}
for (const path of ['fixtures/variables/variable-inventory.json', 'fixtures/aliases/alias-graph.json', 'fixtures/policy-decisions/decision-index.json', 'tests/workflow/policy-history.json', 'docs/decision-index.json', 'config/harness.config.json', 'config/tool-allowlists.json', 'config/plugin-readonly-audit.json']) JSON.parse(await readFile(path, 'utf8'));
console.log(`PASS schemas: ${names.filter((item) => item.endsWith('.json')).length} JSON Schemas and fixture JSON parsed`);
