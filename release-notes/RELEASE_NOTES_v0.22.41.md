# Stream Shell 0.22.41

- Added automatic recovery for explicit Twitch player/network/decoding errors in managed Stream Shell slots.
- Escalates from the player's Retry/Reload button to a page reload, then a fresh navigation to the current channel URL.
- Checks the player every 10 seconds, allows 30 seconds for startup and requires a persistent error for 20 seconds. Actions are spaced at least 60 seconds apart.
- Recovery budget survives page reloads. After escalation, waits 15 minutes before another cycle; 60 seconds of advancing playback resets the budget.
- Offline channels, access/login gates, normal pauses and ordinary buffering do not trigger recovery. Network-offline state pauses attempts.
- Recovery status is included in Twitch automation diagnostics. Existing autojoin and viewer-count lifecycle remains in place.

Validation: simulated error recovery, persisted retry budget, playback reset, channel navigation and disposal; existing Twitch lifecycle regressions. Live Opera/Twitch validation remains pending. Browser-level network error pages cannot run this content-script recovery.
