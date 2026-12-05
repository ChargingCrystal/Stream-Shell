# Browser APIs

Generated from the checked browser contracts. Find the API here to locate its owner, loaders and callers.

## StreamShellAniList

Owner and loader files are [media/anilist-api.js](../media/anilist-api.js), [landing/landing.html](../landing/landing.html), [dashboard/src/compact-home-prefix.js](../dashboard/src/compact-home-prefix.js).

| Consumer | Members |
| --- | --- |
| [landing/src/anilist.js](../landing/src/anilist.js) | details |
| [landing/src/cross-source.js](../landing/src/cross-source.js) | details, searchAnime |
| [landing/src/search.js](../landing/src/search.js) | search |
| [landing/src/anilist-card-parts.js](../landing/src/anilist-card-parts.js) | validCover |

## StreamShellAvailability

Owner and loader files are [media/availability.js](../media/availability.js), [landing/landing.html](../landing/landing.html), [dashboard/src/compact-home-prefix.js](../dashboard/src/compact-home-prefix.js).

| Consumer | Members |
| --- | --- |
| [landing/src/availability.js](../landing/src/availability.js) | getAvailability, refreshAvailability |
| [landing/src/orchestrator.js](../landing/src/orchestrator.js) | SELECTED_MEDIA_KEY |
| [landing/src/selection.js](../landing/src/selection.js) | SELECTED_MEDIA_KEY, clearSelectedMedia, getAvailability, selectMedia |

## StreamShellContinueWatching

Owner and loader files are [media/continue-watching.js](../media/continue-watching.js), [landing/landing.html](../landing/landing.html), [dashboard/src/compact-home-prefix.js](../dashboard/src/compact-home-prefix.js).

| Consumer | Members |
| --- | --- |
| [landing/src/library.js](../landing/src/library.js) | getAll, getSnapshot, removeById, setCompletePercent, setPolicy, setProviderEnabled |
| [landing/src/orchestrator.js](../landing/src/orchestrator.js) | STORAGE_KEY |
| [landing/src/watchlist-transfer.js](../landing/src/watchlist-transfer.js) | getAll, importEntries |

## StreamShellDirectLinks

Owner and loader files are [media/direct-links.js](../media/direct-links.js), [landing/landing.html](../landing/landing.html), [dashboard/src/compact-home-prefix.js](../dashboard/src/compact-home-prefix.js).

| Consumer | Members |
| --- | --- |
| [landing/src/fmhy.js](../landing/src/fmhy.js) | merge |
| [landing/src/library.js](../landing/src/library.js) | getAll, remove |
| [landing/src/orchestrator.js](../landing/src/orchestrator.js) | STORAGE_KEY |
| [landing/src/watchlist-transfer.js](../landing/src/watchlist-transfer.js) | getAll, importEntries |

## StreamShellExternalLibrary

Owner and loader files are [media/external-library.js](../media/external-library.js), [landing/landing.html](../landing/landing.html), [dashboard/src/compact-home-prefix.js](../dashboard/src/compact-home-prefix.js).

| Consumer | Members |
| --- | --- |
| [landing/src/anilist.js](../landing/src/anilist.js) | getAll, upsertAniList |
| [landing/src/cross-source.js](../landing/src/cross-source.js) | getAll, upsertAniList |
| [landing/src/library.js](../landing/src/library.js) | add, getAll, remove |
| [landing/src/search.js](../landing/src/search.js) | getAll |
| [landing/src/watchlist-transfer.js](../landing/src/watchlist-transfer.js) | getAll |

## StreamShellHistory

Owner and loader files are [media/history.js](../media/history.js), [landing/landing.html](../landing/landing.html), [dashboard/dashboard.html](../dashboard/dashboard.html).

| Consumer | Members |
| --- | --- |
| [dashboard/src/provider-open.js](../dashboard/src/provider-open.js) | add |
| [landing/src/library.js](../landing/src/library.js) | getAll |
| [landing/src/orchestrator.js](../landing/src/orchestrator.js) | STORAGE_KEY |

## StreamShellMediaApi

Owner and loader files are [media/media-api.js](../media/media-api.js), [landing/landing.html](../landing/landing.html), [dashboard/dashboard.html](../dashboard/dashboard.html).

| Consumer | Members |
| --- | --- |
| [dashboard/src/now-playing-artwork.js](../dashboard/src/now-playing-artwork.js) | hasToken, searchMedia |
| [landing/src/cross-source.js](../landing/src/cross-source.js) | hasToken, searchMedia |
| [landing/src/search.js](../landing/src/search.js) | hasToken, searchMedia |
| [landing/src/token.js](../landing/src/token.js) | saveToken |
| [media/availability.js](../media/availability.js) | getWatchProviders |

## StreamShellWatchlist

Owner and loader files are [media/watchlist.js](../media/watchlist.js), [landing/landing.html](../landing/landing.html), [dashboard/src/compact-home-prefix.js](../dashboard/src/compact-home-prefix.js).

| Consumer | Members |
| --- | --- |
| [landing/src/cross-source.js](../landing/src/cross-source.js) | add, contains, getAll |
| [landing/src/library.js](../landing/src/library.js) | getAll, remove, removeLinked, toggle |
| [landing/src/orchestrator.js](../landing/src/orchestrator.js) | STORAGE_KEY |
| [landing/src/watchlist-transfer.js](../landing/src/watchlist-transfer.js) | getAll, mergeTitles |

## __streamShellTwitchCoreV1

Owner and loader files are [providers/player/twitch-utility.js](../providers/player/twitch-utility.js), [manifest.json](../manifest.json).

| Consumer | Members |
| --- | --- |
| [providers/player/twitch-automation.js](../providers/player/twitch-automation.js) | getRaidProtectionEnabled, getSlotId, isAlive, registerAutomation, stopPlaybackRecovery |

## __streamShellTwitchErrorRecovery

Owner and loader files are [providers/player/twitch-error-recovery.js](../providers/player/twitch-error-recovery.js), [background/src/05aa-twitch-workspace-v2.js](../background/src/05aa-twitch-workspace-v2.js).

| Consumer | Members |
| --- | --- |
| [providers/player/twitch-automation.js](../providers/player/twitch-automation.js) | create |

## __streamShellPerformanceWatchdog

Owner and loader files are [shared/performance-watchdog.js](../shared/performance-watchdog.js), [landing/landing.html](../landing/landing.html), [dashboard/dashboard.html](../dashboard/dashboard.html).

Owner-only lifecycle flag.

## __streamShellTwitchHudLoaded

Owner and loader files are [providers/player/twitch-workspace-v2.js](../providers/player/twitch-workspace-v2.js), [background/src/05aa-twitch-workspace-v2.js](../background/src/05aa-twitch-workspace-v2.js).

Owner-only lifecycle flag.

## __streamShellTwitchAutomationLoaded

Owner and loader files are [providers/player/twitch-automation.js](../providers/player/twitch-automation.js), [background/src/05aa-twitch-workspace-v2.js](../background/src/05aa-twitch-workspace-v2.js).

Owner-only lifecycle flag.

## __streamShellNetflixPlayerBridgeRuntimeV1

Owner and loader files are [providers/player/netflix-bridge.js](../providers/player/netflix-bridge.js), [manifest.json](../manifest.json), [background/src/14-repair.js](../background/src/14-repair.js).

| Consumer | Members |
| --- | --- |
| [providers/player/netflix-bridge.js](../providers/player/netflix-bridge.js) | handler |
