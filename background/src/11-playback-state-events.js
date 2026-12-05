async function reconcileCompactFocusedSurface(
    focusedWindowId, focusGeneration
) {
    if (
        !isCurrentCompactFocus(focusGeneration) ||
        !Number.isInteger(
            focusedWindowId
        ) ||
        focusedWindowId ===
            chrome.windows.WINDOW_ID_NONE
    ) {
        return false;
    }

    const state =
        await chrome.storage.local.get([
            "providerWindows",
            "dashboardWindowId",
            "activeProvider",
            "leftMode"
        ]);

    if (!isCurrentCompactFocus(focusGeneration)) return false;

    const providerWindows =
        state.providerWindows ||
        {};

    /*
     * Dashboard is a Compact Home surface. If Windows activates it while
     * a provider is still the intended surface, that is not a user navigation
     * request; restore the intended provider immediately instead of rewriting
     * leftMode to Dashboard.
     */
    if (
        focusedWindowId ===
            state.dashboardWindowId
    ) {
        const intendedProvider =
            (0, ssBackgroundPorts.providerTargets.getProviderTarget)(state.leftMode)
                ? state.leftMode
                : null;

        const intendedWindowId =
            intendedProvider
                ? providerWindows[
                    intendedProvider
                ]
                : null;

        if (
            intendedProvider &&
            Number.isInteger(
                intendedWindowId
            )
        ) {
            try {
                const intendedWindow =
                    await chrome.windows.get(
                        intendedWindowId
                    );
                if (!isCurrentCompactFocus(focusGeneration)) return false;

                if (
                    intendedWindow?.state !== "minimized" ||
                    (0, ssBackgroundPorts.providers.compactProviderActivationIsArmed)(intendedWindowId)
                ) {
                    await (0, ssBackgroundPorts.windows.restoreWindow)(
                        intendedWindowId,
                        ssBackgroundPorts.display.LEFT,
                        true
                    );

                    return true;
                }
            } catch {
            }
        }

        if (!isCurrentCompactFocus(focusGeneration)) return false;
        if (
            state.leftMode !==
                "dashboard"
        ) {
            await chrome.storage.local.set({
                leftMode:
                    "dashboard"
            });
        }

        return false;
    }

    const focusedProviderEntry =
        Object.entries(
            providerWindows
        )
            .find(
                ([provider, windowId]) =>
                    (0, ssBackgroundPorts.providerTargets.getProviderTarget)(provider) &&
                    windowId ===
                        focusedWindowId
            );

    if (
        !focusedProviderEntry
    ) {
        /* A normal Opera/browser window is not Stream Shell. Preserve intent. */
        return false;
    }

    const focusedProvider =
        focusedProviderEntry[0];

    (0, ssBackgroundPorts.providers.clearCompactProviderActivation)(focusedWindowId);

    if (
        state.leftMode !==
            focusedProvider ||
        state.activeProvider !==
            focusedProvider
    ) {
        await chrome.storage.local.set({
            activeProvider:
                focusedProvider,
            leftMode:
                focusedProvider
        });
    }

    return false;
}


async function reconcileProviderPlaybackWindows() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }


    const providerWindows =
        await (0, ssBackgroundPorts.providers.getProviderWindows)();

    const keysToRemove =
        [];


    for (
        const [provider, windowId]
        of Object.entries(
            providerWindows
        )
    ) {
        try {
            const window =
                await chrome.windows.get(
                    windowId
                );


            if (
                window.state ===
                    "minimized"
            ) {
                keysToRemove.push(
                    `streamShellNowPlaying_${provider}`
                );
            }

        } catch {
            keysToRemove.push(
                `streamShellNowPlaying_${provider}`
            );
        }
    }


    if (
        keysToRemove.length
    ) {
        await chrome.storage.local.remove(
            keysToRemove
        );
    }
}


/* Twitch changes tab titles frequently (unread chat counters). Those title
 * updates must NOT trigger storage reads and native HWND reclaims. */
