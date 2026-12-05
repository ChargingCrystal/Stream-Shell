/*
 * ============================================================
 * CACHES
 * ============================================================
 */

let watchlistItems = [];
let continueWatchingItems = [];
let recentItems = [];
let directLinkItems = [];
let streamShellExternalLibraryCount = 0;
function updateWatchlistCount() {
    (0, ssLandingPorts.view.updateLandingWatchlistCount)(
        watchlistItems.length +
        streamShellExternalLibraryCount +
        continueWatchingItems.length +
        directLinkItems.length
    );
}


async function refreshWatchlistCache() {
    watchlistItems =
        await window
            .StreamShellWatchlist
            .getAll();


    // Only count distinct displayed titles; paired TMDB/AniList records
    // remain separate in storage but must count as one Library entry.
    const externalItems = await window.StreamShellExternalLibrary.getAll();
    streamShellExternalLibraryCount = (0, ssLandingPorts.mediaMatching.streamShellLinkMediaEntries)(watchlistItems,externalItems).length - watchlistItems.length;
    updateWatchlistCount();
}


async function refreshDirectLinkCache() {
    directLinkItems =
        await window
            .StreamShellDirectLinks
            .getAll();


    updateWatchlistCount();
}


async function refreshContinueWatchingCache() {
    continueWatchingItems =
        await window
            .StreamShellContinueWatching
            .getAll();


    updateWatchlistCount();
}


async function refreshRecentCache() {
    recentItems =
        await window
            .StreamShellHistory
            .getAll();
}


function findWatchlistMedia(
    key
) {
    return watchlistItems.find(
        item =>
            (0, ssLandingPorts.view.getMediaKey)(
                item
            ) ===
            key
    ) ||
    null;
}


function findRecentMedia(
    key
) {
    return recentItems.find(
        item =>
            (0, ssLandingPorts.view.getMediaKey)(
                item
            ) ===
            key
    ) ||
    null;
}


function findSavedLandingMedia(key) {
    return findWatchlistMedia(key) || findRecentMedia(key);
}


function isSaved(
    media
) {
    const key =
        (0, ssLandingPorts.view.getMediaKey)(
            media
        );


    return watchlistItems.some(
        item =>
            (0, ssLandingPorts.view.getMediaKey)(
                item
            ) ===
            key
    );
}


/*
 * ============================================================
 * WATCHLIST · mixed TMDB + external native-app library
 * ============================================================
 */
// Empty selection = all media types. Individual chips can be combined freely.
const streamShellLibrarySelectedTypes = new Set();
const streamShellLibraryFilterTypes = Object.freeze([
    ["movie", "Movies"], ["tv", "Series"], ["anime", "Anime"],
    ["manga", "Manga"], ["novel", "Novels"]
]);

function streamShellLibraryMatchesType(row) {
    return streamShellLibrarySelectedTypes.size === 0 ||
        streamShellLibrarySelectedTypes.has(row.media.mediaType) ||
        (row.kind === "linked" && streamShellLibrarySelectedTypes.has(row.anilist.mediaType));
}

function streamShellLibraryToolbar() {
    const host = (0, ssLandingPorts.view.createElement)("div", "ss-library-controls");
    const filters = (0, ssLandingPorts.view.createElement)("div", "ss-library-filters ss-library-filter-inline");
    filters.setAttribute("role", "group");
    filters.setAttribute("aria-label", "Filter library by media types (multiple allowed)");
    for (const [type, label] of streamShellLibraryFilterTypes) {
        const button = (0, ssLandingPorts.view.createElement)("button", "ss-library-filter", label);
        button.type = "button";
        const selected = streamShellLibrarySelectedTypes.has(type);
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
        button.addEventListener("click", () => {
            if (streamShellLibrarySelectedTypes.has(type)) streamShellLibrarySelectedTypes.delete(type);
            else streamShellLibrarySelectedTypes.add(type);
            showWatchlist().catch(console.error);
        });
        filters.appendChild(button);
    }
    host.appendChild(filters);

    // Manual entry has an unambiguous type only when exactly one supported
    // native media type is selected. Multiple selections still filter normally.
    const manualTypes = {manga: "Manga", anime: "Anime", novel: "Novel"};
    const selectedType = streamShellLibrarySelectedTypes.size === 1
        ? [...streamShellLibrarySelectedTypes][0] : null;
    if (selectedType && manualTypes[selectedType]) {
        const form = (0, ssLandingPorts.view.createElement)("form", "ss-library-add");
        const title = (0, ssLandingPorts.view.createElement)("input", "ss-library-title", "");
        title.type = "text";
        title.placeholder = `Add ${manualTypes[selectedType].toLowerCase()} title…`;
        title.required = true;
        title.maxLength = 240;
        title.setAttribute("aria-label", `${manualTypes[selectedType]} title`);
        const add = (0, ssLandingPorts.view.createElement)("button", "ss-library-add-button", "+ Add");
        add.type = "submit";
        const find = (0, ssLandingPorts.view.createElement)("button", "ss-library-add-button ss-library-find", "Find on AniList");
        find.type = "button";
        find.title = "Find metadata and cover on AniList";
        find.dataset.findLibraryMetadata = "true";
        form.append(title, find, add);
        form.addEventListener("submit", async event => {
            event.preventDefault();
            add.disabled = true;
            try {
                await window.StreamShellExternalLibrary.add(title.value, selectedType);
                await showWatchlist();
            } catch (error) {
                console.error("External library add failed", error);
                add.disabled = false;
            }
        });
        host.appendChild(form);
    }
    return host;
}

