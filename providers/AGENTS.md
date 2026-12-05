# providers ownership

Directly loaded provider features live in player/. They already run in content-script contexts/IIFEs and communicate through existing provider APIs and extension messages, not background lexical ports. manifest.json and the background injection lists are the authoritative attachment points.

Twitch: utility handles early managed-slot admission; automation handles autojoin and viewer count, and owns the explicit-error recovery timer; workspace scripts handle UI. Preserve five-minute viewer-count refresh, load grace periods, bounded retries and disposal. YouTube: youtube-blocklist.js renders filters using ../shared/youtube-blocklist-core.js and youtube-blocklist-api. Reuse its blur renderer; do not invent a second marker path.

Do not export private internals onto window for convenience. Check the matching background/tests and shared/tests, and report live provider validation separately.

For player errors start in `player/twitch-error-recovery.js`. It owns the retry budget and navigation. It is injected before `twitch-automation.js` by the existing managed-slot route and supplies only tick, dispose and diagnostics to automation. Covered playback resume is a separate path in `player/twitch-utility.js`.

The Netflix page bridge owns its named lifecycle attachment. Manifest
startup and repair inject the same file. On reinjection the bridge replaces
the previous message listener. See the page-bridge contract test.
