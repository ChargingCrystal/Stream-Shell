/*
 * ============================================================
 * EVENTS
 * ============================================================
 */

const PENDING_LANDING_PANEL_KEY =
    "streamShellPendingLandingPanel";

const panorama =
    document.getElementById(
        "panorama-background"
    );

const tmdbTokenButton =
    document.getElementById(
        "tmdb-token-button"
    );

const restoreHomeLayoutButton =
    document.getElementById(
        "restore-home-layout"
    );

const discordButton =
    document.getElementById(
        "discord"
    );

const twitchUtility =
    document.getElementById(
        "twitch-utility"
    );

const twitchOpenButton =
    document.getElementById(
        "twitch-open"
    );

const watchlistImportButton =
    document.getElementById(
        "watchlist-import"
    );

const watchlistExportButton =
    document.getElementById(
        "watchlist-export"
    );

const watchlistImportInput =
    document.getElementById(
        "watchlist-import-input"
    );

const landingLibraryOpeners = {
    watchlist: ssLandingPorts.library.showWatchlist,
    continue: ssLandingPorts.library.showContinueWatching,
    recent: ssLandingPorts.library.showRecent,
    direct: ssLandingPorts.library.showDirectLinks
};

(0, ssLandingPorts.view.bindLandingNavigation)({
    openLibraryPanel: mode => {
        const open = landingLibraryOpeners[mode];
        open().catch(error => console.error("Library view failed:", mode, error));
    },
    onSearchFocus: () => (0, ssLandingPorts.discovery.scheduleSearch)(true),
    onSearchInput: () => (0, ssLandingPorts.discovery.scheduleSearch)(),
    onClearSearch: () => (0, ssLandingPorts.discovery.clearSearch)().catch(() => {})
});

watchlistImportButton.addEventListener(
    "click",
    () => {
        watchlistImportInput.value =
            "";


        watchlistImportInput.click();
    }
);


watchlistImportInput.addEventListener(
    "change",
    async () => {
        const file =
            watchlistImportInput
                .files?.[0];


        if (
            !file
        ) {
            return;
        }


        const importButton = watchlistImportButton;
        if (importButton.disabled) return;
        importButton.disabled = true;

        try {
            await (0, ssLandingPorts.library.importWatchlistFile)(
                file
            );

        } catch (error) {

            console.error(
                "Watchlist import failed:",
                error
            );


            (0, ssLandingPorts.view.openPanel)(
                "watchlist"
            );


            (0, ssLandingPorts.view.renderPanelMessage)(
                "Import failed",
                "Check the backup format and try importing again.",
                {
                    icon:
                        "×",

                    error:
                        true
                }
            );
        } finally {
            importButton.disabled = false;
        }
    }
);


watchlistExportButton.addEventListener(
    "click",
    () => {
        (0, ssLandingPorts.library.exportWatchlist)()
            .catch(
                error => {
                    console.error(
                        "Watchlist export failed:",
                        error
                    );
                }
            );
    }
);


(0, ssLandingPorts.view.onWatchlistSortChange)(async () => {
    if ((0, ssLandingPorts.view.readLandingPanelMode)() === "watchlist" &&
        (0, ssLandingPorts.view.isLandingPanelVisible)()) {
        await (0, ssLandingPorts.library.showWatchlist)();
    }
});


async function refreshDiscordButtonFromNative() {
    if (
        !discordButton ||
        !discordButton.classList.contains(
            "active"
        )
    ) {
        return;
    }


    try {
        const status =
            await chrome.runtime.sendMessage({
                type:
                    "get-discord-status"
            });


        if (
            status?.ok
        ) {
            const active =
                status.visible ===
                    true;


            discordButton.classList.toggle(
                "active",
                active
            );


            discordButton.setAttribute(
                "aria-pressed",
                active
                    ? "true"
                    : "false"
            );
        }
    } catch {
    }
}


/*
 * Native Discord can be minimized or closed-to-tray without producing an
 * Opera window event. Poll while Landing is actually visible; focus/
 * visibility events perform an immediate catch-up after a hidden period.
 */
let discordNativeStatusTimer = null;

function scheduleDiscordNativeStatusPoll(
    immediate = false
) {
    if (discordNativeStatusTimer) {
        clearTimeout(discordNativeStatusTimer);
        discordNativeStatusTimer = null;
    }

    if (
        document.visibilityState ===
            "hidden"
    ) {
        return;
    }

    discordNativeStatusTimer = setTimeout(
        async () => {
            discordNativeStatusTimer = null;
            await refreshDiscordButtonFromNative();
            scheduleDiscordNativeStatusPoll();
        },
        immediate ? 0 : 2000
    );
}

