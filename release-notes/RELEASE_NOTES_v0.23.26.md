# Stream Shell 0.23.26

- Safe Mode delegates provider-specific cleanup to YouTube, Netflix, Prime Video and Crunchyroll.
- Provider operations own their restoration steps. Shared Windowed Player and Playback synchronization still runs before provider-specific work.
- Regression tests cover the order of both transitions and recovery when an individual YouTube cleanup step throws.

Apply this patch over 0.23.25 and reload the extension.
