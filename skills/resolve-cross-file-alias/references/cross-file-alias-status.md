# Cross-file Alias Status

Use exactly one status for each inspected relationship.

## Statuses

- `CONFIRMED_CROSS_FILE_ALIAS`: Alias Target ID or Variable key directly identifies the target Variable across the relevant file/library boundary.
- `ASSUMED_BY_NAMING_CONVENTION`: ID/key is unavailable, but all required naming-convention evidence is true: alias target full path matches the Global Variable full path, target name is unique in the specified Global file/Collection, Variable Type matches, every corresponding Mode's resolved value matches, and the source value exposes an alias target name/path.
- `NAME_MATCH_ONLY`: target full path/name matches, but type, mode values, uniqueness, or alias-target evidence is missing.
- `VALUE_MATCH_ONLY`: final resolved values match, but alias target name/path or ID/key evidence is missing or false.
- `AMBIGUOUS_NAME_MATCH`: two or more candidate target Variables share the compared full path/name in the inspected target scope.
- `CONFLICT`: name/path evidence exists but Variable Type or mode resolved values conflict.
- `UNAVAILABLE_WITH_CURRENT_TOOL`: available tools do not expose the fields required to classify beyond unavailable.

## Required Evidence Fields

- `aliasTargetIdOrKeyConfirmed`
- `aliasTargetFullPathMatches`
- `uniqueGlobalNameInScope`
- `typeMatches`
- `modeResolvedValuesMatch`
- `sourceExposesAliasTargetName`
- `toolExposesRequiredAliasFields`

## Prohibitions

- Equal final Hex/value never confirms an alias relationship.
- Semantic Variable name alone never confirms a cross-file alias.
- Name-based assumption must compare the Alias Target full path, not only the source Variable path.
- `ASSUMED_BY_NAMING_CONVENTION` is not write approval and is not a sole basis for destructive or large-scale migration plans.
