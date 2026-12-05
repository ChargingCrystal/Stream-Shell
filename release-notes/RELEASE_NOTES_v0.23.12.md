# Stream Shell 0.23.12

- Moved managed provider selection for resource notifications into the window-event domain. The resource module now receives window IDs through its port, removing it from the Background dependency cycle.
- Kept the Twitch window creation lock and subscription sync lock private to their respective domains.
- Made the flight recorder buffer private. Cached diagnostics reads a synchronous snapshot with the existing 60-event limit.

Apply this patch over 0.23.11 and reload the extension.
