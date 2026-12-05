# Stream Shell 0.23.45

- Wide focus sends slot and window IDs through the Twitch port. Twitch owns passive selection writes and validates the window against the current workspace record.
- Rapid focus changes share one persistence loop. Tests cover stale window IDs, shutdown, storage read failure and the nonblocking Events path.

Apply over 0.23.44 and reload the extension.