const shellTitlebarClaimedTabs = new Map();
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (ssBackgroundPorts.admission.shuttingDown || tab?.active !== true ||
        !Number.isInteger(tab?.windowId) || changeInfo?.status !== 'complete') return;
    const windowId = tab.windowId;
    if (shellTitlebarClaimedTabs.get(windowId) === tabId) return;
    shellTitlebarClaimedTabs.set(windowId, tabId);
    // A new window/tab is a real identity change. This branch is intentionally
    // independent of hot focus/bounds listeners.
    (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(windowId)
        .then(isWorkspaceWindow => isWorkspaceWindow
            ? (0, ssBackgroundPorts.twitch.claimTwitchWorkspaceV2WindowById)(windowId)
            : (0, ssBackgroundPorts.titlebar.claimFocusedTitlebarSurface)(windowId))
        .catch(() => { shellTitlebarClaimedTabs.delete(windowId); });
});


/* v0.20.8 EMERGENCY: Focus/Bounds must never await storage/renderer/native
 * probes in Wide mode. Maintain a tiny in-memory mirror from storage events.
 * It may be temporarily stale after a cold worker wake: that's safer than
 * blocking all browser UI for 15-40 seconds on a single focus callback.
 * Explicit navigation and the native helper still perform real reconciliation. */
let shellWideFocusEventCount = 0;
let shellWideFocusLastId = null;

/* In Wide mode, restore the tiny but important functional side effects that
 * v0.20.8 removed from focus reconciliation: selected Twitch slot and provider
 * focus flags. Both are driven by browser event IDs already in memory. */
let shellWideLastSelectedSlot = null;

const shellWideObservedTabs = new Map(); // windowId -> last observed active tabId
let shellWideResourceNotifyPending = null;
let shellWideResourceNotifyInFlight = false;
let shellWideResourceLastDispatchedFocus = null;
chrome.tabs.onUpdated.addListener((tabId, _change, tab) => {
    if (tab?.active === true && Number.isInteger(tab.windowId)) {
        shellWideObservedTabs.set(tab.windowId, tabId);
    }
});
chrome.tabs.onActivated.addListener(({tabId,windowId}) => {
    if (Number.isInteger(windowId) && Number.isInteger(tabId)) {
        shellWideObservedTabs.set(windowId,tabId);
    }
});
chrome.windows.onRemoved.addListener(windowId => shellWideObservedTabs.delete(windowId));

function notifyShellWideProviderFocus(state, focusedWindowId) {
    shellWideResourceNotifyPending = {state, focusedWindowId};
    if (shellWideResourceNotifyInFlight) return;
    shellWideResourceNotifyInFlight = true;
    void (async () => {
        try {
            while (shellWideResourceNotifyPending && !ssBackgroundPorts.admission.shuttingDown) {
                const next = shellWideResourceNotifyPending;
                shellWideResourceNotifyPending = null;
                // Intermediate events may have been replaced before any tab saw them.
                const previous = shellWideResourceLastDispatchedFocus;
                shellWideResourceLastDispatchedFocus = next.focusedWindowId;
                const windows = next.state.providerWindows || {};
                const messages = [];
                for (const [provider,windowId] of Object.entries(windows)) {
                    if (windowId !== next.focusedWindowId && windowId !== previous) continue;
                    const tabId = shellWideObservedTabs.get(windowId);
                    if (!Number.isInteger(tabId)) continue;
                    messages.push(chrome.tabs.sendMessage(tabId, {
                        type:'stream-shell-resource-window-state',
                        state:{managed:true,provider,windowId,
                            focused:windowId === next.focusedWindowId,
                            shellActive:next.state.leftMode === provider,
                            activeProvider:next.state.activeProvider || null,
                            leftMode:next.state.leftMode || 'landing'}
                    }).catch(() => {}));
                }
                // Bounded: at most one provider-focus batch outstanding.
                if (messages.length) await Promise.allSettled(messages);
            }
        } finally { shellWideResourceNotifyInFlight = false; }
    })();
}

