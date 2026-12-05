const watchlistToggle = document.getElementById("watchlist-toggle");
const watchlistCount = document.getElementById("watchlist-count");
const libraryHeaderControls = document.getElementById("library-header-controls");
const searchHeaderTitle = document.getElementById("search-header-title");
const searchControl = document.getElementById("search-control");
const mediaSearchInput = document.getElementById("media-search-input");
const mediaSearchClear = document.getElementById("media-search-clear");
const mediaPanelClose = document.getElementById("media-panel-close");

const libraryTabs = {
    watchlist: document.getElementById("watchlist-tab"),
    continue: document.getElementById("continue-tab"),
    recent: document.getElementById("recent-tab"),
    direct: document.getElementById("direct-tab")
};

function bindLandingNavigation({ openLibraryPanel, onSearchInput, onSearchFocus, onClearSearch }) {
    watchlistToggle.addEventListener("click", () => {
        if (isLandingPanelVisible() && Object.hasOwn(libraryTabs, activePanel)) {
            closePanel();
        } else {
            openLibraryPanel(lastLibraryPanel);
        }
    });
    for (const [mode, tab] of Object.entries(libraryTabs)) {
        tab.addEventListener("click", () => openLibraryPanel(mode));
    }
    mediaSearchInput.addEventListener("focus", () => {
        if (!isLandingPanelVisible() || activePanel !== "search") onSearchFocus();
    });
    mediaSearchInput.addEventListener("input", onSearchInput);
    mediaSearchClear.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        onClearSearch();
    });
    mediaPanelClose.addEventListener("click", closePanel);
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && isLandingPanelVisible()) closePanel();
    });
}

function updateLandingWatchlistCount(count) {
    watchlistCount.textContent = String(count);
}

function readLandingSearchQuery() {
    return mediaSearchInput.value.trim();
}

function syncLandingSearchClear() {
    const empty = readLandingSearchQuery().length === 0;
    mediaSearchClear.hidden = empty;
    mediaSearchClear.setAttribute("aria-hidden", String(empty));
}

function writeLandingSearchQuery(query) {
    mediaSearchInput.value = query;
    syncLandingSearchClear();
}

function setLandingSearchPrompt(prompt) {
    mediaSearchInput.placeholder = prompt;
    mediaSearchInput.setAttribute("aria-label", prompt);
}

function focusLandingSearchInput() {
    mediaSearchInput.focus();
}

const mediaPanelSubtitle =
    document.getElementById(
        "media-panel-subtitle"
    );

const mediaPanelBody =
    document.getElementById(
        "media-panel-body"
    );

function replaceMediaPanelBody(...content) {
    mediaPanelBody.replaceChildren(...content);
}

function prependMediaPanelBody(content) {
    mediaPanelBody.prepend(content);
}

function replaceMediaPanelSubtitle(...content) {
    mediaPanelSubtitle.replaceChildren(...content);
}

function onMediaPanelClick(handler) {
    mediaPanelBody.addEventListener("click", handler);
}

function findMediaPanelRow(key) {
    return mediaPanelBody.querySelector(`.media-item[data-media-key="${CSS.escape(key)}"]`);
}

function syncMediaPanelSelection(key) {
    if (key == null) {
        for (const row of mediaPanelBody.querySelectorAll(".media-item.selected")) {
            row.classList.remove("selected");
        }
        return;
    }
    for (const row of mediaPanelBody.querySelectorAll(".media-item")) {
        row.classList.toggle("selected", row.dataset.mediaKey === key);
    }
}

const WATCHLIST_SORT_KEY =
    "streamShellWatchlistSort";

const VALID_WATCHLIST_SORTS =
    new Set([
        "added-desc",
        "added-asc",
        "title-asc",
        "title-desc",
        "release-desc",
        "release-asc"
    ]);

const watchlistSortWrapper =
    document.getElementById(
        "watchlist-sort-wrapper"
    );

const watchlistSort =
    document.getElementById(
        "watchlist-sort"
    );

let watchlistSortMode =
    "added-desc";

let watchlistSortRevision = 0;

const mediaPanel =
    document.getElementById(
        "media-panel"
    );

