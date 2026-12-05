# Stream Shell 0.23.67

- Removed cycles from the five JavaScript bundle port graphs. The build and quality gate reject new cycles.
- Separated window creation, admission, focus cache and publication from Background navigation. Native titlebar actions and Twitch claim acknowledgements have named startup bindings.
- Separated dashboard provider settings from the registry, Library cards from search, and player metadata and Safe Mode state from their controllers.
- Added exact native cross-file dependency checks and removed direct cross-file state field access. Runtime message contracts identify senders, transports and observed payload fields.
- Windows validation for this modified native helper remains pending. Compile and reinstall it before testing the native changes.

The full source ZIP omits assets/. See README for replacing the source tree while retaining local artwork.

# Stream Shell 0.23.66

- Removed unused Twitch v1 and Compact Mangayomi scripts, the duplicate Discord helper, and one-time migration files.
- Centralized bundle order in the architecture contract. Compact inherits Landing's source order with explicit exceptions. The project check detects missing outputs and orphaned bundle sources.
- Consolidated agent navigation in `AGENTS.md`. Moved historical notes out of the active developer docs and installed Unified Remote payload. Existing per-version Stream Shell release notes remain available.
- Recorded the live Windows confirmation that TitlebarNativeHost exits when Opera GX closes.

This full source ZIP omits `assets/`. Follow README's clean replacement steps to retain local artwork and remove obsolete files. Reload the extension after updating.

# Stream Shell 0.23.65

- Mangayomi source results return to the requesting Search panel in Wide and Compact. The protocol inventory records the worker reply and native lookup.
- Removed the obsolete Dashboard broadcast listener from the build. Regression checks run the actual JavaScript route and shared renderer for both Home URLs with a mocked native host.

Apply over 0.23.64 and reload the extension. The retired source file `dashboard/src/mangayomi-source-results.js` can be removed from an overlay checkout.

# Stream Shell 0.23.64

- The internal JavaScript ports use getter-only live bindings. Architecture checks reject writable permissions and direct mutations through a port.
- Landing keeps its remaining page-level DOM controls private. Dashboard drops stale write permissions.
- Cached Player adapters and their configuration are immutable after initialization. Player operations still update the provider's runtime state.

Apply over 0.23.63 and reload the extension.

# Stream Shell 0.23.63

- Landing View owns the search field, clear button, Library tabs and panel dismissal for Wide and Compact. Search and Library use named operations for the query, focus and display state.
- Navigation checks cover reopening the last Library tab, Escape, and the clear button's visibility and accessibility state.

Apply over 0.23.62 and reload the extension.

# Stream Shell 0.23.62

- Landing View owns the media panel body and subtitle in Wide and Compact. Search, Library and Selection use named operations for content, clicks and highlighting.
- Provider labels and hostname matching use narrow lookups. The metadata tables stay in their owning modules.
- Regression checks cover panel content and selection, known provider subdomains and unknown hostnames.

Apply over 0.23.61 and reload the extension.

# Stream Shell 0.23.61

- Landing View owns the active panel, last Library tab and sort preference. A late startup read cannot overwrite a sort selected in the meantime.
- Landing Subscriptions owns the sync controls and storage notifications. Windowed Player and Playback expose queries for supported providers and individual subtitle font stacks.
- The Netflix bridge lifecycle attachment is checked by the browser API inventory. The regression test covers listener replacement during reinjection.

Apply over 0.23.60 and reload the extension.

# Stream Shell 0.23.60

- Native display commands, focus requests and the protocol lease use operations in their owning modules. Native status and Control Bridge read display snapshots.
- Taskbar registration, Alt-Tab state and Windows chrome colors use named queries and operations. Source checks detect direct access across these boundaries.
- The Windows harness checks that partial display updates retain omitted values and that snapshots stay independent.

Apply over 0.23.59. Rebuild and reinstall the Windows helper with `native/install-titlebar-helper.cmd`, then reload the extension.

# Stream Shell 0.23.59

- The Windows titlebar host uses one shutdown path for the native command and a closed or faulted browser connection. Its UI thread handles cleanup, including initialization failures.
- One native module owns writes to the pending and accepted HWND claim maps. The titlebar task points to the owners and checks.
- Added a portable source check and a Windows process test for explicit shutdown and input EOF.

Apply over 0.23.58. Rebuild and reinstall the Windows helper with `native/install-titlebar-helper.cmd`, then reload the extension.

# Stream Shell 0.23.58

- The runtime protocol index links the publishers, listeners and regression tests for Shell state, Twitch launch transitions and provider window activity.
- The architecture gate reports unmatched Stream Shell DOM events declared by literal name or local string constant.
- The fullscreen audio bridge test runs page and isolated scripts in separate JavaScript contexts and checks request correlation and invalid actions.

Apply over 0.23.57 and reload the extension.

# Stream Shell 0.23.57

- Dashboard Shell, Settings, Diagnostics, Now Playing and Clock own their DOM references. The shared Dashboard state contract contains only the left mode query and update.
- Now Playing owns pointer and keyboard activation and provides a rating summary to Diagnostics. Provider layout asks Settings whether its page is open.
- Diagnostics ignores refresh responses after closing or replacing a request. Closing before the next animation frame also cancels the queued reveal.

Apply over 0.23.56 and reload the extension.

# Stream Shell 0.23.56

- Dashboard State keeps the active left mode private. Shell publishes updates through one operation. Provider cards, Settings and Now Playing read it through a query.
- Wordmark paths and right pane labels are immutable. The Dashboard regression checks that changing providers updates the active card.

Apply over 0.23.55 and reload the extension.

# Stream Shell 0.23.55

- Landing Selection owns the selected media key and changes to the persisted selection. Discovery, Library and bootstrap use named queries and operations.
- Tests verify search clearing and Watchlist removal with matching and unrelated selection.

Apply over 0.23.54 and reload the extension.

# Stream Shell 0.23.54

- Landing Discovery owns the search timer, generation and results. Library fetches individual result snapshots and reads the generation through named operations.
- Dashboard Now Playing owns its marquee signature. Player code queries the resource governor for DVD animation admission.

Apply over 0.23.53 and reload the extension.

# Stream Shell 0.23.53

- Provider registry ID sets stay private. Background, Dashboard and Landing use named membership queries.
- Built-in provider definitions, Dashboard grid patterns and Twitch slot IDs are immutable. Each default provider registry receives its own editable native provider entries.

Apply over 0.23.52 and reload the extension.

# Stream Shell 0.23.52

- Workspace publishes immutable LEFT and RIGHT pane rectangles. Display applies geometry through a single Workspace operation.
- Tests verify Wide pane splitting, the Compact work area, and fallback to the last pane geometry when display detection is unavailable.

Apply over 0.23.51 and reload the extension.

# Stream Shell 0.23.51

- Display owns the cached display profile and publishes immutable snapshots, including display bounds and layout geometry.
- Focus, navigation and native titlebar code read the cached layout mode synchronously. Diagnostics reads the cached snapshot.
- Tests verify the empty cache, immutable nested values and publication of a new snapshot when changing layout.

Apply over 0.23.50 and reload the extension.

# Stream Shell 0.23.50

- Workspace owns the renderer warm-up deadline and its duration. Twitch calls a workspace operation when it creates new popups.
- The Background contracts expose zero writable bindings. The startup regression covers cold handoff after Twitch creation and warm handoff after the deadline expires.

Apply over 0.23.49 and reload the extension.

# Stream Shell 0.23.49

- The Titlebar module privately owns its native connection, handshake state, settings flag, state deduplication and reconciliation timers.
- Audio owns the volume indicator state. Titlebar reads it through a synchronous query and clears it through Audio on shutdown.
- Regression checks cover native button updates, diagnostics, performance reporting and shutdown with the new ownership.

Apply over 0.23.48 and reload the extension.

# Stream Shell 0.23.48

- Legacy Twitch workspace migration now commits through the same write queue as slot changes. Concurrent operations share migration, and a delayed upgrade keeps an already migrated workspace intact.
- Version 6 retains its windows. Versions 1–5 preserve known mute settings and detach old window IDs before closing each retired window once.
- Compact passive focus now uses the Twitch port for selection writes.
- The storage ownership check flags direct writes to the Twitch Workspace record outside its owner, including writes using the workspace port key.

Apply over 0.23.47 and reload the extension.

# Stream Shell 0.23.47

- Twitch slot assignment, clearing, fullscreen, browser navigation and workspace startup now write against the current workspace record.
- Explicit slot changes share the window transition queue. Popup replacement keeps newer selection and slot preferences and discards a popup if its expected slot has changed.
- Legacy workspace schema migration remains a separate write path.

Apply over 0.23.46 and reload the extension.

# Stream Shell 0.23.46

- Twitch queues workspace record updates for passive and explicit focus, mute, raid protection, removed windows and workspace shutdown. Each operation reads current state before writing.
- Regression coverage delays a focus write and verifies that queued preferences and shutdown preserve the latest selection without restoring detached window IDs.

Apply over 0.23.45 and reload the extension.

# Stream Shell 0.23.45

- Wide focus sends slot and window IDs through the Twitch port. Twitch owns passive selection writes and validates the window against the current workspace record.
- Rapid focus changes share one persistence loop. Tests cover stale window IDs, shutdown, storage read failure and the nonblocking Events path.

Apply over 0.23.44 and reload the extension.

# Stream Shell 0.23.44

- Events owns the Wide focus cache. Renderer admission reads window IDs and cached Diagnostics reads a detached projection.
- Regression checks cover renderer handoff, cache isolation and the nonblocking focus path.

Apply over 0.23.43 and reload the extension.

# Stream Shell 0.23.43

- Now Playing owns its Dashboard cache and storage listener. Startup snapshots preserve newer playback updates and removals.
- Diagnostics uses a detached playback projection. Discovery owns selection and availability.
- Added the dashboard-now-playing task lookup and storage ordering regression.

Apply over 0.23.42 and reload the extension.

# Stream Shell 0.23.42

- Dashboard provider membership and names are private to the registry.
- Provider consumers use named queries. Diagnostics receives detached entries.
- Custom provider edit state is private to the registry and changes through explicit operations.
- Registry tests cover custom-provider removal and detached results.

Apply over 0.23.41 and reload the extension.

# Stream Shell 0.23.41

- Library and Dashboard artwork now own their private view caches.
- Browser contracts cover direct project-named globals and owner-only loader flags.
- Consolidated architecture and CI guidance and retained versioned audits as historical references.

Apply over 0.23.40 and reload the extension.

# Stream Shell 0.23.40

- Added browser contracts for Twitch Core and player error recovery.
- Removed the unused shared subscription row map.
- Added a direct lookup for browser API ownership and recorded open modularization work.

Apply over 0.23.39 and reload the extension.

# Stream Shell 0.23.39

- Added checked browser API contracts for eight directly loaded Media modules.
- The generated API map links owners, load points, callers and permitted members.

Apply over 0.23.38 and reload the extension.

# Stream Shell 0.23.38

- Backup import reports added records from each storage operation, including External Library.
- Empty sections skip storage writes and the import button is disabled until the current import settles.
- Tests cover legacy and partial backups, duplicate retries and Continue entry validation.

Apply over 0.23.37 and reload the extension.

# Stream Shell 0.23.37

- Fixed backup import stopping after saving titles. Counts use before and after snapshots again.
- The Library identifies a failed Direct Links or Continue Watching import after refreshing the saved data.

Apply over 0.23.36 and reload the extension.

# Stream Shell 0.23.36

- Backup imports merge both saved-title lists in one Background storage call.
- Direct Links and Continue imports run after the saved-title write succeeds.

Apply over 0.23.35 and reload the extension.

# Stream Shell 0.23.35

- Removing a linked TMDB and AniList card submits both changes in one worker storage call.
- Watchlist and External Library share a queue so concurrent edits use the latest saved data.

Apply over 0.23.34 and reload the extension.

# Stream Shell 0.23.34

- Watchlist, External Library and Recent serialize operations per store in the Background worker.
- The Media owner map and targeted test plan link clients, worker owners and regression coverage.

Apply over 0.23.33 and reload the extension.

# Stream Shell 0.23.33

- Popup checks whether the active URL is saved through the Direct Links worker. The reply contains only the membership flag.
- Offline client tests exercise popup and both Home routes against the same worker.

Apply over 0.23.32 and reload the extension.

# Stream Shell 0.23.32

- Documented eleven runtime receivers with no identified production browser sender. The architecture check now flags new unreviewed receivers and stale receiver notes.

Apply over 0.23.31.

# Stream Shell 0.23.31

- Direct Links serializes popup saves, library deletions and imports in the worker.
- The protocol inventory identifies popup and Twitch HUD senders and conditional diagnostics requests.

Apply over 0.23.30 and reload the extension.

# Stream Shell 0.23.30

- Playback owns shared subtitle presentation cleanup for Safe Mode.
- Re-enabling Safe Mode while an earlier exit waits on storage prevents that exit from restoring provider features or publishing an outdated disabled event.
- Regression coverage checks subtitle cleanup and a delayed Windowed Player settings read during a Safe Mode toggle.

Apply this patch over 0.23.29 and reload the extension.

# Stream Shell 0.23.29

- Playback keeps its live settings object private. The Disney+ adapter reads only the subtitle settings it needs for styling and diagnostics.
- Safe Mode and runtime repair request a subtitle refresh through the adapter.
- The Disney+ regression covers updated settings, Safe Mode suppression and the separation between configured and applied values.

Apply this patch over 0.23.28 and reload the extension.

# Stream Shell 0.23.28

- Windowed Player owns the display-specific settings write for the double-click gesture. Rapid gestures on the same page use the preceding write before calculating the next toggle.
- The YouTube adapter owns its extras settings. A display override wins over the base setting, and deleting the override immediately restores the latest base value.
- Regression tests cover ordered toggles, storage failures and YouTube extras fallback without follow-up storage reads.

Apply this patch over 0.23.27 and reload the extension.

# Stream Shell 0.23.27

- Safe Mode exit and runtime repair use the same Windowed Player settings operation.
- Recovery honors the active display profile override and hydrates adapter settings in the same read.
- Failed or superseded reads preserve the current state. Regression coverage checks display precedence, adapter hydration and delayed storage responses.

Apply this patch over 0.23.26 and reload the extension.

# Stream Shell 0.23.26

- Safe Mode delegates provider-specific cleanup to YouTube, Netflix, Prime Video and Crunchyroll.
- Provider operations own their restoration steps. Shared Windowed Player and Playback synchronization still runs before provider-specific work.
- Regression tests cover the order of both transitions and recovery when an individual YouTube cleanup step throws.

Apply this patch over 0.23.25 and reload the extension.

# Stream Shell 0.23.25

- Runtime repair reloads settings through the Playback and provider contracts before rebuilding the adapter.
- Netflix, Prime Video, Crunchyroll and YouTube use the same provider-owned loaders for startup and repair.
- Repair regression coverage checks saved values, defaults and recovery when storage reads fail.

Apply this patch over 0.23.24 and reload the extension.

# Stream Shell 0.23.24

- The base HTML player and Netflix bridge share the rule for limiting seek targets, including the 250 ms margin before the end of a video.
- The adapter regression exercises Prime Video’s HTML seek and Netflix’s bridge command, including invalid targets and unknown durations.

Apply this patch over 0.23.23 and reload the extension.

# Stream Shell 0.23.23

- Search and Library now share a dependency-free contract for pairing TMDB and AniList records in Wide and Compact.
- The same normalization helpers serve pairing, release-year sorting and optional cross-source enrichment. Enrichment retains its existing stricter format policy.
- Regression checks cover ambiguous matches, merging and unmerging cached results, and removing linked saved records.

Apply this patch over 0.23.22 and reload the extension.

# Stream Shell 0.23.22

- Settings owns navigation to Subscriptions and binds its form to the Subscriptions contract. Subscriptions now renders from explicit inputs and serializes configuration writes.
- Settings and Wide Finance use the shared store for prices and billing intervals.
- The Dashboard dependency cycle now contains five domains. Regression coverage exercises overlapping open requests and queued edits to different fields.

Apply this patch over 0.23.21 and reload the extension.

# Stream Shell 0.23.21

- Compact skips stale focus reconciliation after a newer focus event arrives during a browser or storage read.
- Wide sends a blur update to the last provider it notified when newer focus events are coalesced.
- Regression tests cover delayed reads, coalesced notifications and current focus dispatch.

Apply this patch over 0.23.20 and reload the extension.

# Stream Shell 0.23.20

- Shutdown blocks new and queued window transitions immediately, then waits for the active transition before removing windows.
- Repeated Kill requests share one cleanup. A popup reopen requested during shutdown waits for cleanup to finish.
- An audio cleanup failure is logged and window cleanup continues.

Apply this patch over 0.23.19 and reload the extension.

# Stream Shell 0.23.19

- Startup checks and provider self-test reports now belong to the Self Test domain. Both dashboard diagnostics views belong to Health.
- The Home transition still starts the self-test after window claims and continues while the self-test runs. Provider reports can still create an initial snapshot.
- Health leaves the largest Background dependency cycle, which now contains 13 domains.

Apply this patch over 0.23.18 and reload the extension.

# Stream Shell 0.23.18

- Titlebar owns the native Twitch window claim, cluster raise and panel fullscreen commands, including message formatting and handshake checks.
- Twitch retains claim identity, acknowledgement handling and retry timing. Legacy Split Lab keeps its original claim payload.
- Regression checks cover an unavailable or unready helper, missing acknowledgements, send failures and reconnect.

Apply this patch over 0.23.17 and reload the extension.

# Stream Shell 0.23.17

- Titlebar owns the native status message. Twitch reads cluster diagnostics and fresh member IDs through dedicated operations.
- A stale heartbeat leaves confirmed claims intact. A fresh empty cluster can invalidate a claim, while reported membership alone cannot confirm a browser window.
- The maintenance checkpoint records the next steps for native commands, workspace lifecycle, Dashboard and Compact, and the player adapters.

Apply this patch over 0.23.16 and reload the extension.

# Stream Shell 0.23.16

- The Titlebar module exposes a synchronous, detached diagnostics snapshot. Both Dashboard diagnostics routes use it for connection, artwork, provider synchronization and audit counters.
- The launch self-test reads the connection flag without building a snapshot. Artwork, provider synchronization and native audit internals are private to the Titlebar module.
- Cached diagnostics still uses the cached visibility hint. The live route retains its visibility probe.

Apply this patch over 0.23.15 and reload the extension.

# Stream Shell 0.23.15

- Moved Discord Native Messaging to its own transport module. The window coordinator supplies pane geometry, and the Landing visibility module requests foreground bounds through the transport.
- The Events module applies the shutdown guard before visibility probes. Browser overlap and native-helper fallback behavior are covered by regression tests.
- Visibility leaves the largest Background dependency cycle, which now contains 14 domains.

Apply this patch over 0.23.14 and reload the extension.

# Stream Shell 0.23.14

- The Flight Recorder validates and queues performance incidents for local storage. The Titlebar module owns the optional native forwarding.
- The worker keeps up to 240 incidents locally, including when the native host is unavailable. The native payload and browser sender rules remain compatible.
- Telemetry is out of the largest Background dependency cycle, which now contains 15 domains.

Apply this patch over 0.23.13 and reload the extension.

# Stream Shell 0.23.13

- Moved the Background provider target catalog out of the workspace into its own domain.
- Window switching, titlebar, audio and diagnostics now use named lookups and detached ID lists. Individual target records are read-only.
- Preserved built-in target order, startup refresh, and custom HTTPS provider update behavior.

Apply this patch over 0.23.12 and reload the extension.

# Stream Shell 0.23.12

- Moved managed provider selection for resource notifications into the window-event domain. The resource module now receives window IDs through its port, removing it from the Background dependency cycle.
- Kept the Twitch window creation lock and subscription sync lock private to their respective domains.
- Made the flight recorder buffer private. Cached diagnostics reads a synchronous snapshot with the existing 60-event limit.

Apply this patch over 0.23.11 and reload the extension.

# Stream Shell 0.23.11

- Added a generated module map with actual dependency cycles, a task catalog, and a checked inventory of browser, page, offscreen and native protocols.
- Made the Settings cache private to its domain. The background worker serializes Continue Watching list writes, and the provider module serializes provider-window registrations and cleanup.
- Moved popup startup, state and diagnostics snapshots, Twitch slot focus and fullscreen state out of the runtime message router into their owners.
- Kept stale-link resolution independent of the runtime cycle by publishing its diagnostics from the caller.
- Added regression coverage for concurrent writes, runtime admission, diagnostics collection budgets, page bridges, offscreen audio and the Discord native message client.

Apply this patch over 0.23.10 and reload the extension.

# Stream Shell 0.23.10

The workspace owns writes to the shutdown flag. Shutdown and popup reopen call dedicated lifecycle operations. Other modules can still read the live flag.

Apply this patch over 0.23.9 and reload the extension.

# Stream Shell 0.23.9

Landing and Dashboard now own their in-flight window creation state. Shutdown clears tracking through the window module ports. A late completion cannot clear a newer request.

Apply this patch over 0.23.8 and reload the extension.

# Stream Shell 0.23.8

The provider-window module owns its in-flight creation map. Shutdown clears it through a dedicated port. A pre-reset request that finishes late cannot clear tracking for a newer request.

Apply this patch over 0.23.7 and reload the extension.

# Stream Shell 0.23.7

The provider API now keeps its adapter cache and completion threshold private. Diagnostics requests a rebuild through the provider API, and Now Playing asks whether progress counts as complete.

Apply this patch over 0.23.6 and reload the extension.

# Stream Shell 0.23.6

Continue Watching uses the same normalization of progress bounds when admitting playback updates and when displaying the list in Wide or Compact.

Apply this patch over 0.23.5 and reload the extension.

# Stream Shell 0.23.5

Twitch HUD and automation loads share the same sender and managed-slot validation in the Twitch workspace domain. The background gateway delegates through one declared port. Automation still requires a document ID, and HUD retains its top-frame fallback.

Apply this patch over 0.23.4 and reload the extension.

# Stream Shell 0.23.4

- Wide and Compact render Continue Watching from a single store snapshot.
- Provider switches update one provider at a time. Minimum and completion settings share the policy write queue.
- Removing or importing an entry preserves other entries hidden by the minimum progress filter.

Apply this patch over 0.23.3 and reload the extension.

# Stream Shell 0.23.3

Explicit Twitch player error recovery has its own source file and focused task plan. The managed-slot injection still owns admission, and the automation lifecycle still owns polling and disposal. Retry rules and timing are unchanged.

This patch applies to 0.23.2. Copy the included files over the existing extension, preserving their relative paths, and reload it.

# Stream Shell 0.23.2

- Subscription Settings and Wide Finance now share one API for price and billing interval changes.
- Finance reconciliation reads the saved prices without rewriting provider records.
- The subscription task plan points to the shared store and the Finance integration test.

Copy the update over the existing extension and reload it. Install the 0.22.42 native helper if that update has not yet been applied.

# Stream Shell 0.23.1

- Provider layout settings call named registry operations. Reordering, edits and registry imports share the same write queue.
- Dashboard pin limits are checked against the current saved registry inside the write queue.
- Dashboard, previews and native Titlebar payloads share the provider visibility projection.

Copy the update over the existing extension and reload it. Install the 0.22.42 native helper if that update has not yet been applied.

# Stream Shell 0.23.0

- Consolidates the 0.22.43–0.22.46 maintenance work with explicit internal contracts, focused checks and symptom-based source lookup.
- Adds focused task plans for Twitch, native titlebar, provider layout, subscriptions and Finance, and diagnostics.
- Keeps the default task plan short. JSON lists individual test files and API symbols.
- Uses the same task catalog for the existing Twitch check and task planning.

Copy the update over the existing extension and reload it. Install the native helper from 0.22.42 if that update has not yet been applied.

# Stream Shell 0.22.46

Find maintenance entrypoints by symptom with `npm run task -- find <keyword>`. Results include source paths, the connection between components and an available task plan.

# Stream Shell 0.22.45