function reconcileShellWideFocusFast(focusedWindowId) {
    shellWideFocusEventCount += 1;
    shellWideFocusLastId = focusedWindowId;
    if (ssBackgroundPorts.admission.shuttingDown || !ssBackgroundPorts.focusCache.shellWideFocusCacheReady) return;
    const state = (0, ssBackgroundPorts.focusCache.readWideFocusCache)();
    const record = state[ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY];
    const managed = new Set([
        state.landingWindowId, state.dashboardWindowId, state[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY],
        ...Object.values(state.providerWindows || {}),
        ...['a','b','c','d'].map(slot => record?.slots?.[slot]?.windowId),
        record?.chat?.windowId
    ].filter(Number.isInteger));
    const visibility = managed.has(focusedWindowId) ? 'shell' :
        (focusedWindowId === chrome.windows.WINDOW_ID_NONE && state.rightMode === 'discord' ? 'discord' : 'none');
    const slot = ['a','b','c','d'].find(id => record?.slots?.[id]?.windowId === focusedWindowId);
    if (slot) {
        if (shellWideLastSelectedSlot !== slot) {
            shellWideLastSelectedSlot = slot;
            (0, ssBackgroundPorts.twitch.rememberTwitchWorkspaceV2Focus)(slot, focusedWindowId);
            (0, ssBackgroundPorts.twitch.raiseTwitchWorkspaceV2NativeCluster)(slot);
        }
    } else {
        shellWideLastSelectedSlot = null;
    }
    notifyShellWideProviderFocus(state, focusedWindowId);
    // A RIGHT Dashboard focus can bring its owned Opera Landing HWND above
    // Mangayomi on LEFT. Reassert the native app without focusing it.
    if (state.leftMode === 'mangayomi' && state.rightMode === 'dashboard' &&
        focusedWindowId === state.dashboardWindowId) {
        (0, ssBackgroundPorts.mangayomiNative.scheduleMangayomiWideReassert)();
    }
    // Only notify native when the visibility actually changes. The full
    // state sender also deduplicates identical payloads.
    if ((0, ssBackgroundPorts.focusCache.updateWideFocusVisibility)(visibility)) {
        (0, ssBackgroundPorts.titlebar.sendTitlebarState)(state.leftMode || 'landing', state.rightMode || 'dashboard',
            visibility, state.twitchTarget || 'resume');
    }
}

/* v0.20.5: Chromium may emit a cluster of focus + geometry events for a
 * single Stream Shell transition. Before this change EVERY event launched a
 * separate, unbounded async chain (provider enumeration, Discord native status,
 * titlebar claim, and a full broadcast with browser-wide window enumeration).
 * During Twitch cold start / heavy rendering these overlapped and amplified
 * browser-process contention. Keep only latest focus and distinct changed HWNDs;
 * run at most ONE reconciliation batch at a time. All purposeful navigation
 * and Twitch chat/automation remain on their original independent paths. */
const STREAM_SHELL_WINDOW_EVENT_SETTLE_MS = 110;
let shellWindowEventFocusId = null;
let shellWindowFocusGeneration = 0;

