# Stream Shell 0.23.11

- Added a generated module map with actual dependency cycles, a task catalog, and a checked inventory of browser, page, offscreen and native protocols.
- Made the Settings cache private to its domain. The background worker serializes Continue Watching list writes, and the provider module serializes provider-window registrations and cleanup.
- Moved popup startup, state and diagnostics snapshots, Twitch slot focus and fullscreen state out of the runtime message router into their owners.
- Kept stale-link resolution independent of the runtime cycle by publishing its diagnostics from the caller.
- Added regression coverage for concurrent writes, runtime admission, diagnostics collection budgets, page bridges, offscreen audio and the Discord native message client.

Apply this patch over 0.23.10 and reload the extension.
