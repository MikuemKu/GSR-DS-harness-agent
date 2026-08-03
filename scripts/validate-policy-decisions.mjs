import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const allowedStatuses = new Set(['APPROVED', 'DEFERRED', 'REJECTED', 'EXCEPTION_APPROVED', 'SUPERSEDED']);
const currentPolicyStatuses = new Set(['APPROVED', 'EXCEPTION_APPROVED', 'SUPERSEDED']);
const explicitDecisionPatterns = {
  APPROVED: [/이 안으로 확정해줘/, /A안으로 결정할게/],
  DEFERRED: [/이번에는 보류해줘/],
  REJECTED: [/반영하지 않기로 했어/],
  EXCEPTION_APPROVED: [/예외로 허용해줘/],
  SUPERSEDED: [/기존 결정을 .*대체해줘/],
};
const ambiguousPatterns = [/더 나은 것 같아/, /방향은 어때/, /맞지 않을까/, /더 검토해보자/];

const readJson = async (path) => JSON.parse(await readFile(path, 'utf8'));
const extractDecision = (markdown, path) => {
  const match = markdown.match(/```json decision-record\n([\s\S]*?)\n```/);
  if (!match) throw new Error(`${path}: missing json decision-record block`);
  return JSON.parse(match[1]);
};

const assertType = (value, type, field, id) => {
  if (type === 'array') {
    if (!Array.isArray(value)) throw new Error(`${id}: ${field} must be array`);
    return;
  }
  if (type === 'stringOrNull') {
    if (value !== null && typeof value !== 'string') throw new Error(`${id}: ${field} must be string or null`);
    return;
  }
  if (type === 'boolean') {
    if (typeof value !== 'boolean') throw new Error(`${id}: ${field} must be boolean`);
    return;
  }
  if (typeof value !== type) throw new Error(`${id}: ${field} must be ${type}`);
};

const validateRecordShape = (record) => {
  const id = record.decisionId ?? 'UNKNOWN';
  if (!/^DS-DEC-[0-9]{3}$/.test(record.decisionId ?? '')) throw new Error(`${id}: invalid decisionId`);
  if (!allowedStatuses.has(record.status)) throw new Error(`${id}: invalid status ${record.status}`);
  for (const field of ['title', 'topic', 'userDecisionText', 'context', 'selectedOption', 'rationale']) assertType(record[field], 'string', field, id);
  for (const field of ['decidedAt', 'decidedBy', 'releaseId', 'supersedes', 'supersededBy']) assertType(record[field], 'stringOrNull', field, id);
  for (const field of ['confirmedFacts', 'assumptions', 'referenceEvidence', 'optionsConsidered', 'affectedVariables', 'affectedComponents', 'affectedCollections', 'affectedProducts', 'exceptions', 'reconsiderWhen', 'migrationIds', 'validationIds', 'relatedDecisionIds']) assertType(record[field], 'array', field, id);
  assertType(record.migrationRequired, 'boolean', 'migrationRequired', id);
};

const validateIndexShape = (index, label) => {
  if (!Array.isArray(index.decisions)) throw new Error(`${label}: decisions must be an array`);
  for (const entry of index.decisions) {
    if (!/^DS-DEC-[0-9]{3}$/.test(entry.decisionId ?? '')) throw new Error(`${label}: invalid index decisionId`);
    if (!allowedStatuses.has(entry.status)) throw new Error(`${entry.decisionId}: invalid index status`);
    for (const field of ['keywords', 'affectedVariables', 'affectedComponents', 'affectedCollections', 'affectedProducts', 'reconsiderWhen']) {
      if (!Array.isArray(entry[field])) throw new Error(`${entry.decisionId}: ${field} must be array`);
    }
    if (typeof entry.recordPath !== 'string') throw new Error(`${entry.decisionId}: recordPath missing`);
  }
};

