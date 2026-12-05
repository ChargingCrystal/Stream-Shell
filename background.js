
/* Generated internal ports. Edit tools/architecture/contracts.json, not this output. */
const ssBackgroundPorts = Object.freeze({
"shared": Object.freeze(Object.defineProperties(Object.create(null), {
"STREAM_SHELL_PROVIDER_REGISTRY_KEY": {get: () => STREAM_SHELL_PROVIDER_REGISTRY_KEY},
"STREAM_SHELL_PROVIDER_BUILTINS": {get: () => STREAM_SHELL_PROVIDER_BUILTINS},
"streamShellValidatedTitlebarColor": {get: () => streamShellValidatedTitlebarColor},
"streamShellNativeCustomIconPath": {get: () => streamShellNativeCustomIconPath},
"streamShellCustomArtworkPath": {get: () => streamShellCustomArtworkPath},
"normalizeStreamShellProviderRegistry": {get: () => normalizeStreamShellProviderRegistry},
"STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY": {get: () => STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY},
"streamShellSubscriptionEntries": {get: () => streamShellSubscriptionEntries},
"normalizeProviderResumeUrl": {get: () => normalizeProviderResumeUrl},
"getProviderMediaIdentity": {get: () => getProviderMediaIdentity},
"isProviderOwnedMediaUrl": {get: () => isProviderOwnedMediaUrl},
"getResolvableProviderIdentity": {get: () => getResolvableProviderIdentity},
"resolveProviderMediaLink": {get: () => resolveProviderMediaLink},
"normalizeYoutubeBlocklist": {get: () => normalizeYoutubeBlocklist},
"normalizeYoutubeFilterState": {get: () => normalizeYoutubeFilterState},
"streamShellVisibleProviders": {get: () => streamShellVisibleProviders},
"normalizeContinueWatchingCompletePercent": {get: () => normalizeContinueWatchingCompletePercent},
"getContinueWatchingMinimumPercent": {get: () => getContinueWatchingMinimumPercent},
"normalizeContinueWatchingEntry": {get: () => normalizeContinueWatchingEntry},
"sanitizeContinueWatchingEntries": {get: () => sanitizeContinueWatchingEntries},
"isValidContinueWatchingEntry": {get: () => isValidContinueWatchingEntry},
"isStreamShellBuiltinProvider": {get: () => isStreamShellBuiltinProvider}
})),
"providerTargets": Object.freeze(Object.defineProperties(Object.create(null), {
"getProviderTarget": {get: () => getProviderTarget},
"listProviderTargetIds": {get: () => listProviderTargetIds},
"refreshStreamShellProviderTargets": {get: () => refreshStreamShellProviderTargets}
})),
"workspace": Object.freeze(Object.defineProperties(Object.create(null), {
"openShellHome": {get: () => openShellHome},
"openShellWarmLastProvider": {get: () => openShellWarmLastProvider},
"openWorkspaceFromPopup": {get: () => openWorkspaceFromPopup}
})),
"telemetry": Object.freeze(Object.defineProperties(Object.create(null), {
"recordFlightEvent": {get: () => recordFlightEvent},
"getFlightRecorderSnapshot": {get: () => getFlightRecorderSnapshot},
"readCachedFlightRecorderSnapshot": {get: () => readCachedFlightRecorderSnapshot},
"queueStreamShellPerformanceIncident": {get: () => queueStreamShellPerformanceIncident}
})),
"display": Object.freeze(Object.defineProperties(Object.create(null), {
"refreshStreamShellDisplayProfile": {get: () => refreshStreamShellDisplayProfile},
"getStreamShellDisplayProfile": {get: () => getStreamShellDisplayProfile},
"getCachedStreamShellDisplayMode": {get: () => getCachedStreamShellDisplayMode},
"getCachedStreamShellDisplayProfile": {get: () => getCachedStreamShellDisplayProfile},
"LEFT": {get: () => LEFT},
"RIGHT": {get: () => RIGHT}
})),
"windows": Object.freeze(Object.defineProperties(Object.create(null), {
"streamShellWindowBoundsMatch": {get: () => streamShellWindowBoundsMatch},
"restoreWindow": {get: () => restoreWindow},
"getStreamShellParkingBounds": {get: () => getStreamShellParkingBounds},
"parkWindowOffscreen": {get: () => parkWindowOffscreen},
"parkWindowOffscreenAndMinimize": {get: () => parkWindowOffscreenAndMinimize},
"safelyMinimizeWindow": {get: () => safelyMinimizeWindow},
"safelyRemoveWindow": {get: () => safelyRemoveWindow}
})),
"providers": Object.freeze(Object.defineProperties(Object.create(null), {
"getProviderWindows": {get: () => getProviderWindows},
"compactProviderActivationIsArmed": {get: () => compactProviderActivationIsArmed},
"clearCompactProviderActivation": {get: () => clearCompactProviderActivation},
"ensureProviderWindow": {get: () => ensureProviderWindow},
"pauseProviderWindowPlayback": {get: () => pauseProviderWindowPlayback},
"setWindowMuted": {get: () => setWindowMuted},
"resumeProviderFromContinue": {get: () => resumeProviderFromContinue},
"clearProviderCreationLocks": {get: () => clearProviderCreationLocks},
"forgetProviderWindow": {get: () => forgetProviderWindow},
"forgetClosedProviderWindow": {get: () => forgetClosedProviderWindow},
"takeProviderWindowsForShutdown": {get: () => takeProviderWindowsForShutdown},
"switchBrowserProvider": {get: () => switchBrowserProvider}
})),
"landing": Object.freeze(Object.defineProperties(Object.create(null), {
"showLanding": {get: () => showLanding},
"reloadLeft": {get: () => reloadLeft}
})),
"dashboard": Object.freeze(Object.defineProperties(Object.create(null), {
"showDashboard": {get: () => showDashboard}
})),
"discordNative": Object.freeze(Object.defineProperties(Object.create(null), {
"sendDiscordWindowAction": {get: () => sendDiscordWindowAction},
"readNativeForegroundWindow": {get: () => readNativeForegroundWindow},
"hideDiscordForDashboard": {get: () => hideDiscordForDashboard}
})),
"discord": Object.freeze(Object.defineProperties(Object.create(null), {
"showDiscord": {get: () => showDiscord},
"getDiscordNativeStatus": {get: () => getDiscordNativeStatus},
"syncDiscordVisibilityState": {get: () => syncDiscordVisibilityState}
})),
"mangayomi": Object.freeze(Object.defineProperties(Object.create(null), {
"killMangayomiByUserRequest": {get: () => killMangayomiByUserRequest},
"showMangayomi": {get: () => showMangayomi},
"streamShellMangayomiDirectSearch": {get: () => streamShellMangayomiDirectSearch},
"streamShellMangayomiOpenSourceResult": {get: () => streamShellMangayomiOpenSourceResult}
})),
"twitch": Object.freeze(Object.defineProperties(Object.create(null), {
"isTwitchUrl": {get: () => isTwitchUrl},
"markTwitchUserInteraction": {get: () => markTwitchUserInteraction},
"isStreamShellTwitchAutomationWindow": {get: () => isStreamShellTwitchAutomationWindow},
"getTwitchSplitLabDiagnostics": {get: () => getTwitchSplitLabDiagnostics},
"deactivateTwitchForRightSurface": {get: () => deactivateTwitchForRightSurface},
"showTwitch": {get: () => showTwitch},
"armTwitchRaidGuard": {get: () => armTwitchRaidGuard},
"disarmTwitchRaidGuard": {get: () => disarmTwitchRaidGuard},
"TWITCH_WORKSPACE_V2_VERSION": {get: () => TWITCH_WORKSPACE_V2_VERSION},
"TWITCH_WORKSPACE_V2_SLOT_IDS": {get: () => TWITCH_WORKSPACE_V2_SLOT_IDS},
"rememberTwitchWorkspaceV2NativeCaption": {get: () => rememberTwitchWorkspaceV2NativeCaption},
"getTwitchWorkspaceV2Record": {get: () => getTwitchWorkspaceV2Record},
"isTwitchWorkspaceV2WindowId": {get: () => isTwitchWorkspaceV2WindowId},
"getTwitchWorkspaceV2SlotByWindowId": {get: () => getTwitchWorkspaceV2SlotByWindowId},
"resetTwitchWorkspaceV2ClaimCache": {get: () => resetTwitchWorkspaceV2ClaimCache},
"acknowledgeTwitchWorkspaceV2Claim": {get: () => acknowledgeTwitchWorkspaceV2Claim},
"invalidateTwitchWorkspaceV2Claim": {get: () => invalidateTwitchWorkspaceV2Claim},
"claimTwitchWorkspaceV2WindowById": {get: () => claimTwitchWorkspaceV2WindowById},
"scheduleTwitchWorkspaceV2Claims": {get: () => scheduleTwitchWorkspaceV2Claims},
"reconcileTwitchWorkspaceV2Claims": {get: () => reconcileTwitchWorkspaceV2Claims},
"rememberTwitchWorkspaceV2Focus": {get: () => rememberTwitchWorkspaceV2Focus},
"raiseTwitchWorkspaceV2NativeCluster": {get: () => raiseTwitchWorkspaceV2NativeCluster},
"raiseExistingTwitchWorkspaceV2": {get: () => raiseExistingTwitchWorkspaceV2},
"showTwitchWorkspaceV2": {get: () => showTwitchWorkspaceV2},
"assignTwitchWorkspaceV2Slot": {get: () => assignTwitchWorkspaceV2Slot},
"clearTwitchWorkspaceV2Slot": {get: () => clearTwitchWorkspaceV2Slot},
"setTwitchWorkspaceV2SlotMuted": {get: () => setTwitchWorkspaceV2SlotMuted},
"setTwitchWorkspaceV2SlotRaidProtection": {get: () => setTwitchWorkspaceV2SlotRaidProtection},
"reloadTwitchWorkspaceV2Slot": {get: () => reloadTwitchWorkspaceV2Slot},
"toggleTwitchWorkspaceV2PaneFullscreen": {get: () => toggleTwitchWorkspaceV2PaneFullscreen},
"getTwitchWorkspaceV2Context": {get: () => getTwitchWorkspaceV2Context},
"closeTwitchWorkspaceV2Windows": {get: () => closeTwitchWorkspaceV2Windows},
"twitchWorkspaceV2SummaryFromRecord": {get: () => twitchWorkspaceV2SummaryFromRecord},
"getTwitchWorkspaceV2Summary": {get: () => getTwitchWorkspaceV2Summary},
"getTwitchWorkspaceV2Diagnostics": {get: () => getTwitchWorkspaceV2Diagnostics},
"getTwitchWorkspaceV2ClaimSnapshot": {get: () => getTwitchWorkspaceV2ClaimSnapshot},
"loadTwitchWorkspaceV2Content": {get: () => loadTwitchWorkspaceV2Content},
"focusTwitchWorkspaceV2Slot": {get: () => focusTwitchWorkspaceV2Slot},
"getTwitchSplitLabRecord": {get: () => getTwitchSplitLabRecord},
"reconcileClosedTwitchWorkspaceV2Window": {get: () => reconcileClosedTwitchWorkspaceV2Window}
})),
"titlebar": Object.freeze(Object.defineProperties(Object.create(null), {
"syncConnectedTitlebarNative": {get: () => syncConnectedTitlebarNative},
"scheduleWideRightPaneReassert": {get: () => scheduleWideRightPaneReassert},
"ensureTitlebarNative": {get: () => ensureTitlebarNative},
"stopTitlebarNative": {get: () => stopTitlebarNative},
"getTitlebarVisibilityMode": {get: () => getTitlebarVisibilityMode},
"claimFocusedTitlebarSurface": {get: () => claimFocusedTitlebarSurface},
"cancelTitlebarClaimRetries": {get: () => cancelTitlebarClaimRetries},
"scheduleTitlebarClaimRetries": {get: () => scheduleTitlebarClaimRetries},
"sendTitlebarState": {get: () => sendTitlebarState},
"setTitlebarSettingsOpen": {get: () => setTitlebarSettingsOpen},
"clearTitlebarFullscreenState": {get: () => clearTitlebarFullscreenState},
"updateTitlebarFullscreenState": {get: () => updateTitlebarFullscreenState},
"reportStreamShellPerformanceIncident": {get: () => reportStreamShellPerformanceIncident},
"getTitlebarDiagnosticsSnapshot": {get: () => getTitlebarDiagnosticsSnapshot},
"isTitlebarConnected": {get: () => isTitlebarConnected},
"getTitlebarTwitchClusterDiagnostics": {get: () => getTitlebarTwitchClusterDiagnostics},
"getFreshTitlebarTwitchMemberIds": {get: () => getFreshTitlebarTwitchMemberIds},
"isTitlebarTwitchCommandReady": {get: () => isTitlebarTwitchCommandReady},
"postTitlebarTwitchWindowClaim": {get: () => postTitlebarTwitchWindowClaim},
"postTitlebarTwitchClusterRaise": {get: () => postTitlebarTwitchClusterRaise},
"postTitlebarTwitchPaneFullscreen": {get: () => postTitlebarTwitchPaneFullscreen},
"requestTitlebarFocus": {get: () => requestTitlebarFocus},
"bindTitlebarActionHandler": {get: () => bindTitlebarActionHandler},
"bindTitlebarTwitchLifecycle": {get: () => bindTitlebarTwitchLifecycle}
})),
"audio": Object.freeze(Object.defineProperties(Object.create(null), {
"getVolumeCaptureSession": {get: () => getVolumeCaptureSession},
"ensureVolumeOffscreenDocument": {get: () => ensureVolumeOffscreenDocument},
"suspendVolumeCaptureForFullscreen": {get: () => suspendVolumeCaptureForFullscreen},
"resumeVolumeCaptureAfterFullscreen": {get: () => resumeVolumeCaptureAfterFullscreen},
"refreshTitlebarVolumeActive": {get: () => refreshTitlebarVolumeActive},
"stopVolumeCapture": {get: () => stopVolumeCapture},
"stopVolumeCaptureForProviderChange": {get: () => stopVolumeCaptureForProviderChange},
"isTitlebarVolumeActive": {get: () => isTitlebarVolumeActive},
"resetTitlebarVolumeActive": {get: () => resetTitlebarVolumeActive}
})),
"skip": Object.freeze(Object.defineProperties(Object.create(null), {
"fetchCrunchyrollSkipEvents": {get: () => fetchCrunchyrollSkipEvents}
})),
"sleep": Object.freeze(Object.defineProperties(Object.create(null), {

})),
"shutdown": Object.freeze(Object.defineProperties(Object.create(null), {
"killStreamShell": {get: () => killStreamShell}
})),
"subscriptions": Object.freeze(Object.defineProperties(Object.create(null), {
"syncSubscriptions": {get: () => syncSubscriptions}
})),
"gateway": Object.freeze(Object.defineProperties(Object.create(null), {
"isDashboardSender": {get: () => isDashboardSender}
})),
"filters": Object.freeze(Object.defineProperties(Object.create(null), {
"YOUTUBE_BLOCKLIST_KEY": {get: () => YOUTUBE_BLOCKLIST_KEY}
})),
"shorts": Object.freeze(Object.defineProperties(Object.create(null), {

})),
"visibility": Object.freeze(Object.defineProperties(Object.create(null), {
"isLandingExposed": {get: () => isLandingExposed}
})),
"resources": Object.freeze(Object.defineProperties(Object.create(null), {
"getProviderResourceWindowState": {get: () => getProviderResourceWindowState},
"broadcastProviderResourceWindowStates": {get: () => broadcastProviderResourceWindowStates},
"syncManagedProviderResources": {get: () => syncManagedProviderResources}
})),
"events": Object.freeze(Object.defineProperties(Object.create(null), {
"shellWideFocusEventCount": {get: () => shellWideFocusEventCount},
"shellWideFocusLastId": {get: () => shellWideFocusLastId},
"shellWindowEventRunning": {get: () => shellWindowEventRunning},
"shellWindowEventPendingCount": {get: () => shellWindowEventPendingCount},
"readShellUiState": {get: () => readShellUiState}
})),
"links": Object.freeze(Object.defineProperties(Object.create(null), {
"requestDirectLinks": {get: () => requestDirectLinks},
"saveDirectLinkFromBrowser": {get: () => saveDirectLinkFromBrowser},
"openDirectLinkInBrowser": {get: () => openDirectLinkInBrowser},
"resolveSavedProviderMediaLink": {get: () => resolveSavedProviderMediaLink}
})),
"libraryStorage": Object.freeze(Object.defineProperties(Object.create(null), {
"requestLibraryStorage": {get: () => requestLibraryStorage}
})),
"selfTest": Object.freeze(Object.defineProperties(Object.create(null), {
"STREAM_SHELL_SELF_TEST_KEY": {get: () => STREAM_SHELL_SELF_TEST_KEY},
"runStreamShellLaunchSelfTest": {get: () => runStreamShellLaunchSelfTest},
"updateProviderSelfTestReport": {get: () => updateProviderSelfTestReport}
})),
"health": Object.freeze(Object.defineProperties(Object.create(null), {
"runStreamShellProviderRepair": {get: () => runStreamShellProviderRepair},
"getCachedDashboardDiagnostics": {get: () => getCachedDashboardDiagnostics},
"getDashboardDiagnostics": {get: () => getDashboardDiagnostics}
})),
"continueStore": Object.freeze(Object.defineProperties(Object.create(null), {
"writeContinueWatchingList": {get: () => writeContinueWatchingList}
})),
"config": Object.freeze(Object.defineProperties(Object.create(null), {
"SUBSCRIPTION_STORAGE_KEY": {get: () => SUBSCRIPTION_STORAGE_KEY},
"GOOGLE_PLAY_SUBSCRIPTIONS_URL": {get: () => GOOGLE_PLAY_SUBSCRIPTIONS_URL},
"PRIME_CENTRAL_URL": {get: () => PRIME_CENTRAL_URL},
"LANDING_URL": {get: () => LANDING_URL},
"DASHBOARD_URL": {get: () => DASHBOARD_URL},
"TWITCH_HOME_URL": {get: () => TWITCH_HOME_URL},
"TWITCH_DROPS_URL": {get: () => TWITCH_DROPS_URL},
"TWITCH_WINDOW_STORAGE_KEY": {get: () => TWITCH_WINDOW_STORAGE_KEY},
"TWITCH_SPLIT_LAB_STORAGE_KEY": {get: () => TWITCH_SPLIT_LAB_STORAGE_KEY},
"TWITCH_WORKSPACE_V2_STORAGE_KEY": {get: () => TWITCH_WORKSPACE_V2_STORAGE_KEY},
"TWITCH_WORKSPACE_SLOT_URL": {get: () => TWITCH_WORKSPACE_SLOT_URL},
"TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY": {get: () => TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY},
"TWITCH_RAID_GUARD_SESSION_KEY": {get: () => TWITCH_RAID_GUARD_SESSION_KEY},
"TWITCH_DROPS_MAINTENANCE_ALARM": {get: () => TWITCH_DROPS_MAINTENANCE_ALARM},
"POPUP_URL": {get: () => POPUP_URL},
"MANGAYOMI_NATIVE_HOST": {get: () => MANGAYOMI_NATIVE_HOST},
"MANGAYOMI_PATH_KEY": {get: () => MANGAYOMI_PATH_KEY},
"TITLEBAR_NATIVE_HOST": {get: () => TITLEBAR_NATIVE_HOST},
"TITLEBAR_PROTOCOL_VERSION": {get: () => TITLEBAR_PROTOCOL_VERSION},
"TITLEBAR_RECONCILE_INTERVAL_MS": {get: () => TITLEBAR_RECONCILE_INTERVAL_MS}
})),
"admission": Object.freeze(Object.defineProperties(Object.create(null), {
"shuttingDown": {get: () => shuttingDown},
"streamShellTransitionWaiters": {get: () => streamShellTransitionWaiters},
"streamShellTransitionActive": {get: () => streamShellTransitionActive},
"streamShellLastRendererLaunchKind": {get: () => streamShellLastRendererLaunchKind},
"streamShellLastRendererLaunchFinishedAt": {get: () => streamShellLastRendererLaunchFinishedAt},
"measureShellWindowStep": {get: () => measureShellWindowStep},
"runStreamShellWindowTransition": {get: () => runStreamShellWindowTransition},
"runWorkspaceShutdown": {get: () => runWorkspaceShutdown},
"markStreamShellRendererCold": {get: () => markStreamShellRendererCold},
"reopenWorkspaceAdmission": {get: () => reopenWorkspaceAdmission},
"rememberStreamShellRendererLaunch": {get: () => rememberStreamShellRendererLaunch}
})),
"focusCache": Object.freeze(Object.defineProperties(Object.create(null), {
"readCachedRendererWindowIds": {get: () => readCachedRendererWindowIds},
"readCachedFocusDiagnostics": {get: () => readCachedFocusDiagnostics},
"shellWideFocusCacheReady": {get: () => shellWideFocusCacheReady},
"readWideFocusCache": {get: () => readWideFocusCache},
"shellWideFocusVisibility": {get: () => shellWideFocusVisibility},
"updateWideFocusVisibility": {get: () => updateWideFocusVisibility}
})),
"titlebarActions": Object.freeze(Object.defineProperties(Object.create(null), {

})),
"landingSurface": Object.freeze(Object.defineProperties(Object.create(null), {
"ensureLandingWindow": {get: () => ensureLandingWindow},
"clearLandingCreationLock": {get: () => clearLandingCreationLock}
})),
"dashboardSurface": Object.freeze(Object.defineProperties(Object.create(null), {
"getDashboardWindowId": {get: () => getDashboardWindowId},
"ensureDashboardWindow": {get: () => ensureDashboardWindow},
"clearDashboardCreationLock": {get: () => clearDashboardCreationLock}
})),
"mangayomiNative": Object.freeze(Object.defineProperties(Object.create(null), {
"mangayomiNativeCommand": {get: () => mangayomiNativeCommand},
"hideMangayomiIfActive": {get: () => hideMangayomiIfActive},
"scheduleMangayomiWideReassert": {get: () => scheduleMangayomiWideReassert}
})),
"providerSelection": Object.freeze(Object.defineProperties(Object.create(null), {
"switchProvider": {get: () => switchProvider}
})),
"stateNotifications": Object.freeze(Object.defineProperties(Object.create(null), {
"broadcastState": {get: () => broadcastState},
"broadcastTwitchWorkspaceV2LaunchState": {get: () => broadcastTwitchWorkspaceV2LaunchState},
"bindShellStatePublisher": {get: () => bindShellStatePublisher}
})),
"statePublisher": Object.freeze(Object.defineProperties(Object.create(null), {

})),
"twitchSettings": Object.freeze(Object.defineProperties(Object.create(null), {
"getTwitchSetting": {get: () => getTwitchSetting}
})),
"twitchWindowRemoval": Object.freeze(Object.defineProperties(Object.create(null), {

})),
"twitchGeometry": Object.freeze(Object.defineProperties(Object.create(null), {
"getTwitchWorkspaceV2Rects": {get: () => getTwitchWorkspaceV2Rects}
})),
"titlebarTwitchLifecycle": Object.freeze(Object.defineProperties(Object.create(null), {

}))
});
/* Stream Shell provider registry v2: shared validation for Dashboard and background.
 * Custom providers are HTTPS-only basic windows, never injected adapters. */
const STREAM_SHELL_PROVIDER_REGISTRY_KEY = "streamShellProviderRegistry";
const STREAM_SHELL_PROVIDER_BUILTINS = Object.freeze([
    { id: "youtube", name: "YouTube", url: "https://www.youtube.com/" },
    { id: "youtube-music", name: "YouTube Music", url: "https://music.youtube.com/", optional: true },
    { id: "netflix", name: "Netflix", url: "https://www.netflix.com/browse" },
    { id: "prime", name: "Prime Video", url: "https://www.primevideo.com/" },
    { id: "disney", name: "Disney+", url: "https://www.disneyplus.com/" },
    { id: "crunchyroll", name: "Crunchyroll", url: "https://www.crunchyroll.com/" }
].map(provider => Object.freeze(provider)));
const STREAM_SHELL_NATIVE_APPS = Object.freeze([
    { id: "mangayomi", name: "Mangayomi", kind: "native", enabled: true,
      showOnDashboard: false, showInTitlebar: false }
].map(provider => Object.freeze(provider)));
const STREAM_SHELL_NATIVE_APP_IDS = new Set(STREAM_SHELL_NATIVE_APPS.map(p => p.id));
const STREAM_SHELL_PROVIDER_GRID_PATTERNS = Object.freeze({
    1: Object.freeze([1]),
    2: Object.freeze([2]),
    3: Object.freeze([3]),
    4: Object.freeze([1, 2, 1]),
    5: Object.freeze([1, 3, 1]),
    6: Object.freeze([2, 2, 2]),
    7: Object.freeze([2, 3, 2])
});
const STREAM_SHELL_BUILTIN_IDS = new Set(STREAM_SHELL_PROVIDER_BUILTINS.map(p => p.id));

function isStreamShellBuiltinProvider(id) {
    return STREAM_SHELL_BUILTIN_IDS.has(id);
}

function isStreamShellNativeProvider(id) {
    return STREAM_SHELL_NATIVE_APP_IDS.has(id);
}

function streamShellValidatedCustomUrl(input) {
    const raw = typeof input === "string" ? input.trim() : "";
    if (!raw || raw.length > 2048 || /[\x00-\x20\x7f]/.test(raw)) return null;
    try {
        const url = new URL(raw);
        if (url.protocol !== "https:" || !url.hostname || url.username || url.password) return null;
        return url.href;
    } catch {
        return null;
    }
}

// Local artwork paths are strictly keyed by a user-chosen slug; no arbitrary
// file paths or remote image URLs enter the extension's DOM.
function streamShellValidatedArtworkKey(input) {
    const key = typeof input === "string" ? input.trim().toLowerCase() : "";
    return /^[a-z0-9][a-z0-9_-]{0,31}$/.test(key) ? key : "";
}

// Empty means: retain the integrated icon palette. Custom fallback defaults
// to a soft neutral accent. A user override is always canonical #RRGGBB.
function streamShellValidatedTitlebarColor(input) {
    const raw = typeof input === "string" ? input.trim() : "";
    return /^#[0-9a-f]{6}$/i.test(raw) ? raw.toUpperCase() : "";
}

function streamShellNativeCustomIconPath(key) {
    const slug = streamShellValidatedArtworkKey(key);
    return slug ? `native/titlebar-icons/custom/custom_${slug}.png` : null;
}

function streamShellCustomArtworkPath(key, kind) {
    const slug = streamShellValidatedArtworkKey(key);
    if (!slug) return null;
    if (kind === "wide" || kind === "compact") return `assets/backgrounds/custom_${slug}_${kind}.png`;
    if (kind === "icon" || kind === "wordmark") return `assets/providers/custom/custom_${slug}_${kind}.svg`;
    return null;
}

function defaultStreamShellProviderRegistry() {
    const ids = STREAM_SHELL_PROVIDER_BUILTINS.map(p => p.id);
    return {
        version: 3,
        providers: [
            ...STREAM_SHELL_PROVIDER_BUILTINS.map(p => ({
                ...p, kind: "builtin", enabled: !p.optional, showOnDashboard: !p.optional,
                showInTitlebar: !p.optional
            })),
            ...STREAM_SHELL_NATIVE_APPS.map(provider => ({ ...provider }))
        ],
        dashboardOrder: [...ids, ...STREAM_SHELL_NATIVE_APP_IDS],
        titlebarOrder: [...ids, ...STREAM_SHELL_NATIVE_APP_IDS]
    };
}

// The caller supplies a normalized registry. Each surface retains its own order.
function streamShellVisibleProviders(registry, surface, sevenSeas) {
    const dashboard = surface === "dashboard";
    const byId = new Map(registry.providers.map(provider => [provider.id, provider]));
    const order = dashboard ? registry.dashboardOrder : registry.titlebarOrder;
    return order.map(id => byId.get(id)).filter(provider => provider?.enabled &&
        (dashboard ? provider.showOnDashboard : provider.showInTitlebar) &&
        (provider.id !== "mangayomi" || sevenSeas === true));
}

function streamShellDashboardGroups(providers) {
    const youtube = providers.find(p => p.id === "youtube");
    const music = providers.find(p => p.id === "youtube-music");
    return providers.filter(p => !(youtube && music && p.id === "youtube-music"))
        .map(p => p.id === "youtube" && music ? [p, music] : [p]);
}

function normalizeStreamShellProviderRegistry(value) {
    const defaults = defaultStreamShellProviderRegistry();
    if (!value || typeof value !== "object" || Array.isArray(value)) return defaults;
    const supplied = Array.isArray(value.providers) ? value.providers : [];
    const providers = STREAM_SHELL_PROVIDER_BUILTINS.map((base, index) => {
        const incoming = supplied.find(p => p && p.id === base.id);
        return {
            ...defaults.providers[index],
            enabled: incoming ? incoming.enabled !== false : defaults.providers[index].enabled,
            showOnDashboard: incoming ? incoming.showOnDashboard !== false : defaults.providers[index].showOnDashboard,
            showInTitlebar: incoming ? incoming.showInTitlebar !== false : defaults.providers[index].showInTitlebar,
            titlebarColor: streamShellValidatedTitlebarColor(incoming?.titlebarColor)
        };
    });
    for (const native of STREAM_SHELL_NATIVE_APPS) {
        const incoming = supplied.find(p => p && p.id === native.id);
        providers.push({ ...native,
            enabled: incoming?.enabled !== false,
            showOnDashboard: incoming?.showOnDashboard === true,
            showInTitlebar: incoming?.showInTitlebar === true,
            titlebarColor: streamShellValidatedTitlebarColor(incoming?.titlebarColor)
        });
    }
    const seen = new Set([...STREAM_SHELL_BUILTIN_IDS, ...STREAM_SHELL_NATIVE_APP_IDS]);
    for (const item of supplied) {
        if (!item || typeof item !== "object" || item.kind !== "custom") continue;
        const id = String(item.id || "");
        if (!/^custom-[a-z0-9]{8,40}$/.test(id) || seen.has(id)) continue;
        const url = streamShellValidatedCustomUrl(item.url);
        const name = typeof item.name === "string" ? item.name.trim().slice(0, 48) : "";
        if (!url || !name) continue;
        seen.add(id);
        providers.push({
            id, kind: "custom", name, url,
            icon: typeof item.icon === "string" ? item.icon.trim().slice(0, 8) : "",
            artKey: streamShellValidatedArtworkKey(item.artKey),
            titlebarColor: streamShellValidatedTitlebarColor(item.titlebarColor),
            enabled: item.enabled !== false,
            showOnDashboard: item.showOnDashboard === true,
            showInTitlebar: item.showInTitlebar !== false
        });
    }
    const ids = providers.map(p => p.id);
    const allowed = new Set(ids);
    const order = input => {
        const ordered = [], used = new Set();
        for (const id of Array.isArray(input) ? input : []) {
            if (typeof id === "string" && allowed.has(id) && !used.has(id)) {
                used.add(id); ordered.push(id);
            }
        }
        for (const id of ids) if (!used.has(id)) ordered.push(id);
        return ordered;
    };
    const dashboardOrder = order(value.dashboardOrder);
    const titlebarOrder = order(value.titlebarOrder);
    const pinned = providers.filter(p => p.enabled && p.showOnDashboard);
    if (!pinned.length) {
        const first = providers.find(p => p.enabled) || providers[0];
        first.enabled = true;
        first.showOnDashboard = true;
    } else if (streamShellDashboardGroups(pinned).length > 7) {
        const ordered = dashboardOrder.map(id => pinned.find(p => p.id === id)).filter(Boolean);
        const kept = new Set(streamShellDashboardGroups(ordered).slice(0, 7).flat().map(p => p.id));
        for (const provider of pinned) if (!kept.has(provider.id)) provider.showOnDashboard = false;
    }
    return { version: 3, providers, dashboardOrder, titlebarOrder };
}


// Shared by both shell surfaces; existing custom_ artwork remains first choice.
function streamShellProviderBackgroundPaths(provider, variant, registry) {
    if (!["wide", "compact"].includes(variant)) return [];
    if (STREAM_SHELL_BUILTIN_IDS.has(provider) || STREAM_SHELL_NATIVE_APP_IDS.has(provider))
        return [`assets/backgrounds/${provider}_${variant}.png`];
    const entry = registry.providers.find(p => p.id === provider && p.kind === "custom");
    if (!entry) return [];
    const key = streamShellValidatedArtworkKey(entry.artKey);
    const name = streamShellValidatedArtworkKey(entry.name);
    return [...new Set([
        key ? streamShellCustomArtworkPath(key, variant) : null,
        key ? `assets/backgrounds/${key}_${variant}.png` : null,
        name ? `assets/backgrounds/${name}_${variant}.png` : null
    ].filter(Boolean))];
}

// Extension pages share this origin-local visual preference. It does not
// change activeProvider, which also controls browser-player restoration.
function streamShellPersistentBackgroundProvider(state, registry, storage = globalThis.localStorage) {
    const known = id => STREAM_SHELL_BUILTIN_IDS.has(id) ||
        STREAM_SHELL_NATIVE_APP_IDS.has(id) ||
        registry.providers.some(p => p.id === id && p.enabled !== false);
    const key = "streamShellLastBackgroundProvider";
    const visible = known(state?.leftMode) ? state.leftMode : null;
    let previous = null;
    try { previous = storage?.getItem(key); } catch {}
    if (visible) {
        try { if (previous !== visible) storage?.setItem(key, visible); } catch {}
        return visible;
    }
    return known(previous) ? previous : (known(state?.activeProvider) ? state.activeProvider : "netflix");
}

const STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY = "streamShellSubscriptionConfig";
const STREAM_SHELL_SUBSCRIPTION_DEFAULT_URLS = Object.freeze({
    youtube: "https://www.youtube.com/paid_memberships",
    netflix: "https://www.netflix.com/account",
    prime: "https://www.amazon.de/gp/primecentral",
    disney: "https://www.disneyplus.com/account",
    crunchyroll: "https://www.crunchyroll.com/account/membership",
    discord: "https://discord.com/settings/subscriptions"
});
function streamShellSubscriptionEntries(registry, config) {
    const input = config && typeof config === "object" && !Array.isArray(config) ? config : {};
    const providers = registry.providers.filter(p => p.id !== "youtube-music");
    providers.push({id:"discord", name:"Discord", enabled:true});
    return providers.map(p => {
        const raw = input[p.id] || {};
        const supported = Object.prototype.hasOwnProperty.call(STREAM_SHELL_SUBSCRIPTION_DEFAULT_URLS, p.id);
        return {
            id:p.id, name:p.id === "youtube" ? "YouTube Premium / Music" : p.name,
            visible: typeof raw.visible === "boolean" ? raw.visible : supported,
            mode: supported && raw.mode !== "manual" ? "auto" : "manual",
            supported, url: streamShellValidatedCustomUrl(raw.url === undefined ?
                STREAM_SHELL_SUBSCRIPTION_DEFAULT_URLS[p.id] : raw.url) || "",
            plan: typeof raw.plan === "string" ? raw.plan.slice(0,80) : "",
            status: ["active","ending","inactive","unknown"].includes(raw.status) ? raw.status : "unknown",
            date: typeof raw.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.date) ? raw.date : "",
            dateKind: raw.dateKind === "ends" ? "ends" : "renews",
            icon: p.kind === "custom" ? streamShellCustomArtworkPath(p.artKey,"icon") :
                `assets/providers/icons/${p.id}.svg`
        };
    });
}

// Shared control accents: explicit provider override takes precedence.
function streamShellProviderAccentRgb(id, registry) {
    const provider = registry?.providers?.find(item => item.id === id);
    const custom = streamShellValidatedTitlebarColor(provider?.titlebarColor);
    if (custom) {
        const value = parseInt(custom.slice(1),16);
        return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`;
    }
    return ({youtube:"255, 35, 72", "youtube-music":"255, 35, 72", netflix:"229, 9, 20",
        prime:"0, 168, 225", disney:"69, 116, 255", crunchyroll:"255, 101, 0",
        mangayomi:"220, 40, 80", discord:"88, 101, 242"})[id] || "157, 177, 210";
}
/*
 * Shared provider resume URL canonicalization + stable media identity.
 * This file is concatenated into both common/shell.js and background.js.
 * Keep it dependency-free and DOM-free.
 */
function normalizeProviderResumeUrl(providerName, rawUrl) {
    try {
        const url = new URL(String(rawUrl || ""));
        url.hash = "";

        if (providerName === "youtube") {
            const videoId = url.searchParams.get("v");
            if (videoId) {
                const clean = new URL(`${url.origin}/watch`);
                clean.searchParams.set("v", videoId);

                for (const key of ["list", "index"]) {
                    const value = url.searchParams.get(key);
                    if (value) clean.searchParams.set(key, value);
                }

                return clean.toString();
            }

            for (const key of ["t", "start", "time_continue"]) {
                url.searchParams.delete(key);
            }
            return url.toString();
        }

        if (providerName === "netflix") {
            const match = url.pathname.match(/^\/watch\/([^/]+)/i);
            if (match) url.pathname = `/watch/${match[1]}`;
            url.search = "";
            return url.toString();
        }

        if (providerName === "prime") {
            const match = url.pathname.match(/^(.*?\/(?:gp\/video\/)?detail\/[^/]+)/i);
            if (match) url.pathname = match[1];
            url.search = "";
            return url.toString();
        }

        return url.toString();
    } catch {
        return String(rawUrl || "").split("#")[0];
    }
}

function getProviderMediaIdentity(providerName, rawUrl) {
    try {
        const normalized = normalizeProviderResumeUrl(providerName, rawUrl);
        const url = new URL(String(normalized || rawUrl || ""));
        const pathname = url.pathname.replace(/\/+$/, "") || "/";

        if (providerName === "youtube") {
            const videoId = url.searchParams.get("v");
            return videoId ? `youtube:${videoId}` : `youtube:${pathname}`;
        }

        if (providerName === "netflix") {
            const match = pathname.match(/^\/watch\/([^/]+)/i);
            return match ? `netflix:watch:${match[1]}` : `netflix:${url.origin}${pathname}`;
        }

        if (providerName === "prime") {
            const match = pathname.match(/\/(?:gp\/video\/)?detail\/([^/]+)/i);
            return match ? `prime:detail:${match[1]}` : `prime:${url.origin}${pathname}`;
        }

        if (providerName === "crunchyroll") {
            const match = pathname.match(/^\/watch\/([^/]+)/i);
            return match ? `crunchyroll:watch:${match[1]}` : `crunchyroll:${url.origin}${pathname}`;
        }

        return `${providerName}:${url.origin}${pathname}`;
    } catch {
        return `${providerName}:${String(rawUrl || "").split("#")[0]}`;
    }
}

/*
 * Resolve a persisted provider media identity back to a provider-owned URL.
 * This is intentionally deterministic and network-free: dedicated adapters
 * can call it with their current origin, while the service worker uses it as
 * a safe fallback when a freshly opened content script is not ready yet.
 */
function isProviderOwnedMediaUrl(providerName, rawUrl) {
    try {
        const url = new URL(String(rawUrl || ""));
        const host = url.hostname.toLowerCase();

        switch (providerName) {
            case "youtube":
                return host === "youtube.com" || host.endsWith(".youtube.com");
            case "netflix":
                return host === "netflix.com" || host.endsWith(".netflix.com");
            case "prime":
                return host === "primevideo.com" ||
                    host.endsWith(".primevideo.com") ||
                    host === "amazon.de" ||
                    host.endsWith(".amazon.de");
            case "disney":
                return host === "disneyplus.com" || host.endsWith(".disneyplus.com");
            case "crunchyroll":
                return host === "crunchyroll.com" || host.endsWith(".crunchyroll.com");
            default:
                return false;
        }
    } catch {
        return false;
    }
}

function getResolvableProviderIdentity(providerName, rawIdentity, fallbackUrl = "") {
    const identity = String(rawIdentity || "").trim();

    const fromIdentity = (() => {
        if (providerName === "youtube") {
            const match = identity.match(/^youtube:([A-Za-z0-9_-]{6,32})$/);
            if (match) return { identity, kind: "watch", mediaId: match[1] };
        }

        if (providerName === "netflix") {
            const match = identity.match(/^netflix:watch:([^:/?#]+)$/i);
            if (match) return { identity, kind: "watch", mediaId: match[1] };
        }

        if (providerName === "prime") {
            const match = identity.match(/^prime:detail:([^:/?#]+)$/i);
            if (match) return { identity, kind: "detail", mediaId: match[1] };
        }

        if (providerName === "crunchyroll") {
            const match = identity.match(/^crunchyroll:watch:([^:/?#]+)$/i);
            if (match) return { identity, kind: "watch", mediaId: match[1] };
        }

        return null;
    })();

    if (fromIdentity) return fromIdentity;

    if (!isProviderOwnedMediaUrl(providerName, fallbackUrl)) return null;

    const derived = getProviderMediaIdentity(providerName, fallbackUrl);
    if (!derived || derived === identity) return null;

    return getResolvableProviderIdentity(providerName, derived, "");
}

function resolveProviderMediaLink(
    providerName,
    rawIdentity,
    fallbackUrl = "",
    preferredOrigin = ""
) {
    const fallback = isProviderOwnedMediaUrl(providerName, fallbackUrl)
        ? normalizeProviderResumeUrl(providerName, fallbackUrl)
        : "";

    const resolvable = getResolvableProviderIdentity(
        providerName,
        rawIdentity,
        fallback
    );

    let url = "";
    let strategy = "canonical-fallback";

    if (resolvable?.mediaId) {
        const mediaId = encodeURIComponent(resolvable.mediaId);

        if (providerName === "youtube") {
            const target = new URL("https://www.youtube.com/watch");
            target.searchParams.set("v", resolvable.mediaId);

            try {
                const old = new URL(fallback);
                if (
                    isProviderOwnedMediaUrl("youtube", old.toString()) &&
                    old.searchParams.get("v") === resolvable.mediaId
                ) {
                    for (const key of ["list", "index"]) {
                        const value = old.searchParams.get(key);
                        if (value) target.searchParams.set(key, value);
                    }
                }
            } catch {
            }

            url = target.toString();
            strategy = "youtube-watch-id";
        }

        if (providerName === "netflix") {
            url = `https://www.netflix.com/watch/${mediaId}`;
            strategy = "netflix-watch-id";
        }

        if (providerName === "prime") {
            let origin = "https://www.primevideo.com";

            try {
                const candidate = new URL(String(preferredOrigin || ""));
                if (isProviderOwnedMediaUrl("prime", candidate.toString())) {
                    origin = candidate.origin;
                }
            } catch {
            }

            const host = new URL(origin).hostname.toLowerCase();
            url = host === "amazon.de" || host.endsWith(".amazon.de")
                ? `${origin}/gp/video/detail/${mediaId}`
                : `${origin}/detail/${mediaId}`;
            strategy = "prime-detail-id";
        }

        if (providerName === "crunchyroll") {
            url = `https://www.crunchyroll.com/watch/${mediaId}`;
            strategy = "crunchyroll-watch-id";
        }
    }

    if (!url && fallback) {
        url = fallback;
    }

    if (!url || !isProviderOwnedMediaUrl(providerName, url)) {
        return null;
    }

    const identity = getProviderMediaIdentity(providerName, url);

    return {
        provider: providerName,
        identity,
        url: normalizeProviderResumeUrl(providerName, url),
        strategy,
        reconstructed: Boolean(
            resolvable &&
            strategy !== "canonical-fallback"
        )
    };
}

/* Shared progress bounds for provider writes and the Continue Watching view. */
function normalizeContinueWatchingCompletePercent(value, fallback = 95) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return fallback;
    return Math.max(1, Math.min(100, Math.round(numeric)));
}

function getContinueWatchingMinimumPercent(value, completePercent) {
    const minimum = Number.isFinite(value) ? value : 5;
    return Math.max(0, Math.min(completePercent - 1, minimum));
}

const CONTINUE_WATCHING_LIST_LIMIT = 50;
const CONTINUE_WATCHING_PROVIDERS = new Set(["youtube", "netflix", "prime", "disney", "crunchyroll"]);

function normalizeContinueWatchingEntry(item) {
    const provider = String(item?.provider || "").trim();
    const title = String(item?.title || "").trim();
    const url = String(item?.url || "").trim();
    const currentTime = Number(item?.currentTime);
    const duration = Number(item?.duration);
    const storedProgress = Number(item?.progressPercent);
    const progressPercent = Number.isFinite(duration) && duration > 0 && Number.isFinite(currentTime)
        ? Math.max(0, Math.min(100, currentTime / duration * 100))
        : (Number.isFinite(storedProgress) ? Math.max(0, Math.min(100, storedProgress)) : null);

    return {
        id: String(item?.id || `${provider}:${url}`).trim(),
        provider,
        title,
        image: String(item?.image || "").trim(),
        url,
        currentTime: Number.isFinite(currentTime) ? Math.max(0, currentTime) : 0,
        duration: Number.isFinite(duration) && duration > 0 ? duration : null,
        progressPercent,
        updatedAt: Number(item?.updatedAt) || Date.now()
    };
}

function isValidContinueWatchingEntry(item) {
    return Boolean(
        item &&
        CONTINUE_WATCHING_PROVIDERS.has(String(item.provider || "")) &&
        String(item.id || "").trim() &&
        String(item.title || "").trim() &&
        /^https?:\/\//i.test(String(item.url || "")) &&
        Number(item.currentTime) >= 1 &&
        Number(item.duration) > 0
    );
}

function sanitizeContinueWatchingEntries(rawItems, threshold) {
    const result = [];
    const seen = new Set();

    for (const raw of Array.isArray(rawItems) ? rawItems : []) {
        const item = normalizeContinueWatchingEntry(raw);
        if (!isValidContinueWatchingEntry(item) || Number(item.progressPercent) >= threshold || seen.has(item.id)) continue;
        seen.add(item.id);
        result.push(item);
    }

    return result
        .sort((left, right) => right.updatedAt - left.updatedAt)
        .slice(0, CONTINUE_WATCHING_LIST_LIMIT);
}
/* Shared import validation. No channel list is bundled with Stream Shell. */
function normalizeYoutubeBlocklist(data) {
    if (!data || typeof data !== 'object' || !Array.isArray(data.channels)) throw new Error('Expected a JSON object with a channels array.');
    if (data.platform && data.platform !== 'youtube') throw new Error('This list is not for YouTube.');
    if (data.channels.length > 20000) throw new Error('Maximum 20,000 channels per list.');
    const channels = new Map();
    for (const entry of data.channels) {
        if (!entry || !/^UC[\w-]{22}$/.test(entry.channelId || '')) throw new Error('Every channel needs a valid YouTube channelId.');
        const handle = typeof entry.handle === 'string' && /^@[^\s/?#]+$/.test(entry.handle) ? entry.handle : '';
        channels.set(entry.channelId, {channelId: entry.channelId, handle, name: String(entry.name || '').slice(0, 200)});
    }
    return {schemaVersion: 1, platform: 'youtube', title: String(data.title || 'YouTube blocklist').slice(0, 200), channels: [...channels.values()]};
}

function normalizeYoutubeFilterState(stored) {
    const lists = Array.isArray(stored?.lists) ? stored.lists :
        stored?.list?.channels?.length ? [{id:'legacy', enabled:true, mode:'blur', text:'on blocklist', list:stored.list}] : [];
    const normalized = lists.map(entry => ({id:String(entry.id),enabled:entry.enabled !== false,
        mode:entry.mode === 'remove' ? 'remove' : 'blur',text:typeof entry.text === 'string' ? entry.text.slice(0,200) : 'on blocklist',list:entry.list}));
    const channels = new Map();
    for (const entry of normalized) if (entry.enabled) for (const channel of entry.list.channels) channels.set(channel.channelId,channel);
    return {enabled:stored?.enabled === true,members:{
        mode:stored?.members?.mode === 'mark' ? 'blur' : ['blur','remove'].includes(stored?.members?.mode) ? stored.members.mode : 'off',
        text:typeof stored?.members?.text === 'string' && stored.members.text.trim() ? stored.members.text.trim().slice(0,80) : 'Members only'
    },lists:normalized,list:{channels:[...channels.values()]}};
}

// Restrict membership detection to video cards and their own metadata badges.
const YOUTUBE_MEMBER_CARDS = 'ytd-rich-item-renderer,ytd-rich-grid-media,ytd-video-renderer,ytd-compact-video-renderer,ytd-grid-video-renderer,ytd-playlist-video-renderer,yt-lockup-view-model,ytd-reel-item-renderer,ytm-shorts-lockup-view-model,ytm-shorts-lockup-view-model-v2,ytd-shorts-lockup-view-model,yt-shorts-lockup-view-model,.shortsLockupViewModelHost';
function youtubeMemberCardOwner(element) {
    const card = element.closest(YOUTUBE_MEMBER_CARDS);
    return card?.closest('ytd-rich-item-renderer') || card;
}
function youtubeIsMembersOnlyCard(card) {
    if (!card.matches(YOUTUBE_MEMBER_CARDS) || youtubeMemberCardOwner(card) !== card) return false;
    const structural = '.badge-style-type-members-only,.yt-badge-shape--membership,.ytBadgeShapeMembership';
    const badges = card.querySelectorAll(structural + ',ytd-badge-supported-renderer,yt-badge-view-model,yt-badge-shape,.yt-badge-shape__text,.badge-shape-wiz__text');
    for (const badge of badges) {
        if (youtubeMemberCardOwner(badge) !== card) continue;
        if (badge.closest('ytd-comment-renderer,ytd-comment-view-model,yt-live-chat-author-badge-renderer')) continue;
        if (badge.matches(structural)) return true;
        for (const text of [badge.getAttribute('aria-label'),badge.getAttribute('title'),badge.textContent]) {
            if (/^(?:members[ -]only|members[ -]first|nur für mitglieder|exklusiv für mitglieder|zuerst für mitglieder)$/i.test((text || '').replace(/\s+/g,' ').trim())) return true;
        }
    }
    return false;
}

function youtubeResolveContentRule(channelRule, memberRule) {
    if (channelRule?.mode === 'remove') return channelRule;
    if (memberRule?.mode === 'remove') return memberRule;
    return channelRule || memberRule;
}
// Preserve the historical target order used by diagnostics and audio.
const providerTargets = new Map([
    ["youtube-music", Object.freeze({ label: "YouTube Music", url: "https://music.youtube.com/" })],
    ["youtube", Object.freeze({ label: "YouTube", url: "https://www.youtube.com/" })],
    ["netflix", Object.freeze({ label: "Netflix", url: "https://www.netflix.com/browse" })],
    ["prime", Object.freeze({ label: "Prime Video", url: "https://www.primevideo.com/" })],
    ["disney", Object.freeze({ label: "Disney+", url: "https://www.disneyplus.com/" })],
    ["crunchyroll", Object.freeze({ label: "Crunchyroll", url: "https://www.crunchyroll.com/" })]
]);

// Custom providers are basic HTTPS targets; they never register content scripts.
async function refreshStreamShellProviderTargets() {
    const stored = await chrome.storage.local.get(ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY);
    const registry = (0, ssBackgroundPorts.shared.normalizeStreamShellProviderRegistry)(stored[ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]);
    const valid = new Set(registry.providers.filter(item => item.enabled).map(item => item.id));
    for (const id of providerTargets.keys()) {
        if (!ssBackgroundPorts.shared.isStreamShellBuiltinProvider(id) && !valid.has(id)) providerTargets.delete(id);
    }
    for (const provider of registry.providers) {
        if (provider.kind === "custom" && provider.enabled) {
            providerTargets.set(provider.id, Object.freeze({ label: provider.name, url: provider.url, kind: "custom" }));
        }
    }
    return registry;
}

function getProviderTarget(id) {
    return providerTargets.get(id);
}

function listProviderTargetIds() {
    return [...providerTargets.keys()];
}
const SUBSCRIPTION_STORAGE_KEY =
    "streamShellSubscriptions";


const GOOGLE_PLAY_SUBSCRIPTIONS_URL =
    "https://play.google.com/store/account/subscriptions";


const PRIME_CENTRAL_URL =
    "https://www.amazon.de/gp/primecentral";


const LANDING_URL =
    chrome.runtime.getURL(
        "landing/landing.html"
    );


const DASHBOARD_URL =
    chrome.runtime.getURL(
        "dashboard/dashboard.html"
    );


const TWITCH_HOME_URL =
    "https://www.twitch.tv/";

const TWITCH_DROPS_URL =
    "https://www.twitch.tv/drops/inventory";

const TWITCH_WINDOW_STORAGE_KEY =
    "twitchWindowId";

const TWITCH_SPLIT_LAB_STORAGE_KEY =
    "streamShellTwitchSplitLab";

const TWITCH_WORKSPACE_V2_STORAGE_KEY =
    "streamShellTwitchWorkspaceV2";

const TWITCH_WORKSPACE_SLOT_URL =
    chrome.runtime.getURL("twitch-workspace/slot.html");

const TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY =
    "twitchDropsWorkerWindowId";

const TWITCH_RAID_GUARD_SESSION_KEY =
    "streamShellTwitchRaidGuard";

const TWITCH_DROPS_MAINTENANCE_ALARM =
    "streamShellTwitchDropsMaintenance";


const POPUP_URL =
    chrome.runtime.getURL(
        "popup/popup.html"
    );


const MANGAYOMI_NATIVE_HOST = "com.streamshell.mangayomi";
const MANGAYOMI_PATH_KEY = "streamShellMangayomiExecutable";
const TITLEBAR_NATIVE_HOST =
    "com.streamshell.titlebar";

const TITLEBAR_PROTOCOL_VERSION =
    9;

const TITLEBAR_RECONCILE_INTERVAL_MS =
    2500;


let shuttingDown = false;

let workspaceShutdownTask = null;

function runWorkspaceShutdown(cleanup) {
    if (workspaceShutdownTask) return workspaceShutdownTask;
    if (shuttingDown) return Promise.resolve();

    // Block new and queued transitions immediately. Wait for any transition
    // already in progress before collecting and removing its windows.
    shuttingDown = true;
    workspaceShutdownTask = streamShellTransitionTail.then(cleanup).finally(() => {
        workspaceShutdownTask = null;
    });
    return workspaceShutdownTask;
}

/*
 * Opera window creation/focus is expensive at startup, especially when a left
 * provider is activated while the four Twitch surfaces are coming online.
 * Only explicit shell-wide transitions share this bounded FIFO. Playback,
 * Twitch chat, MoS autojoin, and provider polling NEVER wait on it.
 */
const STREAM_SHELL_TRANSITION_MAX_WAITERS = 2;
let streamShellTransitionTail = Promise.resolve();
let streamShellTransitionWaiters = 0;
let streamShellTransitionActive = null;

/*
 * v0.20.9 – Renderer-startup admission control.
 * The FIFO only serializes extension calls; chrome.windows.create() returns
 * while the new YouTube/Twitch renderer is still loading. On Opera GX,
 * starting a different high-cost surface immediately afterwards can saturate
 * the browser process (including unrelated Opera windows). A ~5 second gap
 * between launches was independently reproducible as the stable path.
 *
 * This lease is held only for a CROSS-SURFACE handoff, and the wait itself
 * occurs inside the existing bounded FIFO. Background chat, MoS autojoin,
 * video playback, and all renderer timers never participate in this queue.
 */
const STREAM_SHELL_RENDERER_HANDOFF_GRACE_MS = 5500;
const STREAM_SHELL_RENDERER_HANDOFF_WARM_MS = 3000;
const STREAM_SHELL_RENDERER_WARM_AFTER_MS = 30000;
let streamShellRendererColdUntil = Date.now() + STREAM_SHELL_RENDERER_WARM_AFTER_MS;
let streamShellTransitionVisualSerial = 0;

function markStreamShellRendererCold() {
    streamShellRendererColdUntil = Date.now() + STREAM_SHELL_RENDERER_WARM_AFTER_MS;
}

// UI-only notification; never await renderer acknowledgements while starting windows.
function notifyStreamShellTransitionVisual(event) {
    if (shuttingDown) return;
    try {
        const sent = chrome.runtime.sendMessage({...event, type:'stream-shell-transition-visual'});
        if (sent?.catch) sent.catch(() => {});
    } catch { /* Dashboard may not be ready yet. */ }
}

function isStreamShellRendererCold(kind, name) {
    const ids = (0, ssBackgroundPorts.focusCache.readCachedRendererWindowIds)(kind, name);
    return ids === null || !ids.every(Number.isInteger);
}

/* Verify Chromium still owns the cached windows before choosing the warm delay. */
async function isStreamShellRendererColdVerified(kind, name) {
    const windowIds = (0, ssBackgroundPorts.focusCache.readCachedRendererWindowIds)(kind, name);
    if (windowIds === null || !windowIds.every(Number.isInteger)) return true;
    if (!windowIds.length || !chrome.windows?.get) return false;
    const live = await Promise.all(windowIds.map(async windowId => {
        try { return Number.isInteger((await chrome.windows.get(windowId))?.id); }
        catch { return false; }
    }));
    return !live.every(Boolean);
}

let streamShellLastRendererLaunchKind = null;
let streamShellLastRendererLaunchFinishedAt = 0;
let streamShellRendererLeaseSource = 'memory';
const STREAM_SHELL_RENDERER_LEASE_KEY = 'streamShellRendererHandoffLease';

/* A Chromium MV3 service worker may be evicted/restarted while the browser
 * renderer it just launched is still busy. The window-transition FIFO and its
 * last-launch timestamp are worker-local; keeping the short handoff lease in
 * session storage lets the next worker honor provider -> Twitch (and reverse).
 * This is a timestamp, never a durable task or an extra renderer timer. */
async function hydrateStreamShellRendererHandoffLease() {
    if (streamShellLastRendererLaunchKind) return;
    try {
        const stored = (await chrome.storage.session?.get(STREAM_SHELL_RENDERER_LEASE_KEY))
            ?.[STREAM_SHELL_RENDERER_LEASE_KEY];
        const at = Number(stored?.at);
        const age = Date.now() - at;
        if (!['provider', 'twitch'].includes(stored?.kind) ||
            !Number.isFinite(at) || at <= 0 || age < 0 ||
            age > STREAM_SHELL_RENDERER_WARM_AFTER_MS) return;
        streamShellLastRendererLaunchKind = stored.kind;
        streamShellLastRendererLaunchFinishedAt = at;
        streamShellRendererLeaseSource = 'session';
    } catch { /* Session storage can be unavailable in an old test host. */ }
}

async function rememberStreamShellRendererLaunch(kind) {
    const at = Date.now();
    streamShellLastRendererLaunchKind = kind;
    streamShellLastRendererLaunchFinishedAt = at;
    streamShellRendererLeaseSource = 'memory';
    try {
        await chrome.storage.session?.set({
            [STREAM_SHELL_RENDERER_LEASE_KEY]: { kind, at }
        });
    } catch { /* Retain the same-worker protection if storage fails. */ }
}

function streamShellRendererLaunchKind(name) {
    if (name.startsWith('provider:')) return 'provider';
    if (name.startsWith('twitch:')) return 'twitch';
    return null;
}

async function waitForStreamShellRendererHandoff(name, verifiedCold = null) {
    const kind = streamShellRendererLaunchKind(name);
    if (!kind || !streamShellLastRendererLaunchKind ||
        streamShellLastRendererLaunchKind === kind) return 0;
    const cold = Date.now() < streamShellRendererColdUntil ||
        (verifiedCold === null
            ? await isStreamShellRendererColdVerified(kind, name)
            : verifiedCold);
    const graceMs = cold
        ? STREAM_SHELL_RENDERER_HANDOFF_GRACE_MS
        : STREAM_SHELL_RENDERER_HANDOFF_WARM_MS;
    const remaining = graceMs - (Date.now() - streamShellLastRendererLaunchFinishedAt);
    if (remaining <= 0) return 0;
    await new Promise(resolve => setTimeout(resolve, remaining));
    (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        category: 'window-transition', action: 'renderer-handoff-staggered',
        detail: { from: streamShellLastRendererLaunchKind, to: kind,
            delayMs: remaining, graceMs, cold,
            leaseSource: streamShellRendererLeaseSource }
    }).catch(() => {});
    return remaining;
}

/* Diagnostics only: timestamp expensive steps without changing their order. */
async function measureShellWindowStep(name, task) {
    const startedAt = Date.now();
    try {
        return await task();
    } finally {
        const durationMs = Date.now() - startedAt;
        if (durationMs >= 350) {
            (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                category: "window-transition", action: "step-timing",
                level: durationMs > 1500 ? "warn" : "info",
                detail: { name, durationMs }
            }).catch(() => {});
        }
    }
}

function runStreamShellWindowTransition(name, operation) {
    if (shuttingDown) return Promise.reject(new Error("Stream Shell is shutting down."));
    if (streamShellTransitionWaiters >= STREAM_SHELL_TRANSITION_MAX_WAITERS) {
        return Promise.reject(new Error("Stream Shell is busy switching windows; try again shortly."));
    }
    const queuedAt = Date.now();
    streamShellTransitionWaiters += 1;
    const execute = async () => {
        streamShellTransitionWaiters -= 1;
        if (shuttingDown) throw new Error("Stream Shell is shutting down.");
        const startedAt = Date.now();
        streamShellTransitionActive = name;
        const kind = streamShellRendererLaunchKind(name);
        const visualId = ++streamShellTransitionVisualSerial;
        let showTwitchLoading = false;
        try {
            // Read any outstanding lease before deciding that a freshly
            // restarted worker can launch Twitch without a provider cooldown.
            if (kind) await hydrateStreamShellRendererHandoffLease();
            // Verify Twitch windows on first admission, or the target provider
            // during a Twitch -> provider handoff. Ordinary provider changes
            // and non-renderer FIFO commands need no cold/window API probes.
            const shouldVerifyCold = kind === 'twitch' &&
                streamShellLastRendererLaunchKind !== 'twitch' ||
                kind === 'provider' && streamShellLastRendererLaunchKind === 'twitch';
            const verifiedCold = shouldVerifyCold
                ? await isStreamShellRendererColdVerified(kind, name)
                : kind === 'twitch' ? isStreamShellRendererCold(kind, name) : false;
            showTwitchLoading = kind === 'twitch' &&
                (verifiedCold ||
                 (streamShellLastRendererLaunchKind === 'provider' &&
                  Date.now() - streamShellLastRendererLaunchFinishedAt < STREAM_SHELL_RENDERER_HANDOFF_GRACE_MS));
            if (showTwitchLoading) notifyStreamShellTransitionVisual({
                surface:'twitch', stage:'waiting', id:visualId
            });
            // Explicit commands stay ordered, but renderer initialization
            // must also be given room to settle before crossing surfaces.
            const delayMs = await waitForStreamShellRendererHandoff(name, verifiedCold);
            if (shuttingDown) throw new Error("Stream Shell is shutting down.");
            if (showTwitchLoading) notifyStreamShellTransitionVisual({
                surface:'twitch', stage:'creating', id:visualId,
                delayMs
            });
            const result = await operation();
            if (kind) await rememberStreamShellRendererLaunch(kind);
            if (showTwitchLoading) notifyStreamShellTransitionVisual({
                surface:'twitch', stage:'done', id:visualId
            });
            return result;
        } catch (error) {
            if (showTwitchLoading) notifyStreamShellTransitionVisual({
                surface:'twitch', stage:'failed', id:visualId
            });
            (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                category: "window-transition", action: "failed", level: "error",
                detail: { name, message: String(error?.message || error).slice(0, 160) }
            }).catch(() => {});
            throw error;
        } finally {
            streamShellTransitionActive = null;
            const durationMs = Date.now() - startedAt;
            if (durationMs > 1500 || startedAt - queuedAt > 200) {
                (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                    category: "window-transition", action: "timing",
                    level: durationMs > 5000 ? "warn" : "info",
                    detail: { name, durationMs, waitMs: startedAt - queuedAt }
                }).catch(() => {});
            }
        }
    };
    const result = streamShellTransitionTail.then(execute, execute);
    // A failed operation must never poison or indefinitely grow the queue.
    streamShellTransitionTail = result.then(() => undefined, () => undefined);
    return result;
}

function reopenWorkspaceAdmission() {
    if (workspaceShutdownTask) return workspaceShutdownTask.then(reopenWorkspaceAdmission);
    shuttingDown = false;
}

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



/*
 * ============================================================
 * DIAGNOSTICS FLIGHT RECORDER
 * ============================================================
 * Session-scoped structured ringbuffer. The service worker is the single
 * writer so provider pages and Dashboard only submit small event records.
 */
const STREAM_SHELL_FLIGHT_RECORDER_KEY = "streamShellFlightRecorder";
const STREAM_SHELL_FLIGHT_RECORDER_VERSION = 1;
const STREAM_SHELL_FLIGHT_RECORDER_MAX_EVENTS = 80;

let flightRecorderHydrated = false;
let flightRecorderHydration = null;
let flightRecorderEvents = [];
let flightRecorderSequence = 0;
// Bound storage pressure even when Opera/Chromium is busy. Events remain in
// memory immediately; persistence is a coalesced best-effort session snapshot.
const STREAM_SHELL_FLIGHT_RECORDER_FLUSH_MS = 5000;
let flightRecorderFlushTimer = null;
let flightRecorderFlushInFlight = null;
let flightRecorderDirty = false;
let flightRecorderStorageFailures = 0;
let flightRecorderLastFlushAt = null;

function sanitizeFlightRecorderValue(value, depth = 0) {
    if (value === null || value === undefined) return null;
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return Number.isFinite(value) ? value : null;
    if (typeof value === "string") return value.slice(0, 240);
    if (depth >= 2) return String(value).slice(0, 240);

    if (Array.isArray(value)) {
        return value
            .slice(0, 12)
            .map(item => sanitizeFlightRecorderValue(item, depth + 1));
    }

    if (typeof value === "object") {
        const result = {};
        for (const [key, item] of Object.entries(value).slice(0, 16)) {
            result[String(key).slice(0, 80)] = sanitizeFlightRecorderValue(
                item,
                depth + 1
            );
        }
        return result;
    }

    return String(value).slice(0, 240);
}

function hydrateFlightRecorder() {
    if (flightRecorderHydrated) return Promise.resolve();
    if (flightRecorderHydration) return flightRecorderHydration;

    flightRecorderHydration = (async () => {
        try {
            const stored = await chrome.storage.session.get(
                STREAM_SHELL_FLIGHT_RECORDER_KEY
            );
            const snapshot = stored[STREAM_SHELL_FLIGHT_RECORDER_KEY];
            if (Array.isArray(snapshot?.events)) {
                flightRecorderEvents = snapshot.events
                    .slice(-STREAM_SHELL_FLIGHT_RECORDER_MAX_EVENTS);
            }
        } catch (error) {
            // Storage can be temporarily unavailable during startup. Do not
            // turn diagnostics into a fatal dependency of user interactions.
            console.warn("Stream Shell flight recorder hydration failed:", error);
        } finally {
            flightRecorderHydrated = true;
        }
    })();
    return flightRecorderHydration;
}

function scheduleFlightRecorderFlush() {
    if (flightRecorderFlushTimer !== null || flightRecorderFlushInFlight) return;
    flightRecorderFlushTimer = setTimeout(() => {
        flightRecorderFlushTimer = null;
        void flushFlightRecorder().catch(error => {
            console.warn("Stream Shell flight recorder flush failed:", error);
        });
    }, STREAM_SHELL_FLIGHT_RECORDER_FLUSH_MS);
}

function flushFlightRecorder() {
    if (flightRecorderFlushInFlight) return flightRecorderFlushInFlight;
    if (!flightRecorderDirty) return Promise.resolve();

    flightRecorderDirty = false;
    const updatedAt = flightRecorderEvents.at(-1)?.at || null;
    const payload = {
        format: "stream-shell-flight-recorder",
        version: STREAM_SHELL_FLIGHT_RECORDER_VERSION,
        maxEvents: STREAM_SHELL_FLIGHT_RECORDER_MAX_EVENTS,
        updatedAt,
        events: flightRecorderEvents.slice()
    };

    flightRecorderFlushInFlight = Promise.resolve()
        .then(() => chrome.storage.session.set({
            [STREAM_SHELL_FLIGHT_RECORDER_KEY]: payload
        }))
        .then(() => {
            flightRecorderStorageFailures = 0;
            flightRecorderLastFlushAt = Date.now();
        })
        .catch(error => {
            flightRecorderStorageFailures += 1;
            flightRecorderDirty = true;
            if (flightRecorderStorageFailures <= 2 ||
                (flightRecorderStorageFailures & (flightRecorderStorageFailures - 1)) === 0) {
                console.warn("Stream Shell flight recorder storage write failed:", error);
            }
        })
        .finally(() => {
            flightRecorderFlushInFlight = null;
            if (flightRecorderDirty) scheduleFlightRecorderFlush();
        });
    return flightRecorderFlushInFlight;
}

function normalizeFlightRecorderEvent(input = {}) {
    const action = String(input.action || "event").slice(0, 100);
    const source = String(input.source || "background").slice(0, 40);
    const category = String(input.category || "runtime").slice(0, 60);
    const level = ["info", "warn", "error"].includes(input.level)
        ? input.level
        : "info";
    const provider = (0, ssBackgroundPorts.providerTargets.getProviderTarget)(input.provider) ? input.provider : null;
    const at = Date.now();

    return {
        id: `${at.toString(36)}-${(++flightRecorderSequence).toString(36)}`,
        at,
        iso: new Date(at).toISOString(),
        source,
        category,
        action,
        level,
        provider,
        detail: sanitizeFlightRecorderValue(input.detail || {})
    };
}

async function recordFlightEvent(input = {}) {
    const event = normalizeFlightRecorderEvent(input);
    await hydrateFlightRecorder();
    flightRecorderEvents.push(event);
    if (flightRecorderEvents.length > STREAM_SHELL_FLIGHT_RECORDER_MAX_EVENTS) {
        flightRecorderEvents.splice(0, flightRecorderEvents.length - STREAM_SHELL_FLIGHT_RECORDER_MAX_EVENTS);
    }
    flightRecorderDirty = true;
    scheduleFlightRecorderFlush();
    // Do not make a UI/window transition wait for chrome.storage.session.set().
    return event;
}

function readCachedFlightRecorderSnapshot(limit = null) {
    const numericLimit = Number(limit);
    const events = Number.isFinite(numericLimit) && numericLimit > 0
        ? flightRecorderEvents.slice(-Math.floor(numericLimit))
        : flightRecorderEvents.slice();

    return {
        format: "stream-shell-flight-recorder",
        version: STREAM_SHELL_FLIGHT_RECORDER_VERSION,
        maxEvents: STREAM_SHELL_FLIGHT_RECORDER_MAX_EVENTS,
        count: flightRecorderEvents.length,
        updatedAt: flightRecorderEvents.at(-1)?.at || null,
        events
    };
}

async function getFlightRecorderSnapshot(limit = null) {
    await hydrateFlightRecorder();
    return {
        ...readCachedFlightRecorderSnapshot(limit),
        persistence: {
            dirty: flightRecorderDirty,
            writePending: Boolean(flightRecorderFlushInFlight),
            lastFlushAt: flightRecorderLastFlushAt,
            storageFailures: flightRecorderStorageFailures
        }
    };
}


// Performance incidents have an independent durable fallback. The historical
// flight recorder above is still session-scoped and intentionally unchanged.
const STREAM_SHELL_PERFORMANCE_STORE_KEY = 'streamShellPerformanceIncidents';
const STREAM_SHELL_PERFORMANCE_FALLBACK_LIMIT = 240;
let streamShellPerformanceStoreQueue = Promise.resolve();
let streamShellPerformanceLastStorageWarning = 0;

function normalizeStreamShellPerformanceIncident(input = {}) {
    const allowedSources = new Set(['landing', 'dashboard', 'background']);
    const allowedKinds = new Set([
        'renderer-timer-gap', 'renderer-long-task', 'background-timer-gap'
    ]);
    const source = String(input.source || 'background');
    const kind = String(input.kind || 'background-timer-gap');
    if (!allowedSources.has(source) || !allowedKinds.has(kind)) return null;
    const durationMs = Math.round(Number(input.durationMs));
    if (!Number.isFinite(durationMs) || durationMs < 0) return null;
    return {
        at: Date.now(), source, kind,
        durationMs: Math.min(durationMs, 86400000),
        visible: input.visible === true
    };
}

function queueStreamShellPerformanceIncident(input = {}) {
    const incident = normalizeStreamShellPerformanceIncident(input);
    if (!incident) return null;
    Object.freeze(incident);

    // Keep a bounded on-disk history without waiting on storage in the caller.
    streamShellPerformanceStoreQueue = streamShellPerformanceStoreQueue
        .catch(() => {})
        .then(async () => {
            const value = await chrome.storage.local.get(STREAM_SHELL_PERFORMANCE_STORE_KEY);
            const events = Array.isArray(value[STREAM_SHELL_PERFORMANCE_STORE_KEY])
                ? value[STREAM_SHELL_PERFORMANCE_STORE_KEY].slice(-(STREAM_SHELL_PERFORMANCE_FALLBACK_LIMIT - 1))
                : [];
            events.push(incident);
            await chrome.storage.local.set({[STREAM_SHELL_PERFORMANCE_STORE_KEY]: events});
        })
        .catch(error => {
            const now = Date.now();
            if (now - streamShellPerformanceLastStorageWarning > 60000) {
                streamShellPerformanceLastStorageWarning = now;
                console.warn('Stream Shell performance fallback storage failed:', error);
            }
        });
    return incident;
}
let LEFT = Object.freeze({
    left: 0,
    top: 0,
    width: 1920,
    height: 1080
});

let RIGHT = Object.freeze({
    left: 1920,
    top: 0,
    width: 1920,
    height: 1080
});

function applyStreamShellPaneGeometry({left, right}) {
    const nextLeft = Object.freeze({ ...left });
    const nextRight = Object.freeze({ ...right });
    LEFT = nextLeft;
    RIGHT = nextRight;
}

/*
 * ============================================================
 * DISPLAY PROFILE / LAYOUT TARGET DETECTION
 * ============================================================
 *
 * 0.13.x introduces the display-profile foundation for the two personal
 * target layouts:
 *   - wide    -> 3840x1080 / 32:9
 *   - compact -> 16:9 or 16:10 single-surface targets
 *
 * Auto target priority is deliberately opinionated:
 *   32:9 > 16:9 > 16:10.
 * 16:9 reuses Compact's exact titlebar and single-surface layout.
 *
 * Chromium exposes logical display bounds on desktop, so classification
 * intentionally uses aspect ratio; the native resolutions above are reference
 * targets rather than values inferred from OS DPI scaling. 0.13.1 also owns
 * the legacy-pane geometry so every shell window is anchored to the selected
 * display instead of assuming virtual-desktop origin 0,0. The real Compact
 * single-surface host remains a later migration.
 */

const STREAM_SHELL_DISPLAY_MODE_KEY =
    "streamShellDisplayMode";

const STREAM_SHELL_DISPLAY_PROFILE_VERSION = 2;
const STREAM_SHELL_WIDE_ASPECT = 32 / 9;
const STREAM_SHELL_STANDARD_ASPECT = 16 / 9;
const STREAM_SHELL_COMPACT_ASPECT = 16 / 10;
const STREAM_SHELL_ASPECT_TOLERANCE = 0.12;

let streamShellDisplayProfileCache = null;


function getCachedStreamShellDisplayMode() {
    return streamShellDisplayProfileCache?.mode ?? null;
}

function getCachedStreamShellDisplayProfile() {
    return streamShellDisplayProfileCache;
}

function freezeDisplayProfile(value) {
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
        for (const child of Object.values(value)) freezeDisplayProfile(child);
        Object.freeze(value);
    }
    return value;
}

function normalizeDisplayModeOverride(value) {
    const normalized = String(value || "auto").toLowerCase();
    return ["auto", "wide", "compact"].includes(normalized)
        ? normalized
        : "auto";
}


function normalizeDisplayRect(rect) {
    return {
        left: Number(rect?.left) || 0,
        top: Number(rect?.top) || 0,
        width: Math.max(0, Number(rect?.width) || 0),
        height: Math.max(0, Number(rect?.height) || 0)
    };
}


function displayAspectDistance(display, targetAspect) {
    return Math.abs(
        Number(display?.aspectRatio || 0) - targetAspect
    );
}


function isWideDisplayCandidate(display) {
    return displayAspectDistance(
        display,
        STREAM_SHELL_WIDE_ASPECT
    ) <= STREAM_SHELL_ASPECT_TOLERANCE;
}


function isStandardDisplayCandidate(display) {
    return displayAspectDistance(
        display,
        STREAM_SHELL_STANDARD_ASPECT
    ) <= STREAM_SHELL_ASPECT_TOLERANCE;
}


function isCompact16x10DisplayCandidate(display) {
    return displayAspectDistance(
        display,
        STREAM_SHELL_COMPACT_ASPECT
    ) <= STREAM_SHELL_ASPECT_TOLERANCE;
}


function isCompactDisplayCandidate(display) {
    return (
        isStandardDisplayCandidate(display) ||
        isCompact16x10DisplayCandidate(display)
    );
}


function normalizeDisplayUnit(display) {
    const bounds = normalizeDisplayRect(display?.bounds);
    const workArea = normalizeDisplayRect(display?.workArea);
    const displayZoomFactor = Number(display?.displayZoomFactor);
    const safeDisplayZoomFactor = Number.isFinite(displayZoomFactor) && displayZoomFactor > 0
        ? displayZoomFactor
        : 1;
    const aspectRatio = bounds.height > 0
        ? bounds.width / bounds.height
        : 0;

    const normalized = {
        id: String(display?.id || ""),
        name: String(display?.name || ""),
        isPrimary: display?.isPrimary === true,
        isInternal: display?.isInternal === true,
        isEnabled: display?.isEnabled !== false,
        rotation: Number(display?.rotation) || 0,
        displayZoomFactor: safeDisplayZoomFactor,
        dpiX: Number(display?.dpiX) || null,
        dpiY: Number(display?.dpiY) || null,
        bounds,
        workArea,
        aspectRatio: Number(aspectRatio.toFixed(4)),
        targetClass: "other",
        referenceTarget: null
    };

    if (isWideDisplayCandidate(normalized)) {
        normalized.targetClass = "wide-32:9";
        normalized.referenceTarget = "32:9";
    } else if (isStandardDisplayCandidate(normalized)) {
        normalized.targetClass = "compact-16:9";
        normalized.referenceTarget = "16:9";
    } else if (isCompact16x10DisplayCandidate(normalized)) {
        normalized.targetClass = "compact-16:10";
        normalized.referenceTarget = "16:10";
    }

    return normalized;
}


function displayArea(display) {
    return (
        Number(display?.bounds?.width) || 0
    ) * (
        Number(display?.bounds?.height) || 0
    );
}


function chooseDisplayForMode(displays, mode) {
    const enabled = displays.filter(display => display.isEnabled !== false);
    const targetCandidates = enabled.filter(
        mode === "wide"
            ? isWideDisplayCandidate
            : isCompactDisplayCandidate
    );

    const candidates = targetCandidates.length
        ? targetCandidates
        : enabled;

    return [...candidates]
        .sort((a, b) => {
            if (mode === "compact") {
                /*
                 * 16:9 intentionally wins over 16:10 whenever both are
                 * connected. Only compare internal/primary status after the
                 * requested aspect priority has been resolved.
                 */
                const compactTargetPriority = display =>
                    isStandardDisplayCandidate(display)
                        ? 2
                        : (isCompact16x10DisplayCandidate(display) ? 1 : 0);
                const targetPriorityDelta =
                    compactTargetPriority(b) - compactTargetPriority(a);
                if (targetPriorityDelta) return targetPriorityDelta;

                const internalDelta = Number(b.isInternal) - Number(a.isInternal);
                if (internalDelta) return internalDelta;
            }

            const primaryDelta = Number(b.isPrimary) - Number(a.isPrimary);
            if (primaryDelta) return primaryDelta;

            const targetDelta = Number(Boolean(b.referenceTarget)) - Number(Boolean(a.referenceTarget));
            if (targetDelta) return targetDelta;

            return displayArea(b) - displayArea(a);
        })[0] || null;
}


function chooseAutomaticDisplayProfile(displays) {
    const wideCandidates = displays.filter(isWideDisplayCandidate);
    if (wideCandidates.length) {
        return {
            mode: "wide",
            target: chooseDisplayForMode(wideCandidates, "wide"),
            reason: "auto-wide-present",
            supportedTarget: true
        };
    }

    const standardCandidates = displays.filter(isStandardDisplayCandidate);
    if (standardCandidates.length) {
        return {
            mode: "compact",
            target: chooseDisplayForMode(standardCandidates, "compact"),
            reason: "auto-16:9-present",
            supportedTarget: true
        };
    }

    const compact16x10Candidates = displays.filter(isCompact16x10DisplayCandidate);
    if (compact16x10Candidates.length) {
        return {
            mode: "compact",
            target: chooseDisplayForMode(compact16x10Candidates, "compact"),
            reason: "auto-16:10-present",
            supportedTarget: true
        };
    }

    /*
     * Stream Shell is intentionally not a general-purpose responsive app.
     * Unknown layouts receive a deterministic fallback only so Diagnostics
     * can describe them; no support promise is implied by this branch.
     */
    const primary = displays.find(display => display.isPrimary) || displays[0] || null;
    const fallbackMode = Number(primary?.aspectRatio || 0) >= 2.8
        ? "wide"
        : "compact";

    return {
        mode: fallbackMode,
        target: primary,
        reason: "auto-unsupported-fallback",
        supportedTarget: false
    };
}


function plannedDisplayLayout(mode, target) {
    if (!target?.bounds) {
        return {
            full: null,
            left: null,
            right: null
        };
    }

    const full = { ...target.bounds };

    if (mode !== "wide") {
        return {
            full,
            left: full,
            right: null
        };
    }

    const leftWidth = Math.floor(full.width / 2);
    const rightWidth = Math.max(0, full.width - leftWidth);

    return {
        full,
        left: {
            left: full.left,
            top: full.top,
            width: leftWidth,
            height: full.height
        },
        right: {
            left: full.left + leftWidth,
            top: full.top,
            width: rightWidth,
            height: full.height
        }
    };
}


function appliedLegacyWindowGeometry(profile) {
    const target = profile?.targetDisplay || null;

    if (!target) {
        return {
            left: { ...LEFT },
            right: { ...RIGHT },
            source: "legacy-fallback"
        };
    }

    const rawRect = profile.mode === "compact"
        ? (target.workArea?.width && target.workArea?.height
            ? target.workArea
            : target.bounds)
        : target.bounds;

    const full = normalizeDisplayRect(rawRect);
    if (!full.width || !full.height) {
        return {
            left: { ...LEFT },
            right: { ...RIGHT },
            source: "legacy-fallback"
        };
    }

    if (profile.mode === "compact") {
        /*
         * Compact is a true single-surface shell. Dashboard and provider
         * windows deliberately share the same full work-area geometry and
         * the window manager decides which one is visible. Keeping both LEFT
         * and RIGHT equal also lets the existing Discord/native integrations
         * reuse the selected display without learning a third geometry type.
         */
        const surface = {
            left: full.left,
            top: full.top,
            width: full.width,
            height: full.height
        };

        return {
            left: { ...surface },
            right: { ...surface },
            source: "target-display-compact-single-surface"
        };
    }

    const leftWidth = Math.floor(full.width / 2);
    const rightWidth = Math.max(1, full.width - leftWidth);

    return {
        left: {
            left: full.left,
            top: full.top,
            width: Math.max(1, leftWidth),
            height: full.height
        },
        right: {
            left: full.left + leftWidth,
            top: full.top,
            width: rightWidth,
            height: full.height
        },
        source: "target-display-wide"
    };
}

async function collectStreamShellDisplays() {
    if (!chrome.system?.display?.getInfo) {
        return {
            apiAvailable: false,
            displays: []
        };
    }

    try {
        const displays = await chrome.system.display.getInfo();
        return {
            apiAvailable: true,
            displays: (Array.isArray(displays) ? displays : [])
                .map(normalizeDisplayUnit)
                .filter(display => display.isEnabled !== false)
        };
    } catch {
        return {
            apiAvailable: false,
            displays: []
        };
    }
}


async function resolveStreamShellDisplayProfile() {
    let override = "auto";

    try {
        const stored = await chrome.storage.local.get(
            STREAM_SHELL_DISPLAY_MODE_KEY
        );
        override = normalizeDisplayModeOverride(
            stored[STREAM_SHELL_DISPLAY_MODE_KEY]
        );
    } catch {
    }

    const collected = await collectStreamShellDisplays();
    const displays = collected.displays;

    let resolution;

    if (!collected.apiAvailable || !displays.length) {
        resolution = {
            mode: override === "compact" ? "compact" : "wide",
            target: null,
            reason: collected.apiAvailable
                ? "display-list-empty"
                : "display-api-unavailable",
            supportedTarget: false
        };
    } else if (override === "wide" || override === "compact") {
        const target = chooseDisplayForMode(displays, override);
        resolution = {
            mode: override,
            target,
            reason: `override-${override}`,
            supportedTarget: target
                ? (
                    override === "wide"
                        ? isWideDisplayCandidate(target)
                        : isCompactDisplayCandidate(target)
                )
                : false
        };
    } else {
        resolution = chooseAutomaticDisplayProfile(displays);
    }

    const target = resolution.target || null;
    const profile = {
        version: STREAM_SHELL_DISPLAY_PROFILE_VERSION,
        override,
        mode: resolution.mode,
        reason: resolution.reason,
        supportedTarget: resolution.supportedTarget === true,
        apiAvailable: collected.apiAvailable === true,
        displayCount: displays.length,
        targetDisplayId: target?.id || null,
        targetDisplay: target,
        displays,
        plannedLayout: plannedDisplayLayout(
            resolution.mode,
            target
        ),
        compactHostReady: true,
        appliedLayout: resolution.mode === "wide"
            ? "wide-target-panes"
            : "compact-single-surface",
        detectedAt: Date.now()
    };

    profile.appliedGeometry = appliedLegacyWindowGeometry(profile);
    applyStreamShellPaneGeometry(profile.appliedGeometry);
    return profile;
}


function streamShellDisplayProfileSignature(profile) {
    return JSON.stringify({
        override: profile?.override || "auto",
        mode: profile?.mode || null,
        reason: profile?.reason || null,
        supportedTarget: profile?.supportedTarget === true,
        targetDisplayId: profile?.targetDisplayId || null,
        displayCount: Number(profile?.displayCount) || 0,
        bounds: profile?.targetDisplay?.bounds || null,
        displayZoomFactor: profile?.targetDisplay?.displayZoomFactor || null
    });
}


async function refreshStreamShellDisplayProfile(reason = "refresh") {
    const previous = streamShellDisplayProfileCache;
    const next = freezeDisplayProfile(await resolveStreamShellDisplayProfile());
    streamShellDisplayProfileCache = next;

    if (
        !previous ||
        streamShellDisplayProfileSignature(previous) !==
            streamShellDisplayProfileSignature(next)
    ) {
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
            source: "background",
            category: "display-profile",
            action: previous ? "changed" : "detected",
            level: next.supportedTarget ? "info" : "warn",
            detail: {
                mode: next.mode,
                override: next.override,
                supportedTarget: next.supportedTarget,
                displayCount: next.displayCount,
                targetClass: next.targetDisplay?.targetClass || null,
                referenceTarget: next.targetDisplay?.referenceTarget || null,
                reason
            }
        }).catch(() => {});
    }

    return next;
}


async function getStreamShellDisplayProfile() {
    if (streamShellDisplayProfileCache) {
        return streamShellDisplayProfileCache;
    }

    return refreshStreamShellDisplayProfile("lazy");
}


if (chrome.system?.display?.onDisplayChanged?.addListener) {
    chrome.system.display.onDisplayChanged.addListener(
        () => {
            refreshStreamShellDisplayProfile("display-changed")
                .catch(() => {});
        }
    );
}


chrome.storage.onChanged.addListener(
    (changes, areaName) => {
        if (
            areaName !== "local" ||
            !Object.prototype.hasOwnProperty.call(
                changes,
                STREAM_SHELL_DISPLAY_MODE_KEY
            )
        ) {
            return;
        }

        refreshStreamShellDisplayProfile("override-changed")
            .catch(() => {});
    }
);
function streamShellWindowBoundsMatch(
    window,
    bounds,
    tolerance = 8
) {
    if (
        !window ||
        !bounds
    ) {
        return false;
    }

    return (
        Math.abs(Number(window.left) - Number(bounds.left)) <= tolerance &&
        Math.abs(Number(window.top) - Number(bounds.top)) <= tolerance &&
        Math.abs(Number(window.width) - Number(bounds.width)) <= tolerance &&
        Math.abs(Number(window.height) - Number(bounds.height)) <= tolerance
    );
}


async function restoreWindow(
    windowId,
    bounds,
    focused
) {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !Number.isInteger(
            windowId
        )
    ) {
        return;
    }

    try {
        /* A warm provider that is already normal and exactly on its target
         * pane needs only focus. The legacy restore path performed 3-5 Opera
         * window API mutations/checks even for this no-op geometry case. Keep
         * the full verification/retry path for minimized or displaced windows. */
        const current = await chrome.windows.get(windowId).catch(() => null);
        if (current?.state === "normal" && streamShellWindowBoundsMatch(current, bounds, 2)) {
            if (focused && !current.focused && !ssBackgroundPorts.admission.shuttingDown) {
                await chrome.windows.update(windowId, { focused: true });
            }
            return;
        }
        /*
         * A remembered warm provider can be minimized with a browser-owned
         * restore rectangle. Opera may briefly restore that rectangle before a
         * following bounds update lands. Keep focus away until LEFT/RIGHT is
         * verified so a stale 32:9 restore rectangle can never become the
         * claimed Stream Shell surface.
         */
        await chrome.windows.update(
            windowId,
            {
                state:
                    "normal",

                focused:
                    false
            }
        );

        if (
            ssBackgroundPorts.admission.shuttingDown
        ) {
            return;
        }

        const delays =
            [0, 40, 100];

        let geometryReady =
            false;

        for (
            let attempt = 0;
            attempt < delays.length;
            attempt++
        ) {
            const delay =
                delays[attempt];

            if (delay > 0) {
                await new Promise(
                    resolve =>
                        setTimeout(resolve, delay)
                );
            }

            if (
                ssBackgroundPorts.admission.shuttingDown
            ) {
                return;
            }

            try {
                await chrome.windows.update(
                    windowId,
                    {
                        left:
                            bounds.left,

                        top:
                            bounds.top,

                        width:
                            bounds.width,

                        height:
                            bounds.height,

                        focused:
                            false
                    }
                );

                const observed =
                    await chrome.windows.get(
                        windowId
                    );

                if (
                    streamShellWindowBoundsMatch(
                        observed,
                        bounds
                    )
                ) {
                    geometryReady =
                        true;

                    break;
                }
            } catch {
            }
        }

        if (
            focused &&
            !ssBackgroundPorts.admission.shuttingDown
        ) {
            await chrome.windows.update(
                windowId,
                {
                    focused:
                        true
                }
            );
        }

        if (!geometryReady) {
            console.warn(
                "Could not verify restored window geometry:",
                windowId,
                bounds
            );
        }
    } catch (error) {
        console.warn(
            "Could not restore window:",
            windowId,
            error
        );
    }
}


async function getStreamShellParkingBounds(
    referenceBounds = ssBackgroundPorts.display.LEFT
) {
    let displays = [];

    try {
        displays = await chrome.system.display.getInfo();
    } catch {
    }

    const rects = (Array.isArray(displays) ? displays : [])
        .map(display => display?.bounds)
        .filter(bounds =>
            Number.isFinite(Number(bounds?.left)) &&
            Number.isFinite(Number(bounds?.top)) &&
            Number(bounds?.width) > 0 &&
            Number(bounds?.height) > 0
        );

    const virtualBottom = rects.length
        ? Math.max(...rects.map(bounds => Number(bounds.top) + Number(bounds.height)))
        : Number(referenceBounds?.top || 0) + Number(referenceBounds?.height || 1080);

    const width = Math.max(320, Number(referenceBounds?.width) || 960);
    const height = Math.max(240, Number(referenceBounds?.height) || 540);

    return {
        left: Number(referenceBounds?.left) || 0,
        top: virtualBottom + 240,
        width,
        height
    };
}


async function parkWindowOffscreen(
    windowId,
    referenceBounds = ssBackgroundPorts.display.LEFT
) {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !Number.isInteger(windowId)
    ) {
        return;
    }

    try {
        const bounds = await getStreamShellParkingBounds(referenceBounds);

        await chrome.windows.update(windowId, {
            left: bounds.left,
            top: bounds.top,
            width: bounds.width,
            height: bounds.height,
            focused: false
        });
    } catch {
    }
}


async function parkWindowOffscreenAndMinimize(
    windowId,
    referenceBounds = ssBackgroundPorts.display.LEFT
) {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !Number.isInteger(windowId)
    ) {
        return;
    }

    /*
     * Compact provider windows must remember an off-screen restore rectangle.
     * Minimizing first lets Opera keep the visible full-surface bounds, which
     * can flash the provider back on-screen before Stream Shell restores and
     * claims it. Park while normal/unfocused, then minimize.
     */
    try {
        await chrome.windows.update(windowId, {
            state: "normal",
            focused: false
        });
    } catch {
    }

    await parkWindowOffscreen(windowId, referenceBounds);
    await safelyMinimizeWindow(windowId);
}


async function safelyMinimizeWindow(
    windowId
) {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !Number.isInteger(
            windowId
        )
    ) {
        return;
    }

    try {
        await chrome.windows.update(
            windowId,
            {
                state:
                    "minimized"
            }
        );
    } catch {
    }
}


async function safelyRemoveWindow(
    windowId
) {
    if (
        !Number.isInteger(
            windowId
        )
    ) {
        return;
    }

    try {
        await chrome.windows.remove(
            windowId
        );
    } catch {
    }
}


function switchProvider(providerName) {
    if (providerName === "mangayomi") {
        return (0, ssBackgroundPorts.admission.runStreamShellWindowTransition)("native:mangayomi", () => (0, ssBackgroundPorts.mangayomi.showMangayomi)());
    }
    return (0, ssBackgroundPorts.providers.switchBrowserProvider)(providerName);
}
async function getProviderWindows() {
    const stored =
        await chrome.storage.local.get(
            "providerWindows"
        );

    return (
        stored.providerWindows ||
        {}
    );
}


let providerWindowWriteQueue = Promise.resolve();

function queueProviderWindowWrite(write) {
    const pending = providerWindowWriteQueue.catch(() => {}).then(write);
    providerWindowWriteQueue = pending;
    return pending;
}

function mutateProviderWindows(edit) {
    return queueProviderWindowWrite(async () => {
        const windows = await getProviderWindows();
        const changed = edit(windows);
        if (changed) await chrome.storage.local.set({ providerWindows: windows });
        return changed;
    });
}

function registerProviderWindow(provider, windowId) {
    return mutateProviderWindows(windows => {
        windows[provider] = windowId;
        return true;
    });
}

function forgetProviderWindow(provider, expectedWindowId) {
    return mutateProviderWindows(windows => {
        if (windows[provider] !== expectedWindowId) return false;
        delete windows[provider];
        return true;
    });
}

async function forgetClosedProviderWindow(windowId) {
    const removed = [];
    await mutateProviderWindows(windows => {
        for (const [provider, registeredId] of Object.entries(windows)) {
            if (registeredId !== windowId) continue;
            delete windows[provider];
            removed.push(provider);
        }
        return removed.length > 0;
    });
    return removed;
}

function takeProviderWindowsForShutdown() {
    return queueProviderWindowWrite(async () => {
        const windows = await getProviderWindows();
        await chrome.storage.local.remove("providerWindows");
        return windows;
    });
}


let compactProviderActivationWindowId = null;
let compactProviderActivationUntil = 0;


function armCompactProviderActivation(windowId, durationMs = 2500) {
    compactProviderActivationWindowId = Number.isInteger(windowId)
        ? windowId
        : null;
    compactProviderActivationUntil = compactProviderActivationWindowId
        ? Date.now() + Math.max(500, Number(durationMs) || 2500)
        : 0;
}


function compactProviderActivationIsArmed(windowId) {
    return (
        Number.isInteger(windowId) &&
        compactProviderActivationWindowId === windowId &&
        compactProviderActivationUntil > Date.now()
    );
}


function clearCompactProviderActivation(windowId = null) {
    if (
        windowId !== null &&
        compactProviderActivationWindowId !== windowId
    ) {
        return;
    }

    compactProviderActivationWindowId = null;
    compactProviderActivationUntil = 0;
}


const providerCreationLocks = new Map();

function clearProviderCreationLocks() {
    providerCreationLocks.clear();
}

async function ensureProviderWindow(
    providerName,
    options = null
) {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        throw new Error(
            "Stream Shell is shutting down."
        );
    }

    /* _switchProvider already refreshed this registry under the transition
     * lock. Avoid a second chrome.storage round-trip during the cold return. */
    if (options?.registryFresh !== true) await (0, ssBackgroundPorts.providerTargets.refreshStreamShellProviderTargets)();

    const pending = providerCreationLocks.get(providerName);
    if (pending) return pending;

    const promise = _ensureProviderWindow(providerName, options).finally(() => {
        if (providerCreationLocks.get(providerName) === promise) {
            providerCreationLocks.delete(providerName);
        }
    });
    providerCreationLocks.set(providerName, promise);
    return promise;
}


async function _ensureProviderWindow(
    providerName,
    options = null
) {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        throw new Error(
            "Provider creation cancelled."
        );
    }

    const provider =
        (0, ssBackgroundPorts.providerTargets.getProviderTarget)(providerName);

    if (
        !provider
    ) {
        throw new Error(
            `Unknown provider: ${providerName}`
        );
    }

    const parkedCreation =
        options?.parked === true;

    const displayProfile =
        parkedCreation
            ? await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)().catch(() => null)
            : null;
    const compactParkedCreation =
        parkedCreation &&
        displayProfile?.mode === "compact";

    const windows =
        await getProviderWindows();

    let windowId =
        windows[
            providerName
        ];

    if (
        windowId
    ) {
        try {
            const existingWindow =
                await chrome.windows.get(
                    windowId
                );

            /*
             * The remembered warm provider is the only provider created while
             * hidden. Older builds created it minimized without a target
             * restore rectangle, allowing Opera to remember the full 32:9
             * display. Repair that stale window once instead of letting it
             * restore fullscreen and fail the native LEFT-pane claim.
             */
            if (compactParkedCreation) {
                /*
                 * Compact warm-up is the only path that needs a genuinely
                 * off-screen provider. Do not apply this geometry to normal
                 * provider activation/switching.
                 */
                await (0, ssBackgroundPorts.windows.parkWindowOffscreen)(
                    windowId,
                    ssBackgroundPorts.display.LEFT
                );
                await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(
                    windowId
                );
            } else if (
                parkedCreation &&
                !(0, ssBackgroundPorts.windows.streamShellWindowBoundsMatch)(
                    existingWindow,
                    ssBackgroundPorts.display.LEFT
                )
            ) {
                await (0, ssBackgroundPorts.windows.restoreWindow)(
                    windowId,
                    ssBackgroundPorts.display.LEFT,
                    false
                );

                await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(
                    windowId
                );
            }

            // Editing a custom URL must not reload an active page merely
            // because Settings are saved or provider buttons are reordered.
            // Apply the new address only when the user next activates it.
            if (!parkedCreation && provider.kind === "custom") {
                const key = `streamShellCustomWindowUrl_${providerName}`;
                const persisted = await chrome.storage.local.get(key);
                if (persisted[key] && persisted[key] !== provider.url) {
                    const activeTab = (await chrome.tabs.query({ windowId, active: true }))[0];
                    if (Number.isInteger(activeTab?.id)) {
                        await chrome.tabs.update(activeTab.id, { url: provider.url });
                    }
                }
                await chrome.storage.local.set({ [key]: provider.url });
            }
            return windowId;
        } catch {
            await forgetProviderWindow(providerName, windowId);

            windowId =
                null;
        }
    }

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        throw new Error(
            "Provider creation cancelled."
        );
    }

    /*
     * Normal provider activation keeps the established LEFT geometry. Only the
     * remembered Compact warm-up window is born at the parking rectangle so it
     * cannot flash full-screen before the user actually selects that provider.
     */
    const initialBounds = compactParkedCreation
        ? await (0, ssBackgroundPorts.windows.getStreamShellParkingBounds)(ssBackgroundPorts.display.LEFT)
        : ssBackgroundPorts.display.LEFT;

    const createData = {
        type: "popup",
        state: "normal",
        focused: false,
        url: provider.url,
        left: initialBounds.left,
        top: initialBounds.top,
        width: initialBounds.width,
        height: initialBounds.height
    };

    const win =
        await chrome.windows.create(
            createData
        );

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
            "Provider creation cancelled during shutdown."
        );
    }

    if (
        !win?.id
    ) {
        throw new Error(
            `${providerName} window could not be created.`
        );
    }

    windowId =
        win.id;

    await registerProviderWindow(providerName, windowId);
    if (provider.kind === "custom") {
        await chrome.storage.local.set({
            [`streamShellCustomWindowUrl_${providerName}`]: provider.url
        });
    }

    await setWindowMuted(
        windowId,
        true
    );

    if (parkedCreation) {
        if (compactParkedCreation) {
            await (0, ssBackgroundPorts.windows.parkWindowOffscreen)(
                windowId,
                ssBackgroundPorts.display.LEFT
            );
        }
        await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(
            windowId
        );
    }

    (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: "background",
        category: "provider-window",
        action: "opened",
        provider: providerName,
        detail: { windowId }
    }).catch(() => {});

    return windowId;
}


function switchBrowserProvider(providerName) {
    return (0, ssBackgroundPorts.admission.runStreamShellWindowTransition)(
        `provider:${providerName}`,
        () => _switchProvider(providerName)
    );
}

async function _switchProvider(
    providerName
) {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await (0, ssBackgroundPorts.mangayomiNative.hideMangayomiIfActive)();
    await (0, ssBackgroundPorts.admission.measureShellWindowStep)("provider:refresh-targets", () => (0, ssBackgroundPorts.providerTargets.refreshStreamShellProviderTargets)());
    if (!(0, ssBackgroundPorts.providerTargets.getProviderTarget)(providerName)) {
        throw new Error(`Unknown or disabled provider: ${providerName}`);
    }

    (0, ssBackgroundPorts.titlebar.clearTitlebarFullscreenState)();

    await (0, ssBackgroundPorts.admission.measureShellWindowStep)("provider:stop-volume", () => (0, ssBackgroundPorts.audio.stopVolumeCaptureForProviderChange)(providerName));

    const targetWindowId =
        await (0, ssBackgroundPorts.admission.measureShellWindowStep)("provider:ensure-window", () => ensureProviderWindow(providerName, { registryFresh: true }));

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    const windows =
        await getProviderWindows();

    const inactiveProviders =
        Object.entries(
            windows
        )
            .filter(
                ([name, windowId]) =>
                    name !== providerName &&
                    Number.isInteger(windowId)
            );

    /*
     * Pause outgoing/parked provider playback through the provider adapter
     * before muting and minimizing. Keep the pause requests parallel so an
     * async provider bridge (notably Netflix) cannot serially delay switching.
     */
    await Promise.all(
        inactiveProviders.map(
            ([name, windowId]) =>
                pauseProviderWindowPlayback(
                    windowId,
                    name,
                    "provider-switch"
                )
        )
    );

    for (
        const [name, windowId]
        of inactiveProviders
    ) {
        await setWindowMuted(
            windowId,
            true
        );

        await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(
            windowId
        );


        /*
         * A minimized provider must not keep advertising an old playback
         * session on the Dashboard while another provider is on top.
         */
        await chrome.storage.local.remove(
            `streamShellNowPlaying_${name}`
        );
    }

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    const displayProfile = await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)().catch(() => null);
    const compact = displayProfile?.mode === "compact";

    if (compact) {
        /*
         * A very short lease distinguishes our own Dashboard -> provider focus
         * handoff from a later user-initiated minimize. It is not persistent
         * state and expires automatically.
         */
        armCompactProviderActivation(targetWindowId);
    }

    /*
     * Publish provider intent before the native focus transition in both layout
     * profiles. This keeps the extension as the source of truth for ownership.
     */
    await chrome.storage.local.set({
        activeProvider: providerName,
        leftMode: providerName
    });

    if (compact) {
        /* Compact is a true single-surface host. */
        const dashboardWindowId = await (0, ssBackgroundPorts.dashboardSurface.getDashboardWindowId)();
        if (Number.isInteger(dashboardWindowId)) {
            await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(
                dashboardWindowId
            );
        }
    }

    await (0, ssBackgroundPorts.admission.measureShellWindowStep)("provider:restore-window", () => (0, ssBackgroundPorts.windows.restoreWindow)(targetWindowId, ssBackgroundPorts.display.LEFT, true));

    await (0, ssBackgroundPorts.admission.measureShellWindowStep)("provider:claim-titlebar", () => (0, ssBackgroundPorts.titlebar.claimFocusedTitlebarSurface)(targetWindowId));
    (0, ssBackgroundPorts.titlebar.scheduleTitlebarClaimRetries)(
        targetWindowId
    );

    if (!compact) {
        // Opera can promote sibling Twitch HWNDs while focusing a LEFT provider.
        // Restore only whichever right-hand surface the titlebar already shows.
        const selectedRight = await chrome.storage.local.get("rightMode");
        if (selectedRight.rightMode === "dashboard" || selectedRight.rightMode === "twitch") {
            (0, ssBackgroundPorts.titlebar.scheduleWideRightPaneReassert)(selectedRight.rightMode);
        }
    }

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await setWindowMuted(
        targetWindowId,
        false
    );

    await chrome.storage.local.set({
        activeProvider:
            providerName,

        leftMode:
            providerName
    });

    (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: "background",
        category: "provider-window",
        action: "activated",
        provider: providerName,
        detail: { windowId: targetWindowId }
    }).catch(() => {});

    await (0, ssBackgroundPorts.admission.measureShellWindowStep)("provider:broadcast-state", () => (0, ssBackgroundPorts.stateNotifications.broadcastState)());
}


async function pauseProviderWindowPlayback(
    windowId,
    providerName = null,
    reason = "provider-switch"
) {
    if (
        !Number.isInteger(
            windowId
        )
    ) {
        return false;
    }

    let tabs;

    try {
        tabs =
            await chrome.tabs.query({
                windowId
            });
    } catch {
        return false;
    }

    let delivered = false;

    for (
        const tab
        of tabs
    ) {
        if (
            !Number.isInteger(
                tab.id
            )
        ) {
            continue;
        }

        try {
            await chrome.tabs.sendMessage(
                tab.id,
                {
                    type: "stream-shell-playback-pause",
                    reason,
                    provider:
                        providerName ||
                        null
                }
            );

            delivered = true;
        } catch {
            /*
             * A provider tab can be between documents or not yet have the
             * shared content runtime. Parking/muting must still continue.
             */
        }
    }

    return delivered;
}


async function setWindowMuted(
    windowId,
    muted
) {
    if (
        !Number.isInteger(
            windowId
        )
    ) {
        return;
    }

    let tabs;

    try {
        tabs =
            await chrome.tabs.query({
                windowId
            });
    } catch {
        return;
    }

    for (
        const tab
        of tabs
    ) {
        if (
            !tab.id
        ) {
            continue;
        }

        try {
            await chrome.tabs.update(
                tab.id,
                {
                    muted
                }
            );
        } catch {
        }
    }
}




/*
 * ============================================================
 * CONTINUE WATCHING RESUME
 * ============================================================
 */
function providerOwnsResumeUrl(providerName, rawUrl) {
    return (0, ssBackgroundPorts.shared.isProviderOwnedMediaUrl)(providerName, rawUrl);
}

async function resumeProviderFromContinue(providerName, rawUrl, currentTime, identity = "") {
    const raw = String(rawUrl || "").trim();
    const targetTime = Number(currentTime);

    if (!(0, ssBackgroundPorts.providerTargets.getProviderTarget)(providerName)) throw new Error("Unknown provider.");
    if (!Number.isFinite(targetTime) || targetTime < 1) {
        throw new Error("Resume timestamp is invalid.");
    }

    /*
     * Resolve persisted media identity before navigation. The dedicated
     * provider adapter gets first shot; shared deterministic reconstruction
     * is only the fallback for a newly-created/not-yet-ready content script.
     */
    const windowId = await ensureProviderWindow(providerName);
    const tabs = await chrome.tabs.query({ windowId });
    const tab = tabs.find(item => Number.isInteger(item.id));
    if (!tab?.id) throw new Error("Provider tab is unavailable.");

    const resolved = await (0, ssBackgroundPorts.links.resolveSavedProviderMediaLink)(
        providerName,
        identity,
        raw,
        tab
    );

    if (!resolved) {
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
            source: "background",
            category: "stale-link",
            action: "failed",
            level: "warn",
            provider: providerName,
            detail: { reason: "unresolvable-media-identity" }
        }).catch(() => {});
        throw new Error("Saved provider link could not be resolved.");
    }

    (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: "background",
        category: "stale-link",
        action: "applied",
        provider: providerName,
        detail: {
            source: resolved.source,
            strategy: resolved.strategy,
            reconstructed: resolved.reconstructed,
            changed: resolved.changed
        }
    }).catch(() => {});

    const url = resolved.url;
    const resumeIdentity = resolved.identity;
    if (!providerOwnsResumeUrl(providerName, url)) {
        throw new Error("Resolved media URL does not belong to the selected provider.");
    }

    const pendingKey = `streamShellPendingResume_${providerName}`;
    const requestedAt = Date.now();

    await chrome.storage.local.set({
        [pendingKey]: {
            provider: providerName,
            url,
            identity: resumeIdentity,
            currentTime: targetTime,
            requestedAt
        }
    });

    (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: "background",
        category: "resume",
        action: "requested",
        provider: providerName,
        detail: {
            targetTime,
            requestedAt,
            linkStrategy: resolved.strategy,
            linkSource: resolved.source
        }
    }).catch(() => {});

    const currentIdentity = providerOwnsResumeUrl(providerName, tab.url)
        ? (0, ssBackgroundPorts.shared.getProviderMediaIdentity)(providerName, tab.url)
        : "";

    /*
     * Do not reload an already-open matching title. The live content script
     * receives the pending-resume storage event and can seek in place. This
     * also avoids a race where it applies the seek immediately and a forced
     * reload would then throw that seek away again.
     */
    if (currentIdentity !== resumeIdentity) {
        await chrome.tabs.update(tab.id, { url });
    }

    await switchBrowserProvider(providerName);
    return true;
}
let landingCreationLock = null;

function clearLandingCreationLock() {
    landingCreationLock = null;
}

async function ensureLandingWindow() {
    if (ssBackgroundPorts.admission.shuttingDown) {
        throw new Error("Landing creation cancelled.");
    }
    if (landingCreationLock) return landingCreationLock;

    const pending = _ensureLandingWindow().finally(() => {
        if (landingCreationLock === pending) landingCreationLock = null;
    });
    landingCreationLock = pending;
    return pending;
}


async function _ensureLandingWindow() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        throw new Error(
            "Landing creation cancelled."
        );
    }

    const stored =
        await chrome.storage.local.get(
            "landingWindowId"
        );

    let windowId =
        stored.landingWindowId;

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
                "landingWindowId"
            );
        }
    }

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        throw new Error(
            "Landing creation cancelled."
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
                ssBackgroundPorts.display.LEFT.left,

            top:
                ssBackgroundPorts.display.LEFT.top,

            width:
                ssBackgroundPorts.display.LEFT.width,

            height:
                ssBackgroundPorts.display.LEFT.height,

            url:
                ssBackgroundPorts.config.LANDING_URL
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
            "Landing creation cancelled during shutdown."
        );
    }

    if (
        !win?.id
    ) {
        throw new Error(
            "Landing window could not be created."
        );
    }

    windowId =
        win.id;

    await chrome.storage.local.set({
        landingWindowId:
            windowId
    });

    return windowId;
}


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


const DISCORD_NATIVE_HOST = "com.streamshell.discord";
const DISCORD_EXECUTABLE_PATH = "";

async function sendDiscordWindowAction(action, {left, top, width, height}) {
    const response = await chrome.runtime.sendNativeMessage(DISCORD_NATIVE_HOST, {
        action,
        executablePath: DISCORD_EXECUTABLE_PATH,
        left,
        top,
        width,
        height
    });
    if (!response?.ok) {
        throw new Error(response?.error || "Discord native helper did not respond successfully.");
    }
    return response;
}

async function readNativeForegroundWindow() {
    try {
        const response = await chrome.runtime.sendNativeMessage(DISCORD_NATIVE_HOST, {action: "foreground"});
        return response?.ok && response.hasWindow ? response : null;
    } catch {
        // Older or unavailable helpers cannot identify the foreground window.
        return null;
    }
}

async function hideDiscordForDashboard() {
    try {
        await sendDiscordWindowAction("hide", ssBackgroundPorts.display.RIGHT);
    } catch {
        /*
         * Dashboard/provider navigation must still work if Discord is closed,
         * the native host is unavailable, or the helper has not been installed.
         */
    }
}


async function showDiscord() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await (0, ssBackgroundPorts.twitch.deactivateTwitchForRightSurface)();

    /*
     * Keep Dashboard alive behind the native Discord window so
     * switching back is instant.
     */
    const dashboardId =
        await (0, ssBackgroundPorts.dashboardSurface.ensureDashboardWindow)();

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await (0, ssBackgroundPorts.windows.restoreWindow)(
        dashboardId,
        ssBackgroundPorts.display.RIGHT,
        false
    );

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await (0, ssBackgroundPorts.discordNative.sendDiscordWindowAction)("show", ssBackgroundPorts.display.RIGHT);

    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    await chrome.storage.local.set({
        rightMode:
            "discord"
    });

    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
}


async function getDiscordNativeStatus() {
    try {
        const response =
            await (0, ssBackgroundPorts.discordNative.sendDiscordWindowAction)("status", ssBackgroundPorts.display.RIGHT);


        return {
            ok:
                true,

            running:
                response.running ===
                    true,

            visible:
                response.visible ===
                    true
        };

    } catch {

        return {
            ok:
                false,

            running:
                false,

            visible:
                false
        };
    }
}


async function syncDiscordVisibilityState() {
    const status =
        await getDiscordNativeStatus();


    if (
        !status.ok
    ) {
        return status;
    }


    const stored =
        await chrome.storage.local.get(
            "rightMode"
        );


    if (
        stored.rightMode ===
            "discord" &&
        !status.visible
    ) {
        await chrome.storage.local.set({
            rightMode:
                "dashboard"
        });


        await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
    }


    return status;
}


/* Mangayomi is a native left-pane app, not an Opera web provider. */
async function mangayomiNativeCommand(action, search = null) {
    // A disabled setting is a runtime denial, not merely a hidden UI control.
    // `hide` remains available so an existing window can be cleaned up on revoke.
    if (action !== "hide" && action !== "kill") {
        const gate = await chrome.storage.local.get("streamShellSevenSeasAcknowledged");
        if (gate.streamShellSevenSeasAcknowledged !== true)
            throw new Error("Mangayomi is disabled. Acknowledge the Seven Seas in General settings first.");
    }
    const stored = await chrome.storage.local.get(ssBackgroundPorts.config.MANGAYOMI_PATH_KEY);
    const path = String(stored[ssBackgroundPorts.config.MANGAYOMI_PATH_KEY] || "").trim();
    // Align Flutter's content below Stream Shell's Wide chrome (two live screenshot adjustments).
    // Preserve LEFT bottom edge: inset and height reduction always match.
    const profile = (action === "show" || action === "search" || action === "lookup" || action === "open-result")
        ? await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)().catch(() => null) : null;
    const isWide = profile?.mode !== "compact";
    const wideTopInset = 6;
    const geometry = (action === "show" || action === "search" || action === "lookup" || action === "open-result") && isWide
        ? {...ssBackgroundPorts.display.LEFT, top: ssBackgroundPorts.display.LEFT.top + wideTopInset, height: ssBackgroundPorts.display.LEFT.height - wideTopInset} : ssBackgroundPorts.display.LEFT;
    const response = await chrome.runtime.sendNativeMessage(ssBackgroundPorts.config.MANGAYOMI_NATIVE_HOST, {
        action, executablePath: path, ...geometry,
        ...((action === "open-result" && search ? {resultId:search.resultId} :
            (action === "search" || action === "lookup") && search ? {query:search.query, itemType:search.itemType} : {}))
    });
    if (response?.ok !== true) {
        throw new Error(response?.error || "Mangayomi native helper unavailable. Install integrations/mangayomi/install-mangayomi-helper.ps1.");
    }
    return response;
}

async function hideMangayomiIfActive() {
    const { leftMode } = await chrome.storage.local.get("leftMode");
    if (leftMode !== "mangayomi") return;
    try {
        await mangayomiNativeCommand("hide");
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({source: "background", category: "native-app", action: "mangayomi-hidden", provider: "mangayomi"}).catch(() => {});
    } catch (error) {
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({source: "background", category: "native-app", action: "mangayomi-hide-failed", provider: "mangayomi",
            detail: {error: String(error?.message || error).slice(0, 180)}}).catch(() => {});
        console.warn("Mangayomi hide unavailable:", error?.message || error);
    }
}

/*
 * Dashboard can raise its Win32 Landing owner above the external Mangayomi
 * window whenever focus returns to Opera. Unlike `show`, `raise` is passive:
 * the native host reorders an already-visible HWND WITHOUT taking keyboard focus,
 * restoring/minimizing any window, or touching Discord/right Twitch.
 * Only schedule on a RIGHT Dashboard focus event while LEFT is Mangayomi.
 */
let mangayomiWideRaiseTimer = null;
let mangayomiWideRaiseInFlight = false;
let mangayomiWideRaiseLastAt = 0;
function scheduleMangayomiWideReassert() {
    if (ssBackgroundPorts.admission.shuttingDown || (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact") return;
    if (mangayomiWideRaiseTimer !== null) clearTimeout(mangayomiWideRaiseTimer);
    mangayomiWideRaiseTimer = setTimeout(async () => {
        mangayomiWideRaiseTimer = null;
        if (ssBackgroundPorts.admission.shuttingDown || mangayomiWideRaiseInFlight) return;
        // Verify the CURRENT state, not the stale onFocusChanged cache.
        const state = await chrome.storage.local.get(["leftMode", "rightMode"]);
        if (state.leftMode !== "mangayomi" || state.rightMode !== "dashboard" ||
            (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact") return;
        if (Date.now() - mangayomiWideRaiseLastAt < 150) return;
        mangayomiWideRaiseInFlight = true;
        try {
            await mangayomiNativeCommand("raise");
            mangayomiWideRaiseLastAt = Date.now();
        } catch (error) {
            console.warn("Mangayomi passive Wide reassert unavailable:", error?.message || error);
        } finally {
            mangayomiWideRaiseInFlight = false;
        }
    }, 80);
}

async function killMangayomiByUserRequest() {
    // Invalidate any pending reveal before killing the process.
    ++mangayomiPendingRevealGeneration;
    const result = await (0, ssBackgroundPorts.mangayomiNative.mangayomiNativeCommand)("kill");
    const stored = await chrome.storage.local.get("leftMode");
    if (stored.leftMode === "mangayomi" && !ssBackgroundPorts.admission.shuttingDown) {
        // The now-absent process cannot be accidentally foregrounded by the
        // regular provider-switch path; it only handles normal Opera windows.
        await (0, ssBackgroundPorts.providers.switchBrowserProvider)("youtube");
    }
    await (0, ssBackgroundPorts.telemetry.recordFlightEvent)({source:"background", category:"native-app",
        action:"mangayomi-hard-kill", provider:"mangayomi"}).catch(() => {});
    return result;
}

async function showMangayomi() {
    if (ssBackgroundPorts.admission.shuttingDown) return;
    const stored = await chrome.storage.local.get(ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY);
    const registry = (0, ssBackgroundPorts.shared.normalizeStreamShellProviderRegistry)(stored[ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]);
    if (!registry.providers.some(item => item.id === "mangayomi" && item.enabled))
        throw new Error("Mangayomi integration is disabled in provider settings.");

    const displayProfile = await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)().catch(() => null);
    const wide = displayProfile?.mode !== "compact";

    // Do not replace activeProvider with a nonexistent browser provider.
    // No Opera window mutations until the optional native app starts successfully.
    await (0, ssBackgroundPorts.audio.stopVolumeCaptureForProviderChange)("mangayomi");
    await (0, ssBackgroundPorts.mangayomiNative.mangayomiNativeCommand)("show");
    if (ssBackgroundPorts.admission.shuttingDown) return;

    if (wide) {
        /*
         * The Wide Landing HWND is Stream Shell's Win32 Alt+Tab OWNER / anchor.
         * Minimizing it also minimizes its owned right-hand Dashboard (and can
         * collapse the entire shell). Keep Landing NORMAL behind Mangayomi,
         * just as Discord leaves Dashboard alive behind its native window.
         * Restore it here as well to repair an anchor left minimized by 0.21.0.
         */
        const landingId = await (0, ssBackgroundPorts.landingSurface.ensureLandingWindow)();
        if (ssBackgroundPorts.admission.shuttingDown) return;
        await (0, ssBackgroundPorts.windows.restoreWindow)(landingId, ssBackgroundPorts.display.LEFT, false);
    }

    const windows = await (0, ssBackgroundPorts.providers.getProviderWindows)();
    await Promise.all(Object.entries(windows).filter(([, id]) => Number.isInteger(id))
        .map(async ([name, id]) => {
            await (0, ssBackgroundPorts.providers.pauseProviderWindowPlayback)(id, name, "mangayomi").catch(() => {});
            await (0, ssBackgroundPorts.providers.setWindowMuted)(id, true).catch(() => {});
            await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(id).catch(() => {});
        }));

    if (wide) {
        // Repair a Dashboard already minimized by the old Landing-owner bug,
        // but never change the selected right mode (Discord/Twitch stay put).
        const { rightMode } = await chrome.storage.local.get("rightMode");
        if (rightMode === "dashboard") {
            const dashboardId = await (0, ssBackgroundPorts.dashboardSurface.ensureDashboardWindow)();
            if (ssBackgroundPorts.admission.shuttingDown) return;
            await (0, ssBackgroundPorts.windows.restoreWindow)(dashboardId, ssBackgroundPorts.display.RIGHT, false);
        }
    }

    if (ssBackgroundPorts.admission.shuttingDown) return;
    // Opera's old LEFT provider transitions can change Windows foreground.
    // Reassert Mangayomi only after the owned Opera HWNDs have settled.
    await (0, ssBackgroundPorts.mangayomiNative.mangayomiNativeCommand)("show");
    if (ssBackgroundPorts.admission.shuttingDown) return;
    await chrome.storage.local.set({ leftMode: "mangayomi" });
    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
}

// User-triggered lookup through the patched fork. Return the native results
// with the original browser request so the originating Search panel renders them.
async function streamShellMangayomiDirectSearch(query, itemType) {
    if (!["anime", "manga", "novel"].includes(itemType) ||
        typeof query !== "string" || !query.trim() || query.length > 200 ||
        /[\u0000-\u001f\u007f]/.test(query))
        throw new Error("Invalid Mangayomi direct-search request.");
    if (ssBackgroundPorts.admission.shuttingDown) throw new Error("Stream Shell shutting down.");
    try {
        const response = await (0, ssBackgroundPorts.mangayomiNative.mangayomiNativeCommand)("lookup", {query, itemType});
        const parsed = JSON.parse(response.searchResultsJson || "null");
        if (!parsed?.ok || !Array.isArray(parsed.sources))
            throw new Error("Mangayomi bridge returned an invalid source-result payload.");
        return {dispatched:true, fallback:false, searchResults:parsed};
    } catch (error) {
        // Preserve the precise startup/bridge error instead of incorrectly
        // telling users to start Mangayomi manually. Lookup auto-starts the
        // configured fork and checks that the bridge belongs to its PID.
        if (String(error?.message || error).includes("MANGAYOMI_DIRECT_SEARCH_UNAVAILABLE"))
            return {dispatched:false, fallback:true,
                reason:String(error?.message || error).replace(/^.*MANGAYOMI_DIRECT_SEARCH_UNAVAILABLE:\s*/, "").slice(0, 400)};
        throw error;
    }
}

// User-selected opaque hit from the last completed source scan. Mangayomi's
// bridge resolves the ID against in-memory MManga objects and navigates to its
// native detail page; no source URL is accepted from the extension.
// When /v1/open accepts a result before Flutter creates its Win32 window,
// the old helper reports "Result opened but Mangayomi window is not ready".
// That is NOT a failed navigation. Never send /v1/open twice for the same hit.
// Poll the non-launching `status` action until an HWND exists, then show it.
let mangayomiPendingRevealGeneration = 0;
function scheduleMangayomiPendingResultReveal(initialLeftMode) {
    const generation = ++mangayomiPendingRevealGeneration;
    let attempts = 0;
    const check = async () => {
        if (ssBackgroundPorts.admission.shuttingDown || generation !== mangayomiPendingRevealGeneration) return;
        try {
            const state = await chrome.storage.local.get("leftMode");
            // A user-initiated provider change cancels the delayed reveal.
            if (state.leftMode !== initialLeftMode) return;
            const status = await (0, ssBackgroundPorts.mangayomiNative.mangayomiNativeCommand)("status");
            // `status` never starts a second Mangayomi process. `running:true`
            // means the helper found an actual window for the configured fork.
            if (status.running === true) {
                await showMangayomi();
                return;
            }
        } catch (error) {
            console.warn("Mangayomi result reveal not ready:", error?.message || error);
        }
        if (++attempts < 16 && generation === mangayomiPendingRevealGeneration)
            setTimeout(check, 5000);
    };
    setTimeout(check, 1200);
}

async function streamShellMangayomiOpenSourceResult(resultId) {
    if (typeof resultId !== "string" || !/^[A-Za-z0-9_-]{22,40}$/.test(resultId))
        throw new Error("Invalid Mangayomi result ID.");
    let windowPending = false;
    try {
        const response = await (0, ssBackgroundPorts.mangayomiNative.mangayomiNativeCommand)("open-result", {resultId});
        windowPending = response.visible === false;
    } catch (error) {
        // Native v0.21.25 returns failure only because the Flutter window is
        // not ready; its /v1/open request has already succeeded at this point.
        if (!/Result opened but Mangayomi window is not ready\.|Could not position selected result\./.test(String(error?.message || error)))
            throw error;
        windowPending = true;
    }
    if (!windowPending) {
        try {
            // Existing fast path: completed navigation and Win32 window ready.
            await showMangayomi();
            return {opened:true, pending:false};
        } catch (error) {
            // Window can disappear during the Flutter route transition.
            if (!/window (?:could not be identified|unavailable)|main window unavailable/i.test(String(error?.message || error)))
                throw error;
            windowPending = true;
        }
    }
    // The result was accepted by Mangayomi. Report that accurately, rather
    // than falsely asking for another fork build. Do not call `show` while
    // the HWND is absent: the legacy helper could start a second instance.
    if (windowPending) {
        const state = await chrome.storage.local.get("leftMode");
        scheduleMangayomiPendingResultReveal(state.leftMode);
        return {opened:true, pending:true};
    }
}

// Revoking acknowledgement must also prevent a currently active native pane
// from continuing to be exposed as an enabled Stream Shell provider.
chrome.storage.onChanged?.addListener?.((changes, area) => {
    if (area !== "local" || !changes.streamShellSevenSeasAcknowledged ||
        changes.streamShellSevenSeasAcknowledged.newValue === true) return;
    void (async () => {
        const stored = await chrome.storage.local.get("leftMode");
        if (stored.leftMode !== "mangayomi" || ssBackgroundPorts.admission.shuttingDown) return;
        await (0, ssBackgroundPorts.mangayomiNative.mangayomiNativeCommand)("hide").catch(() => {});
        await (0, ssBackgroundPorts.providers.switchBrowserProvider)("youtube");
    })().catch(error => console.warn("Seven Seas revoke transition failed", error));
});
async function getTwitchSetting(key, fallback) {
    try {
        const stored = await chrome.storage.local.get(key);
        return Object.prototype.hasOwnProperty.call(stored, key)
            ? stored[key]
            : fallback;
    } catch {
        return fallback;
    }
}


/*
 * ============================================================
 * TWITCH AUXILIARY WINDOW
 * ============================================================
 *
 * Twitch is intentionally not a core provider. It is a Wide-only utility
 * surface used for normal Twitch viewing and Drops. Wide mode can keep either
 * the legacy single Twitch popup or the persistent two-member Split View. Each
 * Twitch window remains single-tab; Split View keeps the two browser documents
 * alive while Dashboard/Discord covers them.
 */

function isTwitchUrl(url) {
    try {
        const parsed = new URL(String(url || ""));
        return parsed.protocol === "https:" && /(^|\.)twitch\.tv$/i.test(parsed.hostname);
    } catch {
        return false;
    }
}

function isTwitchDropsUrl(url) {
    if (!isTwitchUrl(url)) return false;
    try {
        const parsed = new URL(url);
        return parsed.pathname.toLowerCase().startsWith("/drops/inventory");
    } catch {
        return false;
    }
}


const twitchSpawnCandidates = new Map();
let twitchRecentUserInteractionUntil = 0;

function isExtensionMutedTab(tab) {
    return Boolean(
        tab?.mutedInfo?.muted === true &&
        tab.mutedInfo.reason === "extension" &&
        (
            !tab.mutedInfo.extensionId ||
            tab.mutedInfo.extensionId === chrome.runtime.id
        )
    );
}

async function syncTwitchAutoMuteForTab(tab) {
    if (!tab?.id || !Number.isInteger(tab.windowId)) return false;
    const tabUrl = tab.url || tab.pendingUrl;
    if (!isTwitchUrl(tabUrl)) return false;

    if (!(await isStreamShellTwitchAutomationWindow(tab.windowId))) return false;

    if (tab.autoDiscardable !== false) {
        await chrome.tabs.update(tab.id, { autoDiscardable: false }).catch(() => {});
    }

    /* Workspace V2 owns mute per slot. A manual HUD unmute must survive
     * Twitch SPA/tab updates instead of being immediately re-muted by the
     * legacy global Auto Mute policy. Non-workspace Twitch keeps the old
     * setting behavior. */
    const workspaceAudio = await getTwitchWorkspaceV2AudioPolicy(tab.windowId).catch(() => null);
    if (workspaceAudio) {
        const desiredMuted = workspaceAudio.muted === true;
        if ((tab.mutedInfo?.muted === true) !== desiredMuted) {
            await chrome.tabs.update(tab.id, { muted: desiredMuted }).catch(() => {});
        }
        return desiredMuted;
    }

    if (isTwitchDropsUrl(tabUrl)) return false;

    const enabled = await (0, ssBackgroundPorts.twitchSettings.getTwitchSetting)("streamShellTwitchAutoMute", true);
    const currentlyMuted = tab.mutedInfo?.muted === true;

    if (enabled) {
        if (!currentlyMuted) {
            await chrome.tabs.update(tab.id, { muted: true }).catch(() => {});
        }
        return true;
    }

    if (isExtensionMutedTab(tab)) {
        await chrome.tabs.update(tab.id, { muted: false }).catch(() => {});
    }

    return false;
}

async function syncTwitchAutoMuteForWindow(windowId = null) {
    const managedWindowId = Number.isInteger(windowId)
        ? windowId
        : await getTwitchWindowId();

    if (!Number.isInteger(managedWindowId)) return;

    const tabs = await getTwitchWindowTabs(managedWindowId);
    await Promise.all(tabs.map(tab => syncTwitchAutoMuteForTab(tab)));
}

async function reconcileTwitchAudioPolicy(windowId = null) {
    await syncTwitchAutoMuteForWindow(windowId);

    if (!(await (0, ssBackgroundPorts.twitchSettings.getTwitchSetting)("streamShellTwitchAutoMute", true))) return;

    const session = await (0, ssBackgroundPorts.audio.getVolumeCaptureSession)().catch(() => null);
    if (session?.provider === "twitch") {
        await (0, ssBackgroundPorts.audio.stopVolumeCapture)().catch(() => {});
    }
}

async function markTwitchUserInteraction(tab) {
    if (!tab?.id || !Number.isInteger(tab.windowId)) return false;
    if (!(await isManagedTwitchWindow(tab.windowId))) return false;

    /* Pointer activity is still useful for spawned-window adoption, but it is
     * not itself proof that the user wants to cancel an armed raid guard.
     * Explicit Twitch channel-link navigation and Stream Shell slot edits
     * disarm their own tab guard at the point of navigation instead. */
    twitchRecentUserInteractionUntil = Date.now() + 3000;
    return true;
}

async function closeSpawnedTwitchTarget(tabId, windowId = null) {
    let targetWindowId = Number.isInteger(windowId) ? windowId : null;
    if (!targetWindowId) {
        try {
            targetWindowId = (await chrome.tabs.get(tabId)).windowId;
        } catch {}
    }

    await chrome.tabs.remove(tabId).catch(() => {});

    if (!Number.isInteger(targetWindowId)) return;
    const managedWindowId = await getTwitchWindowId();
    if (targetWindowId === managedWindowId) return;

    try {
        const remaining = await chrome.tabs.query({ windowId: targetWindowId });
        const disposable = remaining.length === 0 || remaining.every(tab => {
            const url = String(tab.url || tab.pendingUrl || "");
            return !url || url === "about:blank" || url.startsWith("chrome://newtab");
        });
        if (disposable) {
            await chrome.windows.remove(targetWindowId).catch(() => {});
        }
    } catch {}
}

async function redirectSpawnedTwitchTarget(tabId, url, sourceTabId, targetWindowId = null) {
    if (!Number.isInteger(tabId) || !Number.isInteger(sourceTabId) || !isTwitchUrl(url)) return false;

    let sourceTab;
    try {
        sourceTab = await chrome.tabs.get(sourceTabId);
    } catch {
        return false;
    }

    const managedWindowId = await getTwitchWindowId();

    if (sourceTab.windowId === managedWindowId) {
        await chrome.tabs.update(sourceTabId, { url, active: true }).catch(() => {});
        await closeSpawnedTwitchTarget(tabId, targetWindowId);
        await syncTwitchAutoMuteForTab(await chrome.tabs.get(sourceTabId).catch(() => null));
        return true;
    }


    return false;
}

async function adoptTwitchSpawnedTab(tab) {
    if (!tab?.id || !Number.isInteger(tab.windowId)) return false;

    const managedWindowId = await getTwitchWindowId();
    if (!Number.isInteger(managedWindowId)) return false;

    if (tab.windowId === managedWindowId) {
        await syncTwitchAutoMuteForTab(tab);
        return false;
    }


    let sourceTabId = Number.isInteger(tab.openerTabId) ? tab.openerTabId : null;
    if (!sourceTabId && Date.now() <= twitchRecentUserInteractionUntil) {
        const mainTabs = await getTwitchWindowTabs(managedWindowId);
        sourceTabId = mainTabs.find(candidate => candidate.active)?.id || mainTabs[0]?.id || null;
    }
    if (!Number.isInteger(sourceTabId)) return false;

    let sourceTab;
    try {
        sourceTab = await chrome.tabs.get(sourceTabId);
    } catch {
        return false;
    }
    if (sourceTab.windowId !== managedWindowId) return false;

    const url = String(tab.pendingUrl || tab.url || "");
    const unresolved = !url || url === "about:blank" || url.startsWith("chrome://newtab");

    if (unresolved) {
        twitchSpawnCandidates.set(tab.id, {
            sourceTabId,
            sourceWindowId: tab.windowId,
            expiresAt: Date.now() + 7000
        });
        return false;
    }

    return redirectSpawnedTwitchTarget(tab.id, url, sourceTabId, tab.windowId);
}

async function resolveTwitchSpawnCandidate(tabId, url, tab) {
    const pending = twitchSpawnCandidates.get(tabId);
    if (!pending) return false;

    if (pending.expiresAt < Date.now()) {
        twitchSpawnCandidates.delete(tabId);
        return false;
    }

    if (!url || url === "about:blank") return false;

    twitchSpawnCandidates.delete(tabId);
    if (!isTwitchUrl(url)) return false;

    return redirectSpawnedTwitchTarget(
        tabId,
        url,
        pending.sourceTabId,
        tab?.windowId ?? pending.sourceWindowId
    );
}

async function handleTwitchCreatedNavigationTarget(details) {
    if (!details || !Number.isInteger(details.tabId) || !Number.isInteger(details.sourceTabId)) return;

    let sourceTab;
    try {
        sourceTab = await chrome.tabs.get(details.sourceTabId);
    } catch {
        return;
    }

    const managedWindowId = await getTwitchWindowId();
    if (sourceTab.windowId !== managedWindowId) return;

    let targetTab = null;
    try {
        targetTab = await chrome.tabs.get(details.tabId);
    } catch {}

    const targetUrl = String(details.url || targetTab?.pendingUrl || targetTab?.url || "");
    if (isTwitchUrl(targetUrl)) {
        await redirectSpawnedTwitchTarget(
            details.tabId,
            targetUrl,
            details.sourceTabId,
            targetTab?.windowId
        );
        return;
    }

    if (!targetUrl || targetUrl === "about:blank" || targetUrl.startsWith("chrome://newtab")) {
        twitchSpawnCandidates.set(details.tabId, {
            sourceTabId: details.sourceTabId,
            sourceWindowId: targetTab?.windowId,
            expiresAt: Date.now() + 7000
        });
    }
}

async function adoptRecentTwitchWindow(windowId) {
    if (!Number.isInteger(windowId) || Date.now() > twitchRecentUserInteractionUntil) return false;

    const managedWindowId = await getTwitchWindowId();
    if (!Number.isInteger(managedWindowId) || windowId === managedWindowId) return false;

    for (const delay of [80, 220, 500, 900, 1500]) {
        await new Promise(resolve => setTimeout(resolve, delay));

        let tabs = [];
        try {
            tabs = await chrome.tabs.query({ windowId });
        } catch {
            return false;
        }

        const twitchTab = tabs.find(tab => isTwitchUrl(tab.url || tab.pendingUrl));
        if (!twitchTab) continue;

        const mainTabs = await getTwitchWindowTabs(managedWindowId);
        const sourceTab = mainTabs.find(tab => tab.active) || mainTabs[0];
        if (!sourceTab?.id) return false;

        return redirectSpawnedTwitchTarget(
            twitchTab.id,
            twitchTab.url || twitchTab.pendingUrl,
            sourceTab.id,
            windowId
        );
    }

    return false;
}

function twitchChannelKey(url) {
    if (!isTwitchUrl(url)) return null;

    try {
        const parsed = new URL(url);
        const first = parsed.pathname.split("/").filter(Boolean)[0]?.toLowerCase() || "";
        const reserved = new Set([
            "directory", "downloads", "drops", "friends", "inventory", "jobs",
            "login", "messages", "p", "payments", "search", "settings", "signup",
            "subscriptions", "turbo", "videos", "wallet"
        ]);
        return first && !reserved.has(first) ? first : null;
    } catch {
        return null;
    }
}

async function getTwitchWindowId() {
    try {
        const stored = await chrome.storage.local.get(ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY);
        const windowId = stored[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY];
        if (!Number.isInteger(windowId)) return null;

        const win = await chrome.windows.get(windowId, { populate: true });
        const hasTwitchTab = (win.tabs || []).some(
            tab => isTwitchUrl(tab.url || tab.pendingUrl)
        );

        if (!hasTwitchTab) {
            await chrome.storage.local.remove(ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY);
            return null;
        }

        return windowId;
    } catch {
        await chrome.storage.local.remove(ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY).catch(() => {});
        return null;
    }
}

async function cleanupLegacyTwitchDropsWorker() {
    /* 0.16.0-0.16.2 used a second Inventory popup. Opera may surface that
     * popup as a full normal browser window, so retire it aggressively on
     * upgrade and clear the old maintenance alarm/storage state. */
    try {
        const stored = await chrome.storage.local.get(ssBackgroundPorts.config.TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY);
        const windowId = stored[ssBackgroundPorts.config.TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY];
        await chrome.storage.local.remove(ssBackgroundPorts.config.TWITCH_DROPS_WORKER_WINDOW_STORAGE_KEY).catch(() => {});
        if (Number.isInteger(windowId)) {
            await chrome.windows.remove(windowId).catch(() => {});
        }
    } catch {}

    await chrome.alarms.clear(ssBackgroundPorts.config.TWITCH_DROPS_MAINTENANCE_ALARM).catch(() => {});
}

async function isStreamShellTwitchAutomationWindow(windowId) {
    if (ssBackgroundPorts.admission.shuttingDown || !Number.isInteger(windowId)) return false;

    if ((await getTwitchWindowId()) === windowId) {
        return true;
    }

    if (await isTwitchWorkspaceV2ContentWindowId(windowId)) {
        return true;
    }

    return isTwitchSplitLabWindowId(windowId);
}

async function getTwitchLastContentUrl() {
    try {
        const stored = await chrome.storage.local.get("streamShellTwitchLastContentUrl");
        const url = String(stored.streamShellTwitchLastContentUrl || "");
        return isTwitchUrl(url) && !isTwitchDropsUrl(url) ? url : null;
    } catch {
        return null;
    }
}

async function rememberTwitchContentUrl(url) {
    if (!isTwitchUrl(url) || isTwitchDropsUrl(url)) return;
    await chrome.storage.local.set({ streamShellTwitchLastContentUrl: url }).catch(() => {});
}

function getTwitchSplitLabRects() {
    const widthA = Math.floor(ssBackgroundPorts.display.RIGHT.width / 2);
    const widthB = ssBackgroundPorts.display.RIGHT.width - widthA;

    return {
        a: {
            left: ssBackgroundPorts.display.RIGHT.left,
            top: ssBackgroundPorts.display.RIGHT.top,
            width: widthA,
            height: ssBackgroundPorts.display.RIGHT.height
        },
        b: {
            left: ssBackgroundPorts.display.RIGHT.left + widthA,
            top: ssBackgroundPorts.display.RIGHT.top,
            width: widthB,
            height: ssBackgroundPorts.display.RIGHT.height
        }
    };
}

async function getTwitchSplitLabRecord() {
    try {
        const stored = await chrome.storage.local.get(ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY);
        const record = stored[ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY];
        return record && typeof record === "object" ? record : null;
    } catch {
        return null;
    }
}

async function isTwitchSplitLabWindowId(windowId) {
    if (ssBackgroundPorts.admission.shuttingDown || !Number.isInteger(windowId)) return false;

    const record = await getTwitchSplitLabRecord();
    return Array.isArray(record?.windowIds) && record.windowIds.includes(windowId);
}

async function getTwitchSplitLabWindowSnapshot(record = null) {
    const activeRecord = record || await getTwitchSplitLabRecord();
    const ids = Array.isArray(activeRecord?.windowIds)
        ? activeRecord.windowIds.filter(Number.isInteger)
        : [];
    const windows = [];

    for (const id of ids) {
        try {
            windows.push(await chrome.windows.get(id, { populate: true }));
        } catch {
            windows.push(null);
        }
    }

    return windows;
}

async function focusExistingTwitchSplitLab(record, preferredMember = null) {
    const windows = await getTwitchSplitLabWindowSnapshot(record);
    if (windows.length !== 2 || windows.some(window => !Number.isInteger(window?.id))) {
        return false;
    }

    /*
     * Do not resize or navigate the proven Twitch surfaces on resume. The two
     * popups keep their original compositor surfaces while Dashboard/Discord
     * merely cover them. Raise both halves, then focus the requested member.
     * This gives the Landing Twitch/Drops buttons useful focus semantics
     * without replacing either document.
     */
    const preferredIndex = preferredMember === "a"
        ? 0
        : preferredMember === "b"
            ? 1
            : 1;
    const order = preferredIndex === 0 ? [1, 0] : [0, 1];

    for (const index of order) {
        const window = windows[index];
        if (window.state === "minimized") {
            await chrome.windows.update(window.id, { state: "normal" });
        }
        await chrome.windows.update(window.id, { focused: true });
    }

    return true;
}

async function getTwitchSplitMemberTab(record, member) {
    const index = member === "b" ? 1 : 0;
    const windowId = Array.isArray(record?.windowIds) ? record.windowIds[index] : null;
    if (!Number.isInteger(windowId)) return null;

    try {
        const tabs = await chrome.tabs.query({ windowId });
        return tabs.find(tab => tab.active) || tabs[0] || null;
    } catch {
        return null;
    }
}

async function ensureTwitchSplitTarget(record, target) {
    if (!record || record.mode !== "mixed") return false;

    if (target === "drops") {
        const tab = await getTwitchSplitMemberTab(record, "b");
        const currentUrl = String(tab?.url || tab?.pendingUrl || "");
        if (!Number.isInteger(tab?.id)) return false;
        if (!isTwitchDropsUrl(currentUrl)) {
            await chrome.tabs.update(tab.id, { url: ssBackgroundPorts.config.TWITCH_DROPS_URL });
        }
        return true;
    }

    const tab = await getTwitchSplitMemberTab(record, "a");
    const currentUrl = String(tab?.url || tab?.pendingUrl || "");
    if (!Number.isInteger(tab?.id)) return false;

    if (!isTwitchUrl(currentUrl) || isTwitchDropsUrl(currentUrl)) {
        const fallback = (await getTwitchLastContentUrl()) || ssBackgroundPorts.config.TWITCH_HOME_URL;
        await chrome.tabs.update(tab.id, { url: fallback });
    }
    return true;
}

async function markTwitchSplitReuse(record, preferredMember, reason) {
    const next = {
        ...record,
        reuseCount: Number(record?.reuseCount || 0) + 1,
        lastActivatedAt: Date.now(),
        lastFocusedMember: preferredMember === "a" ? "a" : "b",
        lastActivationReason: String(reason || "resume")
    };
    await chrome.storage.local.set({ [ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY]: next });
    return next;
}

async function claimTwitchSplitLabNativeWindow(windowId, member, rect) {
    if (ssBackgroundPorts.admission.shuttingDown || !Number.isInteger(windowId) || !rect) return false;

    if (!(0, ssBackgroundPorts.titlebar.isTitlebarConnected)()) {
        await (0, ssBackgroundPorts.titlebar.ensureTitlebarNative)();
    }
    if (!(0, ssBackgroundPorts.titlebar.isTitlebarTwitchCommandReady)()) return false;

    try {
        const win = await chrome.windows.get(windowId, { populate: true });
        if (!Number.isInteger(win?.id) || win.state === "minimized") return false;

        const tab = win.tabs?.find(candidate => candidate.active) || win.tabs?.[0] || null;
        const titleHint = typeof tab?.title === "string"
            ? tab.title.trim().slice(0, 180)
            : "";
        if (!titleHint) return false;

        return (0, ssBackgroundPorts.titlebar.postTitlebarTwitchWindowClaim)(member, titleHint, rect);
    } catch {
        return false;
    }
}

function scheduleTwitchSplitLabNativeClaims(record) {
    const ids = Array.isArray(record?.windowIds) ? record.windowIds : [];
    const rects = record?.layout || {};
    const members = [
        { id: ids[0], member: "a", rect: rects.a },
        { id: ids[1], member: "b", rect: rects.b }
    ];
    const delays = [0, 100, 250, 500, 900, 1500, 2500, 4000, 6500];

    for (const delay of delays) {
        setTimeout(() => {
            if (ssBackgroundPorts.admission.shuttingDown) return;
            for (const entry of members) {
                claimTwitchSplitLabNativeWindow(entry.id, entry.member, entry.rect).catch(() => {});
            }
        }, delay);
    }
}

async function closeTwitchSplitLab() {
    const record = await getTwitchSplitLabRecord();
    const windowIds = Array.isArray(record?.windowIds)
        ? record.windowIds.filter(Number.isInteger)
        : [];

    /*
     * Clear ownership before removing windows so the generic onRemoved path
     * cannot mistake deliberate lab teardown for a user-closing transition.
     */
    await chrome.storage.local.remove(ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY).catch(() => {});

    for (const windowId of windowIds) {
        await (0, ssBackgroundPorts.windows.safelyRemoveWindow)(windowId);
    }
}

async function createDirectTwitchSplitPopup(url, rect, focused) {
    const win = await chrome.windows.create({
        type: "popup",
        url,
        state: "normal",
        focused,
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height
    });

    if (!Number.isInteger(win?.id)) {
        throw new Error("Opera did not return a Twitch split-lab window id.");
    }

    return win;
}

async function closeManagedTwitchWindowForSplitLab() {
    const windowId = await getTwitchWindowId();
    if (!Number.isInteger(windowId)) return;

    const tabs = await getTwitchWindowTabs(windowId);
    const activeTab = tabs.find(tab => tab.active) || tabs[0] || null;
    const currentUrl = String(activeTab?.url || activeTab?.pendingUrl || "");

    if (isTwitchUrl(currentUrl) && !isTwitchDropsUrl(currentUrl)) {
        await rememberTwitchContentUrl(currentUrl);
    }

    /*
     * Remove logical ownership before the physical popup. The ordinary
     * Twitch-window onRemoved handler would otherwise restore Dashboard while
     * the two replacement lab windows are being created.
     */
    await chrome.storage.local.remove(ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY).catch(() => {});
    await (0, ssBackgroundPorts.windows.safelyRemoveWindow)(windowId);
}

async function getTwitchSplitLabDiagnostics() {
    const record = await getTwitchSplitLabRecord();
    if (!record) {
        return {
            active: false,
            windowCount: 0,
            windows: []
        };
    }

    const ids = Array.isArray(record.windowIds)
        ? record.windowIds.filter(Number.isInteger)
        : [];
    const windows = [];

    for (const id of ids) {
        try {
            const win = await chrome.windows.get(id, { populate: true });
            const tab = win.tabs?.find(candidate => candidate.active) || win.tabs?.[0] || null;
            const automationManaged = await isTwitchSplitLabWindowId(id);
            let automationMarker = false;
            let documentIdentity = null;

            if (Number.isInteger(tab?.id)) {
                const markerResults = await chrome.scripting.executeScript({
                    target: { tabId: tab.id },
                    func: () => document.documentElement?.dataset?.streamShellTwitch === "true"
                }).catch(() => []);
                automationMarker = markerResults.some(result => result?.result === true);

                const identityResults = await chrome.scripting.executeScript({
                    target: { tabId: tab.id },
                    func: () => ({
                        href: location.href,
                        timeOrigin: Number.isFinite(performance.timeOrigin)
                            ? Math.round(performance.timeOrigin)
                            : null,
                        navigationType: performance.getEntriesByType("navigation")?.[0]?.type || null
                    })
                }).catch(() => []);
                documentIdentity = identityResults.find(result => result?.result)?.result || null;
            }

            windows.push({
                id: win.id,
                state: win.state,
                focused: win.focused === true,
                left: win.left,
                top: win.top,
                width: win.width,
                height: win.height,
                automationManaged,
                automationMarker,
                documentIdentity,
                tab: tab
                    ? {
                        id: tab.id,
                        status: tab.status,
                        url: tab.url || tab.pendingUrl || null,
                        title: tab.title || null,
                        audible: tab.audible === true,
                        muted: tab.mutedInfo?.muted === true,
                        discarded: tab.discarded === true
                    }
                    : null
            });
        } catch {
            windows.push({
                id,
                missing: true
            });
        }
    }

    const surfaceState = await chrome.storage.local.get("rightMode").catch(() => ({}));

    return {
        active: true,
        visible: surfaceState.rightMode === "twitch",
        covered: surfaceState.rightMode !== "twitch",
        createdAt: record.createdAt || null,
        urls: record.urls || null,
        layout: record.layout || null,
        mode: record.mode || "mixed",
        lifecycle: record.lifecycle || null,
        nativeTitlebarClaimed: record.nativeTitlebarClaimed || null,
        ...(0, ssBackgroundPorts.titlebar.getTitlebarTwitchClusterDiagnostics)(),
        reuseCount: Number(record.reuseCount || 0),
        lastActivatedAt: record.lastActivatedAt || record.createdAt || null,
        lastFocusedMember: record.lastFocusedMember || null,
        lastActivationReason: record.lastActivationReason || null,
        windowCount: windows.filter(window => window?.missing !== true).length,
        windows
    };
}

async function showTwitchSplitLab(mode = "mixed", preferredMember = null) {
    if (ssBackgroundPorts.admission.shuttingDown) return;

    const profile = await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)().catch(() => null);
    if (profile?.mode === "compact") {
        throw new Error("Twitch split lab is available from the Wide Landing layout.");
    }

    const dashboardId = await (0, ssBackgroundPorts.dashboardSurface.ensureDashboardWindow)();
    await (0, ssBackgroundPorts.discordNative.hideDiscordForDashboard)();
    await (0, ssBackgroundPorts.windows.restoreWindow)(dashboardId, ssBackgroundPorts.display.RIGHT, false);
    await closeManagedTwitchWindowForSplitLab();

    const referenceMode = mode === "reference";
    const requestedMode = referenceMode ? "reference" : "mixed";
    const existing = await getTwitchSplitLabRecord();

    if (existing?.mode === requestedMode) {
        const member = preferredMember === "a" || preferredMember === "b"
            ? preferredMember
            : (existing.lastFocusedMember === "a" ? "a" : "b");

        await chrome.storage.local.set({
            rightMode: "twitch",
            twitchTarget: member === "b" ? "drops" : "resume"
        });

        if (await focusExistingTwitchSplitLab(existing, member)) {
            const reused = await markTwitchSplitReuse(existing, member, "split-button");
            scheduleTwitchSplitLabNativeClaims(reused);
            await (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                source: "background",
                category: "twitch-split-lab",
                action: "resumed",
                provider: "twitch",
                detail: {
                    windowIds: reused.windowIds,
                    mode: reused.mode,
                    preferredMember: member,
                    reuseCount: reused.reuseCount,
                    lifecycle: "persistent-cover-resume"
                }
            }).catch(() => {});
            await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
            return getTwitchSplitLabDiagnostics();
        }
    }

    /* A deliberate mode change or a partially missing pair gets one clean
     * rebuild. Ordinary Dashboard/Discord switches no longer come through here
     * as teardown, so Drops/stream documents survive those transitions. */
    await closeTwitchSplitLab();

    const rects = getTwitchSplitLabRects();
    const urlA = referenceMode
        ? "https://www.twitch.tv/gronkhtv"
        : (await getTwitchLastContentUrl()) || ssBackgroundPorts.config.TWITCH_HOME_URL;
    const urlB = referenceMode
        ? "https://www.twitch.tv/rainbow6"
        : ssBackgroundPorts.config.TWITCH_DROPS_URL;

    let winA = null;
    let winB = null;

    try {
        winA = await createDirectTwitchSplitPopup(urlA, rects.a, false);
        winB = await createDirectTwitchSplitPopup(urlB, rects.b, true);
    } catch (error) {
        if (Number.isInteger(winA?.id)) await (0, ssBackgroundPorts.windows.safelyRemoveWindow)(winA.id);
        if (Number.isInteger(winB?.id)) await (0, ssBackgroundPorts.windows.safelyRemoveWindow)(winB.id);
        throw error;
    }

    const record = {
        createdAt: Date.now(),
        urls: { a: urlA, b: urlB },
        windowIds: [winA.id, winB.id],
        layout: {
            rightPane: { ...ssBackgroundPorts.display.RIGHT },
            a: rects.a,
            b: rects.b
        },
        nativeTitlebarClaimed: "requested",
        lifecycle: "direct-final-geometry+persistent-cover",
        management: "twitch-content-automation+native-cluster",
        mode: requestedMode,
        reuseCount: 0,
        lastActivatedAt: Date.now(),
        lastFocusedMember: preferredMember === "a" ? "a" : "b",
        lastActivationReason: "created"
    };

    await chrome.storage.local.set({
        [ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY]: record,
        rightMode: "twitch",
        twitchTarget: record.lastFocusedMember === "b" ? "drops" : "resume"
    });

    scheduleTwitchSplitLabNativeClaims(record);

    await (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: "background",
        category: "twitch-split-lab",
        action: "created",
        provider: "twitch",
        detail: {
            windowIds: record.windowIds,
            urls: record.urls,
            layout: record.layout,
            nativeTitlebarClaimed: "requested",
            mode: record.mode
        }
    }).catch(() => {});

    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
    return getTwitchSplitLabDiagnostics();
}


let twitchCreationLock = null;

async function ensureTwitchWindow() {
    if (ssBackgroundPorts.admission.shuttingDown) {
        throw new Error("Twitch creation cancelled.");
    }

    if (twitchCreationLock) {
        return twitchCreationLock;
    }

    twitchCreationLock = _ensureTwitchWindow().finally(() => {
        twitchCreationLock = null;
    });

    return twitchCreationLock;
}

async function _ensureTwitchWindow() {
    let windowId = await getTwitchWindowId();

    if (Number.isInteger(windowId)) {
        try {
            await chrome.windows.get(windowId);
            /* Migrate any legacy multi-tab Twitch popup left behind by 0.16.0/
             * 0.16.1 back to the single-visible-tab invariant immediately. */
            await consolidateVisibleTwitchWindow(windowId).catch(() => {});
            return windowId;
        } catch {
            await chrome.storage.local.remove(ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY);
        }
    }

    const win = await chrome.windows.create({
        type: "popup",
        state: "normal",
        focused: false,
        left: ssBackgroundPorts.display.RIGHT.left,
        top: ssBackgroundPorts.display.RIGHT.top,
        width: ssBackgroundPorts.display.RIGHT.width,
        height: ssBackgroundPorts.display.RIGHT.height,
        url: ssBackgroundPorts.config.TWITCH_HOME_URL
    });

    if (!Number.isInteger(win?.id)) {
        throw new Error("Twitch utility window could not be created.");
    }

    windowId = win.id;
    await chrome.storage.local.set({
        [ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY]: windowId
    });

    return windowId;
}

async function getTwitchWindowTabs(windowId) {
    try {
        return await chrome.tabs.query({ windowId });
    } catch {
        return [];
    }
}

async function consolidateVisibleTwitchWindow(windowId) {
    const tabs = await getTwitchWindowTabs(windowId);
    if (!tabs.length) return null;

    const keep =
        tabs.find(tab => tab.active && isTwitchUrl(tab.url || tab.pendingUrl)) ||
        tabs.find(tab => isTwitchUrl(tab.url || tab.pendingUrl)) ||
        tabs[0];

    const extraIds = tabs
        .filter(tab => tab.id !== keep.id)
        .map(tab => tab.id)
        .filter(Number.isInteger);

    if (extraIds.length) {
        await chrome.tabs.remove(extraIds).catch(() => {});
    }

    return keep;
}

async function activateTwitchTargetInMainWindow(windowId, target = "resume") {
    let tab = await consolidateVisibleTwitchWindow(windowId);
    if (!tab?.id) return null;

    const currentUrl = String(tab.url || tab.pendingUrl || "");

    if (target === "drops") {
        if (isTwitchUrl(currentUrl) && !isTwitchDropsUrl(currentUrl)) {
            await rememberTwitchContentUrl(currentUrl);
        }

        if (!isTwitchDropsUrl(currentUrl)) {
            tab = await chrome.tabs.update(tab.id, { url: ssBackgroundPorts.config.TWITCH_DROPS_URL, active: true });
        } else if (!tab.active) {
            tab = await chrome.tabs.update(tab.id, { active: true });
        }
        return tab;
    }

    /* Main Twitch actions are resume/show semantics, not navigation. If the
     * utility is already on a channel, keep that channel exactly where it is.
     * Returning from the Inventory restores the last non-Inventory Twitch URL. */
    if (isTwitchUrl(currentUrl) && !isTwitchDropsUrl(currentUrl)) {
        await rememberTwitchContentUrl(currentUrl);
        if (!tab.active) tab = await chrome.tabs.update(tab.id, { active: true });
        return tab;
    }

    const resumeUrl = await getTwitchLastContentUrl();
    const destination = resumeUrl || ssBackgroundPorts.config.TWITCH_HOME_URL;
    if (currentUrl !== destination) {
        tab = await chrome.tabs.update(tab.id, { url: destination, active: true });
    } else if (!tab.active) {
        tab = await chrome.tabs.update(tab.id, { active: true });
    }

    return tab;
}

async function deactivateTwitchForRightSurface(options = {}) {
    await deactivateTwitchWorkspaceV2(options).catch(() => {});

    const forceMinimize = options.forceMinimize === true;
    const keepActive = await (0, ssBackgroundPorts.twitchSettings.getTwitchSetting)("streamShellTwitchKeepActive", true);

    const splitRecord = await getTwitchSplitLabRecord();
    const splitIds = Array.isArray(splitRecord?.windowIds)
        ? splitRecord.windowIds.filter(Number.isInteger)
        : [];

    if (splitIds.length) {
        if (forceMinimize || !keepActive) {
            for (const windowId of splitIds) {
                await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(windowId);
            }
        }
        /* Wide keep-active mirrors the established single Twitch behavior: do
         * not destroy, park, navigate or resize the Twitch surfaces. Dashboard
         * or Discord simply covers the two warm half-windows. */
    }

    const windowId = await getTwitchWindowId();
    if (!Number.isInteger(windowId)) return;

    if (forceMinimize || !keepActive) {
        await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(windowId);
    }
}

async function syncManagedTwitchTargetFromUrl(windowId, url) {
    if (!Number.isInteger(windowId) || !isTwitchUrl(url)) return;

    const managedWindowId = await getTwitchWindowId();
    if (managedWindowId !== windowId) return;

    const nextTarget = isTwitchDropsUrl(url) ? "drops" : "resume";
    const state = await chrome.storage.local.get(["rightMode", "twitchTarget"]);

    if (state.rightMode !== "twitch" || state.twitchTarget === nextTarget) return;

    await chrome.storage.local.set({ twitchTarget: nextTarget });
    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
}

async function showTwitch(target = "resume") {
    if (ssBackgroundPorts.admission.shuttingDown) return;

    const twitchTarget = target === "drops" ? "drops" : "resume";
    await showTwitchWorkspaceV2(twitchTarget);
}

async function isManagedTwitchWindow(windowId) {
    if (ssBackgroundPorts.admission.shuttingDown || !Number.isInteger(windowId)) return false;

    if ((await getTwitchWindowId()) === windowId) {
        return true;
    }

    if (await isTwitchWorkspaceV2ContentWindowId(windowId)) {
        return true;
    }

    return isTwitchSplitLabWindowId(windowId);
}

function normalizeTwitchRaidGuardMap(value) {
    if (!value || typeof value !== "object") return {};

    /* Migrate the short-lived legacy single-guard shape in place. */
    if (Number.isInteger(value.tabId)) {
        return { [String(value.tabId)]: value };
    }

    const guards = {};
    for (const [key, guard] of Object.entries(value)) {
        if (!guard || typeof guard !== "object" || !Number.isInteger(guard.tabId)) continue;
        guards[String(guard.tabId)] = guard;
    }
    return guards;
}

async function getTwitchRaidGuardMap() {
    const stored = await chrome.storage.session.get(ssBackgroundPorts.config.TWITCH_RAID_GUARD_SESSION_KEY).catch(() => ({}));
    return normalizeTwitchRaidGuardMap(stored[ssBackgroundPorts.config.TWITCH_RAID_GUARD_SESSION_KEY]);
}

async function setTwitchRaidGuardMap(guards) {
    const entries = Object.entries(guards || {});
    if (!entries.length) {
        await chrome.storage.session.remove(ssBackgroundPorts.config.TWITCH_RAID_GUARD_SESSION_KEY).catch(() => {});
        return;
    }
    await chrome.storage.session.set({ [ssBackgroundPorts.config.TWITCH_RAID_GUARD_SESSION_KEY]: Object.fromEntries(entries) });
}

/* v0.20.36: a browser-tab URL change does not reveal whether navigation
 * was a raid or the user's deliberate channel choice. The old 45s session
 * guard force-restored the previous stream and repeatedly trapped the user.
 * Raid protection now cancels ONLY the visible raid UI on the Twitch page;
 * never overwrite a destination URL in the background. Keep this API as a
 * harmless compatibility endpoint for already-open content documents. */
async function armTwitchRaidGuard(_tab, _sourceUrl) {
    return false;
}

async function disarmTwitchRaidGuard(tab) {
    if (!Number.isInteger(tab?.id)) return false;
    const guards = await getTwitchRaidGuardMap();
    const key = String(tab.id);
    if (!guards[key]) return false;
    delete guards[key];
    await setTwitchRaidGuardMap(guards);
    return true;
}


chrome.tabs.onCreated.addListener(tab => {
    adoptTwitchSpawnedTab(tab).catch(() => {});
});

chrome.windows.onCreated.addListener(window => {
    adoptRecentTwitchWindow(window?.id).catch(() => {});
});

if (chrome.webNavigation?.onCreatedNavigationTarget) {
    chrome.webNavigation.onCreatedNavigationTarget.addListener(details => {
        handleTwitchCreatedNavigationTarget(details).catch(() => {});
    });
}

chrome.tabs.onRemoved.addListener(tabId => {
    twitchSpawnCandidates.delete(tabId);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    const urlChanged = typeof changeInfo.url === "string";
    const loadCompleted = changeInfo.status === "complete";
    const muteChanged = Object.prototype.hasOwnProperty.call(changeInfo, "mutedInfo");
    const url = changeInfo.url || tab?.url || tab?.pendingUrl;

    /* Most tab updates are title/favicon/audible noise. Do the expensive
     * workspace/storage lookups only for actual navigation, completed loads or
     * mute-policy changes. */
    if (urlChanged && url) {
        resolveTwitchSpawnCandidate(tabId, url, tab).catch(() => {});
    }

    if (tab?.windowId && urlChanged) {
        getTwitchWindowId()
            .then(windowId => {
                if (windowId === tab.windowId && isTwitchUrl(url) && !isTwitchDropsUrl(url)) {
                    return rememberTwitchContentUrl(url);
                }
            })
            .catch(() => {});
        syncManagedTwitchTargetFromUrl(tab.windowId, url).catch(() => {});
        syncTwitchWorkspaceV2Location(tab).catch(() => {});
    }

    if (tab?.windowId && (urlChanged || loadCompleted || muteChanged)) {
        syncTwitchAutoMuteForTab(tab).catch(() => {});
    }
});

if (chrome.webNavigation?.onHistoryStateUpdated) {
    chrome.webNavigation.onHistoryStateUpdated.addListener(details => {
        if (details.frameId !== 0 || !isTwitchUrl(details.url)) return;
        chrome.tabs.get(details.tabId)
            .then(tab => {
                if (!tab?.windowId) return;
                return Promise.allSettled([
                    syncManagedTwitchTargetFromUrl(tab.windowId, details.url),
                    syncTwitchWorkspaceV2Location({ ...tab, url: details.url })
                ]);
            })
            .catch(() => {});
    });
}

chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;

    if (Object.prototype.hasOwnProperty.call(changes, "streamShellTwitchAutoMute")) {
        reconcileTwitchAudioPolicy().catch(() => {});
    }

    if (Object.prototype.hasOwnProperty.call(changes, "streamShellTwitchKeepActive") && changes.streamShellTwitchKeepActive.newValue === false) {
        chrome.storage.local.get("rightMode")
            .then(state => {
                if (state.rightMode !== "twitch") {
                    return deactivateTwitchForRightSurface({ forceMinimize: true });
                }
            })
            .catch(() => {});
    }

});

/* Remove the obsolete 0.16.0-0.16.2 Inventory worker immediately after
 * an extension upgrade/reload. No Twitch browser window exists solely for
 * auto-claim anymore. */
cleanupLegacyTwitchDropsWorker().catch(() => {});

/* Reconcile an already-open managed Twitch window after extension reload. */
reconcileTwitchAudioPolicy().catch(() => {});
const TWITCH_WORKSPACE_V2_CAPTION_OVERLAP = 20;

function getTwitchWorkspaceV2Rects() {
    const leftWidth = Math.floor(ssBackgroundPorts.display.RIGHT.width / 2);
    const rightWidth = ssBackgroundPorts.display.RIGHT.width - leftWidth;
    const topHeight = Math.floor(ssBackgroundPorts.display.RIGHT.height / 2);
    const bottomHeight = ssBackgroundPorts.display.RIGHT.height - topHeight;
    const overlap = Math.min(TWITCH_WORKSPACE_V2_CAPTION_OVERLAP, Math.max(0, topHeight - 1));
    const upperHeight = topHeight + overlap;
    const lowerTop = ssBackgroundPorts.display.RIGHT.top + topHeight - overlap;
    const lowerHeight = bottomHeight + overlap;

    return {
        a: { left: ssBackgroundPorts.display.RIGHT.left, top: ssBackgroundPorts.display.RIGHT.top, width: leftWidth, height: upperHeight },
        b: { left: ssBackgroundPorts.display.RIGHT.left + leftWidth, top: ssBackgroundPorts.display.RIGHT.top, width: rightWidth, height: upperHeight },
        c: { left: ssBackgroundPorts.display.RIGHT.left, top: lowerTop, width: leftWidth, height: lowerHeight },
        d: { left: ssBackgroundPorts.display.RIGHT.left + leftWidth, top: lowerTop, width: rightWidth, height: lowerHeight }
    };
}

/*
 * ============================================================
 * TWITCH WORKSPACE V2 — DIRECT 4-SLOT WINDOW COMPOSITOR
 * ============================================================
 *
 * The 0.18.34-0.18.37 experiments proved that Opera GX reliably renders
 * multiple Twitch documents when every popup is born directly at its final
 * geometry and is never parked/resized as part of normal surface switching.
 *
 * V2 makes that lifecycle the product architecture:
 *   - four fixed content slots (A-D), each backed by at most one real Twitch
 *     popup window;
 *   - empty slots own no browser window at all;
 *   - Dashboard/Discord only cover live Twitch windows;
 *   - normal Twitch pages stay real top-level Twitch pages;
 *   - stream slots get content-side cleanup instead of iframe embedding;
 *   - audio mute is owned per slot and persists across Twitch navigation.
 *
 * Normal surface switching never resizes content windows. Reassigning a slot
 * navigates the existing tab by explicit user action; pane fullscreen is the
 * only deliberate geometry transition and restores the exact 2x2 slot bounds.
 */

const TWITCH_WORKSPACE_V2_VERSION = 7;
const TWITCH_WORKSPACE_V2_LIFECYCLE = "direct-final-geometry-4slot+persistent-controllers+caption-overlap-20+chatless-audio+acknowledged-claims+z-order-repair+surface-wake+pane-fullscreen";
const TWITCH_WORKSPACE_V2_SLOT_IDS = Object.freeze(["a", "b", "c", "d"]);
const TWITCH_WORKSPACE_V2_STREAM_REFRESH_ALARM_PREFIX = "streamShellTwitchWorkspaceStreamRefresh:";
const TWITCH_WORKSPACE_V2_STREAM_REFRESH_MINUTES = 60;
const TWITCH_WORKSPACE_V2_STREAM_REFRESH_STAGGER_MINUTES = 3;
const TWITCH_WORKSPACE_V2_STREAM_REFRESH_DEFER_MINUTES = 10;
const TWITCH_WORKSPACE_V2_PANE_CAPTION_FALLBACK = 34;
const twitchWorkspaceV2NativeCaptionHeights = new Map();

/* v0.20.34: actual top-frame document navigation audit. A visually reflowing
 * Twitch SPA is NOT necessarily a reload. Track browser commits separately
 * from HUD initialization, and include only bounded counts in Diagnostics.
 * MV3 worker restarts clear this in-memory history by design. */
const twitchWorkspaceV2NavigationAudit = new Map();
const TWITCH_WORKSPACE_V2_NAV_AUDIT_MAX_TABS = 64;
const twitchWorkspaceV2NavAuditStartedAt = Date.now();

function trackTwitchWorkspaceV2TopLevelCommit(details) {
    if (!Number.isInteger(details?.tabId) || details.frameId !== 0 ||
        !isTwitchUrl(details.url)) return false;
    const previous = twitchWorkspaceV2NavigationAudit.get(details.tabId);
    const transition = String(details.transitionType || "unknown");
    const modifiers = Array.isArray(details.transitionQualifiers) ? details.transitionQualifiers : [];
    const changedAt = Number.isFinite(details.timeStamp) ? details.timeStamp : Date.now();
    const entry = {
        observedCommits: (previous?.observedCommits || 0) + 1,
        observedReloads: (previous?.observedReloads || 0) + (transition === "reload" ? 1 : 0),
        clientRedirects: (previous?.clientRedirects || 0) + (modifiers.includes("client_redirect") ? 1 : 0),
        lastTransitionType: transition,
        lastCommittedAt: changedAt,
        firstSeenAt: previous?.firstSeenAt || changedAt
    };
    // Move re-used tabs to the end so old tabs are the first to evict.
    twitchWorkspaceV2NavigationAudit.delete(details.tabId);
    twitchWorkspaceV2NavigationAudit.set(details.tabId, entry);
    if (twitchWorkspaceV2NavigationAudit.size > TWITCH_WORKSPACE_V2_NAV_AUDIT_MAX_TABS) {
        twitchWorkspaceV2NavigationAudit.delete(twitchWorkspaceV2NavigationAudit.keys().next().value);
    }
    if (transition === "reload") {
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({source:"background", category:"twitch-workspace-v2",
            action:"document-reloaded", provider:"twitch", detail:{tabId:details.tabId}}).catch(() => {});
    }
    return true;
}

function getTwitchWorkspaceV2NavigationAudit(tabId) {
    return {
        trackingSince: twitchWorkspaceV2NavAuditStartedAt,
        tracked: Number.isInteger(tabId) && twitchWorkspaceV2NavigationAudit.has(tabId),
        ...(Number.isInteger(tabId) ? twitchWorkspaceV2NavigationAudit.get(tabId) || {} : {})
    };
}

if (chrome.webNavigation?.onCommitted) {
    chrome.webNavigation.onCommitted.addListener(details => {
        trackTwitchWorkspaceV2TopLevelCommit(details);
    });
}

function rememberTwitchWorkspaceV2NativeCaption(message) {
    const member = String(message?.member || "").trim().toLowerCase();
    const height = Number(message?.titlebarHeight);
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(member) || !Number.isFinite(height)) return false;
    if (height < 8 || height > 96) return false;
    twitchWorkspaceV2NativeCaptionHeights.set(member, Math.round(height));
    return true;
}

function getTwitchWorkspaceV2PaneCaptionOverscan(slotId) {
    const measured = Number(twitchWorkspaceV2NativeCaptionHeights.get(slotId));
    if (Number.isFinite(measured) && measured >= 8 && measured <= 96) return Math.round(measured);
    return TWITCH_WORKSPACE_V2_PANE_CAPTION_FALLBACK;
}

function twitchWorkspaceV2EmptySlot(id) {
    return {
        id,
        kind: "empty",
        kindSource: "auto",
        url: null,
        label: `Slot ${id.toUpperCase()}`,
        audioMuted: true,
        raidProtectionEnabled: false,
        windowId: null,
        tabId: null,
        createdAt: null,
        updatedAt: Date.now()
    };
}

function twitchWorkspaceV2ControllerUrl(slotId) {
    const id = TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId) ? slotId : "a";
    return `${ssBackgroundPorts.config.TWITCH_WORKSPACE_SLOT_URL}?slot=${encodeURIComponent(id)}`;
}

function twitchWorkspaceV2StreamRefreshAlarmName(slotId) {
    return `${TWITCH_WORKSPACE_V2_STREAM_REFRESH_ALARM_PREFIX}${slotId}`;
}

async function scheduleTwitchWorkspaceV2StreamRefresh(slotId, delayMinutes = null) {
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId)) return false;
    const index = TWITCH_WORKSPACE_V2_SLOT_IDS.indexOf(slotId);
    const firstDelay = Number.isFinite(delayMinutes)
        ? Math.max(1, Number(delayMinutes))
        : TWITCH_WORKSPACE_V2_STREAM_REFRESH_MINUTES +
            index * TWITCH_WORKSPACE_V2_STREAM_REFRESH_STAGGER_MINUTES;
    chrome.alarms.create(twitchWorkspaceV2StreamRefreshAlarmName(slotId), {
        delayInMinutes: firstDelay,
        periodInMinutes: TWITCH_WORKSPACE_V2_STREAM_REFRESH_MINUTES
    });
    return true;
}

async function syncTwitchWorkspaceV2StreamRefreshAlarms(record = null) {
    const current = record || await getTwitchWorkspaceV2Record();
    // The four independent per-slot alarms can be checked concurrently.
    // Serial get() calls used to add measurable latency (567ms in v0.20.34)
    // during the already expensive cold four-window Twitch handoff.
    await Promise.all(TWITCH_WORKSPACE_V2_SLOT_IDS.map(async slotId => {
        const name = twitchWorkspaceV2StreamRefreshAlarmName(slotId);
        const slot = current?.slots?.[slotId];
        const shouldRefresh = slot?.kind === "stream" && isTwitchUrl(slot?.url);
        const existing = await chrome.alarms.get(name).catch(() => null);
        if (shouldRefresh) {
            if (!existing) await scheduleTwitchWorkspaceV2StreamRefresh(slotId);
        } else if (existing) {
            await chrome.alarms.clear(name).catch(() => {});
        }
    }));
}

async function handleTwitchWorkspaceV2StreamRefreshAlarm(alarm) {
    const name = String(alarm?.name || "");
    if (!name.startsWith(TWITCH_WORKSPACE_V2_STREAM_REFRESH_ALARM_PREFIX)) return;

    const slotId = name.slice(TWITCH_WORKSPACE_V2_STREAM_REFRESH_ALARM_PREFIX.length);
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId) || ssBackgroundPorts.admission.shuttingDown) return;

    const record = await getTwitchWorkspaceV2Record();
    const slot = record?.slots?.[slotId];
    if (!slot || slot.kind !== "stream" || !isTwitchUrl(slot.url)) {
        await chrome.alarms.clear(name).catch(() => {});
        return;
    }

    const win = await getTwitchWorkspaceV2Window(slot.windowId);
    const tab = win?.tabs?.find(candidate => candidate.active) || win?.tabs?.[0] || null;
    if (!Number.isInteger(tab?.id)) return;

    /* Maintenance must not yank an actively used Twitch pane out from under the
     * user. If this slot is focused/fullscreen, retry in ten minutes. Covered
     * background streams can refresh immediately. */
    const surface = await chrome.storage.local.get("rightMode").catch(() => ({}));
    if (record.paneFullscreenSlot === slotId || (surface.rightMode === "twitch" && win.focused === true)) {
        await scheduleTwitchWorkspaceV2StreamRefresh(
            slotId,
            TWITCH_WORKSPACE_V2_STREAM_REFRESH_DEFER_MINUTES
        );
        return;
    }

    await chrome.tabs.reload(tab.id).catch(() => {});
    await chrome.tabs.update(tab.id, { autoDiscardable: false }).catch(() => {});

    await (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: "background",
        category: "twitch-workspace-v2",
        action: "maintenance-reload",
        provider: "twitch",
        detail: { slotId, intervalMinutes: TWITCH_WORKSPACE_V2_STREAM_REFRESH_MINUTES }
    }).catch(() => {});
}

function isTwitchWorkspaceV2ControllerUrl(url) {
    try {
        const parsed = new URL(String(url || ""));
        const base = new URL(ssBackgroundPorts.config.TWITCH_WORKSPACE_SLOT_URL);
        return parsed.origin === base.origin && parsed.pathname === base.pathname;
    } catch {
        return false;
    }
}

function twitchWorkspaceV2ChannelFromUrl(url) {
    const key = twitchChannelKey(url);
    return key || null;
}

function inferTwitchWorkspaceV2Kind(url) {
    if (!isTwitchUrl(url)) return "page";
    try {
        const parsed = new URL(url);
        const segments = parsed.pathname.split("/").filter(Boolean);
        /* Auto-cleanup is intentionally conservative: only a bare channel root
         * is a stream surface. /channel/videos, /about, Drops, directories and
         * every other Twitch route stay ordinary pages unless the user
         * explicitly marks the slot as Stream. */
        return segments.length === 1 && twitchWorkspaceV2ChannelFromUrl(url)
            ? "stream"
            : "page";
    } catch {
        return "page";
    }
}

function normalizeTwitchWorkspaceV2Input(input, preferredKind = null) {
    const raw = String(input || "").trim();
    if (!raw) return null;

    let url = raw;
    if (!/^https?:\/\//i.test(raw)) {
        const compact = raw.replace(/^@/, "").replace(/^\/+|\/+$/g, "");
        if (!compact || /\s/.test(compact)) return null;
        url = `https://www.twitch.tv/${compact}`;
    }

    try {
        const parsed = new URL(url);
        if (parsed.protocol !== "https:" || !/(^|\.)twitch\.tv$/i.test(parsed.hostname)) {
            return null;
        }
        parsed.hash = "";
        const normalized = parsed.toString();
        const explicitKind = preferredKind === "page" || preferredKind === "stream";
        return {
            url: normalized,
            kind: explicitKind ? preferredKind : inferTwitchWorkspaceV2Kind(normalized),
            kindSource: explicitKind ? "explicit" : "auto",
            channel: twitchWorkspaceV2ChannelFromUrl(normalized)
        };
    } catch {
        return null;
    }
}

async function readTwitchWorkspaceV2Record() {
    const key = ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY;
    const { [key]: record } = await chrome.storage.local.get(key);
    return record && typeof record === "object" ? record : null;
}

function isLegacyTwitchWorkspaceV2Record(record) {
    return Number.isInteger(record?.version) && record.version >= 1 && record.version <= 6;
}

async function getTwitchWorkspaceV2Record() {
    try {
        const record = await readTwitchWorkspaceV2Record();
        if (record?.version === TWITCH_WORKSPACE_V2_VERSION) return record;
        return isLegacyTwitchWorkspaceV2Record(record) ? await migrateLegacyTwitchWorkspaceV2Record(record) : null;
    } catch {
        return null;
    }
}

let twitchWorkspaceV2LegacyMigration = null;

function migrateLegacyTwitchWorkspaceV2Record(record) {
    twitchWorkspaceV2LegacyMigration ??= upgradeLegacyTwitchWorkspaceV2Record(record).finally(() => {
        twitchWorkspaceV2LegacyMigration = null;
    });
    return twitchWorkspaceV2LegacyMigration;
}

async function upgradeLegacyTwitchWorkspaceV2Record(record) {
    const retiredIds = new Set();
    let upgraded = { ...record, version: TWITCH_WORKSPACE_V2_VERSION, lifecycle: TWITCH_WORKSPACE_V2_LIFECYCLE };
    if (record.version === 6) {
        // v6 already has the current grid. Keep its browser window and tab IDs.
        upgraded.paneFullscreenSlot = null;
    } else {
        // Older grids need new windows. Read mute state before detaching the old IDs.
        const slots = { ...record.slots };
        for (const id of TWITCH_WORKSPACE_V2_SLOT_IDS) {
            const previous = record.slots?.[id] || twitchWorkspaceV2EmptySlot(id);
            const liveWindow = await getTwitchWorkspaceV2Window(previous.windowId);
            const liveTab = liveWindow?.tabs?.find(candidate => candidate.active) || liveWindow?.tabs?.[0];
            const observedMuted = liveTab?.mutedInfo?.muted;
            const audioMuted = typeof previous.audioMuted === "boolean" ? previous.audioMuted
                : (typeof observedMuted === "boolean" ? observedMuted : true);
            if (Number.isInteger(previous.windowId)) retiredIds.add(previous.windowId);
            slots[id] = { ...previous, audioMuted, windowId: null, tabId: null, updatedAt: Date.now() };
        }
        if (Number.isInteger(record.chat?.windowId)) retiredIds.add(record.chat.windowId);
        upgraded = {
            ...upgraded,
            lifecycle: "direct-final-geometry-4slot+persistent-controllers+caption-overlap-20+chatless-audio",
            slots,
            chat: null
        };
    }

    const committed = await queueTwitchWorkspaceV2RecordWrite(async () => {
        const current = await readTwitchWorkspaceV2Record();
        if (current?.version !== record.version) {
            return { record: current?.version === TWITCH_WORKSPACE_V2_VERSION ? current : null, migrated: false };
        }
        const next = { ...upgraded, updatedAt: Date.now() };
        await writeTwitchWorkspaceV2Record(next);
        return { record: next, migrated: true };
    });
    if (committed.migrated) {
        await Promise.allSettled([...retiredIds].map(id => (0, ssBackgroundPorts.windows.safelyRemoveWindow)(id)));
    }
    return committed.record;
}

function writeTwitchWorkspaceV2Record(record) {
    return chrome.storage.local.set({ [ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY]: record });
}

async function setTwitchWorkspaceV2Record(record, broadcast = true) {
    const next = {
        ...record,
        version: TWITCH_WORKSPACE_V2_VERSION,
        lifecycle: TWITCH_WORKSPACE_V2_LIFECYCLE,
        updatedAt: Date.now()
    };
    await writeTwitchWorkspaceV2Record(next);
    if (broadcast) await (0, ssBackgroundPorts.stateNotifications.broadcastState)().catch(() => {});
    return next;
}

// Keep each queued read and write together. Browser window and tab work stays outside.
let twitchWorkspaceV2RecordQueue = Promise.resolve();

function queueTwitchWorkspaceV2RecordWrite(operation) {
    const result = twitchWorkspaceV2RecordQueue.then(operation);
    twitchWorkspaceV2RecordQueue = result.catch(() => {});
    return result;
}

async function withTwitchWorkspaceV2RecordWrite(operation) {
    const result = await queueTwitchWorkspaceV2RecordWrite(async () => {
        const current = await readTwitchWorkspaceV2Record();
        if (isLegacyTwitchWorkspaceV2Record(current)) return { legacy: current };
        return { value: await operation(current?.version === TWITCH_WORKSPACE_V2_VERSION ? current : null) };
    });
    if (!result.legacy) return result.value;

    // Migration takes the same queue to commit. Release it before awaiting migration.
    await migrateLegacyTwitchWorkspaceV2Record(result.legacy);
    return queueTwitchWorkspaceV2RecordWrite(async () => {
        const current = await readTwitchWorkspaceV2Record();
        return operation(current?.version === TWITCH_WORKSPACE_V2_VERSION ? current : null);
    });
}

function updateTwitchWorkspaceV2Record(change) {
    return withTwitchWorkspaceV2RecordWrite(async current => {
        if (!current || ssBackgroundPorts.admission.shuttingDown) return null;
        const next = change(current);
        return next && next !== current ? setTwitchWorkspaceV2Record(next, false) : next;
    });
}

let twitchWorkspaceV2PendingFocus = null;
let twitchWorkspaceV2FocusWriteRunning = false;

function rememberTwitchWorkspaceV2Focus(slotId, windowId) {
    twitchWorkspaceV2PendingFocus = { slotId, windowId };
    if (twitchWorkspaceV2FocusWriteRunning) return;
    twitchWorkspaceV2FocusWriteRunning = true;
    void persistTwitchWorkspaceV2Focus();
}

async function persistTwitchWorkspaceV2Focus() {
    try {
        const key = ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY;
        while (twitchWorkspaceV2PendingFocus && !ssBackgroundPorts.admission.shuttingDown) {
            const { slotId, windowId } = twitchWorkspaceV2PendingFocus;
            twitchWorkspaceV2PendingFocus = null;
            try {
                await queueTwitchWorkspaceV2RecordWrite(async () => {
                    if (ssBackgroundPorts.admission.shuttingDown || twitchWorkspaceV2PendingFocus) return;
                    // Passive focus must not trigger schema migration or replay a cached record.
                    const { [key]: record } = await chrome.storage.local.get(key);
                    if (ssBackgroundPorts.admission.shuttingDown || twitchWorkspaceV2PendingFocus ||
                        record?.version !== TWITCH_WORKSPACE_V2_VERSION ||
                        record.slots?.[slotId]?.windowId !== windowId || record.selectedSlot === slotId) return;
                    await setTwitchWorkspaceV2Record({ ...record, selectedSlot: slotId }, false);
                });
            } catch { /* Explicit navigation can still select the slot. */ }
        }
    } finally {
        twitchWorkspaceV2PendingFocus = null;
        twitchWorkspaceV2FocusWriteRunning = false;
    }
}

async function createInitialTwitchWorkspaceV2Record() {
    const last = (await getTwitchLastContentUrl()) || ssBackgroundPorts.config.TWITCH_HOME_URL;
    const slots = {};
    for (const id of TWITCH_WORKSPACE_V2_SLOT_IDS) slots[id] = twitchWorkspaceV2EmptySlot(id);

    slots.a = {
        ...slots.a,
        kind: inferTwitchWorkspaceV2Kind(last),
        kindSource: "auto",
        url: last,
        label: twitchWorkspaceV2ChannelFromUrl(last) || "Twitch"
    };
    slots.b = {
        ...slots.b,
        kind: "page",
        kindSource: "auto",
        url: ssBackgroundPorts.config.TWITCH_DROPS_URL,
        label: "Drops"
    };

    return {
        version: TWITCH_WORKSPACE_V2_VERSION,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        lifecycle: TWITCH_WORKSPACE_V2_LIFECYCLE,
        selectedSlot: "a",
        activationCount: 0,
        paneFullscreenSlot: null,
        slots,
        chat: null
    };
}

async function migrateIntoTwitchWorkspaceV2() {
    let record = await getTwitchWorkspaceV2Record();
    if (record) return record;

    /* Retire the 0.18.34-0.18.37 lab pair exactly once. Its direct-window
     * findings survive here, but its mixed/reference state machine does not. */
    await closeTwitchSplitLab().catch(() => {});
    await closeManagedTwitchWindowForSplitLab().catch(() => {});

    const initial = await createInitialTwitchWorkspaceV2Record();
    return withTwitchWorkspaceV2RecordWrite(current => {
        if (ssBackgroundPorts.admission.shuttingDown) throw new Error("Stream Shell is shutting down.");
        return current || setTwitchWorkspaceV2Record(initial, false);
    });
}

async function isTwitchWorkspaceV2WindowId(windowId) {
    if (ssBackgroundPorts.admission.shuttingDown || !Number.isInteger(windowId)) return false;
    const record = await getTwitchWorkspaceV2Record();
    if (!record) return false;

    return TWITCH_WORKSPACE_V2_SLOT_IDS.some(id => record.slots?.[id]?.windowId === windowId);
}

async function isTwitchWorkspaceV2ContentWindowId(windowId) {
    if (ssBackgroundPorts.admission.shuttingDown || !Number.isInteger(windowId)) return false;
    const record = await getTwitchWorkspaceV2Record();
    if (!record) return false;
    return TWITCH_WORKSPACE_V2_SLOT_IDS.some(id => record.slots?.[id]?.windowId === windowId);
}

async function getTwitchWorkspaceV2AudioPolicy(windowId) {
    if (ssBackgroundPorts.admission.shuttingDown || !Number.isInteger(windowId)) return null;
    const record = await getTwitchWorkspaceV2Record();
    if (!record) return null;
    const slotId = getTwitchWorkspaceV2SlotByWindowId(record, windowId);
    if (!slotId) return null;
    return {
        slotId,
        muted: record.slots?.[slotId]?.audioMuted !== false
    };
}

function getTwitchWorkspaceV2SlotByWindowId(record, windowId) {
    if (!record || !Number.isInteger(windowId)) return null;
    for (const id of TWITCH_WORKSPACE_V2_SLOT_IDS) {
        if (record.slots?.[id]?.windowId === windowId) return id;
    }
    return null;
}

async function getTwitchWorkspaceV2Window(windowId) {
    if (!Number.isInteger(windowId)) return null;
    try {
        return await chrome.windows.get(windowId, { populate: true });
    } catch {
        return null;
    }
}

async function getTwitchWorkspaceV2SlotTab(slot) {
    if (!Number.isInteger(slot?.windowId)) return null;
    const win = await getTwitchWorkspaceV2Window(slot.windowId);
    return win?.tabs?.find(tab => tab.active) || win?.tabs?.[0] || null;
}

async function createTwitchWorkspaceV2Popup(url, rect, focused = false) {
    const win = await chrome.windows.create({
        type: "popup",
        url,
        state: "normal",
        focused,
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height
    });

    if (!Number.isInteger(win?.id)) {
        throw new Error("Opera did not return a Twitch workspace window id.");
    }
    return win;
}

async function ensureTwitchWorkspaceV2Slot(record, slotId, focused = false) {
    const slot = record?.slots?.[slotId];
    if (!slot) return { record, window: null };

    const empty = slot.kind === "empty" || !isTwitchUrl(slot.url);
    const desiredUrl = empty
        ? twitchWorkspaceV2ControllerUrl(slotId)
        : slot.url;

    const existing = await getTwitchWorkspaceV2Window(slot.windowId);
    if (existing?.id) {
        if (existing.state === "minimized") {
            await chrome.windows.update(existing.id, { state: "normal" }).catch(() => {});
        }

        const tab = existing.tabs?.find(candidate => candidate.active) || existing.tabs?.[0] || null;
        if (Number.isInteger(tab?.id)) {
            const currentUrl = String(tab.url || tab.pendingUrl || "");
            if (empty && !isTwitchWorkspaceV2ControllerUrl(currentUrl)) {
                await chrome.tabs.update(tab.id, { url: desiredUrl, active: true }).catch(() => {});
            }
            const tabPatch = { autoDiscardable: false };
            if (!empty) tabPatch.muted = slot.audioMuted !== false;
            await chrome.tabs.update(tab.id, tabPatch).catch(() => {});
        }

        if (focused) {
            await chrome.windows.update(existing.id, { focused: true }).catch(() => {});
        }

        const tabId = Number.isInteger(tab?.id) ? tab.id : slot.tabId;
        if (slot.tabId !== tabId) {
            const next = await updateTwitchWorkspaceV2Record(current => {
                const liveSlot = current.slots?.[slotId];
                if (!liveSlot || liveSlot.windowId !== existing.id) return null;
                return {
                    ...current,
                    slots: {
                        ...current.slots,
                        [slotId]: { ...liveSlot, tabId, updatedAt: Date.now() }
                    }
                };
            });
            return { record: next || record, window: next ? existing : null };
        }
        return { record, window: existing };
    }

    const rect = (0, ssBackgroundPorts.twitchGeometry.getTwitchWorkspaceV2Rects)()[slotId];
    const win = await createTwitchWorkspaceV2Popup(desiredUrl, rect, focused);
    const tab = win.tabs?.find(candidate => candidate.active) || win.tabs?.[0] || null;
    if (Number.isInteger(tab?.id)) {
        const tabPatch = { autoDiscardable: false };
        if (!empty) tabPatch.muted = slot.audioMuted !== false;
        await chrome.tabs.update(tab.id, tabPatch).catch(() => {});
    }

    const next = await updateTwitchWorkspaceV2Record(current => {
        const liveSlot = current.slots?.[slotId];
        if (!liveSlot || liveSlot.windowId !== slot.windowId ||
            liveSlot.url !== slot.url || liveSlot.kind !== slot.kind) return null;
        return {
            ...current,
            slots: {
                ...current.slots,
                [slotId]: {
                    ...liveSlot,
                    windowId: win.id,
                    tabId: Number.isInteger(tab?.id) ? tab.id : null,
                    createdAt: liveSlot.createdAt || Date.now(),
                    updatedAt: Date.now()
                }
            }
        };
    }).catch(async error => {
        await (0, ssBackgroundPorts.windows.safelyRemoveWindow)(win.id);
        throw error;
    });
    if (!next) {
        await (0, ssBackgroundPorts.windows.safelyRemoveWindow)(win.id);
        return { record: (await getTwitchWorkspaceV2Record()) || record, window: null };
    }

    // A replacement Chromium window must acquire its own native HWND mapping.
    resetTwitchWorkspaceV2ClaimCache(slot.windowId);
    twitchWorkspaceV2ForceRebindIds.add(win.id);
    return { record: next, window: win };
}

/* A native claim is NOT a completed mapping until the helper acknowledges it.
 * Previously we cached the chrome.windows ID immediately after postMessage;
 * a title/geometry race or native timeout then stranded that Twitch window
 * underneath Opera for the lifetime of the service worker. */
const twitchWorkspaceV2ClaimStates = new Map();
const twitchWorkspaceV2ClaimRequests = new Map();
// Window creation is a change of identity, not an ordinary idempotent renewal.
const twitchWorkspaceV2ForceRebindIds = new Set();
const TWITCH_WORKSPACE_V2_CLAIM_RETRY_MS = 9000;
let twitchWorkspaceV2ClaimGeneration = 0;
let twitchWorkspaceV2ClaimAuditRunning = false;

/** Read-only diagnostic projection. No storage, IPC, timers or window actions.
 * @param {number} windowId Chromium window ID (not a native HWND).
 * @returns {Readonly<object>|null} Detached current claim summary, or null.
 */
function getTwitchWorkspaceV2ClaimSnapshot(windowId) {
    if (!Number.isInteger(windowId)) return null;
    const claim = twitchWorkspaceV2ClaimStates.get(windowId);
    if (!claim) return null;
    const now = Date.now();
    return Object.freeze({
        phase: claim.phase,
        member: claim.member,
        attempts: claim.attempts,
        sentAgoMs: Math.max(0, now - claim.sentAt),
        acknowledgedAgoMs: claim.acknowledgedAt
            ? Math.max(0, now - claim.acknowledgedAt) : null,
        forceRebindPending: twitchWorkspaceV2ForceRebindIds.has(windowId)
    });
}

function resetTwitchWorkspaceV2ClaimCache(windowId = null) {
    if (Number.isInteger(windowId)) {
        twitchWorkspaceV2ClaimStates.delete(windowId);
        return;
    }
    twitchWorkspaceV2ClaimStates.clear();
}

function acknowledgeTwitchWorkspaceV2Claim(message) {
    if (message?.layoutProfile !== "wide" || message?.side !== "right" || message?.mode !== "twitch") return;
    const member = String(message.member || "").toLowerCase();
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(member)) return;
    for (const [windowId, state] of twitchWorkspaceV2ClaimStates) {
        if (state.member !== member || state.phase !== "pending") continue;
        // Old helper versions can acknowledge a live but obsolete HWND as a
        // renewal. Do not mark a new popup claimed until native confirms rebind.
        if (Number.isInteger(message.browserWindowId) && message.browserWindowId !== windowId) continue;
        if (twitchWorkspaceV2ForceRebindIds.has(windowId) &&
            (message.rebound !== true || message.browserWindowId !== windowId)) continue;
        twitchWorkspaceV2ForceRebindIds.delete(windowId);
        twitchWorkspaceV2ClaimStates.set(windowId, { ...state, phase: "confirmed", acknowledgedAt: Date.now() });
        return;
    }
}

function invalidateTwitchWorkspaceV2Claim(message) {
    if (message?.layoutProfile !== "wide" || message?.side !== "right" || message?.mode !== "twitch") return;
    const member = String(message.member || "").toLowerCase();
    for (const [windowId, state] of twitchWorkspaceV2ClaimStates) {
        if (state.member === member) twitchWorkspaceV2ClaimStates.delete(windowId);
    }
}

async function claimTwitchWorkspaceV2WindowById(windowId) {
    if (ssBackgroundPorts.admission.shuttingDown || !Number.isInteger(windowId)) return false;
    const record = await getTwitchWorkspaceV2Record();
    if (!record) return false;
    const member = getTwitchWorkspaceV2SlotByWindowId(record, windowId);
    if (!member) return false;
    const rect = (0, ssBackgroundPorts.twitchGeometry.getTwitchWorkspaceV2Rects)()[member];
    return claimTwitchWorkspaceV2Window(windowId, member, rect);
}

async function claimTwitchWorkspaceV2Window(windowId, member, rect) {
    if (ssBackgroundPorts.admission.shuttingDown || !Number.isInteger(windowId) || !rect) return false;
    const pending = twitchWorkspaceV2ClaimRequests.get(windowId);
    if (pending) return pending;
    const task = postTwitchWorkspaceV2WindowClaim(windowId, member, rect);
    twitchWorkspaceV2ClaimRequests.set(windowId, task);
    try {
        return await task;
    } finally {
        if (twitchWorkspaceV2ClaimRequests.get(windowId) === task) {
            twitchWorkspaceV2ClaimRequests.delete(windowId);
        }
    }
}

async function postTwitchWorkspaceV2WindowClaim(windowId, member, rect) {
    const prior = twitchWorkspaceV2ClaimStates.get(windowId);
    const forceRebind = twitchWorkspaceV2ForceRebindIds.has(windowId);
    if (!forceRebind && prior?.member === member && prior.phase === "confirmed") return true;
    if (!(0, ssBackgroundPorts.titlebar.isTitlebarConnected)()) await (0, ssBackgroundPorts.titlebar.ensureTitlebarNative)();
    if (!(0, ssBackgroundPorts.titlebar.isTitlebarTwitchCommandReady)()) return false;

    try {
        const win = await chrome.windows.get(windowId, { populate: true });
        if (!Number.isInteger(win?.id) || win.state === "minimized") return false;
        const tab = win.tabs?.find(candidate => candidate.active) || win.tabs?.[0] || null;
        const titleHint = typeof tab?.title === "string" ? tab.title.trim().slice(0, 180) : "";
        if (!titleHint) return false;

        /* A newly available real page title may replace the provisional
         * Twitch/slot title while native is still resolving the HWND. */
        const now = Date.now();
        if (prior?.member === member && prior.phase === "pending" &&
            prior.titleHint === titleHint && now - prior.sentAt < TWITCH_WORKSPACE_V2_CLAIM_RETRY_MS) {
            return false;
        }

        const sent = (0, ssBackgroundPorts.titlebar.postTitlebarTwitchWindowClaim)(
            member, titleHint, rect, {browserWindowId: windowId, forceRebind}
        );
        if (!sent) return false;
        twitchWorkspaceV2ClaimStates.set(windowId, {
            member, phase: "pending", sentAt: now, titleHint,
            attempts: (prior?.attempts || 0) + 1
        });
        return true;
    } catch {
        return false;
    }
}

function scheduleTwitchWorkspaceV2Claims(record) {
    const generation = ++twitchWorkspaceV2ClaimGeneration;
    const rects = (0, ssBackgroundPorts.twitchGeometry.getTwitchWorkspaceV2Rects)();
    const members = TWITCH_WORKSPACE_V2_SLOT_IDS
        .map(member => ({ member, windowId: record?.slots?.[member]?.windowId, rect: rects[member] }))
        .filter(entry => Number.isInteger(entry.windowId));

    /* Fast first pass plus one late-title pass. Unacknowledged members are
     * subsequently recovered by the slow titlebar heartbeat audit. */
    for (const delay of [0, 700, 1800]) {
        setTimeout(() => {
            if (ssBackgroundPorts.admission.shuttingDown || generation !== twitchWorkspaceV2ClaimGeneration) return;
            Promise.all(members.map(entry =>
                claimTwitchWorkspaceV2Window(entry.windowId, entry.member, entry.rect)
                    .catch(() => false)
            )).catch(() => {});
        }, delay);
    }
}

/* The native host may forget one HWND independently of the extension after a
 * helper restart or a failed claim. Audit only when Twitch is the visible right
 * surface, at the existing 10-second reconciliation cadence. */
async function reconcileTwitchWorkspaceV2Claims() {
    if (twitchWorkspaceV2ClaimAuditRunning || !(0, ssBackgroundPorts.titlebar.isTitlebarTwitchCommandReady)()) return;
    twitchWorkspaceV2ClaimAuditRunning = true;
    try {
        const stored = await chrome.storage.local.get(["rightMode", ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY]);
        if (stored.rightMode !== "twitch") return;
        const record = stored[ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY];
        if (!record || record.version !== TWITCH_WORKSPACE_V2_VERSION) return;

        /* Native status is authoritative about *presence* of a member, not
         * about the identity of a particular chrome.windows ID. Never treat
         * a status entry as a positive acknowledgement for a new window. */
        const nativeMembers = (0, ssBackgroundPorts.titlebar.getFreshTitlebarTwitchMemberIds)();
        const rects = (0, ssBackgroundPorts.twitchGeometry.getTwitchWorkspaceV2Rects)();
        const jobs = [];
        for (const member of TWITCH_WORKSPACE_V2_SLOT_IDS) {
            const windowId = record.slots?.[member]?.windowId;
            if (!Number.isInteger(windowId)) continue;
            const claim = twitchWorkspaceV2ClaimStates.get(windowId);
            if (claim?.phase === "confirmed" && nativeMembers && !nativeMembers.has(member)) {
                twitchWorkspaceV2ClaimStates.delete(windowId);
            }
            jobs.push(claimTwitchWorkspaceV2Window(windowId, member, rects[member]).catch(() => false));
        }
        await Promise.all(jobs);
    } finally {
        twitchWorkspaceV2ClaimAuditRunning = false;
    }
}

function raiseTwitchWorkspaceV2NativeCluster(preferredSlot = null) {
    const member = TWITCH_WORKSPACE_V2_SLOT_IDS.includes(preferredSlot) ? preferredSlot : "a";
    (0, ssBackgroundPorts.titlebar.postTitlebarTwitchClusterRaise)(member);
}

async function setTwitchWorkspaceV2NativePaneFullscreen(slotId, enabled, rect) {
    if (ssBackgroundPorts.admission.shuttingDown || !TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId) || !rect) return false;
    if (!(0, ssBackgroundPorts.titlebar.isTitlebarConnected)()) await (0, ssBackgroundPorts.titlebar.ensureTitlebarNative)();
    return (0, ssBackgroundPorts.titlebar.postTitlebarTwitchPaneFullscreen)(slotId, enabled, rect);
}

async function applyTwitchWorkspaceV2PaneFullscreenGeometry(record, slotId) {
    if (!record || !TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId)) return false;
    const windowId = record.slots?.[slotId]?.windowId;
    if (!Number.isInteger(windowId)) return false;

    /* IMPORTANT: browser geometry must remain browser-owned. 0.19.10/0.19.11
     * moved the Opera HWND a second time through SetWindowPos after
     * chrome.windows.update(). Opera then kept Chromium's input/compositor
     * coordinates for the browser-owned rect while Windows painted the HWND at
     * the native rect. The visible page could therefore sit roughly one caption
     * height below its hit targets, and Page slots could lose their compositor
     * surface entirely after returning to the grid.
     *
     * Keep the same borderless trick, but ask Chromium itself to overscan the
     * caption above the pane. The native helper now only tracks cluster/fullscreen
     * ownership and never mutates this HWND's geometry. */
    const caption = getTwitchWorkspaceV2PaneCaptionOverscan(slotId);
    const paneRect = {
        left: ssBackgroundPorts.display.RIGHT.left,
        top: ssBackgroundPorts.display.RIGHT.top - caption,
        width: ssBackgroundPorts.display.RIGHT.width,
        height: ssBackgroundPorts.display.RIGHT.height + caption
    };

    await setTwitchWorkspaceV2NativePaneFullscreen(slotId, true, ssBackgroundPorts.display.RIGHT).catch(() => false);
    const patch = {
        state: "normal",
        left: paneRect.left,
        top: paneRect.top,
        width: paneRect.width,
        height: paneRect.height,
        focused: true
    };
    await chrome.windows.update(windowId, patch).catch(() => {});

    /* One bounded verification only. If Opera rejects the negative top on this
     * machine, leave the browser-owned pane geometry intact rather than falling
     * back to native SetWindowPos and reintroducing input/compositor desync. */
    await new Promise(resolve => setTimeout(resolve, 90));
    const observed = await chrome.windows.get(windowId).catch(() => null);
    if (!twitchWorkspaceV2WindowMatchesRect(observed, paneRect, 3)) {
        await chrome.windows.update(windowId, patch).catch(() => {});
    }
    return true;
}

function twitchWorkspaceV2WindowMatchesRect(win, rect, tolerance = 2) {
    if (!win || !rect) return false;
    const near = (a, b) => Number.isFinite(a) && Math.abs(a - b) <= tolerance;
    return near(win.left, rect.left) && near(win.top, rect.top) &&
        near(win.width, rect.width) && near(win.height, rect.height);
}

async function restoreTwitchWorkspaceV2GridGeometry(record, slotId, focused = true) {
    if (!record || !TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId)) return false;
    const slot = record.slots?.[slotId];
    const windowId = slot?.windowId;
    const rect = (0, ssBackgroundPorts.twitchGeometry.getTwitchWorkspaceV2Rects)()[slotId];
    if (!Number.isInteger(windowId) || !rect) return false;

    /* Browser API owns both halves of the transition. Do not ask the native
     * helper to move the HWND before/after this resize: that was the source of
     * the one-caption hit-test offset and the persistent black Page surface. */
    const patch = {
        state: "normal",
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        focused: focused === true
    };
    await chrome.windows.update(windowId, patch).catch(() => {});

    await new Promise(resolve => setTimeout(resolve, 90));
    const observed = await chrome.windows.get(windowId).catch(() => null);
    if (!twitchWorkspaceV2WindowMatchesRect(observed, rect)) {
        await chrome.windows.update(windowId, patch).catch(() => {});
        await new Promise(resolve => setTimeout(resolve, 70));
    }

    /* Drop native fullscreen ownership only after Chromium has committed the
     * grid rect. This keeps the helper chrome from racing a still-overscanned
     * browser window and exposing a second Opera titlebar underneath it. */
    await setTwitchWorkspaceV2NativePaneFullscreen(slotId, false, rect).catch(() => false);
    resetTwitchWorkspaceV2ClaimCache(windowId);
    await claimTwitchWorkspaceV2Window(windowId, slotId, rect).catch(() => false);
    raiseTwitchWorkspaceV2NativeCluster(slotId);

    if (Number.isInteger(slot.tabId)) {
        for (const delay of [0, 120, 320]) {
            setTimeout(() => {
                chrome.tabs.sendMessage(slot.tabId, { type: "stream-shell-twitch-workspace-wake" }).catch(() => {});
            }, delay);
        }
    }
    return true;
}

const TWITCH_WORKSPACE_V2_COLD_SLOT_SPACING_MS = 1250;

async function raiseTwitchWorkspaceV2(record, preferredSlot = null) {
    let next = record;
    const live = [];
    let newPopups = 0;

    /* Ensure each cell exists, but do not focus A -> B -> C -> D. The old
     * focus carousel was visible to Windows/Opera and was the main source of
     * compositor/titlebar thrash in 0.19.1. */
    for (const id of TWITCH_WORKSPACE_V2_SLOT_IDS) {
        if (ssBackgroundPorts.admission.shuttingDown) break;
        const previousWindowId = next.slots?.[id]?.windowId;
        const ensured = await ensureTwitchWorkspaceV2Slot(next, id, false);
        next = ensured.record;
        if (Number.isInteger(ensured.window?.id)) live.push({ id, windowId: ensured.window.id });
        if (Number.isInteger(ensured.window?.id) &&
            ensured.window.id !== previousWindowId) {
            newPopups += 1;
            // Chromium is still constructing the Twitch renderer after the
            // window API has resolved. A-D must not all begin decoding,
            // injecting scripts, and loading chat in the same instant.
            if (id !== TWITCH_WORKSPACE_V2_SLOT_IDS.at(-1)) {
                await new Promise(resolve => setTimeout(resolve, TWITCH_WORKSPACE_V2_COLD_SLOT_SPACING_MS));
            }
        }
    }
    if (newPopups > 0) {
        (0, ssBackgroundPorts.admission.markStreamShellRendererCold)();
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
            category: 'twitch-workspace-v2', action: 'staggered-popup-startup',
            detail: { newPopups, spacingMs: TWITCH_WORKSPACE_V2_COLD_SLOT_SPACING_MS }
        }).catch(() => {});
    }

    const fullscreenId = TWITCH_WORKSPACE_V2_SLOT_IDS.includes(next.paneFullscreenSlot)
        ? next.paneFullscreenSlot
        : null;
    const focusId = fullscreenId || (TWITCH_WORKSPACE_V2_SLOT_IDS.includes(preferredSlot)
        ? preferredSlot
        : (TWITCH_WORKSPACE_V2_SLOT_IDS.includes(next.selectedSlot) ? next.selectedSlot : live[0]?.id));
    const selected = live.find(entry => entry.id === focusId) || live[0] || null;

    /* One browser focus transition only. Pane fullscreen intentionally keeps
     * the other three cells underneath the selected member. */
    if (selected) {
        await chrome.windows.update(selected.windowId, { focused: true }).catch(() => {});
    }
    if (fullscreenId && selected?.id === fullscreenId) {
        await setTwitchWorkspaceV2NativePaneFullscreen(fullscreenId, true, ssBackgroundPorts.display.RIGHT).catch(() => false);
    }
    raiseTwitchWorkspaceV2NativeCluster(selected?.id || focusId || "a");

    return next;
}

async function focusTwitchWorkspaceV2Slot(slotId) {
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId)) throw new Error("Invalid Twitch workspace slot.");
    const targetId = await withTwitchWorkspaceV2RecordWrite(async record => {
        const windowId = record?.slots?.[slotId]?.windowId;
        if (ssBackgroundPorts.admission.shuttingDown || !Number.isInteger(windowId)) return null;
        if (record.selectedSlot !== slotId) {
            await setTwitchWorkspaceV2Record({ ...record, selectedSlot: slotId }, false);
        }
        return windowId;
    });
    if (targetId === null) return false;
    await chrome.windows.update(targetId, { focused: true }).catch(() => {});
    raiseTwitchWorkspaceV2NativeCluster(slotId);
    return true;
}


async function raiseExistingTwitchWorkspaceV2(preferredSlot = null) {
    const record = await getTwitchWorkspaceV2Record();
    if (!record) return false;

    const selected = TWITCH_WORKSPACE_V2_SLOT_IDS.includes(preferredSlot)
        ? preferredSlot
        : (TWITCH_WORKSPACE_V2_SLOT_IDS.includes(record.selectedSlot) ? record.selectedSlot : "a");

    /* Lightweight z-order repair only; never restart the full workspace. */
    raiseTwitchWorkspaceV2NativeCluster(selected);
    return true;
}

function pulseTwitchWorkspaceV2Tabs(record) {
    if (ssBackgroundPorts.admission.shuttingDown || !record) return;
    const tabIds = new Set();
    for (const id of TWITCH_WORKSPACE_V2_SLOT_IDS) {
        const tabId = record.slots?.[id]?.tabId;
        if (Number.isInteger(tabId)) tabIds.add(tabId);
    }
    for (const tabId of tabIds) {
        chrome.tabs.sendMessage(tabId, { type: "stream-shell-twitch-workspace-wake" })
            .catch(() => {});
    }
}

let twitchWorkspaceV2WakeGeneration = 0;

function scheduleTwitchWorkspaceV2SurfaceWake(record, preferredSlot, coldStart = false) {
    const generation = ++twitchWorkspaceV2WakeGeneration;
    const selected = TWITCH_WORKSPACE_V2_SLOT_IDS.includes(preferredSlot) ? preferredSlot : "a";
    const delays = coldStart ? [90, 420, 1350] : [70, 240];

    for (const delay of delays) {
        setTimeout(() => {
            if (ssBackgroundPorts.admission.shuttingDown || (!coldStart && generation !== twitchWorkspaceV2WakeGeneration)) return;
            chrome.storage.local.get(["rightMode", ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY])
                .then(state => {
                    if (state.rightMode !== "twitch") return;
                    const current = state[ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY];
                    if (!current || current.version !== TWITCH_WORKSPACE_V2_VERSION) return;
                    /* On a cold launch claims can finish after the selected A window
                     * has already taken foreground. One final no-activate cluster raise
                     * after onboarding keeps B-D above Dashboard without focus churn. */
                    if (coldStart && delay === delays[delays.length - 1]) {
                        raiseTwitchWorkspaceV2NativeCluster(selected);
                    }
                    pulseTwitchWorkspaceV2Tabs(current);
                })
                .catch(() => {});
        }, delay);
    }
}

async function isTwitchWorkspaceV2ColdStart(record) {
    // Persisted IDs alone do not distinguish an existing workspace from A-D
    // windows that Opera closed since the last session.
    const slotWindows = await Promise.all(TWITCH_WORKSPACE_V2_SLOT_IDS.map(
        id => getTwitchWorkspaceV2Window(record.slots?.[id]?.windowId)
    ));
    return !slotWindows.every(win => Number.isInteger(win?.id));
}

function showTwitchWorkspaceV2(target = "workspace") {
    return (0, ssBackgroundPorts.admission.runStreamShellWindowTransition)(
        `twitch:${target}`,
        () => _showTwitchWorkspaceV2(target)
    );
}

async function _showTwitchWorkspaceV2(target = "workspace") {
    if (ssBackgroundPorts.admission.shuttingDown) return null;
    const profile = await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)().catch(() => null);
    if (profile?.mode === "compact") {
        throw new Error("Twitch Workspace is available from the Wide Landing layout.");
    }

    await (0, ssBackgroundPorts.admission.measureShellWindowStep)("twitch:ensure-dashboard", () => (0, ssBackgroundPorts.dashboardSurface.ensureDashboardWindow)());
    const surfaceBeforeShow = await chrome.storage.local.get("rightMode").catch(() => ({}));
    if (surfaceBeforeShow.rightMode === "discord") {
        await (0, ssBackgroundPorts.discordNative.hideDiscordForDashboard)();
    }

    let record = await (0, ssBackgroundPorts.admission.measureShellWindowStep)("twitch:load-workspace", () => migrateIntoTwitchWorkspaceV2());
    let preferredSlot = record.selectedSlot || "a";

    if (target === "drops") {
        preferredSlot = TWITCH_WORKSPACE_V2_SLOT_IDS.find(id => isTwitchDropsUrl(record.slots?.[id]?.url)) || "b";
        const current = record.slots?.[preferredSlot];
        if (!current || current.kind === "empty") {
            record = await _assignTwitchWorkspaceV2Slot(preferredSlot, ssBackgroundPorts.config.TWITCH_DROPS_URL, "page", false);
        }
    } else if (target === "resume") {
        preferredSlot = record.slots?.a?.kind !== "empty" ? "a" : (record.selectedSlot || "a");
    }

    if (TWITCH_WORKSPACE_V2_SLOT_IDS.includes(record.paneFullscreenSlot)) {
        preferredSlot = record.paneFullscreenSlot;
    }

    // Stored slot IDs can outlive their Opera popup. Treat missing actual
    // windows as a cold A-D start so the final surface-wake/cluster repair is
    // scheduled even after a previous session left stale slot IDs behind.
    const coldStart = await isTwitchWorkspaceV2ColdStart(record);

    record = await updateTwitchWorkspaceV2Record(current => ({
        ...current,
        selectedSlot: preferredSlot,
        activationCount: Number(current.activationCount || 0) + 1,
        lastActivatedAt: Date.now()
    }));
    if (!record) return null;

    await chrome.storage.local.set({
        rightMode: "twitch",
        twitchTarget: target === "drops" ? "drops" : "resume"
    });

    // Maintenance alarms depend on the persisted slot kinds/URLs, not popup
    // HWND claims or UI paint. Overlap their browser-API reads with native sync
    // and A-D window creation; still await completion before announcing success.
    // Do not move CSS, compositor wake, or the already stable 1.25s stagger.
    const refreshAlarmsTask = (0, ssBackgroundPorts.admission.measureShellWindowStep)("twitch:refresh-alarms", () =>
        syncTwitchWorkspaceV2StreamRefreshAlarms(record).catch(() => {}));

    // The helper now refuses Twitch cluster raises while Dashboard is active.
    // Synchronize intent before trying to raise A-D on a deliberate transition.
    await (0, ssBackgroundPorts.admission.measureShellWindowStep)("twitch:sync-titlebar", () => (0, ssBackgroundPorts.titlebar.syncConnectedTitlebarNative)().catch(() => {}));

    record = await (0, ssBackgroundPorts.admission.measureShellWindowStep)("twitch:raise-workspace", () => raiseTwitchWorkspaceV2(record, preferredSlot));
    scheduleTwitchWorkspaceV2Claims(record);
    scheduleTwitchWorkspaceV2SurfaceWake(record, preferredSlot, coldStart);
    await refreshAlarmsTask;

    await (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: "background",
        category: "twitch-workspace-v2",
        action: "shown",
        provider: "twitch",
        detail: {
            preferredSlot,
            activationCount: record.activationCount,
            coldStart,
            liveSlots: TWITCH_WORKSPACE_V2_SLOT_IDS.filter(id => Number.isInteger(record.slots?.[id]?.windowId)),
            lifecycle: record.lifecycle
        }
    }).catch(() => {});

    /* v0.20.3: Cold-start telemetry measured a 3.4s full broadcast. That
     * enumerates all browser windows and awaits renderer-facing messages while
     * the global transition queue is locked. State was ALREADY persisted and
     * the native titlebar synchronized above. Send a lightweight UI event only;
     * leave full broadcastState() for regular state reconciliation and explicit
     * updates, never for the critical Twitch launch path. */
    await (0, ssBackgroundPorts.admission.measureShellWindowStep)("twitch:notify-ui", () => (0, ssBackgroundPorts.stateNotifications.broadcastTwitchWorkspaceV2LaunchState)(record));
    return twitchWorkspaceV2SummaryFromRecord(record);
}

function assignTwitchWorkspaceV2Slot(slotId, input, preferredKind = null, makeVisible = true) {
    return (0, ssBackgroundPorts.admission.runStreamShellWindowTransition)(
        "twitch-slot:assign",
        () => _assignTwitchWorkspaceV2Slot(slotId, input, preferredKind, makeVisible)
    );
}

async function _assignTwitchWorkspaceV2Slot(slotId, input, preferredKind = null, makeVisible = true) {
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId)) throw new Error("Invalid Twitch workspace slot.");
    const normalized = normalizeTwitchWorkspaceV2Input(input, preferredKind);
    if (!normalized) throw new Error("Enter a Twitch channel name or twitch.tv URL.");

    let record = await migrateIntoTwitchWorkspaceV2();
    const current = record.slots?.[slotId] || twitchWorkspaceV2EmptySlot(slotId);
    let windowId = current.windowId;
    let tabId = current.tabId;

    const liveWindow = await getTwitchWorkspaceV2Window(windowId);
    if (liveWindow?.id) {
        const tab = liveWindow.tabs?.find(candidate => candidate.active) || liveWindow.tabs?.[0] || null;
        tabId = Number.isInteger(tab?.id) ? tab.id : tabId;
        if (Number.isInteger(tabId)) {
            const currentUrl = String(tab?.url || tab?.pendingUrl || "");
            if (currentUrl !== normalized.url) {
                /* Editing a workspace slot is always deliberate navigation.
                 * Clear any short-lived anti-raid guard before moving away so
                 * it cannot restore the previous channel. */
                await disarmTwitchRaidGuard({ id: tabId, windowId: liveWindow.id }).catch(() => {});
                await chrome.tabs.update(tabId, { url: normalized.url, active: true });
            }
            await chrome.tabs.update(tabId, { autoDiscardable: false }).catch(() => {});
        }
    } else {
        windowId = null;
        tabId = null;
    }

    const label = normalized.channel || (isTwitchDropsUrl(normalized.url) ? "Drops" : new URL(normalized.url).pathname || "Twitch");
    record = await updateTwitchWorkspaceV2Record(latest => {
        const slot = latest.slots?.[slotId];
        if (!slot || slot.windowId !== current.windowId) return null;
        return {
            ...latest,
            selectedSlot: slotId,
            slots: {
                ...latest.slots,
                [slotId]: {
                    ...slot,
                    id: slotId,
                    kind: normalized.kind,
                    kindSource: normalized.kindSource,
                    url: normalized.url,
                    label,
                    windowId,
                    tabId,
                    updatedAt: Date.now()
                }
            }
        };
    });
    if (!record) throw new Error("Twitch workspace slot changed during assignment.");

    const ensured = await ensureTwitchWorkspaceV2Slot(record, slotId, false);
    record = ensured.record;
    if (makeVisible) {
        await chrome.storage.local.set({ rightMode: "twitch", twitchTarget: "resume" });
        if (Number.isInteger(ensured.window?.id)) {
            await chrome.windows.update(ensured.window.id, { focused: true }).catch(() => {});
        }
        raiseTwitchWorkspaceV2NativeCluster(slotId);
    }
    scheduleTwitchWorkspaceV2Claims(record);
    await syncTwitchWorkspaceV2StreamRefreshAlarms(record).catch(() => {});
    await (0, ssBackgroundPorts.stateNotifications.broadcastState)().catch(() => {});
    return record;
}

function clearTwitchWorkspaceV2Slot(slotId) {
    return (0, ssBackgroundPorts.admission.runStreamShellWindowTransition)(
        "twitch-slot:clear",
        () => _clearTwitchWorkspaceV2Slot(slotId)
    );
}

async function _clearTwitchWorkspaceV2Slot(slotId) {
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId)) return false;
    let record = await getTwitchWorkspaceV2Record();
    if (!record) return false;

    const slot = record.slots?.[slotId] || twitchWorkspaceV2EmptySlot(slotId);
    const liveWindow = await getTwitchWorkspaceV2Window(slot.windowId);
    const tab = liveWindow?.tabs?.find(candidate => candidate.active) || liveWindow?.tabs?.[0] || null;

    let restoreGrid = false;
    record = await updateTwitchWorkspaceV2Record(current => {
        const latestSlot = current.slots?.[slotId];
        if (!latestSlot || latestSlot.windowId !== slot.windowId) return null;
        restoreGrid = current.paneFullscreenSlot === slotId;
        const empty = {
            ...twitchWorkspaceV2EmptySlot(slotId),
            audioMuted: latestSlot.audioMuted !== false,
            raidProtectionEnabled: latestSlot.raidProtectionEnabled === true,
            windowId: Number.isInteger(liveWindow?.id) ? liveWindow.id : null,
            tabId: Number.isInteger(tab?.id) ? tab.id : null,
            createdAt: latestSlot.createdAt || Date.now()
        };
        return {
            ...current,
            paneFullscreenSlot: restoreGrid ? null : current.paneFullscreenSlot,
            selectedSlot: current.selectedSlot === slotId ? "a" : current.selectedSlot,
            slots: { ...current.slots, [slotId]: empty }
        };
    });
    if (!record) return false;
    if (restoreGrid) await restoreTwitchWorkspaceV2GridGeometry(record, slotId, true).catch(() => false);

    if (Number.isInteger(tab?.id)) {
        await chrome.tabs.update(tab.id, {
            url: twitchWorkspaceV2ControllerUrl(slotId),
            active: true,
            autoDiscardable: false
        }).catch(() => {});
    } else {
        const ensured = await ensureTwitchWorkspaceV2Slot(record, slotId, true);
        record = ensured.record;
    }

    scheduleTwitchWorkspaceV2Claims(record);
    if (Number.isInteger(record.slots?.[slotId]?.windowId)) {
        await chrome.windows.update(record.slots[slotId].windowId, { focused: true }).catch(() => {});
    }
    raiseTwitchWorkspaceV2NativeCluster(slotId);
    await syncTwitchWorkspaceV2StreamRefreshAlarms(record).catch(() => {});
    await (0, ssBackgroundPorts.stateNotifications.broadcastState)().catch(() => {});
    return true;
}

function updateTwitchWorkspaceV2SlotPreference(slotId, preference) {
    return withTwitchWorkspaceV2RecordWrite(async record => {
        if (!record) throw new Error("Twitch Workspace is not initialized.");

        const slot = record.slots?.[slotId];
        if (!slot) throw new Error("Twitch workspace slot is missing.");

        const nextSlot = { ...slot, ...preference, updatedAt: Date.now() };
        await setTwitchWorkspaceV2Record({
            ...record,
            slots: { ...record.slots, [slotId]: nextSlot }
        }, false);
        return nextSlot;
    });
}

async function setTwitchWorkspaceV2SlotMuted(slotId, muted) {
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId)) {
        throw new Error("Invalid Twitch workspace slot.");
    }
    const desired = muted === true;
    const slot = await updateTwitchWorkspaceV2SlotPreference(slotId, { audioMuted: desired });
    const tab = await getTwitchWorkspaceV2SlotTab(slot);
    if (Number.isInteger(tab?.id)) {
        await chrome.tabs.update(tab.id, { muted: desired, autoDiscardable: false }).catch(() => {});
    }
    return desired;
}

async function setTwitchWorkspaceV2SlotRaidProtection(slotId, enabled) {
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId)) {
        throw new Error("Invalid Twitch workspace slot.");
    }

    const desired = enabled === true;
    const slot = await updateTwitchWorkspaceV2SlotPreference(slotId, { raidProtectionEnabled: desired });

    if (!desired) {
        const tab = await getTwitchWorkspaceV2SlotTab(slot);
        if (Number.isInteger(tab?.id)) {
            await disarmTwitchRaidGuard(tab).catch(() => {});
        }
    }

    return desired;
}

async function reloadTwitchWorkspaceV2Slot(slotId) {
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId)) throw new Error("Invalid Twitch workspace slot.");
    const record = await getTwitchWorkspaceV2Record();
    if (!record) throw new Error("Twitch Workspace is not initialized.");
    const tab = await getTwitchWorkspaceV2SlotTab(record.slots?.[slotId]);
    if (!Number.isInteger(tab?.id)) throw new Error("Twitch workspace slot has no live tab.");
    await chrome.tabs.reload(tab.id);
    await chrome.tabs.update(tab.id, { autoDiscardable: false }).catch(() => {});
    return true;
}

function toggleTwitchWorkspaceV2PaneFullscreen(slotId) {
    return (0, ssBackgroundPorts.admission.runStreamShellWindowTransition)(
        "twitch-slot:fullscreen",
        () => _toggleTwitchWorkspaceV2PaneFullscreen(slotId)
    );
}

async function _toggleTwitchWorkspaceV2PaneFullscreen(slotId) {
    if (!TWITCH_WORKSPACE_V2_SLOT_IDS.includes(slotId)) throw new Error("Invalid Twitch workspace slot.");
    let record = await getTwitchWorkspaceV2Record();
    if (!record) throw new Error("Twitch Workspace is not initialized.");

    const currentFullscreen = TWITCH_WORKSPACE_V2_SLOT_IDS.includes(record.paneFullscreenSlot)
        ? record.paneFullscreenSlot
        : null;

    /* Exit the currently expanded member first. This also handles switching
     * directly from one full-pane slot to another without recreating either. */
    if (currentFullscreen) {
        const previous = record.slots?.[currentFullscreen];
        const previousWindowId = previous?.windowId;
        record = await updateTwitchWorkspaceV2Record(current =>
            current.paneFullscreenSlot === currentFullscreen ? { ...current, paneFullscreenSlot: null } : current);
        if (!record) throw new Error("Twitch Workspace is not available.");
        if (Number.isInteger(previousWindowId)) {
            await restoreTwitchWorkspaceV2GridGeometry(
                record,
                currentFullscreen,
                currentFullscreen === slotId
            );
        }

        if (currentFullscreen === slotId) {
            raiseTwitchWorkspaceV2NativeCluster(slotId);
            await (0, ssBackgroundPorts.stateNotifications.broadcastState)().catch(() => {});
            return { fullscreen: false, slotId };
        }
    }

    const slot = record.slots?.[slotId];
    if (!slot || !Number.isInteger(slot.windowId)) throw new Error("Twitch workspace slot has no live window.");

    record = await updateTwitchWorkspaceV2Record(current => {
        if (current.slots?.[slotId]?.windowId !== slot.windowId) return null;
        return { ...current, selectedSlot: slotId, paneFullscreenSlot: slotId };
    });
    if (!record) throw new Error("Twitch workspace slot changed during fullscreen.");

    /* Storage changes make Stream slots expose their normal Page chrome before
     * the window grows. The persisted kind itself is untouched, so leaving
     * fullscreen automatically restores Stream cleanup when that was the prior mode. */
    await new Promise(resolve => setTimeout(resolve, 70));
    await applyTwitchWorkspaceV2PaneFullscreenGeometry(record, slotId);
    raiseTwitchWorkspaceV2NativeCluster(slotId);
    await (0, ssBackgroundPorts.stateNotifications.broadcastState)().catch(() => {});
    return { fullscreen: true, slotId };
}

// Optional modules are attached only to verified slots in the requesting document.
async function loadTwitchWorkspaceV2Content(sender, kind) {
    const automation = kind === "automation";
    if (!automation && kind !== "hud") {
        return { ok: false, error: "Unknown Twitch content module." };
    }
    const tab = sender.tab;
    if (!Number.isInteger(tab?.id) || !Number.isInteger(tab?.windowId) ||
        sender.frameId !== 0 || !isTwitchUrl(tab.url) || (automation && !sender.documentId)) {
        return { ok: false, error: automation ? "Invalid Twitch automation sender." : "Invalid Twitch HUD sender." };
    }
    const context = await getTwitchWorkspaceV2Context(tab.windowId);
    if (!context?.managed || context.role !== "slot" ||
        !TWITCH_WORKSPACE_V2_SLOT_IDS.includes(context.slotId)) {
        return { ok: false, error: "Not a managed Twitch V2 slot." };
    }

    // Keep the existing top-frame fallback for HUD hosts without documentId.
    const target = sender.documentId
        ? { tabId: tab.id, documentIds: [sender.documentId] }
        : { tabId: tab.id, frameIds: [0] };
    const files = automation
        ? ["providers/player/twitch-error-recovery.js", "providers/player/twitch-automation.js"]
        : ["providers/player/twitch-workspace-v2.js"];
    await chrome.scripting.executeScript({ target, files });
    return { ok: true };
}

async function getTwitchWorkspaceV2Context(windowId) {
    const record = await getTwitchWorkspaceV2Record();
    if (!record || !Number.isInteger(windowId)) return { managed: false };

    const slotId = getTwitchWorkspaceV2SlotByWindowId(record, windowId);
    if (!slotId) return { managed: false };
    const slot = record.slots[slotId];
    const muted = slot.audioMuted !== false;
    const paneFullscreen = record.paneFullscreenSlot === slotId;
    const effectiveKind = paneFullscreen && slot.kind === "stream" ? "page" : slot.kind;

    return {
        managed: true,
        role: "slot",
        slotId,
        selectedSlot: record.selectedSlot || "a",
        kind: slot.kind,
        effectiveKind,
        paneFullscreen,
        kindSource: slot.kindSource || "auto",
        label: slot.label,
        url: slot.url,
        channel: twitchWorkspaceV2ChannelFromUrl(slot.url),
        muted,
        raidControlVisible: await (0, ssBackgroundPorts.twitchSettings.getTwitchSetting)("streamShellTwitchPreventRaids", true),
        raidProtectionEnabled: slot.raidProtectionEnabled === true,
        selected: record.selectedSlot === slotId,
        slots: TWITCH_WORKSPACE_V2_SLOT_IDS.map(id => ({
            id,
            kind: record.slots?.[id]?.kind || "empty",
            label: record.slots?.[id]?.label || `Slot ${id.toUpperCase()}`,
            channel: twitchWorkspaceV2ChannelFromUrl(record.slots?.[id]?.url),
            muted: record.slots?.[id]?.audioMuted !== false,
            raidProtectionEnabled: record.slots?.[id]?.raidProtectionEnabled === true
        }))
    };
}

// Explicit raid marker fallback: a tagged Twitch raid is not equivalent to
// an ordinary user-selected channel switch. This is the ONLY case where the
// background may restore a former workspace URL; no 45s generic URL guard.
const twitchWorkspaceV2RaidRedirectRecoveries = new Map();
function isExplicitTwitchRaidReferral(url) {
    try {
        const parsed = new URL(url);
        return /(^|\.)twitch\.tv$/i.test(parsed.hostname) &&
            String(parsed.searchParams.get("referrer") || "").toLowerCase() === "raid";
    } catch { return false; }
}

async function syncTwitchWorkspaceV2Location(tab) {
    if (!tab?.id || !Number.isInteger(tab.windowId)) return false;
    const url = String(tab.url || tab.pendingUrl || "");
    if (!isTwitchUrl(url)) return false;

    let changed = false;
    let raidRecovery = null;
    const record = await updateTwitchWorkspaceV2Record(current => {
        const slotId = getTwitchWorkspaceV2SlotByWindowId(current, tab.windowId);
        if (!slotId) return null;
        const slot = current.slots[slotId];

        // Only a tagged Twitch raid may trigger restoration of the previous channel.
        if (slot.raidProtectionEnabled === true &&
            isExplicitTwitchRaidReferral(url) &&
            isTwitchUrl(slot.url) && !isExplicitTwitchRaidReferral(slot.url) &&
            twitchWorkspaceV2ChannelFromUrl(slot.url) &&
            twitchWorkspaceV2ChannelFromUrl(slot.url) !== twitchWorkspaceV2ChannelFromUrl(url)) {
            raidRecovery = { slotId, url: slot.url };
            return current;
        }

        const kind = slot.kindSource === "explicit" && (slot.kind === "stream" || slot.kind === "page")
            ? slot.kind
            : inferTwitchWorkspaceV2Kind(url);
        const label = twitchWorkspaceV2ChannelFromUrl(url) || (isTwitchDropsUrl(url) ? "Drops" : "Twitch Page");
        if (slot.url === url && slot.kind === kind && slot.tabId === tab.id && slot.label === label) return current;

        changed = true;
        return {
            ...current,
            slots: {
                ...current.slots,
                [slotId]: { ...slot, url, kind, label, tabId: tab.id, updatedAt: Date.now() }
            }
        };
    });
    if (raidRecovery) {
        const previous = twitchWorkspaceV2RaidRedirectRecoveries.get(tab.id);
        if (previous?.url === url && Date.now() - previous.at < 10000) return true;
        twitchWorkspaceV2RaidRedirectRecoveries.set(tab.id, { url, at: Date.now() });
        try {
            await chrome.tabs.update(tab.id, { url: raidRecovery.url });
            void (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                source: "background", category: "twitch-raid-guard",
                action: "tagged-raid-redirect-recovered", provider: "twitch",
                detail: { slotId: raidRecovery.slotId, evidence: "referrer=raid" }
            }).catch(() => {});
            return true;
        } catch {
            twitchWorkspaceV2RaidRedirectRecoveries.delete(tab.id);
            return false;
        }
    }
    if (!changed) return !!record;
    await syncTwitchWorkspaceV2StreamRefreshAlarms(record).catch(() => {});
    if (!isTwitchDropsUrl(url)) await rememberTwitchContentUrl(url);
    return true;
}

async function reconcileClosedTwitchWorkspaceV2Window(windowId) {
    if (!Number.isInteger(windowId)) return;
    resetTwitchWorkspaceV2ClaimCache(windowId);
    twitchWorkspaceV2ForceRebindIds.delete(windowId);
    const removed = await withTwitchWorkspaceV2RecordWrite(async record => {
        const slotId = getTwitchWorkspaceV2SlotByWindowId(record, windowId);
        if (!slotId) return null;
        const slot = record.slots[slotId];
        // Rebuild only on the next deliberate Twitch activation.
        await setTwitchWorkspaceV2Record({
            ...record,
            paneFullscreenSlot: record.paneFullscreenSlot === slotId ? null : record.paneFullscreenSlot,
            slots: {
                ...record.slots,
                [slotId]: { ...slot, windowId: null, tabId: null, updatedAt: Date.now() }
            }
        }, false);
        return { slotId, windowId, previousTabId: slot.tabId ?? null };
    });
    if (!removed) return;
    void (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: 'background', category: 'twitch-workspace-v2',
        action: 'slot-window-removed', level: 'warn',
        detail: removed
    }).catch(() => {});
    await (0, ssBackgroundPorts.stateNotifications.broadcastState)().catch(() => {});
}

async function deactivateTwitchWorkspaceV2(options = {}) {
    const forceMinimize = options.forceMinimize === true;
    const keepActive = await (0, ssBackgroundPorts.twitchSettings.getTwitchSetting)("streamShellTwitchKeepActive", true);
    if (!forceMinimize && keepActive) return;

    const record = await getTwitchWorkspaceV2Record();
    if (!record) return;
    for (const id of TWITCH_WORKSPACE_V2_SLOT_IDS) {
        if (Number.isInteger(record.slots?.[id]?.windowId)) {
            await (0, ssBackgroundPorts.windows.safelyMinimizeWindow)(record.slots[id].windowId);
        }
    }
}

async function closeTwitchWorkspaceV2Windows(preserveDefinition = true) {
    const windowIds = await withTwitchWorkspaceV2RecordWrite(async record => {
        if (!record) return [];

        const ids = TWITCH_WORKSPACE_V2_SLOT_IDS
            .map(id => record.slots?.[id]?.windowId)
            .filter(Number.isInteger);
        if (Number.isInteger(record.chat?.windowId)) ids.push(record.chat.windowId);

        // Detach persisted IDs before closing the windows outside the write queue.
        if (!preserveDefinition) {
            await chrome.storage.local.remove(ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY);
        } else {
            const slots = {};
            for (const id of TWITCH_WORKSPACE_V2_SLOT_IDS) {
                slots[id] = { ...record.slots[id], windowId: null, tabId: null, updatedAt: Date.now() };
            }
            await setTwitchWorkspaceV2Record({ ...record, paneFullscreenSlot: null, slots, chat: null }, false);
        }
        return ids;
    });

    for (const windowId of windowIds) {
        resetTwitchWorkspaceV2ClaimCache(windowId);
        twitchWorkspaceV2ForceRebindIds.delete(windowId);
    }
    await Promise.allSettled(windowIds.map(windowId => (0, ssBackgroundPorts.windows.safelyRemoveWindow)(windowId)));
}

function twitchWorkspaceV2SummaryFromRecord(record) {
    if (!record) return { active: false, version: TWITCH_WORKSPACE_V2_VERSION, slots: [] };
    return {
        active: true,
        version: record.version,
        selectedSlot: record.selectedSlot,
        paneFullscreenSlot: record.paneFullscreenSlot || null,
        activationCount: Number(record.activationCount || 0),
        slots: TWITCH_WORKSPACE_V2_SLOT_IDS.map(id => ({
            id,
            kind: record.slots?.[id]?.kind || "empty",
            kindSource: record.slots?.[id]?.kindSource || "auto",
            url: record.slots?.[id]?.url || null,
            label: record.slots?.[id]?.label || `Slot ${id.toUpperCase()}`,
            alive: Number.isInteger(record.slots?.[id]?.windowId),
            controller: (record.slots?.[id]?.kind || "empty") === "empty",
            channel: twitchWorkspaceV2ChannelFromUrl(record.slots?.[id]?.url),
            muted: record.slots?.[id]?.audioMuted !== false,
            raidProtectionEnabled: record.slots?.[id]?.raidProtectionEnabled === true
        }))
    };
}

async function getTwitchWorkspaceV2Summary() {
    return twitchWorkspaceV2SummaryFromRecord(await getTwitchWorkspaceV2Record());
}

async function getTwitchWorkspaceV2Diagnostics() {
    const record = await getTwitchWorkspaceV2Record();
    if (!record) return { active: false, version: TWITCH_WORKSPACE_V2_VERSION, windows: [] };
    const rects = (0, ssBackgroundPorts.twitchGeometry.getTwitchWorkspaceV2Rects)();
    const windows = [];

    for (const id of TWITCH_WORKSPACE_V2_SLOT_IDS) {
        const slot = record.slots?.[id];
        const win = await getTwitchWorkspaceV2Window(slot?.windowId);
        const tab = win?.tabs?.find(candidate => candidate.active) || win?.tabs?.[0] || null;
        let identity = null;
        if (Number.isInteger(tab?.id)) {
            const results = await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: () => ({
                    href: location.href,
                    timeOrigin: Number.isFinite(performance.timeOrigin) ? Math.round(performance.timeOrigin) : null,
                    navigationType: performance.getEntriesByType("navigation")?.[0]?.type || null,
                    workspaceRole: document.documentElement?.dataset?.streamShellTwitchWorkspaceRole || null,
                    workspaceSlot: document.documentElement?.dataset?.streamShellTwitchWorkspaceSlot || null
                })
            }).catch(() => []);
            identity = results.find(result => result?.result)?.result || null;
        }
        // A short bounded request prevents a throttled Twitch page from
        // blocking the entire diagnostics export indefinitely.
        let twitchRuntime = null;
        let twitchRuntimeStatus = "not-opened";
        if (Number.isInteger(tab?.id) && /^https:\/\/([^/]+\.)?twitch\.tv\//i.test(tab.url || "")) {
            twitchRuntimeStatus = "unresponsive";
            let timeoutId;
            try {
                const response = await Promise.race([
                    chrome.tabs.sendMessage(tab.id, { type: "stream-shell-twitch-runtime-diagnostics" }),
                    new Promise(resolve => { timeoutId = setTimeout(() => resolve(null), 1300); })
                ]);
                if (response?.ok === true && response.runtime) {
                    twitchRuntime = response.runtime;
                    twitchRuntimeStatus = "ok";
                }
            } catch {
                twitchRuntimeStatus = "unavailable";
            } finally {
                clearTimeout(timeoutId);
            }
        }
        windows.push({
            slot: id,
            twitchRuntimeStatus,
            twitchRuntime,
            navigationAudit: getTwitchWorkspaceV2NavigationAudit(tab?.id),
            kind: slot?.kind || "empty",
            kindSource: slot?.kindSource || "auto",
            configuredUrl: slot?.url || null,
            configuredMuted: slot?.audioMuted !== false,
            raidProtectionEnabled: slot?.raidProtectionEnabled === true,
            configuredRect: rects[id],
            id: win?.id || null,
            state: win?.state || null,
            focused: win?.focused === true,
            bounds: win ? { left: win.left, top: win.top, width: win.width, height: win.height } : null,
            nativeClaim: Number.isInteger(slot?.windowId) && twitchWorkspaceV2ClaimStates.has(slot.windowId)
                ? (() => {
                    const claim = twitchWorkspaceV2ClaimStates.get(slot.windowId);
                    return {
                        phase: claim.phase,
                        member: claim.member,
                        sentAgoMs: Math.max(0, Date.now() - claim.sentAt),
                        attempts: claim.attempts,
                        forceRebindPending: twitchWorkspaceV2ForceRebindIds.has(slot.windowId),
                        acknowledgedAgoMs: claim.acknowledgedAt
                            ? Math.max(0, Date.now() - claim.acknowledgedAt)
                            : null
                    };
                })()
                : null,
            documentIdentity: identity,
            tab: tab ? {
                id: tab.id,
                status: tab.status,
                url: tab.url || tab.pendingUrl || null,
                title: tab.title || null,
                audible: tab.audible === true,
                muted: tab.mutedInfo?.muted === true,
                discarded: tab.discarded === true,
                autoDiscardable: tab.autoDiscardable !== false
            } : null
        });
    }

    const surfaceState = await chrome.storage.local.get("rightMode").catch(() => ({}));

    return {
        active: true,
        version: record.version,
        lifecycle: record.lifecycle,
        paneFullscreenSlot: record.paneFullscreenSlot || null,
        visible: surfaceState.rightMode === "twitch",
        covered: surfaceState.rightMode !== "twitch",
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
        selectedSlot: record.selectedSlot,
        activationCount: Number(record.activationCount || 0),
        ...(0, ssBackgroundPorts.titlebar.getTitlebarTwitchClusterDiagnostics)(),
        layout: { rightPane: { ...ssBackgroundPorts.display.RIGHT }, ...rects },
        windows
    };
}

chrome.alarms.onAlarm.addListener(alarm => {
    handleTwitchWorkspaceV2StreamRefreshAlarm(alarm).catch(() => {});
});

/* Alarms normally persist, but Chromium does not guarantee that across every
 * browser restart/update. Reconcile them whenever the service worker starts. */
getTwitchWorkspaceV2Record()
    .then(record => syncTwitchWorkspaceV2StreamRefreshAlarms(record))
    .catch(() => {});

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

let titlebarPort = null;
let titlebarConnectPromise = null;
let titlebarProtocolReady = false;
let titlebarLastStateKey = null;
let titlebarSettingsOpen = false;

// Invalidates outstanding claim retries when native focus returns to unmanaged windows.
let titlebarClaimRetryGeneration = 0;
let titlebarReconcileTimer = null;

let titlebarLastNativeStatus = null;
let titlebarFullscreenWindowId = null;

function clearTitlebarFullscreenState(windowId = null) {
    if (windowId === null || windowId === titlebarFullscreenWindowId) {
        titlebarFullscreenWindowId = null;
    }
}

async function updateTitlebarFullscreenState(windowId, active) {
    if (active) titlebarFullscreenWindowId = windowId;
    else clearTitlebarFullscreenState(windowId);
    await syncConnectedTitlebarNative().catch(() => {});
}

/*
 * ================================================================
 * OPTIONAL NATIVE TITLEBAR TOOLBAR
 * ================================================================
 *
 * This is intentionally a second native host, separate from Discord.
 * If it is not installed (or if it crashes), Stream Shell continues to
 * work normally; Landing/Dashboard controls remain available inside the
 * shell pages. The old in-page floating navbar was retired in 0.9.29.
 */
// Provider buttons have an independent, versioned native message stream.
// Never tie an update to the focus or HWND claim path (Twitch/Discord isolation).
let titlebarProviderGeneration = 0;
let titlebarProviderAckGeneration = 0;
let titlebarProviderSignature = null;
let titlebarProviderPayloadB64 = null;
let titlebarProviderStorageEpoch = 0;
let titlebarProviderConfigSignature = null;
let titlebarProviderRenderSequence = 0;
let titlebarProviderSyncPhase = "idle";
let titlebarProviderLastError = null;
let titlebarProviderLastSentAt = null;
let titlebarProviderLastAckAt = null;
let titlebarProviderLastRejectedIconCount = 0;

const STREAM_SHELL_TITLEBAR_BUILTIN_LABELS = Object.freeze({
    "youtube-music": "YM", youtube: "YT", netflix: "N", prime: "P", disney: "D+", crunchyroll: "CR", mangayomi: "MY"
});

// Load primary PNG bytes directly in the extension worker: the native helper handles
// normalization. Only the SVG fallback requires the offscreen DOM renderer.
// No HWND/focus/audio operations occur on this path.
const streamShellTitlebarRasterCache = new Map();
const streamShellTitlebarArtworkStatus = new Map();

function streamShellTitlebarButtons(registryValue, sevenSeas = false) {
    const registry = (0, ssBackgroundPorts.shared.normalizeStreamShellProviderRegistry)(registryValue);
    return (0, ssBackgroundPorts.shared.streamShellVisibleProviders)(registry, "titlebar", sevenSeas)
        .map(provider => {
            const name = provider.name.replace(/[\r\n\t]/g, " ").slice(0, 48).trim() || provider.id;
            const icon = (STREAM_SHELL_TITLEBAR_BUILTIN_LABELS[provider.id] || provider.icon ||
                name.slice(0, 2).toUpperCase()).replace(/[\r\n\t]/g, " ").slice(0, 8).trim() || "?";
            return { id: provider.id, icon, name, kind: provider.kind,
                artKey: provider.artKey || "",
                color: (0, ssBackgroundPorts.shared.streamShellValidatedTitlebarColor)(provider.titlebarColor) };
        }).slice(0, 128);
}

// A local asset read/offscreen DOM request must never block the entire native
// button list. Chrome may delay an offscreen document during MV3 wake-up.
function streamShellWithTimeout(task, timeoutMs, reason) {
    let timeout;
    const expired = new Promise(resolve => {
        timeout = setTimeout(() => resolve({pngBase64:"",reason}), timeoutMs);
    });
    return Promise.race([Promise.resolve().then(task), expired])
        .finally(() => clearTimeout(timeout));
}

// Fetching a PNG directly avoids an observed offscreen image.decode() stall on
// valid local PNG assets. The source is strictly a key-derived extension URL.
const STREAM_SHELL_NATIVE_PNG_MAX_BYTES = 16384;
async function streamShellReadNativeTitlebarPng(relativePath) {
    if (!relativePath || !/^native\/titlebar-icons\/custom\/custom_[a-z0-9_-]{1,32}\.png$/.test(relativePath))
        return {pngBase64:"",reason:"invalid-primary-path"};
    if (streamShellTitlebarRasterCache.has(relativePath))
        return streamShellTitlebarRasterCache.get(relativePath);
    const pending = streamShellWithTimeout(async () => {
        let response;
        try { response = await fetch(chrome.runtime.getURL(relativePath), {cache:"no-store"}); }
        catch { return {pngBase64:"",reason:"png-fetch-failed"}; }
        if (!response.ok)
            return {pngBase64:"",reason:response.status === 404 ? "file-missing" : "png-fetch-failed"};
        const declaredLength = Number(response.headers?.get?.("content-length") || 0);
        if (declaredLength > STREAM_SHELL_NATIVE_PNG_MAX_BYTES)
            return {pngBase64:"",reason:"png-file-too-large"};
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (!bytes.length || bytes.length > STREAM_SHELL_NATIVE_PNG_MAX_BYTES)
            return {pngBase64:"",reason:"png-file-too-large"};
        const header = [137,80,78,71,13,10,26,10];
        if (bytes.length < 24 || !header.every((part,i) => bytes[i] === part))
            return {pngBase64:"",reason:"invalid-png"};
        // Maximum 16KiB, so one binary string conversion is safe.
        return {pngBase64:btoa(String.fromCharCode(...bytes)),reason:"ok"};
    }, 2500, "png-fetch-timeout").catch(() => ({pngBase64:"",reason:"png-fetch-failed"}));
    streamShellTitlebarRasterCache.set(relativePath,pending);
    const result = await pending;
    // Retry temporary file-access failures; missing local artwork is stable
    // until the next extension reload.
    if (!result.pngBase64 && result.reason !== "file-missing")
        streamShellTitlebarRasterCache.delete(relativePath);
    return result;
}

async function streamShellRasterizeTitlebarIcon(relativePath) {
    if (!relativePath) return {pngBase64:"",reason:"no-artwork-key"};
    if (streamShellTitlebarRasterCache.has(relativePath)) {
        return streamShellTitlebarRasterCache.get(relativePath);
    }
    const pending = (async () => {
        try {
            const result = await streamShellWithTimeout(async () => {
                await (0, ssBackgroundPorts.audio.ensureVolumeOffscreenDocument)();
                const response = await chrome.runtime.sendMessage({
                    target:"stream-shell-titlebar-svg-offscreen",
                    type:"titlebar-render-icon", path:relativePath
                });
                if (response?.ok && typeof response.pngBase64 === "string" &&
                    response.pngBase64.length <= 16000)
                    return {pngBase64:response.pngBase64,reason:"ok"};
                return {pngBase64:"",reason:response?.reason || "no-offscreen-response"};
            }, 2500, "offscreen-timeout");
            return result;
        } catch {
            return {pngBase64:"",reason:"offscreen-unavailable"};
        }
    })();
    streamShellTitlebarRasterCache.set(relativePath,pending);
    const result = await pending;
    // A missing file is stable until extension reload. Transient errors retry.
    if (!result.pngBase64 && result.reason !== "file-missing")
        streamShellTitlebarRasterCache.delete(relativePath);
    return result;
}

async function streamShellTitlebarIconData(button) {
    if (button.kind !== "custom") return "";
    if (!button.artKey) {
        streamShellTitlebarArtworkStatus.set(button.id,{source:"text",reason:"artwork-key-not-set"});
        return "";
    }
    const primaryPath = (0, ssBackgroundPorts.shared.streamShellNativeCustomIconPath)(button.artKey);
    const primary = await streamShellReadNativeTitlebarPng(primaryPath);
    if (primary.pngBase64) {
        streamShellTitlebarArtworkStatus.set(button.id,{source:"native-png",reason:"raw-png-direct",path:primaryPath});
        return primary.pngBase64;
    }
    const fallbackPath = (0, ssBackgroundPorts.shared.streamShellCustomArtworkPath)(button.artKey, "icon");
    const fallback = await streamShellRasterizeTitlebarIcon(fallbackPath);
    if (fallback.pngBase64) {
        streamShellTitlebarArtworkStatus.set(button.id,{source:"provider-svg",reason:"ok",path:fallbackPath,primaryFailure:primary.reason});
        return fallback.pngBase64;
    }
    streamShellTitlebarArtworkStatus.set(button.id,{
        source:"text",reason:"no-renderable-icon",primaryFailure:primary.reason,
        fallbackFailure:fallback.reason,expectedPrimary:primaryPath,expectedFallback:fallbackPath
    });
    return "";
}

async function streamShellTitlebarPayload(registryValue, options = {}) {
    const buttons = streamShellTitlebarButtons(registryValue, options.sevenSeas === true);
    const withArtwork = options.includeArtwork !== false;
    const rows = await Promise.all(buttons.map(async button => {
        const image = withArtwork ? await streamShellTitlebarIconData(button) : "";
        return `${button.id}\t${button.icon}\t${button.name}\t${button.color}\t${image}`;
    }));
    const bytes = new TextEncoder().encode(rows.join("\n"));
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
}

function sendTitlebarProviderPayload() {
    if (!titlebarPort || !titlebarProtocolReady || titlebarProviderPayloadB64 === null) return;
    try {
        titlebarPort.postMessage({
            type: "provider-buttons", protocolVersion: ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION,
            generation: titlebarProviderGeneration, payloadB64: titlebarProviderPayloadB64
        });
        titlebarProviderLastSentAt = Date.now();
    } catch (error) {
        titlebarProviderLastError = "native-send-failed";
    }
}

function streamShellApplyTitlebarPayload(payload, phase) {
    const changed = titlebarProviderSignature !== payload;
    if (changed) {
        titlebarProviderSignature = payload;
        titlebarProviderPayloadB64 = payload;
        titlebarProviderGeneration += 1;
        titlebarProviderAckGeneration = 0;
    }
    titlebarProviderSyncPhase = phase;
    // The heartbeat retries unacknowledged messages; an identical optional
    // artwork result should not immediately duplicate the text-only message.
    if (changed) sendTitlebarProviderPayload();
}

async function syncTitlebarProviderRegistry(registryValue = undefined) {
    if (ssBackgroundPorts.admission.shuttingDown) return;
    if (registryValue === undefined) {
        const expectedEpoch = titlebarProviderStorageEpoch;
        const stored = await chrome.storage.local.get(ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY);
        if (expectedEpoch !== titlebarProviderStorageEpoch) return;
        registryValue = stored[ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY];
    }
    const gateValue = await chrome.storage.local.get("streamShellSevenSeasAcknowledged");
    const sevenSeas = gateValue.streamShellSevenSeasAcknowledged === true;
    const configSignature = JSON.stringify(streamShellTitlebarButtons(registryValue, sevenSeas));
    // A heartbeat or repeated init must not replace loaded icons with placeholders.
    if (configSignature === titlebarProviderConfigSignature && titlebarProviderPayloadB64 !== null) {
        if (titlebarProviderAckGeneration !== titlebarProviderGeneration) sendTitlebarProviderPayload();
        return;
    }
    const renderEpoch = titlebarProviderStorageEpoch;
    const sequence = ++titlebarProviderRenderSequence;
    titlebarProviderConfigSignature = configSignature;
    titlebarProviderLastError = null;
    streamShellTitlebarArtworkStatus.clear();
    for (const button of streamShellTitlebarButtons(registryValue, sevenSeas)) {
        if (button.kind === "custom")
            streamShellTitlebarArtworkStatus.set(button.id, {source:"pending",reason:"artwork-loading"});
    }

    // Phase 1: send ALL buttons immediately, with text/initials. This has no
    // dependency on PNG/SVG decoding or on the offscreen audio document.
    const textPayload = await streamShellTitlebarPayload(registryValue, {includeArtwork:false, sevenSeas});
    if (ssBackgroundPorts.admission.shuttingDown || renderEpoch !== titlebarProviderStorageEpoch ||
        sequence !== titlebarProviderRenderSequence) return;
    streamShellApplyTitlebarPayload(textPayload,"buttons-ready");

    // Phase 2: enhance the same buttons with icons. If rasterization fails,
    // the native helper keeps the valid text-only list instead of losing a provider.
    void streamShellTitlebarPayload(registryValue, {sevenSeas}).then(payload => {
        if (ssBackgroundPorts.admission.shuttingDown || renderEpoch !== titlebarProviderStorageEpoch ||
            sequence !== titlebarProviderRenderSequence) return;
        streamShellApplyTitlebarPayload(payload,"artwork-ready");
    }).catch(error => {
        if (sequence !== titlebarProviderRenderSequence) return;
        titlebarProviderSyncPhase = "artwork-failed";
        titlebarProviderLastError = String(error?.message || error).slice(0,120);
    });
}

// Provider changes affect only the LEFT titlebar buttons. No focus, restore,
// native claims, pane reassert or rightMode updates occur on this path.
chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || (!changes[ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY] && !changes.streamShellSevenSeasAcknowledged)) return;
    titlebarProviderStorageEpoch++;
    void syncTitlebarProviderRegistry(changes[ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]?.newValue)
        .catch(error => console.warn("Native provider sync failed:", error));
});

function getTitlebarGeometryStateKey() {
    return [
        ssBackgroundPorts.display.LEFT.left,
        ssBackgroundPorts.display.LEFT.top,
        ssBackgroundPorts.display.LEFT.width,
        ssBackgroundPorts.display.LEFT.height,
        ssBackgroundPorts.display.RIGHT.left,
        ssBackgroundPorts.display.RIGHT.top,
        ssBackgroundPorts.display.RIGHT.width,
        ssBackgroundPorts.display.RIGHT.height
    ].join(",");
}


async function syncConnectedTitlebarNative() {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !titlebarPort ||
        !titlebarProtocolReady
    ) {
        return;
    }

    const state =
        await chrome.storage.local.get([
            "leftMode",
            "rightMode",
            "twitchTarget"
        ]);

    await (0, ssBackgroundPorts.audio.refreshTitlebarVolumeActive)(
        state.leftMode ||
            "landing",
        state.rightMode ||
            "dashboard"
    );

    const visibilityMode =
        await getTitlebarVisibilityMode();

    // Resolve intent again at send time: an earlier call might have been
    // awaiting visibility while the user changed a pane in the meantime.
    const latest = await chrome.storage.local.get(["leftMode", "rightMode", "twitchTarget"]);
    sendTitlebarState(
        latest.leftMode || "landing",
        latest.rightMode || "dashboard",
        visibilityMode,
        latest.twitchTarget || "resume"
    );
}


/* Explicit owner-graph repair after a user navigation changes Opera focus.
 * The right pane is not switched by a left provider action: these are only
 * bounded HWND stacking corrections, never additional window activations.
 * Never run as a permanent timer (0.19.25 Dashboard/Twitch flicker). */
function scheduleWideRightPaneReassert(expectedRightMode) {
    if (expectedRightMode !== "dashboard" && expectedRightMode !== "twitch") return;

    for (const delay of [0, 180, 480]) {
        setTimeout(async () => {
            if (ssBackgroundPorts.admission.shuttingDown || !titlebarPort || !titlebarProtocolReady) return;
            try {
                const current = await chrome.storage.local.get("rightMode");
                if (current.rightMode !== expectedRightMode) return;
                await syncConnectedTitlebarNative();
                // Re-check after async visibility/state lookup, because the
                // user can select a different right pane in the meantime.
                const latest = await chrome.storage.local.get("rightMode");
                if (latest.rightMode !== expectedRightMode || !titlebarPort || !titlebarProtocolReady) return;
                titlebarPort.postMessage({
                    type: "reassert-right-pane",
                    protocolVersion: ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION,
                    rightMode: expectedRightMode
                });
            } catch {
                // The native helper is optional; normal provider focus stays working.
            }
        }, delay);
    }
}

async function ensureTitlebarNative() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    if (
        titlebarPort &&
        titlebarProtocolReady
    ) {
        await syncConnectedTitlebarNative();
        return;
    }

    if (
        titlebarConnectPromise
    ) {
        await titlebarConnectPromise;
        return;
    }

    titlebarConnectPromise =
        connectTitlebarNative();

    try {
        await titlebarConnectPromise;
    } finally {
        titlebarConnectPromise =
            null;
    }
}


async function connectTitlebarNative() {
    let port;

    try {
        port =
            chrome.runtime.connectNative(
                ssBackgroundPorts.config.TITLEBAR_NATIVE_HOST
            );
    } catch {
        return;
    }

    titlebarLastStateKey =
        null;
    titlebarProtocolReady =
        false;
    titlebarProviderGeneration = 0;
    titlebarProviderAckGeneration = 0;
    titlebarProviderSignature = null;
    titlebarProviderPayloadB64 = null;
    titlebarProviderConfigSignature = null;
    ++titlebarProviderRenderSequence; // invalidate old asynchronous artwork jobs
    titlebarProviderSyncPhase = "connecting";

    port.onMessage.addListener(
        message => {
            handleTitlebarNativeMessage(
                message
            );
        }
    );

    port.onDisconnect.addListener(
        () => {
            if (
                titlebarPort ===
                port
            ) {
                titlebarPort =
                    null;

                titlebarTwitchLifecycle?.reset();
                titlebarLastNativeStatus = null;
                titlebarLastStateKey =
                    null;

                titlebarProtocolReady =
                    false;

                stopTitlebarReconcileLoop();
            }

            try {
                void chrome.runtime.lastError;
            } catch {
            }
        }
    );

    /*
     * Negotiate before sending init. An old helper therefore never receives
     * geometry/state messages it might interpret with an incompatible trust
     * model; it simply times out and is disconnected fail-closed.
     */
    const protocolAccepted =
        await new Promise(
            resolve => {
                let settled = false;

                const finish =
                    accepted => {
                        if (settled) {
                            return;
                        }

                        settled = true;
                        clearTimeout(timeoutId);
                        try {
                            port.onMessage.removeListener(
                                handshakeListener
                            );
                        } catch {
                        }
                        resolve(accepted);
                    };

                const handshakeListener =
                    message => {
                        if (
                            message?.event ===
                                "hello-ack"
                        ) {
                            finish(
                                message.protocolVersion ===
                                    ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION
                            );
                        }
                    };

                port.onMessage.addListener(
                    handshakeListener
                );

                const timeoutId =
                    setTimeout(
                        () => finish(false),
                        1200
                    );

                try {
                    port.postMessage({
                        type:
                            "hello",

                        protocolVersion:
                            ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION
                    });
                } catch {
                    finish(false);
                }
            }
        );

    if (
        !protocolAccepted ||
        ssBackgroundPorts.admission.shuttingDown
    ) {
        titlebarLastNativeStatus = {
            event:
                "protocol-unavailable",
            expected:
                ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION
        };

        try {
            port.disconnect();
        } catch {
        }
        return;
    }

    titlebarPort =
        port;
    titlebarProtocolReady =
        true;
    titlebarTwitchLifecycle?.reset();

    const state =
        await chrome.storage.local.get([
            "leftMode",
            "rightMode",
            "twitchTarget"
        ]);

    let volumeShortcut =
        "";

    try {
        const commands =
            await chrome.commands.getAll();

        volumeShortcut =
            commands.find(
                command =>
                    command.name === "toggle-volume-booster"
            )?.shortcut ||
            "";
    } catch {
    }

    await (0, ssBackgroundPorts.audio.refreshTitlebarVolumeActive)(
        state.leftMode ||
            "landing",
        state.rightMode ||
            "dashboard"
    );

    const visibilityMode =
        await getTitlebarVisibilityMode();

    if (
        titlebarPort !==
            port ||
        !titlebarProtocolReady ||
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    const volumeActive = (0, ssBackgroundPorts.audio.isTitlebarVolumeActive)();
    try {
        port.postMessage({
            type:
                "init",

            protocolVersion:
                ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION,

            left:
                ssBackgroundPorts.display.LEFT.left,

            top:
                ssBackgroundPorts.display.LEFT.top,

            width:
                ssBackgroundPorts.display.LEFT.width,

            height:
                ssBackgroundPorts.display.LEFT.height,

            rightLeft:
                ssBackgroundPorts.display.RIGHT.left,

            rightTop:
                ssBackgroundPorts.display.RIGHT.top,

            rightWidth:
                ssBackgroundPorts.display.RIGHT.width,

            rightHeight:
                ssBackgroundPorts.display.RIGHT.height,

            layoutProfile:
                (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() || "wide",

            leftMode:
                state.leftMode ||
                "landing",

            rightMode:
                state.rightMode ||
                "dashboard",

            twitchTarget:
                state.twitchTarget ||
                "resume",

            visibilityMode,

            settingsOpen:
                titlebarSettingsOpen,

            volumeActive,

            fullscreenActive:
                (titlebarFullscreenWindowId !== null),

            volumeShortcut
        });

        titlebarLastStateKey =
            `${state.leftMode || "landing"}|${state.rightMode || "dashboard"}|${state.twitchTarget || "resume"}|${visibilityMode}|${(0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() || "wide"}|${titlebarSettingsOpen ? "1" : "0"}|${volumeActive ? "1" : "0"}|${(titlebarFullscreenWindowId !== null) ? "1" : "0"}|${getTitlebarGeometryStateKey()}`;

        // Rehydrate native buttons after every successful helper handshake.
        void syncTitlebarProviderRegistry();

        startTitlebarReconcileLoop();

        /* A native-host restart loses the HWND member map while the browser
         * windows themselves survive. Re-announce A-D once after reconnect. */
        void titlebarTwitchLifecycle?.reconnected().catch(() => {});
    } catch {
        try {
            port.disconnect();
        } catch {
        }
    }
}


function stopTitlebarNative() {
    const port =
        titlebarPort;

    titlebarPort =
        null;

    titlebarProtocolReady =
        false;

    titlebarLastStateKey =
        null;

    titlebarSettingsOpen =
        false;

    (0, ssBackgroundPorts.audio.resetTitlebarVolumeActive)();

    clearTitlebarFullscreenState();

    titlebarTwitchLifecycle?.reset();
    stopTitlebarReconcileLoop();

    if (
        !port
    ) {
        return;
    }

    try {
        port.postMessage({
            type:
                "shutdown"
        });
    } catch {
    }

    try {
        port.disconnect();
    } catch {
    }
}


async function getTitlebarVisibilityMode() {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return "none";
    }

    try {
        const [
            state,
            browserWindows
        ] =
            await Promise.all([
                chrome.storage.local.get([
                    "providerWindows",
                    "landingWindowId",
                    "dashboardWindowId",
                    ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY,
                    ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY,
                    ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY,
                    "rightMode"
                ]),
                chrome.windows.getAll({
                    populate:
                        false
                })
            ]);

        const shellWindowIds =
            new Set();

        if (
            Number.isInteger(
                state.landingWindowId
            )
        ) {
            shellWindowIds.add(
                state.landingWindowId
            );
        }

        if (
            Number.isInteger(
                state.dashboardWindowId
            )
        ) {
            shellWindowIds.add(
                state.dashboardWindowId
            );
        }

        if (
            Number.isInteger(
                state[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY]
            )
        ) {
            shellWindowIds.add(
                state[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY]
            );
        }

        const splitWindowIds =
            Array.isArray(state[ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY]?.windowIds)
                ? state[ssBackgroundPorts.config.TWITCH_SPLIT_LAB_STORAGE_KEY].windowIds
                : [];

        for (const windowId of splitWindowIds) {
            if (Number.isInteger(windowId)) {
                shellWindowIds.add(windowId);
            }
        }

        const workspaceRecord = state[ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY];
        for (const slotId of ["a", "b", "c", "d"]) {
            const windowId = workspaceRecord?.slots?.[slotId]?.windowId;
            if (Number.isInteger(windowId)) shellWindowIds.add(windowId);
        }
        if (Number.isInteger(workspaceRecord?.chat?.windowId)) {
            shellWindowIds.add(workspaceRecord.chat.windowId);
        }

        for (
            const windowId
            of Object.values(
                state.providerWindows || {}
            )
        ) {
            if (
                Number.isInteger(
                    windowId
                )
            ) {
                shellWindowIds.add(
                    windowId
                );
            }
        }

        const focusedBrowserWindow =
            browserWindows.find(
                window =>
                    window.focused
            );

        if (
            focusedBrowserWindow
        ) {
            return shellWindowIds.has(
                focusedBrowserWindow.id
            )
                ? "shell"
                : "none";
        }

        return state.rightMode ===
            "discord"
                ? "discord"
                : "none";
    } catch {
        return "none";
    }
}


async function claimFocusedTitlebarSurface(
    expectedWindowId = null
) {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return false;
    }

    if (!titlebarPort) {
        await ensureTitlebarNative();
    }

    if (
        !titlebarPort ||
        !titlebarProtocolReady
    ) {
        return false;
    }

    try {
        const layoutProfile =
            (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() || "wide";

        const state =
            await chrome.storage.local.get([
                "providerWindows",
                "landingWindowId",
                "dashboardWindowId",
                ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY,
                ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY,
                "leftMode",
                "rightMode"
            ]);

        let focusedWindow = null;

        if (
            Number.isInteger(
                expectedWindowId
            )
        ) {
            focusedWindow =
                await chrome.windows.get(
                    expectedWindowId,
                    {
                        populate:
                            true
                    }
                );

            if (
                layoutProfile === "compact" &&
                focusedWindow?.focused !==
                    true
            ) {
                return false;
            }
        } else {
            focusedWindow =
                await chrome.windows.getLastFocused({
                    populate:
                        true
                });

            if (focusedWindow?.focused !== true) {
                return false;
            }
        }

        if (
            !Number.isInteger(
                focusedWindow?.id
            ) ||
            focusedWindow.state ===
                "minimized"
        ) {
            return false;
        }

        let surfaceMode = null;
        let surfaceSide = null;
        let surfaceMember = null;

        if (
            focusedWindow.id ===
                state.landingWindowId &&
            layoutProfile ===
                "wide"
        ) {
            surfaceMode = "landing";
            surfaceSide = "left";
        } else if (
            focusedWindow.id ===
                state.dashboardWindowId
        ) {
            surfaceMode = "dashboard";
            surfaceSide =
                layoutProfile === "compact"
                    ? "left"
                    : "right";
        } else if (
            layoutProfile === "wide" &&
            focusedWindow.id === state[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY]
        ) {
            surfaceMode = "twitch";
            surfaceSide = "right";
        } else {
            if (layoutProfile === "wide") {
                const workspaceRecord = state[ssBackgroundPorts.config.TWITCH_WORKSPACE_V2_STORAGE_KEY];
                for (const slotId of ["a", "b", "c", "d"]) {
                    if (workspaceRecord?.slots?.[slotId]?.windowId === focusedWindow.id) {
                        surfaceMode = "twitch";
                        surfaceSide = "right";
                        surfaceMember = slotId;
                        break;
                    }
                }
                if (!surfaceMember && workspaceRecord?.chat?.windowId === focusedWindow.id) {
                    surfaceMode = "twitch";
                    surfaceSide = "right";
                    surfaceMember = "chat";
                }
            }

            if (!surfaceMode) {
                const providerEntry =
                    Object.entries(
                        state.providerWindows || {}
                    )
                        .find(
                            ([provider, windowId]) =>
                                (0, ssBackgroundPorts.providerTargets.getProviderTarget)(provider) &&
                                windowId === focusedWindow.id
                        );

                surfaceMode =
                    providerEntry?.[0] ||
                    null;
                surfaceSide =
                    surfaceMode
                        ? "left"
                        : null;
            }
        }

        if (
            !surfaceMode ||
            !surfaceSide
        ) {
            return false;
        }

        const intendedSurface =
            surfaceSide === "left"
                ? state.leftMode
                : state.rightMode;

        if (
            intendedSurface !==
                surfaceMode
        ) {
            return false;
        }

        const activeTab =
            focusedWindow.tabs?.find(
                tab =>
                    tab.active
            ) ||
            focusedWindow.tabs?.[0] ||
            null;

        const titleHint =
            typeof activeTab?.title === "string"
                ? activeTab.title.trim().slice(0, 180)
                : "";

        /*
         * HWND identity is fail-closed. A managed chrome.windows ID alone is
         * not enough because Chromium and Win32 focus can race. Compact requires
         * the matching native foreground HWND; Wide validates the explicit claim
         * against its pane plus this non-empty title fingerprint so left/right
         * surfaces can be onboarded concurrently.
         */
        if (!titleHint) {
            return false;
        }

        const claim = {
            type:
                "claim",

            protocolVersion:
                ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION,

            layoutProfile,

            side:
                surfaceSide,

            mode:
                surfaceMode,

            titleHint
        };

        if (surfaceMember) {
            const rect = (0, ssBackgroundPorts.twitchGeometry.getTwitchWorkspaceV2Rects)()[surfaceMember];
            if (rect) {
                claim.member = surfaceMember;
                claim.left = rect.left;
                claim.top = rect.top;
                claim.width = rect.width;
                claim.height = rect.height;
            }
        }

        titlebarPort.postMessage(claim);

        return true;
    } catch {
        return false;
    }
}


function cancelTitlebarClaimRetries(
    notifyNative = false
) {
    titlebarClaimRetryGeneration +=
        1;

    if (
        !notifyNative ||
        !titlebarPort
    ) {
        return;
    }

    try {
        titlebarPort.postMessage({
            type:
                "claim-cancel",

            protocolVersion:
                ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION
        });
    } catch {
    }
}


function scheduleTitlebarClaimRetries(
    expectedWindowId
) {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !Number.isInteger(
            expectedWindowId
        )
    ) {
        return;
    }

    const generation =
        titlebarClaimRetryGeneration;

    /*
     * First probes are deliberately tight so a brand-new provider gets native
     * chrome/taskbar identity as soon as Chromium exposes its first title. The
     * later probes cover slower DRM/login startups without polling forever.
     */
    const delays =
        [80, 180, 350, 700, 1200, 2000, 3200, 5000, 7500];

    for (const delay of delays) {
        setTimeout(
            () => {
                if (
                    ssBackgroundPorts.admission.shuttingDown ||
                    generation !==
                        titlebarClaimRetryGeneration
                ) {
                    return;
                }

                claimFocusedTitlebarSurface(
                    expectedWindowId
                )
                    .catch(
                        () => {}
                    );
            },
            delay
        );
    }
}


function stopTitlebarReconcileLoop() {
    if (
        titlebarReconcileTimer !==
            null
    ) {
        clearInterval(
            titlebarReconcileTimer
        );
        titlebarReconcileTimer =
            null;
    }
}


let titlebarSlowReconcileInFlight = false;
// A normal native heartbeat is cheap and mandatory. Browser-wide recovery
// queries are not: do not poke Opera's parked renderer windows every 10s
// while an unrelated application (e.g. a fullscreen game) owns focus.
// The focus fast-path updates this memory-only visibility hint without IPC.
let titlebarSlowReconcileSkippedUnmanaged = 0;
let titlebarSlowReconcileLastRanAt = null;
function shouldDeferTitlebarSlowReconcile() {
    return (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === 'wide' &&
        ssBackgroundPorts.focusCache.shellWideFocusCacheReady === true && ssBackgroundPorts.focusCache.shellWideFocusVisibility === 'none';
}

function isTitlebarConnected() {
    return Boolean(titlebarPort);
}

function isTitlebarTwitchCommandReady() {
    return !ssBackgroundPorts.admission.shuttingDown && isTitlebarConnected() &&
        Boolean(titlebarProtocolReady);
}

function postTitlebarTwitchCommand(command) {
    if (!isTitlebarTwitchCommandReady()) return false;
    try {
        titlebarPort.postMessage({
            ...command,
            protocolVersion: ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION
        });
        return true;
    } catch {
        return false;
    }
}

function postTitlebarTwitchWindowClaim(member, titleHint, {left, top, width, height},
    {browserWindowId, forceRebind} = {}) {
    return postTitlebarTwitchCommand({
        type: "claim",
        layoutProfile: "wide",
        side: "right",
        mode: "twitch",
        member,
        titleHint,
        // The legacy Split Lab sends no browser-window identity.
        ...(browserWindowId === undefined ? {} : {browserWindowId, forceRebind}),
        left, top, width, height
    });
}

function postTitlebarTwitchClusterRaise(selectedMember) {
    return postTitlebarTwitchCommand({type: "raise-twitch-cluster", selectedMember});
}

function postTitlebarTwitchPaneFullscreen(member, enabled, {left, top, width, height}) {
    return postTitlebarTwitchCommand({
        type: "set-twitch-pane-fullscreen",
        member,
        enabled: enabled === true,
        left, top, width, height
    });
}

function getTitlebarTwitchClusterDiagnostics() {
    return {
        nativeClusterMembers: Number.isInteger(titlebarLastNativeStatus?.twitchClusterMembers)
            ? titlebarLastNativeStatus.twitchClusterMembers
            : null,
        nativeClusterMap: titlebarLastNativeStatus?.twitchClusterMap || null
    };
}

function getFreshTitlebarTwitchMemberIds() {
    const status = titlebarLastNativeStatus;
    if (status?.event !== "status" || status.heartbeatFresh !== true) return null;

    // A fresh empty map means the helper reports no members. A stale
    // heartbeat cannot be used to invalidate a previously confirmed claim.
    return new Set(String(status.twitchClusterMap || "")
        .split(";").map(entry => entry.split("=")[0].toLowerCase()).filter(Boolean));
}

function getTitlebarDiagnosticsSnapshot() {
    return {
        titlebarConnected: isTitlebarConnected(),
        titlebarProtocolReady: titlebarProtocolReady === true,
        titlebarProtocolVersion: ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION,
        titlebarReconcileIntervalMs: ssBackgroundPorts.config.TITLEBAR_RECONCILE_INTERVAL_MS,
        titlebarNativeStatus: structuredClone(titlebarLastNativeStatus),
        titlebarSettingsOpen: titlebarSettingsOpen === true,
        titlebarVolumeActive: (0, ssBackgroundPorts.audio.isTitlebarVolumeActive)() === true,
        titlebarArtwork: structuredClone(Object.fromEntries(streamShellTitlebarArtworkStatus)),
        titlebarProviderSync: {
            phase: titlebarProviderSyncPhase,
            generation: titlebarProviderGeneration,
            acknowledgedGeneration: titlebarProviderAckGeneration,
            lastSentAt: titlebarProviderLastSentAt,
            lastAcknowledgedAt: titlebarProviderLastAckAt,
            skippedIcons: titlebarProviderLastRejectedIconCount,
            lastError: titlebarProviderLastError
        },
        runtimeCounters: {
            nativeSlowAuditSkippedUnmanaged: titlebarSlowReconcileSkippedUnmanaged,
            nativeSlowAuditLastRunAt: titlebarSlowReconcileLastRanAt,
            nativeSlowAuditDeferred: shouldDeferTitlebarSlowReconcile()
        }
    };
}

async function titlebarReconcileSlowPass() {
    if (titlebarSlowReconcileInFlight || ssBackgroundPorts.admission.shuttingDown || !titlebarProtocolReady) return;
    if (shouldDeferTitlebarSlowReconcile()) {
        titlebarSlowReconcileSkippedUnmanaged++;
        return;
    }
    titlebarSlowReconcileInFlight = true;
    titlebarSlowReconcileLastRanAt = Date.now();
    try {
        await claimFocusedTitlebarSurface();
        await titlebarTwitchLifecycle?.audit();
    } catch (error) {
        console.warn("Stream Shell native surface reconciliation failed:", error);
    } finally {
        titlebarSlowReconcileInFlight = false;
    }
}

function reportStreamShellPerformanceIncident(input) {
    const incident = (0, ssBackgroundPorts.telemetry.queueStreamShellPerformanceIncident)(input);
    if (!incident || ssBackgroundPorts.admission.shuttingDown ||
        !titlebarProtocolReady) return;

    try {
        titlebarPort?.postMessage({
            type: 'performance-event',
            protocolVersion: ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION,
            source: incident.source,
            kind: incident.kind,
            durationMs: incident.durationMs,
            visible: incident.visible
        });
    } catch {
        // The worker has already queued the local copy.
    }
}


function startTitlebarReconcileLoop() {
    stopTitlebarReconcileLoop();

    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !titlebarPort ||
        !titlebarProtocolReady
    ) {
        return;
    }

    let titlebarReconcileTick = 0;
    let diagnosticHeartbeatSequence = 0;
    let lastPerformanceTick = performance.now();

    titlebarReconcileTimer =
        setInterval(
            () => {
                if (
                    ssBackgroundPorts.admission.shuttingDown ||
                    !titlebarPort ||
                    !titlebarProtocolReady
                ) {
                    stopTitlebarReconcileLoop();
                    return;
                }

                // Measure callback delay before any native/browser work.
                // Delayed service-worker callbacks are evidence of a stall,
                // though browser power management can cause similar gaps.
                const tickNow = performance.now();
                const lag = tickNow - lastPerformanceTick - ssBackgroundPorts.config.TITLEBAR_RECONCILE_INTERVAL_MS;
                lastPerformanceTick = tickNow;
                if (lag >= 2000 && lag < 86400000) {
                    reportStreamShellPerformanceIncident({
                        source: 'background', kind: 'background-timer-gap',
                        durationMs: lag, visible: true
                    });
                }

                try {
                    titlebarPort.postMessage({
                        type:
                            "heartbeat",
                        sequence: diagnosticHeartbeatSequence = (diagnosticHeartbeatSequence % 2147483647) + 1,
                        sentAtUtc: new Date().toISOString(),

                        protocolVersion:
                            ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION
                    });
                } catch {
                    return;
                }

                /*
                 * Heartbeats need to remain comfortably inside the native
                 * 6.5-second freshness window. Surface claims are already
                 * event-driven, so use the periodic path only as a 10-second
                 * self-heal instead of re-querying browser/native state on
                 * every heartbeat.
                 */
                // A lost update/ack is retried without any HWND or z-order action.
                if (titlebarProviderGeneration > titlebarProviderAckGeneration &&
                    titlebarReconcileTick % 4 === 0) sendTitlebarProviderPayload();

                titlebarReconcileTick += 1;
                if (titlebarReconcileTick % 4 === 0) {
                    // Never pile up overlapping browser/window queries when Opera
                    // is under GPU or UI-thread pressure.
                    void titlebarReconcileSlowPass();
                }
            },
            ssBackgroundPorts.config.TITLEBAR_RECONCILE_INTERVAL_MS
        );
}


function requestTitlebarFocus(
    side
) {
    if (
        !titlebarPort ||
        !titlebarProtocolReady ||
        (
            side !== "left" &&
            side !== "right"
        )
    ) {
        return;
    }

    try {
        titlebarPort.postMessage({
            type:
                "focus",

            protocolVersion:
                ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION,

            side
        });
    } catch {
    }
}


function sendTitlebarState(
    leftMode,
    rightMode,
    visibilityMode = "none",
    twitchTarget = "resume"
) {
    if (
        !titlebarPort ||
        !titlebarProtocolReady
    ) {
        return;
    }

    const nextLeft =
        leftMode ||
        "landing";

    const nextRight =
        rightMode ||
        "dashboard";

    const nextVisibility =
        visibilityMode ||
        "none";

    const nextTwitchTarget =
        twitchTarget === "drops"
            ? "drops"
            : "resume";

    const layoutProfile =
        (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() || "wide";

    const volumeActive = (0, ssBackgroundPorts.audio.isTitlebarVolumeActive)();
    const key =
        `${nextLeft}|${nextRight}|${nextTwitchTarget}|${nextVisibility}|${layoutProfile}|${titlebarSettingsOpen ? "1" : "0"}|${volumeActive ? "1" : "0"}|${(titlebarFullscreenWindowId !== null) ? "1" : "0"}|${getTitlebarGeometryStateKey()}`;

    if (
        key ===
        titlebarLastStateKey
    ) {
        return;
    }

    try {
        titlebarPort.postMessage({
            type:
                "state",

            protocolVersion:
                ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION,

            layoutProfile,

            leftMode:
                nextLeft,

            rightMode:
                nextRight,

            twitchTarget:
                nextTwitchTarget,

            visibilityMode:
                nextVisibility,

            settingsOpen:
                titlebarSettingsOpen,

            volumeActive,

            fullscreenActive:
                (titlebarFullscreenWindowId !== null),

            left:
                ssBackgroundPorts.display.LEFT.left,

            top:
                ssBackgroundPorts.display.LEFT.top,

            width:
                ssBackgroundPorts.display.LEFT.width,

            height:
                ssBackgroundPorts.display.LEFT.height,

            rightLeft:
                ssBackgroundPorts.display.RIGHT.left,

            rightTop:
                ssBackgroundPorts.display.RIGHT.top,

            rightWidth:
                ssBackgroundPorts.display.RIGHT.width,

            rightHeight:
                ssBackgroundPorts.display.RIGHT.height
        });

        titlebarLastStateKey =
            key;
    } catch {
    }
}


async function setTitlebarSettingsOpen(
    open
) {
    const nextOpen =
        open === true;

    if (
        titlebarSettingsOpen ===
        nextOpen
    ) {
        return;
    }

    titlebarSettingsOpen =
        nextOpen;

    const [
        state,
        visibilityMode
    ] =
        await Promise.all([
            chrome.storage.local.get([
                "leftMode",
                "rightMode",
                "twitchTarget"
            ]),
            getTitlebarVisibilityMode()
        ]);

    sendTitlebarState(
        state.leftMode ||
            "landing",
        state.rightMode ||
            "dashboard",
        visibilityMode,
        state.twitchTarget ||
            "resume"
    );
}


let titlebarTwitchLifecycle = null;

function bindTitlebarTwitchLifecycle({ reset, reconnected, audit, accepted, expired }) {
    if (titlebarTwitchLifecycle || [reset, reconnected, audit, accepted, expired].some(handler => typeof handler !== "function")) {
        throw new Error("The native Twitch claim lifecycle must be bound exactly once.");
    }
    titlebarTwitchLifecycle = Object.freeze({ reset, reconnected, audit, accepted, expired });
}

let titlebarActionHandler = null;

function bindTitlebarActionHandler(handler) {
    if (titlebarActionHandler || typeof handler !== "function") {
        throw new Error("Native titlebar action handler must be bound exactly once.");
    }
    titlebarActionHandler = handler;
}

function handleTitlebarNativeMessage(
    message
) {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return;
    }

    if (
        message?.event ===
            "status"
    ) {
        titlebarLastNativeStatus =
            message;
        return;
    }

    if (
        message?.event ===
            "protocol-mismatch"
    ) {
        titlebarLastNativeStatus =
            message;
        titlebarProtocolReady =
            false;
        stopTitlebarReconcileLoop();
        try {
            titlebarPort?.disconnect();
        } catch {
        }
        return;
    }

    if (message?.event === "provider-buttons-ack") {
        if (message.accepted === true && message.protocolVersion === ssBackgroundPorts.config.TITLEBAR_PROTOCOL_VERSION &&
            message.generation === titlebarProviderGeneration) {
            titlebarProviderAckGeneration = message.generation;
            titlebarProviderLastAckAt = Date.now();
            titlebarProviderLastRejectedIconCount = Number(message.skippedIcons) || 0;
            if (titlebarProviderLastRejectedIconCount > 0)
                titlebarProviderLastError = `native-skipped-${titlebarProviderLastRejectedIconCount}-icons`;
        } else if (message.accepted === false && message.generation === titlebarProviderGeneration) {
            titlebarProviderLastError = "native-rejected-provider-payload";
        }
        return;
    }

    if (
        message?.event ===
            "claim-accepted"
    ) {
        try {
            titlebarTwitchLifecycle?.accepted(message);
        } catch {
        }
        /*
         * Claims are idempotent. Leave any already scheduled onboarding probes
         * alive so concurrent Wide surfaces cannot cancel each other. A real
         * unmanaged-window transition cancels the whole generation instead.
         */
        return;
    }

    if (message?.event === "claim-expired") {
        titlebarTwitchLifecycle?.expired(message);
        return;
    }

    if (
        message?.event !==
            "action"
    ) {
        return;
    }

    if (typeof message.action !== "string" || !titlebarActionHandler) return;
    titlebarActionHandler(message.action);
}


/*
 * ============================================================
 * TAB-LEVEL VOLUME BOOSTER
 * ============================================================
 *
 * DRM providers cannot safely be routed through
 * createMediaElementSource(). Stream Shell therefore captures the current
 * provider tab and replays its audio through an offscreen AudioContext.
 * The native titlebar button is bridged through a Chromium command so the
 * tabCapture API receives the activeTab grant it explicitly requires.
 */

let titlebarVolumeActive = false;

function isTitlebarVolumeActive() {
    return titlebarVolumeActive;
}

function resetTitlebarVolumeActive() {
    titlebarVolumeActive = false;
}

const VOLUME_CAPTURE_SESSION_KEY =
    "streamShellVolumeCaptureSession";

const VOLUME_CAPTURE_COMMAND =
    "toggle-volume-booster";

const VOLUME_CAPTURE_OFFSCREEN_URL =
    "offscreen/volume-audio.html";

const VOLUME_CAPTURE_STORAGE_PREFIX =
    "streamShellVolumeBoost_";

const VOLUME_CAPTURE_PROFILE_PREFIX =
    "streamShellAudioProfile_";

const VOLUME_CAPTURE_MIN =
    100;

const VOLUME_CAPTURE_MAX =
    600;

let volumeOffscreenCreation =
    null;


function normalizeVolumeCapturePercent(value) {
    const numeric =
        Number(value);

    if (!Number.isFinite(numeric)) {
        return VOLUME_CAPTURE_MIN;
    }

    return Math.min(
        VOLUME_CAPTURE_MAX,
        Math.max(
            VOLUME_CAPTURE_MIN,
            numeric
        )
    );
}


function volumeCaptureStorageKey(provider) {
    return `${VOLUME_CAPTURE_STORAGE_PREFIX}${provider}`;
}


function volumeCaptureProfileKey(provider) {
    return `${VOLUME_CAPTURE_PROFILE_PREFIX}${provider}`;
}


function normalizeVolumeCaptureProfile(value) {
    const profile = String(value || "normal").toLowerCase();
    return ["normal", "dialogue", "night"].includes(profile)
        ? profile
        : "normal";
}


function isVolumeCaptureProvider(provider) {
    return Boolean((0, ssBackgroundPorts.providerTargets.getProviderTarget)(provider) || provider === "twitch");
}

function volumeCaptureProviders() {
    return [...(0, ssBackgroundPorts.providerTargets.listProviderTargetIds)(), "twitch"];
}

function providerFromVolumeTabUrl(url) {
    const value =
        String(url || "").toLowerCase();

    if (value.includes("youtube.com")) return "youtube";
    if (value.includes("netflix.com")) return "netflix";
    if (value.includes("primevideo.com") || value.includes("amazon.de/gp/video")) return "prime";
    if (value.includes("disneyplus.com")) return "disney";
    if (value.includes("crunchyroll.com")) return "crunchyroll";
    if (value.includes("twitch.tv")) return "twitch";

    return null;
}


async function getVolumeCaptureSession() {
    try {
        const stored =
            await chrome.storage.session.get(
                VOLUME_CAPTURE_SESSION_KEY
            );

        const session =
            stored[VOLUME_CAPTURE_SESSION_KEY];

        return (
            session &&
            Number.isInteger(session.tabId) &&
            isVolumeCaptureProvider(session.provider)
        )
            ? session
            : null;
    } catch {
        return null;
    }
}


async function setVolumeCaptureSession(session) {
    try {
        if (!session) {
            await chrome.storage.session.remove(
                VOLUME_CAPTURE_SESSION_KEY
            );
            return;
        }

        await chrome.storage.session.set({
            [VOLUME_CAPTURE_SESSION_KEY]: session
        });
    } catch {
    }
}


async function getStoredVolumeCapturePercent(provider) {
    const key =
        volumeCaptureStorageKey(provider);

    try {
        const stored =
            await chrome.storage.local.get(key);

        return normalizeVolumeCapturePercent(
            stored[key]
        );
    } catch {
        return VOLUME_CAPTURE_MIN;
    }
}


async function getStoredVolumeCaptureProfile(provider) {
    const key = volumeCaptureProfileKey(provider);

    try {
        const stored = await chrome.storage.local.get(key);
        return normalizeVolumeCaptureProfile(stored[key]);
    } catch {
        return "normal";
    }
}


async function ensureVolumeOffscreenDocument() {
    const offscreenUrl =
        chrome.runtime.getURL(
            VOLUME_CAPTURE_OFFSCREEN_URL
        );

    try {
        const existing =
            await chrome.runtime.getContexts({
                contextTypes: [
                    "OFFSCREEN_DOCUMENT"
                ],
                documentUrls: [
                    offscreenUrl
                ]
            });

        if (existing.length) {
            return;
        }
    } catch {
        /* Continue with creation; older Chromium builds simply reject getContexts. */
    }

    if (volumeOffscreenCreation) {
        await volumeOffscreenCreation;
        return;
    }

    volumeOffscreenCreation =
        chrome.offscreen.createDocument({
            url:
                VOLUME_CAPTURE_OFFSCREEN_URL,
            reasons: [
                "USER_MEDIA"
            ],
            justification:
                "Replay the active provider tab through the user-controlled Stream Shell audio processing chain."
        });

    try {
        await volumeOffscreenCreation;
    } finally {
        volumeOffscreenCreation =
            null;
    }
}


async function closeVolumeOffscreenDocument() {
    try {
        await chrome.offscreen.closeDocument();
    } catch {
    }
}


async function sendVolumeOffscreenMessage(message) {
    try {
        return await chrome.runtime.sendMessage({
            ...message,
            target:
                "stream-shell-volume-offscreen"
        });
    } catch {
        return null;
    }
}



async function waitForVolumeCaptureRelease(tabId, timeoutMs = 1200) {
    const deadline = Date.now() + timeoutMs;

    while (Date.now() < deadline) {
        try {
            const captures = await chrome.tabCapture.getCapturedTabs();
            const active = captures.some(info =>
                info.tabId === tabId &&
                (info.status === "pending" || info.status === "active")
            );

            if (!active) return true;
        } catch {
            return true;
        }

        await new Promise(resolve => setTimeout(resolve, 35));
    }

    return false;
}


async function suspendVolumeCaptureForFullscreen(tabId) {
    const session = await getVolumeCaptureSession();

    if (!session || session.tabId !== tabId) {
        return {
            ok: true,
            suspended: false
        };
    }

    if (session.fullscreenSuspended === true) {
        return {
            ok: true,
            suspended: true
        };
    }

    // Persist the logical booster session before stopping tabCapture. The
    // tabCapture "stopped" event is therefore distinguishable from a real
    // user/track shutdown and must not clear the titlebar state.
    await setVolumeCaptureSession({
        ...session,
        fullscreenSuspended: true
    });

    titlebarVolumeActive = true;

    await sendVolumeOffscreenMessage({
        type: "volume-capture-stop",
        tabId
    });

    let released = await waitForVolumeCaptureRelease(tabId, 450);

    if (!released) {
        // Force-close the offscreen owner as a deterministic fallback. It is
        // recreated on resume; this still stays well inside Chromium's
        // transient user-activation window for requestFullscreen().
        await closeVolumeOffscreenDocument();
        released = await waitForVolumeCaptureRelease(tabId, 750);
    }

    return {
        ok: released,
        suspended: released
    };
}


async function resumeVolumeCaptureAfterFullscreen(tabId) {
    const session = await getVolumeCaptureSession();

    if (
        !session ||
        session.tabId !== tabId ||
        session.fullscreenSuspended !== true
    ) {
        return {
            ok: true,
            resumed: false
        };
    }

    let tab;
    try {
        tab = await chrome.tabs.get(tabId);
    } catch {
        tab = null;
    }

    const provider = providerFromVolumeTabUrl(tab?.url) || session.provider;

    if (!tab?.id || provider !== session.provider) {
        await setVolumeCaptureSession(null);
        titlebarVolumeActive = false;
        if (!ssBackgroundPorts.admission.shuttingDown) await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
        return {
            ok: false,
            resumed: false,
            error: "Provider tab is no longer available."
        };
    }

    await ensureVolumeOffscreenDocument();

    let streamId = null;
    let lastError = null;

    // A just-stopped capture can remain pending in Chromium for a handful of
    // milliseconds. Retry that race locally; permission failures are not
    // hidden and will fall through to the normal inactive state.
    for (const delay of [0, 60, 140]) {
        if (delay) {
            await new Promise(resolve => setTimeout(resolve, delay));
        }

        try {
            streamId = await chrome.tabCapture.getMediaStreamId({
                targetTabId: tabId
            });
            if (streamId) break;
        } catch (error) {
            lastError = error;
        }
    }

    if (!streamId) {
        await closeVolumeOffscreenDocument();
        await setVolumeCaptureSession(null);
        titlebarVolumeActive = false;
        if (!ssBackgroundPorts.admission.shuttingDown) await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
        return {
            ok: false,
            resumed: false,
            error: lastError?.message || "Volume capture could not resume."
        };
    }

    const response = await sendVolumeOffscreenMessage({
        type: "volume-capture-start",
        tabId,
        provider: session.provider,
        percent: normalizeVolumeCapturePercent(session.percent),
        profile: normalizeVolumeCaptureProfile(session.profile),
        streamId
    });

    if (!response?.ok) {
        await closeVolumeOffscreenDocument();
        await setVolumeCaptureSession(null);
        titlebarVolumeActive = false;
        if (!ssBackgroundPorts.admission.shuttingDown) await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
        return {
            ok: false,
            resumed: false,
            error: response?.error || "Offscreen audio routing could not resume."
        };
    }

    await setVolumeCaptureSession({
        ...session,
        fullscreenSuspended: false
    });

    titlebarVolumeActive = true;

    if (!ssBackgroundPorts.admission.shuttingDown) {
        await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
    }

    return {
        ok: true,
        resumed: true
    };
}


async function refreshTitlebarVolumeActive(leftMode = null, rightMode = null) {
    const session =
        await getVolumeCaptureSession();

    if (!session) {
        titlebarVolumeActive =
            false;
        return false;
    }

    if (session.fullscreenSuspended === true) {
        titlebarVolumeActive =
            session.provider === "twitch"
                ? (rightMode ? rightMode === "twitch" : true)
                : (leftMode ? session.provider === leftMode : true);
        return titlebarVolumeActive;
    }

    let captured =
        false;

    try {
        const captures =
            await chrome.tabCapture.getCapturedTabs();

        captured =
            captures.some(
                info =>
                    info.tabId === session.tabId &&
                    (
                        info.status === "pending" ||
                        info.status === "active"
                    )
            );
    } catch {
        /* Keep the persisted session as the fallback if the status API is unavailable. */
        captured =
            true;
    }

    if (!captured) {
        await setVolumeCaptureSession(null);
        titlebarVolumeActive =
            false;
        return false;
    }

    titlebarVolumeActive =
        session.provider === "twitch"
            ? (rightMode ? rightMode === "twitch" : true)
            : (leftMode ? session.provider === leftMode : true);

    return titlebarVolumeActive;
}


async function updateActiveVolumeCaptureGain(provider, percent) {
    const session =
        await getVolumeCaptureSession();

    if (
        !session ||
        session.provider !== provider
    ) {
        return false;
    }

    const normalized =
        normalizeVolumeCapturePercent(percent);

    if (session.fullscreenSuspended === true) {
        await setVolumeCaptureSession({
            ...session,
            percent: normalized
        });
        return true;
    }

    const response =
        await sendVolumeOffscreenMessage({
            type:
                "volume-capture-set-gain",
            tabId:
                session.tabId,
            percent:
                normalized
        });

    if (response?.ok) {
        await setVolumeCaptureSession({
            ...session,
            percent:
                normalized
        });
        return true;
    }

    return false;
}


async function updateActiveVolumeCaptureProfile(provider, profile) {
    const session = await getVolumeCaptureSession();

    if (!session || session.provider !== provider) {
        return false;
    }

    const normalized = normalizeVolumeCaptureProfile(profile);

    if (session.fullscreenSuspended === true) {
        await setVolumeCaptureSession({
            ...session,
            profile: normalized
        });
        return true;
    }

    const response = await sendVolumeOffscreenMessage({
        type: "volume-capture-set-profile",
        tabId: session.tabId,
        profile: normalized
    });

    if (response?.ok) {
        await setVolumeCaptureSession({
            ...session,
            profile: normalized
        });
        return true;
    }

    return false;
}


async function stopVolumeCapture(shouldBroadcast = true) {
    const session =
        await getVolumeCaptureSession();

    await setVolumeCaptureSession(null);
    titlebarVolumeActive =
        false;

    if (session) {
        await sendVolumeOffscreenMessage({
            type:
                "volume-capture-stop",
            tabId:
                session.tabId
        });
    }

    await closeVolumeOffscreenDocument();

    if (
        shouldBroadcast &&
        !ssBackgroundPorts.admission.shuttingDown
    ) {
        await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
    }
}


async function stopVolumeCaptureForProviderChange(nextProvider) {
    const session =
        await getVolumeCaptureSession();

    if (
        session &&
        session.provider !== nextProvider
    ) {
        await stopVolumeCapture(false);
    }
}


async function startVolumeCapture(tab, provider) {
    if (
        ssBackgroundPorts.admission.shuttingDown ||
        !tab?.id ||
        !isVolumeCaptureProvider(provider)
    ) {
        return false;
    }

    const existing =
        await getVolumeCaptureSession();

    if (
        existing &&
        existing.tabId === tab.id
    ) {
        await stopVolumeCapture();
        return false;
    }

    if (existing) {
        await stopVolumeCapture(false);
    }

    const [percent, profile] =
        await Promise.all([
            getStoredVolumeCapturePercent(provider),
            getStoredVolumeCaptureProfile(provider)
        ]);

    await ensureVolumeOffscreenDocument();

    let streamId;

    try {
        streamId =
            await chrome.tabCapture.getMediaStreamId({
                targetTabId:
                    tab.id
            });
    } catch (error) {
        await closeVolumeOffscreenDocument();
        console.warn(
            "Stream Shell volume capture could not start:",
            error
        );
        return false;
    }

    const response =
        await sendVolumeOffscreenMessage({
            type:
                "volume-capture-start",
            tabId:
                tab.id,
            provider,
            percent,
            profile,
            streamId
        });

    if (!response?.ok) {
        await closeVolumeOffscreenDocument();
        console.warn(
            "Stream Shell offscreen volume routing failed:",
            response?.error || "unknown error"
        );
        return false;
    }

    await setVolumeCaptureSession({
        tabId:
            tab.id,
        provider,
        percent,
        profile
    });

    titlebarVolumeActive =
        true;

    await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
    return true;
}


async function toggleVolumeCaptureFromCommand(tab) {
    if (ssBackgroundPorts.admission.shuttingDown) {
        return;
    }

    const state =
        await chrome.storage.local.get([
            "leftMode",
            "rightMode",
            "providerWindows",
            ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY
        ]);

    const tabProvider = providerFromVolumeTabUrl(tab?.url);
    let provider = null;
    let expectedWindowId = null;

    if (
        tabProvider === "twitch" &&
        state.rightMode === "twitch" &&
        tab?.windowId === state[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY]
    ) {
        provider = "twitch";
        expectedWindowId = state[ssBackgroundPorts.config.TWITCH_WINDOW_STORAGE_KEY];
    } else if ((0, ssBackgroundPorts.providerTargets.getProviderTarget)(state.leftMode)) {
        provider = state.leftMode;
        expectedWindowId = state.providerWindows?.[provider];
    } else if (tabProvider && tabProvider !== "twitch") {
        provider = tabProvider;
        expectedWindowId = state.providerWindows?.[provider];
    }

    if (!provider || !Number.isInteger(expectedWindowId)) {
        return;
    }

    if (
        provider === "twitch" &&
        await (0, ssBackgroundPorts.twitchSettings.getTwitchSetting)("streamShellTwitchAutoMute", true)
    ) {
        const session = await getVolumeCaptureSession();
        if (session?.provider === "twitch") {
            await stopVolumeCapture();
        }
        return;
    }

    let targetTab =
        tab;

    if (
        !targetTab?.id ||
        (
            Number.isInteger(expectedWindowId) &&
            targetTab.windowId !== expectedWindowId
        )
    ) {
        try {
            const tabs =
                await chrome.tabs.query({
                    active:
                        true,
                    windowId:
                        expectedWindowId
                });

            targetTab =
                tabs[0] || null;
        } catch {
            targetTab =
                null;
        }
    }

    if (!targetTab?.id) {
        return;
    }

    const activeProvider =
        providerFromVolumeTabUrl(
            targetTab.url
        );

    if (
        activeProvider &&
        activeProvider !== provider
    ) {
        return;
    }

    await startVolumeCapture(
        targetTab,
        provider
    );
}


chrome.commands.onCommand.addListener(
    (command, tab) => {
        if (
            command !== VOLUME_CAPTURE_COMMAND
        ) {
            return;
        }

        toggleVolumeCaptureFromCommand(tab)
            .catch(
                error => {
                    console.error(
                        "Stream Shell volume command failed:",
                        error
                    );
                }
            );
    }
);


chrome.storage.onChanged.addListener(
    (changes, areaName) => {
        if (
            areaName !== "local"
        ) {
            return;
        }

        for (
            const provider
            of volumeCaptureProviders()
        ) {
            const gainKey = volumeCaptureStorageKey(provider);
            const profileKey = volumeCaptureProfileKey(provider);

            if (Object.prototype.hasOwnProperty.call(changes, gainKey)) {
                updateActiveVolumeCaptureGain(
                    provider,
                    changes[gainKey].newValue
                ).catch(() => {});
            }

            if (Object.prototype.hasOwnProperty.call(changes, profileKey)) {
                updateActiveVolumeCaptureProfile(
                    provider,
                    changes[profileKey].newValue
                ).catch(() => {});
            }
        }
    }
);


chrome.tabs.onRemoved.addListener(
    tabId => {
        getVolumeCaptureSession()
            .then(
                session => {
                    if (
                        session?.tabId === tabId
                    ) {
                        return stopVolumeCapture();
                    }
                }
            )
            .catch(() => {});
    }
);


chrome.tabCapture.onStatusChanged.addListener(
    info => {
        if (
            info.status !== "stopped" &&
            info.status !== "error"
        ) {
            return;
        }

        getVolumeCaptureSession()
            .then(
                async session => {
                    if (
                        session?.tabId !== info.tabId
                    ) {
                        return;
                    }

                    if (session.fullscreenSuspended === true) {
                        return;
                    }

                    await setVolumeCaptureSession(null);
                    titlebarVolumeActive =
                        false;

                    if (!ssBackgroundPorts.admission.shuttingDown) {
                        await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
                    }
                }
            )
            .catch(() => {});
    }
);


chrome.runtime.onMessage.addListener(
    message => {
        if (
            message?.type !== "volume-capture-ended" ||
            message?.source !== "stream-shell-volume-offscreen"
        ) {
            return;
        }

        getVolumeCaptureSession()
            .then(
                async session => {
                    if (
                        !session ||
                        session.tabId !== message.tabId
                    ) {
                        return;
                    }

                    if (session.fullscreenSuspended === true) {
                        return;
                    }

                    await setVolumeCaptureSession(null);
                    titlebarVolumeActive =
                        false;

                    if (!ssBackgroundPorts.admission.shuttingDown) {
                        await (0, ssBackgroundPorts.stateNotifications.broadcastState)();
                    }
                }
            )
            .catch(() => {});
    }
);
async function fetchCrunchyrollSkipEvents(
    episodeId
) {
    const id = String(episodeId || "")
        .trim()
        .toUpperCase();

    if (!/^[A-Z0-9]+$/.test(id)) {
        return null;
    }

    try {
        const response = await fetch(
            `https://static.crunchyroll.com/skip-events/production/${encodeURIComponent(id)}.json`,
            {
                cache: "force-cache",
                credentials: "omit"
            }
        );

        if (!response.ok) {
            return null;
        }

        const payload = await response.json();

        if (!payload || typeof payload !== "object") {
            return null;
        }

        const normalized = {};

        for (const kind of ["recap", "intro", "credits", "preview"]) {
            const start = Number(payload[kind]?.start);
            const end = Number(payload[kind]?.end);

            if (
                Number.isFinite(start) &&
                Number.isFinite(end) &&
                end > start
            ) {
                normalized[kind] = {
                    start,
                    end
                };
            }
        }

        return normalized;
    } catch {
        return null;
    }
}
/*
 * ============================================================
 * SLEEP TIMER
 * ============================================================
 * One global timer targets the selected provider tab. Fixed-duration
 * timers use chrome.alarms so they survive service-worker suspension;
 * end-of-video mode is armed inside the provider content script.
 */

const SLEEP_TIMER_SESSION_KEY = "streamShellSleepTimerSession";
const SLEEP_TIMER_ALARM = "stream-shell-sleep-timer";

function normalizeSleepTimerMode(value) {
    const mode = String(value || "off");
    return ["off", "30", "60", "90", "end"].includes(mode)
        ? mode
        : "off";
}

function normalizeSleepTimerAction(value) {
    return value === "dashboard" ? "dashboard" : "pause";
}

async function getSleepTimerSession() {
    try {
        const stored = await chrome.storage.session.get(SLEEP_TIMER_SESSION_KEY);
        const session = stored[SLEEP_TIMER_SESSION_KEY];
        return session && (0, ssBackgroundPorts.providerTargets.getProviderTarget)(session.provider) && Number.isInteger(session.tabId)
            ? session
            : null;
    } catch {
        return null;
    }
}

async function setSleepTimerSession(session) {
    try {
        if (session) {
            await chrome.storage.session.set({ [SLEEP_TIMER_SESSION_KEY]: session });
        } else {
            await chrome.storage.session.remove(SLEEP_TIMER_SESSION_KEY);
        }
    } catch {}
}

async function broadcastSleepTimerState(session = null) {
    try {
        await chrome.runtime.sendMessage({
            type: "sleep-timer-state",
            session
        });
    } catch {}
}

async function getProviderActiveTab(provider) {
    const windows = await (0, ssBackgroundPorts.providers.getProviderWindows)();
    const windowId = windows?.[provider];
    if (!Number.isInteger(windowId)) return null;

    try {
        const tabs = await chrome.tabs.query({ active: true, windowId });
        return tabs[0] || null;
    } catch {
        return null;
    }
}

async function disarmSleepTimerContent(session) {
    if (!session?.tabId || session.mode !== "end") return;
    try {
        await chrome.tabs.sendMessage(session.tabId, {
            type: "stream-shell-sleep-arm",
            armed: false
        });
    } catch {}
}

async function clearSleepTimer(broadcast = true) {
    const session = await getSleepTimerSession();
    try { await chrome.alarms.clear(SLEEP_TIMER_ALARM); } catch {}
    await disarmSleepTimerContent(session);
    await setSleepTimerSession(null);
    if (broadcast) await broadcastSleepTimerState(null);
}

async function executeSleepTimer(session) {
    if (!session) return;

    try {
        await chrome.tabs.sendMessage(session.tabId, {
            type: "stream-shell-sleep-pause"
        });
    } catch {}

    await clearSleepTimer(false);

    if (session.action === "dashboard" && !ssBackgroundPorts.admission.shuttingDown) {
        try { await (0, ssBackgroundPorts.dashboard.showDashboard)(); } catch {}
    }

    await broadcastSleepTimerState(null);
}

async function configureSleepTimer(provider, mode, action) {
    const normalizedMode = normalizeSleepTimerMode(mode);
    const normalizedAction = normalizeSleepTimerAction(action);

    await clearSleepTimer(false);

    if (normalizedMode === "off") {
        await broadcastSleepTimerState(null);
        return null;
    }

    const tab = await getProviderActiveTab(provider);
    if (!tab?.id) {
        await broadcastSleepTimerState(null);
        return null;
    }

    const startedAt = Date.now();
    const minutes = Number(normalizedMode);
    const session = {
        provider,
        tabId: tab.id,
        mode: normalizedMode,
        action: normalizedAction,
        startedAt,
        endsAt: Number.isFinite(minutes)
            ? startedAt + minutes * 60_000
            : null
    };

    await setSleepTimerSession(session);

    if (normalizedMode === "end") {
        try {
            await chrome.tabs.sendMessage(tab.id, {
                type: "stream-shell-sleep-arm",
                armed: true
            });
        } catch {}
    } else {
        chrome.alarms.create(SLEEP_TIMER_ALARM, { when: session.endsAt });
    }

    await broadcastSleepTimerState(session);
    return session;
}

chrome.alarms.onAlarm.addListener(alarm => {
    if (alarm.name !== SLEEP_TIMER_ALARM) return;
    getSleepTimerSession()
        .then(executeSleepTimer)
        .catch(() => {});
});

chrome.tabs.onRemoved.addListener(tabId => {
    getSleepTimerSession().then(session => {
        if (session?.tabId === tabId) return clearSleepTimer();
    }).catch(() => {});
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message?.type === "sleep-timer-get") {
        getSleepTimerSession()
            .then(session => sendResponse({ ok: true, session }))
            .catch(() => sendResponse({ ok: false, session: null }));
        return true;
    }

    if (message?.type === "sleep-timer-content-ready") {
        getSleepTimerSession()
            .then(session => sendResponse({
                ok: true,
                armed: Boolean(
                    session &&
                    session.mode === "end" &&
                    session.tabId === sender?.tab?.id
                )
            }))
            .catch(() => sendResponse({ ok: false, armed: false }));
        return true;
    }

    if (message?.type === "sleep-timer-set") {
        configureSleepTimer(
            message.provider,
            message.mode,
            message.action
        )
            .then(session => sendResponse({ ok: true, session }))
            .catch(error => sendResponse({
                ok: false,
                error: error?.message || String(error)
            }));
        return true;
    }

    if (message?.type === "sleep-timer-action") {
        getSleepTimerSession().then(async session => {
            if (!session) {
                sendResponse({ ok: true, session: null });
                return;
            }

            const updated = {
                ...session,
                action: normalizeSleepTimerAction(message.action)
            };
            await setSleepTimerSession(updated);
            await broadcastSleepTimerState(updated);
            sendResponse({ ok: true, session: updated });
        }).catch(error => sendResponse({
            ok: false,
            error: error?.message || String(error)
        }));
        return true;
    }

    if (message?.type === "sleep-timer-ended") {
        getSleepTimerSession().then(async session => {
            if (
                session &&
                session.mode === "end" &&
                session.tabId === sender?.tab?.id
            ) {
                await executeSleepTimer(session);
            }
        }).catch(() => {});
    }
});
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

function wait(
    milliseconds
) {
    return new Promise(
        resolve => {
            setTimeout(
                resolve,
                milliseconds
            );
        }
    );
}


async function navigateSubscriptionTab(
    tabId,
    url,
    timeoutMs = 14000
) {
    return new Promise(
        async (
            resolve,
            reject
        ) => {
            let finished =
                false;


            const cleanup =
                () => {
                    chrome.tabs.onUpdated.removeListener(
                        onUpdated
                    );

                    clearTimeout(
                        timeout
                    );
                };


            const finish =
                error => {
                    if (
                        finished
                    ) {
                        return;
                    }


                    finished =
                        true;

                    cleanup();


                    if (
                        error
                    ) {
                        reject(
                            error
                        );
                    } else {
                        resolve();
                    }
                };


            const onUpdated =
                (
                    updatedTabId,
                    changeInfo
                ) => {
                    if (
                        updatedTabId ===
                            tabId &&
                        changeInfo.status ===
                            "complete"
                    ) {
                        finish();
                    }
                };


            const timeout =
                setTimeout(
                    () => {
                        finish(
                            new Error(
                                "Account page timed out."
                            )
                        );
                    },
                    timeoutMs
                );


            chrome.tabs.onUpdated.addListener(
                onUpdated
            );


            try {
                await chrome.tabs.update(
                    tabId,
                    {
                        url,
                        active:
                            true
                    }
                );
            } catch (error) {
                finish(
                    error
                );
            }
        }
    );
}


async function scrapeSubscriptionTab(
    tabId,
    provider
) {
    let lastError =
        null;


    for (
        let attempt = 0;
        attempt < 5;
        attempt += 1
    ) {
        if (
            attempt > 0
        ) {
            await wait(
                650
            );
        }


        try {
            const response =
                await chrome.tabs.sendMessage(
                    tabId,
                    {
                        type:
                            "stream-shell-scrape-subscription",

                        provider
                    }
                );


            if (
                response?.ok &&
                response.result?.pageReady
            ) {
                const result =
                    response.result;


                if (
                    result.status !==
                        "unknown" ||
                    attempt ===
                        4
                ) {
                    return {
                        status:
                            result.status ||
                            "unknown",

                        renewal:
                            result.renewal ||
                            null,

                        dateKind:
                            result.dateKind ||
                            null,

                        billingSource:
                            result.billingSource ||
                            null,

                        checkedAt:
                            Date.now()
                    };
                }


                lastError =
                    new Error(
                        "Account data has not rendered yet."
                    );

                continue;
            }


            lastError =
                new Error(
                    response?.error ||
                    "Account page is not ready."
                );
        } catch (error) {
            lastError =
                error;
        }
    }


    throw (
        lastError ||
        new Error(
            "Subscription scrape failed."
        )
    );
}


async function setSubscriptionSyncWindowInteractive(windowId) {
    try {
        await chrome.windows.update(
            windowId,
            {
                state: "normal",
                focused: true
            }
        );

        await chrome.windows.update(
            windowId,
            {
                left: 480,
                top: 120,
                width: 960,
                height: 780,
                focused: true
            }
        );
    } catch {
    }
}


async function minimizeSubscriptionSyncWindow(windowId) {
    try {
        await chrome.windows.update(
            windowId,
            {
                state: "minimized"
            }
        );
    } catch {
    }
}


async function waitForPrimeVerification(
    windowId,
    tabId,
    initialResult,
    timeoutMs = 120000,
    billingUrl = ssBackgroundPorts.config.PRIME_CENTRAL_URL
) {
    await setSubscriptionSyncWindowInteractive(
        windowId
    );

    const deadline =
        Date.now() + timeoutMs;

    let lastResult =
        initialResult;

    let verificationSeen =
        ["verify", "signin"].includes(
            initialResult?.status
        );

    let returnedToPrimeCentral =
        false;

    const parseAmazonUrl =
        url => {
            try {
                const parsed =
                    new URL(url);

                const isAmazon =
                    parsed.hostname ===
                        "amazon.de" ||
                    parsed.hostname.endsWith(
                        ".amazon.de"
                    );

                const route =
                    `${parsed.pathname} ${parsed.search} ${parsed.hash}`
                        .toLowerCase();

                return {
                    isAmazon,
                    isVerification:
                        isAmazon &&
                        /(?:\/ap\/signin|\/ap\/cvf|signin|auth|verification|verify|cvf)/i.test(
                            route
                        ),
                    isPrimeCentral:
                        isAmazon &&
                        /\/gp\/primecentral/i.test(
                            parsed.pathname
                        )
                };
            } catch {
                return {
                    isAmazon: false,
                    isVerification: false,
                    isPrimeCentral: false
                };
            }
        };

    const scrapePrime =
        async () => {
            const response =
                await chrome.tabs.sendMessage(
                    tabId,
                    {
                        type:
                            "stream-shell-scrape-subscription",

                        provider:
                            "prime"
                    }
                );

            if (
                !response?.ok ||
                !response.result?.pageReady
            ) {
                return null;
            }

            const result =
                response.result;

            return {
                status:
                    result.status ||
                    "unknown",

                renewal:
                    result.renewal ||
                    null,

                dateKind:
                    result.dateKind ||
                    null,

                billingSource:
                    result.billingSource ||
                    null,

                checkedAt:
                    Date.now()
            };
        };

    try {
        while (
            Date.now() < deadline
        ) {
            await wait(
                900
            );

            let tab =
                null;

            try {
                tab =
                    await chrome.tabs.get(
                        tabId
                    );
            } catch {
            }

            const current =
                parseAmazonUrl(
                    tab?.url || ""
                );

            if (
                current.isVerification
            ) {
                verificationSeen =
                    true;
            }

            try {
                const scraped =
                    await scrapePrime();

                if (
                    scraped
                ) {
                    lastResult =
                        scraped;

                    if (
                        ["verify", "signin"].includes(
                            scraped.status
                        )
                    ) {
                        verificationSeen =
                            true;
                    }

                    if (
                        ![
                            "verify",
                            "signin",
                            "unknown"
                        ].includes(
                            scraped.status
                        )
                    ) {
                        return scraped;
                    }
                }
            } catch {
                /* Amazon may be navigating while verification completes. */
            }

            /*
             * Do NOT keep reloading Prime Central while the user is on the
             * challenge. Once we have actually seen an auth step and Amazon
             * has returned to a normal page, send the original sync tab back
             * to Prime Central exactly once and scrape the membership page.
             */
            if (
                verificationSeen &&
                current.isAmazon &&
                !current.isVerification &&
                !current.isPrimeCentral &&
                !returnedToPrimeCentral
            ) {
                returnedToPrimeCentral =
                    true;

                try {
                    await navigateSubscriptionTab(
                        tabId,
                        billingUrl,
                        18000
                    );

                    await wait(
                        1400
                    );

                    const scraped =
                        await scrapePrime();

                    if (
                        scraped
                    ) {
                        lastResult =
                            scraped;

                        if (
                            ![
                                "verify",
                                "signin",
                                "unknown"
                            ].includes(
                                scraped.status
                            )
                        ) {
                            return scraped;
                        }

                        if (
                            ["verify", "signin"].includes(
                                scraped.status
                            )
                        ) {
                            /* Amazon asked again; keep the window interactive. */
                            returnedToPrimeCentral =
                                false;
                            verificationSeen =
                                true;
                        }
                    }
                } catch {
                    returnedToPrimeCentral =
                        false;
                }
            }
        }

        /*
         * A real auth challenge should remain VERIFY if it was never
         * completed. A merely unrecognised Prime page stays UNKNOWN instead
         * of falsely claiming that the account needs verification.
         */
        if (
            verificationSeen
        ) {
            return {
                status:
                    "verify",

                renewal:
                    null,

                dateKind:
                    null,

                billingSource:
                    null,

                checkedAt:
                    Date.now()
            };
        }

        return {
            status:
                lastResult?.status ||
                "unknown",

            renewal:
                lastResult?.renewal ||
                null,

            dateKind:
                lastResult?.dateKind ||
                null,

            billingSource:
                lastResult?.billingSource ||
                null,

            checkedAt:
                Date.now()
        };
    } finally {
        await minimizeSubscriptionSyncWindow(
            windowId
        );
    }
}


async function scrapeGooglePlaySubscriptionsTab(tabId) {
    let lastError =
        null;

    for (
        let attempt = 0;
        attempt < 6;
        attempt += 1
    ) {
        if (
            attempt > 0
        ) {
            await wait(
                700
            );
        }

        try {
            const response =
                await chrome.tabs.sendMessage(
                    tabId,
                    {
                        type:
                            "stream-shell-scrape-subscription",

                        provider:
                            "googleplay"
                    }
                );

            if (
                response?.ok &&
                response.result?.pageReady
            ) {
                return response.result;
            }

            lastError =
                new Error(
                    response?.error ||
                    "Google Play subscriptions page is not ready."
                );
        } catch (error) {
            lastError =
                error;
        }
    }

    throw (
        lastError ||
        new Error(
            "Google Play subscription scrape failed."
        )
    );
}


function mergeGooglePlaySubscriptionData(
    items,
    playResult
) {
    const playItems =
        playResult?.items ||
        {};

    const youtube =
        playItems.youtube;

    if (
        youtube
    ) {
        const current =
            items.youtube ||
            {};

        /*
         * Google Play's subscriptions page lists many cards together.
         * Dates extracted from flattened page text can therefore belong to
         * a neighbouring subscription (for example ChatGPT). Use Google Play
         * only to confirm the billing source/status; keep a renewal date only
         * when YouTube itself supplied it.
         */
        items.youtube = {
            ...current,

            status:
                current.status &&
                current.status !== "unknown" &&
                current.status !== "signin"
                    ? current.status
                    : youtube.status ||
                      current.status ||
                      "active",

            renewal:
                current.renewal ||
                null,

            dateKind:
                current.dateKind ||
                null,

            billingSource:
                "Google Play",

            checkedAt:
                Date.now()
        };
    }

    const discord =
        playItems.discord;

    if (
        discord
    ) {
        /*
         * For Discord the Play page is used only as proof that Nitro is billed
         * through Google Play. Do not display a Play-page date because nearby
         * subscriptions (notably Play Pass) can be mistaken for Nitro.
         */
        items.discord = {
            status:
                discord.status ||
                "active",

            renewal:
                null,

            dateKind:
                null,

            billingSource:
                "Google Play",

            checkedAt:
                Date.now()
        };
    }

    const crunchyroll =
        playItems.crunchyroll;

    if (
        crunchyroll
    ) {
        const current =
            items.crunchyroll ||
            {};

        /*
         * Crunchyroll can be billed through Google Play while its own account
         * page still owns the subscription date/status metadata. Use the Play
         * page to identify the billing source, but never replace a date supplied
         * by Crunchyroll with a date inferred from neighbouring Play cards.
         */
        items.crunchyroll = {
            ...current,

            status:
                current.status &&
                current.status !== "unknown" &&
                current.status !== "signin"
                    ? current.status
                    : crunchyroll.status ||
                      current.status ||
                      "active",

            renewal:
                current.renewal ||
                null,

            dateKind:
                current.dateKind ||
                null,

            billingSource:
                "Google Play",

            checkedAt:
                Date.now()
        };
    }
}


async function createSubscriptionSyncWindow() {
    const profile =
        await (0, ssBackgroundPorts.display.getStreamShellDisplayProfile)()
            .catch(() => null);

    if (
        profile?.mode ===
            "compact"
    ) {
        /*
         * On the 200%-scaled laptop, Opera can heavily throttle a newly
         * created minimized account window before its content scripts have a
         * chance to answer. Keep the Compact sync renderer alive as a small,
         * unfocused popup behind the full-surface shell. It is removed again
         * in _syncSubscriptions()' finally block and only becomes interactive
         * if Prime explicitly requires verification.
         */
        const width =
            Math.max(
                420,
                Math.min(
                    720,
                    ssBackgroundPorts.display.LEFT.width - 80
                )
            );

        const height =
            Math.max(
                360,
                Math.min(
                    620,
                    ssBackgroundPorts.display.LEFT.height - 100
                )
            );

        return chrome.windows.create({
            type:
                "popup",

            state:
                "normal",

            focused:
                false,

            left:
                ssBackgroundPorts.display.LEFT.left +
                Math.max(
                    20,
                    Math.floor(
                        (ssBackgroundPorts.display.LEFT.width - width) / 2
                    )
                ),

            top:
                ssBackgroundPorts.display.LEFT.top +
                Math.max(
                    40,
                    Math.floor(
                        (ssBackgroundPorts.display.LEFT.height - height) / 2
                    )
                ),

            width,
            height,

            url:
                "about:blank"
        });
    }

    try {
        return await chrome.windows.create({
            type:
                "normal",

            state:
                "minimized",

            focused:
                false,

            url:
                "about:blank"
        });
    } catch {
        const syncWindow =
            await chrome.windows.create({
                type:
                    "normal",

                focused:
                    false,

                url:
                    "about:blank"
            });

        if (
            syncWindow?.id
        ) {
            try {
                await chrome.windows.update(
                    syncWindow.id,
                    {
                        state:
                            "minimized"
                    }
                );
            } catch {
            }
        }

        return syncWindow;
    }
}


async function _syncSubscriptions(providerId = null) {
    const stored = await chrome.storage.local.get([ssBackgroundPorts.shared.STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY,
        ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY, ssBackgroundPorts.config.SUBSCRIPTION_STORAGE_KEY]);
    const entries = (0, ssBackgroundPorts.shared.streamShellSubscriptionEntries)(
        (0, ssBackgroundPorts.shared.normalizeStreamShellProviderRegistry)(stored[ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_REGISTRY_KEY]),
        stored[ssBackgroundPorts.shared.STREAM_SHELL_SUBSCRIPTION_CONFIG_KEY]);
    const selected = entries.filter(p => p.visible && p.mode === "auto" && (!providerId || p.id === providerId));
    if (!selected.length) return stored[ssBackgroundPorts.config.SUBSCRIPTION_STORAGE_KEY] || {items:{}};
    const selectedIds = new Set(selected.map(p=>p.id));
    let syncWindowId =
        null;


    const items = {...stored[ssBackgroundPorts.config.SUBSCRIPTION_STORAGE_KEY]?.items};


    try {
        const syncWindow =
            await createSubscriptionSyncWindow();


        if (
            !syncWindow?.id
        ) {
            throw new Error(
                "Subscription sync window could not be created."
            );
        }


        syncWindowId =
            syncWindow.id;


        const tabs =
            await chrome.tabs.query({
                windowId:
                    syncWindowId
            });


        const tabId =
            tabs[0]?.id;


        if (
            !Number.isInteger(
                tabId
            )
        ) {
            throw new Error(
                "Subscription sync tab could not be created."
            );
        }


        for (
            const provider
            of selected.filter(p=>p.id !== "discord" && p.url)
        ) {
            try {
                await navigateSubscriptionTab(
                    tabId,
                    provider.url
                );


                await wait(
                    1100
                );


                let result =
                    await scrapeSubscriptionTab(
                        tabId,
                        provider.id
                    );


                if (
                    provider.id ===
                        "prime" &&
                    [
                        "verify",
                        "signin",
                        "unknown"
                    ].includes(
                        result.status
                    )
                ) {
                    result =
                        await waitForPrimeVerification(
                            syncWindowId,
                            tabId,
                            result,
                            120000,
                            provider.url
                        );
                }


                result.lastSuccessAt = ["active","ending","inactive"].includes(result.status)
                    ? Date.now() : stored[ssBackgroundPorts.config.SUBSCRIPTION_STORAGE_KEY]?.items?.[provider.id]?.lastSuccessAt || null;
                items[provider.id] =
                    result;
            } catch (error) {
                console.warn(
                    `Subscription sync failed for ${provider.id}:`,
                    error
                );


                items[provider.id] = {
                    status:
                        "unknown",

                    renewal:
                        null,

                    dateKind:
                        null,

                    billingSource:
                        null,

                    checkedAt:
                        Date.now()
                };
            }
        }


        try {
            await navigateSubscriptionTab(
                tabId,
                ssBackgroundPorts.config.GOOGLE_PLAY_SUBSCRIPTIONS_URL,
                18000
            );


            await wait(
                1300
            );


            const playResult =
                await scrapeGooglePlaySubscriptionsTab(
                    tabId
                );


            mergeGooglePlaySubscriptionData(
                items,
                playResult
            );
        } catch (error) {
            console.warn(
                "Google Play subscription sync failed:",
                error
            );
        }


        if (
            !items.discord
        ) {
            items.discord = {
                status:
                    "unknown",

                renewal:
                    null,

                dateKind:
                    null,

                billingSource:
                    null,

                checkedAt:
                    Date.now()
            };
        }
    } finally {
        if (
            Number.isInteger(
                syncWindowId
            )
        ) {
            await (0, ssBackgroundPorts.windows.safelyRemoveWindow)(
                syncWindowId
            );
        }
    }


    // Google Play can report other services; retain only requested automatic entries.
    for (const id of Object.keys(items)) {
        if (!selectedIds.has(id)) {
            if (stored[ssBackgroundPorts.config.SUBSCRIPTION_STORAGE_KEY]?.items?.[id])
                items[id] = stored[ssBackgroundPorts.config.SUBSCRIPTION_STORAGE_KEY].items[id];
            else delete items[id];
        }
    }

    const state = {
        items,
        updatedAt:
            Date.now()
    };


    await chrome.storage.local.set({
        [ssBackgroundPorts.config.SUBSCRIPTION_STORAGE_KEY]:
            state
    });


    return state;
}


let subscriptionSyncLock = null;

async function syncSubscriptions(providerId = null) {
    if (subscriptionSyncLock) return subscriptionSyncLock;

    subscriptionSyncLock = _syncSubscriptions(providerId).finally(() => {
        subscriptionSyncLock = null;
    });
    return subscriptionSyncLock;
}
const CONTINUE_LIST_KEY = "streamShellContinueWatching";
const CONTINUE_LIMIT_KEY = "streamShellContinueWatchingCompletePercent";
const CONTINUE_POLICY_KEY = "streamShellContinueWatchingPolicy";
let continueListWriteQueue = Promise.resolve();

function writeContinueWatchingList(action, payload) {
    const pending = continueListWriteQueue.catch(() => {}).then(async () => {
        if (action === "clear") {
            await chrome.storage.local.remove(CONTINUE_LIST_KEY);
            return;
        }
        const stored = await chrome.storage.local.get([CONTINUE_LIST_KEY, CONTINUE_LIMIT_KEY, CONTINUE_POLICY_KEY]);
        const threshold = (0, ssBackgroundPorts.shared.normalizeContinueWatchingCompletePercent)(stored[CONTINUE_LIMIT_KEY]);
        const sanitize = list => (0, ssBackgroundPorts.shared.sanitizeContinueWatchingEntries)(list, threshold);
        const current = sanitize(stored[CONTINUE_LIST_KEY]);
        let items = current;
        if (action === "progress") {
            const item = (0, ssBackgroundPorts.shared.normalizeContinueWatchingEntry)(payload);
            const identity = ssBackgroundPorts.shared.getProviderMediaIdentity;
            item.id = String(payload?.id || identity(item.provider, item.url));
            item.updatedAt = Date.now();
            const policy = stored[CONTINUE_POLICY_KEY];
            const minimum = (0, ssBackgroundPorts.shared.getContinueWatchingMinimumPercent)(policy?.minPercent, threshold);
            if (!(0, ssBackgroundPorts.shared.isValidContinueWatchingEntry)(item) ||
                (Array.isArray(policy?.disabledProviders) && policy.disabledProviders.includes(item.provider)) ||
                item.progressPercent < minimum) return;
            items = items.filter(other => other.id !== item.id && identity(other.provider, other.url) !== item.id);
            if (item.progressPercent < threshold) items.unshift(item);
        } else if (action === "remove") {
            items = items.filter(item => item.id !== payload);
        } else if (action === "replace") {
            items = payload;
        } else if (action === "merge" || action === "import") {
            const byId = new Map(items.map(item => [item.id, item]));
            for (const item of sanitize(payload)) {
                const previous = byId.get(item.id);
                if (!previous || item.updatedAt > previous.updatedAt) byId.set(item.id, item);
            }
            items = [...byId.values()];
        }
        const next = sanitize(items);
        await chrome.storage.local.set({ [CONTINUE_LIST_KEY]: next });
        if (action === "import") {
            const existingIds = new Set(current.map(item => item.id));
            return { added: next.filter(item => !existingIds.has(item.id)).length };
        }
        return action === "progress" ? undefined : next;
    });
    continueListWriteQueue = pending;
    return pending;
}
// Shared response boundary for low-risk runtime messages. Keep sender checks in
// the router BEFORE entering this helper; this never grants permissions.
// Returning true holds the MV3 sendResponse channel open while work settles.
function streamShellMessageErrorText(error, fallback = "Request failed.") {
    const message = error?.message || (typeof error === "string" ? error : null);
    return typeof message === "string" && message.trim() ? message : fallback;
}

function streamShellRespondAsync(sendResponse, operation, options = {}) {
    const success = options.success || (result => result);
    const failure = options.failure || (error => ({
        ok: false,
        error: streamShellMessageErrorText(error, options.fallback)
    }));

    // Exactly one reply on either success or failure. The operation is invoked
    // INSIDE the try block: synchronously throwing APIs are handled as well as
    // rejecting promises. Closed sender ports must not leak an unhandled error.
    void (async () => {
        let reply;
        try {
            reply = success(await operation());
        } catch (error) {
            if (options.logLabel) console.error(options.logLabel, error);
            try {
                reply = failure(error);
            } catch (responseError) {
                reply = {
                    ok: false,
                    error: streamShellMessageErrorText(responseError)
                };
            }
        }
        try {
            sendResponse(reply);
        } catch {
            // The requesting page/port may have closed during asynchronous work.
        }
    })();
    return true;
}

async function isManagedProviderWindow(
    windowId
) {
    if (
        ssBackgroundPorts.admission.shuttingDown
    ) {
        return false;
    }

    const windows =
        await (0, ssBackgroundPorts.providers.getProviderWindows)();

    return Object.values(
        windows
    ).includes(
        windowId
    );
}


function isLandingSender(
    sender
) {
    return (
        sender?.url ===
            ssBackgroundPorts.config.LANDING_URL ||

        sender?.tab?.url ===
            ssBackgroundPorts.config.LANDING_URL
    );
}


function isDashboardSender(
    sender
) {
    return (
        sender?.url ===
            ssBackgroundPorts.config.DASHBOARD_URL ||

        sender?.tab?.url ===
            ssBackgroundPorts.config.DASHBOARD_URL
    );
}


function isShellHomeUiSender(
    sender
) {
    return isLandingSender(sender) || isDashboardSender(sender);
}


function isTwitchWorkspaceSlotUiSender(sender, expectedSlotId = null) {
    const url = String(sender?.url || sender?.tab?.url || "");
    if (!url.startsWith(ssBackgroundPorts.config.TWITCH_WORKSPACE_SLOT_URL)) return false;

    if (!expectedSlotId) return true;
    try {
        const parsed = new URL(url);
        return String(parsed.searchParams.get("slot") || "").toLowerCase() ===
            String(expectedSlotId || "").toLowerCase();
    } catch {
        return false;
    }
}


function isPopupSender(
    sender
) {
    return (
        sender?.url ===
            ssBackgroundPorts.config.POPUP_URL
    );
}


function applyYouTubeQualityInMainWorld(
    preferred
) {
    const player =
        document.getElementById(
            "movie_player"
        );


    if (
        !player
    ) {
        return {
            ok:
                false
        };
    }


    const order = [
        "highres",
        "hd2880",
        "hd2160",
        "hd1440",
        "hd1080",
        "hd720",
        "large",
        "medium",
        "small",
        "tiny"
    ];


    let available =
        [];


    try {
        available =
            player.getAvailableQualityLevels?.() ||
            [];
    } catch {
    }


    if (
        !available.length
    ) {
        return {
            ok:
                false
        };
    }


    let chosen =
        String(
            preferred ||
            "hd1080"
        );


    if (
        chosen ===
            "highest"
    ) {
        chosen =
            order.find(
                quality =>
                    available.includes(
                        quality
                    )
            ) ||
            available[0];

    } else if (
        chosen !==
            "auto"
    ) {
        const targetIndex =
            order.indexOf(
                chosen
            );


        if (
            targetIndex >= 0
        ) {
            chosen =
                order
                    .slice(
                        targetIndex
                    )
                    .find(
                        quality =>
                            available.includes(
                                quality
                            )
                    ) ||
                order.find(
                    quality =>
                        available.includes(
                            quality
                        )
                ) ||
                available[0];
        }
    }


    try {
        if (
            typeof player.setPlaybackQualityRange ===
                "function"
        ) {
            player.setPlaybackQualityRange(
                chosen,
                chosen
            );
        }


        if (
            chosen !==
                "auto" &&
            typeof player.setPlaybackQuality ===
                "function"
        ) {
            player.setPlaybackQuality(
                chosen
            );
        }


        return {
            ok:
                true,

            chosen
        };

    } catch {
        return {
            ok:
                false
        };
    }
}
chrome.runtime.onMessage.addListener(
    (
        message,
        sender,
        sendResponse
    ) => {
        // Unexpected or malformed extension messages must not throw from the
        // background listener. Unknown message types are left to other listeners.
        if (message?.type === "library-storage") {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ ok: false, error: "Invalid library storage sender." });
                return false;
            }
            return streamShellRespondAsync(sendResponse, () =>
                (0, ssBackgroundPorts.libraryStorage.requestLibraryStorage)(message.store, message.action, message.args),
                { success: result => ({ ok: true, result }) });
        }

        if (message?.type === "direct-links") {
            if (!isShellHomeUiSender(sender) || !["get", "merge", "import", "remove"].includes(message.action)) {
                sendResponse({ ok: false, error: "Invalid Direct Links request." });
                return false;
            }
            return streamShellRespondAsync(sendResponse, () =>
                (0, ssBackgroundPorts.links.requestDirectLinks)(message.action, message.payload),
                { success: result => ({ ok: true, result }) });
        }

        if (message?.type === "continue-watching-write") {
            const { action, payload } = message;
            const senderUrl = sender.url || sender.tab?.url;
            const allowed = action === "progress"
                ? sender.frameId === 0 && (0, ssBackgroundPorts.shared.isProviderOwnedMediaUrl)(payload?.provider, senderUrl)
                : isShellHomeUiSender(sender) && ["prune", "remove", "replace", "merge", "import", "clear"].includes(action);
            if (!allowed) {
                sendResponse({ ok: false, error: "Invalid Continue Watching request." });
                return false;
            }
            return streamShellRespondAsync(sendResponse, () =>
                (0, ssBackgroundPorts.continueStore.writeContinueWatchingList)(action, payload),
                { success: result => ({ ok: true, result }) });
        }

        if (!message || typeof message !== "object" || typeof message.type !== "string") {
            return false;
        }

        if (
            message.type ===
                "kill-stream-shell" ||

            message.type ===
                "dashboard-kill-stream-shell"
        ) {
            if (
                message.type ===
                    "dashboard-kill-stream-shell" &&

                !isDashboardSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            (0, ssBackgroundPorts.shutdown.killStreamShell)()
                .catch(
                    error => {
                        console.error(
                            "Kill switch failed:",
                            error
                        );
                    }
                );

            return;
        }


        if (
            message.type === "popup-has-direct-link" ||
            message.type ===
                "popup-open-shell" ||
            message.type ===
                "popup-open-direct" ||
            message.type ===
                "popup-save-direct-link"
        ) {
            if (
                !isPopupSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid popup sender."
                });

                return;
            }


            if (message.type === "popup-has-direct-link") {
                return streamShellRespondAsync(sendResponse, () =>
                    (0, ssBackgroundPorts.links.requestDirectLinks)("has", message.url),
                    { success: exists => ({ ok: true, exists }) });
            }

            if (
                message.type ===
                "popup-save-direct-link"
            ) {
                (0, ssBackgroundPorts.links.saveDirectLinkFromBrowser)(
                    message.url,
                    message.title
                )
                    .then(
                        saved => {
                            sendResponse({
                                ok:
                                    Boolean(
                                        saved
                                    )
                            });
                        }
                    )
                    .catch(
                        error => {
                            sendResponse({
                                ok:
                                    false,

                                error:
                                    error.message
                            });
                        }
                    );

                return true;
            }


            return streamShellRespondAsync(sendResponse, () =>
                (0, ssBackgroundPorts.workspace.openWorkspaceFromPopup)(message.type === "popup-open-direct"),
                { success: () => ({ ok: true }) });
        }


        if (message.type === "dashboard-settings-visibility") {
            if (!isDashboardSender(sender)) {
                sendResponse({ ok: false });
                return;
            }
            return streamShellRespondAsync(
                sendResponse,
                () => (0, ssBackgroundPorts.titlebar.setTitlebarSettingsOpen)(message.open === true),
                { success: () => ({ ok: true }), failure: () => ({ ok: false }) }
            );
        }


        if (
            message.type ===
                "provider-fullscreen-state"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(sender.tab.windowId)
            ) {
                sendResponse({ ok: false });
                return;
            }

            isManagedProviderWindow(sender.tab.windowId)
                .then(async managed => {
                    if (!managed) {
                        sendResponse({ ok: false });
                        return;
                    }

                    await (0, ssBackgroundPorts.titlebar.updateTitlebarFullscreenState)(
                        sender.tab.windowId, message.active === true);
                    sendResponse({ ok: true });
                })
                .catch(() => sendResponse({ ok: false }));

            return true;
        }


        if (
            message.type ===
                "provider-volume-fullscreen-bridge"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(sender.tab.id) ||
                !Number.isInteger(sender.tab.windowId) ||
                (
                    message.action !== "suspend" &&
                    message.action !== "resume"
                )
            ) {
                sendResponse({
                    ok: false,
                    suspended: false,
                    resumed: false
                });
                return;
            }

            isManagedProviderWindow(sender.tab.windowId)
                .then(managed => {
                    if (!managed) {
                        sendResponse({
                            ok: false,
                            suspended: false,
                            resumed: false
                        });
                        return;
                    }

                    const operation =
                        message.action === "suspend"
                            ? (0, ssBackgroundPorts.audio.suspendVolumeCaptureForFullscreen)(sender.tab.id)
                            : (0, ssBackgroundPorts.audio.resumeVolumeCaptureAfterFullscreen)(sender.tab.id);

                    return operation.then(sendResponse);
                })
                .catch(error => {
                    sendResponse({
                        ok: false,
                        suspended: false,
                        resumed: false,
                        error: String(error?.message || error || "Fullscreen audio bridge failed.")
                    });
                });

            return true;
        }


        if (
            message.type ===
                "stream-shell-flight-event"
        ) {
            const event = message.event || {};
            if (
                !sender.tab ||
                !Number.isInteger(sender.tab.windowId) ||
                !(0, ssBackgroundPorts.providerTargets.getProviderTarget)(event.provider)
            ) {
                sendResponse({ ok: false });
                return;
            }

            isManagedProviderWindow(sender.tab.windowId)
                .then(managed => {
                    if (!managed) {
                        sendResponse({ ok: false });
                        return;
                    }

                    return (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                        source: "provider",
                        category: event.category,
                        action: event.action,
                        level: event.level,
                        provider: event.provider,
                        detail: event.detail
                    }).then(() => sendResponse({ ok: true }));
                })
                .catch(() => sendResponse({ ok: false }));

            return true;
        }


        if (message.type === 'stream-shell-performance-event') {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ok: false});
                return;
            }
            const origin = isDashboardSender(sender) ? 'dashboard' : 'landing';
            const raw = message.incident || {};
            return streamShellRespondAsync(sendResponse, () =>
                (0, ssBackgroundPorts.titlebar.reportStreamShellPerformanceIncident)({
                    source: origin, kind: raw.kind,
                    durationMs: raw.durationMs,
                    visible: raw.visible
                }), { success: () => ({ok: true}), failure: () => ({ok: false}) }
            );
        }

        if (message.type === "dashboard-flight-event") {
            if (!isDashboardSender(sender)) {
                sendResponse({ ok: false });
                return;
            }
            const event = message.event || {};
            return streamShellRespondAsync(
                sendResponse,
                () => (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                    source: "dashboard",
                    category: event.category,
                    action: event.action,
                    level: event.level,
                    provider: event.provider,
                    detail: event.detail
                }),
                { success: () => ({ ok: true }), failure: () => ({ ok: false }) }
            );
        }


        if (message.type === "dashboard-diagnostics-repair") {
            if (!isDashboardSender(sender)) {
                sendResponse({ ok: false });
                return;
            }
            return streamShellRespondAsync(
                sendResponse,
                () => (0, ssBackgroundPorts.health.runStreamShellProviderRepair)(message.provider, message.action),
                { fallback: "Repair failed." }
            );
        }


        // v0.20.10: rich, synchronous panel diagnostics. This intentionally
        // observes *existing* caches only. It does not enumerate windows,
        // query storage, invoke the native helper or probe provider renderers.
        if (message.type === "dashboard-diagnostics-lite") {
            if (!isDashboardSender(sender)) {
                sendResponse({ ok: false });
                return;
            }
            sendResponse((0, ssBackgroundPorts.health.getCachedDashboardDiagnostics)());
            return;
        }

        if (
            message.type ===
                "dashboard-diagnostics"
        ) {
            if (
                !isDashboardSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            return streamShellRespondAsync(
                sendResponse,
                () => (0, ssBackgroundPorts.health.getDashboardDiagnostics)(message.full === true),
                { failure: error => ({ ok: false, error: error?.message || "Diagnostics failed." }) }
            );
        }


        if (
            message.type ===
            "provider-api-self-test-report"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(
                    sender.tab.windowId
                ) ||
                !(0, ssBackgroundPorts.providerTargets.getProviderTarget)(message.provider)
            ) {
                sendResponse({ ok: false });
                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        if (!managed) {
                            sendResponse({ ok: false });
                            return;
                        }

                        return (0, ssBackgroundPorts.selfTest.updateProviderSelfTestReport)(
                            message.provider,
                            message.report,
                            ssBackgroundPorts.titlebar.isTitlebarConnected
                        )
                            .then(
                                ok => {
                                    sendResponse({ ok: ok === true });
                                }
                            );
                    }
                )
                .catch(
                    () => {
                        sendResponse({ ok: false });
                    }
                );

            return true;
        }


        if (
            ssBackgroundPorts.admission.shuttingDown
        ) {
            sendResponse({
                ok:
                    false,

                error:
                    "Stream Shell is shut down."
            });

            return;
        }


        if (
            message.type ===
            "provider-resource-state"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(
                    sender.tab.windowId
                )
            ) {
                sendResponse({
                    managed: false
                });

                return;
            }

            (0, ssBackgroundPorts.resources.getProviderResourceWindowState)(
                sender.tab.windowId
            )
                .then(sendResponse)
                .catch(
                    () => {
                        sendResponse({
                            managed: false
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "provider-now-playing-eligible"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(
                    sender.tab.windowId
                )
            ) {
                sendResponse({
                    eligible:
                        false
                });

                return;
            }


            Promise.all([
                isManagedProviderWindow(
                    sender.tab.windowId
                ),
                chrome.windows.get(
                    sender.tab.windowId
                )
            ])
                .then(
                    ([managed, window]) => {
                        sendResponse({
                            eligible:
                                Boolean(
                                    managed &&
                                    window?.state !==
                                        "minimized"
                                )
                        });
                    }
                )
                .catch(
                    () => {
                        sendResponse({
                            eligible:
                                false
                        });
                    }
                );


            return true;
        }


        if (
            message.type ===
            "is-stream-shell-twitch-window"
        ) {
            if (!sender.tab || !(0, ssBackgroundPorts.twitch.isTwitchUrl)(sender.tab.url)) {
                sendResponse({ managed: false });
                return;
            }

            (0, ssBackgroundPorts.twitch.isStreamShellTwitchAutomationWindow)(sender.tab.windowId)
                .then(managed => sendResponse({ managed }))
                .catch(() => sendResponse({ managed: false }));

            return true;
        }


        if (
            message.type ===
            "is-stream-shell-window"
        ) {
            if (
                !sender.tab
            ) {
                sendResponse({
                    managed:
                        false
                });

                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        sendResponse({
                            managed
                        });
                    }
                )
                .catch(
                    () => {
                        sendResponse({
                            managed:
                                false
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
                "crunchyroll-skip-events"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(
                    sender.tab.windowId
                ) ||
                !/\.crunchyroll\.com\//i.test(
                    String(
                        sender.tab.url ||
                        ""
                    )
                )
            ) {
                sendResponse({
                    ok: false
                });

                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    async managed => {
                        if (!managed) {
                            return {
                                ok: false
                            };
                        }

                        const events =
                            await (0, ssBackgroundPorts.skip.fetchCrunchyrollSkipEvents)(
                                message.episodeId
                            );

                        return {
                            ok: Boolean(events),
                            events: events || {}
                        };
                    }
                )
                .then(sendResponse)
                .catch(
                    () => sendResponse({
                        ok: false,
                        events: {}
                    })
                );

            return true;
        }


        if (
            message.type ===
                "youtube-set-quality"
        ) {
            if (
                !sender.tab ||
                !Number.isInteger(
                    sender.tab.id
                ) ||
                !Number.isInteger(
                    sender.tab.windowId
                ) ||
                !/\.youtube\.com\//i.test(
                    String(
                        sender.tab.url ||
                        ""
                    )
                )
            ) {
                sendResponse({
                    ok:
                        false
                });


                return;
            }


            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        if (
                            !managed
                        ) {
                            return {
                                ok:
                                    false
                            };
                        }


                        return chrome.scripting.executeScript({
                            target: {
                                tabId:
                                    sender.tab.id
                            },

                            world:
                                "MAIN",

                            func:
                                applyYouTubeQualityInMainWorld,

                            args: [
                                String(
                                    message.preferred ||
                                    "hd1080"
                                )
                            ]
                        })
                            .then(
                                results =>
                                    results?.[0]?.result ||
                                    {
                                        ok:
                                            false
                                    }
                            );
                    }
                )
                .then(
                    result => {
                        sendResponse(
                            result ||
                            {
                                ok:
                                    false
                            }
                        );
                    }
                )
                .catch(
                    () => {
                        sendResponse({
                            ok:
                                false
                        });
                    }
                );


            return true;
        }


        if (
            message.type ===
            "dashboard-switch-provider"
        ) {
            if (
                !isDashboardSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid dashboard sender."
                });

                return;
            }

            Promise.resolve()
                .then(
                    async () => {
                        const compact = (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact";
                        // A provider button (including Now Playing) changes the
                        // LEFT pane only. Do not touch the Discord native host
                        // on the right in Wide mode; even a no-op hide call can
                        // perturb the sibling Opera window z-order.
                        if (compact) {
                            const rightState = await chrome.storage.local.get("rightMode");
                            if (rightState.rightMode === "discord") {
                                await (0, ssBackgroundPorts.discordNative.hideDiscordForDashboard)();
                            }
                        }

                        await (0, ssBackgroundPorts.providerSelection.switchProvider)(
                            message.provider
                        );
                    }
                )
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Dashboard provider switch failed:",
                            error
                        );

                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "switch-provider"
        ) {
            if (
                !sender.tab
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        if (
                            !managed
                        ) {
                            sendResponse({
                                ok:
                                    false,

                                error:
                                    "Provider switch rejected."
                            });

                            return;
                        }

                        return (0, ssBackgroundPorts.providerSelection.switchProvider)(
                            message.provider
                        )
                            .then(
                                () => {
                                    sendResponse({
                                        ok:
                                            true
                                    });
                                }
                            );
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Provider switch failed:",
                            error
                        );

                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "landing-show-twitch-workspace"
        ) {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ ok: false, error: "Invalid landing sender." });
                return;
            }

            (0, ssBackgroundPorts.twitch.showTwitchWorkspaceV2)("workspace")
                .then(status => sendResponse({ ok: true, status }))
                .catch(error => {
                    console.error("Twitch workspace failed:", error);
                    sendResponse({ ok: false, error: error.message });
                });

            return true;
        }


        if (
            message.type ===
            "landing-show-twitch"
        ) {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ ok: false, error: "Invalid landing sender." });
                return;
            }

            const target = message.target === "drops" ? "drops" : "resume";
            (0, ssBackgroundPorts.twitch.showTwitch)(target)
                .then(() => sendResponse({ ok: true }))
                .catch(error => {
                    console.error("Twitch utility failed:", error);
                    sendResponse({ ok: false, error: error.message });
                });

            return true;
        }


        if (message.type === "twitch-workspace-v2-load-automation" ||
            message.type === "twitch-workspace-v2-load-hud") {
            const kind = message.type === "twitch-workspace-v2-load-automation" ? "automation" : "hud";
            (0, ssBackgroundPorts.twitch.loadTwitchWorkspaceV2Content)(sender, kind)
                .then(sendResponse)
                .catch(error => sendResponse({ ok: false, error: String(error?.message || error) }));
            return true;
        }

        if (
            message.type ===
            "get-stream-shell-twitch-workspace-context"
        ) {
            if (!sender.tab || !(0, ssBackgroundPorts.twitch.isTwitchUrl)(sender.tab.url)) {
                sendResponse({ managed: false });
                return;
            }

            (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Context)(sender.tab.windowId)
                .then(context => sendResponse(context))
                .catch(() => sendResponse({ managed: false }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-assign-slot"
        ) {
            const requestedSlotId = String(message.slotId || "").toLowerCase();
            if (
                isShellHomeUiSender(sender) ||
                isTwitchWorkspaceSlotUiSender(sender, requestedSlotId)
            ) {
                (0, ssBackgroundPorts.twitch.assignTwitchWorkspaceV2Slot)(
                    requestedSlotId,
                    message.input,
                    message.kind,
                    true
                )
                    .then(() => sendResponse({ ok: true }))
                    .catch(error => sendResponse({ ok: false, error: error.message }));
                return true;
            }

            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.assignTwitchWorkspaceV2Slot)(
                        String(message.slotId || "").toLowerCase(),
                        message.input,
                        message.kind,
                        true
                    );
                })
                .then(() => sendResponse({ ok: true }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-clear-slot"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.clearTwitchWorkspaceV2Slot)(String(message.slotId || "").toLowerCase());
                })
                .then(ok => sendResponse({ ok }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-set-muted"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            const slotId = String(message.slotId || "").toLowerCase();
            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.setTwitchWorkspaceV2SlotMuted)(slotId, message.muted === true);
                })
                .then(muted => sendResponse({ ok: true, muted }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-set-raid-protection"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            const slotId = String(message.slotId || "").toLowerCase();
            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(async managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    const record = await (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Record)();
                    if ((0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2SlotByWindowId)(record, sender.tab.windowId) !== slotId) {
                        throw new Error("Twitch workspace slot mismatch.");
                    }
                    return (0, ssBackgroundPorts.twitch.setTwitchWorkspaceV2SlotRaidProtection)(
                        slotId,
                        message.enabled === true
                    );
                })
                .then(enabled => sendResponse({ ok: true, enabled }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-reload-slot"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            const slotId = String(message.slotId || "").toLowerCase();
            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(async managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    const record = await (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Record)();
                    if ((0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2SlotByWindowId)(record, sender.tab.windowId) !== slotId) {
                        throw new Error("Twitch workspace slot mismatch.");
                    }
                    return (0, ssBackgroundPorts.twitch.reloadTwitchWorkspaceV2Slot)(slotId);
                })
                .then(ok => sendResponse({ ok }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-toggle-pane-fullscreen"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            const slotId = String(message.slotId || "").toLowerCase();
            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(async managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    const record = await (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Record)();
                    if ((0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2SlotByWindowId)(record, sender.tab.windowId) !== slotId) {
                        throw new Error("Twitch workspace slot mismatch.");
                    }
                    return (0, ssBackgroundPorts.twitch.toggleTwitchWorkspaceV2PaneFullscreen)(slotId);
                })
                .then(result => sendResponse({ ok: true, ...result }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-focus-slot"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            const slotId = String(message.slotId || "").toLowerCase();
            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(async managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.focusTwitchWorkspaceV2Slot)(slotId);
                })
                .then(ok => sendResponse({ ok }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-raise"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.raiseExistingTwitchWorkspaceV2)(String(message.slotId || "").toLowerCase());
                })
                .then(ok => sendResponse({ ok }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-workspace-v2-show"
        ) {
            if (!sender.tab) {
                sendResponse({ ok: false, error: "Unmanaged Twitch workspace sender." });
                return;
            }

            (0, ssBackgroundPorts.twitch.isTwitchWorkspaceV2WindowId)(sender.tab.windowId)
                .then(managed => {
                    if (!managed) throw new Error("Unmanaged Twitch workspace sender.");
                    return (0, ssBackgroundPorts.twitch.showTwitchWorkspaceV2)("workspace");
                })
                .then(() => sendResponse({ ok: true }))
                .catch(error => sendResponse({ ok: false, error: error.message }));
            return true;
        }


        if (
            message.type ===
            "twitch-user-interaction"
        ) {
            if (!sender.tab || !(0, ssBackgroundPorts.twitch.isTwitchUrl)(sender.tab.url)) {
                sendResponse({ ok: false });
                return;
            }

            (0, ssBackgroundPorts.twitch.markTwitchUserInteraction)(sender.tab)
                .then(ok => sendResponse({ ok }))
                .catch(() => sendResponse({ ok: false }));

            return true;
        }


        if (
            message.type ===
            "twitch-arm-raid-guard"
        ) {
            if (!sender.tab || !(0, ssBackgroundPorts.twitch.isTwitchUrl)(sender.tab.url)) {
                sendResponse({ ok: false });
                return;
            }

            (0, ssBackgroundPorts.twitch.armTwitchRaidGuard)(sender.tab, message.sourceUrl || sender.tab.url)
                .then(ok => sendResponse({ ok }))
                .catch(() => sendResponse({ ok: false }));

            return true;
        }


        if (
            message.type ===
            "twitch-disarm-raid-guard"
        ) {
            if (!sender.tab || !(0, ssBackgroundPorts.twitch.isTwitchUrl)(sender.tab.url)) {
                sendResponse({ ok: false });
                return;
            }

            (0, ssBackgroundPorts.twitch.disarmTwitchRaidGuard)(sender.tab)
                .then(ok => sendResponse({ ok }))
                .catch(() => sendResponse({ ok: false }));

            return true;
        }


        if (message.type === "dashboard-kill-mangayomi") {
            if (!isDashboardSender(sender)) {
                sendResponse({ok:false,error:"Only Stream Shell Dashboard can terminate Mangayomi."});
                return false;
            }
            (0, ssBackgroundPorts.mangayomi.killMangayomiByUserRequest)()
                .then(() => sendResponse({ok:true}))
                .catch(error => sendResponse({ok:false,error:String(error?.message || error)}));
            return true;
        }
        if (message.type === "landing-mangayomi-open-result") {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ok:false,error:"Only Stream Shell may open Mangayomi results."});
                return false;
            }
            (0, ssBackgroundPorts.mangayomi.streamShellMangayomiOpenSourceResult)(message.resultId)
                .then(result => sendResponse({ok:true, ...result}))
                .catch(error => sendResponse({ok:false,error:String(error?.message || error)}));
            return true;
        }
        if (message.type === "landing-mangayomi-direct-search") {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ok:false,error:"Only the managed Stream Shell UI may search Mangayomi."});
                return false;
            }
            (0, ssBackgroundPorts.mangayomi.streamShellMangayomiDirectSearch)(message.query, message.itemType)
                .then(result => sendResponse({ok:true, dispatched:result.dispatched, fallback:result.fallback === true, reason:result.reason || null, searchResults:result.searchResults || null}))
                .catch(error => sendResponse({ok:false,error:String(error?.message || error)}));
            return true;
        }
        if (message.type === "landing-show-mangayomi") {
            if (!isShellHomeUiSender(sender)) {
                sendResponse({ok:false,error:"Only a managed Landing/Dashboard may launch Mangayomi."});
                return false;
            }
            (0, ssBackgroundPorts.providerSelection.switchProvider)("mangayomi")
                .then(() => sendResponse({ok:true}))
                .catch(error => sendResponse({ok:false,error:error.message}));
            return true;
        }
        if (
            message.type ===
            "landing-show-discord"
        ) {
            if (
                !isShellHomeUiSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid landing sender."
                });

                return;
            }

            (0, ssBackgroundPorts.discord.showDiscord)()
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Discord desktop failed:",
                            error
                        );

                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "get-discord-status"
        ) {
            if (
                !isLandingSender(
                    sender
                ) &&
                !isDashboardSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    visible:
                        false
                });

                return;
            }


            (0, ssBackgroundPorts.discord.syncDiscordVisibilityState)()
                .then(
                    status => {
                        sendResponse(
                            status
                        );
                    }
                )
                .catch(
                    () => {
                        sendResponse({
                            ok:
                                false,

                            visible:
                                false
                        });
                    }
                );


            return true;
        }


        if (
            message.type ===
            "show-discord"
        ) {
            if (
                !sender.tab
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        if (
                            !managed
                        ) {
                            sendResponse({
                                ok:
                                    false
                            });

                            return;
                        }

                        return (0, ssBackgroundPorts.discord.showDiscord)()
                            .then(
                                () => {
                                    sendResponse({
                                        ok:
                                            true
                                    });
                                }
                            );
                    }
                )
                .catch(
                    error => {
                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "show-landing"
        ) {
            if (
                !sender.tab
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            isManagedProviderWindow(
                sender.tab.windowId
            )
                .then(
                    managed => {
                        if (
                            !managed
                        ) {
                            sendResponse({
                                ok:
                                    false,

                                error:
                                    "Landing switch rejected."
                            });

                            return;
                        }

                        return (0, ssBackgroundPorts.landing.showLanding)(
                            true
                        )
                            .then(
                                () => {
                                    sendResponse({
                                        ok:
                                            true
                                    });
                                }
                            );
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Landing switch failed:",
                            error
                        );

                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "sync-subscriptions"
        ) {
            if (
                !isShellHomeUiSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid landing sender."
                });

                return;
            }


            (0, ssBackgroundPorts.subscriptions.syncSubscriptions)(typeof message.providerId === "string" ? message.providerId : null)
                .then(
                    state => {
                        sendResponse({
                            ok:
                                true,

                            state
                        });
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Subscription sync failed:",
                            error
                        );


                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );


            return true;
        }


        if (
            message.type ===
            "restore-home-layout"
        ) {
            if (
                !isLandingSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid landing sender."
                });

                return;
            }

            (0, ssBackgroundPorts.workspace.openShellHome)()
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        console.error(
                            "Home layout restore failed:",
                            error
                        );

                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "show-dashboard"
        ) {
            (0, ssBackgroundPorts.dashboard.showDashboard)()
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "dashboard-reload-left"
        ) {
            if (
                !isDashboardSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false
                });

                return;
            }

            (0, ssBackgroundPorts.landing.reloadLeft)()
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "landing-resume-provider"
        ) {
            if (
                !isShellHomeUiSender(
                    sender
                )
            ) {
                sendResponse({
                    ok: false,
                    error: "Invalid landing sender."
                });
                return;
            }

            (0, ssBackgroundPorts.providers.resumeProviderFromContinue)(
                message.provider,
                message.url,
                message.currentTime,
                message.identity
            )
                .then(
                    () => {
                        sendResponse({ ok: true });
                    }
                )
                .catch(
                    error => {
                        sendResponse({
                            ok: false,
                            error: error.message
                        });
                    }
                );

            return true;
        }


        if (
            message.type ===
            "open-direct-link"
        ) {
            if (
                !isShellHomeUiSender(
                    sender
                )
            ) {
                sendResponse({
                    ok:
                        false,

                    error:
                        "Invalid landing sender."
                });


                return;
            }


            (0, ssBackgroundPorts.links.openDirectLinkInBrowser)(
                message.url
            )
                .then(
                    () => {
                        sendResponse({
                            ok:
                                true
                        });
                    }
                )
                .catch(
                    error => {
                        sendResponse({
                            ok:
                                false,

                            error:
                                error.message
                        });
                    }
                );


            return true;
        }


        if (message.type === "get-state") {
            return streamShellRespondAsync(
                sendResponse,
                () => (0, ssBackgroundPorts.events.readShellUiState)(),
                { fallback: "Unable to read shell state." }
            );
        }

    }
);


/* Internal extension API: imports are explicit; the default list is empty. */
const YOUTUBE_BLOCKLIST_KEY = 'streamShellYoutubeBlocklistV1';
chrome.runtime.onMessage.addListener((message, sender, respond) => {
    if (message?.type !== 'youtube-blocklist-api') return false;
    const run = async () => {
        const dashboard = (0, ssBackgroundPorts.gateway.isDashboardSender)(sender);
        let youtube = false;
        try { youtube = /(^|\.)youtube\.com$/.test(new URL(sender.url || sender.tab?.url).hostname); } catch {}
        if (sender.id !== chrome.runtime.id || (!dashboard && !(youtube && message.action === 'get'))) throw new Error('Unsupported sender.');
        const stored = await chrome.storage.local.get(YOUTUBE_BLOCKLIST_KEY);
        let state = (0, ssBackgroundPorts.shared.normalizeYoutubeFilterState)(stored[YOUTUBE_BLOCKLIST_KEY]);
        if (message.action === 'import') {
            if (state.lists.length >= 30) throw new Error('Maximum 30 filter lists.');
            state.lists.push({id:crypto.randomUUID(),enabled:true,mode:'blur',text:'on blocklist',list:(0, ssBackgroundPorts.shared.normalizeYoutubeBlocklist)(message.data)});
            state.enabled = true;
        } else if (message.action === 'members') {
            if (!['off','blur','remove'].includes(message.mode)) throw new Error('Invalid members-only action.');
            state.members = {mode:message.mode,text:typeof message.text === 'string' ? message.text : state.members.text};
        } else if (message.action === 'enable') {
            state = {...state, enabled: message.enabled === true};
        } else if (message.action === 'remove') {
            state.lists = message.listId ? state.lists.filter(entry => entry.id !== message.listId) : [];
        } else if (message.action === 'update') {
            const entry = state.lists.find(entry => entry.id === message.listId);
            if (!entry) throw new Error('Filter list not found.');
            if (typeof message.enabled === 'boolean') entry.enabled = message.enabled;
            if (['blur','remove'].includes(message.mode)) entry.mode = message.mode;
            if (typeof message.text === 'string') entry.text = message.text.slice(0,200);
        } else if (message.action !== 'get') throw new Error('Unknown blocklist action.');
        state = (0, ssBackgroundPorts.shared.normalizeYoutubeFilterState)(state);
        if (message.action !== 'get') await chrome.storage.local.set({[YOUTUBE_BLOCKLIST_KEY]: state});
        return {ok: true, state};
    };
    run().then(respond).catch(error => respond({ok: false, error: String(error.message || error)}));
    return true;
});
/* Bounded, shared identity resolution for visible Shorts. Never execute page HTML. */
const SS_SHORTS_CACHE_KEY = 'streamShellYoutubeShortsIdentityV1';
let ssShortsChain = Promise.resolve(), ssShortsLastRequest = 0;
const ssShortsPending = new Map();
function ssShortsPlayerIdentity(html, videoId) {
    const pattern = /(?:var\s+ytInitialPlayerResponse\s*=|window\["ytInitialPlayerResponse"\]\s*=|"playerResponse"\s*:)/g;
    for (const match of html.matchAll(pattern)) {
        let start = match.index + match[0].length;
        while (/\s/.test(html[start] || '') && start < html.length) start++;
        if (html[start] !== '{') continue;
        let depth = 0, quoted = false, escaped = false;
        for (let i = start; i < Math.min(html.length, start + 2000000); i++) {
            const ch = html[i];
            if (quoted) {if (escaped) escaped = false; else if (ch === '\\') escaped = true; else if (ch === '"') quoted = false; continue;}
            if (ch === '"') quoted = true;
            else if (ch === '{') depth++;
            else if (ch === '}' && --depth === 0) {
                try {
                    const details = JSON.parse(html.slice(start, i + 1)).videoDetails;
                    if (details?.videoId === videoId && /^UC[\w-]{22}$/.test(details.channelId || '')) return details.channelId;
                } catch {}
                break;
            }
        }
    }
    return null;
}
async function ssResolveShortIdentity(videoId) {
    if (!/^[\w-]{11}$/.test(videoId || '')) throw new Error('Invalid video ID.');
    if (ssShortsPending.has(videoId)) return ssShortsPending.get(videoId);
    if (ssShortsPending.size >= 32) return {channelId: null, retryAfterMs: 30000};
    const task = ssShortsChain.then(async () => {
        const stored = await chrome.storage.local.get([SS_SHORTS_CACHE_KEY, ssBackgroundPorts.filters.YOUTUBE_BLOCKLIST_KEY]);
        const state = stored[ssBackgroundPorts.filters.YOUTUBE_BLOCKLIST_KEY];
        if (!state?.enabled || !state.list?.channels?.length) return {channelId: null, retryAfterMs: 600000};
        const cache = stored[SS_SHORTS_CACHE_KEY] || {};
        const hit = cache[videoId];
        if (hit && hit.expires > Date.now()) return {channelId: hit.channelId, retryAfterMs: hit.expires - Date.now()};
        const wait = Math.max(0, 1500 - (Date.now() - ssShortsLastRequest));
        if (wait) await new Promise(resolve => setTimeout(resolve, wait));
        // Recheck after waiting so disabling the feature stops queued network work.
        const latest = (await chrome.storage.local.get(ssBackgroundPorts.filters.YOUTUBE_BLOCKLIST_KEY))[ssBackgroundPorts.filters.YOUTUBE_BLOCKLIST_KEY];
        if (!latest?.enabled || !latest.list?.channels?.length) return {channelId: null, retryAfterMs: 600000};
        ssShortsLastRequest = Date.now();
        let channelId = null;
        const controller = new AbortController(), timeout = setTimeout(() => controller.abort(), 8000);
        try {
            const response = await fetch(`https://www.youtube.com/shorts/${videoId}`, {credentials:'omit', signal:controller.signal});
            if (response.ok) {
                const reader = response.body.getReader(); let bytes = 0, text = '', decoder = new TextDecoder();
                try {
                    while (true) {
                        const {value, done} = await reader.read(); if (done) break;
                        bytes += value.byteLength; if (bytes > 4000000) break;
                        text += decoder.decode(value, {stream:true});
                    }
                } finally {await reader.cancel().catch(() => {});}
                channelId = ssShortsPlayerIdentity(text, videoId);
            }
        } catch {} finally {clearTimeout(timeout);}
        const ttl = channelId ? 7 * 86400000 : 600000;
        cache[videoId] = {channelId, expires:Date.now() + ttl};
        const entries = Object.entries(cache).filter(([,entry]) => entry.expires > Date.now()).sort((a,b) => b[1].expires-a[1].expires).slice(0,500);
        await chrome.storage.local.set({[SS_SHORTS_CACHE_KEY]:Object.fromEntries(entries)});
        return {channelId, retryAfterMs:ttl};
    });
    ssShortsPending.set(videoId, task);
    ssShortsChain = task.catch(() => {});
    try {return await task;} finally {ssShortsPending.delete(videoId);}
}
chrome.runtime.onMessage.addListener((message, sender, respond) => {
    if (message?.type !== 'youtube-shorts-identity') return false;
    let allowed = false;
    try {allowed = sender.id === chrome.runtime.id && /(^|\.)youtube\.com$/.test(new URL(sender.url || sender.tab?.url).hostname);} catch {}
    if (!allowed) {respond({ok:false}); return false;}
    ssResolveShortIdentity(message.videoId).then(result => respond({ok:true,...result})).catch(() => respond({ok:false}));
    return true;
});
function windowBounds(window) {
    if (
        !window ||
        !Number.isFinite(window.left) ||
        !Number.isFinite(window.top) ||
        !Number.isFinite(window.width) ||
        !Number.isFinite(window.height)
    ) {
        return null;
    }

    return {
        left:
            window.left,

        top:
            window.top,

        width:
            window.width,

        height:
            window.height
    };
}


function windowsOverlap(
    first,
    second
) {
    if (
        !first ||
        !second
    ) {
        return false;
    }

    return (
        first.left <
            second.left + second.width &&
        first.left + first.width >
            second.left &&
        first.top <
            second.top + second.height &&
        first.top + first.height >
            second.top
    );
}


async function isLandingExposed() {
    const stored =
        await chrome.storage.local.get([
            "leftMode",
            "landingWindowId",
            "providerWindows"
        ]);

    if (
        !Number.isInteger(
            stored.landingWindowId
        )
    ) {
        return false;
    }

    let landingWindow;

    try {
        landingWindow =
            await chrome.windows.get(
                stored.landingWindowId
            );
    } catch {
        return false;
    }

    if (
        landingWindow.state ===
        "minimized"
    ) {
        return false;
    }

    const landingBounds =
        windowBounds(
            landingWindow
        );

    if (
        !landingBounds
    ) {
        return false;
    }

    let browserWindows =
        [];

    try {
        browserWindows =
            await chrome.windows.getAll();
    } catch {
    }

    const focusedBrowserWindow =
        browserWindows.find(
            window =>
                window.focused
        );

    /*
     * Landing itself is foreground: by definition it is exposed.
     */
    if (
        focusedBrowserWindow?.id ===
            landingWindow.id
    ) {
        return true;
    }

    /*
     * Any focused Opera window physically covering the left half wins. A
     * focused Dashboard on the right does not count.
     */
    if (
        focusedBrowserWindow &&
        windowsOverlap(
            landingBounds,
            windowBounds(
                focusedBrowserWindow
            )
        )
    ) {
        return false;
    }

    /*
     * leftMode is useful as a hint, but never trust it blindly: a provider
     * can be minimized/closed manually through Windows. Only suppress the
     * adaptive clock when the stored provider window really still exists in
     * normal state and overlaps Landing.
     */
    const leftMode =
        stored.leftMode ||
        "landing";

    const providerWindows =
        stored.providerWindows ||
        {};

    const activeProviderWindowId =
        providerWindows[
            leftMode
        ];

    if (
        Number.isInteger(
            activeProviderWindowId
        )
    ) {
        try {
            const providerWindow =
                await chrome.windows.get(
                    activeProviderWindowId
                );

            if (
                providerWindow.state !==
                    "minimized" &&
                windowsOverlap(
                    landingBounds,
                    windowBounds(
                        providerWindow
                    )
                )
            ) {
                return false;
            }
        } catch {
            /* Closed provider: Landing underneath is exposed again. */
        }
    }

    if (
        !focusedBrowserWindow
    ) {
        /*
         * Opera has lost focus, so the foreground belongs to another native
         * application. Discord on the right is fine; anything overlapping
         * Landing restores the normal Stream Shell brand.
         */
        const foregroundBounds =
            windowBounds(await (0, ssBackgroundPorts.discordNative.readNativeForegroundWindow)());

        if (
            foregroundBounds &&
            windowsOverlap(
                landingBounds,
                foregroundBounds
            )
        ) {
            return false;
        }

        /*
         * If the helper is unavailable we cannot prove Landing is exposed.
         */
        if (
            !foregroundBounds
        ) {
            return false;
        }
    }

    return true;
}



/*
 * ============================================================
 * RESOURCE GOVERNOR WINDOW STATE
 * ============================================================
 * Background-owned provider-window facts used by the in-page governor.
 * The content script owns workload policy; the service worker only reports
 * whether a managed provider window is minimized/focused/currently selected.
 */

async function getProviderResourceWindowState(windowId) {
    if (!Number.isInteger(windowId)) {
        return {
            managed: false,
            provider: null,
            windowId: null,
            windowState: null,
            minimized: false,
            focused: false,
            shellActive: false,
            activeProvider: null,
            leftMode: null
        };
    }

    const stored = await chrome.storage.local.get([
        "providerWindows",
        "activeProvider",
        "leftMode"
    ]);

    const providerWindows = stored.providerWindows || {};
    const entry = Object.entries(providerWindows)
        .find(([, providerWindowId]) => providerWindowId === windowId);
    const provider = entry?.[0] || null;

    if (!provider) {
        return {
            managed: false,
            provider: null,
            windowId,
            windowState: null,
            minimized: false,
            focused: false,
            shellActive: false,
            activeProvider: stored.activeProvider || null,
            leftMode: stored.leftMode || "landing"
        };
    }

    let window = null;
    try {
        window = await chrome.windows.get(windowId);
    } catch {
    }

    const leftMode = stored.leftMode || "landing";

    return {
        managed: Boolean(window),
        provider,
        windowId,
        windowState: window?.state || null,
        minimized: window?.state === "minimized",
        focused: window?.focused === true,
        shellActive: leftMode === provider,
        activeProvider: stored.activeProvider || null,
        leftMode
    };
}

async function sendProviderResourceWindowState(windowId) {
    const state = await getProviderResourceWindowState(windowId);
    if (!state.managed || !Number.isInteger(windowId)) return false;

    let tabs = [];
    try {
        tabs = await chrome.tabs.query({ windowId });
    } catch {
        return false;
    }

    await Promise.allSettled(
        tabs
            .filter(tab => Number.isInteger(tab.id))
            .map(tab => chrome.tabs.sendMessage(tab.id, {
                type: "stream-shell-resource-window-state",
                state
            }))
    );

    return true;
}

async function broadcastProviderResourceWindowStates(windowIds) {
    await Promise.allSettled(windowIds.filter(Number.isInteger).map(sendProviderResourceWindowState));
}

async function syncManagedProviderResources() {
    if (ssBackgroundPorts.admission.shuttingDown) return;

    const providerWindows = await (0, ssBackgroundPorts.providers.getProviderWindows)();
    await broadcastProviderResourceWindowStates(Object.values(providerWindows));
}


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
let shellStatePublisher = null;
let twitchLaunchPublisher = null;

function bindShellStatePublisher(publishState, publishLaunch) {
    if (shellStatePublisher || typeof publishState !== "function" || typeof publishLaunch !== "function") {
        throw new Error("The shell state publisher must be bound exactly once.");
    }
    shellStatePublisher = publishState;
    twitchLaunchPublisher = publishLaunch;
}

async function broadcastState() {
    if (shellStatePublisher) await shellStatePublisher();
}

async function broadcastTwitchWorkspaceV2LaunchState(record) {
    if (twitchLaunchPublisher) await twitchLaunchPublisher(record);
}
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
const DIRECT_LINK_STORAGE_KEY =
    "streamShellDirectLinks";


function normalizeDirectLinkUrl(
    value
) {
    try {
        const url =
            new URL(
                String(
                    value ||
                    ""
                ).trim()
            );

        if (
            url.protocol !== "http:" &&
            url.protocol !== "https:"
        ) {
            return "";
        }

        return url.href;

    } catch {
        return "";
    }
}


let directLinkQueue = Promise.resolve();

function normalizedDirectLinks(items) {
    const seen = new Set();
    const result = [];
    for (const item of Array.isArray(items) ? items : []) {
        const url = normalizeDirectLinkUrl(item?.url);
        if (!url || seen.has(url)) continue;
        seen.add(url);
        const host = new URL(url).hostname.replace(/^www\./i, "");
        const title = String(item.title || host || url).trim() || url;
        const savedAt = Number(item.savedAt ?? Date.now()) || Date.now();
        result.push({ url, title, host, savedAt });
    }
    return result;
}

function requestDirectLinks(action, payload) {
    const operation = directLinkQueue.then(async () => {
        const stored = await chrome.storage.local.get(DIRECT_LINK_STORAGE_KEY);
        if (action === "has") {
            const url = normalizeDirectLinkUrl(payload);
            const rows = stored[DIRECT_LINK_STORAGE_KEY];
            return Boolean(url && Array.isArray(rows) && rows.some(item => normalizeDirectLinkUrl(item?.url) === url));
        }
        const current = normalizedDirectLinks(stored[DIRECT_LINK_STORAGE_KEY])
            .sort((left, right) => right.savedAt - left.savedAt);
        let items;
        if (action === "get") return current;
        if (action === "remove") {
            const url = normalizeDirectLinkUrl(payload);
            if (!url) return current;
            items = current.filter(item => item.url !== url);
        } else if (action === "merge" || action === "import") {
            items = normalizedDirectLinks([...normalizedDirectLinks(payload), ...current]);
        } else {
            throw new Error("Unknown Direct Links action");
        }
        await chrome.storage.local.set({ [DIRECT_LINK_STORAGE_KEY]: items });
        return action === "import" ? { added: items.length - current.length } : items;
    });
    directLinkQueue = operation.catch(() => {});
    return operation;
}

async function saveDirectLinkFromBrowser(rawUrl, title) {
    const url = normalizeDirectLinkUrl(rawUrl);
    if (!url) return false;
    await requestDirectLinks("merge", [{ url, title, savedAt: Date.now() }]);
    return true;
}

function removeLegacyDirectLinkContextMenu() {
    if (
        !chrome.contextMenus
    ) {
        return;
    }


    chrome.contextMenus.remove(
        "stream-shell-save-direct-link",
        () => {
            void chrome.runtime.lastError;
        }
    );
}


removeLegacyDirectLinkContextMenu();


async function openDirectLinkInBrowser(
    rawUrl
) {
    const url =
        normalizeDirectLinkUrl(
            rawUrl
        );


    if (
        !url
    ) {
        throw new Error(
            "Invalid direct link."
        );
    }


    const normalWindows =
        await chrome.windows.getAll({
            populate:
                false,

            windowTypes: [
                "normal"
            ]
        });


    const target =
        normalWindows.find(
            window =>
                window.focused
        ) ||
        normalWindows[0] ||
        null;


    if (
        target?.id
    ) {
        await chrome.tabs.create({
            windowId:
                target.id,

            url,

            active:
                true
        });


        await chrome.windows.update(
            target.id,
            {
                focused:
                    true
            }
        );


        return;
    }


    await chrome.windows.create({
        type:
            "normal",

        url,

        focused:
            true
    });
}
const watchlistStore = (() => {
    "use strict";


    const STORAGE_KEY =
        "streamShellWatchlist";


    function getKey(
        media
    ) {
        return `${media.mediaType}:${media.id}`;
    }


    function normalizeItem(
        media,
        addedAt = Date.now()
    ) {
        return {
            id:
                Number(
                    media.id
                ),

            mediaType:
                media.mediaType,

            title:
                String(
                    media.title ||
                    ""
                ).trim(),

            originalTitle:
                String(
                    media.originalTitle ||
                    ""
                ).trim(),

            releaseDate:
                String(
                    media.releaseDate ||
                    ""
                ).trim(),

            year:
                String(
                    media.year ||
                    ""
                ).trim(),

            addedAt:
                Number(
                    addedAt
                ) ||
                Date.now()
        };
    }


    function isValidItem(
        item
    ) {
        return Boolean(
            item &&

            Number.isInteger(
                Number(
                    item.id
                )
            ) &&

            (
                item.mediaType === "movie" ||
                item.mediaType === "tv"
            ) &&

            String(
                item.title ||
                ""
            ).trim()
        );
    }


    function sanitizeItems(
        rawItems
    ) {
        const items =
            Array.isArray(
                rawItems
            )
                ? rawItems
                : [];


        const result =
            [];


        const seen =
            new Set();


        for (
            const item
            of items
        ) {
            if (
                !isValidItem(
                    item
                )
            ) {
                continue;
            }


            const normalized =
                normalizeItem(
                    item,
                    item.addedAt
                );


            const key =
                getKey(
                    normalized
                );


            if (
                seen.has(
                    key
                )
            ) {
                continue;
            }


            seen.add(
                key
            );


            result.push(
                normalized
            );
        }


        return result;
    }


    async function getAll() {
        const stored =
            await chrome.storage.local.get(
                STORAGE_KEY
            );


        return sanitizeItems(
            stored[
                STORAGE_KEY
            ]
        )
            .sort(
                (
                    left,
                    right
                ) =>
                    right.addedAt -
                    left.addedAt
            );
    }


    async function saveAll(
        items
    ) {
        const sanitized =
            sanitizeItems(
                items
            );


        await chrome.storage.local.set({
            [STORAGE_KEY]:
                sanitized
        });


        return sanitized;
    }


    async function contains(
        media
    ) {
        const items =
            await getAll();


        const key =
            getKey(
                media
            );


        return items.some(
            item =>
                getKey(
                    item
                ) ===
                key
        );
    }


    async function add(
        media
    ) {
        const items =
            await getAll();


        const key =
            getKey(
                media
            );


        if (
            items.some(
                item =>
                    getKey(
                        item
                    ) ===
                    key
            )
        ) {
            return items;
        }


        items.unshift(
            normalizeItem(
                media
            )
        );


        return saveAll(
            items
        );
    }


    async function remove(
        media
    ) {
        const items =
            await getAll();


        const key =
            getKey(
                media
            );


        return saveAll(
            items.filter(
                item =>
                    getKey(
                        item
                    ) !==
                    key
            )
        );
    }


    async function toggle(
        media
    ) {
        if (
            await contains(
                media
            )
        ) {
            await remove(
                media
            );


            return false;
        }


        await add(
            media
        );


        return true;
    }


    function mergeItems(current, importedItems) {
        const currentKeys =
            new Set(
                current.map(
                    getKey
                )
            );


        const result = [
            ...current
        ];


        for (
            const item
            of sanitizeItems(
                importedItems
            )
        ) {
            const key =
                getKey(
                    item
                );


            if (
                currentKeys.has(
                    key
                )
            ) {
                continue;
            }


            currentKeys.add(
                key
            );


            result.push(
                item
            );
        }


        return sanitizeItems(result);
    }

    async function merge(importedItems) {
        const items = mergeItems(await getAll(), importedItems);
        await chrome.storage.local.set({ [STORAGE_KEY]: items });
        return items;
    }

    return Object.freeze({ mergeItems, storageKey: STORAGE_KEY, getKey, getAll, saveAll, contains, add, remove, toggle, merge });
})();
/* Stream Shell's own mixed-media library; not a Mangayomi database bridge.
 * Legacy manually entered records remain valid and keep their local IDs. */
const externalLibraryStore = (() => {
    "use strict";
    const KEY = "streamShellExternalLibrary";
    const TYPES = new Set(["anime", "manga", "novel"]);
    const cleanText = (value, max = 240) => typeof value === "string"
        ? value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, max) : "";
    const safeId = value => Number.isSafeInteger(Number(value)) && Number(value) > 0;
    const safeCover = value => typeof value === "string" &&
        /^https:\/\/(?:[a-z\d-]+\.)?anilist\.co\//i.test(value) ? value.slice(0, 600) : "";
    const count = n => Number.isSafeInteger(Number(n)) && Number(n) > 0 && Number(n) < 100000 ? Number(n) : null;
    const clean = item => {
        if (!item || !TYPES.has(item.mediaType)) return null;
        const title = cleanText(item.title);
        const id = String(item.id || "").trim();
        if (!title || !/^[a-z0-9-]{8,80}$/i.test(id)) return null;
        const source = item.source === "anilist" && safeId(item.anilistId) ? "anilist" : "mangayomi";
        const data = { id, source, mediaType:item.mediaType, title,
            addedAt:Number(item.addedAt) || Date.now() };
        if (source === "anilist") {
            data.anilistId = Number(item.anilistId);
            data.originalTitle = cleanText(item.originalTitle);
            data.nativeTitle = cleanText(item.nativeTitle);
            data.coverUrl = safeCover(item.coverUrl);
            const year = Number(item.year);
            data.year = Number.isInteger(year) && year >= 1900 && year <= 2100 ? year : null;
            data.format = cleanText(item.format, 32);
            data.episodes = count(item.episodes);
            data.chapters = count(item.chapters);
            const score = Number(item.score);
            data.score = item.score !== null && item.score !== undefined && Number.isFinite(score) && score >= 0 && score <= 100 ? score : null;
            data.description = cleanText(item.description, 1250);
            data.genres = Array.isArray(item.genres) ? item.genres.map(v => cleanText(v,36)).filter(Boolean).slice(0, 8) : [];
            data.status = cleanText(item.status, 40);
        }
        return data;
    };
    const dedupe = items => {
        const seenIds = new Set(), seenAniList = new Set(), out = [];
        for (const item of items) {
            if (!item || seenIds.has(item.id)) continue;
            const anilistKey = item.source === "anilist" ? `${item.mediaType}:${item.anilistId}` : null;
            if (anilistKey && seenAniList.has(anilistKey)) continue;
            seenIds.add(item.id);
            if (anilistKey) seenAniList.add(anilistKey);
            out.push(item);
        }
        return out.slice(0,5000);
    };
    const sanitize = input => dedupe((Array.isArray(input) ? input : []).map(clean).filter(Boolean));
    async function getAll() {
        const stored = await chrome.storage.local.get(KEY);
        return sanitize(stored[KEY]).sort((a,b) => b.addedAt - a.addedAt);
    }
    async function add(title, mediaType) {
        if (!TYPES.has(mediaType) || !String(title || "").trim()) throw new Error("Title and media type required.");
        const current = await getAll();
        const item = clean({id: crypto.randomUUID(), title, mediaType, addedAt:Date.now()});
        if (!item) throw new Error("Invalid library item.");
        await chrome.storage.local.set({[KEY]:dedupe([item,...current])});
        return item;
    }
    async function upsertAniList(media) {
        if (!media || !safeId(media.anilistId) || !TYPES.has(media.mediaType))
            throw new Error("Invalid AniList title.");
        const current = await getAll();
        const title = cleanText(media.title);
        if (!title) throw new Error("AniList title is missing.");
        // A manually saved entry with the same title should gain its metadata,
        // not become a second separate card. Original addedAt and UUID survive.
        const existing = current.find(item => item.source === "anilist" &&
            item.anilistId === Number(media.anilistId) && item.mediaType === media.mediaType) ||
            current.find(item => item.source !== "anilist" && item.mediaType === media.mediaType &&
                item.title.toLocaleLowerCase() === title.toLocaleLowerCase());
        const item = clean({...media, id: existing?.id || crypto.randomUUID(), source:"anilist",
            addedAt:existing?.addedAt || Date.now()});
        if (!item || item.source !== "anilist") throw new Error("AniList entry could not be stored.");
        await chrome.storage.local.set({[KEY]:dedupe([item,...current.filter(row => row.id !== item.id)])});
        return item;
    }
    async function remove(id) {
        const next = (await getAll()).filter(item => item.id !== id);
        await chrome.storage.local.set({[KEY]:next});
        return next;
    }
    function mergeItems(current, imported) {
        const map = new Map(current.map(item => [item.id,item]));
        for (const item of sanitize(imported)) map.set(item.id,item);
        return dedupe([...map.values()]);
    }
    async function merge(imported) {
        const items = mergeItems(await getAll(), imported);
        await chrome.storage.local.set({ [KEY]: items });
    }
    return Object.freeze({ mergeItems, storageKey: KEY, getAll, add, upsertAniList, remove, merge });
})();
const historyStore = (() => {
    "use strict";


    const STORAGE_KEY =
        "streamShellRecentMedia";


    const MAX_ITEMS =
        10;


    function getKey(
        media
    ) {
        return `${media.mediaType}:${media.id}`;
    }


    function normalizeItem(
        media,
        provider = "",
        openedAt = Date.now()
    ) {
        return {
            id:
                Number(
                    media.id
                ),

            mediaType:
                media.mediaType,

            title:
                String(
                    media.title ||
                    ""
                ).trim(),

            originalTitle:
                String(
                    media.originalTitle ||
                    ""
                ).trim(),

            releaseDate:
                String(
                    media.releaseDate ||
                    ""
                ).trim(),

            year:
                String(
                    media.year ||
                    ""
                ).trim(),

            provider:
                String(
                    provider ||
                    ""
                ).trim(),

            openedAt:
                Number(
                    openedAt
                ) ||
                Date.now()
        };
    }


    function isValidItem(
        item
    ) {
        return Boolean(
            item &&

            Number.isInteger(
                Number(
                    item.id
                )
            ) &&

            (
                item.mediaType === "movie" ||
                item.mediaType === "tv"
            ) &&

            String(
                item.title ||
                ""
            ).trim()
        );
    }


    async function getAll() {
        const stored =
            await chrome.storage.local.get(
                STORAGE_KEY
            );


        const items =
            Array.isArray(
                stored[
                    STORAGE_KEY
                ]
            )
                ? stored[
                    STORAGE_KEY
                ]
                : [];


        return items
            .filter(
                isValidItem
            )
            .map(
                item =>
                    normalizeItem(
                        item,
                        item.provider,
                        item.openedAt
                    )
            )
            .sort(
                (
                    left,
                    right
                ) =>
                    right.openedAt -
                    left.openedAt
            )
            .slice(
                0,
                MAX_ITEMS
            );
    }


    async function add(
        media,
        provider
    ) {
        const items =
            await getAll();


        const key =
            getKey(
                media
            );


        const next = [
            normalizeItem(
                media,
                provider
            ),

            ...items.filter(
                item =>
                    getKey(
                        item
                    ) !==
                    key
            )
        ]
            .slice(
                0,
                MAX_ITEMS
            );


        await chrome.storage.local.set({
            [STORAGE_KEY]:
                next
        });


        return next;
    }


    async function clear() {
        await chrome.storage.local.remove(
            STORAGE_KEY
        );
    }


    return Object.freeze({ getAll, add, clear });
})();
const libraryStores = new Map([
    ["watchlist", watchlistStore],
    ["external-library", externalLibraryStore],
    ["history", historyStore]
]);
const libraryStorageQueues = new Map();

async function removeLinkedLibraryItem(media, externalId) {
    if (!media || media.id == null || typeof externalId !== "string" || !externalId) {
        throw new Error("Invalid linked library item.");
    }

    const [watchlist, external] = await Promise.all([
        watchlistStore.getAll(),
        externalLibraryStore.getAll()
    ]);
    const key = watchlistStore.getKey(media);
    await chrome.storage.local.set({
        [watchlistStore.storageKey]: watchlist.filter(item => watchlistStore.getKey(item) !== key),
        [externalLibraryStore.storageKey]: external.filter(item => item.id !== externalId)
    });
}

async function mergeLibraryTitles(importedWatchlist, importedExternal) {
    const [watchlist, external] = await Promise.all([
        watchlistStore.getAll(),
        externalLibraryStore.getAll()
    ]);
    const nextWatchlist = watchlistStore.mergeItems(watchlist, importedWatchlist);
    const nextExternal = externalLibraryStore.mergeItems(external, importedExternal);
    await chrome.storage.local.set({
        [watchlistStore.storageKey]: nextWatchlist,
        [externalLibraryStore.storageKey]: nextExternal
    });
    const existingExternalIds = new Set(external.map(item => item.id));
    return {
        watchlistAdded: nextWatchlist.length - watchlist.length,
        externalAdded: nextExternal.filter(item => !existingExternalIds.has(item.id)).length
    };
}

const savedTitleOperations = new Map([
    ["removeLinked", removeLinkedLibraryItem],
    ["mergeTitles", mergeLibraryTitles]
]);

function requestLibraryStorage(store, action, args) {
    const operations = libraryStores.get(store);
    const titleOperation = store === "watchlist" && savedTitleOperations.get(action);
    if (!operations || typeof action !== "string" || !Array.isArray(args) ||
        (!titleOperation && (!Object.hasOwn(operations, action) || ["storageKey", "getKey", "mergeItems"].includes(action)))) {
        throw new Error("Invalid library storage request.");
    }

    // Watchlist and External Library share a queue for changes spanning both keys.
    const queue = store === "history" ? "history" : "saved-titles";
    const previous = libraryStorageQueues.get(queue) || Promise.resolve();
    const operation = previous.then(() => (titleOperation || operations[action])(...args));
    libraryStorageQueues.set(queue, operation.catch(() => {}));
    return operation;
}
/*
 * ============================================================
 * STALE PROVIDER MEDIA LINK RESOLVER
 * ============================================================
 * Continue Watching owns persisted provider URLs. Before a resume
 * navigates, give the dedicated in-page adapter a chance to rebuild
 * the current provider path from the stable media identity. A shared,
 * deterministic resolver is the fallback when a newly-created content
 * script is not ready yet.
 */

async function requestProviderMediaLinkResolution(
    providerName,
    tabId,
    identity,
    fallbackUrl
) {
    if (!Number.isInteger(tabId)) return null;

    for (let attempt = 0; attempt < 3; attempt += 1) {
        try {
            const response = await chrome.tabs.sendMessage(tabId, {
                type: "stream-shell-provider-resolve-media-link",
                provider: providerName,
                identity,
                fallbackUrl
            });

            if (response?.ok && response?.result?.url) {
                return {
                    ...response.result,
                    source: "adapter"
                };
            }
        } catch {
        }

        if (attempt < 2) {
            await new Promise(resolve => setTimeout(resolve, 120));
        }
    }

    return null;
}


function validateResolvedProviderMediaLink(
    providerName,
    result,
    requestedIdentity,
    rawUrl
) {
    if (!result?.url || !(0, ssBackgroundPorts.shared.isProviderOwnedMediaUrl)(providerName, result.url)) {
        return null;
    }

    const url = (0, ssBackgroundPorts.shared.normalizeProviderResumeUrl)(providerName, result.url);
    if (!(0, ssBackgroundPorts.shared.isProviderOwnedMediaUrl)(providerName, url)) return null;

    const resolvedIdentity = (0, ssBackgroundPorts.shared.getProviderMediaIdentity)(providerName, url);
    const expected = (0, ssBackgroundPorts.shared.getResolvableProviderIdentity)(
        providerName,
        requestedIdentity,
        rawUrl
    );

    if (expected?.identity && resolvedIdentity !== expected.identity) {
        return null;
    }

    return {
        provider: providerName,
        identity: resolvedIdentity,
        url,
        strategy: String(result.strategy || "canonical-fallback"),
        reconstructed: result.reconstructed === true,
        source: String(result.source || "shared-fallback")
    };
}


async function resolveSavedProviderMediaLink(
    providerName,
    rawIdentity,
    rawUrl,
    tab
) {
    const identity = String(rawIdentity || "").trim();
    const fallbackUrl = String(rawUrl || "").trim();

    let adapterResult = null;

    if (Number.isInteger(tab?.id)) {
        adapterResult = await requestProviderMediaLinkResolution(
            providerName,
            tab.id,
            identity,
            fallbackUrl
        );
    }

    let resolved = validateResolvedProviderMediaLink(
        providerName,
        adapterResult,
        identity,
        fallbackUrl
    );

    if (!resolved) {
        let preferredOrigin = "";

        try {
            preferredOrigin = new URL(String(tab?.url || "")).origin;
        } catch {
        }

        const fallbackResult = (0, ssBackgroundPorts.shared.resolveProviderMediaLink)(
            providerName,
            identity,
            fallbackUrl,
            preferredOrigin
        );

        resolved = validateResolvedProviderMediaLink(
            providerName,
            fallbackResult
                ? {
                    ...fallbackResult,
                    source: "shared-fallback"
                }
                : null,
            identity,
            fallbackUrl
        );
    }

    if (!resolved) return null;

    const normalizedOriginal = (0, ssBackgroundPorts.shared.isProviderOwnedMediaUrl)(
        providerName,
        fallbackUrl
    )
        ? (0, ssBackgroundPorts.shared.normalizeProviderResumeUrl)(providerName, fallbackUrl)
        : "";

    return { ...resolved, changed: normalizedOriginal !== resolved.url };
}
/*
 * ============================================================
 * STREAM SHELL LAUNCH SELF-TEST
 * ============================================================
 * Cheap core checks run whenever the shell is opened. Provider DOM/player
 * checks are reported lazily by each provider content script when loaded.
 */

const STREAM_SHELL_SELF_TEST_KEY = "streamShellLaunchSelfTest";
const STREAM_SHELL_PROVIDER_API_VERSION = 1;

async function runStreamShellLaunchSelfTest(readTitlebarConnected) {
    const manifest = chrome.runtime.getManifest() || {};
    const startedAt = Date.now();
    let storageReadable = false;
    let providerWindows = {};
    let browserWindows = [];

    try {
        const stored = await chrome.storage.local.get(["providerWindows"]);
        storageReadable = true;
        providerWindows = stored.providerWindows || {};
    } catch {
    }

    try {
        browserWindows = await chrome.windows.getAll({ populate: false });
    } catch {
    }

    const aliveWindowIds = new Set(
        browserWindows
            .map(item => item.id)
            .filter(Number.isInteger)
    );

    const providers = {};
    for (const provider of ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_BUILTINS.filter(p => p.id !== "youtube-music").map(p => p.id)) {
        const windowId = Number.isInteger(providerWindows?.[provider])
            ? providerWindows[provider]
            : null;
        providers[provider] = {
            state: windowId === null
                ? "not-opened"
                : aliveWindowIds.has(windowId)
                    ? "waiting"
                    : "window-missing",
            windowKnown: windowId !== null,
            windowAlive: windowId !== null && aliveWindowIds.has(windowId),
            report: null,
            updatedAt: null
        };
    }

    const titlebarConnected = readTitlebarConnected();
    const checks = {
        storage: {
            ok: storageReadable,
            state: storageReadable ? "readable" : "unavailable"
        },
        manifest: {
            ok: Number(manifest.manifest_version) === 3,
            state: `MV${manifest.manifest_version || "?"}`
        },
        providerRegistry: {
            ok: ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_BUILTINS.length === 6,
            state: `${ssBackgroundPorts.shared.STREAM_SHELL_PROVIDER_BUILTINS.length} built-in providers`
        },
        providerApi: {
            ok: true,
            state: `contract v${STREAM_SHELL_PROVIDER_API_VERSION}`
        },
        titlebarHelper: {
            ok: titlebarConnected,
            state: titlebarConnected ? "connected" : "unavailable"
        }
    };

    const snapshot = {
        format: "stream-shell-self-test",
        version: 1,
        extensionVersion: manifest.version || "unknown",
        providerApiVersion: STREAM_SHELL_PROVIDER_API_VERSION,
        startedAt,
        updatedAt: Date.now(),
        ok: Object.values(checks).every(check => check.ok !== false),
        checks,
        providers
    };

    try {
        await chrome.storage.local.set({
            [STREAM_SHELL_SELF_TEST_KEY]: snapshot
        });
    } catch {
    }

    (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: "background",
        category: "self-test",
        action: "launch",
        level: snapshot.ok ? "info" : "error",
        detail: { ok: snapshot.ok }
    }).catch(() => {});

    return snapshot;
}

async function updateProviderSelfTestReport(provider, report, readTitlebarConnected) {
    if (!(0, ssBackgroundPorts.providerTargets.getProviderTarget)(provider) || !report || typeof report !== "object") return false;

    let snapshot = null;
    try {
        snapshot = (await chrome.storage.local.get(STREAM_SHELL_SELF_TEST_KEY))[STREAM_SHELL_SELF_TEST_KEY] || null;
    } catch {
    }

    if (!snapshot) snapshot = await runStreamShellLaunchSelfTest(readTitlebarConnected);

    snapshot.providers = snapshot.providers || {};
    const previousProviderState = snapshot.providers[provider]?.state || "unknown";
    const previousProviderOk = snapshot.providers[provider]?.report?.ok;

    snapshot.providers[provider] = {
        ...(snapshot.providers[provider] || {}),
        state: report.ok === false ? "failed" : "reported",
        windowKnown: true,
        windowAlive: true,
        report: {
            ok: report.ok !== false,
            apiVersion: Number(report.apiVersion) || null,
            managed: report.managed === true,
            watchContext: report.watchContext === true,
            videoPresent: report.videoPresent === true,
            failures: Array.isArray(report.failures) ? report.failures.slice(0, 20) : [],
            capabilities: report.capabilities && typeof report.capabilities === "object"
                ? report.capabilities
                : {},
            checkedAt: Number(report.checkedAt) || Date.now()
        },
        updatedAt: Date.now()
    };

    snapshot.updatedAt = Date.now();
    snapshot.ok = Object.values(snapshot.checks || {}).every(check => check?.ok !== false) &&
        Object.values(snapshot.providers || {}).every(entry => entry?.state !== "failed");

    try {
        await chrome.storage.local.set({
            [STREAM_SHELL_SELF_TEST_KEY]: snapshot
        });
    } catch {
    }

    const nextProviderState = snapshot.providers[provider].state;
    const nextProviderOk = snapshot.providers[provider].report?.ok;
    if (
        previousProviderState !== nextProviderState ||
        previousProviderOk !== nextProviderOk
    ) {
        (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
            source: "background",
            category: "self-test",
            action: "provider-transition",
            level: nextProviderOk === false ? "error" : "info",
            provider,
            detail: {
                from: previousProviderState,
                to: nextProviderState,
                ok: nextProviderOk !== false
            }
        }).catch(() => {});
    }

    return true;
}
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

/*
 * ============================================================
 * DIAGNOSTICS SELF-HEAL / REPAIR ORCHESTRATION
 * ============================================================
 * Background owns provider tab targeting and the final escalation steps.
 */
const STREAM_SHELL_BACKGROUND_REPAIR_ACTIONS = new Set([
    "restore-managed-marker",
    "clear-pending-resume",
    "resync-adapter",
    "resync-content-state",
    "reinitialize-runtime",
    "netflix-bridge-probe",
    "reload-provider"
]);

async function getProviderRepairTarget(provider) {
    if (!(0, ssBackgroundPorts.providerTargets.getProviderTarget)(provider)) return null;

    const windows = await (0, ssBackgroundPorts.providers.getProviderWindows)();
    const windowId = Number.isInteger(windows?.[provider])
        ? windows[provider]
        : null;
    if (windowId === null) return null;

    try {
        await chrome.windows.get(windowId);
        const tabs = await chrome.tabs.query({ windowId, active: true });
        const tab = tabs[0] || null;
        if (!Number.isInteger(tab?.id)) return null;
        return { windowId, tabId: tab.id };
    } catch {
        return null;
    }
}

async function sendProviderRepairCommand(tabId, action) {
    try {
        return await chrome.tabs.sendMessage(tabId, {
            type: "stream-shell-provider-repair",
            action
        });
    } catch (error) {
        return {
            ok: false,
            action,
            detail: {
                reason: "content-repair-unavailable",
                error: String(error?.message || error || "send-failed")
            }
        };
    }
}

async function runStreamShellProviderRepair(provider, action) {
    const normalizedProvider = String(provider || "");
    const normalizedAction = String(action || "");

    if (
        !(0, ssBackgroundPorts.providerTargets.getProviderTarget)(normalizedProvider) ||
        !STREAM_SHELL_BACKGROUND_REPAIR_ACTIONS.has(normalizedAction)
    ) {
        return { ok: false, error: "Unsupported repair request." };
    }

    const target = await getProviderRepairTarget(normalizedProvider);
    if (!target) {
        return { ok: false, error: "Provider window is unavailable." };
    }

    (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
        source: "background",
        category: "repair",
        action: "dispatch",
        provider: normalizedProvider,
        detail: { repairAction: normalizedAction }
    }).catch(() => {});

    if (normalizedAction === "reload-provider") {
        try {
            await chrome.tabs.reload(target.tabId);
            (0, ssBackgroundPorts.telemetry.recordFlightEvent)({
                source: "background",
                category: "repair",
                action: "provider-reloaded",
                provider: normalizedProvider,
                detail: { escalation: "last-resort" }
            }).catch(() => {});
            return {
                ok: true,
                provider: normalizedProvider,
                action: normalizedAction,
                detail: { escalation: "last-resort" }
            };
        } catch (error) {
            return {
                ok: false,
                provider: normalizedProvider,
                action: normalizedAction,
                error: String(error?.message || error || "reload-failed")
            };
        }
    }

    if (normalizedAction === "clear-pending-resume") {
        let contentResult = await sendProviderRepairCommand(
            target.tabId,
            normalizedAction
        );
        try {
            await chrome.storage.local.remove(
                `streamShellPendingResume_${normalizedProvider}`
            );
            if (!contentResult?.ok) {
                contentResult = {
                    ok: true,
                    provider: normalizedProvider,
                    action: normalizedAction,
                    detail: {
                        clearedInBackground: true,
                        contentRuntimeUnavailable: true
                    }
                };
            }
        } catch {
        }
        return contentResult;
    }

    if (normalizedAction === "netflix-bridge-probe") {
        if (normalizedProvider !== "netflix") {
            return { ok: false, error: "Netflix bridge repair is Netflix-only." };
        }

        let result = await sendProviderRepairCommand(
            target.tabId,
            normalizedAction
        );
        if (result?.ok === true) return result;

        try {
            await chrome.scripting.executeScript({
                target: { tabId: target.tabId },
                files: ["providers/player/netflix-bridge.js"],
                world: "MAIN"
            });

            await new Promise(resolve => setTimeout(resolve, 120));
            result = await sendProviderRepairCommand(
                target.tabId,
                normalizedAction
            );

            if (result?.ok === true) {
                result.detail = {
                    ...(result.detail || {}),
                    bridgeReinjected: true
                };
            }
        } catch (error) {
            result = {
                ok: false,
                provider: normalizedProvider,
                action: normalizedAction,
                error: String(error?.message || error || "bridge-reinject-failed")
            };
        }

        return result;
    }

    return sendProviderRepairCommand(target.tabId, normalizedAction);
}
// Route only the native claim lifecycle to Twitch's record and claim owners.
(0, ssBackgroundPorts.titlebar.bindTitlebarTwitchLifecycle)({
    reset: ssBackgroundPorts.twitch.resetTwitchWorkspaceV2ClaimCache,
    async reconnected() {
        const record = await (0, ssBackgroundPorts.twitch.getTwitchWorkspaceV2Record)();
        if (record) (0, ssBackgroundPorts.twitch.scheduleTwitchWorkspaceV2Claims)(record);
    },
    audit: ssBackgroundPorts.twitch.reconcileTwitchWorkspaceV2Claims,
    accepted(message) {
        (0, ssBackgroundPorts.twitch.rememberTwitchWorkspaceV2NativeCaption)(message);
        (0, ssBackgroundPorts.twitch.acknowledgeTwitchWorkspaceV2Claim)(message);
    },
    expired: ssBackgroundPorts.twitch.invalidateTwitchWorkspaceV2Claim,
});
function dispatchNativeTitlebarAction(action) {
    Promise.resolve()
        .then(
            async () => {
                if (
                    action ===
                    "landing"
                ) {
                    if ((0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact") {
                        await (0, ssBackgroundPorts.dashboard.showDashboard)();
                    } else {
                        await (0, ssBackgroundPorts.landing.showLanding)(true);
                    }
                    return;
                }

                if (action === "reload") {
                    await (0, ssBackgroundPorts.landing.reloadLeft)();
                    return;
                }

                if (typeof action === "string" && action.startsWith("custom-") && !(0, ssBackgroundPorts.providerTargets.getProviderTarget)(action)) {
                    await (0, ssBackgroundPorts.providerTargets.refreshStreamShellProviderTargets)();
                }
                if (action === "mangayomi") {
                    await (0, ssBackgroundPorts.providerSelection.switchProvider)("mangayomi");
                    return;
                }
                if (
                    (0, ssBackgroundPorts.providerTargets.getProviderTarget)(action)
                ) {
                    await (0, ssBackgroundPorts.providerSelection.switchProvider)(
                        action
                    );
                    return;
                }

                if (
                    action ===
                    "dashboard"
                ) {
                    await (0, ssBackgroundPorts.dashboard.showDashboard)();
                    (0, ssBackgroundPorts.titlebar.requestTitlebarFocus)(
                        (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact" ? "left" : "right"
                    );
                    return;
                }

                if (
                    action ===
                    "settings"
                ) {
                    await (0, ssBackgroundPorts.dashboard.showDashboard)();
                    (0, ssBackgroundPorts.titlebar.requestTitlebarFocus)(
                        (0, ssBackgroundPorts.display.getCachedStreamShellDisplayMode)() === "compact" ? "left" : "right"
                    );

                    const state =
                        await chrome.storage.local.get([
                            "leftMode",
                            "activeProvider"
                        ]);

                    const provider =
                        (0, ssBackgroundPorts.providerTargets.getProviderTarget)(state.leftMode)
                            ? state.leftMode
                            : (
                                (0, ssBackgroundPorts.providerTargets.getProviderTarget)(state.activeProvider)
                                    ? state.activeProvider
                                    : "youtube"
                            );

                    try {
                        await chrome.runtime.sendMessage({
                            type:
                                "dashboard-toggle-settings",

                            provider
                        });
                    } catch {
                    }

                    return;
                }

                if (
                    action ===
                    "discord"
                ) {
                    await (0, ssBackgroundPorts.discord.showDiscord)();
                    return;
                }

                if (
                    action ===
                    "twitch"
                ) {
                    await (0, ssBackgroundPorts.twitch.showTwitch)("resume");
                    return;
                }

                if (
                    action ===
                    "twitch-drops"
                ) {
                    await (0, ssBackgroundPorts.twitch.showTwitch)("drops");
                    return;
                }

                if (
                    action ===
                    "kill"
                ) {
                    await (0, ssBackgroundPorts.shutdown.killStreamShell)();
                }
            }
        )
        .catch(
            error => {
                console.error(
                    "Native titlebar action failed:",
                    error
                );
            }
        );
}

// Wire the request ingress after the application's command owners are loaded.
(0, ssBackgroundPorts.titlebar.bindTitlebarActionHandler)(dispatchNativeTitlebarAction);