scheduleDiscordNativeStatusPoll();

document.addEventListener(
    "visibilitychange",
    () => {
        scheduleDiscordNativeStatusPoll(
            document.visibilityState !==
                "hidden"
        );
    }
);

window.addEventListener(
    "focus",
    () => {
        scheduleDiscordNativeStatusPoll(
            true
        );
    }
);


discordButton.addEventListener(
    "click",
    async () => {
        discordButton.classList.add(
            "busy"
        );

        try {
            const response =
                await chrome.runtime.sendMessage({
                    type:
                        "landing-show-discord"
                });

            if (
                response?.ok ===
                    false
            ) {
                throw new Error(
                    response.error ||
                    "Discord desktop bridge failed."
                );
            }
        } catch (error) {
            console.error(
                "Discord desktop failed:",
                error
            );
        } finally {
            discordButton.classList.remove(
                "busy"
            );
        }
    }
);


if (twitchUtility && twitchOpenButton) {
    twitchOpenButton.addEventListener("click", async () => {
        twitchUtility.classList.add("busy");
        try {
            const response = await chrome.runtime.sendMessage({
                type: "landing-show-twitch-workspace"
            });
            if (response?.ok === false) {
                throw new Error(response.error || "Twitch workspace failed.");
            }
        } catch (error) {
            console.error("Twitch workspace failed:", error);
        } finally {
            twitchUtility.classList.remove("busy");
        }
    });
}


restoreHomeLayoutButton.addEventListener(
    "click",
    async () => {
        restoreHomeLayoutButton.classList.add(
            "busy"
        );

        try {
            const response =
                await chrome.runtime.sendMessage({
                    type:
                        "restore-home-layout"
                });

            if (
                response?.ok ===
                    false
            ) {
                throw new Error(
                    response.error ||
                    "Home layout restore failed."
                );
            }
        } catch (error) {
            console.error(
                "Home layout restore failed:",
                error
            );
        } finally {
            restoreHomeLayoutButton.classList.remove(
                "busy"
            );
        }
    }
);


tmdbTokenButton.addEventListener(
    "click",
    () => {
        (0, ssLandingPorts.view.openPanel)(
            "search"
        );


        (0, ssLandingPorts.discovery.renderTokenSetup)(
            () => {
                (0, ssLandingPorts.discovery.scheduleSearch)(
                    true
                );
            }
        );
    }
);


function findVisibleMedia(key) {
    return (0, ssLandingPorts.discovery.findSearchMedia)(key) ||
        (0, ssLandingPorts.library.findSavedLandingMedia)(key);
}

async function toggleWatchlistForSearch(key) {
    const media = (0, ssLandingPorts.discovery.findSearchMedia)(key);
    const changed = await (0, ssLandingPorts.library.toggleSavedSearchMedia)(media);
    if (changed && (0, ssLandingPorts.view.readLandingPanelMode)() === "search") {
        await (0, ssLandingPorts.discovery.streamShellRenderUnifiedResults)(
            (0, ssLandingPorts.view.readLandingSearchQuery)(),
            (0, ssLandingPorts.discovery.getSearchGeneration)()
        );
    }
}

