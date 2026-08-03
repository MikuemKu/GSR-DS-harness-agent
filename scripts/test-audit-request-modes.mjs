import { readFile } from 'node:fs/promises';

const cases = JSON.parse(await readFile('tests/workflow/audit-request-modes.json', 'utf8'));
const resolve = (request) => {
  const hasUrl = /https:\/\/www\.figma\.com\/design\/[^\s]+/i.test(request);
  const collection = request.match(/Collection:\s*([^\n]+)/i)?.[1]?.trim() || request.match(/([\w-]+)\s*Collection만/i)?.[1];
  const componentSet = request.match(/Component Set:\s*([^\n]+)/i)?.[1]?.trim();
  const explicit = request.match(/(capability-pilot|scoped-audit|full-audit)/i)?.[1]?.toLowerCase();
  const mode = explicit || (/읽기 전용\s*Capability Pilot|읽기 전용 Pilot/i.test(request) ? 'capability-pilot' : collection || componentSet ? 'scoped-audit' : /AS-IS\s*디자인 시스템.*감사/i.test(request) ? 'full-audit' : undefined);
  const missing = !hasUrl ? ['Figma URL'] : mode === 'scoped-audit' && !collection && !componentSet ? ['검사 범위'] : [];
  return { mode, missing, scope: { ...(collection ? { collection } : {}), ...(componentSet ? { componentSet } : {}) } };
};
for (const fixture of cases) {
  const actual = resolve(fixture.request);
  if (actual.mode !== fixture.mode || JSON.stringify(actual.missing) !== JSON.stringify(fixture.missing) || JSON.stringify(actual.scope) !== JSON.stringify(fixture.scope)) throw new Error(`mode fixture failed: ${fixture.request}`);
}
console.log(`PASS audit modes: ${cases.length} short-request fixtures resolved without Figma calls`);
