# Stream Shell 0.23.25

- Runtime repair reloads settings through the Playback and provider contracts before rebuilding the adapter.
- Netflix, Prime Video, Crunchyroll and YouTube use the same provider-owned loaders for startup and repair.
- Repair regression coverage checks saved values, defaults and recovery when storage reads fail.

Apply this patch over 0.23.24 and reload the extension.
