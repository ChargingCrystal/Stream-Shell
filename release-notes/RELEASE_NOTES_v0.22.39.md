# Stream Shell 0.22.39

- Added YouTube → Content filters → Members-only content: Off, Mark or Remove.
- Mark adds a red outline and configurable label; Remove hides the video card. Independent of imported channel lists.
- Detects legacy and newer membership badges, with English/German badge-text fallback, including members-first videos while the badge remains present.
- Does not infer membership from video titles or comment-author badges. No additional video requests or polling.
- Restores affected cards when disabled and reevaluates cards as YouTube updates/reuses them.
- Renamed the YouTube Blocklist category to Content filters; existing list settings are preserved. Default for the new filter is Off.

Validation: badge detection, mode transitions, card reuse, API validation/persistence, syntax and existing regression tests passed. Live Opera/YouTube verification remains pending; cards without exposed membership badges cannot be classified.