function streamShellExternalMediaRow(media) {
    const enriched = media.source === "anilist" && Number.isInteger(media.anilistId);
    const row = (0, ssLandingPorts.view.createElement)("article", "media-item ss-library-native-item" + (enriched ? " ss-library-anilist" : ""));
    if (enriched) {
        const cover = (0, ssLandingPorts.cards.streamShellAniListCover)(media, "ss-anilist-cover") ||
            (0, ssLandingPorts.view.createElement)("div", "ss-anilist-cover ss-anilist-cover-empty", "◈");
        row.appendChild(cover);
    }
    const main = (0, ssLandingPorts.view.createElement)("div", "media-item-main");
    const heading = (0, ssLandingPorts.view.createElement)("div", "media-item-title-row");
    heading.append((0, ssLandingPorts.view.createElement)("span", "media-item-title", media.title),
        (0, ssLandingPorts.view.createElement)("span", "media-item-type", media.mediaType));
    main.append(heading, (0, ssLandingPorts.view.createElement)("div", "media-item-meta", enriched
        ? (0, ssLandingPorts.cards.streamShellAniListMeta)(media,media.addedAt)
        : "Manually saved · Mangayomi"));
    const actions = (0, ssLandingPorts.view.createElement)("div", "media-item-actions");
    const search = (0, ssLandingPorts.cards.streamShellMangayomiSearchButton)(media.title, media.mediaType);
    if (enriched) {
        const details = (0, ssLandingPorts.view.createElement)("button", "media-item-action", "ⓘ");
        details.type = "button"; details.title = "Show AniList metadata";
        const panel = (0, ssLandingPorts.cards.streamShellAniListDetails)(media);
        panel.hidden = true;
        details.setAttribute("aria-expanded", "false");
        details.addEventListener("click", () => {
            panel.hidden = !panel.hidden;
            details.setAttribute("aria-expanded", String(!panel.hidden));
        });
        main.appendChild(panel);
        actions.appendChild(details);
    }
    const remove = (0, ssLandingPorts.view.createElement)("button", "media-item-action remove", "×");
    remove.type = "button"; remove.title = "Remove from local Library";
    remove.addEventListener("click", async () => {
        await window.StreamShellExternalLibrary.remove(media.id);
        await showWatchlist();
    });
    if (search) actions.appendChild(search);
    actions.appendChild(remove);
    row.append(main, actions);
    return row;
}
function streamShellSortedLibrary(tmdbItems,externalItems) {
    const mode = (0, ssLandingPorts.view.readWatchlistSortMode)();
    const out = (0, ssLandingPorts.mediaMatching.streamShellLinkMediaEntries)(tmdbItems,externalItems);
    const title = row => String(row.media.title || "");
    const year = row => (0, ssLandingPorts.mediaMatching.streamShellMediaYear)(row.media) || 0;
    // Preserve the original TMDB addition date when AniList enriches it.
    const date = row => Number(row.media.addedAt) || 0;
    out.sort((a,b) => {
        if (mode === "title-asc") return title(a).localeCompare(title(b));
        if (mode === "title-desc") return title(b).localeCompare(title(a));
        if (mode === "release-desc") return year(b)-year(a) || title(a).localeCompare(title(b));
        if (mode === "release-asc") return year(a)-year(b) || title(a).localeCompare(title(b));
        return mode === "added-asc" ? date(a)-date(b) : date(b)-date(a);
    });
    return out;
}

