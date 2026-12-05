async function showLanding(
    focused = true
) {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    const displayProfile = await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)().catch(() => null);
    if (displayProfile?.mode === "compact") {
        await (0, ssBackgroundPorts.dashboard.showDashboard)();
        return;
    }

    await (0, ssBackgroundPorts.mangayomiNative.hideMangayomiIfActive)();
    await (0, ssBackgroundPorts.audio.stopVolumeCaptureForProviderChange)(
        "landing"
    );

    const landingId =
        await (0, ssBackgroundPorts.landingSurface.ensureLandingWindow)();

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    const providerWindows =
        await (0, ssBackgroundPorts.providers.getProviderWindows)();

    const providerEntries =
        Object.entries(
            providerWindows
        );

    await Promise.all(
        providerEntries.map(
            ([providerName, windowId]) =>
                (0, ssBackgroundPorts.providers.pauseProviderWindowPlayback)(
                    windowId,
                    providerName,
                    "landing"
                )
        )
    );

    for (
        const [, windowId]
        of providerEntries
    ) {
        await (0, ssBackgroundPorts.providers.setWindowMuted)(
            windowId,
            true
        );

        await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(
            windowId
        );
    }

    await chrome.storage.local.set({
        leftMode:
            "landing"
    });

    await (0, ssBackgroundPorts.windows.restoreWindow)(
        landingId,
        ssBackgroundPorts.display.LEFT,
        focused
    );

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    if (focused) {
        await (0, ssBackgroundPorts.titlebar.claimFocusedTitlebarSurface)(landingId);
        (0, ssBackgroundPorts.titlebar.scheduleTitlebarClaimRetries)(landingId);
    }

    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
}


async function reloadLeft() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    const stored =
        await chrome.storage.local.get([
            "leftMode",
            "landingWindowId",
            "providerWindows"
        ]);

    const leftMode =
        stored.leftMode ||
        "landing";

    let windowId =
        null;

    if (
        leftMode ===
        "landing"
    ) {
        windowId =
            stored.landingWindowId;
    } else {
        windowId =
            stored.providerWindows?.[
                leftMode
            ];
    }

    if (
        !Number.isInteger(
            windowId
        )
    ) {
        return;
    }

    try {
        const tabs =
            await chrome.tabs.query({
                windowId
            });

        const tab =
            tabs.find(
                current =>
                    current.active
            ) ||
            tabs[0];

        if (
            tab?.id
        ) {
            await chrome.tabs.reload(
                tab.id
            );
        }
    } catch (error) {
        console.error(
            "Left-side reload failed:",
            error
        );
    }
}


