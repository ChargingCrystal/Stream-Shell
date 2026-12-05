# background ownership

Owns the extension worker: windows, layout, native connections, Twitch orchestration, subscriptions, message routing and lifecycle. Start from the domain table in ../docs/ARCHITECTURE-MODULES.md or use `node tools/architecture.mjs locate <symbol>`.

Only files declared in the same domain may call private symbols directly. Cross-domain code uses `ssBackgroundPorts.<domain>.<member>` and its exact import contract. Router code validates sender/payload, delegates, and responds; do not move feature implementation into the router. Keep Chromium listeners synchronously registered during worker startup. Avoid adding storage/API work to focus-event fast paths. Preserve transition serialization and native identity checks.

Build: `node tools/architecture.mjs build background`. Relevant regressions: `background/tests/`. Native runtime changes belong in ../native, DOM automation belongs in ../providers/player. Never edit ../background.js directly.

## Coordination

- `config.js` owns constants. Display owns immutable pane geometry.
  `workspace-admission.js` owns transition serialization, renderer admission
  and the shutdown gate. `focus-cache.js` owns the cached focus inputs.
- `landing-surface.js` and `dashboard-surface.js` own creation and reuse.
  Selection and navigation use named operations and can be found separately
  from creation. `mangayomi-native.js` owns the native transport and passive
  visibility operations.
- `state-notifications.js` accepts publication requests. The startup-bound
  `state-publisher.js` writes the UI/native snapshots. `titlebar-actions.js`
  and `titlebar-twitch-lifecycle.js` bind the specific handlers for host
  actions and acknowledgements. These callbacks preserve the bidirectional
  protocol without imports between the transport and consumers.

## Native titlebar state

Titlebar owns its connection, handshake, state signature, settings flag and
reconciliation timers. Audio owns the volume indicator. Titlebar reads it
through `audio.isTitlebarVolumeActive` and clears it through
`audio.resetTitlebarVolumeActive` on native shutdown.

## Twitch claim diagnostics

Start at `src/05aa-twitch-workspace-v2.js:getTwitchWorkspaceV2ClaimSnapshot`.
The Twitch domain owns its claim Map and force-rebind Set; neither is exported.
The health domain calls the snapshot API and the diagnostics router forwards the health response. It must
not reconstruct claim state or access the collections. Input: integer Chromium
window ID. Output: frozen detached summary or null for invalid/missing IDs.
Ages are milliseconds at read time; unknown acknowledgement is null. No storage,
IPC, timers, focus changes or writes occur. Updates remain inside Twitch's existing
claim/acknowledgement/reset operations.

For changes here: `node tools/architecture.mjs build background`, then
`npm run check:twitch`. This checks Background contracts/parity and Twitch plus
diagnostics/router regressions, without running unrelated Settings/media tests.
Run the full gate before releasing. Autojoin lives in `providers/player/twitch-automation.js`, and explicit playback-error recovery in `providers/player/twitch-error-recovery.js`.

Optional Twitch content loads through Twitch's `loadTwitchWorkspaceV2Content(sender, kind)` port. The gateway maps the two message names and replies. The Twitch domain verifies sender and managed slot, and owns the script list and injection target. Automation requires a document ID. HUD retains the existing top-frame fallback.

Provider window creation deduplication lives in `src/02-providers.js`. Shutdown clears the private map via the providers port. Clearing tracking does not cancel operations already in flight.

Landing and Dashboard own their own in-flight window creation state. Shutdown resets their tracking through each window module port.

## Shutdown and reopen

Workspace owns transition admission and the shutdown promise. It closes
admission synchronously, then waits for the window transition queue to settle.
The Shutdown domain closes the resources. Popup open awaits pending cleanup
before resuming admission. Run `npm run task -- check shutdown`.

## Display profile

Display owns the cache and publishes immutable profiles, including nested
display and layout geometry. Use `display.getCachedStreamShellDisplayMode`
for synchronous decisions. Cached diagnostics use
`display.getCachedStreamShellDisplayProfile`. Both return null before
initialization. Use the async getter when a caller needs to initialize the cache.
Workspace publishes frozen LEFT and RIGHT pane rectangles. Display submits
both through `workspace.applyStreamShellPaneGeometry`. Read the ports again
when a later operation needs geometry after a display change.

## Renderer handoff

Workspace owns the handoff lease and warm-up deadline. Twitch calls
`workspace.markStreamShellRendererCold` after opening new popups.
Run `npm run task -- check shutdown` to verify startup pacing and reopening.

## Focus reconciliation

