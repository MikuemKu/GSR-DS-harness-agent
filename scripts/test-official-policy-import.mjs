import { readFile } from 'node:fs/promises';

const policy = await readFile('docs/design-system-principles.md', 'utf8');
const source = await readFile('docs/source-of-truth-policy.md', 'utf8');
const index = JSON.parse(await readFile('docs/decision-index.json', 'utf8'));
const record = await readFile('docs/decisions/DS-DEC-001-official-design-system-policy.md', 'utf8');
const reviewer = await readFile('agents/design-system-policy-reviewer.md', 'utf8');
const reviewSkill = await readFile('skills/review-system-policy/SKILL.md', 'utf8');

const requiredPolicyPhrases = [
  'Status: approved current policy.',
  'Decision: `DS-DEC-001`',
  'Global Design System is a separate Figma Library',
  'Edge Semantic is the Product Semantic Design System',
  'Semantic Starter Template is a Product Semantic sample',
  'Raw Value is owned only by Global Foundation',
  'Component Semantic exists only for independently evidenced policy or change contract',
  'Do not pre-create states that do not actually exist',
  'Product Semantic and Component Semantic live in the same Collection',
  'Do not use a `form` namespace',
  'Use `dropdown`, not `select`',
  'Do not treat `selected`, `focus`, `active`, `checked`, and `on` as interchangeable',
  'Do not connect Component Semantic to Component Semantic',
  'Button Icon must not reference `text/inverse`',
  'Pressed currently has one policy',
  'Global Component must not directly own product-specific meaning',
  'tag/palette-1/fg',
  'Cross-file Variable Alias requires Remote Variable ID or explicit reference evidence',
  'Requires context judgment',
];
for (const phrase of requiredPolicyPhrases) {
  if (!policy.includes(phrase)) throw new Error(`official policy missing: ${phrase}`);
}

if (!source.includes('Policy/implementation mismatch')) throw new Error('source-of-truth policy lacks mismatch rule');
const entry = index.decisions.find((item) => item.decisionId === 'DS-DEC-001');
if (!entry || entry.recordPath !== 'docs/decisions/DS-DEC-001-official-design-system-policy.md' || entry.status !== 'APPROVED') throw new Error('DS-DEC-001 index entry is invalid');
if (!record.includes('"migrationRequired": false') || !record.includes('No Figma migration is approved by this Decision')) throw new Error('Decision record must not approve migration');

for (const text of [reviewer, reviewSkill]) {
  if (!text.includes('design-system-principles') && !text.includes('current policy')) throw new Error('Reviewer/Skill must reference current policy rather than duplicate it');
  if (text.includes('tag/palette-1/fg') || text.includes('Button Icon must not reference')) throw new Error('Policy body was duplicated into Agent or Skill');
}

console.log('PASS official policy import: current policy, Decision link, mismatch rule, and no Agent/Skill policy duplication verified');