- Added task-local maintenance plans for YouTube filters and media Library/search.
- Plans derive ownership, direct API consumers and generated outputs from existing contracts, with human-readable and JSON output.
- Added check:filters and check:library commands for focused architecture, generated-output parity and regression checks. Library checks cover Wide and Compact.
- Invalid task names and empty test selections fail explicitly; live-provider checks remain documented separately.
- Updated agent guidance with short task entrypoints. No runtime behavior, UI, storage or native helper changes.

Installation: overwrite the existing extension files and reload. No additional native helper installation is needed if the 0.22.42 helper update is already installed.

# Stream Shell 0.22.44

- Kept this architecture step scoped to Twitch claim diagnostics.
- Removed the mutable claim Map and force-rebind Set from the public Twitch contract. Their state is now accessible externally only through getTwitchWorkspaceV2ClaimSnapshot(windowId), a frozen detached diagnostic projection.
- The diagnostics router delegates to that API; reply fields and claim lifecycle behavior are preserved. No new polling, IPC or storage work.
- Documented inputs, return values, timing semantics and side effects next to the implementation and in background/AGENTS.md.
- Added npm run check:twitch for Background boundary/bundle checks and focused Twitch, diagnostics and router regressions.
- Added regression coverage for invalid/unknown IDs, snapshot isolation, read-only output, updated state and clock skew.

Installation: copy over existing files, reload the extension and reopen Stream Shell/provider windows. No additional native helper installation required if 0.22.42 is already installed.

# Stream Shell 0.22.43

- Added a root AGENTS.md, area-specific ownership guides and an internal module map to make feature owners, entrypoints and attachment paths discoverable.
- Replaced cross-domain lexical accesses in Background, Dashboard, Landing and the shared player runtime with named internal ports. Compact Home gets its own Landing port instance.
- Added 54 small domain contracts declaring exports, allowed imports and writable live bindings. Frozen generated facades preserve initialization order, function-call semantics and live state.
- Added architecture checks for direct private accesses, undeclared ports/globals, dynamic registry access, read-only binding writes and stale bundles. PowerShell and CI now use the same Node builder.
- Added `node tools/architecture.mjs locate <feature-or-symbol>` for targeted code discovery. Build dependencies are locked and development-only; the extension remains one unpacked MV3 application.
- Restored the already-shipped Continue Watching admission policy to its canonical player source so rebuilding cannot lose progress-range/provider filtering.
- Updated regression fixtures to supply declared ports, and separated browser integration tests from offline checks.

Validation: offline quality gate 104/104 regression files; seven architecture tests; all five bundle parity checks. See docs/ARCHITECTURE-VALIDATION-v0.22.43.md for coverage and limits.

This is build-enforced architecture, not process isolation. Existing object-valued state keeps its reference semantics, and the native C# host remains a single documented partial-class module. External runtime-message protocols and storage keys are unchanged.

Install: replace extension files with the included tree, reload the extension and reopen Stream Shell/provider windows. No npm installation is needed to use the included built extension. For development, run `npm ci --ignore-scripts`, `npm run build`, `npm run check`. If you have not installed the 0.22.42 native fix, also rerun native/install-titlebar-helper.cmd.

# Stream Shell 0.22.42

- Guard delayed native Twitch cluster raises with the current Win32 foreground window. Foreign applications and unknown foreground states cancel the raise; the guard also checks between cluster members.
- Preserve browser owner Z-order during titlebar placement and demotion. Passive right-side chrome updates no longer promote helper windows above unrelated applications.
- Intended to prevent Stream Shell resurfacing over ordinary browser windows and screenshot tools after switching away.

Installation: close Stream Shell, copy the cumulative update over the extension directory, run native/install-titlebar-helper.cmd again, then reload the extension and reopen Stream Shell. The native helper must be rebuilt/reinstalled for these changes to take effect.

Validation: native source-contract and focus/Z-order guard tests, existing Mangayomi ownership/titlebar tests and native timing regressions passed. Windows compilation and live Alt-Tab/Snipping Tool validation remain pending.

# Stream Shell 0.22.41

- Added automatic recovery for explicit Twitch player/network/decoding errors in managed Stream Shell slots.
- Escalates from the player's Retry/Reload button to a page reload, then a fresh navigation to the current channel URL.
- Checks the player every 10 seconds, allows 30 seconds for startup and requires a persistent error for 20 seconds. Actions are spaced at least 60 seconds apart.
- Recovery budget survives page reloads. After escalation, waits 15 minutes before another cycle; 60 seconds of advancing playback resets the budget.
- Offline channels, access/login gates, normal pauses and ordinary buffering do not trigger recovery. Network-offline state pauses attempts.
- Recovery status is included in Twitch automation diagnostics. Existing autojoin and viewer-count lifecycle remains in place.

Validation: simulated error recovery, persisted retry budget, playback reset, channel navigation and disposal; existing Twitch lifecycle regressions. Live Opera/Twitch validation remains pending. Browser-level network error pages cannot run this content-script recovery.

# Stream Shell 0.22.40

- Members-only filtering now uses the existing channel-filter renderer: thumbnail blur with diagonal custom text, or removal. Removed the separate red card border and corner badge.
- Reused the existing compact filter-list Settings row: switch, name, Blur/Remove selector and text field in matching columns.
- Existing Mark settings migrate to Blur, preserving their custom text. Off and Remove remain unchanged.
- Shared precedence: Remove wins; otherwise a matching channel list supplies its blur text before the members-only rule.
- Nested video renderers no longer clear blur overlays owned by child cards.

Validation: syntax, membership detection/migration/precedence/API and existing regressions passed. Live visual verification in Opera remains pending.

# Stream Shell 0.22.39

- Added YouTube → Content filters → Members-only content: Off, Mark or Remove.
- Mark adds a red outline and configurable label; Remove hides the video card. Independent of imported channel lists.
- Detects legacy and newer membership badges, with English/German badge-text fallback, including members-first videos while the badge remains present.
- Does not infer membership from video titles or comment-author badges. No additional video requests or polling.
- Restores affected cards when disabled and reevaluates cards as YouTube updates/reuses them.
- Renamed the YouTube Blocklist category to Content filters; existing list settings are preserved. Default for the new filter is Off.

Validation: badge detection, mode transitions, card reuse, API validation/persistence, syntax and existing regression tests passed. Live Opera/YouTube verification remains pending; cards without exposed membership badges cannot be classified.

# Stream Shell 0.22.38

- Hardened Settings dropdown selection: mouse selection commits on primary pointer press, before focus/scroll can dismiss the menu. Touch and keyboard selection remain supported.
- Hover no longer scrolls the page. Keyboard navigation scrolls only the option list.
- Excluded dropdown popovers from generic dashboard click routing.
- Preserved accent styling and native input/change events for Settings persistence.

Validation: syntax, regression tests and dropdown scroll/commit tests. Full Opera interaction verification remains pending.

# Stream Shell 0.22.37

- Replaced external minus/plus buttons with compact accent-colored up/down arrows inside the right edge of every numeric input. Typing, keyboard arrows, bounds and step sizes remain available.
- Kept the dark custom dropdown menus and their accent styling.
- Unified Library, Continue, Recent and Direct header alignment and spacing in Wide and Compact. Headers grow with wrapped content instead of clipping Continue controls.

Validation: JavaScript syntax and existing bundle, search/watchlist and Continue policy regression tests. Visual verification in Opera remains pending.

## 0.22.36 — Themed dropdowns and number controls
- Add shared dark dropdown menus across extension-owned Dashboard, Landing, popup and Twitch workspace pages, including dynamically rendered controls.
- Use the surrounding accent for dropdown arrows, selected/active options, focus indicators and number step buttons.
- Replace native number spinners with compact minus/plus buttons that use the input's existing step and bounds. Direct number entry remains available.
- Preserve native select values and existing input/change handlers. Include keyboard navigation, type-ahead, disabled options, option groups, Escape/outside-click dismissal and viewport-aware menu placement.
- No extra polling timer. Existing provider websites are not restyled by this extension-page component.

Validation: JavaScript syntax and existing bundle, merged-search and Continue regression tests passed. A new browser interaction test is included, but could not run here because Chromium socket creation is restricted. Live Opera visual and interaction verification remains outstanding.

## 0.22.35 — Provider accents and independent Anarchy colors
- Active toggles in Continue, Providers and Subscriptions use the provider's chosen titlebar color, falling back to its default accent. Off states remain neutral.
- Give every Visual Anarchy switch an independent shuffled neon color sequence, including the Director. Chaos intensity now cycles colors as well.
- Reuse the existing visibility-aware Anarchy timer; no additional polling or timers.

Validation: default/custom provider color checks, bundle startup, merged search regression and JavaScript syntax checks passed. Live Opera visual verification remains outstanding.

## 0.22.34 — Consistent controls and Continue admission rules
- Replace Providers and Subscriptions checkboxes with the existing Settings toggle style.
- Theme Settings range sliders consistently, including Anarchy, Twitch and provider Audio pages; use Anarchy colors for its intensity control.
- Continue now exposes an editable progress range: minimum admission defaults to 5%, while the existing completion threshold is retained. Bounds stay ordered.
- Add per-provider automatic admission switches for the five supported Continue providers. Disabled providers do not add or update entries; existing records remain. Admission checks share the existing storage read and add no polling.
- The minimum uses playback position percentage, not elapsed viewing time. Existing entries below the minimum are filtered out of Continue.

Validation: Continue admission, disabled providers, completion cleanup and bounds regression checks passed, along with merged search and bundle tests. Syntax checks passed; live Opera visual verification remains outstanding.

## 0.22.33 — Filter controls and merged search fix
- Reuse Settings switches for global filtering, each filter list and Merged search.
- Place filter enable/import actions beside the page title. Keep delete actions in a fixed trailing column, using the existing dark Settings X button. Preserve blur-field alignment across modes; wrap controls on narrow layouts.
- Fix merged search: AniList API search results lack the Library source field. Tag results at the merge boundary without modifying the raw cache, so matching entries merge and unmerge without another request.
- Regression test now uses the actual search-result shape without a stored Library source or ID.

Validation: cached merge/unmerge, paired Watchlist removal and bundle tests passed; JavaScript syntax checks passed. Live Opera visual verification remains outstanding.

## 0.22.32 — Filter lists, merged search and settings order
- Import multiple independent YouTube filter lists. Enable each list separately and choose Blur with a custom label, or Remove. Existing imports migrate to a Blur list without reimport. Remove takes priority for overlapping channels.
- Remove both stored entries when deleting a linked TMDB + AniList Watchlist row.
- Add a persistent Merged search switch beside the media search summary. Toggle already loaded results between linked and separate views without another search; use the existing Library matching rules.
- Drag Settings categories to reorder them. Persist the order separately for each provider.
- Includes the cumulative updates and release notes through 0.22.31.

Validation: filter API, identity, Shorts resolver, merged search, paired Watchlist removal and Settings/bundle regression tests passed. Browser visual verification remains outstanding: local Chromium cannot start because socket creation is restricted.

## 0.22.31 — Resolve missing Shorts channel identity
- Add current Shorts host variants and grid-shelf-view-model containers.
- Resolve visible/near-visible Shorts by video ID when local channel identity is unavailable. Use a fixed YouTube Shorts endpoint and accept only player details whose video ID matches the request.
- Share one sequential resolver across tabs, with at least 1.5 seconds between network starts, an 8-second timeout, 4 MB response limit and at most 32 pending unique IDs. Duplicate requests share work.
- Persist up to 500 mappings: successful lookups for seven days, failures for ten minutes. Disabled/empty lists stop queued network work. No third-party service or API key.
- Ignore stale card results after navigation; retain the centered 30-degree visual label.
- Validation: API, identity, Shorts shelf and resolver regression tests passed. Live authenticated YouTube/Opera visual verification remains outstanding.

## 0.22.30 — Centered diagonal blocklist labels and Shorts shelves
- Center the red label on the actual image rectangle and rotate it 30 degrees clockwise. Scale text to the thumbnail/avatar dimensions and update on resize.
- Preserve existing absolute thumbnail positioning instead of overriding YouTube image wrappers.
- Extend Shorts image/card selectors and use explicit channel-specific shelf identity when individual Shorts omit their author. Generic mixed shelves do not inherit an unrelated channel result.
- Existing imported lists remain unchanged. No JSON reimport required.
- API, identity and Shorts context regression tests passed; live YouTube visual verification remains pending.

## 0.22.29 — Importable YouTube visual blocklist
- Add YouTube → Blocklist with explicit JSON import, enable/disable and removal. No channel list or political category is bundled or enabled by default.
- Internal youtube-blocklist-api validates and persists the imported channels array. Archived/unresolved entries are not imported. Invalid imports leave the previous list intact.
- Mark identifiable thumbnails and channel avatars with blur and a red “on blocklist” overlay while retaining navigation and playback.
- Match renderer-local channel IDs, with optional imported handles as fallback. Observe lazy-loaded/recycled cards in bounded batches; restore images after disabling/removing the list.
- No additional network requests, YouTube Data API key or remote channel-resolution service.
- Includes all prior updates and release notes through 0.22.28.

Validation: API/identity regression tests, bundle and syntax checks passed. Browser visual test could not start in this environment (socket permission restriction); authenticated YouTube/Opera verification remains outstanding. Cards without an exposed channel ID or matching imported handle remain unmarked.

## 0.22.28 — Personal settings page notes
- Add a discreet pencil button to every settings category. Notes are empty by default and stored separately per provider and category.
- Edit plain text and links on demand; saved notes appear without a permanent input field. Clear the note and save to remove it.
- HTTP(S) URLs and bare domain links open in a new tab. Notes are rendered as text, never HTML.
- Save/cancel, Ctrl+Enter, Escape and draft retention while navigating settings.
- Includes all cumulative changes through 0.22.27, including Twitch channel-change viewer acquisition.

## 0.22.27 — Consistent Twitch channel transitions
- Both chat-driven and workspace-driven SPA channel changes invalidate the previous viewer count and start delayed acquisition exactly once.
- Cancel pending joins and discard previous-channel chat bursts before using the new stream. F5 and hourly reload continue through the normal fresh-document startup.
- Preserve bounded startup retries and five-minute steady-state viewer sampling.
- Regression coverage exercises both SPA detection orders and cancellation.

## 0.22.26 — Delayed Twitch viewer-count acquisition
- Wait for the initial Twitch DOM with bounded five-second retries for one minute, then use five-minute sampling. Restart on channel navigation, preserve valid samples during transient DOM gaps and retain pending joins on routine refresh.

## 0.22.25 — Restore Twitch viewer-count refresh
- Fix the automation timer synchronization accidentally clearing the independent five-minute viewer-count timer immediately after startup and on settings/raid changes. Missing initial counts can now recover on the next scheduled sample, allowing percentage-based auto-join. Retain the five-minute sampling limit and disposal cleanup.
- Add a timer lifecycle regression test covering repeated synchronization and disposal.

## 0.22.24 — Bounded titlebar settings preview
- Constrain provider columns and wrap the titlebar preview into responsive rows with continuation ellipses. Preserve drag-and-drop and keyboard ordering without horizontal page overflow.

## 0.22.23 — Viewer-based auto-join and compact Twitch settings
- Replace absolute message thresholds with configurable minimum/maximum viewer percentages. Read the displayed viewer count on startup and once every five minutes per Twitch window, with no API calls or viewer-count mutation observer. Round the randomized percentage threshold up to whole distinct chat users; wait when the count is missing or belongs to another channel. Retain jitter, chat freshness safeguards and per-slot cooldown. Compact range fields into a responsive two-column grid and place Audio alongside Auto-join. Restore missing release history.

## 0.22.22 — Configurable Twitch auto-join ranges
- Add minimum/maximum jitter in seconds and absolute distinct-user message thresholds. Apply setting changes to open Twitch windows, cancelling pending joins. Include the complete 0.22.21 update.

## 0.22.21 — Provider alignment and Anarchy grouping
- Align provider lists, counters and previews. Expand path/URL fields and replace Paramount+ examples with neutral placeholders. Group Playback, Subtitles and DVD Anarchy together; place Director, Frequency and Intensity first, followed by compact effect controls.

## 0.22.20 — Settings navigation and progressive explanations
- Add category icons, breadcrumbs, selected-navigation states and an in-place explanation toggle. Refine settings cards and active states while retaining the dark design.

## 0.22.19 — Remaining compact settings
- Compact Quality, Upload date, Auto Like, Safe mode, Seven Seas and Settings Search; unify fields and responsive columns.

## 0.22.18 — Display, Appearance and Player settings
- Compact these categories with inline display selectors, parallel player switches and consistent controls; retain stacked layouts on narrow panels.

## 0.22.17 — Automation, Cleanup and Twitch settings
- Add responsive group columns, compact cards, wrapped sleep-timer choices and parallel Twitch automation controls.

## 0.22.16 — Playback, Audio and Subtitles settings
- Use panel-width-based columns and consistent compact controls in these three categories.

## 0.22.15 — Providers, Anarchy and Diagnostics layouts
- Introduce parallel provider lists, compact cards, multi-column effects and panel-width-based Diagnostics columns with reduced spacing.

## 0.22.14 — Shared subscription pricing
- Restore editable prices and billing intervals in Subscriptions settings, synchronized bidirectionally with the existing Finance overview through shared storage. Compact subscription settings cards.

## 0.22.13 — Visual provider ordering
- Add drag-and-drop list and preview ordering for Dashboard and horizontal Titlebar buttons, keyboard reordering and provider selection counts. Use Anarchy colors for visual-effect switches.

## 0.22.12 — Restore Landing subscription appearance
- Restore the original compact Landing subscription panel. Retain separate subscription settings and use existing Finance data for prices and billing cadence.

## 0.22.11 — Configurable subscriptions
- Add a dedicated Subscriptions settings category with provider selection, editable billing URLs and automatic/manual entries, including custom providers. Initially revise Landing subscription rows; that visual change is reverted in 0.22.12.

## 0.22.10 — Persistent provider backgrounds
- Preserve the last visible provider background on Landing and Dashboard, including Music, Mangayomi and custom providers, independently of playback restoration.

## 0.22.9 — Provider background resolution
- Share background resolution between Landing and Dashboard. Include YouTube Music in the rebuilt Landing registry; resolve native Mangayomi and custom artwork keys, including Onionplay.

## 0.22.8 — Music split proportions and native colors
- Set the YouTube/Music split to 60/40 and scale the inset divider proportionally. Share the full default YouTube red native theme palette while preserving user overrides.

## 0.22.7 — Shared YouTube and Music button
- Introduce a shared YouTube/Music provider surface with separate click zones, inset divider and matching default red. The initial 70/30 split is superseded in 0.22.8.

## 0.22.6 — Dashboard bundle hotfix
- Repair the shipped Dashboard bundle and add bundle startup/order regression coverage.

## 0.22.3 — Correct hang timing and capture delayed heartbeats (2026-10-30)
- Fix the diagnostic timestamp race which turned a concurrently refreshed heartbeat/UI tick into a false ~4.29-billion-ms gap. Snapshot shared timestamps before reading the clock, clamp negative modular differences and use one immutable progress observation for logging and trigger decisions.
- Track heartbeat receipt time, sender time and transport delay together. A sustained sender age >=15 seconds with >=5 seconds measured arrival delay now requests capture even when queued heartbeats keep arriving. Missing-heartbeat/UI stalls retain the 30-second threshold.
- Confirm captures with two timely watchdog observations; require two healthy observations for recovery. Detect wall-clock discontinuities and suppress clock-dependent transport triggers for 60 seconds. Revalidate progress before consuming dump quota.
- Store an incident sidecar beside the dumps with trigger snapshot, filenames, capture results and completion progress. Corrected v3 attempt markers do not inherit the exhausted quota caused by 0.22.2 false alarms. Existing dump retention and size/time limits remain.
- Portable tests execute the source timing expressions through a small C#-to-JavaScript syntax adapter. 100,000 concurrent-update cases plus wraparound, backlog, clock and recovery scenarios pass. Local replay of the supplied 341 unique observations produces one capture request at the actual delayed-heartbeat episode instead of the earlier timing-race false alarms. Windows-native equivalents are included in the guarded installer; Windows compilation/runtime were not run in this environment.
- Reinstall through native/install-hang-diagnostics.cmd, reload the extension and restart Opera GX. No induced browser freeze or manual reproduction is needed. This release repairs evidence collection, not the underlying browser overload.

## 0.22.2 — Independent native hang diagnostics (2026-10-29)
- Replace the ThreadPool heartbeat timer with a dedicated native recorder thread. Every five seconds it samples command/reader/stdout/UI progress, actual overlay visibility, claimed window responsiveness, and CPU/memory/process counters without waiting for the host state lock or Opera IPC.
- Keep one minute of samples in memory; flush them on a heartbeat/UI stall. Persist healthy snapshots every minute, visibility decisions, recovery and host lifecycle events alongside existing bounded performance JSONL. Heartbeats include a sequence and sender timestamp; receipt and completed processing are measured separately.
- After two timely watchdog observations of a >=30-second stall, attempt filtered stack/thread minidumps of up to two claimed Opera browser processes and the host in separate helper processes. Ten-second timeout per dump, 64 MiB acceptance limit, two capture batches/day, ten-minute cooldown and bounded retention. No browser process is killed or restarted. Dumps remain local and may contain private data.
- Reinstall the titlebar native helper and reload the extension. No confirmed freeze fix: this release collects evidence during the next incident. See docs/HANG-DIAGNOSTICS.md for installation, output and test coverage.

## 0.22.1 — Visual Anarchy rendering reliability (2026-10-27)
- Correct four visual effects that could be ineffective in real player layouts: Zoom, Gravity and Aspect Ratio now use Chromium's individual `scale`/`rotate` properties instead of modifying the provider-owned CSS `transform`; their random values cannot silently land near the identity at normal intensity.
- VHS uses stronger visible scanlines plus a video-level filter and jitter fallback. Overlays are inserted inside a non-video fullscreen element so they appear in the browser's fullscreen top layer; native fullscreen `<video>` falls back to the video-level effect only.
- Boss Fight selection now picks 2–3 distinct enabled effects through one event timer (12% event chance); scale/rotate/translate compose and never spawn separate effect loops.
- Expanded the simulated player test to exercise every individual effect, native/container fullscreen VHS, Boss Fight, exact style restoration, and timer teardown. These tests do not replace live Opera GX playback testing.
- No changes to the already validated Mangayomi hard-kill, native helpers, Twitch, titlebar, Compact layout, or Seven Seas gating. No background artwork is packaged.

## 0.22.0 — Native process kill and Visual Anarchy Director (2026-10-27)
- Explicit **Kill Mangayomi (process)** under General → Providers. Unlike the existing `hide`, this invokes a dedicated Native Messaging `kill` action that targets only the exactly configured Mangayomi.exe, uses Windows taskkill /PID /T /F for child processes, and verifies no matching process remains. Requires direct user confirmation. Available in both Wide and Compact settings; when active, returns the shell to YouTube. The global skull Kill also issues this action. Never automatically terminates the app on ordinary provider switching.
- The runtime command is limited to managed Dashboard senders; `kill` remains possible with Seven Seas disabled (necessary for cleanup) while starts, lookups and navigation remain gated. Stremio is a future integration, not a kill target yet.
- Add **Visual Anarchy Director** under General → Anarchy: six optional effects (Zoom, Deep Fry, VHS, Color, Gravity, Aspect), frequency 60–120s / 20–60s / 5–15s, intensity and Boss Fight stacking. Defaults off. Single scheduled timer per player document; active/visible/playing provider only; restores original inline style properties and removes VHS overlay when turned off or inactive. Existing Playback/Subtitle/DVD Anarchy remain separately configurable.
- Add source contract tests and a simulated player timer/style regression. C# native code must still pass Windows Add-Type compilation and live Opera integration tests; node source tests cannot prove this. Retain Seven Seas runtime gates, Compact/Wide layouts, wallpapers and existing watchlist data unchanged.
- TitlebarNativeHost exit-on-Opera-termination and Twitch-related all-window freeze diagnosis remain separate follow-ups; no changes to either native titlebar or Twitch in this release.

