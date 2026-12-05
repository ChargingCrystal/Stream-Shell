# Stream Shell 0.23.66

- Removed unused Twitch v1 and Compact Mangayomi scripts, the duplicate Discord helper, and one-time migration files.
- Centralized bundle order in the architecture contract. Compact inherits Landing's source order with explicit exceptions. The project check detects missing outputs and orphaned bundle sources.
- Consolidated agent navigation in `AGENTS.md`. Moved historical notes out of the active developer docs and installed Unified Remote payload. Existing per-version Stream Shell release notes remain available.
- Recorded the live Windows confirmation that TitlebarNativeHost exits when Opera GX closes.

This full source ZIP omits `assets/`. Follow README's clean replacement steps to retain local artwork and remove obsolete files. Reload the extension after updating.
