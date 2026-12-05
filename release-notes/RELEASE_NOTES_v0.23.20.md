# Stream Shell 0.23.20

- Shutdown blocks new and queued window transitions immediately, then waits for the active transition before removing windows.
- Repeated Kill requests share one cleanup. A popup reopen requested during shutdown waits for cleanup to finish.
- An audio cleanup failure is logged and window cleanup continues.

Apply this patch over 0.23.19 and reload the extension.
