# Stream Shell 0.23.16

- The Titlebar module exposes a synchronous, detached diagnostics snapshot. Both Dashboard diagnostics routes use it for connection, artwork, provider synchronization and audit counters.
- The launch self-test reads the connection flag without building a snapshot. Artwork, provider synchronization and native audit internals are private to the Titlebar module.
- Cached diagnostics still uses the cached visibility hint. The live route retains its visibility probe.

Apply this patch over 0.23.15 and reload the extension.
