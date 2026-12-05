# Stream Shell 0.23.30

- Playback owns shared subtitle presentation cleanup for Safe Mode.
- Re-enabling Safe Mode while an earlier exit waits on storage prevents that exit from restoring provider features or publishing an outdated disabled event.
- Regression coverage checks subtitle cleanup and a delayed Windowed Player settings read during a Safe Mode toggle.

Apply this patch over 0.23.29 and reload the extension.
