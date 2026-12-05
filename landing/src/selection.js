let selectedMediaKey = null;

function isLandingMediaSelected(key) {
    return selectedMediaKey === key;
}

function syncLandingMediaSelection(media) {
    selectedMediaKey = media ? (0, ssLandingPorts.view.getMediaKey)(media) : null;
}

async function clearLandingMediaSelection(expectedKey = selectedMediaKey) {
    if (!isLandingMediaSelected(expectedKey)) return;
    selectedMediaKey = null;
    await window.StreamShellAvailability.clearSelectedMedia();
}

async function refreshLandingSelectedAvailability(media, availability) {
    const key = (0, ssLandingPorts.view.getMediaKey)(media);
    if (!isLandingMediaSelected(key)) return;
    await window.StreamShellAvailability.selectMedia(media, availability);
}

/*
 * ============================================================
 * SELECT MEDIA
 * ============================================================
 */

async function selectLandingMedia(key, media) {
    /*
     * ============================================================
     * DESELECT CURRENT MEDIA
     * ============================================================
     *
     * Clicking the currently selected title again clears the
     * selection completely.
     */

    if (isLandingMediaSelected(key)) {
        await clearLandingMediaSelection();

        (0, ssLandingPorts.view.syncMediaPanelSelection)(null);


        return;
    }


    if (
        !media
    ) {
        return;
    }


    const row =
        (0, ssLandingPorts.view.findMediaPanelRow)(key);


    let availability =
        row
            ?.__streamShellAvailability ||
        null;


    if (
        !availability ||
        availability.error
    ) {
        try {
            availability =
                await window
                    .StreamShellAvailability
                    .getAvailability(
                        media
                    );

        } catch (error) {

            console.error(
                "Selected media availability failed:",
                error
            );


            availability = {
                error:
                    (
                        error?.code ===
                            "TMDB_TOKEN_MISSING" ||
                        error?.code ===
                            "TMDB_TOKEN_INVALID"
                    )
                        ? "token"
                        : "generic"
            };
        }
    }


    selectedMediaKey = key;


    await window
        .StreamShellAvailability
        .selectMedia(
            media,
            availability
        );


    (0, ssLandingPorts.view.syncMediaPanelSelection)(key);
}


/*
 * ============================================================
 * SELECTED STATE
 * ============================================================
 */

async function loadSelectedMediaState() {
    const key = window.StreamShellAvailability.SELECTED_MEDIA_KEY;
    const stored = await chrome.storage.local.get(key);
    syncLandingMediaSelection(stored[key]);
}