function streamShellLinkedMediaRow(tmdb, anilist, options = {mode:"watchlist",saved:true,addedAt:tmdb.addedAt}) {
    // Reuse the TMDB card, including selection and JustWatch availability.
    const row = (0, ssLandingPorts.cards.createMediaItem)(tmdb,options);
    row.classList.add("ss-library-linked");
    const cover = (0, ssLandingPorts.cards.streamShellAniListCover)(anilist,"ss-anilist-cover") ||
        (0, ssLandingPorts.view.createElement)("div","ss-anilist-cover ss-anilist-cover-empty","◈");
    const main = row.querySelector(".media-item-main");
    row.insertBefore(cover,main);
    const type = main.querySelector(".media-item-type");
    if (type) type.textContent = tmdb.mediaType === "movie" ? "ANIME MOVIE" : "ANIME · SERIES";
    const meta = main.querySelector(".media-item-meta");
    if (meta) {
        const stats = ["TMDB + AniList",anilist.episodes ? `${anilist.episodes} episodes` : null,
            anilist.score != null ? `AniList ${anilist.score}%` : null].filter(Boolean);
        meta.appendChild((0, ssLandingPorts.view.createElement)("span","ss-library-linked-meta",stats.join(" · ")));
    }
    const actions = row.querySelector(".media-item-actions");
    const details = (0, ssLandingPorts.view.createElement)("button","media-item-action","ⓘ");
    details.type = "button";
    details.title = "AniList metadata";
    details.setAttribute("aria-expanded","false");
    const panel = (0, ssLandingPorts.cards.streamShellAniListDetails)(anilist);
    panel.hidden = true;
    details.addEventListener("click",() => {
        panel.hidden = !panel.hidden;
        details.setAttribute("aria-expanded",String(!panel.hidden));
    });
    const mangayomi = (0, ssLandingPorts.cards.streamShellMangayomiSearchButton)(anilist.title, "anime");
    actions.prepend(details);
    if (mangayomi) actions.prepend(mangayomi);
    row.appendChild(panel);
    // A linked Library row represents both saved source records.
    return row;
}

async function showWatchlist(
    customSubtitle =
        null
) {
    (0, ssLandingPorts.view.openPanel)(
        "watchlist"
    );


    // Render the filter before the asynchronous cache refresh. Never flash
    // the old "Saved locally…" subtitle while opening the Library.
    const toolbar = streamShellLibraryToolbar();
    const filters = toolbar.firstElementChild;
    (0, ssLandingPorts.view.replaceMediaPanelSubtitle)(filters);

    await refreshWatchlistCache();
    const externalItems = await window.StreamShellExternalLibrary.getAll();
    const tmdbItems = (0, ssLandingPorts.view.getSortedWatchlistItems)(watchlistItems);
    const nativeItems = externalItems;
    const visibleRows = streamShellSortedLibrary(tmdbItems,nativeItems)
        .filter(streamShellLibraryMatchesType);
    const manualAdd = Array.from(toolbar.children).find(el => el.classList?.contains("ss-library-add"));

    if (!visibleRows.length) {
        (0, ssLandingPorts.view.renderPanelMessage)("No titles in the selected types",
            "Select another type above, or deselect all types to show everything.", { icon: "♡" });
        if (manualAdd) (0, ssLandingPorts.view.prependMediaPanelBody)(manualAdd);
        return;
    }


    const list =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-list"
        );


    for (const row of visibleRows) {
        list.appendChild(row.kind === "linked"
            ? streamShellLinkedMediaRow(row.media,row.anilist)
            : row.kind === "tmdb"
                ? (0, ssLandingPorts.cards.createMediaItem)(row.media, {mode:"watchlist", saved:true, addedAt:row.media.addedAt})
                : streamShellExternalMediaRow(row.media));
    }
    (0, ssLandingPorts.view.replaceMediaPanelBody)(...(manualAdd ? [manualAdd] : []), list);
}


/*
 * ============================================================
 * CONTINUE WATCHING
 * ============================================================
 */

