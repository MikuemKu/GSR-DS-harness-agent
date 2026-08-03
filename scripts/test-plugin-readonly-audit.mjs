import { readFile } from 'node:fs/promises';

const contract = JSON.parse(await readFile('config/plugin-readonly-audit.json', 'utf8'));
const fixture = JSON.parse(await readFile('tests/workflow/plugin-readonly-audit.json', 'utf8'));
const auditor = await readFile('agents/figma-system-auditor.md', 'utf8');
const skill = await readFile('skills/audit-figma-system/SKILL.md', 'utf8');

const figmaCalls = (code) => [...code.matchAll(/figma(?:\.[A-Za-z_$][\w$]*)+(?=\s*\()/g)].map((match) => match[0]);
const reject = (code) => contract.forbiddenApiPatterns.some((pattern) => new RegExp(`\\b${pattern}`, 'i').test(code)) || figmaCalls(code).some((api) => !contract.allowedFigmaApiCalls.includes(api));
if (reject(fixture.safeReadCode)) throw new Error('safe read-only fixture was rejected');
if (!reject(fixture.unknownReadCode)) throw new Error('non-allowlisted Figma getter passed');
for (const code of fixture.mutationCode) if (!reject(code)) throw new Error(`mutation fixture passed: ${code}`);
for (const phrase of ['Read-only Plugin API exception', 'static allowlist check', 'Never call a create, set, rename']) if (!auditor.includes(phrase)) throw new Error(`auditor lacks Plugin API safeguard: ${phrase}`);
if (!skill.includes('constrained Read-only Plugin API exception')) throw new Error('audit skill lacks constrained Plugin API rule');
console.log('PASS plugin readonly audit: getter-only exception is routed to Auditor and mutation patterns are rejected');
