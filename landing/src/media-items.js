/*
 * ============================================================
 * MEDIA ITEMS
 * ============================================================
 */

function createMediaItem(
    media,
    {
        mode,
        saved = false,
        addedAt = null,
        openedAt = null,
        openedProvider = "",
        isCurrent = null
    }
) {
    const key =
        (0, ssLandingPorts.view.getMediaKey)(
            media
        );


    const row =
        (0, ssLandingPorts.view.createElement)(
            "article",
            "media-item"
        );


    row.dataset.mediaKey =
        key;


    row.classList.toggle(
        "selected",
        (0, ssLandingPorts.selection.isLandingMediaSelected)(key)
    );


    /*
     * Refresh button left of title.
     */

    const refresh =
        (0, ssLandingPorts.view.createElement)(
            "button",
            "media-item-refresh"
        );


    refresh.type =
        "button";


    refresh.dataset.refreshAvailability =
        key;


    refresh.title =
        "Refresh availability";


    refresh.setAttribute(
        "aria-label",
        `Refresh availability for ${media.title}`
    );


    refresh.appendChild(
        (0, ssLandingPorts.view.createRefreshIcon)()
    );


    /*
     * Main title area.
     */

    const main =
        (0, ssLandingPorts.view.createElement)(
            "button",
            "media-item-main"
        );


    main.type =
        "button";


    main.dataset.selectMedia =
        key;


    const titleRow =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-item-title-row"
        );


    titleRow.append(
        (0, ssLandingPorts.view.createElement)(
            "span",
            "media-item-title",
            media.title
        ),

        (0, ssLandingPorts.view.createElement)(
            "span",
            "media-item-type",
            (0, ssLandingPorts.state.readLandingMediaTypeName)(media.mediaType)
        )
    );


    const meta =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-item-meta"
        );


    if (
        mode ===
        "watchlist"
    ) {
        meta.appendChild(
            (0, ssLandingPorts.view.createElement)(
                "span",
                "",
                `Added ${(0, ssLandingPorts.view.formatDateTime)(
                    addedAt
                )}`
            )
        );


        if (
            media.releaseDate ||
            media.year
        ) {
            meta.appendChild(
                (0, ssLandingPorts.view.createElement)(
                    "span",
                    "",
                    `Released ${(0, ssLandingPorts.view.formatReleaseDate)(
                        media
                    )}`
                )
            );
        }

    } else if (
        mode ===
        "recent"
    ) {
        meta.appendChild(
            (0, ssLandingPorts.view.createElement)(
                "span",
                "",
                `Opened ${(0, ssLandingPorts.view.formatDateTime)(
                    openedAt
                )}`
            )
        );


        if (
            openedProvider
        ) {
            meta.appendChild(
                (0, ssLandingPorts.view.createElement)(
                    "span",
                    "",
                    `via ${
                        (0, ssLandingPorts.state.readLandingProviderName)(openedProvider)
                    }`
                )
            );
        }


        if (
            media.releaseDate ||
            media.year
        ) {
            meta.appendChild(
                (0, ssLandingPorts.view.createElement)(
                    "span",
                    "",
                    `Released ${(0, ssLandingPorts.view.formatReleaseDate)(
                        media
                    )}`
                )
            );
        }

    } else {

        meta.appendChild(
            (0, ssLandingPorts.view.createElement)(
                "span",
                "",
                `Released ${(0, ssLandingPorts.view.formatReleaseDate)(
                    media
                )}`
            )
        );


        if (
            Number.isFinite(
                media.rating
            ) &&
            media.rating >
                0
        ) {
            meta.appendChild(
                (0, ssLandingPorts.view.createElement)(
                    "span",
                    "",
                    `TMDB ${media.rating.toFixed(
                        1
                    )}`
                )
            );
        }
    }


    main.append(
        titleRow,
        meta
    );


    if (
        media.originalTitle &&
        media.originalTitle !==
            media.title
    ) {
        main.appendChild(
            (0, ssLandingPorts.view.createElement)(
                "div",
                "media-item-original",
                media.originalTitle
            )
        );
    }


    const providers =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-item-providers"
        );


    main.appendChild(
        providers
    );


    /*
     * Right actions.
     */

    const actions =
        (0, ssLandingPorts.view.createElement)(
            "div",
            "media-item-actions"
        );


    if (
        mode ===
        "search"
    ) {
        const bookmark =
            (0, ssLandingPorts.view.createElement)(
                "button",
                `media-item-action${
                    saved
                        ? " saved"
                        : ""
                }`
            );


        bookmark.type =
            "button";


        bookmark.dataset.toggleWatchlist =
            key;


        bookmark.title =
            saved
                ? "Remove from Watchlist"
                : "Add to Watchlist";


        bookmark.appendChild(
            (0, ssLandingPorts.view.createBookmarkIcon)()
        );


        actions.appendChild(
            bookmark
        );

    } else if (
        mode ===
        "watchlist"
    ) {
        const remove =
            (0, ssLandingPorts.view.createElement)(
                "button",
                "media-item-action remove",
                "×"
            );


        remove.type =
            "button";


        remove.dataset.removeWatchlist =
            key;


        remove.title =
            "Remove from Watchlist";


        actions.appendChild(
            remove
        );
    }


    row.append(
        refresh,
        main,
        actions
    );


    loadAvailabilityIntoRow(
        row,
        media,
        isCurrent
    );


    return row;
}


