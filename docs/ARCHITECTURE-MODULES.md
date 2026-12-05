# Internal module map

Generated from the architecture contracts. Refresh with `node tools/architecture.mjs docs`.

Build-time ports apply within each bundle. The table shows source ownership and declared dependency domains.

## background

Facade: `ssBackgroundPorts`. Output: `background.js`.

| Domain | Source files | Declared dependencies |
| --- | --- | --- |
| [shared](../background/contracts/shared.json) | `shared/provider-registry-core.js`<br>`shared/resume-utils.js`<br>`shared/youtube-blocklist-core.js`<br>`shared/continue-progress-rules.js` |  |
| [providerTargets](../background/contracts/providerTargets.json) | `background/src/00-provider-targets.js` | shared |
| [workspace](../background/contracts/workspace.json) | `background/src/00-config-home.js` | shared, providerTargets, admission, providerSelection, providers, windows, display, titlebar, twitch, audio, landingSurface, dashboardSurface, selfTest, stateNotifications |
| [telemetry](../background/contracts/telemetry.json) | `background/src/00a-flight-recorder.js` | providerTargets |
| [display](../background/contracts/display.json) | `background/src/00b-display-profile.js` | telemetry |
| [windows](../background/contracts/windows.json) | `background/src/01-window-utils.js` | admission, display |
| [providers](../background/contracts/providers.json) | `background/src/02-providers.js` | admission, providerTargets, display, windows, telemetry, mangayomiNative, titlebar, audio, dashboardSurface, stateNotifications, shared, links |
| [landing](../background/contracts/landing.json) | `background/src/03-landing-window.js` | admission, display, dashboard, mangayomiNative, audio, landingSurface, providers, windows, titlebar, stateNotifications |
| [dashboard](../background/contracts/dashboard.json) | `background/src/04-dashboard-window.js` | admission, dashboardSurface, display, mangayomiNative, twitch, discordNative, providers, windows, titlebar, stateNotifications |
| [discordNative](../background/contracts/discordNative.json) | `background/src/05-discord-native.js` | display |
| [discord](../background/contracts/discord.json) | `background/src/05-discord.js` | admission, twitch, dashboardSurface, windows, display, discordNative, stateNotifications |
| [mangayomi](../background/contracts/mangayomi.json) | `background/src/05-mangayomi.js` | mangayomiNative, admission, providers, telemetry, shared, display, audio, landingSurface, windows, dashboardSurface, stateNotifications |
| [twitch](../background/contracts/twitch.json) | `background/src/05a-twitch.js`<br>`background/src/05aa-twitch-workspace-v2.js` | twitchSettings, audio, config, admission, display, titlebar, windows, dashboardSurface, discordNative, telemetry, stateNotifications, twitchGeometry |
| [titlebar](../background/contracts/titlebar.json) | `background/src/06-titlebar.js` | shared, audio, config, admission, display, providerTargets, twitchGeometry, focusCache, telemetry |
| [audio](../background/contracts/audio.json) | `background/src/06a-volume-capture.js` | providerTargets, admission, stateNotifications, config, twitchSettings |
| [skip](../background/contracts/skip.json) | `background/src/06b-crunchyroll-skip-events.js` |  |
| [sleep](../background/contracts/sleep.json) | `background/src/06c-sleep-timer.js` | providerTargets, providers, admission, dashboard |
| [shutdown](../background/contracts/shutdown.json) | `background/src/07-shutdown.js` | admission, audio, providers, landingSurface, dashboardSurface, titlebar, mangayomiNative, twitch, config, windows |
| [subscriptions](../background/contracts/subscriptions.json) | `background/src/08-subscriptions.js` | config, display, shared, windows |
| [gateway](../background/contracts/gateway.json) | `background/src/09-message-helpers.js`<br>`background/src/09-message-router.js` | admission, providers, config, libraryStorage, links, shared, continueStore, shutdown, workspace, titlebar, audio, providerTargets, telemetry, health, selfTest, resources, twitch, skip, display, discordNative, providerSelection, mangayomi, discord, landing, subscriptions, dashboard, events |
| [filters](../background/contracts/filters.json) | `background/src/09a-youtube-blocklist-api.js` | gateway, shared |
| [shorts](../background/contracts/shorts.json) | `background/src/09b-youtube-shorts-resolver.js` | filters |
| [visibility](../background/contracts/visibility.json) | `background/src/10-window-visibility.js` | discordNative |
| [resources](../background/contracts/resources.json) | `background/src/10a-resource-governor.js` | admission, providers |
| [events](../background/contracts/events.json) | `background/src/11-playback-state-events.js` | providerTargets, providers, windows, display, admission, twitch, titlebar, focusCache, config, mangayomiNative, resources, telemetry, stateNotifications, discord, dashboard, visibility |
| [links](../background/contracts/links.json) | `background/src/12-direct-links.js`<br>`background/src/12a-stale-link-resolver.js` | shared |
| [libraryStorage](../background/contracts/libraryStorage.json) | `background/src/library-watchlist.js`<br>`background/src/library-external-library.js`<br>`background/src/library-history.js`<br>`background/src/library-storage.js` |  |
| [selfTest](../background/contracts/selfTest.json) | `background/src/13-self-test.js` | shared, telemetry, providerTargets |
| [health](../background/contracts/health.json) | `background/src/13a-dashboard-diagnostics.js`<br>`background/src/14-repair.js` | focusCache, providerTargets, twitch, titlebar, display, telemetry, events, admission, selfTest, discord, audio, providers |
| [continueStore](../background/contracts/continueStore.json) | `background/src/08a-continue-watching.js` | shared |
| [config](../background/contracts/config.json) | `background/src/config.js` |  |
| [admission](../background/contracts/admission.json) | `background/src/workspace-admission.js` | focusCache, telemetry |
| [focusCache](../background/contracts/focusCache.json) | `background/src/focus-cache.js` | config |
| [titlebarActions](../background/contracts/titlebarActions.json) | `background/src/titlebar-actions.js` | display, dashboard, landing, providerTargets, providerSelection, titlebar, discord, twitch, shutdown |
| [landingSurface](../background/contracts/landingSurface.json) | `background/src/landing-surface.js` | admission, display, config, windows |
| [dashboardSurface](../background/contracts/dashboardSurface.json) | `background/src/dashboard-surface.js` | admission, display, config, windows |
| [mangayomiNative](../background/contracts/mangayomiNative.json) | `background/src/mangayomi-native.js` | config, display, telemetry, admission |
| [providerSelection](../background/contracts/providerSelection.json) | `background/src/provider-selection.js` | admission, mangayomi, providers |
| [stateNotifications](../background/contracts/stateNotifications.json) | `background/src/state-notifications.js` |  |
| [statePublisher](../background/contracts/statePublisher.json) | `background/src/state-publisher.js` | admission, visibility, titlebar, audio, twitch, resources, telemetry, stateNotifications |
| [twitchSettings](../background/contracts/twitchSettings.json) | `background/src/twitch-settings.js` |  |
| [twitchWindowRemoval](../background/contracts/twitchWindowRemoval.json) | `background/src/twitch-window-removal.js` | twitch, telemetry, config, dashboard, stateNotifications |
| [twitchGeometry](../background/contracts/twitchGeometry.json) | `background/src/twitch-geometry.js` | display |
| [titlebarTwitchLifecycle](../background/contracts/titlebarTwitchLifecycle.json) | `background/src/titlebar-twitch-lifecycle.js` | titlebar, twitch |

