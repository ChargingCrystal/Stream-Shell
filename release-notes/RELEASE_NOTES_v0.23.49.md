# Stream Shell 0.23.49

- The Titlebar module privately owns its native connection, handshake state, settings flag, state deduplication and reconciliation timers.
- Audio owns the volume indicator state. Titlebar reads it through a synchronous query and clears it through Audio on shutdown.
- Regression checks cover native button updates, diagnostics, performance reporting and shutdown with the new ownership.

Apply over 0.23.48 and reload the extension.
