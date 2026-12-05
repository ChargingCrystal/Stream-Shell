function getCachedDashboardDiagnostics() {
    const cached = (0, ssBackgroundPorts.focusCache.readCachedFocusDiagnostics)();
    const { workspace, launchSelfTest: selfTest } = cached;
    const registeredProviderWindows = cached.providerWindows || {};
    const providerDiagnostics = Object.fromEntries(
        (0, ssBackgroundPorts.providerTargets.listProviderTargetIds)().map(provider => {
            const windowId = registeredProviderWindows[provider];
            const known = Number.isInteger(windowId);
            const reportEntry = selfTest?.providers?.[provider];
            // Window liveness must not be inferred from an ID: only a
            // cached test is available, not a current live probe.
            return [provider, {
                known,
                alive: known && reportEntry?.windowAlive === true ? true : null,
                windowId: known ? windowId : null,
                cached: true,
                page: null
            }];
        })
    );
    const workspaceWindows = ssBackgroundPorts.twitch.TWITCH_WORKSPACE_V2_SLOT_IDS.map(id => {
        const slot = workspace?.slots?.[id];
        const windowId = slot?.windowId;
        return {
            slot: id,
            id: Number.isInteger(windowId) ? windowId : null,
            kind: slot?.kind || 'empty',
            configuredUrl: slot?.url || null,
            configuredMuted: slot?.audioMuted !== false,
            state: Number.isInteger(windowId) ? 'registered' : null,
            twitchRuntimeStatus: Number.isInteger(windowId) ? 'not-probed' : 'not-opened',
            cached: true,
            nativeClaim: (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2ClaimSnapshot)(windowId)
        };
    });
    const providerIds = Object.values(registeredProviderWindows).filter(Number.isInteger);
    const knownShellWindows = [cached.landingWindowId, cached.dashboardWindowId, ...providerIds,
        ...workspaceWindows.map(item => item.id)].filter(Number.isInteger);
    const {runtimeCounters: titlebarCounters, ...titlebar} =
        (0, ssBackgroundPorts.titlebar.getTitlebarDiagnosticsSnapshot)();

    return {
        ok: true,
        diagnosticsMode: 'runtime-cached',
        cacheReady: ssBackgroundPorts.focusCache.shellWideFocusCacheReady,
        activeProvider: cached.activeProvider || null,
        leftMode: cached.leftMode || 'landing',
        rightMode: cached.rightMode || 'dashboard',
        // This is managed-window count, not Opera's browser-wide total.
        managedWindowsRegistered: new Set(knownShellWindows).size,
        browserWindowsTotal: null,
        providerWindowsKnown: providerIds.length,
        providerWindowsAlive: null,
        providerWindows: providerDiagnostics,
        landingWindowRegistered: Number.isInteger(cached.landingWindowId),
        dashboardWindowRegistered: Number.isInteger(cached.dashboardWindowId),
        launchSelfTest: selfTest,
        displayProfile: (0, ssBackgroundPorts.display.getCachedStreamShellDisplayProfile)(),
        twitchWorkspaceV2: {
            active: !!workspace,
            version: workspace?.version || ssBackgroundPorts.twitch.TWITCH_WORKSPACE_V2_VERSION,
            visible: cached.rightMode === 'twitch',
            covered: cached.rightMode !== 'twitch',
            selectedSlot: workspace?.selectedSlot || null,
            activationCount: workspace?.activationCount || 0,
            nativeClusterMembers: titlebar.titlebarNativeStatus?.twitchClusterMembers ?? null,
            nativeClusterMap: titlebar.titlebarNativeStatus?.twitchClusterMap || null,
            updatedAt: workspace?.updatedAt || null,
            windows: workspaceWindows
        },
        ...titlebar,
        titlebarVisibilityMode: ssBackgroundPorts.focusCache.shellWideFocusVisibility || 'unknown',
        // Absence of an IPC probe does NOT mean Discord has failed.
        discord: null,
        offscreenDocumentAlive: null,
        audio: null,
        flightRecorder: (0, ssBackgroundPorts.telemetry.readCachedFlightRecorderSnapshot)(60),
        runtimeCounters: {
            focusEvents: ssBackgroundPorts.events.shellWideFocusEventCount,
            lastFocusId: ssBackgroundPorts.events.shellWideFocusLastId,
            focusCacheReady: ssBackgroundPorts.focusCache.shellWideFocusCacheReady,
            eventQueuePending: ssBackgroundPorts.events.shellWindowEventPendingCount,
            eventQueueRunning: ssBackgroundPorts.events.shellWindowEventRunning,
            transitionActive: ssBackgroundPorts.admission.streamShellTransitionActive,
            transitionWaiters: ssBackgroundPorts.admission.streamShellTransitionWaiters,
            rendererLaunchKind: ssBackgroundPorts.admission.streamShellLastRendererLaunchKind,
            rendererLastLaunchAt: ssBackgroundPorts.admission.streamShellLastRendererLaunchFinishedAt,
            ...titlebarCounters
        }
    };
}

