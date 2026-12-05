function killStreamShell() {
    return (0, ssBackgroundPorts.admission.runWorkspaceShutdown)(closeStreamShellResources);
}

async function closeStreamShellResources() {
    await (0, ssBackgroundPorts.audio.stopVolumeCapture)(false).catch(error => {
        console.warn("Volume capture cleanup failed:", error?.message || error);
    });

    (0, ssBackgroundPorts.providers.clearProviderCreationLocks)();
    (0, ssBackgroundPorts.landingSurface.clearLandingCreationLock)();
    (0, ssBackgroundPorts.dashboardSurface.clearDashboardCreationLock)();
    (0, ssBackgroundPorts.titlebar.stopTitlebarNative)();

    // The global skull Kill is an explicit termination request, not a provider
    // switch. Shut down an external Mangayomi process too, so it cannot stay
    // alive invisibly after all Stream Shell windows have gone away.
    // Never launch Mangayomi while shutting down; the native 'kill' action
    // refuses to target an unconfigured/unrelated EXE.
    await (0, ssBackgroundPorts.mangayomiNative.mangayomiNativeCommand)("kill").catch(error => {
        console.warn("Mangayomi remained running or native Kill was unavailable:", error?.message || error);
    });

    /* Keep the logical A-D definition but close all four physical Twitch
     * windows concurrently. */
    await (0, ssBackgroundPorts.twitch.closeTwitchWorkspaceV2Windows)(true).catch(() => {});

    const stored = await chrome.storage.local.get([
        "landingWindowId",
        "dashboardWindowId",
        ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY,
        ssBackgroundPorts.config.TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY,
        ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY
    ]);

    const providerWindows = await (0, ssBackgroundPorts.providers.takeProviderWindowsForShutdown)();

    await chrome.storage.local.remove([
        "landingWindowId",
        "dashboardWindowId",
        ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY,
        ssBackgroundPorts.config.TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY,
        ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY,
        "leftMode",
        "rightMode"
    ]);

    const splitLabWindowIds = Array.isArray(stored[ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY]?.windowIds)
        ? stored[ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY].windowIds
        : [];

    const windowIds = new Set([
        ...Object.values(providerWindows),
        stored.landingWindowId,
        stored.dashboardWindowId,
        stored[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY],
        stored[ssBackgroundPorts.config.TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY],
        ...splitLabWindowIds
    ].filter(Number.isInteger));

    /* Once shuttingDown is true all window removal listeners are inert, so there
     * is no reason to serialize independent Opera close round-trips. */
    await Promise.allSettled(
        [...windowIds].map(windowId => (0, ssBackgroundPorts.windows.safelyRemoveWindow)(windowId))
    );

    /* Stream Shell does not own Discord's lifetime. */
    await chrome.storage.session.remove(ssBackgroundPorts.config.TWITCH_RAID_GUARD_SESSION_KEY).catch(() => {});
}