## dashboard

Facade: `ssDashboardPorts`. Output: `dashboard/dashboard.js`.

| Domain | Source files | Declared dependencies |
| --- | --- | --- |
| [shared](../dashboard/contracts/shared.json) | `shared/provider-registry-core.js`<br>`shared/subscription-finance-store.js` |  |
| [state](../dashboard/contracts/state.json) | `dashboard/src/state.js` |  |
| [providers](../dashboard/contracts/providers.json) | `dashboard/src/provider-registry.js` | shared, state, nowPlaying, discovery |
| [subscriptions](../dashboard/contracts/subscriptions.json) | `dashboard/src/subscription-settings.js` | shared |
| [shell](../dashboard/contracts/shell.json) | `dashboard/src/compact-home-loader.js`<br>`dashboard/src/shell-state.js` | shared, providers, state, presentation, providerIdentity, nowPlaying |
| [nowPlaying](../dashboard/contracts/nowPlaying.json) | `dashboard/src/now-playing-ui.js`<br>`dashboard/src/now-playing-artwork.js`<br>`dashboard/src/now-playing-progress.js`<br>`dashboard/src/now-playing-render.js`<br>`dashboard/src/clock.js` | providerIdentity, presentation, state |
| [discovery](../dashboard/contracts/discovery.json) | `dashboard/src/availability.js`<br>`dashboard/src/provider-search.js`<br>`dashboard/src/provider-open.js`<br>`dashboard/src/selected-media.js` | presentation, providerIdentity, shared |
| [settings](../dashboard/contracts/settings.json) | `dashboard/src/settings-config.js`<br>`dashboard/src/settings-storage.js`<br>`dashboard/src/settings-controls.js`<br>`dashboard/src/settings-diagnostics.js`<br>`dashboard/src/settings-provider-pages.js`<br>`dashboard/src/youtube-blocklist-settings.js`<br>`dashboard/src/settings-page-notes.js`<br>`dashboard/src/settings-subscriptions.js`<br>`dashboard/src/settings-runtime.js`<br>`dashboard/src/provider-settings.js`<br>`dashboard/src/provider-layout-settings.js` | shared, providerIdentity, providers, state, nowPlaying, subscriptions, shell |
| [providerIdentity](../dashboard/contracts/providerIdentity.json) | `dashboard/src/provider-identity.js` |  |
| [presentation](../dashboard/contracts/presentation.json) | `dashboard/src/contextual-motion.js`<br>`dashboard/src/svg-helpers.js` |  |
| [interactions](../dashboard/contracts/interactions.json) | `dashboard/src/click-router.js` | settings, nowPlaying, providerIdentity, discovery |

