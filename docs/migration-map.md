# Migration map

Store only Migration Maps made from an approved Decision Log. A map does not authorize Figma changes or Publish.

## DS-MIG-2026-1207-02 — Edge `button++` semantic description

```json migration-record
{
  "migrationId": "DS-MIG-2026-1207-02",
  "releaseId": "DS-2026-1207-02",
  "approvedDecisionId": "DS-DEC-004",
  "status": "APPLIED",
  "target": {
    "fileKey": "epEdG0S6QVI6cprklZrqQR",
    "nodeIds": ["4220:3429"]
  },
  "batches": [
    {
      "batchId": "DS-MIG-2026-1207-02-B1",
      "change": "Set the button++ COMPONENT_SET description to the approved semantic contract text.",
      "expectedMutatedNodeIds": ["4220:3429"]
    }
  ],
  "protectedScope": [
    "component-set name and key",
    "84 direct child components",
    "variant, size, and state property definitions",
    "variable bindings",
    "nested Global Base instances",
    "publish state"
  ],
  "validationPlan": [
    "exact description match",
    "unchanged component-set key",
    "84 direct children remain",
    "unchanged property definitions",
    "representative visual comparison"
  ],
  "publishApproved": false
}
```

Applied on 2026-12-07. Exactly one node (`4220:3429`) was mutated. Validation result: `DS-VAL-2026-1207-02` PASS. The library was not published.
