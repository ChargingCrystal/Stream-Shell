let landingCreationLock = null;

function clearLandingCreationLock() {
    landingCreationLock = null;
}

async function ensureLandingWindow() {
    if (ssBackgroundPorts.admission.shuttingDown) {
        throw new Error("Landing creation cancelled.");
    }
    if (landingCreationLock) return landingCreationLock;

    const pending = _ensureLandingWindow().finally(() => {
        if (landingCreationLock === pending) landingCreationLock = null;
    });
    landingCreationLock = pending;
    return pending;
}


async function _ensureLandingWindow() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        throw new Error(
            "Landing creation cancelled."
        );
    }

    const stored =
        await chrome.storage.local.get(
            "landingWindowId"
        );

    let windowId =
        stored.landingWindowId;

    if (
        windowId
    ) {
        try {
            await chrome.windows.get(
                windowId
            );

            return windowId;
        } catch {
            await chrome.storage.local.remove(
                "landingWindowId"
            );
        }
    }

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        throw new Error(
            "Landing creation cancelled."
        );
    }

    const win =
        await chrome.windows.create({
            type:
                "popup",

            state:
                "normal",

            focused:
                false,

            left:
                ssBackgroundPorts.display.LEFT.left,

            top:
                ssBackgroundPorts.display.LEFT.top,

            width:
                ssBackgroundPorts.display.LEFT.width,

            height:
                ssBackgroundPorts.display.LEFT.height,

            url:
                ssBackgroundPorts.config.LANDING_URL
        });

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        if (
            win?.id
        ) {
            await (0, ssBackgroundPorts.windows.safelyRemoveWindow)(
                win.id
            );
        }

        throw new Error(
            "Landing creation cancelled during shutdown."
        );
    }

    if (
        !win?.id
    ) {
        throw new Error(
            "Landing window could not be created."
        );
    }

    windowId =
        win.id;

    await chrome.storage.local.set({
        landingWindowId:
            windowId
    });

    return windowId;
}


