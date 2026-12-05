async function publishShellState() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    const [
        state,
        landingExposed,
        titlebarVisibilityMode
    ] =
        await Promise.all([
            chrome.storage.local.get([
                "activeProvider",
                "leftMode",
                "rightMode",
                "twitchTarget"
            ]),
            (0, ssBackgroundPorts.visibility.isLandingExposed)(),
            (0, ssBackgroundPorts.titlebar.getTitlebarVisibilityMode)()
        ]);

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await (0, ssBackgroundPorts.audio.refreshTitlebarVolumeActive)(
        state.leftMode ||
            "landing",
        state.rightMode ||
            "dashboard"
    );

    // Broadcasts can overlap (Twitch claims, provider focus, titlebar).
    // The final native state must use the latest persisted pane selection.
    const nativeIntent = await chrome.storage.local.get(["leftMode", "rightMode", "twitchTarget"]);
    (0, ssBackgroundPorts.titlebar.sendTitlebarState)(
        nativeIntent.leftMode || "landing",
        nativeIntent.rightMode || "dashboard",
        titlebarVisibilityMode,
        nativeIntent.twitchTarget || "resume"
    );

    const twitchWorkspace =
        await (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Summary)().catch(() => ({ active: false, slots: [] }));

    try {
        await chrome.runtime.sendMessage({
            type:
                "state-changed",

            activeProvider:
                state.activeProvider ||
                "netflix",

            leftMode:
                state.leftMode ||
                "landing",

            rightMode:
                state.rightMode ||
                "dashboard",

            twitchTarget:
                state.twitchTarget ||
                "resume",

            twitchWorkspace,

            landingExposed
        });
    } catch {
    }

    (0, ssBackgroundPorts.resources.syncManagedProviderResources)()
        .catch(() => {});
}


/* v0.20.3: The A-D windows are already launched and native chrome is
 * synchronized before this runs. Use one cheap storage snapshot to update
 * Landing/Dashboard, without repeating browser-wide window enumeration or
 * awaiting UI message delivery under the global window-transition lock.
 * The full broadcastState() remains the authoritative reconciliation path. */
async function publishTwitchWorkspaceLaunchState(record) {
    if (ssBackgroundPorts.admission.shuttingDown) return;
    const startedAt = Date.now();
    const state = await chrome.storage.local.get([
        "activeProvider", "leftMode", "rightMode", "twitchTarget"
    ]);
    if (ssBackgroundPorts.admission.shuttingDown) return;
    try {
        const notification = chrome.runtime.sendMessage({
            type: "state-changed",
            activeProvider: state.activeProvider || "netflix",
            leftMode: state.leftMode || "landing",
            rightMode: state.rightMode || "dashboard",
            twitchTarget: state.twitchTarget || "resume",
            twitchWorkspace: (0, ssBackgroundPorts.twitch.twitchWorkspaceV2SummaryFromRecord)(record),
            /* The left landing pane is normally exposed only in landing mode.
             * Accurate window-occlusion checks remain in the normal broadcast. */
            landingExposed: (state.leftMode || "landing") === "landing"
        });
        if (notification && typeof notification.catch === "function") {
            notification.catch(() => {});
        }
    } catch (error) {
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
            category: "twitch-workspace-v2", action: "launch-notify-failed", level: "warn",
            detail: { error: String(error?.message || error).slice(0, 160) }
        }).catch(() => {});
    }
    const durationMs = Date.now() - startedAt;
    if (durationMs > 500) {
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
            category: "twitch-workspace-v2", action: "slow-launch-notify",
            level: "warn", detail: { durationMs }
        }).catch(() => {});
    }
}

// State producers request publication. This module owns how the UI and titlebar receive the resulting snapshot.
(0, ssBackgroundPorts.stateNotifications.bindShellStatePublisher)(publishShellState, publishTwitchWorkspaceLaunchState);
