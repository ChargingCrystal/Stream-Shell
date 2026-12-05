# Stream Shell 0.23.29

- Playback keeps its live settings object private. The Disney+ adapter reads only the subtitle settings it needs for styling and diagnostics.
- Safe Mode and runtime repair request a subtitle refresh through the adapter.
- The Disney+ regression covers updated settings, Safe Mode suppression and the separation between configured and applied values.

Apply this patch over 0.23.28 and reload the extension.