function isCurrentCompactFocus(generation) {
    return generation === shellWindowFocusGeneration &&
        !ssBackgroundPorts.admission.shuttingDown &&
        (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === 'compact';
}

const shellWindowEventBounds = new Set();
let shellWindowEventTimer = null;
let shellWindowEventRunning = false;
let shellWindowEventPendingCount = 0;
let shellUnmanagedResourceSyncPromise = null;

function scheduleShellUnmanagedResourceSync() {
    /* Focus storms must not create unbounded fire-and-forget provider messages. */
    if (ssBackgroundPorts.admission.shuttingDown || shellUnmanagedResourceSyncPromise) return;
    shellUnmanagedResourceSyncPromise = Promise.resolve()
        .then(() => (0, ssBackgroundPorts.resources.syncManagedProviderResources)())
        .catch(error => {
            (0, ssBackgroundPorts.telemetry.recordFlightEvent)({ category:'window-events',action:'resource-sync-failed',
                level:'warn',detail:{message:String(error?.message || error).slice(0,180)}
            }).catch(() => {});
        })
        .finally(() => { shellUnmanagedResourceSyncPromise = null; });
}

/* v0.20.7: Focus is NOT a reason to run the expensive authoritative
 * (0, ssBackgroundPorts.stateNotifications.broadcastState)(): it performs multiple storage reads, browser-wide window
 * enumeration, optional native foreground checks and waits for UI responses.
 * Under Opera load even a single focus notification blocked for 22.8 seconds.
 * Use the record already read for focus to notify the UI; keep one outstanding
 * response and replace pending notifications with the newest snapshot. */
let shellWindowUiNotifyRunning = false;
let shellWindowUiNotifyLatest = null;
function notifyShellWindowEventFromSnapshot(state, focusedWindowId) {
    if (ssBackgroundPorts.admission.shuttingDown || !state) return;
    const leftMode = state.leftMode || 'landing';
    const rightMode = state.rightMode || 'dashboard';
    const landingExposed = leftMode === 'landing' && (
        focusedWindowId === state.landingWindowId ||
        focusedWindowId === state.dashboardWindowId ||
        (rightMode === 'twitch' && (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2SlotByWindowId)(
            state[ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY], focusedWindowId))
    );
    shellWindowUiNotifyLatest = {
        message: {
        type: 'state-changed',
        activeProvider: state.activeProvider || 'netflix',
        leftMode, rightMode,
        twitchTarget: state.twitchTarget || 'resume',
        twitchWorkspace: (0, ssBackgroundPorts.twitch.twitchWorkspaceV2SummaryFromRecord)(state[ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY]),
        landingExposed: !!landingExposed
        }, queuedAt: Date.now()
    };
    if (shellWindowUiNotifyRunning) return;
    shellWindowUiNotifyRunning = true;
    void (async () => {
        while (shellWindowUiNotifyLatest && !ssBackgroundPorts.admission.shuttingDown) {
            const queued = shellWindowUiNotifyLatest;
            shellWindowUiNotifyLatest = null;
            // A delayed old focus reply must not overwrite an explicit provider
            // transition that happened while Opera's UI responder was stalled.
            if (Date.now() - queued.queuedAt > 1800) continue;
            try { await chrome.runtime.sendMessage(queued.message); }
            catch { /* Other pages may not yet have registered a listener. */ }
        }
    })().finally(() => { shellWindowUiNotifyRunning = false; });
}

let shellProviderPlaybackReconcileRunning = false;
function scheduleShellProviderPlaybackReconcile() {
    if (ssBackgroundPorts.admission.shuttingDown || shellProviderPlaybackReconcileRunning) return;
    shellProviderPlaybackReconcileRunning = true;
    void reconcileProviderPlaybackWindows()
        .catch(error => (0, ssBackgroundPorts.telemetry.recordFlightEvent)({category:'window-events',action:'playback-scan-failed',
            level:'warn',detail:{message:String(error?.message || error).slice(0,160)}}).catch(()=>{}))
        .finally(() => { shellProviderPlaybackReconcileRunning = false; });
}

function scheduleShellWindowEventReconcile(focusedWindowId = null, boundsWindowId = null) {
    if (ssBackgroundPorts.admission.shuttingDown) return;
    if (Number.isInteger(focusedWindowId)) {
        shellWindowFocusGeneration += 1;
        shellWindowEventFocusId = focusedWindowId;
    }
    if (Number.isInteger(boundsWindowId)) shellWindowEventBounds.add(boundsWindowId);
    shellWindowEventPendingCount += 1;
    if (shellWindowEventRunning || shellWindowEventTimer !== null) return;
    shellWindowEventTimer = setTimeout(() => {
        shellWindowEventTimer = null;
        drainShellWindowEventReconcile().catch(error => {
            (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                category: 'window-events', action: 'drain-failed', level: 'error',
                detail: { message: String(error?.message || error).slice(0, 180) }
            }).catch(() => {});
        });
    }, STREAM_SHELL_WINDOW_EVENT_SETTLE_MS);
}