## 0.21.31 — Compact search polish, unified TMDB + AniList, and Seven Seas runtime gate (2026-10-26)
- Reflow the Compact search header into separate rows for source tabs, summary and responsive filter chips in **16:9 and 16:10**. Prevent FMHY's horizontal scrollbar, clipped text and miniaturized filters; keep existing exterior panel geometry, provider rail and gutters.
- Replace the TMDB and AniList source tabs with **Media · TMDB + AniList**. A single query searches both catalogs and displays grouped, clearly attributed results in the same panel; five combined multi-select filters (Movies, Series, Anime, Manga, Novels) filter cached entries without extra requests. TMDB remains first; AniList entries retain their independent local Library saving and native Mangayomi action (when unlocked). Failures and missing TMDB credentials don't suppress AniList results.
- Introduce **General → Seven Seas** (off by default) with the wording “I acknowledge the existence of the seven seas” and a clear third-party-content responsibility disclaimer. Until explicitly enabled, FMHY's search tab is disabled and its index requests are refused before HTTP; Mangayomi's provider controls are disabled and native show/search/open commands are rejected in the background process. Clean-up `hide` remains available; revocation while active switches away. The native Titlebar synchronizes its provider buttons to the gate. Existing provider configuration persists for later opt-in; this is not a copyright or content-availability guarantee.
- Prepare this shared gate for optional future Stremio integration; Stremio itself is not integrated in this version. No new permissions, C# modifications, Flutter builds or background image files.
- Add tests for gate enforcement on actual host/network actions and unified search when TMDB is not configured. Opera GX Compact visual and Windows native window lifecycle verification remain pending. The previously reported TitlebarNativeHost-after-Opera-exit issue remains deferred to a separately tested native patch.

## 0.21.30 — Compact Home layout parity (2026-10-26)
- Remove the Subscriptions card from the Compact Dashboard HTML for both **16:9** and **16:10**. Wide Landing subscriptions and stored account data remain unchanged; the shared Landing runtime tolerates an absent compact subscription UI and makes no Compact subscription storage reads.
- Extend Compact Watchlist/Search and the left provider rail to **exactly the former subscriptions card bottom edge**. Preserve each aspect ratio's previous outside margins, controls gap and horizontal column separation. Grow provider rail widths from 270→306 CSS px (16:10) and 304→352 CSS px (16:9), moving media to the right without sacrificing its existing right inset.
- Change Compact's fixed five-row provider geometry to a **1–7-pin adaptive single-column grid**. Row heights and gaps follow the available rail height; provider data/order/visibility are still read from the existing shared Wide provider registry. Handle an empty rail safely.
- Native Titlebar already honors the shared provider order/visibility/colors and works in Compact through `ComposeLeftButtons(compact, DynamicProviderButtons, …)`; no second titlebar config or native C# change introduced. Changes to either surface still propagate from the same General → Providers settings.
- Keep the performance blackbox, Mangayomi, Discord, Twitch, background artwork and Wide Dashboard untouched. Browser-level visual verification on a 16:9 and a 16:10 machine remains pending; Node regression coverage validates shared registry counts 1–7, missing subscription nodes and geometry contracts. No native installer required.

## 0.21.29 — Persistent performance black box (2026-10-25)
- Record renderer timer stalls, long tasks, delayed background heartbeat callbacks and native overlay stalls as low-volume performance incidents. Only visible Landing/Dashboard pages are sampled; no extra polling of provider tabs.
- Add an independent native heartbeat-gap detector to capture >30s missed worker heartbeats even while a browser renderer cannot report its own freeze. This is a hint rather than proof of a UI hang; sleep/background suspension can look similar.
- Append JSONL to `%LOCALAPPDATA%\StreamShell\Logs\performance-YYYY-MM-DD.jsonl` via the native titlebar helper, with UTC timestamp, source, kind, duration and PID; avoid URLs, titles and private content. File survives restarts; daily log rotates at 4 MiB and 14-day retention is enforced at helper startup.
- Keep a bounded fallback of 240 incidents in `chrome.storage.local` if the native helper is unavailable. Retain existing flight recorder behavior and add the log location to Dashboard Diagnostics.
- **Requires updating/reinstalling the existing titlebar native helper**; use `native/tests/compile-titlebar-host.ps1` as a no-install compiler check first. No Mangayomi/Flutter rebuild, new permissions or background image files.

## 0.21.28 — FMHY category-first discovery (2026-10-23)
- FMHY Area chips now initiate browsing without any text query. Choosing Gaming shows resource suggestions immediately, clears stale text from a previous source search, and typing afterward narrows the current categories.
- Add one **Gaming** chip indexing both upstream `gaming.md` and `gaming-tools.md`, while preserving all nine existing areas, native link safety and the small marked offline fallback (which now also includes a few Gaming entries).
- Promote resources explicitly marked ⭐ by FMHY in category browsing; do not present these community picks as objective ratings or guarantees. Text searches still prioritize title relevance.
- Area and Kind selections combine as before (OR within a group, AND between groups). Result browsing is now paginated in 60-item increments with **Show more** instead of silently truncating categories.
- Correct loaded-area counts for Gaming's two source documents. Cache directory results locally, preserve external opening and Direct saving, and leave TMDB, AniList, Mangayomi and native helpers unchanged. Wide and Compact parity plus dedicated category browse regression coverage.

## 0.21.27 — FMHY Discovery 2.0 and search multi-select (2026-10-23)
- Reorder the Search panel tabs to TMDB → AniList → FMHY across Wide and Compact, retaining TMDB as the default.
- Add always-visible, independent multi-select search filters for TMDB Movies/Series and AniList Anime/Manga/Novels. Empty selection means all types; multiple chips combine with OR; toggles render from cached results without another API request.
- Expand FMHY's live curated Markdown index from 4 to 9 media-relevant areas (Video, Reading, Audio, Video tools, International, Downloads, Torrenting, Learning, Web tools). Preserve document isolation, HTTPS-only links and the packaged limited offline excerpt.
- Introduce FMHY Discovery facets (Area and Kind), derived site-type classification, title-first relevance scoring and community-star indicators. Show the number of successfully loaded FMHY documents; never represent individual websites as confirmed availability for a media title.
- Continue opening FMHY links in Opera or saving them under Direct; no change to Mangayomi, native helper, Titlebar or Dashboard overlays. All background artwork remains local.
- Add regression tests for FMHY category/type multi-choice, cached TMDB filter changes, and source ordering.

## 0.21.26 — Mangayomi delayed window acknowledgement (2026-10-23)
- Restore clipboard copying for Shift+left-click before switching to the native Mangayomi app; a normal click still searches installed sources inside Stream Shell without touching the clipboard.
- Prevent misleading errors when `/v1/open` has already accepted a selected result but Flutter has not yet created its main HWND. Show "opening" status, poll the non-launching native `status` action, and reveal the existing fork when a valid window becomes available. Cancel delayed reveal if the user changes providers.
- Remove the unverified "Update both the fork and native helper" suggestion from all result-opening errors.
- Added delayed-window, failure and cancellation regression coverage. No native C#/Flutter binary changes in this release.

## 0.21.25 — Mangayomi first-click background lookup (2026-10-23)
- Fix `MANGAYOMI_DIRECT_SEARCH_UNAVAILABLE` when no Mangayomi process was running: Native Messaging helper now starts exactly the configured patched EXE minimized and waits up to 40 seconds for its server to become ready, without requiring a Flutter HWND.
- Bind HTTP bridge access to the PID of the actual running fork, instead of trusting an old `mangayomi-bridge.json` left behind by a terminated application.
- Local search no longer depends on the URI association used for the legacy global-search route, and never silently falls back to the stock installation.
- Propagate precise bridge startup errors into the Stream Shell UI; the former generic manual-start prompt was misleading. Normal/Shift click semantics and result-opening flow unchanged.
- Added regression for cold lookup, process identity and background-only behavior. Windows C# Add-Type compilation and real Flutter startup remain subject to an on-device validation.

## 0.21.24 — Mangayomi Native Messaging C# scope-isolation fix (2026-10-23)
- Fix the further PowerShell `Add-Type` C# compiler failure: `CS0136`, `positioned` redeclared in the nested `open-result` branch and later in the enclosing `Main()` scope. The earlier v0.21.23 rename was incomplete.
- Move selected-result navigation into its own `HandleOpenResult` method so the specialized result placement locals cannot clash with generic show/search positioning locals, including on the older compiler used by Windows PowerShell.
- Tighten the regression guard to demand full method isolation instead of checking a subset of conflicting variable names. The staged installer is unchanged, so failed compilation cannot replace a working executable.
- Source-only JS/structural checks are not equivalent to running Windows C# compilation; the Windows compile smoke test is still required. No Flutter/fork rebuild required for this host-only change; no backgrounds shipped.

## 0.21.23 — Mangayomi native host C# compilation hotfix (2026-10-23)
- Fix a C# variable-shadowing error in the `open-result` branch of `StreamShellMangayomiHost.cs` that prevented PowerShell `Add-Type` compilation (`left`/`top`/`width`/`height` local declarations in nested and enclosing blocks).
- Give selected-result positioning distinct local variable names; preserve the existing `show`, `lookup`, `open-result`, `hide` and `status` behavior.
- Keep the staged native host installation and failure-safe checks from v0.21.22. On compilation failure, no new host EXE is installed and registry entries may still point to a missing EXE.
- No Flutter/Mangayomi fork rebuild required for this host-only fix; an older incomplete fork build for exact result navigation is an independent task.
- No local wallpapers/backgrounds shipped; JS extension UI and dashboard/diagnostics unchanged.

## 0.21.22 — Mangayomi Native Messaging host installation recovery (2026-10-23)
- Repair the installer failure mode in which the existing StreamShellMangayomiHost.exe was deleted before the updated C# host successfully compiled; Chrome/Opera then reported "Specified native messaging host not found" with a valid registry key and manifest but no executable.
- Compile the Mangayomi host to a temporary EXE first, verify that it exists, then install it. Preserve/restore the previous executable on a failed replacement, verify the final EXE/registration, and surface build errors in the invoking terminal.
- Install in HKCU/LOCALAPPDATA without UAC (no HKLM write required), preserve the registered extension ID unless explicitly overridden, and write a BOM-free UTF-8 host manifest.
- No Flutter rebuild, no new provider UI changes, no modifications to the shared Titlebar/Discord helpers, and no local backgrounds shipped.

## 0.21.21 — Mangayomi magnifier click mapping and safe fork rebuild (2026-10-23)
- Swap the Mangayomi card magnifier actions: ordinary LMB searches sources via the opt-in bridge and renders results in the existing LEFT Search panel; Shift+LMB only switches to native Mangayomi. Neither action performs an implicit clipboard copy.
- Preserve selected-result navigation (requires a successfully rebuilt v0.21.20+ fork and updated native helper), per-source results UI, and single-panel ownership.
- Prevent another wasted Flutter build when its own Windows Release exe is still running: the build script detects the exact patched EXE path and exits with the PID before expensive code generation or DLL copy. Leave other Mangayomi installs untouched.
- Rebuild Landing and Compact JS bundles; keep Dashboard/Diagnostics on the right and omit personal wallpapers from ZIP.

## 0.21.20 — Multi-select Library and exact Mangayomi source opening (2026-10-23)
- Replace the Library's expanding "All types" menu with permanently visible, multi-select Movies/Series/Anime/Manga/Novels chips in the contextual header. Selecting none means show all; selecting multiple combines the chosen types. Preserve TMDB/AniList paired cards and single-type manual Add.
- Eliminate the transient legacy "Saved locally…" subtitle by drawing filters before awaiting Library cache refresh. Remove obsolete filter-toggle styling.
- Source-search bridge now retains the genuine MManga objects (per-source) for a bounded 15-minute lookup window, issues opaque random result IDs, and accepts authenticated POST /v1/open; its callback calls Mangayomi's existing pushToMangaReaderDetail instead of reopening Global Search. No caller-provided website URL is opened.
- Stream Shell supports landing-mangayomi-open-result -> native host open-result -> authenticated fork callback. On a successful selected hit, the Windows app is brought to the LEFT pane; older patched builds receive an explicit compatibility/error message.
- Upgrade the source-patch installer to support existing v0.21.17-v0.21.19 checkouts idempotently, and recover the VS Build Tools 2026 CMake install-prefix problem using an incremental INSTALL in the user's build directory.
- Fork recompilation and native-helper reinstallation are required to test exact in-app navigation. Source-level tests have run; Flutter/Windows builds must run on Windows.
- No wallpapers/backgrounds in the ZIP, no Direct/watchlist record migration, no Discord/Twitch/Titlebar changes.

## 0.21.19 — Search & Library UI consistency
- Library media-type filter moved to the contextual header line below Library / Continue / Recent / Direct; categories expand horizontally to the right.
- Mangayomi source results and selected details restyled to use the existing media-panel visual language.
- Direct navigation to an individual source result is not yet supported by the current native bridge.

## [0.21.18] — 2026-10-23 — Mangayomi results in Search panel (phase 1)
- Render native source-lookup responses directly in the left Landing search/watchlist panel, not full-screen fixed dialogs.
- Stop broadcasting duplicate result dialogs to the Wide Dashboard; Settings and Diagnostics intentionally remain on the right Dashboard.
- Stop the JS lookup path from switching to Mangayomi before requesting results. Preserve normal-click clipboard handoff.
- Present searchable source groups, relevant title sorting, optional art and selected-hit details. Exact result navigation is pending a bridge API and is intentionally not falsely claimed.
- Remove the fork's automatic Flutter global-search navigation after lookup (requires a new patched Mangayomi build for this change to take effect).
- Do not modify native executable host or provider asset directories.

## [0.21.17] — 2026-10-22 — Mangayomi optional source-search fork bridge
- Added opt-in authenticated localhost Dart search service for the user-installed Mangayomi extensions and a separate Windows Flutter build kit.
- Added native-message broker to return per-source search result JSON to Stream Shell; stock Mangayomi keeps clipboard fallback.
- Explicit per-user bridge activation, bounded search concurrency, per-source empty/error states and no automatic source linking.
- No bundled Mangayomi binary and no changes to Windows titlebar, Discord or Twitch.

## [0.21.16] — 2026-10-22 — Guard unregistered Mangayomi deep links
- Fix experimental Shift+click opening the Windows "Get an app" / Microsoft Store dialog when the `mangayomi://` protocol has not been registered by a patched Windows application.
- Require both a verified per-user protocol handler for the running Mangayomi.exe and a separate explicit patched-build opt-in marker before sending an external URI to Windows ShellExecute.
- Fall back to the working title-copy + open-Mangayomi handoff when direct search is unavailable; do not report the fallback as a completed direct search. Add opt-in setup instructions and focused regression coverage.
- Preserve normal click, owner/Z-order and Titlebar, right Discord/Twitch, metadata/library and wallpapers. No Mangayomi fork binary is shipped.

## [0.21.15] — 2026-10-22 — Experimental Mangayomi Global Search Deep Link
- Shift+click Mangayomi search to use patched app native `mangayomi://global-search` URI; stock-app normal click unchanged.
- Added upstream Dart source patch and exact limitations. No results are returned to Stream Shell yet.

## [0.21.14] — 2026-10-22 — Mangayomi Global Search handoff (bridge stage 1)

- Add a one-click, source-aware title-to-clipboard handoff from AniList search results and combined/manual Anime/Manga/Novel Library entries, then open the existing Mangayomi left pane. Users paste into Mangayomi Global Search; no UI automation or fabricated source results.
- Document that upstream Mangayomi currently lacks an external Global Search deep link/API and that automatic source results require a Mangayomi-side bridge/fork first.
- Preserve linked TMDB/AniList records, Native helpers, Titlebar/Twitch/Discord, wallpapers and Custom Provider assets. No new permissions or data schema.

## [0.21.13] — 2026-10-22 — Automatic AniList/TMDB cross-source pairing on save

- On a TMDB watchlist save, optionally look up a unique matching anime on AniList and append its cover, rating, episodes and metadata as an independent linked source record.
- On an AniList anime save, optionally look up the matching TMDB TV/movie ID and add it to the Watchlist to expose the existing JustWatch/DE provider availability; requires the already-configured TMDB token.
- Do not slow or undo the initial save, do not auto-merge uncertain titles, do not scan manga/novels for TMDB results, and check that the primary entry is still saved before writing the secondary one.
- Preserve existing 0.21.12 linked-card layout, all source records, imports/exports, Windows native window helpers and personal wallpapers.

## [0.21.12] — 2026-10-22 — TMDB + AniList unified Library cards
- Link uniquely matched Anime/TMDB records by normalized title, compatible format and exact release year into one Library row without modifying either saved database.
- Keep TMDB provider availability and selection while showing AniList covers, metadata, and Mangayomi launch on the same card. Suppress duplicate counts and keep linked titles discoverable through both Series and Anime filters.
- Avoid guessing when years or titles do not match, ambiguous links exist or a manga/novel differs from an anime adaptation. Import/export and both source records remain intact.
- Add cross-store identity/linking regression coverage; no titlebar, native helper, streaming, or background changes.

## [0.21.11] — 2026-10-22 — AniList metadata, enriched Library and unified sorting
- Add a third built-in Landing search tab for AniList alongside TMDB and FMHY in Wide/Compact with public, bounded GraphQL lookups (no account).
- Show cover/title/year/score/episode/chapter metadata, optional detail and local save. Detail lookup is best-effort; no streaming availability is inferred from AniList.
- Enrich independent local Anime/Manga/Novel records by AniList ID; upgrade matching manual records in place, suppress duplicates and sanitize image URLs. Extend existing v4 `externalMedia` export/import compatibly; untouched TMDB watchlist and native Mangayomi processes.
- Display cover and metadata in Library cards; share sorting across TMDB and external entries. Retain four top-level Library tabs and neutral Stream Shell controls.
- Add focused AniList API, library-migration, and Wide/Compact wiring tests. Do not modify Twitch/Discord/Titlebar or include personal backgrounds.

## [0.21.10] — 2026-10-22 — Mangayomi native IconCache preload and wordmark sizing
- Fix the root cause of the missing Titlebar artwork: preload Mangayomi's installed monochrome PNG on native startup, like all five original providers. The dynamic built-in's C# icon definition was present, but its bitmap had never been registered in `ButtonIcons`.
- Leave the static Titlebar button array unchanged to preserve positional indexes and existing Twitch/Discord/window behavior.
- Tighten the Mangayomi Dashboard wordmark viewbox and make the icon self-contained when loaded as an SVG image; standalone traced logo remains unchanged.
- Add a regression that follows the actual native PNG load -> Bitmap cache -> painter path.

## [0.21.9] — 2026-10-22 — Mangayomi titlebar monochrome icon and repo-font wordmark
- Replaced the temporary Mangayomi provider art with the user-supplied converted SVG logo.
- Rebuilt the native Titlebar PNG from the existing red Mangayomi logo as a monochrome icon and kept it wired through the built-in provider path.
- Refreshed the Mangayomi wordmark to use the repo font family naming (OpenDyslexic) in the SVG asset.

## [0.21.8] — 2026-10-22 — Mangayomi official branding assets
- Replaced the temporary Mangayomi provider art with a repo-inspired SVG logo, updated SVG wordmark and refreshed monochrome Titlebar PNG icon.
- Kept the existing provider-state wiring so Dashboard and Titlebar continue to treat Mangayomi like the built-in providers.

## [0.21.7] — 2026-10-22 — Mangayomi branded Dashboard and native Titlebar states

- Replace the initial Mangayomi placeholder M icon with a Torii-style Mangayomi identity (provider SVG, monochrome native icon, Dashboard wordmark) and add the subdued red app accent. In Wide, selected native LEFT Mangayomi drives the Dashboard's visual theme/wordmark rather than displaying the stale previously selected web provider; preserve `activeProvider` and all five browser adapters.
- Make native `IsActionActive()` include `mangayomi`, which enables the existing standard Titlebar active fill/icon opacity. Hover remains the exact same existing pipeline, now with a dedicated Mangayomi chrome palette (user override still respected). No special focus/Z-order/owner or Discord/Twitch changes.
- Add focused branding/theme/asset regression, rebuild dashboard bundle, update release docs. Reinstall common Titlebar helper only. Do not bundle wallpapers or custom artwork; no GitHub push.

## [0.21.6] — 2026-10-22 — Mangayomi exit/hide handoff and Titlebar native button pinning

- Fix native Titlebar button pinning: the background already serializes `mangayomi` but the C# `TryApplyProviderConfig()` allowed-ID regex rejected the entire payload. Add this one known native-app identity to the native allowlist and a matching built-in icon/button. Ship `native/titlebar-icons/mangayomi.png` (rasterized from the existing bundled SVG), and install it alongside the other Titlebar icons. No generic arbitrary native action support.
- Fix Mangayomi remaining visibly detached when switching **from** it using a Titlebar left-provider button: `SW_MINIMIZE` alone does not reliably park an owned Flutter HWND during owner-graph release. Hide the identified real HWND with `SW_HIDE` plus a bounded Win32 hide fallback and report failure instead of pretending it disappeared. Keep the Mangayomi process alive and **reacquire the hidden top-level Flutter HWND by exact process ID** on the next open, since `Process.MainWindowHandle` may become zero when hidden. Do not alter Discord, Twitch, the right Dashboard, the native Win32 owner graph or other provider transitions.
- Log successful/failed Mangayomi park attempts in the flight recorder. Add regression checks for the native Titlebar ID contract, installed PNG, payload and hidden Flutter window discovery. Rebuild background bundle, update docs and packaging; no GitHub push; live Windows test still required. Reinstall **both** Titlebar and Mangayomi integration helpers for changed C# binaries.

## [0.21.5] — 2026-10-22 — Native LEFT owner graph for Mangayomi; search clear-X

- Replace the unreliable *one-shot focus raise only* as primary integration with a native Window OWNER relationship while **Wide LEFT Mangayomi** is selected. TitlebarHost detects a real pane-filling `Mangayomi` HWND and temporarily associates it with the explicitly claimed Opera Landing anchor. Windows reorders the app with the Stream Shell owner group when the user clicks RIGHT Dashboard, as it does for Discord. The original HWND owner is restored when Mangayomi is deselected, its window changes, or the TitlebarHost shuts down. No global `HWND_TOPMOST`, no forced input focus, no change to Discord/Twitch/Compact. Existing focus `raise` stays as a bounded fallback. Requires reinstalling shared Titlebar Helper; real Windows acceptance remains essential.
- Adjust the managed Mangayomi Wide top inset from 3 to **6 px**, with corresponding height reduction so the bottom boundary is unchanged. The Mangayomi integration helper executable does not change because JS sends geometry.
- Restore reliable clear-X visibility in the TMDB/FMHy search field independently of source tabs: JS keeps the hidden state and ARIA updated, and CSS value-based fallback enforces Wide/Compact visibility without overlapping the panel tabs.
- Add owner-graph scope/restoration, clear-X and geometry regression checks; rebuild generated bundles; update architecture, TODO and release notes. Backgrounds/custom artwork excluded, no GitHub push.

## [0.21.4] — 2026-10-22 — Mangayomi focus parity, caption alignment, Landing search tabs

- Fix Wide LEFT Mangayomi falling beneath Landing when the user clicks RIGHT Dashboard: use native `raise` command (`HWND_TOP`, `SWP_NOMOVE|SWP_NOSIZE|SWP_NOACTIVATE`) on a debounced, current-state-validated right Dashboard focus/activation. Do not steal focus, restore minimized windows or affect Discord/Twitch. Keep the v0.21.3 Mangayomi-only titlebar Z-order exception.
- Adjust Mangayomi's managed Wide window geometry by 3 px down and 3 px shorter to avoid losing top content pixels under the Stream Shell overlay. Live Win32/Flutter verification required.
- Replace search-field TMDB/FMHy selector with native Stream Shell `library-tab` controls within the SEARCH PANEL header (Wide + Compact). The clear-X is unobstructed. Header widgets persist through results, empty states and TMDB token setup.
- Collapse Library's secondary media type chips under a single `All types` filter disclosure, preserving Movies/Series/Anime/Manga/Novels, sorting, manual add and Watchlist data. No additional source selection dropdown.
- Add focus/host and Wide/Compact panel regression tests; update manifest, README, structure contract, TODO and release notes. Reinstall Mangayomi integration helper only; no change to shared Titlebar or Discord binaries. No wallpapers/custom artwork included.

