async function showDashboard() {
    if (ssBackgroundPorts.admission.shuttingDown) return;

    const dashboardId = await (0, ssBackgroundPorts.dashboardSurface.ensureDashboardWindow)();
    if (ssBackgroundPorts.admission.shuttingDown) return;

    const displayProfile = await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)().catch(() => null);
    const compact = displayProfile?.mode === "compact";
    if (compact) await (0, ssBackgroundPorts.mangayomiNative.hideMangayomiIfActive)();

    await (0, ssBackgroundPorts.twitch.deactivateTwitchForRightSurface)({
        forceMinimize: compact
    });

    // Native Discord should be hidden only if it actually occupies the
    // right pane. Unrelated hide round-trips can reshuffle owned Opera HWNDs.
    const rightState = await chrome.storage.local.get("rightMode");
    if (rightState.rightMode === "discord") {
        await (0, ssBackgroundPorts.discordNative.hideDiscordForDashboard)();
    }

    if (ssBackgroundPorts.admission.shuttingDown) return;

    /* Publish Dashboard intent before its native focus transition. */
    await chrome.storage.local.set({
        ...(compact ? { leftMode: "dashboard" } : {}),
        rightMode: "dashboard"
    });

    if (compact) {
        /*
         * Compact uses mutually exclusive full-surface windows. Minimize every
         * provider before restoring Dashboard.
         */
        const providerWindows = await (0, ssBackgroundPorts.providers.getProviderWindows)();
        const providerEntries = Object.entries(providerWindows);

        await Promise.all(
            providerEntries.map(([providerName, windowId]) =>
                (0, ssBackgroundPorts.providers.pauseProviderWindowPlayback)(
                    windowId,
                    providerName,
                    "compact-dashboard"
                )
            )
        );

        for (const [, windowId] of providerEntries) {
            if (Number.isInteger(windowId)) {
                await (0, ssBackgroundPorts.providers.setWindowMuted)(windowId, true);
                await (0, ssBackgroundPorts.windows.parkWindowOffscreenAndMinimize)(
                    windowId,
                    ssBackgroundPorts.display.LEFT
                );
            }
        }
    }

    if (ssBackgroundPorts.admission.shuttingDown) return;

    await (0, ssBackgroundPorts.windows.restoreWindow)(
        dashboardId,
        compact ? ssBackgroundPorts.display.LEFT : ssBackgroundPorts.display.RIGHT,
        true
    );

    await (0, ssBackgroundPorts.titlebar.claimFocusedTitlebarSurface)(
        dashboardId
    );
    (0, ssBackgroundPorts.titlebar.scheduleTitlebarClaimRetries)(
        dashboardId
    );

    if (ssBackgroundPorts.admission.shuttingDown) return;

    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();

    if (!compact) {
        // Right Dashboard was explicitly selected. Repair any owner-graph
        // ordering drift after Opera completes the focus hand-off, once only.
        (0, ssBackgroundPorts.titlebar.scheduleWideRightPaneReassert)("dashboard");
        // Also maintain Mangayomi's LEFT app over its Landing owner. Passive only.
        (0, ssBackgroundPorts.mangayomiNative.scheduleMangayomiWideReassert)();
    }
}


