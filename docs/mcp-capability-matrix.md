# MCP capability matrix

Status reflects read-only pilots run on 2026-07-28.

| Capability | Tool | Status | Boundary |
|---|---|---|---|
| Node/Page metadata | `figma_get_metadata` | partially available | Node/Page scope only; no full descendant guarantee |
| Node variable definitions | `figma_get_variable_defs` | partially available | Requires a concrete Node and may require Figma selection context; no full-file guarantee |
| Variable search | `figma_search_design_system` | partially available | Returns matching library assets, not a complete Collection inventory; preserve library ownership fields |
| Libraries | `figma_get_libraries` | partially available | Subscription relation only as returned; available-library pagination may remain |
| Published components | `figma_list_file_components_for_code_connect` | partially available | Unpublished/local-only components omitted |
| Component properties | `figma_get_context_for_code_connect` | partially available | Component/set scope; no raw styles, detach, or Variable binding guarantee |
| Screenshot | `figma_get_screenshot` | confirmed | Node scope only |
| Content Authoring Write | `figma_use_figma` | partially available | Reserved for `figma-content-editor`; requires direct user request, exact URL with Node, bounded scope, and confirmed Edit permission; live write invocation is unverified |
| Variable read-only Plugin API audit | `figma_use_figma` | enabled with limitations | Auditor only; exact target plus static allowlist; only approved Variable/Team Library getter calls; runtime isolation and returned remote coverage remain unverified |
| Cross-file alias by Variable ID/Key | none confirmed | unavailable | If ID/Key is unavailable, do not mark the relationship confirmed |
| Cross-file alias naming fallback | read response fields | partially available | May report `ASSUMED_BY_NAMING_CONVENTION` only when name path, alias target name, type, all mode resolved values, unique Global name, and alias-target evidence all match; value-only evidence is `VALUE_MATCH_ONLY` |
| Design System Mutation Write | `figma_use_figma` | gated | Reserved for `figma-system-editor`; requires Release ID, approved Migration Map, exact IDs, confirmed Edit permission, user-approved batch, and independent validation plan |
| Library Publish / Update acceptance | none exposed | `USER_ACTION_REQUIRED` | Never auto-run; a human performs it until a dedicated MCP capability is confirmed |

No exposed read tool currently proves an authoritative file-wide Collection/Mode/Variable inventory, complete alias graph, raw-value inventory, detach inventory, atomic rollback, or Version History recovery. A request for all Variables is `NOT_READY` unless an authoritative enumeration response is available and all pages/cursors are exhausted.
