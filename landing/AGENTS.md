# landing ownership

Owns media discovery, selection, Library UI, subscriptions and Wide Finance. `src/library.js` coordinates the Library views; ../media owns persistence and reusable media APIs. `cross-source.js` owns cross-source matching; `search.js` owns search execution and merge rendering. `media-ui.js` owns panel geometry and controls.

Start with `src/media-matching.js` and `contracts/mediaMatching.json` for TMDB/AniList pairing, title normalization and release years. Search and Library call these pure operations. Library owns saved-row sorting, rendering and deletion. `src/cross-source.js` owns optional API enrichment and applies its stricter format rules.

Use `ssLandingPorts` across domains. Preserve raw search results when toggling merged search, and linked TMDB/AniList deletion semantics. Do not copy Landing code into Compact: both builds consume these files. Finance is Wide-only; do not introduce unconditional Finance dependencies in shared startup.

Build Landing AND Compact. Run landing/tests and media/tests. Do not edit landing.js or dashboard/compact-home.js.

Focused maintenance: `npm run check:library`; see root AGENTS.md for task plans.

Price and cadence writes from Settings and Wide Finance go through `shared/subscription-finance-store.js`. Reconciliation reads committed prices and only sends the report request to COBOL. Run `npm run task -- check subscriptions-finance`.

Library privately owns the saved-list UI caches. Sorting receives the list as
an input. Wide Finance prints the worker's `PRINT_REPORT_BEGIN` /
`PRINT_REPORT_END` statement with A4 print CSS.

`media-ui.js` owns the active panel, last Library tab and sort preference.
Bootstrap and Library use view operations instead of receiving mutable sort
state or the panel element. `subscriptions.js` owns the sync button, status
rendering and storage notifications. Shared Compact startup can call its
loader with no subscription controls present.

View also owns the panel body and subtitle. Discovery and Library publish
rendered content through view operations. Bootstrap registers a delegated
click handler there, and Selection uses row lookup and marker updates.
Media and provider labels are available as individual name lookups.

View also owns the search field, clear button and Library navigation.
Bootstrap binds feature callbacks through `bindLandingNavigation`.
Discovery and Library work with query values and named focus and display
operations. Bootstrap privately handles the Library import/export controls.

Bootstrap owns the remaining page-level controls and panorama reference.
The state port exposes the media and provider label functions.

Mangayomi lookup results arrive through the original request in Wide and
Compact. The shared handoff renders them in the existing Search panel. Run
`npm run task -- check mangayomi` for the sender and request/reply checks.
