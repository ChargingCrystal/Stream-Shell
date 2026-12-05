# Stream Shell 0.23.57

- Dashboard Shell, Settings, Diagnostics, Now Playing and Clock own their DOM references. The shared Dashboard state contract contains only the left mode query and update.
- Now Playing owns pointer and keyboard activation and provides a rating summary to Diagnostics. Provider layout asks Settings whether its page is open.
- Diagnostics ignores refresh responses after closing or replacing a request. Closing before the next animation frame also cancels the queued reveal.

Apply over 0.23.56 and reload the extension.
