import { readdir, readFile } from 'node:fs/promises';

const requiredSkills = [
  'implement-figma-react',
  'generate-storybook-tests',
  'check-code-token-compliance',
  'style-dictionary-token-pipeline',
];

const skills = new Set((await readdir('skills', { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => entry.name));
for (const skill of requiredSkills) if (!skills.has(skill)) throw new Error(`missing code workflow skill: ${skill}`);

const orchestrator = await readFile('agents/design-system-orchestrator.md', 'utf8');
for (const phrase of ['Figma-to-React implementation', 'Keep this separate from Design System Mutation', 'never authorizes Figma mutation']) {
  if (!orchestrator.includes(phrase)) throw new Error(`orchestrator lacks code workflow boundary: ${phrase}`);
}

const implement = await readFile('skills/implement-figma-react/SKILL.md', 'utf8');
for (const phrase of ['component, Storybook story, test', '../generate-storybook-tests/SKILL.md', '../check-code-token-compliance/SKILL.md', 'Never mutate Figma']) {
  if (!implement.includes(phrase)) throw new Error(`implement skill missing workflow rule: ${phrase}`);
}

const stories = await readFile('skills/generate-storybook-tests/SKILL.md', 'utf8');
for (const phrase of ['CSF3', 'satisfies Meta<typeof Component>', "tags: ['autodocs']", 'play']) {
  if (!stories.includes(phrase)) throw new Error(`storybook/test skill missing: ${phrase}`);
}

const tokenCheck = await readFile('skills/check-code-token-compliance/SKILL.md', 'utf8');
for (const phrase of ['raw hex/rgb/hsl', 'default Tailwind', 'MISSING_TOKEN', 'Do not call Figma MCP']) {
  if (!tokenCheck.includes(phrase)) throw new Error(`token compliance skill missing: ${phrase}`);
}

const styleDictionary = await readFile('skills/style-dictionary-token-pipeline/SKILL.md', 'utf8');
for (const phrase of ['tokens/*.json', 'build:tokens', 'generated CSS/Dart', 'NOT_IMPLEMENTED']) {
  if (!styleDictionary.includes(phrase)) throw new Error(`Style Dictionary skill missing: ${phrase}`);
}

const agentNames = new Set((await readdir('agents')).filter((name) => name.endsWith('.md')).map((name) => name.replace(/\.md$/, '')));
const importedAgentNames = ['figma-implementer', 'token-checker', 'code-design-reviewer', 'qa-reporter'];
if (importedAgentNames.some((name) => agentNames.has(name))) throw new Error('code workflow was imported as extra agents instead of lightweight skills');

console.log('PASS code workflow: React, Storybook/Test, token compliance, and Style Dictionary guidance stay skill-based and separate from Figma mutation');
