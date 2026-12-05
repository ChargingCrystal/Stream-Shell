# native ownership

Owns the Windows titlebar host. `StreamShellTitlebarHost.cs` contains shared
interop declarations. The host compiles as one C# partial class. Review the
[exact cross-file calls](titlebar-contract.json) with
`node tools/architecture.mjs boundary <symbol>`. The quality gate rejects
reads and writes to another file's state fields. Shared Win32 constants
and `StateLock` remain available to their declared consumers.

| Change | Entry point |
| --- | --- |
| Native Messaging command | `16-Native-Command-Routing.cs` validates the envelope and routes it. The browser peer is `background/src/06-titlebar.js`. |
| End of the browser connection | `15-Native-ReadLoop-And-Status.cs` reports EOF or a reader fault to `RequestHostShutdown`. The shutdown command calls the same operation. |
| UI thread and teardown | `01-HostLifecycle-And-WindowProc.cs` owns the shutdown flag and wakes its own UI message loop. Its `finally` block calls its own `CleanupWindows`. Cleanup delegates application state and resource disposal to the owners. |
| Managed HWND claims | `04-Surface-Claims-And-Rebind.cs` owns writes to the pending and accepted maps, including stale entries and reset. Lookups can evict invalid handles. Use its named operations from other parts. |
| Browser display state | 06 owns initialization and partial updates. Native status and 17 (Control Bridge) read `NativeDisplaySnapshot`. 04 supplies claim status and detached HWND lists. |
| Protocol lease and focus | 05 owns protocol compatibility and heartbeat. 11 queues and consumes focus requests on the host's UI thread. |
| Taskbar | 08 owns registration, retry and pruning. 10 owns property-store identity and restoration. Query membership or copy registered windows through 08. |
| Alt-Tab | 09 owns managed windows, owner/presentation restoration and icons. Other parts use named operations and membership queries. |
| Window colors | 07 owns DWM caption/border/text writes and the theme cache. Button and taskbar changes request invalidation or restoration. |
| Window ordering and chrome | 03 owns Twitch Z-order, 05 foreground visibility, 06 synchronization and 13 geometry. |
| Diagnostics | 15 publishes native status. 18 records incidents without blocking on the state lock. 19 owns resilience and health checks. |

Keep window actions behind claimed HWND identities and current-foreground
guards. SWP_NOACTIVATE does not preserve Z-order. Passive chrome must
preserve owner ordering. Never raise Shell over foreign apps from queued callbacks.

Use `npm run task -- check native-titlebar` for focused checks and `npm run check` for the cross-file dependency gate. Run tests/titlebar-source-parity.py and JS tests before shipping. On Windows run tests/compile-titlebar-host.ps1 and tests/test-hang-diagnostics.ps1. Compilation and live Alt-Tab/Snipping Tool tests are distinct from source checks. Shipping C# source requires helper reinstall; installers build the binary. Per-app bridges belong in ../integrations.
