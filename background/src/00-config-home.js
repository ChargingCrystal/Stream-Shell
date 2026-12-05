let providerRemovalReconcile = Promise.resolve();
chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes[ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]) return;
    providerRemovalReconcile = providerRemovalReconcile.catch(() => {}).then(async () => {
        const oldRegistry = (0, ssBackgroundPorts.shared.normalizeStreamShellProviderRegistry)(changes[ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY].oldValue);
        const nextRegistry = await (0, ssBackgroundPorts.providerTargets.refreshStreamShellProviderTargets)();
        const ids = new Set(nextRegistry.providers.map(p => p.id));
        const removed = oldRegistry.providers.filter(p => p.kind === "custom" && !ids.has(p.id));
        if (!removed.length) return;
        const state = await chrome.storage.local.get(["activeProvider", "leftMode"]);
        if (removed.some(p => p.id === state.leftMode) && !ssBackgroundPorts.admission.shuttingDown) {
            // Preserve rightMode. A removed active provider should never strand a popup.
            await (0, ssBackgroundPorts.providerSelection.switchProvider)("youtube");
        }
        const windows = await (0, ssBackgroundPorts.providers.getProviderWindows)();
        for (const removedProvider of removed) {
            const windowId = windows[removedProvider.id];
            if (Number.isInteger(windowId)) {
                await (0, ssBackgroundPorts.windows.safelyRemoveWindow)(windowId);
                await (0, ssBackgroundPorts.providers.forgetProviderWindow)(removedProvider.id, windowId);
            }
        }
        await chrome.storage.local.remove(removed.map(p => `streamShellCustomWindowUrl_${p.id}`));
        const after = await chrome.storage.local.get("activeProvider");
        if (removed.some(p => p.id === after.activeProvider)) {
            await chrome.storage.local.set({ activeProvider: "youtube" });
        }
    }).catch(error => console.warn("Custom provider cleanup failed:", error));
});

async function openWorkspaceFromPopup(direct) {
    const reopening = (0, ssBackgroundPorts.admission.reopenWorkspaceAdmission)();
    if (reopening) await reopening;
    if (direct) {
        await chrome.storage.local.set({ streamShellPendingLandingPanel: "direct" });
        return openShellHome();
    }
    return openShellWarmLastProvider();
}

function openShellHome() {
    return (0, ssBackgroundPorts.admission.runStreamShellWindowTransition)("open-home", _openShellHome);
}