## [0.21.3] — 2026-10-22 — FMHY card alignment, unified Library controls, Mangayomi chrome Z-order

- Fix FMHY resource cards: use the same three-column DOM contract as Direct Links rather than squeezing the title into the 34px launch-icon column. Restore full-width titles, readable hosts/descriptions, consistent launch/save buttons and Stream Shell styling in Wide and Compact. Exclude section-jump links from site results.
- Simplify Library: the category chips are the only media-type choice. Select Anime/Manga/Novels to add a manually saved title of that type; remove duplicate OS-native type dropdown and purple control theme. TMDB/movie/TV storage, search, sort and export remain unchanged.
- Mangayomi native Titlebar: v0.21.2 exempted the app from foreign-occlusion suppression but did not reassert chrome above an already raised native window. Add wide-only, process- and geometry-scoped Z-order repair for left backdrop and left titlebar without reordering Discord/right pane/other applications. Requires reinstall of shared Titlebar Helper and real Windows verification.
- Update version, release notes, architecture/decision log and regressions. No change to Mangayomi/Discord integration host installers, Twitch or Raid Guard, wallpapers or custom artwork.

## [0.21.2] — 2026-10-22 — FMHY Search, Mangayomi Titlebar Exception, Integration Layout

- Move application-specific Discord and Mangayomi Windows C# helpers, installer/uninstaller scripts and compile smoke tests from `native/` to dedicated `integrations/discord/` and `integrations/mangayomi/` folders. Shared Windows Titlebar infrastructure stays under `native/`. Uninstallers now remove only their own helper files, not the common `NativeHost` folder.
- FMHY: search descriptions from FMHY Markdown list items, not only site names/headings; render result descriptions. Add small source-grounded fallback directory if GitHub Markdown cannot be reached, clearly labeled as an offline excerpt. No title-level TMDB matching implied.
- Mangayomi: only in Wide `leftMode=mangayomi`, reuse the existing explicitly claimed Landing HWND as left chrome anchor and exempt a matching pane-sized Mangayomi Win32 process window from the foreign-window suppression check. Discord and unrelated foreign windows keep the previous suppression behavior. Windows visual test required.
- Update helper paths, Windows CI compile paths, README, structure contract and regressions. Native Titlebar helper must be recompiled/reinstalled for the C# overlay change.

## [0.21.1] — 2026-10-22 — Mangayomi: keep Wide Shell visible when native LEFT app activates

- **Windows live report:** Mangayomi launches successfully, but the Stream Shell Dashboard minimizes alongside the previous LEFT Landing. Root cause in `showMangayomi()`: minimizing Landing also minimizes Windows owner-dependent shell windows because Wide Landing is the native Alt+Tab anchor.
- Keep the Wide Landing window in its **normal state behind Mangayomi**, rather than minimizing it; restore an anchor left minimized by v0.21.0. After native activation, restore only the right Dashboard (unfocused) if Dashboard remains the selected right-hand mode. **Do not touch right Discord/Twitch, provider registry, Twitch player audio or raid guard.** Compact does not create a Wide Landing.
- Regression VM tests cover old collapsed owner state, Wide dashboard visibility, right Discord/Twitch isolation, Compact behavior and native-helper failure. `background.js` rebuilt from source; bundle parity and project checks rerun. **Windows native owner/focus behavior remains live-test pending.**
- Planned file organization: move Discord/Mangayomi-specific Windows helpers and installers out of `native/` and into `integrations/` in a separate future structure change; no installer/messaging path changes in this hotfix.

## [0.21.0] — 2026-10-21 — FMHY discovery, Mangayomi LEFT native app, mixed Library foundations

- **New minor line** for opt-in external projects. v0.20.40 Twitch Raid Guard remains unchanged; no experimental Twitch player audio restored. Existing Netflix/YouTube/Prime/Disney/Crunchyroll adapters, Discord right pane and Twitch A-D stay isolated.
- Landing and Compact Home add **TMDB/FMHy search source selector**. FMHY parses a bounded set of `fmhy/edit` source Markdown catalogs at search-time, caches six hours per page lifetime, indexes safe HTTPS links under headings, shows resource/host/category entries, opens in Opera and saves to existing **Direct** links. Does not infer movie-specific availability from directory entries; keeps TMDB token/search behavior intact.
- Provider Registry v3 adds `kind:native` / `id:mangayomi` with migration from v2. Mangayomi can be enabled, pinned in the up-to-seven Dashboard slots and independently shown in native titlebar; default both off. Adds a bundled lightweight Mangayomi SVG icon.
- **Left Native Helper** (separate `com.streamshell.mangayomi` host): launch/restore/position/hide/status using a strict `Mangayomi.exe` path or running process, optional configured executable path, Windows installation/uninstallation scripts. Native left activation parks Opera left providers/Landing, retains right mode; switching back from the left hides native app. No Discord helper rework.
- Rename `Official` watchlist tab to `Library`, add `All, Movies, Series, Anime, Manga, Novels` filters without adding main tabs. Keep legacy TMDB numeric watchlist untouched; new `StreamShellExternalLibrary` stores manually entered Anime/Manga/Novel titles in independent local storage. Button opens Mangayomi (not per-title deep link). Watchlist export format v4 includes `externalMedia`, import remains tolerant of v3/legacy formats.
- Tests: updated registry/dashboard layout expectations, FMHY parser / external library / native window isolation tests, Windows-native compile CI for Mangayomi, manifest/HTML and all five bundle parity. **Windows live Mangayomi HWND and titlebar overlay not proven.** Automated Mangayomi DB/API sync and exact chapter playback are future work.

## [0.20.40] — 2026-10-21 — Viewer raid banner opt-out; explicit raid-referral safety net

- Live Opera GX check: previous no-snapback Raid Guard stopped blocking deliberate channel navigation, but the existing UI-only handler missed an actual viewer raid. Primary cause: UI matching required an entire visible raid-labelled container AND labels like `Leave Raid`, while Twitch viewer banners can expose a simple `Leave` button; 12s cooldown ran even when nothing was clicked, and the generic fallback checked only every 30s.
- Rework deferred `providers/player/twitch-automation.js` with positively identified, visible raid banners (raid identity/text + visible actionable viewer opt-out); accept `Leave`, `Opt Out`, `Don't Join`, `Stay Here`, localized labels or existing `Leave Raid`/`Cancel Raid`; cooldown only on successful click. Targeted 1.5s fallback scans do not rerun heavy Marbles/Drops work. Include per-slot raid detection/opt-out Diagnostics.
- Narrow `background/src/05aa-twitch-workspace-v2.js` safety net: if and only if a protected slot switches to another channel with explicit `?referrer=raid`, restore its saved pre-raid URL once with 10s deduplication and emit a focused Flight Recorder event. Ordinary, unmarked Twitch link navigation is never redirected back, even immediately after a raid banner.
- Regression test `background/tests/twitch-raid-optout-positive-evidence.test.js` drives viewer Leave, unrelated Leave, hidden raids, cooldown and no-button cases; background VM confirms tag-only recovery, duplicate suppression, deliberate normal navigation and disabled guard. All other Twitch features untouched, particularly v0.20.39's full player-unmute rollback, automatic Chromium tab muting and Native.

## [0.20.39] — 2026-10-21 — Twitch player-audio rollback; Raid Guard fix preserved

- User accepts Twitch/Opera cold-start player muting as a Stream Shell quirk; fully revert experimental Twitch **in-page player-audio auto-unmute, UI/button clicking, first-playback probes, trusted-gesture recovery, periodic audit and Diagnostics** from v0.20.36–v0.20.38. Restore `providers/player/twitch-utility.js` **byte-for-byte to v0.20.35**. No replacement polling or speculative browser policy work.
- Preserve v0.20.36 raid fix: no old-channel URL snapback after deliberate user navigation; visible `Leave Raid` / `Cancel Raid` UI interception remains in deferred Twitch automation. Preserve all other post-v0.20.35 behavior, especially four Twitch windows, tab mute/Floating Bars, Points/Drops, Marbles, managed early CSS, maintenance refresh, Native mapping and renderer pacing.
- Replace the two now-invalid player-audio test implementations with required **raid-only/no-player-mute rollback** and **passive first-playback policy** regressions (preserve filenames for overwrite PATCH compatibility). Historical v0.20.36–v0.20.38 release notes remain for traceability but their audio claims are superseded. Update README/structure/decision register and patch/full archives.

## [0.20.38] — 2026-10-21 — Twitch first-playback autoplay audit / trusted recovery

- Live v0.20.37 log **proved** Twitch itself muted on initial playback: Stream slots B/C showed `Unmute (m)`, `video.muted=true`, `volume=0` while video continued playing; **11** synthetic UI-unmute attempts in each did not produce a single confirmed success. D briefly showed one confirmed unmute but became muted again. User observed unmuted UI during black-screen hydration, then muted from the first picture. Cold direct-channel restoration, not normal intra-Twitch user navigation, is the trigger.
- **No fake autoplay fix**: Browser/Twitch may require real user activation to play audio. Repeated `.click()` from isolated extension content scripts cannot manufacture a trusted gesture. Cap unactivated synthetic UI attempts to **2 per video** (previously up to 12), then record `autoplayBlockSuspected` and `lastResult=unmute-needs-real-site-gesture-or-policy`. Twitch stream playback continues silently for Drops; no video pause, tab unmute, global flags or permission rewrites.
- Add a **trusted pointer recovery** on verified managed Twitch Stream pages. If the user genuinely interacts with the page while the player is still muted, request one UI-unmute synchronously during the trusted event (rather than a later timeout). Respect intentional manual Twitch mute-button clicks. Result is confirmed only after a subsequent scan finds UI=`unmuted` and video unmuted.
- New independent `playerAudio` telemetry: first playing timestamp/UI/mute state, first muted observation after playing, latest media volume/mute state, saved Twitch `video-muted` / `volume` preferences, `autoplayPermission` (`navigator.userActivation`, optional `navigator.getAutoplayPolicy`), no-activation attempt count and user gesture recovery count. Stored preferences are **read-only** and can explain a genuine saved user preference vs autoplay fallback on the next real log.
- New VM regression reproducing rejected programmatic Twitch UI clicks followed by successful trusted pointer recovery; 0.20.36 raid guard still never forces URLs backwards. No extra DOM observers, no Native changes or changed 5.5s renderer lease / Twitch stagger / early CSS.

## [0.20.37] — 2026-10-21 — Twitch player mute UI / media state reconciliation

- Field log v0.20.36 shows the old player-audio repair claiming 2/2 successes per Twitch Stream while `video.muted=false`, but the user still sees Twitch's own mute icon. Direct document autoplay differs from opening a stream after visiting another Twitch page. Recognize Twitch's **UI state** as separate from the HTML video state: `Unmute` means muted even if `video.muted` is already false.
- Retry via Twitch's actual mute/unmute button and count success **only after later confirmation** that the Twitch control now reads `Mute` AND video is unmuted. Unknown UI no longer produces false positive success. Include independent UI state and verified-unmute counts in `playerAudio` Deep Diagnostics.
- Light, bounded 2.2s player UI scan for 120s after a verified Stream-slot admission (max 12 attempts per video); respect intentional trusted manual mute clicks; do not change browser tab mute/Volume Floating Bar, autoplay gate, raid guard (v0.20.36 now confirmed not to snap back), Native or Marbles. Add regression for the exact UI/media mismatch and hydrated player re-mutes.

## [0.20.36] — 2026-10-21 — Twitch player audio / raid navigation ownership

- Correct the long-standing duplicate-mute problem on fresh/periodic Twitch player loads: browser tab mute belongs to the floating bar, while the Twitch stream's own HTML video/UI mute is repaired during a bounded early startup/hydration window. No extra DOM observer or tab-mute toggles; expose `playerAudio` in Deep Diagnostics.
- Remove the old 45-second anti-raid background URL restoration. An arbitrary new Twitch channel may be a **deliberate user choice**, so `chrome.tabs.update({url:oldChannel})` is no longer allowed. Keep visible raid cancellation buttons without trapping users on their previous channels; old IPC remains a harmless compatibility endpoint.
- Add a regression covering initial player mute, Twitch re-mute, timer lifecycle, non-stream pages and no URL rollback. Retain early CSS, true code-splitting, popup stagger, Marbles history protection and all Native constraints.

## [0.20.35] — 2026-10-21 — Concurrent Twitch maintenance admission

- Check independent A-D stream-refresh alarms in parallel rather than serially blocking on four browser API calls. The previous Twitch startup alarm step cost ~567ms in the v0.20.34 cold-start log.
- Overlap alarm reconciliation with Native titlebar sync and existing staggered popup creation. Still await its completion before returning/showing the final Twitch transition result; no lost MV3 cleanup or fire-and-forget maintenance work.
- Confirmed in user field log: early Twitch CSS prevents visible stream reflow, zero actual reloads across all four tabs, all four lazy modules active/first-attempt, and Marbles replay batches correctly rejected.
- Add required regression test for alarm concurrency, page/stream reconciliation, failure recovery, and launch ordering. No other startup timings, CSS, HUD, extension permissions, native protocol or personal artwork changed.

## [0.20.34] — 2026-10-21 — Twitch startup layout stability / navigation audit

- Deliver passive, managed-Stream-only Twitch header/sidebar cleanup CSS at `document_start`, rather than injecting a second stylesheet from the late lazy HUD. The early kernel sets the slot marker after admission, and the HUD only refines it for auto/offline/fullscreen routes (including a bounded 14-second Twitch live-badge hydration hold).
- Diagnose actual Twitch tab main-frame reloads separately from DOM reflow: bounded `webNavigation.onCommitted` audit, per-slot Deep Diagnostics `navigationAudit`, and one Flight Recorder marker per confirmed `reload` commit.
- Keep deferred HUD/automation modules, Marbles history safeguards, Native mapping, A–D spacing and provider↔Twitch admission unchanged. Add required regression for CSS admission and navigation audit.

## v0.20.33 – Twitch Automation Physical Code-Split (2026-10-21)

- Move DOM automation (Marbles history/freshness parser and `!play` chat-submission controls, channel-point claims, Drops, raid DOM recognition and MutationObserver scans) out of the `document_start` `twitch-utility.js` into a **separate on-demand `providers/player/twitch-automation.js`**. Early utility shrinks from 1,157 to ~430 lines; heavy automation script (~760 lines) is not referenced in manifest content scripts.
- Keep managed Twitch identity, native compositor wake, covered-playback protection, navigation/raid opt-out, settings and lightweight per-slot diagnostics hot. Stage actual script injection after the existing A–D 650/1000/1350/1700ms delays; background validates Twitch top-frame + managed V2 slot and requires `sender.documentId` to pin injection to the requesting document (rejects requests without document identity). An early-to-late bridge registers automation once, forwards settings/slot changes, stops it on pagehide and supports bounded injection retries.
- Preserve Marbles v0.20.32 replay batch discards, 12s hydration guard, timestamp/order freshness checks, unique-user threshold and saved cooldown; continue Twitch points/Drops/raid and 30-second fallback only **after** injection. Core diagnostics remain callable before injection, and report the late module after registration.
- New regression for true lazy loading and admission, refactor prior staged-start and Marbles-history VM tests across both physical modules; native/HUD start paths unchanged. Deep v0.20.32 confirmed **three rejected chat history batches totaling 148 rows** (B 50/C 48/D 50), one legitimate Marbles autojoin on C and another successful cold provider→Twitch handoff. No regression observed by user; one v0.20.32 diagnostic snapshot had a pending Dashboard Native claim despite four Twitch claims confirmed.

## v0.20.32 – Marbles Live-Chat Freshness Admission (2026-10-21)

- Fix premature Marbles `!play` autojoin against slowly hydrated, historical Twitch chat. Extend the **Marbles-only** initial/channel navigation guard from 5 to 12 seconds after settings hydration; detect and discard inserted chat-history batches with an additional bounded 8-second quarantine during startup.
- Reject inserted `!play` lines when Twitch provides an old timestamp (ISO/epoch, or visible HH:mm conservatively) or when inserted ahead of previously mounted chat lines. Cancel a pending false join if a history batch arrives before its timer fires.
- Continue counting only live incremental `!play` lines from distinct usernames; preserve 5–10 unique-user quorum, 30-second burst window, 1–4-second jitter, 2-minute cooldown and single per-slot mutation observer. Expose historical/hydration discard counters in per-slot Deep Diagnostics.
- New mandatory isolated Node VM regression for replay after 5s, staggered history batch, pending timer invalidation, stale/fresh timestamps, prepends, valid join quorum and channel reset. No changes to renderer 5.5/3s handshake, Native, popup spacing or HUD lazy-loader.
- v0.20.31 Deep Log confirmed another successful YouTube→Twitch cold handoff and four acknowledged Native claims, while Marbles B/C joined just after the old chat guard; this change addresses the user's observed false-midround joining without inferring from diagnostics alone that any particular join was historical.

## v0.20.31 – Twitch Lazy HUD Admission (2026-10-21)

- Defer parsing the full Twitch workspace HUD until a managed A–D slot explicitly requests it through a tiny `document_idle` loader; no automatic heavy HUD script in the manifest.
- Inject only into validated top-frame managed slot documents; prefer Chromium sender documentId to prevent stale navigation injection. Document-lifetime duplicate guard.
- Stagger secondary HUD admission A/B/C/D by 750/1050/1350/1650ms (visible tabs skip delay). Early Native wake, playback guard, Marbles, channel points, Drops and rendering handoff delays stay unchanged.
- Add mandatory tests covering loader timing, pagehide, non-slot rejection and injection contract; refresh release docs.

## v0.20.30 – Twitch Staged Content Initialization (2026-10-21)

- Separate essential Twitch `document_start` content work from the per-slot HUD: manifest injects `twitch-workspace-v2.js` at `document_idle`, so each of the four popup renderers can establish a stream without immediately parsing and mounting its controls alongside the automation DOM scan.
- Move Native compositor surface-wake message handling into the early `twitch-utility.js` bootstrap; HUD delay must not lose an A–D surface pulse. Avoid the duplicate initial batch of six HUD surface timers.
- Arm the large Twitch DOM/Marbles observer, first auto-claim/drop/raid scan and 30-second fallback only after per-slot bounded delays (A 650ms, B 1000ms, C 1350ms, D 1700ms) following settings hydration. Keep immediate playback/visibility guard, diagnostics, interaction/navigation, opt-out and storage listeners. Cancel pending initialization on `pagehide` and guard against reentry.
- Add startup phase and scheduled/actual wake timestamps to Twitch Deep Diagnostics. Add required VM-based behavioral regression coverage for early Native wake, every slot's delay, delayed storage updates, observer single ownership, synchronous Marbles, and unload cancellation.
- Preserve the confirmed provider→Twitch cold handoff, 5.5s/3s admission, 1.25s popup stagger, native helper protocol and all user-local artwork.
- v0.20.29 Opera GX Deep Log: another successful YouTube→Twitch cold start (2711ms residual handoff, four confirmed Twitch claims, 0 YouTube workload failures, queue empty). One Dashboard-only Native claim was pending at capture, not a Twitch A–D failure.

## v0.20.29 – Windowed Player Storage Event Ordering (2026-10-21)

- Eliminate a provider-side display-scoped setting race in the common Windowed Player startup/listener path: in-flight `chrome.storage.local.get()` fallbacks could previously apply after newer `storage.onChanged` events and roll back the current UI mode.
- Cache the legacy base setting and active display-specific override once during initial hydration; apply both keys from each storage change event atomically, with scoped precedence and immediate fallback when the scoped key is removed. No extra storage reads on settings toggles/imports.
- Preserve provider-specific `hydrate` / `handleStorageChanges` / `start` hooks, page-lifetime startup guard and the existing visibility/DOM navigation behavior.
- Add mandatory regression tests for rapid storage events, mixed legacy/scoped batches, override deletion, precedence, extension-owned settings and single startup ownership. Update project docs and version metadata.
- The 0.20.28 Opera GX worst-case Deep Log confirms a successful provider-first -> Twitch cold handoff, 3798ms admission, `coldStart:true`, 4/4 native claims, zero YouTube governor failures and no transition backlog. Renderer delays, Twitch, Native C#, storage schemas and local artwork untouched.

## v0.20.28 – Netflix & Prime DOM Governor Wake Budget (2026-10-21)

- Extend v0.20.26's focus-only observer wake reduction to Netflix and Prime Video. Their page-lifetime DOM handlers no longer reconcile observers or requeue enhancement work for focus/play-mode changes that leave DOM eligibility unchanged.
- Netflix reconnects its broad page observer and schedules one coalesced recovery pass only on a real DOM-observation eligibility change. Settings changes and Safe Mode still follow their existing explicit sync paths.
- Prime distinguishes `domObserversAllowed` (skip-control observer) from `visualWorkAllowed` (subtitle Anarchy timer). Presentation markers are settings/Safe-Mode-driven, so governor churn no longer rewrites DOM markers or emits duplicate state notifications.
- Add mandatory behavior tests for Netflix/Prime initialization, focus-only churn, background-playing, sleeping, recovery, settings changes and Safe Mode entry paths.
- 0.20.27 Opera GX Deep Log validates provider-first -> Twitch cold handoff (`coldStart:true`, 4379ms admission), four confirmed native claims, no stuck transition queue or YouTube workload failures. Keep renderer grace, Twitch startup spacing, Native C#, storage schemas and local assets unchanged.

## v0.20.27 – Cross-Surface Renderer Admission & Twitch Cold-Window Verification (2026-10-21)

- Fix the provider-first / Twitch-second cold-start race. Cached integer Twitch slot IDs alone can be stale: the 0.20.26 Deep Log logged four newly created A–D popups while claiming `coldStart:false`, allowing the 3s warm handoff even though a real 5.5s cold handoff was needed. Check actual Opera window existence for both kinds before applying the shorter grace.
- Restore the cross-surface admission timestamp from MV3 `chrome.storage.session` after service-worker restarts. Persist a short-lived timestamp for provider/Twitch completed transitions and for parked startup provider warmup. No new alarms or persistent timers.
- Fix Twitch `coldStart` reporting to verify A–D window liveness before preparing the after-create native surface wake; do not treat stale IDs as active.
- Add required behavior tests for both launch orders, custom providers, parked startup, service-worker restart, stale A–D IDs, and verified warm paths. Keep 5.5s cold, 3s warm, 1.25s Twitch slot stagger, Native/Win32 routing and provider media behavior unchanged.

## v0.20.26 – Provider Governor Snapshot Ordering & YouTube DOM Wake Budget (2026-10-21)

- Serialize provider-side window-state snapshot application by request order: slower `provider-resource-state` IPC replies cannot roll back newer focus/visibility results. A pushed `stream-shell-resource-window-state` update invalidates any previously launched snapshot, and cross-provider replies are discarded.
- Limit YouTube governor-driven targeted observer reactivation and bounded SPA settle passes to **actual `domObserversAllowed` changes**. Focus-only and playback mode changes keep the current observers attached; SPA route navigation and genuine hidden/visible transitions still manage observers normally.
- Add two required behavioral regression tests covering out-of-order IPC response, native-push precedence, stale startup responses, failed requests, foreign provider payload, YouTube focus-only and real visibility state transitions.
- Diagnostics v0.20.25 confirmed healthy YouTube governor workloads and native claims; its slow Twitch cold-start/provider broadcast timings remain a separate performance investigation, **not** addressed by this patch.
- No Native C#, Twitch A–D automation/window scheduling, renderer admission/grace delays, storage schema, local artwork or other provider adapters changed. Native reinstall not needed.

