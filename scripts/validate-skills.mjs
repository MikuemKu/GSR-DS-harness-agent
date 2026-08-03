import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const expected = new Set([
  'audit-figma-system',
  'figma-variable-audit',
  'resolve-cross-file-alias',
  'review-system-policy',
  'plan-system-migration',
  'apply-figma-migration',
  'validate-figma-system',
  'author-figma-content',
  'record-policy-decision',
  'implement-figma-react',
  'generate-storybook-tests',
  'check-code-token-compliance',
  'style-dictionary-token-pipeline',
]);
const directories = await readdir('skills', { withFileTypes: true });
const found = new Set();
for (const entry of directories.filter((item) => item.isDirectory())) {
  const text = await readFile(join('skills', entry.name, 'SKILL.md'), 'utf8');
  const match = text.match(/^---\nname: ([a-z0-9-]+)\ndescription: (.+)\n---/);
  if (!match || !match[2].trim() || match[1] !== entry.name) throw new Error(`${entry.name}: invalid skill frontmatter`);
  found.add(match[1]);
  for (const relativePath of [...text.matchAll(/`((?:\.\.\/|references\/|docs\/)[^`]+\.md)`/g)].map((item) => item[1])) {
    const normalized = relativePath.startsWith('docs/')
      ? relativePath
      : join('skills', entry.name, relativePath);
    await readFile(normalized, 'utf8');
  }
}
if (found.size !== expected.size || [...expected].some((name) => !found.has(name))) throw new Error('skill set does not match approved workflow skills');
const agentReferences = new Map([
  ['agents/figma-system-auditor.md', ['skills/audit-figma-system/SKILL.md', 'skills/figma-variable-audit/SKILL.md', 'skills/resolve-cross-file-alias/SKILL.md']],
  ['agents/design-system-policy-reviewer.md', ['skills/review-system-policy/SKILL.md']],
  ['agents/migration-planner.md', ['skills/plan-system-migration/SKILL.md']],
  ['agents/figma-system-validator.md', ['skills/validate-figma-system/SKILL.md', 'skills/resolve-cross-file-alias/SKILL.md']],
  ['agents/design-system-orchestrator.md', ['skills/implement-figma-react/SKILL.md', 'skills/generate-storybook-tests/SKILL.md', 'skills/check-code-token-compliance/SKILL.md', 'skills/style-dictionary-token-pipeline/SKILL.md']],
]);
for (const [agentPath, skillPaths] of agentReferences) {
  const agent = await readFile(agentPath, 'utf8');
  for (const skillPath of skillPaths) {
    if (!agent.includes(skillPath)) throw new Error(`${agentPath} does not reference ${skillPath}`);
    await readFile(skillPath, 'utf8');
  }
}
console.log(`PASS skills: ${found.size} valid workflow skill frontmatters`);
