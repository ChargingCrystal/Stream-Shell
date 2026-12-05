# Stream Shell 0.23.46

- Twitch queues workspace record updates for passive and explicit focus, mute, raid protection, removed windows and workspace shutdown. Each operation reads current state before writing.
- Regression coverage delays a focus write and verifies that queued preferences and shutdown preserve the latest selection without restoring detached window IDs.

Apply over 0.23.45 and reload the extension.
