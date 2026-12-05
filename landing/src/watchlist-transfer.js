/*
 * ============================================================
 * WATCHLIST EXPORT / IMPORT
 * ============================================================
 */

function getExportFileName() {
    const date =
        new Date()
            .toISOString()
            .slice(
                0,
                10
            );


    return `stream-shell-watchlist-${date}.json`;
}


async function exportWatchlist() {
    const [
        items,
        directLinks,
        continueWatching,
        externalMedia
    ] =
        await Promise.all([
            window
                .StreamShellWatchlist
                .getAll(),
            window
                .StreamShellDirectLinks
                .getAll(),
            window
                .StreamShellContinueWatching
                .getAll(),
            window.StreamShellExternalLibrary.getAll()
        ]);


    const payload = {
        format:
            "stream-shell-watchlist",

        version:
            4,

        exportedAt:
            new Date()
                .toISOString(),

        items,

        directLinks,

        externalMedia,

        continueWatching
    };


    const blob =
        new Blob(
            [
                JSON.stringify(
                    payload,
                    null,
                    2
                )
            ],
            {
                type:
                    "application/json"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const anchor =
        document.createElement(
            "a"
        );


    anchor.href =
        url;


    anchor.download =
        getExportFileName();


    anchor.style.display =
        "none";


    document.body.appendChild(
        anchor
    );


    anchor.click();


    anchor.remove();


    setTimeout(
        () => {
            URL.revokeObjectURL(
                url
            );
        },
        1000
    );
}


async function importWatchlistFile(
    file
) {
    const text =
        await file.text();


    const parsed =
        JSON.parse(
            text
        );


    const items =
        Array.isArray(
            parsed
        )
            ? parsed
            : parsed?.items;


    const directLinks =
        Array.isArray(
            parsed?.directLinks
        )
            ? parsed.directLinks
            : [];


    const externalMedia = Array.isArray(parsed?.externalMedia) ? parsed.externalMedia : [];

    const continueWatching =
        Array.isArray(
            parsed?.continueWatching
        )
            ? parsed.continueWatching
            : [];


    if (
        !Array.isArray(
            items
        ) &&
        directLinks.length ===
            0 &&
        continueWatching.length ===
            0 && externalMedia.length === 0
    ) {
        throw new Error(
            "The selected file does not contain a Stream Shell Watchlist."
        );
    }


    const emptyResult = { added: 0 };
    const watchlistItems = Array.isArray(items) ? items : [];
    const { watchlistAdded, externalAdded } = watchlistItems.length || externalMedia.length
        ? await window.StreamShellWatchlist.mergeTitles(watchlistItems, externalMedia)
        : { watchlistAdded: 0, externalAdded: 0 };
    const [linkImport, continueImport] = await Promise.allSettled([
        directLinks.length ? window.StreamShellDirectLinks.importEntries(directLinks) : emptyResult,
        continueWatching.length ? window.StreamShellContinueWatching.importEntries(continueWatching) : emptyResult
    ]);
    const addedLinks = linkImport.status === "fulfilled" ? linkImport.value.added : 0;
    const addedContinue = continueImport.status === "fulfilled" ? continueImport.value.added : 0;

    await Promise.all([
        refreshDirectLinkCache(),
        refreshContinueWatchingCache()
    ]);

    const failures = [];
    if (linkImport.status === "rejected") failures.push("Direct Links");
    if (continueImport.status === "rejected") failures.push("Continue Watching");

    const summary = `Imported ${watchlistAdded} Watchlist · ${externalAdded} External Library · ${addedLinks} ${addedLinks === 1 ? "direct link" : "direct links"} · ${addedContinue} continue`;
    await showWatchlist(failures.length
        ? `${summary}. Import failed for ${failures.join(" and ")}.`
        : summary);
}