async function getDashboardDiagnostics(full) {
    const [
        state,
        browserWindows,
        discord,
        volumeSession,
        titlebarVisibilityMode,
        flightRecorder,
        displayProfile,
    ] = await Promise.all([
        chrome.storage.local.get([
            "activeProvider",
            "leftMode",
            "rightMode",
            "providerWindows",
            "landingWindowId",
            "dashboardWindowId",
            ssBackgroundPorts.selfTest.STREAM_SHELL_SELF_TEST_KEY
        ]),
        chrome.windows.getAll({ populate: false }),
        (0, ssBackgroundPorts.discord.getDiscordNativeStatus)(),
        (0, ssBackgroundPorts.audio.getVolumeCaptureSession)(),
        (0, ssBackgroundPorts.titlebar.getTitlebarVisibilityMode)(),
        (0, ssBackgroundPorts.telemetry.getFlightRecorderSnapshot)(full ? null : 60),
        (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)()
    ]);

    const aliveIds = new Set(browserWindows.map(window => window.id).filter(Number.isInteger));
    const providerWindows = state.providerWindows || {};
    const providerWindowIds = Object.values(providerWindows).filter(Number.isInteger);
    const activeProvider = (0, ssBackgroundPorts.providerTargets.getProviderTarget)(state.activeProvider) ? state.activeProvider
        : ((0, ssBackgroundPorts.providerTargets.getProviderTarget)(state.leftMode) ? state.leftMode : null);
    const providerDiagnostics = await collectProviderDiagnosticsForDashboard(
        providerWindows, browserWindows, { activeProvider, full }
    );
    const launchSelfTest = state[ssBackgroundPorts.selfTest.STREAM_SHELL_SELF_TEST_KEY] || null;
    const twitchSplitLab = await (0, ssBackgroundPorts.twitch.getTwitchSplitLabDiagnostics)();
    const twitchWorkspaceV2 = await (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Diagnostics)();

    let offscreenDocumentAlive = false;
    try {
        const contexts = await chrome.runtime.getContexts({
            contextTypes: ["OFFSCREEN_DOCUMENT"]
        });
        offscreenDocumentAlive = contexts.length > 0;
    } catch {
    }

    const {runtimeCounters: titlebarCounters, ...titlebar} =
        (0, ssBackgroundPorts.titlebar.getTitlebarDiagnosticsSnapshot)();

    return {
        ok: true,
        diagnosticsMode: full ? "full" : "panel",
        activeProvider: state.activeProvider || null,
        leftMode: state.leftMode || "landing",
        rightMode: state.rightMode || "dashboard",
        browserWindowsTotal: browserWindows.length,
        providerWindowsKnown: providerWindowIds.length,
        providerWindowsAlive: providerWindowIds.filter(id => aliveIds.has(id)).length,
        providerWindows: providerDiagnostics,
        launchSelfTest,
        landingWindowAlive:
            Number.isInteger(state.landingWindowId) &&
            aliveIds.has(state.landingWindowId),
        dashboardWindowAlive:
            Number.isInteger(state.dashboardWindowId) &&
            aliveIds.has(state.dashboardWindowId),
        ...titlebar,
        titlebarVisibilityMode: titlebarVisibilityMode || "unknown",
        discord,
        offscreenDocumentAlive,
        flightRecorder,
        displayProfile,
        twitchSplitLab,
        twitchWorkspaceV2,
        cacheReady: ssBackgroundPorts.focusCache.shellWideFocusCacheReady,
        runtimeCounters: {
            focusEvents: ssBackgroundPorts.events.shellWideFocusEventCount,
            lastFocusId: ssBackgroundPorts.events.shellWideFocusLastId,
            focusCacheReady: ssBackgroundPorts.focusCache.shellWideFocusCacheReady,
            eventQueuePending: ssBackgroundPorts.events.shellWindowEventPendingCount,
            eventQueueRunning: ssBackgroundPorts.events.shellWindowEventRunning,
            transitionActive: ssBackgroundPorts.admission.streamShellTransitionActive,
            transitionWaiters: ssBackgroundPorts.admission.streamShellTransitionWaiters,
            rendererLaunchKind: ssBackgroundPorts.admission.streamShellLastRendererLaunchKind,
            rendererLastLaunchAt: ssBackgroundPorts.admission.streamShellLastRendererLaunchFinishedAt,
            ...titlebarCounters
        },
        audio:
            volumeSession
                ? {
                    active: true,
                    provider: volumeSession.provider || null,
                    percent: volumeSession.percent ?? null,
                    profile: volumeSession.profile || null,
                    tabId: Number.isInteger(volumeSession.tabId) ? volumeSession.tabId : null
                }
                : {
                    active: false,
                    provider: null,
                    percent: null,
                    profile: null,
                    tabId: null
                }
    };
}


