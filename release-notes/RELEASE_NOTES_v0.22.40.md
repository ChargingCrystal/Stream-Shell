# Stream Shell 0.22.40

- Members-only filtering now uses the existing channel-filter renderer: thumbnail blur with diagonal custom text, or removal. Removed the separate red card border and corner badge.
- Reused the existing compact filter-list Settings row: switch, name, Blur/Remove selector and text field in matching columns.
- Existing Mark settings migrate to Blur, preserving their custom text. Off and Remove remain unchanged.
- Shared precedence: Remove wins; otherwise a matching channel list supplies its blur text before the members-only rule.
- Nested video renderers no longer clear blur overlays owned by child cards.

Validation: syntax, membership detection/migration/precedence/API and existing regressions passed. Live visual verification in Opera remains pending.
