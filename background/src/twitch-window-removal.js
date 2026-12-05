async function reconcileClosedTwitchSplitLabWindow(windowId) {
    if (!Number.isInteger(windowId)) return;

    const record = await (0, ssBackgroundPorts.twitch.getTwitchSplitLabRecord)();
    if (!Array.isArray(record?.windowIds) || !record.windowIds.includes(windowId)) {
        return;
    }

    const remaining = record.windowIds.filter(id => id !== windowId && Number.isInteger(id));

    await (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: "background",
        category: "twitch-split-lab",
        action: "window-closed",
        provider: "twitch",
        detail: {
            windowId,
            remainingWindowIds: remaining
        }
    }).catch(() => {});

    if (remaining.length) {
        await chrome.storage.local.set({
            [ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY]: {
                ...record,
                windowIds: remaining
            }
        });
        return;
    }

    await chrome.storage.local.remove(ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY).catch(() => {});

    const state = await chrome.storage.local.get(["rightMode", ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY]);
    if (
        state.rightMode === "twitch" &&
        !Number.isInteger(state[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY])
    ) {
        await (0, ssBackgroundPorts.dashboard.showDashboard)().catch(async () => {
            await chrome.storage.local.set({ rightMode: "dashboard" });
            await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
        });
    }
}


chrome.windows.onRemoved.addListener(windowId => {
    reconcileClosedTwitchSplitLabWindow(windowId).catch(() => {});
    (0, ssBackgroundPorts.twitch.reconcileClosedTwitchWorkspaceV2Window)(windowId).catch(() => {});
});