## v0.20.25 – Provider Feature Startup Ownership (2026-10-21)

- Extend v0.20.24's named polling-loop guard with a document-lifetime startup registry in the existing `common/src/provider-resource-governor.js`. Concurrent/reentrant starts share one owner even when the first initializer is waiting for asynchronous settings hydration.
- Apply the guard to YouTube utilities, Netflix/Prime/Crunchyroll enhancements, shared Windowed Player, Playback Utilities and Now Playing tracking. This prevents duplicated Storage/DOM/window/Provider API/Resource Governor subscriptions if a startup path runs again in the same provider document. The provider API and Governor already guard their own initialization; Disney has no separate enhancement startup function.
- Keep existing dedicated SPA navigation/observer rebinding and settings-change behavior. Do not dispose Netflix MAIN-world bridge, YouTube targeted observers or Prime/Crunchyroll adapters on route changes. Provider documents retain their subscriptions until unload.
- Add behavioral regression coverage for synchronous reentrancy and all seven startup owners, including overlapping `chrome.storage.local.get()` calls; register it as a required CI test.
- No Native C#, Twitch A–D, browser-window geometry/transition scheduling, sleep timers, setting values or local artwork changes.

## v0.20.24 – Provider Named-Loop Lifecycle Guard (2026-10-21)

- Enforce single ownership of each named provider resource-governor polling loop. A restarted SPA/provider feature replaces its previous timeout and governor state-change listener instead of running duplicate work.
- Make loop stop idempotent, preserve newer replacement state when stale handles are stopped, and prevent in-flight old async callbacks from scheduling new work after replacement. Preserve all adaptive pacing and exponential failure backoff.
- Add behavioral regression coverage for replacement, stale-handle stop/wake, async completion and independent workload names. Make the new test mandatory in CI.
- No changes to Native C#, Twitch A–D, browser window transitions, provider-specific bridge/observers, timing constants, local artwork or storage.

## v0.20.23 – Provider API Contract Consolidation (2026-10-21)

- Move `getCapabilities` binding onto the resolved adapter in `provider-api-core.js`; all five built-in adapters inherit the common contract instead of duplicating capability methods that could capture an incomplete base adapter.
- Disney+, Netflix, Crunchyroll and Prime inherit the generic media-snapshot method. YouTube retains its dedicated cache-backed snapshot implementation. Provider DOM/player behavior and API response formats remain intact.
- Fix synchronous `resolveMediaUrl` exceptions escaping the provider MV3 reply handler; keep provider-domain ownership verification and async failure replies.
- Add two required provider contract/error-path regression tests, document adapter ownership. No changes to Native C#, Twitch A–D, Win32, renderer timing, Settings or personal artwork.

## v0.20.22 – Settings Value Validation & Scoped Import Safety (2026-10-21)

- Validate known Dashboard settings consistently on import and UI changes: numeric limits/step for volume and YouTube automation, bounded completion percentages, known enumerated provider, audio, subtitle, date, quality and display options. Reject malformed values instead of silently resetting them to defaults.
- Keep value validation in existing `dashboard/src/settings-storage.js`, not global provider/content storage. No new runtime folder or polling.
- Correct a v0.20.21 migration edge case: partial legacy settings backups now remove display-scoped overrides **only for legacy base settings explicitly present in the backup**, not all scoped overrides. Mixed imports with explicit target values preserve existing target overrides.
- New validation tests exercise numeric clamping, invalid fields, UI/import parity, 32:9/16:9/16:10 migration safety and no partial storage mutations; required by CI.
- No changes to Native C#, Twitch slots, COBOL Finance, renderer handoff timing, provider scripts or user artwork.

## v0.20.21 – Settings & Storage Consistency (2026-10-21)

- Introduce `dashboard/src/settings-storage.js` as a focused, Dashboard-owned settings storage contract (hydration, scoped export fallback, import validation and per-key write ordering). No new runtime/root folders.
- Order concurrent updates to **the same setting** while allowing unrelated settings to persist independently. Successful saves update the Dashboard settings cache only after `chrome.storage.local.set` resolves; failures display a visible status and restore the committed UI state.
- Prevent invalid/unrelated JSON settings imports from clearing previously stored scoped values. For legacy imports, write new settings successfully **before** removing old display-scoped overrides. Retain legacy scoped-base export fallback and existing value normalization.
- Keep settings Flight Recorder logging best-effort; telemetry failure does not negate successful persistence. Sleep-timer action errors now have separate UI status.
- Add storage/import/export/rejected-write/queue ordering regression coverage and make it a required CI test; document the storage conventions and remaining migration scope.
- No changes to C#, Native Messaging, Twitch A–D, COBOL Finance, provider playback, renderer delays, display geometry or personal artwork.

## v0.20.20 – Background IPC Response Consistency (2026-10-21)

- Introduce an explicit reply-once async response helper within existing `background/src/09-message-helpers.js`; catch synchronously thrown work, Promise rejection and response mapping errors, and tolerate a closed requesting page/port.
- Migrate limited non-critical routes: `dashboard-settings-visibility`, `dashboard-flight-event`, `dashboard-diagnostics-repair` and `get-state`, preserving existing response payloads and sender checks.
- Add behavioral regression tests for trusted/untrusted senders, success/failure completion and malformed/closed message edges; require both tests in CI.
- Document safe IPC conventions and future migration boundaries in `docs/IPC-CONVENTIONS.md`, the background source map and live TODO register.
- No changed C#, protocol, native claims, Twitch automation, Native/Window recovery, explicit renderer handoff delay, or local artwork.

## v0.20.19 – File Structure & Repository Layout (2026-10-21)

- Document the explicit responsibilities of runtime, source, Native, integrations, shared utilities, tools, documentation and release-notes without reorganizing Opera-resolved asset paths.
- Move stray Landing/Offscreen regression tests into their owners' `tests/` folders and repair relative source lookups and required CI test references.
- Move historical code-audit and ruled-out design document into `docs/` and refresh outdated CI instructions; remove deprecated `tools/ci-bootstrap.mjs`.
- Add a lightweight repository-layout guard to the project quality gate so future accidental root-level files and misplaced tests fail CI.
- No runtime JS/CSS/C# behavioral changes, no build order changes, no HWND/Twitch/renderer timing changes and no custom wallpaper overwrites.

## v0.20.18 – Restore COBOL Financial Operations (2026-10-21)

- Restore `landing/src/finance.js` to the generated Wide Landing bundle, fixing the five-click Subscriptions secret entry that silently stopped working in v0.19.35.
- Retain `finance.js` outside Compact Home; the native `com.streamshell.finance` host, GnuCOBOL worker, prices/settings, print/report logic and other runtimes are unchanged.
- Add Finance trigger and native-bridge smoke coverage to the cross-platform regression suite; correct v0.20.17 audit's mistaken dormant-prototype classification.
- No native recompilation required, no window/renderer timing or Twitch/provider changes.

## v0.20.17 – Repository Quality Gate & Safe IPC Boundaries (2026-10-21)

- Run comprehensive static, bundle-parity and regression audit across Stream Shell; findings in `docs/CODE_AUDIT_v0.20.17.md`.
- Add cross-platform `node tools/check-project.mjs` and CI workflow for source/build/asset integrity and all existing JS tests plus C# source contract.
- Prevent a latent Landing bundle mismatch from enabling archived finance code on rebuild.
- Guard malformed background message envelopes and make the async `get-state` response reject-safe.
- Keep native, automation, all renderer startup intervals and known-good runtime behavior unchanged.

## v0.20.14 — Native Resilience / C# Care

- Catch individual Native Messaging command failures without tearing down the entire read loop.
- Keep overlay sync and focus exceptions inside Win32 callback boundaries; log rate-limited faults.
- Replace unbounded cross-process Opera `SendMessage` and caption changes with 350 ms `SendMessageTimeoutW` IPC.
- Pause heavy taskbar/Alt-Tab audits when a foreign fullscreen window covers both Wide panes, while retaining claim handling and active-pane logic.
- C# command dispatch and button routing use explicit switches. Runtime health counters use an instance-owned object instead of additional global mutable fields.
- Native status includes callback failures, command failures, fullscreen idle skips, and slow sync counts.
- No change to renderer handoff timing, Twitch popup stagger, or extension background behavior.

## v0.20.16 – Native IPC Idle-Aware Recovery

- Skip expensive background 10-second titlebar/claim audits while a non-Shell application is focused in Wide mode; keep native heartbeat and ACK retry cadence intact.
- Deep Diagnostics again includes runtime counters, and the panel shows recovery-audit idle/scheduling status.
- All startup stagger timings, Twitch automation and C# native code unchanged.


## v0.20.15 – Background Idle Budget & Runtime Code Care

- Dashboard hidden idle budget: clock and playback progress suspend timer wakeups until visible again.
- Anarchy Settings interval only runs when visible and open.
- Provider governor ignores focus-only workload timer restarts while retaining immediate state-transition work.
- Twitch pointer IPC throttled to 1/s; Marbles chat mutation deduplication without delaying autojoin.
- No native changes, no startup delay changes.


## v0.20.13 – Native Titlebar Source Split (2026-10-20)

- Split the 7,925-line native titlebar C# monolith into one `StreamShellTitlebarHost.cs` core (constants, state, Win32/COM interop) and 18 topical `native/titlebar-src/*.cs` partial-class modules.
- Retain **every original method body and declaration in its original order**. All static field initialization stays within the original core file in the original sequence; no Native Messaging protocol, claim, focus, z-order, timer, or UI behavior is changed.
- Native titlebar installer compiles all partial source units in one existing `Add-Type` C# invocation. Native Messaging executable/manifest paths and Windows registry setup remain unchanged.
- Add reproducible SHA-256 parity test proving that the partial member bodies reconstruct the **exact v0.20.12 source**, byte-for-byte. No runtime logic added by this refactor.
- Re-run `native/install-titlebar-helper.cmd` to compile/install the refactored C# code; this environment cannot execute a Windows native compile, so smoke-test the titlebar and Twitch claims on Windows.
- Preserve all existing 5.5s/3s renderer handoff protection, 1.25s Twitch stagger, skeleton placement, Discord, YouTube extras and Runtime/Deep Diagnostics.

## v0.20.12 – Twitch Skeleton Geometry Alignment (2026-10-20)

- Align each of four Twitch loading cards to its actual half-pane viewport cell; eliminate the shared header and card gaps that were partially covered by native A/B windows.
- Keep a local header/status/pulsing dot and shimmer in EACH A–D placeholder, so windows replace their own placeholders cleanly as they appear.
- Reserve 40px at the top-row bottom edge to tolerate the deliberate 20px-per-row Opera popup overlap (A/B 0–560; C/D 520–1080 at 32:9).
- Pure dashboard DOM/CSS fix. Cold-launch 5.5s guard, 1.25s stagger and warm 3s handoff, native titlebar mapping, chat/MoS automation, Diagnostics remain unchanged.

## v0.20.11 – Functional Reconciliation & Twitch Skeleton (2026-10-20)

- Wide focus: reinstate Twitch selected-slot tracking and native cluster raise without storage reads, browser enumeration, or awaited native operations.
- Provider governor: forward lightweight focus change to observed active provider tabs, coalesced and max one outstanding batch; existing provider/content visibility self-refresh remains authoritative for minimized state.
- Cross-surface renderer guard: maintain 5500ms near cold launch or during 30s renderer stabilization; reduce to 3000ms only when already warm and cached windows exist. Preserve Twitch A–D cold-popup spacing at 1250ms.
- Dashboard: temporary four-pane shimmer skeleton during explicit Twitch startup admission/warmup, cleared on completion/failure. No new background polling.
- C# helper: remove duplicate/stale Twitch member browser-window ID entries whenever the HWND member entry is removed.
- No restoration of hot-path browser-wide/Storage scans; Runtime and Deep Diagnostics remain separate.

## v0.20.10 – Diagnostics Panel Restoration (2026-10-20)

- The Diagnostics panel again displays meaningful cached health instead of placeholder zeros and false unavailable states: display profile, managed window registrations, native protocol and provider sync, Twitch A–D native claim acknowledgements, cached Provider API self-tests and capability matrix, and IPC/renderer handoff counters.
- One optional bounded, deferred direct content-script probe of the ACTIVE provider enriches feature and player state after cached panel data renders. No browser-wide enumeration, native helper calls, script injection, background polling, or parallel Twitch probes on opening Diagnostics.
- Runtime export stays lightweight. Deep export still supports comprehensive on-demand checks.
- Unknown/stale/unprobed is not presented as a confirmed failure; this applies to browser window liveness, Discord helper state, and provider capability matrix.
- No native helper changes. Local backgrounds/custom artwork excluded from release archives.

## v0.20.9 – Renderer Startup Admission Control (2026-10-20)

- Guard rapid provider↔Twitch transitions: wait 5.5 seconds after the previous costly renderer-facing transition before beginning the next, based on the user-reproduced Opera GX startup-lockup scenario.
- A parked warm provider counts as renderer work, not only a deliberately selected provider.
- Pace fresh Twitch A–D popup creation with 1.25 seconds between newly created windows, reducing concurrent Twitch page/decoder/content-script initialization; already-live slots are unchanged.
- Add lightweight `renderer-handoff-staggered` and `staggered-popup-startup` diagnostics events, with a dedicated regression test. Native helper and private artwork unchanged.
- Controlled launch delay is intentional; real Opera GX/WuWa validation is still required.

## v0.20.8 – Emergency IPC Backpressure (2026-10-20)

- No Opera storage/window API calls in Wide focus/resize event handlers.
- One-time in-memory focus state cache updated via storage changes.
- Twitch native claims only on tab completed/new tab, not unread-title changes.
- Lightweight runtime Diagnostics panel/one-click export; optional separate Deep export.
- Session Flight Recorder: 80 events, 5-second coalesced flush.

## 0.20.7 — Wide Focus IPC Decongestion (2026-10-20)

- Diagnostics showed one Wide focus reconcile lasting **22.8 seconds**: 8.2 s focus operations (including 3.1 s storage) and 14.6 s in `broadcastState()` for a **single** focus event. Background UI work was awaiting multiple Opera round trips during GPU/browser pressure.
- For ordinary Wide focus and managed window-bounds notifications, replace full browser-wide reconciliation with a cheap state snapshot, a coalesced/latest-only UI message and existing native focus claims. Never await the UI response inside window-event draining.
- Stop scanning all provider playback windows on every Wide focus event; reconcile provider playback changes asynchronously and at most once concurrently when a managed window changes geometry. Unrelated normal Opera window bounds changes now skip that scan entirely.
- Preserve full `broadcastState()` on intentional provider/Twitch transitions and on Compact focus, where focus can change the active provider. Keep the independent Twitch chat, autojoin and native A-D claims untouched.
- Add `twitch-workspace-v2 / slot-window-removed` telemetry when Opera actually closes A-D, distinguishing missing popup IDs from failed native HWND claims. Closed slots retain their configuration and are still rebuilt on intentional Twitch activation.
- This is a targeted reduction in blocking work, not proof that Opera GX/WuWa long-running lag is fully resolved. JavaScript only; native helper v9 unchanged and no reinstall required.

## 0.20.6 — Twitch Claim Recovery after Popup Replacement (2026-10-20)

- Prevent the unmanaged focus fast-path from sending `claim-cancel` to the native host, since that command globally discards pending provider AND Twitch A-D claims. Keep fast-path performance behavior otherwise unchanged.
- New Twitch popup windows request a **forceRebind** rather than renewing a native mapping that may still refer to the previous HWND; explicit rebind excludes the previous HWND and correlates with the Chrome popup window ID from pane/title candidate matching.
- JS claim telemetry requires `rebound:true` from the native helper for newly created windows, avoiding a false `confirmed` status from older native hosts.
- Existing HWNDs, normal Twitch SPA navigations, fullscreen transitions, and other native members retain their original idempotent claim behavior.
- Native helper source changed: **re-run native/install-titlebar-helper.cmd** after installing the update. Native protocol v9 unchanged; forceRebind/rebound are backwards-compatible optional fields.
- No changes to Twitch autojoin, chat, provider styles or personal background assets.

## 0.20.5 — Focus Fast Path & Reconcile Instrumentation (2026-10-20)

- Stop treating normal, unmanaged Opera window focus and browser focus loss (e.g. WuWa foreground) as Stream Shell navigation: no unnecessary browser-wide state broadcast, provider scan or titlebar surface claim. Still notify the native helper to hide shell-owned chrome and update provider resource-window focus asynchronously.
- Preserve full reconciliation for managed provider, Dashboard and Landing focus; keep Twitch A-D lightweight focus behavior and window bounds logic unchanged.
- Add `window-events / focus-phase` and `window-events / reconciled` timing breakdowns (`storageMs`, `compactMs`, `operationsMs`, `focusMs`, `boundsMs`, `broadcastMs`) for differentiating Chrome APIs from Native Messaging.
- No C# or native protocol changes; keep all personal artwork excluded from release ZIPs.

## 0.20.4 — Window Event Backpressure (2026-10-20)

- Coalesce focus and bounds-change events across Opera windows into a single 110ms latest-state reconciliation; at most one reconciliation batch runs at a time. Preserve the distinct Twitch A–D focus fast path, full state reconciliation when necessary, Compact ownership rules, and independent chat/MoS automation.
- Avoid spawning Discord native-status probes for ordinary Opera focus changes when rightMode is not Discord.
- Suppress redundant provider registry refresh inside a serialized provider switch; generic provider creation still refreshes the registry normally.
- Add sampled window-events/reconciled diagnostics with batch size, unique bounds handles and duration; record unexpected event-reconcile failures instead of silently ignoring them.
- Native C# and protocol v9 unchanged; custom images/backgrounds excluded from release ZIPs.

## 0.20.3 — Twitch Broadcast Decongestion (2026-10-20)

- Replace the full browser-window-enumerating `broadcastState()` in the critical Twitch launch transition with a lightweight UI state notification using the already-known A–D record. Native titlebar remains synchronized before raising the Twitch cluster; full state broadcasts remain on other existing paths.
- `restoreWindow()` uses a one-step focus fast path when an existing provider window is already normal and in the correct pane; minimized/misplaced windows retain the original geometry validation and retry behavior.
- Record >350 ms provider-transition steps (target refresh, window acquisition, volume, restore, native claim, full broadcast), allowing future diagnostics to distinguish overloaded `chrome.windows` APIs from background messaging.
- Native helper/C# protocol unchanged. Custom art and backgrounds excluded from release archives.

## 0.20.2 — Twitch Launch Response Latency (2026-10-20)

- Remove an expensive, unintended **full Twitch A–D diagnostics collection** from the normal `showTwitchWorkspaceV2` completion path. The v0.20.1 transition FIFO stayed locked while Chrome APIs queried four tabs serially, including up-to-1.3-second runtime-diagnostics timeouts per tab, even after the Twitch workspace was shown.
- Return a lightweight Twitch workspace summary to launch callers. Full window/renderer/runtime diagnostics remain unchanged and are still collected on explicit Diagnostics export.
- Record an event only when post-launch state broadcast takes over 750 ms, helping isolate any remaining delay without increasing normal storage work.
- Preserve native claims, z-order correction, MoS autojoin, Twitch chat, window lifecycle and native helper protocol v9. **No C# changes.**
- Regression coverage checks that normal Twitch activation never invokes the heavy diagnostics probe and that the explicit diagnostics function remains available. Opera GX + WuWa sustained-load verification remains pending.

## 0.20.1 — Runtime Stability / Backpressure (2026-10-20)

- Coalesce Flight Recorder persistence to one best-effort, nonblocking write at a time; preserve the live bounded ringbuffer and export storage-write health metadata.
- Serialize deliberate Home/provider/Twitch workspace launch transitions with bounded FIFO backpressure (at most two queued); passive playback/chat/MoS loops are not gated.
- Replace silent exception loops in Provider Resource Governor callbacks with console warnings, failure counts, durations, and capped exponential retry backoff.
- Prevent slow periodic native titlebar reconciliation from producing overlapping browser-window queries.
- Add Node regression tests for stalled storage, transition contention/recovery, and failing provider workload backoff. No C# or native protocol changes; native helper reinstall not required.
- Opera GX/WuWa sustained-load validation remains pending. This is a reduction of known overload patterns, **not** a verified fix for the multi-minute freeze.

## 0.20.0 — Provider Registry UI Consolidation (2026-10-19)

- The dynamic Provider Registry milestone receives a dedicated layout pass. In **General → Providers**, the Dashboard (1–7 pins) and native Titlebar (unlimited) lists now sit side by side on wide settings panes, with tighter row spacing, truncated long URLs and unchanged reorder/enable/show/color actions. On narrower panes they stack automatically.
- Add/Edit Custom Provider uses one 25:10:65 Name / Icon-initials / HTTPS-URL row. Artwork key and right-aligned Add / Save / Cancel actions occupy one compact second row. Inputs now remain inside the form's border.
- Reinstate ONLY useful local artwork path hints below the editor: icon/wordmark `.svg`, native titlebar `.png`, Wide/Compact `.png`. Filenames reflect the entered artwork key immediately. No file uploader and no verbose ZIP/storage advice in the UI; custom artwork is still manually managed in local folders.
- Bump extension manifest and README to **0.20.0**. This is a UI/documentation-only release: native Messaging protocol remains **v9** and the C# helper, Twitch A–D, Discord, left/right focus isolation, dynamic titlebar sync and native direct-PNG pipeline are byte-identical to 0.19.37. **No helper reinstall**, only reload the Opera GX extension.
- Background and user-provided custom files remain excluded from Full/Patch archives. Structural and browser-layout checks cover editing, hint filenames, parallel/stacked breakpoints and field overflow. Windows/Opera on-device visual verification remains recommended.

## 0.19.37 — Direct PNG Primary & Native Monochrome Decode (2026-10-19)

- Fix the reproduced v0.19.36 failure: `native.titlebarArtwork.primaryFailure=offscreen-timeout` while the SVG fallback succeeded, resulting in the wrong icon. Primary `native/titlebar-icons/custom/custom_<key>.png` is now fetched **directly** by the MV3 worker as bounded PNG bytes, without the shared offscreen DOM image-decoder. The provider-SVG fallback still uses the existing offscreen renderer.
- Native helper normalizes accepted PNG bytes (max 16 KiB, dimensions max 4096) to a 32×32 neutral monochrome silhouette with preserved alpha; flat opaque logo tiles get best-effort background extraction. Custom titlebar theme color remains exclusively a background/hover/active accent.
- The initial text-first provider update, optional separate icon update, overflow, Twitch A–D, Discord, left/right isolation and custom window routing remain unchanged. Failures are reported distinctly (`png-fetch-timeout`, `file-missing`, `invalid-png`, `png-file-too-large`, etc.) and still fall back to the provider SVG then initials.
- Native Messaging protocol **v8 → v9**, because the helper now accepts validated raw PNGs rather than only normalized 32px rasters. Reinstall `native/install-titlebar-helper.cmd`, then reload the Opera GX extension. C# Windows compilation and live image rendering still require local verification.
- Local custom art and background image files remain absent from Full/Patch ZIPs. New tests feed an actual existing PNG asset to the direct fetch path, verify primary priority and untouched fallback, plus native decoder and no-blocking contracts.

## 0.19.36 — Nonblocking Native Provider Sync & PNG Validation Recovery (2026-10-19)

- Fix v0.19.35 native custom provider disappearance: send the complete titlebar provider list immediately with text fallback BEFORE attempting any offscreen icon conversion. PNG/SVG decoding now only upgrades icons asynchronously and is bounded by a 2.5-second timeout per source. Offscreen stalls cannot remove provider buttons.
- Correct mismatch between JS raster payload limit (16,000 Base64 characters) and C# helper (old 3,000-byte PNG cap). Helper now accepts up to 12,000 decoded PNG bytes, validates image signature/dimensions, and rejects malformed images **per icon** instead of rejecting the entire provider list.
- Native acknowledged provider messages include an optional skippedIcons count; Diagnostics now includes native.titlebarProviderSync (phase/generation/ack/error) alongside native.titlebarArtwork to distinguish transport, icon and timing failures.
- Keep local primary PNG / secondary SVG, monochrome pixels and custom theme colors exactly as in v0.19.35. No provider registry changes, no action/focus/Twitch/Discord/HWND logic changes.
- Native C# helper must be reinstalled; Native Messaging message shape remains protocol v8. Local custom files and background images remain excluded from ZIPs.

