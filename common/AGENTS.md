# common ownership

Owns the shared provider player runtime injected by manifest.json. Sources are wrapped in one existing IIFE; bootstrap-state.js opens it and start.js closes it. Generated shell.js is not editable. Domains: bootstrap, nowPlaying, providerApi, windowed, playback, per-provider adapters, health and shared utilities.

Use `ssPlayerPorts` for cross-domain calls and live state. ProviderAPI is the public content-script contract. Keep feature installation/disposal and resource-governor checks. Provider DOM changes must stay inside their provider adapter. Do not start extra polling or wake hidden pages without need.

Build: `node tools/architecture.mjs build common`. Tests: common/tests plus affected background lifecycle contracts. Never reorder startup to satisfy a dependency; revise its explicit port instead.

The provider API owns the completion threshold and adapter cache. Now Playing asks `isContinueWatchingComplete`; repair requests `rebuildProviderAdapterForRepair`. The threshold and cache are private to the provider API.

For seek bounds, start at `src/provider-seek.js`. The shared port clamps absolute targets in seconds for the base HTML player and the Netflix bridge. Adapter code validates its input, selects the transport and handles readiness. Run `npm run task -- check provider-seek`.

Runtime repair is coordinated in `src/provider-repair.js`. Playback owns its settings reload in `src/playback-utilities-core.js`. Each provider owns its feature settings loader and shares it between startup and repair. Run `npm run task -- check provider-repair`.

Safe Mode is coordinated in `src/provider-safe-mode.js`. Provider-owned operations handle YouTube, Netflix, Prime and Crunchyroll feature cleanup. Run `npm run task -- check provider-safe-mode`.

Windowed Player settings restoration is owned by `src/windowed-player-start.js`. Safe Mode and runtime repair call the same port. The display override wins over the base key, and a live storage event supersedes an older recovery read. Run `npm run task -- check windowed-player-recovery`.

Windowed Player also owns scoped storage writes for the double-click gesture. The YouTube adapter owns its extras settings and applies storage batches synchronously through its Windowed Player extension hooks.

Playback owns the subtitle preferences store. Disney reads the current subtitle preferences through `getPlaybackSubtitlePreferences`. Safe Mode and runtime repair ask the adapter to sync with no settings payload. Run `npm run task -- check subtitle-preferences`.

Playback owns shared subtitle presentation cleanup. Safe Mode requests that operation and only restores provider features or publishes a transition while that transition is current.

Resume identity and stale-link fallback use `shared/resume-utils.js` in both
the worker and player. Provider API inheritance binds base capabilities to
the resolved adapter while preserving overrides. Test with
`common/tests/provider-api-contract.test.js` and `common/tests/provider-media-resolver.test.js`.

Resource loops have one active timer per stable name. Replaced work cannot
re-arm the loop. A provider window-state reply must not replace a newer
request or pushed revision. YouTube rebinds root observation only when DOM
permission changes. Tests are `provider-loop-lifecycle.test.js`,
`provider-window-state-ordering.test.js` and `youtube-observer-wake-budget.test.js`.

Windowed Player exposes `supportsWindowedPlayer` for membership. Playback
keeps the subtitle font table private and gives Disney individual font
stacks through `getSubtitleFontStack`.

Bootstrap keeps provider host and label metadata private. The player
resolves the current provider by hostname and asks for individual labels
when creating adapters or checking Safe Mode support.

The Player API freezes the cached adapter, extension definitions, storage-key
arrays and resume confirmation options after factory initialization. Adapter
operations can still update their owner-local state.
