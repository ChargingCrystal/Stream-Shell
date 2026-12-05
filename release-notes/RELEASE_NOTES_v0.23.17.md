# Stream Shell 0.23.17

- Titlebar owns the native status message. Twitch reads cluster diagnostics and fresh member IDs through dedicated operations.
- A stale heartbeat leaves confirmed claims intact. A fresh empty cluster can invalidate a claim, while reported membership alone cannot confirm a browser window.
- The maintenance checkpoint records the next steps for native commands, workspace lifecycle, Dashboard and Compact, and the player adapters.

Apply this patch over 0.23.16 and reload the extension.
