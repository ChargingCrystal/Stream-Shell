# Stream Shell 0.23.51

- Display owns the cached display profile and publishes immutable snapshots, including display bounds and layout geometry.
- Focus, navigation and native titlebar code read the cached layout mode synchronously. Diagnostics reads the cached snapshot.
- Tests verify the empty cache, immutable nested values and publication of a new snapshot when changing layout.

Apply over 0.23.50 and reload the extension.
