# Stream Shell 0.23.3

Explicit Twitch player error recovery has its own source file and focused task plan. The managed-slot injection still owns admission, and the automation lifecycle still owns polling and disposal. Retry rules and timing are unchanged.

This patch applies to 0.23.2. Copy the included files over the existing extension, preserving their relative paths, and reload it.