(0, ssLandingPorts.view.onMediaPanelClick)(
    event => {
        const button =
            event.target.closest(
                "button"
            );


        if (
            !button
        ) {
            return;
        }


        if (button.dataset.returnToMediaSearch) {
            (0, ssLandingPorts.discovery.scheduleSearch)(true);
            return;
        }

        if (button.dataset.findLibraryMetadata) {
            const query = button.closest("form")?.querySelector(".ss-library-title")?.value.trim();
            if (query) (0, ssLandingPorts.view.writeLandingSearchQuery)(query);
            (0, ssLandingPorts.discovery.setMediaSearchSource)("anilist");
            (0, ssLandingPorts.view.focusLandingSearchInput)();
            return;
        }

        if (
            button.dataset
                .refreshAvailability
        ) {
            const key = button.dataset.refreshAvailability;
            const media = findVisibleMedia(key);
            const row = button.closest(".media-item");
            if (!media || !row) return;
            (0, ssLandingPorts.cards.loadAvailabilityIntoRow)(row, media, null, true)
                .catch(
                    () => {}
                );


            return;
        }


        if (
            button.dataset
                .selectMedia
        ) {
            const key = button.dataset.selectMedia;
            const media = findVisibleMedia(key);
            (0, ssLandingPorts.selection.selectLandingMedia)(key, media)
                .catch(
                    () => {}
                );


            return;
        }


        if (
            button.dataset
                .toggleWatchlist
        ) {
            toggleWatchlistForSearch(
                button.dataset
                    .toggleWatchlist
            )
                .catch(
                    () => {}
                );


            return;
        }


        if (
            button.dataset
                .removeWatchlist
        ) {
            (0, ssLandingPorts.library.removeWatchlistItem)(
                button.dataset
                    .removeWatchlist
            )
                .catch(
                    () => {}
                );


            return;
        }


        if (
            button.dataset
                .resumeContinue
        ) {
            (0, ssLandingPorts.library.resumeContinueWatching)(
                button.dataset
                    .resumeContinue
            )
                .catch(
                    error => {
                        console.error(
                            "Continue Watching resume failed:",
                            error
                        );
                    }
                );


            return;
        }


        if (
            button.dataset
                .removeContinue
        ) {
            (0, ssLandingPorts.library.removeContinueWatching)(
                button.dataset
                    .removeContinue
            )
                .catch(
                    () => {}
                );


            return;
        }


        if (
            button.dataset
                .openDirectLink
        ) {
            (0, ssLandingPorts.library.openDirectLink)(
                button.dataset
                    .openDirectLink
            )
                .catch(
                    error => {
                        console.error(
                            "Direct link open failed:",
                            error
                        );
                    }
                );


            return;
        }


        if (
            button.dataset
                .removeDirectLink
        ) {
            (0, ssLandingPorts.library.removeDirectLink)(
                button.dataset
                    .removeDirectLink
            )
                .catch(
                    () => {}
                );
        }
    }
);


/*
 * ============================================================
 * STORAGE UPDATES
 * ============================================================
 */

chrome.storage.onChanged.addListener(
    (
        changes,
        areaName
    ) => {
        if (
            areaName !==
            "local"
        ) {
            return;
        }


        if (
            changes[
                PENDING_LANDING_PANEL_KEY
            ]?.newValue ===
                "direct"
        ) {
            chrome.storage.local.remove(
                PENDING_LANDING_PANEL_KEY
            );

            (0, ssLandingPorts.library.showDirectLinks)()
                .catch(
                    () => {}
                );
        }


        if (
            changes[
                window
                    .StreamShellWatchlist
                    .STORAGE_KEY
            ]
        ) {
            (0, ssLandingPorts.library.refreshWatchlistCache)()
                .then(
                    () => {
                        if (
                            (0, ssLandingPorts.view.readLandingPanelMode)() ===
                                "watchlist" &&
                            (0, ssLandingPorts.view.isLandingPanelVisible)()
                        ) {
                            (0, ssLandingPorts.library.showWatchlist)();
                        }
                    }
                )
                .catch(
                    () => {}
                );
        }


        if (
            changes[
                window
                    .StreamShellDirectLinks
                    .STORAGE_KEY
            ]
        ) {
            (0, ssLandingPorts.library.refreshDirectLinkCache)()
                .then(
                    () => {
                        if (
                            (0, ssLandingPorts.view.readLandingPanelMode)() ===
                                "direct" &&
                            (0, ssLandingPorts.view.isLandingPanelVisible)()
                        ) {
                            (0, ssLandingPorts.library.showDirectLinks)();
                        }
                    }
                )
                .catch(
                    () => {}
                );
        }


        if (
            changes[
                window
                    .StreamShellContinueWatching
                    .STORAGE_KEY
            ]
        ) {
            (0, ssLandingPorts.library.refreshContinueWatchingCache)()
                .then(
                    () => {
                        if (
                            (0, ssLandingPorts.view.readLandingPanelMode)() ===
                                "continue" &&
                            (0, ssLandingPorts.view.isLandingPanelVisible)()
                        ) {
                            (0, ssLandingPorts.library.showContinueWatching)();
                        }
                    }
                )
                .catch(
                    () => {}
                );
        }


        if (
            changes[
                window
                    .StreamShellHistory
                    .STORAGE_KEY
            ]
        ) {
            if (
                (0, ssLandingPorts.view.readLandingPanelMode)() ===
                    "recent" &&
                (0, ssLandingPorts.view.isLandingPanelVisible)()
            ) {
                (0, ssLandingPorts.library.showRecent)()
                    .catch(
                        () => {}
                    );
            }
        }


        if (
            changes[
                window
                    .StreamShellAvailability
                    .SELECTED_MEDIA_KEY
            ]
        ) {
            const media =
                changes[
                    window
                        .StreamShellAvailability
                        .SELECTED_MEDIA_KEY
                ].newValue;


            (0, ssLandingPorts.selection.syncLandingMediaSelection)(media);
        }
    }
);


