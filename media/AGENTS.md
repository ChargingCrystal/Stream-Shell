# media ownership

Owns reusable media persistence/API modules consumed by Landing and Compact: watchlist.js, continue-watching.js, external-library.js, anilist-api.js, availability.js and direct-links.js. Keep their existing public browser API names stable. UI belongs in landing/src.

Keep TMDB/AniList identities and aliases intact; shared entries must remove both source identities. Continue admission uses the configured progress interval and provider switches. Preserve storage schemas and migrations. Tests live in media/tests and landing/tests. Do not bypass these APIs by editing their storage from a new UI feature.

Use `getSnapshot()` to render Continue from one read and `setProviderEnabled()` for a single switch. List edits use retained entries so a raised minimum only hides items. Run `npm run task -- check continue-watching`.

Progress bounds are shared by the view and playback in `shared/continue-progress-rules.js`. Provider identity and progress persistence stay with the provider API.

## Saved library clients

See the [checked browser API map](../docs/BROWSER-APIS.md) for all loader
and caller locations. The background owner files are `library-watchlist.js`,
`library-external-library.js`, `library-history.js` and `12-direct-links.js`.

Watchlist, External Library and Recent use `library-storage`. Direct Links uses `direct-links`
from Home and the popup-specific routes from Popup. The worker serializes
operations in two queues. Watchlist and External Library share a queue for
linked removal and title imports and Recent uses its own queue. The read and write algorithms
live with the owner.
Run `npm run task -- check media-library` for the library change scope.

Access APIs through named members such as `window.StreamShellWatchlist.getAll()`.
