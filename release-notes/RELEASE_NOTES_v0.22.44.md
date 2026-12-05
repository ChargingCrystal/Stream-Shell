# Stream Shell 0.22.44

- Kept this architecture step scoped to Twitch claim diagnostics.
- Removed the mutable claim Map and force-rebind Set from the public Twitch contract. Their state is now accessible externally only through getTwitchWorkspaceV2ClaimSnapshot(windowId), a frozen detached diagnostic projection.
- The diagnostics router delegates to that API; reply fields and claim lifecycle behavior are preserved. No new polling, IPC or storage work.
- Documented inputs, return values, timing semantics and side effects next to the implementation and in background/AGENTS.md.
- Added npm run check:twitch for Background boundary/bundle checks and focused Twitch, diagnostics and router regressions.
- Added regression coverage for invalid/unknown IDs, snapshot isolation, read-only output, updated state and clock skew.

Installation: copy over existing files, reload the extension and reopen Stream Shell/provider windows. No additional native helper installation required if 0.22.42 is already installed.