## landing

Facade: `ssLandingPorts`. Output: `landing/landing.js`.

| Domain | Source files | Declared dependencies |
| --- | --- | --- |
| [shared](../landing/contracts/shared.json) | `shared/provider-registry-core.js`<br>`shared/subscription-finance-store.js` |  |
| [state](../landing/contracts/state.json) | `landing/src/state.js` |  |
| [subscriptions](../landing/contracts/subscriptions.json) | `landing/src/subscriptions.js` | shared |
| [finance](../landing/contracts/finance.json) | `landing/src/finance.js` | shared |
| [view](../landing/contracts/view.json) | `landing/src/media-ui.js` |  |
| [discovery](../landing/contracts/discovery.json) | `landing/src/token.js`<br>`landing/src/fmhy.js`<br>`landing/src/anilist.js`<br>`landing/src/search.js` | view, cards, library, mediaMatching, selection |
| [cards](../landing/contracts/cards.json) | `landing/src/availability.js`<br>`landing/src/media-items.js`<br>`landing/src/mangayomi-search-handoff.js`<br>`landing/src/anilist-card-parts.js` | view, selection, state |
| [mediaMatching](../landing/contracts/mediaMatching.json) | `landing/src/media-matching.js` |  |
| [library](../landing/contracts/library.json) | `landing/src/library.js`<br>`landing/src/watchlist-transfer.js`<br>`landing/src/cross-source.js` | view, mediaMatching, cards, state, shared, selection |
| [selection](../landing/contracts/selection.json) | `landing/src/selection.js` | view |
| [bootstrap](../landing/contracts/bootstrap.json) | `landing/src/orchestrator.js` | library, view, discovery, cards, selection, subscriptions, shared |

## common

Facade: `ssPlayerPorts`. Output: `common/shell.js`.