let activePanel =
    null;

let lastLibraryPanel =
    "watchlist";

function readLandingPanelMode() {
    return activePanel;
}

function isLandingPanelVisible() {
    return !mediaPanel.hidden;
}

function readWatchlistSortMode() {
    return watchlistSortMode;
}

function onWatchlistSortChange(onChange) {
    watchlistSort.addEventListener("change", async () => {
        await saveWatchlistSortPreference(watchlistSort.value);
        await onChange();
    });
}

/*
 * ============================================================
 * HELPERS
 * ============================================================
 */

function getMediaKey(
    media
) {
    return `${media.mediaType}:${media.id}`;
}


function createElement(
    tagName,
    className = "",
    text = ""
) {
    const element =
        document.createElement(
            tagName
        );


    if (
        className
    ) {
        element.className =
            className;
    }


    if (
        text
    ) {
        element.textContent =
            text;
    }


    return element;
}


function createSvgElement(
    name,
    attributes = {}
) {
    const element =
        document.createElementNS(
            "http://www.w3.org/2000/svg",
            name
        );


    for (
        const [key, value]
        of Object.entries(
            attributes
        )
    ) {
        element.setAttribute(
            key,
            String(
                value
            )
        );
    }


    return element;
}


function createBookmarkIcon() {
    const svg =
        createSvgElement(
            "svg",
            {
                viewBox:
                    "0 0 24 24",

                "aria-hidden":
                    "true"
            }
        );


    svg.appendChild(
        createSvgElement(
            "path",
            {
                d:
                    "M6 3.75C6 2.78 6.78 2 7.75 2H16.25C17.22 2 18 2.78 18 3.75V21L12 17.25L6 21Z",

                fill:
                    "none",

                stroke:
                    "currentColor",

                "stroke-width":
                    "1.7",

                "stroke-linejoin":
                    "round"
            }
        )
    );


    return svg;
}


function createRefreshIcon() {
    const svg =
        createSvgElement(
            "svg",
            {
                viewBox:
                    "0 0 24 24",

                "aria-hidden":
                    "true"
            }
        );


    svg.appendChild(
        createSvgElement(
            "path",
            {
                d:
                    "M19 8.5A7.5 7.5 0 1 0 19.2 15"
            }
        )
    );


    svg.appendChild(
        createSvgElement(
            "path",
            {
                d:
                    "M19 4.5V8.5H15"
            }
        )
    );


    return svg;
}


function formatReleaseDate(
    media
) {
    const raw =
        String(
            media.releaseDate ||
            ""
        );


    if (
        /^\d{4}-\d{2}-\d{2}$/.test(
            raw
        )
    ) {
        return new Intl.DateTimeFormat(
            "en-GB",
            {
                day:
                    "2-digit",

                month:
                    "short",

                year:
                    "numeric"
            }
        ).format(
            new Date(
                `${raw}T00:00:00`
            )
        );
    }


    return media.year ||
        "Unknown";
}


function formatDateTime(
    timestamp
) {
    const value =
        Number(
            timestamp
        );


    if (
        !value
    ) {
        return "Unknown";
    }


    return new Intl.DateTimeFormat(
        "en-GB",
        {
            day:
                "2-digit",

            month:
                "short",

            year:
                "numeric",

            hour:
                "2-digit",

            minute:
                "2-digit"
        }
    ).format(
        new Date(
            value
        )
    );
}


function getReleaseSortValue(
    media
) {
    const raw =
        String(
            media.releaseDate ||
            ""
        );


    if (
        /^\d{4}-\d{2}-\d{2}$/.test(
            raw
        )
    ) {
        return Date.parse(
            `${raw}T00:00:00`
        ) ||
        0;
    }


    return Number(
        media.year
    ) ||
    0;
}


