const shellWideFocusCacheKeys = [
    'providerWindows', 'landingWindowId', 'dashboardWindowId',
    ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY, ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY,
    'leftMode', 'rightMode', 'activeProvider', 'twitchTarget',
    'streamShellLaunchSelfTest'
];
let shellWideFocusCache = Object.freeze({});

function freezeFocusCacheValue(value) {
    if (value && typeof value === "object") {
        for (const child of Object.values(value)) freezeFocusCacheValue(child);
        Object.freeze(value);
    }
    return value;
}

function readWideFocusCache() {
    return shellWideFocusCache;
}
let shellWideFocusCacheReady = false;
function readCachedRendererWindowIds(kind, name) {
    if (!shellWideFocusCacheReady) return null;
    if (kind === 'twitch') {
        const record = shellWideFocusCache[ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY];
        return ['a', 'b', 'c', 'd'].map(slot => record?.slots?.[slot]?.windowId);
    }
    if (kind === 'provider') {
        const provider = name.slice('provider:'.length);
        return [shellWideFocusCache.providerWindows?.[provider]];
    }
    return [];
}

function readCachedFocusDiagnostics() {
    const cache = shellWideFocusCache;
    const workspace = cache[ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY];
    return {
        activeProvider: cache.activeProvider,
        leftMode: cache.leftMode,
        rightMode: cache.rightMode,
        landingWindowId: cache.landingWindowId,
        dashboardWindowId: cache.dashboardWindowId,
        providerWindows: { ...cache.providerWindows },
        workspace: workspace ? {
            version: workspace.version,
            selectedSlot: workspace.selectedSlot,
            activationCount: workspace.activationCount,
            updatedAt: workspace.updatedAt,
            slots: Object.fromEntries(Object.entries(workspace.slots || {}).map(([id, slot]) => [id, {
                windowId: slot?.windowId,
                kind: slot?.kind,
                url: slot?.url,
                audioMuted: slot?.audioMuted
            }]))
        } : null,
        launchSelfTest: structuredClone(cache.streamShellLaunchSelfTest) || null
    };
}

chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    const updated = {};
    for (const key of shellWideFocusCacheKeys) {
        if (Object.hasOwn(changes, key)) {
            updated[key] = freezeFocusCacheValue(changes[key].newValue);
        }
    }
    shellWideFocusCache = Object.freeze({ ...shellWideFocusCache, ...updated });
});
void chrome.storage.local.get(shellWideFocusCacheKeys).then(initial => {
    // Preserve more recent notifications that arrived during the initial read.
    shellWideFocusCache = Object.freeze({ ...freezeFocusCacheValue(initial), ...shellWideFocusCache });
    shellWideFocusCacheReady = true;
}).catch(() => { /* Initial cache is best-effort; explicit navigation still works. */ });


let shellWideFocusVisibility = null;

function updateWideFocusVisibility(visibility) {
    if (visibility === shellWideFocusVisibility) return false;
    shellWideFocusVisibility = visibility;
    return true;
}