async function collectProviderDiagnosticsForDashboard(
    providerWindows,
    browserWindows,
    options = {}
) {
    const activeProvider = (0, ssBackgroundPorts.providerTargets.getProviderTarget)(options.activeProvider)
        ? options.activeProvider
        : null;
    const full = options.full === true;
    const byWindowId = new Map(
        browserWindows
            .filter(window => Number.isInteger(window.id))
            .map(window => [window.id, window])
    );
    const result = {};

    for (const provider of (0, ssBackgroundPorts.providerTargets.listProviderTargetIds)()) {
        const windowId = Number.isInteger(providerWindows?.[provider])
            ? providerWindows[provider]
            : null;
        const browserWindow = windowId !== null ? byWindowId.get(windowId) || null : null;
        const entry = {
            known: windowId !== null,
            alive: Boolean(browserWindow),
            windowState: browserWindow?.state || null,
            focused: browserWindow?.focused === true,
            bounds: browserWindow ? {
                left: browserWindow.left ?? null,
                top: browserWindow.top ?? null,
                width: browserWindow.width ?? null,
                height: browserWindow.height ?? null
            } : null,
            tab: null,
            page: null,
            liveProbe: false
        };

        if (browserWindow && windowId !== null) {
            try {
                const tabs = await chrome.tabs.query({ windowId, active: true });
                const tab = tabs[0] || null;
                if (tab) {
                    entry.tab = {
                        id: Number.isInteger(tab.id) ? tab.id : null,
                        status: tab.status || null,
                        audible: tab.audible === true,
                        muted: tab.mutedInfo?.muted === true,
                        discarded: tab.discarded === true
                    };

                    const shouldProbePage =
                        Number.isInteger(tab.id) &&
                        (full || provider === activeProvider);

                    if (shouldProbePage) {
                        entry.liveProbe = true;
                        try {
                            entry.page = await chrome.tabs.sendMessage(tab.id, {
                                type: "stream-shell-provider-diagnostics"
                            });
                        } catch {
                            entry.page = {
                                ok: false,
                                error: "Content diagnostics unavailable"
                            };
                        }
                    }
                }
            } catch {
            }
        }

        result[provider] = entry;
    }

    return result;
}