Compact marks each focus event and checks whether it is still current after
asynchronous reads. Wide sends provider focus updates from the cached browser
event and compares against the last dispatched focus when events coalesce.
Run `npm run task -- check provider-resources` for both paths.

Events owns the private Wide focus cache. Workspace asks for cached renderer
IDs, then checks live Chromium IDs where admission requires it. Cached Health
uses a detached diagnostics projection. Neither consumer receives the cache.
Wide Events sends the slot and window IDs through
`twitch.rememberTwitchWorkspaceV2Focus`. Twitch coalesces rapid focus changes,
validates the window against current storage and persists only changed
selection without broadcasting. The private Twitch record write queue also
orders explicit focus, mute and raid preferences, window removal and
workspace close. These operations read current state inside the queue
and perform tab/window effects and broadcasts after the commit. Assignment, clearing and fullscreen use the
window transition queue for their browser effects, and workspace startup
calls the private assignment path for Drops from inside that transition.
Popup attachment checks the current slot before storing new window IDs.
Legacy migration shares one in-flight operation. It inspects old windows
outside the record queue, rechecks the schema inside it and retires old
windows after commit. The storage ownership check assigns the key to Twitch.

## State, messages and storage writers

Use `../docs/RUNTIME-PROTOCOLS.md` to locate client and worker endpoints.
The gateway delegates the shell UI state to `events.readShellUiState` and keeps
a separate health port for cached and on-demand diagnostics. Both views live
in `src/13a-dashboard-diagnostics.js`. Twitch owns slot focus and persistence.

`src/13-self-test.js` owns the launch checks and provider self-test reports.
Workspace starts the self-test after Home window claims and proceeds to the
state broadcast. Workspace and the gateway supply the Titlebar connection
probe. The self-test calls it after the browser window probe, so the recorded
connection reflects the same stage of startup.

`src/08a-continue-watching.js` is the only writer of the Continue Watching list.
Provider progress and home UI commands reach it through the sender-checked
gateway. `src/02-providers.js` is the only writer of provider-window registrations.
Both owners queue read/modify/write operations. Read-only storage clients may
still read these keys. The project gate checks statically identifiable writes.

For provider resource notifications, start at `syncManagedProviderResources`
in window events. It applies lifecycle rules and resolves IDs.
`resources.broadcastProviderResourceWindowStates` receives those IDs
and owns the browser facts and tab messages. The Wide focus fast path
retains its separate cached notification path.

The flight recorder owns its buffer. Cache-only diagnostics calls
`telemetry.readCachedFlightRecorderSnapshot(60)`; deep diagnostics uses
`telemetry.getFlightRecorderSnapshot` to hydrate and add persistence metadata.
The Twitch window and subscription sync locks live in their respective domains.

Provider URLs and labels used by the worker are owned by
`src/00-provider-targets.js`. Look up a provider with
`providerTargets.getProviderTarget`, or list IDs with
`providerTargets.listProviderTargetIds`. The catalog owns its map and returns
frozen records. Workspace still coordinates window teardown after a custom
provider is removed. Run `npm run task -- check provider-targets`.

For performance incidents, the gateway validates the renderer sender and
calls `titlebar.reportStreamShellPerformanceIncident`. The same operation
handles the worker's heartbeat incidents. The Flight Recorder validates the incident and
queues the local copy. Titlebar forwards the normalized fields to the native
helper if its connection is ready. Both paths are covered by
`background/tests/performance-blackbox.test.js`.

`src/05-discord-native.js` owns the native message format for Discord and
foreground queries. `src/05-discord.js` coordinates Discord window actions.
`src/10-window-visibility.js` measures Landing exposure from browser windows
and the native foreground reply. Events decides when a probe is allowed.
Run `npm run task -- check discord` for the transport and visibility fixtures.

For Titlebar diagnostics, use `titlebar.getTitlebarDiagnosticsSnapshot` for
a synchronous copy of the native status, artwork details and counters.
The launch self-test only needs `titlebar.isTitlebarConnected`.
Health keeps the Dashboard reply format and selects cached or probed visibility.

Titlebar owns the native status message. Twitch diagnostics calls
`titlebar.getTitlebarTwitchClusterDiagnostics`. The claim audit calls
`titlebar.getFreshTitlebarTwitchMemberIds`: null means the native report
cannot verify cluster membership, and an empty set means the fresh report
contains no members. Only the claim acknowledgement confirms browser-window
identity.

Twitch uses Titlebar operations to send window claims, raise the cluster and
set panel fullscreen. Titlebar checks the connection and builds the native
payload. Twitch owns the window identity and retry state. A successful send
means the message was posted. The claim remains pending until acknowledged.