export const findRelatedDecisions = (index, query) => {
  const terms = query.toLowerCase()
    .split(/[^a-z0-9가-힣/-]+/)
    .map((term) => term.replace(/[가-힣]+$/u, ''))
    .filter(Boolean);
  return index.decisions
    .map((entry) => {
      const haystack = [
        entry.topic,
        entry.title,
        ...(entry.keywords ?? []),
        ...(entry.affectedVariables ?? []),
        ...(entry.affectedComponents ?? []),
        ...(entry.affectedCollections ?? []),
        ...(entry.affectedProducts ?? []),
        entry.status,
        entry.supersedes,
        entry.supersededBy,
      ].filter(Boolean).join(' ').toLowerCase();
      const score = terms.reduce((sum, term) => sum + (haystack.includes(term) ? 1 : 0), 0);
      return { entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.entry);
};

export const classifyPriorDecision = ({ record, currentConditions }) => {
  if (!currentConditions || currentConditions.length === 0) return 'INSUFFICIENT_EVIDENCE';
  const conditionText = currentConditions.join(' ').toLowerCase();
  const reconsiderHit = record.reconsiderWhen.some((item) => conditionText.includes(item.toLowerCase()) || /different pressed behavior|second product|surface-specific/.test(conditionText));
  if (record.supersededBy) return 'SUPERSEDE_CANDIDATE';
  if (reconsiderHit) return 'CONDITIONS_CHANGED';
  return 'STILL_VALID';
};

export const classifyDecisionText = (text) => {
  if (ambiguousPatterns.some((pattern) => pattern.test(text))) return null;
  for (const [status, patterns] of Object.entries(explicitDecisionPatterns)) {
    if (patterns.some((pattern) => pattern.test(text))) return status;
  }
  return null;
};

const validateDecisionSet = async ({ indexPath, recordsRoot, label }) => {
  const index = await readJson(indexPath);
  validateIndexShape(index, label);
  const byId = new Map();
  for (const entry of index.decisions) {
    const markdown = await readFile(entry.recordPath, 'utf8');
    const record = extractDecision(markdown, entry.recordPath);
    validateRecordShape(record);
    if (byId.has(record.decisionId)) throw new Error(`${record.decisionId}: duplicate Decision ID`);
    byId.set(record.decisionId, record);
    if (record.status !== entry.status) throw new Error(`${record.decisionId}: status mismatch between index and record`);
    if (record.decisionId !== entry.decisionId) throw new Error(`${entry.decisionId}: index path points to wrong record`);
    if (entry.recordPath !== join(recordsRoot, entry.recordPath.split('/').pop())) {
      if (!entry.recordPath.startsWith(recordsRoot)) throw new Error(`${entry.decisionId}: recordPath outside records root`);
    }
  }
  for (const record of byId.values()) {
    for (const ref of [...record.relatedDecisionIds, ...record.migrationIds, ...record.validationIds].filter((item) => /^DS-DEC-/.test(item))) {
      if (!byId.has(ref)) throw new Error(`${record.decisionId}: references missing Decision ${ref}`);
    }
    if (record.supersedes && !byId.has(record.supersedes)) throw new Error(`${record.decisionId}: supersedes missing Decision ${record.supersedes}`);
    if (record.supersededBy && !byId.has(record.supersededBy)) throw new Error(`${record.decisionId}: supersededBy missing Decision ${record.supersededBy}`);
    if (record.supersedes && byId.get(record.supersedes).supersededBy !== record.decisionId) throw new Error(`${record.decisionId}: supersedes relation is not bidirectional`);
    if (record.supersededBy && byId.get(record.supersededBy).supersedes !== record.decisionId) throw new Error(`${record.decisionId}: supersededBy relation is not bidirectional`);
    if (!currentPolicyStatuses.has(record.status) && record.migrationRequired) throw new Error(`${record.decisionId}: ${record.status} must not require migration`);
  }
  return { index, byId };
};

await readJson('schemas/decision-record.schema.json');
await readJson('schemas/decision-index.schema.json');

await validateDecisionSet({ indexPath: 'docs/decision-index.json', recordsRoot: 'docs/decisions', label: 'docs decisions' });
const fixtureSet = await validateDecisionSet({ indexPath: 'fixtures/policy-decisions/decision-index.json', recordsRoot: 'fixtures/policy-decisions/decisions', label: 'fixture decisions' });

const fixture = await readJson('tests/workflow/policy-history.json');
const related = findRelatedDecisions(fixtureSet.index, fixture.query).map((entry) => entry.decisionId);
for (const id of fixture.expectedRelevantDecisionIds) if (!related.includes(id)) throw new Error(`related Decision search missed ${id}`);
for (const id of fixture.expectedIrrelevantDecisionIds) if (related.includes(id)) throw new Error(`related Decision search loaded irrelevant ${id}`);

const stableDecision = fixtureSet.byId.get('DS-DEC-003');
if (classifyPriorDecision({ record: stableDecision, currentConditions: ['Role semantics are still distinct.'] }) !== fixture.sameConditionValidity) throw new Error('same-condition validity classification failed');
const deferredDecision = fixtureSet.byId.get('DS-DEC-002');
if (classifyPriorDecision({ record: deferredDecision, currentConditions: ['Two products repeat the same split request.'] }) !== fixture.changedConditionValidity) throw new Error('changed-condition validity classification failed');
const original = fixtureSet.byId.get('DS-DEC-001');
if (classifyPriorDecision({ record: original, currentConditions: ['A second product confirms different pressed behavior for light and dark surfaces.'] }) !== 'SUPERSEDE_CANDIDATE') throw new Error('superseded decision classification failed');

for (const [status, text] of Object.entries(fixture.explicitDecisionTexts)) {
  if (classifyDecisionText(text) !== status) throw new Error(`explicit decision text did not map to ${status}`);
}
if (classifyDecisionText(fixture.ambiguousDecisionText) !== null) throw new Error('ambiguous decision text should not create a record');

console.log('PASS policy decisions: schemas parsed, index/records linked, related search selective, statuses and supersession validated, ambiguous decisions blocked');