async function reconcileShellFocusedWindow(focusedWindowId, focusGeneration) {
    const startedAt = Date.now();
    const state = await chrome.storage.local.get([
        'providerWindows', 'landingWindowId', 'dashboardWindowId',
        ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY, ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY,
        'leftMode', 'rightMode', 'activeProvider', 'twitchTarget'
    ]);
    if (!isCurrentCompactFocus(focusGeneration)) return false;
    const storageMs = Date.now() - startedAt;
    const workspaceRecord = state[ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY];
    const workspaceWindowIds = [
        workspaceRecord?.slots?.a?.windowId,
        workspaceRecord?.slots?.b?.windowId,
        workspaceRecord?.slots?.c?.windowId,
        workspaceRecord?.slots?.d?.windowId,
        workspaceRecord?.chat?.windowId
    ];
    const workspaceSlotId = (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2SlotByWindowId)(workspaceRecord, focusedWindowId);
    const workspaceChatFocused = workspaceRecord?.chat?.windowId === focusedWindowId;
    if (workspaceSlotId || workspaceChatFocused) {
        if (workspaceSlotId) {
            (0, ssBackgroundPorts.twitch.rememberTwitchWorkspaceV2Focus)(workspaceSlotId, focusedWindowId);
        }
        /* A normal Opera window may have set native visibility to 'none'.
         * Re-entering directly through a Twitch pane must restore it. */
        (0, ssBackgroundPorts.titlebar.sendTitlebarState)(state.leftMode || 'landing', state.rightMode || 'dashboard',
            'shell', state.twitchTarget || 'resume');
        (0, ssBackgroundPorts.twitch.raiseTwitchWorkspaceV2NativeCluster)(workspaceSlotId || workspaceRecord?.selectedSlot || 'a');
        notifyShellWindowEventFromSnapshot(state, focusedWindowId);
        scheduleShellUnmanagedResourceSync();
        return false; // A-D focus is not a global provider state transition
    }

    const managedWindowIds = new Set([
        state.landingWindowId, state.dashboardWindowId, state[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY],
        ...workspaceWindowIds, ...Object.values(state.providerWindows || {})
    ].filter(Number.isInteger));
    const isManaged = managedWindowIds.has(focusedWindowId);
    if (!isManaged) {
        /* Ordinary Opera windows and WINDOW_ID_NONE (when WuWa or another
         * desktop app has focus) are NOT Shell navigation. They previously
         * triggered full provider scans, native tab-title claims and two
         * browser-wide enumeration passes through (0, ssBackgroundPorts.stateNotifications.broadcastState)(). Avoid
         * that work, but still hide managed titlebar chrome and update the
         * provider governor's focused-state asynchronously. */
        // Cancel only generic provider claim retries. Native claim-cancel is global
        // and would also discard pending Twitch A-D HWND claims while Opera/WuWa
        // receives focus. The helper's own state message hides the chrome.
        (0, ssBackgroundPorts.titlebar.cancelTitlebarClaimRetries)(false);
        const nativeVisibility = focusedWindowId === chrome.windows.WINDOW_ID_NONE &&
            state.rightMode === 'discord' ? 'discord' : 'none';
        (0, ssBackgroundPorts.titlebar.sendTitlebarState)(
            state.leftMode || 'landing', state.rightMode || 'dashboard',
            nativeVisibility, state.twitchTarget || 'resume'
        );
        scheduleShellUnmanagedResourceSync();
        notifyShellWindowEventFromSnapshot(state, focusedWindowId);
        if (storageMs >= 500) (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
            category:'window-events',action:'focus-phase',level:'warn',
            detail:{kind:'unmanaged',storageMs,fullReconcileSkipped:true}
        }).catch(()=>{});
        return false;
    }

    const compactStarted = Date.now();
    await reconcileCompactFocusedSurface(focusedWindowId, focusGeneration);
    if (!isCurrentCompactFocus(focusGeneration)) return false;
    const compactMs = Date.now() - compactStarted;
    /* Some managed windows may have been closed while an event was queued;
     * original browser-backed operations must continue to validate identity. */
    const operationsStarted = Date.now();
    // The provider playback scan is a window-lifecycle concern. Scanning all
    // provider windows on every focus click amplifies Opera's API backlog.
    const operations = [(0, ssBackgroundPorts.titlebar.claimFocusedTitlebarSurface)(focusedWindowId)];
    if (state.rightMode === 'discord') operations.push((0, ssBackgroundPorts.discord.syncDiscordVisibilityState)());
    const results = await Promise.allSettled(operations);
    const operationsMs = Date.now() - operationsStarted;
    for (const result of results) {
        if (result.status === 'rejected') {
            (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                category: 'window-events', action: 'focus-reconcile-failed', level: 'warn',
                detail: { message: String(result.reason?.message || result.reason).slice(0, 180) }
            }).catch(() => {});
        }
    }
    if (Date.now() - startedAt >= 400) (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        category:'window-events',action:'focus-phase',
        level: Date.now()-startedAt > 2000 ? 'warn' : 'info',
        detail:{kind:'managed',storageMs,compactMs,operationsMs,
            totalMs:Date.now()-startedAt,discordQueried:state.rightMode==='discord'}
    }).catch(()=>{});
    return isCurrentCompactFocus(focusGeneration);
}

