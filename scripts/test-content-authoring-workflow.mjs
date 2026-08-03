import { readFile } from 'node:fs/promises';

const fixture = JSON.parse(await readFile('tests/workflow/content-authoring-routing.json', 'utf8'));
const orchestrator = await readFile('agents/design-system-orchestrator.md', 'utf8');
const contentEditor = await readFile('agents/figma-content-editor.md', 'utf8');
const systemEditor = await readFile('agents/figma-system-editor.md', 'utf8');
const policy = await readFile('AGENTS.md', 'utf8');

const classify = (request) => {
  if (/Library로 Publish/i.test(request)) return 'USER_ACTION_REQUIRED';
  if (/(Variable|Alias|Collection|Mode|Component|Variant|Property|Binding)/i.test(request)) return 'migration-planner';
  if (/(작성해줘|추가해줘|초안을 만들어줘|수정해줘)/i.test(request) && /https:\/\/www\.figma\.com\/design\/[^\s]+node-id=/i.test(request)) return 'figma-content-editor';
  return 'ASK_FOR_SCOPE';
};

if (!fixture.contentRequest.includes('발표자료 초안을 작성해줘') || !fixture.contentRequest.includes('node-id=')) throw new Error('content fixture lacks explicit request or target node');
if (classify(fixture.contentRequest) !== fixture.expectedAgent) throw new Error('explicit content request was not routed to figma-content-editor');
if (classify(fixture.mutationRequest) !== 'migration-planner') throw new Error('Design System Mutation was not blocked from content authoring');
if (classify(fixture.publishRequest) !== fixture.expectedPublishOutcome) throw new Error('Publish was not classified as USER_ACTION_REQUIRED');
for (const phrase of ['figma-content-editor', 'Treat the direct request as approval only for that content scope', 'confirmed Edit permission']) if (!orchestrator.includes(phrase)) throw new Error(`content routing safeguard missing: ${phrase}`);
for (const phrase of ['Never create, modify, or delete Variables', 'Never detach an Instance, Publish', 'Metadata, Design Context, and Screenshot']) if (!contentEditor.includes(phrase)) throw new Error(`content editor scope safeguard missing: ${phrase}`);
for (const phrase of ['Migration Map', 'Content Authoring work; that belongs to `figma-content-editor`']) if (!systemEditor.includes(phrase)) throw new Error(`system editor boundary missing: ${phrase}`);
for (const phrase of ['Content Authoring Write', 'Design System Mutation Write', 'Migration Map']) if (!policy.includes(phrase)) throw new Error(`repository policy boundary missing: ${phrase}`);
if (!fixture.mutationRequest.includes('brand/default의 Alias를 변경해줘') || fixture.publishRequest.includes('자동 실행')) throw new Error('negative fixtures invalid');
console.log('PASS content authoring: explicit content routing is allowed; Mutation and Publish remain separately gated');
