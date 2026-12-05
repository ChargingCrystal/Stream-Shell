# Stream Shell 0.23.24

- The base HTML player and Netflix bridge share the rule for limiting seek targets, including the 250 ms margin before the end of a video.
- The adapter regression exercises Prime Video’s HTML seek and Netflix’s bridge command, including invalid targets and unknown durations.

Apply this patch over 0.23.23 and reload the extension.