function getSortedWatchlistItems(watchlistItems) {
    const items = [...watchlistItems];


    switch (
        watchlistSortMode
    ) {
        case "added-asc":

            return items.sort(
                (
                    a,
                    b
                ) =>
                    Number(
                        a.addedAt
                    ) -
                    Number(
                        b.addedAt
                    )
            );


        case "title-asc":

            return items.sort(
                (
                    a,
                    b
                ) =>
                    String(
                        a.title ||
                        ""
                    ).localeCompare(
                        String(
                            b.title ||
                            ""
                        ),
                        "en",
                        {
                            sensitivity:
                                "base"
                        }
                    )
            );


        case "title-desc":

            return items.sort(
                (
                    a,
                    b
                ) =>
                    String(
                        b.title ||
                        ""
                    ).localeCompare(
                        String(
                            a.title ||
                            ""
                        ),
                        "en",
                        {
                            sensitivity:
                                "base"
                        }
                    )
            );


        case "release-desc":

            return items.sort(
                (
                    a,
                    b
                ) =>
                    getReleaseSortValue(
                        b
                    ) -
                    getReleaseSortValue(
                        a
                    )
            );


        case "release-asc":

            return items.sort(
                (
                    a,
                    b
                ) =>
                    getReleaseSortValue(
                        a
                    ) -
                    getReleaseSortValue(
                        b
                    )
            );


        case "added-desc":
        default:

            return items.sort(
                (
                    a,
                    b
                ) =>
                    Number(
                        b.addedAt
                    ) -
                    Number(
                        a.addedAt
                    )
            );
    }
}


/*
 * ============================================================
 * PANEL
 * ============================================================
 */

function renderPanelMessage(
    title,
    text,
    {
        icon = "—",
        error = false
    } = {}
) {
    mediaPanelBody.replaceChildren();


    const wrapper =
        createElement(
            "div",
            `panel-message${
                error
                    ? " error"
                    : ""
            }`
        );


    const inner =
        createElement(
            "div",
            "panel-message-inner"
        );


    inner.append(
        createElement(
            "div",
            "panel-message-icon",
            icon
        ),

        createElement(
            "div",
            "panel-message-title",
            title
        ),

        createElement(
            "div",
            "panel-message-text",
            text
        )
    );


    wrapper.appendChild(
        inner
    );


    mediaPanelBody.appendChild(
        wrapper
    );
}


function updatePanelControls() {
    const libraryOpen = isLandingPanelVisible() && Object.hasOwn(libraryTabs, activePanel);
    const searchOpen = isLandingPanelVisible() && activePanel === "search";

    watchlistToggle.classList.toggle("active", libraryOpen);
    searchControl.classList.toggle("active", searchOpen);
    watchlistToggle.setAttribute("aria-expanded", String(libraryOpen));
    libraryHeaderControls.hidden = !libraryOpen;
    searchHeaderTitle.hidden = !searchOpen;
    watchlistSortWrapper.hidden = activePanel !== "watchlist" || mediaPanel.hidden;

    for (const [mode, tab] of Object.entries(libraryTabs)) {
        tab.classList.toggle("active", mode === activePanel);
    }
}

function openPanel(mode) {
    activePanel = mode;
    const libraryView = Object.hasOwn(libraryTabs, mode);
    mediaPanel.dataset.libraryView = String(libraryView);
    if (libraryView) lastLibraryPanel = mode;
    mediaPanel.hidden = false;
    updatePanelControls();
}


function closePanel() {
    mediaPanel.hidden =
        true;


    activePanel =
        null;


    updatePanelControls();
}


/*
 * ============================================================
 * SORTING
 * ============================================================
 */

async function loadWatchlistSortPreference() {
    const revision = watchlistSortRevision;
    const stored =
        await chrome.storage.local.get(
            WATCHLIST_SORT_KEY
        );


    if (revision !== watchlistSortRevision) return;

    const value = stored[WATCHLIST_SORT_KEY];


    if (
        VALID_WATCHLIST_SORTS.has(
            value
        )
    ) {
        watchlistSortMode =
            value;
    }


    watchlistSort.value =
        watchlistSortMode;
}


async function saveWatchlistSortPreference(
    value
) {
    if (
        !VALID_WATCHLIST_SORTS.has(
            value
        )
    ) {
        return;
    }


    watchlistSortRevision += 1;
    watchlistSortMode = value;

    watchlistSort.value =
        value;


    await chrome.storage.local.set({
        [WATCHLIST_SORT_KEY]:
            value
    });
}


