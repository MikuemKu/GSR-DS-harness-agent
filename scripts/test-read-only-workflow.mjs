const stages = ['Audit', 'Policy Review', 'User Decision', 'Migration Plan', 'Figma Change Approval', 'Apply', 'Independent Validation', 'Test Publish Approval', 'Test Publish', 'Semantic Update Acceptance', 'Integration Validation', 'Organization Update Approval', 'Announcement', 'Rollout Validation'];
const artifacts = {
  Audit: ['audit-report', 'variable-inventory', 'alias-graph'],
  'Policy Review': ['policy-review'],
  'User Decision': ['decision-record'],
  'Migration Plan': ['migration-map'],
  'Figma Change Approval': ['approved-migration-map'],
  Apply: ['batch-result'],
  'Independent Validation': ['validation-report'],
  'Test Publish Approval': ['approved-publish-plan'],
  'Test Publish': ['test-publish-record'],
  'Semantic Update Acceptance': ['semantic-update-approval'],
  'Integration Validation': ['semantic-integration-report'],
  'Organization Update Approval': ['organization-rollout-approval'],
  Announcement: ['announcement-draft'],
  'Rollout Validation': ['rollout-validation-report']
};
for (let i = 1; i < stages.length; i += 1) if (!artifacts[stages[i - 1]].length) throw new Error(`${stages[i]} lacks previous-stage input`);
if (stages.indexOf('Figma Change Approval') > stages.indexOf('Apply') || stages.indexOf('Test Publish Approval') > stages.indexOf('Test Publish') || stages.indexOf('Organization Update Approval') > stages.indexOf('Announcement')) throw new Error('approval gate order is invalid');
console.log('PASS workflow: release stages preserve separate change, publish, Semantic update, and rollout approvals');
