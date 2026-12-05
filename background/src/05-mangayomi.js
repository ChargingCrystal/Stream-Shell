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