async function _openShellHome() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    let displayProfile = null;
    try {
        displayProfile = await (0, ssBackgroundPorts.display.refreshStreamShellDisplayProfile)(
            "shell-open"
        );
    } catch {
        /* Legacy 0,0 geometry remains available if display discovery fails. */
    }

    const compact = displayProfile?.mode === "compact";

    (0, ssBackgroundPorts.titlebar.clearTitlebarFullscreenState)();

    await (0, ssBackgroundPorts.twitch.deactivateTwitchForRightSurface)({
        forceMinimize: compact
    });

    await (0, ssBackgroundPorts.audio.stopVolumeCaptureForProviderChange)(
        compact ? "dashboard" : "landing"
    );

    let landingId = null;
    if (!compact) {
        landingId = await (0, ssBackgroundPorts.landingSurface.ensureLandingWindow)();
        if (ssBackgroundPorts.admission.shuttingDown) return;
    } else {
        /* A pre-existing Wide Landing must never leak into Compact. */
        const storedLanding = await chrome.storage.local.get("landingWindowId");
        if (Number.isInteger(storedLanding.landingWindowId)) {
            await (0, ssBackgroundPorts.windows.safelyRemoveWindow)(storedLanding.landingWindowId);
            await chrome.storage.local.remove("landingWindowId");
        }
    }

    const dashboardId = await (0, ssBackgroundPorts.dashboardSurface.ensureDashboardWindow)();
    if (ssBackgroundPorts.admission.shuttingDown) return;

    const providerWindows = await (0, ssBackgroundPorts.providers.getProviderWindows)();
    const providerEntries = Object.entries(providerWindows);

    await Promise.all(
        providerEntries.map(([providerName, windowId]) =>
            (0, ssBackgroundPorts.providers.pauseProviderWindowPlayback)(
                windowId,
                providerName,
                "shell-home"
            )
        )
    );

    for (const [providerName, windowId] of providerEntries) {
        await (0, ssBackgroundPorts.providers.setWindowMuted)(windowId, true);
        if (compact) {
            await (0, ssBackgroundPorts.windows.parkWindowOffscreenAndMinimize)(windowId, ssBackgroundPorts.display.LEFT);
        } else {
            await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(windowId);
            await (0, ssBackgroundPorts.windows.parkWindowOffscreen)(windowId, ssBackgroundPorts.display.LEFT);
        }
        await chrome.storage.local.remove(`streamShellNowPlaying_${providerName}`);
    }

    if (ssBackgroundPorts.admission.shuttingDown) return;

    /*
     * Publish the intended shell surfaces before restoring/focusing them. Native
     * claims validate this intent and never infer ownership from geometry alone.
     */
    await chrome.storage.local.set({
        leftMode: compact ? "dashboard" : "landing",
        rightMode: "dashboard",
        twitchTarget: "resume"
    });

    await (0, ssBackgroundPorts.titlebar.ensureTitlebarNative)();

    if (!compact) {
        await (0, ssBackgroundPorts.windows.restoreWindow)(landingId, ssBackgroundPorts.display.LEFT, true);
        if (ssBackgroundPorts.admission.shuttingDown) return;

        /* Wide can resolve a managed left surface by the extension-provided
         * title fingerprint + left-pane geometry even after Dashboard receives
         * focus a moment later. */
        await (0, ssBackgroundPorts.titlebar.claimFocusedTitlebarSurface)(landingId);
        (0, ssBackgroundPorts.titlebar.scheduleTitlebarClaimRetries)(landingId);

        await (0, ssBackgroundPorts.windows.restoreWindow)(dashboardId, ssBackgroundPorts.display.RIGHT, true);
        if (ssBackgroundPorts.admission.shuttingDown) return;

        await (0, ssBackgroundPorts.titlebar.claimFocusedTitlebarSurface)(dashboardId);
        (0, ssBackgroundPorts.titlebar.scheduleTitlebarClaimRetries)(dashboardId);
    } else {
        await (0, ssBackgroundPorts.windows.restoreWindow)(dashboardId, ssBackgroundPorts.display.LEFT, true);
        if (ssBackgroundPorts.admission.shuttingDown) return;

        await (0, ssBackgroundPorts.titlebar.claimFocusedTitlebarSurface)(dashboardId);
        (0, ssBackgroundPorts.titlebar.scheduleTitlebarClaimRetries)(dashboardId);
    }

    (0, ssBackgroundPorts.selfTest.runStreamShellLaunchSelfTest)(
        ssBackgroundPorts.titlebar.isTitlebarConnected
    )
        .catch(() => {});

    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
}

function openShellWarmLastProvider() {
    return (0, ssBackgroundPorts.admission.runStreamShellWindowTransition)("startup-warm", _openShellWarmLastProvider);
}

async function _openShellWarmLastProvider() {
    await (0, ssBackgroundPorts.providerTargets.refreshStreamShellProviderTargets)();
    const stored =
        await chrome.storage.local.get(
            "activeProvider"
        );

    const providerName =
        stored.activeProvider;

    /*
     * The visible shell always starts on its Home surface (Landing in Wide,
     * Dashboard in Compact). activeProvider is only a persistent hint for
     * which service should be warm in the background; leftMode remains the
     * source of truth for what is actually visible.
     */
    await _openShellHome();

    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !(0, ssBackgroundPorts.providerTargets.getProviderTarget)(providerName)
    ) {
        return;
    }

    const windowId =
        await (0, ssBackgroundPorts.providers.ensureProviderWindow)(
            providerName,
            { parked: true }
        );

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await (0, ssBackgroundPorts.providers.setWindowMuted)(
        windowId,
        true
    );

    const displayProfile = await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)().catch(() => null);
    if (displayProfile?.mode === "compact") {
        await (0, ssBackgroundPorts.windows.parkWindowOffscreenAndMinimize)(
            windowId,
            ssBackgroundPorts.display.LEFT
        );
    } else {
        await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(
            windowId
        );
    }

    await chrome.storage.local.remove(
        `streamShellNowPlaying_${providerName}`
    );

    /*
     * Reassert the visual state after the warm-up window was created. The
     * remembered provider must never make its titlebar button look selected
     * while it is parked behind the current Home surface.
     */
    await chrome.storage.local.set({
        leftMode:
            displayProfile?.mode === "compact"
                ? "dashboard"
                : "landing"
    });

    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
    // A parked warm provider still starts a Chromium renderer. Twitch opened
    // immediately after Shell launch must honor the same settling lease as a
    // deliberate provider click, even though startup-warm is not a provider:
    // command in the transition FIFO.
    await (0, ssBackgroundPorts.admission.rememberStreamShellRendererLaunch)('provider');
}