async function drainShellWindowEventReconcile() {
    if (shellWindowEventRunning || ssBackgroundPorts.admission.shuttingDown) return;
    shellWindowEventRunning = true;
    const focusedWindowId = shellWindowEventFocusId;
    const focusGeneration = shellWindowFocusGeneration;
    const boundsIds = [...shellWindowEventBounds];
    const eventCount = shellWindowEventPendingCount;
    shellWindowEventFocusId = null;
    shellWindowEventBounds.clear();
    shellWindowEventPendingCount = 0;
    const startedAt = Date.now();
    let focusMs = 0;
    let boundsMs = 0;
    let broadcastMs = 0;
    try {
        let focusNeedsBroadcast = false;
        let boundsNeedBroadcast = false;
        if (Number.isInteger(focusedWindowId)) {
            const focusStarted = Date.now();
            try {
                focusNeedsBroadcast = await reconcileShellFocusedWindow(focusedWindowId, focusGeneration);
            } catch (error) {
                focusNeedsBroadcast = isCurrentCompactFocus(focusGeneration);
                (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                    category: 'window-events', action: 'focus-failed', level: 'warn',
                    detail: { message: String(error?.message || error).slice(0, 180) }
                }).catch(() => {});
            } finally {
                focusMs = Date.now() - focusStarted;
            }
        }
        if (boundsIds.length) {
            const boundsStarted = Date.now();
            // A single snapshot replaces N storage reads for N changed windows.
            // Ignore unrelated Opera windows; moving or resizing them is not a
            // Stream Shell navigation event. Native geometry has its own loop.
            const stored = await chrome.storage.local.get([
                'providerWindows', 'landingWindowId', 'dashboardWindowId',
                ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY, ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY,
                'leftMode', 'rightMode', 'activeProvider', 'twitchTarget'
            ]);
            const managedNonTwitch = new Set([
                stored.landingWindowId, stored.dashboardWindowId,
                stored[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY],
                ...Object.values(stored.providerWindows || {})
            ].filter(Number.isInteger));
            const relevantBounds = boundsIds.some(id => managedNonTwitch.has(id));
            if (relevantBounds) {
                scheduleShellProviderPlaybackReconcile();
                if ((0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === 'compact') {
                    boundsNeedBroadcast = true;
                } else if (!Number.isInteger(focusedWindowId)) {
                    // Only the newest event snapshot is delivered; no expensive
                    // landing occlusion scan or awaited runtime delivery.
                    notifyShellWindowEventFromSnapshot(stored, null);
                }
                scheduleShellUnmanagedResourceSync();
            }
            boundsMs = Date.now() - boundsStarted;
        }
        if (!ssBackgroundPorts.admission.shuttingDown &&
            (boundsNeedBroadcast || (focusNeedsBroadcast && isCurrentCompactFocus(focusGeneration)))) {
            const broadcastStarted = Date.now();
            await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
            broadcastMs = Date.now() - broadcastStarted;
        }
    } finally {
        const durationMs = Date.now() - startedAt;
        if (eventCount >= 5 || durationMs >= 1400) {
            (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                category: 'window-events', action: 'reconciled',
                level: durationMs > 2500 ? 'warn' : 'info',
                detail: { received: eventCount, boundsWindows: boundsIds.length,
                    hadFocus: Number.isInteger(focusedWindowId), durationMs,
                    focusMs, boundsMs, broadcastMs }
            }).catch(() => {});
        }
        shellWindowEventRunning = false;
        if (!ssBackgroundPorts.admission.shuttingDown && shellWindowEventPendingCount) {
            /* Changes that arrived while the previous batch was in flight
             * are settled once more. Never accumulate one Promise per event. */
            if (shellWindowEventTimer === null) {
                shellWindowEventTimer = setTimeout(() => {
                    shellWindowEventTimer = null;
                    drainShellWindowEventReconcile().catch(error => {
                        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                            category: 'window-events', action: 'drain-failed', level: 'error',
                            detail: { message: String(error?.message || error).slice(0, 180) }
                        }).catch(() => {});
                    });
                }, STREAM_SHELL_WINDOW_EVENT_SETTLE_MS);
            }
        }
    }
}