| Domain | Source files | Declared dependencies |
| --- | --- | --- |
| [bootstrap](../common/contracts/bootstrap.json) | `common/src/bootstrap-state.js` |  |
| [startup](../common/contracts/startup.json) | `common/src/start.js` | bootstrap, safeMode, providerApi, windowed, playback, netflix, crunchyroll, prime, youtube, tracking |
| [shared](../common/contracts/shared.json) | `shared/resume-utils.js`<br>`shared/continue-progress-rules.js`<br>`common/src/provider-seek.js` |  |
| [nowPlaying](../common/contracts/nowPlaying.json) | `common/src/now-playing-base.js`<br>`common/src/now-playing-netflix.js`<br>`common/src/now-playing-playback.js`<br>`common/src/now-playing-providers.js` | bootstrap |
| [providerApi](../common/contracts/providerApi.json) | `common/src/provider-api-core.js`<br>`common/src/provider-resource-governor.js`<br>`common/src/provider-api-self-test.js`<br>`common/src/provider-api-resume.js`<br>`common/src/provider-api-start.js` | shared, bootstrap, nowPlaying |
| [windowed](../common/contracts/windowed.json) | `common/src/windowed-player-core.js`<br>`common/src/windowed-player-youtube.js`<br>`common/src/windowed-player-crunchyroll.js`<br>`common/src/windowed-player-sync.js`<br>`common/src/windowed-player-start.js` | safeModeState, providerApi, bootstrap, nowPlaying |
| [playback](../common/contracts/playback.json) | `common/src/playback-utilities-core.js`<br>`common/src/playback-anarchy.js`<br>`common/src/visual-anarchy.js`<br>`common/src/playback-utilities.js` | bootstrap, safeModeState, providerApi, nowPlaying, windowed |
| [disney](../common/contracts/disney.json) | `common/src/provider-adapter-disney.js` | nowPlaying, safeModeState, playback, providerApi |
| [netflix](../common/contracts/netflix.json) | `common/src/netflix-enhancements.js`<br>`common/src/provider-adapter-netflix.js` | providerApi, safeModeState, nowPlaying, bootstrap, shared |
| [crunchyroll](../common/contracts/crunchyroll.json) | `common/src/crunchyroll-enhancements.js`<br>`common/src/provider-adapter-crunchyroll.js` | nowPlaying, providerApi, safeModeState, bootstrap, windowed |
| [prime](../common/contracts/prime.json) | `common/src/prime-enhancements.js`<br>`common/src/provider-adapter-prime.js` | providerApi, safeModeState, nowPlaying, bootstrap, shared |
| [youtube](../common/contracts/youtube.json) | `common/src/youtube-utilities-base.js`<br>`common/src/youtube-quality.js`<br>`common/src/youtube-upload-date.js`<br>`common/src/youtube-auto-like.js`<br>`common/src/youtube-shorts-like-icon.js`<br>`common/src/youtube-loop-keep-playing.js`<br>`common/src/youtube-runtime.js`<br>`common/src/youtube-utilities-start.js`<br>`common/src/provider-adapter-youtube.js` | safeModeState, nowPlaying, providerApi, windowed, bootstrap, shared |
| [health](../common/contracts/health.json) | `common/src/provider-repair.js`<br>`common/src/provider-diagnostics.js` | bootstrap, youtube, netflix, prime, crunchyroll, windowed, playback, providerApi, nowPlaying, safeModeState |
| [tracking](../common/contracts/tracking.json) | `common/src/now-playing-tracker.js` | providerApi, shared, nowPlaying |
| [safeModeState](../common/contracts/safeModeState.json) | `common/src/provider-safe-mode-state.js` | nowPlaying, bootstrap |
| [safeMode](../common/contracts/safeMode.json) | `common/src/provider-safe-mode.js` | windowed, playback, youtube, netflix, prime, crunchyroll, safeModeState, providerApi, bootstrap, nowPlaying |

## compact

Facade: `ssLandingPorts`. Output: `dashboard/compact-home.js`.

Reuses landing contracts. These files are loaded in this order:

- `dashboard/src/compact-home-prefix.js`
- `landing/src/state.js`
- `landing/src/subscriptions.js`
- `landing/src/media-ui.js`
- `landing/src/token.js`
- `landing/src/availability.js`
- `landing/src/media-items.js`
- `landing/src/mangayomi-search-handoff.js`
- `landing/src/media-matching.js`
- `landing/src/library.js`
- `landing/src/cross-source.js`
- `landing/src/fmhy.js`
- `landing/src/anilist-card-parts.js`
- `landing/src/anilist.js`
- `landing/src/search.js`
- `landing/src/selection.js`
- `landing/src/watchlist-transfer.js`
- `landing/src/orchestrator.js`
- `dashboard/src/compact-home-suffix.js`

## Actual dependency cycles

Groups use actual named port references in the source, including Compact's subset.
Each domain in a group can reach the others through at least one path. A group does not imply synchronous recursion.

| Bundle | Mutually reachable domains |
| --- | --- |
| background | None |
| dashboard | None |
| landing | None |
| common | None |
| compact | None |

## Other runtime boundaries

The bundle map does not cover every IPC, Storage, page bridge or native protocol.
Start at [AGENTS.md](../AGENTS.md) or use `npm run task -- find <symptom>`.
See [runtime protocol inventory](RUNTIME-PROTOCOLS.md), [IPC conventions](IPC-CONVENTIONS.md) and [maintenance progress](TODO_RULED_OUT.txt).
