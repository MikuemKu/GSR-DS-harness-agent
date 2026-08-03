# Variable Inventory Checklist

Use this checklist only when a request asks for detailed Variable evidence or complete inventory readiness.

## Required Evidence

- Target file key and requested Collection names.
- Accessible page/node IDs used for read calls.
- Collection ID, name, modes, and mode IDs when returned.
- Variable ID, key, name/path, type, values by mode, resolved value, alias target, scopes, description, code syntax, local/remote state, and usage only when directly returned.
- Library key, variable collection name, variable key, and file path for library/search results when returned.
- Completion count or exhausted cursor for every enumerated list.

## Completeness Checks

- Authoritative Collection list is present.
- Authoritative Mode list is present for each requested Collection.
- Complete Variable list is present for each requested Collection.
- Pagination or cursor state is exhausted.
- Empty results and selection errors are recorded verbatim.

## Non-Evidence

- Screenshot output is not proof of structure, bindings, properties, or values.
- Matching search result labels are not a full inventory.
- A token table is not proof of Variable source, alias relation, or usage.
- Equal resolved values are not proof of equal role or alias.

## Output Status

- `CONFIRMED`: directly returned by an approved read tool.
- `PARTIALLY_CONFIRMED`: some required fields are directly returned and others are absent.
- `UNAVAILABLE_WITH_CURRENT_TOOL`: required fields are not exposed by available tools.
- `PERMISSION_REQUIRED`: tool response indicates access or permission gap.
- `TOOL_ERROR`: tool failed or returned unsafe/unexpected data.
- `UNVERIFIED`: not inspected within approved scope.
- `NOT_READY`: full inventory cannot be called complete.