chrome.windows.onFocusChanged.addListener(focusedWindowId => {
    if ((0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() !== 'compact') {
        // A Wide event invalidates any Compact focus work still waiting on IPC.
        shellWindowFocusGeneration += 1;
        reconcileShellWideFocusFast(focusedWindowId);
        return;
    }
    scheduleShellWindowEventReconcile(focusedWindowId, null);
});

chrome.windows.onBoundsChanged.addListener(changedWindow => {
    // Native HWND synchronization and explicit provider transitions already
    // handle Wide geometry. Don't turn Opera's resize event storm into API IPC.
    if ((0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() !== 'compact') return;
    scheduleShellWindowEventReconcile(null, changedWindow?.id);
});


chrome.windows.onRemoved.addListener(
    async removedWindowId => {
        if (
            ssBackgroundPorts.admission.shuttingDown
        ) {
            return;
        }

        (0, ssBackgroundPorts.titlebar.clearTitlebarFullscreenState)(removedWindowId);

        const stored =
            await chrome.storage.local.get([
                "landingWindowId",
                "dashboardWindowId",
                ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY,
                ssBackgroundPorts.config.TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY
            ]);

        const removedProviders = await (0, ssBackgroundPorts.providers.forgetClosedProviderWindow)(removedWindowId);
        if (removedProviders.length) {
            await chrome.storage.local.remove(
                removedProviders.map(
                    name =>
                        `streamShellNowPlaying_${name}`
                )
            );

            for (const provider of removedProviders) {
                (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                    source: "background",
                    category: "provider-window",
                    action: "closed",
                    provider,
                    detail: { windowId: removedWindowId }
                }).catch(() => {});
            }
        }

        if (
            stored.landingWindowId ===
            removedWindowId
        ) {
            await chrome.storage.local.remove(
                "landingWindowId"
            );
        }

        if (
            stored.dashboardWindowId ===
            removedWindowId
        ) {
            await chrome.storage.local.remove(
                "dashboardWindowId"
            );
        }

        if (
            stored[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY] ===
            removedWindowId
        ) {
            await chrome.storage.local.remove(
                ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY
            );
            await chrome.storage.session.remove(
                ssBackgroundPorts.config.TWITCH_RAID_GUARD_SESSION_KEY
            ).catch(() => {});


            const rightState = await chrome.storage.local.get("rightMode");
            if (rightState.rightMode === "twitch") {
                await (0, ssBackgroundPorts.dashboard.showDashboard)().catch(async () => {
                    await chrome.storage.local.set({ rightMode: "dashboard" });
                    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
                });
            }
        }

        if (
            stored[ssBackgroundPorts.config.TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY] ===
            removedWindowId
        ) {
            await chrome.storage.local.remove(
                ssBackgroundPorts.config.TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY
            ).catch(() => {});
        }

    }
);
async function readShellUiState() {
    const [state, landingExposed, displayProfile, twitchWorkspace] = await Promise.all([
        chrome.storage.local.get(["activeProvider", "leftMode", "rightMode"]),
        ssBackgroundPorts.admission.shuttingDown ? false : (0, ssBackgroundPorts.visibility.isLandingExposed)(),
        (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)(),
        (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Summary)()
    ]);
    return {
        activeProvider: state.activeProvider || "netflix",
        leftMode: state.leftMode || "landing",
        rightMode: state.rightMode || "dashboard",
        layoutProfile: displayProfile?.mode || "wide",
        displayProfileOverride: displayProfile?.override || "auto",
        displayTarget: displayProfile?.targetDisplay?.referenceTarget || null,
        twitchWorkspace,
        landingExposed
    };
}
