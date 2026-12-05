# Stream Shell 0.23.48

- Legacy Twitch workspace migration now commits through the same write queue as slot changes. Concurrent operations share migration, and a delayed upgrade keeps an already migrated workspace intact.
- Version 6 retains its windows. Versions 1–5 preserve known mute settings and detach old window IDs before closing each retired window once.
- Compact passive focus now uses the Twitch port for selection writes.
- The storage ownership check flags direct writes to the Twitch Workspace record outside its owner, including writes using the workspace port key.

Apply over 0.23.47 and reload the extension.