/*
 * ============================================================
 * INITIAL STATE
 * ============================================================
 */

Promise.all([
    (0, ssLandingPorts.subscriptions.loadSubscriptionState)(),
    (0, ssLandingPorts.library.refreshWatchlistCache)(),
    (0, ssLandingPorts.library.refreshDirectLinkCache)(),
    (0, ssLandingPorts.library.refreshContinueWatchingCache)(),
    (0, ssLandingPorts.library.refreshRecentCache)(),
    (0, ssLandingPorts.selection.loadSelectedMediaState)(),
    (0, ssLandingPorts.view.loadWatchlistSortPreference)()
])
    .then(
        async () => {
            const pending =
                await chrome.storage.local.get(
                    PENDING_LANDING_PANEL_KEY
                );


            if (
                pending[
                    PENDING_LANDING_PANEL_KEY
                ] ===
                    "direct"
            ) {
                await chrome.storage.local.remove(
                    PENDING_LANDING_PANEL_KEY
                );

                await (0, ssLandingPorts.library.showDirectLinks)();
            }
        }
    )
    .catch(
        () => {}
    );


chrome.runtime.sendMessage({
    type:
        "get-state"
})
    .then(
        renderState
    )
    .catch(
        () => {}
    );


chrome.runtime.onMessage.addListener(
    message => {
        if (
            message.type ===
            "state-changed"
        ) {
            renderState(
                message
            );
        }
    }
);


/*
 * ============================================================
 * SHARED CUSTOM PROVIDER ARTWORK
 * ============================================================
 * Landing and Dashboard show opposite halves of the SAME wide panorama.
 * Landing used to reject custom IDs and silently display Netflix instead.
 * Registry updates may arrive while Landing is already open; repaint in place.
 */
let landingProviderRegistry = (0, ssLandingPorts.shared.defaultStreamShellProviderRegistry)();
let lastLandingShellState = null;
let landingProviderRegistryUpdated = false;

chrome.storage.local.get(ssLandingPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY).then(stored => {
    if (landingProviderRegistryUpdated) return; // A newer onChanged event won the race.
    landingProviderRegistry = (0, ssLandingPorts.shared.normalizeStreamShellProviderRegistry)(
        stored[ssLandingPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]
    );
    if (lastLandingShellState) renderState(lastLandingShellState);
}).catch(() => {});

chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes[ssLandingPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]) return;
    landingProviderRegistryUpdated = true;
    landingProviderRegistry = (0, ssLandingPorts.shared.normalizeStreamShellProviderRegistry)(
        changes[ssLandingPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY].newValue
    );
    if (lastLandingShellState) renderState(lastLandingShellState);
});

function landingProviderBackground(provider, variant) {
    const recognized = ssLandingPorts.shared.isStreamShellBuiltinProvider(provider) ||
        ssLandingPorts.shared.isStreamShellNativeProvider(provider) ||
        landingProviderRegistry.providers.some(p => p.id === provider);
    const paths = (0, ssLandingPorts.shared.streamShellProviderBackgroundPaths)(provider, variant, landingProviderRegistry);
    const neutral = "radial-gradient(ellipse at 77% 20%, rgba(70, 79, 104, .21), transparent 62%), linear-gradient(135deg, #0b0e17, #03050a)";
    return {
        provider: recognized ? provider : "netflix",
        image: [...paths.map(path => `url("${chrome.runtime.getURL(path)}")`), neutral].join(", ")
    };
}

/*
 * ============================================================
 * BACKGROUND STATE
 * ============================================================
 */

function renderState(
    state
) {
    lastLandingShellState = state;
    const backgroundVariant = document.body.dataset.layoutProfile === "compact"
        ? "compact" : "wide";
    const background = landingProviderBackground((0, ssLandingPorts.shared.streamShellPersistentBackgroundProvider)(state, landingProviderRegistry), backgroundVariant);
    document.body.dataset.provider = background.provider;


    const rightMode =
        state?.rightMode ||
        "dashboard";


    if (
        discordButton
    ) {
        discordButton.classList.toggle(
            "active",
            rightMode ===
                "discord"
        );

        discordButton.setAttribute(
            "aria-pressed",
            rightMode ===
                "discord"
                ? "true"
                : "false"
        );
    }


    if (twitchUtility) {
        twitchUtility.classList.toggle(
            "active",
            rightMode === "twitch"
        );
    }


    panorama.style.backgroundImage = background.image;
}