function formatPlaybackTime(seconds) {
    const value = Math.max(0, Math.floor(Number(seconds) || 0));
    const hours = Math.floor(value / 3600);
    const minutes = Math.floor((value % 3600) / 60);
    const secs = value % 60;

    if (hours > 0) {
        return `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    return `${minutes}:${String(secs).padStart(2, "0")}`;
}


function createContinueWatchingItem(item) {
    const row = (0, ssLandingPorts.view.createElement)("article", "media-item continue-watching-item");

    const providerIcon = (0, ssLandingPorts.view.createElement)("button", "continue-provider-icon");
    providerIcon.type = "button";
    providerIcon.dataset.resumeContinue = item.id;
    providerIcon.title = `Resume on ${(0, ssLandingPorts.state.readLandingProviderName)(item.provider)}`;

    const image = document.createElement("img");
    image.src = `../assets/providers/icons/${item.provider}.svg`;
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    providerIcon.appendChild(image);

    const main = (0, ssLandingPorts.view.createElement)("button", "media-item-main continue-watching-main");
    main.type = "button";
    main.dataset.resumeContinue = item.id;

    const titleRow = (0, ssLandingPorts.view.createElement)("div", "media-item-title-row");
    titleRow.append(
        (0, ssLandingPorts.view.createElement)("span", "media-item-title", item.title),
        (0, ssLandingPorts.view.createElement)("span", "media-item-type", (0, ssLandingPorts.state.readLandingProviderName)(item.provider))
    );

    const progress = Number(item.progressPercent);
    const meta = (0, ssLandingPorts.view.createElement)("div", "media-item-meta");
    meta.append(
        (0, ssLandingPorts.view.createElement)("span", "", `${Number.isFinite(progress) ? progress.toFixed(1) : "—"}% watched`),
        (0, ssLandingPorts.view.createElement)("span", "", `${formatPlaybackTime(item.currentTime)} / ${formatPlaybackTime(item.duration)}`),
        (0, ssLandingPorts.view.createElement)("span", "", `Updated ${(0, ssLandingPorts.view.formatDateTime)(item.updatedAt)}`)
    );

    const track = (0, ssLandingPorts.view.createElement)("div", "continue-progress-track");
    const fill = (0, ssLandingPorts.view.createElement)("div", "continue-progress-fill");
    fill.style.width = `${Number.isFinite(progress) ? Math.max(0, Math.min(100, progress)) : 0}%`;
    track.appendChild(fill);

    main.append(titleRow, meta, track);

    const actions = (0, ssLandingPorts.view.createElement)("div", "media-item-actions");
    const remove = (0, ssLandingPorts.view.createElement)("button", "media-item-action remove", "×");
    remove.type = "button";
    remove.dataset.removeContinue = item.id;
    remove.title = "Remove from Continue Watching";
    actions.appendChild(remove);

    row.append(providerIcon, main, actions);
    return row;
}


async function renderContinueWatchingSubtitle(completePercent, policy) {
    const accentStorage = await chrome.storage.local.get(ssLandingPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY);
    const accentRegistry = (0, ssLandingPorts.shared.normalizeStreamShellProviderRegistry)(accentStorage[ssLandingPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]);
    const minimum = document.createElement("input");
    minimum.type = "number"; minimum.className = "continue-complete-percent-input";
    minimum.min = "0"; minimum.max = String(completePercent - 1); minimum.step = "1";
    minimum.value = String(Math.min(policy.minPercent, completePercent - 1));
    minimum.setAttribute("aria-label", "Minimum progress percentage");
    minimum.addEventListener("change", async () => {
        await window.StreamShellContinueWatching.setPolicy({minPercent:Number(minimum.value)});
        await showContinueWatching();
    });
    const input = document.createElement("input");
    input.type = "number";
    input.className = "continue-complete-percent-input";
    input.min = "1";
    input.max = "100";
    input.step = "1";
    input.inputMode = "numeric";
    input.value = String(completePercent);
    input.setAttribute("aria-label", "Continue Watching completion percentage");
    input.title = "Completion threshold (1–100%)";

    input.addEventListener("focus", () => input.select());
    input.addEventListener("input", () => {
        // Keep the field freely editable while focused. In particular, an
        // empty value must remain possible so the existing number can be
        // replaced without fighting an eager minimum-value clamp.
        if (input.value === "") return;

        const numeric = Number(input.value);
        if (!Number.isFinite(numeric)) return;
        if (numeric > 100) input.value = "100";
    });
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            input.blur();
        } else if (event.key === "Escape") {
            event.preventDefault();
            input.value = String(completePercent);
            input.blur();
        }
    });
    input.addEventListener("change", async () => {
        const next = await window.StreamShellContinueWatching.setCompletePercent(
            input.value
        );
        input.value = String(next);
        await showContinueWatching();
    });

    const providers = (0, ssLandingPorts.view.createElement)("div", "continue-provider-switches");
    for (const [id, name] of [["youtube","YouTube"],["netflix","Netflix"],["prime","Prime Video"],["disney","Disney+"],["crunchyroll","Crunchyroll"]]) {
        const label = (0, ssLandingPorts.view.createElement)("label", "ss-search-merge-toggle");
        const wrap = (0, ssLandingPorts.view.createElement)("span", "settings-switch");
        wrap.style.setProperty("--settings-accent-rgb",(0, ssLandingPorts.shared.streamShellProviderAccentRgb)(id,accentRegistry));
        const toggle = document.createElement("input");toggle.type="checkbox";toggle.setAttribute("role","switch");
        toggle.checked = !policy.disabledProviders.includes(id);
        toggle.addEventListener("change", async () => {
            await window.StreamShellContinueWatching.setProviderEnabled(id, toggle.checked);
        });
        const track = document.createElement("span");track.setAttribute("aria-hidden","true");
        wrap.append(toggle,track);label.append(wrap,document.createTextNode(name));providers.append(label);
    }
    providers.title = "Automatically add progress from these providers. Existing entries remain when disabled.";
    (0, ssLandingPorts.view.replaceMediaPanelSubtitle)(
        document.createTextNode("Include progress from "),
        minimum,
        document.createTextNode("% to "),
        input,
        document.createTextNode("%"),
        providers
    );
}


async function showContinueWatching() {
    (0, ssLandingPorts.view.openPanel)("continue");

    const { completePercent, policy, items } = await window.StreamShellContinueWatching.getSnapshot();
    await renderContinueWatchingSubtitle(completePercent, policy);
    continueWatchingItems = items;
    updateWatchlistCount();

    if (continueWatchingItems.length === 0) {
        (0, ssLandingPorts.view.renderPanelMessage)(
            "Nothing waiting to resume",
            `Titles appear here automatically while you watch through Stream Shell and disappear at ${completePercent}%.`,
            { icon: "▶" }
        );
        return;
    }

    const list = (0, ssLandingPorts.view.createElement)("div", "media-list");
    for (const item of continueWatchingItems) {
        list.appendChild(createContinueWatchingItem(item));
    }
    (0, ssLandingPorts.view.replaceMediaPanelBody)(list);
}


async function resumeContinueWatching(id) {
    const item = continueWatchingItems.find(entry => entry.id === id);
    if (!item) return;

    const response = await chrome.runtime.sendMessage({
        type: "landing-resume-provider",
        provider: item.provider,
        url: item.url,
        currentTime: item.currentTime,
        identity: item.id
    });

    if (response?.ok === false) {
        throw new Error(response.error || "Continue Watching resume failed.");
    }
}


async function removeContinueWatching(id) {
    await window.StreamShellContinueWatching.removeById(id);
    await showContinueWatching();
}


/*
 * ============================================================
 * RECENT
 * ============================================================
 */

async function showRecent() {
    (0, ssLandingPorts.view.openPanel)(
        "recent"
    );


    (0, ssLandingPorts.view.replaceMediaPanelSubtitle)("Last 10 titles opened through Stream Shell");


    await refreshRecentCache();


    if (
        recentItems.length ===
        0
    ) {
        (0, ssLandingPorts.view.renderPanelMessage)(
            "Nothing opened yet",
            "Titles appear here after Stream Shell opens them through one of the providers.",
            {
                icon:
                    "↻"
            }
        );


        return;
    }


    const list =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-list"
        );


    for (
        const media
        of recentItems
    ) {
        list.appendChild(
            (0, ssLandingPorts.cards.createMediaItem)(
                media,
                {
                    mode:
                        "recent",

                    openedAt:
                        media.openedAt,

                    openedProvider:
                        media.provider
                }
            )
        );
    }


    (0, ssLandingPorts.view.replaceMediaPanelBody)(
        list
    );
}


/*
 * ============================================================
 * DIRECT LINKS
 * ============================================================
 */

function createDirectLinkItem(
    item
) {
    const row =
        (0, ssLandingPorts.view.createElement)(
            "article",
            "media-item direct-link-item"
        );


    const launch =
        (0, ssLandingPorts.view.createElement)(
            "button",
            "direct-link-launch",
            "↗"
        );


    launch.type =
        "button";


    launch.dataset.openDirectLink =
        item.url;


    launch.title =
        "Open in regular Opera";


    const main =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-item-main direct-link-main"
        );


    const titleRow =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-item-title-row"
        );


    titleRow.append(
        (0, ssLandingPorts.view.createElement)(
            "span",
            "media-item-title",
            item.title
        ),

        (0, ssLandingPorts.view.createElement)(
            "span",
            "media-item-type",
            "Direct"
        )
    );


    const meta =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-item-meta"
        );


    meta.appendChild(
        (0, ssLandingPorts.view.createElement)(
            "span",
            "",
            `Saved ${(0, ssLandingPorts.view.formatDateTime)(
                item.savedAt
            )}`
        )
    );


    if (
        item.host
    ) {
        meta.appendChild(
            (0, ssLandingPorts.view.createElement)(
                "span",
                "",
                item.host
            )
        );
    }


    const link =
        (0, ssLandingPorts.view.createElement)(
            "button",
            "direct-link-url",
            item.url
        );


    link.type =
        "button";


    link.dataset.openDirectLink =
        item.url;


    link.title =
        item.url;


    main.append(
        titleRow,
        meta,
        link
    );


    const actions =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-item-actions"
        );


    const remove =
        (0, ssLandingPorts.view.createElement)(
            "button",
            "media-item-action remove",
            "×"
        );


    remove.type =
        "button";


    remove.dataset.removeDirectLink =
        item.url;


    remove.title =
        "Remove direct link";


    actions.appendChild(
        remove
    );


    row.append(
        launch,
        main,
        actions
    );


    return row;
}


async function showDirectLinks() {
    (0, ssLandingPorts.view.openPanel)(
        "direct"
    );


    (0, ssLandingPorts.view.replaceMediaPanelSubtitle)("Saved from Opera · opens outside Stream Shell");


    await refreshDirectLinkCache();


    if (
        directLinkItems.length ===
        0
    ) {
        (0, ssLandingPorts.view.renderPanelMessage)(
            "No direct links saved",
            "Use the Stream Shell extension button in Opera and choose ‘Save current page’. Direct links are stored locally with the Watchlist.",
            {
                icon:
                    "↗"
            }
        );


        return;
    }


    const list =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-list"
        );


    for (
        const item
        of directLinkItems
    ) {
        list.appendChild(
            createDirectLinkItem(
                item
            )
        );
    }


    (0, ssLandingPorts.view.replaceMediaPanelBody)(
        list
    );
}


async function removeDirectLink(
    url
) {
    await window
        .StreamShellDirectLinks
        .remove(
            url
        );


    await showDirectLinks();
}


async function openDirectLink(
    url
) {
    const response =
        await chrome.runtime.sendMessage({
            type:
                "open-direct-link",

            url
        });


    if (
        response?.ok ===
        false
    ) {
        throw new Error(
            response.error ||
            "Direct link could not be opened."
        );
    }
}


/*
 * ============================================================
 * WATCHLIST MODIFICATION
 * ============================================================
 */

async function removeWatchlistItem(
    key
) {
    const media =
        findWatchlistMedia(
            key
        );


    if (
        !media
    ) {
        return;
    }


    const external = await window.StreamShellExternalLibrary.getAll();
    const linked = (0, ssLandingPorts.mediaMatching.streamShellLinkMediaEntries)(watchlistItems, external)
        .find(row => row.kind === "linked" && row.media === media);
    if (linked) {
        await window.StreamShellWatchlist.removeLinked(media, linked.anilist.id);
    } else {
        await window.StreamShellWatchlist.remove(media);
    }


    await (0, ssLandingPorts.selection.clearLandingMediaSelection)(key);
    await showWatchlist();
}


async function toggleSavedSearchMedia(media) {
    if (!media) return false;

    const savedNow = await window
        .StreamShellWatchlist
        .toggle(
            media
        );
    if (savedNow) void streamShellEnrichTmdbMedia(media);

    await refreshWatchlistCache();
    return true;
}