## 0.19.35 — Compact Provider Settings & native PNG primary (2026-10-19)

- Remove the large custom artwork filename block and redundant form guidance from General > Providers > Add/Edit Custom Provider. Field labels, validation and errors remain.
- Native custom titlebar icons now use `native/titlebar-icons/custom/custom_<key>.png` as primary, with `assets/providers/custom/custom_<key>_icon.svg` as monochrome fallback, then initials. Both image sources become neutral monochrome rasters; titlebar accent colors never tint icon pixels.
- Extend the existing offscreen renderer to accept exactly the local PNG primary and the local SVG provider fallback; retain bounded asset size, fixed icon dimensions and diagnostics (`native.titlebarArtwork`).
- No changes to HWND/focus, Twitch, Discord, audio, C# helper, or protocol v8. Extension reload only.
- Local custom assets remain excluded from all ZIP archives.

## 0.19.34 — Native Titlebar Monochrome SVG & Settings Fix

- Fix v0.19.33 duplicate color-picker/hex widgets (a template block had been inserted twice). Each titlebar provider now has **one** coupled picker and editable hex field, both controlling only the provider-specific native titlebar theme and active/hover backgrounds.
- Restore monochrome native icon semantics: built-in images, custom-primary SVGs, fallback SVGs and final text initials remain neutral gray/white. The selected titlebar color never tints icon pixels. Existing five provider titlebar palettes remain unchanged without overrides.
- Replace unreliable MV3 service-worker SVG `createImageBitmap(blob)`/strict 3-KB PNG export with DOM-image decoding in the **existing** offscreen audio document. Flat opaque logo tiles are separated from their contrasting foreground where possible, to avoid monochrome solid rectangles. This renderer does not change audio logic or focus/window ownership; it converts local SVGs into bounded 32px neutral-monochrome PNGs and preserves alpha/antialiasing. SVG primary path is still `native/titlebar-icons/custom/custom_<key>.svg`; normal provider SVG remains the fallback, then initials.
- Increase bounded raster payload acceptance and keep Native Messaging protocol **v8** unchanged. Diagnostics now record custom titlebar artwork source and fallback reason under `native.titlebarArtwork` in the full JSON export, including missing artwork-key and image decode failures.
- Preserve locally maintained custom SVGs and all backgrounds in Full/Patch ZIPs. All existing Twitch A–D, Discord, provider navigation, Dashboard/Now Playing Z-order and right-pane behavior unchanged.
- Tests: new offscreen renderer fake-DOM verification, SVG priority/fallback + single-picker assertions, dynamic titlebar protocol, full regression tests, JS source-bundle parity, archive integrity. Native C# compilation and actual Opera GX rendering require Windows testing.

