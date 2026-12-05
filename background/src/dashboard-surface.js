async function getDashboardWindowId() {
    const stored =
        await chrome.storage.local.get(
            "dashboardWindowId"
        );

    return (
        stored.dashboardWindowId ||
        null
    );
}


let dashboardCreationLock = null;

function clearDashboardCreationLock() {
    dashboardCreationLock = null;
}

async function ensureDashboardWindow() {
    if (ssBackgroundPorts.admission.shuttingDown) {
        throw new Error("Dashboard creation cancelled.");
    }
    if (dashboardCreationLock) return dashboardCreationLock;

    const pending = _ensureDashboardWindow().finally(() => {
        if (dashboardCreationLock === pending) dashboardCreationLock = null;
    });
    dashboardCreationLock = pending;
    return pending;
}


async function _ensureDashboardWindow() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        throw new Error(
            "Dashboard creation cancelled."
        );
    }

    let windowId =
        await getDashboardWindowId();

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
                "dashboardWindowId"
            );
        }
    }

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        throw new Error(
            "Dashboard creation cancelled."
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
                ssBackgroundPorts.display.RIGHT.left,

            top:
                ssBackgroundPorts.display.RIGHT.top,

            width:
                ssBackgroundPorts.display.RIGHT.width,

            height:
                ssBackgroundPorts.display.RIGHT.height,

            url:
                ssBackgroundPorts.config.DASHBOARD_URL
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
            "Dashboard creation cancelled during shutdown."
        );
    }

    if (
        !win?.id
    ) {
        throw new Error(
            "Dashboard window could not be created."
        );
    }

    windowId =
        win.id;

    await chrome.storage.local.set({
        dashboardWindowId:
            windowId
    });

    return windowId;
}


