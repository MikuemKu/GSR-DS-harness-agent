import { readFile } from 'node:fs/promises';

const config = JSON.parse(await readFile('config/tool-allowlists.json', 'utf8'));
const pluginAudit = JSON.parse(await readFile('config/plugin-readonly-audit.json', 'utf8'));
const writeTools = new Set(config.figmaWriteTools);
const readRoles = ['design-system-orchestrator', 'design-system-policy-reviewer', 'migration-planner', 'figma-system-validator'];
for (const role of readRoles) {
  const tools = config.roles[role]?.figma ?? [];
  if (tools.some((tool) => writeTools.has(tool))) throw new Error(`${role} contains a Figma write tool`);
}
if (config.roles['design-system-policy-reviewer'].figma.length !== 0 || config.roles['design-system-orchestrator'].figma.length !== 0 || config.roles['migration-planner'].figma.length !== 0) throw new Error('orchestrator, reviewer, and planner must not access Figma');
const auditorTools = config.roles['figma-system-auditor'].figma;
if (!auditorTools.includes('$figmaReadTools') || !auditorTools.includes('mcp__codex_apps__figma_use_figma') || auditorTools.length !== 2) throw new Error('auditor must have only read tools plus constrained Plugin API audit tool');
if (pluginAudit.designatedRole !== 'figma-system-auditor' || pluginAudit.tool !== 'mcp__codex_apps__figma_use_figma' || !pluginAudit.runtimeEnforcement.includes('unverified')) throw new Error('Plugin API audit contract is invalid');
if (!pluginAudit.allowedFigmaApiCalls.every((api) => /^(figma\.variables\.(getLocalVariableCollectionsAsync|getLocalVariablesAsync|getVariableByIdAsync)|figma\.teamLibrary\.(getAvailableLibraryVariableCollectionsAsync|getVariablesInLibraryCollectionAsync))$/.test(api))) throw new Error('Plugin API audit allowlist contains a mutation or unsupported API');
const editorTools = config.roles['figma-system-editor'].figma;
if (JSON.stringify(editorTools) !== JSON.stringify(['mcp__codex_apps__figma_use_figma'])) throw new Error('editor allowlist must be the single approved write tool');
const contentTools = config.roles['figma-content-editor'].figma;
const expectedContentTools = [
  'mcp__codex_apps__figma_get_metadata',
  'mcp__codex_apps__figma_get_design_context',
  'mcp__codex_apps__figma_get_screenshot',
  'mcp__codex_apps__figma_use_figma'
];
if (JSON.stringify(contentTools) !== JSON.stringify(expectedContentTools)) throw new Error('content editor allowlist must contain only its read tools and use_figma');
if (contentTools.filter((tool) => writeTools.has(tool)).some((tool) => tool !== 'mcp__codex_apps__figma_use_figma')) throw new Error('content editor has an unsafe Figma write tool');
if (config.figmaPublishTools.length !== 0 || config.publishCapability !== 'unverified-manual-only') throw new Error('publish must remain unverified and manual-only');
if (!config.runtimeEnforcement.includes('unverified')) throw new Error('runtime enforcement boundary must be explicit');
console.log('PASS permissions: Figma access and publish boundaries follow release workflow contract');