**Install:** Patch over v0.19.33, rerun `native\install-titlebar-helper.cmd` (native C# changed but protocol stays at v8), reload the extension. Verify artwork key matches local filenames, and use the Diagnostics JSON if any native icon still falls back to text.

## 0.19.33 — Native Custom SVG Icons & Per-Provider Titlebar Colors

- Native titlebar provider icons now support local custom SVG files (`native/titlebar-icons/custom/custom_<artKey>.svg`) as the primary source. Source SVGs are rasterized inside the Opera extension to a 32x32 transparent PNG and passed through Native Messaging; System.Drawing does not need SVG support.
- If a native custom SVG does not exist or cannot render, the existing `assets/providers/custom/custom_<artKey>_icon.svg` is automatically converted into a monochrome PNG, tinted with the configured titlebar color. Last fallback remains the initials/text label. Primary SVG preserves its original colors. No remote URL icons.
- General -> Providers -> Native titlebar: a per-provider color picker and editable #RRGGBB field (empty = preserve built-in icon palette / default fallback tint). The chosen accent also builds a dark native titlebar/DWM theme for that provider, updated live. Built-in icons are tinted only when an explicit color is set; user custom primary SVG retains its original colors.
- Native Messaging titlebar protocol v8 adds color and bounded PNG raster payloads to provider updates. Native validates ID, color and PNG signature/size. Existing dynamic provider ordering, overflow, left/right pane separation, Twitch/Discord HWND claims and provider windows are unchanged. Cache prevents redundant SVG reads; stale async payloads cannot override newer registry settings.
- Strict local naming remains, with a new native/titlebar-icons/custom README. Full/Patch ZIPs omit all user custom SVGs and background artwork. Registry settings survive reload and participate in existing export/import.
- Tests: JS syntax, existing registry/window/Twitch/titlebar tests, native artwork precedence/raster/color/cache unit test, generated bundle parity and ZIP integrity. **Native Windows C# compilation and actual Opera GX graphics rendering require user verification.**

**Install:** Patch over v0.19.32; rerun `native\install-titlebar-helper.cmd` (native protocol **7 -> 8**) and reload extension.

## 0.19.32 — Shared Wide Custom Background & SVG Branding Hotfix

- Fixes a custom provider's Wide panorama on the **Landing (left)**, which was silently falling back to Netflix while Dashboard (right) already showed the custom artwork. Landing now reads the same normalized Provider Registry and validated artwork key as Dashboard, giving both windows the same `assets/backgrounds/custom_<key>_wide.png` asset and the original two-pane crop geometry. Compact also resolves `<key>_compact.png` without changing the built-in providers.
- Landing refreshes its panorama when the registry changes, guards against a late initial storage read overriding more recent settings, and retains neutral gradient fallbacks for custom providers without local art. Only the artwork rendering changes; provider windows and right-side window management are untouched.
- **Custom icon and wordmark assets are SVG-only**: `assets/providers/custom/custom_<key>_icon.svg` and `..._wordmark.svg`. Wide/Compact backgrounds stay PNG. Built-in provider icons already use SVG. The native Windows titlebar still renders text initials for custom services; native SVG rendering requires a separate C# feature.
- Keeps optional local artwork out of Full/Patch ZIPs (`assets/backgrounds/` and user-supplied custom images), preserving the strict filename scheme and existing local assets. SVG content should be placed as real SVG files, not PNGs with renamed extensions.
- Tests: new Landing custom background parity and SVG regression test, existing Dashboard registry/Titlebar/Twitch/window tests, syntax/bundle parity and archive integrity. Visual verification in Opera GX remains required.

**Installation:** Patch over v0.19.31, reload extension. No native helper reinstall; C# and protocol v7 unchanged.

## 0.19.31 — Twitch Timing Diagnostics & Local Custom Artwork

- Added on-demand Twitch per-slot runtime diagnostics obtained directly from the managed Twitch content script: page visibility/focus, approximate timer drift (10-second heartbeat), last observed `!play` event, unique-user burst state, scheduled jitter, actual join timeout overshoot, last attempted/submitted join, observer/scan timestamps and live cover/playback intent. The diagnostic query is bounded to 1.3 seconds per Twitch slot and returns `unresponsive`/`unavailable` when a throttled script cannot answer. This does not send extra chat messages, reconfigure Twitch windows or persist heartbeat writes.
- Added a Twitch A–D status card in the Diagnostics overlay and advanced full export format 12 -> 13. Existing snapshots remain readable, and the complete timing values are available in the JSON. Delays still cannot be attributed without capturing an affected session.
- Custom providers may now specify an optional **Local artwork key** under General -> Providers. Stream Shell looks for matching local PNGs for the Dashboard icon, provider wordmark, Wide background and Compact background, all safely resolved within the extension's own assets directory. Missing artwork gracefully falls back to initials/name and the neutral gradient. Changing an artwork key refreshes the Dashboard surface without navigating the provider window.
- Custom PNGs and all background PNGs remain **excluded** from release ZIPs; they are user-maintained and retain their established naming scheme. Built-in providers, native custom-button text initials, native protocol v7, right-side HWND management and Twitch/Discord behavior are unchanged.
- Tests: shared registry/layout validation, custom-window lifecycle and titlebar protocol regression suites, JavaScript syntax, bundle parity and archive integrity. Native Opera GX visual behavior still requires user verification.

**Installation:** patch over v0.19.30 or use Full ZIP, then reload the extension. No native helper reinstall is needed because C# and protocol v7 are unchanged.

## 0.19.30 — Live Native Provider Titlebar (Phase 3)

- Native left/Compact provider buttons now come from the validated shared Provider Registry instead of five hardcoded provider positions. Built-in icon artwork remains unchanged; custom providers display their configured text initials, with a text fallback.
- Under **General -> Providers**, titlebar visibility and titlebar order are independently editable. Dashboard retains its separate 1–7 pinning and grid patterns.
- Extension -> C# native-messaging protocol v7 transfers the titlebar provider list as a UTF-8/base64 payload. Helpers acknowledge each generation; unacknowledged updates are retried, stale generations are rejected and the list is replayed on native reconnect. A storage-change event cannot be overridden by an older asynchronous read.
- Native left-toolbar geometry, hit detection, painting and separators use a snapshot of the configured buttons. If providers overflow the left pane's available caption width, a native `...` menu keeps the remaining provider actions accessible. This is independent from all right-hand Wide Dashboard/Twitch/Discord controls.
- No new website injections, provider reloads, provider-window lifetime changes, Twitch HWND claim changes or recurrent z-order timers. Existing provider-focused navigation remains the only left-side activation path.
- Tests: existing Dashboard registry/window suites plus `node background/tests/dynamic-titlebar.test.js` (Unicode, ordering, visibility, ack/retry, dashboard isolation); JavaScript syntax/build checks. **Native C# runtime behavior and 32:9/Compact Windows geometry still need user testing.**

**Installation:** overwrite with the Full ZIP or PATCH (on top of v0.19.29), run `native\install-titlebar-helper.cmd` to compile/install protocol v7, then reload Stream Shell in Opera GX. Old protocol-v6 native binaries deliberately cannot talk to this release. Background PNGs remain omitted.

## 0.19.29 — Custom Provider Grid Geometry & Fallbacks

- Fixes uneven Wide provider-card widths in the six/seven-button layouts by replacing content-box-based flex sizing with equal CSS Grid tracks. Custom providers no longer become narrower due to their different icon/padding dimensions.
- Preserves all approved row distributions, including the original 1–3–1 at five visible providers. Compact stays a single column.
- Basic custom providers now show their configured name as a low-opacity wordmark and a subtle neutral gradient instead of a broken image / totally empty artwork surface. No real provider logos or artwork are bundled or inferred.
- No provider-window, Twitch, Discord, native-helper or Wide focus logic changes. Paramount+ gray loading is not asserted fixed: distinguish its Opera/browser site behavior from extension-created popup behavior by testing in a normal Opera tab.

**Installation:** overwrite and reload Opera GX extension. No native-helper reinstall. Background PNG files remain local and omitted from distribution.

## 0.19.28 — Custom Provider Management & Windows (Phase 2)

- General → Providers now accepts custom names, validated HTTPS URLs and text icons; supports editing/deleting entries, enabling/disabling providers and pinning a maximum of seven Dashboard cards.
- Shared v2 provider-registry normalizer controls both Dashboard and Background; imported settings and renamed providers retain stable IDs, deduplicate invalid entries and reject unsafe URLs.
- Basic custom providers open as managed left-hand Opera windows with warm-window reuse. No provider-specific content injection or fabricated media integrations.
- Extended Wide/Compact grid UI to display custom cards, leaving the native fixed-provider Titlebar untouched for Phase 3. Existing Twitch/Discord and right-pane focus fixes remain unchanged.
- Added provider-window lifecycle test and expanded all-seven Dashboard/URL-normalizer tests. Browser HWND smoke tests remain pending.

**Installation:** overwrite and reload Opera GX extension. Native helper was not changed; do not reinstall for this phase.

## 0.19.27 — Dynamic Provider Grid Foundation (Phase 1)

- Replaces the five hardcoded Wide Dashboard provider buttons with a registry-driven 1–7 renderer. Default 1–3–1 matches the previous layout; supports 1,2,3,1–2–1,1–3–1,2–2–2,2–3–2 centered patterns.
- Adds **General -> Providers** to show/hide and reorder the five existing providers on the Dashboard (minimum one shown); persists settings in local storage with import/export support. Hidden Dashboard providers remain available in the unmodified native titlebar.
- Compact keeps a vertical provider list; fewer providers are centered and six/seven rows have reserved-area sizing rules for a later generic-provider release.
- Preserves built-in provider navigation, Now Playing indicators, availability decoration and v0.19.26 left-focus/right-pane separation. Neither C# helper nor Twitch recovery were modified.
- **Phase boundary:** custom URLs, additional providers and live native Titlebar reconfiguration are NOT implemented yet. Detailed continuation: `docs/TODO_RULED_OUT.txt` and `release-notes/PROVIDER_REGISTRY_ROADMAP.md`.

**Installation:** overwrite extension files and reload in Opera GX; no native-helper reinstall required for this phase.

## 0.19.26 — Wide Dashboard / Provider Focus Isolation

- Reverts the 0.19.25 *periodic Dashboard z-order repair*, which caused the Twitch/Dashboard flicker and could prevent Dashboard from staying visible.
- A Dashboard provider button or Now Playing click activates **only the left provider**; removes an unconditional Discord native-host `hide` call from Wide provider navigation. After the resulting Opera focus hand-off, a bounded native no-activate operation restores the currently selected right surface's stacking order (Dashboard or Twitch) without switching the rightMode or focusing it.
- Selecting Dashboard through the right titlebar also avoids an unnecessary Discord hide round-trip and schedules a bounded reassert after the Dashboard HWND is restored, avoiding a permanent Dashboard/Twitch tug-of-war.
- Native rejects a reassert unless the right pane still matches the current selection and Stream Shell is foreground. Stale callbacks are harmless, and normal non-shell applications stay untouched.
- Refreshes native mode from storage at the point of state dispatch to reduce out-of-order state handoffs when asynchronous Twitch/provider updates overlap.
- Preserves v0.19.24 Twitch A–D acknowledgement-based claim recovery and its Twitch-only z-order repair.

**Native helper:** Re-run `native\install-titlebar-helper.cmd` after updating. Reload Stream Shell in Opera GX.

## 0.19.25 — Wide Right-Pane Surface Isolation

- Fixes Twitch A–D resurfacing on the right when a Dashboard provider button or the Now Playing card activates a provider on the left.
- Gates every native Twitch cluster raise (including late member claims, focus/wake events and pane-fullscreen updates) on **rightMode=twitch** and Wide layout. Claims still register in the background without hijacking the Dashboard.
- Adds the symmetric Wide Dashboard z-order self-heal after native Alt+Tab reconciliation: while Stream Shell is foreground and Dashboard is the selected right surface, it moves Dashboard above stray Twitch members *without focusing, resizing, reloading or minimizing them*.
- Sends native rightMode changes before Dashboard/Twitch focus handoffs, reducing transient mismatches between the active titlebar button and physical HWND stacking.
- No change to provider routes, Twitch slot identities, Marbles auto-join, audio or remembered background art.

**Native helper:** Re-run `native\install-titlebar-helper.cmd` after updating. Reload the extension in Opera GX.

## 0.19.24 — Twitch Window Claim Recovery & Right-Side Z-Order

- Twitch A–D native-window claims are now considered complete only after a real native `claim-accepted` acknowledgement; sending a message no longer permanently suppresses retries.
- Coalesces simultaneous claims for the same browser window; retries unacknowledged or expired claims with bounded throttling and renews immediately when the browser tab title changes.
- Adds a 10-second self-heal audit while Twitch is the active Wide right surface. It detects missing native A–D members without restarting or navigating Twitch windows.
- Native helper reports expired claims back to the extension, allowing the next audit to recover a lost slot instead of leaving it orphaned under Opera.
- Corrects native Twitch titlebar ownership to use upper-row A/B handles explicitly; a temporarily missing A/B cannot silently substitute lower-row C/D.
- Adds a restricted native z-order repair after Alt+Tab owner reconciliation. It lifts Twitch members back above Dashboard and restores the intended A/B-over-C/D caption overlap only while Stream Shell itself has focus, leaving unrelated foreground applications alone.
- Does not recreate, reload, resize, or sequentially focus Twitch slots during repair. Pane fullscreen, stream audio/mute and Auto/Stream/Page behavior are unchanged.
- Rebuilds `background.js` from the canonical split sources so previously pending 0.19.23 Compact provider fixes are present in the shipped runtime bundle.

**Native helper:** Re-run `native\install-titlebar-helper.cmd` after updating so the new native z-order reconciliation and claim-expiry reporting take effect.

## 0.19.23 — Compact provider lifecycle rollback + targeted repair

- Reverts the broad Compact provider lifecycle changes from 0.19.22.
- Keeps normal provider activation on the established visible Compact surface; only the remembered warm-up provider is created/kept off-screen.
- Adds Compact provider HWND claims without changing provider window geometry.
- Uses a short in-memory activation lease so the Dashboard can recover a real provider-switch race without resurrecting a provider the user deliberately minimized.
- Leaves Wide and Twitch behavior unchanged.

## 0.19.21 — Twitch Per-Window Anti-Raid Controls

- Repurposes the Twitch Settings anti-raid switch into a master **HUD visibility** switch; hiding the control no longer changes raid behavior by itself.
- Adds an independent anti-raid shield toggle to every Twitch Workspace window. Each slot keeps its own state, so one MoS window can follow raids while another blocks them.
- Per-window anti-raid starts disabled on existing/new slots to preserve the post-0.19.18 behavior until explicitly enabled.
- Restores raid detection for enabled slots by requiring a currently visible raid surface rather than a stale raid-labelled DOM node.
- Stores short-lived redirect guards per Twitch tab instead of globally, so simultaneous slots cannot overwrite each other's raid guard.
- Explicit Twitch channel-link navigation and Stream Shell slot edits still disarm the affected tab's guard; ordinary clicks no longer accidentally disable anti-raid.
- No YouTube / YouTube Music behavior changed in this release.

## 0.19.20 — Twitch Auto-Mode Scope Correction

- Corrects the 0.19.19 interpretation of Stream availability: only **Auto** is constrained by the detected Twitch surface.
- Auto resolves a bare streamer profile/offline channel to `Page`, and switches to `Stream` only when the current document is actually a live watch surface.
- Manual `Stream` remains an explicit override and is selectable on any managed Twitch page, as it was before 0.19.19.
- The HUD still highlights the effective visible mode (`Stream` or `Page`) instead of painting `Auto` as the active mode.
- No Marbles, navigation, maintenance reload, pane-fullscreen, workspace geometry or native-helper behavior changed.

## 0.19.19 — Twitch HUD Mode-State Fix

- The Twitch slot editor no longer paints `Auto` purple unconditionally. The purple state now follows the actually visible mode: `Stream` on a confirmed live watch surface, otherwise `Page`.
- `Stream` can only be selected while the slot is currently on a live Twitch channel watch surface. Channel profile/sub-pages, Drops, directories and offline channel roots keep Stream disabled.
- Stream cleanup is now gated by the live-surface check too, so a persisted/auto `stream` kind cannot hide Twitch chrome on a streamer profile.
- Live-state rechecks are finite and event-driven (load/navigation/player events); no new permanent polling loop was added.
- Workspace persistence, Marbles automation, hourly maintenance reloads, pane-fullscreen geometry and native-helper behavior are unchanged.

## 0.19.17 — Twitch Long-Session Maintenance

- Restores a 5-second Marbles chat hydration grace period after every Twitch channel transition, so old `!play` backlog cannot trigger a mid-round join.
- Cuts Twitch automation fallback DOM scans from every 5 seconds to every 30 seconds; mutation-driven claims remain immediate.
- Reduces covered-stream playback polling from 1.25 seconds to a 15-second safety audit while preserving event-driven resume on pause.
- Removes the 500 ms Twitch workspace URL poll and uses browser navigation/storage events instead.
- Ignores irrelevant `chrome.storage` changes in Twitch automation instead of rebuilding observers and rescanning the DOM.
- Makes titlebar/native reconciliation less aggressive while retaining event-driven updates and heartbeat safety.
- Stream-mode Twitch slots receive a staggered maintenance reload roughly once per hour; a focused or pane-fullscreen slot is deferred for 10 minutes instead of being interrupted.

## 0.19.15 — Twitch Marbles Submission Transaction Hotfix

- Fixed overlapping Marbles send attempts: a slot now has an explicit in-flight guard, so a continuing `!play` burst cannot schedule a second auto-join while the first Twitch chat submission is still settling.
- Removed the paste-then-`insertText` race that could asynchronously produce `!play!play`. The real Twitch editor now uses one Chromium editing path and waits for Twitch/Slate state to settle before any recovery action.
- Existing `!play` residue is treated as the same pending auto-command instead of appending another copy; failed auto-drafts are cleaned up so they cannot leak into the next round.
- A send counts as successful only after Twitch actually clears the chat editor. Merely placing `!play` in the box no longer starts the 120-second cooldown.
- Re-resolves the live Send button around React renders, retries submission without reinserting text, and avoids overwriting unrelated user-written chat drafts.
- Preserves a newer user click/focus if one happens during the tiny send transaction. The initial 5-second chat hydration buffer and all per-slot trigger/cooldown behavior remain unchanged.
- No native-helper or Unified Remote reinstall is required.

## 0.19.14 — Twitch Chat Editor Input Repair

- Fixed Marbles auto-join writing `!play` into Twitch's outer chat-input shell instead of the real nested editor, which could visually overlap the `Send a message` placeholder without becoming valid chat input.
- Twitch chat submission now resolves the actual nested contenteditable/textarea first and never falls back to direct `textContent` mutation.
- Added Slate-friendly paste insertion with Chromium `insertText` fallback, followed by a short wait for Twitch to enable its native Send button.
- Added an Enter-submit fallback for Twitch layouts that do not render a send button after valid editor input.
- Marbles detection, randomized 5-10-user trigger, 1-4 second delay and per-slot 120-second cooldown are unchanged.
- No native-helper or Unified Remote reinstall is required.

## 0.19.13 — Twitch Marbles Chat Auto-Join

- Added optional Marbles on Stream auto-join to managed Twitch Workspace windows. Each Twitch document observes only its own chat and detects fresh `!play` bursts locally.
- A round trigger is randomized between 5 and 10 unique chat users within a rolling 30-second window; after detection Stream Shell waits a 1-4 second jitter before submitting one `!play` through Twitch's native chat UI.
- Added a 120-second cooldown per Workspace slot (A-D), persisted in extension storage so parallel Marbles channels remain independent and a reload cannot immediately re-trigger the same slot.
- Added a 5-second initial chat-hydration guard so re-rendered history after navigation/reload does not immediately look like a new round.
- Added a Twitch Settings toggle for Marbles auto-join. The feature remains local DOM automation and does not use Twitch OAuth or chat APIs.
- Twitch Workspace geometry, pane fullscreen, draggable HUD, persistent playback and native-helper protocol are unchanged.

## 0.19.12 — Twitch Pane Fullscreen Browser-Geometry Repair

- Moved pane-fullscreen overscan and grid restore geometry entirely back to Chromium (`chrome.windows.update`). The native helper no longer moves the Opera HWND with `SetWindowPos` during fullscreen transitions.
- Fixed the fullscreen page being painted roughly one Opera-caption height away from its actual hit targets after native/browser geometry diverged.
- Fixed Page-mode Twitch slots that could return from pane fullscreen as a permanently black compositor surface even though playback/UI continued underneath and reload did not recover the pixels.
- Native Twitch claims now report the measured Opera titlebar height; Stream Shell uses that value for browser-owned top overscan, with a bounded fallback when no measurement is available yet.
- Pane-fullscreen exit now restores the browser grid rectangle first, then drops native fullscreen ownership and reclaims cluster chrome. This prevents the stock Opera titlebar from appearing underneath the Stream Shell chrome after restore.
- Kept per-layout draggable HUD positions and extended the post-transition viewport settle window slightly; no Twitch URL, mode, mute or playback state is recreated.
- Titlebar native protocol bumped to v6 so an older helper cannot reintroduce the deprecated native HWND-resize path.

**Native helper:** Re-run `native\install-titlebar-helper.cmd` after updating.

## 0.19.11 — Twitch Pane Fullscreen Restore & HUD Position Repair

- Made pane-fullscreen exit deterministic: restore the existing slot HWND to its calibrated grid rectangle, verify the resulting Opera outer bounds once, and issue at most one repair resize when the first transition was not accepted exactly.
- Re-announced the restored Twitch cluster member and repaired cluster z-order without recreating or navigating the Twitch tab.
- Native helper now rebuilds the right-side Twitch chrome ownership after pane fullscreen so the restored A/B window does not keep an exposed stock Opera titlebar.
- Stored draggable Twitch HUD positions separately for Grid and Pane Fullscreen. A HUD dragged beyond the normal 960px slot area while fullscreen therefore returns to its previous reachable Grid position when the slot shrinks.
- Added post-resize HUD settle/clamp passes and stale-drag cleanup to prevent off-screen or intermittently unresponsive HUDs after fullscreen transitions.

**Native helper:** Re-run `native\install-titlebar-helper.cmd` after updating.

## 0.19.10 — Twitch Workspace HUD & Pane Fullscreen

- Replaced the single selected-slot Twitch control bar with one compact draggable HUD in every populated Twitch slot. The collapsed launcher is a four-dot circle; click expands/collapses it and dragging the launcher moves it within that window. Positions persist per slot.
- Simplified the expanded HUD to the local slot only: mode status, mute/unmute, reload, right-pane fullscreen, Edit and clear. A/B/C/D cross-slot selectors are no longer needed because every Twitch window owns its own controls.
- Added per-slot reload without workspace-wide navigation, focus cycling or provider reconciliation.
- Added explicit right-pane fullscreen for a Twitch slot. The selected popup expands over the full 1920x1080 right pane while the other three windows stay alive underneath, then returns to its calibrated 2x2 bounds without reloading.
- Pane fullscreen temporarily exposes the normal Twitch Page interface for Stream slots; leaving fullscreen automatically restores the prior Stream cleanup because the persisted slot mode itself is never changed. Page slots remain Page throughout.
- Extended the native titlebar helper with one-shot Twitch pane fullscreen geometry. It overscans the Opera caption above the pane so the expanded Twitch surface is visually borderless without browser F11, and existing cluster raises keep only the expanded member on top while active.
- Workspace schema v7 migrates v6 in place without recreating A-D. Shutdown clears only transient pane-fullscreen state; URLs, modes and per-slot mute settings remain persistent.

**Native helper:** Re-run `native\install-titlebar-helper.cmd` after updating.

## 0.19.9 — Twitch Stream Chrome Cleanup

- Relaxed Twitch Workspace Stream mode so it now removes only Twitch's global top navigation/header and left navigation sidebar.
- Kept the native Twitch player layout, chat, channel information, action row and lower channel content intact instead of forcing a full-window player.
- Removed the automatic theatre-mode click from Stream mode; switching a slot between Page and Stream no longer changes Twitch's own theatre state.
- Page mode remains completely untouched and continues to expose the normal Twitch UI for Drops, Browse, Inventory and arbitrary Twitch routes.
- Added a minimal app-shell offset correction so the channel page can reclaim the vertical strip previously occupied by Twitch's hidden top navigation without resizing or recreating the Opera window.
- Workspace geometry, persistent playback, per-slot mute state, compositor wake behavior and native helper protocol are unchanged.

## 0.19.8 — Twitch Workspace Lifecycle & Compositor Wake Pass

- Added event-driven A-D native claiming: a workspace slot is claimed as soon as its first real Twitch title/status arrives, eliminating the fixed 700 ms startup race that could leave B-D behind Dashboard after a cold launch. Claims are cached per live window and re-announced once after a native-helper reconnect.
- Added a lightweight compositor wake pulse for existing Twitch tabs when the Workspace returns from Dashboard/Discord. It requests fresh Chromium frames without reload, resize, navigation or focus-cycling, targeting intermittent black surfaces that previously repainted only after tabbing into them.
- Added one cold-start settle raise after native member onboarding. It is no-activate and runs only for a newly-created Workspace, so B-D are restored above Dashboard without reintroducing the old A→B→C→D focus carousel.
- Removed redundant cluster raises after every scheduled claim wave; accepted native claims already repair cluster order themselves.
- Parallelized A-D shutdown and the remaining independent Stream Shell browser-window closes. Runtime ids are detached before teardown, so closing Stream Shell no longer waits for each Twitch/provider window sequentially.
- Workspace geometry, per-slot mute state, covered-playback behavior, Landing/Unified Remote controls and native protocol remain unchanged.

## 0.19.7 — Twitch Persistent Playback & Control Consolidation

- Added a Workspace-only covered-playback guard: if the primary Twitch video was playing while visible, Stream Shell keeps it playing when Dashboard/Discord or another desktop surface covers the Workspace. A user-paused stream remains paused.
- The guard is scoped to Workspace V2 Twitch windows and does not change the existing pause-on-switch behavior for Netflix, Prime Video, Disney+, Crunchyroll or YouTube.
- Collapsed the Landing Twitch utility to one 225 px button, matching Discord width. Drops and the old separate Workspace affordance are no longer exposed because both are now internal Workspace concerns.
- Unified Remote v0.9.0 now uses a 50/50 Discord + Twitch Auxiliary row. The dedicated 15% Drops button and drops-specific active tint were removed.
- Kept the legacy native `twitch-drops` bridge action for backward compatibility, but the shipped Landing and Unified Remote UIs no longer call it.
- Native helper protocol and Twitch Workspace geometry are unchanged; no helper reinstall or slot recreation is required.

## 0.19.6 — Twitch Workspace Chatless Audio & Seam Pass

- Calibrated the four-slot Wide grid to a 20 px per-row overlap: on the 3840×1080 reference each slot is now 960×560, with C/D starting at y=520. The resulting 40 px shared seam keeps stock Opera chrome covered while reducing Twitch-content occlusion.
- Removed the standalone Twitch popout-chat drawer from Workspace V2. It competed with B/D for native z-order and duplicated chat already available inside normal Twitch pages; the shared floating bar no longer exposes Chat.
- Added a per-slot browser-level mute/unmute control to the shared floating bar. The selected slot shows 🔇/🔊 and the choice persists in Workspace state across Twitch SPA navigation and slot reuse.
- Workspace slots now override the legacy global Twitch Auto Mute policy after an explicit slot choice, so manually unmuting a slot is not immediately undone by later Twitch tab updates.
- The v5 → v6 migration preserves the observed mute state where possible, closes any legacy chat drawer, and recreates A–D once at the calibrated direct-final geometry rather than resizing live Twitch surfaces.
- Browser/site zoom remains browser-owned; Stream Shell still does not force a Twitch zoom level.

## 0.19.5 — Twitch Workspace Seam Calibration

- Calibrated the symmetric A/B ↔ C/D overlap from 32 px to 25 px per row. On the 3840×1080 Wide target each Twitch cell is now 960×565, with the lower row starting at y=515.
- Reduced middle-seam occlusion so A/B still cover the lower Opera caption while no longer eating as far into C/D Twitch content or the shared control bar.
- Removed the redundant `All` HUD action. Its only job was to re-raise the already-visible four-member native cluster, so in a healthy workspace it intentionally had no visible effect; the Landing Twitch action remains the workspace-level bring-to-front control.
- Kept browser zoom unmanaged by Stream Shell; Opera/Chromium remains responsible for persisting the user's Twitch zoom level.
- The v4 → v5 workspace migration recreates A–D once at the calibrated direct-final geometry rather than resizing live Twitch surfaces.

## 0.19.4 — Twitch Workspace Shared Control Bar & Seam Repair

- Made the 32 px middle-row caption overlap symmetric: A/B now extend downward while C/D keep their upward overlap, fully covering the remaining stock Opera caption strip at the 2×2 seam.
- Added a one-time workspace schema v4 migration that preserves C/D and recreates only A/B at their new direct-final geometry; normal workspace switching still never resizes healthy Twitch windows.
- Replaced four per-window Twitch HUDs with one shared floating workspace bar. Only the currently focused/selected slot renders it; lightweight A/B/C/D selectors move focus without rerunning the full workspace show pipeline.
- Workspace slot focus now updates `selectedSlot` through one storage-only fast path, keeping the shared bar in sync without provider reconciliation or global shell broadcasts.
- Left Twitch zoom untouched. Browser/site zoom remains browser-owned rather than being forced by Stream Shell, so a user-set 80% can persist normally if Opera retains it.

## 0.19.3 — Twitch Workspace Interaction & Focus Pass

- Fixed the in-page Twitch workspace HUD: its buttons now use real Shadow DOM event listeners instead of an inert `ShadowRoot.onclick` expando.
- Added Enter/Escape handling to the slot editor and made **All** a lightweight z-order operation rather than a full workspace re-show.
- Lower-row slots C/D now start with a 32 px caption overlap so their stock Opera titlebars can sit behind A/B while their client content still begins at the 50/50 row boundary.
- Added a one-time schema v3 migration that preserves A/B (including Drops) and recreates only C/D at the new direct-final geometry.
- Workspace focus and bounds events now bypass generic provider reconciliation, global state broadcasts, and duplicate focused-titlebar claims.
- Native cluster raises now restore C/D first and A/B second, preserving the caption overlap without stealing focus from the lower row.

## 0.19.2 - Twitch Workspace stability pass

- Removed repeated delayed focus/claim cascades from Workspace V2.
- Removed Dashboard raise from Twitch workspace activation.
- Restored the proven native titlebar renderer and kept only a one-shot native cluster raise.
- Removed the duplicate full-show cycle after slot assignment.
- Deduplicated Twitch workspace HUD refreshes and reduced SPA state churn.

## 0.19.1 — Twitch Workspace V2 Surface Repair

- Replaced the Dashboard-backed empty-cell layer with four persistent top-level compositor cells. Empty A-D cells now use an extension-owned slot controller window at the same final 960×540 geometry; assigning a stream/page navigates that exact cell into Twitch instead of creating a separate late popup.
- Added bounded post-create z-order retries without resize/navigation/recreation to cover Chromium/Win32 startup ordering races.
- Disabled the old Dashboard Twitch backdrop UI so it can no longer cover live Twitch cells or present stale `Window is starting…` cards.
- Added native no-activate Twitch-cluster z-order repair while Stream Shell itself owns foreground activation. Returning through Alt+Tab can therefore restore the four-cell compositor above Dashboard without surfacing it over unrelated applications.
- Extended native right-side chrome from the legacy A/B pair to dedicated A/B/C/D plus chat overlay ownership. Empty controller cells are claimed like Twitch cells and receive the same Stream Shell chrome/taskbar identity.
- Added strict slot-controller sender validation for A-D assignment messages.
- Workspace state schema is now v2 and migrates 0.19.0 state in place so existing A/B windows are not orphaned during extension reload.

**Update:** reload the extension and re-run `native\\install-titlebar-helper.cmd` because the native host changed. Protocol remains v5.

## 0.19.0 — Twitch Workspace V2 Foundation

- Replaced the active two-member Twitch Split Lab path with a persistent Wide four-slot compositor. Slots A-D are fixed 2×2 real Opera/Twitch popups created directly at their final 960×540 geometry; empty slots own no browser window.
- The Landing Twitch action now initializes the workspace once and later activations are z-order/focus only. Dashboard and Discord cover live slot windows without resize, off-screen parking or teardown.
- Added explicit per-slot assignment for either a stream channel or an arbitrary `twitch.tv` page. Bare channel roots auto-select Stream mode; deeper Twitch routes stay ordinary pages unless explicitly marked Stream.
- Added a conservative stream-only cleanup layer that hides Twitch navigation/chat/below-player furniture and expands the real top-level channel player instead of attempting to iframe arbitrary Twitch pages.
- Added one persistent top-level Twitch popout-chat drawer shared by the workspace. Chat can switch between channel-bearing slots while reusing the same chat window; hiding it covers the live document instead of destroying it.
- Added Dashboard-backed empty-slot/recovery cells for C/D and any missing slot, plus lightweight in-page slot controls for edit/chat/show-all/remove.
- Extended native v5 Twitch member claiming to A-D/chat without changing the helper protocol. The existing helper remains compatible; the current native custom right-chrome renderer still has dedicated overlay pairs for the first two cluster members only.
- Added `twitchWorkspaceV2` state/diagnostics with fixed geometry, slot URLs, document identity, discard state, chat state and native cluster membership.

**Update:** extension reload only from 0.18.37. The native helper protocol remains v5, so no reinstall is required for this foundation build.

## 0.18.37 — Twitch Persistent Split Workspace

- Sticky 50/50 Twitch workspace after first Split View activation.
- Landing Twitch/Drops actions reuse member A/B instead of closing and recreating the split pair.
- Added document identity/reuse diagnostics for reload verification.
- Native helper protocol remains v5; reinstall is not required when upgrading from 0.18.36.

# Changelog

## 0.18.36 — Twitch Persistent Split + Native Cluster Claim

- Kept the proven direct-final-geometry 50/50 Twitch windows alive when switching to Dashboard or Discord. Wide `Keep Twitch active while covered` now covers the existing pair instead of destroying it, so Drops/stream documents retain their runtime state and window IDs.
- Re-entering the same split mode raises the existing A/B windows in place without URL navigation, resize, parking or recreation. A deliberate normal/Shift split-mode change may still rebuild the pair.
- Restored a narrowly scoped native protocol v5 for the new architecture: split members are claimed independently with exact half-pane bounds and a stable `a`/`b` member identity instead of reviving the old workspace/tiler stack.
- Native taskbar/Alt+Tab identity now preserves both claimed Twitch members as one Stream Shell cluster, and a second right-side chrome pair covers Opera's stock caption on the second half-window.
- The black-surface-sensitive lifecycle remains unchanged: both Twitch windows are still born once at their final 960×1080 coordinates and are not resized during normal surface switching.

**Update:** re-run `native\install-titlebar-helper.cmd` once because the titlebar protocol/helper changed from v4 to v5, then reload the extension. Unified Remote and COBOL finance do not need reinstalling.

## 0.18.35 — Twitch Split Managed-Automation Probe

- Promoted both direct-final-geometry split-lab popups into Stream Shell's Twitch automation trust set without changing their proven window lifecycle or coordinates.
- Twitch channel-points/Drops automation and raid-guard eligibility can now initialize independently in both split windows; the legacy single `twitchWindowId` remains unused for the lab.
- Kept native titlebar claiming, native window-cluster identity, post-creation resize/restore and off-screen parking disabled so this release isolates content/runtime ownership from compositor geometry.
- Extended split diagnostics with per-window `automationManaged` plus the live `data-stream-shell-twitch` root marker so an export can prove whether each Twitch content script actually entered managed mode.
- Preserved normal click as Resume/Home + Drops and Shift-click as the `gronkhtv` + `rainbow6` reference pair.

**Update:** extension reload only. No native-helper, Unified Remote or COBOL-finance reinstall is required.

## 0.18.34 — Twitch Direct Split Lab

- Added a Wide-only `▦` Twitch split-lab action on Landing that transplants the known-good standalone PoC lifecycle into Stream Shell.
- Normal click opens Resume/Home + Drops; Shift-click opens the exact known-good PoC pair (`gronkhtv` + `rainbow6`). Both are created directly at final 50/50 `RIGHT`-pane coordinates with no bootstrap resize, restore pass or off-screen parking.
- Existing single-window Twitch state is retired cleanly before the lab starts and its current non-Drops URL is preserved as the left split target.
- Kept the lab windows outside normal `twitchWindowId` ownership and native titlebar claiming so this build tests Stream Shell background/content integration without reintroducing the failed 0.18.22–0.18.31 cluster stack.
- Added split-lab lifecycle cleanup, Flight Recorder events and diagnostics schema v10 with live window/tab snapshots.

**Update:** extension reload only. No native-helper, Unified Remote or COBOL-finance reinstall is required.

## 0.18.33 — Warm Provider Geometry Repair

- Fixed the remembered warm provider being the only provider capable of restoring across the full 32:9 display instead of the Wide LEFT pane. Warm providers are now created once at the same real LEFT geometry as ordinary providers and then minimized, so Opera keeps the correct restore rectangle.
- Removed off-screen parking from the remembered provider warm-start path. A minimized provider is already hidden; moving it below the virtual desktop could overwrite/lose the restore geometry that the later provider activation depends on.
- Added verified geometry restoration with short bounded retries. Stream Shell now waits until the requested pane bounds are actually observed before focusing and native-titlebar claiming a restored window. This also prevents a transient stale full-display rectangle from failing the helper's Wide pane geometry proof.
- Existing malformed/off-screen warm-provider windows are normalized in place before remaining minimized, preserving the already-loaded provider tab/session while repairing its native restore rectangle.

**Update:** extension reload only. No native-helper, Unified Remote or COBOL-finance reinstall is required.

## 0.18.32 — Twitch Multi-View Hard Reset

- Removed the experimental Twitch multi-window / workspace implementation introduced across 0.18.22–0.18.31 from the active code path.
- Restored the complete Twitch runtime, content automation, titlebar integration and audio behavior to the known-good 0.18.21 implementation.
- Restored the titlebar native helper/client protocol to the 0.18.21 v4 baseline.
- Removed the workspace content script from the shipped package; Twitch returns to the single managed Wide utility window with the established Twitch/Drops navigation behavior.
- Kept the historical 0.18.22–0.18.31 release notes intact so the failed experiment remains documented rather than rewritten.

**Update:** replace the current package with 0.18.32 and re-run `native\install-titlebar-helper.cmd` once to restore the matching v4 native helper. Unified Remote and COBOL finance do not need reinstalling.

## 0.18.31 — Twitch Physical Window Ownership Repair

- Fixed the native Twitch tiler showing fewer physical windows than the floating bar claimed. The runtime now enforces a strict one-logical-instance-per-Opera-window ownership invariant instead of allowing multiple Twitch instances to point at the same popup.
- Added conflict-aware instance registration: assigning a tab/window to one Twitch instance automatically releases stale mappings from every other logical instance. Reconciliation uses the same ownership rule, so duplicate mappings cannot silently reappear later.
- Native Tile now verifies physical window uniqueness before applying slot geometry. If two selected instances still resolve to the same window, the later instance is rebuilt into a fresh popup before layout is applied.
- If a selected tile cannot obtain a unique physical window, it is removed from the active tile set instead of leaving the UI on `4` while only two real windows exist. Diagnostics now expose physical-window count and duplicate ownership mappings.
- Bumped the Twitch workspace/runtime schema to v7. On the first reload from 0.18.30, disposable v6 Twitch runtime windows are closed once and rebuilt from the persistent logical instance list, clearing the corrupt aliasing state that produced the two-window/four-slot screenshot.
- Preserved the 0.18.30 fixed 1/2/3/4 slot geometry, browser-level per-instance mute and the existing v5 native titlebar helper. Custom Twitch titlebar work remains intentionally out of scope.

**Update:** extension reload only. Existing managed Twitch popups will close once during the v6 -> v7 runtime reset and are recreated on demand. No native-helper, COBOL-finance or Unified Remote reinstall is required.

## 0.18.30 — Twitch Native Tile Layout

- Replaced the simulated Twitch Multi layout semantics with a deterministic native-window tiler. Each visible Twitch Page/Embed instance keeps its own real Opera popup and Multi only assigns those windows to fixed slots inside the Wide `RIGHT` pane.
- Added a stable `tileOrder` (maximum four members) separate from chip/order state. Selecting a visible member focuses that exact window without reinterpreting the layout; selecting an untiled member swaps it into the currently selected slot when all four slots are occupied.
- Layout now depends only on visible tile count: 1 = full right pane, 2 = 50/50 columns, 3 = two upper halves plus one centered lower half, 4 = deterministic 2×2. The old Single/Split/Grid/Focus geometry modes no longer drive Twitch window placement.
- Replaced the floating-bar layout controls with explicit `1 2 3 4` visible-tile controls. Multi is now a real toggle: entering Native Tile preserves the selected membership; leaving it returns the selected instance to a single full-right window.
- Adding a Page or Stream while Native Tile is active appends it to the next free slot (up to four) and reflows exactly once. Hidden keep-active contexts are left untouched instead of being resized/parked during every cluster action.
- Chip selection inside Native Tile is now focus-only when membership does not change, avoiding the repeated full-cluster geometry pass that caused needless GPU/compositor churn.
- Added a small vertical overlap between upper and lower native-window rows so the upper windows can cover the lower Opera chrome strip when z-order permits. Custom Stream Shell titlebar repair is intentionally still a separate follow-up.
- Preserved browser-level per-instance mute; Twitch's own player mute state is not used.
- Bumped the Twitch workspace/runtime schema to v6. Existing instances and previous tiled membership migrate into `tileOrder`, while an active 0.18.29 Multi session starts once in Single mode to avoid carrying broken geometry forward.

**Update:** extension reload only. The native v5 titlebar helper from 0.18.27 remains compatible; no native-helper, COBOL-finance or Unified Remote reinstall is required.

## 0.18.29 — Twitch Workspace Interaction Mapping

- Reworked Twitch workspace interaction semantics into an explicit Single/Multi state machine. Selecting a Twitch/Page chip while Multi View is active now selects/focuses that cluster member instead of silently collapsing Multi View into a full-size single window.
- Adding a stream or normal Twitch page now preserves the current mode: additions made from Single open as a single surface, while additions made inside Multi remain inside the active cluster.
- Stabilized Multi membership/main selection. Entering Multi repairs stale main/selected IDs against the actual tiled set, selecting a previously untiled chip promotes it into the cluster, and removing the final tiled member exits Multi deterministically.
- Kept Grid ordering stable when selection changes. Main-member ordering is now only applied to layouts that actually need a primary tile (`Single`, `Split`, `Focus`).
- Fixed stale Split/Grid geometry leaking into later actions. Twitch windows that are no longer visible members are normalized back to full `RIGHT` bounds underneath the active surface when keep-active is enabled, instead of remaining as ghost half/quarter windows.
- Single-surface switching performs the same one-time geometry normalization, so a previous Multi layout cannot randomly reappear after a focus/z-order change.
- Bumped the Twitch workspace/runtime schema to v5. Existing instances, tile membership and layout preferences are preserved, while an active pre-0.18.29 Multi session starts cleanly in Single mode after reload.
- The native v5 titlebar helper from 0.18.27 is unchanged; custom-titlebar work for the Twitch cluster remains intentionally out of scope for this release.

**Update:** extension reload only. No native-helper, COBOL-finance or Unified Remote reinstall is required.

## 0.18.28 — Twitch Workspace Stabilization

- Removed the off-screen parking churn from normal Twitch instance switching when `Keep Twitch active while covered` is enabled. Managed Twitch windows now stay warm on their real right-pane coordinates and switching primarily changes focus/z-order instead of moving every GPU-backed Twitch surface out of and back into the desktop.
- New Twitch Page/Embed popups are no longer created and immediately parked while they are still loading, avoiding an Opera GX compositor path that could leave restored Twitch pages on an indefinite black surface.
- Made Twitch active-window persistence idempotent so repeated focus events no longer rewrite session/local runtime state when the active HWND did not actually change.
- Replaced the floating-bar state refresh path with a lightweight snapshot. Normal UI refreshes no longer reconcile every Twitch window and query every mapped tab; full live reconciliation is reserved for diagnostics.
- Floating bars now use local browser focus as their visibility authority and hide immediately on blur, eliminating transient double bars while active-window storage catches up.
- Stopped every Twitch content script from reacting to session-runtime identity writes. Workspace redraws now follow logical workspace changes plus explicit focus catch-up only.
- Multi View geometry is diff-applied: unchanged Twitch windows are no longer restored/resized on every workspace action, and native cluster claims are scheduled once per discovered window instead of repeatedly for every layout pass.
- Browser-level per-instance mute and the native v5 Twitch window-cluster identity from 0.18.27 remain unchanged.

**Update:** extension reload only. The 0.18.27 native titlebar helper remains current; no native-helper, COBOL-finance or Unified Remote reinstall is required.

## 0.18.27 — Twitch Multi-View Window Cluster

- Replaced the dedicated Multi View popup with a real Twitch window-cluster layout. Every Twitch Page or Embed instance owns one managed popup, and Multi View now tiles the selected instances directly inside the existing Wide `RIGHT` pane.
- Added per-instance Multi inclusion (`▦`) so normal Twitch pages such as Home, Drops, Campaigns, Following/Directory and arbitrary `twitch.tv` URLs can be arranged beside stream embeds instead of only replacing the full Twitch pane.
- Added Single, Split, Grid and Focus geometry for mixed Page/Embed window clusters; the selected/main instance remains the focus authority while non-visible contexts stay warm off-screen.
- Reworked stream audio control to Chromium tab-level mute. Stream Shell no longer has to toggle Twitch's own player mute state: the embed is logically unmuted while the containing managed tab is muted/unmuted externally.
- Upgraded the native titlebar protocol to v5 and added member-aware Twitch surface claims so multiple simultaneous Twitch HWNDs can remain registered as one logical `right|twitch` Stream Shell cluster.
- Native taskbar/Alt+Tab reconciliation now preserves every registered Twitch cluster member instead of minimizing all but one persistent Twitch HWND.
- Diagnostics schema v11 exposes Multi View layout/tiled-instance state, while native status reports the Twitch cluster member count/map.

**Update:** reinstall the native titlebar helper with `native\install-titlebar-helper.cmd`, then reload the extension. No COBOL-finance or Unified Remote reinstall is required.

## 0.18.26 — Twitch Popup Bootstrap Geometry + Diagnostics

- Fixed the remaining inert Twitch actions in Opera GX by restoring popup creation to the valid visible `RIGHT` pane geometry before moving inactive Twitch contexts to the off-screen parking area.
- The 0.18.24/0.18.25 popup model had started new Twitch popups directly at parking coordinates below the virtual desktop; on the tested Opera GX setup this could fail before any managed Twitch window existed, so both Landing and native-titlebar Twitch actions appeared to do nothing.
- New managed Twitch popups now bootstrap at the established right-pane bounds and are only parked after creation. Existing window reuse, one-popup-per-Page-context state and the workspace model remain unchanged.
- Added Twitch show-requested/show-complete/show-failed Flight Recorder events so activation failures are visible in exported diagnostics instead of only the service-worker console.
- Diagnostics schema v10 now exports the Twitch workspace snapshot, active/managed window state and a dedicated Twitch overview card.

**Update:** extension reload only. No native-helper, COBOL-finance or Unified Remote reinstall is required.

## 0.18.25 — Twitch Popup Bootstrap Recovery

- Fixed Twitch actions from Landing and the native titlebar becoming inert after the 0.18.24 page-window migration.
- Stopped importing legacy/broken pre-0.18.25 Twitch session runtime IDs into the popup-window runtime model; schema-mismatched Twitch runtime identity is now discarded and rebuilt lazily while persistent logical instances remain intact.
- Removed all Twitch `tabId -> popup` migration/conversion paths. Opera GX does not reliably support converting already-escaped normal-browser tabs into the managed popup topology used by Stream Shell.
- New Page instances, Drops and the Multi View host now create clean managed popup contexts directly with their target Twitch URL.
- Twitch-created external tabs are re-opened in a fresh managed popup and the disposable spawned tab is closed instead of being moved between Opera windows.
- Kept the Phase-2 floating bar, logical Page/Embed instance state, one-popup-per-context model, layouts, titlebar routing and `rightMode=twitch` compatibility unchanged.

**Update:** reload the extension. No native helper, COBOL finance or Unified Remote reinstall is required. Twitch tabs leaked into Opera's normal browser area by 0.18.23 can be closed manually; 0.18.25 intentionally does not move or close pre-existing user/browser tabs during migration.

## 0.18.24 — Twitch Page-Context Window Isolation

- Fixed Phase-2 Twitch workspace actions escaping into Opera's normal browser window when creating additional tabs from the managed popup.
- Replaced the fragile multi-tab-in-one-popup assumption with one managed popup window per real Twitch Page instance plus one dedicated popup for the Multi View workspace host.
- Kept `rightMode=twitch` as one logical right-side surface: the selected Twitch popup occupies `RIGHT`, while inactive page/workspace popups are parked off-screen and kept reusable.
- Added runtime mappings for `instanceId -> windowId/tabId`, a selected Twitch surface window, and a dedicated workspace-host window.
- Page chips, Drops, arbitrary Twitch URLs and the Multi View host now switch between managed popup contexts instead of creating normal Opera tabs.
- Added migration for known 0.18.23 runtime tabs: when their session mapping survives, leaked normal-browser Twitch tabs are moved into dedicated managed popups.
- Updated titlebar, focus, shutdown and Twitch Volume Boost routing to follow the selected Twitch surface window instead of assuming one fixed Twitch window ID.
- Preserved the visible floating bar, Stream/Page instance model, stream layouts, Twitch/Drops compatibility projection and Unified Remote semantics from 0.18.23.

**Update:** reload the extension. No native helper, COBOL finance or Unified Remote reinstall is required. Any normal Opera tabs already leaked by 0.18.23 can be closed manually if their session mapping did not survive the reload.

## 0.18.23 — Twitch Workspace Phase 2 + Floating Bar Revival

- Added the first visible Twitch Workspace UI as a draggable, persisted floating control bar inside managed Twitch tabs, intentionally reviving the old pre-titlebar floating-control concept for a new workspace-specific job.
- Added chips for Multi View, reusable page instances and stream instances; non-pinned instances can be closed directly from the bar.
- Added an inline `+` panel that accepts a channel/Twitch URL and explicitly creates either a Stream instance or a real Page instance.
- Added a dedicated Twitch-hosted workspace tab and official `player.twitch.tv` iframe tiles for simultaneous streams without an external MultiTwitch service.
- Added Single, Split, Grid and Focus layouts plus main-stream selection and per-tile reload/close controls.
- Kept arbitrary Twitch pages as real logged-in browser tabs/contexts; page chips switch those tabs instead of attempting to iframe normal Twitch pages.
- Added robust workspace-host identification via a Twitch HTTPS marker URL so restored/reloaded sessions do not accidentally adopt the host as a normal page instance.
- Kept `rightMode=twitch`, existing Twitch/Drops buttons, native titlebar behavior, auto-claim/raid automation and Unified Remote compatibility unchanged.
- Chat switching and Player-API audio ownership remain intentionally deferred to the next workspace phase.

**Update:** reload the extension. No native helper, COBOL finance or Unified Remote reinstall is required.

## 0.18.22 — Twitch Workspace Phase 1

- Replaced the managed Twitch popup's strict single-tab invariant with a phase-1 instance manager while keeping Twitch as one Wide-only right-side surface.
- Added persistent logical Twitch page-instance state plus session-only runtime tab mappings, selected-instance state and a reserved workspace-host tab slot for the later embed workspace.
- `Twitch` and `Drops` now use separate reusable tabs in the same managed Twitch window, so switching to Drops no longer destroys/reloads the normal Twitch page context.
- Added internal add/select/close/reload/mute page-instance operations and Twitch URL/channel normalization for the later chip/tab UI.
- Adopted Twitch-created tabs/popups into the existing managed Twitch window instead of rewriting the source tab back to the new target.
- Changed raid protection from one global guard to per-tab guards and stop Twitch Volume Boost capture when the active managed Twitch tab changes.
- Preserved `rightMode=twitch` and the legacy `twitchTarget=resume|drops` projection so Landing, native titlebar and Unified Remote behavior remain compatible during the migration.
- Reserved a lazy `workspaceHostTabId` and instance-context message contract for Phase 2; no multi-stream embed UI is enabled yet.

## Unreleased

## 0.18.21 — Unified Remote Active-State Rollback

- Rolled the Unified Remote runtime/state-update path back to the known-good v0.8.3 implementation after v0.8.4 stopped live active-state highlighting on the installed remote.
- Kept the requested lower-intensity active backgrounds for Discord (`#343b68`) and Twitch (`#4c2d63`).
- Restored Discord's inactive background to the shared neutral remote color (`#66707d`); no special Discord idle color remains.
- Kept the YouTube Windowed Fullscreen reflow fix from 0.18.20 unchanged.

**Unified Remote:** re-run `integrations/unified-remote/install-unified-remote.cmd` and restart Unified Remote Server. No native-helper, COBOL-finance or other reinstall is required.

## 0.18.20 — Remote Contrast + YouTube Windowed Reflow

- Tuned Unified Remote v0.8.4 auxiliary highlighting: Discord now uses a darker idle surface plus a restrained active blue, while Twitch uses a less saturated/darker active purple so both logos remain readable.
- Kept provider/navigation/Volume/Drops active-state semantics unchanged.
- Fixed live YouTube Windowed ↔ Windowed Fullscreen switching leaving stale player geometry until a page refresh.
- Added bounded YouTube layout-refresh pulses after the Stream Shell root marker changes and after theater-mode transitions, letting YouTube recompute player dimensions for both directions without reloading the page.
- Preserved the existing rule that Stream Shell only restores theater mode when Stream Shell itself forced theater mode.

**Unified Remote:** re-run `integrations/unified-remote/install-unified-remote.cmd` (or recopy the custom remote) and restart Unified Remote Server. No native-helper rebuild is required.

## 0.18.19 — COBOL Printable Financial Report

- Added a printer-ready A4 Financial Operations report generated by the real GnuCOBOL reconciliation worker, not reconstructed in JavaScript.
- COBOL now retains the reconciled service rows and emits a fixed-width statement with report date, service/status/billing/cadence columns, monthly and annualized values, summary totals and monthly billing exposure.
- Added `PRINT REPORT` beside `RECONCILE`; printing uses the COBOL-produced statement and supports the browser print dialog / Save as PDF path.
- Print output is invalidated whenever a price or cadence changes, requiring a fresh reconciliation before printing stale numbers.
- Extended the finance installer self-test to verify the printable-report markers and report body in addition to the machine-readable totals.
- Added an explicit Linguist mapping for `*.cob` as COBOL; the finance worker is now materially larger than the bundled Lua remote, so COBOL can surface as a first-class repository language instead of being folded into Other.

**COBOL finance helper:** Re-run `integrations/cobol-finance/install-cobol-finance.cmd` after updating.

## 0.18.18 — COBOL Finance Installer Compatibility

- Removed the stale exact-version gate from the COBOL finance installer; it now compiles the finance bridge/worker from the current checkout instead of only accepting Stream Shell 0.18.15.
- Reads the current manifest version dynamically for installer output, so later compatible patch releases can reinstall the finance worker without being rejected before compilation.
- Generalized the native-host runtime-path diagnostic so it no longer points to one obsolete Stream Shell version.
- No finance calculation, billing classification or Wide-only UI behavior changed from 0.18.17.

## 0.18.17 — Crunchyroll Google Play Billing Source

- Added Crunchyroll to the Google Play subscription cross-check so Play-billed Crunchyroll memberships show `Google Play` instead of an empty billing source.
- Preserved renewal/end dates supplied by Crunchyroll itself while deliberately not substituting dates inferred from the multi-card Google Play page.
- Finance billing exposure now classifies Play-billed Crunchyroll under Google Play after the next subscription sync.
- No COBOL/native finance reinstall is required; reload the extension and run subscription sync once.

## 0.18.16 — Finance Billing Exposure Cleanup

- Removed the dedicated Amazon exposure bucket from the Wide Financial Operations report.
- Classified Netflix, Prime Video, Disney+ and Crunchyroll as Direct billing when no explicit billing-source label is available.
- Kept explicit Google Play billing separate for services such as YouTube and Discord.
- Folded any other explicit provider billing source into Direct while retaining Other / unknown as a fallback for genuinely unresolved cases; the fallback is hidden from the exposure strip while it is zero.
- Simplified the COBOL ledger billing code set from `D/G/A/O` to `D/G/O` and removed `AMAZON_CENTS` from the reconciliation report.
- Updated the native ledger validator and Wide exposure grid for the new three-bucket model.

**COBOL finance helper:** Re-run `integrations/cobol-finance/install-cobol-finance.cmd` after updating.

## 0.18.15 — COBOL Runtime Path Hardening

- Fixed the Wide Financial Operations worker failing at runtime with Windows status `0xC0000135` when Opera did not inherit the MSYS2 UCRT64 `bin` directory in `PATH`.
- The finance installer now detects the standard MSYS2 UCRT64 GnuCOBOL installation in addition to normal `PATH` lookup.
- The installer automatically configures `COB_CONFIG_DIR`, `COB_COPY_DIR` and the GnuCOBOL runtime/library paths when an MSYS2-style compiler layout is detected.
- The installed native finance bridge now stores the compiler/runtime `bin` directory and prepends it to the COBOL child process environment, so `libcob` and its MinGW dependencies resolve even when Stream Shell is launched from Opera.
- Improved the native bridge diagnostic for Windows DLL-load failure (`0xC0000135`).
- No Landing/Compact UI behavior changed from 0.18.14; reinstall the COBOL finance integration after updating.

## 0.18.14 — Wide COBOL Finance

- Added a hidden Wide-only Financial Operations surface behind the Landing Subscriptions heading.
- Added local per-service price/cadence storage and fixed-width subscription-ledger generation for the six displayed subscription services.
- Added `integrations/cobol-finance/` with a real GnuCOBOL reconciliation worker plus a C# Native Messaging bridge.
- COBOL returns active/ending counts, monthly run rate, annualized expenditure and billing-source exposure for the report.
- Kept Compact free of the finance runtime; `finance.js` is included only in the Wide Landing bundle.
- Added a compile-time/runtime self-test to the finance installer and kept all install/uninstall entry points inside the integration folder rather than the repository root.
- The existing titlebar helper does not require a rebuild; the separate COBOL finance native host must be installed for reconciliation.

## 0.18.13 — Pause Inactive Provider Playback

- Pauses provider playback through the shared provider adapter before an outgoing provider window is muted/minimized during provider switches.
- Applies the same pause-before-park behavior when returning to Wide Landing/Home and when Compact Dashboard replaces a provider surface.
- Keeps Wide Dashboard/Settings behavior unchanged because the left provider remains visible there.
- Does not auto-resume playback when returning to a previously parked provider; playback remains paused until the user resumes it.
- Added the missing Unified Remote release-note history from v0.1.0 through v0.7.2 alongside the already bundled v0.8.x notes.
- No native-helper reinstall is required for this release.

## 0.18.12 — Unified Remote Repository Integration

- Added the first-party Stream Shell Unified Remote v0.8.3 under `integrations/unified-remote/` instead of maintaining it as a detached sidecar archive.
- Mirrored Unified Remote's `Remotes/Custom/Stream Shell` subtree inside the repository and added Windows installer/uninstaller wrappers targeting the official `C:\ProgramData\Unified Remote\Remotes\Custom\Stream Shell` location.
- Documented the native titlebar-helper dependency, install/update flow, Compact/Wide behavior and active-state semantics.
- Updated public project/version descriptions to include the optional remote-control integration.
- No Stream Shell runtime, provider, window-management or native-helper behavior changed from 0.18.11.

## 0.18.11 — Unified Remote State Sync Fix

- Added an explicit `twitchTarget=resume|drops` bridge state while keeping `rightMode=twitch` unchanged for existing Twitch window, Auto-Mute and cleanup logic.
- Included the Twitch target in native titlebar state deduplication so switching between Twitch Resume and Drops always propagates even when the right-side surface itself does not change.
- Kept the target synchronized when the managed Twitch tab navigates between Drops Inventory and normal Twitch content, so external highlighting reflects the live page instead of only the last remote action.
- Extended `StreamShellTitlebarHost.exe --status` with `twitchTarget` for deterministic external-control highlighting.
- Kept the existing Volume Boost state export available for Unified Remote active-state styling.

## 0.18.10 — Unified Remote Action Surface

- Wired the remaining Unified Remote controls through the local native control bridge: Home, Settings, all five providers, Reload, Volume Boost, Discord, Twitch and Kill.
- Added a native bridge status query so external control surfaces can adapt to the active Wide/Compact layout instead of assuming the 32:9 action set.
- Marked Discord and Twitch controls as Wide-only at the bridge boundary; Compact remotes can hide those actions and receive an explicit `unsupported-compact` error if invoked externally.
- Split Twitch into separate Resume/Show and Drops Inventory actions while keeping the established single-window Twitch model; no legacy Drops worker is restored.

## 0.18.9 — Unified Remote Control Bridge

- Added a local named-pipe control bridge to the existing native titlebar host so trusted local control surfaces can reuse Stream Shell's existing action vocabulary instead of duplicating provider/window logic.
- Added `StreamShellTitlebarHost.exe --action <name>` client mode with explicit action allowlisting and bridge-ready/error responses.
- Kept the native-messaging protocol at v4; the bridge forwards accepted actions through the same native action event path already used by the titlebar.
- Added the first Unified Remote bridge pilot for Dashboard while leaving the remaining remote buttons in preview mode until the transport is verified on-device.

## 0.18.8 — Display-Target Settings + Compact Occlusion Fix

- Fixed Compact titlebar occlusion checks at monitor edges by using DWM visible frame bounds instead of Chromium's invisible maximized resize frames; focusing a window on an adjacent monitor no longer hides unobstructed Stream Shell chrome.
- Added display-target-specific Windowed Fullscreen settings for 32:9, 16:9 and 16:10, including YouTube quick actions and YouTube/Crunchyroll double-click gestures, while keeping unrelated provider settings shared.

## 0.18.7 — YouTube Compact Titlebar / Focus Repair

- Normalized Compact YouTube titlebar sizing to the same 34-logical-pixel Opera caption baseline used by the other providers, preventing YouTube from collapsing the custom titlebar geometry.
- Compensated YouTube's fixed masthead/page layout for the native helper's 8-logical-pixel caption overhang so the corrected titlebar height no longer clips the top of YouTube's own controls.
- Hardened Compact YouTube focus-loss handling: transient unclaimed Opera helper/tool HWNDs no longer count as real occluders, while the real foreground Opera window, known normal Opera windows and foreign applications still do.
- Added a YouTube-only second fullscreen-state confirmation after cross-window focus changes so one transient false Fullscreen API sample cannot resurrect the titlebar over a still-active fullscreen transition.
- Fixed Compact 16:9 subscription row sizing so enlarged subscription content no longer overlaps the Subscriptions / Updated header.
- Removed the Now Playing card from Compact 16:9 and 16:10; Now Playing remains a Wide-only multiscreen feature.
- Removed the Compact-only minimized-provider snapshot retention and background playback-indicator path that only supported that card.
- Kept Compact 16:9/16:10 native titlebar chrome suppressed when a fullscreen provider loses foreground focus; Alt-Tab no longer clears the fullscreen state, while Wide keeps its existing fullscreen geometry behavior.
- Reconciled Compact fullscreen titlebar state against the live provider document after focus changes, so true fullscreen keeps chrome hidden while a stale fullscreen claim no longer hides the titlebar when Stream Shell remains visibly unobstructed on another monitor.

## 0.18.6

- Increased Compact 16:9 subscription provider icons and provider-name typography again for better balance with the rest of the dashboard.
- Enlarged subscription status pills so the larger status text has proper vertical breathing room instead of nearly touching the capsule edges.
- Increased renewal/date/source text sizing in the 16:9 subscriptions panel.
- Reworked Compact 16:9 subscription dividers as dedicated centered separators so they stay aligned after the larger row/icon sizing.
- Release notes now live exclusively under `release-notes/` instead of accumulating in the repository root.

## 0.18.5

- Increased Compact 16:9 Watchlist/Search panel typography so tabs, sort controls, subtitles and empty-state copy scale with the rest of the widescreen layout.
- Enlarged Compact 16:9 subscription provider icons, names, status labels, renewal/source text and panel heading now that the 16:9 target has its own vertical budget.
- Moved per-version release notes into `release-notes/` to keep the repository root from accumulating release-note files.

## 0.18.4

- Fixed Compact dashboard horizontal gutter symmetry so the right-edge inset now matches the left side on both 16:9 and 16:10 targets.
- Used more of the lower 16:9 viewport by enlarging the Compact subscriptions panel and its internal row spacing instead of leaving dead space beneath the layout.
- Slightly increased the 16:9 outer gutter and provider/media separation for a cleaner widescreen balance.

## 0.18.3

- Further tuned the Compact 16:9 dashboard: larger Stream Shell brand mark, slightly larger outer gutters, larger inter-section spacing, taller primary content blocks and expanded subscription height to use the viewport better.
- Increased Watchlist/Search/media-panel and empty-state readability on Compact 16:9, including larger watchlist message typography.
- Fixed Compact subscription header clipping introduced by the previous 16:9 sizing pass.
- Compact native titlebar chrome on 16:9 and 16:10 now remains visible while Stream Shell stays unobstructed, matching Wide's visible-until-occluded behavior instead of hiding immediately on Alt-Tab.

## 0.18.2

- Tuned the Compact 16:9 Dashboard independently from 16:10: slightly larger provider cards, typography, media controls and subscription text with a larger provider/media gutter.
- Enlarged the Compact 16:9 provider wordmark while keeping the Stream Shell brand mark unchanged.
- Fixed Compact provider titlebar chrome being clipped by Chromium's invisible maximized-window resize frame at monitor edges.

## 0.18.1

- Added native 16:9 display targeting while reusing the existing Compact titlebar and single-surface layout.
- Auto display priority is now 32:9 > 16:9 > 16:10.
- Forced Compact mode supports both 16:9 and 16:10 targets and prefers 16:9 when both are connected.
- Diagnostics now identify the selected aspect target explicitly.

## 0.18.0

- Added a default-on YouTube cleanup switch for Playables / instant-game shelves and navigation.
- Fixed Compact native titlebar chrome remaining visible during true provider fullscreen.
- Reduced Compact/native hot-path work by trusting claimed HWND mappings, throttling Alt+Tab presentation repair and avoiding full browser-window enumeration during claim heartbeats.
- Parallelized independent Compact Home media helper loading.
- Warm-start providers are created offscreen before minimization so Compact no longer flashes the remembered provider across the full display at launch.

This is not a complete history of every private build. It records the recent public baseline and the refactors/fixes immediately leading into it.

## 0.17.12

- Fixed YouTube playlist/autoplay transitions caching the previous video's title in Now Playing and Continue Watching.

## 0.17.11

- Fixed the Manifest V3 match pattern used by the Volume Booster fullscreen bridge.
- Volume Booster can temporarily release tab capture for native fullscreen and reattach afterward.

## 0.17.9

- Hardened active YouTube Shorts detection beyond the fragile `is-active` marker.
- Shared the resolver with Shorts icon replacement, Auto-Like and active-video lookup.

## 0.17.8

- Added temporary Shorts discovery during delayed `watch/home → shorts` mounting without restoring a global YouTube observer.

## 0.17.7

- Watchlist toggle now reopens the last active library tab during the same session.
- Improved delayed Shorts heart → thumbs-up replacement.

## 0.17.6

- Fixed stale YouTube title caching across SPA navigation.

## 0.17.5

- Fixed immediate Return YouTube Dislike hydration in Windowed Fullscreen by removing a conflicting zero-opacity ancestor while keeping the hidden column off-screen/non-interactive.

## 0.17.1

- General performance cleanup across Twitch, Netflix, Prime, Dashboard and Landing.
- Removed unnecessary document-wide/root mutation work and reduced idle polling.

## 0.17.0

- Large YouTube runtime refactor.
- Replaced the old document-wide mutation observer with targeted observers and bounded navigation settle passes.
- Reduced repeated DOM scans, geometry reads and static Now Playing metadata work.
