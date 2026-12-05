# dashboard ownership

Owns Settings, provider/subscription configuration, Now Playing UI and the Dashboard shell. `src/settings-config.js` defines category/control metadata; `settings-storage.js` owns normalization and persistence; `settings-controls.js` renders controls; `settings-runtime.js` coordinates navigation. Reuse existing toggles, custom selects and number controls in ../shared/form-controls.*.

For Subscriptions, start with `src/settings-subscriptions.js` for navigation and form events, `src/subscription-settings.js` for form markup and serialized configuration writes, and `../shared/subscription-finance-store.js` for price and billing interval writes. Run `npm run task -- check subscriptions-finance`.

Use `ssDashboardPorts` across declared domains. Keep provider colors and custom-provider registry behavior consistent. Do not duplicate subscription prices: Finance and Settings share their existing data. Compact Home is a separate Landing instance; do not access its private state from Dashboard.

Build both: `node tools/architecture.mjs build dashboard` and `node tools/architecture.mjs build compact`. Tests: dashboard/tests. Sources compact-home-prefix/suffix wrap the shared Landing sources; do not create a second copied search/library implementation.

Focused maintenance: `npm run check:filters`; see root AGENTS.md for task plans.

Provider layout writes belong to `src/provider-registry.js`. Settings handlers call named operations for visibility, enablement, color and removal. Ordering starts in `src/provider-layout-settings.js` and uses the same private write queue. Imports with a registry use that queue as a full replacement. The queue uses a shared Web Lock when available, and edits read current storage before changing it. `shared/provider-registry-core.js` owns the normalized visibility projection used by the Dashboard and the native Titlebar payload. Run `npm run task -- check provider-layout`.

Now Playing artwork lookup, fallback cache and failed-source tracking are private to
`src/now-playing-artwork.js`. The Now Playing domain owns rendering and progress.

The provider registry owns Dashboard provider membership and names. Consumers
use `hasDashboardProvider`, `getDashboardProviderName` or
`listDashboardProviderNames`. The latter returns detached entries for
Diagnostics. Use the existing registry refresh path to update identities.

Now Playing reads its own playback storage in `src/now-playing-render.js`
and supplies a detached playback projection to Diagnostics. Discovery's
`src/selected-media.js` owns the current selection and availability caches.
Run `npm run task -- check dashboard-now-playing` for the focused checks.
